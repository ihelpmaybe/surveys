"""
Pull Form responses into normalized person packets under inbox/incoming/.

Primary path (no OAuth): drop CSVs into inbox/csv-drop/ named by form id or short
  e.g. demand.csv, talent.csv, 1QJFBT3QVRN3m0XbV_Rm6q-whTtwVuBLaedmUM2bf2nU.csv

Optional later: Sheets API via service account using sheets-registry.json sheetIds.

Join key: best available Email / X / Telegram / Discord (case-insensitive).
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INBOX = Path(__file__).resolve().parent
CSV_DROP = INBOX / "csv-drop"
INCOMING = INBOX / "incoming"
REGISTRY = ROOT / "sheets-registry.json"

HANDLE_COLS = {
    "email": re.compile(r"email", re.I),
    "x": re.compile(r"^(x|twitter|x\s*/\s*twitter)", re.I),
    "telegram": re.compile(r"telegram|^tg$", re.I),
    "discord": re.compile(r"discord", re.I),
}
NEWSLETTER_COL = re.compile(r"newsletter|builder updates|email updates|network news", re.I)
SKIP_META = re.compile(r"^(timestamp|response\s*id|score)$", re.I)


def load_registry() -> dict:
    if not REGISTRY.is_file():
        return {"forms": []}
    return json.loads(REGISTRY.read_text(encoding="utf-8"))


def form_index(reg: dict) -> dict[str, dict]:
    idx: dict[str, dict] = {}
    for row in reg.get("forms") or []:
        idx[row["id"]] = row
        idx[row["formId"]] = row
        idx[str(row.get("short") or "").lower()] = row
        idx[str(row.get("tab") or "").lower()] = row
    return idx


def resolve_csv_form(path: Path, idx: dict) -> dict | None:
    stem = path.stem.strip()
    if stem in idx:
        return idx[stem]
    low = stem.lower().replace(" ", "_")
    if low in idx:
        return idx[low]
    # Network · Demand responses style
    for key, row in idx.items():
        if isinstance(key, str) and key in low:
            return row
    return None


def pick_handle(row: dict) -> tuple[str | None, dict]:
    contacts: dict[str, str] = {}
    colmap = {c: c for c in row.keys()}
    for col in row.keys():
        for kind, pat in HANDLE_COLS.items():
            if pat.search(str(col).strip()) and str(row.get(col) or "").strip():
                contacts[kind] = str(row[col]).strip()
    join = contacts.get("email") or contacts.get("x") or contacts.get("telegram") or contacts.get("discord")
    return join, contacts


def row_answers(row: dict) -> dict:
    out = {}
    for k, v in row.items():
        if v is None or str(v).strip() == "":
            continue
        if SKIP_META.search(str(k).strip()):
            continue
        out[str(k).strip()] = str(v).strip() if not isinstance(v, list) else v
    return out


def newsletter_from_row(row: dict) -> str | None:
    for k, v in row.items():
        if NEWSLETTER_COL.search(str(k)) and str(v or "").strip():
            return str(v).strip()
    return None


def slug_join(key: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9@_.-]+", "-", key.strip())[:48]
    return s or "anon"


def read_csv_rows(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8-sig", errors="replace")
    sample = text[:4096]
    try:
        dialect = csv.Sniffer().sniff(sample, delimiters=",\t;")
    except csv.Error:
        dialect = csv.excel
    reader = csv.DictReader(text.splitlines(), dialect=dialect)
    return [dict(r) for r in reader]


def build_packets(csv_dir: Path, idx: dict) -> list[dict]:
    # joinKey -> packet
    packets: dict[str, dict] = {}
    anon_n = 0
    for path in sorted(csv_dir.glob("*.csv")):
        meta = resolve_csv_form(path, idx)
        if not meta:
            print(f"skip (unknown form): {path.name}", file=sys.stderr)
            continue
        rows = read_csv_rows(path)
        for row in rows:
            join, contacts = pick_handle(row)
            if not join:
                anon_n += 1
                join_key = f"anon-{meta['id']}-{anon_n}"
            else:
                join_key = join.strip()
            key = join_key.lower()
            answers = row_answers(row)
            # inject normalized contact ids
            answers.update({k: v for k, v in contacts.items()})
            submitted = None
            for ck in row.keys():
                if re.search(r"timestamp", str(ck), re.I):
                    submitted = str(row.get(ck) or "").strip() or None
                    break
            form_entry = {
                "formId": meta["formId"],
                "id": meta["id"],
                "short": meta["short"],
                "submittedAt": submitted,
                "answers": answers,
            }
            nl = newsletter_from_row(row)
            if key not in packets:
                packets[key] = {
                    "joinKey": join_key,
                    "forms": [form_entry],
                    "newsletter": nl,
                    "source": "csv-drop",
                    "pulledAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                }
            else:
                packets[key]["forms"].append(form_entry)
                if nl and not packets[key].get("newsletter"):
                    packets[key]["newsletter"] = nl
    return list(packets.values())


def write_packets(packets: list[dict], out_dir: Path, dry_run: bool = False) -> list[Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    written: list[Path] = []
    for p in packets:
        name = f"packet-{slug_join(p['joinKey'])}-{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')}.json"
        # avoid collision in same second
        path = out_dir / name
        n = 0
        while path.exists():
            n += 1
            path = out_dir / f"packet-{slug_join(p['joinKey'])}-{datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')}-{n}.json"
        if dry_run:
            print(json.dumps({"would_write": str(path), "joinKey": p["joinKey"], "forms": len(p["forms"])}, indent=2))
        else:
            path.write_text(json.dumps(p, indent=2) + "\n", encoding="utf-8")
            written.append(path)
            print(f"wrote {path.relative_to(INBOX.parent)}")
    return written


def main() -> int:
    ap = argparse.ArgumentParser(description="CSV drop → incoming person packets")
    ap.add_argument("--csv-dir", type=Path, default=CSV_DROP)
    ap.add_argument("--out", type=Path, default=INCOMING)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    args.csv_dir.mkdir(parents=True, exist_ok=True)
    idx = form_index(load_registry())
    csvs = list(args.csv_dir.glob("*.csv"))
    if not csvs:
        print(f"no CSVs in {args.csv_dir} — drop Form response exports named demand.csv etc.", file=sys.stderr)
        return 1
    packets = build_packets(args.csv_dir, idx)
    if not packets:
        print("no packets built", file=sys.stderr)
        return 1
    write_packets(packets, args.out, dry_run=args.dry_run)
    print(f"packets: {len(packets)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Score inbox/incoming/*.json → inbox/scrubbed/ (or parked/)."""
from __future__ import annotations

import importlib.util
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

INBOX = Path(__file__).resolve().parent
INCOMING = INBOX / "incoming"
SCRUBBED = INBOX / "scrubbed"
PARKED = INBOX / "parked"


def _load_score():
    path = INBOX / "score-snapshot.py"
    spec = importlib.util.spec_from_file_location("score_snapshot_mod", path)
    mod = importlib.util.module_from_spec(spec)
    assert spec.loader
    spec.loader.exec_module(mod)
    return mod.score


score_fn = _load_score()


def main() -> int:
    SCRUBBED.mkdir(parents=True, exist_ok=True)
    PARKED.mkdir(parents=True, exist_ok=True)
    files = sorted(INCOMING.glob("*.json"))
    if not files:
        print("no incoming JSON", file=sys.stderr)
        return 1
    n_scrub = n_park = 0
    for path in files:
        data = json.loads(path.read_text(encoding="utf-8"))
        result = score_fn(data)
        data["score"] = result
        data["scrubbedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        if result.get("action") == "park" or result.get("desk_lane") == "park":
            dest_dir = PARKED
            n_park += 1
        else:
            dest_dir = SCRUBBED
            n_scrub += 1
        dest = dest_dir / path.name
        dest.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        path.unlink()
        print(
            f"{path.name} → {dest_dir.name}/  "
            f"action={result.get('action')} tier={result.get('tier')} lane={result.get('desk_lane')}"
        )
    print(f"scrubbed={n_scrub} parked={n_park}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

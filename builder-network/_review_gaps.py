"""Local-only: suite MD vs GS builders — missing draft questions."""
from __future__ import annotations
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SUITE = ROOT / "suite"
SAT = (ROOT / "build-satellites.gs").read_text(encoding="utf-8")
SPEC = (ROOT / "build-specialty.gs").read_text(encoding="utf-8")


def md_qs(name: str) -> list[str]:
    text = (SUITE / name).read_text(encoding="utf-8")
    return re.findall(r"^\d+\.\s+(.+)$", text, re.M)


def fn_body(src: str, fn: str) -> str:
    m = re.search(rf"function {re.escape(fn)}\(\) \{{([\s\S]*?)\nfunction ", src + "\nfunction __END__() {")
    return m.group(1) if m else ""


def gs_titles(body: str) -> list[str]:
    return re.findall(r"H\.(?:mc|long|short|cb|scale)\(\s*['\"]([^'\"]+)", body)


def norm(s: str) -> str:
    return re.sub(r"[^\w\s]", "", s).lower()


def missing(md: list[str], titles: list[str], min_len: int = 14) -> list[str]:
    out = []
    tn = [norm(t) for t in titles]
    for q in md:
        qn = norm(q)
        a = qn[:22] if len(qn) > 22 else qn
        if len(a) < min_len:
            continue  # product name lines often rated in loops
        hit = any(a in t or t[:22] in qn for t in tn)
        if not hit:
            out.append(q)
    return out


CORE = {
    "02-reach.md": "buildSatellite_permission_",
    "03-demand.md": "buildSatellite_demand_",
    "04-talent.md": "buildSatellite_talent_",
    "05-heartbeat.md": "buildSatellite_heartbeat_",
    "06-projects.md": "buildSatellite_projects_",
}
SPEC_MAP = {
    "07-referral.md": "buildSpecialty_referral_",
    "08-creators-cam.md": "buildSpecialty_creatorsCam_",
    "09-education.md": "buildSpecialty_education_",
    "10-content-media.md": "buildSpecialty_contentMedia_",
    "11-onboarding-rails.md": "buildSpecialty_onboarding_",
    "12-nfts-art.md": "buildSpecialty_nftsArt_",
    "13-hardware.md": "buildSpecialty_hardware_",
    "14-defi-yield.md": "buildSpecialty_defiYield_",
    "15-safety-scams.md": "buildSpecialty_safety_",
    "16-pulse-products.md": "buildSpecialty_pulseProducts_",
    "17-pump-tires.md": "buildSpecialty_pumpTires_",
    "18-data.md": "buildSpecialty_data_",
}
EXTRAS = [
    "buildSatellite_balance_sheet_",
    "buildSatellite_collab_",
    "buildSatellite_incentives_",
    "buildSatellite_problems_",
    "buildSatellite_skills_detail_",
    "buildSatellite_pulse_color_",
    "buildSatellite_open_",
]

print("======== CORE (suite draft vs satellite GS) ========")
for md, fn in sorted(CORE.items()):
    titles = gs_titles(fn_body(SAT, fn))
    miss = missing(md_qs(md), titles)
    print(f"\n## {md}  MD={len(md_qs(md))} GS={len(titles)} miss={len(miss)}")
    for q in miss:
        print(f"  MISSING: {q}")

print("\n======== SPECIALTY (suite draft vs specialty GS) ========")
for md, fn in sorted(SPEC_MAP.items()):
    titles = gs_titles(fn_body(SPEC, fn))
    miss = missing(md_qs(md), titles, min_len=16)
    print(f"\n## {md}  MD={len(md_qs(md))} GS={len(titles)} miss={len(miss)}")
    for q in miss:
        print(f"  MISSING: {q}")

print("\n======== SATELLITES WITH NO SUITE MD (live topics) ========")
skip = re.compile(r"Twitter|Telegram|Discord|^Email$|Other contact|Contact permission|OK for Lena|Reach \(join", re.I)
for fn in EXTRAS:
    titles = [t for t in gs_titles(fn_body(SAT, fn)) if not skip.search(t)]
    print(f"\n{fn} ({len(titles)})")
    for t in titles:
        print(f"  - {t}")

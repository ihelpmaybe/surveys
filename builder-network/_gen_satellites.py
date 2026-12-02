"""Generate build-satellites.gs — one Google Form per Network section."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
q = json.loads((ROOT / "questions.json").read_text(encoding="utf-8"))


def js_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def js_arr(vals: list[str]) -> str:
    return "[" + ", ".join(js_str(v) for v in vals) + "]"


# Thin join key on every satellite except the Reach form itself.
CONTACT_IDS = {
    "x",
    "telegram",
    "discord",
    "email",
    "other_contact",
    "ok_lena_contact",
    "ok_community_contact",
    "preferred_channel",
}

SHORT_NAMES = {
    "permission": "Reach",
    "demand": "Demand",
    "talent": "Talent",
    "heartbeat": "Heartbeat",
    "projects": "Projects",
    "balance_sheet": "Balance sheet",
    "collab": "Collaboration",
    "incentives": "Incentives",
    "problems": "Problems",
    "skills_detail": "Skills detail",
    "pulse_color": "Pulse color",
    "open": "Open dump",
}

perm_section = next(s for s in q["sections"] if s["id"] == "permission")
contact_items = [i for i in perm_section["items"] if i.get("id") in CONTACT_IDS]

lines: list[str] = []
a = lines.append

a("/**")
a(" * AUTO-GENERATED — Network satellites (one Form per section).")
a(" * Regenerate: python _gen_satellites.py")
a(" * Run: createAllNetworkSatellites")
a(" * Does NOT touch the big Network Form.")
a(" */")
a("")
a("function createAllNetworkSatellites() {")
a("  const results = [];")
a("  const builders = [")

for s in q["sections"]:
    sid = s["id"]
    short = SHORT_NAMES.get(sid, sid)
    a(f"    () => buildSatellite_{sid}_(),")

a("  ];")
a("  builders.forEach(fn => results.push(fn()));")
a("  stitchSiblingLinks_(results);")
a("  Logger.log(JSON.stringify(results, null, 2));")
a("  return results;")
a("}")
a("")
a("function configureSatellite_(form, title, description) {")
a("  form.setTitle(title);")
a("  form.setDescription(description);")
a("  form.setCollectEmail(false);")
a("  form.setLimitOneResponsePerUser(false);")
a("  form.setAllowResponseEdits(true);")
a("  form.setPublishingSummary(false);")
a("  form.setProgressBar(false);")
a("  form.setShuffleQuestions(false);")
a(
    "  form.setConfirmationMessage("
    + js_str("Got it. Same handles across slices help us join your packets.")
    + ");"
)
a("  try { form.setRequireLogin(false); } catch (e) {}")
a("}")
a("")
a("function helpers_(form) {")
a("  return {")
a("    header: (t, h) => form.addSectionHeaderItem().setTitle(t).setHelpText(h || ''),")
a("    short: (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false),")
a("    long: (t, h) => form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(false),")
a("    mc: (t, c) => form.addMultipleChoiceItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(false),")
a("    cb: (t, c, other) => form.addCheckboxItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(!!other),")
a("    scale: (t, low, high) => form.addScaleItem().setTitle(t).setBounds(1, 5).setLabels(low || '', high || '').setRequired(false),")
a("  };")
a("}")
a("")
a("function addContactJoinKey_(H) {")
a("  H.header('Reach (join key)', 'Same handles across forms = we can stitch you.');")
for item in contact_items:
    kind = item.get("type")
    tid = item.get("title") or ""
    th = item.get("help") or ""
    if kind == "short":
        a(f"  H.short({js_str(tid)}, {js_str(th)});")
    elif kind == "mc":
        a(f"  H.mc({js_str(tid)}, {js_arr(item.get('choices') or [])});")
a("}")
a("")
def emit_items(items: list, indent: str = "  ") -> None:
    for item in items:
        kind = item.get("type")
        if kind == "header":
            a(f"{indent}H.header({js_str(item['title'])}, {js_str(item.get('help') or '')});")
            continue
        tid = item.get("title") or ""
        th = item.get("help") or ""
        if kind == "short":
            a(f"{indent}H.short({js_str(tid)}, {js_str(th)});")
        elif kind == "long":
            a(f"{indent}H.long({js_str(tid)}, {js_str(th)});")
        elif kind == "mc":
            a(f"{indent}H.mc({js_str(tid)}, {js_arr(item.get('choices') or [])});")
        elif kind == "cb":
            other = "true" if item.get("other", True) else "false"
            a(f"{indent}H.cb({js_str(tid)}, {js_arr(item.get('choices') or [])}, {other});")
        elif kind == "scale":
            a(
                f"{indent}H.scale({js_str(tid)}, {js_str(item.get('low') or '')}, "
                f"{js_str(item.get('high') or '')});"
            )


for s in q["sections"]:
    sid = s["id"]
    short = SHORT_NAMES.get(sid, sid)
    face_title = f"PulseChain Network — {short}"
    # Strip leading "N · " for description clarity
    rest = s["title"].split(" · ", 1)[-1] if " · " in s["title"] else s["title"]
    base_desc = (
        f"{rest}\n\n"
        "One slice of PulseChain Network. Answer what you want.\n"
        "Use the same contact handles across slices so we can join your packets.\n"
        "No seed phrases, private keys, or exact balances."
    )
    a(f"function buildSatellite_{sid}_() {{")
    a(f"  const form = FormApp.create({js_str(face_title)});")
    a(f"  configureSatellite_(form, {js_str(face_title)}, {js_str(base_desc)});")
    a("  const H = helpers_(form);")
    if sid != "permission":
        a("  addContactJoinKey_(H);")
        a(f"  H.header({js_str(rest)}, '');")
    else:
        a(f"  H.header({js_str(rest)}, '');")
    emit_items(s["items"], indent="  ")
    a("  return {")
    a(f"    id: {js_str(sid)},")
    a(f"    short: {js_str(short)},")
    a("    formId: form.getId(),")
    a("    published: form.getPublishedUrl(),")
    a("    edit: form.getEditUrl()")
    a("  };")
    a("}")
    a("")

a("function stitchSiblingLinks_(results) {")
a("  const lines = results.map(r => r.short + ': ' + r.published);")
a("  const block = '\\n\\nOther slices:\\n' + lines.join('\\n');")
a("  results.forEach(r => {")
a("    const form = FormApp.openById(r.formId);")
a("    const desc = form.getDescription() || '';")
a("    if (desc.indexOf('Other slices:') === -1) {")
a("      form.setDescription(desc + block);")
a("    }")
a("  });")
a("}")
a("")

out = ROOT / "build-satellites.gs"
out.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {out} ({len(q['sections'])} satellites, {len(lines)} lines)")

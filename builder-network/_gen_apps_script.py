"""Generate push-to-google-forms.gs from questions.json (coordination-v1)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FORM_ID = "1XvgkO4r-L0ZKYWMgQQrNHG-2zRW9murTLX3Y5aQSfrs"
q = json.loads((ROOT / "questions.json").read_text(encoding="utf-8"))


def js_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def js_arr(vals: list[str]) -> str:
    return "[" + ", ".join(js_str(v) for v in vals) + "]"


lines: list[str] = []
a = lines.append

a("/**")
a(" * AUTO-GENERATED from questions.json — do not hand-edit.")
a(f" * Regenerate: python _gen_apps_script.py")
a(f" * Form ID: {FORM_ID}")
a(" * Run: rebuildFormFromScratch_DANGEROUS")
a(" */")
a("")
a("function rebuildFormFromScratch_DANGEROUS() {")
a(f"  const form = FormApp.openById({js_str(FORM_ID)});")
a(f"  const title = {js_str(q['title'])};")
a("  const allowedTitles = [")
a("    'PulseChain Ecosystem User Survey (2026)',")
a("    'PulseChain Builder & Community Network',")
a("    'PulseChain Builder Network',")
a("    'PulseChain Network',")
a("    title")
a("  ];")
a("  if (allowedTitles.indexOf(form.getTitle()) === -1) {")
a("    throw new Error('Unexpected form title: ' + form.getTitle() + '. No changes made.');")
a("  }")
a("  if (form.getResponses().length > 0) {")
a("    throw new Error('Form has responses. Export them before rebuild.');")
a("  }")
a("  const wasAccepting = form.isAcceptingResponses();")
a("  if (wasAccepting) form.setAcceptingResponses(false);")
a("  if (form.getResponses().length > 0) {")
a("    if (wasAccepting) form.setAcceptingResponses(true);")
a("    throw new Error('A response arrived before editing. Aborted.');")
a("  }")
a("  clearAllPageNavigation_(form);")
a("  wipeAllItems_(form);")
a("  buildCoordinationForm_(form);")
a("  form.setTitle(title);")
a(f"  form.setDescription({js_str(q.get('description') or '')});")
a("  form.setCollectEmail(false);")
a("  form.setLimitOneResponsePerUser(false);")
a("  form.setAllowResponseEdits(true);")
a("  form.setPublishingSummary(false);")
a("  form.setProgressBar(true);")
a("  form.setShuffleQuestions(false);")
a(
    "  form.setConfirmationMessage("
    + js_str(
        "Snapshot received — early quit counts. If you opted into contact/matching, organizers may reach you "
        "only as permitted. You can edit this response from the link on this page."
    )
    + ");"
)
a("  form.setAcceptingResponses(true);")
a("  Logger.log('Published: ' + form.getPublishedUrl());")
a("  Logger.log('Edit: ' + form.getEditUrl());")
a("  Logger.log('Items: ' + form.getItems().length);")
a("}")
a("")
a("function buildCoordinationForm_(form) {")
a("  const header = (t, h) => form.addSectionHeaderItem().setTitle(t).setHelpText(h || '');")
a("  const page = (t, h) => form.addPageBreakItem().setTitle(t).setHelpText(h || '');")
a("  const short = (t, h) => form.addTextItem().setTitle(t).setHelpText(h || '').setRequired(false);")
a("  const long = (t, h) => form.addParagraphTextItem().setTitle(t).setHelpText(h || '').setRequired(false);")
a("  const mc = (t, c) => form.addMultipleChoiceItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(false);")
a("  const cb = (t, c, other) => form.addCheckboxItem().setTitle(t).setChoiceValues(c).setRequired(false).showOtherOption(!!other);")
a("  const scale = (t, low, high) => form.addScaleItem().setTitle(t).setBounds(1, 5).setLabels(low || '', high || '').setRequired(false);")
a("  // Last item on each page (except final): Continue vs Submit — Forms only stores on Submit.")
a("  const earlySubmit = () => {")
a("    const item = form.addMultipleChoiceItem()")
a("      .setTitle('Keep going, or submit what you have?')")
a("      .setHelpText('Submit now = we keep everything on this response. Blank later pages are fine.')")
a("      .setRequired(true)")
a("      .showOtherOption(false);")
a("    item.setChoices([")
a("      item.createChoice('Keep going', FormApp.PageNavigationType.CONTINUE),")
a("      item.createChoice('Submit what I have so far', FormApp.PageNavigationType.SUBMIT)")
a("    ]);")
a("  };")
a("")

n_sections = len(q["sections"])
for si, section in enumerate(q["sections"]):
    title = section["title"]
    help_ = section.get("help") or ""
    if si == 0:
        a(f"  header({js_str(title)}, {js_str(help_)});")
    else:
        a(f"  page({js_str(title)}, {js_str(help_)});")
    for item in section["items"]:
        kind = item.get("type")
        if kind == "header":
            a(f"  header({js_str(item['title'])}, {js_str(item.get('help') or '')});")
            continue
        tid = item.get("title") or ""
        th = item.get("help") or ""
        if kind == "short":
            a(f"  short({js_str(tid)}, {js_str(th)});")
        elif kind == "long":
            a(f"  long({js_str(tid)}, {js_str(th)});")
        elif kind == "mc":
            a(f"  mc({js_str(tid)}, {js_arr(item.get('choices') or [])});")
        elif kind == "cb":
            other = "true" if item.get("other", True) else "false"
            a(f"  cb({js_str(tid)}, {js_arr(item.get('choices') or [])}, {other});")
        elif kind == "scale":
            a(f"  scale({js_str(tid)}, {js_str(item.get('low') or '')}, {js_str(item.get('high') or '')});")
        else:
            a(f"  // skipped unknown type {kind!r} id={item.get('id')}")
    # Early submit on every page except the last (last page already has Submit).
    if si < n_sections - 1:
        a("  earlySubmit();")
    a("")

a("}")
a("")
a("function clearAllPageNavigation_(form) {")
a("  form.getItems().forEach(item => {")
a("    const type = item.getType();")
a("    try {")
a("      if (type === FormApp.ItemType.MULTIPLE_CHOICE) {")
a("        const mcItem = item.asMultipleChoiceItem();")
a("        mcItem.setChoices(")
a("          mcItem.getChoices().map(c => mcItem.createChoice(c.getValue(), FormApp.PageNavigationType.CONTINUE))")
a("        );")
a("      } else if (type === FormApp.ItemType.LIST) {")
a("        const list = item.asListItem();")
a("        list.setChoices(list.getChoices().map(c => list.createChoice(c.getValue(), FormApp.PageNavigationType.CONTINUE)));")
a("      }")
a("    } catch (e) {}")
a("  });")
a("}")
a("")
a("function wipeAllItems_(form) {")
a("  let guard = 0;")
a("  while (form.getItems().length > 0 && guard < 5000) {")
a("    form.deleteItem(0);")
a("    guard++;")
a("  }")
a("  if (form.getItems().length > 0) {")
a("    throw new Error('Could not wipe all items. Remaining: ' + form.getItems().length);")
a("  }")
a("}")
a("")

out = ROOT / "push-to-google-forms.gs"
out.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {out} ({len(lines)} lines, {sum(1 for s in q['sections'] for i in s['items'] if i.get('id'))} questions)")

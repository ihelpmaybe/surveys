import json
from pathlib import Path

src = Path("build-specialty.gs").read_text(encoding="utf-8")
assert "createAllSpecialtyForms" in src
expr = (
    "(() => {\n"
    "  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};\n"
    "  const models = monaco.editor.getModels();\n"
    "  if (!models.length) return {ok:false, err:'no models'};\n"
    f"  const v = {json.dumps(src)};\n"
    "  const cur = models[0].getValue();\n"
    "  if (cur.includes('createAllSpecialtyForms')) return {ok:true, already:true, chars:cur.length};\n"
    "  models[0].setValue(cur + '\\n\\n' + v);\n"
    "  return {ok:true, already:false, chars:models[0].getValue().length, n:(models[0].getValue().match(/function buildSpecialty_/g)||[]).length};\n"
    "})()"
)
Path("_specialty_append_expr.js").write_text(expr, encoding="utf-8")
print("ready", len(expr))

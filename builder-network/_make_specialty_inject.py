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
    "  models[0].setValue(v);\n"
    "  return {ok:true, chars:v.length, fn:v.includes('createAllSpecialtyForms'), n:(v.match(/function buildSpecialty_/g)||[]).length};\n"
    "})()"
)
Path("_specialty_inject_expr.js").write_text(expr, encoding="utf-8")
print("ready", len(expr), "src", len(src))

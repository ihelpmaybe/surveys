"""Emit chunked JS statements to load specialty gs into window.__specialtySrc then append to monaco."""
from pathlib import Path
import json

src = Path("build-specialty.gs").read_text(encoding="utf-8")
chunk_size = 4000
chunks = [src[i : i + chunk_size] for i in range(0, len(src), chunk_size)]
out = Path("_specialty_chunk_exprs.json")
exprs = []
exprs.append("(() => { window.__specialtySrc = ''; return {ok:true, reset:true}; })()")
for i, c in enumerate(chunks):
    exprs.append(
        "(() => { window.__specialtySrc += "
        + json.dumps(c)
        + f"; return {{ok:true, i:{i}, len:window.__specialtySrc.length}}; }})()"
    )
exprs.append(
    "(() => {\n"
    "  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};\n"
    "  const models = monaco.editor.getModels();\n"
    "  if (!models.length) return {ok:false, err:'no models'};\n"
    "  const v = window.__specialtySrc || '';\n"
    "  if (!v.includes('createAllSpecialtyForms')) return {ok:false, err:'bad src', len:v.length};\n"
    "  const cur = models[0].getValue();\n"
    "  if (cur.includes('createAllSpecialtyForms')) return {ok:true, already:true, chars:cur.length};\n"
    "  models[0].setValue(cur + '\\n\\n' + v);\n"
    "  return {ok:true, already:false, chars:models[0].getValue().length,\n"
    "    n:(models[0].getValue().match(/function buildSpecialty_/g)||[]).length};\n"
    "})()"
)
out.write_text(json.dumps(exprs), encoding="utf-8")
print(len(chunks), "chunks", out)

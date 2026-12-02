import json
from pathlib import Path

src = Path("upgrade-niche-reality.gs").read_text(encoding="utf-8")
assert "upgradeAllNicheReality" in src
expr = (
    "(() => {\n"
    "  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};\n"
    "  const models = monaco.editor.getModels();\n"
    "  if (!models.length) return {ok:false, err:'no models'};\n"
    "  const v = "
    + json.dumps(src)
    + ";\n"
    "  if (!v.includes('upgradeAllNicheReality')) return {ok:false, err:'bad src', len:v.length};\n"
    "  const cur = models[0].getValue();\n"
    "  if (cur.includes('upgradeAllNicheReality')) return {ok:true, already:true, chars:cur.length};\n"
    "  models[0].setValue(cur + '\\n\\n' + v);\n"
    "  return {ok:true, already:false, chars:models[0].getValue().length};\n"
    "})()"
)
Path("_niche_oneshot.js").write_text(expr, encoding="utf-8")
print("wrote", len(expr))

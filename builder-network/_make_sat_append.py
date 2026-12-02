import json
from pathlib import Path

unblock = Path("../unblock-request/build-form.gs").read_text(encoding="utf-8")
sats = Path("build-satellites.gs").read_text(encoding="utf-8")
combined = unblock.rstrip() + "\n\n" + sats
Path("_combined_unblock_sats.gs").write_text(combined, encoding="utf-8")
expr = (
    "(() => {\n"
    "  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};\n"
    "  const models = monaco.editor.getModels();\n"
    "  if (!models.length) return {ok:false, err:'no models'};\n"
    f"  const v = {json.dumps(combined)};\n"
    "  models[0].setValue(v);\n"
    "  return {ok:true, chars:v.length, hasCreate:v.includes('createAllNetworkSatellites'), hasUnblock:v.includes('createUnblockRequestForm')};\n"
    "})()"
)
Path("_sat_inject_expr.js").write_text(expr, encoding="utf-8")
print("combined", len(combined), "inject", len(expr))

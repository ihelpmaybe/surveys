import json
from pathlib import Path

src = Path("upgrade-portfolio.gs").read_text(encoding="utf-8")
assert "upgradeAllPortfolio" in src
chunk_size = 3500
chunks = [src[i : i + chunk_size] for i in range(0, len(src), chunk_size)]
exprs = []
exprs.append("(() => { window.__portfolioSrc = ''; return {ok:true}; })()")
for i, c in enumerate(chunks):
    exprs.append(
        "(() => { window.__portfolioSrc += "
        + json.dumps(c)
        + f"; return {{ok:true, i:{i}, len:window.__portfolioSrc.length}}; }})()"
    )
exprs.append(
    "(() => {\n"
    "  if (typeof monaco === 'undefined' || !monaco.editor) return {ok:false, err:'no monaco'};\n"
    "  const models = monaco.editor.getModels();\n"
    "  if (!models.length) return {ok:false, err:'no models'};\n"
    "  const v = window.__portfolioSrc || '';\n"
    "  if (!v.includes('upgradeAllPortfolio')) return {ok:false, err:'bad src', len:v.length};\n"
    "  const cur = models[0].getValue();\n"
    "  if (cur.includes('upgradeAllPortfolio')) return {ok:true, already:true, chars:cur.length};\n"
    "  models[0].setValue(cur + '\\n\\n' + v);\n"
    "  return {ok:true, already:false, chars:models[0].getValue().length};\n"
    "})()"
)
out = Path(".")
for i, e in enumerate(exprs):
    (out / f"_port_expr_{i}.js").write_text(e, encoding="utf-8")
print("wrote", len(exprs), "exprs", "src_len", len(src), "chunks", len(chunks))

# Surveys

Public face: **https://ihelpmaybe.github.io/surveys/**

Google Forms hub — start **Demand → Talent**, then ordered / optional lanes. Tip jar on the page (footer donate row suppressed so the page tip is the single copy control; styled like the universal footer tip chrome). Twin list also at `/questionnaires/`.

Not financial advice. Teaching decks/speeches stay in private `presentations/` (and optionally under local `site/decks` for authoring). They are **not** published on the public surveys hub.

---

## Layout

| Path | Role |
|------|------|
| `site/` | Hub source (`index.html`, `og.png`, `robots.txt`, `sitemap.xml`) |
| `builder-network/` | Form suite, satellites, Apps Script upgrades, inbox tooling |
| `unblock-request/` | Unblock form |
| `teach/` | Short class (COURSE · PPTX · speech) |
| `*.gs` | Standalone Apps Script surveys |
| `AGENTS.md` / `BACKLOG.md` | Agent rules + mint warehouse |
| `remote-aware.json` | Distant manager contract |

## Ship the face

```powershell
Copy-Item surveys\site\index.html ihelpmaybe.github.io\surveys\index.html -Force
Copy-Item surveys\site\catalog.json ihelpmaybe.github.io\surveys\catalog.json -Force
Copy-Item surveys\site\app.js ihelpmaybe.github.io\surveys\app.js -Force
Copy-Item surveys\site\styles.css ihelpmaybe.github.io\surveys\styles.css -Force
Copy-Item surveys\site\assets\* ihelpmaybe.github.io\surveys\assets\ -Force
Copy-Item surveys\site\og.png ihelpmaybe.github.io\surveys\og.png -Force
Copy-Item surveys\site\robots.txt ihelpmaybe.github.io\surveys\robots.txt -Force
Copy-Item surveys\site\sitemap.xml ihelpmaybe.github.io\surveys\sitemap.xml -Force
# then push surveys + ihelpmaybe.github.io — do not copy decks/ or speeches/ to Pages
# rebuild catalog from satellites + face map:
#   powershell -NoProfile -File surveys\scripts\build-catalog.ps1
```

## Local preview

```powershell
python -m http.server 8891 --bind 127.0.0.1 --directory surveys/site
```

Footer chrome loads from the live hub origin (`/footer.js`). Tip resolve uses `donate-resolve.js` on the hub.

## Teach

See [teach/COURSE.md](./teach/COURSE.md). Rebuild the deck:

```powershell
python presentations/build_surveys_deck.py
```

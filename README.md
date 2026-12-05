# Surveys

Public face: **https://ihelpmaybe.github.io/surveys/**

Google Forms hub — start **Demand → Talent**, then ordered / optional lanes. Tip jar on the page (bonded package). Twin list also at `/questionnaires/`.

Teaching decks/speeches stay in private `presentations/` (and optionally under local `site/decks` for authoring). They are **not** published on the public surveys hub.

---

## Layout

| Path | Role |
|------|------|
| `site/` | Hub source (`index.html`; local decks/speeches optional, not for Pages) |
| `builder-network/` | Form suite, satellites, Apps Script upgrades |
| `unblock-request/` | Unblock form |
| `*.gs` | Standalone Apps Script surveys |
| `AGENTS.md` / `BACKLOG.md` | Agent rules + mint warehouse |

## Ship the face

```powershell
Copy-Item surveys\site\index.html ihelpmaybe.github.io\surveys\index.html -Force
# then push ihelpmaybe.github.io — do not copy decks/ or speeches/ to Pages
```

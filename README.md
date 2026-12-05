# Surveys & Slides

Public face: **https://ihelpmaybe.github.io/surveys/**

One site, two lanes:

| Lane | What |
|---|---|
| **Surveys** | Google Forms — start **Demand → Talent**, then ordered / optional lanes |
| **Slides** | Teaching PowerPoints + speech markdown (from the presentations set) |

Tip jar on the page (bonded package). Twin list also at `/questionnaires/`.

---

## Layout

| Path | Role |
|------|------|
| `site/` | Static hub UI + `decks/*.pptx` + `speeches/*.md` (copy into `ihelpmaybe.github.io/surveys/`) |
| `builder-network/` | Form suite, satellites, Apps Script upgrades |
| `unblock-request/` | Unblock form |
| `*.gs` | Standalone Apps Script surveys |
| `AGENTS.md` / `BACKLOG.md` | Agent rules + mint warehouse |

## Ship the face

```bash
# from vault
Copy-Item surveys\site\* ihelpmaybe.github.io\surveys\ -Recurse -Force
# then push ihelpmaybe.github.io
```

Refresh decks from private `presentations/` when talks change:

```bash
Copy-Item presentations\*.pptx surveys\site\decks\ -Force
Copy-Item presentations\speeches\*.md surveys\site\speeches\ -Force
```

## Clone

```bash
gh repo clone ihelpmaybe/surveys
```

**License:** MIT (see `LICENSE`).


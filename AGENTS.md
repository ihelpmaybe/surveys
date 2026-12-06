# Agent rules — surveys

**Queue = starter files**, not the BACKLOG table.

1. Read this file + `starters/README.md`.
2. Pick **one** open file under `starters/open/` (prefer `sev: P0`).
3. Ship a verifiable slice (script, form patch, or MD). Move starter → `starters/_done/`. Stop.
4. Do **not** invent a parallel survey product or new public form host.
5. No secrets, OAuth tokens, real respondent dumps, or seed phrases in commits.
6. Inbox fixtures may use `@example.com` only. Real CSV pulls stay local / gitignored if added later.
7. Hub Form IDs stay stable unless the human explicitly says to change them.

`BACKLOG.md` is warehouse / mint source only:

```powershell
powershell -NoProfile -File scripts/mint-starters.ps1
```

# Starter files = the queue

**Not a todo table.** Each open file under `starters/open/` *is* the job. Instructions live in the file. Agents do not invent work from essays or skim giant BACKLOG/TODO tables.

## Layout

| Folder | Lane |
|--------|------|
| `open/` | Active jobs (minted from BACKLOG.md / TODO.md) |
| `_done/` | Finished starters moved here (keep the file; don’t delete) |

## Agent loop

1. Read `AGENTS.md` (or README agent section).
2. Pick **one** open starter under `starters/open/` (prefer P0 in frontmatter, then P1, then oldest).
3. Read **only that file** + paths it names. Ship the smallest real slice.
4. Move the starter into `starters/_done/` (same basename).
5. Stop after one starter unless the human says keep going.

## Mint / refresh

Warehouse file (`BACKLOG.md` / `TODO.md`) stays for humans. Agents consume `starters/open/`.

```powershell
powershell -NoProfile -File scripts/mint-starters.ps1
```

Idempotent: skips ids already in `open/` or `_done/`.

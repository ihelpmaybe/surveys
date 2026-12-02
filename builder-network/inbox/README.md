# Builder Network inbox

Collect → join → score → act. Sheets are SoT; this folder is the operator packet lane.

## Layout

- `csv-drop/` — Form response CSV exports (`demand.csv`, `talent.csv`, …)
- `incoming/` — normalized person packets (untouched)
- `scrubbed/` — scored with `action` + `tier` + `desk_lane`
- `matched/` — intro / slate act recorded
- `parked/` — no act / explicit park

## Flow

1. Link Forms → Sheets (`ensure-response-sheets.gs`) or export CSV → `csv-drop/`
2. `py inbox/pull-sheets.py` → `incoming/`
3. `py inbox/scrub-incoming.py` → `scrubbed/` or `parked/`
4. Desk **Network** tab triages lanes; outcomes → `matched/` or `parked/`

See `../HARVEST.md` · rubric `../match-rubric.json` (v4).

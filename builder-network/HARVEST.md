# Network Forms — collect → mean → act → show

**Job:** Turn answers into **actions** (intro / film / class / project triage / park), not vanity charts.  
**Stores:** Google Sheets (durable) · `inbox/` JSON (packets) · desk triage board (act).  
**Hub:** submit doors only — no private answers on Pages.

## Pipeline

```
Google Forms → linked Sheets → pull/CSV → packets in inbox/incoming/
  → score (match-rubric v4) → inbox/scrubbed/
  → desk triage → human act → inbox/matched/ or inbox/parked/
```

## Join key
Optional handles: X · Telegram · Discord · Email.  
No contact-permission gate. Newsletter = list opt-in, **not** intro permission.

## Action lanes (what we do)

| Form | Signal | Action |
|---|---|---|
| Demand | ONE tool, pay/prepay, revealed pref | **build** slate; intro only if Talent supply |
| Talent | proof, hours, deal shapes | **intro** queue |
| Projects | last use, pay/commit, kill, ONE unblock | **project** triage (customer/partner/corpse/theater) |
| Unblock | stuck + prior pay + peers | **intro** or **build** if recurring |
| Content | ONE explainer, gaps, finished/rage-quit | **film** slate |
| Education | ONE class, show-up/money | **class** slate |
| Other lanes | pain + WTP | feed Demand/Content/Education; rarely standalone intro |

## Standing rules
- Wishlist alone ≠ build/film/class  
- Revealed preference outranks adjectives  
- No handle → insight-only aggregates, never intro  
- Park > bad intro  

## Scoring (v4.1)
Lane-aware: Talent intro from supply+hours (no Demand required) · Demand build from ONE tool+prepay · Content/Education slate strength · Projects triage tag · Unblock intro vs build from peers/pay. Live **title maps** in `match-rubric.json`.

## Files
- `sheets-registry.json` — formId → sheet/tab  
- `ensure-response-sheets.gs` — Apps Script link destinations  
- `upgrade-harvest-microasks.gs` — join confirm · intro ready · Education hat  
- `match-rubric.json` — v4.1 title maps + action tags  
- `inbox/score-snapshot.py` — score one packet  
- `inbox/pull-sheets.py` — CSV drop → incoming packets (Sheets API later)  
- `inbox/scrub-incoming.py` — score all incoming → scrubbed  
- Desk: `tts/network-triage.html` + `GET /api/network-triage`

## Smoke
```text
py surveys/builder-network/inbox/scrub-incoming.py
# open desk → Network tab
```

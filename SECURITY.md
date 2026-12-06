# Security — Surveys

Public face is a **static** Google Forms hub on GitHub Pages. No wallet connect. No signing.

## Trust boundary

| Surface | Risk |
|---------|------|
| Hub HTML/JS | Lists Form URLs + tip address display |
| Google Forms / Sheets | Responses live under the operator’s Google account |
| Shared hub `footer.js` / `donate-resolve.js` | Served from `ihelpmaybe.github.io` root |

## Rules

- Do **not** paste seed phrases, private keys, or exact balances into forms.
- Tip address comes from packaged fallback + signed donate resolve when available. Treat a wrong address as phishing-by-config — verify against the hub package.
- Real Sheet CSV / inbox packets stay **local**. Do not commit non-`@example.com` respondent data.
- Hub Form IDs stay stable unless an operator explicitly changes them.

## Reporting

Open a private report on https://github.com/ihelpmaybe/surveys if you find a security issue in this repo’s static face or scripts.

# Bank of America Health & Benefits Account — Preview Demo

A **demo/preview UI** for a Health & Benefits Account (HSA-style) dashboard.  
All data shown is entirely fictional mock data for demonstration purposes only.

> **Disclaimer:** This is a non-affiliated preview/demo page and is **not** an official Bank of America product or service.

---

## What's included

| File | Description |
|---|---|
| `index.html` | Single-page dashboard markup |
| `styles.css` | Responsive styles (navy/red BoA-inspired palette) |
| `script.js` | Minimal JS for progress-bar animation and quick-action alerts |

## Features

- **Account summary card** — holder name, HSA type, current/available balance, pending transactions
- **Contributions & limits** — annual limit, YTD contributions, progress bar toward limit
- **Recent transactions table** — 6 mock transactions (pharmacy, medical, vision, dental, deposit)
- **Quick actions** — "Submit a Claim", "View Card Details", "Download Statement" (demo alerts only)
- Fully responsive — works on mobile and desktop
- Clearly marked as a **Preview Demo** throughout

## Viewing locally

1. Clone or download this repository.
2. Open `index.html` directly in any modern browser — no build step required.

```bash
git clone https://github.com/KENNONLOTTINGER/boa-health-benefits-page.git
cd boa-health-benefits-page
open index.html   # macOS
# or: start index.html   (Windows)
# or: xdg-open index.html  (Linux)
```

## GitHub Pages

Enable GitHub Pages in **Settings → Pages → Source: Deploy from branch `main` / root (`/`)**.  
The page will be live at `https://kennonlottinger.github.io/boa-health-benefits-page/`.

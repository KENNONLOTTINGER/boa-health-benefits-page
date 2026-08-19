# Bank of America Health & Benefits Account — Preview Demo

A **demo/preview UI** for a Health & Benefits Account (HSA-style) dashboard.  
All data shown is entirely fictional mock data for demonstration purposes only.

> **Disclaimer:** This is a non-affiliated preview/demo page and is **not** an official Bank of America product or service.

---

## What's included

| File | Description |
|---|---|
| `index.html` | Single-page dashboard markup with full SEO meta tags |
| `styles.css` | Responsive styles (navy/red BoA-inspired palette) |
| `script.js` | Minimal JS for progress-bar animation and quick-action alerts |
| `robots.txt` | Crawler directives pointing to the sitemap |
| `sitemap.xml` | XML sitemap listing the single page URL |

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

---

## SEO

The following on-page and technical SEO optimizations have been added to this project:

### On-page SEO (`index.html`)

- **`<title>`** — Keyword-optimized title tag: *"Health & Benefits Account Preview Dashboard | Demo UI"*, making the demo purpose clear.
- **`<meta name="description">`** — Compelling, keyword-rich summary under 160 characters.
- **`<meta name="keywords">`** — Expanded keyword targeting for health benefits account, HSA dashboard, medical expense tracker, employee benefits portal, and related demo-intent searches.
- **`<meta name="robots" content="index, follow">`** — Tells crawlers to index the page and follow links.
- **`<link rel="canonical">`** — Points to the canonical GitHub Pages URL to avoid duplicate-content issues.
- **Open Graph tags** (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`) — Improves link previews when shared on social media.
- **Twitter Card tags** (`twitter:card`, `twitter:title`, `twitter:description`) — Enables rich card previews on Twitter/X.
- **Single `<h1>`** — The page header uses exactly one `<h1>` with descriptive keyword text; all section headings use `<h2>` for proper hierarchy.
- **"About this demo" content section** — Adds natural descriptive copy near the top of the page to reinforce topical relevance around health savings accounts, employee benefits portals, and medical expense tracking while keeping the fictional/non-affiliated disclaimer clear.
- **Descriptive `alt`/`aria-label` attributes** — Icon-only elements use `aria-hidden="true"`; interactive buttons have `aria-label` text.
- **JSON-LD structured data** — `WebApplication` schema (schema.org) describes the page as a non-affiliated demo tool with name, description, and author.

### Technical SEO (new files)

- **`robots.txt`** — Allows all crawlers (`User-agent: *`, `Allow: /`) and references the sitemap URL.
- **`sitemap.xml`** — Valid XML sitemap listing the single canonical page URL with `lastmod` and `priority`.

### What's outside this project's control

Actual Google search ranking also depends on factors that cannot be controlled purely with on-page optimizations:

- **Backlinks** — External sites linking to this page increase domain authority.
- **Domain authority** — GitHub Pages domains share authority; a custom domain may rank differently.
- **GitHub Pages being enabled** — The page must be live and publicly accessible for Googlebot to crawl it.
- **Index freshness** — Google may take days or weeks to crawl and index a new or updated page.
- **Content relevance and depth** — Thin demo pages may rank lower than content-rich pages on the same topic.

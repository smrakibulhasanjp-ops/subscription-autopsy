![Subscription Autopsy Banner](./assets/banner.svg)

# Subscription Autopsy

> **Expose your silent recurring burn rate, calculate the exact hours of your life traded to pay for subscriptions, and see their 10-year compounded opportunity cost — without ever linking a bank account.**

[![License: MIT](https://img.shields.io/badge/License-MIT-1B6B4A.svg?style=flat-square)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-1A1916.svg?style=flat-square)](#)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-100%25_LocalStorage-A63429.svg?style=flat-square)](#privacy-guarantee)
[![Zero Build](https://img.shields.io/badge/Build-None_Required-B87A1E.svg?style=flat-square)](#quick-start)

---

## The "True Cost" Philosophy

A `$19.99/month` subscription is deliberately priced to feel invisible. When you stack twelve of them together, you are not losing pocket change — you are quietly signing away thousands of dollars, weeks of after-tax labor, and a small fortune in lost compounding:

| Metric | What It Actually Means | Example (`$220/mo`) |
| --- | --- | --- |
| **Monthly & Daily Burn** | Normalized recurring cash outflow across weekly, monthly, quarterly, and annual plans | `$220.40/mo` (`$7.25/day`) |
| **Yearly Total** | The real annual invoice hidden behind "small monthly charges" | `$2,644.80/yr` |
| **Life Hours Worked / Yr** | How many hours of after-tax labor you trade every year just to keep the lights on for those subscriptions (at `$35/hr`) | `75.6 hrs` (`9.4 workdays`) |
| **10-Year Compound Opportunity Cost** | What investing that exact monthly burn at 7% annual return (compounded monthly) would become in 10 years | **`$38,148`** |

---

## Features

- **Zero-Login, 100% Private (`localStorage`)** — No accounts, no Plaid/bank linking, no telemetry, no external CDN calls.
- **Instant Reality Check** — Ships with a realistic preloaded demo ledger (~`$220/mo`) plus a 1-click **Clear & Start Fresh** button.
- **30+ Quick-Add Popular Presets** — One-click presets for Netflix, Spotify, YouTube Premium, ChatGPT Plus, Claude Pro, Cursor Pro, GitHub Copilot, iCloud+, Google One, Prime, Figma, Notion, Adobe CC, Gym, Domain/VPS, and more — plus a full custom subscription editor.
- **Multi-Currency Support** — Switch seamlessly between `USD`, `EUR`, `GBP`, `BDT`, `INR`, `CAD`, and `AUD`.
- **Interactive "What-If Cancel" Simulator** — Flip any subscription's toggle switch to strike it out and watch a live **Potential Savings Unlocked** banner compute freed yearly cash, reclaimed life hours, and 10-year compounded wealth gained.
- **Adjustable Financial Assumptions** — Tune your **After-Tax Hourly Rate** and **Expected Annual Return (%)** in real time.
- **Pure SVG Interactive Visualizations**:
  - **Category Breakdown Donut Chart** with interactive hover and click-to-filter
  - **12-Month Renewal Cashflow Bar Chart** highlighting annual/quarterly renewal spike months
  - **Upcoming Renewals Timeline** sorted by next billing date with trial/cancel reminder badges
- **Full Data Portability** — Export & Import JSON backups, Export RFC-4180 CSV spreadsheets, and Export/Copy a clean Markdown Autopsy Report.

---

## Privacy Guarantee

`Subscription Autopsy` is a pure static web application (`index.html`, `styles.css`, `app.js`).
- **Zero network requests** at runtime — it works offline in Airplane Mode.
- **Zero cookies, zero trackers, zero third-party scripts.**
- Every figure stays inside your browser's `localStorage` under `subscription_autopsy_v1` until you export or clear it.

---

## Quick Start

### Run Locally
No build step, no `npm install`, no bundler required:

```bash
git clone https://github.com/YOUR_USERNAME/subscription-autopsy.git
cd subscription-autopsy
# Open index.html directly in any modern browser, or serve locally:
npx serve .
```

### Deploy Free on GitHub Pages

1. Fork or push this repository to your GitHub account.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Your private Subscription Autopsy ledger will be live at `https://YOUR_USERNAME.github.io/subscription-autopsy/` in under 60 seconds.

---

## Compound Math Reference

The 10-Year Opportunity Cost uses the standard monthly-compounded Future Value of an Ordinary Annuity formula:

```text
FV = P × [ ((1 + r / 12)^120 - 1) / (r / 12) ]
```

Where `P` is your normalized monthly burn rate and `r` is your expected annual rate of return (default `0.07`). When `r = 0`, it cleanly falls back to `P × 120`.

---

## License

MIT © 2026 — Free to use, fork, customize, and deploy.

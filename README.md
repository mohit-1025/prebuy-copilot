<div align="center">

# 📦 PreBuy Copilot

**Buy the right inventory. At the right time. Within budget.**

Demand forecast + budget optimizer + risk control in one decision layer — built for hotel inventory buyers who would rather buy with evidence than instinct.

`Next.js 16` · `React 19` · `TypeScript` · `Tailwind CSS v4`

</div>

![PreBuy Copilot hero](public/screenshots/hero.png)

---

## ✨ What it does

Hotel inventory is bought blind. Sold-out nights hide real demand, over-buying burns margin, and budget plans ignore supplier risk. PreBuy Copilot closes that gap with five steps:

| Step | What happens |
| --- | --- |
| 🗂️ **Ingest** | Bookings, searches, events and weather flow into one signal store |
| 📈 **Forecast** | Demand is estimated as a range — P10 / P50 / P90 — not a single guess |
| 🕳️ **Fix sold-outs** | Censored demand hidden by zero availability is recovered before forecasting |
| 🎯 **Optimize** | The best buys are selected under your maximum budget |
| 💰 **Price & time** | Buy price, buy timing and expected sell price are attached to every recommendation |

> **Our edge:** we correct for sold-out demand and price in supplier contract risk, so every rupee in the plan is defensible.

---

## 🖥️ Screenshots

### Ranked buy list in rupees
Tune the focus market, budget slider and risk appetite — the ranked buy list, demand range and backtest targets update instantly.

![Interactive dashboard](public/screenshots/dashboard.png)

### Five steps, one buying decision
From raw demand signal to a purchase order, with sold-out correction built into the pipeline.

![How it works](public/screenshots/how-it-works.png)

### Fully responsive
The whole experience — hero, dashboard and FAQ — works on mobile.

<img src="public/screenshots/mobile.png" alt="Mobile view" width="320" />

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Built with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and [shadcn/ui](https://ui.shadcn.com) components. Fonts are optimized automatically via [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts).

---

## 🧪 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run test:qa` | Lint + typecheck + build + e2e in one go |

---

## 🗂️ Project structure

```
src/
├── app/                  # App Router pages, layout, metadata, OG image
├── components/
│   ├── brand-mark.tsx    # Logo mark
│   ├── inventory-demo.tsx# Interactive buy-planner prototype
│   ├── product-tour.tsx  # Guided tour dialog
│   ├── site-header.tsx   # Sticky navigation
│   └── ui/               # shadcn/ui primitives
└── lib/utils.ts
public/screenshots/       # README screenshots
tests/site.spec.ts        # Playwright e2e + accessibility checks
```

---

## 🗺️ Roadmap

- [x] 🏨 **Hotels** — current prototype
- [ ] ✈️ **Flights** — extend the forecasting and buy workflow
- [ ] 🔌 **Supplier hooks** — connect contract and availability signals

What the backtest must prove: ✅ higher profit · ✅ fewer sold-outs · ✅ less dead stock.

---

## ⚠️ Disclaimer

This is an **interactive prototype with illustrative data**. Profit, sold-out and dead-stock improvements are backtest targets until validated on historical data.

---

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

Made with ❤️ by **Team Infinix** · TBO Hackathon 2026

</div>

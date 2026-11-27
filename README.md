[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rayarvan77/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rayarvan77/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Friday Radar — Real Black Friday Deals, Checked Today

A static deal finder for [make.fun](https://make.fun)'s **Black Friday deal finder** bounty (`black-friday-deal-finder-01`): 36 real Black Friday and Cyber Monday deals, each found and checked on 27 November 2026, with the product, the store, a link to that product at the store, the sale price, the usual price, the discount, when the price was checked, and an honest signal of whether it is really a deal.

## What it does

- **Search** any product, brand or store.
- **Filter** by category (Laptops, Phones, Wearables, Audio, TVs, Gaming, Smart Home, Home, Toys), by store (Amazon, Best Buy, Walmart, Target, Google Store, Lenovo) and by minimum discount (25%+, 40%+, 50%+).
- **Sort** by best deal first, biggest % off, biggest $ saving, or lowest/highest price.
- **Verdict on every deal**: *Real deal · new low*, *Strong price*, *Solid saving* or *Routine sale* — with a one-line reason and the source the price was read from.
- **Deal detail pages** (hash routes, e.g. `#/deal/dyson-v9`) with the full price breakdown and how the price was checked.
- **Phone layout**: the grid collapses to one column and the filters stack on small screens.

## How the deals were checked

Each price was read from a deals roundup or retailer listing that named the store and showed the price (CNN Underscored, USA Today, DealNews, 9to5Google, 2nd Shift, Product Bible, Popular Science, ToolGuider, Bob Vila, Gizmodo, Geekygoo, Durostechx, Pete Matheson, Medium roundups), then re-verified on 27 Nov 2026. The store link on each card opens that exact product at the store. Prices move fast during Black Friday week — the site says so on every card and in the footer.

Friday Radar is independent and not affiliated with any store or brand shown.

## Run it

```sh
# serve app/ with any static server, e.g.:
npx serve app
# or: python3 -m http.server 8080 --directory app
```

Open http://localhost:8080 — no build step, no network requests, everything loads from `app/`.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library. Node 22, stdlib only.
- `app/index.html` — the page shell.
- `app/style.css` — the whole design.
- `app/deals.js` — the 36 deals, each with store, prices, source and verdict.
- `app/filters.js` — filtering, searching and sorting.
- `app/render.js` — deal cards and the detail view.
- `app/app.js` — state, controls and hash routing.
- `app/vendor/` — none; no libraries are used.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `screenshots/` — real renders of the site in Chromium.

## License

MIT — see [LICENSE](LICENSE).

# best-national-statistics-site-20261126-0539
[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Luis-00004/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Luis-00004/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Nusantara Data** — an independent, offline-ready explorer of Indonesia's national statistics:
population, economy, all 38 provinces, health and education. Every figure names its source and year,
mainly BPS (Statistics Indonesia), with the World Bank and the UN where noted.

## What's inside

- **Overview** — headline indicators for 2020–2024 (population, GDP, growth, poverty, unemployment) with a year picker that updates every card and chart.
- **Population** — population trend, age-structure chart (bars or donut toggle), and the ten largest provinces.
- **Economy** — GDP growth and inflation lines, GDP by industry (bars or donut), and 2024 foreign trade.
- **Regions** — all 38 provinces in a sortable, searchable table with island-group filter; click a row for the province's detail (capital, share, area, density).
- **Health & Education** — life expectancy, poverty and unemployment trends, and schooling/literacy bars.

All charts are hand-rolled SVG — no libraries, no network, no build step. The site runs from its own
files on desktop and on a phone.

## Run it

```bash
node serve.ts          # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly in a browser (use the server for the ES modules to load).

## Hand in

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
via `vendor/makefun-frontend.ts`.

## make.fun

Built for the [best-national-statistics-site-20261126-0539 bounty on make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539).

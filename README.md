# StatAtlas China

[![bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/3840633835/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/3840633835/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025)

China in numbers — a national statistics site. 7 pages (Home, Economy, Population, Prices & incomes, Regions, Society, About) on hash routes, plain static files under `app/` — no build step, no network request, works offline on desktop and phone.

Real published figures, each with its source and year: GDP ¥134.91 trillion (+5.0%, 2024), population 1,408.3 million, CPI +0.2%, unemployment 5.1%, income per head ¥41,314, the ten largest provinces, health/schooling/energy — sourced to NBS, GACC, NEA and CAAM. Canvas charts drawn in the browser with no library (line, bar, donut, horizontal-bar). Every control works: search filters the indicator cards, the regions table sorts by column, 10y/5y chart range toggles, CSV download generated in-browser. First load is 7 files, 16,272 bytes gzip-9.

Original design (warm paper, deep ink, vermilion accent, serif display type).

## Run it

Open `app/index.html` in a browser, or serve the folder with any static server:

```sh
npx serve app
```

## Entry

`main.ts` builds the dossier (screenshots + entry) deterministically — see `test_determinism.sh` and `METHODOLOGY.md`.

Built for the [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=makefun&ref=brisk-lark-63-4025) bounty "Make the best national statistics site".

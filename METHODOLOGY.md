# StatAtlas China — methodology

## What it is

StatAtlas China is a national statistics site for China, built from published
figures. It runs as plain static files under `app/` — no build step, no
network request, no account, no tracking. It opens in desktop Chrome and on
a phone. The site is an original design (warm paper, deep ink, one vermilion
accent, serif display type) with original text; the figures are public
statistics, each with the office that published it and the year it describes.

## Pages

- **Home (`#/`)** — six headline indicators (population, GDP, GDP per head,
  CPI, unemployment, disposable income), a GDP-growth chart and a population
  chart, the latest releases, and links into every section. A search box
  filters the indicator cards.
- **Economy (`#/economy`)** — GDP and real growth charts with a 10-year /
  5-year toggle, a sector donut (primary 7.1%, secondary 38.6%, tertiary
  54.3%), goods trade (exports ¥25.45 trillion, imports ¥18.39 trillion) and
  the largest partners, plus R&D, grain, new-energy vehicles and patents.
- **Population (`#/population`)** — the 2015–2024 population trend (peak
  1,412.6 million in 2021, 1,408.3 million in 2024), age structure, births
  and deaths, urbanisation (67.0%) and migrant workers.
- **Prices & incomes (`#/prices`)** — CPI 2015–2024, urban surveyed
  unemployment 2018–2024, and disposable income per head (national, urban,
  rural) with a 2019–2024 table.
- **Regions (`#/regions`)** — the ten largest provinces by GDP, as a bar
  chart and a table that sorts by clicking any column heading.
- **Society (`#/society`)** — health, schooling, research and the
  environment: life expectancy 79.0 years, higher-education enrolment 60.2%,
  wind 521 GW, solar 887 GW, forest coverage 25.09%.
- **About (`#/about`)** — sources, notes on how the figures are compiled,
  and a CSV download of the provincial table and the GDP series, generated in
  the browser from the same data the site shows.

## Sources

- National Bureau of Statistics of China, Statistical Communiqué 2024 and
  China Statistical Yearbook 2024
- General Administration of Customs of China, 2024 trade statistics
- National Energy Administration, 2024 installed capacity
- China Association of Automobile Manufacturers, 2024 production
- National Health Commission; Ministry of Education; CNIPA; National
  Forestry and Grassland Administration

## Notes on the figures

- GDP growth rates are real (price-adjusted) year-on-year changes; GDP
  levels are nominal, in current yuan.
- Provincial GDP per head is computed by this site from the province's GDP
  and its year-end population, rounded to the nearest yuan, and labelled so.
- The urban surveyed unemployment rate is the annual average of the monthly
  surveyed rate and covers urban areas only.
- Population figures are year-end resident population; the 2020 figure
  reflects the Seventh National Census revision.
- Figures are rounded as published; totals may not add up exactly.

## How it is built

- `app/index.html` — the shell: header, navigation, footer.
- `app/style.css` — all styling, including the phone layout.
- `app/data.js` — every figure, with its source and year.
- `app/format.js` — number formatting.
- `app/charts.js` — canvas line, bar, donut and horizontal-bar charts, drawn
  in the browser with no library.
- `app/views.js` — one renderer per page, plus the chart drawing for each.
- `app/main.js` — the hash router and the controls (search, table sorting,
  range toggles, CSV download).
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `serve.ts` — a tiny static server for local testing only.

## Screenshots

Four real renders of the site in headless Chrome (Google Chrome for Testing
159), taken from `shots.json`: the home page and the economy and regions
pages at 1280×800, and the home page at 390×844 on a phone. None was
edited or composited.

## Verification

- `test_determinism.sh` runs `main.ts` twice into two directories and checks
  the outputs are byte-identical, the dossier parses, and the screenshots
  are in place.
- `main.ts` was also run as user `nobody` against a 777 output directory
  with `MAKEFUN_OUTPUT_DIR`, exit 0, output byte-identical.

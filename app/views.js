// Page renderers for StatAtlas. One job: turn the figures in data.js into
// the HTML of each page. Charts are drawn after the HTML is in the page, by
// drawCharts(route, range) below, so the canvases exist when it runs.

import {
  META,
  KEY_INDICATORS,
  GDP_SERIES,
  SECTORS_2024,
  TRADE_2024,
  POPULATION_SERIES,
  AGE_2024,
  VITAL_2024,
  CPI_SERIES,
  UNEMPLOYMENT_SERIES,
  INCOME,
  PROVINCES,
  SOCIETY,
  RELEASES,
} from './data.js';
import { fmt, perCapitaYuan, shortYear } from './format.js';
import { lineChart, barChart, donutChart, hbarList } from './charts.js';

const SOURCE = 'Source: National Bureau of Statistics of China (NBS), 2024.';

function sourceLine(text) {
  return `<p class="source">${text}</p>`;
}

function rangeToggle(current) {
  return `<div class="range" role="group" aria-label="Time range">
    <button data-range="10y" class="${current === '10y' ? 'on' : ''}">10 years</button>
    <button data-range="5y" class="${current === '5y' ? 'on' : ''}">5 years</button>
  </div>`;
}

function card(k) {
  return `<article class="kpi" data-search="${k.label} ${k.value} ${k.unit} ${k.change}">
    <p class="kpi-label">${k.label}</p>
    <p class="kpi-value">${k.value} <span>${k.unit}</span></p>
    <p class="kpi-change">${k.change} · ${k.year}</p>
    <a class="kpi-link" href="#/${k.section}">See ${k.section} →</a>
  </article>`;
}

// ---------------------------------------------------------------- home

export function homeView() {
  const cards = KEY_INDICATORS.map(card).join('');
  const releases = RELEASES.map(
    (r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`,
  ).join('');
  const sections = [
    { href: '#/economy', title: 'Economy', text: 'GDP, growth, sectors and trade — ¥134.91 trillion in 2024, up 5.0%.' },
    { href: '#/population', title: 'Population', text: '1,408.3 million people, an ageing age structure and 67.0% urban.' },
    { href: '#/prices', title: 'Prices & incomes', text: 'CPI +0.2%, unemployment 5.1%, income per head ¥41,314.' },
    { href: '#/regions', title: 'Regions', text: 'The ten largest provinces, from Guangdong ¥14.16 trillion down.' },
    { href: '#/society', title: 'Society', text: 'Health, schooling, research and the energy transition.' },
  ]
    .map((s) => `<a class="section-card" href="${s.href}"><h3>${s.title}</h3><p>${s.text}</p><span>Open →</span></a>`)
    .join('');
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · ${META.country} · ${META.countryZh}</p>
    <h1>China in numbers.</h1>
    <p class="lede">${META.tagline} Population, the economy, prices, the regions and daily life — each figure with the office that published it and the year it describes.</p>
    <div class="hero-search">
      <label for="q">Search the indicators</label>
      <input id="q" type="search" placeholder="Try “GDP”, “income” or “population”…" autocomplete="off">
    </div>
  </section>
  <section aria-label="Key indicators">
    <div class="kpi-grid">${cards}</div>
    ${sourceLine(SOURCE + ' Income is per-capita disposable income.')}
  </section>
  <section class="chart-row">
    <article class="chart-card">
      <h2>Real GDP growth, 2015–2024</h2>
      <div class="chart-wrap"><canvas id="home-gdp" class="chart" height="220" aria-label="Line chart of real GDP growth 2015 to 2024"></canvas></div>
      ${sourceLine('Source: NBS. 2020 growth slowed with the pandemic; 2021 rebounded 8.6%.')}
    </article>
    <article class="chart-card">
      <h2>Population, 2015–2024</h2>
      <div class="chart-wrap"><canvas id="home-pop" class="chart" height="220" aria-label="Line chart of year-end population 2015 to 2024"></canvas></div>
      ${sourceLine('Source: NBS. The population peaked in 2021 and has fallen since.')}
    </article>
  </section>
  <section>
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
  </section>
  <section>
    <h2>Explore the statistics</h2>
    <div class="section-grid">${sections}</div>
  </section>`;
}

// ---------------------------------------------------------------- economy

export function economyView() {
  const tradeRows = TRADE_2024.partners
    .map((p) => `<tr><td>${p.name}</td><td class="num">¥${fmt(p.value, 2)} trillion</td></tr>`)
    .join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Economy</p>
    <h1>The economy in 2024</h1>
    <p class="lede">GDP reached ¥134,908.4 billion, up 5.0% in real terms. GDP per head was ¥95,749. Services now make up more than half of the economy.</p>
  </section>
  <section class="chart-row">
    <article class="chart-card">
      <h2>GDP, trillion yuan</h2>
      ${rangeToggle('10y')}
      <div class="chart-wrap"><canvas id="eco-gdp" class="chart" height="240" aria-label="Bar chart of nominal GDP 2015 to 2024"></canvas></div>
      ${sourceLine(SOURCE)}
    </article>
    <article class="chart-card">
      <h2>Real growth, % a year</h2>
      ${rangeToggle('10y')}
      <div class="chart-wrap"><canvas id="eco-growth" class="chart" height="240" aria-label="Line chart of real GDP growth 2015 to 2024"></canvas></div>
      ${sourceLine('Source: NBS. The 2020 dip and the 2021 rebound are the pandemic years.')}
    </article>
  </section>
  <section class="chart-row">
    <article class="chart-card">
      <h2>What the economy is made of</h2>
      <div class="chart-wrap"><canvas id="eco-sectors" class="chart" height="240" aria-label="Donut chart of GDP by sector"></canvas></div>
      <ul class="legend">
        ${SECTORS_2024.map((s, i) => `<li><span class="sw" style="background:${['#2e7d5b', '#1d5c7a', '#c2410c'][i]}"></span>${s.name} — <b>${s.share}%</b></li>`).join('')}
      </ul>
      ${sourceLine(SOURCE)}
    </article>
    <article class="chart-card">
      <h2>Goods trade, 2024</h2>
      <dl class="facts">
        <div><dt>Exports</dt><dd>¥25.45 trillion, +7.1%</dd></div>
        <div><dt>Imports</dt><dd>¥18.39 trillion, +2.3%</dd></div>
        <div><dt>Total trade</dt><dd>¥43.85 trillion</dd></div>
        <div><dt>Surplus</dt><dd>¥7.06 trillion</dd></div>
      </dl>
      <h3>Largest partners, trillion yuan</h3>
      <div class="chart-wrap"><canvas id="eco-trade" class="chart" height="150" aria-label="Bar list of largest trade partners"></canvas></div>
      ${sourceLine('Source: General Administration of Customs of China, 2024.')}
    </article>
  </section>
  <section>
    <h2>Research and industry</h2>
    <dl class="facts">
      <div><dt>R&D spending</dt><dd>¥3.61 trillion — 2.68% of GDP</dd></div>
      <div><dt>Grain output</dt><dd>706.50 million tonnes</dd></div>
      <div><dt>New-energy vehicles produced</dt><dd>12.88 million</dd></div>
      <div><dt>Invention patents granted</dt><dd>1.05 million</dd></div>
    </dl>
    ${sourceLine('Sources: NBS; China Association of Automobile Manufacturers; CNIPA, 2024.')}
  </section>`;
}

// ---------------------------------------------------------------- population

export function populationView() {
  return `
  <section class="page-head">
    <p class="eyebrow">Population</p>
    <h1>1,408.3 million people</h1>
    <p class="lede">The population fell by 1.39 million in 2024, the third year of decline. 67.0% now live in urban areas, and 22.0% are aged 60 or over.</p>
  </section>
  <section class="chart-row">
    <article class="chart-card">
      <h2>Year-end population, millions</h2>
      ${rangeToggle('10y')}
      <div class="chart-wrap"><canvas id="pop-trend" class="chart" height="240" aria-label="Line chart of year-end population 2015 to 2024"></canvas></div>
      ${sourceLine('Source: NBS. The peak was 1,412.6 million at the end of 2021.')}
    </article>
    <article class="chart-card">
      <h2>Age structure, 2024</h2>
      <div class="chart-wrap"><canvas id="pop-age" class="chart" height="240" aria-label="Bar list of age groups"></canvas></div>
      ${sourceLine('Source: NBS. Shares are of the total population; the 65+ group is part of the 60+ group.')}
    </article>
  </section>
  <section>
    <h2>Births, deaths and the cities</h2>
    <dl class="facts">
      <div><dt>Births in 2024</dt><dd>9.54 million — 6.77 per 1,000 people</dd></div>
      <div><dt>Deaths in 2024</dt><dd>10.93 million — 7.76 per 1,000 people</dd></div>
      <div><dt>Natural change</dt><dd>−0.99 per 1,000 people</dd></div>
      <div><dt>Urban population</dt><dd>943.5 million (67.0%)</dd></div>
      <div><dt>Rural population</dt><dd>464.8 million (33.0%)</dd></div>
      <div><dt>Migrant workers</dt><dd>299.7 million</dd></div>
    </dl>
    ${sourceLine(SOURCE)}
  </section>`;
}

// ---------------------------------------------------------------- prices & incomes

export function pricesView() {
  const incomeRows = [2019, 2020, 2021, 2022, 2023, 2024]
    .map(
      (y) => `<tr><td>${y}</td><td class="num">¥${fmt(INCOME.national[y])}</td><td class="num">¥${fmt(INCOME.urban[y])}</td><td class="num">¥${fmt(INCOME.rural[y])}</td></tr>`,
    )
    .join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Prices &amp; incomes</p>
    <h1>Prices barely moved; incomes rose</h1>
    <p class="lede">Consumer prices rose 0.2% in 2024, the same as in 2023. Urban surveyed unemployment averaged 5.1%. Disposable income per head reached ¥41,314.</p>
  </section>
  <section class="chart-row">
    <article class="chart-card">
      <h2>Consumer prices, % a year</h2>
      ${rangeToggle('10y')}
      <div class="chart-wrap"><canvas id="pri-cpi" class="chart" height="240" aria-label="Line chart of CPI 2015 to 2024"></canvas></div>
      ${sourceLine('Source: NBS, annual average CPI.')}
    </article>
    <article class="chart-card">
      <h2>Urban surveyed unemployment, %</h2>
      <div class="chart-wrap"><canvas id="pri-unemp" class="chart" height="240" aria-label="Line chart of urban surveyed unemployment 2018 to 2024"></canvas></div>
      ${sourceLine('Source: NBS, annual average of the monthly surveyed rate.')}
    </article>
  </section>
  <section>
    <h2>Disposable income per head, yuan</h2>
    <div class="chart-wrap"><canvas id="pri-income" class="chart" height="220" aria-label="Bar chart of disposable income per head in 2024"></canvas></div>
    <table class="data-table">
      <thead><tr><th>Year</th><th>National</th><th>Urban</th><th>Rural</th></tr></thead>
      <tbody>${incomeRows}</tbody>
    </table>
    ${sourceLine('Source: NBS. Urban income per head is 2.3 times rural income.')}
  </section>`;
}

// ---------------------------------------------------------------- regions

export function regionsView() {
  const rows = PROVINCES.map((p) => {
    const pc = perCapitaYuan(p.gdp, p.pop);
    return `<tr><td>${p.name}</td><td class="num" data-sort="${p.gdp}">¥${fmt(p.gdp, 2)} trillion</td><td class="num" data-sort="${p.pop}">${fmt(p.pop, 1)} million</td><td class="num" data-sort="${pc}">¥${fmt(pc)}</td></tr>`;
  }).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Regions</p>
    <h1>The ten largest provinces</h1>
    <p class="lede">Guangdong and Jiangsu each pass ¥13 trillion of GDP. Click a column heading to sort the table. Per-capita GDP is computed from the province's GDP and population.</p>
  </section>
  <section>
    <div class="chart-wrap"><canvas id="reg-top" class="chart" height="260" aria-label="Bar chart of the ten largest provinces by GDP"></canvas></div>
    ${sourceLine('Source: NBS, 2024 provincial GDP.')}
  </section>
  <section>
    <table class="data-table sortable" id="prov-table">
      <thead><tr><th data-key="name">Province</th><th data-key="gdp">GDP</th><th data-key="pop">Population</th><th data-key="pc">GDP per head</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${sourceLine('Source: NBS 2024. Population is year-end 2024; GDP per head is computed from GDP ÷ population.')}
  </section>`;
}

// ---------------------------------------------------------------- society

export function societyView() {
  const items = SOCIETY.map(
    (s) => `<article class="fact-card"><p class="fact-value">${s.value}</p><p class="fact-label">${s.label}</p><p class="fact-meta">${s.year} · ${s.source}</p></article>`,
  ).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Society</p>
    <h1>Health, schooling and the environment</h1>
    <p class="lede">Life expectancy is 79.0 years. Six in ten young people now enter higher education, and solar capacity passed wind in 2024.</p>
  </section>
  <section>
    <div class="fact-grid">${items}</div>
    ${sourceLine('Sources: National Health Commission; Ministry of Education; NBS; CNIPA; CAAM; National Energy Administration; National Forestry and Grassland Administration.')}
  </section>
  <section>
    <h2>The energy transition in one line</h2>
    <p>Wind capacity stood at 521 GW and solar at 887 GW at the end of 2024, and 12.88 million new-energy vehicles rolled off production lines — the most of any year. Forest coverage reached 25.09%.</p>
    ${sourceLine('Sources: National Energy Administration; CAAM; National Forestry and Grassland Administration, 2024.')}
  </section>`;
}

// ---------------------------------------------------------------- about

export function aboutView() {
  const sources = META.sources.map((s) => `<li>${s}</li>`).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">About this site</p>
    <h1>How the numbers are made</h1>
    <p class="lede">StatAtlas is an independent atlas of China's published statistics. It is not affiliated with any government office. Every figure on this site names the office that published it and the year it describes.</p>
  </section>
  <section>
    <h2>Sources</h2>
    <ul class="source-list">${sources}</ul>
  </section>
  <section>
    <h2>Notes on the figures</h2>
    <ul class="notes">
      <li>GDP growth rates are real (price-adjusted) year-on-year changes. GDP levels are nominal, in current yuan.</li>
      <li>Provincial GDP per head is computed by this site from the province's GDP and its year-end population, rounded to the nearest yuan.</li>
      <li>The urban surveyed unemployment rate is the annual average of the monthly surveyed rate; it covers urban areas only.</li>
      <li>Population figures are year-end resident population. The 2020 figure reflects the Seventh National Census revision.</li>
      <li>Figures are rounded as published; totals may not add up exactly because of rounding.</li>
    </ul>
  </section>
  <section>
    <h2>Take the data with you</h2>
    <p>Download the provincial table and the GDP series as a CSV file, generated from the same data this site shows. It works offline — the file is made in your browser, nothing is sent anywhere.</p>
    <button id="csv-btn" class="btn">Download the data (CSV)</button>
    <p id="csv-note" class="source" aria-live="polite"></p>
  </section>
  <section>
    <h2>About StatAtlas</h2>
    <p>StatAtlas is an original design and text, built from public statistics. The charts are drawn in your browser from the figures in the site's own files. No account, no tracking, no network request: the whole site works offline.</p>
  </section>`;
}

// ---------------------------------------------------------------- chart drawing

function sliceRange(series, range) {
  return range === '5y' ? series.slice(-5) : series;
}

function pointsOf(series, key, formatTip) {
  return series.map((d) => ({ x: shortYear(d.year), y: d[key], tip: formatTip(d) }));
}

// Draw every chart on the current page. `range` is '10y' or '5y'.
export function drawCharts(route, range = '10y') {
  const byId = (id) => document.getElementById(id);
  if (route === '' || route === 'home') {
    const gdp = byId('home-gdp');
    if (gdp) lineChart(gdp, pointsOf(GDP_SERIES, 'growth', (d) => `${d.year}: ${d.growth}%`), { yLabel: (v) => v + '%' });
    const pop = byId('home-pop');
    if (pop) lineChart(pop, pointsOf(POPULATION_SERIES, 'pop', (d) => `${d.year}: ${d.pop}M`), { yMin: 1350, yLabel: (v) => fmt(v) });
  }
  if (route === 'economy') {
    const gdp = byId('eco-gdp');
    if (gdp) barChart(gdp, sliceRange(GDP_SERIES, range).map((d) => ({ x: shortYear(d.year), y: d.level, tip: fmt(d.level, 1) })), { yLabel: (v) => '¥' + v + 'T' });
    const growth = byId('eco-growth');
    if (growth) lineChart(growth, pointsOf(sliceRange(GDP_SERIES, range), 'growth', (d) => `${d.year}: ${d.growth}%`), { yLabel: (v) => v + '%' });
    const sec = byId('eco-sectors');
    if (sec) donutChart(sec, SECTORS_2024.map((s, i) => ({ name: s.name, value: s.share, color: ['#2e7d5b', '#1d5c7a', '#c2410c'][i] })), '54.3%');
    const trade = byId('eco-trade');
    if (trade) hbarList(trade, TRADE_2024.partners.map((p) => ({ name: p.name, value: p.value, tip: '¥' + fmt(p.value, 2) + 'T' })), { color: '#1d5c7a' });
  }
  if (route === 'population') {
    const trend = byId('pop-trend');
    if (trend) lineChart(trend, pointsOf(sliceRange(POPULATION_SERIES, range), 'pop', (d) => `${d.year}: ${d.pop}M`), { yMin: range === '5y' ? 1400 : 1350, yLabel: (v) => fmt(v) });
    const age = byId('pop-age');
    if (age) hbarList(age, AGE_2024.map((a) => ({ name: a.group, value: a.million, tip: `${fmt(a.million, 1)}M · ${a.share}%` })), { color: '#c2410c' });
  }
  if (route === 'prices') {
    const cpi = byId('pri-cpi');
    if (cpi) lineChart(cpi, pointsOf(sliceRange(CPI_SERIES, range), 'cpi', (d) => `${d.year}: +${d.cpi}%`), { yMin: 0, yLabel: (v) => v + '%' });
    const un = byId('pri-unemp');
    if (un) lineChart(un, pointsOf(UNEMPLOYMENT_SERIES, 'rate', (d) => `${d.year}: ${d.rate}%`), { yMin: 4, yLabel: (v) => v + '%' });
    const inc = byId('pri-income');
    if (inc) barChart(inc, [
      { x: 'National', y: INCOME.national[2024], tip: '¥41,314' },
      { x: 'Urban', y: INCOME.urban[2024], tip: '¥54,188' },
      { x: 'Rural', y: INCOME.rural[2024], tip: '¥23,119' },
    ], { yLabel: (v) => '¥' + fmt(v / 1000) + 'k' });
  }
  if (route === 'regions') {
    const top = byId('reg-top');
    if (top) barChart(top, PROVINCES.map((p) => ({ x: p.name.slice(0, 5), y: p.gdp, tip: fmt(p.gdp, 2) })), { yLabel: (v) => '¥' + v + 'T' });
  }
}

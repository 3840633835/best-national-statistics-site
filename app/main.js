// Router and controls for StatAtlas. One job: turn a hash route into a
// page, and wire the controls that page offers (search, sorting, range
// toggles, CSV download). Every control here does what it says.

import { META, GDP_SERIES, PROVINCES } from './data.js';
import { fmt } from './format.js';
import {
  homeView,
  economyView,
  populationView,
  pricesView,
  regionsView,
  societyView,
  aboutView,
  drawCharts,
} from './views.js';

const ROUTES = {
  '': homeView,
  home: homeView,
  economy: economyView,
  population: populationView,
  prices: pricesView,
  regions: regionsView,
  society: societyView,
  about: aboutView,
};

const TITLES = {
  '': 'China in numbers',
  home: 'China in numbers',
  economy: 'Economy',
  population: 'Population',
  prices: 'Prices & incomes',
  regions: 'Regions',
  society: 'Society',
  about: 'About this site',
};

let range = '10y';
let sortKey = null;
let sortDir = 1;

function currentRoute() {
  return location.hash.replace(/^#\/?/, '').split('?')[0];
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const view = ROUTES[route] || homeView;
  const app = document.getElementById('app');
  app.innerHTML = view();
  document.title = `${TITLES[route] || 'China in numbers'} — ${META.brand} ${META.country}`;
  document.querySelectorAll('nav a').forEach((a) => {
    const r = a.getAttribute('href').replace(/^#\/?/, '');
    a.classList.toggle('active', r === route || (r === '' && (route === '' || route === 'home')));
    if (r === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  drawCharts(route, range);
  wireControls(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls(route) {
  // Range toggles on chart pages: re-draw the charts with the chosen span.
  document.querySelectorAll('.range button').forEach((b) => {
    b.addEventListener('click', () => {
      range = b.dataset.range;
      document.querySelectorAll('.range button').forEach((x) => x.classList.toggle('on', x === b));
      drawCharts(route, range);
    });
  });

  // Home search: filter the indicator cards by their text.
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      const needle = q.value.trim().toLowerCase();
      document.querySelectorAll('.kpi').forEach((card) => {
        card.style.display = !needle || card.dataset.search.toLowerCase().includes(needle) ? '' : 'none';
      });
    });
  }

  // Regions table: click a heading to sort by that column, again to reverse.
  const table = document.getElementById('prov-table');
  if (table) {
    table.querySelectorAll('th[data-key]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.key;
        sortDir = sortKey === key ? -sortDir : 1;
        sortKey = key;
        const rows = [...table.querySelectorAll('tbody tr')];
        const index = { name: 0, gdp: 1, pop: 2, pc: 3 }[key];
        rows.sort((a, b) => {
          const av = a.children[index].dataset.sort ?? a.children[index].textContent;
          const bv = b.children[index].dataset.sort ?? b.children[index].textContent;
          const an = parseFloat(av);
          const bn = parseFloat(bv);
          const cmp = Number.isNaN(an) || Number.isNaN(bn) ? String(av).localeCompare(String(bv)) : an - bn;
          return cmp * sortDir;
        });
        table.querySelector('tbody').append(...rows);
        table.querySelectorAll('th').forEach((x) => x.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', sortDir === 1 ? 'ascending' : 'descending');
      });
    });
  }

  // About page: download the provincial table and the GDP series as CSV.
  const csvBtn = document.getElementById('csv-btn');
  if (csvBtn) {
    csvBtn.addEventListener('click', () => {
      const lines = ['Province,GDP (trillion yuan),Population (million),GDP per head (yuan, computed)'];
      PROVINCES.forEach((p) => {
        lines.push(`${p.name},${p.gdp},${p.pop},${Math.round((p.gdp / p.pop) * 1e6)}`);
      });
      lines.push('');
      lines.push('Year,GDP (trillion yuan),Real growth (%)');
      GDP_SERIES.forEach((d) => lines.push(`${d.year},${d.level},${d.growth}`));
      lines.push('');
      lines.push('Sources: National Bureau of Statistics of China, 2024. GDP per head computed by StatAtlas.');
      const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'statatlas-china-data.csv';
      a.click();
      URL.revokeObjectURL(a.href);
      document.getElementById('csv-note').textContent = 'Downloaded statatlas-china-data.csv — 10 provinces and the 2015–2024 GDP series.';
    });
  }
}

window.addEventListener('hashchange', render);
render();

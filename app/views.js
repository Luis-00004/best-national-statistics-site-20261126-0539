// Nusantara Data — page views. Each view is a function of the shared state
// (selected year, chart type, table filters) and returns plain HTML; mount()
// wires the controls after the HTML is placed in the page.

import { YEARS, NATIONAL, AGE_STRUCTURE, SECTORS_2024, TRADE_2024, EDUCATION, PROVINCES, ISLANDS, density, totalPop, fmtMillions, fmtInt } from './data.js';
import { barChart, lineChart, donutChart, legend } from './charts.js';

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function seriesPoints(series) {
  return YEARS.map((y) => ({ x: String(y), y: series[y] }));
}

function kpi(label, value, sub, amber) {
  return `<div class="kpi${amber ? ' amber' : ''}"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

// ---------------- Overview ----------------
export function viewHome(state) {
  const y = state.year;
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6);
  return `
  <section class="page-head">
    <h1>Indonesia in numbers</h1>
    <p class="lede">Thirty-eight provinces, one archipelago, 281 million people. This overview gathers the
    headline figures for the year you pick — population, the economy, and how people live — each with its
    source and year, so you can check every number.</p>
  </section>
  <div class="controls" role="group" aria-label="Choose a year">
    <div><label for="year-select">Year</label>
      <select id="year-select">${yearOptions(y)}</select></div>
    <p style="margin:0;font-size:0.9rem;color:var(--ink-soft)">Change the year and every card, chart and table on this page updates.</p>
  </div>
  <div class="kpi-grid">
    ${kpi('Population', fmtMillions(NATIONAL.population[y]), `BPS projection, ${y} · growth ${NATIONAL.popGrowth[y].toFixed(2)}%`)}
    ${kpi('GDP (nominal)', 'Rp ' + fmtInt(NATIONAL.gdpNominal[y]) + ' trillion', `BPS national accounts, ${y}`, true)}
    ${kpi('GDP growth', NATIONAL.gdpGrowth[y].toFixed(2) + '%', `Real, year on year · BPS, ${y}`)}
    ${kpi('GDP per capita', '$' + fmtInt(NATIONAL.gdpPerCapita[y]), `BPS, ${y}`)}
    ${kpi('Poverty rate', NATIONAL.poverty[y].toFixed(2) + '%', `September · BPS Susenas, ${y}`, true)}
    ${kpi('Unemployment', NATIONAL.unemployment[y].toFixed(2) + '%', `August · BPS Sakernas, ${y}`)}
  </div>
  <div class="grid-2 wide-left">
    <div class="card">
      <h2>GDP growth, 2020–${y}</h2>
      <p>Real GDP growth rebounded from the pandemic contraction of 2020 and has held near 5% since 2022.</p>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.gdpGrowth).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(1) + '%' })}</div>
      <p class="source">Source: BPS, national accounts (constant 2010 prices). 2020: −2.07% · 2021: 3.69% · 2022: 5.31% · 2023: 5.05% · 2024: 5.03%.</p>
    </div>
    <div class="card">
      <h2>Largest provinces, 2024</h2>
      <p>Java holds more than half of all Indonesians; West Java alone has more people than most countries.</p>
      <div class="chart-wrap">${barChart(top.map((p) => ({ label: p.name, value: p.pop })), (v) => v.toFixed(1) + ' m', { labelW: 110 })}</div>
      <p class="source">Source: BPS, mid-2024 population estimates. Total of all 38 provinces: ${totalPop().toFixed(1)} million.</p>
    </div>
  </div>
  <div class="card">
    <h2>What to explore next</h2>
    <p><a href="#/population">Population</a> — who lives where, and how the age structure is shifting. &nbsp;
    <a href="#/economy">Economy</a> — what Indonesia makes, earns and trades. &nbsp;
    <a href="#/regions">Regions</a> — every province, sortable and searchable. &nbsp;
    <a href="#/wellbeing">Health &amp; Education</a> — how long people live and how far they study.</p>
    <p class="source">Figures use the BPS series unless labelled otherwise. Population for 2024 is the BPS
    projection (281.6 million); the UN estimate for the same year is 283.5 million.</p>
  </div>`;
}

// ---------------- Population ----------------
export function viewPopulation(state) {
  const y = state.year;
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const chart = state.chartType === 'donut'
    ? `<div class="chart-wrap">${donutChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), '2024')}</div>${legend(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), (v) => v.toFixed(1) + '%')}`
    : `<div class="chart-wrap">${barChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), (v) => v.toFixed(1) + '%', { labelW: 120 })}</div>`;
  return `
  <section class="page-head">
    <h1>Population</h1>
    <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed to about 1% a year,
    the working-age share is near its peak, and the share aged 65 and over is rising every year.</p>
  </section>
  <div class="controls">
    <div><label for="year-select">Year</label><select id="year-select">${yearOptions(y)}</select></div>
    <div><label>Age-structure chart</label>
      <div class="toggle-group" role="group" aria-label="Chart type">
        <button type="button" data-chart="bars" aria-pressed="${state.chartType !== 'donut'}">Bars</button>
        <button type="button" data-chart="donut" aria-pressed="${state.chartType === 'donut'}">Donut</button>
      </div></div>
  </div>
  <div class="kpi-grid">
    ${kpi('Population in ' + y, fmtMillions(NATIONAL.population[y]), 'BPS projection · 2020 census: 270.20 m')}
    ${kpi('Annual growth', NATIONAL.popGrowth[y].toFixed(2) + '%', `BPS, ${y}`, true)}
    ${kpi('Median age', '31.1 years', 'UN World Population Prospects, 2024')}
  </div>
  <div class="grid-2">
    <div class="card">
      <h2>Population, 2020–2024</h2>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.population).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(0) + ' m', color: '#2e8a6a' })}</div>
      <p class="source">Source: BPS, 2020 Population Census and 2020–2050 projection.</p>
    </div>
    <div class="card">
      <h2>Age structure, 2024</h2>
      <p>Two in three Indonesians are of working age (15–64) — the demographic dividend — while children
      are a shrinking share and older people a growing one.</p>
      ${chart}
      <p class="source">Source: UN World Population Prospects 2024. Shares: 0–14: 24.6% · 15–64: 68.1% · 65+: 7.3%.</p>
    </div>
  </div>
  <div class="card">
    <h2>Ten largest provinces, mid-2024</h2>
    <div class="chart-wrap">${barChart(top10.map((p) => ({ label: p.name, value: p.pop })), (v) => v.toFixed(1) + ' m', { labelW: 150 })}</div>
    <p class="source">Source: BPS, mid-2024 population estimates. West Java (50.35 m) has more people than Spain.</p>
  </div>`;
}

// ---------------- Economy ----------------
export function viewEconomy(state) {
  const y = state.year;
  const sectorView = state.chartType === 'bars'
    ? `<div class="chart-wrap">${barChart(SECTORS_2024.slice(0, 8).map((s) => ({ label: s.name, value: s.share })), (v) => v.toFixed(1) + '%', { labelW: 190 })}</div>`
    : `<div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:center"><div class="chart-wrap">${donutChart(SECTORS_2024.map((s) => ({ label: s.name, value: s.share })), 'GDP 2024')}</div>${legend(SECTORS_2024.map((s) => ({ label: s.name, value: s.share })), (v) => v.toFixed(1) + '%')}</div>`;
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">Southeast Asia's largest economy: about $1.4 trillion of output in 2024, growing just over 5%
    a year, led by manufacturing and trade, with inflation back near 1.6%.</p>
  </section>
  <div class="controls">
    <div><label for="year-select">Year</label><select id="year-select">${yearOptions(y)}</select></div>
    <div><label>Sector chart</label>
      <div class="toggle-group" role="group" aria-label="Chart type">
        <button type="button" data-chart="bars" aria-pressed="${state.chartType === 'bars'}">Bars</button>
        <button type="button" data-chart="donut" aria-pressed="${state.chartType === 'donut'}">Donut</button>
      </div></div>
  </div>
  <div class="kpi-grid">
    ${kpi('GDP growth in ' + y, NATIONAL.gdpGrowth[y].toFixed(2) + '%', 'Real, year on year · BPS')}
    ${kpi('Nominal GDP', 'Rp ' + fmtInt(NATIONAL.gdpNominal[y]) + ' trillion', `BPS, ${y}`, true)}
    ${kpi('Inflation', NATIONAL.inflation[y].toFixed(2) + '%', `CPI, December year on year · BPS, ${y}`)}
  </div>
  <div class="grid-2">
    <div class="card">
      <h2>GDP growth, 2020–${y}</h2>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.gdpGrowth).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(1) + '%' })}</div>
      <p class="source">Source: BPS national accounts. The 2020 contraction (−2.07%) was the pandemic year.</p>
    </div>
    <div class="card">
      <h2>Inflation, 2020–${y}</h2>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.inflation).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(1) + '%', color: '#b23a2e' })}</div>
      <p class="source">Source: BPS consumer price index. The 2022 spike (5.51%) followed the fuel-price adjustment.</p>
    </div>
  </div>
  <div class="card">
    <h2>What makes up GDP, 2024</h2>
    ${sectorView}
    <p class="source">Source: BPS national accounts, share of nominal GDP. Manufacturing is the largest single
    industry at 18.7%; services together are more than half of the economy.</p>
  </div>
  <div class="card" style="margin-top:1rem">
    <h2>Trade in goods, 2024</h2>
    <ul class="stat-list">
      <li><span>Exports</span><span class="v">US$ ${TRADE_2024.exports.toFixed(1)} billion</span></li>
      <li><span>Imports</span><span class="v">US$ ${TRADE_2024.imports.toFixed(1)} billion</span></li>
      <li><span>Trade surplus</span><span class="v">US$ ${TRADE_2024.surplus.toFixed(1)} billion</span></li>
    </ul>
    <p class="source">Source: BPS foreign trade statistics, 2024. Main exports: coal, palm oil, nickel products, electronics.</p>
  </div>`;
}

// ---------------- Regions ----------------
function filteredProvinces(state) {
  let list = PROVINCES.filter((p) => {
    const okIsland = state.island === 'All' || p.island === state.island;
    const q = state.query.trim().toLowerCase();
    const okQuery = !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q);
    return okIsland && okQuery;
  });
  const dir = state.sortDir === 'desc' ? -1 : 1;
  const key = state.sortKey;
  list = [...list].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name);
    if (key === 'pop') return dir * (a.pop - b.pop);
    if (key === 'density') return dir * (density(a) - density(b));
    if (key === 'area') return dir * (a.area - b.area);
    return 0;
  });
  return list;
}

export function viewRegions(state) {
  const list = filteredProvinces(state);
  const sel = state.selected ? PROVINCES.find((p) => p.name === state.selected) : null;
  const arrow = (key) => (state.sortKey === key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');
  const detail = sel ? `
    <div class="detail-box" id="province-detail">
      <h2>${sel.name}</h2>
      <ul class="stat-list">
        <li><span>Capital</span><span class="v">${sel.capital}</span></li>
        <li><span>Island group</span><span class="v">${sel.island}</span></li>
        <li><span>Population (mid-2024)</span><span class="v">${sel.pop.toFixed(2)} million</span></li>
        <li><span>Share of Indonesia</span><span class="v">${((sel.pop / totalPop()) * 100).toFixed(1)}%</span></li>
        <li><span>Land area</span><span class="v">${fmtInt(sel.area)} km²</span></li>
        <li><span>Density</span><span class="v">${fmtInt(density(sel))} people/km²</span></li>
      </ul>
      <p class="source">Source: BPS, mid-2024 population estimates and provincial areas. Click another row to compare.</p>
    </div>` : `
    <div class="callout"><p style="margin:0"><strong>Pick a province.</strong> Click any row in the table to see its
    capital, population share, area and density here. West Java is the largest (50.35 million); Jakarta is the
    densest (about 16,100 people per km²).</p></div>`;
  return `
  <section class="page-head">
    <h1>Regions: all 38 provinces</h1>
    <p class="lede">Every province, one table. Search by name or capital, filter by island group, and sort by
    population, density or area. Click a row for the province's detail.</p>
  </section>
  ${detail}
  <div class="controls">
    <div><label for="region-search">Search province or capital</label>
      <input type="search" id="region-search" placeholder="e.g. Papua, Bandung…" value="${state.query.replace(/"/g, '&quot;')}"></div>
    <div><label for="island-filter">Island group</label>
      <select id="island-filter">${ISLANDS.map((i) => `<option${i === state.island ? ' selected' : ''}>${i}</option>`).join('')}</select></div>
    <p style="margin:0;font-size:0.9rem;color:var(--ink-soft)">${list.length} of 38 provinces shown · provinces sum to ${totalPop().toFixed(1)} million (national total 281.6 m; the gap is rounding)</p>
  </div>
  <div class="table-wrap">
    <table class="data-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province${arrow('name')}</button></th>
        <th><button type="button" data-sort="pop">Population (m)${arrow('pop')}</button></th>
        <th>Capital</th>
        <th>Island group</th>
        <th><button type="button" data-sort="area">Area (km²)${arrow('area')}</button></th>
        <th><button type="button" data-sort="density">Density /km²${arrow('density')}</button></th>
      </tr></thead>
      <tbody>
        ${list.map((p) => `<tr data-province="${p.name}" class="${state.selected === p.name ? 'selected' : ''}">
          <td><strong>${p.name}</strong></td><td class="num">${p.pop.toFixed(2)}</td>
          <td style="text-align:left">${p.capital}</td><td style="text-align:left">${p.island}</td>
          <td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td></tr>`).join('') || '<tr><td colspan="6">No province matches that search.</td></tr>'}
      </tbody>
    </table>
  </div>
  <p class="source">Source: BPS, Statistical Yearbook of Indonesia 2025 (mid-2024 estimates). Density is
  population divided by land area, computed on this page.</p>`;
}

// ---------------- Health & Education ----------------
export function viewWellbeing(state) {
  const y = state.year;
  const maxEdu = Math.max(...EDUCATION.map((e) => e.rate));
  return `
  <section class="page-head">
    <h1>Health &amp; Education</h1>
    <p class="lede">Indonesians live longer than ever — life expectancy reached 74.15 years in 2024 — and nearly
    every child is in primary school. The gaps that remain are in secondary completion and in health outside Java.</p>
  </section>
  <div class="controls">
    <div><label for="year-select">Year</label><select id="year-select">${yearOptions(y)}</select></div>
  </div>
  <div class="kpi-grid">
    ${kpi('Life expectancy', NATIONAL.lifeExpectancy[y].toFixed(2) + ' years', `At birth · BPS, ${y}`)}
    ${kpi('Adult literacy', NATIONAL.literacy.toFixed(1) + '%', 'Age 15+ · World Bank WDI, 2020', true)}
    ${kpi('Poverty rate', NATIONAL.poverty[y].toFixed(2) + '%', `September · BPS Susenas, ${y}`)}
  </div>
  <div class="grid-2">
    <div class="card">
      <h2>Life expectancy, 2020–${y}</h2>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.lifeExpectancy).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(1), color: '#2e8a6a' })}</div>
      <p class="source">Source: BPS. Women live about 4–5 years longer than men (about 76 vs 71 years in 2024).</p>
    </div>
    <div class="card">
      <h2>Poverty and unemployment, 2020–${y}</h2>
      <div class="chart-wrap">${lineChart(seriesPoints(NATIONAL.poverty).filter((p) => Number(p.x) <= y), { tick: (v) => v.toFixed(1) + '%', color: '#b23a2e' })}</div>
      <p class="source">Source: BPS Susenas (poverty, September) and Sakernas (unemployment, August). Poverty hit
      its lowest recorded level, 8.57%, in September 2024 — about 24.1 million people.</p>
    </div>
  </div>
  <div class="card">
    <h2>Schooling and literacy</h2>
    ${EDUCATION.map((e) => `<div class="bar-row"><span>${e.level}</span><div class="bar-track"><div class="bar-fill" style="width:${((e.rate / maxEdu) * 100).toFixed(1)}%"></div></div><span class="bar-val">${e.rate.toFixed(1)}%</span></div>`).join('')}
    <p class="source">Source: World Bank World Development Indicators (gross enrolment; literacy from BPS via WDI).
    Years shown per indicator: primary 2024, secondary 2024, tertiary 2023, adult literacy 2020, youth literacy 2022.</p>
  </div>
  <div class="card" style="margin-top:1rem">
    <h2>How to read these numbers</h2>
    <p>Life expectancy and poverty come from BPS surveys (Susenas and Sakernas) and are published every six
    months. Enrolment is gross — it can pass 100% when pupils outside the official age group are enrolled.
    Literacy is the share of people aged 15 and over who can read and write a simple sentence.</p>
    <p class="source">Sources: BPS; World Bank WDI; UN Population Division.</p>
  </div>`;
}

// ---------------- Wiring ----------------
export function mount(route, state, rerender) {
  const yearSel = document.getElementById('year-select');
  if (yearSel) yearSel.addEventListener('change', () => { state.year = Number(yearSel.value); rerender(); });
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => { state.chartType = btn.dataset.chart; rerender(); });
  });
  const search = document.getElementById('region-search');
  if (search) search.addEventListener('input', () => { state.query = search.value; rerender(true); });
  const island = document.getElementById('island-filter');
  if (island) island.addEventListener('change', () => { state.island = island.value; rerender(); });
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else { state.sortKey = key; state.sortDir = key === 'name' ? 'asc' : 'desc'; }
      rerender();
    });
  });
  document.querySelectorAll('[data-province]').forEach((row) => {
    row.addEventListener('click', () => { state.selected = row.dataset.province; rerender(); });
  });
}

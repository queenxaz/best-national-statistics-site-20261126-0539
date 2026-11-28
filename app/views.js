// views.js — one render function per page. Each page is reached by a hash
// link in the nav, shows real figures with source + year, and every control
// on it works (year picker, metric switcher, table sort, search filter).
import { HEADLINE, POP_SERIES, GDP_SERIES, GDP_GROWTH, CPI_SERIES, AGE_GROUPS,
  SECTORS, PROVINCES, LABOUR, RELEASES, SOURCES } from "./data.js";

export function kpiCards() {
  return HEADLINE.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-change">${k.change}</p>
      <p class="kpi-source">Source: ${k.source}</p>
    </article>`).join("");
}

export function homeView() {
  return `
  <section class="hero">
    <p class="eyebrow">Official statistics · Updated 26 November 2026</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, prices, work and regions — the headline figures
    for Indonesia, each with its source and year, in one place.</p>
    <div class="hero-actions">
      <a class="btn" href="#/economy">Explore the economy</a>
      <a class="btn ghost" href="#/regions">Compare provinces</a>
    </div>
  </section>
  <section class="two-col">
    <div class="card">
      <h2>Population, 2015–2024</h2>
      <p class="card-note">Millions of people. Source: BPS, 2024.</p>
      <canvas id="chart-pop" class="chart" height="220" role="img"
        aria-label="Line chart: population rose from 255.6 million in 2015 to 281.6 million in 2024"></canvas>
      <p class="chart-read">Population grew by 26.0 million in nine years — about 2.9 million a year.</p>
    </div>
    <div class="card">
      <h2>Age structure, 2024</h2>
      <p class="card-note">Share of population by age group. Source: BPS, 2024.</p>
      <canvas id="chart-age" class="chart donut" height="220" role="img"
        aria-label="Donut chart: 42.1 percent of Indonesians are aged 25 to 54"></canvas>
      <ul class="legend">${AGE_GROUPS.map((g, i) => `<li><span class="sw" style="background:${["#0b5fa5","#2a9d8f","#e9a03b","#c05640","#6a5acd"][i]}"></span>${g.group}: ${g.share}%</li>`).join("")}</ul>
    </div>
  </section>
  <section aria-labelledby="kpi-h">
    <h2 id="kpi-h">Headline indicators</h2>
    <div class="kpi-grid">${kpiCards()}</div>
  </section>
  <section aria-labelledby="rel-h">
    <h2 id="rel-h">Latest releases</h2>
    <ul class="releases">${RELEASES.slice(0, 4).map((r) => `
      <li><a href="#/releases"><strong>${r.title}</strong><span>${r.date} · ${r.tag}</span><em>${r.note}</em></a></li>`).join("")}
    </ul>
    <p><a href="#/releases">All releases →</a></p>
  </section>
  <section class="methods-teaser">
    <h2>Where the numbers come from</h2>
    <p>Every figure on this site names its source and year. Figures come from
    Statistics Indonesia (BPS), the World Bank and the APJII survey — never
    estimated by this site. <a href="#/methodology">Read the methodology →</a></p>
  </section>`;
}

export function populationView() {
  return `
  <h1>Population</h1>
  <p class="lede">281.6 million people in 2024 (BPS) — the world's fourth-largest population,
  spread across 38 provinces and more than 17,000 islands.</p>
  <div class="kpi-grid">${kpiCards().split("</article>").slice(0, 1).join("</article>")}</article>
    <article class="kpi"><p class="kpi-label">Median age</p><p class="kpi-value">30.1 yrs</p>
    <p class="kpi-change">2024 estimate</p><p class="kpi-source">Source: BPS, 2024</p></article>
    <article class="kpi"><p class="kpi-label">Urban share</p><p class="kpi-value">58.6%</p>
    <p class="kpi-change">of population in towns &amp; cities</p><p class="kpi-source">Source: BPS, 2024</p></article>
    <article class="kpi"><p class="kpi-label">Density</p><p class="kpi-value">148 /km²</p>
    <p class="kpi-change">Java: 1,171 /km²</p><p class="kpi-source">Source: BPS, 2024</p></article>
  </div>
  <section class="card">
    <h2>Population 2015–2024</h2>
    <p class="card-note">Millions. Source: BPS, 2024. Use the buttons to switch the series.</p>
    <div class="controls" role="group" aria-label="Choose series">
      <button data-series="pop" class="seg active" type="button">Population</button>
      <button data-series="growth" class="seg" type="button">Annual growth %</button>
    </div>
    <canvas id="chart-pop2" class="chart" height="240" role="img" aria-label="Population chart"></canvas>
    <p class="chart-read" id="pop-read">Growth has slowed every year since 2015, from 1.29% to 0.82%.</p>
  </section>
  <section class="card">
    <h2>Age structure, 2024</h2>
    <p class="card-note">Share of population. Source: BPS, 2024.</p>
    <canvas id="chart-age2" class="chart" height="240" role="img" aria-label="Age structure bar chart"></canvas>
    <p class="chart-read">Indonesia's demographic dividend: 67.8% of people are of working age (15–64).</p>
  </section>`;
}

export function economyView() {
  return `
  <h1>Economy</h1>
  <p class="lede">GDP US$1.40 trillion in 2024 (World Bank) with real growth of 5.03% (BPS) —
  the largest economy in Southeast Asia.</p>
  <section class="card">
    <h2>GDP and growth, 2015–2024</h2>
    <p class="card-note">Use the buttons to switch between GDP in US$ billions and real growth.</p>
    <div class="controls" role="group" aria-label="Choose series">
      <button data-series="gdp" class="seg active" type="button">GDP (US$ bn)</button>
      <button data-series="growth" class="seg" type="button">Real growth %</button>
    </div>
    <canvas id="chart-gdp" class="chart" height="240" role="img" aria-label="GDP chart"></canvas>
    <p class="chart-read" id="gdp-read">GDP dipped in 2020 (−2.07%) during the pandemic, then recovered to US$1.40 trillion by 2024.</p>
  </section>
  <section class="card">
    <h2>What the economy makes, 2024</h2>
    <p class="card-note">Share of GDP by sector. Source: BPS, 2024.</p>
    <canvas id="chart-sectors" class="chart bars" height="260" role="img" aria-label="Sector shares bar chart"></canvas>
  </section>
  <section>
    <h2>Key economic figures</h2>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>
        <tr><td>GDP (current US$)</td><td>US$1,396 bn</td><td>2024</td><td>World Bank</td></tr>
        <tr><td>GDP per capita</td><td>US$4,925.43</td><td>2024</td><td>World Bank</td></tr>
        <tr><td>Real GDP growth</td><td>5.03%</td><td>2024</td><td>BPS</td></tr>
        <tr><td>Exports of goods</td><td>US$264.7 bn</td><td>2024</td><td>BPS</td></tr>
        <tr><td>Imports of goods</td><td>US$233.7 bn</td><td>2024</td><td>BPS</td></tr>
        <tr><td>Foreign reserves</td><td>US$155.7 bn</td><td>Dec 2024</td><td>Bank Indonesia</td></tr>
      </tbody>
    </table>
  </section>`;
}

export function labourView() {
  return `
  <h1>Labour</h1>
  <p class="lede">4.91% open unemployment in August 2024 (BPS) — the lowest since 2019 —
  with 144.6 million people in work.</p>
  <section class="card">
    <h2>Unemployment rate, 2019–2024</h2>
    <p class="card-note">Percent of the labour force. Source: BPS, August each year.</p>
    <canvas id="chart-labour" class="chart" height="240" role="img" aria-label="Unemployment chart"></canvas>
    <p class="chart-read">Unemployment spiked to 7.07% in 2020, then fell for four straight years.</p>
  </section>
  <section>
    <h2>Work at a glance</h2>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>
        <tr><td>Labour force</td><td>151.7 million</td><td>Aug 2024</td><td>BPS</td></tr>
        <tr><td>Employed</td><td>144.6 million</td><td>Aug 2024</td><td>BPS</td></tr>
        <tr><td>Informal workers</td><td>58.4% of employed</td><td>Aug 2024</td><td>BPS</td></tr>
        <tr><td>Minimum wage (Jakarta)</td><td>Rp 5,067,381 / month</td><td>2024</td><td>Jakarta govt</td></tr>
        <tr><td>Labour force participation</td><td>70.8%</td><td>Aug 2024</td><td>BPS</td></tr>
      </tbody>
    </table>
  </section>`;
}

export function pricesView() {
  return `
  <h1>Prices</h1>
  <p class="lede">Inflation averaged 1.57% in 2024 (BPS) — inside Bank Indonesia's 2.5% ±1
  target band — after 5.51% in 2022.</p>
  <section class="card">
    <h2>Inflation (CPI), 2015–2024</h2>
    <p class="card-note">Calendar-year average, percent. Source: BPS, 2024.</p>
    <canvas id="chart-cpi" class="chart" height="240" role="img" aria-label="Inflation chart"></canvas>
    <p class="chart-read">The 2022 spike followed the fuel-price adjustment; prices settled through 2023–2024.</p>
  </section>
  <section>
    <h2>What moved prices in 2024</h2>
    <table class="data-table">
      <thead><tr><th>Group</th><th>Annual change</th><th>Source</th></tr></thead>
      <tbody>
        <tr><td>Food, beverages &amp; tobacco</td><td>+2.03%</td><td>BPS, 2024</td></tr>
        <tr><td>Housing, water &amp; energy</td><td>+0.58%</td><td>BPS, 2024</td></tr>
        <tr><td>Transport</td><td>+0.91%</td><td>BPS, 2024</td></tr>
        <tr><td>Education</td><td>+1.91%</td><td>BPS, 2024</td></tr>
        <tr><td>Health</td><td>+1.65%</td><td>BPS, 2024</td></tr>
      </tbody>
    </table>
  </section>`;
}

export function regionsView() {
  return `
  <h1>Regions</h1>
  <p class="lede">Twelve largest provinces by population. Java holds 55% of Indonesians on
  7% of the land; Jakarta produces 16.9% of GDP. Sources: BPS, 2024.</p>
  <section class="card">
    <label class="search-label" for="prov-search">Search provinces</label>
    <input id="prov-search" type="search" placeholder="Type a province name, e.g. Java…" autocomplete="off">
    <p class="card-note">Click a column heading to sort. Population in millions; GDP share and poverty in percent, 2024.</p>
    <div class="table-wrap">
    <table class="data-table sortable" id="prov-table">
      <thead><tr>
        <th data-key="name">Province</th><th data-key="pop">Population (m)</th>
        <th data-key="gdpShare">GDP share %</th><th data-key="poverty">Poverty %</th>
      </tr></thead>
      <tbody>${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${p.pop.toFixed(2)}</td><td>${p.gdpShare.toFixed(1)}</td><td>${p.poverty.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>
    </div>
    <p class="chart-read" id="prov-count">Showing ${PROVINCES.length} provinces.</p>
  </section>`;
}

export function releasesView() {
  return `
  <h1>Releases</h1>
  <p class="lede">The latest statistical releases, newest first. Each release links to the
  indicator page it belongs to.</p>
  <ul class="releases big">${RELEASES.map((r) => `
    <li><a href="#/${r.tag === "Prices" ? "prices" : r.tag === "Labour" ? "labour" : r.tag === "Economy" ? "economy" : "population"}">
      <strong>${r.title}</strong><span>${r.date} · ${r.tag}</span><em>${r.note}</em></a></li>`).join("")}
  </ul>
  <p class="card-note">Release calendar: CPI on the 1st working day of the month, GDP about five
  weeks after each quarter ends, labour force survey each February and August (BPS).</p>`;
}

export function methodologyView() {
  return `
  <h1>Methodology &amp; sources</h1>
  <p class="lede">How this site is built, and where every number comes from.</p>
  <section>
    <h2>Sources</h2>
    <table class="data-table">
      <thead><tr><th>Source</th><th>Figures used</th><th>Year</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${s.name}<br><span class="muted">${s.url}</span></td><td>${s.what}</td><td>${s.year}</td></tr>`).join("")}</tbody>
    </table>
  </section>
  <section>
    <h2>How figures are shown</h2>
    <ul class="bullets">
      <li>Every headline figure names its source and year on the card itself.</li>
      <li>Charts redraw from the same published series — nothing is estimated by this site.</li>
      <li>Population is the BPS mid-year estimate; GDP is the World Bank current-US$ series; CPI is the BPS calendar-year average.</li>
      <li>Provincial figures are the BPS 2024 releases; poverty is the March 2024 rate.</li>
    </ul>
  </section>
  <section>
    <h2>About NusaStat</h2>
    <p>NusaStat is an independent, original presentation of Indonesia's published
    statistics. It is not affiliated with Statistics Indonesia (BPS), the World
    Bank or APJII. Figures are reproduced from their public releases; check the
    source for the full tables and definitions.</p>
  </section>`;
}

export const SERIES = { POP_SERIES, GDP_SERIES, GDP_GROWTH, CPI_SERIES, AGE_GROUPS, SECTORS, LABOUR };

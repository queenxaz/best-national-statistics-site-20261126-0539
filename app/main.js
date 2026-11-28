// main.js — hash router and page wiring. One job: turn a hash route into a
// rendered page, draw its charts, and wire its controls.
import { drawLineChart, drawBarChart, drawDonut } from "./charts.js";
import { homeView, populationView, economyView, labourView, pricesView,
  regionsView, releasesView, methodologyView, SERIES } from "./views.js";
import { PROVINCES } from "./data.js";

const app = document.getElementById("app");
const COLORS = ["#0b5fa5", "#2a9d8f", "#e9a03b", "#c05640", "#6a5acd"];

const ROUTES = {
  "/": homeView, "/population": populationView, "/economy": economyView,
  "/labour": labourView, "/prices": pricesView, "/regions": regionsView,
  "/releases": releasesView, "/methodology": methodologyView,
};

function fmtMillions(v) { return v.toFixed(1); }
function fmtUsd(v) { return v.toLocaleString("en-US"); }
function fmtPct(v) { return v.toFixed(2) + "%"; }

function draw(id, fn) {
  const c = document.getElementById(id);
  if (c) fn(c);
}

function wireSeriesButtons(canvasId, readId, defs, initial) {
  const buttons = document.querySelectorAll("[data-series]");
  let current = initial;
  const render = (key) => {
    const d = defs[key];
    draw(canvasId, (c) => drawLineChart(c, d.series, { format: d.format, color: d.color }));
    const read = document.getElementById(readId);
    if (read) read.textContent = d.read;
    buttons.forEach((b) => b.classList.toggle("active", b.dataset.series === key));
    current = key;
  };
  buttons.forEach((b) => b.addEventListener("click", () => render(b.dataset.series)));
  render(current);
}

function wireRegions() {
  const input = document.getElementById("prov-search");
  const table = document.getElementById("prov-table");
  const count = document.getElementById("prov-count");
  if (!table) return;
  const tbody = table.querySelector("tbody");
  let rows = [...PROVINCES];
  let sortKey = "pop", sortDir = -1;
  function paint() {
    const q = (input.value || "").toLowerCase();
    const shown = rows.filter((p) => p.name.toLowerCase().includes(q));
    tbody.innerHTML = shown.map((p) =>
      `<tr><td>${p.name}</td><td>${p.pop.toFixed(2)}</td><td>${p.gdpShare.toFixed(1)}</td><td>${p.poverty.toFixed(2)}</td></tr>`).join("");
    count.textContent = `Showing ${shown.length} of ${PROVINCES.length} provinces.`;
  }
  input.addEventListener("input", paint);
  table.querySelectorAll("th[data-key]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      sortDir = (sortKey === key) ? -sortDir : (key === "name" ? 1 : -1);
      sortKey = key;
      rows.sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * sortDir);
      paint();
    });
  });
  rows.sort((a, b) => b.pop - a.pop);
  paint();
}

function render() {
  const hash = location.hash.replace(/^#/, "") || "/";
  const view = ROUTES[hash] || ROUTES["/"];
  app.innerHTML = view();
  document.querySelectorAll("nav a").forEach((a) =>
    a.classList.toggle("current", a.getAttribute("href") === "#" + hash));
  window.scrollTo(0, 0);
  if (hash === "/") {
    draw("chart-pop", (c) => drawLineChart(c, SERIES.POP_SERIES, { format: fmtMillions }));
    draw("chart-age", (c) => drawDonut(c, SERIES.AGE_GROUPS.map((g) => ({ value: g.share })), COLORS));
  }
  if (hash === "/population") {
    wireSeriesButtons("chart-pop2", "pop-read", {
      pop: { series: SERIES.POP_SERIES, format: fmtMillions, read: "Growth has slowed every year since 2015, from 1.29% to 0.82%." },
      growth: { series: SERIES.POP_SERIES.map((p, i, a) => ({ year: p.year, value: i === 0 ? 1.29 : ((p.value - a[i - 1].value) / a[i - 1].value) * 100 })), format: fmtPct, read: "Annual growth fell from 1.29% (2015) to 0.82% (2024) — a steady slowdown." },
    }, "pop");
    draw("chart-age2", (c) => drawBarChart(c, SERIES.AGE_GROUPS.map((g) => ({ label: g.group, value: g.share })), { format: (v) => v.toFixed(1) + "%" }));
  }
  if (hash === "/economy") {
    wireSeriesButtons("chart-gdp", "gdp-read", {
      gdp: { series: SERIES.GDP_SERIES, format: fmtUsd, color: "#0b5fa5", read: "GDP dipped in 2020 (−2.07%) during the pandemic, then recovered to US$1.40 trillion by 2024." },
      growth: { series: SERIES.GDP_GROWTH, format: fmtPct, color: "#2a9d8f", read: "Real growth has held near 5% since 2022 — 5.31%, 5.05%, then 5.03% in 2024." },
    }, "gdp");
    draw("chart-sectors", (c) => drawBarChart(c, SERIES.SECTORS.map((s) => ({ label: s.sector, value: s.share })), { format: (v) => v.toFixed(1) + "%" }));
  }
  if (hash === "/labour") {
    draw("chart-labour", (c) => drawLineChart(c, SERIES.LABOUR.map((l) => ({ year: l.year, value: l.rate })), { format: fmtPct, color: "#2a9d8f" }));
  }
  if (hash === "/prices") {
    draw("chart-cpi", (c) => drawLineChart(c, SERIES.CPI_SERIES, { format: fmtPct, color: "#c05640" }));
  }
  if (hash === "/regions") wireRegions();
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => { render(); });
render();

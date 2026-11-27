// Friday Radar — app wiring.
// One job: hold the filter state, listen to the controls and the hash route,
// and re-render the grid. All deal math lives in filters.js, all HTML in
// render.js, all data in deals.js.

import { CHECKED_AT, CHECKED_NOTE, DEALS, CATEGORIES, STORES } from "./deals.js";
import { filterAndSort, dealStats } from "./filters.js";
import { dealCard, dealDetail, emptyState } from "./render.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "best" };

const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("categories");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("discount");
const sortEl = document.getElementById("sort");

function buildChips() {
  categoryEl.innerHTML = CATEGORIES.map(
    (c) =>
      `<button type="button" class="chip-btn${c === state.category ? " active" : ""}" data-cat="${c}">${c}</button>`,
  ).join("");
  storeEl.innerHTML = STORES.map(
    (s) => `<option value="${s}"${s === state.store ? " selected" : ""}>${s === "All" ? "All stores" : s}</option>`,
  ).join("");
}

function renderStats() {
  const s = dealStats(DEALS);
  document.getElementById("stat-deals").textContent = s.count;
  document.getElementById("stat-avg").textContent = s.avgPct + "%";
  document.getElementById("stat-saved").textContent =
    "$" + s.totalSaved.toLocaleString("en-US");
  document.getElementById("stat-stores").textContent = s.stores;
  document.getElementById("checked-note").textContent = CHECKED_NOTE;
}

function renderGrid() {
  const shown = filterAndSort(DEALS, state);
  countEl.textContent = `Showing ${shown.length} of ${DEALS.length} deals`;
  grid.innerHTML = shown.length ? shown.map(dealCard).join("") : emptyState();
}

function renderRoute() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  const detailEl = document.getElementById("detail");
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      detailEl.innerHTML = dealDetail(deal);
      detailEl.hidden = false;
      document.getElementById("finder").hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  detailEl.hidden = true;
  detailEl.innerHTML = "";
  document.getElementById("finder").hidden = false;
  renderGrid();
}

function readStateFromUrl() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) state.query = params.get("q");
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) state.category = params.get("cat");
}

searchEl.addEventListener("input", () => {
  state.query = searchEl.value;
  renderGrid();
});
categoryEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-cat]");
  if (!btn) return;
  state.category = btn.dataset.cat;
  buildChips();
  renderGrid();
});
storeEl.addEventListener("change", () => {
  state.store = storeEl.value;
  renderGrid();
});
discountEl.addEventListener("change", () => {
  state.minDiscount = Number(discountEl.value);
  renderGrid();
});
sortEl.addEventListener("change", () => {
  state.sort = sortEl.value;
  renderGrid();
});
window.addEventListener("hashchange", renderRoute);

readStateFromUrl();
buildChips();
renderStats();
renderRoute();

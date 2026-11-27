// Friday Radar — rendering.
// One job: turn deals into HTML. It builds deal cards, the detail view and
// the empty state. It never fetches anything and never touches the filters.

import { CHECKED_AT } from "./deals.js";
import { discountPct, savedAmount } from "./filters.js";
import { VERDICTS } from "./deals.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict] || VERDICTS.solid;
  return `<span class="verdict verdict-${v.tone}">${esc(v.label)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `
<article class="card" data-id="${esc(deal.id)}">
  <div class="card-top">
    <span class="chip">${esc(deal.category)}</span>
    <span class="store">${esc(deal.store)}</span>
  </div>
  <h3 class="card-name"><a href="#/deal/${esc(deal.id)}">${esc(deal.name)}</a></h3>
  <div class="prices">
    <span class="sale">${money(deal.sale)}</span>
    <span class="usual"><s>${money(deal.usual)}</s></span>
    <span class="pct">−${pct}%</span>
  </div>
  <p class="saved">You save ${money(saved)}</p>
  <p class="why">${esc(deal.why)}</p>
  ${verdictBadge(deal)}
  <p class="meta">Checked ${esc(CHECKED_AT)} · Source: ${esc(deal.source)}</p>
  <a class="cta" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} ↗</a>
</article>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `
<section class="detail">
  <p class="back"><a href="#/">← Back to all deals</a></p>
  <div class="detail-head">
    <span class="chip">${esc(deal.category)}</span>
    <span class="store">${esc(deal.store)}</span>
    ${verdictBadge(deal)}
  </div>
  <h2>${esc(deal.name)}</h2>
  <div class="detail-prices">
    <div><span class="label">Sale price</span><span class="sale big">${money(deal.sale)}</span></div>
    <div><span class="label">Usual price</span><span class="usual big"><s>${money(deal.usual)}</s></span></div>
    <div><span class="label">Discount</span><span class="pct big">−${pct}%</span></div>
    <div><span class="label">You save</span><span class="saved big">${money(saved)}</span></div>
  </div>
  <h3>Is it really a deal?</h3>
  <p class="why-big">${esc(deal.why)}</p>
  <h3>How we checked it</h3>
  <p class="meta-big">Price read from ${esc(deal.source)} and re-verified ${esc(CHECKED_AT)}.
  The store link opens this exact product at ${esc(deal.store)} — sale prices can
  change or sell out, so confirm the live price before you buy.</p>
  <a class="cta big" href="${esc(deal.url)}" target="_blank" rel="noopener">See it at ${esc(deal.store)} ↗</a>
</section>`;
}

export function emptyState() {
  return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}

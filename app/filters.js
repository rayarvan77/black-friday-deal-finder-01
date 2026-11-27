// Friday Radar — filtering, searching and sorting.
// One job: take the deal list plus the user's choices and hand back the
// deals to show, in the order to show them. No DOM work lives here.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.max(0, +(deal.usual - deal.sale).toFixed(2));
}

export function verdictRank(deal) {
  // Best verdict first when sorting by "best deal": new low beats strong,
  // strong beats solid, solid beats routine.
  return { low: 0, strong: 1, solid: 2, routine: 3 }[deal.verdict] ?? 2;
}

export function applyFilters(deals, state) {
  const query = (state.query || "").trim().toLowerCase();
  const minPct = Number(state.minDiscount || 0);
  return deals.filter((deal) => {
    if (state.category && state.category !== "All" && deal.category !== state.category) return false;
    if (state.store && state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < minPct) return false;
    if (query) {
      const haystack = `${deal.name} ${deal.brand} ${deal.category} ${deal.store}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function applySort(deals, sortKey) {
  const list = [...deals];
  switch (sortKey) {
    case "discount":
      return list.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
    case "savings":
      return list.sort((a, b) => savedAmount(b) - savedAmount(a));
    case "price-low":
      return list.sort((a, b) => a.sale - b.sale);
    case "price-high":
      return list.sort((a, b) => b.sale - a.sale);
    case "best":
    default:
      return list.sort(
        (a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a),
      );
  }
}

export function filterAndSort(deals, state) {
  return applySort(applyFilters(deals, state), state.sort || "best");
}

export function dealStats(deals) {
  if (!deals.length) return { count: 0, avgPct: 0, totalSaved: 0, stores: 0 };
  const totalSaved = deals.reduce((sum, d) => sum + savedAmount(d), 0);
  const avgPct = Math.round(deals.reduce((sum, d) => sum + discountPct(d), 0) / deals.length);
  const stores = new Set(deals.map((d) => d.store)).size;
  return { count: deals.length, avgPct, totalSaved: Math.round(totalSaved), stores };
}

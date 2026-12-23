// Exhaustive subset search. Within a subset: give each supplier its MOQ, then fill cheapest first.
function allocate(group, qty) {
  let left = qty - group.reduce((n, s) => n + s.moq, 0)
  if (left < 0) return null // combined minimum orders exceed the requirement
  const parts = [...group].sort((a, b) => a.price - b.price || a.distance - b.distance).map((s) => {
    const extra = Math.min(left, s.stock - s.moq)
    left -= extra
    return { supplier: s, qty: s.moq + extra }
  })
  const filled = qty - left
  const sum = (f) => parts.reduce((n, p) => n + f(p), 0)
  const cost = sum((p) => p.qty * p.supplier.price)
  return {
    key: group.map((s) => s.id).join('+'), parts, filled, remaining: left, cost,
    avg: cost / filled,
    distance: sum((p) => p.qty * p.supplier.distance) / filled,
    rating: sum((p) => p.qty * p.supplier.rating) / filled,
  }
}

export function findMatches(list, { product, quantity, radius }) {
  const qty = Math.floor(Number(quantity))
  if (!(qty > 0)) return []
  const eligible = list
    .filter((s) => s.product === product && s.distance <= radius && s.moq <= s.stock && s.stock > 0)
    .sort((a, b) => a.price - b.price).slice(0, 14) // caps work at 16,383 subsets
  let all = []
  for (let mask = 1; mask < 1 << eligible.length; mask++) {
    const plan = allocate(eligible.filter((_, i) => mask & (1 << i)), qty)
    if (plan) all.push(plan)
  }
  if (!all.length) return []
  const best = Math.max(...all.map((p) => p.filled))
  all = all.filter((p) => p.filled === best)
  // Drop plans where a smaller group of the same suppliers is at least as cheap.
  all = all.filter((p) => !all.some((o) => o.parts.length < p.parts.length && o.cost <= p.cost &&
    o.parts.every((x) => p.parts.some((y) => y.supplier.id === x.supplier.id))))
  const min = Math.min(...all.map((p) => p.cost))
  // Lower is better: price premium, distance, unreliability and number of suppliers.
  const score = (p) => (p.cost / min - 1) * 10 + p.distance / radius * 0.3 + (5 - p.rating) * 0.4 + p.parts.length * 0.08
  return all.sort((a, b) => score(a) - score(b) || a.key.localeCompare(b.key))
}

import test from 'node:test'
import assert from 'node:assert/strict'
import { findMatches } from './src/utils/match.js'
import { suppliers } from './src/data/suppliers.js'
const req = { product: 'Office Chairs', quantity: 1000, radius: 20 }

test('full plans respect stock, MOQ and radius', () => {
  const plans = findMatches(suppliers, req)
  assert.ok(plans.length)
  for (const p of plans) {
    assert.equal(p.filled, 1000)
    for (const { supplier: s, qty } of p.parts) assert.ok(qty >= s.moq && qty <= s.stock && s.distance <= 20)
  }
  assert.equal(Math.min(...plans.map((p) => p.cost)), 2395000)
})
test('reports a shortfall', () => {
  assert.equal(findMatches(suppliers, { ...req, quantity: 5000 })[0].remaining, 3400)
})

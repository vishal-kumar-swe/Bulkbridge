import { createContext, useContext, useEffect, useState } from 'react'
import { suppliers } from '../data/suppliers'

const KEY = 'bulkbridge-v1'
const initial = {
  suppliers, rfqs: [], selected: [],
  requirements: [{ product: 'Office Chairs', quantity: 1000, location: 'Bengaluru', radius: 20 }],
}
const load = () => {
  try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return initial }
}
const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  }, [state])
  const patch = (fn) => setState((s) => ({ ...s, ...fn(s) }))
  const update = (key, id, changes) => patch((s) => ({ [key]: s[key].map((x) => (x.id === id ? { ...x, ...changes } : x)) }))
  const actions = {
    submitRequirement: (r) => patch((s) => ({
      selected: [], requirements: [r, ...s.requirements.filter((o) => JSON.stringify(o) !== JSON.stringify(r))].slice(0, 5),
    })),
    toggleSelected: (id) => patch((s) => ({
      selected: s.selected.includes(id) ? s.selected.filter((x) => x !== id) : [...s.selected, id].slice(0, 4),
    })),
    addRfq: (rfq) => patch((s) => ({ rfqs: [{ ...rfq, id: `rfq-${Date.now()}`, status: 'Pending', date: new Date().toISOString() }, ...s.rfqs] })),
    updateRfq: (id, changes) => update('rfqs', id, changes),
    updateSupplier: (id, changes) => update('suppliers', id, changes),
    reset: () => setState(initial),
  }
  return <Ctx.Provider value={{ ...state, requirement: state.requirements[0], ...actions }}>{children}</Ctx.Provider>
}

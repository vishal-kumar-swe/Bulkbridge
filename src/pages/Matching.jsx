import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { findMatches } from '../utils/match'
import { money } from '../utils/format'
import FillBar from '../components/FillBar'
import { Empty } from '../components/ui'
const views = { 'Best balance': null, 'Lowest cost': (a, b) => a.cost - b.cost, 'Nearest': (a, b) => a.distance - b.distance, 'Fewest suppliers': (a, b) => a.parts.length - b.parts.length || a.cost - b.cost, 'Highest rated': (a, b) => b.rating - a.rating }
export default function Matching() {
  const { suppliers, requirement: r } = useStore()
  const [view, setView] = useState('Best balance')
  const plans = findMatches(suppliers, r)
  const shown = views[view] ? [...plans].sort(views[view]) : plans
  return (
    <div className="wrap space-y-4">
      <div><h1 className="h1">{r.quantity} {r.product}</h1><p className="text-steel">Within {r.radius} km of {r.location}. <Link className="underline" to="/buyer">Change requirement</Link></p></div>
      <div className="flex flex-wrap gap-2">{Object.keys(views).map((v) => <button key={v} aria-pressed={v === view} className={v === view ? 'btn' : 'btn-alt'} onClick={() => setView(v)}>{v}</button>)}</div>
      {!plans.length && <Empty>No supplier can take this order. Try a larger radius or quantity (minimum orders apply).</Empty>}
      {plans[0]?.remaining > 0 && <p role="alert" className="panel border-signal">Only a partial order is possible. The closest option leaves {plans[0].remaining} units unfilled.</p>}
      {shown.slice(0, 5).map((p, i) => (
        <article key={p.key} className="panel space-y-3">
          <h2 className="font-bold">Option {i + 1}: {p.parts.length} supplier{p.parts.length > 1 && 's'}, {money(p.cost)}</h2>
          <FillBar parts={p.parts} total={r.quantity} />
          <p className="text-sm text-steel">{p.filled} filled, {p.remaining} remaining. Average {money(p.avg)} per unit, {p.distance.toFixed(1)} km, rated {p.rating.toFixed(1)}. Product cost only.</p>
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <tbody>{p.parts.map(({ supplier: s, qty }) => (
              <tr key={s.id} className="border-t border-line">
                <td className="py-2 pr-3 font-medium">{s.name}</td><td className="pr-3">{qty} × {money(s.price)}</td><td className="pr-3">{money(qty * s.price)}</td>
                <td className="text-right"><Link className="underline" to={`/rfqs?supplier=${s.id}&qty=${qty}`}>Request quote</Link></td>
              </tr>
            ))}</tbody>
          </table></div>
        </article>
      ))}
    </div>
  )
}

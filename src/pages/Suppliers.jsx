import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { Field, Verified, Empty } from '../components/ui'
import { money } from '../utils/format'
const sorts = { 'Price: low to high': (a, b) => a.price - b.price, 'Nearest': (a, b) => a.distance - b.distance, 'Most stock': (a, b) => b.stock - a.stock, 'Highest rated': (a, b) => b.rating - a.rating }
export default function Suppliers() {
  const { suppliers, requirement, selected, toggleSelected } = useStore()
  const [f, setF] = useState({ q: requirement.product, price: '', distance: requirement.radius, stock: '', rating: '', sort: 'Price: low to high' })
  const bind = (k) => ({ className: 'field', value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) })
  const shown = suppliers.filter((s) => `${s.name} ${s.product} ${s.area}`.toLowerCase().includes(f.q.toLowerCase())
    && (!f.price || s.price <= Number(f.price)) && (!f.distance || s.distance <= Number(f.distance))
    && s.stock >= Number(f.stock) && s.rating >= Number(f.rating)).sort(sorts[f.sort])
  return (
    <div className="wrap">
      <h1 className="h1">Suppliers</h1>
      <div className="panel my-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Field label="Search"><input {...bind('q')} placeholder="Product, name, area" /></Field>
        <Field label="Max price (₹)"><input type="number" min="0" {...bind('price')} /></Field>
        <Field label="Max distance (km)"><input type="number" min="0" {...bind('distance')} /></Field>
        <Field label="Min stock"><input type="number" min="0" {...bind('stock')} /></Field>
        <Field label="Min rating"><input type="number" min="0" max="5" step="0.1" {...bind('rating')} /></Field>
        <Field label="Sort by"><select {...bind('sort')}>{Object.keys(sorts).map((s) => <option key={s}>{s}</option>)}</select></Field>
      </div>
      <p className="mb-3 flex items-center justify-between text-sm"><span>{shown.length} results. {selected.length}/4 selected.</span><Link className="btn" to="/compare">Compare selected</Link></p>
      {!shown.length && <Empty>No suppliers match. Clear the search or widen a filter.</Empty>}
      <div className="grid-cards">
        {shown.map((s) => (
          <article key={s.id} className={`panel space-y-2 ${selected.includes(s.id) ? 'ring-2 ring-ink' : ''}`}>
            <h2 className="font-bold">{s.name}</h2>
            <p className="text-sm text-steel">{s.product}, {s.area}, {s.distance} km</p>
            <p className="text-2xl font-extrabold">{money(s.price)} <span className="text-sm font-normal text-steel">per unit</span></p>
            <p className="text-sm">{s.stock} in stock, MOQ {s.moq}<br />Rated {s.rating}/5, delivery about {s.days} days</p>
            <Verified on={s.verified} />
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm"><input type="checkbox" checked={selected.includes(s.id)} disabled={!selected.includes(s.id) && selected.length >= 4} onChange={() => toggleSelected(s.id)} /> Compare</label>
              <Link className="btn-alt" to={`/rfqs?supplier=${s.id}`}>Request quote</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

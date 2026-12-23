import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/Store'
import { PRODUCTS } from '../data/suppliers'
import { findMatches } from '../utils/match'
import { Field } from '../components/ui'
export default function Buyer() {
  const { requirement, requirements, suppliers, submitRequirement } = useStore()
  const [form, setForm] = useState(requirement)
  const go = useNavigate()
  const bind = (k) => ({ className: 'field', required: true, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  const nearby = suppliers.filter((s) => s.product === form.product && s.distance <= form.radius)
  const plans = findMatches(suppliers, form)
  const submit = (e) => {
    e.preventDefault()
    submitRequirement({ ...form, quantity: Number(form.quantity), radius: Number(form.radius) })
    go('/matching')
  }
  return (
    <div className="wrap">
      <h1 className="h1">Welcome, buyer</h1>
      <p className="mb-6 text-steel">What do you need in bulk?</p>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <form onSubmit={submit} className="panel grid gap-4 sm:grid-cols-2">
          <Field label="Product"><select {...bind('product')}>{PRODUCTS.map((p) => <option key={p}>{p}</option>)}</select></Field>
          <Field label="Quantity"><input type="number" min="1" step="1" {...bind('quantity')} /></Field>
          <Field label="Delivery location"><input {...bind('location')} /></Field>
          <Field label="Search radius (km)"><input type="number" min="1" max="100" {...bind('radius')} /></Field>
          <button className="btn-hi sm:col-span-2">Find supplier matches</button>
          <p className="text-sm text-steel sm:col-span-2">Demo distances are fixed Bengaluru estimates and do not change with the location text.</p>
        </form>
        <aside className="panel space-y-2">
          <p><b className="text-3xl">{nearby.length}</b> suppliers in range</p>
          <p><b className="text-3xl">{nearby.reduce((n, s) => n + s.stock, 0)}</b> units in stock</p>
          <p><b className="text-3xl">{plans[0]?.remaining === 0 ? plans.length : 0}</b> ways to fill the order</p>
        </aside>
      </div>
      <h2 className="mb-2 mt-8 text-lg font-bold">Recent requirements</h2>
      <div className="flex flex-wrap gap-2">
        {requirements.map((r, i) => (
          <button key={i} className="btn-alt" onClick={() => { submitRequirement(r); go('/matching') }}>{r.quantity} {r.product}, {r.location}, {r.radius} km</button>
        ))}
      </div>
    </div>
  )
}

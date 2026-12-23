import { useState } from 'react'
import { useStore } from '../context/Store'
import { Field, Verified, Empty } from '../components/ui'
import RfqCard from '../components/RfqCard'

function Inventory({ supplier: s }) {
  const { updateSupplier } = useStore()
  const [form, setForm] = useState({ stock: s.stock, moq: s.moq, price: s.price })
  const [saved, setSaved] = useState(false)
  const save = (e) => {
    e.preventDefault()
    updateSupplier(s.id, { stock: Number(form.stock), moq: Number(form.moq), price: Number(form.price) })
    setSaved(true)
  }
  return (
    <form onSubmit={save} className="panel grid items-end gap-3 sm:grid-cols-4">
      <h2 className="font-bold sm:col-span-4">Inventory: {s.product}</h2>
      {[['stock', 'Available stock', 0], ['moq', 'MOQ', 1], ['price', 'Unit price (₹)', 1]].map(([k, label, min]) => (
        <Field key={k} label={label}><input className="field" type="number" required min={min} step="1" value={form[k]} onChange={(e) => { setForm({ ...form, [k]: e.target.value }); setSaved(false) }} /></Field>
      ))}
      <button className="btn">{saved ? 'Saved' : 'Save changes'}</button>
    </form>
  )
}
export default function Wholesaler() {
  const { suppliers, rfqs } = useStore()
  const [id, setId] = useState(suppliers[0].id)
  const s = suppliers.find((x) => x.id === id)
  const incoming = rfqs.filter((q) => q.supplierId === id)
  return (
    <div className="wrap space-y-4">
      <h1 className="h1">Wholesaler dashboard</h1>
      <Field label="Demo account (no sign-in)"><select className="field max-w-sm" value={id} onChange={(e) => setId(e.target.value)}>
        {suppliers.map((x) => <option key={x.id} value={x.id}>{x.name} ({rfqs.filter((q) => q.supplierId === x.id && q.status === 'Pending').length} pending)</option>)}
      </select></Field>
      <div className="panel"><h2 className="text-lg font-bold">{s.name}</h2><p className="text-steel">{s.area}, Bengaluru. Rated {s.rating}/5. Delivery about {s.days} days.</p><Verified on={s.verified} /></div>
      <Inventory key={id} supplier={s} />
      <h2 className="text-lg font-bold">Incoming requests</h2>
      {!incoming.length && <Empty>No requests for this business. Send one from the buyer’s Suppliers page.</Empty>}
      {incoming.map((q) => <RfqCard key={q.id} rfq={q} seller listPrice={s.price} />)}
    </div>
  )
}

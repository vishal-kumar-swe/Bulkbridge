import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { Field, Empty } from '../components/ui'
import RfqCard from '../components/RfqCard'

function RfqForm({ supplier: s, qty, onDone }) {
  const { addRfq } = useStore()
  const [quantity, setQuantity] = useState(qty || s.moq)
  const [message, setMessage] = useState('')
  const submit = (e) => {
    e.preventDefault()
    addRfq({ supplierId: s.id, supplierName: s.name, product: s.product, quantity: Number(quantity), message })
    onDone()
  }
  if (s.stock < s.moq) return <Empty>{s.name} does not have enough stock for its minimum order.</Empty>
  return (
    <form onSubmit={submit} className="panel space-y-3">
      <h2 className="font-bold">Request a quote from {s.name}</h2>
      <Field label={`Quantity (${s.moq} to ${s.stock})`}><input className="field" type="number" required min={s.moq} max={s.stock} step="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} /></Field>
      <Field label="Message"><textarea className="field" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Delivery date, finish, payment terms" /></Field>
      <button className="btn-hi">Send request</button>
    </form>
  )
}
export default function Rfqs() {
  const { suppliers, rfqs } = useStore()
  const [params, setParams] = useSearchParams()
  const supplier = suppliers.find((s) => s.id === params.get('supplier'))
  return (
    <div className="wrap space-y-4">
      <h1 className="h1">My RFQs</h1>
      {supplier && <RfqForm key={params.toString()} supplier={supplier} qty={params.get('qty')} onDone={() => setParams({})} />}
      {!rfqs.length && <Empty>No requests yet. <Link className="underline" to="/suppliers">Choose a supplier</Link></Empty>}
      {rfqs.map((q) => <RfqCard key={q.id} rfq={q} />)}
    </div>
  )
}

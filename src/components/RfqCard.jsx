import { useState } from 'react'
import { useStore } from '../context/Store'
import { money } from '../utils/format'

// Buyer view by default; pass `seller` and the listed price for the wholesaler view.
export default function RfqCard({ rfq: q, seller, listPrice }) {
  const { updateRfq } = useStore()
  const [price, setPrice] = useState(listPrice ?? '')
  const [note, setNote] = useState('')
  const quote = (e) => { e.preventDefault(); updateRfq(q.id, { status: 'Responded', quote: Number(price), note }) }
  return (
    <article className="panel space-y-2">
      <p className="flex flex-wrap justify-between gap-2"><b>{q.quantity} {q.product}{!seller && `, ${q.supplierName}`}</b><span className="rounded bg-floor px-2 text-sm font-semibold">{q.status}</span></p>
      <p className="text-sm text-steel">{new Date(q.date).toLocaleDateString('en-IN')}: {q.message}</p>
      {q.quote && <p className="text-sm">Quoted {money(q.quote)} per unit, {money(q.quote * q.quantity)} total. {q.note}</p>}
      {seller && q.status === 'Pending' && (
        <form onSubmit={quote} className="flex flex-wrap items-end gap-2">
          <label className="label">Unit price (₹)<input className="field" type="number" min="1" required value={price} onChange={(e) => setPrice(e.target.value)} /></label>
          <label className="label grow">Note<input className="field" value={note} onChange={(e) => setNote(e.target.value)} /></label>
          <button className="btn">Send quotation</button>
          <button type="button" className="btn-alt" onClick={() => updateRfq(q.id, { status: 'Rejected' })}>Decline request</button>
        </form>
      )}
      {!seller && q.status === 'Responded' && (
        <div className="flex gap-2"><button className="btn" onClick={() => updateRfq(q.id, { status: 'Accepted' })}>Accept quote</button><button className="btn-alt" onClick={() => updateRfq(q.id, { status: 'Rejected' })}>Reject quote</button></div>
      )}
    </article>
  )
}

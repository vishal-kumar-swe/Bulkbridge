import { Link } from 'react-router-dom'
import FillBar from '../components/FillBar'
import { suppliers } from '../data/suppliers'
const example = [300, 400, 300].map((qty, i) => ({ qty, supplier: suppliers[i] }))
const steps = [['State your requirement', 'Product, quantity, delivery location and radius.'], ['Compare and combine', 'See nearby wholesalers and the mixes that fill your order.'], ['Request quotes', 'Send RFQs and accept or reject each quotation.']]
export default function Landing() {
  return (
    <div className="wrap space-y-12">
      <section className="grid items-center gap-8 py-8 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight">Bulk Procurement. Simplified.</h1>
          <p className="my-5 max-w-md text-lg text-steel">Discover nearby wholesalers, compare wholesale prices and fulfil bulk requirements through intelligent multi-supplier matching.</p>
          <div className="flex flex-wrap gap-3"><Link to="/buyer" className="btn-hi">Post a requirement</Link><Link to="/wholesaler" className="btn-alt">Open wholesaler view</Link></div>
        </div>
        <div className="panel space-y-3">
          <h2 className="font-bold">1,000 office chairs, three suppliers</h2>
          <FillBar parts={example} total={1000} />
          {example.map((p) => <p key={p.supplier.id} className="flex justify-between text-sm"><span>{p.supplier.name}</span><b>{p.qty} chairs</b></p>)}
          <p className="text-sm text-steel">When no single supplier can cover an order, BulkBridge splits it while respecting each one’s stock and minimum order.</p>
        </div>
      </section>
      <section>
        <h2 className="h1 mb-4">How it works</h2>
        <ol className="grid-cards">{steps.map(([t, d], i) => <li key={t} className="border-t-4 border-ink pt-3"><b>{i + 1}. {t}</b><p className="text-steel">{d}</p></li>)}</ol>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="panel"><h3 className="text-lg font-bold">For buyers</h3><p className="text-steel">Fill large orders, compare price, distance and ratings, and track every quote in one place.</p></div>
        <div className="panel"><h3 className="text-lg font-bold">For wholesalers</h3><p className="text-steel">Win part of orders larger than your stock, keep prices current and answer requests directly.</p></div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { useStore } from '../context/Store'
import { money } from '../utils/format'
import { Empty } from '../components/ui'
// label, value, display, which value wins
const rows = [['Product', (s) => s.product], ['Price', (s) => s.price, money, Math.min], ['Available stock', (s) => s.stock, String, Math.max], ['Distance (km)', (s) => s.distance, String, Math.min], ['Rating', (s) => s.rating, String, Math.max], ['MOQ', (s) => s.moq, String, Math.min], ['Delivery (days)', (s) => s.days, String, Math.min]]
export default function Compare() {
  const { suppliers, selected, toggleSelected } = useStore()
  const list = suppliers.filter((s) => selected.includes(s.id))
  const mixed = new Set(list.map((s) => s.product)).size > 1
  return (
    <div className="wrap">
      <h1 className="h1">Compare suppliers</h1>
      {list.length < 2 ? <Empty>Select at least two suppliers. <Link className="underline" to="/suppliers">Choose suppliers</Link></Empty> : (
        <>
          <p className="mb-3 text-steel">{mixed ? 'These are different products, so best values are not highlighted.' : 'Best value in each row is highlighted.'}</p>
          <div className="panel overflow-x-auto"><table className="w-full text-left text-sm">
            <thead><tr><th />{list.map((s) => <th key={s.id} className="p-2 align-top">{s.name}<button className="block font-normal underline" onClick={() => toggleSelected(s.id)}>Remove</button></th>)}</tr></thead>
            <tbody>{rows.map(([label, get, show = String, pick]) => (
              <tr key={label} className="border-t border-line">
                <th className="p-2 text-steel">{label}</th>
                {list.map((s) => <td key={s.id} className={`p-2 ${!mixed && pick && get(s) === pick(...list.map(get)) ? 'bg-signal/25 font-bold' : ''}`}>{show(get(s))}</td>)}
              </tr>
            ))}</tbody>
          </table></div>
        </>
      )}
    </div>
  )
}

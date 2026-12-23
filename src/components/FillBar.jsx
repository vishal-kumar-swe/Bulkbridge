const COLORS = ['#14324a', '#f2b01e', '#17745a', '#7b93a8', '#b4532a', '#6d5ba6']
// Shows how each supplier's share builds up the order. Grey is the unfilled part.
export default function FillBar({ parts, total }) {
  return (
    <div className="flex h-9 overflow-hidden rounded bg-line" role="img"
      aria-label={parts.map((p) => `${p.supplier.name}: ${p.qty}`).join(', ')}>
      {parts.map((p, i) => (
        <div key={p.supplier.id} title={p.supplier.name} style={{ width: `${(p.qty / total) * 100}%`, background: COLORS[i % 6] }}
          className="grid place-items-center overflow-hidden border-r-2 border-white text-xs font-bold text-white">
          <span className="rounded bg-black/50 px-1">{p.qty}</span>
        </div>
      ))}
    </div>
  )
}

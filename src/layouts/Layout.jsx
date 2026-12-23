import { NavLink, Link, Outlet } from 'react-router-dom'
import { Waypoints } from 'lucide-react'
import { useStore } from '../context/Store'
const links = [['/buyer', 'Requirement'], ['/suppliers', 'Suppliers'], ['/matching', 'Matching'], ['/compare', 'Compare'], ['/rfqs', 'My RFQs'], ['/wholesaler', 'Wholesaler']]
export default function Layout() {
  const { reset } = useStore()
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold"><Waypoints className="text-signal" />BulkBridge</Link>
          <nav className="flex max-w-full gap-1 overflow-x-auto text-sm font-medium">
            {links.map(([to, text]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `whitespace-nowrap rounded px-3 py-1.5 ${isActive ? 'bg-ink text-white' : 'text-steel hover:bg-floor'}`}>{text}</NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-2 text-sm text-steel">
        <span>Prototype with demonstration data. No live stock, payments or delivery booking.</span>
        <button className="btn-alt" onClick={reset}>Reset demo data</button>
      </footer>
    </>
  )
}

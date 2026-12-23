import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layouts/Layout'
import Landing from './pages/Landing'
import Buyer from './pages/Buyer'
import Suppliers from './pages/Suppliers'
import Matching from './pages/Matching'
import Compare from './pages/Compare'
import Rfqs from './pages/Rfqs'
import Wholesaler from './pages/Wholesaler'
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="buyer" element={<Buyer />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="matching" element={<Matching />} />
        <Route path="compare" element={<Compare />} />
        <Route path="rfqs" element={<Rfqs />} />
        <Route path="wholesaler" element={<Wholesaler />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

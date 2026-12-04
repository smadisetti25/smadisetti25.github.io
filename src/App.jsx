import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Page from './pages/Page.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Contact from './pages/Contact.jsx'
import Impressum from './pages/Impressum.jsx'

// Platzhalter – diese Seiten bauen wir in den nächsten Schritten
const pages = [
  { path: '/about', title: 'Über uns' },
  { path: '/lizenz', title: 'Lizenz' },
  { path: '/datenschutz', title: 'Datenschutzerklärung' },
  { path: '/barrierefreiheit', title: 'Barrierefreiheitserklärung' },
  { path: '/medien-lizenzen', title: 'Medien und Lizenzen' },
]

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/warenkorb" element={<Cart />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/impressum" element={<Impressum />} />
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={<Page title={p.title} />} />
        ))}
        <Route path="*" element={<Page title="Seite nicht gefunden" />} />
      </Route>
    </Routes>
  )
}

import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Page from './pages/Page.jsx'
import Home from './pages/Home.jsx'
import Shop from './pages/Shop.jsx'
import Cart from './pages/Cart.jsx'
import Contact from './pages/Contact.jsx'
import Impressum from './pages/Impressum.jsx'
import About from './pages/About.jsx'
import License from './pages/License.jsx'
import Accessibility from './pages/Accessibility.jsx'
import Privacy from './pages/Privacy.jsx'

// Platzhalter – diese Seiten bauen wir in den nächsten Schritten
const pages = [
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
        <Route path="/about" element={<About />} />
        <Route path="/lizenz" element={<License />} />
        <Route path="/barrierefreiheit" element={<Accessibility />} />
        <Route path="/datenschutz" element={<Privacy />} />
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={<Page title={p.title} />} />
        ))}
        <Route path="*" element={<Page title="Seite nicht gefunden" />} />
      </Route>
    </Routes>
  )
}

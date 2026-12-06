import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import logo from '../assets/img/logo-willow.webp'
import MusicControl from './MusicControl.jsx'
import { ConsentBanner, ConsentSettingsButton, StatistikSimulation } from '../consent/Consent.jsx'

export default function Layout() {
  const { count } = useCart()
  const { pathname } = useLocation()
  const mainRef = useRef(null)

  // Nach Seitenwechsel Fokus auf den Inhalt setzen (für Screenreader & Tastatur)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); mainRef.current?.focus() }}>
        Zum Inhalt springen
      </a>
      <header className="site-header">
        <Link to="/" className="brand">
          <img src={logo} alt="" width="48" height="48" className="pixel" />
          <span>MadisettiStudio</span>
        </Link>
        <nav aria-label="Hauptnavigation">
          <ul>
            <li><NavLink to="/shop">Shop</NavLink></li>
            <li><NavLink to="/about">Über uns</NavLink></li>
            <li><NavLink to="/kontakt">Kontakt</NavLink></li>
            <li>
              <NavLink to="/warenkorb">
                Warenkorb <span className="badge" aria-label={`${count} Artikel`}>{count}</span>
              </NavLink>
            </li>
          </ul>
        </nav>
        <MusicControl />
      </header>

      <StatistikSimulation />
      <div className="container"><ConsentBanner /></div>

      <main id="main" ref={mainRef} tabIndex="-1">
        <Outlet />
      </main>

      <footer className="site-footer">
        <nav aria-label="Rechtliches">
          <ul>
            <li><NavLink to="/impressum">Impressum</NavLink></li>
            <li><NavLink to="/datenschutz">Datenschutz</NavLink></li>
            <li><NavLink to="/lizenz">Lizenz</NavLink></li>
            <li><NavLink to="/barrierefreiheit">Barrierefreiheit</NavLink></li>
            <li><NavLink to="/medien-lizenzen">Medien und Lizenzen</NavLink></li>
            <li><ConsentSettingsButton /></li>
          </ul>
        </nav>
        <p>© 2026 MadisettiStudio · Fiktives Unternehmen im Rahmen einer Lehrveranstaltung der TU Wien. Alle Käufe sind simuliert.</p>
      </footer>
    </>
  )
}

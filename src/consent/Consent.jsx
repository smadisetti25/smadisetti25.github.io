import { createContext, useContext, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

// Cookie-Banner mit einfacher eigener Statistik.
// Die Statistik ist nur simuliert: Mit Zustimmung wird ein Seitenaufruf
// in der Browser-Konsole angezeigt, es wird nichts verschickt.

const KEY = 'madisetti-cookie-auswahl'
const ConsentContext = createContext(null)

function load() {
  try {
    return localStorage.getItem(KEY) // 'notwendig', 'statistik' oder null
  } catch {
    return null
  }
}

export function ConsentProvider({ children }) {
  const [choice, setChoice] = useState(load)
  const [open, setOpen] = useState(() => load() === null)

  const save = (value) => {
    try { localStorage.setItem(KEY, value) } catch { /* ignorieren */ }
    setChoice(value)
    setOpen(false)
  }

  return (
    <ConsentContext.Provider value={{ choice, open, setOpen, save }}>
      {children}
    </ConsentContext.Provider>
  )
}

export const useConsent = () => useContext(ConsentContext)

export function StatistikSimulation() {
  const { choice } = useConsent()
  const { pathname } = useLocation()
  useEffect(() => {
    if (choice === 'statistik') {
      console.info('[Statistik] Seitenaufruf gezählt:', pathname, new Date().toLocaleString('de-AT'), '(simuliert, nichts gesendet)')
    }
  }, [choice, pathname])
  return null
}

export function ConsentBanner() {
  const { choice, open, setOpen, save } = useConsent()
  if (!open) return null

  return (
    <section className="consent card" aria-labelledby="consent-title">
      <h2 id="consent-title">Cookies auf meiner Website</h2>
      <p>
        Meine Website speichert ein paar technisch notwendige Dinge in deinem Browser, zum Beispiel deinen Warenkorb.
        Wenn du willst, kannst du mir auch erlauben, mit einer einfachen Statistik zu zählen, welche Seiten besucht
        werden. Mehr dazu in meiner <Link to="/datenschutz">Datenschutzerklärung</Link>.
      </p>
      <div className="consent-buttons">
        <button type="button" className="btn btn-secondary" onClick={() => save('notwendig')}>Nur notwendige</button>
        <button type="button" className="btn btn-secondary" onClick={() => save('statistik')}>Statistik erlauben</button>
        {choice && (
          <button type="button" className="btn btn-link" onClick={() => setOpen(false)}>Schließen</button>
        )}
      </div>
      {choice && (
        <p className="consent-note" role="status">
          Aktuell: {choice === 'statistik' ? 'Statistik erlaubt' : 'nur notwendige'}
        </p>
      )}
    </section>
  )
}

export function ConsentSettingsButton() {
  const { setOpen } = useConsent()
  return (
    <button type="button" className="footer-link-btn" onClick={() => { setOpen(true); window.scrollTo(0, 0) }}>
      Cookie-Einstellungen
    </button>
  )
}

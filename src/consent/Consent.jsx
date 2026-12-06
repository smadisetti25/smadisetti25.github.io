import { createContext, useContext, useState } from 'react'
import { Link } from 'react-router-dom'

// Cookie-Hinweis: Die Website speichert nur technisch notwendige Einträge im
// Browser (Warenkorb, Musik-Lautstärke, dieser Hinweis). Dafür ist keine
// Einwilligung nötig, der Banner informiert nur darüber.

const KEY = 'madisetti-cookie-hinweis'
const ConsentContext = createContext(null)

function seen() {
  try {
    return localStorage.getItem(KEY) === 'ok'
  } catch {
    return false
  }
}

export function ConsentProvider({ children }) {
  const [open, setOpen] = useState(() => !seen())

  const accept = () => {
    try { localStorage.setItem(KEY, 'ok') } catch { /* ignorieren */ }
    setOpen(false)
  }

  return (
    <ConsentContext.Provider value={{ open, setOpen, accept }}>
      {children}
    </ConsentContext.Provider>
  )
}

export const useConsent = () => useContext(ConsentContext)

export function ConsentBanner() {
  const { open, accept } = useConsent()
  if (!open) return null

  return (
    <section className="consent card" aria-labelledby="consent-title">
      <h2 id="consent-title">Cookies auf meiner Website</h2>
      <p>
        Meine Website speichert nur ein paar technisch notwendige Dinge in deinem Browser, zum Beispiel deinen
        Warenkorb und wie laut die Musik sein soll. Ich verwende keine Statistik, keine Werbung und kein Tracking.
        Mehr dazu in meiner <Link to="/datenschutz">Datenschutzerklärung</Link>.
      </p>
      <div className="consent-buttons">
        <button type="button" className="btn btn-secondary" onClick={accept}>Notwendige Cookies erlauben</button>
      </div>
    </section>
  )
}

export function ConsentSettingsButton() {
  const { setOpen } = useConsent()
  return (
    <button type="button" className="footer-link-btn" onClick={() => { setOpen(true); window.scrollTo(0, 0) }}>
      Cookie-Hinweis
    </button>
  )
}

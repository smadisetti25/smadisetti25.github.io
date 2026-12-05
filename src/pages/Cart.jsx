import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import { product, formatPrice } from '../data/product.js'
import { useCart } from '../cart/CartContext.jsx'

// Erzeugt einen fiktiven Produktschlüssel (nur Demo)
const fakeKey = () =>
  Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 7).toUpperCase()).join('-')

export default function Cart() {
  usePageTitle('Warenkorb')
  const { items, setQty, clear } = useCart()
  const [order, setOrder] = useState(null)
  const [email, setEmail] = useState('')
  const [agb, setAgb] = useState(false)
  const [instant, setInstant] = useState(false)
  const [error, setError] = useState('')
  const id = useId()

  const qty = items[product.id] ?? 0
  const total = qty * product.price
  const vat = total - total / (1 + product.vatRate)

  const checkout = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Bitte gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.')
    if (!agb) return setError('Bitte bestätige die Lizenzbedingungen und die Datenschutzerklärung.')
    if (!instant) return setError('Bitte stimme der sofortigen Lieferung des Keys zu.')
    setError('')
    setOrder({ keys: Array.from({ length: qty }, fakeKey), email })
    clear()
  }

  if (order) {
    return (
      <section className="container section">
        <h1 className="pixel-font">Danke für deinen Kauf!</h1>
        <div className="card" role="status">
          <p>Dies ist eine <strong>simulierte Bestellung</strong>. Es wurde nichts bezahlt und keine E-Mail versendet.</p>
          <p>
            In einem echten Shop bekämst du jetzt eine Bestätigung per E-Mail, inklusive deiner Zustimmung zur sofortigen
            Lieferung und dem Hinweis, dass dein Rücktrittsrecht damit erloschen ist.
          </p>
          <p>Deine Demo-Keys:</p>
          <ul>{order.keys.map((k) => <li key={k}><code>{k}</code></li>)}</ul>
          <Link to="/" className="btn btn-secondary">Zur Startseite</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="container section">
      <h1 className="pixel-font">Warenkorb</h1>
      {qty === 0 ? (
        <div className="card">
          <p>Dein Warenkorb ist leer.</p>
          <Link to="/shop" className="btn btn-primary">Zum Shop</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="card">
            <h2>{product.title}</h2>
            <p>{product.platform} · {product.delivery}</p>
            <label htmlFor={`${id}-qty`}>Anzahl</label>
            <input
              id={`${id}-qty`} type="number" min="0" max="10" value={qty}
              onChange={(e) => setQty(product.id, Math.min(10, Math.max(0, Number(e.target.value) || 0)))}
            />
            <button type="button" className="btn btn-link" onClick={() => setQty(product.id, 0)}>Entfernen</button>
          </div>

          <form className="card" onSubmit={checkout} noValidate aria-labelledby={`${id}-sum`}>
            <h2 id={`${id}-sum`}>Zusammenfassung</h2>
            <dl className="facts">
              <div><dt>Summe</dt><dd>{formatPrice(total)}</dd></div>
              <div><dt>davon 20 % USt.</dt><dd>{formatPrice(vat)}</dd></div>
            </dl>
            <label htmlFor={`${id}-email`}>E-Mail für den Download-Key</label>
            <input
              id={`${id}-email`} type="email" autoComplete="email" required value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby={error ? `${id}-err` : undefined}
              aria-invalid={error.includes('E-Mail') || undefined}
            />
            <div className="check">
              <input id={`${id}-agb`} type="checkbox" checked={agb} onChange={(e) => setAgb(e.target.checked)} />
              <label htmlFor={`${id}-agb`}>
                Ich akzeptiere die <Link to="/lizenz">Lizenzbedingungen</Link> und habe die{' '}
                <Link to="/datenschutz">Datenschutzerklärung</Link> gelesen.
              </label>
            </div>
            <div className="check">
              <input id={`${id}-instant`} type="checkbox" checked={instant} onChange={(e) => setInstant(e.target.checked)} />
              <label htmlFor={`${id}-instant`}>
                Ich möchte den Download-Key sofort erhalten. Mir ist bewusst, dass ich dadurch mein 14-tägiges
                Rücktrittsrecht verliere (<Link to="/lizenz">mehr dazu</Link>).
              </label>
            </div>
            <p id={`${id}-err`} className="error" role="alert">{error}</p>
            <button type="submit" className="btn btn-primary">Kostenpflichtig bestellen (Demo)</button>
          </form>
        </div>
      )}
    </section>
  )
}

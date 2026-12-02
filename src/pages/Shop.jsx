import { useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import { product, formatPrice } from '../data/product.js'
import { useCart } from '../cart/CartContext.jsx'

export default function Shop() {
  usePageTitle('Shop')
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const net = product.price / (1 + product.vatRate)

  return (
    <section className="container section">
      <h1 className="pixel-font">Shop</h1>
      <article className="card product" aria-labelledby="product-title">
        <img src={product.screenshots[0].src} alt={product.screenshots[0].alt} className="pixel" width="1600" height="900" />
        <div>
          <h2 id="product-title">{product.title}</h2>
          <p>{product.tagline}</p>
          <dl className="facts">
            <div><dt>Plattform</dt><dd>{product.platform}</dd></div>
            <div><dt>Lieferung</dt><dd>{product.delivery}</dd></div>
            <div><dt>Altersfreigabe</dt><dd>{product.pegi}</dd></div>
          </dl>
          <p className="price">
            {formatPrice(product.price)}
            <span className="price-note"> inkl. 20 % USt. (netto {formatPrice(net)})</span>
          </p>
          <button type="button" className="btn btn-primary" onClick={() => { add(product.id); setAdded(true) }}>
            In den Warenkorb
          </button>
          <p role="status" className="status">
            {added && <>Zum Warenkorb hinzugefügt. <Link to="/warenkorb">Zum Warenkorb</Link></>}
          </p>
          <p className="meta">
            Mit dem Kauf erwirbst du eine Nutzungslizenz gemäß unseren <Link to="/lizenz">Lizenzbedingungen</Link>.
          </p>
        </div>
      </article>

      <section className="card" aria-labelledby="req-title">
        <h2 id="req-title">Systemanforderungen</h2>
        <table className="table">
          <caption className="sr-only">Mindestanforderungen für Windows</caption>
          <tbody>
            {product.requirements.map(([k, v]) => (
              <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </section>
  )
}

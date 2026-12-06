import { Link, useNavigate } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import { product, formatPrice } from '../data/product.js'
import { useCart } from '../cart/CartContext.jsx'
import GameplayVideo from '../components/GameplayVideo.jsx'

export default function Home() {
  usePageTitle('Startseite')
  const { add } = useCart()
  const navigate = useNavigate()

  const buy = () => {
    add(product.id)
    navigate('/warenkorb')
  }

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Neu von MadisettiStudio</p>
            <h1 id="hero-title" className="pixel-font">{product.title}</h1>
            <p className="lead">{product.tagline}</p>
            <p className="price">
              {formatPrice(product.price)} <span className="price-note">inkl. 20 % USt. · Einmalkauf</span>
            </p>
            <div className="actions">
              <button type="button" className="btn btn-primary" onClick={buy}>Jetzt kaufen</button>
              <Link to="/shop" className="btn btn-secondary">Mehr erfahren</Link>
            </div>
            <p className="meta">{product.platform} · {product.delivery}</p>
          </div>
          <img
            src={product.hero.src}
            alt={product.hero.alt}
            className="hero-img pixel"
            width="1600" height="900"
          />
        </div>
        <div className="ground" aria-hidden="true" />
      </section>

      <GameplayVideo />

      <section className="container section" aria-labelledby="features-title">
        <h2 id="features-title" className="pixel-font">Was dich erwartet</h2>
        <ul className="feature-grid">
          {product.features.map((f) => (
            <li key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container section" aria-labelledby="gameplay-title">
        <h2 id="gameplay-title" className="pixel-font">Gameplay</h2>
        <div className="gallery">
          {product.screenshots.map((s) => (
            <figure key={s.title} className="card shot">
              <img src={s.src} alt={s.alt} className="pixel" loading="lazy" width="1600" height="900" />
              <figcaption>{s.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="card cta">
          <h2 className="pixel-font">Bereit für das Abenteuer?</h2>
          <p>Du kaufst das Spiel einmal und kannst es dann für immer spielen. Es gibt keine Abos und keine In-Game-Käufe.</p>
          <button type="button" className="btn btn-primary" onClick={buy}>
            Für {formatPrice(product.price)} kaufen
          </button>
        </div>
      </section>
    </>
  )
}

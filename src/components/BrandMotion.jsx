import { useState } from 'react'
import logo from '../assets/img/logo-willow.webp'

// Bewegungsmarke von MadisettiStudio (ca. 3 Sekunden, läuft einmal ab):
// 1. Sterne funkeln am Nachthimmel auf
// 2. Willow springt pixelig ins Bild und federt nach
// 3. Aus dem Zauberhut sprühen goldene Funken
// 4. Der Schriftzug "MadisettiStudio" erscheint Buchstabe für Buchstabe
// Bei "Bewegung reduzieren" wird sofort das fertige Schlussbild gezeigt.

const stars = [
  { x: 12, y: 14, d: 0 }, { x: 84, y: 10, d: 0.15 }, { x: 90, y: 46, d: 0.3 },
  { x: 8, y: 58, d: 0.2 }, { x: 70, y: 22, d: 0.4 }, { x: 24, y: 36, d: 0.1 },
]
const sparks = [
  { dx: -70, dy: -55 }, { dx: -20, dy: -80 }, { dx: 45, dy: -70 },
  { dx: 80, dy: -20 }, { dx: -85, dy: 10 }, { dx: 15, dy: -100 }, { dx: 70, dy: -85 },
]
const WORD = 'MadisettiStudio'

export default function BrandMotion() {
  const [run, setRun] = useState(0) // Schlüssel zum Neustarten der Animation

  return (
    <figure className="brand-motion">
      <div
        key={run}
        className="bm-stage"
        role="img"
        aria-label="Bewegungsmarke von MadisettiStudio: Sterne funkeln auf, die schwarze Katze Willow mit lila Zauberhut springt ins Bild, goldene Funken sprühen aus ihrem Hut, und der Schriftzug MadisettiStudio erscheint."
      >
        {stars.map((s, i) => (
          <span key={i} className="bm-star" style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.d}s` }} />
        ))}

        <div className="bm-cat">
          <img src={logo} alt="" className="pixel" width="512" height="512" />
          <div className="bm-sparks">
            {sparks.map((s, i) => (
              <span key={i} className="bm-spark"
                style={{ '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, animationDelay: `${1.15 + i * 0.04}s` }} />
            ))}
          </div>
        </div>

        <p className="bm-word" aria-hidden="true">
          {WORD.split('').map((c, i) => (
            <span key={i} style={{ animationDelay: `${1.5 + i * 0.05}s` }}>{c}</span>
          ))}
        </p>
      </div>
      <figcaption>
        <button type="button" className="btn btn-secondary btn-small" onClick={() => setRun((r) => r + 1)}>
          Animation nochmal abspielen
        </button>
        <span className="bm-rm-note">
          Die Animation ist ausgeschaltet, weil auf deinem Gerät "Bewegung reduzieren" aktiv ist. Du siehst das Schlussbild.
        </span>
      </figcaption>
    </figure>
  )
}

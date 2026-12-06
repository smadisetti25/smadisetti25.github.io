import { useRef, useState } from 'react'
import videoUrl from '../assets/video/gameplay-trailer.mp4'
import videoAdUrl from '../assets/video/gameplay-trailer-audiodeskription.mp4'
import posterUrl from '../assets/video/gameplay-trailer-poster.webp'

// Meldet der Hintergrundmusik, ob das Video gerade hörbar läuft.
// Die Musik pausiert dann und setzt danach wieder ein (siehe MusicControl).
export const VIDEO_AUDIO_EVENT = 'madisetti:video-audio'
const announce = (active) =>
  window.dispatchEvent(new CustomEvent(VIDEO_AUDIO_EVENT, { detail: { active } }))

export default function GameplayVideo() {
  const ref = useRef(null)
  const [ad, setAd] = useState(false) // Version mit Audiodeskription (WCAG 1.2.5)

  const sync = () => {
    const v = ref.current
    if (!v) return
    announce(!v.paused && !v.ended && !v.muted && v.volume > 0)
  }

  const fullscreen = async () => {
    const v = ref.current
    if (!v) return
    try {
      if (v.requestFullscreen) await v.requestFullscreen()
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen() // iPhone/iPad
      await v.play()
    } catch {
      /* Vollbild nicht erlaubt – Video läuft normal weiter */
    }
  }

  return (
    <section className="container section video-section" aria-labelledby="trailer-title">
      <h2 id="trailer-title" className="pixel-font">Gameplay-Trailer</h2>
      <figure className="card video-card">
        <video
          ref={ref}
          src={ad ? videoAdUrl : videoUrl}
          poster={posterUrl}
          controls
          playsInline
          preload="metadata"
          width="1280"
          height="720"
          aria-describedby="trailer-desc"
          onPlay={sync}
          onPause={sync}
          onEnded={sync}
          onVolumeChange={sync}
          onDoubleClick={fullscreen}
        >
          Dein Browser kann dieses Video nicht abspielen.
        </video>
        <figcaption>
          <span>Willow's große Angelmission</span>
          <div className="video-buttons">
            <button
              type="button"
              className="btn btn-secondary btn-small"
              aria-pressed={ad}
              onClick={() => { announce(false); setAd((a) => !a) }}
            >
              {ad ? 'Audiodeskription: an' : 'Audiodeskription: aus'}
            </button>
            <button type="button" className="btn btn-secondary btn-small" onClick={fullscreen}>
              Im Vollbild ansehen
            </button>
          </div>
        </figcaption>
        <p className="video-ad-note" role="status">
          {ad
            ? 'Du siehst jetzt die Version mit Audiodeskription (46 Sekunden): Eine Stimme beschreibt, was im Bild passiert.'
            : ''}
        </p>
        <details className="video-desc">
          <summary>Videobeschreibung (Textalternative)</summary>
          <div id="trailer-desc">
            <p>
              Das 15 Sekunden lange Video zeigt eine Gameplay-Szene des 2D-Pixel-Art-Spiels "Willow's Wondrous
              Adventure". Willow, eine schwarze Katze mit grünen Augen und einem lila Zauberhut, sitzt auf einem
              Holzsteg und angelt im türkisblauen Meer. Am sonnigen Strand befinden sich Palmen, bunte Blumen,
              Muscheln und ein kleiner Krebs. Im Hintergrund sind tropische Inseln und Wasserfälle zu sehen.
            </p>
            <p>
              Nach einigen Sekunden zieht Willow ihre Angel hoch und fängt einen blauen Fisch. Die Anzahl der
              Fische in der Inventarleiste erhöht sich von fünf auf sechs. Anschließend erscheinen rosafarbene
              Herzen über Willow. Oben links werden drei Lebensherzen und eine Magieleiste angezeigt. Am unteren
              Bildschirmrand befindet sich das Inventar mit acht Gegenständen.
            </p>
            <p>
              Laut vorhandener Tonbeschreibung enthält das Video Hintergrundmusik und Spielgeräusche, jedoch
              keine gesprochene Sprache.
            </p>
          </div>
        </details>
      </figure>
    </section>
  )
}

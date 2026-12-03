import { useRef } from 'react'
import videoUrl from '../assets/video/gameplay-trailer.mp4'
import posterUrl from '../assets/video/gameplay-trailer-poster.webp'

// Meldet der Hintergrundmusik, ob das Video gerade hörbar läuft.
// Die Musik pausiert dann und setzt danach wieder ein (siehe MusicControl).
export const VIDEO_AUDIO_EVENT = 'madisetti:video-audio'
const announce = (active) =>
  window.dispatchEvent(new CustomEvent(VIDEO_AUDIO_EVENT, { detail: { active } }))

export default function GameplayVideo() {
  const ref = useRef(null)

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
          src={videoUrl}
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
          <span>Willow beim Angeln am Strand · 15 Sekunden</span>
          <button type="button" className="btn btn-secondary btn-small" onClick={fullscreen}>
            Im Vollbild ansehen
          </button>
        </figcaption>
        <details className="video-desc">
          <summary>Videobeschreibung (Textalternative)</summary>
          <p id="trailer-desc">
            Pixel-Art-Gameplay an einem sonnigen Strand: Willow, die schwarze Katze mit lila Zauberhut,
            sitzt auf einem Holzsteg und angelt im türkisblauen Meer. Im Hintergrund liegen Inseln mit
            Wasserfällen, am Strand krabbelt ein Krebs zwischen Muscheln und Blumen. Willow fängt einen
            Fisch, der in der Inventarleiste unten gezählt wird. Das Video enthält keine Sprache, nur
            Hintergrundmusik und Spielgeräusche.
          </p>
        </details>
      </figure>
    </section>
  )
}

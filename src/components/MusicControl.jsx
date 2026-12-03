import { useEffect, useRef, useState } from 'react'
import musicUrl from '../assets/audio/hintergrundmusik.mp3'
import { VIDEO_AUDIO_EVENT } from './GameplayVideo.jsx'

// Hintergrundmusik als nahtlose Endlosschleife (Web Audio API -> keine Lücke beim Loop).
// Browser erlauben Ton erst nach einer Nutzer-Interaktion; die Musik startet daher
// beim ersten Klick bzw. Tastendruck auf der Seite. WCAG 1.4.2: Lautstärke und
// Stummschaltung sind jederzeit oben rechts bedienbar.

const KEY = 'madisetti-music'
const DEFAULT_VOLUME = 0.15 // ganz leise

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY))
    if (s && typeof s.volume === 'number') return s
  } catch { /* ignorieren */ }
  return { volume: DEFAULT_VOLUME, muted: false }
}

export default function MusicControl() {
  const [{ volume, muted }, setSettings] = useState(loadSettings)
  const [playing, setPlaying] = useState(false)
  const ctxRef = useRef(null)
  const gainRef = useRef(null)
  const bufferRef = useRef(null)
  const [ducked, setDucked] = useState(false) // true, solange das Gameplay-Video hörbar läuft
  const duckedRef = useRef(false)

  // Einstellungen merken
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify({ volume, muted })) } catch { /* ignorieren */ }
    if (gainRef.current && ctxRef.current) {
      const target = muted || ducked ? 0 : volume
      gainRef.current.gain.setTargetAtTime(target, ctxRef.current.currentTime, ducked ? 0.15 : 0.4)
    }
  }, [volume, muted, ducked])

  // Video läuft mit Ton -> Hintergrundmusik ausblenden, danach wieder einblenden
  useEffect(() => {
    const onVideo = (e) => {
      duckedRef.current = e.detail.active
      setDucked(e.detail.active)
    }
    window.addEventListener(VIDEO_AUDIO_EVENT, onVideo)
    return () => window.removeEventListener(VIDEO_AUDIO_EVENT, onVideo)
  }, [])

  // Musik vorab laden
  useEffect(() => {
    let cancelled = false
    fetch(musicUrl)
      .then((r) => r.arrayBuffer())
      .then((data) => { if (!cancelled) bufferRef.current = data })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const start = async () => {
    if (ctxRef.current || !bufferRef.current) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    ctxRef.current = ctx
    try {
      const buffer = await ctx.decodeAudioData(bufferRef.current.slice(0))
      const gain = ctx.createGain()
      gain.gain.value = 0
      gain.connect(ctx.destination)
      const source = ctx.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.connect(gain)
      source.start()
      gainRef.current = gain
      const s = loadSettings()
      gain.gain.setTargetAtTime(s.muted || duckedRef.current ? 0 : s.volume, ctx.currentTime, 0.5) // sanft einblenden
      setPlaying(true)
    } catch {
      ctxRef.current = null
    }
  }

  // Start beim ersten Klick / Tastendruck irgendwo auf der Seite
  useEffect(() => {
    const onFirst = () => { start() }
    document.addEventListener('pointerdown', onFirst)
    document.addEventListener('keydown', onFirst)
    return () => {
      document.removeEventListener('pointerdown', onFirst)
      document.removeEventListener('keydown', onFirst)
    }
  }, [])

  useEffect(() => () => { ctxRef.current?.close() }, [])

  const percent = Math.round(volume * 100)
  const silent = muted || volume === 0

  return (
    <div className="music" role="group" aria-label="Hintergrundmusik" data-ducked={ducked || undefined}>
      <button
        type="button"
        className="music-btn"
        aria-pressed={muted}
        onClick={() => { setSettings((s) => ({ ...s, muted: !s.muted })); start() }}
        title={muted ? 'Ton einschalten' : 'Stummschalten'}
      >
        <SpeakerIcon silent={silent} />
        <span className="sr-only">{muted ? 'Musik einschalten' : 'Musik stummschalten'}</span>
      </button>
      <label htmlFor="music-volume" className="sr-only">Lautstärke der Hintergrundmusik</label>
      <input
        id="music-volume"
        type="range"
        min="0" max="100" step="5"
        value={muted ? 0 : percent}
        aria-valuetext={muted ? 'stumm' : `${percent} Prozent`}
        onChange={(e) => {
          const v = Number(e.target.value) / 100
          setSettings({ volume: v, muted: v === 0 })
          start()
        }}
      />
      <span className="music-value" aria-hidden="true">{muted ? 'Aus' : ducked ? 'Pause' : `${percent} %`}</span>
      {!playing && !muted && <span className="sr-only">Die Musik startet nach dem ersten Klick.</span>}
    </div>
  )
}

function SpeakerIcon({ silent }) {
  // Pixel-Lautsprecher im Stil der Seite
  return (
    <svg width="24" height="24" viewBox="0 0 12 12" aria-hidden="true" shapeRendering="crispEdges" fill="currentColor">
      <rect x="1" y="4" width="2" height="4" />
      <rect x="3" y="3" width="1" height="6" />
      <rect x="4" y="2" width="1" height="8" />
      <rect x="5" y="1" width="1" height="10" />
      {silent ? (
        <>
          <rect x="7" y="4" width="1" height="1" /><rect x="10" y="4" width="1" height="1" />
          <rect x="8" y="5" width="1" height="1" /><rect x="9" y="5" width="1" height="1" />
          <rect x="8" y="6" width="1" height="1" /><rect x="9" y="6" width="1" height="1" />
          <rect x="7" y="7" width="1" height="1" /><rect x="10" y="7" width="1" height="1" />
        </>
      ) : (
        <>
          <rect x="7" y="5" width="1" height="2" />
          <rect x="8" y="3" width="1" height="1" /><rect x="9" y="4" width="1" height="4" /><rect x="8" y="8" width="1" height="1" />
        </>
      )}
    </svg>
  )
}

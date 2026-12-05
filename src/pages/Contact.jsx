import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'

const topics = [
  'Kauf und Rechnung',
  'Mein Key funktioniert nicht',
  'Technische Probleme im Spiel',
  'Presse und Kooperationen',
  'Sonstiges',
]

const faqs = [
  {
    q: 'Wo finde ich meinen Key?',
    a: <>Nach dem Kauf bekommst du deinen Key per E-Mail. Schau auch im Spam-Ordner nach. Wenn nach einer Stunde noch nichts da ist, melde dich bei uns mit deiner Bestellnummer.</>,
  },
  {
    q: 'Mein Key funktioniert nicht, was jetzt?',
    a: <>Prüf zuerst, ob du ihn vollständig kopiert hast, ohne Leerzeichen am Anfang oder Ende. Wenn es dann immer noch nicht klappt, wähle im Formular „Mein Key funktioniert nicht“ und schick uns die Fehlermeldung mit.</>,
  },
  {
    q: 'Auf welchen Geräten läuft das Spiel?',
    a: <>Aktuell auf Windows 10 und 11 (64-Bit). Die genauen Systemanforderungen findest du im <Link to="/shop">Shop</Link>.</>,
  },
  {
    q: 'Kann ich das Spiel zurückgeben?',
    a: <>Bei digitalen Spielen ist das etwas komplizierter als bei einem Paket. Was genau gilt, steht in unseren <Link to="/lizenz">Lizenzbedingungen</Link>. Schreib uns im Zweifel einfach, wir finden eine Lösung.</>,
  },
  {
    q: "Ich bin Content Creator. Darf ich Videos vom Spiel machen?",
    a: <>Ja, gerne! Let's Plays und Streams sind ausdrücklich erlaubt. Details findest du auf der <Link to="/lizenz">Lizenz-Seite</Link>.</>,
  },
]

const empty = { name: '', email: '', topic: '', order: '', message: '', website: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Bitte gib deinen Namen ein.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Bitte gib eine gültige E-Mail-Adresse ein, z. B. name@beispiel.at.'
  if (!v.topic) e.topic = 'Bitte wähle ein Thema aus.'
  if (v.message.trim().length < 10) e.message = 'Bitte schreib uns eine Nachricht (mindestens 10 Zeichen).'
  return e
}

export default function Contact() {
  usePageTitle('Kontakt')
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const thanksRef = useRef(null)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    if (values.website) return // Honeypot: von Bots ausgefüllt -> still ignorieren
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.elements[first]?.focus() // Fokus aufs erste fehlerhafte Feld
      return
    }
    setSent(true)
    setValues(empty)
    setTimeout(() => thanksRef.current?.focus(), 0)
  }

  // Hilfsfunktion: Fehler-Attribute für ein Feld
  const err = (name) =>
    errors[name]
      ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` }
      : {}

  return (
    <section className="container section contact">
      <h1 className="pixel-font">Kontakt</h1>
      <p className="lead">
        Du hast eine Frage zu <em>Willow's Wondrous Adventure</em>, Probleme mit deinem Key oder willst uns
        einfach Hallo sagen? Schreib uns! Wir sind ein kleines Studio (genau genommen eine Person und eine
        Katze als Inspiration) und lesen jede Nachricht selbst.
      </p>

      <div className="contact-grid">
        <section className="card" aria-labelledby="reach-title">
          <h2 id="reach-title">So erreichst du uns</h2>
          <address>
            <strong>MadisettiStudio</strong><br />
            Inhaberin: Samantha Madisetti<br />
            Wienerstraße 123<br />
            1010 Wien, Österreich
          </address>
          <dl className="facts">
            <div><dt>E-Mail</dt><dd><a href="mailto:kontakt@madisettistudio.example">kontakt@madisettistudio.example</a></dd></div>
            <div><dt>Telefon</dt><dd><a href="tel:+4312345678">+43 1 234 56 78</a></dd></div>
            <div><dt>Erreichbar</dt><dd>Mo–Fr, 10–16 Uhr</dd></div>
          </dl>
          <p>Wir versuchen, innerhalb von <strong>2 Werktagen</strong> zu antworten.</p>
        </section>

        <section className="card" aria-labelledby="form-title">
          <h2 id="form-title">Schreib uns eine Nachricht</h2>

          {sent ? (
            <div className="thanks" role="status">
              <h3 ref={thanksRef} tabIndex="-1">Danke für deine Nachricht!</h3>
              <p>
                Hinweis: Das ist nur eine Demo, deshalb wurde nichts verschickt und nichts gespeichert. In einem
                echten Shop würdest du jetzt eine Bestätigung per E-Mail bekommen.
              </p>
              <button type="button" className="btn btn-secondary" onClick={() => setSent(false)}>
                Neue Nachricht schreiben
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate>
              <p className="hint">Felder mit „(Pflichtfeld)“ müssen ausgefüllt werden.</p>

              <label htmlFor="name">Dein Name <span className="req">(Pflichtfeld)</span></label>
              <input id="name" name="name" type="text" autoComplete="name" required
                value={values.name} onChange={change} {...err('name')} />
              {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}

              <label htmlFor="email">
                Deine E-Mail-Adresse, damit wir dir antworten können <span className="req">(Pflichtfeld)</span>
              </label>
              <input id="email" name="email" type="email" autoComplete="email" required
                value={values.email} onChange={change} {...err('email')} />
              {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}

              <label htmlFor="topic">Thema <span className="req">(Pflichtfeld)</span></label>
              <select id="topic" name="topic" required value={values.topic} onChange={change} {...err('topic')}>
                <option value="">Bitte auswählen</option>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.topic && <p id="topic-error" className="field-error">{errors.topic}</p>}

              <label htmlFor="order">Bestellnummer (falls vorhanden)</label>
              <input id="order" name="order" type="text" autoComplete="off"
                value={values.order} onChange={change} />

              <label htmlFor="message">Deine Nachricht <span className="req">(Pflichtfeld)</span></label>
              <textarea id="message" name="message" rows="6" required
                value={values.message} onChange={change} {...err('message')} />
              {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}

              {/* Spam-Schutz ohne CAPTCHA: für Menschen unsichtbar, Bots füllen es aus */}
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Website (bitte leer lassen)</label>
                <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off"
                  value={values.website} onChange={change} />
              </div>

              <p className="privacy-note">
                Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten, und löschen sie, sobald die
                Sache erledigt ist. Mehr dazu findest du in unserer <Link to="/datenschutz">Datenschutzerklärung</Link>.
              </p>

              <button type="submit" className="btn btn-primary">Nachricht senden</button>
            </form>
          )}
        </section>
      </div>

      <section className="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="pixel-font">Häufige Fragen – FAQ</h2>
        {faqs.map((f) => (
          <details key={f.q} className="card faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der TU Wien.
        E-Mail-Adresse und Telefonnummer sind erfunden.
      </p>
    </section>
  )
}

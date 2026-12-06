import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'

export default function Privacy() {
  usePageTitle('Datenschutzerklärung')

  return (
    <section className="container section legal">
      <h1 className="pixel-font">Datenschutz</h1>
      <p className="lead">
        Mir ist wichtig, dass du weißt, was mit deinen Daten passiert, wenn du meine Website besuchst oder bei mir
        einkaufst. Ich sammle so wenig Daten wie möglich und verwende sie nur für das, wofür du sie mir gibst. Hier
        erkläre ich alles nach der Datenschutz-Grundverordnung (DSGVO) und dem österreichischen Datenschutzgesetz
        (DSG).
      </p>

      <aside className="card summary" aria-labelledby="dse-summary">
        <h2 id="dse-summary">Kurz zusammengefasst</h2>
        <ul>
          <li>Ich verkaufe deine Daten nicht und verwende sie nicht für Werbung.</li>
          <li>Die Schriften liegen direkt auf meiner Website, es gibt keine Google Fonts, kein YouTube und keine Social-Media-Buttons.</li>
          <li>Ich verwende keine Statistik-Tools und kein Tracking.</li>
          <li>Du kannst jederzeit nachfragen, was ich über dich gespeichert habe, und es löschen lassen.</li>
        </ul>
      </aside>

      <div className="card legal-doc">
        <section className="legal-section" aria-labelledby="d1">
          <h2 id="d1">1. Wer ist für deine Daten verantwortlich?</h2>
          <address>
            <strong>MadisettiStudio</strong><br />
            Samantha Madisetti<br />
            Wienerstraße 123<br />
            1010 Wien, Österreich<br />
            E-Mail: <a href="mailto:kontakt@madisettistudio.at">kontakt@madisettistudio.at</a>
          </address>
          <div className="dsb-box" role="group" aria-labelledby="dsb-title">
            <h3 id="dsb-title">Kontakt für Datenschutzfragen</h3>
            <p>
              Einen eigenen Datenschutzbeauftragten muss ich als Ein-Personen-Studio nicht bestellen (Art. 37 DSGVO),
              weil ich keine Daten in großem Umfang verarbeite. Bei allen Fragen zum Datenschutz bin ich deshalb
              selbst deine Ansprechperson:
            </p>
            <address>
              Samantha Madisetti<br />
              Wienerstraße 123, 1010 Wien<br />
              E-Mail: <a href="mailto:kontakt@madisettistudio.at">kontakt@madisettistudio.at</a><br />
              Telefon: <a href="tel:+4312345678">+43 1 234 56 78</a>
            </address>
            <p>Schreib am besten „Datenschutz“ in den Betreff, dann sehe ich deine Nachricht sofort.</p>
          </div>
        </section>

        <section className="legal-section" aria-labelledby="d2">
          <h2 id="d2">2. Wenn du meine Website besuchst (Hosting)</h2>
          <p>
            Meine Website liegt bei <strong>GitHub Pages</strong> (GitHub, Inc., USA). Wenn du die Seite aufrufst,
            verarbeitet GitHub technisch notwendige Daten, vor allem deine <strong>IP-Adresse</strong>, Datum und
            Uhrzeit, die aufgerufene Seite und Infos zu deinem Browser. GitHub speichert die IP-Adresse aus
            Sicherheitsgründen, zum Beispiel um Angriffe abzuwehren.
          </p>
          <ul>
            <li><strong>Rechtsgrundlage:</strong> mein berechtigtes Interesse, die Website sicher und stabil anzubieten (Art. 6 Abs. 1 lit. f DSGVO).</li>
            <li>
              <strong>Datenübermittlung in die USA:</strong> GitHub ist nach dem EU-US Data Privacy Framework
              zertifiziert. Für die USA gibt es dafür einen Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).
            </li>
            <li>Mehr Infos findest du in der <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.</li>
          </ul>
          <p>
            Die Verbindung zu meiner Website ist mit <strong>HTTPS</strong> verschlüsselt. Die Schriften
            (Pixelify Sans und Nunito) sind direkt auf meiner Website gespeichert, es werden also keine Daten an
            Google oder andere Anbieter geschickt.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="d3">
          <h2 id="d3">3. Cookies und Speicherung in deinem Browser</h2>
          <p>
            Ich setze keine klassischen Cookies, sondern speichere ein paar Dinge im <strong>lokalen Speicher</strong>{' '}
            deines Browsers (Local Storage). Rechtlich ist das gleich zu behandeln wie Cookies (§ 165 Abs. 3 TKG 2021).
          </p>
          <table className="table research-table">
            <caption className="sr-only">Übersicht über gespeicherte Einträge</caption>
            <thead>
              <tr><th scope="col">Was</th><th scope="col">Wozu</th><th scope="col">Wie lange</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Warenkorb</th>
                <td>damit dein Warenkorb nicht verschwindet, wenn du die Seite wechselst (notwendig)</td>
                <td>bis du ihn leerst oder deine Browserdaten löschst</td>
              </tr>
              <tr>
                <th scope="row">Musik-Einstellungen</th>
                <td>damit sich die Seite merkt, wie laut die Hintergrundmusik sein soll (notwendig)</td>
                <td>bis du deine Browserdaten löschst</td>
              </tr>
              <tr>
                <th scope="row">Cookie-Hinweis</th>
                <td>damit der Hinweis nicht bei jedem Besuch neu erscheint (notwendig)</td>
                <td>bis du deine Browserdaten löschst</td>
              </tr>
            </tbody>
          </table>
          <p>
            Diese Einträge brauche ich, damit die Website so funktioniert, wie du es erwartest. Rechtlich brauche
            ich dafür keine Einwilligung, trotzdem weise ich dich beim ersten Besuch mit einem Banner darauf hin.
            Die Einträge bleiben nur in deinem Browser und werden nicht an mich oder andere geschickt. Du kannst
            sie jederzeit löschen, indem du deine Browserdaten für diese Seite löschst.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="d4">
          <h2 id="d4">4. Wenn du mir schreibst (Kontaktformular und E-Mail)</h2>
          <p>
            Wenn du mir über das <Link to="/kontakt">Kontaktformular</Link> oder per E-Mail schreibst, verarbeite ich
            deinen Namen, deine E-Mail-Adresse, das Thema, deine Nachricht und, falls du sie angibst, deine
            Bestellnummer. Ich brauche diese Daten nur, um dir zu antworten.
          </p>
          <ul>
            <li><strong>Rechtsgrundlage:</strong> Wenn es um eine Bestellung geht, die Erfüllung des Vertrags (Art. 6 Abs. 1 lit. b DSGVO), sonst mein berechtigtes Interesse, deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).</li>
            <li><strong>Speicherdauer:</strong> Ich lösche deine Nachricht, sobald die Sache erledigt ist, spätestens nach 6 Monaten, außer ich muss sie aus rechtlichen Gründen länger aufheben.</li>
          </ul>
          <p className="consent-note">Hinweis: Das Kontaktformular ist für diese Lehrveranstaltung nur simuliert. Es wird nichts verschickt oder gespeichert.</p>
        </section>

        <section className="legal-section" aria-labelledby="d5">
          <h2 id="d5">5. Wenn du bei mir einkaufst</h2>
          <p>
            Für eine Bestellung brauche ich deine <strong>E-Mail-Adresse</strong>, damit ich dir deinen Download-Key
            und die Bestätigung schicken kann. Außerdem speichere ich, was du gekauft hast, wann, zu welchem Preis
            und dass du der sofortigen Lieferung zugestimmt hast.
          </p>
          <ul>
            <li><strong>Rechtsgrundlage:</strong> die Erfüllung des Kaufvertrags (Art. 6 Abs. 1 lit. b DSGVO) und meine gesetzlichen Aufbewahrungspflichten (Art. 6 Abs. 1 lit. c DSGVO).</li>
            <li><strong>Speicherdauer:</strong> Rechnungsdaten muss ich nach österreichischem Steuerrecht (§ 132 BAO) 7 Jahre aufbewahren. Danach lösche ich sie.</li>
            <li><strong>Bezahlung:</strong> Für die Zahlung würde ich einen Zahlungsanbieter verwenden, der deine Zahlungsdaten direkt erhält. Ich selbst sehe deine Kartendaten nie.</li>
          </ul>
          <p className="consent-note">Hinweis: Der Kauf ist für diese Lehrveranstaltung nur simuliert. Es wird nichts bezahlt, verschickt oder gespeichert.</p>
        </section>

        <section className="legal-section" aria-labelledby="d6">
          <h2 id="d6">6. Deine Rechte</h2>
          <p>Du hast jederzeit das Recht auf:</p>
          <ul>
            <li><strong>Auskunft:</strong> welche Daten ich über dich gespeichert habe (Art. 15 DSGVO)</li>
            <li><strong>Berichtigung:</strong> falls etwas nicht stimmt (Art. 16 DSGVO)</li>
            <li><strong>Löschung:</strong> deiner Daten, wenn ich sie nicht mehr brauche oder nicht mehr aufheben muss (Art. 17 DSGVO)</li>
            <li><strong>Einschränkung</strong> der Verarbeitung (Art. 18 DSGVO)</li>
            <li><strong>Datenübertragbarkeit:</strong> deine Daten in einem gängigen Format zu bekommen (Art. 20 DSGVO)</li>
            <li><strong>Widerspruch</strong> gegen Verarbeitungen, die auf meinem berechtigten Interesse beruhen (Art. 21 DSGVO)</li>
          </ul>
          <p>
            Schreib mir dafür einfach an <a href="mailto:kontakt@madisettistudio.at">kontakt@madisettistudio.at</a>.
            Ich antworte spätestens innerhalb eines Monats.
          </p>
          <p>
            Wenn du findest, dass ich mit deinen Daten nicht richtig umgehe, kannst du dich bei der{' '}
            <strong>Österreichischen Datenschutzbehörde</strong> beschweren: Barichgasse 40–42, 1030 Wien,{' '}
            <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>, <a href="https://www.dsb.gv.at" rel="noopener noreferrer">www.dsb.gv.at</a>.
            Am liebsten wäre mir aber, du meldest dich vorher bei mir, dann finden wir sicher eine Lösung.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="d7">
          <h2 id="d7">7. Was ich nicht mache</h2>
          <ul>
            <li>Ich verkaufe oder vermiete deine Daten nicht.</li>
            <li>Ich erstelle keine Profile über dich und treffe keine automatischen Entscheidungen über dich (Art. 22 DSGVO).</li>
            <li>Ich verwende keine Statistik- oder Analyse-Tools (wie Google Analytics), keine Werbe-Tracker und keine Social-Media-Plugins.</li>
          </ul>
        </section>
      </div>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der TU Wien. Adresse und
        E-Mail-Adresse sind erfunden.
      </p>
    </section>
  )
}

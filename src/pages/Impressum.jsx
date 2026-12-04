import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'

const gewerbe = [
  ['Rechtsform', 'Einzelunternehmen (nicht im Firmenbuch eingetragen)'],
  ['UID-Nummer', 'ATU12345678'],
  ['Gewerbe', 'Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (freies Gewerbe)'],
  ['Gewerbebehörde', 'Magistratisches Bezirksamt für den 1. Bezirk, Wien'],
  ['Kammer', 'Wirtschaftskammer Wien, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)'],
  [
    'Anwendbare Vorschriften',
    <>Gewerbeordnung (GewO), abrufbar im{' '}
      <a href="https://www.ris.bka.gv.at" rel="noopener noreferrer">Rechtsinformationssystem des Bundes (RIS)</a></>,
  ],
]

export default function Impressum() {
  usePageTitle('Impressum')

  return (
    <section className="container section legal">
      <h1 className="pixel-font">Impressum</h1>
      <p className="lead">
        Hier findest du alle Angaben, die wir als österreichisches Unternehmen auf unserer Website machen müssen
        (nach § 5 E-Commerce-Gesetz, § 63 Gewerbeordnung und § 25 Mediengesetz).
      </p>

      <div className="card legal-doc">
        <section className="legal-section" aria-labelledby="who-title">
          <h2 id="who-title">Wer steckt hinter dieser Website?</h2>
          <address>
            <strong>MadisettiStudio</strong><br />
            Inhaberin: Samantha Madisetti<br />
            Wienerstraße 123<br />
            1010 Wien, Österreich
          </address>
          <p><strong>Unternehmensgegenstand:</strong> Entwicklung und Online-Vertrieb von Computerspielen</p>
        </section>

        <section className="legal-section" aria-labelledby="contact-title">
          <h2 id="contact-title">Kontakt</h2>
          <dl className="facts">
            <div><dt>E-Mail</dt><dd><a href="mailto:kontakt@madisettistudio.example">kontakt@madisettistudio.example</a></dd></div>
            <div><dt>Telefon</dt><dd><a href="tel:+4312345678">+43 1 234 56 78</a></dd></div>
          </dl>
          <p>
            Mehr Möglichkeiten, uns zu erreichen, findest du auf unserer <Link to="/kontakt">Kontaktseite</Link>.
          </p>
        </section>

      <section className="legal-section" aria-labelledby="trade-title">
        <h2 id="trade-title">Gewerbe und Behörde</h2>
        <table className="table legal-table">
          <caption className="sr-only">Angaben zu Rechtsform, Gewerbe, Behörde und Kammer</caption>
          <tbody>
            {gewerbe.map(([k, v]) => (
              <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="legal-section" aria-labelledby="media-title">
        <h2 id="media-title">Offenlegung nach § 25 Mediengesetz</h2>
        <dl className="facts">
          <div><dt>Medieninhaberin</dt><dd>Samantha Madisetti, MadisettiStudio</dd></div>
          <div><dt>Unternehmensgegenstand</dt><dd>Entwicklung und Online-Vertrieb von Computerspielen</dd></div>
          <div><dt>Sitz</dt><dd>Wien</dd></div>
        </dl>
        <p>
          Diese Website stellt unser Studio und unser Spiel vor und dient dem Verkauf. Sie enthält keine darüber
          hinausgehenden redaktionellen Inhalte.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="links-title">
        <h2 id="links-title">Haftung für Links</h2>
        <p>
          Auf unserer Website verlinken wir auch auf andere Seiten, zum Beispiel auf das RIS. Für deren Inhalte sind
          ausschließlich die jeweiligen Betreiber verantwortlich. Als wir die Links gesetzt haben, waren dort keine
          rechtswidrigen Inhalte erkennbar. Falls dir ein Link auffällt, der nicht mehr passt, sag uns bitte Bescheid.
        </p>
      </section>

      <section className="legal-section" aria-labelledby="copy-title">
        <h2 id="copy-title">Urheberrecht</h2>
        <p>
          Die Inhalte dieser Website (Texte, Bilder, Musik, Video und Logo) sind urheberrechtlich geschützt. Woher die
          einzelnen Medien stammen und unter welcher Lizenz wir sie verwenden, steht auf der Seite{' '}
          <Link to="/medien-lizenzen">Medien und Lizenzen</Link>.
        </p>
      </section>
      </div>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der TU Wien. Alle Angaben
        (Adresse, UID-Nummer, Telefonnummer, E-Mail-Adresse) sind erfunden.
      </p>
    </section>
  )
}

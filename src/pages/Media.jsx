import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import { product } from '../data/product.js'
import logo from '../assets/img/logo-willow.webp'
import poster from '../assets/video/gameplay-trailer-poster.webp'

const OPENAI = 'https://openai.com/policies/eu-terms-of-use/'
const HIGGSFIELD = 'https://higgsfield.ai/creator-hub/help-center/account-and-privacy/who-owns-my-generations-and-can-i-use-them-commercially'
const OFL = 'https://openfontlicense.org/'
const MIT = 'https://opensource.org/license/mit'

const images = [
  { src: product.hero.src, name: 'Titelbild „Willow bei Nacht“', where: 'Startseite (großes Bild oben)' },
  ...product.screenshots.map((s) => ({ src: s.src, name: `Screenshot „${s.title}“`, where: 'Startseite (Galerie)' })),
  { src: logo, name: 'Logo (Willow mit Zauberhut)', where: 'Kopfzeile, Über mich, Bewegungsmarke; verkleinert auch als Favicon im Browser-Tab' },
]

export default function Media() {
  usePageTitle('Medien und Lizenzen')

  return (
    <section className="container section legal">
      <h1 className="pixel-font">Medien und Lizenzen</h1>
      <p className="lead">
        Auf dieser Seite liste ich alle Bilder, Videos, Töne, Schriften und Programmteile auf, die auf meiner
        Website vorkommen. Bei jedem steht, woher es kommt und warum ich es verwenden darf.
      </p>

      <aside className="card summary" aria-labelledby="ml-summary">
        <h2 id="ml-summary">Kurz zusammengefasst</h2>
        <ul>
          <li>Die Bilder habe ich mit ChatGPT (OpenAI) erstellt, Trailer und Musik mit Higgsfield.</li>
          <li>Die Sprecherstimme im Trailer mit Audiodeskription kommt von einer freien Stimme (CC0).</li>
          <li>Die Schriften stehen unter der SIL Open Font License, die Programmbibliotheken unter der MIT-Lizenz.</li>
          <li>Die Bewegungsmarke und den Code der Website habe ich selbst geschrieben.</li>
          <li>Ich verwende keine fremden Fotos, keine Stockbilder und keine Musik von anderen Künstlerinnen oder Künstlern.</li>
        </ul>
      </aside>

      <div className="card legal-doc">
        <section className="legal-section" aria-labelledby="m0">
          <h2 id="m0">Ehrlich vorweg: KI-Inhalte und Urheberrecht</h2>
          <p>
            Viele Medien auf meiner Website habe ich mit KI-Tools erstellt. Ich habe dafür eigene Beschreibungen
            (Prompts) geschrieben, die Ergebnisse ausgewählt, zugeschnitten und zusammengestellt.
          </p>
          <p>
            Nach dem österreichischen Urheberrechtsgesetz ist nur eine <strong>eigentümliche geistige Schöpfung</strong>{' '}
            geschützt (§ 1 UrhG), und die muss von einem Menschen kommen. Reine KI-Ergebnisse sind deshalb
            wahrscheinlich <strong>nicht urheberrechtlich geschützt</strong>. Das heißt für mich: Ich darf sie
            verwenden, aber ich kann nicht unbedingt verbieten, dass jemand anderer sie auch verwendet. Geschützt
            sind aber trotzdem meine Marken (siehe <Link to="/about">Über mich</Link>) und alles, was ich selbst
            geschrieben habe, also die Texte und der Code.
          </p>
          <p>
            Alle KI-Anbieter, die ich verwendet habe, erlauben in ihren Nutzungsbedingungen, dass ich die Ergebnisse
            kommerziell nutze.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="m1">
          <h2 id="m1">1. Bilder</h2>
          <p>
            <strong>Erstellt mit:</strong> ChatGPT (OpenAI), nach meinen eigenen Beschreibungen.<br />
            <strong>Rechte:</strong> Laut den <a href={OPENAI} rel="noopener noreferrer">Nutzungsbedingungen von OpenAI</a>{' '}
            gehören die Ergebnisse (Output) mir, soweit das gesetzlich möglich ist, und ich darf sie auch
            kommerziell verwenden. Eine Namensnennung ist nicht verpflichtend.
          </p>
          <div className="table-scroll">
            <table className="research-table media-table">
              <caption className="sr-only">Bilder auf der Website</caption>
              <thead>
                <tr><th scope="col">Vorschau</th><th scope="col">Bild</th><th scope="col">Wo es vorkommt</th></tr>
              </thead>
              <tbody>
                {images.map((img) => (
                  <tr key={img.name}>
                    <td><img src={img.src} alt="" className="media-thumb" loading="lazy" /></td>
                    <th scope="row">{img.name}</th>
                    <td>{img.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" aria-labelledby="m2">
          <h2 id="m2">2. Video</h2>
          <div className="table-scroll">
            <table className="research-table media-table">
              <caption className="sr-only">Videos auf der Website</caption>
              <thead>
                <tr><th scope="col">Vorschau</th><th scope="col">Video</th><th scope="col">Herkunft und Rechte</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><img src={poster} alt="" className="media-thumb" loading="lazy" /></td>
                  <th scope="row">Gameplay-Trailer „Willow’s große Angelmission“ (15 Sekunden)</th>
                  <td>
                    Mit <strong>Higgsfield</strong> nach meinen eigenen Beschreibungen erstellt. Das Vorschaubild
                    ist ein Standbild aus dem Trailer. Laut den{' '}
                    <a href={HIGGSFIELD} rel="noopener noreferrer">Nutzungsbedingungen von Higgsfield</a> (Abschnitt 4.4)
                    beansprucht Higgsfield kein Eigentum an den Ergebnissen und schränkt die kommerzielle Nutzung
                    nicht ein.
                  </td>
                </tr>
                <tr>
                  <td><img src={poster} alt="" className="media-thumb" loading="lazy" /></td>
                  <th scope="row">Trailer mit Audiodeskription</th>
                  <td>
                    Derselbe Trailer, etwas verlängert, mit einer gesprochenen Beschreibung für blinde und
                    sehbehinderte Menschen. Den Beschreibungstext habe ich selbst geschrieben, die Stimme ist
                    computergeneriert (siehe Punkt 3).
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" aria-labelledby="m3">
          <h2 id="m3">3. Musik und Sprache</h2>
          <div className="table-scroll">
            <table className="research-table">
              <caption className="sr-only">Audio auf der Website</caption>
              <thead>
                <tr><th scope="col">Audio</th><th scope="col">Herkunft</th><th scope="col">Lizenz</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Hintergrundmusik (Schleife)</th>
                  <td>Mit <strong>Higgsfield</strong> erstellt. Die Datei ist in ihren Metadaten als KI-generiert gekennzeichnet.</td>
                  <td>Kommerzielle Nutzung erlaubt laut <a href={HIGGSFIELD} rel="noopener noreferrer">Higgsfield-Nutzungsbedingungen</a> (Abschnitt 4.4)</td>
                </tr>
                <tr>
                  <th scope="row">Sprecherstimme der Audiodeskription</th>
                  <td>
                    Erzeugt mit der Sprachausgabe-Software <strong>Piper</strong> und der deutschen Stimme{' '}
                    <strong>„Thorsten“</strong> von Thorsten Müller (Thorsten-Voice-Projekt).
                  </td>
                  <td>
                    Stimme und Sprachdaten: <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.de" rel="noopener noreferrer">CC0 1.0</a>{' '}
                    (gemeinfrei, keine Bedingungen). Piper selbst steht unter der GPL-3.0, das betrifft aber nur das
                    Programm, nicht die damit erzeugte Audiodatei.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Bei CC0 müsste ich eigentlich niemanden nennen. Ich mache es trotzdem: Danke an Thorsten Müller, dass er
            seine Stimme frei zur Verfügung stellt.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="m4">
          <h2 id="m4">4. Schriften</h2>
          <p>
            Beide Schriften liegen direkt auf meiner Website (über die Fontsource-Pakete), sie werden also nicht
            von Google geladen. Die <a href={OFL} rel="noopener noreferrer">SIL Open Font License 1.1</a> erlaubt,
            die Schriften kostenlos zu verwenden, auch kommerziell. Nur verkaufen darf man die Schriftdateien
            selbst nicht.
          </p>
          <div className="table-scroll">
            <table className="research-table">
              <caption className="sr-only">Schriften auf der Website</caption>
              <thead>
                <tr><th scope="col">Schrift</th><th scope="col">Wofür</th><th scope="col">Urheber</th><th scope="col">Lizenz</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><span className="pixel-font">Pixelify Sans</span></th>
                  <td>Überschriften und Logo-Schriftzug</td>
                  <td>Stefie Justprince, © 2021 The Pixelify Sans Project Authors</td>
                  <td>SIL Open Font License 1.1</td>
                </tr>
                <tr>
                  <th scope="row">Nunito</th>
                  <td>Fließtext</td>
                  <td>Vernon Adams u. a., © 2014 The Nunito Project Authors</td>
                  <td>SIL Open Font License 1.1</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" aria-labelledby="m5">
          <h2 id="m5">5. Selbst gemacht</h2>
          <ul>
            <li><strong>Bewegungsmarke:</strong> Die Animation auf der Seite <Link to="/about">Über mich</Link> habe ich mit eigenem Code (CSS) gebaut. Es ist kein Video, sondern wird direkt im Browser gezeichnet.</li>
            <li><strong>Texte:</strong> Alle Texte auf der Website, auch die Bildbeschreibungen und die Audiodeskription, habe ich selbst geschrieben.</li>
            <li><strong>Design und Code:</strong> Farben, Layout und der Code der Website stammen von mir.</li>
          </ul>
        </section>

        <section className="legal-section" aria-labelledby="m6">
          <h2 id="m6">6. Verwendete Software-Bibliotheken</h2>
          <p>Meine Website verwendet diese Open-Source-Bibliotheken. Ihre Lizenzhinweise sind im Programmcode mitgeliefert.</p>
          <div className="table-scroll">
            <table className="research-table">
              <caption className="sr-only">Software-Bibliotheken</caption>
              <thead>
                <tr><th scope="col">Bibliothek</th><th scope="col">Wofür</th><th scope="col">Lizenz</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">React und React DOM</th><td>Grundgerüst der Website</td><td><a href={MIT} rel="noopener noreferrer">MIT</a></td></tr>
                <tr><th scope="row">React Router</th><td>Wechsel zwischen den Seiten</td><td><a href={MIT} rel="noopener noreferrer">MIT</a></td></tr>
                <tr><th scope="row">Fontsource</th><td>Schriften selbst hosten</td><td>Schriften: SIL OFL 1.1</td></tr>
                <tr><th scope="row">Vite</th><td>Werkzeug zum Bauen der Website (nicht Teil der Website selbst)</td><td><a href={MIT} rel="noopener noreferrer">MIT</a></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="legal-section" aria-labelledby="m7">
          <h2 id="m7">7. Darfst du meine Medien verwenden?</h2>
          <p>
            Wenn du über mein Spiel berichten willst, zum Beispiel in einem Let’s Play, einer Rezension oder einem
            Social-Media-Post, darfst du die Bilder und den Trailer gerne dafür verwenden. Bitte nenn dabei
            „MadisettiStudio“. Für alles andere, vor allem für das Logo, schreib mir vorher kurz. Was beim Spiel
            selbst erlaubt ist, steht in meinen <Link to="/lizenz">Lizenzbedingungen</Link>.
          </p>
          <p>
            Falls dir auffällt, dass ich bei einem Medium etwas falsch angegeben habe, melde dich bitte über
            die <Link to="/kontakt">Kontaktseite</Link>. Ich korrigiere das sofort.
          </p>
        </section>
      </div>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der TU Wien.
      </p>
    </section>
  )
}

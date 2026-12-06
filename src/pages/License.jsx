import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import { product } from '../data/product.js'

export default function License() {
  usePageTitle('Lizenz')

  return (
    <section className="container section legal">
      <h1 className="pixel-font">Lizenz</h1>
      <p className="lead">
        Wenn du <em>{product.title}</em> kaufst, kaufst du genau genommen nicht das Spiel selbst, sondern eine
        Lizenz, also das Recht, das Spiel zu benutzen. Hier steht, was du damit darfst, was bei mir bleibt und wofür
        ich hafte. Deine gesetzlichen Rechte als Verbraucherin oder Verbraucher bleiben davon immer unberührt.
      </p>

      <aside className="card summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Kurz zusammengefasst</h2>
        <ul>
          <li>Du darfst das Spiel privat spielen, so lange du willst, auf bis zu drei eigenen PCs.</li>
          <li>Let's Plays, Streams und Screenshots sind erlaubt, auch mit Werbeeinnahmen.</li>
          <li>Du darfst das Spiel nicht kopieren und weitergeben, nicht vermieten und keine Inhalte daraus für eigene Produkte verwenden.</li>
          <li>Das Spiel, die Figur Willow und meine Marken bleiben bei mir.</li>
          <li>Bei Mängeln gilt die gesetzliche Gewährleistung, und ich hafte so, wie es das österreichische Recht vorsieht.</li>
        </ul>
      </aside>

      <div className="card legal-doc">
        <section className="legal-section" aria-labelledby="l1">
          <h2 id="l1">1. Was du mit dem Kauf bekommst</h2>
          <p>
            Mit dem Kauf bekommst du ein <strong>einfaches</strong> (also nicht exklusives), <strong>zeitlich
            unbegrenztes</strong> Recht, das Spiel für <strong>private, nicht-kommerzielle Zwecke</strong> zu nutzen.
            Konkret heißt das:
          </p>
          <ul>
            <li>Du darfst das Spiel auf <strong>bis zu drei eigenen Windows-PCs</strong> installieren und spielen.</li>
            <li>Du darfst dir eine <strong>Sicherungskopie</strong> der Installationsdateien machen.</li>
            <li>Alle Updates und Fehlerbehebungen, die ich veröffentliche, sind im Preis enthalten.</li>
            <li>
              Du darfst <strong>Let's Plays, Streams, Videos und Screenshots</strong> vom Spiel machen und
              veröffentlichen, auch auf Kanälen mit Werbeeinnahmen (z. B. YouTube oder Twitch). Ich freue mich, wenn
              du dabei den Titel des Spiels nennst.
            </li>
          </ul>
        </section>

        <section className="legal-section" aria-labelledby="l2">
          <h2 id="l2">2. Was nicht erlaubt ist</h2>
          <ul>
            <li>Das Spiel oder deinen Key zu <strong>kopieren und an andere weiterzugeben</strong> oder im Internet zum Download anzubieten.</li>
            <li>Das Spiel zu <strong>vermieten oder zu verleihen</strong>.</li>
            <li>
              Den Programmcode zu verändern, zurückzuentwickeln (Reverse Engineering) oder zu entschlüsseln, außer
              soweit das Gesetz es ausdrücklich erlaubt.
            </li>
            <li>
              Inhalte aus dem Spiel, zum Beispiel Figuren, Grafiken, Musik oder das Logo, <strong>für eigene
              Produkte</strong> zu verwenden, etwa für Merch, eigene Spiele oder Werbung.
            </li>
          </ul>
          <p>
            Wenn du deine Lizenz an jemand anderen weitergibst, musst du das Spiel bei dir vollständig löschen. Du
            darfst keine Kopie behalten, und es darf immer nur eine Person das Spiel mit dieser Lizenz nutzen.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="l3">
          <h2 id="l3">3. Was bei mir bleibt</h2>
          <p>
            Alle Rechte am Spiel, die ich dir oben nicht ausdrücklich einräume, bleiben bei mir. Dazu gehören vor
            allem der Programmcode, die Spielwelt, die Geschichte und die Figur Willow.
          </p>
          <p>
            Auch meine Marken bleiben bei mir: die Wortmarke "{product.title}", die Bildmarke (Willow mit
            Zauberhut) und die Bewegungsmarke. Mehr dazu findest du auf der Seite <Link to="/about">Über uns</Link>.
            Du darfst den Namen des Spiels natürlich verwenden, um über das Spiel zu sprechen, zum Beispiel im Titel
            deines Let's Plays. Es darf aber nicht so aussehen, als wäre dein Inhalt ein offizielles Produkt von mir.
          </p>
          <p>
            <strong>Ehrlicher Hinweis zu KI-Inhalten:</strong> Einige Bilder habe ich mit ChatGPT (OpenAI) erstellt,
            den Trailer und die Hintergrundmusik mit Higgsfield. Laut den Nutzungsbedingungen beider Anbieter darf ich
            diese Inhalte kommerziell verwenden. Weil sie mit KI erstellt wurden, sind sie urheberrechtlich
            wahrscheinlich nur eingeschränkt geschützt. Die Regeln auf dieser Seite gelten trotzdem, weil du ihnen
            beim Kauf zustimmst. Genaue Angaben zu allen Medien stehen auf der Seite{' '}
            <Link to="/medien-lizenzen">Medien und Lizenzen</Link>.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="l4">
          <h2 id="l4">4. Rückgabe (Rücktrittsrecht)</h2>
          <p>
            Bei Online-Käufen hast du in Österreich grundsätzlich ein <strong>Rücktrittsrecht von 14 Tagen</strong>.
            Bei digitalen Inhalten wie einem Spiel-Download fällt es aber weg, sobald ich mit der Lieferung beginne,
            wenn du
          </p>
          <ol>
            <li>vorher ausdrücklich zugestimmt hast, dass du den Key sofort bekommst, und</li>
            <li>bestätigt hast, dass du weißt, dass du dadurch dein Rücktrittsrecht verlierst.</li>
          </ol>
          <p>
            Beides fragt der Warenkorb vor der Bestellung mit einem eigenen Häkchen ab, und du bekommst die
            Bestätigung zusätzlich per E-Mail. Solange ich dir noch keinen Key geschickt habe, kannst du ganz normal
            zurücktreten. Schreib mir dafür einfach über die <Link to="/kontakt">Kontaktseite</Link>.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="l5">
          <h2 id="l5">5. Wenn etwas nicht funktioniert (Gewährleistung)</h2>
          <p>
            Für das Spiel gilt die <strong>gesetzliche Gewährleistung</strong>. Das Spiel muss also so funktionieren,
            wie es im <Link to="/shop">Shop</Link> beschrieben ist, wenn dein PC die Systemanforderungen erfüllt.
            Wenn du einen Fehler findest, melde ihn bitte bei mir. Ich versuche dann zuerst, ihn mit einem Update zu
            beheben. Klappt das nicht, bekommst du dein Geld ganz oder teilweise zurück.
          </p>
          <p>
            Ich stelle außerdem für eine angemessene Zeit Updates bereit, die nötig sind, damit das Spiel weiter
            funktioniert, zum Beispiel nach einem größeren Windows-Update.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="l6">
          <h2 id="l6">6. Haftung</h2>
          <p>
            Ich mache mein Spiel mit viel Sorgfalt, aber ganz ohne Fehler ist keine Software. Deshalb gilt
            Folgendes:
          </p>
          <ul>
            <li>
              Wenn ich einen Schaden <strong>grob fahrlässig</strong> verursache, hafte ich voll.
            </li>
            <li>
              Für <strong>Personenschäden</strong> hafte ich immer, auch bei leichter Fahrlässigkeit. Die Haftung
              nach dem Produkthaftungsgesetz bleibt ebenfalls unberührt.
            </li>
            <li>
              Bei <strong>leichter Fahrlässigkeit</strong> hafte ich nicht für Folgeschäden wie zum Beispiel
              verlorene Spielstände oder entgangenen Gewinn. Das gilt nicht, wenn ich meine Hauptpflicht verletze,
              dir ein funktionierendes Spiel bereitzustellen.
            </li>
          </ul>
          <p>
            Damit möglichst wenig verloren gehen kann, empfehle ich dir, deine Spielstände ab und zu zu sichern.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="l7">
          <h2 id="l7">7. Sonstiges</h2>
          <p>
            Es gilt österreichisches Recht. Wenn du als Verbraucherin oder Verbraucher in einem anderen EU-Land
            wohnst, gelten für dich zusätzlich die zwingenden Verbraucherschutzregeln deines Landes.
          </p>
          <p>
            Wenn du Fragen zur Lizenz hast, <Link to="/kontakt">schreib mir einfach</Link>.
          </p>
        </section>
      </div>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der
        TU Wien. Alle Käufe auf dieser Website sind simuliert.
      </p>
    </section>
  )
}

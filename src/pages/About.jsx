import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'
import BrandMotion from '../components/BrandMotion.jsx'
import logo from '../assets/img/logo-willow.webp'
import { formatPrice, product } from '../data/product.js'

// Ergebnisse der Markenrecherche (TMview, Stand 04./05.12.2026)
// Filter: Schutz in Österreich (österreichische, EU- und internationale Marken),
// Nizza-Klasse 9 oder 41, Status eingetragen oder angemeldet.
const research = [
  {
    what: 'Wortwahl: "HappyPaws" (mein erster Name)',
    result: (
      <>
        Weltweit gibt es über 200 Marken mit "Happy Paws", u. a. in den USA für Software. In Österreich und der EU
        ist für Spiele zwar nichts eingetragen, aber der Name ist so verbreitet, dass er kaum unterscheidbar wäre.
        <strong> Deshalb habe ich ihn verworfen.</strong>
      </>
    ),
  },
  {
    what: 'Wortwahl: "Pawsome" (mein zweiter Titel)',
    result: (
      <>
        Treffer: Die EU-Marke <strong>"PAWSOME" von Spin Master Ltd.</strong> ist ausdrücklich für herunterladbare
        Computerspiel-Software (Klasse 9) eingetragen. Gleiches Wort, gleiche Ware, also Verwechslungsgefahr.
        <strong> Deshalb habe ich den Titel geändert.</strong>
      </>
    ),
  },
  {
    what: 'Wortwahl: "Willow"',
    result: (
      <>
        28 Treffer, die meisten aus ganz anderen Bereichen (Medizintechnik, Mode, Musik). Für Spiele gibt es
        "WILLOW TREE" und "LIFE IN WILLOWDALE FARM ADVENTURES". Beide sehen und klingen als Ganzes anders als mein
        Titel, und ich verwende "Willow" nie allein, sondern nur als Namen meiner Figur im Titel.
      </>
    ),
  },
  {
    what: 'Wortwahl: "Wondrous" und der ganze Titel',
    result: (
      <>
        "Wondrous" ergibt 2 Treffer: eine Marke für Coaching und "THE WONDROUS ROAD AHEAD" für Spiele. Dort ist
        "wondrous" aber nur ein allgemeines Adjektiv in einem ganz anderen Titel. Für "wondrous adventure" und für
        "Madisetti" gibt es <strong>0 Treffer</strong>.
      </>
    ),
  },
  {
    what: 'Bildwahl',
    result: 'Willow ist eine eigene Figur. Ich habe darauf geachtet, dass sie keiner bekannten Katzen- oder Hexenfigur aus Filmen, Serien oder Spielen ähnelt.',
  },
  {
    what: 'Farbwahl',
    result: 'Lila und Gold sind bei Fantasy-Themen weit verbreitet und können nicht für Spiele allgemein beansprucht werden. Ich verwende keine bekannte Farbkombination einer anderen Marke.',
  },
  {
    what: 'Formwahl und Positionswahl',
    result: 'Mein Logo ist quadratisch und steht wie bei den meisten Websites oben links. Ich übernehme keine Form oder Platzierung, die für eine andere Marke typisch ist.',
  },
]

export default function About() {
  usePageTitle('Über uns')
  return (
    <section className="container section about">
      <h1 className="pixel-font">Über uns</h1>

      <section className="card about-intro" aria-labelledby="who-title">
        <h2 id="who-title" className="about-h2">Wer ich bin</h2>
        <p>
          Ich bin Samantha Madisetti und habe 2026 in Wien mein kleines Indie-Studio MadisettiStudio gegründet. Im
          Moment mache ich alles selbst: Ich entwerfe, programmiere und zeichne meine Spiele.
        </p>
        <p>
          Ich mache gemütliche 2D-Spiele im Pixel-Art-Stil, die man ohne Zeitdruck und ohne Stress spielen kann. Gute
          Spiele brauchen für mich keine Abos, Lootboxen oder In-Game-Käufe. Deshalb gibt es meine Spiele zum{' '}
          <strong>einmaligen Preis</strong>: kaufen und für immer spielen.
        </p>
        <p>
          MadisettiStudio ist ein Einzelunternehmen mit Sitz in Wien, und ich bin die einzige Mitarbeiterin. Meine
          Spiele sind für alle, die gern gemütlich und ohne Stress spielen, also für Kinder, Familien und Erwachsene,
          die nach einem langen Tag abschalten wollen. Verkauft wird nur über meinen eigenen Webshop.
        </p>

        <h2 className="about-h2">Mein erstes Spiel</h2>
        <p>
          <em>{product.title}</em> ist ein 2D-Open-World-Abenteuer für alle Altersgruppen (PEGI 3). Du spielst Willow,
          eine kleine schwarze Katze mit einem lila Zauberhut. Du erkundest Wälder, Strände und schwebende Inseln,
          sammelst Zaubersprüche, pflanzt magische Kräuter und gehst angeln.
        </p>
        <p>
          Erhältlich für Windows als digitaler Download-Key, für {formatPrice(product.price)} als Einmalkauf.{' '}
          <Link to="/shop">Zum Shop</Link>
        </p>
      </section>

      <section aria-labelledby="marks-title">
        <h2 id="marks-title" className="about-h2">Meine Marken</h2>
        <p className="about-lead">
          Damit man mein Studio und mein Spiel sofort wiedererkennt, habe ich drei verschiedene Marken entwickelt:
          eine Wortmarke, eine Bildmarke und eine Bewegungsmarke.
        </p>

        <article className="card brand-card" aria-labelledby="word-title">
          <div className="brand-visual word-visual" aria-hidden="true">
            <span>Willow's Wondrous Adventure</span>
          </div>
          <div>
            <h3 id="word-title">1. Wortmarke: "Willow's Wondrous Adventure"</h3>
            <dl className="facts brand-facts">
              <div>
                <dt>Was sie zeigt</dt>
                <dd>Den Namen meines Spiels, als reinen Text, unabhängig von Schriftart und Farbe.</dd>
              </div>
              <div>
                <dt>Bedeutung</dt>
                <dd>
                  "Willow" ist der Name meiner Heldin. Auf Englisch heißt das "Weide", ein Baum, der gut zu einer
                  Spielwelt voller Wälder passt. "Wondrous" bedeutet "wundersam" und steht für die Magie und die
                  Überraschungen, die man im Spiel entdeckt.
                </dd>
              </div>
              <div>
                <dt>Nizza-Klassen</dt>
                <dd>
                  <strong>Klasse 9:</strong> Herunterladbare Computerspielsoftware<br />
                  <strong>Klasse 41:</strong> Unterhaltung; Bereitstellung von Online-Computerspielen (nicht herunterladbar)
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <article className="card brand-card" aria-labelledby="image-title">
          <div className="brand-visual image-visual">
            <img
              src={logo}
              alt="Bildmarke: Kopf der schwarzen Katze Willow mit grünen Augen und lila Zauberhut mit goldenem Mond und Sternen, im Pixel-Art-Stil"
              className="pixel"
              width="512"
              height="512"
            />
          </div>
          <div>
            <h3 id="image-title">2. Bildmarke: Willow mit Zauberhut</h3>
            <dl className="facts brand-facts">
              <div>
                <dt>Was sie zeigt</dt>
                <dd>
                  Willows Kopf mit großen grünen Augen und einem lila Zauberhut mit goldenem Mond und Sternen, im
                  Pixel-Art-Stil, ohne Schrift.
                </dd>
              </div>
              <div>
                <dt>Bedeutung</dt>
                <dd>
                  Schwarze Katzen gelten in vielen Ländern als Glücksbringer, und ich wollte zeigen, dass sie alles
                  andere als ein schlechtes Omen sind. Der lila Hut steht für Magie, Mond und Sterne für die
                  Abenteuer, die nachts beginnen. Die Pixel-Optik zeigt sofort, welche Art von Spiel man bekommt.
                </dd>
              </div>
              <div>
                <dt>Farben</dt>
                <dd>Lila, Gold, Schwarz, Grün</dd>
              </div>
              <div>
                <dt>Nizza-Klassen</dt>
                <dd>
                  <strong>Klasse 9:</strong> Herunterladbare Computerspielsoftware<br />
                  <strong>Klasse 41:</strong> Unterhaltung; Bereitstellung von Online-Computerspielen (nicht herunterladbar)
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <article className="card brand-card" aria-labelledby="motion-title">
          <BrandMotion />
          <div>
            <h3 id="motion-title">3. Bewegungsmarke: Willows Zauberfunken</h3>
            <p>
              Meine Bewegungsmarke zeigt in drei Sekunden, worum es bei MadisettiStudio geht: Sterne funkeln am
              Nachthimmel auf, Willow springt ins Bild, aus ihrem Zauberhut sprühen goldene Funken und zum Schluss
              erscheint mein Studioname.
            </p>
            <dl className="facts brand-facts">
              <div>
                <dt>Bedeutung</dt>
                <dd>
                  Sterne und Nachthimmel stehen für die Magie in meinen Spielen, der Sprung für Willows verspielten
                  Charakter, und die Funken aus dem Hut sind ihr Markenzeichen. Die Bewegung läuft absichtlich in
                  kleinen "pixeligen" Schritten, passend zu meinem Pixel-Art-Stil.
                </dd>
              </div>
              <div>
                <dt>Einsatz</dt>
                <dd>Beim Start des Spiels, am Ende von Trailern und in Videos auf Social Media.</dd>
              </div>
              <div>
                <dt>Nizza-Klassen</dt>
                <dd>
                  <strong>Klasse 9:</strong> Herunterladbare Computerspielsoftware<br />
                  <strong>Klasse 41:</strong> Unterhaltung; Bereitstellung von Online-Computerspielen (nicht herunterladbar)
                </dd>
              </div>
              <div>
                <dt>Darstellung</dt>
                <dd>Als Videodatei (MP4), so wie Bewegungsmarken auch bei der Anmeldung eingereicht werden.</dd>
              </div>
            </dl>
          </div>
        </article>
      </section>

      <section className="card research" aria-labelledby="research-title">
        <h2 id="research-title" className="about-h2">So habe ich geprüft, dass ich keine fremden Marken verletze</h2>
        <p>
          Bevor ich mich für Namen und Logo entschieden habe, habe ich in <strong>TMview</strong> recherchiert. Dort
          sind auch die EU-Marken des EUIPO und die internationalen Marken der WIPO (Madrid-System) enthalten. Gesucht
          habe ich nach Marken, die <strong>in Österreich gelten</strong> (österreichische, EU- und internationale
          Marken), in den <strong>Klassen 9 und 41</strong>, die eingetragen oder angemeldet sind.
        </p>
        <p>
          Mein Spiel hatte dabei zwei Namen, bevor es zu <em>Willow's Wondrous Adventure</em> wurde:{' '}
          <strong>HappyPaws → Willow's Pawsome Adventure → Willow's Wondrous Adventure</strong>. Beide Änderungen
          kamen direkt aus der Recherche.
        </p>
        <table className="table research-table">
          <caption className="sr-only">Ergebnisse der Markenrecherche</caption>
          <thead>
            <tr><th scope="col">Was ich geprüft habe</th><th scope="col">Ergebnis</th></tr>
          </thead>
          <tbody>
            {research.map((r) => (
              <tr key={r.what}><th scope="row">{r.what}</th><td>{r.result}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="fine-print">Stand der Recherche: 4. und 5. Dezember 2026.</p>
      </section>
    </section>
  )
}

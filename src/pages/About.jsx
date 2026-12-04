import usePageTitle from './usePageTitle.js'
import BrandMotion from '../components/BrandMotion.jsx'

export default function About() {
  usePageTitle('Über uns')
  return (
    <section className="container section about">
      <h1 className="pixel-font">Über uns</h1>

      <section aria-labelledby="marks-title">
        <h2 id="marks-title" className="about-h2">Unsere Marken</h2>

        <article className="card brand-card" aria-labelledby="motion-title">
          <BrandMotion />
          <div>
            <h3 id="motion-title">Bewegungsmarke</h3>
            <p>
              Unsere Bewegungsmarke zeigt in drei Sekunden, worum es bei MadisettiStudio geht: Sterne funkeln am
              Nachthimmel auf, Willow springt ins Bild, aus ihrem Zauberhut sprühen goldene Funken und zum Schluss
              erscheint unser Name.
            </p>
            <dl className="facts brand-facts">
              <div>
                <dt>Bedeutung</dt>
                <dd>
                  Sterne und Nachthimmel stehen für die Magie in unseren Spielen, der Sprung für Willows verspielten
                  Charakter, und die Funken aus dem Hut sind ihr Markenzeichen. Die Bewegung läuft absichtlich in
                  kleinen „pixeligen“ Schritten, passend zu unserem Pixel-Art-Stil.
                </dd>
              </div>
              <div>
                <dt>Einsatz</dt>
                <dd>Beim Start des Spiels, am Ende von Trailern und in Videos auf Social Media.</dd>
              </div>
              <div>
                <dt>Nizza-Klassen</dt>
                <dd>
                  Klasse 9 (herunterladbare Computerspiele)<br />
                  Klasse 41 (Unterhaltung, Bereitstellung von Online-Spielen)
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

      <p className="fine-print">Weitere Inhalte folgen.</p>
    </section>
  )
}

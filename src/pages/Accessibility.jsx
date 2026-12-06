import { Link } from 'react-router-dom'
import usePageTitle from './usePageTitle.js'

export default function Accessibility() {
  usePageTitle('Barrierefreiheitserklärung')

  return (
    <section className="container section legal">
      <h1 className="pixel-font">Barrierefreiheit</h1>
      <p className="lead">
        Mir ist wichtig, dass alle Menschen meine Website nutzen können, egal ob mit Maus, nur mit der Tastatur, mit
        Screenreader oder mit vergrößerter Schrift. Diese Erklärung gilt für die Website{' '}
        <strong>smadisetti25.github.io</strong> von MadisettiStudio.
      </p>

      <div className="card legal-doc">
        <section className="legal-section" aria-labelledby="a1">
          <h2 id="a1">Freiwillig barrierefrei</h2>
          <p>
            Rechtlich wäre ich dazu nicht verpflichtet: Das österreichische Barrierefreiheitsgesetz (BaFG) gilt zwar
            grundsätzlich für Webshops, aber nicht für Kleinstunternehmen mit weniger als 10 Beschäftigten und
            höchstens 2 Millionen Euro Jahresumsatz. Mein Studio besteht nur aus mir.
          </p>
          <p>
            Ich habe mich trotzdem bemüht, die Website <strong>freiwillig so barrierefrei wie möglich</strong> zu
            gestalten, weil Spiele und Shops für alle da sein sollen.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="a2">
          <h2 id="a2">Wie barrierefrei ist die Website?</h2>
          <p>
            Die Website ist nach meinem Selbsttest <strong>vollständig vereinbar</strong> mit den Richtlinien für
            barrierefreie Webinhalte <strong>WCAG 2.2, Konformitätsstufe AA</strong>.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="a3">
          <h2 id="a3">Was ich dafür gemacht habe</h2>
          <ul>
            <li><strong>Gut lesbare Farben:</strong> Alle Texte haben einen Kontrast von mindestens 4,5:1 zum Hintergrund.</li>
            <li><strong>Lesbare Schrift:</strong> Die Pixelschrift verwende ich nur für Überschriften und Buttons, längere Texte stehen in einer gut lesbaren Schrift.</li>
            <li><strong>Bedienung mit der Tastatur:</strong> Alles funktioniert auch ohne Maus. Mit "Zum Inhalt springen" kommst du direkt zum Inhalt, und ein Rahmen zeigt dir immer, wo du gerade bist.</li>
            <li><strong>Bilder:</strong> Alle Bilder haben eine Beschreibung (Alternativtext) für Screenreader.</li>
            <li><strong>Video:</strong> Der Trailer startet nie von selbst. Es gibt eine Version mit <strong>Audiodeskription</strong>, in der eine Stimme beschreibt, was im Bild passiert, und zusätzlich eine ausführliche Textbeschreibung.</li>
            <li><strong>Musik:</strong> Die Hintergrundmusik ist leise und lässt sich oben rechts auf jeder Seite lauter, leiser oder ganz ausschalten.</li>
            <li><strong>Animationen:</strong> Sie dauern höchstens drei Sekunden. Wer am Gerät "Bewegung reduzieren" eingestellt hat, sieht sie gar nicht.</li>
            <li><strong>Formulare:</strong> Alle Felder sind beschriftet. Fehlermeldungen sagen dir genau, was nicht passt, und werden auch vom Screenreader vorgelesen.</li>
            <li><strong>Handy und Zoom:</strong> Die Website funktioniert auf kleinen Bildschirmen und bei 200 % Vergrößerung.</li>
            <li><strong>Gleicher Aufbau überall:</strong> Menü, Kontakt-Link und Fußzeile sind auf jeder Seite an derselben Stelle.</li>
          </ul>
        </section>

        <section className="legal-section" aria-labelledby="a4">
          <h2 id="a4">Was noch nicht barrierefrei ist</h2>
          <p>
            Mir sind keine Barrieren bekannt. Falls dir doch etwas auffällt, sag mir bitte Bescheid (siehe unten).
          </p>
        </section>

        <section className="legal-section" aria-labelledby="a5">
          <h2 id="a5">Wie ich das geprüft habe</h2>
          <p>Diese Erklärung habe ich am <strong>5. Dezember 2026</strong> erstellt. Geprüft habe ich die Website selbst, und zwar so:</p>
          <ul>
            <li>automatische Tests mit <strong>axe DevTools</strong> auf allen Seiten und mit <strong>WAVE</strong> auf der Startseite (AIM-Score 9,9 von 10)</li>
            <li>Bedienung nur mit der Tastatur, inklusive einer kompletten (simulierten) Bestellung</li>
            <li>Vergrößerung auf 200 % und Ansicht auf dem Handy</li>
          </ul>
        </section>

        <section className="legal-section" aria-labelledby="a6">
          <h2 id="a6">Barriere gefunden? Schreib mir!</h2>
          <p>Wenn du auf meiner Website auf ein Problem stößt oder etwas nicht nutzen kannst, melde dich bitte:</p>
          <ul>
            <li>per E-Mail an <a href="mailto:kontakt@madisettistudio.at">kontakt@madisettistudio.at</a></li>
            <li>oder über das <Link to="/kontakt">Kontaktformular</Link></li>
          </ul>
          <p>Ich versuche, innerhalb von 2 Werktagen zu antworten und das Problem so schnell wie möglich zu beheben.</p>
        </section>

        <section className="legal-section" aria-labelledby="a7">
          <h2 id="a7">Wenn wir keine Lösung finden</h2>
          <p>
            Wenn du dich wegen einer Barriere benachteiligt fühlst und wir das nicht gemeinsam lösen können, kannst du
            nach dem Bundes-Behindertengleichstellungsgesetz ein kostenloses <strong>Schlichtungsverfahren beim
            Sozialministeriumservice</strong> beantragen.
          </p>
        </section>
      </div>

      <p className="fine-print">
        MadisettiStudio ist ein fiktives Unternehmen im Rahmen einer Lehrveranstaltung an der TU Wien. Die
        E-Mail-Adresse ist erfunden.
      </p>
    </section>
  )
}

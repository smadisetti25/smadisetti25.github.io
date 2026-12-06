import heroNacht from '../assets/img/hero-nacht.webp'
import zaubergarten from '../assets/img/gameplay-zaubergarten.webp'
import waldabenteuer from '../assets/img/gameplay-waldabenteuer.webp'
import blumenwiese from '../assets/img/gameplay-blumenwiese.webp'

export const product = {
  id: 'willows-wondrous-adventure',
  title: "Willow's Wondrous Adventure",
  tagline: 'Ein gemütliches 2D-Open-World-Abenteuer mit einer kleinen Katze und einem großen Zauberhut.',
  price: 29.9,
  vatRate: 0.2,
  platform: 'Windows 10/11 (64-Bit)',
  delivery: 'Digitaler Download-Key per E-Mail',
  pegi: 'PEGI 3 – für alle Altersgruppen',
  hero: {
    src: heroNacht,
    alt: 'Pixel-Art-Szene bei Nacht: Die schwarze Katze Willow mit lila Zauberhut sitzt auf einem Holzzaun, neben ihr Zauberbücher und ein Trank, im Hintergrund ein See, ein Wasserfall und ein Schloss unter der Mondsichel.',
  },
  features: [
    { title: 'Open World', text: 'Wälder, Wiesen, Höhlen und sogar schwebende Inseln. Du kannst überall hin, wann du willst.' },
    { title: 'Zaubersprüche sammeln', text: 'Willows Hut lernt mit jedem Abenteuer neue Zauber, die neue Wege öffnen.' },
    { title: 'Garten und Handwerk', text: 'Pflanze magische Kräuter, braue Tränke und sammle Kristalle für dein Zuhause.' },
    { title: 'Für alle Altersgruppen', text: 'Es gibt keinen Zeitdruck und keine Gewalt, deshalb passt das Spiel für Kinder genauso wie für Erwachsene.' },
  ],
  screenshots: [
    {
      src: zaubergarten,
      title: 'Der Zaubergarten',
      alt: 'Gameplay bei Tag: Willow steht mit Zauberstab vor ihrem Häuschen mit lila Dach, daneben ein Gemüsegarten und ein Bach mit Wasserfall. Unten eine Kristallhöhle und eine Inventarleiste mit Zauberstab, Spitzhacke, Samen, Trank, Kristallen, Beeren, Lavendel und Honig.',
    },
    {
      src: waldabenteuer,
      title: 'Abends im Zauberwald',
      alt: 'Dieselbe Szene in der Abenddämmerung: violetter Himmel mit Mondsichel, leuchtende Laternen, Glühwürmchen und ein Teich mit Seerosen.',
    },
    {
      src: blumenwiese,
      title: 'Die große Blumenwiese',
      alt: 'Gameplay auf einer weiten Blumenwiese bei Sonnenschein: Willow sitzt im Gras, daneben ein Hase, Schmetterlinge und Bienen, im Hintergrund schneebedeckte Berge.',
    },
  ],
  requirements: [
    ['Betriebssystem', 'Windows 10 oder 11, 64-Bit'],
    ['Prozessor', 'Dual-Core, 2 GHz'],
    ['Arbeitsspeicher', '4 GB RAM'],
    ['Grafik', 'DirectX-11-kompatibel'],
    ['Speicherplatz', '1 GB'],
  ],
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' }).format(value)

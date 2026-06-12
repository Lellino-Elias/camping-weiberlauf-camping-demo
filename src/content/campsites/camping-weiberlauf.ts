import type { CampsiteConfig } from "../types";

/**
 * Campingplatz & Chalets Weiberlauf — GEOcamping B47, Paddel- & Freizeitcamp an der Salza.
 * Quelle sehr dünn (eine echte Inhaltsseite) und bildarm: nur 4 belegbare, platzeigene Fotos.
 * Darum bewusst schlanke, ehrliche Belegung — Camping-/Galerie-/Optional-Sektionen blenden sich
 * sauber aus, statt mit Platzhaltern zu lügen. Preise nirgends in der Quelle → Richtpreise.
 */
const IMG = "/campsites/camping-weiberlauf";

const weiberlauf: CampsiteConfig = {
  name: "Campingplatz & Chalets Weiberlauf",
  shortName: "Weiberlauf",
  slug: "camping-weiberlauf",
  ort: "Landl",
  region: "Steiermark",
  brandKind: "Paddel- & Freizeitcamp",
  regionLong: "Salzatal · Gesäuse · Steiermark · Österreich",

  heroVariant: "center",

  claim: "Camping auf drei Etagen direkt an der Salza",
  claimEmphasis: "an der Salza",
  emailDetail: "euer Raftingcenter direkt an der Salza",
  intro:
    "Seit 1986 liegt der einzige Drei-Etagen-Campingplatz direkt am Ufer der Salza — mit eigenen Holz-Chalets, Stellplätzen über dem Wasser und dem Raftingcenter gleich nebenan.",

  statement: {
    text: "Drei Etagen über dem Wasser, Holz-Chalets seit 1986 und die Salza direkt vor dem Vorzelt.",
    emphasis: "Holz-Chalets seit 1986",
  },

  pillars: [
    {
      title: "Direkt an der Salza",
      text: "Der Platz liegt unmittelbar am Ufer der Salza — demselben Fluss, auf dem das hauseigene Raftingcenter unterwegs ist.",
      image: { src: `${IMG}/luftbild-salza.webp`, alt: "Luftaufnahme des Campingplatzes Weiberlauf am Ufer der Salza" },
    },
    {
      title: "Holz-Chalets seit 1986",
      text: "Die gemütlichen Holz-Chalets gibt es hier schon seit 1986 — viel warmes Holz, einfache Ausstattung und Natur direkt vor der Tür.",
      image: { src: `${IMG}/chalet-innen.webp`, alt: "Innenraum eines Holz-Chalets am Campingplatz Weiberlauf" },
    },
    {
      title: "Wald und Ruhe",
      text: "Der Platz liegt eingebettet im Wald direkt am Ufer der Salza: überdachter Aufenthaltsbereich mit Holzbänken und schattige Waldwege beginnen direkt am Stellplatz.",
      image: { src: `${IMG}/platz-wald-ueberdacht.webp`, alt: "Überdachter Holzpavillon mit Bänken entlang des Waldweges am Campingplatz Weiberlauf" },
    },
  ],

  usps: [
    "Direkt an der Salza",
    "Holz-Chalets seit 1986",
    "Eigenes Raftingcenter",
    "Stellplätze am Flussufer",
    "Offen Ende April–Oktober",
  ],

  trust: {
    heading: "Seit 1986 das einzige Drei-Etagen-Camp an der Salza",
    headingEmphasis: "Drei-Etagen-Camp",
    intro:
      "Seit 1986 persönlich geführt: Holz-Chalets, Stellplätze direkt über der Salza und ein eigenes Raftingcenter — Camping für alle, die Fluss, Wald und Bewegung suchen.",
  },

  awards: [],

  saison: { von: "Ende April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/platz-wald-ueberdacht.webp`, alt: "Überdachter Aufenthaltsbereich mit Holzbänken im Wald am Campingplatz Weiberlauf" },
  },

  // Camping-Feature-Grid bewusst leer (keine eigenen Amenity-Fotos in der Quelle) → Sektion blendet sich aus.
  camping: {
    heading: "Camping an der Salza",
    intro: "Drei Etagen über dem Wasser, mitten im Wald — Stellplätze und Holz-Chalets direkt am Fluss.",
    features: [],
  },

  anreise: {
    heading: "Dein Weg ins Salzatal",
    modes: [
      { title: "Mit dem Auto", text: "Über die A9 Pyhrn-Autobahn bis Liezen, dann durchs Ennstal über Admont und Hieflau bis Großreifling — der Platz liegt in Krippau." },
      { title: "Mit der Bahn", text: "Der Bahnhof Großreifling liegt an der Gesäuse-Bahnstrecke; vom Ort sind es nur wenige Minuten zum Platz." },
      { title: "Mit dem Flugzeug", text: "Die Flughäfen Graz und Salzburg erreichst du jeweils in rund zwei Stunden mit dem Auto." },
    ],
  },

  // Galerie braucht 4 sonst ungenutzte Fotos — die gibt es hier nicht, also bewusst leer (Sektion blendet sich aus).
  galerie: {
    heading: "Eindrücke vom Platz",
    headingEmphasis: "Eindrücke",
    intro: "Ein paar Aufnahmen von Platz, Chalets und der Salza.",
    tag: "Ende April bis Oktober",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Salza",
    headingEmphasis: "an der Salza",
    intro: "Sag uns Zeitraum und Personenzahl — Norbert Mayr meldet sich persönlich mit deiner Verfügbarkeit für Stellplatz oder Holz-Chalet.",
    pricesArePlaceholder: true,
    priceNote: "Richtpreise — auf der Website sind keine Preise angegeben (bitte bestätigen) · 2 Personen/Nacht · zzgl. Ortstaxe",
    highlight: { title: "Eigenes Raftingcenter", text: "Rafting und Paddeln starten direkt am Platz an der Salza." },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 32, perExtraGuest: 8 },
      { id: "chalet", label: "Holz-Chalet", perNight: 95, perExtraGuest: 15 },
    ],
  },

  kontakt: {
    coords: { lat: 47.676495, lng: 14.709594 },
    tel: "+43 664 1510000",
    telHref: "tel:+436641510000",
    mail: "info@camping-weiberlauf.at",
    adresse: "Krippau 35 · 8931 Landl · Steiermark",
  },

  languages: ["DE"],

  nav: [
    { label: "Der Platz", href: "#top" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise & Buchung", href: "#booking" },
  ],
};

export default weiberlauf;

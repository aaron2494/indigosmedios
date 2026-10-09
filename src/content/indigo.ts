/**
 * Única fuente de verdad del contenido de la demo.
 * Las imágenes son placeholders (picsum) — reemplazar por material real de campañas
 * manteniendo el mismo `kind`, que es lo que le da sentido narrativo a cada pieza.
 */

const img = (seed: string, w = 1200, h = 1500) =>
  `https://picsum.photos/seed/indigo-${seed}/${w}/${h}`;

export type Chapter = "home" | "indigo" | "experiencias" | "servicios" | "contacto";

export const chapters: { id: Chapter; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "indigo", label: "Indigo" },
  { id: "experiencias", label: "Experiencias" },
  { id: "servicios", label: "Servicios" },
  { id: "contacto", label: "Contacto" },
];

export type MediaItem = { src: string; alt: string; kind: string };

export const home = {
  headline: "Medios pensados para tu marca.",
  statement: [
    "Todo lo que una campaña",
    "necesita para funcionar,",
    "en un mismo equipo.",
  ],
  years: 20,
  yearsLabel: "años en el mercado",
  /**
   * La pieza que se ve al "entrar" por la O. Luego se achica y se vuelve un medio más.
   * TODO: foto linda de CABA (horizontal, ≥1920px). Guardarla en public/fotos/caba.jpg y usar "/fotos/caba.jpg".
   */
  entry: { src: img("entry", 1920, 1200), alt: "Buenos Aires", kind: "Buenos Aires" },
  /** Piezas que pasan en profundidad alrededor del nombre. */
  orbit: [
    { src: img("tv", 900, 600), alt: "Integración en televisión", kind: "TV abierta" },
    { src: img("dooh", 700, 1000), alt: "Pantalla digital urbana", kind: "Pantallas" },
    { src: img("stream", 900, 560), alt: "Contenido en streaming", kind: "Streaming" },
    { src: img("radio", 700, 800), alt: "Estudio de radio", kind: "Radio" },
    { src: img("activ", 800, 1000), alt: "Activación de marca", kind: "Activación" },
    { src: img("prog", 1000, 640), alt: "Programa en vivo", kind: "Programación" },
    { src: img("event", 760, 900), alt: "Evento especial", kind: "Evento" },
  ] satisfies MediaItem[],
};

export const indigo = {
  title: ["Un equipo", "que está cerca."],
  philosophy:
    "Conocemos las marcas con las que trabajamos. Entendemos sus objetivos, sus desafíos y su contexto, y pensamos los medios en función de eso.",
  noFormula: "No trabajamos con fórmulas cerradas.",
  verbs: [
    { word: "Planificamos.", src: img("plan", 1000, 1250), alt: "Equipo planificando" },
    { word: "Negociamos.", src: img("nego", 1000, 1250), alt: "Reunión con medios" },
    { word: "Gestionamos.", src: img("gest", 1000, 1250), alt: "Gestión de pauta" },
    { word: "Ajustamos.", src: img("ajus", 1000, 1250), alt: "Seguimiento de campaña" },
  ],
  closing: ["Un equipo involucrado de principio a fin.", "Relaciones construidas a largo plazo."],
  team: [
    { name: "Majo Ripa", src: img("mjr", 700, 900) },
    { name: "Martina López Adam", src: img("mla", 700, 900) },
    { name: "Luna Valbuena", src: img("lv", 700, 900) },
  ],
};

export const experiencias = {
  title: "Marcas que confían en Indigo",
  /**
   * Una pantalla por medio: sólo la foto y el formato, sin el nombre de la marca.
   * Las fotos de cada una se van turnando solas.
   * TODO: reemplazar por las fotos reales de Indigo (vienen en carpetas por medio).
   */
  items: [
    { kind: "TV abierta", images: [img("e2a", 900, 1100), img("e2b", 900, 1100), img("e2c", 900, 1100)] },
    { kind: "Activación", images: [img("e3a", 900, 1100), img("e3b", 900, 1100), img("e3c", 900, 1100)] },
    { kind: "Radio", images: [img("e7a", 1200, 900), img("e7b", 1200, 900), img("e7c", 1200, 900)] },
    { kind: "Streaming", images: [img("e4a", 1200, 900), img("e4b", 1200, 900), img("e4c", 1200, 900)] },
    { kind: "Vía pública", images: [img("e1a", 1200, 900), img("e1b", 1200, 900), img("e1c", 1200, 900)] },
  ],
};

export const servicios = {
  intro: { struck: "espacios.", lead: "No vendemos", answer: "Pensamos qué hacer con ellos." },
  /** Las dos columnas del brief: lo que pasa antes de salir al aire y lo que pasa durante. */
  moments: [
    { id: "antes", label: "Antes de que la campaña salga al aire", title: "Estrategia y Negociación" },
    { id: "durante", label: "Durante y alrededor de la campaña", title: "Ejecución y Visibilidad" },
  ],
  items: [
    {
      moment: "antes",
      word: "Estrategia",
      title: "Estrategia y planificación a medida",
      body: [
        "Analizamos la marca, sus objetivos y su audiencia.",
        "A partir de ahí, armamos la estrategia de medios y buscamos las combinaciones que mejor representen a cada campaña.",
      ],
      images: [img("s1a", 800, 1000), img("s1b", 700, 500)],
    },
    {
      moment: "antes",
      word: "Negociación",
      title: "Compra y negociación de espacios",
      body: [
        "Conocemos los medios y construimos relaciones con ellos hace más de 20 años. Eso nos permite ir más allá de una tarifa.",
        "Buscamos el espacio, el formato y la oportunidad que mejor se adapten a cada inversión.",
      ],
      images: [img("s2a", 800, 1000), img("s2b", 700, 500)],
    },
    {
      moment: "durante",
      word: "Acción",
      title: "Acciones especiales, activaciones y eventos",
      body: [
        "Desarrollamos formatos creativos, contenidos no tradicionales y activaciones a medida.",
        "Desde integraciones dentro de la programación hasta la organización de eventos cuando la estrategia lo requiere.",
      ],
      images: [img("s3a", 800, 1000), img("s3b", 700, 500)],
    },
    {
      moment: "durante",
      word: "Seguimiento",
      title: "Implementación y seguimiento",
      body: [
        "Desde un inicio controlamos la pauta de forma continua, ajustando en caso de ser necesario. No la dejamos correr sola.",
        "Al finalizar, compartimos un reporte con el análisis de la campaña. En función del resultado, establecemos acciones futuras.",
      ],
      images: [img("s4a", 800, 1000), img("s4b", 700, 500)],
    },
  ],
};

const whatsapp = { label: "WhatsApp", href: "https://wa.me/5491166231005", display: "11 6623-1005" };
const mails = [
  { label: "Mail", name: "Majo", href: "mailto:mjripa@indigomedios.com", display: "mjripa@indigomedios.com" },
  { label: "Mail", name: "Luna", href: "mailto:luna.valbuena@indigomedios.com", display: "luna.valbuena@indigomedios.com" },
  { label: "Mail", name: "Martina", href: "mailto:martinalopezadam@indigomedios.com", display: "martinalopezadam@indigomedios.com" },
];

export const contacto = {
  question: ["¿Pensamos tu", "próxima campaña?"],
  whatsapp,
  mails,
  city: "Buenos Aires",
  timeZone: "America/Argentina/Buenos_Aires",
};

/** Lo que "está haciendo" el equipo en cada acto. Alimenta el indicador vivo. */
export const liveStatus = {
  opening: "Pensando tu marca",
  orbit: "Planificando medios",
  team: "Conversando con la marca",
  experiences: "Campañas al aire",
  servicesBefore: "Negociando espacios",
  servicesDuring: "Ajustando la pauta",
  contact: "Disponibles ahora",
} as const;

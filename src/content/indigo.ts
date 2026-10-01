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
  pillars: ["Estrategia.", "Medios.", "Negociación.", "Seguimiento."],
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

/** Sólo imágenes. Los tamaños arman el ritmo del montaje (no es una grilla). */
export const experiencias = {
  title: "Marcas que confían en Indigo",
  frames: [
    { src: img("x1", 1000, 1300), alt: "Campaña 1", size: "tall" },
    { src: img("x2", 1400, 900), alt: "Campaña 2", size: "wide" },
    { src: img("x3", 900, 900), alt: "Campaña 3", size: "small" },
    { src: img("x4", 1000, 1400), alt: "Campaña 4", size: "tall" },
    { src: img("x5", 1500, 950), alt: "Campaña 5", size: "wide" },
    { src: img("x6", 800, 1000), alt: "Campaña 6", size: "small" },
    { src: img("x7", 1000, 1300), alt: "Campaña 7", size: "tall" },
    { src: img("x8", 1920, 1200), alt: "Campaña 8", size: "final" },
  ] as const,
  /**
   * Home: cada experiencia con su título; las fotos de cada una se van turnando solas.
   * TODO: reemplazar marca, medio y fotos por las campañas reales de Indigo.
   */
  items: [
    { title: "Marca 01", kind: "Vía pública", images: [img("e1a", 1200, 900), img("e1b", 1200, 900), img("e1c", 1200, 900)] },
    { title: "Marca 02", kind: "TV abierta", images: [img("e2a", 900, 1100), img("e2b", 900, 1100), img("e2c", 900, 1100)] },
    { title: "Marca 03", kind: "Activación", images: [img("e3a", 900, 1100), img("e3b", 900, 1100), img("e3c", 900, 1100)] },
    { title: "Marca 04", kind: "Streaming", images: [img("e4a", 1200, 900), img("e4b", 1200, 900), img("e4c", 1200, 900)] },
    { title: "Marca 05", kind: "Evento", images: [img("e5a", 1200, 900), img("e5b", 1200, 900), img("e5c", 1200, 900)] },
    { title: "Marca 06", kind: "Pantallas", images: [img("e6a", 900, 1100), img("e6b", 900, 1100), img("e6c", 900, 1100)] },
    { title: "Marca 07", kind: "Radio", images: [img("e7a", 1200, 900), img("e7b", 1200, 900), img("e7c", 1200, 900)] },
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
        "A partir de ahí, armamos la estrategia de medios y buscamos las combinaciones que mejor tengan sentido para cada campaña.",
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
        "Controlamos la pauta de forma continua y ajustamos cada campaña sobre la marcha. No la dejamos correr sola.",
        "Al finalizar, compartimos un resumen con lo aprendido para tenerlo en cuenta en la próxima.",
      ],
      images: [img("s4a", 800, 1000), img("s4b", 700, 500)],
    },
  ],
};

const whatsapp = { label: "WhatsApp", href: "https://wa.me/5491138231600", display: "11 3823-1600" };
const mails = [
  { label: "Mail", name: "Luna", href: "mailto:luna.valbuena@indigomedios.com", display: "luna.valbuena@indigomedios.com" },
  { label: "Mail", name: "Martina", href: "mailto:martinalopezadam@indigomedios.com", display: "martinalopezadam@indigomedios.com" },
];

export const contacto = {
  question: ["¿Pensamos tu", "próxima campaña?"],
  whatsapp,
  /** Las demos 2 y 3 muestran un solo mail. */
  mail: mails[0],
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

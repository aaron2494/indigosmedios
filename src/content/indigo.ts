/**
 * Única fuente de verdad del contenido de la web.
 * Las fotos viven en public/fotos, ya optimizadas (WebP).
 */

/** Fotos de campañas por medio: public/fotos/experiencias/<medio>-NN.webp. */
const campaign = (kind: string, ...n: number[]) =>
  n.map((i) => `/fotos/experiencias/${kind}-${String(i).padStart(2, "0")}.webp`);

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
   * Dos tamaños: el navegador elige según el ancho de pantalla.
   */
  entry: {
    src: "/fotos/portada.webp",
    srcSet: "/fotos/portada-1280.webp 1280w, /fotos/portada.webp 2000w",
    alt: "Calle arbolada de Buenos Aires",
    kind: "Buenos Aires",
  },
  /** Piezas que pasan en profundidad alrededor del nombre: los cinco medios de Indigo. */
  orbit: [
    { src: campaign("tv-abierta", 13)[0], alt: "Acción de marca en TV abierta", kind: "TV abierta" },
    { src: campaign("activacion", 4)[0], alt: "Activación de marca", kind: "Activación" },
    { src: campaign("streaming", 4)[0], alt: "Integración en streaming", kind: "Streaming" },
    { src: campaign("radio", 2)[0], alt: "Estudio de radio con marca", kind: "Radio" },
    { src: campaign("via-publica", 1)[0], alt: "Campaña en vía pública", kind: "Vía pública" },
  ] satisfies MediaItem[],
};

export const indigo = {
  title: ["Un equipo", "que está cerca."],
  philosophy:
    "Conocemos las marcas con las que trabajamos. Entendemos sus objetivos, sus desafíos y su contexto, y pensamos los medios en función de eso.",
  noFormula: "No trabajamos con fórmulas cerradas.",
  verbs: [
    { word: "Planificamos." },
    { word: "Negociamos." },
    { word: "Gestionamos." },
    { word: "Ajustamos." },
  ],
  closing: ["Un equipo involucrado de principio a fin.", "Relaciones construidas a largo plazo."],
  /** Con `bw`, la foto arranca en blanco y negro y pasa a color al pasar el mouse o tocarla. */
  team: [
    { name: "Majo Ripa", bw: "/fotos/equipo/majo-bn.webp", color: "/fotos/equipo/majo-color.webp" },
    { name: "Martina López Adam", bw: "/fotos/equipo/martina-bn.webp", color: "/fotos/equipo/martina-color.webp" },
    { name: "Luna Valbuena", bw: "/fotos/equipo/luna-bn.webp", color: "/fotos/equipo/luna-color.webp" },
  ],
};

export const experiencias = {
  title: "Marcas que confían en Indigo",
  /**
   * Una pantalla por medio: sólo la foto y el formato, sin el nombre de la marca.
   * Las fotos de cada una se van turnando solas; la primera es la que se ve al llegar.
   */
  items: [
    { kind: "TV abierta", images: campaign("tv-abierta", 13, 6, 11, 2, 15, 12, 4, 8, 14, 9, 7, 16, 3, 5, 10, 1) },
    { kind: "Streaming", images: campaign("streaming", 4, 7, 3, 8, 6, 10, 5, 2, 9, 1) },
    { kind: "Activación", images: campaign("activacion", 2, 4, 1, 3) },
    { kind: "Radio", images: campaign("radio", 2, 1, 3, 4) },
    { kind: "Vía pública", images: campaign("via-publica", 1) },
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
    },
    {
      moment: "antes",
      word: "Negociación",
      title: "Compra y negociación de espacios",
      body: [
        "Conocemos los medios y construimos relaciones con ellos hace más de 20 años. Eso nos permite ir más allá de una tarifa.",
        "Buscamos el espacio, el formato y la oportunidad que mejor se adapten a cada inversión.",
      ],
    },
    {
      moment: "durante",
      word: "Acción",
      title: "Acciones especiales, activaciones y eventos",
      body: [
        "Desarrollamos formatos creativos, contenidos no tradicionales y activaciones a medida.",
        "Desde integraciones dentro de la programación hasta la organización de eventos cuando la estrategia lo requiere.",
      ],
    },
    {
      moment: "durante",
      word: "Seguimiento",
      title: "Implementación y seguimiento",
      body: [
        "Desde un inicio controlamos la pauta de forma continua, ajustando en caso de ser necesario. No la dejamos correr sola.",
        "Al finalizar, compartimos un reporte con el análisis de la campaña. En función del resultado, establecemos acciones futuras.",
      ],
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

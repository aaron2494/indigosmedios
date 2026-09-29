/**
 * DEMO 2 — "La campaña". Contenido específico de esta demo.
 * El copy real de Indigo se importa de indigo.ts: acá sólo vive la puesta en escena
 * (etapas, días, recortes). Imágenes placeholder (picsum) — reemplazar por material real.
 */
import { contacto, experiencias, home, indigo, servicios } from "./indigo";

const img = (seed: string, w = 900, h = 1100) => `https://picsum.photos/seed/indigo2-${seed}/${w}/${h}`;

export type StageId =
  | "marca"
  | "estrategia"
  | "negociacion"
  | "medios"
  | "accion"
  | "seguimiento"
  | "resultado"
  | "contacto";

/** El recorrido de la campaña. `days` alimenta el contador "Día 012 / 090". */
export const stages: { id: StageId; label: string; days: [number, number] }[] = [
  { id: "marca", label: "Marca", days: [1, 7] },
  { id: "estrategia", label: "Estrategia", days: [8, 14] },
  { id: "negociacion", label: "Negociación", days: [15, 24] },
  { id: "medios", label: "Medios", days: [25, 25] },
  { id: "accion", label: "Acción", days: [26, 50] },
  { id: "seguimiento", label: "Seguimiento", days: [51, 86] },
  { id: "resultado", label: "Resultado", days: [87, 90] },
  { id: "contacto", label: "Contacto", days: [1, 1] },
];

/**
 * El menú del brief sobre el recorrido de la campaña: cada sección apunta a donde
 * empieza y se marca mientras dura cualquiera de sus etapas.
 */
export const sections: { label: string; target: string; covers: string[] }[] = [
  { label: "Home", target: "marca", covers: ["marca"] },
  { label: "Indigo", target: "indigo", covers: ["indigo"] },
  { label: "Experiencias", target: "resultado", covers: ["resultado"] },
  { label: "Servicios", target: "plan", covers: ["plan", "estrategia", "negociacion", "medios", "accion", "seguimiento"] },
  { label: "Contacto", target: "contacto", covers: ["contacto"] },
];

export const TOTAL_DAYS = 90;
/** Las etapas "reales" de la campaña (sin contacto). */
export const CAMPAIGN_STAGES = stages.length - 1;

export const brief = {
  label: "Brief · Campaña 001",
  opening: "Toda campaña empieza con una marca.",
  headline: home.headline,
  notes: home.pillars,
  statement: home.statement.join(" "),
  stamp: `${home.years} ${home.yearsLabel}`,
  /** Referencias "pegadas en el tablero": el usuario ve qué hace Indigo sin leer. */
  refs: [
    { src: img("vp", 900, 600), label: "Vía pública", alt: "Cartel en vía pública" },
    { src: img("tv", 800, 600), label: "TV", alt: "Pantalla de televisión" },
    { src: img("st", 700, 900), label: "Streaming", alt: "Contenido en streaming" },
    { src: img("pa", 700, 900), label: "Pantallas", alt: "Pantalla urbana" },
    { src: img("ac", 900, 700), label: "Activación", alt: "Activación de marca" },
  ],
};

export const marca = {
  kicker: "Indigo",
  title: indigo.title,
  philosophy: indigo.philosophy,
  /** Palabras que el equipo "subraya" al leer el brief. */
  highlights: ["marcas", "objetivos,", "desafíos", "contexto,"],
  noFormula: indigo.noFormula,
  checklist: ["Planificamos.", "Negociamos.", "Gestionamos.", "Ajustamos."],
  // TODO: confirmar con Indigo qué integrante firma cada nota.
  notes: [
    { text: indigo.closing[0], member: indigo.team[0] },
    { text: indigo.closing[1], member: indigo.team[1] },
    { text: indigo.noFormula, member: indigo.team[2] },
  ],
};

/**
 * El plan de trabajo: los cuatro servicios en las dos columnas del brief
 * (antes / durante). Las etapas que siguen lo ejecutan uno por uno.
 */
export const plan = {
  label: "Plan de trabajo · Campaña 001",
  day: "Día 007",
  lead: servicios.intro.lead,
  struck: servicios.intro.struck,
  answer: servicios.intro.answer,
  columns: servicios.moments.map((m) => ({
    ...m,
    items: servicios.items
      .map((item, i) => ({ ...item, n: String(i + 1).padStart(2, "0") }))
      .filter((item) => item.moment === m.id),
  })),
};

const media = ["TV", "Radio", "Vía pública", "Streaming", "Pantallas", "Programación", "Activación"];

export const estrategia = {
  kicker: servicios.moments[0].label,
  verb: "Planificamos.",
  service: servicios.items[0],
  center: "Tu marca",
  nodes: media.map((label, i) => ({ label, src: img(`map${i}`, 500, 400) })),
  /** Las combinaciones "que mejor tienen sentido" para esta campaña. */
  chosen: ["TV", "Vía pública", "Streaming", "Activación"],
};

export const negociacion = {
  verb: "Negociamos.",
  beyond: { lead: "Ir más allá de una", struck: "tarifa." },
  service: servicios.items[1],
  /** "Buscamos el espacio, el formato y la oportunidad" → tres estados de la misma pieza. */
  steps: [
    { label: "El espacio.", ratio: [16, 9], src: img("neg1", 1200, 700) },
    { label: "El formato.", ratio: [9, 14], src: img("neg2", 700, 1100) },
    { label: "La oportunidad.", ratio: [21, 9], src: img("neg3", 1400, 600) },
  ],
};

export const medios = {
  cue: "Al aire",
  screens: [
    "TV",
    "Radio",
    "Vía pública",
    "Streaming",
    "Pantallas",
    "Programas",
    "Activaciones",
    "Acciones especiales",
    "Eventos",
  ].map((label, i) => ({ label, a: img(`scr${i}a`, 600, 400), b: img(`scr${i}b`, 600, 400) })),
};

export const accion = {
  kicker: servicios.moments[1].label,
  verb: "Activamos.",
  service: servicios.items[2],
  hero: img("act-hero", 1400, 900),
  side: img("act-side", 700, 900),
  tags: [
    "Formatos creativos",
    "Contenidos no tradicionales",
    "Activaciones a medida",
    "Integraciones en la programación",
    "Eventos",
  ],
};

export const seguimiento = {
  verb: "Ajustamos.",
  service: servicios.items[3],
  emphasis: "No la dejamos correr sola.",
  tiles: [
    { label: "TV", src: img("seg1", 800, 900) },
    { label: "Vía pública", src: img("seg2", 800, 900) },
    { label: "Streaming", src: img("seg3", 800, 900) },
    { label: "Activación", src: img("seg4", 800, 900) },
  ],
  /** Cada ajuste redistribuye la pauta (columnas del grid). */
  log: [
    { day: 52, text: "Revisamos la pauta", cols: "1.6fr 1fr 1fr 0.8fr" },
    { day: 61, text: "Ajustamos formatos", cols: "1fr 1.8fr 0.9fr 0.7fr" },
    { day: 74, text: "Reasignamos inversión", cols: "0.8fr 1.2fr 1.9fr 1fr" },
    { day: 86, text: "Cierre y resumen", cols: "1fr 1fr 1.4fr 1.6fr" },
  ],
  report: {
    title: "Resumen de campaña",
    subtitle: "Lo aprendido",
    body: "Al finalizar, compartimos un resumen con lo aprendido para tenerlo en cuenta en la próxima.",
  },
};

export const resultado = {
  title: experiencias.title,
  frames: [
    ...experiencias.frames.map((f) => f.src),
    img("res1", 900, 900),
    img("res2", 900, 1100),
    img("res3", 1100, 800),
    img("res4", 900, 900),
  ],
};

export const cierre = {
  line: "Tu campaña empieza acá.",
  whatsapp: contacto.whatsapp,
  mail: contacto.mail,
  footer: `Indigo — ${home.years} ${home.yearsLabel}`,
};

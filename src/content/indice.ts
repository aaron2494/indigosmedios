/**
 * DEMO 3 — "Al aire". El sujeto es la campaña del cliente, no la agencia:
 * a cada hora de Buenos Aires, dónde está su audiencia y qué medios la alcanzan.
 * Copy real desde indigo.ts; imágenes placeholder (picsum) — reemplazar por material real.
 * Los hábitos por franja son un borrador: validarlos con el equipo de planificación de Indigo.
 */
import { contacto, experiencias, home, indigo, servicios } from "./indigo";

const img = (seed: string, w = 1200, h = 750) => `https://picsum.photos/seed/indigo3-${seed}/${w}/${h}`;
const orbit = (kind: string) => home.orbit.find((o) => o.kind === kind)!.src;

export const intro = {
  kicker: "Agencia de medios",
  city: contacto.city,
  years: `${home.years} ${home.yearsLabel}`,
  headline: home.headline,
  lead: servicios.intro.lead,
  struck: servicios.intro.struck,
  answer: servicios.intro.answer,
};

/* ——— A qué hora, dónde está tu audiencia ——— */

export type Medium = { label: string; src: string };

const radio: Medium = { label: "Radio", src: orbit("Radio") };
const tv: Medium = { label: "TV abierta", src: orbit("TV abierta") };
const streaming: Medium = { label: "Streaming", src: orbit("Streaming") };
const pantallas: Medium = { label: "Pantallas", src: orbit("Pantallas") };
const viaPublica: Medium = { label: "Vía pública", src: home.entry.src };
const redes: Medium = { label: "Redes", src: img("redes") };

export type Daypart = { from: number; label: string; audience: string; media: Medium[] };

const hm = (h: number, m = 0) => h * 60 + m;

export const dayparts: Daypart[] = [
  { from: hm(0), label: "Madrugada", audience: "Tu audiencia duerme. Tu vía pública y tus pantallas, no.", media: [viaPublica, pantallas] },
  { from: hm(6), label: "Mañana", audience: "Tu audiencia va camino al trabajo: radio en el auto, vía pública en el recorrido, el celular en el colectivo.", media: [radio, viaPublica, redes] },
  { from: hm(10), label: "Media mañana", audience: "Tu audiencia está trabajando, con la radio de fondo y el celular a mano.", media: [radio, redes, streaming] },
  { from: hm(13), label: "Mediodía", audience: "Tu audiencia almuerza con el noticiero.", media: [tv, redes] },
  { from: hm(15), label: "Tarde", audience: "Tu audiencia está en la calle y en el celular.", media: [pantallas, redes, streaming] },
  { from: hm(19), label: "Prime time", audience: "Tu audiencia llegó a casa: tele y streaming.", media: [tv, streaming, redes] },
];

export const daypartAt = (minutes: number) => dayparts.findLast((d) => d.from <= minutes)!;

/** Horario de oficina: define qué prometemos sobre la respuesta, nada más. */
export const inOffice = (weekday: number, minutes: number) => weekday <= 5 && minutes >= hm(9) && minutes < hm(19);

export const watch = "La pauta no se queda sola: la seguimos de cerca.";

/* ——— Qué hacemos ——— */

type Body =
  | { kind: "servicio"; title: string; body: string[]; images: string[] }
  | { kind: "experiencias"; title: string; frames: { src: string; alt: string }[] }
  | {
      kind: "equipo";
      title: string;
      philosophy: string;
      noFormula: string;
      members: { name: string; src: string }[];
      closing: string[];
    };

export type Entry = Body & {
  id: string;
  word: string;
  /** Etiqueta chica a la derecha de la fila. */
  tag: string;
  /** Lo que siempre está pasando: se marca con el punto en vivo. */
  ongoing?: boolean;
  /** La imagen que sigue al cursor al pasar por la fila. */
  preview: string;
};

/** "Negociación" → "negociacion": ids y anclas sin tildes. */
const slug = (word: string) => word.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const moment = (id: string) => (id === "antes" ? "Antes de salir al aire" : "Mientras corre la campaña");

export const entries: Entry[] = [
  ...servicios.items.map(
    (it): Entry => ({
      kind: "servicio",
      id: slug(it.word),
      word: it.word,
      tag: moment(it.moment),
      ongoing: it.word === "Seguimiento",
      preview: it.images[0],
      title: it.title,
      body: it.body,
      images: it.images,
    }),
  ),
  {
    kind: "experiencias",
    id: "experiencias",
    word: "Experiencias",
    tag: `${experiencias.frames.length} campañas`,
    preview: experiencias.frames[0].src,
    title: experiencias.title,
    frames: experiencias.frames.map(({ src, alt }) => ({ src, alt })),
  },
  {
    kind: "equipo",
    id: "equipo",
    word: "Equipo",
    tag: `${indigo.team.length} personas`,
    preview: indigo.verbs[0].src,
    title: indigo.title.join(" "),
    philosophy: indigo.philosophy,
    noFormula: indigo.noFormula,
    members: indigo.team,
    closing: indigo.closing,
  },
];

export const contact = {
  question: contacto.question.join(" "),
  whatsapp: contacto.whatsapp,
  mail: contacto.mail,
  city: contacto.city,
  timeZone: contacto.timeZone,
  reply: { now: "En la oficina ahora", later: "Respondemos a primera hora" },
};

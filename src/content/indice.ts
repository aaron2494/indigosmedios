/**
 * DEMO 3 — "Al aire". Sigue la estructura del brief (Home · Indigo · Experiencias ·
 * Servicios · Contacto) y le suma un diferencial: a cada hora de Buenos Aires,
 * dónde está la audiencia del cliente y qué medios la alcanzan.
 * Copy real desde indigo.ts; imágenes placeholder (picsum) — reemplazar por material real.
 * Los hábitos por franja son un borrador: validarlos con el equipo de planificación de Indigo.
 */
import { chapters, contacto, experiencias, home, indigo, servicios } from "./indigo";

const img = (seed: string, w = 1200, h = 750) => `https://picsum.photos/seed/indigo3-${seed}/${w}/${h}`;
const orbit = (kind: string) => home.orbit.find((o) => o.kind === kind)!.src;

/** La navegación del brief. */
export const nav = chapters;

/* ——— Home ——— */

export const intro = {
  kicker: "Agencia de medios",
  city: contacto.city,
  years: `${home.years} ${home.yearsLabel}`,
  headline: home.headline,
  pillars: home.pillars,
  statement: home.statement.join(" "),
};

/* ——— A qué hora, dónde está tu audiencia ——— */

export type Medium = { label: string; src: string };

const radio: Medium = { label: "Radio", src: orbit("Radio") };
const tv: Medium = { label: "TV abierta", src: orbit("TV abierta") };
const programas: Medium = { label: "Programas", src: orbit("Programación") };
const streaming: Medium = { label: "Streaming", src: orbit("Streaming") };
const pantallas: Medium = { label: "Pantallas", src: orbit("Pantallas") };
const activaciones: Medium = { label: "Activaciones", src: orbit("Activación") };
const viaPublica: Medium = { label: "Vía pública", src: home.entry.src };
const redes: Medium = { label: "Redes", src: img("redes") };

export type Daypart = { from: number; label: string; audience: string; media: Medium[] };

const hm = (h: number, m = 0) => h * 60 + m;

export const dayparts: Daypart[] = [
  { from: hm(0), label: "Madrugada", audience: "Tu audiencia duerme. Tu vía pública y tus pantallas, no.", media: [viaPublica, pantallas] },
  { from: hm(6), label: "Mañana", audience: "Tu audiencia va camino al trabajo: radio en el auto, vía pública en el recorrido, el celular en el colectivo.", media: [radio, viaPublica, redes] },
  { from: hm(10), label: "Media mañana", audience: "Tu audiencia está trabajando, con la radio de fondo y el celular a mano.", media: [radio, redes, streaming] },
  { from: hm(13), label: "Mediodía", audience: "Tu audiencia almuerza con el noticiero y sus programas.", media: [tv, programas, redes] },
  { from: hm(15), label: "Tarde", audience: "Tu audiencia está en la calle y en el celular.", media: [pantallas, activaciones, redes] },
  { from: hm(19), label: "Prime time", audience: "Tu audiencia llegó a casa: tele, programas y streaming.", media: [tv, programas, streaming] },
];

export const daypartAt = (minutes: number) => dayparts.findLast((d) => d.from <= minutes)!;

/** Horario de oficina: define qué prometemos sobre la respuesta, nada más. */
export const inOffice = (weekday: number, minutes: number) => weekday <= 5 && minutes >= hm(9) && minutes < hm(19);

export const watch = "La pauta no se queda sola: la seguimos de cerca.";

/* ——— Indigo: quiénes somos ——— */

export const team = {
  title: indigo.title,
  philosophy: indigo.philosophy,
  noFormula: indigo.noFormula,
  verbs: indigo.verbs.map((v) => v.word),
  closing: indigo.closing,
  members: indigo.team,
};

/* ——— Experiencias: sólo fotos ——— */

export const gallery = {
  title: experiencias.title,
  frames: experiencias.frames,
};

/* ——— Servicios: las dos columnas del brief ——— */

export const services = {
  lead: servicios.intro.lead,
  struck: servicios.intro.struck,
  answer: servicios.intro.answer,
  columns: servicios.moments.map((m) => ({
    ...m,
    items: servicios.items
      .map((it, i) => ({
        n: String(i + 1).padStart(2, "0"),
        word: it.word,
        title: it.title,
        body: it.body,
        preview: it.images[0],
        moment: it.moment,
        /** Lo que siempre está pasando: se marca con el punto en vivo. */
        ongoing: it.word === "Seguimiento",
      }))
      .filter((it) => it.moment === m.id),
  })),
};

/* ——— Contacto ——— */

export const contact = {
  question: contacto.question.join(" "),
  whatsapp: contacto.whatsapp,
  mail: contacto.mail,
  city: contacto.city,
  timeZone: contacto.timeZone,
  reply: { now: "En la oficina ahora", later: "Respondemos a primera hora" },
};

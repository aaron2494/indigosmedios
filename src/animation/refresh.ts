"use client";

import { ScrollTrigger } from "./gsap";

let timer: number | undefined;

/**
 * Pide un refresh global de ScrollTrigger (agrupado: una sola vez por ráfaga).
 *
 * Por qué existe: los pins se calculan en el orden en que se crearon. Si una
 * escena se vuelve a montar (hot reload, cambio de breakpoint), sus triggers
 * quedan últimos y las escenas de abajo se fijan en el lugar equivocado.
 * Como los trackers usan `refreshPriority` (ver track.ts), GSAP reordena todo
 * por posición real en el DOM en cada refresh; esto sólo lo dispara.
 */
export function requestRefresh() {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
}

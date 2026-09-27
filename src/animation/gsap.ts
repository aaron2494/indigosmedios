"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Sólo en desarrollo: inspeccionar desde la consola (`__ST.getAll()`, `__gsap.ticker.tick()`).
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  Object.assign(window, { __ST: ScrollTrigger, __gsap: gsap });
}

/** Curvas de la marca: inercia y cine. Nada de bounce. */
export const ease = {
  inertia: "expo.out",
  cine: "power3.inOut",
  soft: "power2.out",
  linear: "none",
} as const;

/**
 * Tres narrativas, no tres tamaños:
 * - desktop: capas, profundidad, horizontal.
 * - mobile: mismo relato, recorridos más cortos.
 * - reduced: sin timelines; el CSS deja todo en su estado final legible.
 */
export const media = {
  desktop: "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 899px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, useGSAP };

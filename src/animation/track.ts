"use client";

import { ScrollTrigger } from "./gsap";
import { setScene } from "./sceneStore";
import type { Chapter } from "@/content/indigo";

/**
 * Registra qué capítulo/estado representa una porción del scroll.
 * `refreshPriority: -1` hace dos cosas: se mide después de TODOS los pins (con los
 * pin-spacers ya puestos) y activa el ordenamiento automático de GSAP por posición
 * en el DOM, que protege el orden de refresh aunque una escena se re-monte.
 */
export function trackScene(
  trigger: Element,
  scene: { chapter: Chapter; status: string; onAir?: boolean },
  range: { start?: string; end?: string } = {},
) {
  const apply = () => setScene({ onAir: false, ...scene });
  return ScrollTrigger.create({
    trigger,
    start: range.start ?? "top 50%",
    end: range.end ?? "bottom 50%",
    refreshPriority: -1,
    onToggle: (self) => self.isActive && apply(),
  });
}

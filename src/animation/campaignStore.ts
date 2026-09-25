"use client";

import { useSyncExternalStore } from "react";
import { ScrollTrigger } from "./gsap";

/**
 * Estado de la Demo 2: en qué etapa está la campaña y qué día es.
 * Lo escriben las etapas (trackStage), lo leen el hilo y el contador.
 */
type CampaignState = { stage: number; day: number; onAir: boolean };

let state: CampaignState = { stage: 0, day: 1, onAir: false };
const listeners = new Set<() => void>();

export function setCampaign(next: Partial<CampaignState>) {
  const merged = { ...state, ...next };
  if (merged.stage === state.stage && merged.day === state.day && merged.onAir === state.onAir) return;
  state = merged;
  listeners.forEach((l) => l());
}

export function useCampaign() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}

/**
 * Registra una porción del scroll como etapa. El día avanza con el progreso.
 * refreshPriority -1: se mide después de los pins (ver animation/track.ts).
 */
export function trackStage(trigger: Element, stage: number, days: [number, number], onAir = false) {
  const apply = (p: number) =>
    setCampaign({ stage, onAir, day: Math.round(days[0] + (days[1] - days[0]) * Math.min(1, Math.max(0, p))) });
  return ScrollTrigger.create({
    trigger,
    start: "top 50%",
    end: "bottom 50%",
    refreshPriority: -1,
    onUpdate: (self) => apply(self.progress),
    onToggle: (self) => self.isActive && apply(self.progress),
  });
}

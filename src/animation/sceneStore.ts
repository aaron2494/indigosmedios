"use client";

import { useSyncExternalStore } from "react";
import type { Chapter } from "@/content/indigo";

/**
 * Estado global mínimo de la escena: en qué capítulo está el usuario y qué
 * "está haciendo" el equipo. Lo escriben las escenas, lo leen la navegación
 * y el indicador vivo. Sin librería: no hace falta.
 */
type SceneState = { chapter: Chapter; status: string; onAir: boolean };

let state: SceneState = { chapter: "home", status: "Pensando tu marca", onAir: false };
const listeners = new Set<() => void>();

export function setScene(next: Partial<SceneState>) {
  const merged = { ...state, ...next };
  if (merged.chapter === state.chapter && merged.status === state.status && merged.onAir === state.onAir) return;
  state = merged;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useScene() {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

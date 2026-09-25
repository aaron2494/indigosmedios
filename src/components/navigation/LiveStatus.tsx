"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animation/gsap";
import { useScene } from "@/animation/sceneStore";
import { useClock } from "@/hooks/useClock";
import { contacto } from "@/content/indigo";
import s from "./LiveStatus.module.css";

/**
 * "Qué está haciendo Indigo ahora". Cambia con la escena: la web no describe
 * al equipo trabajando, lo muestra.
 */
export function LiveStatus() {
  const { status, onAir } = useScene();
  const time = useClock(contacto.timeZone);
  const text = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(text.current, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out" });
    },
    { dependencies: [status] },
  );

  return (
    <aside className={s.live} aria-live="polite">
      <span className={`${s.dot} ${onAir ? s.onAir : ""}`} aria-hidden />
      <span className={s.mask}>
        <span ref={text} className={s.text}>
          {onAir ? "Al aire · " : ""}
          {status}
        </span>
      </span>
      {time && (
        <span className={s.clock}>
          {contacto.city} {time}
        </span>
      )}
    </aside>
  );
}

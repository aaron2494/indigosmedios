"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animation/gsap";
import s from "./Cursor.module.css";

/**
 * El cursor es el isotipo de Indigo. Sigue al puntero sin demora (un cursor que
 * "llega tarde" se siente lento) y dice qué se puede hacer con lo que hay debajo:
 * cualquier elemento con `data-cursor="Texto"` le suma esa etiqueta.
 * Sólo existe con puntero fino: en touch no tiene sentido.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    const x = gsap.quickSetter(el, "x", "px");
    const y = gsap.quickSetter(el, "y", "px");

    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button");
      setLabel(target?.dataset.cursor ?? (target ? "·" : ""));
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { autoAlpha: 1, duration: 0.2 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return <div ref={ref} hidden />;

  const state = label === "" ? "" : label === "·" ? s.link : s.labeled;
  return (
    <div ref={ref} className={`${s.cursor} ${state}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.mark} src="/brand/indigo-isotipo.svg" alt="" draggable={false} />
      <span className={s.text}>{label.length > 1 ? label : ""}</span>
    </div>
  );
}

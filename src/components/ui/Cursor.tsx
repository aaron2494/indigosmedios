"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animation/gsap";
import s from "./Cursor.module.css";

/**
 * Cursor que dice qué se puede hacer con lo que hay debajo.
 * Cualquier elemento con `data-cursor="Texto"` lo transforma.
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

    const el = ref.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor], a, button");
      const next = target?.dataset.cursor ?? (target ? "·" : "");
      setLabel(next);
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.3 });
    const enter = () => gsap.to(el, { autoAlpha: 1, duration: 0.3 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return <div ref={ref} hidden />;

  const state = label === "" ? "" : label === "·" ? s.link : s.labeled;
  return (
    <div ref={ref} className={`${s.cursor} ${state}`} aria-hidden>
      <span className={s.text}>{label.length > 1 ? label : ""}</span>
    </div>
  );
}

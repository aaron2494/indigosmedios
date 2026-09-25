"use client";

import { useRef, useState } from "react";
import { chapters } from "@/content/indigo";
import { gsap, ScrollTrigger, useGSAP } from "@/animation/gsap";
import { useScene } from "@/animation/sceneStore";
import { useScrollTo } from "@/components/layout/SmoothScroll";
import s from "./SceneNav.module.css";

/**
 * Navegación que no compite: un nombre pequeño (el mismo INDIGO gigante de la
 * apertura, que "se muda" acá) y un índice de capítulos con el progreso del relato.
 */
export function SceneNav() {
  const { chapter } = useScene();
  const scrollTo = useScrollTo();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const setBar = gsap.quickSetter(bar.current, "scaleY");
      // Prioridad baja: "max" tiene que medirse con todos los pins ya aplicados.
      ScrollTrigger.create({ start: 0, end: "max", refreshPriority: -1, onUpdate: (self) => setBar(self.progress) });
    },
    { scope: root },
  );

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  const activeIndex = chapters.findIndex((c) => c.id === chapter);

  return (
    <>
    <header ref={root} className={s.nav}>
      <button id="nav-wordmark" className={`display ${s.wordmark}`} onClick={() => go("home")} aria-label="Volver al inicio">
        Indigo
      </button>

      <nav className={s.index} aria-label="Capítulos">
        <span className={s.track} aria-hidden>
          <span ref={bar} className={s.bar} />
        </span>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                className={`${s.item} ${c.id === chapter ? s.active : ""}`}
                onClick={() => go(c.id)}
                aria-current={c.id === chapter ? "step" : undefined}
              >
                <span className={s.num}>0{i + 1}</span>
                <span className={s.label}>{c.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <button className={`eyebrow ${s.menuBtn}`} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {open ? "Cerrar" : `0${activeIndex + 1} — Menú`}
      </button>
    </header>

      {/* Fuera del header: el header se mezcla (difference) y la hoja no debe. */}
      <div className={`${s.sheet} ${open ? s.sheetOpen : ""}`} aria-hidden={!open}>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button className={`display ${s.sheetItem}`} onClick={() => go(c.id)} tabIndex={open ? 0 : -1}>
                <span className={s.num}>0{i + 1}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

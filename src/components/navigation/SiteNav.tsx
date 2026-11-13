"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/content/indigo";
import { gsap, ScrollTrigger, useGSAP } from "@/animation/gsap";
import { useScene } from "@/animation/sceneStore";
import { useScrollTo } from "@/components/layout/SmoothScroll";
import s from "./SiteNav.module.css";

/**
 * Navegación de la web: arriba, el logo y la barra de secciones; al costado, el hilo
 * de progreso (como en la Demo 2) con un nudo por sección, en el lugar del scroll
 * donde empieza. Los nombres son los mismos en las dos barras.
 */
export function SiteNav() {
  const { chapter } = useScene();
  const scrollTo = useScrollTo();
  const [open, setOpen] = useState(false);
  const [knots, setKnots] = useState<number[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const setFill = gsap.quickSetter(fill.current, "scaleY");
      const setBar = gsap.quickSetter(bar.current, "scaleX");
      // Prioridad baja: "max" tiene que medirse con todos los pins ya aplicados.
      ScrollTrigger.create({
        start: 0,
        end: "max",
        refreshPriority: -1,
        onUpdate: (self) => {
          setFill(self.progress);
          setBar(self.progress);
        },
      });
    },
    { scope: root },
  );

  // Cada nudo va donde empieza su sección (medido con los pins ya puestos).
  useEffect(() => {
    const measure = () => {
      const max = ScrollTrigger.maxScroll(window) || 1;
      setKnots(
        chapters.map((c) => {
          const el = document.getElementById(c.id);
          return el ? Math.min(1, (el.getBoundingClientRect().top + window.scrollY) / max) : 0;
        }),
      );
    };
    ScrollTrigger.addEventListener("refresh", measure);
    measure();
    return () => ScrollTrigger.removeEventListener("refresh", measure);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  const active = chapters.findIndex((c) => c.id === chapter);

  return (
    <div ref={root}>
      <header className={s.bar}>
        <button className={s.logo} onClick={() => go("home")} aria-label="Indigo — volver al inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/indigo-logo.png" alt="Índigo Medios" />
        </button>

        <nav className={s.menu} aria-label="Secciones">
          {chapters.map((c) => (
            <button
              key={c.id}
              className={s.menuItem}
              onClick={() => go(c.id)}
              aria-current={c.id === chapter ? "true" : undefined}
            >
              {c.label}
            </button>
          ))}
        </nav>

        <button className={`eyebrow ${s.menuBtn}`} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Cerrar" : "Menú"}
        </button>

        <span className={s.mobileBar} aria-hidden>
          <span ref={bar} className={s.mobileFill} />
        </span>
      </header>

      <nav className={s.rail} aria-label="Progreso">
        <span className={s.track} aria-hidden>
          <span ref={fill} className={s.fill} />
        </span>
        {chapters.map((c, i) => (
          <button
            key={c.id}
            className={`${s.knot} ${i === active ? s.active : ""} ${i < active ? s.done : ""}`}
            style={{ top: `${(knots[i] ?? i / (chapters.length - 1)) * 100}%` }}
            onClick={() => go(c.id)}
            aria-current={i === active ? "step" : undefined}
          >
            <span className={s.knotLabel}>{c.label}</span>
            <span className={s.dot} aria-hidden />
          </button>
        ))}
      </nav>

      <div className={`${s.sheet} ${open ? s.sheetOpen : ""}`} aria-hidden={!open}>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                className={`display ${s.sheetItem}`}
                onClick={() => go(c.id)}
                tabIndex={open ? 0 : -1}
                aria-current={c.id === chapter ? "true" : undefined}
              >
                <span className={s.sheetNum}>0{i + 1}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

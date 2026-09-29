"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/animation/gsap";
import { useCampaign } from "@/animation/campaignStore";
import { useScrollTo } from "@/components/layout/SmoothScroll";
import { CAMPAIGN_STAGES, TOTAL_DAYS, sections, stages } from "@/content/campaign";
import s from "./Thread.module.css";

const pad = (n: number, len = 3) => String(n).padStart(len, "0");

/**
 * El hilo de la campaña: navegación, progreso y reloj del proyecto en un solo gesto.
 * Cada nudo es una etapa, ubicado donde esa etapa ocurre en el scroll.
 */
export function Thread() {
  const { stage, day, onAir } = useCampaign();
  const scrollTo = useScrollTo();
  const [knots, setKnots] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState(sections[0].label);
  const root = useRef<HTMLElement>(null);

  // El menú del brief marca la sección que cruza el medio de la pantalla.
  useEffect(() => {
    const io = new IntersectionObserver(
      (items) =>
        items.forEach((e) => {
          if (!e.isIntersecting) return;
          const hit = sections.find((sec) => sec.covers.includes(e.target.id));
          if (hit) setSection(hit.label);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.flatMap((sec) => sec.covers).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const fill = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const setFill = gsap.quickSetter(fill.current, "scaleY");
      const setBar = gsap.quickSetter(bar.current, "scaleX");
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

  // Los nudos se ubican según dónde empieza cada etapa (con los pins ya medidos).
  useEffect(() => {
    const measure = () => {
      const max = ScrollTrigger.maxScroll(window) || 1;
      setKnots(
        stages.map((st) => {
          const el = document.getElementById(st.id);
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

  const current = stages[stage];
  const isContact = current.id === "contacto";

  return (
    <>
      <header ref={root} className={s.ui}>
        <div className={s.brand}>
          <Link href="/" className={`display ${s.wordmark}`} data-cursor="Demo 1">
            Indigo
          </Link>
          <span className={s.demo}>Demo 2 — La campaña</span>
        </div>

        <nav className={s.menu} aria-label="Secciones">
          {sections.map((sec) => (
            <button
              key={sec.label}
              className={s.menuItem}
              onClick={() => go(sec.target)}
              aria-current={section === sec.label ? "true" : undefined}
            >
              {sec.label}
            </button>
          ))}
        </nav>

        <button className={s.counter} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Etapas de la campaña">
          <span className={s.counterStage}>
            {isContact ? "Tu campaña" : `Etapa ${pad(stage + 1, 2)}/${pad(CAMPAIGN_STAGES, 2)}`} · {current.label}
          </span>
          <span className={s.counterDay}>
            {onAir && <i className={s.airDot} aria-hidden />}
            Día {pad(day)} <span className={s.dim}>/ {pad(TOTAL_DAYS)}</span>
          </span>
        </button>

        <nav className={s.rail} aria-label="Etapas">
          <span className={s.track} aria-hidden>
            <span ref={fill} className={s.fill} />
          </span>
          {stages.map((st, i) => (
            <button
              key={st.id}
              className={`${s.knot} ${i === stage ? s.active : ""} ${i < stage ? s.done : ""}`}
              style={{ top: `${(knots[i] ?? i / (stages.length - 1)) * 100}%` }}
              onClick={() => go(st.id)}
              aria-current={i === stage ? "step" : undefined}
            >
              <span className={s.dot} aria-hidden />
              <span className={s.knotLabel}>
                {pad(i + 1, 2)} {st.label}
              </span>
            </button>
          ))}
        </nav>

        <span className={s.mobileBar} aria-hidden>
          <span ref={bar} className={s.mobileFill} />
        </span>
      </header>

      <div className={`${s.sheet} ${open ? s.sheetOpen : ""}`} aria-hidden={!open}>
        <ol>
          {sections.map((sec, i) => (
            <li key={sec.label}>
              <button
                className={`display ${s.sheetItem}`}
                onClick={() => go(sec.target)}
                tabIndex={open ? 0 : -1}
                aria-current={section === sec.label ? "true" : undefined}
              >
                <span className={s.sheetNum}>{pad(i + 1, 2)}</span>
                {sec.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

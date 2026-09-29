"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { experiencias, liveStatus } from "@/content/indigo";
import { Media } from "@/components/ui/Media";
import s from "./Experiences.module.css";

const frames = experiencias.frames.filter((f) => f.size !== "final");
const last = experiencias.frames.find((f) => f.size === "final")!;

/**
 * ACTO 3 — Marcas que confían en Indigo. Sólo fotos, en una grilla de impacto
 * que se arma con el scroll.
 * La última foto es una "ventana": ocupa la pantalla entera recortada a su celda;
 * al abrir el recorte queda idéntica al fondo de Servicios. La transición ES el contenido.
 */
export function Experiences() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const total = experiencias.frames.length;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const stage = q(`.${s.stage}`)[0] as HTMLElement;
      const slot = q(`.${s.slot}`)[0] as HTMLElement;
      const win = q(`.${s.window}`)[0] as HTMLElement;
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        // El recorte de la ventana = el lugar de su celda en la grilla (en px del escenario).
        const box = () => {
          const st = stage.getBoundingClientRect();
          const r = slot.getBoundingClientRect();
          return { t: r.top - st.top, r: st.right - r.right, b: st.bottom - r.bottom, l: r.left - st.left, h: r.height };
        };
        const inset = (t: number, r: number, b: number, l: number) => `inset(${t}px ${r}px ${b}px ${l}px)`;
        const closed = () => {
          const b = box();
          return inset(b.t + b.h, b.r, b.b, b.l);
        };
        const cell = () => {
          const b = box();
          return inset(b.t, b.r, b.b, b.l);
        };

        const cells = q(`.${s.cell}`);
        const step = 0.45;
        const built = step * (cells.length + 1) + 0.4;

        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${innerHeight * 2.8}`,
            pin: stage,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: () => {
              const n = Math.min(total, Math.max(1, Math.floor(tl.time() / step) + 1));
              if (counter.current) counter.current.textContent = String(n).padStart(2, "0");
            },
          },
        });

        // La grilla se arma foto por foto, cada una entrando desde abajo de su marco.
        cells.forEach((el, i) => {
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: ease.cine }, i * step);
        });
        tl.fromTo(win, { clipPath: closed }, { clipPath: cell, duration: 0.6, ease: ease.cine }, cells.length * step)
          // Parallax interno: el encuadre se mueve más lento que el marco.
          .fromTo(q(`.${s.cell} img`), { yPercent: -6 }, { yPercent: 6, duration: built }, 0)
          // El pase: se van las otras fotos y la ventana se abre a pantalla completa.
          .to(q(`.${s.header}`), { autoAlpha: 0, duration: 0.5 }, built)
          .to(cells, { autoAlpha: 0, y: -30, duration: 0.5, stagger: 0.04, ease: ease.soft }, built)
          .to(win, { clipPath: "inset(0px 0px 0px 0px)", duration: 1.4, ease: ease.cine }, built + 0.4)
          .to({}, { duration: 0.3 });
      });

      trackScene(root.current!, { chapter: "experiencias", status: liveStatus.experiences });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="experiencias" ref={root} className={s.scene} data-chapter="experiencias">
      <div className={s.stage}>
        <header className={s.header}>
          <p className="eyebrow">03 — Experiencias</p>
          <h2 className={`serif ${s.title}`}>{experiencias.title}</h2>
          <p className={`eyebrow ${s.count}`}>
            <span ref={counter}>01</span> / {String(total).padStart(2, "0")}
          </p>
        </header>

        <ul className={s.grid}>
          {frames.map((f) => (
            <li key={f.src}>
              <Media src={f.src} alt={f.alt} className={s.cell} />
            </li>
          ))}
          {/* El lugar de la última foto; con motion la muestra la ventana. */}
          <li className={s.slot}>
            <Media src={last.src} alt={last.alt} tone="raw" className={s.slotMedia} />
          </li>
        </ul>

        <div className={s.window} aria-hidden>
          <Media src={last.src} alt="" tone="raw" className={s.windowMedia} eager />
        </div>
      </div>
    </section>
  );
}

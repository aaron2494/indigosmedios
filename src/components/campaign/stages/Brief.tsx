"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { brief } from "@/content/campaign";
import { Cutout } from "@/components/campaign/ui/Cutout";
import shared from "../shared.module.css";
import s from "./Brief.module.css";

/** Dónde quedan "pegadas" las referencias alrededor de la hoja. */
const PINS = [
  // Nada a la derecha arriba (sello) ni a la derecha al medio (notas al margen).
  { left: "14%", top: "12%", width: "13vw", rot: -6 },
  { left: "83%", top: "66%", width: "12vw", rot: 5 },
  { left: "15%", top: "60%", width: "11vw", rot: 4 },
  { left: "30%", top: "84%", width: "10vw", rot: -4 },
  { left: "64%", top: "86%", width: "12vw", rot: -2 },
];

/**
 * ETAPA 01 · MARCA (a) — El brief.
 * Una hoja en blanco se escribe sola: la campaña empieza con una marca.
 * Alrededor aparece el material de trabajo; al final, el sello de los 20 años.
 */
export function Brief() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const typed = q("[data-typed]")[0] as HTMLElement;
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        // Llegada: la hoja se apoya sobre la mesa.
        gsap.fromTo(q(`.${s.sheet}`), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.4, ease: ease.inertia });

        typed.textContent = "";
        const chars = { n: 0 };

        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=300%", pin: q(`.${shared.stage}`)[0], scrub: 1 },
        });

        // Se escribe al ritmo del scroll.
        tl.to(chars, {
          n: brief.opening.length,
          duration: 1.6,
          onUpdate: () => (typed.textContent = brief.opening.slice(0, Math.round(chars.n))),
        }, 0)
          .fromTo(q(`.${s.headline}`), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: ease.soft }, 1.7);

        // Notas al margen, cada una con su subrayado a mano.
        q(`.${s.note}`).forEach((note, i) => {
          const at = 2.6 + i * 0.35;
          tl.fromTo(note, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.35, ease: ease.soft }, at).fromTo(
            note.querySelector("path"),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.4 },
            at + 0.15,
          );
        });

        // Referencias que se van pegando alrededor.
        q(`.${s.ref}`).forEach((ref, i) => {
          const rot = PINS[i].rot;
          tl.fromTo(
            ref,
            { autoAlpha: 0, y: -70, rotate: rot - 12, scale: 1.08 },
            { autoAlpha: 1, y: 0, rotate: rot, scale: 1, duration: 0.6, ease: ease.soft },
            0.4 + i * 0.45,
          );
        });

        // El sello: un golpe seco.
        tl.fromTo(q(`.${s.stamp}`), { autoAlpha: 0, scale: 2.2, rotate: -30 }, { autoAlpha: 1, scale: 1, rotate: -12, duration: 0.3, ease: "power4.in" }, 4)
          .fromTo(q(`.${s.statement}`), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 4.3)
          .to({}, { duration: 0.6 });

        return () => {
          typed.textContent = brief.opening;
        };
      });

      trackStage(root.current!, 0, [1, 3]);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="marca" ref={root} className={shared.scene}>
      <div className={shared.stage}>
        {brief.refs.map((r, i) => (
          <Cutout
            key={r.label}
            src={r.src}
            alt={r.alt}
            label={r.label}
            tape
            eager={i < 2}
            className={s.ref}
            style={{ left: PINS[i].left, top: PINS[i].top, width: PINS[i].width, rotate: `${PINS[i].rot}deg` }}
          />
        ))}

        {/* Centrado por contenedor: GSAP es dueño del transform de la hoja. */}
        <div className={s.desk}>
        <article className={`${shared.sheet} ${s.sheet}`}>
          <header className={`${shared.mono} ${s.head}`}>
            <span>{brief.label}</span>
            <span>Día 001</span>
          </header>

          <p className={`serif ${s.opening}`} aria-label={brief.opening}>
            <span data-typed aria-hidden>
              {brief.opening}
            </span>
            <span className={s.caret} aria-hidden />
          </p>

          <h1 className={s.headline}>{brief.headline}</h1>

          <ul className={s.notes}>
            {brief.notes.map((n) => (
              <li key={n} className={`serif ${s.note}`}>
                {n}
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 6 C 30 2, 60 9, 98 4" pathLength={1} />
                </svg>
              </li>
            ))}
          </ul>

          <p className={s.statement}>{brief.statement}</p>

          <svg className={s.stamp} viewBox="0 0 200 200" aria-label={brief.stamp} role="img">
            <defs>
              <path id="stamp-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="94" />
            <circle cx="100" cy="100" r="54" />
            <text>
              <textPath href="#stamp-circle">{`${brief.stamp} · Indigo · ${brief.stamp} ·`}</textPath>
            </text>
            <text x="100" y="112" textAnchor="middle" className={s.stampNum}>
              20
            </text>
          </svg>
        </article>
        </div>
      </div>
    </section>
  );
}

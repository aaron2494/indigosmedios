"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { indigo, liveStatus } from "@/content/indigo";
import s from "./Team.module.css";

/**
 * ACTO 2 — Un equipo que está cerca.
 * La noche se abre en papel (lo humano). El texto se escribe solo al llegar:
 * no hay que scrollear para terminar de leerlo. Después, un solo gesto de scroll
 * y el oficio aparece verbo por verbo, uno abajo del otro, tildado.
 */
export function Team() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        // La misma O de la apertura vuelve a abrirse, esta vez en papel.
        gsap.fromTo(
          q(`.${s.paper}`),
          { clipPath: "circle(0% at 50% 30%)" },
          {
            clipPath: "circle(150% at 50% 30%)",
            ease: ease.linear,
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 15%", scrub: 0.6 },
          },
        );

        // Al llegar, el texto se completa solo (no depende de seguir scrolleando).
        gsap
          .timeline({
            defaults: { ease: ease.inertia },
            scrollTrigger: { trigger: q(`.${s.intro}`)[0], start: "top 65%", toggleActions: "play none none none" },
          })
          .fromTo(q(`.${s.eyebrowTop}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 0)
          .fromTo(q(`.${s.title} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0)
          .fromTo(q(`.${s.word}`), { opacity: 0.12 }, { opacity: 1, duration: 0.3, stagger: 0.035, ease: ease.soft }, 0.5);

        // "No trabajamos con fórmulas cerradas": un solo scroll y aparece todo, de a uno.
        const method = gsap.timeline({
          defaults: { ease: ease.inertia },
          scrollTrigger: { trigger: q(`.${s.method}`)[0], start: "top 70%", toggleActions: "play none none none" },
        });
        method.fromTo(q(`.${s.noFormula}`), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0);
        q(`.${s.verb}`).forEach((verb, i) => {
          const at = 0.45 + i * 0.38;
          method
            .fromTo(verb, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8 }, at)
            .fromTo(verb.querySelector("[data-check]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, ease: ease.soft }, at + 0.25);
        });
      });

      trackScene(root.current!, { chapter: "indigo", status: liveStatus.team });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="indigo" ref={root} className={s.scene} data-chapter="indigo">
      <div className={s.paper}>
        <div className={s.intro}>
          <p className={`eyebrow ${s.eyebrowTop}`}>02 — Indigo</p>
          <h2 className={`display ${s.title}`}>
            {indigo.title.map((l) => (
              <span className="line" key={l}>
                <span>{l}</span>
              </span>
            ))}
          </h2>
          <p className={`serif ${s.philosophy}`}>
            {indigo.philosophy.split(" ").map((w, i) => (
              <span key={i} className={s.word}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className={s.method}>
          <p className={`serif ${s.noFormula}`}>{indigo.noFormula}</p>
          <ul className={s.verbs}>
            {indigo.verbs.map((v, i) => (
              <li key={v.word} className={`display ${s.verb}`}>
                <span className={s.num}>0{i + 1}</span>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" />
                  <path data-check d="M6 12.5 L10.5 17 L18.5 7" pathLength={1} />
                </svg>
                {v.word}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

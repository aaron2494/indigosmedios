"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { indigo, liveStatus } from "@/content/indigo";
import s from "./Team.module.css";

/**
 * ACTO 2 — Un equipo que está cerca.
 * La noche se abre en papel (lo humano). Se lee al ritmo del scroll, no en bloque.
 * Después, cada verbo del oficio mueve la imagen: el trabajo se ve, no se enumera.
 * La promesa final ("involucrado de principio a fin") abre Credits, sin pausa muerta.
 */
export function Team() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=300%",
            pin: q(`.${s.stage}`)[0],
            scrub: 1,
          },
        });

        // La misma O de la apertura vuelve a abrirse, esta vez en papel.
        tl.fromTo(q(`.${s.paper}`), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.1, ease: ease.cine }, 0)
          .fromTo(q(`.${s.title} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.8, stagger: 0.18, ease: ease.soft }, 0.8)
          .fromTo(q(`.${s.eyebrowTop}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.8)
          // Lectura guiada: cada palabra se enciende cuando le toca.
          .fromTo(q(`.${s.word}`), { opacity: 0.12 }, { opacity: 1, duration: 0.1, stagger: 0.07 }, 1.6)
          .to(q(`.${s.intro}`), { yPercent: -18, autoAlpha: 0, duration: 0.7, ease: ease.cine }, 3.9)
          .fromTo(q(`.${s.noFormula}`), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, 4.2);

        // Verbos: cada uno cambia la escena.
        const verbs = q(`.${s.verbInner}`)[0];
        const frames = q(`.${s.verbFrame}`);
        const t0 = 4.6;
        tl.fromTo(q(`.${s.verbs}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, t0);
        indigo.verbs.forEach((_, i) => {
          const at = t0 + i * 0.95;
          if (i > 0) tl.to(verbs, { yPercent: (-100 / indigo.verbs.length) * i, duration: 0.5, ease: ease.cine }, at);
          tl.fromTo(frames[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: ease.cine }, at)
            .fromTo(frames[i].querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1, ease: ease.soft }, at);
        });
        // Sin pausa final: la promesa del equipo abre la escena siguiente (Credits).
      });

      trackScene(root.current!, { chapter: "indigo", status: liveStatus.team });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="indigo" ref={root} className={s.scene} data-chapter="indigo">
      <div className={s.stage}>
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

          <p className={`serif ${s.noFormula}`}>{indigo.noFormula}</p>

          <div className={s.verbs}>
            <p className={`display ${s.verbMask}`}>
              <span className={s.verbInner}>
                {indigo.verbs.map((v) => (
                  <span key={v.word}>{v.word}</span>
                ))}
              </span>
            </p>
          </div>

          <div className={s.verbStack}>
            {indigo.verbs.map((v) => (
              <figure key={v.word} className={s.verbFrame}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.src} alt={v.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

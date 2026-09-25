"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { resultado, stages } from "@/content/campaign";
import { Cutout } from "@/components/campaign/ui/Cutout";
import shared from "../shared.module.css";
import s from "./Resultado.module.css";

const STAGE = stages.findIndex((st) => st.id === "resultado");

/** Pseudoaleatorio estable (mismo "desorden" en server y cliente). */
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * ETAPA 07 · RESULTADO — Marcas que confían en Indigo.
 * Sólo imágenes. Empiezan tiradas sobre la mesa, desordenadas;
 * con el scroll se alinean: la campaña encontró su forma.
 */
export function Resultado() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=260%", pin: q(`.${shared.stage}`)[0], scrub: 1, invalidateOnRefresh: true },
        });

        tl.fromTo(q(`.${s.head} > *`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1, ease: ease.soft }, 0);

        q(`.${s.cell}`).forEach((cell, i) => {
          tl.fromTo(
            cell,
            {
              x: () => (rand(i, 1) - 0.5) * innerWidth * 0.5,
              y: () => (rand(i, 2) - 0.5) * innerHeight * 0.55,
              rotate: (rand(i, 3) - 0.5) * 36,
              scale: 0.75 + rand(i, 4) * 0.35,
              zIndex: Math.round(rand(i, 5) * 10),
            },
            { x: 0, y: 0, rotate: 0, scale: 1, duration: 1.4, ease: ease.cine },
            0.3 + rand(i, 6) * 0.9,
          );
        });
        tl.to({}, { duration: 0.6 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="resultado" ref={root} className={shared.scene}>
      <div className={shared.stage}>
        <header className={s.head}>
          <p className={shared.kicker}>07 — Resultado</p>
          <h2 className={`serif ${s.title}`}>{resultado.title}</h2>
        </header>

        <div className={s.grid}>
          {resultado.frames.map((src, i) => (
            <div key={src} className={s.cell} data-cursor="Ver">
              <Cutout src={src} alt={`Campaña ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

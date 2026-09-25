"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { estrategia, stages } from "@/content/campaign";
import { Cutout } from "@/components/campaign/ui/Cutout";
import shared from "../shared.module.css";
import s from "./Estrategia.module.css";

const STAGE = stages.findIndex((st) => st.id === "estrategia");

/** Nodos repartidos en una elipse alrededor de la marca (coordenadas 0–100). */
const nodes = estrategia.nodes.map((n, i, all) => {
  const a = (-90 + (360 / all.length) * i) * (Math.PI / 180);
  return { ...n, x: 50 + 39 * Math.cos(a), y: 50 + 38 * Math.sin(a), chosen: estrategia.chosen.includes(n.label) };
});

/**
 * ETAPA 02 · ESTRATEGIA — Planificamos.
 * Un mapa de medios alrededor de la marca: se trazan todas las conexiones posibles
 * y quedan sólo las combinaciones que tienen sentido para esta campaña.
 */
export function Estrategia() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ desktop: media.desktop, mobile: media.mobile }, (ctx) => {
        const { mobile } = ctx.conditions as { mobile: boolean };
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=300%", pin: q(`.${shared.stage}`)[0], scrub: 1 },
        });

        tl.fromTo(q(`.${s.intro} > *`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12, ease: ease.soft }, 0)
          .fromTo(q(`.${s.center}`), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: ease.soft }, 0.2);

        q(`.${s.node} > figure`).forEach((el, i) => {
          tl.fromTo(el, { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: ease.soft }, 0.4 + i * 0.16);
        });
        q(`.${s.link}`).forEach((el, i) => {
          tl.fromTo(el, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4 }, 1.3 + i * 0.1);
        });

        // La decisión: lo que queda y lo que se descarta.
        tl.to(q(`.${s.link}[data-chosen="true"]`), { stroke: "#3a2ee0", strokeWidth: 2.5, duration: 0.4 }, 2.6)
          .to(q(`.${s.link}[data-chosen="false"]`), { opacity: 0.15, duration: 0.4 }, 2.6)
          .to(q(`.${s.node}[data-chosen="false"] > figure`), { opacity: 0.28, scale: 0.9, duration: 0.4 }, 2.6)
          .fromTo(q(`.${s.check}`), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.3, stagger: 0.08, ease: ease.soft }, 2.8);
        // En mobile no entran mapa y texto a la vez: el mapa sale de cuadro del todo
        // (atenuado sobre fotos no alcanzaba para leer) y recién ahí entra el texto.
        if (mobile) tl.to(q(`.${s.map}`), { autoAlpha: 0, y: -40, duration: 0.4, ease: ease.soft }, 3.2);
        tl.fromTo(q(`.${s.service}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, mobile ? 3.6 : 3.1)
          .to({}, { duration: 0.6 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="estrategia" ref={root} className={shared.scene}>
      <div className={shared.stage}>
        <div className={s.copyCol}>
          <div className={s.intro}>
            <p className={shared.kicker}>02 — {estrategia.kicker}</p>
            <h2 className={`display ${shared.verb}`}>{estrategia.verb}</h2>
          </div>
          <div className={`${shared.copy} ${s.service}`}>
            <h3>{estrategia.service.title}</h3>
            {estrategia.service.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </div>

        <div className={s.map}>
          <svg className={s.links} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {nodes.map((n) => (
              <path
                key={n.label}
                className={s.link}
                data-chosen={n.chosen}
                d={`M50 50 L${n.x.toFixed(2)} ${n.y.toFixed(2)}`}
                pathLength={1}
              />
            ))}
          </svg>

          <div className={`display ${s.center}`}>{estrategia.center}</div>

          {nodes.map((n) => (
            <div key={n.label} className={s.node} data-chosen={n.chosen} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
              <Cutout src={n.src} label={n.label} alt={n.label} />
              {n.chosen && (
                <span className={s.check} aria-label="Elegido">
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

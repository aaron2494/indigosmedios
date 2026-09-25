"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { negociacion, stages } from "@/content/campaign";
import shared from "../shared.module.css";
import s from "./Negociacion.module.css";

const STAGE = stages.findIndex((st) => st.id === "negociacion");

/**
 * ETAPA 03 · NEGOCIACIÓN — Negociamos.
 * "Ir más allá de una tarifa": la tarifa se tacha y la misma pieza cambia de forma
 * (espacio → formato → oportunidad) hasta encontrar la que mejor rinde la inversión.
 */
export function Negociacion() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const box = q(`.${s.stageBox}`)[0] as HTMLElement;
      const frame = q(`.${s.frame}`)[0] as HTMLElement;
      const mm = gsap.matchMedia();

      /** Tamaño de la pieza para una proporción, dentro de su caja. */
      const fit = ([w, h]: readonly number[]) => {
        const bw = box.clientWidth;
        const bh = box.clientHeight;
        const scale = Math.min(bw / w, bh / h);
        return { width: w * scale, height: h * scale };
      };

      mm.add({ desktop: media.desktop, mobile: media.mobile }, (ctx) => {
        const { mobile } = ctx.conditions as { mobile: boolean };
        const steps = negociacion.steps;
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=320%",
            pin: q(`.${shared.stage}`)[0],
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(q(`.${s.intro} > *`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12, ease: ease.soft }, 0)
          .fromTo(q(`.${s.strike}`), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: ease.soft }, 0.7)
          .to(q(`.${s.struck}`), { opacity: 0.4, duration: 0.3 }, 0.9)
          .fromTo(
            frame,
            { width: () => fit(steps[0].ratio).width, height: () => fit(steps[0].ratio).height, clipPath: "inset(50% 50% 50% 50%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: ease.cine },
            0.3,
          );

        // La misma pieza, tres formas.
        const labels = q(`.${s.labelsInner}`)[0];
        const imgs = q(`.${s.frame} img`);
        steps.forEach((step, k) => {
          if (k === 0) return;
          const at = 1.3 + (k - 1) * 1.1;
          tl.to(frame, { width: () => fit(step.ratio).width, height: () => fit(step.ratio).height, duration: 0.7, ease: ease.cine }, at)
            .fromTo(imgs[k], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, at + 0.1)
            .to(labels, { yPercent: (-100 / steps.length) * k, duration: 0.5, ease: ease.cine }, at);
        });

        tl.fromTo(q(`.${s.stamp}`), { autoAlpha: 0, scale: 1.8, rotate: -24 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 0.25, ease: "power4.in" }, 3.6);
        if (mobile) tl.to(box, { autoAlpha: 0, y: -40, duration: 0.4, ease: ease.soft }, 4);
        tl.fromTo(q(`.${s.service}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, mobile ? 4.4 : 4)
          .to({}, { duration: 0.6 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="negociacion" ref={root} className={shared.scene}>
      <div className={shared.stage}>
        <div className={s.copyCol}>
          <div className={s.intro}>
            <p className={shared.kicker}>03 — Negociación</p>
            <p className={`serif ${s.beyond}`}>
              {negociacion.beyond.lead}{" "}
              <span className={s.struck}>
                {negociacion.beyond.struck}
                <i className={s.strike} aria-hidden />
              </span>
            </p>
            <h2 className={`display ${shared.verb}`}>{negociacion.verb}</h2>
          </div>
          <div className={`${shared.copy} ${s.service}`}>
            <h3>{negociacion.service.title}</h3>
            {negociacion.service.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </div>

        <div className={s.stageBox}>
          <div className={s.frame}>
            {negociacion.steps.map((st, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={st.label} src={st.src} alt="" loading={i === 0 ? "eager" : "lazy"} decoding="async" />
            ))}
            <span className={`display ${s.stamp}`}>Oportunidad</span>
          </div>
          <p className={`serif ${s.labels}`}>
            <span className={s.labelsInner}>
              {negociacion.steps.map((st) => (
                <span key={st.label}>{st.label}</span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

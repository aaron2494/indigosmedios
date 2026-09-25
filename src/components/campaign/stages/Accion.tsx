"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { accion, stages } from "@/content/campaign";
import shared from "../shared.module.css";
import s from "./Accion.module.css";

const STAGE = stages.findIndex((st) => st.id === "accion");
/** Dónde se "pegan" las etiquetas sobre la escena (en % del área de imagen). */
const TAG_POS = [
  { left: "6%", top: "10%" },
  { left: "54%", top: "22%" },
  { left: "12%", top: "58%" },
  { left: "44%", top: "74%" },
  { left: "70%", top: "48%" },
];

/**
 * ETAPA 05 · ACCIÓN — Activamos.
 * Durante la campaña: una activación se abre en pantalla y los formatos que
 * la hacen posible se van pegando encima, como etiquetas de producción.
 */
export function Accion() {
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
          .fromTo(q(`.${s.hero}`), { clipPath: "inset(42% 44% 42% 44%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: ease.cine }, 0.2)
          .fromTo(q(`.${s.hero} img`), { scale: 1.35 }, { scale: 1, duration: 1.6, ease: ease.soft }, 0.2)
          .fromTo(q(`.${s.side}`), { autoAlpha: 0, y: 120, rotate: 8 }, { autoAlpha: 1, y: 0, rotate: 2, duration: 0.7, ease: ease.soft }, 1);

        q(`.${s.tag}`).forEach((tag, i) => {
          tl.fromTo(
            tag,
            { autoAlpha: 0, scale: 0.6, rotate: (i % 2 ? 1 : -1) * 10 },
            { autoAlpha: 1, scale: 1, rotate: (i % 2 ? 1 : -1) * 2, duration: 0.3, ease: ease.soft },
            1.5 + i * 0.28,
          );
        });

        if (mobile) tl.to(q(`.${s.scene}`), { autoAlpha: 0, y: -40, duration: 0.4, ease: ease.soft }, 3);
        tl.fromTo(q(`.${s.service}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, mobile ? 3.4 : 3.2)
          .to({}, { duration: 0.6 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days, true);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="accion" ref={root} className={`${shared.scene} ${shared.night}`}>
      <div className={shared.stage}>
        <div className={s.scene}>
          <figure className={s.hero}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={accion.hero} alt="Activación de marca" loading="lazy" decoding="async" />
          </figure>
          <figure className={s.side}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={accion.side} alt="Evento especial" loading="lazy" decoding="async" />
          </figure>
          {accion.tags.map((t, i) => (
            <span key={t} className={`${shared.mono} ${s.tag}`} style={TAG_POS[i]}>
              {t}
            </span>
          ))}
        </div>

        <div className={s.copyCol}>
          <div className={s.intro}>
            <p className={shared.kicker}>05 — {accion.kicker}</p>
            <h2 className={`display ${shared.verb}`}>{accion.verb}</h2>
          </div>
          <div className={`${shared.copy} ${s.service}`}>
            <h3>{accion.service.title}</h3>
            {accion.service.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { plan, stages } from "@/content/campaign";
import shared from "../shared.module.css";
import s from "./Plan.module.css";

const STAGE = stages.findIndex((st) => st.id === "marca");

/**
 * ETAPA 01 · MARCA (c) — El plan de trabajo.
 * Del brief sale una hoja con los servicios en dos columnas: lo que pasa antes de salir
 * al aire y lo que pasa durante. Las etapas que siguen lo ejecutan, uno por uno.
 */
export function Plan() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.desktop, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=260%", pin: q(`.${s.stage}`)[0], scrub: 1 },
        });

        tl.fromTo(q(`.${s.sheet}`), { y: 60, autoAlpha: 0, rotate: 1.5 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.5, ease: ease.soft }, 0)
          .fromTo(q(`.${s.strike}`), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: ease.cine }, 0.5)
          .to(q(`.${s.struck}`), { opacity: 0.4, duration: 0.3 }, 0.8)
          .fromTo(q(`.${s.answer}`), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: ease.soft }, 0.9);

        // Se completa como se escribe un plan: primero una columna, después la otra.
        q(`.${s.colHead}, .${s.item}`).forEach((el, i) => {
          tl.fromTo(el, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: ease.soft }, 1.3 + i * 0.35);
        });
        tl.fromTo(q(`.${s.rule}`), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: ease.cine }, 1.9).to({}, { duration: 0.6 });
      });

      // Mobile: la hoja es más larga que la pantalla; cada pieza entra al llegar.
      mm.add(media.mobile, () => {
        gsap.fromTo(q(`.${s.strike}`), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: ease.cine, scrollTrigger: { trigger: q(`.${s.title}`)[0], start: "top 75%" } });
        q(`.${s.colHead}, .${s.item}`).forEach((el) =>
          gsap.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: ease.soft, scrollTrigger: { trigger: el, start: "top 85%" } }),
        );
      });

      trackStage(root.current!, STAGE, [7, 7]);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="plan" ref={root} className={shared.scene}>
      <div className={s.stage}>
        <article className={`${shared.sheet} ${s.sheet}`}>
          <header className={`${shared.mono} ${s.head}`}>
            <span>{plan.label}</span>
            <span>{plan.day}</span>
          </header>

          <h2 className={s.title}>
            <span className="display">
              {plan.lead}{" "}
              <span className={s.struck}>
                {plan.struck}
                <i className={s.strike} aria-hidden />
              </span>
            </span>{" "}
            <span className={`serif ${s.answer}`}>{plan.answer}</span>
          </h2>

          <div className={s.columns}>
            {plan.columns.map((col, c) => (
              <div key={col.id} className={s.column}>
                <header className={s.colHead}>
                  <span className={shared.kicker}>
                    Columna {c + 1} · {col.label}
                  </span>
                  <h3 className={`display ${s.colTitle}`}>{col.title}</h3>
                </header>
                {col.items.map((item) => (
                  <section key={item.word} className={s.item}>
                    <h4>
                      <span className={shared.mono}>{item.n}</span> {item.title}
                    </h4>
                    {item.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </section>
                ))}
              </div>
            ))}
            <span className={s.rule} aria-hidden />
          </div>
        </article>
      </div>
    </section>
  );
}

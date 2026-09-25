"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { seguimiento, stages } from "@/content/campaign";
import shared from "../shared.module.css";
import s from "./Seguimiento.module.css";

const STAGE = stages.findIndex((st) => st.id === "seguimiento");

/**
 * ETAPA 06 · SEGUIMIENTO — Ajustamos.
 * La pauta no corre sola: cada entrada del registro redistribuye los medios
 * (el layout cambia mientras scrolleás). Al cierre, sube el resumen con lo aprendido.
 */
export function Seguimiento() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ desktop: media.desktop, mobile: media.mobile }, (ctx) => {
        const { mobile } = ctx.conditions as { mobile: boolean };
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=380%", pin: q(`.${shared.stage}`)[0], scrub: 1 },
        });

        const board = q(`.${s.board}`)[0];
        tl.fromTo(q(`.${s.intro} > *`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12, ease: ease.soft }, 0)
          .fromTo(q(`.${s.tile}`), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, stagger: 0.1, ease: ease.cine }, 0.3);

        // Cada ajuste del registro reacomoda la pauta.
        const entries = q(`.${s.entry}`);
        seguimiento.log.forEach((entry, i) => {
          const at = 1.1 + i * 0.8;
          tl.fromTo(entries[i], { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.25 }, at).to(
            board,
            { gridTemplateColumns: entry.cols, duration: 0.6, ease: ease.cine },
            at,
          );
        });

        tl.fromTo(q(`.${s.emphasis}`), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 1.3);
        if (mobile) tl.to(q(`.${s.work}`), { autoAlpha: 0, y: -40, duration: 0.4, ease: ease.soft }, 3.9);
        tl.fromTo(q(`.${s.service}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, mobile ? 4.3 : 2.2);

        // El cierre: el resumen sube y la mesa vuelve a encenderse.
        // En mobile el texto entra más tarde: el informe espera a que se pueda leer.
        const t = mobile ? 5.4 : 4.4;
        // y: 0 explícito: si no, GSAP suma el translateY(100%) del CSS como píxeles.
        tl.fromTo(q(`.${s.report}`), { yPercent: 100, y: 0 }, { yPercent: 0, duration: 0.9, ease: ease.cine }, t)
          .fromTo(q(`.${s.bar}`), { scaleX: 0 }, { scaleX: 1, duration: 0.3, stagger: 0.1, ease: ease.soft }, t + 0.8)
          .fromTo(q(`.${s.next}`), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.3 }, t + 1.4)
          .to({}, { duration: 0.5 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days, true);
      requestRefresh();
    },
    { scope: root },
  );

  const { service, report } = seguimiento;

  return (
    <section id="seguimiento" ref={root} className={`${shared.scene} ${shared.night}`}>
      <div className={shared.stage}>
        <div className={s.copyCol}>
          <div className={s.intro}>
            <p className={shared.kicker}>06 — Seguimiento</p>
            <h2 className={`display ${shared.verb}`}>{seguimiento.verb}</h2>
          </div>
          <p className={`serif ${s.emphasis}`}>{seguimiento.emphasis}</p>
          <div className={`${shared.copy} ${s.service}`}>
            <h3>{service.title}</h3>
            {service.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        </div>

        <div className={s.work}>
          <div className={s.board}>
            {seguimiento.tiles.map((t) => (
              <figure key={t.label} className={s.tile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" loading="lazy" decoding="async" />
                <figcaption className={shared.mono}>{t.label}</figcaption>
              </figure>
            ))}
          </div>
          <ol className={`${shared.mono} ${s.log}`}>
            {seguimiento.log.map((e) => (
              <li key={e.day} className={s.entry}>
                <span className={s.day}>Día {String(e.day).padStart(3, "0")}</span> {e.text}
              </li>
            ))}
          </ol>
        </div>

        <div className={s.report}>
          <article className={`${shared.sheet} ${s.doc}`}>
            <header className={`${shared.mono} ${s.docHead}`}>
              <span>{report.title}</span>
              <span>Día 086</span>
            </header>
            <h3 className={`serif ${s.docTitle}`}>{report.subtitle}</h3>
            <p className={s.docBody}>{report.body}</p>
            <div className={s.bars} aria-hidden>
              {[92, 78, 86, 64, 88, 52].map((w, i) => (
                <span key={i} className={s.bar} style={{ width: `${w}%` }} />
              ))}
            </div>
            <p className={`serif ${s.next}`}>→ Para la próxima campaña</p>
          </article>
        </div>
      </div>
    </section>
  );
}

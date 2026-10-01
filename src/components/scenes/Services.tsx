"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { servicios, liveStatus } from "@/content/indigo";
import s from "./Services.module.css";

/**
 * ACTO 4 — No vendemos espacios.
 * La frase se escribe sola al llegar ("espacios" se tacha). Después, los servicios
 * como una lista liviana: título y subtítulo; al tocar uno se abre su explicación.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        gsap
          .timeline({
            defaults: { ease: ease.inertia },
            scrollTrigger: { trigger: q(`.${s.intro}`)[0], start: "top 60%", toggleActions: "play none none none" },
          })
          .fromTo(q(`.${s.lead} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1, stagger: 0.12 }, 0)
          .fromTo(q(`.${s.strike}`), { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: ease.cine }, 0.7)
          .to(q(`.${s.struck}`), { opacity: 0.35, duration: 0.5 }, 1.1)
          .fromTo(q(`.${s.answer} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1 }, 1.2);

        gsap.fromTo(
          q(`.${s.item}`),
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: ease.inertia,
            scrollTrigger: { trigger: q(`.${s.list}`)[0], start: "top 75%", toggleActions: "play none none none" },
          },
        );
      });

      trackScene(q(`.${s.intro}`)[0], { chapter: "servicios", status: liveStatus.servicesBefore });
      trackScene(q(`.${s.list}`)[0], { chapter: "servicios", status: liveStatus.servicesDuring });
      requestRefresh();
    },
    { scope: root },
  );

  // Abrir/cerrar cambia el alto de la página: los triggers de abajo se re-miden.
  const toggle = (i: number) => {
    setOpen((v) => (v === i ? null : i));
    window.setTimeout(requestRefresh, 650);
  };

  return (
    <section id="servicios" ref={root} className={s.scene} data-chapter="servicios">
      <div className={s.intro}>
        <p className={`eyebrow ${s.kicker}`}>04 — Servicios</p>
        <h2 className={s.statement}>
          <span className={`display ${s.lead}`}>
            <span className="line">
              <span>
                {servicios.intro.lead}{" "}
                <span className={s.struck}>
                  {servicios.intro.struck}
                  <i className={s.strike} aria-hidden />
                </span>
              </span>
            </span>
          </span>
          <span className={`serif ${s.answer}`}>
            <span className="line">
              <span>{servicios.intro.answer}</span>
            </span>
          </span>
        </h2>
      </div>

      <ol className={s.list}>
        {servicios.items.map((item, i) => {
          const expanded = open === i;
          const id = `servicio-${i}`;
          return (
            <li key={item.word} className={`${s.item} ${expanded ? s.open : ""}`}>
              <button
                className={s.head}
                onClick={() => toggle(i)}
                aria-expanded={expanded}
                aria-controls={id}
                data-cursor={expanded ? "Cerrar" : "Leer más"}
              >
                <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`display ${s.word}`}>{item.word}</span>
                <span className={`serif ${s.title}`}>{item.title}</span>
                <span className={s.plus} aria-hidden />
              </button>
              <div id={id} className={s.panel} role="region" aria-label={item.title} inert={!expanded}>
                <div className={s.body}>
                  {item.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

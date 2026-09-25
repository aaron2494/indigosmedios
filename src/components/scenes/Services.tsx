"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, ease, media } from "@/animation/gsap";
import { setScene } from "@/animation/sceneStore";
import { requestRefresh } from "@/animation/refresh";
import { experiencias, servicios, liveStatus } from "@/content/indigo";
import s from "./Services.module.css";

const handoff = experiencias.frames[experiencias.frames.length - 1];

/**
 * ACTO 4 — No vendemos espacios.
 * 1) La imagen que heredamos de Experiencias sostiene la frase; "espacios" se tacha.
 * 2) Una palabra gigante queda fija mientras las campañas pasan por delante y por detrás.
 *    A mitad de camino la campaña sale AL AIRE: cambia el momento y cambia el estado.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const n = servicios.items.length;

      mm.add(media.motion, () => {
        // — Relevo desde Experiencias. Esta sección sube por encima de la foto final
        // (margin-top: -100svh) siendo transparente; en el instante en que se fija,
        // muestra la misma foto con el mismo encuadre y la de abajo se va por detrás.
        // Toggle sin scrub: tiene que ocurrir en el mismo frame que el des-fijado.
        const bg = q(`.${s.bg}`)[0];
        ScrollTrigger.create({
          trigger: q(`.${s.intro}`)[0],
          start: "top top",
          onEnter: () => gsap.set(bg, { autoAlpha: 1 }),
          onLeaveBack: () => gsap.set(bg, { autoAlpha: 0 }),
        });

        // — Parte 1: la frase.
        const intro = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: q(`.${s.intro}`)[0],
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 1,
            onUpdate: () => setScene({ chapter: "servicios", status: liveStatus.servicesBefore, onAir: false }),
          },
        });

        intro
          .fromTo(q(`.${s.shade}`), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
          .fromTo(q(`.${s.lead} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.7, stagger: 0.15, ease: ease.soft }, 0.2)
          .fromTo(q(`.${s.strike}`), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: ease.cine }, 1.2)
          .to(q(`.${s.struck}`), { opacity: 0.35, duration: 0.4 }, 1.5)
          .fromTo(q(`.${s.answer} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.8, ease: ease.soft }, 1.8)
          .to(q(`.${s.bg} img`), { clipPath: "inset(18% 32% 18% 32%)", duration: 1.2, ease: ease.cine }, 2.9)
          .to(q(`.${s.bg} img`), { opacity: 0, duration: 0.6 }, 3.7)
          .to({}, { duration: 0.4 });

        // — Parte 2: la palabra fija.
        const words = q(`.${s.wordInner}`)[0];
        const copies = q(`.${s.copy}`);
        const counter = q("[data-step-num]")[0];
        const step = 2;

        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: q(`.${s.fixed}`)[0],
            start: "top top",
            end: `+=${n * 130}%`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const current = Math.min(n - 1, Math.floor((self.progress * tl.duration() + 0.25) / step));
              
              const during = servicios.items[current].moment === "durante";
              setScene({
                chapter: "servicios",
                status: during ? liveStatus.servicesDuring : liveStatus.servicesBefore,
                onAir: during,
              });
            },
          },
        });

        servicios.items.forEach((item, i) => {
          const at = i * step;
          if (i > 0) {
            tl.to(words, { yPercent: (-100 / n) * i, duration: 0.5, ease: ease.cine }, at).to(
              copies[i - 1],
              { autoAlpha: 0, y: -30, duration: 0.35 },
              at,
            );
          }
          tl.fromTo(copies[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, at + 0.25);

          // Las campañas atraviesan la escena a distinta velocidad: capas, no plano.
          // Arrancan debajo del viewport (top: 100%) y salen por arriba.
          const [back, front] = q(`.${s.pass}[data-step="${i}"]`) as HTMLElement[];
          const across = (el: HTMLElement) => () => -(innerHeight + el.offsetHeight);
          tl.fromTo(back, { y: 0 }, { y: across(back), duration: step * 1.3 }, Math.max(0, at - 0.4)).fromTo(
            front,
            { y: 0 },
            { y: across(front), duration: step * 0.95 },
            Math.max(0, at + 0.1),
          );

          // El corte al aire.
          if (item.moment === "durante" && servicios.items[i - 1]?.moment === "antes") {
            tl.to(q(`.${s.momentInner}`), { yPercent: -50, duration: 0.5, ease: ease.cine }, at)
              .fromTo(q(`.${s.flash}`), { opacity: 0 }, { opacity: 1, duration: 0.08, yoyo: true, repeat: 1 }, at)
              .fromTo(q(`.${s.onAir}`), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, at + 0.1);
          }
        });
        tl.to({}, { duration: 0.8 });
      });

      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="servicios" ref={root} className={s.scene} data-chapter="servicios">
      {/* Parte 1 */}
      <div className={s.intro}>
        <div className={s.bg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={handoff.src} alt="" decoding="async" />
          <span className={s.shade} />
        </div>
        <h2 className={s.statement}>
          <span className={`display ${s.lead}`}>
            <span className="line">
              <span>{servicios.intro.lead}</span>
            </span>
            <span className="line">
              <span>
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

      {/* Parte 2 */}
      <div className={s.fixed}>
        <div className={`eyebrow ${s.moment}`}>
          <span className={s.momentInner}>
            {servicios.moments.map((m) => (
              <span key={m.id}>{m.label}</span>
            ))}
          </span>
        </div>

        <span className={`eyebrow ${s.onAir}`}>
          <i aria-hidden /> Al aire
        </span>

        {servicios.items.map((item, i) => (
          <div key={item.word} aria-hidden>
            <figure className={`${s.pass} ${s.back}`} data-step={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.images[0]} alt="" loading="lazy" decoding="async" />
            </figure>
            <figure className={`${s.pass} ${s.front}`} data-step={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.images[1]} alt="" loading="lazy" decoding="async" />
            </figure>
          </div>
        ))}

        <p className={`display ${s.word}`} aria-hidden>
          <span className={s.wordInner}>
            {servicios.items.map((item) => (
              <span key={item.word}>{item.word}</span>
            ))}
          </span>
        </p>

        <div className={s.copies}>
       
          {servicios.items.map((item) => (
            <article key={item.title} className={s.copy}>
              <h3 className={`serif ${s.copyTitle}`}>{item.title}</h3>
              {item.body.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </article>
          ))}
        </div>

        <span className={s.flash} aria-hidden />
      </div>
    </section>
  );
}

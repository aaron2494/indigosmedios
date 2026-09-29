"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, ease, media } from "@/animation/gsap";
import { setScene } from "@/animation/sceneStore";
import { requestRefresh } from "@/animation/refresh";
import { experiencias, servicios, liveStatus } from "@/content/indigo";
import s from "./Services.module.css";

const handoff = experiencias.frames[experiencias.frames.length - 1];

/** Las dos columnas del brief, cada una con sus servicios. */
const columns = servicios.moments.map((m) => ({
  ...m,
  items: servicios.items.map((item, i) => ({ ...item, n: i + 1 })).filter((item) => item.moment === m.id),
}));

/**
 * ACTO 4 — No vendemos espacios.
 * 1) La imagen que heredamos de Experiencias sostiene la frase; "espacios" se tacha.
 * 2) Un tablero de dos columnas: primero se completa lo que pasa ANTES de salir al aire;
 *    la línea del medio se vuelve el corte AL AIRE; después se completa lo que pasa DURANTE.
 */
export function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      const status = (during: boolean) =>
        setScene({
          chapter: "servicios",
          status: during ? liveStatus.servicesDuring : liveStatus.servicesBefore,
          onAir: during,
        });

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
            onUpdate: () => status(false),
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
      });

      // — Parte 2 (desktop): el tablero fijo se completa columna por columna.
      mm.add(media.desktop, () => {
        const heads = q(`.${s.colHead}`);
        const services = q(`.${s.service}`);
        const cut = 2.4;

        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: q(`.${s.board}`)[0],
            start: "top top",
            end: `+=${services.length * 110}%`,
            pin: true,
            scrub: 1,
            onUpdate: (self) => status(self.progress * tl.duration() >= cut),
          },
        });

        const reveal = (el: Element, at: number) =>
          tl
            .fromTo(el.querySelector(`.${s.thumb}`), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.6, ease: ease.cine }, at)
            .fromTo(el.querySelector(`.${s.word} > span`), { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: ease.soft }, at + 0.1)
            .fromTo(el.querySelector(`.${s.text}`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, at + 0.3);

        tl.fromTo(heads[0], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: ease.soft }, 0);
        reveal(services[0], 0.3);
        reveal(services[1], 1.3);

        // El corte al aire: la línea del medio se enciende y lo "antes" queda atrás.
        tl.fromTo(q(`.${s.flash}`), { opacity: 0 }, { opacity: 1, duration: 0.08, yoyo: true, repeat: 1 }, cut)
          .fromTo(q(`.${s.rule}`), { scaleY: 0.35, backgroundColor: "rgba(238,232,220,0.2)" }, { scaleY: 1, backgroundColor: "#ff4d2e", duration: 0.4, ease: ease.cine }, cut)
          .fromTo(q(`.${s.onAir}`), { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, cut + 0.1)
          .to(q(`.${s.column}[data-col="0"]`), { opacity: 0.4, duration: 0.5 }, cut + 0.1)
          .fromTo(heads[1], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: ease.soft }, cut + 0.4);
        reveal(services[2], cut + 0.7);
        reveal(services[3], cut + 1.7);
        tl.to({}, { duration: 0.8 });
      });

      // — Parte 2 (mobile): las columnas se apilan; cada pieza entra al llegar.
      mm.add(media.mobile, () => {
        q(`.${s.colHead}, .${s.service}`).forEach((el) =>
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 30 },
            { autoAlpha: 1, y: 0, duration: 0.8, ease: ease.soft, scrollTrigger: { trigger: el, start: "top 85%" } },
          ),
        );
        // Pasar la línea del medio = la campaña sale al aire.
        const onAir = q(`.${s.onAir}`)[0];
        gsap.set(onAir, { autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: q(`.${s.divider}`)[0],
          start: "top 60%",
          end: "max",
          onToggle: (self) => {
            status(self.isActive);
            gsap.to(onAir, { autoAlpha: self.isActive ? 1 : 0, duration: 0.4 });
          },
        });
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

      {/* Parte 2: dos columnas, antes y durante */}
      <div className={s.board}>
        {columns.map((col, c) => (
          <div key={col.id} className={s.column} data-col={c}>
            <header className={s.colHead}>
              <span className="eyebrow">
                Columna {c + 1} · {col.label}
              </span>
              <h3 className={`display ${s.colTitle}`}>{col.title}</h3>
            </header>
            {col.items.map((item) => (
              <article key={item.word} className={s.service}>
                <figure className={s.thumb}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.images[0]} alt="" loading="lazy" decoding="async" />
                </figure>
                <div>
                  <p className={`display ${s.word}`}>
                    <span>
                      <span className={s.num}>{String(item.n).padStart(2, "0")}</span> {item.word}
                    </span>
                  </p>
                  <div className={s.text}>
                    <h4 className={`serif ${s.title}`}>{item.title}</h4>
                    {item.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}

        <div className={s.divider} aria-hidden>
          <span className={s.rule} />
          <span className={`eyebrow ${s.onAir}`}>
            <i /> Al aire
          </span>
        </div>

        <span className={s.flash} aria-hidden />
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { setScene } from "@/animation/sceneStore";
import { requestRefresh } from "@/animation/refresh";
import { home, liveStatus } from "@/content/indigo";
import { Media } from "@/components/ui/Media";
import s from "./Opening.module.css";

/** Hacia dónde "pasa" cada medio cuando la cámara avanza (unidades de medio viewport). */
const FLIGHT = [
  [-1, -0.62],
  [1, -0.42],
  [-0.86, 0.74],
  [0.92, 0.82],
  [-1.15, 0.05],
  [0.18, -1.05],
  [1.15, 0.16],
] as const;

/**
 * ACTOS 0 + 1 — Apertura y órbita de medios. Una sola toma continua:
 * INDIGO (máscara de campañas) → la cámara entra por la O → la imagen se vuelve
 * un medio más → los medios pasan en profundidad → el equipo, 20 años.
 */
export function Opening() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const word = q(`.${s.word}`)[0] as HTMLElement;
      const letterO = q(`.${s.o}`)[0] as HTMLElement;
      const wordmark = document.getElementById("nav-wordmark");

      // Punto de entrada: el trazo izquierdo de la O (no su hueco, que es vacío).
      const originOfO = () =>
        `${letterO.offsetLeft + letterO.offsetWidth * 0.11}px ${letterO.offsetTop + letterO.offsetHeight * 0.5}px`;

      const mm = gsap.matchMedia();

      mm.add({ desktop: media.desktop, mobile: media.mobile }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };

        // Llegada (no depende del scroll): el nombre se revela desde su base.
        gsap
          .timeline({ defaults: { ease: ease.inertia } })
          .fromTo(word, { clipPath: "inset(0 0 100% 0)", yPercent: 18 }, { clipPath: "inset(0 0 0% 0)", yPercent: 0, duration: 1.8 })
          .fromTo(q(`.${s.headline} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.5)
          // Hijos, no contenedores: el scroll anima los contenedores y no deben pisarse.
          .fromTo(q(`.${s.top} > span, .${s.hint} > span`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0.9);

        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: desktop ? "+=650%" : "+=520%",
            pin: q(`.${s.stage}`)[0],
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              setScene({ chapter: "home", status: self.progress < 0.32 ? liveStatus.opening : liveStatus.orbit }),
          },
        });

        // — ENTRAR: la cámara atraviesa la O.
        // La foto ya está abajo (capa propia); lo único que crece es la cortina con
        // letras blancas. force3D: false → transform 2D repintado nítido en cada frame,
        // en vez de una capa GPU gigante que se pixela o se re-rasteriza a los saltos.
        tl.fromTo(
          [q(`.${s.headline}`), q(`.${s.top}`), q(`.${s.hint}`)],
          { autoAlpha: 1, y: 0 },
          { autoAlpha: 0, y: -50, duration: 0.6, immediateRender: false },
          0,
        )
          .to(word, { scale: desktop ? 70 : 55, transformOrigin: originOfO, duration: 3, ease: "power3.in", force3D: false }, 0)
          .fromTo(q(`.${s.entry} img`), { scale: 1.35 }, { scale: 1, duration: 3.2, ease: ease.soft }, 1.2)
          // Adentro de las letras la foto es índigo; al entrar recupera su color.
          .fromTo(q(`.${s.tint}`), { opacity: 1 }, { opacity: 0, duration: 1.4, ease: ease.soft }, 1.2)
          // La cortina se disuelve (no corta): tapa cualquier resto de letra en los bordes.
          .to(q(`.${s.wordWrap}`), { autoAlpha: 0, duration: 0.5 }, 2.3)
          .to(wordmark, { autoAlpha: 1, duration: 0.6 }, 2.8);

        // — La imagen que llenaba todo se achica: era sólo un medio más.
        tl.fromTo(
          q(`.${s.entry}`),
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: desktop ? "inset(27% 35% 27% 35%)" : "inset(31% 12% 31% 12%)", duration: 1.2, ease: ease.cine },
          3.3,
        ).fromTo(q(`.${s.entryLabel}`), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 4.1);

        // — ÓRBITA: la cámara avanza y los medios pasan a su alrededor, por delante y por detrás.
        const flightStart = 4.6;
        tl.to(q(`.${s.entry}`), { scale: 2.6, autoAlpha: 0, duration: 1.6, ease: "power2.in" }, flightStart);

        q(`.${s.frame}`).forEach((frame, i) => {
          const [dx, dy] = FLIGHT[i % FLIGHT.length];
          const reach = desktop ? 0.62 : 0.5;
          const at = flightStart + 0.3 + i * 0.46;
          tl.fromTo(
            frame,
            { xPercent: -50, yPercent: -50, x: () => dx * innerWidth * 0.12, y: () => dy * innerHeight * 0.12, scale: 0.32 },
            { x: () => dx * innerWidth * reach, y: () => dy * innerHeight * reach, scale: 1.9, duration: 2.6, ease: "power2.in" },
            at,
          )
            .fromTo(frame, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, at)
            .to(frame, { autoAlpha: 0, duration: 0.4 }, at + 2.2);
        });

        // El slot: las cuatro palabras que resumen el oficio, una a la vez.
        const slot = q(`.${s.slotInner}`)[0];
        tl.fromTo(q(`.${s.slot}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, flightStart + 0.2);
        tl.fromTo(slot, { yPercent: 25 }, { yPercent: 0, duration: 0.6, ease: ease.cine }, flightStart + 0.2);
        home.pillars.slice(1).forEach((_, k) => {
          tl.to(slot, { yPercent: -25 * (k + 1), duration: 0.6, ease: ease.cine }, flightStart + 1.3 + k * 1.1);
        });
        tl.to(q(`.${s.slot}`), { autoAlpha: 0, duration: 0.4 }, flightStart + 4.4);

        // — El equipo y los años: lo que sostiene todo lo anterior.
        const counter = { v: 0 };
        const num = q(`.${s.years}`)[0];
        tl.fromTo(q(`.${s.statement}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 9.9)
          .fromTo(q(`.${s.statement} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.8, stagger: 0.2, ease: ease.soft }, 9.9)
          .to(counter, { v: home.years, duration: 1.4, ease: ease.soft, onUpdate: () => (num.textContent = String(Math.round(counter.v))) }, 10.2)
          .fromTo(q(`.${s.yearsBlock}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 10.2)
          .to({}, { duration: 0.8 });
      });

      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className={s.scene} data-chapter="home">
      <div className={s.stage}>
        <div className={`eyebrow ${s.top}`}>
          <span>Agencia de medios</span>
          <span>
            {home.years} {home.yearsLabel}
          </span>
        </div>

        <h1 className={s.wordWrap}>
          <span className="sr-only">Indigo. {home.headline}</span>
          <span
            className={`display ${s.word}`}
            style={{ "--fill": `url(${home.entry.src})` } as React.CSSProperties}
            aria-hidden
          >
            Indig<span className={s.o}>o</span>
          </span>
        </h1>

        <p className={`serif ${s.headline}`} aria-hidden>
          <span className="line">
            <span>{home.headline}</span>
          </span>
        </p>

        <div className={s.entry}>
          <Media src={home.entry.src} alt={home.entry.alt} tone="raw" eager className={s.entryMedia} />
          <span className={s.tint} aria-hidden />
          <span className={`eyebrow ${s.entryLabel}`}>
            <i aria-hidden /> {home.entry.kind}
          </span>
        </div>

        <div className={s.orbit}>
          {home.orbit.map((m, i) => (
            <Media key={m.kind} src={m.src} alt={m.alt} label={m.kind} className={`${s.frame} ${s[`f${i}`]}`} />
          ))}
        </div>

        <p className={`serif ${s.slot}`}>
          <span className={s.slotInner}>
            {home.pillars.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </span>
        </p>

        <div className={s.statement}>
          <p className="display">
            {home.statement.map((l) => (
              <span className="line" key={l}>
                <span>{l}</span>
              </span>
            ))}
          </p>
          <p className={s.yearsBlock}>
            <span className={`display ${s.years}`}>{home.years}</span>
            <span className="eyebrow">{home.yearsLabel}</span>
          </p>
        </div>

        <span className={`eyebrow ${s.hint}`}>
          
        </span>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { medios, stages } from "@/content/campaign";
import shared from "../shared.module.css";
import s from "./AlAire.module.css";

const STAGE = stages.findIndex((st) => st.id === "medios");
/** Orden de encendido: desde el centro hacia afuera, como una sala de control. */
const POWER_ORDER = [4, 1, 3, 5, 7, 0, 2, 6, 8];

/**
 * ETAPA 04 · MEDIOS — Al aire.
 * El corte: la mesa de trabajo se apaga y se encienden todas las pantallas.
 * La campaña ya no está en papel: está sucediendo en todos los medios a la vez.
 */
export function AlAire() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=240%", pin: q(`.${shared.stage}`)[0], scrub: 1 },
        });

        const screens = q(`.${s.screen}`);
        tl.fromTo(q(`.${s.flash}`), { opacity: 0.9 }, { opacity: 0, duration: 0.25 }, 0);

        // Encendido tipo tubo: una línea que se abre en imagen.
        POWER_ORDER.forEach((idx, k) => {
          tl.fromTo(
            screens[idx],
            { scaleY: 0.02, scaleX: 0.6, autoAlpha: 0 },
            { scaleY: 1, scaleX: 1, autoAlpha: 1, duration: 0.3, ease: ease.soft },
            0.15 + k * 0.13,
          );
        });

        tl.fromTo(q(`.${s.cue}`), { scale: 0.85, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: ease.soft }, 0.5)
          // La programación cambia: cada pantalla pasa a otra pieza.
          .fromTo(q(`.${s.screen} img:last-of-type`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, stagger: { each: 0.1, from: "random" } }, 1.8)
          // La cámara se acerca a la sala.
          .to(q(`.${s.wall}`), { scale: 1.1, duration: 1.8, ease: ease.soft }, 1.6)
          .to({}, { duration: 0.4 });
      });

      trackStage(root.current!, STAGE, stages[STAGE].days, true);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="medios" ref={root} className={`${shared.scene} ${shared.night}`}>
      <div className={shared.stage}>
        <div className={s.wall}>
          {medios.screens.map((sc) => (
            <figure key={sc.label} className={s.screen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.a} alt="" loading="lazy" decoding="async" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.b} alt="" loading="lazy" decoding="async" />
              <figcaption className={shared.mono}>
                <i aria-hidden /> {sc.label}
              </figcaption>
            </figure>
          ))}
        </div>

        <h2 className={`display ${s.cue}`}>
          <span className={s.cueDot} aria-hidden />
          {medios.cue}
        </h2>

        <span className={s.flash} aria-hidden />
      </div>
    </section>
  );
}

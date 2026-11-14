"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { indigo, liveStatus } from "@/content/indigo";
import s from "./Credits.module.css";

/**
 * El equipo, como en la Demo 2: no títulos gigantes ni cards, sino fotos pegadas
 * sobre la mesa de trabajo, firmadas por cada una. La que tiene versión en
 * blanco y negro pasa a color al pasar el mouse o tocarla.
 */
export function Credits() {
  const root = useRef<HTMLElement>(null);
  /** Fotos que alguien tocó: quedan en color hasta que las vuelva a tocar. */
  const [inColor, setInColor] = useState<Set<string>>(() => new Set());
  const toggle = (name: string) =>
    setInColor((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.inertia },
          scrollTrigger: { trigger: root.current, start: "top 65%", toggleActions: "play none none none" },
        });
        tl.fromTo(q(`.${s.promise} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0);
        q(`.${s.member}`).forEach((el, i) => {
          tl.fromTo(
            el,
            { autoAlpha: 0, y: 60, rotate: (i - 1) * 7 },
            { autoAlpha: 1, y: 0, rotate: (i - 1) * 2.5, duration: 1 },
            0.35 + i * 0.18,
          );
        });
      });

      trackScene(root.current!, { chapter: "indigo", status: liveStatus.team });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={s.scene}>
      <div className={s.head}>
        <p className={`eyebrow ${s.kicker}`}>El equipo</p>
        <p className={`display ${s.promise}`}>
          {indigo.closing.map((l) => (
            <span className="line" key={l}>
              <span>{l}</span>
            </span>
          ))}
        </p>
      </div>

      <ul className={s.members}>
        {indigo.team.map((m) => {
          const name = m.name;
          const bw = "bw" in m ? m.bw : undefined;
          const color = inColor.has(name);
          return (
            <li key={name} className={s.member} data-cursor={`Hola, ${name.split(" ")[0]}`}>
              {bw ? (
                <button
                  type="button"
                  className={`${s.photo} ${s.toggle} ${color ? s.isColor : ""}`}
                  aria-pressed={color}
                  aria-label={`Ver a ${name} en color`}
                  onClick={() => toggle(name)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bw} alt={`Retrato de ${name}`} loading="lazy" decoding="async" draggable={false} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.color} alt="" aria-hidden className={s.color} loading="lazy" decoding="async" draggable={false} />
                </button>
              ) : (
                <figure className={s.photo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.color} alt={`Retrato de ${name}`} loading="lazy" decoding="async" draggable={false} />
                </figure>
              )}
              <p className={`serif ${s.name}`}>— {name}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

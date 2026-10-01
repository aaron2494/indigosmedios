"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { indigo, liveStatus } from "@/content/indigo";
import s from "./Credits.module.css";

/**
 * El equipo, como en la Demo 2: no títulos gigantes ni cards, sino fotos pegadas
 * sobre la mesa de trabajo, firmadas por cada una.
 */
export function Credits() {
  const root = useRef<HTMLElement>(null);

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
        {indigo.team.map((m) => (
          <li key={m.name} className={s.member} data-cursor={`Hola, ${m.name.split(" ")[0]}`}>
            <figure className={s.photo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt={`Retrato de ${m.name}`} loading="lazy" decoding="async" />
            </figure>
            <p className={`serif ${s.name}`}>— {m.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

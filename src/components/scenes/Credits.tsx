"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { indigo, liveStatus } from "@/content/indigo";
import s from "./Credits.module.css";

/**
 * El equipo como títulos de crédito, no como cards.
 * Desktop: el retrato aparece siguiendo al cursor, con inercia, y los demás nombres se apagan.
 * Mobile: cada nombre revela su retrato al entrar en pantalla.
 */
export function Credits() {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        // La promesa del equipo se escribe al entrar: es el puente entre los verbos y las personas.
        gsap.fromTo(
          q(`.${s.promise} .line > span`),
          { yPercent: 110, y: 0 },
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.14,
            ease: ease.inertia,
            scrollTrigger: { trigger: q(`.${s.promise}`)[0], start: "top 85%", toggleActions: "play none none reverse" },
          },
        );

        // Los nombres entran desde lados alternos, como créditos que se cruzan.
        q(`.${s.row}`).forEach((row, i) => {
          gsap.fromTo(
            row.querySelector(`.${s.name}`),
            { xPercent: i % 2 ? 10 : -10 },
            {
              xPercent: 0,
              ease: ease.soft,
              scrollTrigger: { trigger: row, start: "top bottom", end: "top 65%", scrub: 1 },
            },
          );
        });
      });

      mm.add(media.mobile, () => {
        q(`.${s.inline}`).forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: ease.inertia, scrollTrigger: { trigger: el, start: "top 80%" } },
          );
        });
      });

      trackScene(root.current!, { chapter: "indigo", status: liveStatus.team });
      requestRefresh();
    },
    { scope: root },
  );

  const follow = contextSafe((e: React.PointerEvent) => {
    const el = portrait.current;
    if (!el) return;
    gsap.to(el, { x: e.clientX, y: e.clientY, duration: 0.9, ease: "power3.out", overwrite: "auto" });
  });

  return (
    <section ref={root} className={s.scene} onPointerMove={follow} onPointerLeave={() => setActive(null)}>
      <p className={`display ${s.promise}`}>
        {indigo.closing.map((l) => (
          <span className="line" key={l}>
            <span>{l}</span>
          </span>
        ))}
      </p>

      <p className={`eyebrow ${s.kicker}`}>El equipo</p>

      <ol className={`${s.list} ${active !== null ? s.dimmed : ""}`}>
        {indigo.team.map((m, i) => (
          <li
            key={m.name}
            className={`${s.row} ${active === i ? s.on : ""}`}
            onPointerEnter={() => setActive(i)}
            data-cursor="Hola"
          >
            <span className={`eyebrow ${s.index}`}>0{i + 1}</span>
            <h3 className={`display ${s.name}`}>{m.name}</h3>
            <figure className={s.inline}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt={`Retrato de ${m.name}`} loading="lazy" decoding="async" />
            </figure>
          </li>
        ))}
      </ol>

      <div ref={portrait} className={s.portrait} aria-hidden>
        {indigo.team.map((m, i) => (
          <figure key={m.name} className={`${s.shot} ${active === i ? s.shotOn : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.src} alt="" loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}

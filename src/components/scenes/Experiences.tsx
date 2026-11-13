"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { experiencias, liveStatus } from "@/content/indigo";
import s from "./Experiences.module.css";

const items = experiencias.items;
/** Cada cuánto cambia una pantalla (una por vez, nunca todas juntas). */
const STEP_MS = 900;
/**
 * Orden de cambio: salteado, para que el movimiento recorra toda la pared.
 * Las pantallas con una sola foto no tienen turno: no gastan un paso sin cambio.
 */
const ORDER = [0, 3, 1, 4, 2].filter((i) => items[i].images.length > 1);

/**
 * Sólo se montan la foto anterior (para el fundido), la actual y la siguiente
 * (precargada): una pantalla puede tener muchas fotos sin cargarlas todas.
 */
const around = (n: number, at: number) => [...new Set([(at - 1 + n) % n, at, (at + 1) % n])];

/**
 * ACTO 3 — Marcas que confían en Indigo. Una pared de pantallas encendidas, una por
 * medio: sólo la foto y el formato. Las fotos se mueven y se van turnando solas,
 * sin necesidad de scrollear: las campañas están sucediendo.
 */
export function Experiences() {
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(() => items.map(() => 0));

  // La programación cambia sola, sólo mientras la pared está en pantalla.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    let timer: number | undefined;
    const run = () => {
      timer = window.setInterval(() => {
        const k = ORDER[tick++ % ORDER.length];
        setShown((prev) => prev.map((v, i) => (i === k ? (v + 1) % items[i].images.length : v)));
      }, STEP_MS);
    };
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e.isIntersecting) run();
    });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.inertia },
          scrollTrigger: { trigger: root.current, start: "top 60%", toggleActions: "play none none none" },
        });
        tl.fromTo(q(`.${s.header} > *`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0);
        // Encendido tipo tubo: una línea que se abre en imagen, desde el centro hacia afuera.
        tl.fromTo(
          q(`.${s.screen}`),
          { scaleY: 0.02, scaleX: 0.7, autoAlpha: 0 },
          { scaleY: 1, scaleX: 1, autoAlpha: 1, duration: 0.7, ease: ease.soft, stagger: { each: 0.09, from: "center" } },
          0.2,
        );
        // Mientras se scrollea, la pared flota apenas: está viva, no pegada.
        gsap.fromTo(
          q(`.${s.wall}`),
          { y: 40 },
          { y: -40, ease: ease.linear, scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });

      trackScene(root.current!, { chapter: "experiencias", status: liveStatus.experiences });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="experiencias" ref={root} className={s.scene} data-chapter="experiencias">
      <header className={s.header}>
        <p className={`eyebrow ${s.kicker}`}>03 — Experiencias</p>
        <h2 className={`serif ${s.title}`}>{experiencias.title}</h2>
      </header>

      <ul className={s.wall}>
        {items.map((item, i) => (
          <li key={item.kind} className={s.screen}>
            {around(item.images.length, shown[i]).map((j) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={item.images[j]}
                src={item.images[j]}
                alt={j === shown[i] ? `Campaña en ${item.kind.toLowerCase()}` : ""}
                className={j === shown[i] ? s.on : ""}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            ))}
            <span className={`eyebrow ${s.kind}`}>
              <i aria-hidden /> {item.kind}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

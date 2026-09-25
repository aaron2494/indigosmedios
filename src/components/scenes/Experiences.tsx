"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { experiencias, liveStatus } from "@/content/indigo";
import { Media } from "@/components/ui/Media";
import s from "./Experiences.module.css";

/**
 * ACTO 3 — Montaje. Sólo imágenes, en horizontal: se recorre escala y volumen.
 * La última imagen crece hasta ocupar todo y se convierte en el fondo de Servicios:
 * la transición ES el contenido.
 */
export function Experiences() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const total = experiencias.frames.length;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const track = q(`.${s.track}`)[0] as HTMLElement;
      const final = q(`.${s.final}`)[0] as HTMLElement;
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const travel = () => final.offsetLeft + final.offsetWidth / 2 - innerWidth / 2;
        // El marco final tiene la proporción del viewport: escalarlo lo deja idéntico
        // al fondo de Servicios (mismo encuadre de object-fit: cover).
        const cover = () => Math.max(innerWidth / final.offsetWidth, innerHeight / final.offsetHeight) + 0.002;
        const centerY = () => innerHeight / 2 - (track.offsetTop + final.offsetTop + final.offsetHeight / 2);

        // Pre-roll: mientras la sección sube, las fotos ya vienen corriendo.
        // Las experiencias "arrancan" antes de que la escena se fije.
        // Usa xPercent (no x): así no compite con el timeline fijado al volver para arriba.
        gsap.fromTo(
          track,
          { xPercent: () => ((innerWidth * 0.3) / track.offsetWidth) * 100 },
          {
            xPercent: 0,
            ease: ease.linear,
            immediateRender: true,
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true },
          },
        );

        const move = 6;
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${travel() + innerHeight * 1.3}`,
            pin: q(`.${s.stage}`)[0],
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = Math.min(1, (self.progress * tl.duration()) / move);
              const n = Math.min(total, Math.floor(p * total) + 1);
              if (counter.current) counter.current.textContent = String(n).padStart(2, "0");
            },
          },
        });

        tl.to(track, { x: () => -travel(), duration: move }, 0)
          // Parallax interno: el encuadre viaja más lento que el marco.
          .fromTo(q(`.${s.frame} img`), { xPercent: -7 }, { xPercent: 7, duration: move }, 0)
          .to(q(`.${s.header}`), { autoAlpha: 0, duration: 0.5 }, move - 0.9)
          // Primero se van las otras fotos (en secuencia, sin superponerse)…
          .to(q(`.${s.frame}:not(.${s.final})`), { autoAlpha: 0, y: -40, duration: 0.5, stagger: 0.04, ease: ease.soft }, move - 0.7)
          // …y recién después la última ocupa la pantalla.
          .to(final, { scale: cover, y: centerY, duration: 1.4, ease: ease.cine }, move + 0.1)
          .to(final.querySelector("img"), { xPercent: 0, scale: 1, duration: 1.4, ease: ease.cine }, move + 0.1)
          .to({}, { duration: 0.3 });
      });

      trackScene(root.current!, { chapter: "experiencias", status: liveStatus.experiences });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="experiencias" ref={root} className={s.scene} data-chapter="experiencias">
      <div className={s.stage}>
        <header className={s.header}>
          <p className="eyebrow">03 — Experiencias</p>
          <h2 className={`serif ${s.title}`}>{experiencias.title}</h2>
          <p className={`eyebrow ${s.count}`}>
            <span ref={counter}>01</span> / {String(total).padStart(2, "0")}
          </p>
        </header>

        <div className={s.track} data-cursor="Scroll →">
          {experiencias.frames.map((f) => (
            <Media
              key={f.src}
              src={f.src}
              alt={f.alt}
              tone={f.size === "final" ? "raw" : "duo"}
              className={`${s.frame} ${s[f.size]}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

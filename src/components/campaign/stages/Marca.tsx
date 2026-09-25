"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { marca } from "@/content/campaign";
import { Cutout } from "@/components/campaign/ui/Cutout";
import shared from "../shared.module.css";
import s from "./Marca.module.css";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join(".") + ".";

/**
 * ETAPA 01 · MARCA (b) — Un equipo que está cerca.
 * El equipo aparece trabajando sobre el brief: subraya lo importante, tilda lo que
 * hace y firma notas. Las personas no se presentan con cards: se ven en su letra.
 */
export function Marca() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=320%", pin: q(`.${shared.stage}`)[0], scrub: 1 },
        });

        tl.fromTo(q(`.${s.title} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.7, stagger: 0.15, ease: ease.soft }, 0)
          .fromTo(q(`.${s.philosophy}`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.soft }, 0.4);

        // Subrayados con marcador: lo que el equipo retiene de la marca.
        tl.fromTo(q(`.${s.hl} i`), { scaleX: 0 }, { scaleX: 1, duration: 0.35, stagger: 0.35, ease: ease.soft }, 1);

        // Checklist: el trabajo, tildado.
        tl.fromTo(q(`.${s.noFormula}`), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 2.4);
        q(`.${s.item}`).forEach((item, i) => {
          const at = 2.8 + i * 0.3;
          tl.fromTo(item.querySelector("[data-check]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25 }, at).to(
            item,
            // Color literal: GSAP no interpola hacia var(--…).
            { color: "#3a2ee0", duration: 0.2 },
            at + 0.1,
          );
        });

        // Notas firmadas: aparecen sobre la mesa.
        q(`.${s.note}`).forEach((note, i) => {
          tl.fromTo(
            note,
            { autoAlpha: 0, y: 60, rotate: (i - 1) * 6 },
            { autoAlpha: 1, y: 0, rotate: (i - 1) * 2.5, duration: 0.5, ease: ease.soft },
            4.1 + i * 0.25,
          );
        });
        tl.to({}, { duration: 0.6 });
      });

      trackStage(root.current!, 0, [4, 7]);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="indigo" ref={root} className={shared.scene}>
      <div className={shared.stage}>
        <div className={s.layout}>
          <div className={`${shared.sheet} ${s.doc}`}>
            <p className={shared.kicker}>{marca.kicker}</p>
            <h2 className={`display ${s.title}`}>
              {marca.title.map((l) => (
                <span className="line" key={l}>
                  <span>{l}</span>
                </span>
              ))}
            </h2>
            <p className={`serif ${s.philosophy}`}>
              {marca.philosophy.split(" ").map((w, i) =>
                marca.highlights.includes(w) ? (
                  <span key={i} className={s.hl}>
                    <i aria-hidden />
                    {w}{" "}
                  </span>
                ) : (
                  <span key={i}>{w} </span>
                ),
              )}
            </p>
          </div>

          <div className={s.checklist}>
            <p className={`serif ${s.noFormula}`}>{marca.noFormula}</p>
            <ul>
              {marca.checklist.map((c) => (
                <li key={c} className={`display ${s.item}`}>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <rect x="2" y="2" width="20" height="20" />
                    <path data-check d="M6 12.5 L10.5 17 L18.5 7" pathLength={1} />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.notes}>
          {marca.notes.map((n) => (
            <figure key={n.member.name} className={s.note} data-cursor={n.member.name.split(" ")[0]}>
              <Cutout src={n.member.src} alt={`Retrato de ${n.member.name}`} className={s.portrait} />
              <blockquote className="serif">{n.text}</blockquote>
              <figcaption className={shared.mono}>
                — {initials(n.member.name)} <span className={s.fullName}>{n.member.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

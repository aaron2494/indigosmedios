"use client";

import { useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { contacto, home, liveStatus } from "@/content/indigo";
import { useClock } from "@/hooks/useClock";
import { MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import s from "./Closing.module.css";

/** Desde dónde vuelve cada campaña hacia la O (fracciones del viewport). */
const ORIGINS = [
  [-0.42, -0.34],
  [0.38, -0.4],
  [-0.46, 0.3],
  [0.44, 0.28],
  [0.02, 0.46],
] as const;

/**
 * ACTO 5 — El mundo vuelve a la O.
 * Rima con la apertura: allá entramos por la letra, acá todo regresa a ella.
 * Y del otro lado queda lo único que importa: una persona que responde.
 */
export function Closing() {
  const root = useRef<HTMLElement>(null);
  const time = useClock(contacto.timeZone);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: ease.linear },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=180%",
            pin: q(`.${s.stage}`)[0],
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        q(`.${s.shard}`).forEach((el, i) => {
          const [ox, oy] = ORIGINS[i % ORIGINS.length];
          tl.fromTo(
            el,
            { xPercent: -50, yPercent: -50, x: () => ox * innerWidth, y: () => oy * innerHeight, scale: 1, rotate: ox * 10 },
            { x: 0, y: 0, scale: 0.06, rotate: 0, duration: 1.6, ease: "power3.in" },
            i * 0.08,
          ).to(el, { autoAlpha: 0, duration: 0.2 }, 1.55 + i * 0.08);
        });

        tl.fromTo(q(`.${s.ring}`), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, ease: ease.inertia }, 1.5)
          .fromTo(q(`.${s.question} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.8, stagger: 0.15, ease: ease.soft }, 1.8)
          .fromTo(q(`.${s.channels} > *`), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: ease.soft }, 2.2)
          .fromTo(q(`.${s.footer}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 2.6)
          .to({}, { duration: 0.6 });
      });

      trackScene(root.current!, { chapter: "contacto", status: liveStatus.contact }, { start: "top 40%", end: "bottom bottom" });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="contacto" ref={root} className={s.scene} data-chapter="contacto">
      <div className={s.stage}>
        <div className={s.shards} aria-hidden>
          {contacto.gather.map((src) => (
            <figure key={src} className={s.shard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>

        <span className={s.ring} aria-hidden />

        <div className={s.content}>
          <h2 className={`serif ${s.question}`}>
            {contacto.question.map((l) => (
              <span className="line" key={l}>
                <span>{l}</span>
              </span>
            ))}
          </h2>

          <div className={s.channels}>
            <a className={s.channel} href={contacto.whatsapp.href} target="_blank" rel="noopener noreferrer" data-cursor="Escribir">
              <WhatsAppIcon className={s.icon} />
              <span className={s.channelText}>
                <span className="display">{contacto.whatsapp.label}</span>
                <span className={s.detail}>{contacto.whatsapp.display}</span>
              </span>
              <span className={s.arrow} aria-hidden>
                →
              </span>
            </a>
            <a className={s.channel} href={contacto.mail.href} data-cursor="Escribir">
              <MailIcon className={s.icon} />
              <span className={s.channelText}>
                <span className="display">{contacto.mail.label}</span>
                <span className={s.detail}>{contacto.mail.display}</span>
              </span>
              <span className={s.arrow} aria-hidden>
                →
              </span>
            </a>
          </div>
        </div>

        <footer className={`eyebrow ${s.footer}`}>
          <span>Indigo — {home.years} {home.yearsLabel}</span>
          <span>
            {contacto.city}
            {time ? ` · ${time}` : ""}
          </span>
        </footer>
      </div>
    </section>
  );
}

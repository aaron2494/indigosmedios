"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackScene } from "@/animation/track";
import { requestRefresh } from "@/animation/refresh";
import { contacto, home, liveStatus } from "@/content/indigo";
import { useClock } from "@/hooks/useClock";
import { MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import s from "./Closing.module.css";

/**
 * ACTO 5 — Contacto. La O de la apertura vuelve como un anillo violeta y,
 * adentro, lo único que importa: una persona que responde.
 */
export function Closing() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const time = useClock(contacto.timeZone);

  // El anillo se mide con lo que contiene: su diámetro es la diagonal del contenido,
  // así ningún botón lo corta, sea cual sea el ancho de pantalla.
  useEffect(() => {
    const el = content.current!;
    const ro = new ResizeObserver(() => {
      const d = Math.hypot(el.offsetWidth, el.offsetHeight) + 64;
      el.style.setProperty("--ring", `${Math.round(d)}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        gsap
          .timeline({
            defaults: { ease: ease.inertia },
            scrollTrigger: { trigger: root.current, start: "top 55%", toggleActions: "play none none none" },
          })
          .fromTo(q(`.${s.ring}`), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.6 }, 0)
          .fromTo(q(`.${s.question} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.2)
          .fromTo(q(`.${s.channels} > *`), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.6)
          .fromTo(q(`.${s.footer}`), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1);
      });

      trackScene(root.current!, { chapter: "contacto", status: liveStatus.contact }, { start: "top 50%", end: "bottom bottom" });
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="contacto" ref={root} className={s.scene} data-chapter="contacto">
      <div ref={content} className={s.content}>
        <span className={s.ring} aria-hidden />

        <h2 className={`serif ${s.question}`}>
          {contacto.question.map((l) => (
            <span className="line" key={l}>
              <span>{l}</span>
            </span>
          ))}
        </h2>

        <div className={s.channels}>
          <a
            className={`${s.channel} ${s.primary}`}
            href={contacto.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Escribir"
          >
            <WhatsAppIcon className={s.icon} />
            <span className={s.channelText}>
              <span className="display">{contacto.whatsapp.label}</span>
              <span className={s.detail}>{contacto.whatsapp.display}</span>
            </span>
            <span className={s.arrow} aria-hidden>
              →
            </span>
          </a>
          {contacto.mails.map((m) => (
            <a key={m.href} className={s.channel} href={m.href} data-cursor="Escribir">
              <MailIcon className={s.icon} />
              <span className={s.channelText}>
                <span className="display">{m.name}</span>
                <span className={s.detail}>{m.display}</span>
              </span>
              <span className={s.arrow} aria-hidden>
                →
              </span>
            </a>
          ))}
        </div>

        <footer className={`eyebrow ${s.footer}`}>
          Indigo — {home.years} {home.yearsLabel} · {contacto.city}
          {time ? ` · ${time}` : ""}
        </footer>
      </div>
    </section>
  );
}

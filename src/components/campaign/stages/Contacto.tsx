"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, ease, media } from "@/animation/gsap";
import { trackStage } from "@/animation/campaignStore";
import { requestRefresh } from "@/animation/refresh";
import { cierre, stages } from "@/content/campaign";
import { MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import shared from "../shared.module.css";
import s from "./Contacto.module.css";

const STAGE = stages.findIndex((st) => st.id === "contacto");

/**
 * CIERRE — Tu campaña empieza acá.
 * El hilo baja hasta un punto que late: el contador vuelve al Día 001.
 * La próxima campaña es la del visitante.
 */
export function Contacto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(media.motion, () => {
        gsap
          .timeline({
            defaults: { ease: ease.inertia },
            scrollTrigger: { trigger: root.current, start: "top 60%", toggleActions: "play none none reverse" },
          })
          .fromTo(q(`.${s.thread}`), { scaleY: 0 }, { scaleY: 1, duration: 1.2 })
          .fromTo(q(`.${s.pulse}`), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6 }, 0.9)
          .fromTo(q(`.${s.headline} .line > span`), { yPercent: 110, y: 0 }, { yPercent: 0, duration: 1.2, stagger: 0.1 }, 0.3)
          .fromTo(q(`.${s.channels} > *`), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.8);
      });

      trackStage(root.current!, STAGE, stages[STAGE].days);
      requestRefresh();
    },
    { scope: root },
  );

  return (
    <section id="contacto" ref={root} className={`${shared.scene} ${s.scene}`}>
      <span className={s.thread} aria-hidden />
      <span className={s.pulse} aria-hidden />

      <p className={shared.kicker}>Día 001 · Tu campaña</p>
      <h2 className={`serif ${s.headline}`}>
        <span className="line">
          <span>{cierre.line}</span>
        </span>
      </h2>

      <div className={s.channels}>
        <a className={s.whatsapp} href={cierre.whatsapp.href} target="_blank" rel="noopener noreferrer" data-cursor="Escribir">
          <WhatsAppIcon className={s.icon} />
          <span>
            <span className={`display ${s.channelName}`}>{cierre.whatsapp.label}</span>
            <span className={shared.mono}>{cierre.whatsapp.display}</span>
          </span>
        </a>
        <a className={s.mail} href={cierre.mail.href} data-cursor="Escribir">
          <MailIcon className={s.iconSmall} />
          {cierre.mail.display}
        </a>
      </div>

      <footer className={`${shared.mono} ${s.footer}`}>
        <span>{cierre.footer}</span>
        <Link href="/" data-cursor="Demo 1">
          Ver demo 1 — El medio está en movimiento →
        </Link>
      </footer>
    </section>
  );
}

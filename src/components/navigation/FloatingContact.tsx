"use client";

import { useEffect, useRef, useState } from "react";
import { useScene } from "@/animation/sceneStore";
import { contacto } from "@/content/indigo";
import s from "./FloatingContact.module.css";

/**
 * Llamado a la acción siempre a mano. Aparece después de la entrada por la O
 * (no ensucia la apertura) y se retira en Contacto, donde el CTA ya está en pantalla.
 * Un click abre WhatsApp / Mail sin cruzar las escenas fijadas.
 */
export function FloatingContact() {
  const { chapter } = useScene();
  const [passedEntry, setPassedEntry] = useState(false);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setPassedEntry(window.scrollY > window.innerHeight * 1.4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = passedEntry && chapter !== "contacto";
  const expanded = open && visible;

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [expanded]);

  return (
    <div ref={root} className={`${s.root} ${visible ? s.visible : ""}`} inert={!visible}>
      {/* Panel y píldora por separado: la píldora se mezcla (difference), el panel es sólido. */}
      <div id="floating-contact-panel" className={`${s.panel} ${expanded ? s.panelOpen : ""}`} inert={!expanded}>
        {[contacto.whatsapp, contacto.mail].map((c) => (
          <a
            key={c.label}
            className={s.channel}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            <span className="eyebrow">{c.label}</span>
            <span className={s.value}>{c.display}</span>
          </a>
        ))}
      </div>

      <div className={s.pillWrap}>
        <button
          className={`eyebrow ${s.pill}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={expanded}
          aria-controls="floating-contact-panel"
        >
          <span className={s.dot} aria-hidden />
          {expanded ? "Cerrar" : "Hablemos"}
          <span aria-hidden>{expanded ? "×" : "→"}</span>
        </button>
      </div>
    </div>
  );
}

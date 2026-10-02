"use client";

import { useScene } from "@/animation/sceneStore";
import { contacto } from "@/content/indigo";
import { WhatsAppIcon } from "@/components/ui/icons";
import s from "./FloatingContact.module.css";

/**
 * Acceso directo a WhatsApp, a mano en toda la web: un toque y se abre el chat.
 * Se retira en Contacto, donde WhatsApp y los mails ya están en pantalla.
 */
export function FloatingContact() {
  const { chapter } = useScene();
  const hidden = chapter === "contacto";
  return (
    <a
      className={`${s.root} ${hidden ? s.hidden : ""}`}
      inert={hidden}
      href={contacto.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribinos por WhatsApp al ${contacto.whatsapp.display}`}
      data-cursor="WhatsApp"
    >
      <WhatsAppIcon className={s.icon} />
      <span className={`eyebrow ${s.label}`}>Escribinos</span>
    </a>
  );
}

import { contacto } from "@/content/indigo";
import { WhatsAppIcon } from "@/components/ui/icons";
import s from "./FloatingContact.module.css";

/** Acceso directo a WhatsApp, siempre a mano: un toque y se abre el chat. */
export function FloatingContact() {
  return (
    <a
      className={s.root}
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

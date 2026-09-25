import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import s from "./campana.module.css";

/** La mono es la voz del "proceso": días, etapas, registros. Sólo la usa esta demo. */
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INDIGO — La campaña",
  description: "Cómo nace y evoluciona una campaña: marca, estrategia, negociación, medios, acción, seguimiento y resultado.",
};

export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${mono.variable} ${s.campaign}`}>{children}</div>;
}

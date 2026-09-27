import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import s from "./mundo.module.css";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INDIGO — Al aire",
  description: "El día de Indigo, en vivo desde Buenos Aires: medios pensados para tu marca.",
};

export default function IndexLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${mono.variable} ${s.mundo}`}>{children}</div>;
}

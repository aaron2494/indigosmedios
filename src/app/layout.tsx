import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif, Newsreader } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/** Itálica de la home: cursiva, pero más calma que la Instrument. */
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: "INDIGO — Pensamos medios para tu marca",
  description:
    "Estrategia. Medios. Negociación. Seguimiento. Todo lo que una campaña necesita para funcionar, en un mismo equipo. 20 años en el mercado.",
};

export const viewport: Viewport = {
  themeColor: "#0a0920",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${archivo.variable} ${instrument.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}

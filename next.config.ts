import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // El indicador de dev tapa el estado vivo (abajo a la izquierda).
  devIndicators: false,
  // Hay un package-lock en el home del usuario: fijamos la raíz del proyecto.
  turbopack: { root: path.resolve(".") },
  // La web anterior tenía una página por sección y Google todavía las indexa.
  // La nueva es de una sola página: mandamos cada ruta vieja a su sección (301).
  async redirects() {
    const viejas: [string, string][] = [
      ["perfil", "/#indigo"],
      ["servicios", "/#servicios"],
      ["casos", "/#experiencias"],
      ["experiencia", "/#experiencias"],
      ["experiencias", "/#experiencias"],
      ["contacto", "/#contacto"],
    ];
    // Cada letra como [aA] para aceptar mayúsculas (path-to-regexp no tiene flag "i").
    const sinImportarCaso = (s: string) =>
      [...s].map((c) => `[${c}${c.toUpperCase()}]`).join("");
    return viejas.map(([ruta, destino]) => ({
      // También la extensión .html, por si la web vieja la usaba.
      source: `/:ruta(${sinImportarCaso(ruta)}(?:\\.html)?)`,
      destination: destino,
      permanent: true,
    }));
  },
};

export default nextConfig;

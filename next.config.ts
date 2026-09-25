import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // El indicador de dev tapa el estado vivo (abajo a la izquierda).
  devIndicators: false,
  // Hay un package-lock en el home del usuario: fijamos la raíz del proyecto.
  turbopack: { root: path.resolve(".") },
};

export default nextConfig;

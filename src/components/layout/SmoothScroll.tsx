"use client";

import { createContext, use, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/animation/gsap";
import { requestRefresh } from "@/animation/refresh";

const LenisContext = createContext<Lenis | null>(null);

/** Scroll con inercia, sincronizado con el reloj de GSAP (un solo ticker para todo). */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let instance: Lenis | null = null;
    const raf = (time: number) => instance?.raf(time * 1000);

    if (!reduced) {
      instance = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
    }

    // Fuentes e imágenes cambian métricas: recalcular pins cuando terminan de cargar.
    document.fonts?.ready.then(requestRefresh);
    window.addEventListener("load", requestRefresh);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("load", requestRefresh);
      instance?.destroy();
    };
  }, []);

  return <LenisContext value={lenis}>{children}</LenisContext>;
}

/** Viajar a un capítulo. Con Lenis es un travelling; sin Lenis, scroll nativo. */
export function useScrollTo() {
  const lenis = use(LenisContext);
  return (target: string) => {
    if (lenis) lenis.scrollTo(target, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  };
}

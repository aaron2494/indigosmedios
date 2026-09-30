import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SceneNav } from "@/components/navigation/SceneNav";
import { LiveStatus } from "@/components/navigation/LiveStatus";
import { FloatingContact } from "@/components/navigation/FloatingContact";
import { Cursor } from "@/components/ui/Cursor";
import { Opening } from "@/components/scenes/Opening";
import { Team } from "@/components/scenes/Team";
import { Credits } from "@/components/scenes/Credits";
import { Experiences } from "@/components/scenes/Experiences";
import { Services } from "@/components/scenes/Services";
import { Closing } from "@/components/scenes/Closing";

/**
 * DEMO 1 — "El medio está en movimiento".
 * No es una pila de secciones: es una sola toma dividida en actos.
 * El orden importa: cada escena crea sus ScrollTriggers en orden de documento.
 */
export default function Page() {
  return (
    <SmoothScroll>
      <SceneNav />
      <main>
        <Opening />
        <Team />
        <Credits />
        <Experiences />
        <Services />
        <Closing />
      </main>
      <LiveStatus />
      <FloatingContact />
      <Cursor />
    </SmoothScroll>
  );
}

import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SiteNav } from "@/components/navigation/SiteNav";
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
 * La web de Indigo (base: Demo 1 — "El medio está en movimiento", con la navegación
 * y las Experiencias de la Demo 2).
 * El orden importa: cada escena crea sus ScrollTriggers en orden de documento.
 */
export default function Page() {
  return (
    <SmoothScroll>
      <div className="site">
        <SiteNav />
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
      </div>
    </SmoothScroll>
  );
}

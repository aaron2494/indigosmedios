import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Thread } from "@/components/campaign/navigation/Thread";
import { Brief } from "@/components/campaign/stages/Brief";
import { Marca } from "@/components/campaign/stages/Marca";
import { Plan } from "@/components/campaign/stages/Plan";
import { Estrategia } from "@/components/campaign/stages/Estrategia";
import { Negociacion } from "@/components/campaign/stages/Negociacion";
import { AlAire } from "@/components/campaign/stages/AlAire";
import { Accion } from "@/components/campaign/stages/Accion";
import { Seguimiento } from "@/components/campaign/stages/Seguimiento";
import { Resultado } from "@/components/campaign/stages/Resultado";
import { Contacto } from "@/components/campaign/stages/Contacto";

/**
 * DEMO 2 — "La campaña".
 * El scroll es el avance de una campaña: del brief al resultado.
 * Cada etapa es un pliego con su propia puesta en página; el hilo las une.
 */
export default function CampaignPage() {
  return (
    <SmoothScroll>
      <Thread />
      <main>
        <Brief />
        <Marca />
        <Plan />
        <Estrategia />
        <Negociacion />
        <AlAire />
        <Accion />
        <Seguimiento />
        <Resultado />
        <Contacto />
      </main>
      <Cursor />
    </SmoothScroll>
  );
}

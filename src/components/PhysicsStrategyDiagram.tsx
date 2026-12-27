import type { PhysicsDiagramSpec } from "@/data/diagrams";
import { MechDiagram } from "@/components/diagrams/MechDiagrams";
import { ThermoWaveDiagram } from "@/components/diagrams/ThermoWaveDiagrams";
import { EmAtomDiagram } from "@/components/diagrams/EmAtomDiagrams";

export function PhysicsStrategyDiagram({ spec }: { spec: PhysicsDiagramSpec }) {
  return (
    <figure className="w-full pt-2 mt-2 border-t border-line space-y-1">
      <svg
        viewBox="0 0 260 155"
        className="w-full max-w-[260px] mx-auto block"
        role="img"
        aria-label={spec.caption}
      >
        {spec.field === "mech" && <MechDiagram variant={spec.variant} />}
        {(spec.field === "thermo" || spec.field === "wave") && (
          <ThermoWaveDiagram field={spec.field} variant={spec.variant} />
        )}
        {(spec.field === "em" || spec.field === "atom") && (
          <EmAtomDiagram field={spec.field} variant={spec.variant} />
        )}
      </svg>
      <figcaption className="text-[10.5px] text-ink-muted text-center">
        {spec.caption}
      </figcaption>
    </figure>
  );
}

import type { QuestionDiagramSpec } from "@/data/questionDiagrams";
import { MechQDiagramA } from "@/components/question-diagrams/MechQDiagramsA";
import { MechQDiagramB } from "@/components/question-diagrams/MechQDiagramsB";
import { ThermoWaveQDiagram } from "@/components/question-diagrams/ThermoWaveQDiagrams";
import { EmAtomQDiagram } from "@/components/question-diagrams/EmAtomQDiagrams";

export function PhysicsQuestionDiagram({ spec }: { spec: QuestionDiagramSpec }) {
  return (
    <figure className="w-full pt-2 mt-2 border-t border-line">
      <svg
        viewBox="0 0 260 140"
        className="w-full max-w-[260px] mx-auto block"
        role="img"
        aria-label={spec.alt}
      >
        {spec.group === "mechA" && <MechQDiagramA variant={spec.variant} />}
        {spec.group === "mechB" && <MechQDiagramB variant={spec.variant} />}
        {spec.group === "thermoWave" && <ThermoWaveQDiagram variant={spec.variant} />}
        {spec.group === "emAtom" && <EmAtomQDiagram variant={spec.variant} />}
      </svg>
    </figure>
  );
}

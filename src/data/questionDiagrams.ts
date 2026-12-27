import type { QuestionDiagramSpec } from "@/components/question-diagrams/shared";
import { MECH_A_Q_MAP } from "@/components/question-diagrams/MechQDiagramsA";
import { MECH_B_Q_MAP } from "@/components/question-diagrams/MechQDiagramsB";
import { THERMO_WAVE_Q_MAP } from "@/components/question-diagrams/ThermoWaveQDiagrams";
import { EM_ATOM_Q_MAP } from "@/components/question-diagrams/EmAtomQDiagrams";

export type { QuestionDiagramSpec };

export const QUESTION_DIAGRAM_MAP: Record<string, QuestionDiagramSpec> = {
  ...MECH_A_Q_MAP,
  ...MECH_B_Q_MAP,
  ...THERMO_WAVE_Q_MAP,
  ...EM_ATOM_Q_MAP,
};

export function getQuestionDiagram(
  problemId: string,
  variantId: string
): QuestionDiagramSpec | null {
  return (
    QUESTION_DIAGRAM_MAP[`${problemId}.${variantId}`] ??
    QUESTION_DIAGRAM_MAP[problemId] ??
    null
  );
}

export const QUESTION_DIAGRAM_COUNT = Object.keys(QUESTION_DIAGRAM_MAP).length;

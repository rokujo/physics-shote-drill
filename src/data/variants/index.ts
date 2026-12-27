import type { Problem, ProblemVariant } from "@/types/physics";
import { MECH_A_VARIANTS } from "./mechAVariants";
import { MECH_B_VARIANTS } from "./mechBVariants";
import { THERMO_VARIANTS } from "./thermoVariants";
import { WAVE_VARIANTS } from "./waveVariants";
import { EM_A_VARIANTS } from "./emAVariants";
import { EM_B_VARIANTS } from "./emBVariants";
import { ATOM_VARIANTS } from "./atomVariants";

export const EXTRA_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  ...MECH_A_VARIANTS,
  ...MECH_B_VARIANTS,
  ...THERMO_VARIANTS,
  ...WAVE_VARIANTS,
  ...EM_A_VARIANTS,
  ...EM_B_VARIANTS,
  ...ATOM_VARIANTS,
};

export function getProblemVariants(problem: Problem): ProblemVariant[] {
  const v1: ProblemVariant = {
    variantId: "v1",
    question: problem.question,
    choices: problem.choices,
    coreExplanation: problem.coreExplanation,
  };
  const extras = EXTRA_VARIANTS[problem.id];
  if (!extras) return [v1];
  return [v1, ...extras];
}

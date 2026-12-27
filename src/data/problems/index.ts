import type { Field, Problem } from "@/types/physics";
import { MECH_A_PROBLEMS } from "./mechA";
import { MECH_B_PROBLEMS } from "./mechB";
import { THERMO_PROBLEMS } from "./thermo";
import { WAVE_PROBLEMS } from "./wave";
import { EM_A_PROBLEMS } from "./emA";
import { EM_B_PROBLEMS } from "./emB";
import { ATOM_PROBLEMS } from "./atom";

export const ALL_PROBLEMS: Problem[] = [
  ...MECH_A_PROBLEMS,
  ...MECH_B_PROBLEMS,
  ...THERMO_PROBLEMS,
  ...WAVE_PROBLEMS,
  ...EM_A_PROBLEMS,
  ...EM_B_PROBLEMS,
  ...ATOM_PROBLEMS,
];

export const PROBLEM_MAP: Record<string, Problem> = ALL_PROBLEMS.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<string, Problem>
);

export const ALL_PROBLEM_IDS: string[] = ALL_PROBLEMS.map((p) => p.id);

export function getProblemsByField(field: Field): Problem[] {
  return ALL_PROBLEMS.filter((p) => p.field === field);
}

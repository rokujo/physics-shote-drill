import type { Choice, Difficulty, Field, Problem, ProblemVariant, ProgressMap } from "@/types/physics";
import { getProblemVariants } from "@/data/variants";

export type DrillMode = "set5" | "set10" | "weak" | "bookmark" | "single";
export type FieldFilter = Field | "all";
export type DifficultyFilter = Difficulty | "all";

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function filterProblems(
  problems: Problem[],
  progress: ProgressMap,
  options: {
    mode: DrillMode;
    field: FieldFilter;
    difficulty: DifficultyFilter;
    id?: string | null;
  }
): Problem[] {
  if (options.mode === "single" && options.id) {
    const found = problems.find((p) => p.id === options.id);
    return found ? [found] : [];
  }

  const base = problems.filter((p) => {
    if (options.field !== "all" && p.field !== options.field) return false;
    if (options.difficulty !== "all" && p.difficulty !== options.difficulty) return false;
    return true;
  });

  if (options.mode === "bookmark") {
    return base.filter((p) => progress[p.id]?.bookmarked === true);
  }

  if (options.mode === "weak") {
    return base.filter((p) => {
      const entry = progress[p.id];
      return !entry || entry.attempts === 0 || !entry.lastCorrect;
    });
  }

  return base;
}

export function buildDrillSession(
  problems: Problem[],
  progress: ProgressMap,
  options: {
    mode: DrillMode;
    field: FieldFilter;
    difficulty: DifficultyFilter;
    id?: string | null;
  }
): Problem[] {
  if (options.mode === "single" && options.id) {
    const found = problems.find((p) => p.id === options.id);
    return found ? [found] : [];
  }

  const filtered = filterProblems(problems, progress, options);

  if (options.mode === "weak") {
    const wrong = shuffleArray(
      filtered.filter((p) => {
        const e = progress[p.id];
        return e && e.attempts > 0 && !e.lastCorrect;
      })
    );
    const unseen = shuffleArray(
      filtered.filter((p) => {
        const e = progress[p.id];
        return !e || e.attempts === 0;
      })
    );
    return [...wrong, ...unseen].slice(0, 10);
  }

  if (options.mode === "bookmark") {
    return shuffleArray(filtered);
  }

  const limit = options.mode === "set10" ? 10 : 5;
  return shuffleArray(filtered).slice(0, limit);
}

export function pickNextVariant(
  problem: Problem,
  lastVariantId?: string
): { variant: ProblemVariant; index: number; total: number } {
  const variants = getProblemVariants(problem);
  const candidates =
    variants.length > 1 && lastVariantId
      ? variants.filter((v) => v.variantId !== lastVariantId)
      : variants;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? variants[0];
  const index = variants.findIndex((v) => v.variantId === chosen.variantId);
  return {
    variant: chosen,
    index: index >= 0 ? index + 1 : 1,
    total: variants.length,
  };
}

export function shuffleChoices(choices: [Choice, Choice, Choice, Choice]): Choice[] {
  return shuffleArray(choices);
}

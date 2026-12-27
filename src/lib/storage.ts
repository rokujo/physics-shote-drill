import type { ProgressEntry, ProgressMap } from "@/types/physics";

const STORAGE_KEY = "yukkuri-physics-shote-v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadProgress(): ProgressMap {
  if (!isBrowser()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as ProgressMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveProgress(map: ProgressMap): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // QuotaExceeded やプライベートモード等は静かに無視
  }
}

export function recordAnswer(
  problemId: string,
  isCorrect: boolean,
  variantId?: string
): ProgressMap {
  const map = loadProgress();
  const prev: ProgressEntry = map[problemId] ?? {
    attempts: 0,
    correct: 0,
    lastCorrect: false,
    bookmarked: false,
    updatedAt: 0,
  };
  const next: ProgressMap = {
    ...map,
    [problemId]: {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      lastCorrect: isCorrect,
      bookmarked: prev.bookmarked,
      lastVariantId: variantId ?? prev.lastVariantId,
      updatedAt: Date.now(),
    },
  };
  saveProgress(next);
  return next;
}

export function toggleBookmark(problemId: string): ProgressMap {
  const map = loadProgress();
  const prev: ProgressEntry = map[problemId] ?? {
    attempts: 0,
    correct: 0,
    lastCorrect: false,
    bookmarked: false,
    updatedAt: 0,
  };
  const next: ProgressMap = {
    ...map,
    [problemId]: {
      ...prev,
      bookmarked: !prev.bookmarked,
      updatedAt: Date.now(),
    },
  };
  saveProgress(next);
  return next;
}

export function resetProgress(targetIds?: string[]): ProgressMap {
  if (!isBrowser()) return {};
  try {
    if (!targetIds) {
      window.localStorage.removeItem(STORAGE_KEY);
      return {};
    }
    const map = loadProgress();
    const next: ProgressMap = { ...map };
    for (const id of targetIds) {
      delete next[id];
    }
    saveProgress(next);
    return next;
  } catch {
    return {};
  }
}

export function computeSummary(map: ProgressMap, validIds: string[]) {
  let mastered = 0;
  let attempts = 0;
  let correct = 0;
  let bookmarked = 0;
  let weak = 0;

  for (const id of validIds) {
    const entry = map[id];
    if (!entry) continue;
    attempts += entry.attempts;
    correct += entry.correct;
    if (entry.attempts > 0 && entry.lastCorrect) mastered += 1;
    if (entry.attempts > 0 && !entry.lastCorrect) weak += 1;
    if (entry.bookmarked) bookmarked += 1;
  }

  const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
  return {
    total: validIds.length,
    mastered,
    weak,
    bookmarked,
    attempts,
    correct,
    accuracy,
  };
}

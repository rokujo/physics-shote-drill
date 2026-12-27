"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Home,
  Lightbulb,
} from "lucide-react";
import { Header } from "@/components/Header";
import { PhysicsQuestionDiagram } from "@/components/PhysicsQuestionDiagram";
import { PhysicsStrategyDiagram } from "@/components/PhysicsStrategyDiagram";
import { MathText } from "@/components/MathText";
import { getDiagramForStrategy } from "@/data/diagrams";
import { getQuestionDiagram } from "@/data/questionDiagrams";
import { ALL_PROBLEMS } from "@/data/problems";
import {
  DIFFICULTY_LABEL,
  FIELD_MAP,
  type Choice,
  type Problem,
  type ProblemVariant,
  type ProgressMap,
} from "@/types/physics";
import { loadProgress, recordAnswer, toggleBookmark } from "@/lib/storage";
import {
  buildDrillSession,
  pickNextVariant,
  shuffleChoices,
  type DifficultyFilter,
  type DrillMode,
  type FieldFilter,
} from "@/lib/quiz";

interface AnswerRecord {
  problem: Problem;
  selectedChoice: Choice;
  isCorrect: boolean;
}

interface ActiveVariantInfo {
  variant: ProblemVariant;
  index: number;
  total: number;
}

const CHOICE_LABELS = ["A", "B", "C", "D"];

function formatDuration(ms: number): string {
  const sec = Math.max(1, Math.round(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}分${s}秒` : `${s}秒`;
}

function DrillContent() {
  const searchParams = useSearchParams();
  const singleId = searchParams.get("id");
  const modeParam =
    (searchParams.get("mode") as DrillMode | null) ??
    (singleId ? "single" : "set5");
  const fieldParam =
    (searchParams.get("field") as FieldFilter | null) ?? "all";
  const diffParam =
    (searchParams.get("diff") as DifficultyFilter | null) ?? "all";

  const [initialized, setInitialized] = useState(false);
  const [sessionProblems, setSessionProblems] = useState<Problem[]>([]);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeVariant, setActiveVariant] = useState<ActiveVariantInfo | null>(
    null
  );
  const [shuffledChoices, setShuffledChoices] = useState<Choice[]>([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const [elapsedMs, setElapsedMs] = useState(0);

  const loadProblemAt = useCallback(
    (problem: Problem, progMap: ProgressMap) => {
      const picked = pickNextVariant(problem, progMap[problem.id]?.lastVariantId);
      setActiveVariant(picked);
      setShuffledChoices(shuffleChoices(picked.variant.choices));
      setSelectedChoiceId(null);
    },
    []
  );

  const startSession = useCallback(
    (customProblems?: Problem[]) => {
      const currentProgress = loadProgress();
      setProgress(currentProgress);
      const list =
        customProblems ??
        buildDrillSession(ALL_PROBLEMS, currentProgress, {
          mode: modeParam,
          field: fieldParam,
          difficulty: diffParam,
          id: singleId,
        });
      setSessionProblems(list);
      setCurrentIndex(0);
      setRecords([]);
      setFinished(false);
      startTimeRef.current = Date.now();
      setElapsedMs(0);
      if (list.length > 0) {
        loadProblemAt(list[0], currentProgress);
      } else {
        setActiveVariant(null);
        setShuffledChoices([]);
        setSelectedChoiceId(null);
      }
      setInitialized(true);
    },
    [modeParam, fieldParam, diffParam, singleId, loadProblemAt]
  );

  useEffect(() => {
    startSession();
  }, [startSession]);

  const currentProblem = sessionProblems[currentIndex] ?? null;
  const isAnswered = selectedChoiceId !== null;

  const selectedChoice = useMemo(() => {
    if (!selectedChoiceId) return null;
    return shuffledChoices.find((c) => c.id === selectedChoiceId) ?? null;
  }, [selectedChoiceId, shuffledChoices]);

  const handleSelectChoice = (choice: Choice) => {
    if (isAnswered || !currentProblem || !activeVariant) return;
    setSelectedChoiceId(choice.id);
    const updated = recordAnswer(
      currentProblem.id,
      choice.isCorrect,
      activeVariant.variant.variantId
    );
    setProgress(updated);
    setRecords((prev) => [
      ...prev,
      {
        problem: currentProblem,
        selectedChoice: choice,
        isCorrect: choice.isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < sessionProblems.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      loadProblemAt(sessionProblems[nextIdx], progress);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setElapsedMs(Date.now() - startTimeRef.current);
      setFinished(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleRetryDifferentVariant = () => {
    if (!currentProblem) return;
    loadProblemAt(currentProblem, progress);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleBookmark = (problemId: string) => {
    const updated = toggleBookmark(problemId);
    setProgress(updated);
  };

  const wrongProblems = useMemo(
    () => records.filter((rec) => !rec.isCorrect).map((rec) => rec.problem),
    [records]
  );

  if (!initialized) {
    return (
      <>
        <Header title="演習" backHref="/" backLabel="ホーム" />
        <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
          問題を準備しています…
        </div>
      </>
    );
  }

  if (sessionProblems.length === 0) {
    return (
      <>
        <Header title="演習" backHref="/" backLabel="ホーム" />
        <div className="bg-surface border border-line rounded-lg p-6 space-y-4 text-center">
          <p className="text-sm text-ink">
            指定された条件に該当する問題が見つかりませんでした。
          </p>
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="w-full rounded-md bg-accent text-white font-bold text-sm py-3"
            >
              ホームで条件を選び直す
            </Link>
            <Link
              href="/catalog"
              className="w-full rounded-md border border-line bg-paper text-ink font-medium text-sm py-3"
            >
              定石カタログを見る
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (finished) {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const rate = Math.round((correctCount / records.length) * 100);
    return (
      <>
        <Header title="演習結果" backHref="/" backLabel="ホーム" />
        <main className="flex-1 space-y-5">
          <section className="bg-surface border border-line rounded-lg p-5 text-center space-y-2">
            <p className="text-xs tracking-wider text-ink-muted">セット完了</p>
            <p className="font-serif text-3xl font-bold text-ink tabular-nums">
              {correctCount}
              <span className="text-lg font-sans font-normal text-ink-muted">
                {" "}
                / {records.length} 問正解
              </span>
            </p>
            <p className="text-xs text-ink-muted tabular-nums">
              正答率 {rate}% ／ 所要時間 {formatDuration(elapsedMs)}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs font-bold tracking-wider text-ink-muted">
              振り返り
            </h2>
            <div className="bg-surface border border-line rounded-lg divide-y divide-line">
              {records.map((rec) => {
                const isBookmarked = progress[rec.problem.id]?.bookmarked ?? false;
                return (
                  <div
                    key={rec.problem.id}
                    className="p-3.5 flex items-start gap-2.5"
                  >
                    {rec.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-ok-text shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-ng-text shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-ink-muted bg-paper border border-line rounded px-1.5 py-0.5">
                          {rec.problem.id}
                        </span>
                        <span className="text-[10px] text-ink-muted">
                          {FIELD_MAP[rec.problem.field].shortLabel}・{rec.problem.unit}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-ink leading-relaxed">
                        <MathText text={rec.problem.strategyTitle} />
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(rec.problem.id)}
                      aria-label="しおり切替"
                      className={`p-1.5 rounded border shrink-0 transition-colors ${
                        isBookmarked
                          ? "border-warn-border bg-warn-bg text-warn-text"
                          : "border-line bg-paper text-ink-muted hover:text-ink"
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={isBookmarked ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="space-y-2.5 pt-1">
            {wrongProblems.length > 0 && (
              <button
                type="button"
                onClick={() => startSession(wrongProblems)}
                className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-sm py-3.5 flex items-center justify-center gap-2 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>間違えた {wrongProblems.length}問 を別パターンで再挑戦</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => startSession()}
              className="w-full rounded-md border border-line-strong bg-surface hover:bg-paper text-ink font-medium text-sm py-3 flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>
                {modeParam === "single" ? "別のパターンで解く" : "同じ条件でもう1セット"}
              </span>
            </button>
            <Link
              href={modeParam === "single" ? "/catalog" : "/"}
              className="w-full rounded-md border border-line bg-paper hover:border-line-strong text-ink-muted font-medium text-sm py-3 flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>{modeParam === "single" ? "カタログへ戻る" : "ホームへ戻る"}</span>
            </Link>
          </section>
        </main>
      </>
    );
  }

  if (!currentProblem || !activeVariant) return null;
  const questionDiagram = getQuestionDiagram(
    currentProblem.id,
    activeVariant.variant.variantId
  );
  const diagram = getDiagramForStrategy(currentProblem.id);
  const isBookmarked = progress[currentProblem.id]?.bookmarked ?? false;
  const fieldMeta = FIELD_MAP[currentProblem.field];

  return (
    <>
      <Header
        title={`${currentIndex + 1} / ${sessionProblems.length} 問目`}
        backHref={modeParam === "single" ? "/catalog" : "/"}
        backLabel={modeParam === "single" ? "一覧" : "中断"}
        rightSlot={
          <button
            type="button"
            onClick={() => handleToggleBookmark(currentProblem.id)}
            aria-label="しおりを付ける"
            className={`inline-flex items-center gap-1 text-[11px] border rounded px-2 py-1 transition-colors ${
              isBookmarked
                ? "border-warn-border bg-warn-bg text-warn-text font-medium"
                : "border-line bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              fill={isBookmarked ? "currentColor" : "none"}
            />
            <span>しおり</span>
          </button>
        }
      />

      <main className="flex-1 space-y-4">
        {/* 進捗バー */}
        <div className="w-full h-1 bg-line rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300"
            style={{
              width: `${((currentIndex + (isAnswered ? 1 : 0)) / sessionProblems.length) * 100}%`,
            }}
          />
        </div>

        {/* 問題カード（解答前は strategyTitle を絶対に表示しない） */}
        <section className="bg-surface border border-line rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              <span className="text-[10px] font-bold tracking-wider bg-paper border border-line rounded px-1.5 py-0.5 text-ink-muted">
                {currentProblem.id}
              </span>
              <span className="text-[11px] font-medium text-accent bg-accent-soft rounded px-2 py-0.5">
                {fieldMeta.shortLabel}・{currentProblem.unit}
              </span>
              <span
                className={`text-[10px] font-medium rounded px-1.5 py-0.5 border ${
                  currentProblem.difficulty === "niji"
                    ? "bg-warn-bg text-warn-text border-warn-border"
                    : "bg-paper text-ink-muted border-line"
                }`}
              >
                {DIFFICULTY_LABEL[currentProblem.difficulty]}
              </span>
            </div>
            {activeVariant.total > 1 && (
              <span className="text-[10px] text-ink-muted tabular-nums shrink-0 border border-line rounded px-1.5 py-0.5 bg-paper">
                No.{activeVariant.index}/{activeVariant.total}
              </span>
            )}
          </div>

          <div className="text-[15px] leading-[1.85] text-ink">
            <MathText text={activeVariant.variant.question} />
          </div>
          {questionDiagram && <PhysicsQuestionDiagram spec={questionDiagram} />}
        </section>

        {/* 選択肢 */}
        <section className="space-y-2.5">
          {!isAnswered && (
            <p className="text-[11px] text-ink-muted px-0.5">
              最初の一手（立式方針）として最も適切なものを1つ選んでください。
            </p>
          )}
          {shuffledChoices.map((choice, idx) => {
            const isSelected = selectedChoiceId === choice.id;
            let containerStyle =
              "border-line bg-surface hover:border-accent/60 text-ink";
            let labelStyle = "border-line-strong text-ink-muted bg-paper";

            if (isAnswered) {
              if (choice.isCorrect) {
                containerStyle = "border-ok-border bg-ok-bg text-ink";
                labelStyle = "border-ok-text bg-ok-text text-white";
              } else if (isSelected && !choice.isCorrect) {
                containerStyle = "border-ng-border bg-ng-bg text-ink";
                labelStyle = "border-ng-text bg-ng-text text-white";
              } else {
                containerStyle = "border-line bg-surface text-ink-muted opacity-85";
                labelStyle = "border-line bg-paper text-ink-muted";
              }
            }

            return (
              <button
                key={choice.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectChoice(choice)}
                className={`w-full text-left border rounded-lg p-3.5 transition-colors flex items-start gap-2.5 ${containerStyle}`}
              >
                <span
                  className={`w-6 h-6 rounded border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${labelStyle}`}
                >
                  {CHOICE_LABELS[idx]}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="text-[13.5px] leading-[1.65]">
                    <MathText text={choice.text} />
                  </div>
                  {isAnswered && (
                    <p
                      className={`text-[12px] leading-relaxed pt-1.5 border-t ${
                        choice.isCorrect
                          ? "border-ok-border/70 text-ok-text"
                          : isSelected
                          ? "border-ng-border/70 text-ng-text"
                          : "border-line text-ink-muted"
                      }`}
                    >
                      <strong className="font-bold mr-1">
                        {choice.isCorrect ? "◎ 正解方針：" : isSelected ? "× あなたの選択：" : "× NG理由："}
                      </strong>
                      <MathText text={choice.trapReason} />
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </section>

        {/* 解答後ノート解説 */}
        {isAnswered && selectedChoice && (
          <section className="space-y-3 pt-1">
            {/* 判定バナー */}
            <div
              className={`rounded-lg border p-3.5 flex items-start gap-2.5 ${
                selectedChoice.isCorrect
                  ? "bg-ok-bg border-ok-border text-ok-text"
                  : "bg-ng-bg border-ng-border text-ng-text"
              }`}
            >
              {selectedChoice.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-sm font-bold">
                  {selectedChoice.isCorrect ? "正解 — 初手の見極めOK" : "不正解 — 方針を確認"}
                </p>
                <p className="text-[12.5px] text-ink leading-snug">
                  <span className="text-ink-muted mr-1">定石：</span>
                  <strong className="font-bold">
                    <MathText text={currentProblem.strategyTitle} />
                  </strong>
                </p>
              </div>
            </div>

            {/* 立式メモ */}
            <div className="bg-surface border border-line rounded-lg p-4 space-y-2">
              <h3 className="text-xs font-bold tracking-wider text-ink-muted border-b border-line pb-1.5">
                最初の1〜2行（立式メモ）
              </h3>
              <div className="text-[13.5px] leading-[1.85] text-ink">
                <MathText text={activeVariant.variant.coreExplanation} />
              </div>
              {diagram && <PhysicsStrategyDiagram spec={diagram} />}
            </div>

            {/* 試験の視点 */}
            <div className="bg-warn-bg border border-warn-border rounded-lg p-3.5 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-warn-text shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-[11px] font-bold text-warn-text">試験場での視点</p>
                <p className="text-[12.5px] leading-[1.7] text-ink">
                  <MathText text={currentProblem.examTip} />
                </p>
              </div>
            </div>

            {/* 次へボタン */}
            <div className="pt-1 space-y-2">
              <button
                type="button"
                onClick={handleNext}
                className="w-full rounded-md bg-accent hover:bg-accent-hover text-white font-bold text-sm py-3.5 px-4 flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {currentIndex + 1 < sessionProblems.length
                    ? "次の問題へ"
                    : modeParam === "single"
                    ? "振り返りを見る"
                    : "結果を見る"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {modeParam === "single" && activeVariant.total > 1 && (
                <button
                  type="button"
                  onClick={handleRetryDifferentVariant}
                  className="w-full rounded-md border border-line-strong bg-surface hover:bg-paper text-ink font-medium text-sm py-3 flex items-center justify-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>同じ定石を別のパターンで解く</span>
                </button>
              )}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default function DrillPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header title="演習" backHref="/" backLabel="ホーム" />
          <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
            読み込み中…
          </div>
        </>
      }
    >
      <DrillContent />
    </Suspense>
  );
}

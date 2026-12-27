"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, ChevronRight, RotateCcw, Bookmark, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { ALL_PROBLEM_IDS, ALL_PROBLEMS } from "@/data/problems";
import { CATALOG_ITEMS } from "@/data/catalog";
import { FIELD_LIST, type ProgressMap } from "@/types/physics";
import {
  computeSummary,
  loadProgress,
  resetProgress,
} from "@/lib/storage";
import {
  filterProblems,
  type DifficultyFilter,
  type DrillMode,
  type FieldFilter,
} from "@/lib/quiz";

const MODE_OPTIONS: { id: DrillMode; label: string; desc: string }[] = [
  { id: "set5", label: "5問セット", desc: "約2分・スキマ時間" },
  { id: "set10", label: "10問セット", desc: "約5分・通し演習" },
  { id: "weak", label: "未習得・苦手", desc: "ミスと未着手を優先" },
  { id: "bookmark", label: "しおり付き", desc: "保存した問題のみ" },
];

const DIFF_OPTIONS: { id: DifficultyFilter; label: string }[] = [
  { id: "all", label: "すべて" },
  { id: "kyotsu", label: "共通テスト" },
  { id: "niji", label: "国公立二次" },
];

export default function HomePage() {
  const router = useRouter();
  const [progress, setProgress] = useState<ProgressMap>({});
  const [hydrated, setHydrated] = useState(false);

  const [mode, setMode] = useState<DrillMode>("set5");
  const [field, setField] = useState<FieldFilter>("all");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setHydrated(true);
  }, []);

  const summary = useMemo(
    () => computeSummary(progress, ALL_PROBLEM_IDS),
    [progress]
  );

  const matchedCount = useMemo(() => {
    return filterProblems(ALL_PROBLEMS, progress, {
      mode,
      field,
      difficulty,
    }).length;
  }, [progress, mode, field, difficulty]);

  const progressRatio =
    summary.total > 0 ? Math.round((summary.mastered / summary.total) * 100) : 0;

  const handleStart = () => {
    if (matchedCount === 0) return;
    const params = new URLSearchParams({
      mode,
      field,
      diff: difficulty,
    });
    router.push(`/drill?${params.toString()}`);
  };

  const handleReset = () => {
    const next = resetProgress();
    setProgress(next);
    setConfirmReset(false);
  };

  const emptyMessage = useMemo(() => {
    if (matchedCount > 0) return null;
    if (mode === "bookmark") {
      return "該当条件にしおり（ブックマーク）付きの問題がありません。";
    }
    if (mode === "weak") {
      return "該当条件に未習得・苦手問題はありません。すべて直近正解です。";
    }
    return "該当する問題がありません。分野やレベルを変更してください。";
  }, [matchedCount, mode]);

  return (
    <>
      <Header showPortalLink />

      <main className="flex-1 space-y-5">
        {/* コンセプト導入 */}
        <section className="space-y-1">
          <p className="text-[13px] leading-relaxed text-ink-muted">
            複雑な計算はいりません。問題を見て<strong className="text-ink font-medium">「最初の一手（立式方針）」</strong>だけを瞬時に選ぶ、紙とペン不要の高校物理トレーニングです。
          </p>
          <p className="text-[11px] text-ink-muted leading-relaxed">
            力学・熱力学・波動・電磁気・原子（
            {ALL_PROBLEMS.length >= CATALOG_ITEMS.length ? (
              <>
                全{CATALOG_ITEMS.length}定石収録・各3パターン ＝{" "}
                <strong className="text-ink font-medium">{ALL_PROBLEMS.length * 3}問相当</strong>
              </>
            ) : (
              <>
                現在 {ALL_PROBLEMS.length}定石 × 3パターン ＝{" "}
                <strong className="text-ink font-medium">{ALL_PROBLEMS.length * 3}問相当</strong>
                ／全{CATALOG_ITEMS.length}定石
              </>
            )}
            ）
          </p>
        </section>

        {/* 学習記録カード */}
        <section className="bg-surface border border-line rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold tracking-wider text-ink-muted">
              学習ノート記録
            </h2>
            <span className="text-[11px] text-ink-muted tabular-nums">
              {hydrated ? `正答率 ${summary.accuracy !== null ? `${summary.accuracy}%` : "—"}` : "読込中…"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">習得済み</p>
              <p className="font-serif text-lg font-bold text-ink tabular-nums leading-none">
                {hydrated ? summary.mastered : "—"}
                <span className="text-xs font-sans font-normal text-ink-muted">
                  /{summary.total}
                </span>
              </p>
            </div>
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">要復習</p>
              <p className="font-serif text-lg font-bold text-ng-text tabular-nums leading-none">
                {hydrated ? summary.weak : "—"}
                <span className="text-xs font-sans font-normal text-ink-muted">
                  問
                </span>
              </p>
            </div>
            <div className="border border-line rounded p-2.5 bg-paper">
              <p className="text-[10px] text-ink-muted mb-0.5">しおり</p>
              <p className="font-serif text-lg font-bold text-warn-text tabular-nums leading-none flex items-center gap-1">
                <Bookmark className="w-3.5 h-3.5 shrink-0" />
                <span>{hydrated ? summary.bookmarked : "—"}</span>
              </p>
            </div>
          </div>

          <div className="w-full h-1.5 bg-paper border border-line rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${hydrated ? progressRatio : 0}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1.5 text-[11px] text-ink-muted">
            <span>数値・状況は毎回ランダム切替（丸暗記防止）</span>
            <span className="tabular-nums">{hydrated ? `${progressRatio}%` : ""}</span>
          </div>
        </section>

        {/* 出題設定 */}
        <section className="bg-surface border border-line rounded-lg p-4 space-y-4">
          <h2 className="text-xs font-bold tracking-wider text-ink-muted">
            出題を設定
          </h2>

          {/* モード */}
          <div>
            <p className="text-[11px] text-ink-muted mb-2">モード</p>
            <div className="grid grid-cols-2 gap-2">
              {MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`text-left rounded-md border px-3 py-2.5 transition-colors ${
                      active
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    }`}
                  >
                    <p className="text-sm font-bold leading-snug">{opt.label}</p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        active ? "text-accent/80" : "text-ink-muted"
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 分野 */}
          <div>
            <p className="text-[11px] text-ink-muted mb-2">分野</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setField("all")}
                className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                  field === "all"
                    ? "border-accent bg-accent text-white font-medium"
                    : "border-line bg-paper text-ink hover:border-line-strong"
                }`}
              >
                全分野
              </button>
              {FIELD_LIST.map((f) => {
                const active = field === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setField(f.id)}
                    className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                      active
                        ? "border-accent bg-accent text-white font-medium"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    }`}
                  >
                    {f.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 難易度 */}
          <div>
            <p className="text-[11px] text-ink-muted mb-2">レベル</p>
            <div className="grid grid-cols-3 gap-1.5">
              {DIFF_OPTIONS.map((opt) => {
                const active = difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDifficulty(opt.id)}
                    className={`text-xs rounded border py-2 transition-colors ${
                      active
                        ? "border-accent bg-accent text-white font-medium"
                        : "border-line bg-paper text-ink hover:border-line-strong"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 開始ボタン */}
          <div className="pt-1 space-y-2">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>該当する定石</span>
              <span className="font-bold text-ink tabular-nums">
                {matchedCount}問
                {mode === "set5" && matchedCount > 5 ? "（から5問出題）" : ""}
                {mode === "set10" && matchedCount > 10 ? "（から10問出題）" : ""}
                {mode === "weak" && matchedCount > 10 ? "（優先10問出題）" : ""}
              </span>
            </div>

            <button
              type="button"
              onClick={handleStart}
              disabled={matchedCount === 0}
              className="w-full rounded-md bg-accent hover:bg-accent-hover disabled:bg-line-strong disabled:text-ink-muted text-white font-bold text-sm py-3.5 px-4 flex items-center justify-center gap-2 transition-colors"
            >
              <span>演習を始める</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {emptyMessage && (
              <p className="text-[11px] text-ng-text bg-ng-bg border border-ng-border rounded px-3 py-2 leading-relaxed">
                {emptyMessage}
              </p>
            )}
          </div>
        </section>

        {/* カタログ導線 */}
        <Link
          href="/catalog"
          className="flex items-center justify-between bg-surface border border-line hover:border-line-strong rounded-lg p-4 transition-colors group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded border border-line bg-paper flex items-center justify-center text-accent shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink leading-snug">
                全{CATALOG_ITEMS.length}定石カタログを見る
              </p>
              <p className="text-[11px] text-ink-muted truncate">
                収録中の{ALL_PROBLEMS.length}定石を1問単位でピンポイント演習
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" />
        </Link>
      </main>

      {/* フッター */}
      <footer className="mt-8 pt-4 border-t border-line space-y-3">
        <div className="flex items-center justify-between text-[11px] text-ink-muted">
          <span>API不要・ログイン不要／完全オリジナル問題</span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 hover:text-ng-text transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>記録リセット</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="text-ng-text font-bold underline"
              >
                全記録を消去
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-ink-muted underline"
              >
                中止
              </button>
            </span>
          )}
        </div>
        <p className="text-[11px] text-ink-muted text-center">
          ゆっくり塾 — 高校物理 学習アプリ
        </p>
      </footer>
    </>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, ChevronRight, Circle, XCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { MathText } from "@/components/MathText";
import { CATALOG_ITEMS } from "@/data/catalog";
import { PROBLEM_MAP } from "@/data/problems";
import {
  DIFFICULTY_LABEL,
  FIELD_LIST,
  FIELD_MAP,
  type Field,
  type ProgressMap,
} from "@/types/physics";
import { loadProgress } from "@/lib/storage";

type TabFilter = Field | "all";

function CatalogContent() {
  const [tab, setTab] = useState<TabFilter>("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const filtered = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      if (tab !== "all" && item.field !== tab) return false;
      if (onlyAvailable && !PROBLEM_MAP[item.id]) return false;
      return true;
    });
  }, [tab, onlyAvailable]);

  const availableCount = useMemo(
    () => CATALOG_ITEMS.filter((item) => Boolean(PROBLEM_MAP[item.id])).length,
    []
  );

  return (
    <>
      <Header
        title={`全${CATALOG_ITEMS.length}定石カタログ`}
        backHref="/"
        backLabel="ホーム"
      />

      <main className="flex-1 space-y-4">
        <section className="space-y-2">
          <p className="text-[12.5px] leading-relaxed text-ink-muted">
            高校物理（力学・熱力学・波動・電磁気・原子）の主要定石一覧です。現在{" "}
            <strong className="text-ink font-medium">{availableCount}定石</strong>{" "}
            （各3パターン＝{availableCount * 3}問相当）が演習可能。
          </p>

          {/* 分野タブ */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setTab("all")}
              className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                tab === "all"
                  ? "border-accent bg-accent text-white font-medium"
                  : "border-line bg-surface text-ink hover:border-line-strong"
              }`}
            >
              全分野
            </button>
            {FIELD_LIST.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setTab(f.id)}
                className={`text-xs rounded border px-2.5 py-1.5 transition-colors ${
                  tab === f.id
                    ? "border-accent bg-accent text-white font-medium"
                    : "border-line bg-surface text-ink hover:border-line-strong"
                }`}
              >
                {f.shortLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-ink-muted tabular-nums">
              表示：{filtered.length}項目
            </span>
            <label className="inline-flex items-center gap-1.5 text-[11px] text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded border-line-strong accent-accent"
              />
              <span>演習可能のみ表示</span>
            </label>
          </div>
        </section>

        {/* カタログ一覧 */}
        <section className="space-y-2">
          {filtered.map((item) => {
            const isAvailable = Boolean(PROBLEM_MAP[item.id]);
            const entry = progress[item.id];
            const isBookmarked = entry?.bookmarked ?? false;

            const inner = (
              <div
                className={`rounded-lg border p-3.5 transition-colors flex items-start gap-2.5 ${
                  isAvailable
                    ? "bg-surface border-line hover:border-accent/60"
                    : "bg-paper border-line/80 opacity-80"
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  {!isAvailable ? (
                    <Circle className="w-4 h-4 text-line-strong" />
                  ) : entry && entry.attempts > 0 ? (
                    entry.lastCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-ok-text" />
                    ) : (
                      <XCircle className="w-4 h-4 text-ng-text" />
                    )
                  ) : (
                    <Circle className="w-4 h-4 text-accent/60" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-ink-muted bg-paper border border-line rounded px-1.5 py-0.5">
                      {item.id}
                    </span>
                    <span className="text-[10px] text-ink-muted">
                      {FIELD_MAP[item.field].shortLabel}・{item.unit}
                    </span>
                    <span
                      className={`text-[10px] rounded px-1.5 py-0.5 border ${
                        item.difficulty === "niji"
                          ? "bg-warn-bg text-warn-text border-warn-border"
                          : "bg-paper text-ink-muted border-line"
                      }`}
                    >
                      {DIFFICULTY_LABEL[item.difficulty]}
                    </span>
                    {isAvailable ? (
                      <span className="text-[10px] text-accent border border-accent/30 bg-accent-soft rounded px-1.5 py-0.5">
                        3問
                      </span>
                    ) : (
                      <span className="text-[10px] text-ink-muted border border-dashed border-line-strong rounded px-1.5 py-0.5">
                        準備中
                      </span>
                    )}
                    {isBookmarked && (
                      <Bookmark
                        className="w-3 h-3 text-warn-text"
                        fill="currentColor"
                      />
                    )}
                  </div>

                  <p className="text-[13px] font-bold text-ink leading-snug">
                    <MathText text={item.theme} />
                  </p>
                  <p className="text-[11.5px] text-ink-muted leading-relaxed">
                    <MathText text={item.strategySummary} />
                  </p>
                </div>

                {isAvailable && (
                  <ChevronRight className="w-4 h-4 text-ink-muted shrink-0 mt-1" />
                )}
              </div>
            );

            if (isAvailable) {
              return (
                <Link
                  key={item.id}
                  href={`/drill?id=${encodeURIComponent(item.id)}`}
                  className="block"
                >
                  {inner}
                </Link>
              );
            }

            return <div key={item.id}>{inner}</div>;
          })}
        </section>
      </main>
    </>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header title="定石カタログ" backHref="/" backLabel="ホーム" />
          <div className="bg-surface border border-line rounded-lg p-6 text-center text-sm text-ink-muted">
            読み込み中…
          </div>
        </>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}

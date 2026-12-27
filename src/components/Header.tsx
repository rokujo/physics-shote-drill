import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

interface HeaderProps {
  title?: string;
  backHref?: string;
  backLabel?: string;
  showPortalLink?: boolean;
  rightSlot?: React.ReactNode;
}

export function Header({
  title = "物理初手瞬殺ドリル",
  backHref,
  backLabel = "戻る",
  showPortalLink = false,
  rightSlot,
}: HeaderProps) {
  return (
    <header className="pt-4 pb-3 mb-4 border-b border-line flex items-center justify-between gap-2">
      <div className="min-w-0 flex-1">
        {backHref ? (
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={backHref}
              className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-accent transition-colors shrink-0 py-1 pr-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{backLabel}</span>
            </Link>
            <span className="text-line-strong select-none">/</span>
            <h1 className="font-serif text-sm font-bold text-ink truncate">
              {title}
            </h1>
          </div>
        ) : (
          <div>
            <p className="text-[11px] tracking-wider text-ink-muted mb-0.5">
              ゆっくり塾
            </p>
            <h1 className="font-serif text-xl font-bold text-ink leading-tight tracking-tight">
              {title}
            </h1>
          </div>
        )}
      </div>

      <div className="shrink-0 flex items-center gap-2">
        {rightSlot}
        {showPortalLink && (
          <a
            href="https://yukkuri-portal.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-ink-muted border border-line rounded px-2 py-1 hover:border-line-strong hover:text-accent transition-colors bg-surface"
          >
            <span>アプリ集</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </header>
  );
}

"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

function renderInlineAndText(input: string, keyPrefix: string): React.ReactNode[] {
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\])+\$)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      const plain = input.slice(lastIndex, match.index);
      const lines = plain.split("\n");
      nodes.push(
        <React.Fragment key={`${keyPrefix}-t-${i}`}>
          {lines.map((line, lineIdx) => (
            <React.Fragment key={lineIdx}>
              {lineIdx > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </React.Fragment>
      );
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      const html = renderKatex(token.slice(2, -2).trim(), true);
      nodes.push(
        <span
          key={`${keyPrefix}-d-${i}`}
          className="math-display-wrap"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    } else {
      const html = renderKatex(token.slice(1, -1).trim(), false);
      nodes.push(
        <span
          key={`${keyPrefix}-m-${i}`}
          className="math-inline-wrap"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    lastIndex = match.index + token.length;
    i += 1;
  }

  if (lastIndex < input.length) {
    const plain = input.slice(lastIndex);
    const lines = plain.split("\n");
    nodes.push(
      <React.Fragment key={`${keyPrefix}-e`}>
        {lines.map((line, lineIdx) => (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </React.Fragment>
    );
  }

  return nodes;
}

function parseRichText(input: string): React.ReactNode[] {
  // $$...$$ の中に ** が来ることはない想定で、**...** を優先分割し内側もKaTeX描画
  const boldRegex = /\*\*([\s\S]+?)\*\*/g;
  const out: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = boldRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out.push(...renderInlineAndText(input.slice(lastIndex, match.index), `n${i}`));
    }
    out.push(
      <strong key={`b${i}`} className="font-bold text-ink">
        {renderInlineAndText(match[1], `b${i}`)}
      </strong>
    );
    lastIndex = match.index + match[0].length;
    i += 1;
  }

  if (lastIndex < input.length) {
    out.push(...renderInlineAndText(input.slice(lastIndex), `tail`));
  }

  return out;
}

export function MathText({ text, className = "" }: MathTextProps) {
  const nodes = useMemo(() => parseRichText(text), [text]);

  return <span className={`math-text ${className}`}>{nodes}</span>;
}

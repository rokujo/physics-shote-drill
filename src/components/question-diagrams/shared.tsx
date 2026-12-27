import React from "react";

export type QuestionDiagramGroup = "mechA" | "mechB" | "thermoWave" | "emAtom";

export interface QuestionDiagramSpec {
  group: QuestionDiagramGroup;
  variant: string;
  alt: string;
}

// Calm exam-paper palette (no red/green answer spoilers)
export const Q_INK = "#1F2328";
export const Q_MUTED = "#57606A";
export const Q_GUIDE = "#9CA3AF";
export const Q_FILL = "#EEF3F8";
export const Q_ACCENT = "#1E3A5F";
export const Q_PAPER = "#FAFAF8";

export function QArrow({
  x1,
  y1,
  x2,
  y2,
  color = Q_ACCENT,
  width = 1.4,
  dash,
  head = 5.2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  dash?: string;
  head?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const px = -uy * (head * 0.45);
  const py = ux * (head * 0.45);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dash}
      />
      <polygon
        points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`}
        fill={color}
      />
    </g>
  );
}

export function QAxes({
  ox = 36,
  oy = 112,
  xEnd = 236,
  yEnd = 18,
  xLabel = "x",
  yLabel = "y",
}: {
  ox?: number;
  oy?: number;
  xEnd?: number;
  yEnd?: number;
  xLabel?: string;
  yLabel?: string;
}) {
  return (
    <g>
      <QArrow x1={ox - 10} y1={oy} x2={xEnd} y2={oy} color={Q_GUIDE} width={1.1} head={4.8} />
      <QArrow x1={ox} y1={oy + 10} x2={ox} y2={yEnd} color={Q_GUIDE} width={1.1} head={4.8} />
      <text x={xEnd} y={oy + 11} fontSize="8.5" fill={Q_MUTED} textAnchor="end">
        {xLabel}
      </text>
      <text x={ox - 5} y={yEnd + 5} fontSize="8.5" fill={Q_MUTED} textAnchor="end">
        {yLabel}
      </text>
    </g>
  );
}

export function QSpring({
  x1,
  y1,
  x2,
  y2,
  coils = 6,
  amp = 4.5,
  color = Q_INK,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  coils?: number;
  amp?: number;
  color?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(7, len * 0.14);
  const body = len - 2 * lead;
  const pts: string[] = [`${x1.toFixed(1)},${y1.toFixed(1)}`];
  pts.push(`${(x1 + ux * lead).toFixed(1)},${(y1 + uy * lead).toFixed(1)}`);
  for (let i = 0; i < coils; i++) {
    const t1 = lead + ((i + 0.25) / coils) * body;
    const t2 = lead + ((i + 0.75) / coils) * body;
    pts.push(`${(x1 + ux * t1 + nx * amp).toFixed(1)},${(y1 + uy * t1 + ny * amp).toFixed(1)}`);
    pts.push(`${(x1 + ux * t2 - nx * amp).toFixed(1)},${(y1 + uy * t2 - ny * amp).toFixed(1)}`);
  }
  pts.push(`${(x2 - ux * lead).toFixed(1)},${(y2 - uy * lead).toFixed(1)}`);
  pts.push(`${x2.toFixed(1)},${y2.toFixed(1)}`);
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="1.25" strokeLinejoin="round" />;
}

export function QHatchWall({
  x1,
  y1,
  x2,
  y2,
  count = 9,
  dx = -4,
  dy = 4,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  count?: number;
  dx?: number;
  dy?: number;
}) {
  const ticks = Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const sx = x1 + (x2 - x1) * t;
    const sy = y1 + (y2 - y1) * t;
    return <line key={i} x1={sx} y1={sy} x2={sx + dx} y2={sy + dy} stroke={Q_GUIDE} strokeWidth="0.9" />;
  });
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={Q_INK} strokeWidth="1.5" />
      {ticks}
    </g>
  );
}

/** Vertical battery centered at (x, y) with gap y-3..y+3. plusTop=true puts long thin (+) on top. */
export function QBatteryV({ x, y, plusTop = true }: { x: number; y: number; plusTop?: boolean }) {
  const yTop = y - 3;
  const yBot = y + 3;
  return (
    <g>
      <line
        x1={x - (plusTop ? 9 : 5)}
        y1={yTop}
        x2={x + (plusTop ? 9 : 5)}
        y2={yTop}
        stroke={Q_INK}
        strokeWidth={plusTop ? 1.4 : 2.5}
      />
      <line
        x1={x - (plusTop ? 5 : 9)}
        y1={yBot}
        x2={x + (plusTop ? 5 : 9)}
        y2={yBot}
        stroke={Q_INK}
        strokeWidth={plusTop ? 2.5 : 1.4}
      />
    </g>
  );
}

/** Horizontal battery centered at (x, y) with gap x-3..x+3. plusLeft=true puts long thin (+) on left. */
export function QBatteryH({ x, y, plusLeft = true }: { x: number; y: number; plusLeft?: boolean }) {
  const xL = x - 3;
  const xR = x + 3;
  return (
    <g>
      <line
        x1={xL}
        y1={y - (plusLeft ? 9 : 5)}
        x2={xL}
        y2={y + (plusLeft ? 9 : 5)}
        stroke={Q_INK}
        strokeWidth={plusLeft ? 1.4 : 2.5}
      />
      <line
        x1={xR}
        y1={y - (plusLeft ? 5 : 9)}
        x2={xR}
        y2={y + (plusLeft ? 5 : 9)}
        stroke={Q_INK}
        strokeWidth={plusLeft ? 2.5 : 1.4}
      />
    </g>
  );
}

export function QResistorH({ x, y, w = 26, h = 8 }: { x: number; y: number; w?: number; h?: number }) {
  return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />;
}

export function QResistorV({ x, y, w = 8, h = 26 }: { x: number; y: number; w?: number; h?: number }) {
  return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />;
}

/** Horizontal capacitor plates (gap x-3.5..x+3.5) */
export function QCapH({ x, y, h = 10 }: { x: number; y: number; h?: number }) {
  return (
    <g stroke={Q_INK} strokeWidth="1.8">
      <line x1={x - 3.5} y1={y - h} x2={x - 3.5} y2={y + h} />
      <line x1={x + 3.5} y1={y - h} x2={x + 3.5} y2={y + h} />
    </g>
  );
}

/** Vertical capacitor plates (gap y-3.5..y+3.5) */
export function QCapV({ x, y, w = 11 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={Q_INK} strokeWidth="1.8">
      <line x1={x - w} y1={y - 3.5} x2={x + w} y2={y - 3.5} />
      <line x1={x - w} y1={y + 3.5} x2={x + w} y2={y + 3.5} />
    </g>
  );
}

/** Horizontal inductor coil centered at (x, y) */
export function QInductorH({ x, y, w = 30 }: { x: number; y: number; w?: number }) {
  const x0 = x - w / 2;
  const r = w / 6;
  return (
    <path
      d={`M ${x0} ${y} A ${r} ${r + 1.5} 0 0 1 ${x0 + 2 * r} ${y} A ${r} ${r + 1.5} 0 0 1 ${x0 + 4 * r} ${y} A ${r} ${r + 1.5} 0 0 1 ${x0 + 6 * r} ${y}`}
      fill="none"
      stroke={Q_INK}
      strokeWidth="1.4"
    />
  );
}

export function QGround({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={Q_INK} strokeWidth="1.2">
      <line x1={x} y1={y} x2={x} y2={y + 6} />
      <line x1={x - 7} y1={y + 6} x2={x + 7} y2={y + 6} />
      <line x1={x - 4.5} y1={y + 9} x2={x + 4.5} y2={y + 9} />
      <line x1={x - 2} y1={y + 12} x2={x + 2} y2={y + 12} />
    </g>
  );
}

export function QBCross({ x, y, r = 3.6 }: { x: number; y: number; r?: number }) {
  const d = r * 0.72;
  return (
    <g stroke={Q_GUIDE} strokeWidth="0.9" fill="none">
      <circle cx={x} cy={y} r={r} />
      <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} />
      <line x1={x - d} y1={y + d} x2={x + d} y2={y - d} />
    </g>
  );
}

export function QBDot({ x, y, r = 3.6 }: { x: number; y: number; r?: number }) {
  return (
    <g stroke={Q_GUIDE} strokeWidth="0.9" fill="none">
      <circle cx={x} cy={y} r={r} />
      <circle cx={x} cy={y} r={1.15} fill={Q_GUIDE} stroke="none" />
    </g>
  );
}

export function QSwitch({
  x1,
  y,
  x2,
  closed = false,
}: {
  x1: number;
  y: number;
  x2: number;
  closed?: boolean;
}) {
  return (
    <g>
      <circle cx={x1} cy={y} r="1.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.1" />
      <circle cx={x2} cy={y} r="1.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.1" />
      {closed ? (
        <line x1={x1 + 1.5} y1={y} x2={x2 - 1.5} y2={y} stroke={Q_INK} strokeWidth="1.4" />
      ) : (
        <line x1={x1 + 1.2} y1={y - 0.8} x2={x2 - 2} y2={y - 8} stroke={Q_INK} strokeWidth="1.4" />
      )}
    </g>
  );
}

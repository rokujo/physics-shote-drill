import type { ReactNode } from "react";
import {
  Q_ACCENT,
  Q_FILL,
  Q_GUIDE,
  Q_INK,
  Q_MUTED,
  QArrow,
  QAxes,
  QHatchWall,
  QSpring,
  type QuestionDiagramSpec,
} from "./shared";

function Sub({ children }: { children: string }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {children}
    </tspan>
  );
}

function DimH({
  x1,
  x2,
  y,
  label,
  tickTop,
}: {
  x1: number;
  x2: number;
  y: number;
  label: ReactNode;
  tickTop?: number;
}) {
  const xm = (x1 + x2) / 2;
  return (
    <g>
      {tickTop !== undefined && (
        <>
          <line x1={x1} y1={tickTop} x2={x1} y2={y + 3} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={x2} y1={tickTop} x2={x2} y2={y + 3} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
        </>
      )}
      <line x1={x1 + 3} y1={y} x2={x2 - 3} y2={y} stroke={Q_MUTED} strokeWidth="0.85" />
      <polygon points={`${x1},${y} ${x1 + 4},${y - 2} ${x1 + 4},${y + 2}`} fill={Q_MUTED} />
      <polygon points={`${x2},${y} ${x2 - 4},${y - 2} ${x2 - 4},${y + 2}`} fill={Q_MUTED} />
      <text x={xm} y={y + 8} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function DimV({
  x,
  y1,
  y2,
  label,
  side = "left",
}: {
  x: number;
  y1: number;
  y2: number;
  label: ReactNode;
  side?: "left" | "right";
}) {
  const ym = (y1 + y2) / 2;
  const tx = side === "left" ? x - 4 : x + 4;
  const anchor = side === "left" ? "end" : "start";
  return (
    <g>
      <line x1={x} y1={y1 + 3} x2={x} y2={y2 - 3} stroke={Q_MUTED} strokeWidth="0.85" />
      <polygon points={`${x},${y1} ${x - 2},${y1 + 4} ${x + 2},${y1 + 4}`} fill={Q_MUTED} />
      <polygon points={`${x},${y2} ${x - 2},${y2 - 4} ${x + 2},${y2 - 4}`} fill={Q_MUTED} />
      <text x={tx} y={ym + 3} fontSize="8.5" fill={Q_INK} textAnchor={anchor}>
        {label}
      </text>
    </g>
  );
}

export const MECH_A_Q_MAP: Record<string, QuestionDiagramSpec> = {
  "ME-01.v1": { group: "mechA", variant: "me01v1", alt: "折れ線の v-t グラフ（0〜9.0 s）" },
  "ME-01.v2": { group: "mechA", variant: "me01v2", alt: "物体Aと物体Bの v-t グラフ" },
  "ME-01.v3": { group: "mechA", variant: "me01v3", alt: "鉛直投げ上げの v-t グラフ（0〜5.0 s）" },
  "ME-02.v1": { group: "mechA", variant: "me02v1", alt: "斜方投射と距離L・高さhの壁" },
  "ME-02.v2": { group: "mechA", variant: "me02v2", alt: "高さhの崖からの水平投射" },
  "ME-02.v3": { group: "mechA", variant: "me02v3", alt: "同じ初速v₀で仰角30°・60°の同時投射" },
  "ME-03.v1": { group: "mechA", variant: "me03v1", alt: "傾角30°の斜面から角30°で投射" },
  "ME-03.v2": { group: "mechA", variant: "me03v2", alt: "傾角30°の下り斜面へ水平投射" },
  "ME-03.v3": { group: "mechA", variant: "me03v3", alt: "傾角45°の斜面に垂直衝突する投射" },
  "ME-04.v1": { group: "mechA", variant: "me04", alt: "目標物(L, h)を狙う投射と自由落下" },
  "ME-04.v2": { group: "mechA", variant: "me04", alt: "目標物(L, h)を狙う投射と自由落下" },
  "ME-04.v3": { group: "mechA", variant: "me04v3", alt: "投げ下ろされる目標物(L, h)を狙う投射" },
  "ME-05.v1": { group: "mechA", variant: "me05v1", alt: "粗い水平床上で水平力Fを受ける物体" },
  "ME-05.v2": { group: "mechA", variant: "me05v2", alt: "傾角30°の粗い斜面上で力Fで支えた物体" },
  "ME-05.v3": { group: "mechA", variant: "me05v3", alt: "粗い鉛直壁に力Fで押し付けた物体" },
  "ME-06.v1": { group: "mechA", variant: "me06v1", alt: "接触した2物体A・BをA側から力Fで押す図" },
  "ME-06.v2": { group: "mechA", variant: "me06v2", alt: "糸で結んだ2物体A・BをB側から力Fで引く図" },
  "ME-06.v3": { group: "mechA", variant: "me06v3", alt: "傾角30°の粗い斜面上で糸で結ばれたA・B" },
  "ME-07.v1": { group: "mechA", variant: "me07v1", alt: "定滑車につるしたおもりA・B" },
  "ME-07.v2": { group: "mechA", variant: "me07v2", alt: "水平机上のAと端の定滑車からつるしたB" },
  "ME-07.v3": { group: "mechA", variant: "me07v3", alt: "傾角30°の斜面上のAと頂上滑車からつるしたB" },
  "ME-08.v1": { group: "mechA", variant: "me08v1", alt: "動滑車P・定滑車とおもりA・B" },
  "ME-08.v2": { group: "mechA", variant: "me08v2", alt: "定滑車と動滑車Pにつるした3物体A・B・C" },
  "ME-08.v3": { group: "mechA", variant: "me08v3", alt: "水平面上のAの動滑車Pを介しておもりBへ結ぶ糸" },
  "ME-09.v1": { group: "mechA", variant: "me09v1", alt: "滑らかな床上の板Bを引く2段重ねのA・B" },
  "ME-09.v2": { group: "mechA", variant: "me09v2", alt: "滑らかな床上の板Bに載ったAを力Fで引く図" },
  "ME-09.v3": { group: "mechA", variant: "me09v3", alt: "粗い床上の板Bを力Fで引く2段重ねのA・B" },
  "ME-10.v1": { group: "mechA", variant: "me10v1", alt: "粗い床と滑らかな壁に立てかけた棒AB" },
  "ME-10.v2": { group: "mechA", variant: "me10v2", alt: "蝶番で留めた水平な棒ABと糸BC" },
  "ME-10.v3": { group: "mechA", variant: "me10v3", alt: "支点P・Qで支えた棒ABとB端のおもりm" },
  "ME-11.v1": { group: "mechA", variant: "me11v1", alt: "粗い床上で高さhを水平力Fで押す直方体（幅2a=0.40）" },
  "ME-11.v2": { group: "mechA", variant: "me11v2", alt: "粗い床上で高さhを水平力Fで押す直方体（幅2a=0.60）" },
  "ME-11.v3": { group: "mechA", variant: "me11v3", alt: "傾角θの粗い板の上に置かれた直方体" },
  "ME-12.v1": { group: "mechA", variant: "me12v1", alt: "半径Rの円板から右側に半径R/2の円をくり抜いた図" },
  "ME-12.v2": { group: "mechA", variant: "me12v2", alt: "一辺2aの正方形から右上4分の1を切り落とした板" },
  "ME-12.v3": { group: "mechA", variant: "me12v3", alt: "一辺2Lの正方形から右側の直角三角形をくり抜いた板" },
  "ME-13.v1": { group: "mechA", variant: "me13v1", alt: "高さhの滑らかな斜面から粗い水平面dへ進む物体" },
  "ME-13.v2": { group: "mechA", variant: "me13v2", alt: "傾角30°の粗い斜面を初速v₀で上る物体" },
  "ME-14.v1": { group: "mechA", variant: "me14v1", alt: "天井からつるした鉛直ばねとおもり（自然長）" },
  "ME-14.v2": { group: "mechA", variant: "me14v2", alt: "床に立てたばねの上方高さhから落とすおもり" },
  "ME-14.v3": { group: "mechA", variant: "me14v3", alt: "つり合い位置からさらにd引いた鉛直ばね" },
  "ME-16.v1": { group: "mechA", variant: "me16v1", alt: "滑らかな水平床への斜め衝突" },
  "ME-16.v2": { group: "mechA", variant: "me16v2", alt: "滑らかな鉛直壁への法線角θᵢでの斜め衝突" },
  "ME-17.v1": { group: "mechA", variant: "me17v1", alt: "静止した台Mの高さhから滑り降りる小物体m" },
  "ME-17.v2": { group: "mechA", variant: "me17v2", alt: "速さv₀で台Mへ進入する小物体m" },
  "ME-17.v3": { group: "mechA", variant: "me17v3", alt: "傾角θの三角台Mを滑り降りる小物体m" },
};

export function MechQDiagramA({ variant }: { variant: string }) {
  switch (variant) {
    /* ── ME-01: v-t graphs ── */
    case "me01v1": {
      // (0,0)->(2,6)->(5,6)->(7,0)->(9,-6), ox=42, oy=70, sx=20/s, sy=7/(m/s)
      const ox = 42;
      const oy = 70;
      return (
        <g>
          <QAxes ox={ox} oy={oy} xEnd={240} yEnd={16} xLabel="t [s]" yLabel="v [m/s]" />
          <line x1={ox} y1={28} x2={142} y2={28} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={82} y1={28} x2={82} y2={oy} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={142} y1={28} x2={142} y2={oy} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={ox} y1={112} x2={222} y2={112} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={222} y1={oy} x2={222} y2={112} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <polyline
            points="42,70 82,28 142,28 182,70 222,112"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text x={36} y={31} fontSize="8" fill={Q_INK} textAnchor="end">6.0</text>
          <text x={36} y={73} fontSize="8" fill={Q_INK} textAnchor="end">0</text>
          <text x={36} y={115} fontSize="8" fill={Q_INK} textAnchor="end">-6.0</text>
          <text x={82} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">2.0</text>
          <text x={142} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">5.0</text>
          <text x={190} y={66} fontSize="8" fill={Q_INK} textAnchor="middle">7.0</text>
          <text x={222} y={65} fontSize="8" fill={Q_INK} textAnchor="middle">9.0</text>
        </g>
      );
    }

    case "me01v2": {
      // A: v=8.0 horizontal, B: line from origin passing (4.0, 8.0)
      const ox = 42;
      const oy = 112;
      return (
        <g>
          <QAxes ox={ox} oy={oy} xEnd={240} yEnd={18} xLabel="t [s]" yLabel="v [m/s]" />
          <line x1={154} y1={64} x2={154} y2={oy} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={ox} y1={64} x2={220} y2={64} stroke={Q_ACCENT} strokeWidth="1.8" />
          <line x1={ox} y1={oy} x2={210} y2={40} stroke={Q_INK} strokeWidth="1.6" />
          <text x={36} y={67} fontSize="8" fill={Q_INK} textAnchor="end">8.0</text>
          <text x={36} y={115} fontSize="8" fill={Q_INK} textAnchor="end">0</text>
          <text x={154} y={123} fontSize="8" fill={Q_INK} textAnchor="middle">4.0</text>
          <text x={222} y={62} fontSize="9" fill={Q_ACCENT} fontWeight="600">A</text>
          <text x={213} y={39} fontSize="9" fill={Q_INK} fontWeight="600">B</text>
        </g>
      );
    }

    case "me01v3": {
      // (0, 19.6)->(2.0, 0)->(5.0, -29.4), ox=46, oy=62, sx=34/s, sy=1.65/(m/s)
      const ox = 46;
      const oy = 62;
      return (
        <g>
          <QAxes ox={ox} oy={oy} xEnd={240} yEnd={16} xLabel="t [s]" yLabel="v [m/s]" />
          <line x1={ox} y1={110.5} x2={216} y2={110.5} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={216} y1={oy} x2={216} y2={110.5} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <line x1={ox} y1={29.7} x2={216} y2={110.5} stroke={Q_ACCENT} strokeWidth="1.8" />
          <circle cx={ox} cy={29.7} r="2" fill={Q_ACCENT} />
          <circle cx={114} cy={oy} r="2" fill={Q_ACCENT} />
          <circle cx={216} cy={110.5} r="2" fill={Q_ACCENT} />
          <text x={40} y={32} fontSize="8" fill={Q_INK} textAnchor="end">19.6</text>
          <text x={40} y={65} fontSize="8" fill={Q_INK} textAnchor="end">0</text>
          <text x={40} y={113} fontSize="8" fill={Q_INK} textAnchor="end">-29.4</text>
          <text x={114} y={56} fontSize="8" fill={Q_INK} textAnchor="middle">2.0</text>
          <text x={216} y={56} fontSize="8" fill={Q_INK} textAnchor="middle">5.0</text>
        </g>
      );
    }

    /* ── ME-02: projectile motion ── */
    case "me02v1": {
      // Launch from (34,114) at ~53°, exact parabola to wall top (184,64)
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={184} y={64} width={9} height={50} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <path d="M 34 114 Q 109 14 184 64" fill="none" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3.5 3" />
          <QArrow x1={34} y1={114} x2={60.4} y2={78.8} color={Q_ACCENT} width={1.6} />
          <circle cx={34} cy={114} r="3.4" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <path d="M 52 114 A 18 18 0 0 0 44.8 99.6" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <line x1={193} y1={64} x2={205} y2={64} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <text x={55} y={108} fontSize="8.5" fill={Q_INK}>θ</text>
          <text x={54} y={76} fontSize="9.5" fill={Q_ACCENT} textAnchor="end">v<Sub>0</Sub></text>
          <DimH x1={34} x2={184} y={119.5} label="L" tickTop={114} />
          <DimV x={202} y1={64} y2={114} label="h" side="right" />
        </g>
      );
    }

    case "me02v2": {
      // Horizontal launch from cliff height h
      return (
        <g>
          <polygon points="18,38 78,38 78,114 18,114" fill={Q_FILL} stroke="none" />
          <polyline points="18,38 78,38 78,114 236,114" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          <path d="M 78 33.5 Q 138 33.5 198 114" fill="none" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3.5 3" />
          <QArrow x1={78} y1={33.5} x2={118} y2={33.5} color={Q_ACCENT} width={1.6} />
          <circle cx={78} cy={33.5} r="3.8" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={198} cy={114} r="2.1" fill={Q_MUTED} />
          <text x={118} y={27} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">v<Sub>0</Sub></text>
          <DimV x={64} y1={38} y2={114} label="h" side="left" />
          <DimH x1={78} x2={198} y={119.5} label="x" tickTop={114} />
        </g>
      );
    }

    case "me02v3": {
      // Dual launch A:30°, B:60°, same arrow length 52
      const ox = 46;
      const oy = 114;
      return (
        <g>
          <line x1={22} y1={oy} x2={236} y2={oy} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={ox} y1={oy} x2={ox + 45} y2={oy - 26} color={Q_ACCENT} width={1.6} />
          <QArrow x1={ox} y1={oy} x2={ox + 26} y2={oy - 45} color={Q_INK} width={1.6} />
          <circle cx={ox} cy={oy} r="3.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <path d="M 76 114 A 30 30 0 0 0 72 99" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 65 114 A 19 19 0 0 0 55.5 97.5" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={80} y={108} fontSize="8" fill={Q_MUTED}>30°</text>
          <text x={54} y={90} fontSize="8" fill={Q_MUTED} textAnchor="end">60°</text>
          <text x={ox + 50} y={oy - 23} fontSize="9" fill={Q_ACCENT}>
            A (v<Sub>0</Sub>)
          </text>
          <text x={ox + 29} y={oy - 48} fontSize="9" fill={Q_INK}>
            B (v<Sub>0</Sub>)
          </text>
        </g>
      );
    }

    /* ── ME-03: inclined-plane projectile ── */
    case "me03v1": {
      // 30° slope rising right from O(38,116) to (194,26), launch at 60° to horizontal (30° above slope)
      return (
        <g>
          <polygon points="38,116 194,26 194,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={20} y1={116} x2={236} y2={116} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={38} y1={116} x2={64} y2={71} color={Q_ACCENT} width={1.6} />
          <circle cx={38} cy={116} r="3.2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={142} cy={56} r="2.2" fill={Q_INK} />
          <path d="M 68 116 A 30 30 0 0 0 64 101" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 60.5 103 A 26 26 0 0 0 51 93.5" fill="none" stroke={Q_ACCENT} strokeWidth="0.9" />
          <text x={71} y={112} fontSize="8" fill={Q_MUTED}>30°</text>
          <text x={59} y={92} fontSize="8" fill={Q_ACCENT}>30°</text>
          <text x={32} y={128} fontSize="8.5" fill={Q_INK} textAnchor="middle">O</text>
          <text x={136} y={50} fontSize="8.5" fill={Q_INK} textAnchor="end">P</text>
          <text x={67} y={69} fontSize="9.5" fill={Q_ACCENT}>v<Sub>0</Sub></text>
        </g>
      );
    }

    case "me03v2": {
      // 30° right-downward slope from O(42,28) to (198,118), horizontal launch v0 to P
      return (
        <g>
          <polygon points="42,28 42,118 198,118" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={22} y1={118} x2={236} y2={118} stroke={Q_INK} strokeWidth="1.3" />
          <line x1={42} y1={28} x2={118} y2={28} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="3 2.5" />
          <path d="M 42 28 Q 98 28 154 92.7" fill="none" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3.5 3" />
          <QArrow x1={42} y1={28} x2={86} y2={28} color={Q_ACCENT} width={1.6} />
          <circle cx={42} cy={28} r="3.2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={154} cy={92.7} r="2.2" fill={Q_INK} />
          <path d="M 70 28 A 28 28 0 0 1 66.2 42" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={73} y={44} fontSize="7.5" fill={Q_MUTED}>30°</text>
          <text x={32} y={29} fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <text x={87} y={22} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">v<Sub>0</Sub></text>
          <text x={161} y={90} fontSize="8.5" fill={Q_INK}>P</text>
        </g>
      );
    }

    case "me03v3": {
      // 45° slope from O(56,116) to (150,22), perpendicular hit at P(122,50), exact Bezier Q(89,17)
      return (
        <g>
          <polygon points="56,116 150,22 150,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={26} y1={116} x2={228} y2={116} stroke={Q_INK} strokeWidth="1.3" />
          <path d="M 56 116 Q 89 17 122 50" fill="none" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3.5 3" />
          <QArrow x1={56} y1={116} x2={71.2} y2={70.5} color={Q_ACCENT} width={1.6} />
          <circle cx={56} cy={116} r="3.2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={122} cy={50} r="2.2" fill={Q_INK} />
          {/* Right-angle marker at P */}
          <polyline points="118.1,46.1 114.2,50 118.1,53.9" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 82 116 A 26 26 0 0 0 74.4 97.6" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 73.7 98.3 A 25 25 0 0 0 64 92.3" fill="none" stroke={Q_ACCENT} strokeWidth="0.9" />
          <text x={84} y={111} fontSize="8" fill={Q_MUTED}>45°</text>
          <text x={69} y={91} fontSize="8.5" fill={Q_ACCENT}>α</text>
          <text x={49} y={128} fontSize="8.5" fill={Q_INK} textAnchor="middle">O</text>
          <text x={127} y={58} fontSize="8.5" fill={Q_INK}>P</text>
          <text x={66} y={68} fontSize="9.5" fill={Q_ACCENT} textAnchor="end">v<Sub>0</Sub></text>
        </g>
      );
    }

    /* ── ME-04: monkey hunting ── */
    case "me04": {
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <line x1={36} y1={114} x2={188} y2={36} stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3.5 3" />
          <line x1={188} y1={70} x2={188} y2={114} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="2.5 2.5" />
          <line x1={194} y1={36} x2={203} y2={36} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <QArrow x1={36} y1={114} x2={82} y2={90.4} color={Q_ACCENT} width={1.6} />
          <QArrow x1={188} y1={43} x2={188} y2={66} color={Q_MUTED} width={1.2} dash="2.5 2" />
          <circle cx={36} cy={114} r="3.4" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={188} cy={36} r="5.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x={30} y={126} fontSize="8.5" fill={Q_INK} textAnchor="middle">O</text>
          <text x={78} y={84} fontSize="9.5" fill={Q_ACCENT}>v<Sub>0</Sub></text>
          <text x={188} y={26} fontSize="8.5" fill={Q_INK} textAnchor="middle">目標 (L, h)</text>
          <DimH x1={36} x2={188} y={119.5} label="L" tickTop={114} />
          <DimV x={200} y1={36} y2={114} label="h" side="right" />
        </g>
      );
    }

    case "me04v3": {
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <line x1={36} y1={114} x2={188} y2={36} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3.5 3" />
          <line x1={188} y1={70} x2={188} y2={114} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="2.5 2.5" />
          <line x1={194} y1={36} x2={203} y2={36} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          <QArrow x1={36} y1={114} x2={84} y2={97} color={Q_ACCENT} width={1.6} />
          <QArrow x1={188} y1={42} x2={188} y2={66} color={Q_ACCENT} width={1.5} />
          <path d="M 66 114 A 30 30 0 0 0 64.3 104" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <circle cx={36} cy={114} r="3.4" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={188} cy={36} r="5.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x={30} y={126} fontSize="8.5" fill={Q_INK} textAnchor="middle">O</text>
          <text x={70} y={111} fontSize="8.5" fill={Q_INK}>θ</text>
          <text x={88} y={100} fontSize="9.5" fill={Q_ACCENT}>v<Sub>0</Sub></text>
          <text x={182} y={57} fontSize="9" fill={Q_ACCENT} textAnchor="end">u</text>
          <text x={188} y={26} fontSize="8.5" fill={Q_INK} textAnchor="middle">目標 (L, h)</text>
          <DimH x1={36} x2={188} y={119.5} label="L" tickTop={114} />
          <DimV x={200} y1={36} y2={114} label="h" side="right" />
        </g>
      );
    }

    /* ── ME-05: static friction (NO friction/normal/mg decomposition) ── */
    case "me05v1": {
      return (
        <g>
          <QHatchWall x1={26} y1={96} x2={234} y2={96} count={19} dx={-4} dy={5} />
          <rect x={82} y={62} width={54} height={34} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={136} y1={79} x2={188} y2={79} color={Q_ACCENT} width={1.7} />
          <text x={109} y={82} fontSize="10" fill={Q_INK} textAnchor="middle">m</text>
          <text x={188} y={72} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={130} y={114} fontSize="8" fill={Q_MUTED} textAnchor="middle">粗い床 (μ, μ′)</text>
        </g>
      );
    }

    case "me05v2": {
      // 30° rough incline from (44,116) to (200,26)
      return (
        <g>
          <polygon points="44,116 200,26 200,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.1" />
          <QHatchWall x1={44} y1={116} x2={200} y2={26} count={14} dx={2} dy={5} />
          <line x1={24} y1={116} x2={234} y2={116} stroke={Q_INK} strokeWidth="1.2" />
          <g transform="translate(114,75.6) rotate(-30)">
            <rect x={-19} y={-24} width={38} height={24} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <text x={0} y={-8.5} fontSize="9.5" fill={Q_INK} textAnchor="middle">m</text>
            <QArrow x1={19} y1={-12} x2={58} y2={-12} color={Q_ACCENT} width={1.6} />
            <text x={58} y={-18} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          </g>
          <path d="M 74 116 A 30 30 0 0 0 70 101" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={78} y={112} fontSize="8" fill={Q_MUTED}>30°</text>
          <text x={156} y={92} fontSize="8" fill={Q_MUTED} textAnchor="middle">粗い斜面 (μ)</text>
        </g>
      );
    }

    case "me05v3": {
      return (
        <g>
          <QHatchWall x1={164} y1={20} x2={164} y2={120} count={11} dx={5} dy={4} />
          <rect x={128} y={46} width={36} height={48} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={76} y1={70} x2={128} y2={70} color={Q_ACCENT} width={1.7} />
          <text x={146} y={73} fontSize="10" fill={Q_INK} textAnchor="middle">m</text>
          <text x={96} y={62} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={198} y={73} fontSize="8" fill={Q_MUTED} textAnchor="middle">粗い壁</text>
          <text x={198} y={84} fontSize="8" fill={Q_MUTED} textAnchor="middle">(μ)</text>
        </g>
      );
    }

    /* ── ME-06: two blocks (NO internal R/T arrows) ── */
    case "me06v1": {
      return (
        <g>
          <line x1={22} y1={96} x2={236} y2={96} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={92} y={62} width={38} height={34} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={130} y={62} width={52} height={34} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={44} y1={79} x2={92} y2={79} color={Q_ACCENT} width={1.7} />
          <text x={64} y={71} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={111} y={79} fontSize="9.5" fill={Q_INK} textAnchor="middle">A</text>
          <text x={111} y={90} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={156} y={79} fontSize="9.5" fill={Q_INK} textAnchor="middle">B</text>
          <text x={156} y={90} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <text x={130} y={114} fontSize="8" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me06v2": {
      return (
        <g>
          <line x1={22} y1={96} x2={236} y2={96} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={44} y={62} width={52} height={34} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <line x1={96} y1={80} x2={140} y2={80} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={140} y={66} width={34} height={30} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={174} y1={81} x2={222} y2={81} color={Q_ACCENT} width={1.7} />
          <text x={200} y={73} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={70} y={79} fontSize="9.5" fill={Q_INK} textAnchor="middle">A</text>
          <text x={70} y={90} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={157} y={80} fontSize="9.5" fill={Q_INK} textAnchor="middle">B</text>
          <text x={157} y={91} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <text x={130} y={114} fontSize="8" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me06v3": {
      // A upper, B lower tied by string on 30° rough incline
      return (
        <g>
          <polygon points="40,116 196,26 196,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.1" />
          <QHatchWall x1={40} y1={116} x2={196} y2={26} count={14} dx={2} dy={5} />
          <line x1={22} y1={116} x2={234} y2={116} stroke={Q_INK} strokeWidth="1.2" />
          <g transform="translate(118,71) rotate(-30)">
            <rect x={-44} y={-22} width={32} height={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <line x1={-12} y1={-11} x2={14} y2={-11} stroke={Q_INK} strokeWidth="1.2" />
            <rect x={14} y={-22} width={32} height={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <text x={-28} y={-7.5} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
            <text x={30} y={-7.5} fontSize="9" fill={Q_INK} textAnchor="middle">A</text>
            <text x={-28} y={-27} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">μ′<Sub>B</Sub></text>
            <text x={30} y={-27} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">μ′<Sub>A</Sub></text>
          </g>
          <path d="M 70 116 A 30 30 0 0 0 66 101" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={74} y={112} fontSize="8" fill={Q_MUTED}>30°</text>
        </g>
      );
    }

    /* ── ME-07: fixed pulley systems (NO tension/mg arrows) ── */
    case "me07v1": {
      return (
        <g>
          <QHatchWall x1={82} y1={18} x2={178} y2={18} count={9} dx={3} dy={-4} />
          <line x1={130} y1={18} x2={130} y2={38} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx={130} cy={38} r={18} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <circle cx={130} cy={38} r="2.2" fill={Q_INK} />
          <line x1={112} y1={38} x2={112} y2={84} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={148} y1={38} x2={148} y2={66} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={97} y={84} width={30} height={28} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <rect x={136} y={66} width={24} height={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={112} y={98} fontSize="9.5" fill={Q_INK} textAnchor="middle">A</text>
          <text x={112} y={108} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={148} y={77} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
          <text x={148} y={85.5} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
        </g>
      );
    }

    case "me07v2": {
      return (
        <g>
          <polygon points="34,58 172,58 172,122 34,122" fill={Q_FILL} stroke="none" />
          <polyline points="34,58 172,58 172,122" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          <line x1={172} y1={58} x2={180} y2={50} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx={180} cy={50} r={9} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={180} cy={50} r="1.8" fill={Q_INK} />
          <rect x={68} y={32} width={44} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <line x1={112} y1={41} x2={180} y2={41} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={189} y1={50} x2={189} y2={84} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={177} y={84} width={24} height={24} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={90} y={45} fontSize="9.5" fill={Q_INK} textAnchor="middle">A</text>
          <text x={90} y={54.5} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={189} y={96} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
          <text x={189} y={105} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
        </g>
      );
    }

    case "me07v3": {
      // 30° smooth slope from (42,116) to (186,33), pulley at (185,31)
      return (
        <g>
          <polygon points="42,116 186,33 186,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={22} y1={116} x2={234} y2={116} stroke={Q_INK} strokeWidth="1.3" />
          <line x1={186} y1={33} x2={192} y2={27} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx={192} cy={27} r={8.5} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={192} cy={27} r="1.7" fill={Q_INK} />
          <g transform="translate(114,74.5) rotate(-30)">
            <rect x={-19} y={-22} width={38} height={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <text x={0} y={-10} fontSize="9" fill={Q_INK} textAnchor="middle">A</text>
            <text x={0} y={-2.5} fontSize="6.8" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          </g>
          {/* String parallel to slope tangent into pulley top-left (187.8,19.6) */}
          <line x1={124.9} y1={55.5} x2={187.8} y2={19.6} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={200.5} y1={27} x2={200.5} y2={74} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={189.5} y={74} width={22} height={22} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={200.5} y={85} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
          <text x={200.5} y={93.5} fontSize="6.8" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <path d="M 72 116 A 30 30 0 0 0 68 101" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={76} y={112} fontSize="8" fill={Q_MUTED}>30°</text>
        </g>
      );
    }

    /* ── ME-08: movable pulley systems ── */
    case "me08v1": {
      return (
        <g>
          <QHatchWall x1={58} y1={18} x2={198} y2={18} count={13} dx={3} dy={-4} />
          {/* Fixed string anchor at (94,18) down to P(108,66) r=14 */}
          <line x1={94} y1={18} x2={94} y2={66} stroke={Q_INK} strokeWidth="1.2" />
          {/* Right side of P up to fixed pulley (138,38) r=16 */}
          <line x1={122} y1={38} x2={122} y2={66} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={138} y1={18} x2={138} y2={38} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx={138} cy={38} r={16} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={138} cy={38} r="2" fill={Q_INK} />
          {/* Movable pulley P */}
          <circle cx={108} cy={66} r={14} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={108} cy={66} r="2" fill={Q_INK} />
          <line x1={108} y1={66} x2={108} y2={92} stroke={Q_INK} strokeWidth="1.3" />
          {/* String down to A */}
          <line x1={154} y1={38} x2={154} y2={76} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={94} y={92} width={28} height={26} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={141} y={76} width={26} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={87} y={69} fontSize="8.5" fill={Q_INK} textAnchor="end">P</text>
          <text x={108} y={105} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
          <text x={108} y={114.5} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <text x={154} y={89} fontSize="9" fill={Q_INK} textAnchor="middle">A</text>
          <text x={154} y={98.5} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
        </g>
      );
    }

    case "me08v2": {
      // Fixed pulley at (116,36) r=16 -> A at x=100, movable P at (132,72) r=14 -> B at x=118, C at x=146
      return (
        <g>
          <QHatchWall x1={54} y1={16} x2={204} y2={16} count={14} dx={3} dy={-4} />
          <line x1={116} y1={16} x2={116} y2={36} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx={116} cy={36} r={16} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={116} cy={36} r="2.2" fill={Q_INK} />
          {/* Left string to A */}
          <line x1={100} y1={36} x2={100} y2={64} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={87} y={64} width={26} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right string to P */}
          <line x1={132} y1={36} x2={132} y2={72} stroke={Q_INK} strokeWidth="1.2" />
          <circle cx={132} cy={72} r={14} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={132} cy={72} r="2" fill={Q_INK} />
          {/* Second string over P to B & C */}
          <line x1={118} y1={72} x2={118} y2={100} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={146} y1={72} x2={146} y2={92} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={107} y={100} width={22} height={22} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <rect x={135} y={92} width={22} height={22} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <text x={151} y={70} fontSize="8.5" fill={Q_INK}>P</text>
          <text x={100} y={77} fontSize="9" fill={Q_INK} textAnchor="middle">A</text>
          <text x={100} y={86.5} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={118} y={111} fontSize="8.5" fill={Q_INK} textAnchor="middle">B</text>
          <text x={118} y={119} fontSize="6.5" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <text x={146} y={103} fontSize="8.5" fill={Q_INK} textAnchor="middle">C</text>
          <text x={146} y={111} fontSize="6.5" fill={Q_MUTED} textAnchor="middle">m<Sub>C</Sub></text>
        </g>
      );
    }

    case "me08v3": {
      // Table block A (x=36..80, y=42..74), movable P attached right at (92,52) r=10.
      // Upper string from fixed point (186,42) left to (92,42), wraps P, lower string (92,62) right to fixed pulley (186,72) r=10, down to B at x=196.
      return (
        <g>
          {/* Table */}
          <polygon points="18,74 176,74 176,124 18,124" fill={Q_FILL} stroke="none" />
          <polyline points="18,74 176,74 176,124" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          {/* Vertical dashed reference for x = d (masked behind pulley and box B) */}
          <line x1={186} y1={48} x2={186} y2={118} stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2.5 2.5" />
          {/* Fixed wall/anchor post above table right edge */}
          <QHatchWall x1={186} y1={24} x2={186} y2={48} count={4} dx={4} dy={3} />
          <circle cx={186} cy={42} r="2.2" fill={Q_INK} />
          {/* Block A */}
          <rect x={36} y={42} width={44} height={32} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          {/* Bracket from A to movable pulley P */}
          <line x1={80} y1={52} x2={92} y2={52} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx={92} cy={52} r={10} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={92} cy={52} r="1.8" fill={Q_INK} />
          {/* Fixed pulley clear of table right edge */}
          <line x1={176} y1={74} x2={186} y2={72} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx={186} cy={72} r={10} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={186} cy={72} r="1.8" fill={Q_INK} />
          {/* String: fixed (186,42) -> (92,42) -> around left of P -> (92,62) -> (186,62) -> over fixed pulley -> (196,72) -> B */}
          <line x1={186} y1={42} x2={92} y2={42} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={92} y1={62} x2={186} y2={62} stroke={Q_INK} strokeWidth="1.2" />
          <line x1={196} y1={72} x2={196} y2={90} stroke={Q_INK} strokeWidth="1.2" />
          {/* Hanging block B */}
          <rect x={184} y={90} width={24} height={24} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={58} y={58} fontSize="9.5" fill={Q_INK} textAnchor="middle">A</text>
          <text x={58} y={68} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">m<Sub>A</Sub></text>
          <text x={92} y={36} fontSize="8.5" fill={Q_INK} textAnchor="middle">P</text>
          <text x={186} y={20} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">固定点</text>
          <text x={196} y={102} fontSize="9" fill={Q_INK} textAnchor="middle">B</text>
          <text x={196} y={111} fontSize="7" fill={Q_MUTED} textAnchor="middle">m<Sub>B</Sub></text>
          <text x={186} y={126} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">x = d</text>
        </g>
      );
    }

    /* ── ME-09: stacked blocks (exact object pulled per variant!) ── */
    case "me09v1": {
      return (
        <g>
          <line x1={22} y1={104} x2={236} y2={104} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={52} y={78} width={116} height={26} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={86} y={52} width={48} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={168} y1={91} x2={218} y2={91} color={Q_ACCENT} width={1.7} />
          <text x={196} y={83} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={110} y={68} fontSize="9" fill={Q_INK} textAnchor="middle">A (m)</text>
          <text x={110} y={94} fontSize="9" fill={Q_INK} textAnchor="middle">B (M)</text>
          <text x={156} y={72} fontSize="7.5" fill={Q_MUTED}>μ, μ′</text>
          <text x={130} y={120} fontSize="8" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me09v2": {
      return (
        <g>
          <line x1={22} y1={104} x2={236} y2={104} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={52} y={78} width={116} height={26} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={86} y={52} width={48} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={134} y1={65} x2={196} y2={65} color={Q_ACCENT} width={1.7} />
          <text x={168} y={57} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={110} y={68} fontSize="9" fill={Q_INK} textAnchor="middle">A (m)</text>
          <text x={110} y={94} fontSize="9" fill={Q_INK} textAnchor="middle">B (M)</text>
          <text x={156} y={74} fontSize="7.5" fill={Q_MUTED}>μ, μ′</text>
          <text x={130} y={120} fontSize="8" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me09v3": {
      return (
        <g>
          <QHatchWall x1={22} y1={104} x2={236} y2={104} count={19} dx={-4} dy={5} />
          <rect x={52} y={78} width={116} height={26} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={86} y={52} width={48} height={26} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={168} y1={91} x2={218} y2={91} color={Q_ACCENT} width={1.7} />
          <text x={196} y={83} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={110} y={68} fontSize="9" fill={Q_INK} textAnchor="middle">A (m)</text>
          <text x={110} y={94} fontSize="9" fill={Q_INK} textAnchor="middle">B (M)</text>
          <text x={156} y={72} fontSize="7.5" fill={Q_MUTED}>μ</text>
          <text x={130} y={122} fontSize="8" fill={Q_MUTED} textAnchor="middle">粗い床 (μ<Sub>0</Sub>, μ′<Sub>0</Sub>)</text>
        </g>
      );
    }

    /* ── ME-10: rigid body equilibrium ── */
    case "me10v1": {
      return (
        <g>
          <QHatchWall x1={30} y1={112} x2={192} y2={112} count={14} dx={-4} dy={5} />
          <line x1={192} y1={20} x2={192} y2={112} stroke={Q_INK} strokeWidth="1.6" />
          <line x1={74} y1={110} x2={190} y2={32} stroke={Q_INK} strokeWidth="5" strokeLinecap="round" />
          <line x1={74} y1={110} x2={190} y2={32} stroke={Q_FILL} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 104 112 A 30 30 0 0 0 99 95" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={108} y={107} fontSize="8.5" fill={Q_INK}>θ</text>
          <text x={66} y={108} fontSize="8.5" fill={Q_INK} textAnchor="end">A</text>
          <text x={198} y={34} fontSize="8.5" fill={Q_INK}>B</text>
          <text x={122} y={65} fontSize="8" fill={Q_MUTED} textAnchor="end">M, L</text>
          <text x={124} y={127} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">粗い床</text>
          <text x={200} y={76} fontSize="7.5" fill={Q_MUTED}>滑らかな壁</text>
        </g>
      );
    }

    case "me10v2": {
      return (
        <g>
          <QHatchWall x1={52} y1={18} x2={52} y2={118} count={10} dx={-5} dy={4} />
          <rect x={52} y={88} width={138} height={7} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <circle cx={52} cy={91.5} r="4.2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx={52} cy={91.5} r="1.4" fill={Q_INK} />
          <circle cx={52} cy={32} r="2.2" fill={Q_INK} />
          <line x1={52} y1={32} x2={190} y2={88} stroke={Q_INK} strokeWidth="1.2" />
          <path d="M 162 88 A 28 28 0 0 1 164.3 77.5" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={156} y={84} fontSize="8.5" fill={Q_INK} textAnchor="end">θ</text>
          <text x={60} y={107} fontSize="8.5" fill={Q_INK}>A</text>
          <text x={196} y={95} fontSize="8.5" fill={Q_INK}>B</text>
          <text x={60} y={34} fontSize="8.5" fill={Q_INK}>C</text>
          <text x={121} y={107} fontSize="8" fill={Q_MUTED} textAnchor="middle">M, L</text>
        </g>
      );
    }

    case "me10v3": {
      return (
        <g>
          <line x1={22} y1={94} x2={236} y2={94} stroke={Q_INK} strokeWidth="1.2" />
          <rect x={36} y={70} width={176} height={8} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          {/* Supports P (80) and Q (168) */}
          <polygon points="80,78 73,94 87,94" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <polygon points="168,78 161,94 175,94" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          {/* Weight m at B */}
          <rect x={202.5} y={50} width={19} height={20} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={212} y={63} fontSize="9" fill={Q_INK} textAnchor="middle">m</text>
          <text x={32} y={77} fontSize="8.5" fill={Q_INK} textAnchor="end">A</text>
          <text x={225} y={77} fontSize="8.5" fill={Q_INK}>B</text>
          <text x={80} y={65} fontSize="8.5" fill={Q_INK} textAnchor="middle">P</text>
          <text x={168} y={65} fontSize="8.5" fill={Q_INK} textAnchor="middle">Q</text>
          <text x={124} y={65} fontSize="8" fill={Q_MUTED} textAnchor="middle">M</text>
          <DimH x1={36} x2={80} y={108} label="L/4" tickTop={78} />
          <DimH x1={80} x2={168} y={108} label="L/2" tickTop={94} />
          <DimH x1={168} x2={212} y={108} label="L/4" tickTop={78} />
        </g>
      );
    }

    /* ── ME-11: sliding vs tipping ── */
    case "me11v1": {
      return (
        <g>
          <QHatchWall x1={26} y1={110} x2={234} y2={110} count={19} dx={-4} dy={5} />
          <rect x={112} y={34} width={38} height={76} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={62} y1={34} x2={112} y2={34} color={Q_ACCENT} width={1.7} />
          <text x={84} y={28} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={131} y={76} fontSize="9.5" fill={Q_INK} textAnchor="middle">M</text>
          <DimH x1={112} x2={150} y={119} label="2a" />
          <DimV x={162} y1={34} y2={110} label="2b = h" side="right" />
          <text x={58} y={126} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">μ = 0.40</text>
        </g>
      );
    }

    case "me11v2": {
      return (
        <g>
          <QHatchWall x1={26} y1={110} x2={234} y2={110} count={19} dx={-4} dy={5} />
          <rect x={102} y={38} width={54} height={72} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={54} y1={38} x2={102} y2={38} color={Q_ACCENT} width={1.7} />
          <text x={74} y={31} fontSize="9.5" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x={129} y={78} fontSize="9.5" fill={Q_INK} textAnchor="middle">M</text>
          <DimH x1={102} x2={156} y={119} label="2a" />
          <DimV x={168} y1={38} y2={110} label="2b = h" side="right" />
          <text x={58} y={126} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">μ = 0.25</text>
        </g>
      );
    }

    case "me11v3": {
      return (
        <g>
          <line x1={24} y1={116} x2={232} y2={116} stroke={Q_INK} strokeWidth="1.2" />
          <g transform="translate(46,116) rotate(-26)">
            <QHatchWall x1={0} y1={0} x2={172} y2={0} count={14} dx={-2} dy={5} />
            <rect x={68} y={-48} width={32} height={48} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
            <text x={84} y={-21} fontSize="9" fill={Q_INK} textAnchor="middle">M</text>
            <text x={84} y={-53} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">2a</text>
            <text x={106} y={-21} fontSize="7.5" fill={Q_MUTED}>2b</text>
          </g>
          <path d="M 78 116 A 32 32 0 0 0 74.8 102" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={83} y={112} fontSize="8.5" fill={Q_INK}>θ</text>
          <text x={196} y={96} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">粗い板 (μ)</text>
        </g>
      );
    }

    /* ── ME-12: cutouts & center of mass ── */
    case "me12v1": {
      return (
        <g>
          <circle cx={120} cy={70} r={46} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <circle cx={143} cy={70} r={23} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" strokeDasharray="3 2" />
          <QAxes ox={120} oy={70} xEnd={204} yEnd={16} xLabel="x" yLabel="y" />
          <line x1={120} y1={70} x2={87.5} y2={37.5} stroke={Q_MUTED} strokeWidth="0.9" />
          <line x1={143} y1={70} x2={159.2} y2={53.8} stroke={Q_MUTED} strokeWidth="0.9" />
          <circle cx={120} cy={70} r="2" fill={Q_INK} />
          <circle cx={143} cy={70} r="1.8" fill={Q_MUTED} />
          <text x={111} y={81} fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <text x={92} y={60} fontSize="8.5" fill={Q_INK}>R</text>
          <text x={140} y={58} fontSize="7.5" fill={Q_INK}>R/2</text>
        </g>
      );
    }

    case "me12v2": {
      // Square 2a x 2a centered (120,70), a=42, top-right quadrant removed
      return (
        <g>
          <path
            d="M 78 28 L 120 28 L 120 70 L 162 70 L 162 112 L 78 112 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth="1.3"
          />
          <polyline points="120,28 162,28 162,70" fill="none" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <QAxes ox={120} oy={70} xEnd={200} yEnd={16} xLabel="x" yLabel="y" />
          <circle cx={120} cy={70} r="2" fill={Q_INK} />
          <text x={114} y={81} fontSize="8" fill={Q_INK} textAnchor="end">O</text>
          <text x={167} y={81} fontSize="8" fill={Q_INK} textAnchor="start">a</text>
          <text x={71} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">-a</text>
          <text x={115} y={32} fontSize="8" fill={Q_INK} textAnchor="end">a</text>
        </g>
      );
    }

    case "me12v3": {
      // Square 2L x 2L centered (120,70), L=42, triangle (0,0),(L,L),(L,-L) removed
      return (
        <g>
          <path
            d="M 78 28 L 162 28 L 120 70 L 162 112 L 78 112 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth="1.3"
          />
          <line x1={162} y1={28} x2={162} y2={112} stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <QAxes ox={120} oy={70} xEnd={202} yEnd={16} xLabel="x" yLabel="y" />
          <circle cx={120} cy={70} r="2" fill={Q_INK} />
          <text x={114} y={81} fontSize="8" fill={Q_INK} textAnchor="end">O</text>
          <text x={167} y={28} fontSize="7.5" fill={Q_INK}>(L, L)</text>
          <text x={167} y={115} fontSize="7.5" fill={Q_INK}>(L, -L)</text>
          <text x={72} y={81} fontSize="8" fill={Q_INK} textAnchor="end">-L</text>
        </g>
      );
    }

    /* ── ME-13: energy + friction ── */
    case "me13v1": {
      return (
        <g>
          <path d="M 38 36 C 54 78 72 100 108 100 L 38 100 Z" fill={Q_FILL} stroke="none" />
          <path d="M 38 36 C 54 78 72 100 108 100" fill="none" stroke={Q_INK} strokeWidth="1.4" />
          <QHatchWall x1={108} y1={100} x2={232} y2={100} count={11} dx={-4} dy={5} />
          <line x1={38} y1={100} x2={108} y2={100} stroke={Q_INK} strokeWidth="1.2" />
          <g transform="translate(38,36) rotate(69)">
            <rect x={0} y={-10} width={12} height={10} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          </g>
          <rect x={188} y={87} width={16} height={13} fill="none" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="2.5 2" />
          <text x={54} y={37} fontSize="8.5" fill={Q_INK}>m</text>
          <DimV x={28} y1={36} y2={100} label="h" side="left" />
          <DimH x1={108} x2={196} y={116} label="d" tickTop={100} />
          <text x={150} y={92} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">粗い床 (μ′)</text>
        </g>
      );
    }

    case "me13v2": {
      return (
        <g>
          <polygon points="40,116 196,26 196,116" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.1" />
          <QHatchWall x1={40} y1={116} x2={196} y2={26} count={14} dx={2} dy={5} />
          <line x1={22} y1={116} x2={234} y2={116} stroke={Q_INK} strokeWidth="1.2" />
          <g transform="translate(68,99.8) rotate(-30)">
            <rect x={-14} y={-18} width={28} height={18} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <text x={0} y={-6} fontSize="9" fill={Q_INK} textAnchor="middle">m</text>
            <QArrow x1={14} y1={-9} x2={48} y2={-9} color={Q_ACCENT} width={1.6} />
            <text x={49} y={-14} fontSize="9" fill={Q_ACCENT} textAnchor="middle">v<Sub>0</Sub></text>
          </g>
          <path d="M 70 116 A 30 30 0 0 0 66 101" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={74} y={112} fontSize="8" fill={Q_MUTED}>30°</text>
          <text x={156} y={92} fontSize="8" fill={Q_MUTED} textAnchor="middle">粗い斜面 (μ′)</text>
        </g>
      );
    }

    /* ── ME-14: vertical springs ── */
    case "me14v1": {
      return (
        <g>
          <QHatchWall x1={82} y1={18} x2={178} y2={18} count={9} dx={3} dy={-4} />
          <QSpring x1={130} y1={18} x2={130} y2={76} coils={6} amp={6} />
          <line x1={74} y1={76} x2={188} y2={76} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <rect x={115} y={76} width={30} height={24} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x={130} y={92} fontSize="9.5" fill={Q_INK} textAnchor="middle">m</text>
          <text x={116} y={50} fontSize="9" fill={Q_INK} textAnchor="end">k</text>
          <text x={192} y={79} fontSize="8" fill={Q_MUTED}>自然長</text>
        </g>
      );
    }

    case "me14v2": {
      return (
        <g>
          <QHatchWall x1={68} y1={116} x2={192} y2={116} count={11} dx={-4} dy={5} />
          <QSpring x1={130} y1={116} x2={130} y2={68} coils={5} amp={6} />
          <line x1={96} y1={36} x2={118} y2={36} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="2.5 2.5" />
          <line x1={80} y1={68} x2={180} y2={68} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <rect x={118} y={20} width={24} height={16} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x={130} y={31.5} fontSize="9" fill={Q_INK} textAnchor="middle">m</text>
          <text x={116} y={96} fontSize="9" fill={Q_INK} textAnchor="end">k</text>
          <text x={184} y={71} fontSize="8" fill={Q_MUTED}>自然長</text>
          <DimV x={100} y1={36} y2={68} label="h" side="left" />
        </g>
      );
    }

    case "me14v3": {
      return (
        <g>
          <QHatchWall x1={82} y1={16} x2={178} y2={16} count={9} dx={3} dy={-4} />
          <QSpring x1={130} y1={16} x2={130} y2={70} coils={6} amp={5.5} />
          <line x1={74} y1={46} x2={186} y2={46} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="3 2.5" />
          <line x1={74} y1={70} x2={186} y2={70} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="3 2.5" />
          <line x1={74} y1={102} x2={186} y2={102} stroke={Q_GUIDE} strokeWidth="0.8" strokeDasharray="2.5 2.5" />
          <rect x={116} y={70} width={28} height={22} fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <rect x={116} y={102} width={28} height={22} fill="none" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="2.5 2" />
          <text x={130} y={84.5} fontSize="9" fill={Q_INK} textAnchor="middle">m</text>
          <text x={114} y={36} fontSize="8.5" fill={Q_INK} textAnchor="end">k</text>
          <text x={190} y={49} fontSize="7.5" fill={Q_MUTED}>自然長</text>
          <text x={190} y={73} fontSize="7.5" fill={Q_MUTED}>つり合い</text>
          <DimV x={92} y1={46} y2={70} label={<>x<Sub>0</Sub></>} side="left" />
          <DimV x={92} y1={70} y2={102} label="d" side="left" />
        </g>
      );
    }

    /* ── ME-16: oblique bounce ── */
    case "me16v1": {
      return (
        <g>
          <line x1={22} y1={106} x2={236} y2={106} stroke={Q_INK} strokeWidth="1.4" />
          <QArrow x1={90} y1={36.7} x2={129} y2={104.2} color={Q_ACCENT} width={1.6} />
          <QArrow x1={131} y1={105.3} x2={170} y2={78.3} color={Q_INK} width={1.6} />
          <circle cx={130} cy={106} r="2.2" fill={Q_INK} />
          <path d="M 104 106 A 26 26 0 0 1 117 83.5" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 162 106 A 32 32 0 0 0 156.4 87.8" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={100} y={96} fontSize="8.5" fill={Q_INK} textAnchor="end">θ</text>
          <text x={165} y={98} fontSize="8.5" fill={Q_INK}>φ</text>
          <text x={85} y={34} fontSize="9.5" fill={Q_ACCENT} textAnchor="end">v<Sub>0</Sub></text>
          <text x={174} y={76} fontSize="9.5" fill={Q_INK}>v′</text>
          <text x={130} y={122} fontSize="8" fill={Q_MUTED} textAnchor="middle">滑らかな床 (e)</text>
        </g>
      );
    }

    case "me16v2": {
      return (
        <g>
          <line x1={186} y1={18} x2={186} y2={122} stroke={Q_INK} strokeWidth="1.5" />
          <line x1={62} y1={70} x2={186} y2={70} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3.5 3" />
          <QArrow x1={108} y1={25} x2={184.5} y2={69.1} color={Q_ACCENT} width={1.6} />
          <QArrow x1={184.5} y1={70.9} x2={140} y2={116} color={Q_INK} width={1.6} />
          <circle cx={186} cy={70} r="2.2" fill={Q_INK} />
          <path d="M 152 70 A 34 34 0 0 1 156.5 53" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <path d="M 160 70 A 26 26 0 0 0 167.5 88.5" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={144} y={61} fontSize="8.5" fill={Q_INK} textAnchor="end">θ<Sub>i</Sub></text>
          <text x={156} y={88} fontSize="8.5" fill={Q_INK} textAnchor="end">θ<Sub>r</Sub></text>
          <text x={102} y={24} fontSize="9.5" fill={Q_ACCENT} textAnchor="end">v<Sub>0</Sub></text>
          <text x={132} y={120} fontSize="9.5" fill={Q_INK} textAnchor="end">v′</text>
          <text x={66} y={64} fontSize="7.5" fill={Q_MUTED}>法線</text>
          <text x={194} y={73} fontSize="8" fill={Q_MUTED}>壁 (e)</text>
        </g>
      );
    }

    /* ── ME-17: moving curved ramps / wedge ── */
    case "me17v1": {
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <path
            d="M 68 38 C 82 94 128 114 184 114 L 68 114 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth="1.3"
          />
          <circle cx={74} cy={36.8} r="5.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x={85} y={36} fontSize="8.5" fill={Q_INK}>m</text>
          <text x={96} y={102} fontSize="9.5" fill={Q_INK} textAnchor="middle">M</text>
          <DimV x={54} y1={38} y2={114} label="h" side="left" />
          <text x={130} y={127} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me17v2": {
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <path
            d="M 110 114 C 160 114 196 90 214 40 L 214 114 Z"
            fill={Q_FILL}
            stroke={Q_INK}
            strokeWidth="1.3"
          />
          <rect x={36} y={96} width={26} height={18} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <QArrow x1={62} y1={105} x2={96} y2={105} color={Q_ACCENT} width={1.6} />
          <text x={49} y={108.5} fontSize="9" fill={Q_INK} textAnchor="middle">m</text>
          <text x={80} y={98} fontSize="9" fill={Q_ACCENT} textAnchor="middle">v<Sub>0</Sub></text>
          <text x={188} y={102} fontSize="9.5" fill={Q_INK} textAnchor="middle">M</text>
          <text x={130} y={127} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    case "me17v3": {
      return (
        <g>
          <line x1={20} y1={114} x2={236} y2={114} stroke={Q_INK} strokeWidth="1.3" />
          <polygon points="78,38 206,114 78,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <g transform="translate(88.4,44.2) rotate(30.7)">
            <rect x={-12} y={-14} width={24} height={14} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
            <text x={0} y={-4} fontSize="8.5" fill={Q_INK} textAnchor="middle">m</text>
          </g>
          <path d="M 176 114 A 30 30 0 0 1 180.2 98.7" fill="none" stroke={Q_MUTED} strokeWidth="0.9" />
          <text x={170} y={109} fontSize="8.5" fill={Q_INK} textAnchor="end">θ</text>
          <text x={108} y={98} fontSize="9.5" fill={Q_INK} textAnchor="middle">M</text>
          <DimV x={62} y1={38} y2={114} label="h" side="left" />
          <text x={130} y={127} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">滑らかな水平面</text>
        </g>
      );
    }

    default:
      return null;
  }
}

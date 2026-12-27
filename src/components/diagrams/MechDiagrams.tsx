const INK = "#1F2328";
const MUTED = "#6B7280";
const AXIS = "#9CA3AF";
const ACCENT = "#1E3A5F";
const FILL = "rgba(30,58,95,0.13)";
const OK = "#1F6E43";
const OK_FILL = "rgba(31,110,67,0.14)";
const NG = "#A82A2A";
const NG_FILL = "rgba(168,42,42,0.15)";
const WARN = "#8A5A00";
const WARN_FILL = "rgba(138,90,0,0.13)";

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = ACCENT,
  width = 1.6,
  dash,
  head = 5.5,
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
  const px = -uy;
  const py = ux;
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const hw = head * 0.48;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2 - ux * (head * 0.6)}
        y2={y2 - uy * (head * 0.6)}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dash}
      />
      <polygon
        points={`${x2},${y2} ${bx + px * hw},${by + py * hw} ${bx - px * hw},${by - py * hw}`}
        fill={color}
      />
    </g>
  );
}

function SpringPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils = 6,
  amp = 5.5
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const lead = Math.min(8, len * 0.14);
  const body = len - 2 * lead;
  const pts: string[] = [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `L ${(x1 + ux * lead).toFixed(1)} ${(y1 + uy * lead).toFixed(1)}`,
  ];
  const steps = coils * 2;
  for (let i = 1; i < steps; i++) {
    const t = lead + (body * i) / steps;
    const s = i % 2 === 1 ? amp : -amp;
    pts.push(
      `L ${(x1 + ux * t + px * s).toFixed(1)} ${(y1 + uy * t + py * s).toFixed(1)}`
    );
  }
  pts.push(
    `L ${(x2 - ux * lead).toFixed(1)} ${(y2 - uy * lead).toFixed(1)}`,
    `L ${x2.toFixed(1)} ${y2.toFixed(1)}`
  );
  return pts.join(" ");
}

function RightAngle({
  x,
  y,
  ux,
  uy,
  size = 6,
  color = MUTED,
}: {
  x: number;
  y: number;
  ux: number;
  uy: number;
  size?: number;
  color?: string;
}) {
  const px = -uy;
  const py = ux;
  return (
    <polyline
      points={`${(x + ux * size).toFixed(1)},${(y + uy * size).toFixed(1)} ${(
        x +
        ux * size +
        px * size
      ).toFixed(1)},${(y + uy * size + py * size).toFixed(1)} ${(
        x +
        px * size
      ).toFixed(1)},${(y + py * size).toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth="1"
    />
  );
}

function VtGraph() {
  return (
    <g>
      <polygon points="38,92 90,44 144,44 192,92" fill={OK_FILL} />
      <polygon points="192,92 222,122 222,92" fill={NG_FILL} />
      <Arrow x1={26} y1={92} x2={236} y2={92} color={AXIS} width={1.2} />
      <Arrow x1={38} y1={134} x2={38} y2={20} color={AXIS} width={1.2} />
      <polyline
        points="38,92 90,44 144,44 192,92 222,122"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2.1"
      />
      <polyline
        points="54,77.2 80,77.2 80,53.2"
        fill="none"
        stroke={ACCENT}
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <RightAngle x={80} y={77.2} ux={-1} uy={0} size={5} color={ACCENT} />
      <line x1={90} y1={44} x2={90} y2={92} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1={144} y1={44} x2={144} y2={92} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <text x={236} y={104} fontSize="9.5" fill={MUTED} textAnchor="end">t</text>
      <text x={43} y={26} fontSize="9.5" fill={MUTED}>v</text>
      <text x={29} y={96} fontSize="8.5" fill={MUTED}>0</text>
      <text x={48} y={48} fontSize="9" fill={ACCENT}>傾き a</text>
      <text x={117} y={74} fontSize="9.5" fill={OK} textAnchor="middle">面積 +Δx₁</text>
      <text x={213} y={101} fontSize="8.5" fill={NG} textAnchor="middle">−Δx₂</text>
      <text x={90} y={104} fontSize="8.5" fill={MUTED} textAnchor="middle">t₁</text>
      <text x={144} y={104} fontSize="8.5" fill={MUTED} textAnchor="middle">t₂</text>
      <text x={197} y={88} fontSize="8.5" fill={MUTED} textAnchor="middle">t₃</text>
    </g>
  );
}

function Projectile2D() {
  const pts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const x = 36 + 178 * u;
    const y = 124 - 300 * u * (1 - u);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <g>
      <Arrow x1={26} y1={124} x2={232} y2={124} color={AXIS} width={1.2} />
      <Arrow x1={36} y1={132} x2={36} y2={20} color={AXIS} width={1.2} />
      <polyline points={pts.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.9" />
      {/* Launch v0 and components */}
      <Arrow x1={36} y1={124} x2={64} y2={77} color={ACCENT} width={1.6} />
      <Arrow x1={36} y1={124} x2={64} y2={124} color={OK} width={1.4} />
      <Arrow x1={36} y1={124} x2={36} y2={77} color={NG} width={1.4} />
      <line x1={64} y1={77} x2={64} y2={124} stroke={AXIS} strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1={36} y1={77} x2={64} y2={77} stroke={AXIS} strokeWidth="0.9" strokeDasharray="3 2" />
      <path d="M 52 124 A 16 16 0 0 0 44.2 110.3" fill="none" stroke={WARN} strokeWidth="1.1" />
      {/* Midpoint / apex / descent velocity vectors: constant vx, changing vy */}
      <circle cx={125} cy={49} r="3" fill={ACCENT} />
      <Arrow x1={125} y1={49} x2={153} y2={49} color={OK} width={1.5} />
      <circle cx={178.4} cy={76} r="3" fill={ACCENT} />
      <Arrow x1={178.4} y1={76} x2={206.4} y2={76} color={OK} width={1.4} />
      <Arrow x1={178.4} y1={76} x2={178.4} y2={104.3} color={NG} width={1.4} />
      <line x1={125} y1={49} x2={125} y2={124} stroke={AXIS} strokeWidth="0.9" strokeDasharray="3 2" />
      <Arrow x1={222} y1={28} x2={222} y2={52} color={NG} width={1.4} />
      <text x={228} y={44} fontSize="9.5" fill={NG}>g</text>
      <text x={234} y={136} fontSize="9.5" fill={MUTED} textAnchor="end">x</text>
      <text x={42} y={26} fontSize="9.5" fill={MUTED}>y</text>
      <text x={66} y={76} fontSize="9" fill={ACCENT}>v₀</text>
      <text x={55} y={117} fontSize="8.5" fill={WARN}>θ</text>
      <text x={15} y={74} fontSize="8.5" fill={NG}>v₀y</text>
      <text x={52} y={136} fontSize="8.5" fill={OK} textAnchor="middle">v₀x</text>
      <text x={139} y={43} fontSize="8.5" fill={OK} textAnchor="middle">vₓ 一定</text>
      <text x={125} y={136} fontSize="8.5" fill={MUTED} textAnchor="middle">vᵧ=0</text>
      <text x={183} y={102} fontSize="8.5" fill={NG}>vᵧ</text>
    </g>
  );
}

function InclineProjectile() {
  const ox = 50;
  const oy = 122;
  const ang = (21 * Math.PI) / 180;
  const cos = Math.cos(ang);
  const sin = Math.sin(ang);
  const toXY = (s: number, h: number): [number, number] => [
    ox + s * cos - h * sin,
    oy - s * sin - h * cos,
  ];
  const [ex, ey] = toXY(178, 0);
  const [lx, ly] = toXY(156, 0);
  const [yx, yy] = toXY(0, 46);
  const pts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const [px, py] = toXY(220.5 * u - 64.5 * u * u, 168 * u * (1 - u));
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  // Gravity decomposition near top-right (gx, gy) onto (-x') and (-y')
  const gx = 196;
  const gy = 22;
  const gLen = 30;
  const gCos = gLen * cos;
  const tipX = gx + gCos * sin;
  const tipY = gy + gCos * cos;
  return (
    <g>
      {/* Horizontal base */}
      <line x1={26} y1={oy} x2={232} y2={oy} stroke={AXIS} strokeWidth="1.2" />
      {/* Incline surface */}
      <polygon points={`${ox},${oy} ${ex.toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${oy}`} fill={FILL} />
      <Arrow x1={ox} y1={oy} x2={ex} y2={ey} color={ACCENT} width={1.5} />
      <Arrow x1={ox} y1={oy} x2={yx} y2={yy} color={ACCENT} width={1.3} />
      <RightAngle x={ox} y={oy} ux={-sin} uy={-cos} size={6} color={ACCENT} />
      {/* Angle alpha */}
      <path
        d={`M ${ox + 26} ${oy} A 26 26 0 0 0 ${(ox + 26 * cos).toFixed(1)} ${(oy - 26 * sin).toFixed(1)}`}
        fill="none"
        stroke={WARN}
        strokeWidth="1.2"
      />
      <text x={ox + 31} y={oy - 4} fontSize="8.5" fill={WARN}>α</text>
      {/* Trajectory */}
      <polyline points={pts.join(" ")} fill="none" stroke={OK} strokeWidth="1.9" />
      <Arrow x1={ox} y1={oy} x2={toXY(37.4, 28.5)[0]} y2={toXY(37.4, 28.5)[1]} color={OK} width={1.4} />
      <circle cx={lx} cy={ly} r="3.4" fill={NG} />
      {/* Gravity vector decomposition */}
      <Arrow x1={gx} y1={gy} x2={gx} y2={gy + gLen} color={INK} width={1.5} />
      <Arrow x1={gx} y1={gy} x2={tipX} y2={tipY} color={OK} width={1.4} />
      <Arrow x1={tipX} y1={tipY} x2={gx} y2={gy + gLen} color={NG} width={1.4} />
      <RightAngle x={tipX} y={tipY} ux={-cos} uy={sin} size={5} color={MUTED} />
      <text x={188} y={gy + 20} fontSize="8.5" fill={INK} textAnchor="end">g</text>
      <text x={210} y={38} fontSize="8.2" fill={OK}>g cosα</text>
      <text x={210} y={49} fontSize="8.2" fill={NG} textAnchor="start">g sinα</text>
      <text x={yx - 4} y={yy - 2} fontSize="9" fill={ACCENT} textAnchor="middle">y'</text>
      <text x={ex + 6} y={ey + 3} fontSize="9" fill={ACCENT}>x'</text>
      <text x={lx} y={ly + 14} fontSize="8.5" fill={NG} textAnchor="middle">y'=0</text>
      <text x={118} y={136} fontSize="8.8" fill={INK} textAnchor="middle">斜面座標に回転して独立分解</text>
    </g>
  );
}

function StaticFriction() {
  return (
    <g>
      {/* Left: Free-body diagram */}
      <line x1={18} y1={116} x2={144} y2={116} stroke={INK} strokeWidth="1.6" />
      <rect x={54} y={76} width={52} height={40} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <text x={80} y={99} fontSize="9.5" fill={INK} textAnchor="middle">m</text>
      <Arrow x1={80} y1={96} x2={80} y2={138} color={NG} width={1.5} />
      <Arrow x1={80} y1={76} x2={80} y2={34} color={ACCENT} width={1.5} />
      <Arrow x1={106} y1={96} x2={142} y2={96} color={ACCENT} width={1.6} />
      <Arrow x1={54} y1={112} x2={18} y2={112} color={OK} width={1.7} />
      <text x={85} y={136} fontSize="8.5" fill={NG}>mg</text>
      <text x={86} y={42} fontSize="8.5" fill={ACCENT}>N</text>
      <text x={135} y={89} fontSize="9" fill={ACCENT}>F</text>
      <text x={32} y={104} fontSize="8.8" fill={OK} textAnchor="middle">f</text>
      <text x={80} y={24} fontSize="8.8" fill={INK} textAnchor="middle">静止中は f = F</text>
      {/* Separator */}
      <line x1={154} y1={18} x2={154} y2={138} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Right: f vs F graph */}
      <Arrow x1={164} y1={116} x2={244} y2={116} color={AXIS} width={1.1} />
      <Arrow x1={168} y1={122} x2={168} y2={36} color={AXIS} width={1.1} />
      <line x1={168} y1={116} x2={204} y2={76} stroke={OK} strokeWidth="1.9" />
      <line x1={204} y1={76} x2={204} y2={90} stroke={NG} strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1={204} y1={90} x2={238} y2={90} stroke={NG} strokeWidth="1.9" />
      <circle cx={204} cy={76} r="2.8" fill={WARN} />
      <line x1={168} y1={76} x2={204} y2={76} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <text x={174} y={42} fontSize="9" fill={MUTED}>f</text>
      <text x={242} y={128} fontSize="9" fill={MUTED} textAnchor="end">F</text>
      <text x={184} y={71} fontSize="8.2" fill={WARN} textAnchor="middle">μN</text>
      <text x={184} y={128} fontSize="8" fill={OK} textAnchor="middle">静止</text>
      <text x={222} y={84} fontSize="8" fill={NG} textAnchor="middle">μ'N</text>
      <text x={222} y={103} fontSize="8" fill={NG} textAnchor="middle">滑る</text>
    </g>
  );
}

function AtwoodPulley() {
  return (
    <g>
      <line x1={38} y1={20} x2={136} y2={20} stroke={INK} strokeWidth="2" />
      <line x1={87} y1={20} x2={87} y2={42} stroke={INK} strokeWidth="2" />
      <circle cx={87} cy={42} r="19" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <circle cx={87} cy={42} r="2.6" fill={INK} />
      {/* Left string & smaller mass m1 (m1g=15 < T=22 < m2g=29) */}
      <line x1={68} y1={42} x2={68} y2={76} stroke={INK} strokeWidth="1.4" />
      <rect x={54} y={76} width={28} height={24} fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
      <text x={68} y={91} fontSize="9" fill={INK} textAnchor="middle">m₁</text>
      <Arrow x1={68} y1={76} x2={68} y2={54} color={ACCENT} width={1.4} />
      <Arrow x1={68} y1={100} x2={68} y2={115} color={NG} width={1.4} />
      <Arrow x1={43} y1={96} x2={43} y2={70} color={OK} width={1.5} />
      <text x={35} y={86} fontSize="8.5" fill={OK} textAnchor="middle">a</text>
      <text x={55} y={66} fontSize="8.5" fill={ACCENT}>T</text>
      <text x={68} y={127} fontSize="8.5" fill={NG} textAnchor="middle">m₁g</text>
      {/* Right string & heavier mass m2 */}
      <line x1={106} y1={42} x2={106} y2={86} stroke={INK} strokeWidth="1.4" />
      <rect x={90} y={86} width={32} height={26} fill={NG_FILL} stroke={NG} strokeWidth="1.5" />
      <text x={106} y={102} fontSize="9" fill={INK} textAnchor="middle">m₂</text>
      <Arrow x1={106} y1={86} x2={106} y2={64} color={ACCENT} width={1.4} />
      <Arrow x1={106} y1={112} x2={106} y2={141} color={NG} width={1.4} />
      <Arrow x1={131} y1={86} x2={131} y2={112} color={OK} width={1.5} />
      <text x={139} y={102} fontSize="8.5" fill={OK}>a</text>
      <text x={112} y={76} fontSize="8.5" fill={ACCENT}>T</text>
      <text x={98} y={139} fontSize="8.5" fill={NG} textAnchor="end">m₂g</text>
      {/* Right equation summary */}
      <rect x={152} y={34} width={96} height={88} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={200} y={54} fontSize="8.5" fill={INK} textAnchor="middle">進行方向を正</text>
      <text x={200} y={71} fontSize="8.5" fill={ACCENT} textAnchor="middle">m₁a = T − m₁g</text>
      <text x={200} y={86} fontSize="8.5" fill={ACCENT} textAnchor="middle">m₂a = m₂g − T</text>
      <line x1={162} y1={93} x2={238} y2={93} stroke={AXIS} strokeWidth="0.9" />
      <text x={200} y={109} fontSize="8.6" fill={OK} textAnchor="middle">辺々足して T 消去</text>
    </g>
  );
}

function MovablePulley() {
  return (
    <g>
      <line x1={26} y1={20} x2={146} y2={20} stroke={INK} strokeWidth="2" />
      {/* Fixed pulley support */}
      <line x1={108} y1={20} x2={108} y2={38} stroke={INK} strokeWidth="1.8" />
      <circle cx={108} cy={38} r="14" fill={FILL} stroke={ACCENT} strokeWidth="1.4" />
      <circle cx={108} cy={38} r="2.2" fill={INK} />
      {/* Movable pulley */}
      <circle cx={78} cy={90} r="16" fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
      <circle cx={78} cy={90} r="2.4" fill={INK} />
      {/* Continuous string */}
      <line x1={62} y1={20} x2={62} y2={90} stroke={INK} strokeWidth="1.4" />
      <line x1={94} y1={38} x2={94} y2={90} stroke={INK} strokeWidth="1.4" />
      <line x1={122} y1={38} x2={122} y2={76} stroke={INK} strokeWidth="1.4" />
      {/* Hanging mass m1 on movable pulley */}
      <line x1={78} y1={90} x2={78} y2={114} stroke={INK} strokeWidth="1.5" />
      <rect x={64} y={114} width={28} height={22} fill={OK_FILL} stroke={OK} strokeWidth="1.4" />
      <text x={78} y={128} fontSize="9" fill={INK} textAnchor="middle">m₁</text>
      {/* Hanging mass m2 */}
      <rect x={109} y={76} width={26} height={22} fill={NG_FILL} stroke={NG} strokeWidth="1.4" />
      <text x={122} y={90} fontSize="9" fill={INK} textAnchor="middle">m₂</text>
      {/* Arrows for y1, y2 */}
      <Arrow x1={42} y1={24} x2={42} y2={88} color={OK} width={1.2} />
      <text x={32} y={59} fontSize="8.5" fill={OK} textAnchor="middle">y₁</text>
      <Arrow x1={142} y1={24} x2={142} y2={76} color={NG} width={1.2} />
      <text x={148} y={54} fontSize="8.5" fill={NG}>y₂</text>
      {/* Right summary */}
      <rect x={160} y={32} width={88} height={96} rx="5" fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <text x={204} y={52} fontSize="8.8" fill={INK} textAnchor="middle">糸の全長一定</text>
      <text x={204} y={71} fontSize="9" fill={ACCENT} textAnchor="middle">2y₁ + y₂ = L</text>
      <text x={204} y={88} fontSize="8.2" fill={MUTED} textAnchor="middle">↓ 2回微分</text>
      <text x={204} y={106} fontSize="9.2" fill={NG} textAnchor="middle">2a₁ + a₂ = 0</text>
      <text x={204} y={120} fontSize="8" fill={OK} textAnchor="middle">下向き正</text>
    </g>
  );
}

function TwoBlocks() {
  return (
    <g>
      <line x1={18} y1={122} x2={242} y2={122} stroke={INK} strokeWidth="1.5" />
      {/* Bottom block M */}
      <rect x={44} y={84} width={96} height={38} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <text x={92} y={110} fontSize="9.5" fill={INK} textAnchor="middle">M</text>
      {/* Top block m */}
      <rect x={68} y={52} width={48} height={32} fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
      <text x={92} y={71} fontSize="9.5" fill={INK} textAnchor="middle">m</text>
      {/* External pull F */}
      <Arrow x1={140} y1={103} x2={182} y2={103} color={ACCENT} width={1.8} />
      <text x={186} y={106} fontSize="9.5" fill={ACCENT}>F</text>
      {/* Friction action-reaction pair */}
      <Arrow x1={92} y1={80} x2={122} y2={80} color={OK} width={1.5} />
      <text x={125} y={80} fontSize="8.3" fill={OK}>f</text>
      <Arrow x1={92} y1={91} x2={62} y2={91} color={NG} width={1.5} />
      <text x={55} y={95} fontSize="8.3" fill={NG} textAnchor="end">f</text>
      {/* Common acceleration arrow */}
      <Arrow x1={68} y1={36} x2={116} y2={36} color={WARN} width={1.5} dash="3 2" />
      <text x={92} y={29} fontSize="8.8" fill={WARN} textAnchor="middle">一体と仮定：共通 a</text>
      {/* Decision card */}
      <rect x={160} y={26} width={86} height={58} rx="5" fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <text x={203} y={44} fontSize="8.5" fill={INK} textAnchor="middle">必要摩擦力 f = ma</text>
      <text x={203} y={60} fontSize="8.6" fill={OK} textAnchor="middle">f ≤ μN → 一体</text>
      <text x={203} y={75} fontSize="8.6" fill={NG} textAnchor="middle">f &gt; μN → 滑る</text>
    </g>
  );
}

function RigidTorque() {
  return (
    <g>
      {/* Wall and floor */}
      <line x1={48} y1={20} x2={48} y2={126} stroke={INK} strokeWidth="2" />
      <line x1={48} y1={126} x2={228} y2={126} stroke={INK} strokeWidth="2" />
      {/* Hatch marks on wall/floor */}
      {[32, 48, 64, 80, 96, 112].map((y) => (
        <line key={y} x1={42} y1={y + 4} x2={48} y2={y} stroke={AXIS} strokeWidth="1" />
      ))}
      {/* Rod leaning from (48, 40) to (166, 126) */}
      <line x1={48} y1={40} x2={166} y2={126} stroke={ACCENT} strokeWidth="4.5" strokeLinecap="round" />
      {/* Center of mass mg (len 36) */}
      <circle cx={107} cy={83} r="2.8" fill={NG} />
      <Arrow x1={107} y1={83} x2={107} y2={119} color={NG} width={1.5} />
      <text x={102} y={108} fontSize="8.5" fill={NG} textAnchor="end">mg</text>
      {/* Normal N1 at smooth wall (N1 = f = mg * 59/86 = 24.7) */}
      <Arrow x1={48} y1={40} x2={72.7} y2={40} color={ACCENT} width={1.5} />
      <text x={61} y={34} fontSize="8.8" fill={ACCENT} textAnchor="middle">N₁</text>
      {/* Unknown forces concentrated at O (N2 = mg = 36, f = N1 = 24.7) */}
      <Arrow x1={166} y1={126} x2={166} y2={90} color={NG} width={1.5} />
      <text x={173} y={102} fontSize="8.8" fill={NG}>N₂</text>
      <Arrow x1={166} y1={126} x2={141.3} y2={126} color={NG} width={1.5} />
      <text x={147} y={139} fontSize="8.8" fill={NG} textAnchor="middle">f</text>
      {/* Angle theta at pivot O */}
      <path d="M 148 126 A 18 18 0 0 1 151.5 115.4" fill="none" stroke={WARN} strokeWidth="1" />
      <text x={154} y={121} fontSize="7.4" fill={WARN}>θ</text>
      {/* Pivot highlight O */}
      <circle cx={166} cy={126} r="7" fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
      <circle cx={166} cy={126} r="2.4" fill={OK} />
      <text x={182} y={139} fontSize="8.8" fill={OK}>軸 O（2力消去）</text>
      {/* Lever arms */}
      <line x1={166} y1={40} x2={72.7} y2={40} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1={166} y1={40} x2={166} y2={90} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1={107} y1={119} x2={166} y2={119} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <text x={174} y={64} fontSize="8.5" fill={MUTED}>h</text>
      <text x={131} y={114} fontSize="7.8" fill={MUTED} textAnchor="middle">(L/2)cosθ</text>
      <text x={146} y={24} fontSize="8.5" fill={INK} textAnchor="middle">未知力最多の点を軸に</text>
    </g>
  );
}

function SlideVsTip() {
  return (
    <g>
      {/* Left panel: Slide */}
      <text x={66} y={26} fontSize="9.2" fill={NG} textAnchor="middle">① 滑る限界</text>
      <line x1={14} y1={116} x2={120} y2={116} stroke={INK} strokeWidth="1.5" />
      <rect x={44} y={50} width={44} height={66} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      <Arrow x1={18} y1={56} x2={44} y2={56} color={ACCENT} width={1.6} />
      <text x={18} y={50} fontSize="8.8" fill={ACCENT}>F</text>
      <Arrow x1={60} y1={83} x2={60} y2={111} color={NG} width={1.3} />
      <text x={57} y={97} fontSize="7.8" fill={NG} textAnchor="end">mg</text>
      <Arrow x1={74} y1={116} x2={74} y2={88} color={OK} width={1.3} />
      <text x={77} y={97} fontSize="7.8" fill={OK}>N</text>
      <Arrow x1={44} y1={112} x2={18} y2={112} color={NG} width={1.5} />
      <text x={31} y={105} fontSize="8.2" fill={NG} textAnchor="middle">μN</text>
      <text x={66} y={132} fontSize="8.5" fill={INK} textAnchor="middle">F<tspan baselineShift="sub" fontSize="70%">滑</tspan> = μmg</text>
      {/* Separator */}
      <line x1={130} y1={16} x2={130} y2={132} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Right panel: Tip */}
      <text x={188} y={26} fontSize="9.2" fill={OK} textAnchor="middle">② 倒れる限界</text>
      <line x1={138} y1={116} x2={244} y2={116} stroke={INK} strokeWidth="1.5" />
      <rect x={166} y={50} width={44} height={66} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      {/* Ghost tilt */}
      <g transform="rotate(8 210 116)">
        <rect x={166} y={50} width={44} height={66} fill="none" stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      </g>
      <Arrow x1={140} y1={56} x2={166} y2={56} color={ACCENT} width={1.6} />
      <text x={140} y={50} fontSize="8.8" fill={ACCENT}>F</text>
      <Arrow x1={166} y1={112} x2={140} y2={112} color={NG} width={1.5} />
      <text x={153} y={105} fontSize="8.2" fill={NG} textAnchor="middle">f</text>
      <Arrow x1={188} y1={83} x2={188} y2={111} color={NG} width={1.3} />
      <text x={185} y={97} fontSize="7.8" fill={NG} textAnchor="end">mg</text>
      {/* Half-width a and push height h dimensions */}
      <line x1={188} y1={72} x2={210} y2={72} stroke={MUTED} strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1={188} y1={69} x2={188} y2={75} stroke={MUTED} strokeWidth="0.9" />
      <text x={199} y={68} fontSize="7.8" fill={MUTED} textAnchor="middle">a</text>
      <line x1={230} y1={56} x2={230} y2={116} stroke={MUTED} strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1={227} y1={56} x2={233} y2={56} stroke={MUTED} strokeWidth="0.9" />
      <line x1={227} y1={116} x2={233} y2={116} stroke={MUTED} strokeWidth="0.9" />
      <text x={235} y={89} fontSize="7.8" fill={MUTED}>h</text>
      {/* N shifted to right edge */}
      <circle cx={210} cy={116} r="3.4" fill={OK} />
      <Arrow x1={210} y1={116} x2={210} y2={88} color={OK} width={1.6} />
      <text x={214} y={106} fontSize="7.8" fill={OK}>N端</text>
      <text x={188} y={132} fontSize="8.5" fill={INK} textAnchor="middle">F<tspan baselineShift="sub" fontSize="70%">倒</tspan> = mg·a/h</text>
      <text x={130} y={144} fontSize="8.2" fill={WARN} textAnchor="middle">小さい方が先に起こる</text>
    </g>
  );
}

function CutoutCom() {
  // Original circle O=(92, 78) R=44, hole centered at (114, 78) r=22
  // Area ratio = 1/4, exact COM: xG = 92 - (1/4 * 22)/(3/4) = 92 - 7.33 = 84.67
  const ox = 92;
  const oy = 78;
  const hx = 114;
  const xg = 84.7;
  return (
    <g>
      <circle cx={ox} cy={oy} r="44" fill={FILL} stroke={ACCENT} strokeWidth="1.7" />
      <circle cx={hx} cy={oy} r="22" fill="#FFFFFF" stroke={NG} strokeWidth="1.5" strokeDasharray="4 2" />
      <line x1={38} y1={oy} x2={148} y2={oy} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <circle cx={ox} cy={oy} r="2.4" fill={MUTED} />
      <circle cx={hx} cy={oy} r="2.4" fill={NG} />
      <circle cx={xg} cy={oy} r="3.6" fill={OK} />
      <Arrow x1={ox} y1={96} x2={xg} y2={96} color={OK} width={1.4} />
      <text x={68} y={56} fontSize="9.2" fill={ACCENT} textAnchor="middle">M</text>
      <text x={114} y={71} fontSize="9" fill={NG} textAnchor="middle">−m</text>
      <text x={ox + 2} y={oy - 6} fontSize="8.2" fill={MUTED}>O</text>
      <text x={xg - 2} y={oy - 8} fontSize="9" fill={OK} textAnchor="end">G</text>
      <text x={92} y={136} fontSize="8.2" fill={MUTED} textAnchor="middle">重心は穴と反対側へ移動</text>
      {/* Formula panel */}
      <rect x={156} y={36} width={92} height={80} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={202} y={56} fontSize="8.8" fill={INK} textAnchor="middle">負の質量法</text>
      <text x={202} y={76} fontSize="8.5" fill={ACCENT} textAnchor="middle">M·0 + (−m)·d</text>
      <line x1={168} y1={82} x2={236} y2={82} stroke={INK} strokeWidth="0.9" />
      <text x={202} y={96} fontSize="8.5" fill={ACCENT} textAnchor="middle">M − m</text>
      <text x={202} y={110} fontSize="8" fill={OK} textAnchor="middle">x<tspan baselineShift="sub" fontSize="70%">G</tspan> &lt; 0</text>
    </g>
  );
}

function VerticalSpring() {
  return (
    <g>
      <line x1={22} y1={18} x2={176} y2={18} stroke={INK} strokeWidth="2" />
      {/* Natural length */}
      <path d={SpringPath(46, 18, 46, 56, 6, 5)} fill="none" stroke={MUTED} strokeWidth="1.4" />
      <rect x={36} y={56} width={20} height={14} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="2 2" />
      {/* Equilibrium x0 */}
      <path d={SpringPath(100, 18, 100, 82, 6, 5)} fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <rect x={90} y={82} width={20} height={16} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      <text x={100} y={93} fontSize="8.2" fill={INK} textAnchor="middle">m</text>
      {/* Displaced x */}
      <path d={SpringPath(154, 18, 154, 108, 6, 5)} fill="none" stroke={OK} strokeWidth="1.5" />
      <rect x={144} y={108} width={20} height={16} fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
      <text x={154} y={119} fontSize="8.2" fill={INK} textAnchor="middle">m</text>
      {/* Horizontal datum lines */}
      <line x1={26} y1={56} x2={170} y2={56} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <line x1={82} y1={82} x2={170} y2={82} stroke={ACCENT} strokeWidth="0.9" strokeDasharray="3 2" />
      {/* Displacement markers */}
      <Arrow x1={74} y1={56} x2={74} y2={82} color={ACCENT} width={1.2} />
      <text x={69} y={72} fontSize="8" fill={ACCENT} textAnchor="end">x₀</text>
      <Arrow x1={170} y1={82} x2={170} y2={108} color={OK} width={1.3} />
      <text x={174} y={99} fontSize="8" fill={OK}>x−x₀</text>
      {/* Right summary */}
      <rect x={196} y={30} width={54} height={90} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={223} y={48} fontSize="8" fill={MUTED} textAnchor="middle">自然長基準</text>
      <text x={223} y={62} fontSize="8" fill={INK} textAnchor="middle">½kx²−mgx</text>
      <line x1={200} y1={72} x2={246} y2={72} stroke={AXIS} strokeWidth="0.9" />
      <text x={223} y={88} fontSize="8" fill={OK} textAnchor="middle">つり合い基準</text>
      <text x={223} y={104} fontSize="8" fill={OK} textAnchor="middle">½k(x−x₀)²</text>
      <text x={46} y={138} fontSize="8" fill={MUTED} textAnchor="middle">自然長</text>
      <text x={100} y={138} fontSize="8" fill={ACCENT} textAnchor="middle">kx₀=mg</text>
      <text x={154} y={138} fontSize="8" fill={OK} textAnchor="middle">位置 x</text>
    </g>
  );
}

function ObliqueBounce() {
  return (
    <g>
      {/* Floor and normal */}
      <line x1={20} y1={116} x2={240} y2={116} stroke={INK} strokeWidth="1.8" />
      <line x1={130} y1={24} x2={130} y2={116} stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 3" />
      {/* Incoming vector v: from (70, 56) to (130, 116) -> dx=+60, dy=+60 */}
      <line x1={70} y1={56} x2={70} y2={116} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <Arrow x1={70} y1={56} x2={130} y2={116} color={ACCENT} width={1.9} />
      <Arrow x1={70} y1={116} x2={130} y2={116} color={OK} width={1.4} />
      <Arrow x1={70} y1={56} x2={70} y2={116} color={NG} width={1.4} />
      {/* Rebound vector v' with e = 0.5: dx=+60, dy=-30 */}
      <line x1={190} y1={86} x2={190} y2={116} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <Arrow x1={130} y1={116} x2={190} y2={86} color={ACCENT} width={1.9} />
      <Arrow x1={130} y1={116} x2={190} y2={116} color={OK} width={1.4} />
      <Arrow x1={190} y1={116} x2={190} y2={86} color={NG} width={1.4} />
      <circle cx={130} cy={116} r="3.4" fill={WARN} />
      <text x={88} y={66} fontSize="9.2" fill={ACCENT}>v</text>
      <text x={170} y={84} fontSize="9.2" fill={ACCENT}>v'</text>
      <text x={100} y={131} fontSize="8.8" fill={OK} textAnchor="middle">vₓ</text>
      <text x={160} y={131} fontSize="8.8" fill={OK} textAnchor="middle">vₓ' = vₓ</text>
      <text x={58} y={88} fontSize="8.8" fill={NG} textAnchor="end">vᵧ</text>
      <text x={198} y={102} fontSize="8.8" fill={NG}>e vᵧ</text>
      <text x={130} y={20} fontSize="8.5" fill={INK} textAnchor="middle">接線成分は不変、法線成分のみ e 倍</text>
    </g>
  );
}

function MovingWedge() {
  return (
    <g>
      <line x1={18} y1={120} x2={242} y2={120} stroke={INK} strokeWidth="1.6" />
      {/* Wedge M: (68,120) - (200,120) - (200,48), angle = atan2(72,132) = 28.61° */}
      <polygon points="68,120 200,120 200,48" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <text x={164} y={108} fontSize="10" fill={ACCENT} textAnchor="middle">M</text>
      {/* Small block m rotated to match slope */}
      <g transform="translate(136 82.9) rotate(-28.61)">
        <rect x={-12} y={-14} width={24} height={14} fill={OK_FILL} stroke={OK} strokeWidth="1.5" />
        <text x={0} y={-4} fontSize="8.5" fill={INK} textAnchor="middle">m</text>
      </g>
      {/* Block motion arrow */}
      <Arrow x1={122} y1={72} x2={92} y2={88} color={OK} width={1.6} />
      <text x={92} y={68} fontSize="8" fill={OK} textAnchor="middle">u（台に対し）</text>
      {/* Recoil wedge velocity V */}
      <Arrow x1={200} y1={96} x2={236} y2={96} color={NG} width={1.7} />
      <text x={222} y={89} fontSize="9.2" fill={NG} textAnchor="middle">V</text>
      {/* Top conservation cue */}
      <text x={128} y={24} fontSize="8.8" fill={INK} textAnchor="middle">水平外力 0 ⇒ 水平運動量保存 (mvₓ + MV = 0)</text>
      <text x={128} y={39} fontSize="8.1" fill={OK} textAnchor="middle">垂直抗力の仕事相殺 ⇒ 力学的エネルギー保存（摩擦なし）</text>
    </g>
  );
}

function TwoMassSpring() {
  return (
    <g>
      <line x1={18} y1={108} x2={242} y2={108} stroke={INK} strokeWidth="1.6" />
      <rect x={36} y={74} width={38} height={34} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <text x={55} y={95} fontSize="9.5" fill={INK} textAnchor="middle">m₁</text>
      <rect x={166} y={74} width={38} height={34} fill={OK_FILL} stroke={OK} strokeWidth="1.6" />
      <text x={185} y={95} fontSize="9.5" fill={INK} textAnchor="middle">m₂</text>
      <path d={SpringPath(74, 91, 166, 91, 8, 6.5)} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      {/* Center of mass G */}
      <line x1={120} y1={52} x2={120} y2={116} stroke={WARN} strokeWidth="1.1" strokeDasharray="3 2" />
      <circle cx={120} cy={91} r="3.4" fill={WARN} />
      <text x={120} y={46} fontSize="8.5" fill={WARN} textAnchor="middle">重心 G（v<tspan baselineShift="sub" fontSize="70%">G</tspan> 一定）</text>
      {/* Equal velocities at turning point */}
      <Arrow x1={55} y1={66} x2={89} y2={66} color={NG} width={1.6} />
      <text x={72} y={60} fontSize="8.5" fill={NG} textAnchor="middle">v₁</text>
      <Arrow x1={185} y1={66} x2={219} y2={66} color={NG} width={1.6} />
      <text x={202} y={60} fontSize="8.5" fill={NG} textAnchor="middle">v₂</text>
      <text x={130} y={24} fontSize="9" fill={INK} textAnchor="middle">最接近・最離間：相対速度 0（v₁ = v₂ = v<tspan baselineShift="sub" fontSize="70%">G</tspan>）</text>
      <Arrow x1={120} y1={123} x2={74} y2={123} color={MUTED} width={1} head={4.2} />
      <Arrow x1={120} y1={123} x2={166} y2={123} color={MUTED} width={1} head={4.2} />
      <text x={120} y={118} fontSize="7.5" fill={MUTED} textAnchor="middle">ばねの長さ</text>
      <text x={120} y={139} fontSize="8.5" fill={ACCENT} textAnchor="middle">この瞬間 ばね弾性エネルギー最大</text>
    </g>
  );
}

function ConicalPendulum() {
  return (
    <g>
      <line x1={124} y1={18} x2={182} y2={18} stroke={INK} strokeWidth="2" />
      <circle cx={152} cy={22} r="2.2" fill={INK} />
      {/* Vertical axis */}
      <line x1={152} y1={22} x2={152} y2={126} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Horizontal orbit ellipse */}
      <ellipse cx={152} cy={104} rx={58} ry={14} fill={FILL} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="4 2" />
      {/* String from pivot (152,22) to bob (210,104) */}
      <line x1={152} y1={22} x2={210} y2={104} stroke={INK} strokeWidth="1.5" />
      {/* Angle theta */}
      <path d="M 152 46 A 24 24 0 0 0 165.8 41.6" fill="none" stroke={WARN} strokeWidth="1.2" />
      <text x={162} y={53} fontSize="8.5" fill={WARN}>θ</text>
      {/* Radius r (below T sinθ so nothing hides it) */}
      <Arrow x1={152} y1={122} x2={210} y2={122} color={MUTED} width={1.1} />
      <text x={181} y={132} fontSize="8.5" fill={MUTED} textAnchor="middle">r</text>
      {/* Force vectors on bob (210, 104): T cosθ = mg = 40 */}
      <line x1={181.7} y1={64} x2={210} y2={64} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1={181.7} y1={64} x2={181.7} y2={104} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <Arrow x1={210} y1={104} x2={181.7} y2={64} color={ACCENT} width={1.7} />
      <Arrow x1={210} y1={104} x2={181.7} y2={104} color={OK} width={1.6} />
      <Arrow x1={210} y1={104} x2={210} y2={64} color={WARN} width={1.4} />
      <Arrow x1={210} y1={104} x2={210} y2={144} color={NG} width={1.5} />
      <circle cx={210} cy={104} r="5.2" fill={ACCENT} />
      <text x={186} y={70} fontSize="8.5" fill={ACCENT} textAnchor="end">T</text>
      <text x={215} y={84} fontSize="8" fill={WARN}>T cosθ</text>
      <text x={175} y={100} fontSize="8" fill={OK} textAnchor="end">T sinθ</text>
      <text x={216} y={139} fontSize="8.5" fill={NG}>mg</text>
      {/* Left equations */}
      <rect x={10} y={36} width={80} height={74} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={50} y={54} fontSize="8.1" fill={OK} textAnchor="middle">水平（向心）</text>
      <text x={50} y={68} fontSize="8.1" fill={INK} textAnchor="middle">T sinθ = mrω²</text>
      <line x1={18} y1={76} x2={82} y2={76} stroke={AXIS} strokeWidth="0.8" />
      <text x={50} y={91} fontSize="8.1" fill={WARN} textAnchor="middle">鉛直（つり合い）</text>
      <text x={50} y={104} fontSize="8.1" fill={INK} textAnchor="middle">T cosθ = mg</text>
    </g>
  );
}

function VerticalCircle() {
  const cx = 82;
  const cy = 78;
  const r = 45;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ACCENT} strokeWidth="1.7" />
      <circle cx={cx} cy={cy} r="2.6" fill={INK} />
      <line x1={cx} y1={cy} x2={cx} y2={cy - r} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={cx} y1={cy} x2={cx} y2={cy + r} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      {/* Top point */}
      <Arrow x1={cx} y1={cy - r} x2={cx - 32} y2={cy - r} color={ACCENT} width={1.5} />
      <Arrow x1={cx} y1={cy - r} x2={cx} y2={cy - r + 16} color={NG} width={1.5} />
      <circle cx={cx} cy={cy - r} r="4.8" fill={NG} />
      <text x={cx + 8} y={cy - r + 14} fontSize="8.2" fill={NG}>mg+T</text>
      <text x={cx - 26} y={cy - r - 7} fontSize="8.5" fill={ACCENT} textAnchor="middle">v<tspan baselineShift="sub" fontSize="70%">top</tspan></text>
      {/* Bottom point */}
      <Arrow x1={cx} y1={cy + r} x2={cx + 38} y2={cy + r} color={ACCENT} width={1.6} />
      <Arrow x1={cx} y1={cy + r} x2={cx} y2={cy + r - 36} color={OK} width={1.5} />
      <circle cx={cx} cy={cy + r} r="4.8" fill={OK} />
      <text x={cx + 8} y={cy + r - 18} fontSize="8.2" fill={OK}>T−mg</text>
      <text x={cx + 34} y={cy + r + 13} fontSize="8.5" fill={ACCENT} textAnchor="middle">v₀</text>
      {/* Right panel */}
      <rect x={144} y={24} width={104} height={106} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={196} y={42} fontSize="8.8" fill={INK} textAnchor="middle">最高点の通過条件</text>
      <text x={196} y={60} fontSize="8.4" fill={NG} textAnchor="middle">糸: T ≥ 0 / 面: N ≥ 0</text>
      <line x1={154} y1={68} x2={238} y2={68} stroke={AXIS} strokeWidth="0.9" />
      <text x={196} y={84} fontSize="8.5" fill={ACCENT} textAnchor="middle">v<tspan baselineShift="sub" fontSize="70%">top</tspan> ≥ √(gR)</text>
      <text x={196} y={100} fontSize="8.2" fill={MUTED} textAnchor="middle">E保存より</text>
      <text x={196} y={118} fontSize="8.8" fill={OK} textAnchor="middle">v₀ ≥ √(5gR)</text>
    </g>
  );
}

function SphereLeave() {
  // Exact separation angle cos(theta) = 2/3 => theta = 48.19 deg
  const cx = 88;
  const cy = 124;
  const R = 68;
  const cosT = 2 / 3;
  const sinT = Math.sqrt(5) / 3;
  const bx = cx + R * sinT;
  const by = cy - R * cosT;
  const ax = cx + 22 * sinT;
  const ay = cy - 22 * cosT;
  // Tangent vector down-right: (cosT, sinT)
  return (
    <g>
      <line x1={16} y1={cy} x2={242} y2={cy} stroke={INK} strokeWidth="1.6" />
      <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`} fill={FILL} stroke={ACCENT} strokeWidth="1.7" />
      <line x1={cx} y1={cy} x2={cx} y2={cy - R} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={ACCENT} strokeWidth="1.3" strokeDasharray="3 2" />
      {/* Angle theta arc */}
      <path d={`M ${cx} ${cy - 22} A 22 22 0 0 1 ${ax.toFixed(1)} ${ay.toFixed(1)}`} fill="none" stroke={WARN} strokeWidth="1.2" />
      <text x={cx + 12} y={cy - 28} fontSize="8.8" fill={WARN}>θ</text>
      {/* Block & forces */}
      <Arrow x1={bx} y1={by} x2={bx} y2={by + 36} color={NG} width={1.5} />
      <Arrow x1={bx} y1={by} x2={bx - 24 * sinT} y2={by + 24 * cosT} color={OK} width={1.6} dash="3 2" />
      <Arrow x1={bx} y1={by} x2={bx + 18 * sinT} y2={by - 18 * cosT} color={WARN} width={1.2} dash="3 2" />
      <Arrow x1={bx} y1={by} x2={bx + 26 * cosT} y2={by + 26 * sinT} color={ACCENT} width={1.6} />
      {/* Dashed parabolic separation path (exact launch tangent 48.19 deg) */}
      <path
        d={`M ${bx.toFixed(1)} ${by.toFixed(1)} Q ${(bx + 12.9).toFixed(1)} ${(by + 14.4).toFixed(1)} ${(bx + 25.8).toFixed(1)} ${cy}`}
        fill="none"
        stroke={MUTED}
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <circle cx={bx} cy={by} r="4.5" fill={OK} />
      <text x={bx + 8} y={by - 15} fontSize="8.5" fill={WARN} textAnchor="end">N→0</text>
      <text x={bx + 21} y={by + 18} fontSize="8.5" fill={ACCENT}>v</text>
      <text x={bx - 19} y={by + 16} fontSize="7.8" fill={OK} textAnchor="end">mg cosθ</text>
      <text x={bx - 4} y={by + 42} fontSize="8.2" fill={NG} textAnchor="end">mg</text>
      <text x={cx - 6} y={cy - R + 16} fontSize="8.5" fill={MUTED} textAnchor="end">R</text>
      {/* Right summary */}
      <rect x={162} y={24} width={86} height={58} rx="5" fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <text x={205} y={40} fontSize="8.4" fill={INK} textAnchor="middle">離れる条件 N = 0</text>
      <text x={205} y={55} fontSize="8" fill={OK} textAnchor="middle">mv²/R = mg cosθ</text>
      <text x={205} y={71} fontSize="8.5" fill={NG} textAnchor="middle">cosθ = 2/3</text>
    </g>
  );
}

function ElevatorInertia() {
  return (
    <g>
      {/* Left: Ground frame */}
      <text x={66} y={22} fontSize="8.8" fill={ACCENT} textAnchor="middle">地上系（慣性系）</text>
      <rect x={30} y={30} width={72} height={74} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <Arrow x1={110} y1={90} x2={110} y2={48} color={ACCENT} width={1.6} />
      <text x={115} y={72} fontSize="8.5" fill={ACCENT}>a</text>
      <rect x={54} y={80} width={24} height={24} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <text x={66} y={95} fontSize="8.5" fill={INK} textAnchor="middle">m</text>
      <Arrow x1={66} y1={80} x2={66} y2={46} color={OK} width={1.6} />
      <Arrow x1={66} y1={104} x2={66} y2={126} color={NG} width={1.5} />
      <text x={72} y={55} fontSize="8.3" fill={OK}>N</text>
      <text x={72} y={122} fontSize="8.3" fill={NG}>mg</text>
      <text x={66} y={141} fontSize="8.2" fill={ACCENT} textAnchor="middle">ma = N − mg</text>
      {/* Divider */}
      <line x1={132} y1={16} x2={132} y2={140} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Right: Non-inertial elevator frame (N=34 = mg=22 + ma=12) */}
      <text x={190} y={22} fontSize="8.8" fill={WARN} textAnchor="middle">エレベーター内</text>
      <rect x={154} y={30} width={72} height={74} fill={WARN_FILL} stroke={WARN} strokeWidth="1.6" />
      <rect x={178} y={80} width={24} height={24} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <text x={190} y={95} fontSize="8.5" fill={INK} textAnchor="middle">m</text>
      <Arrow x1={190} y1={80} x2={190} y2={46} color={OK} width={1.6} />
      <Arrow x1={184} y1={104} x2={184} y2={126} color={NG} width={1.5} />
      <Arrow x1={198} y1={104} x2={198} y2={116} color={WARN} width={1.6} />
      <text x={196} y={55} fontSize="8.3" fill={OK}>N</text>
      <text x={179} y={123} fontSize="8" fill={NG} textAnchor="end">mg</text>
      <text x={204} y={116} fontSize="8" fill={WARN}>−ma</text>
      <text x={190} y={42} fontSize="7.6" fill={WARN} textAnchor="middle">つり合い（慣性力）</text>
      <text x={190} y={141} fontSize="8.2" fill={OK} textAnchor="middle">N = m(g + a)</text>
    </g>
  );
}

function ShmCircleProj() {
  const cx = 64;
  const cy = 78;
  const r = 40;
  const theta = Math.PI / 3; // 60 deg
  const px = cx + r * Math.cos(theta);
  const py = cy - r * Math.sin(theta);
  // Sine curve starting at t=0 (y=cy) to right (138..236)
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const x = 138 + 98 * u;
    const y = cy - r * Math.sin(u * 2 * Math.PI);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const tx = 138 + 98 * (theta / (2 * Math.PI));
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      <line x1={cx - r - 6} y1={cy} x2={242} y2={cy} stroke={AXIS} strokeWidth="1.1" />
      <line x1={cx} y1={cy - r - 10} x2={cx} y2={cy + r + 10} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      {/* Radius and phase angle */}
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={ACCENT} strokeWidth="1.6" />
      <path
        d={`M ${cx + 16} ${cy} A 16 16 0 0 0 ${(cx + 16 * Math.cos(theta)).toFixed(1)} ${(cy - 16 * Math.sin(theta)).toFixed(1)}`}
        fill="none"
        stroke={WARN}
        strokeWidth="1.2"
      />
      <text x={cx + 21} y={cy - 5} fontSize="8.3" fill={WARN}>θ</text>
      {/* Vertical SHM rod projection */}
      <line x1={120} y1={cy - r - 6} x2={120} y2={cy + r + 6} stroke={OK} strokeWidth="1.3" />
      <line x1={px} y1={py} x2={tx} y2={py} stroke={OK} strokeWidth="1" strokeDasharray="3 2" />
      <circle cx={px} cy={py} r="3.6" fill={ACCENT} />
      <circle cx={120} cy={py} r="4" fill={OK} />
      {/* Sine wave x(t) */}
      <Arrow x1={138} y1={cy + r + 10} x2={138} y2={cy - r - 12} color={AXIS} width={1.1} />
      <polyline points={pts.join(" ")} fill="none" stroke={OK} strokeWidth="1.7" />
      <line x1={tx} y1={py} x2={tx} y2={cy} stroke={WARN} strokeWidth="1" strokeDasharray="2 2" />
      <circle cx={tx} cy={py} r="3.4" fill={NG} />
      <text x={px + 2} y={py - 7} fontSize="8" fill={ACCENT}>P</text>
      <text x={115} y={py - 6} fontSize="8" fill={OK} textAnchor="end">Q</text>
      <text x={144} y={26} fontSize="8.5" fill={MUTED}>x</text>
      <text x={242} y={cy + 12} fontSize="8.5" fill={MUTED} textAnchor="end">t</text>
      <text x={cx} y={136} fontSize="8.5" fill={INK} textAnchor="middle">Δθ = ωΔt</text>
      <text x={188} y={136} fontSize="8.5" fill={OK} textAnchor="middle">T/6 (π/3) など即算出</text>
    </g>
  );
}

function EllipseOrbit() {
  // Exact focus math: rx=64, ry=48 => c=sqrt(64^2 - 48^2)=42.33, e=0.6614
  // r1=21.67, r2=106.33; top=30, bot=126 (clear of equations at y=18 and y=141!)
  const cx = 130;
  const cy = 78;
  const rx = 64;
  const ry = 48;
  const c = Math.sqrt(rx * rx - ry * ry);
  const e = c / rx;
  const fx = cx + c;
  const r1 = rx - c;
  const r2 = rx + c;
  // Equal-area swept wedges: A_peri = ab*(a1 - e*sin(a1)), A_aph = ab*(a2 + e*sin(a2))
  const a1 = 0.72;
  const area1 = a1 - e * Math.sin(a1);
  let a2 = 0.15;
  for (let k = 0; k < 20; k++) {
    a2 -= (a2 + e * Math.sin(a2) - area1) / (1 + e * Math.cos(a2));
  }
  const px1 = cx + rx * Math.cos(a1);
  const py1 = cy - ry * Math.sin(a1);
  const px2 = cx + rx * Math.cos(-a1);
  const py2 = cy - ry * Math.sin(-a1);
  const ax1 = cx - rx * Math.cos(a2);
  const ay1 = cy - ry * Math.sin(a2);
  const ax2 = cx - rx * Math.cos(-a2);
  const ay2 = cy - ry * Math.sin(-a2);
  // Exact angular momentum conservation: r1*v1 = r2*v2
  const v1 = 46;
  const v2 = (v1 * r1) / r2;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      {/* Swept equal-area wedges */}
      <path
        d={`M ${fx.toFixed(1)} ${cy} L ${px1.toFixed(1)} ${py1.toFixed(1)} A ${rx} ${ry} 0 0 1 ${px2.toFixed(1)} ${py2.toFixed(1)} Z`}
        fill={NG_FILL}
        stroke={NG}
        strokeWidth="0.9"
      />
      <path
        d={`M ${fx.toFixed(1)} ${cy} L ${ax1.toFixed(1)} ${ay1.toFixed(1)} A ${rx} ${ry} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)} Z`}
        fill={OK_FILL}
        stroke={OK}
        strokeWidth="0.9"
      />
      {/* Major axis */}
      <line x1={cx - rx} y1={cy} x2={cx + rx} y2={cy} stroke={AXIS} strokeWidth="0.9" strokeDasharray="3 2" />
      {/* Sun */}
      <circle cx={fx} cy={cy} r="6.2" fill={WARN} />
      {/* Perihelion & Aphelion planets + exact perpendicular velocities */}
      <Arrow x1={cx + rx} y1={cy} x2={cx + rx} y2={cy - v1} color={NG} width={1.8} />
      <Arrow x1={cx - rx} y1={cy} x2={cx - rx} y2={cy + v2} color={OK} width={1.7} head={4.5} />
      <RightAngle x={cx + rx} y={cy} ux={-1} uy={0} size={5} color={NG} />
      <RightAngle x={cx - rx} y={cy} ux={1} uy={0} size={5} color={OK} />
      <circle cx={cx + rx} cy={cy} r="3.6" fill={NG} />
      <circle cx={cx - rx} cy={cy} r="3.6" fill={OK} />
      <text x={cx + rx + 7} y={cy - 22} fontSize="8.8" fill={NG}>v₁</text>
      <text x={cx - rx - 7} y={cy + 10} fontSize="8.8" fill={OK} textAnchor="end">v₂</text>
      <text x={(fx + cx + rx) / 2} y={cy + 11} fontSize="8" fill={NG} textAnchor="middle">r₁</text>
      <text x={(fx + cx - rx) / 2} y={cy - 5} fontSize="8" fill={OK} textAnchor="middle">r₂</text>
      <text x={fx} y={cy + 16} fontSize="7.8" fill={WARN} textAnchor="middle">焦点</text>
      <text x={130} y={19} fontSize="8.5" fill={INK} textAnchor="middle">r₁v₁ = r₂v₂（面積速度保存）</text>
      <text x={130} y={141} fontSize="8.2" fill={ACCENT} textAnchor="middle">＋ 万有引力含む全エネルギー保存</text>
    </g>
  );
}

export function MechDiagram({ variant }: { variant: string }) {
  switch (variant) {
    case "vtGraph":
      return <VtGraph />;
    case "projectile2D":
      return <Projectile2D />;
    case "inclineProjectile":
      return <InclineProjectile />;
    case "staticFriction":
      return <StaticFriction />;
    case "atwoodPulley":
      return <AtwoodPulley />;
    case "movablePulley":
      return <MovablePulley />;
    case "twoBlocks":
      return <TwoBlocks />;
    case "rigidTorque":
      return <RigidTorque />;
    case "slideVsTip":
      return <SlideVsTip />;
    case "cutoutCom":
      return <CutoutCom />;
    case "verticalSpring":
      return <VerticalSpring />;
    case "obliqueBounce":
      return <ObliqueBounce />;
    case "movingWedge":
      return <MovingWedge />;
    case "twoMassSpring":
      return <TwoMassSpring />;
    case "conicalPendulum":
      return <ConicalPendulum />;
    case "verticalCircle":
      return <VerticalCircle />;
    case "sphereLeave":
      return <SphereLeave />;
    case "elevatorInertia":
      return <ElevatorInertia />;
    case "shmCircleProj":
      return <ShmCircleProj />;
    case "ellipseOrbit":
      return <EllipseOrbit />;
    default:
      return null;
  }
}

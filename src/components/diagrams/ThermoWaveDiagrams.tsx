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
  const lead = Math.min(7, len * 0.14);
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
  size = 5.5,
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

// ===== 熱力学（8） =====

function KineticBox() {
  return (
    <g>
      {/* 3D box */}
      <polygon points="64,26 146,26 146,104 64,104" fill="none" stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <polygon points="118,46 146,26 146,104 118,124" fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      <rect x={36} y={46} width={82} height={78} fill="none" stroke={INK} strokeWidth="1.4" />
      <line x1={36} y1={46} x2={64} y2={26} stroke={INK} strokeWidth="1.2" />
      <line x1={64} y1={26} x2={146} y2={26} stroke={INK} strokeWidth="1.2" />
      <line x1={118} y1={46} x2={146} y2={26} stroke={INK} strokeWidth="1.2" />
      <line x1={36} y1={124} x2={64} y2={104} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      {/* Bouncing particle at right wall */}
      <Arrow x1={74} y1={66} x2={130} y2={78} color={ACCENT} width={1.6} />
      <Arrow x1={130} y1={78} x2={76} y2={92} color={NG} width={1.6} />
      <circle cx={130} cy={78} r="3.4" fill={NG} />
      <text x={94} y={62} fontSize="8.5" fill={ACCENT} textAnchor="middle">vₓ</text>
      <text x={94} y={101} fontSize="8.5" fill={NG} textAnchor="middle">−vₓ</text>
      <text x={77} y={138} fontSize="8.8" fill={INK} textAnchor="middle">L</text>
      <text x={135} y={24} fontSize="8.5" fill={ACCENT} textAnchor="middle">壁 A</text>
      {/* 3-step card */}
      <rect x={156} y={26} width={92} height={96} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={202} y={46} fontSize="8.6" fill={NG} textAnchor="middle">① 力積 2mvₓ</text>
      <text x={202} y={67} fontSize="8.6" fill={ACCENT} textAnchor="middle">② 回数 vₓ / 2L</text>
      <text x={202} y={88} fontSize="8.4" fill={OK} textAnchor="middle">③ 等方性 × 1/3</text>
      <line x1={164} y1={96} x2={240} y2={96} stroke={AXIS} strokeWidth="0.9" />
      <text x={202} y={112} fontSize="8.1" fill={INK} textAnchor="middle">P = Nm⟨v²⟩ / (3V)</text>
    </g>
  );
}

function PvFourCurves() {
  const ox = 40;
  const oy = 124;
  const ax = 86;
  const ay = 46;
  const dx0 = ax - ox; // 46
  const p0 = oy - ay; // 78
  const isoPts: string[] = [];
  const adiaPts: string[] = [];
  const gamma = 5 / 3;
  for (let i = 0; i <= 28; i++) {
    const x = ax + (112 * i) / 28;
    const ratio = dx0 / (x - ox);
    const yIso = oy - p0 * ratio;
    const yAdia = oy - p0 * Math.pow(ratio, gamma);
    isoPts.push(`${x.toFixed(1)},${yIso.toFixed(1)}`);
    adiaPts.push(`${x.toFixed(1)},${yAdia.toFixed(1)}`);
  }
  return (
    <g>
      <Arrow x1={28} y1={oy} x2={232} y2={oy} color={AXIS} width={1.2} />
      <Arrow x1={ox} y1={134} x2={ox} y2={18} color={AXIS} width={1.2} />
      {/* Isobaric */}
      <Arrow x1={ax} y1={ay} x2={198} y2={ay} color={WARN} width={1.8} />
      {/* Isochoric */}
      <Arrow x1={ax} y1={ay} x2={ax} y2={116} color={MUTED} width={1.8} />
      {/* Isothermal */}
      <polyline points={isoPts.join(" ")} fill="none" stroke={OK} strokeWidth="1.9" />
      {/* Adiabatic (steeper!) */}
      <polyline points={adiaPts.join(" ")} fill="none" stroke={NG} strokeWidth="1.9" />
      <circle cx={ax} cy={ay} r="3.4" fill={ACCENT} />
      <text x={45} y={26} fontSize="9.5" fill={MUTED}>P</text>
      <text x={232} y={136} fontSize="9.5" fill={MUTED} textAnchor="end">V</text>
      <text x={ax} y={38} fontSize="8.2" fill={ACCENT} textAnchor="middle">出発点</text>
      <text x={202} y={49} fontSize="8.8" fill={WARN}>定圧</text>
      <text x={202} y={104} fontSize="8.8" fill={OK}>等温</text>
      <text x={202} y={117} fontSize="8.8" fill={NG}>断熱</text>
      <text x={80} y={112} fontSize="8.5" fill={MUTED} textAnchor="end">定積</text>
      <text x={144} y={138} fontSize="8.2" fill={NG} textAnchor="middle">断熱 (PV<tspan baselineShift="super" fontSize="70%">γ</tspan>) の方が等温 (PV) より急</text>
    </g>
  );
}

function PvCycle() {
  return (
    <g>
      <Arrow x1={26} y1={124} x2={232} y2={124} color={AXIS} width={1.2} />
      <Arrow x1={40} y1={134} x2={40} y2={18} color={AXIS} width={1.2} />
      <rect x={72} y={48} width={110} height={54} fill={OK_FILL} stroke="none" />
      {/* Cycle arrows: A->B (heat in), B->C (heat in), C->D (heat out), D->A (heat out) */}
      <Arrow x1={72} y1={102} x2={72} y2={48} color={NG} width={1.9} />
      <Arrow x1={72} y1={48} x2={182} y2={48} color={NG} width={1.9} />
      <Arrow x1={182} y1={48} x2={182} y2={102} color={ACCENT} width={1.9} />
      <Arrow x1={182} y1={102} x2={72} y2={102} color={ACCENT} width={1.9} />
      <text x={45} y={26} fontSize="9.5" fill={MUTED}>P</text>
      <text x={232} y={136} fontSize="9.5" fill={MUTED} textAnchor="end">V</text>
      <text x={66} y={108} fontSize="8.5" fill={INK} textAnchor="end">A</text>
      <text x={66} y={44} fontSize="8.5" fill={INK} textAnchor="end">B</text>
      <text x={188} y={44} fontSize="8.5" fill={INK}>C</text>
      <text x={188} y={108} fontSize="8.5" fill={INK}>D</text>
      <text x={127} y={40} fontSize="8.5" fill={NG} textAnchor="middle">吸熱 Q&gt;0</text>
      <text x={54} y={78} fontSize="8" fill={NG} textAnchor="middle">Q&gt;0</text>
      <text x={127} y={115} fontSize="8.3" fill={ACCENT} textAnchor="middle">放熱 Q&lt;0</text>
      <text x={198} y={78} fontSize="8" fill={ACCENT}>Q&lt;0</text>
      <text x={127} y={79} fontSize="9" fill={OK} textAnchor="middle">W<tspan baselineShift="sub" fontSize="70%">net</tspan> = 面積</text>
      <text x={127} y={138} fontSize="8.5" fill={INK} textAnchor="middle">e = W<tspan baselineShift="sub" fontSize="70%">net</tspan> / Q<tspan baselineShift="sub" fontSize="70%">in</tspan>（吸熱のみ和）</text>
    </g>
  );
}

function PistonBalance() {
  return (
    <g>
      {/* Vertical cylinder open top */}
      <polyline points="54,28 54,126 124,126 124,28" fill="none" stroke={INK} strokeWidth="2" />
      {/* Gas region */}
      <rect x={55} y={82} width={68} height={43} fill={WARN_FILL} />
      {/* Piston */}
      <rect x={55} y={70} width={68} height={12} fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      {/* Forces: P0S (24) + Mg (18) = PS (42) */}
      <Arrow x1={74} y1={46} x2={74} y2={70} color={ACCENT} width={1.6} />
      <Arrow x1={104} y1={76} x2={104} y2={94} color={NG} width={1.6} />
      <Arrow x1={89} y1={124} x2={89} y2={82} color={OK} width={1.7} />
      <text x={74} y={41} fontSize="8.5" fill={ACCENT} textAnchor="middle">P₀S</text>
      <text x={110} y={94} fontSize="8.5" fill={NG}>Mg</text>
      <text x={95} y={114} fontSize="8.5" fill={OK}>PS</text>
      <text x={130} y={79} fontSize="8" fill={MUTED}>S</text>
      {/* Right summary */}
      <rect x={140} y={34} width={109} height={86} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={194.5} y={54} fontSize="8.5" fill={INK} textAnchor="middle">力のつり合い</text>
      <text x={194.5} y={74} fontSize="8.7" fill={ACCENT} textAnchor="middle">PS = P₀S + Mg</text>
      <text x={194.5} y={92} fontSize="8.7" fill={OK} textAnchor="middle">P = P₀ + Mg/S</text>
      <text x={194.5} y={110} fontSize="7.4" fill={WARN} textAnchor="middle">つり合い中（ゆっくり移動）→ 定圧変化</text>
    </g>
  );
}

function SpringPistonPv() {
  return (
    <g>
      {/* Left: Cylinder + spring piston */}
      <line x1={28} y1={22} x2={88} y2={22} stroke={INK} strokeWidth="2" />
      <path d={SpringPath(58, 22, 58, 72, 6, 6)} fill="none" stroke={OK} strokeWidth="1.5" />
      <polyline points="28,36 28,126 88,126 88,36" fill="none" stroke={INK} strokeWidth="1.8" />
      <rect x={29} y={84} width={58} height={41} fill={FILL} />
      <rect x={29} y={72} width={58} height={12} fill={OK_FILL} stroke={ACCENT} strokeWidth="1.5" />
      <text x={58} y={80.5} fontSize="7.4" fill={ACCENT} textAnchor="middle">質量0</text>
      <text x={58} y={108} fontSize="8.5" fill={ACCENT} textAnchor="middle">気体</text>
      <line x1={29} y1={62} x2={102} y2={62} stroke={WARN} strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1={88} y1={84} x2={102} y2={84} stroke={WARN} strokeWidth="0.9" strokeDasharray="2 2" />
      <Arrow x1={96} y1={84} x2={96} y2={62} color={WARN} width={1.2} />
      <text x={101} y={76} fontSize="8" fill={WARN}>Δx</text>
      <text x={103} y={94} fontSize="6.8" fill={MUTED} textAnchor="middle">自然長</text>
      {/* Right: P-V trapezoid */}
      <Arrow x1={122} y1={122} x2={242} y2={122} color={AXIS} width={1.2} />
      <Arrow x1={132} y1={132} x2={132} y2={24} color={AXIS} width={1.2} />
      {/* Rectangle bottom P1*dV */}
      <rect x={152} y={88} width={68} height={34} fill={FILL} />
      {/* Triangle top 1/2 k dx^2 */}
      <polygon points="152,88 220,44 220,88" fill={OK_FILL} />
      <line x1={152} y1={88} x2={220} y2={88} stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <Arrow x1={152} y1={88} x2={220} y2={44} color={ACCENT} width={1.9} />
      <line x1={152} y1={88} x2={152} y2={122} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <line x1={220} y1={44} x2={220} y2={122} stroke={AXIS} strokeWidth="0.9" strokeDasharray="2 2" />
      <text x={137} y={32} fontSize="9" fill={MUTED}>P</text>
      <text x={242} y={134} fontSize="9" fill={MUTED} textAnchor="end">V</text>
      <text x={186} y={109} fontSize="8.2" fill={ACCENT} textAnchor="middle">P₀ΔV</text>
      <text x={200} y={79} fontSize="8" fill={OK} textAnchor="middle">½kΔx²</text>
      <text x={186} y={30} fontSize="8.6" fill={INK} textAnchor="middle">W = 台形面積</text>
    </g>
  );
}

function CockMixing() {
  return (
    <g>
      {/* Left insulated tank */}
      <rect x={24} y={38} width={86} height={68} fill={FILL} stroke={INK} strokeWidth="3" />
      <rect x={28} y={42} width={78} height={60} fill="none" stroke={ACCENT} strokeWidth="1" />
      <text x={67} y={66} fontSize="9.5" fill={INK} textAnchor="middle">室 A</text>
      <text x={67} y={84} fontSize="8.5" fill={ACCENT} textAnchor="middle">n₁, T₁, V₁</text>
      {/* Right insulated tank */}
      <rect x={150} y={38} width={86} height={68} fill={OK_FILL} stroke={INK} strokeWidth="3" />
      <rect x={154} y={42} width={78} height={60} fill="none" stroke={OK} strokeWidth="1" />
      <text x={193} y={66} fontSize="9.5" fill={INK} textAnchor="middle">室 B</text>
      <text x={193} y={84} fontSize="8.5" fill={OK} textAnchor="middle">n₂, T₂, V₂</text>
      {/* Connecting pipe & cock */}
      <rect x={110} y={66} width={40} height={12} fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <circle cx={130} cy={72} r="8" fill={WARN_FILL} stroke={WARN} strokeWidth="1.6" />
      <line x1={124} y1={72} x2={136} y2={72} stroke={WARN} strokeWidth="2" />
      <text x={130} y={56} fontSize="8.3" fill={WARN} textAnchor="middle">コック開</text>
      <text x={130} y={24} fontSize="8.8" fill={INK} textAnchor="middle">断熱容器：Q = 0・W = 0</text>
      <text x={130} y={126} fontSize="8.8" fill={NG} textAnchor="middle">U₁ + U₂ = U'（内部エネルギー保存）</text>
      <text x={130} y={140} fontSize="8.2" fill={OK} textAnchor="middle">＋ 物質量保存 n₁ + n₂ = n'</text>
    </g>
  );
}

function ConductivePiston() {
  return (
    <g>
      {/* Outer insulated cylinder */}
      <rect x={26} y={34} width={208} height={70} fill="none" stroke={INK} strokeWidth="3" />
      <rect x={30} y={38} width={94} height={62} fill={FILL} />
      <rect x={136} y={38} width={94} height={62} fill={OK_FILL} />
      {/* Conductive movable piston */}
      <rect x={124} y={36} width={12} height={66} fill={WARN_FILL} stroke={WARN} strokeWidth="1.5" />
      <Arrow x1={114} y1={69} x2={146} y2={69} color={NG} width={1.6} />
      <text x={130} y={60} fontSize="7.4" fill={NG} textAnchor="middle">高温→低温</text>
      <text x={130} y={26} fontSize="8.5" fill={NG} textAnchor="middle">熱移動 Q（伝熱可動ピストン）</text>
      <text x={77} y={64} fontSize="9.5" fill={INK} textAnchor="middle">A</text>
      <text x={77} y={82} fontSize="8.4" fill={ACCENT} textAnchor="middle">n<tspan baselineShift="sub" fontSize="70%">A</tspan>, P, T, V<tspan baselineShift="sub" fontSize="70%">A</tspan></text>
      <text x={183} y={64} fontSize="9.5" fill={INK} textAnchor="middle">B</text>
      <text x={183} y={82} fontSize="8.4" fill={OK} textAnchor="middle">n<tspan baselineShift="sub" fontSize="70%">B</tspan>, P, T, V<tspan baselineShift="sub" fontSize="70%">B</tspan></text>
      <text x={130} y={124} fontSize="8.7" fill={INK} textAnchor="middle">平衡後：P<tspan baselineShift="sub" fontSize="70%">A</tspan> = P<tspan baselineShift="sub" fontSize="70%">B</tspan> ・ T<tspan baselineShift="sub" fontSize="70%">A</tspan> = T<tspan baselineShift="sub" fontSize="70%">B</tspan></text>
      <text x={130} y={139} fontSize="8.2" fill={WARN} textAnchor="middle">V<tspan baselineShift="sub" fontSize="70%">A</tspan> + V<tspan baselineShift="sub" fontSize="70%">B</tspan> = 一定・各室モル数保存</text>
    </g>
  );
}

function PvLineMaxT() {
  // Exact tangency: ox=38, oy=124; line w = 100 - (5/9)u => tangent at u=90, w=50 => M=(128, 74), C=4500
  // Asymmetric segment u=36..162 so tangent point (90,50) is visibly NOT the segment midpoint (99,45)!
  const ox = 38;
  const oy = 124;
  const maxHyperPts: string[] = [];
  const lowHyperPts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = 30 + (160 * i) / 32;
    const wMax = 4500 / u;
    const wLow = 3000 / u;
    if (wMax <= 90) {
      maxHyperPts.push(`${(ox + u).toFixed(1)},${(oy - wMax).toFixed(1)}`);
    }
    if (wLow <= 90) {
      lowHyperPts.push(`${(ox + u).toFixed(1)},${(oy - wLow).toFixed(1)}`);
    }
  }
  return (
    <g>
      <Arrow x1={26} y1={oy} x2={234} y2={oy} color={AXIS} width={1.2} />
      <Arrow x1={ox} y1={134} x2={ox} y2={18} color={AXIS} width={1.2} />
      {/* Lower isotherm intersecting twice (u=38.0 and u=142.0) */}
      <polyline points={lowHyperPts.join(" ")} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Tangent isotherm (T_max) */}
      <polyline points={maxHyperPts.join(" ")} fill="none" stroke={NG} strokeWidth="1.8" />
      {/* Straight process line from u=36 to u=162 (asymmetric w.r.t. intercepts u=180, w=100) */}
      <line
        x1={ox + 36}
        y1={oy - 80}
        x2={ox + 162}
        y2={oy - 10}
        stroke={ACCENT}
        strokeWidth="2.1"
      />
      <circle cx={ox + 36} cy={oy - 80} r="3" fill={ACCENT} />
      <circle cx={ox + 162} cy={oy - 10} r="3" fill={ACCENT} />
      {/* Exact tangent point M=(128, 74) */}
      <circle cx={128} cy={74} r="4.2" fill={NG} />
      <text x={44} y={26} fontSize="9.5" fill={MUTED}>P</text>
      <text x={234} y={136} fontSize="9.5" fill={MUTED} textAnchor="end">V</text>
      <text x={135} y={66} fontSize="8.8" fill={NG}>T<tspan baselineShift="sub" fontSize="70%">max</tspan> (接点)</text>
      <text x={198} y={84} fontSize="8" fill={NG} textAnchor="middle">PV=const</text>
      <text x={218} y={119} fontSize="8" fill={MUTED} textAnchor="middle">低温</text>
      <text x={136} y={24} fontSize="8.4" fill={INK} textAnchor="middle">直線と双曲線が接する点（切片中点）</text>
    </g>
  );
}

// ===== 波動（12） =====

function WaveShift() {
  // Left y-x graph (22..126), Right y-t graph (148..242)
  const p1: string[] = [];
  const p2: string[] = [];
  const pt: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const x = 26 + 96 * u;
    const yNow = 76 - 30 * Math.sin(u * 2 * Math.PI);
    const yNext = 76 - 30 * Math.sin(u * 2 * Math.PI - 0.55);
    p1.push(`${x.toFixed(1)},${yNow.toFixed(1)}`);
    p2.push(`${x.toFixed(1)},${yNext.toFixed(1)}`);
    const xt = 152 + 86 * u;
    // At x = 74 (u=0.5), yNow=0, moving UP (since -sin(pi - 0.55) < 0 => positive y!)
    // So y-t starts at 0 heading UP: sin(2pi*t/T)
    const yt = 76 - 30 * Math.sin(u * 2 * Math.PI);
    pt.push(`${xt.toFixed(1)},${yt.toFixed(1)}`);
  }
  return (
    <g>
      <text x={74} y={24} fontSize="9" fill={INK} textAnchor="middle">y-x 図（→進行）</text>
      <Arrow x1={20} y1={76} x2={128} y2={76} color={AXIS} width={1.1} />
      <Arrow x1={26} y1={116} x2={26} y2={34} color={AXIS} width={1.1} />
      <polyline points={p1.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.9" />
      <polyline points={p2.join(" ")} fill="none" stroke={OK} strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx={74} cy={76} r="3.4" fill={NG} />
      <Arrow x1={74} y1={76} x2={74} y2={52} color={NG} width={1.6} />
      <text x={74} y={130} fontSize="8.3" fill={OK} textAnchor="middle">微小ずらしで次は上↑</text>
      <line x1={136} y1={18} x2={136} y2={138} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      <text x={194} y={24} fontSize="9" fill={INK} textAnchor="middle">注目点の y-t 図</text>
      <Arrow x1={146} y1={76} x2={244} y2={76} color={AXIS} width={1.1} />
      <Arrow x1={152} y1={116} x2={152} y2={34} color={AXIS} width={1.1} />
      <polyline points={pt.join(" ")} fill="none" stroke={OK} strokeWidth="1.9" />
      <Arrow x1={152} y1={76} x2={152} y2={52} color={NG} width={1.6} />
      <text x={242} y={88} fontSize="8.5" fill={MUTED} textAnchor="end">t</text>
      <text x={126} y={88} fontSize="8.5" fill={MUTED} textAnchor="end">x</text>
      <text x={195} y={130} fontSize="8.3" fill={NG} textAnchor="middle">t=0 の初動が一致</text>
    </g>
  );
}

function FixedFreeReflect() {
  const freeRef: string[] = [];
  const freeGhost: string[] = [];
  const fixRef: string[] = [];
  const fixGhost: string[] = [];
  const wx = 178;
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const dx = 42 * u;
    const amp = 22 * Math.sin(u * Math.PI);
    freeGhost.push(`${(wx + dx).toFixed(1)},${(52 - amp).toFixed(1)}`);
    freeRef.push(`${(wx - dx).toFixed(1)},${(52 - amp).toFixed(1)}`);
    fixGhost.push(`${(wx + dx).toFixed(1)},${(110 - amp).toFixed(1)}`);
    fixRef.push(`${(wx - dx).toFixed(1)},${(110 + amp).toFixed(1)}`);
  }
  return (
    <g>
      {/* Top: Free end */}
      <text x={24} y={24} fontSize="9" fill={OK}>自由端（反転なし）</text>
      <line x1={22} y1={52} x2={236} y2={52} stroke={AXIS} strokeWidth="1.1" />
      <line x1={wx} y1={24} x2={wx} y2={66} stroke={OK} strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx={wx} cy={52} r="3.4" fill="#FFFFFF" stroke={OK} strokeWidth="1.6" />
      <polyline points={freeGhost.join(" ")} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 2" />
      <polyline points={freeRef.join(" ")} fill="none" stroke={OK} strokeWidth="2.1" />
      <text x={134} y={40} fontSize="8" fill={OK} textAnchor="end">反射波（そのまま）</text>
      <text x={200} y={26} fontSize="7.8" fill={MUTED}>仮想波</text>
      <line x1={20} y1={74} x2={240} y2={74} stroke={AXIS} strokeWidth="0.8" />
      {/* Bottom: Fixed end */}
      <text x={24} y={90} fontSize="9" fill={NG}>固定端（上下反転・位相π）</text>
      <line x1={22} y1={110} x2={236} y2={110} stroke={AXIS} strokeWidth="1.1" />
      <line x1={wx} y1={84} x2={wx} y2={138} stroke={INK} strokeWidth="2.6" />
      <circle cx={wx} cy={110} r="3.4" fill={NG} />
      <polyline points={fixGhost.join(" ")} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 2" />
      <polyline points={fixRef.join(" ")} fill="none" stroke={NG} strokeWidth="2.1" />
      <text x={156} y={142} fontSize="8" fill={NG} textAnchor="end">反射波（上下反転）</text>
      <text x={200} y={84} fontSize="7.8" fill={MUTED}>仮想波</text>
    </g>
  );
}

function PipeResonance() {
  const openPos: string[] = [];
  const openNeg: string[] = [];
  const closePos: string[] = [];
  const closeNeg: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const x = 44 + 132 * u;
    const ao = 12 * Math.cos(u * Math.PI);
    openPos.push(`${x.toFixed(1)},${(42 - ao).toFixed(1)}`);
    openNeg.push(`${x.toFixed(1)},${(42 + ao).toFixed(1)}`);
    const ac = 12 * Math.cos(u * (Math.PI / 2));
    const xc = 32 + 144 * u;
    closePos.push(`${xc.toFixed(1)},${(96 - ac).toFixed(1)}`);
    closeNeg.push(`${xc.toFixed(1)},${(96 + ac).toFixed(1)}`);
  }
  return (
    <g>
      {/* Open pipe */}
      <text x={24} y={22} fontSize="8.8" fill={ACCENT}>開管（基本 L = λ/2）</text>
      <line x1={44} y1={28} x2={176} y2={28} stroke={INK} strokeWidth="1.8" />
      <line x1={44} y1={56} x2={176} y2={56} stroke={INK} strokeWidth="1.8" />
      <polyline points={openPos.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <polyline points={openNeg.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x={186} y={45} fontSize="8.2" fill={ACCENT}>腹—節—腹</text>
      {/* Closed pipe */}
      <text x={24} y={76} fontSize="8.8" fill={OK}>閉管（基本 L<tspan baselineShift="sub" fontSize="70%">eff</tspan> = L + Δx = λ/4）</text>
      <polyline points="44,82 176,82 176,110 44,110" fill="none" stroke={INK} strokeWidth="1.8" />
      <polyline points={closePos.join(" ")} fill="none" stroke={OK} strokeWidth="1.6" />
      <polyline points={closeNeg.join(" ")} fill="none" stroke={OK} strokeWidth="1.2" strokeDasharray="3 2" />
      {/* End correction dx */}
      <line x1={32} y1={82} x2={32} y2={110} stroke={NG} strokeWidth="1" strokeDasharray="2 2" />
      <Arrow x1={32} y1={120} x2={44} y2={120} color={NG} width={1.2} head={4} />
      <text x={38} y={132} fontSize="8" fill={NG} textAnchor="middle">Δx</text>
      <text x={186} y={99} fontSize="8.2" fill={OK}>腹—節</text>
      <text x={138} y={138} fontSize="8.6" fill={INK} textAnchor="middle">隣接共鳴差 ΔL = λ/2（Δx を消去）</text>
    </g>
  );
}

function MovingReflector() {
  return (
    <g>
      {/* Source S */}
      <circle cx={42} cy={74} r="11" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      <text x={42} y={78} fontSize="9.5" fill={ACCENT} textAnchor="middle">S</text>
      {/* Moving reflector wall */}
      <rect x={198} y={40} width={10} height={68} fill={NG_FILL} stroke={NG} strokeWidth="1.6" />
      <Arrow x1={234} y1={74} x2={210} y2={74} color={NG} width={1.6} />
      <text x={224} y={66} fontSize="8.5" fill={NG} textAnchor="middle">u</text>
      <text x={203} y={120} fontSize="8.3" fill={INK} textAnchor="middle">反射板</text>
      {/* Step 1: Source -> Reflector (observer) */}
      <Arrow x1={58} y1={58} x2={194} y2={58} color={ACCENT} width={1.7} />
      <text x={126} y={49} fontSize="8.5" fill={ACCENT} textAnchor="middle">① 受信（観測者）</text>
      <text x={126} y={34} fontSize="8.5" fill={ACCENT} textAnchor="middle">f' = (V+u)/V · f</text>
      {/* Step 2: Reflector (source) -> Source */}
      <Arrow x1={194} y1={90} x2={58} y2={90} color={OK} width={1.7} />
      <text x={126} y={106} fontSize="8.5" fill={OK} textAnchor="middle">② 再放射（音源）</text>
      <text x={126} y={126} fontSize="8.7" fill={OK} textAnchor="middle">f'' = V/(V−u) · f'</text>
    </g>
  );
}

function ObliqueDoppler() {
  // S=(56,108), O=(196,42), vs vector right to (116,108) (len 60)
  // Unit SO = (140,-66)/154.78 = (0.9045,-0.4264); projection = 60*0.9045 = 54.27
  const sx = 56;
  const sy = 108;
  const ox = 196;
  const oy = 42;
  const ux = (ox - sx) / Math.hypot(ox - sx, oy - sy);
  const uy = (oy - sy) / Math.hypot(ox - sx, oy - sy);
  const px = sx + 60 * ux * ux;
  const py = sy + 60 * ux * uy;
  return (
    <g>
      <line x1={sx} y1={sy} x2={ox} y2={oy} stroke={AXIS} strokeWidth="1.2" strokeDasharray="4 3" />
      <Arrow x1={sx} y1={sy} x2={sx + 60} y2={sy} color={ACCENT} width={1.7} />
      <Arrow x1={sx} y1={sy} x2={px} y2={py} color={OK} width={1.9} />
      <line x1={sx + 60} y1={sy} x2={px} y2={py} stroke={MUTED} strokeWidth="1" strokeDasharray="3 2" />
      <RightAngle x={px} y={py} ux={-uy} uy={ux} size={5.5} color={MUTED} />
      <path
        d={`M ${sx + 24} ${sy} A 24 24 0 0 0 ${(sx + 24 * ux).toFixed(1)} ${(sy + 24 * uy).toFixed(1)}`}
        fill="none"
        stroke={WARN}
        strokeWidth="1.2"
      />
      <text x={sx + 29} y={sy - 5} fontSize="8.5" fill={WARN}>θ</text>
      <circle cx={sx} cy={sy} r="5.5" fill={ACCENT} />
      <circle cx={ox} cy={oy} r="5.5" fill={OK} />
      <text x={sx} y={sy + 17} fontSize="8.8" fill={ACCENT} textAnchor="middle">S</text>
      <text x={ox + 9} y={oy + 4} fontSize="8.8" fill={OK}>O</text>
      <text x={sx + 64} y={sy + 3} fontSize="8.5" fill={ACCENT}>v<tspan baselineShift="sub" fontSize="70%">s</tspan></text>
      <text x={82} y={77} fontSize="8.5" fill={OK} textAnchor="middle">v<tspan baselineShift="sub" fontSize="70%">s</tspan> cosθ</text>
      {/* Wind */}
      <Arrow x1={26} y1={32} x2={72} y2={32} color={NG} width={1.4} />
      <text x={49} y={24} fontSize="8.3" fill={NG} textAnchor="middle">風 w → V±w</text>
      <text x={156} y={134} fontSize="8.3" fill={INK} textAnchor="middle">音線方向の成分だけ取り出す</text>
    </g>
  );
}

function TwoSourceInterf() {
  // S1=(94,76), S2=(166,76), d=72; hyperbolas |r1-r2| = 36 => a=18, c=36, b=31.18
  const s1x = 94;
  const s2x = 166;
  const cy = 76;
  const a = 18;
  const b = Math.sqrt(36 * 36 - a * a);
  const rightHyp: string[] = [];
  const leftHyp: string[] = [];
  for (let i = -14; i <= 14; i++) {
    const t = i / 10;
    const dx = a * Math.cosh(t);
    const dy = b * Math.sinh(t);
    if (Math.abs(dy) <= 52) {
      rightHyp.push(`${(130 + dx).toFixed(1)},${(cy + dy).toFixed(1)}`);
      leftHyp.push(`${(130 - dx).toFixed(1)},${(cy + dy).toFixed(1)}`);
    }
  }
  return (
    <g>
      {[18, 36, 54].map((r) => (
        <g key={r} fill="none" stroke={AXIS} strokeWidth="0.8">
          <circle cx={s1x} cy={cy} r={r} strokeDasharray={r === 36 ? "none" : "3 3"} />
          <circle cx={s2x} cy={cy} r={r} strokeDasharray={r === 36 ? "none" : "3 3"} />
        </g>
      ))}
      <line x1={130} y1={22} x2={130} y2={130} stroke={OK} strokeWidth="1.7" />
      <polyline points={rightHyp.join(" ")} fill="none" stroke={OK} strokeWidth="1.5" />
      <polyline points={leftHyp.join(" ")} fill="none" stroke={OK} strokeWidth="1.5" />
      <circle cx={s1x} cy={cy} r="3.8" fill={NG} />
      <circle cx={s2x} cy={cy} r="3.8" fill={NG} />
      <text x={s1x} y={cy + 13} fontSize="8.3" fill={NG} textAnchor="middle">S₁</text>
      <text x={s2x} y={cy + 13} fontSize="8.3" fill={NG} textAnchor="middle">S₂</text>
      <text x={18} y={20} fontSize="7.4" fill={MUTED}>実線:山 / 破線:谷</text>
      <text x={130} y={18} fontSize="8.2" fill={OK} textAnchor="middle">m=0</text>
      <text x={174} y={28} fontSize="8" fill={OK}>m=1</text>
      <text x={86} y={28} fontSize="8" fill={OK} textAnchor="end">m=−1</text>
      <text x={130} y={142} fontSize="8.4" fill={INK} textAnchor="middle">|r₁ − r₂| = mλ &lt; d で本数決定</text>
    </g>
  );
}

function SnellCritical() {
  // Interface y=76, n1=1.5 (bottom), n2=1.0 (top), critical theta_c = asin(2/3) = 41.81 deg
  const ix = 130;
  const iy = 76;
  return (
    <g>
      <rect x={18} y={76} width={224} height={58} fill={FILL} />
      <line x1={18} y1={iy} x2={242} y2={iy} stroke={INK} strokeWidth="1.5" />
      <line x1={ix} y1={20} x2={ix} y2={134} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Normal refraction: theta1=28 deg, theta2=44.8 deg */}
      <Arrow x1={104.5} y1={124} x2={ix} y2={iy} color={ACCENT} width={1.5} />
      <Arrow x1={ix} y1={iy} x2={179.7} y2={26} color={ACCENT} width={1.5} />
      {/* Critical ray: theta_c=41.81 deg => tan=0.8944, y=126 -> dx=44.7 */}
      <Arrow x1={85.3} y1={126} x2={ix} y2={iy} color={NG} width={1.7} />
      <Arrow x1={ix} y1={iy} x2={232} y2={iy} color={NG} width={1.8} />
      <path d="M 130 108 A 32 32 0 0 1 108.7 99.9" fill="none" stroke={NG} strokeWidth="1" />
      {/* Total internal reflection pair: theta1=55 deg > theta_c */}
      <Arrow x1={72.9} y1={116} x2={ix} y2={iy} color={WARN} width={1.3} />
      <Arrow x1={ix} y1={iy} x2={187.1} y2={116} color={WARN} width={1.3} dash="3 2" />
      <text x={28} y={34} fontSize="8.5" fill={MUTED}>n₂（小）</text>
      <text x={28} y={96} fontSize="8.5" fill={ACCENT}>n₁（大）</text>
      <text x={119} y={119} fontSize="8.2" fill={NG} textAnchor="middle">θ<tspan baselineShift="sub" fontSize="70%">c</tspan></text>
      <text x={182} y={69} fontSize="8.2" fill={NG}>屈折角 90°</text>
      <text x={186} y={128} fontSize="8" fill={WARN}>全反射</text>
      <text x={236} y={50} fontSize="8.2" fill={INK} textAnchor="end">sinθ<tspan baselineShift="sub" fontSize="70%">c</tspan> = n₂/n₁</text>
    </g>
  );
}

function YoungFilm() {
  return (
    <g>
      {/* Double slit barrier */}
      <line x1={62} y1={20} x2={62} y2={42} stroke={INK} strokeWidth="2.4" />
      <line x1={62} y1={52} x2={62} y2={92} stroke={INK} strokeWidth="2.4" />
      <line x1={62} y1={102} x2={62} y2={132} stroke={INK} strokeWidth="2.4" />
      {/* Screen */}
      <line x1={212} y1={20} x2={212} y2={132} stroke={INK} strokeWidth="2" />
      {/* Thin film in front of S1 */}
      <rect x={70} y={37} width={12} height={20} fill={WARN_FILL} stroke={WARN} strokeWidth="1.4" />
      {/* Center line O */}
      <line x1={62} y1={72} x2={212} y2={72} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      {/* Rays to shifted bright fringe P' */}
      <line x1={62} y1={47} x2={212} y2={52} stroke={OK} strokeWidth="1.5" />
      <line x1={62} y1={97} x2={212} y2={52} stroke={OK} strokeWidth="1.5" />
      <circle cx={212} cy={52} r="3.4" fill={OK} />
      <Arrow x1={222} y1={72} x2={222} y2={52} color={NG} width={1.5} />
      <text x={55} y={50} fontSize="8.5" fill={INK} textAnchor="end">S₁</text>
      <text x={55} y={100} fontSize="8.5" fill={INK} textAnchor="end">S₂</text>
      <text x={80} y={30} fontSize="8.2" fill={WARN} textAnchor="middle">膜(n, t)</text>
      <text x={227} y={64} fontSize="8" fill={NG}>移動</text>
      <text x={218} y={50} fontSize="8.3" fill={OK}>P'</text>
      <text x={216} y={82} fontSize="8.2" fill={MUTED}>O</text>
      <text x={132} y={136} fontSize="8.4" fill={INK} textAnchor="middle">光学距離 +(n−1)t → 膜側へ移動</text>
    </g>
  );
}

function ThinFilmPhase() {
  return (
    <g>
      <rect x={18} y={56} width={174} height={44} fill={FILL} />
      <rect x={18} y={100} width={174} height={28} fill="rgba(107,114,128,0.16)" />
      <line x1={18} y1={56} x2={192} y2={56} stroke={INK} strokeWidth="1.5" />
      <line x1={18} y1={100} x2={192} y2={100} stroke={INK} strokeWidth="1.5" />
      {/* Rays */}
      <Arrow x1={38} y1={22} x2={86} y2={56} color={ACCENT} width={1.6} />
      <Arrow x1={86} y1={56} x2={134} y2={22} color={NG} width={1.6} />
      <line x1={86} y1={56} x2={112} y2={100} stroke={ACCENT} strokeWidth="1.5" />
      <line x1={112} y1={100} x2={138} y2={56} stroke={ACCENT} strokeWidth="1.5" />
      <Arrow x1={138} y1={56} x2={186} y2={22} color={OK} width={1.6} />
      <circle cx={86} cy={56} r="3.4" fill={NG} />
      <circle cx={112} cy={100} r="3.4" fill={OK} />
      {/* Indices */}
      <text x={24} y={48} fontSize="8.5" fill={MUTED}>n₁</text>
      <text x={24} y={82} fontSize="8.5" fill={ACCENT}>n₂</text>
      <text x={24} y={118} fontSize="8.5" fill={INK}>n₃</text>
      <text x={118} y={24} fontSize="8.5" fill={NG}>①</text>
      <text x={176} y={24} fontSize="8.5" fill={OK}>②</text>
      <text x={58} y={82} fontSize="8.3" fill={ACCENT}>厚さ d</text>
      {/* Right checklist */}
      <rect x={198} y={32} width={52} height={82} rx="4" fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <text x={224} y={48} fontSize="7.8" fill={INK} textAnchor="middle">小→大で</text>
      <text x={224} y={62} fontSize="8" fill={NG} textAnchor="middle">位相 π</text>
      <text x={224} y={76} fontSize="7.8" fill={MUTED} textAnchor="middle">(λ/2)</text>
      <text x={224} y={96} fontSize="7.8" fill={OK} textAnchor="middle">①と②を</text>
      <text x={224} y={108} fontSize="7.8" fill={OK} textAnchor="middle">比較</text>
    </g>
  );
}

function NewtonRing() {
  // Flat plate bottom y=114, lens sphere center (98, 22), R=92
  // At r=54: dy = sqrt(92^2 - 54^2) = 74.48 => arc y = 22 + 74.48 = 96.5, gap d = 17.5
  const cx = 98;
  const cy = 22;
  const r = 54;
  const ay = 96.5;
  return (
    <g>
      <rect x={28} y={114} width={140} height={18} fill="rgba(107,114,128,0.18)" stroke={INK} strokeWidth="1.2" />
      {/* Plano-convex lens */}
      <path d={`M ${cx - r} 84 L ${cx + r} 84 L ${cx + r} ${ay} A 92 92 0 0 1 ${cx - r} ${ay} Z`} fill={FILL} stroke={ACCENT} strokeWidth="1.5" />
      {/* Geometry right triangle: R, r, R-d */}
      <line x1={cx} y1={cy} x2={cx} y2={114} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={cx} y1={cy} x2={cx + r} y2={ay} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1={cx} y1={ay} x2={cx + r} y2={ay} stroke={OK} strokeWidth="1.4" />
      <line x1={cx + r} y1={ay} x2={cx + r} y2={114} stroke={NG} strokeWidth="2.1" />
      <circle cx={cx} cy={cy} r="2.4" fill={ACCENT} />
      <circle cx={cx} cy={114} r="3" fill={INK} />
      <text x={131} y={56} fontSize="8.5" fill={ACCENT}>R</text>
      <text x={cx + 27} y={ay - 4} fontSize="8.5" fill={OK} textAnchor="middle">r</text>
      <text x={cx + r + 5} y={109} fontSize="8.5" fill={NG}>d</text>
      <text x={cx - 4} y={64} fontSize="7.8" fill={MUTED} textAnchor="end">R−d</text>
      {/* Right summary */}
      <rect x={174} y={28} width={74} height={92} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={211} y={48} fontSize="8" fill={INK} textAnchor="middle">三平方の定理</text>
      <text x={211} y={64} fontSize="7.6" fill={ACCENT} textAnchor="middle">r²+(R−d)²=R²</text>
      <text x={211} y={84} fontSize="8.8" fill={NG} textAnchor="middle">d ≈ r² / 2R</text>
      <text x={211} y={101} fontSize="6.9" fill={OK} textAnchor="middle">反射光は中心が暗点</text>
      <text x={211} y={112} fontSize="6.9" fill={MUTED} textAnchor="middle">（空気層）</text>
    </g>
  );
}

function LensRay() {
  // Exact thin lens: lens x=126, f=44 (F=82, F'=170), a=76 (x=50), h=26 => b=104.5 (x=230.5), h'=-35.75
  const lx = 126;
  const ay = 78;
  const ox = 50;
  const oh = 26;
  const ix = 230.5;
  const iy = 78 + 35.75;
  return (
    <g>
      <line x1={18} y1={ay} x2={244} y2={ay} stroke={AXIS} strokeWidth="1.2" />
      {/* Convex lens */}
      <path d="M 126 28 Q 138 78 126 128 Q 114 78 126 28 Z" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      {/* Object */}
      <Arrow x1={ox} y1={ay} x2={ox} y2={ay - oh} color={OK} width={2} />
      {/* Principal rays */}
      <polyline points={`${ox},${ay - oh} ${lx},${ay - oh} ${ix},${iy}`} fill="none" stroke={NG} strokeWidth="1.5" />
      <line x1={ox} y1={ay - oh} x2={ix} y2={iy} stroke={ACCENT} strokeWidth="1.5" />
      {/* Real inverted image */}
      <Arrow x1={ix} y1={ay} x2={ix} y2={iy} color={NG} width={2} />
      {/* Focal points */}
      <circle cx={82} cy={ay} r="2.6" fill={WARN} />
      <circle cx={170} cy={ay} r="2.6" fill={WARN} />
      <text x={82} y={ay + 12} fontSize="8.3" fill={WARN} textAnchor="middle">F</text>
      <text x={170} y={ay - 6} fontSize="8.3" fill={WARN} textAnchor="middle">F'</text>
      <text x={ox} y={ay + 12} fontSize="8.2" fill={OK} textAnchor="middle">物体</text>
      <text x={ix} y={ay - 6} fontSize="8.2" fill={NG} textAnchor="middle">実像</text>
      <Arrow x1={ox} y1={134} x2={lx} y2={134} color={OK} width={1} head={4} />
      <text x={88} y={131} fontSize="8.2" fill={OK} textAnchor="middle">a</text>
      <Arrow x1={lx} y1={134} x2={ix} y2={134} color={NG} width={1} head={4} />
      <text x={178} y={131} fontSize="8.2" fill={NG} textAnchor="middle">b (&gt;0)</text>
      <text x={196} y={28} fontSize="8.5" fill={INK} textAnchor="middle">1/a + 1/b = 1/f</text>
    </g>
  );
}

function ObliqueThinFilm() {
  // Film y=54..98 (d=44). Incident angle i=48 deg, refracted angle r=25 deg (dx=44*tan25=20.5)
  // Exit point on upper surface: x = 90 + 41 = 131
  // Exact wavefront foot from (131,54) perpendicular to ray1 dir (sin48,-cos48) = (0.743,-0.669)
  const fx = 90 + 41 * 0.743 * 0.743;
  const fy = 54 - 41 * 0.743 * 0.669;
  return (
    <g>
      <rect x={22} y={54} width={166} height={44} fill={FILL} />
      <line x1={22} y1={54} x2={188} y2={54} stroke={INK} strokeWidth="1.5" />
      <line x1={22} y1={98} x2={188} y2={98} stroke={INK} strokeWidth="1.5" />
      {/* Normal */}
      <line x1={90} y1={18} x2={90} y2={114} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      {/* Rays */}
      <Arrow x1={50} y1={18} x2={90} y2={54} color={ACCENT} width={1.6} />
      <Arrow x1={90} y1={54} x2={130} y2={18} color={ACCENT} width={1.5} />
      <line x1={90} y1={54} x2={110.5} y2={98} stroke={OK} strokeWidth="1.7" />
      <line x1={110.5} y1={98} x2={131} y2={54} stroke={OK} strokeWidth="1.7" />
      <Arrow x1={131} y1={54} x2={171} y2={18} color={OK} width={1.6} />
      {/* Wavefront perpendicular drop */}
      <line x1={131} y1={54} x2={fx} y2={fy} stroke={NG} strokeWidth="1.2" strokeDasharray="3 2" />
      <RightAngle x={fx} y={fy} ux={0.743} uy={-0.669} size={4.5} color={NG} />
      <text x={78} y={36} fontSize="8.5" fill={WARN}>i</text>
      <text x={92} y={82} fontSize="8.5" fill={OK}>r</text>
      <text x={32} y={80} fontSize="8.5" fill={ACCENT}>d, n</text>
      {/* Right summary */}
      <rect x={194} y={34} width={56} height={74} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={222} y={54} fontSize="7.8" fill={MUTED} textAnchor="middle">i でなく r</text>
      <text x={222} y={72} fontSize="8.3" fill={OK} textAnchor="middle">光路差</text>
      <text x={222} y={89} fontSize="8.4" fill={NG} textAnchor="middle">2nd cos r</text>
    </g>
  );
}

export function ThermoWaveDiagram({
  field,
  variant,
}: {
  field: "thermo" | "wave";
  variant: string;
}) {
  if (field === "thermo") {
    switch (variant) {
      case "kineticBox":
        return <KineticBox />;
      case "pvFourCurves":
        return <PvFourCurves />;
      case "pvCycle":
        return <PvCycle />;
      case "pistonBalance":
        return <PistonBalance />;
      case "springPistonPv":
        return <SpringPistonPv />;
      case "cockMixing":
        return <CockMixing />;
      case "conductivePiston":
        return <ConductivePiston />;
      case "pvLineMaxT":
        return <PvLineMaxT />;
      default:
        return null;
    }
  }
  switch (variant) {
    case "waveShift":
      return <WaveShift />;
    case "fixedFreeReflect":
      return <FixedFreeReflect />;
    case "pipeResonance":
      return <PipeResonance />;
    case "movingReflector":
      return <MovingReflector />;
    case "obliqueDoppler":
      return <ObliqueDoppler />;
    case "twoSourceInterf":
      return <TwoSourceInterf />;
    case "snellCritical":
      return <SnellCritical />;
    case "youngFilm":
      return <YoungFilm />;
    case "thinFilmPhase":
      return <ThinFilmPhase />;
    case "newtonRing":
      return <NewtonRing />;
    case "lensRay":
      return <LensRay />;
    case "obliqueThinFilm":
      return <ObliqueThinFilm />;
    default:
      return null;
  }
}

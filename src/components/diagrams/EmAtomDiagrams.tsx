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

function BFieldCross({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={MUTED} strokeWidth="0.9">
      <line x1={x - 3} y1={y - 3} x2={x + 3} y2={y + 3} />
      <line x1={x + 3} y1={y - 3} x2={x - 3} y2={y + 3} />
    </g>
  );
}

// ===== 電磁気（15） =====

function GaussSphere() {
  const cx = 88;
  const cy = 78;
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      <circle cx={cx} cy={cy} r="46" fill={FILL} stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx={cx} cy={cy} r="19" fill={NG_FILL} stroke={NG} strokeWidth="1.6" />
      <text x={cx} y={cy + 3} fontSize="8.8" fill={NG} textAnchor="middle">+Q</text>
      {rays.map((deg) => {
        const a = (deg * Math.PI) / 180;
        const x1 = cx + 31 * Math.cos(a);
        const y1 = cy + 31 * Math.sin(a);
        const x2 = cx + 58 * Math.cos(a);
        const y2 = cy + 58 * Math.sin(a);
        return <Arrow key={deg} x1={x1} y1={y1} x2={x2} y2={y2} color={OK} width={1.3} head={4.5} />;
      })}
      <text x={cx + 52} y={cy - 10} fontSize="8.3" fill={OK}>E</text>
      <line x1={95.3} y1={95.6} x2={105.6} y2={120.5} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 2" />
      <text x={105} y={108} fontSize="8.2" fill={ACCENT}>r</text>
      <rect x={156} y={34} width={92} height={84} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={202} y={53} fontSize="8.6" fill={INK} textAnchor="middle">ガウスの法則</text>
      <text x={202} y={72} fontSize="8.5" fill={ACCENT} textAnchor="middle">ES = 4πkQ<tspan baselineShift="sub" fontSize="70%">内</tspan></text>
      <line x1={166} y1={80} x2={238} y2={80} stroke={AXIS} strokeWidth="0.9" />
      <text x={202} y={98} fontSize="8.2" fill={OK} textAnchor="middle">E(4πr²) = 4πkQ</text>
      <text x={202} y={111} fontSize="8" fill={MUTED} textAnchor="middle">球対称の閉曲面</text>
    </g>
  );
}

function CapVQ() {
  return (
    <g>
      {/* Left: Battery connected (V const) */}
      <text x={68} y={24} fontSize="8.8" fill={OK} textAnchor="middle">電池接続中</text>
      <polyline points="34,70 34,46 58,46" fill="none" stroke={INK} strokeWidth="1.4" />
      <polyline points="34,76 34,102 62,102" fill="none" stroke={INK} strokeWidth="1.4" />
      <polyline points="78,46 102,46 102,102 74,102" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* Closed switch */}
      <circle cx={58} cy={46} r="2.2" fill={OK} />
      <circle cx={78} cy={46} r="2.2" fill={OK} />
      <line x1={58} y1={46} x2={78} y2={46} stroke={OK} strokeWidth="2.2" />
      {/* Battery (long=thin +, short=thick -) */}
      <line x1={27} y1={70} x2={41} y2={70} stroke={INK} strokeWidth="1.4" />
      <line x1={30} y1={76} x2={38} y2={76} stroke={INK} strokeWidth="2.6" />
      {/* Capacitor */}
      <line x1={62} y1={91} x2={62} y2={113} stroke={ACCENT} strokeWidth="2.4" />
      <line x1={74} y1={91} x2={74} y2={113} stroke={ACCENT} strokeWidth="2.4" />
      <text x={68} y={125} fontSize="9.2" fill={OK} textAnchor="middle">V 一定</text>
      <text x={68} y={139} fontSize="8.3" fill={INK} textAnchor="middle">U = ½CV²</text>
      {/* Divider */}
      <line x1={130} y1={18} x2={130} y2={140} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Right: Switch open (Q const) */}
      <text x={192} y={24} fontSize="8.8" fill={NG} textAnchor="middle">スイッチ開放</text>
      <polyline points="158,70 158,46 182,46" fill="none" stroke={MUTED} strokeWidth="1.3" />
      <polyline points="158,76 158,102 186,102" fill="none" stroke={MUTED} strokeWidth="1.3" />
      <polyline points="202,46 226,46 226,102 198,102" fill="none" stroke={INK} strokeWidth="1.4" />
      {/* Open switch */}
      <circle cx={182} cy={46} r="2.2" fill={NG} />
      <circle cx={202} cy={46} r="2.2" fill={NG} />
      <line x1={182} y1={46} x2={198} y2={33} stroke={NG} strokeWidth="2" />
      {/* Battery (long=thin +, short=thick -) */}
      <line x1={151} y1={70} x2={165} y2={70} stroke={MUTED} strokeWidth="1.4" />
      <line x1={154} y1={76} x2={162} y2={76} stroke={MUTED} strokeWidth="2.6" />
      {/* Isolated dashed box (right plate + right wire only) */}
      <rect x={192} y={40} width={40} height={76} rx="4" fill={NG_FILL} stroke={NG} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={186} y1={91} x2={186} y2={113} stroke={ACCENT} strokeWidth="2.4" />
      <line x1={198} y1={91} x2={198} y2={113} stroke={ACCENT} strokeWidth="2.4" />
      <text x={192} y={125} fontSize="9.2" fill={NG} textAnchor="middle">Q 一定</text>
      <text x={192} y={139} fontSize="8.3" fill={INK} textAnchor="middle">U = Q² / (2C)</text>
    </g>
  );
}

function IsolatedIsland() {
  return (
    <g>
      {/* Isolated island highlight: encloses C1 right plate (70), C2 top plate (y=88), C3 left plate (190) */}
      <rect x={65} y={38} width={130} height={55} rx="10" fill={WARN_FILL} stroke={WARN} strokeWidth="1.5" strokeDasharray="4 3" />
      {/* Left terminal -> C1 -> center node */}
      <line x1={26} y1={58} x2={60} y2={58} stroke={INK} strokeWidth="1.5" />
      <line x1={60} y1={44} x2={60} y2={72} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={70} y1={44} x2={70} y2={72} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={70} y1={58} x2={190} y2={58} stroke={INK} strokeWidth="1.5" />
      {/* Right C3 -> terminal */}
      <line x1={190} y1={44} x2={190} y2={72} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={200} y1={44} x2={200} y2={72} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={200} y1={58} x2={234} y2={58} stroke={INK} strokeWidth="1.5" />
      {/* Down C2 -> ground */}
      <line x1={130} y1={58} x2={130} y2={88} stroke={INK} strokeWidth="1.5" />
      <line x1={114} y1={88} x2={146} y2={88} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={114} y1={98} x2={146} y2={98} stroke={ACCENT} strokeWidth="2.2" />
      <line x1={130} y1={98} x2={130} y2={118} stroke={INK} strokeWidth="1.4" />
      <line x1={118} y1={118} x2={142} y2={118} stroke={INK} strokeWidth="1.5" />
      <line x1={122} y1={122} x2={138} y2={122} stroke={INK} strokeWidth="1.2" />
      {/* Node Vx */}
      <circle cx={130} cy={58} r="4" fill={NG} />
      <text x={130} y={48} fontSize="8.8" fill={NG} textAnchor="middle">Vₓ</text>
      <text x={32} y={50} fontSize="8.3" fill={ACCENT}>V₁</text>
      <text x={228} y={50} fontSize="8.3" fill={ACCENT} textAnchor="end">V₂</text>
      <text x={65} y={34} fontSize="8" fill={MUTED} textAnchor="middle">C₁</text>
      <text x={195} y={34} fontSize="8" fill={MUTED} textAnchor="middle">C₃</text>
      <text x={152} y={104} fontSize="8" fill={MUTED}>C₂</text>
      <text x={75} y={71} fontSize="7.6" fill={NG}>−q₁</text>
      <text x={186} y={71} fontSize="7.6" fill={NG} textAnchor="end">+q₃</text>
      <text x={108} y={84} fontSize="7.6" fill={NG} textAnchor="end">+q₂</text>
      <text x={130} y={24} fontSize="8.8" fill={WARN} textAnchor="middle">孤立島：総電荷が保存</text>
      <text x={130} y={138} fontSize="8.5" fill={INK} textAnchor="middle">−q₁ + q₂ + q₃ = Q₀（初期値）</text>
    </g>
  );
}

function DielectricSplit() {
  return (
    <g>
      {/* Left: Parallel insertion = Series */}
      <text x={68} y={24} fontSize="8.8" fill={ACCENT} textAnchor="middle">平行挿入＝直列</text>
      <rect x={36} y={40} width={64} height={24} fill={FILL} />
      <rect x={36} y={64} width={64} height={26} fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <line x1={34} y1={40} x2={102} y2={40} stroke={INK} strokeWidth="2.4" />
      <line x1={34} y1={90} x2={102} y2={90} stroke={INK} strokeWidth="2.4" />
      <text x={68} y={56} fontSize="8" fill={ACCENT} textAnchor="middle">空気 d₁</text>
      <text x={68} y={80} fontSize="8" fill={WARN} textAnchor="middle">ε<tspan baselineShift="sub" fontSize="70%">r</tspan>, d₂</text>
      {/* Equivalent series icon */}
      <text x={68} y={108} fontSize="8.2" fill={MUTED} textAnchor="middle">↓ 等価回路</text>
      <line x1={30} y1={124} x2={52} y2={124} stroke={INK} strokeWidth="1.4" />
      <line x1={52} y1={116} x2={52} y2={132} stroke={ACCENT} strokeWidth="2" />
      <line x1={58} y1={116} x2={58} y2={132} stroke={ACCENT} strokeWidth="2" />
      <line x1={58} y1={124} x2={78} y2={124} stroke={INK} strokeWidth="1.4" />
      <line x1={78} y1={116} x2={78} y2={132} stroke={WARN} strokeWidth="2" />
      <line x1={84} y1={116} x2={84} y2={132} stroke={WARN} strokeWidth="2" />
      <line x1={84} y1={124} x2={106} y2={124} stroke={INK} strokeWidth="1.4" />
      <text x={68} y={142} fontSize="8" fill={ACCENT} textAnchor="middle">1/C = 1/C₁ + 1/C₂</text>
      {/* Divider */}
      <line x1={130} y1={18} x2={130} y2={142} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      {/* Right: Perpendicular insertion = Parallel */}
      <text x={192} y={24} fontSize="8.8" fill={OK} textAnchor="middle">垂直挿入＝並列</text>
      <rect x={160} y={40} width={32} height={50} fill={FILL} />
      <rect x={192} y={40} width={32} height={50} fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <line x1={158} y1={40} x2={226} y2={40} stroke={INK} strokeWidth="2.4" />
      <line x1={158} y1={90} x2={226} y2={90} stroke={INK} strokeWidth="2.4" />
      <text x={176} y={68} fontSize="7.8" fill={ACCENT} textAnchor="middle">S₁</text>
      <text x={208} y={68} fontSize="7.8" fill={WARN} textAnchor="middle">ε<tspan baselineShift="sub" fontSize="70%">r</tspan> S₂</text>
      {/* Equivalent parallel icon */}
      <text x={192} y={103} fontSize="8.2" fill={MUTED} textAnchor="middle">↓ 等価回路</text>
      <line x1={164} y1={121} x2={176} y2={121} stroke={INK} strokeWidth="1.4" />
      <polyline points="176,121 176,114 189,114" fill="none" stroke={INK} strokeWidth="1.3" />
      <polyline points="176,121 176,128 189,128" fill="none" stroke={INK} strokeWidth="1.3" />
      <line x1={189} y1={109} x2={189} y2={119} stroke={ACCENT} strokeWidth="2" />
      <line x1={195} y1={109} x2={195} y2={119} stroke={ACCENT} strokeWidth="2" />
      <line x1={189} y1={123} x2={189} y2={133} stroke={WARN} strokeWidth="2" />
      <line x1={195} y1={123} x2={195} y2={133} stroke={WARN} strokeWidth="2" />
      <polyline points="195,114 208,114 208,121 220,121" fill="none" stroke={INK} strokeWidth="1.3" />
      <polyline points="195,128 208,128 208,121" fill="none" stroke={INK} strokeWidth="1.3" />
      <text x={192} y={144} fontSize="8" fill={OK} textAnchor="middle">C = C₁ + C₂</text>
    </g>
  );
}

function PotentialMethod() {
  return (
    <g>
      {/* Ground rail at bottom */}
      <line x1={40} y1={118} x2={220} y2={118} stroke={OK} strokeWidth="2" />
      <line x1={130} y1={118} x2={130} y2={128} stroke={OK} strokeWidth="1.5" />
      <line x1={118} y1={128} x2={142} y2={128} stroke={OK} strokeWidth="1.5" />
      <line x1={122} y1={132} x2={138} y2={132} stroke={OK} strokeWidth="1.2" />
      <text x={150} y={133} fontSize="8.3" fill={OK}>基準 0 V</text>
      {/* Left branch E1 (long=thin +, short=thick -) */}
      <line x1={40} y1={118} x2={40} y2={88} stroke={INK} strokeWidth="1.4" />
      <line x1={32} y1={82} x2={48} y2={82} stroke={ACCENT} strokeWidth="1.4" />
      <line x1={36} y1={88} x2={44} y2={88} stroke={ACCENT} strokeWidth="2.6" />
      <polyline points="40,82 40,54 70,54" fill="none" stroke={INK} strokeWidth="1.4" />
      <rect x={70} y={48} width={28} height={12} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <line x1={98} y1={54} x2={162} y2={54} stroke={INK} strokeWidth="1.4" />
      {/* Right branch E2 (long=thin +, short=thick -) */}
      <rect x={162} y={48} width={28} height={12} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <polyline points="190,54 220,54 220,82" fill="none" stroke={INK} strokeWidth="1.4" />
      <line x1={212} y1={82} x2={228} y2={82} stroke={ACCENT} strokeWidth="1.4" />
      <line x1={216} y1={88} x2={224} y2={88} stroke={ACCENT} strokeWidth="2.6" />
      <line x1={220} y1={88} x2={220} y2={118} stroke={INK} strokeWidth="1.4" />
      {/* Middle branch R3 */}
      <line x1={130} y1={54} x2={130} y2={74} stroke={INK} strokeWidth="1.4" />
      <rect x={124} y={74} width={12} height={26} fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <line x1={130} y1={100} x2={130} y2={118} stroke={INK} strokeWidth="1.4" />
      {/* Unknown node Vx */}
      <circle cx={130} cy={54} r="4.2" fill={NG} />
      <Arrow x1={104} y1={43} x2={124} y2={43} color={OK} width={1.4} head={4.5} />
      <Arrow x1={156} y1={43} x2={136} y2={43} color={OK} width={1.4} head={4.5} />
      <Arrow x1={116} y1={66} x2={116} y2={92} color={NG} width={1.4} head={4.5} />
      <text x={40} y={46} fontSize="8.5" fill={ACCENT} textAnchor="middle">E₁</text>
      <text x={220} y={46} fontSize="8.5" fill={ACCENT} textAnchor="middle">E₂</text>
      <text x={130} y={32} fontSize="9" fill={NG} textAnchor="middle">Vₓ</text>
      <text x={84} y={71} fontSize="8" fill={MUTED} textAnchor="middle">R₁</text>
      <text x={176} y={71} fontSize="8" fill={MUTED} textAnchor="middle">R₂</text>
      <text x={144} y={90} fontSize="8" fill={MUTED}>R₃</text>
      <text x={110} y={38} fontSize="8" fill={OK} textAnchor="middle">I₁</text>
      <text x={150} y={38} fontSize="8" fill={OK} textAnchor="middle">I₂</text>
      <text x={108} y={84} fontSize="8" fill={NG} textAnchor="end">I₃</text>
      <text x={130} y={20} fontSize="8.6" fill={INK} textAnchor="middle">節点 Vₓ で I₁ + I₂ = I₃</text>
    </g>
  );
}

function Wheatstone() {
  // Diamond vertices: A=(54,68), C=(130,24), B=(206,68), D=(130,112)
  // Angle atan2(44, 76) = 30.07 deg
  const ang = 30.07;
  return (
    <g>
      <line x1={24} y1={68} x2={54} y2={68} stroke={INK} strokeWidth="1.5" />
      <line x1={206} y1={68} x2={236} y2={68} stroke={INK} strokeWidth="1.5" />
      <polygon points="54,68 130,24 206,68 130,112" fill={FILL} stroke={ACCENT} strokeWidth="1.6" />
      {/* Resistors along edges */}
      <g transform="translate(92 46) rotate(-30.07)">
        <rect x={-13} y={-5.5} width={26} height={11} fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.4" />
      </g>
      <g transform={`translate(168 46) rotate(${ang})`}>
        <rect x={-13} y={-5.5} width={26} height={11} fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.4" />
      </g>
      <g transform={`translate(92 90) rotate(${ang})`}>
        <rect x={-13} y={-5.5} width={26} height={11} fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.4" />
      </g>
      <g transform="translate(168 90) rotate(-30.07)">
        <rect x={-13} y={-5.5} width={26} height={11} fill="#FFFFFF" stroke={ACCENT} strokeWidth="1.4" />
      </g>
      {/* Central galvanometer branch C-D (open / zero current) */}
      <line x1={130} y1={24} x2={130} y2={112} stroke={NG} strokeWidth="1.3" strokeDasharray="3 3" />
      <circle cx={130} cy={68} r="11" fill="#FFFFFF" stroke={NG} strokeWidth="1.4" />
      <text x={130} y={71} fontSize="8.8" fill={NG} textAnchor="middle">G</text>
      <text x={148} y={71} fontSize="8" fill={NG}>I = 0</text>
      <text x={78} y={36} fontSize="8.5" fill={ACCENT} textAnchor="end">R₁</text>
      <text x={182} y={36} fontSize="8.5" fill={ACCENT}>R₂</text>
      <text x={78} y={104} fontSize="8.5" fill={ACCENT} textAnchor="end">R₃</text>
      <text x={182} y={104} fontSize="8.5" fill={ACCENT}>R₄</text>
      <text x={48} y={61} fontSize="8.5" fill={INK} textAnchor="end">A</text>
      <text x={212} y={61} fontSize="8.5" fill={INK}>B</text>
      <text x={130} y={18} fontSize="8.3" fill={OK} textAnchor="middle">C</text>
      <text x={130} y={124} fontSize="8.3" fill={OK} textAnchor="middle">D</text>
      <text x={130} y={139} fontSize="8.8" fill={INK} textAnchor="middle">平衡条件：R₁R₄ = R₂R₃ ⇒ V<tspan baselineShift="sub" fontSize="70%">C</tspan> = V<tspan baselineShift="sub" fontSize="70%">D</tspan></text>
    </g>
  );
}

function LoadLine() {
  // Concave-up V-I curve for bulb: x = I (u in [0..175]), y = V (w in [0..96])
  // Curve: w = 0.0042 * u^2. Load line: w = 88 - 0.50 * u
  // Exact intersection: 0.0042 u^2 + 0.50 u - 88 = 0 => u = (-0.50 + sqrt(0.25 + 1.4784)) / 0.0084 = 97.0, w = 39.5
  const ox = 40;
  const oy = 124;
  const curvePts: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const u = (152 * i) / 32;
    const w = 0.0042 * u * u;
    if (w <= 98) {
      curvePts.push(`${(ox + u).toFixed(1)},${(oy - w).toFixed(1)}`);
    }
  }
  const uInt = (-0.5 + Math.sqrt(0.25 + 4 * 0.0042 * 88)) / (2 * 0.0042);
  const wInt = 88 - 0.5 * uInt;
  const ix = ox + uInt;
  const iy = oy - wInt;
  return (
    <g>
      <Arrow x1={28} y1={oy} x2={232} y2={oy} color={AXIS} width={1.2} />
      <Arrow x1={ox} y1={134} x2={ox} y2={18} color={AXIS} width={1.2} />
      <polyline points={curvePts.join(" ")} fill="none" stroke={ACCENT} strokeWidth="2.1" />
      <line x1={ox} y1={oy - 88} x2={ox + 176} y2={oy} stroke={OK} strokeWidth="1.9" />
      {/* Intersection projections */}
      <line x1={ix} y1={iy} x2={ix} y2={oy} stroke={NG} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={ox} y1={iy} x2={ix} y2={iy} stroke={NG} strokeWidth="1" strokeDasharray="3 2" />
      <circle cx={ix} cy={iy} r="4.2" fill={NG} />
      <text x={45} y={24} fontSize="9.2" fill={MUTED}>V</text>
      <text x={232} y={136} fontSize="9.2" fill={MUTED} textAnchor="end">I</text>
      <text x={35} y={oy - 85} fontSize="8.3" fill={OK} textAnchor="end">E</text>
      <text x={ox + 176} y={136} fontSize="8" fill={OK} textAnchor="middle">E/r</text>
      <text x={196} y={34} fontSize="8.3" fill={ACCENT}>電球特性</text>
      <text x={190} y={96} fontSize="8.3" fill={OK} textAnchor="middle">V = E − rI</text>
      <text x={ix} y={136} fontSize="8.3" fill={NG} textAnchor="middle">I*</text>
      <text x={35} y={iy + 3} fontSize="8.3" fill={NG} textAnchor="end">V*</text>
      <text x={ix + 15} y={iy - 4} fontSize="8.2" fill={NG}>動作点</text>
    </g>
  );
}

function LorentzCircle() {
  const cx = 86;
  const cy = 78;
  const r = 42;
  const dots: Array<[number, number]> = [];
  for (const x of [28, 56, 84, 112, 140]) {
    for (const y of [32, 62, 92, 122]) {
      dots.push([x, y]);
    }
  }
  return (
    <g>
      <rect x={16} y={20} width={140} height={116} fill={FILL} stroke={AXIS} strokeWidth="0.9" rx="4" />
      {dots.map(([x, y]) => (
        <BFieldCross key={`${x}-${y}`} x={x} y={y} />
      ))}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ACCENT} strokeWidth="1.9" />
      {/* Velocity tangent UP, Lorentz force toward center LEFT */}
      <Arrow x1={cx + r} y1={cy} x2={cx + r} y2={cy - 34} color={OK} width={1.8} />
      <Arrow x1={cx + r} y1={cy} x2={cx + r - 30} y2={cy} color={NG} width={1.8} />
      <RightAngle x={cx + r} y={cy} ux={-1} uy={0} size={5.5} color={MUTED} />
      <circle cx={cx + r} cy={cy} r="4.2" fill={NG} />
      <text x={cx + r + 5} y={cy - 22} fontSize="8.2" fill={OK}>v (+q)</text>
      <text x={cx + r - 18} y={cy - 6} fontSize="8.8" fill={NG} textAnchor="middle">F</text>
      <text x={96} y={62} fontSize="8.2" fill={ACCENT} textAnchor="middle">r</text>
      <line x1={cx} y1={cy} x2={cx + r * 0.7} y2={cy - r * 0.7} stroke={ACCENT} strokeWidth="1" strokeDasharray="3 2" />
      <text x={28} y={132} fontSize="8" fill={MUTED}>⊗ B</text>
      {/* Right formulas */}
      <rect x={166} y={30} width={82} height={96} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={207} y={50} fontSize="8.6" fill={INK} textAnchor="middle">F ⊥ v（仕事 0）</text>
      <text x={207} y={69} fontSize="8.4" fill={NG} textAnchor="middle">mv²/r = qvB</text>
      <line x1={174} y1={78} x2={240} y2={78} stroke={AXIS} strokeWidth="0.9" />
      <text x={207} y={96} fontSize="8.2" fill={ACCENT} textAnchor="middle">r = mv / (qB)</text>
      <text x={207} y={114} fontSize="8.2" fill={OK} textAnchor="middle">T = 2πm / (qB)</text>
    </g>
  );
}

function MagStripPass() {
  // Strip x=78..126 (width d=48), enter at (78,114), radius R=64 => center O=(78,50)
  // Exit at x=126 => dy = sqrt(64^2 - 48^2) = 42.33 => (126, 92.33)
  // Tangent exit dir = (42.33, -48)/64 = (0.661, -0.750)
  const ox = 78;
  const oy = 50;
  const ex = 126;
  const ey = 92.33;
  return (
    <g>
      <rect x={78} y={20} width={48} height={114} fill={FILL} stroke={ACCENT} strokeWidth="1.2" />
      {[36, 62, 88].map((y) => (
        <g key={y}>
          <BFieldCross x={92} y={y} />
          <BFieldCross x={112} y={y} />
        </g>
      ))}
      <BFieldCross x={92} y={124} />
      <BFieldCross x={112} y={114} />
      {/* Entry ray */}
      <Arrow x1={26} y1={114} x2={78} y2={114} color={OK} width={1.7} />
      {/* Exact circular arc from (78,114) to (126,92.33) */}
      <path d={`M 78 114 A 64 64 0 0 0 ${ex} ${ey}`} fill="none" stroke={NG} strokeWidth="2.1" />
      {/* Tangent exit ray */}
      <Arrow x1={ex} y1={ey} x2={ex + 28} y2={ey - 31.8} color={OK} width={1.7} />
      {/* Center O and radii */}
      <line x1={ox} y1={oy} x2={78} y2={114} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={ox} y1={oy} x2={ex} y2={ey} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={ox} y1={ey} x2={ex} y2={ey} stroke={MUTED} strokeWidth="1" strokeDasharray="2 2" />
      <path d="M 78 72 A 22 22 0 0 0 94.5 64.6" fill="none" stroke={WARN} strokeWidth="1.2" />
      <circle cx={ox} cy={oy} r="3.2" fill={ACCENT} />
      <text x={ox - 6} y={oy - 2} fontSize="8.5" fill={ACCENT} textAnchor="end">O</text>
      <text x={48} y={108} fontSize="8.4" fill={OK} textAnchor="middle">v (+q)</text>
      <text x={102} y={143} fontSize="8.4" fill={ACCENT} textAnchor="middle">幅 d</text>
      <text x={110} y={71} fontSize="8.2" fill={ACCENT}>r</text>
      <text x={85} y={67} fontSize="8" fill={WARN}>θ</text>
      <rect x={162} y={32} width={86} height={86} rx="5" fill={WARN_FILL} stroke={WARN} strokeWidth="1" />
      <text x={205} y={52} fontSize="8.4" fill={INK} textAnchor="middle">中心は v に垂直</text>
      <text x={205} y={72} fontSize="8.6" fill={OK} textAnchor="middle">d &lt; r → 通過</text>
      <text x={205} y={88} fontSize="8.6" fill={NG} textAnchor="middle">d &gt; r → 跳ね返る</text>
      <text x={205} y={106} fontSize="8.3" fill={ACCENT} textAnchor="middle">sinθ = d / r</text>
    </g>
  );
}

function HallEffect() {
  return (
    <g>
      {/* 3D conducting slab */}
      <polygon points="38,60 66,42 204,42 176,60" fill={FILL} stroke={ACCENT} strokeWidth="1.2" />
      <polygon points="176,60 204,42 204,76 176,94" fill="rgba(30,58,95,0.2)" stroke={ACCENT} strokeWidth="1.2" />
      <rect x={38} y={60} width={138} height={34} fill={FILL} stroke={ACCENT} strokeWidth="1.4" />
      {/* B field pointing straight UP (+z) */}
      {[78, 126, 174].map((x) => (
        <Arrow key={x} x1={x} y1={42} x2={x} y2={19} color={MUTED} width={1.2} head={4.5} />
      ))}
      <text x={182} y={29} fontSize="8.5" fill={MUTED}>B</text>
      {/* Carrier +q moving right (+x): v × B = x × z = -y (toward front!) */}
      <Arrow x1={62} y1={77} x2={116} y2={77} color={ACCENT} width={1.7} />
      <text x={90} y={71} fontSize="8.5" fill={ACCENT} textAnchor="middle">v (+q)</text>
      <circle cx={124} cy={72} r="4.2" fill={NG} />
      {/* Lorentz force toward front face (+charge accumulates front), Hall E toward back: parallel to depth axis (28,-18) */}
      <Arrow x1={124} y1={72} x2={104} y2={85} color={NG} width={1.6} />
      <Arrow x1={124} y1={72} x2={144} y2={59} color={OK} width={1.6} />
      <text x={98} y={102} fontSize="8" fill={NG} textAnchor="middle">qvB</text>
      <text x={147} y={63} fontSize="8" fill={OK}>qE</text>
      {/* Accumulated charges & depth d */}
      <text x={156} y={88} fontSize="8.8" fill={NG}>+ + +</text>
      <text x={160} y={49} fontSize="8.8" fill={ACCENT}>− − −</text>
      <text x={196} y={96} fontSize="8.3" fill={OK}>d</text>
      <text x={130} y={124} fontSize="8.6" fill={INK} textAnchor="middle">つり合い：qE = qvB（E = vB）</text>
      <text x={130} y={139} fontSize="8.5" fill={OK} textAnchor="middle">ホール電圧 V<tspan baselineShift="sub" fontSize="70%">H</tspan> = vBd</text>
    </g>
  );
}

function RailRod() {
  return (
    <g>
      <rect x={44} y={34} width={174} height={74} fill={FILL} />
      {[72, 104, 136, 168, 198].map((x) => (
        <g key={x}>
          <BFieldCross x={x} y={54} />
          <BFieldCross x={x} y={88} />
        </g>
      ))}
      {/* U-rails & resistor R */}
      <polyline points="218,34 44,34 44,108 218,108" fill="none" stroke={INK} strokeWidth="2" />
      <rect x={37} y={58} width={14} height={26} fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <text x={28} y={74} fontSize="8.8" fill={INK} textAnchor="end">R</text>
      {/* Conducting rod */}
      <line x1={144} y1={28} x2={144} y2={114} stroke={ACCENT} strokeWidth="4.2" />
      <Arrow x1={144} y1={59} x2={182} y2={59} color={WARN} width={1.7} />
      <Arrow x1={144} y1={76} x2={184} y2={76} color={OK} width={1.8} />
      <Arrow x1={144} y1={71} x2={108} y2={71} color={NG} width={1.7} />
      {/* Induced current CCW (UP through rod, LEFT along top rail) */}
      <Arrow x1={116} y1={26} x2={82} y2={26} color={ACCENT} width={1.4} head={4.5} />
      <text x={99} y={20} fontSize="8.3" fill={ACCENT} textAnchor="middle">I</text>
      <text x={186} y={62} fontSize="8.1" fill={WARN}>F<tspan baselineShift="sub" fontSize="70%">外</tspan></text>
      <text x={188} y={79} fontSize="8.6" fill={OK}>v</text>
      <text x={118} y={64} fontSize="8.4" fill={NG} textAnchor="middle">IBl</text>
      <text x={152} y={27} fontSize="8.2" fill={NG}>+</text>
      <text x={152} y={118} fontSize="8.2" fill={ACCENT}>−</text>
      <text x={130} y={128} fontSize="8.2" fill={INK} textAnchor="middle">① V = vBl → ② I = vBl/R</text>
      <text x={130} y={141} fontSize="8.2" fill={NG} textAnchor="middle">③ ma = F<tspan baselineShift="sub" fontSize="70%">外</tspan> − IBl（⊗ B）</text>
    </g>
  );
}

function CapRailRod() {
  return (
    <g>
      <rect x={44} y={34} width={174} height={74} fill={FILL} />
      {[78, 112, 168, 198].map((x) => (
        <g key={x}>
          <BFieldCross x={x} y={54} />
          <BFieldCross x={x} y={88} />
        </g>
      ))}
      <polyline points="218,34 44,34 44,64" fill="none" stroke={INK} strokeWidth="2" />
      <polyline points="44,78 44,108 218,108" fill="none" stroke={INK} strokeWidth="2" />
      {/* Capacitor C */}
      <line x1={32} y1={64} x2={56} y2={64} stroke={ACCENT} strokeWidth="2.4" />
      <line x1={32} y1={78} x2={56} y2={78} stroke={ACCENT} strokeWidth="2.4" />
      <text x={24} y={74} fontSize="8.8" fill={ACCENT} textAnchor="end">C</text>
      <text x={60} y={60} fontSize="8" fill={NG}>+q</text>
      <text x={60} y={88} fontSize="8" fill={ACCENT}>−q</text>
      {/* Conducting rod */}
      <line x1={144} y1={28} x2={144} y2={114} stroke={ACCENT} strokeWidth="4.2" />
      <Arrow x1={144} y1={71} x2={184} y2={71} color={OK} width={1.8} />
      <Arrow x1={144} y1={71} x2={108} y2={71} color={NG} width={1.7} />
      <text x={182} y={64} fontSize="8.6" fill={OK} textAnchor="middle">v</text>
      <text x={118} y={64} fontSize="8.4" fill={NG} textAnchor="middle">IBl</text>
      <text x={225} y={74} fontSize="8" fill={MUTED}>⊗ B</text>
      <text x={130} y={127} fontSize="8.3" fill={INK} textAnchor="middle">積分：mΔv = −BlΔq</text>
      <text x={130} y={141} fontSize="8.3" fill={OK} textAnchor="middle">定常：v'Bl = q'/C（I = 0）</text>
    </g>
  );
}

function LoopEnterExit() {
  return (
    <g>
      {/* Top: Magnetic field strip & 3 coil positions */}
      <rect x={86} y={24} width={88} height={44} fill={FILL} stroke={ACCENT} strokeWidth="1" />
      {[100, 120, 140, 160].map((x) => (
        <g key={x}>
          <BFieldCross x={x} y={38} />
          <BFieldCross x={x} y={54} />
        </g>
      ))}
      {/* Motion arrow v -> */}
      <Arrow x1={42} y1={46} x2={64} y2={46} color={ACCENT} width={1.4} head={4.5} />
      <text x={53} y={40} fontSize="8" fill={ACCENT} textAnchor="middle">v</text>
      {/* Enter coil (CCW -> +I); field width L=88 (86..174), coil width a=30 => I=0 span L-a=58 (101..159) */}
      <rect x={71} y={32} width={30} height={28} fill={OK_FILL} stroke={OK} strokeWidth="1.6" />
      {/* Inside coil (I=0) */}
      <rect x={115} y={32} width={30} height={28} fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Exit coil (CW -> -I) */}
      <rect x={159} y={32} width={30} height={28} fill={NG_FILL} stroke={NG} strokeWidth="1.6" />
      <text x={85} y={20} fontSize="7.8" fill={OK} textAnchor="middle">進入(反時計)</text>
      <text x={130} y={20} fontSize="7.8" fill={MUTED} textAnchor="middle">内部 I=0</text>
      <text x={175} y={20} fontSize="7.8" fill={NG} textAnchor="middle">退出(時計)</text>
      {/* Bottom: Aligned I-t graph */}
      <Arrow x1={26} y1={108} x2={236} y2={108} color={AXIS} width={1.2} />
      <Arrow x1={38} y1={136} x2={38} y2={78} color={AXIS} width={1.2} />
      <polyline
        points="38,108 71,108 71,86 101,86 101,108 159,108 159,130 189,130 189,108 228,108"
        fill="none"
        stroke={ACCENT}
        strokeWidth="2"
      />
      <rect x={71} y={86} width={30} height={22} fill={OK_FILL} />
      <rect x={159} y={108} width={30} height={22} fill={NG_FILL} />
      <text x={44} y={82} fontSize="7.6" fill={MUTED}>I（反時計が正）</text>
      <text x={236} y={120} fontSize="8.8" fill={MUTED} textAnchor="end">t</text>
      <text x={86} y={100} fontSize="8" fill={OK} textAnchor="middle">+I₀</text>
      <text x={174} y={123} fontSize="8" fill={NG} textAnchor="middle">−I₀</text>
    </g>
  );
}

function RlcSeriesVec() {
  const ox = 72;
  const oy = 78;
  return (
    <g>
      <Arrow x1={34} y1={oy} x2={166} y2={oy} color={AXIS} width={1.1} />
      <Arrow x1={ox} y1={130} x2={ox} y2={20} color={AXIS} width={1.1} />
      {/* V_R horizontal, V_L up, V_C down */}
      <Arrow x1={ox} y1={oy} x2={132} y2={oy} color={ACCENT} width={1.9} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={26} color={OK} width={1.9} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={112} color={NG} width={1.9} />
      {/* Resultant V: (132, oy - (52-34)=60) */}
      <polyline points={`132,${oy} 132,60 ${ox},60`} fill="none" stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <Arrow x1={ox} y1={oy} x2={132} y2={60} color={WARN} width={2.1} />
      <path d="M 96 78 A 24 24 0 0 0 94.9 71.1" fill="none" stroke={WARN} strokeWidth="1.2" />
      <text x={101} y={74} fontSize="8" fill={WARN}>φ</text>
      <text x={162} y={oy + 12} fontSize="8.5" fill={MUTED} textAnchor="end">基準 I</text>
      <text x={112} y={oy + 13} fontSize="8.3" fill={ACCENT} textAnchor="middle">V<tspan baselineShift="sub" fontSize="70%">R</tspan></text>
      <text x={ox - 7} y={32} fontSize="8.5" fill={OK} textAnchor="end">V<tspan baselineShift="sub" fontSize="70%">L</tspan></text>
      <text x={ox - 7} y={110} fontSize="8.5" fill={NG} textAnchor="end">V<tspan baselineShift="sub" fontSize="70%">C</tspan></text>
      <text x={112} y={53} fontSize="8.8" fill={WARN} textAnchor="middle">V</text>
      <text x={ox - 7} y={64} fontSize="7.8" fill={OK} textAnchor="end">V<tspan baselineShift="sub" fontSize="70%">L</tspan>−V<tspan baselineShift="sub" fontSize="70%">C</tspan></text>
      <rect x={170} y={38} width={78} height={74} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={209} y={56} fontSize="8.4" fill={INK} textAnchor="middle">RLC 直列</text>
      <text x={209} y={74} fontSize="8.2" fill={ACCENT} textAnchor="middle">基準：共通電流 I</text>
      <text x={209} y={92} fontSize="8" fill={WARN} textAnchor="middle">V = √(V<tspan baselineShift="sub" fontSize="70%">R</tspan>²+</text>
      <text x={209} y={104} fontSize="8" fill={WARN} textAnchor="middle">(V<tspan baselineShift="sub" fontSize="70%">L</tspan>−V<tspan baselineShift="sub" fontSize="70%">C</tspan>)²)</text>
    </g>
  );
}

function RlcParallelVec() {
  const ox = 72;
  const oy = 78;
  return (
    <g>
      <Arrow x1={34} y1={oy} x2={166} y2={oy} color={AXIS} width={1.1} />
      <Arrow x1={ox} y1={130} x2={ox} y2={20} color={AXIS} width={1.1} />
      {/* I_R horizontal, I_C UP (+pi/2), I_L DOWN (-pi/2) */}
      <Arrow x1={ox} y1={oy} x2={132} y2={oy} color={ACCENT} width={1.9} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={26} color={OK} width={1.9} />
      <Arrow x1={ox} y1={oy} x2={ox} y2={112} color={NG} width={1.9} />
      <polyline points={`132,${oy} 132,60 ${ox},60`} fill="none" stroke={MUTED} strokeWidth="0.9" strokeDasharray="3 2" />
      <Arrow x1={ox} y1={oy} x2={132} y2={60} color={WARN} width={2.1} />
      <path d="M 96 78 A 24 24 0 0 0 94.9 71.1" fill="none" stroke={WARN} strokeWidth="1.2" />
      <text x={101} y={74} fontSize="8" fill={WARN}>φ</text>
      <text x={162} y={oy + 12} fontSize="8.5" fill={MUTED} textAnchor="end">基準 V</text>
      <text x={112} y={oy + 13} fontSize="8.3" fill={ACCENT} textAnchor="middle">I<tspan baselineShift="sub" fontSize="70%">R</tspan></text>
      <text x={ox - 7} y={32} fontSize="8.5" fill={OK} textAnchor="end">I<tspan baselineShift="sub" fontSize="70%">C</tspan></text>
      <text x={ox - 7} y={110} fontSize="8.5" fill={NG} textAnchor="end">I<tspan baselineShift="sub" fontSize="70%">L</tspan></text>
      <text x={112} y={53} fontSize="8.8" fill={WARN} textAnchor="middle">I</text>
      <text x={ox - 7} y={64} fontSize="7.8" fill={OK} textAnchor="end">I<tspan baselineShift="sub" fontSize="70%">C</tspan>−I<tspan baselineShift="sub" fontSize="70%">L</tspan></text>
      <rect x={170} y={38} width={78} height={74} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={209} y={56} fontSize="8.4" fill={INK} textAnchor="middle">RLC 並列</text>
      <text x={209} y={74} fontSize="8.2" fill={OK} textAnchor="middle">基準：共通電圧 V</text>
      <text x={209} y={92} fontSize="8" fill={WARN} textAnchor="middle">I = √(I<tspan baselineShift="sub" fontSize="70%">R</tspan>²+</text>
      <text x={209} y={104} fontSize="8" fill={WARN} textAnchor="middle">(I<tspan baselineShift="sub" fontSize="70%">C</tspan>−I<tspan baselineShift="sub" fontSize="70%">L</tspan>)²)</text>
    </g>
  );
}

// ===== 原子物理（5） =====

function PhotoelectricGraph() {
  // Exact line K = h*nu - W: slope = 0.56. Metal 1: (54, 118) -> (90, 97.8) -> (210, 30.6)
  // Metal 2 (parallel, same slope h!): (54, 134) -> (118.6, 97.8) -> (224, 38.8)
  return (
    <g>
      <Arrow x1={26} y1={98} x2={236} y2={98} color={AXIS} width={1.2} />
      <Arrow x1={54} y1={138} x2={54} y2={18} color={AXIS} width={1.2} />
      <line x1={54} y1={118} x2={90} y2={98} stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1={90} y1={98} x2={206} y2={33} stroke={ACCENT} strokeWidth="2.1" />
      <line x1={54} y1={134} x2={119} y2={98} stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 2" />
      <line x1={119} y1={98} x2={224} y2={39} stroke={MUTED} strokeWidth="1.5" strokeDasharray="4 2" />
      <circle cx={90} cy={98} r="3.4" fill={OK} />
      <circle cx={54} cy={118} r="3.4" fill={NG} />
      {/* Slope triangle */}
      <polyline points="140,70 176,70 176,50" fill="none" stroke={WARN} strokeWidth="1.1" />
      <text x={146} y={43} fontSize="8.2" fill={WARN} textAnchor="middle">傾き h（不変）</text>
      <text x={60} y={24} fontSize="8.6" fill={MUTED}>K<tspan baselineShift="sub" fontSize="70%">max</tspan></text>
      <text x={236} y={110} fontSize="9" fill={MUTED} textAnchor="end">ν</text>
      <text x={99} y={109} fontSize="8.4" fill={OK} textAnchor="middle">ν₀</text>
      <text x={122} y={112} fontSize="8" fill={MUTED} textAnchor="middle">ν₀'</text>
      <text x={49} y={121} fontSize="8.4" fill={NG} textAnchor="end">−W</text>
      <text x={200} y={26} fontSize="8.2" fill={ACCENT} textAnchor="middle">K<tspan baselineShift="sub" fontSize="70%">max</tspan> = hν − W</text>
    </g>
  );
}

function XraySpectrum() {
  // Continuous Bremsstrahlung spectrum starting strictly at lambda_min = 66
  // plus sharp characteristic peaks K_beta (x=122) and K_alpha (x=148)
  const pts: string[] = [];
  for (let x = 66; x <= 228; x += 2) {
    const t = (x - 66) / 34;
    let y = 122 - 72 * t * Math.exp(1 - t);
    // Add sharp characteristic K_beta (peak y=40.5) and K_alpha (peak y=24.7), so K_alpha > K_beta unclipped
    y -= 18 * Math.exp(-Math.pow((x - 120) / 2.2, 2));
    y -= 55 * Math.exp(-Math.pow((x - 148) / 2.4, 2));
    pts.push(`${x},${Math.max(22, y).toFixed(1)}`);
  }
  return (
    <g>
      <Arrow x1={26} y1={122} x2={236} y2={122} color={AXIS} width={1.2} />
      <Arrow x1={38} y1={132} x2={38} y2={18} color={AXIS} width={1.2} />
      <polyline points={pts.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.9" />
      <circle cx={66} cy={122} r="3.6" fill={NG} />
      <line x1={66} y1={122} x2={66} y2={100} stroke={NG} strokeWidth="1" strokeDasharray="3 2" />
      <text x={44} y={26} fontSize="8.5" fill={MUTED}>強度</text>
      <text x={236} y={134} fontSize="9" fill={MUTED} textAnchor="end">λ</text>
      <text x={66} y={136} fontSize="8.4" fill={NG} textAnchor="middle">λ<tspan baselineShift="sub" fontSize="70%">min</tspan></text>
      <text x={120} y={36} fontSize="8.3" fill={OK} textAnchor="middle">K<tspan baselineShift="sub" fontSize="70%">β</tspan></text>
      <text x={148} y={20} fontSize="8.3" fill={OK} textAnchor="middle">K<tspan baselineShift="sub" fontSize="70%">α</tspan></text>
      <text x={198} y={42} fontSize="7.9" fill={OK} textAnchor="middle">陽極金属で決定</text>
      <text x={108} y={111} fontSize="7.9" fill={NG} textAnchor="middle">加速電圧Vのみ</text>
    </g>
  );
}

function ComptonScatter() {
  const ox = 98;
  const oy = 78;
  // Incident photon wavy line from (24,78) to (98,78)
  const wavePts = (x1: number, y1: number, x2: number, y2: number, cycles = 4, amp = 3.2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const px = -uy;
    const py = ux;
    const arr: string[] = [];
    const n = 28;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const s = u > 0.08 && u < 0.88 ? amp * Math.sin(u * cycles * 2 * Math.PI) : 0;
      arr.push(`${(x1 + dx * u + px * s).toFixed(1)},${(y1 + dy * u + py * s).toFixed(1)}`);
    }
    return arr.join(" ");
  };
  return (
    <g>
      <line x1={20} y1={oy} x2={208} y2={oy} stroke={AXIS} strokeWidth="1" strokeDasharray="3 3" />
      <polyline points={wavePts(24, oy, ox - 5, oy, 4, 3.2)} fill="none" stroke={ACCENT} strokeWidth="1.5" />
      <Arrow x1={ox - 12} y1={oy} x2={ox - 3} y2={oy} color={ACCENT} width={1.4} head={4.5} />
      {/* Scattered photon up-right */}
      <polyline points={wavePts(ox, oy, 174, 28, 5, 3)} fill="none" stroke={OK} strokeWidth="1.5" />
      <Arrow x1={164} y1={35} x2={178} y2={25} color={OK} width={1.4} head={4.5} />
      {/* Recoil electron down-right */}
      <Arrow x1={ox} y1={oy} x2={162} y2={128} color={NG} width={1.8} />
      <circle cx={ox} cy={oy} r="4.5" fill={NG} />
      {/* Angles */}
      <path d="M 122 78 A 24 24 0 0 0 118 65" fill="none" stroke={OK} strokeWidth="1.1" />
      <path d="M 122 78 A 24 24 0 0 1 117 93" fill="none" stroke={NG} strokeWidth="1.1" />
      <text x={58} y={66} fontSize="8.5" fill={ACCENT} textAnchor="middle">h/λ</text>
      <text x={136} y={40} fontSize="8.5" fill={OK} textAnchor="middle">h/λ'</text>
      <text x={126} y={118} fontSize="8.5" fill={NG} textAnchor="middle">mv</text>
      <text x={128} y={71} fontSize="8.2" fill={OK}>θ</text>
      <text x={126} y={91} fontSize="8.2" fill={NG}>φ</text>
      <text x={208} y={48} fontSize="8.2" fill={OK} textAnchor="middle">λ' &gt; λ</text>
      <text x={210} y={102} fontSize="7.9" fill={INK} textAnchor="middle">p保存＋E保存</text>
    </g>
  );
}

function BohrOrbit() {
  const cx = 86;
  const cy = 78;
  const r = 42;
  // Exact closed de Broglie standing wave with n = 4
  const wavePts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * 2 * Math.PI;
    const rad = r + 5.2 * Math.sin(4 * t);
    wavePts.push(`${(cx + rad * Math.cos(t)).toFixed(1)},${(cy + rad * Math.sin(t)).toFixed(1)}`);
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={AXIS} strokeWidth="1.1" strokeDasharray="3 2" />
      <polygon points={wavePts.join(" ")} fill="none" stroke={ACCENT} strokeWidth="1.6" />
      {/* Nucleus +e */}
      <circle cx={cx} cy={cy} r="7.5" fill={NG_FILL} stroke={NG} strokeWidth="1.4" />
      <text x={cx} y={cy + 3} fontSize="8.2" fill={NG} textAnchor="middle">+e</text>
      {/* Electron e- at top (86, 36) */}
      <Arrow x1={cx} y1={cy - r} x2={cx + 32} y2={cy - r} color={OK} width={1.6} />
      <Arrow x1={cx} y1={cy - r} x2={cx} y2={cy - r + 24} color={NG} width={1.5} />
      <circle cx={cx} cy={cy - r} r="3.8" fill={ACCENT} />
      <text x={cx + 34} y={cy - r + 3} fontSize="8.5" fill={OK}>v</text>
      <text x={cx + 7} y={cy - r + 20} fontSize="8.2" fill={NG}>F</text>
      {/* Right summary */}
      <rect x={148} y={32} width={100} height={90} rx="5" fill={FILL} stroke={AXIS} strokeWidth="1" />
      <text x={198} y={52} fontSize="8.3" fill={INK} textAnchor="middle">量子条件 (n = 4)</text>
      <text x={198} y={71} fontSize="8.2" fill={ACCENT} textAnchor="middle">2πr<tspan baselineShift="sub" fontSize="70%">n</tspan> = n(h/mv<tspan baselineShift="sub" fontSize="70%">n</tspan>)</text>
      <line x1={156} y1={80} x2={240} y2={80} stroke={AXIS} strokeWidth="0.9" />
      <text x={198} y={98} fontSize="8.1" fill={NG} textAnchor="middle">クーロン力 = 向心力</text>
      <text x={198} y={113} fontSize="8" fill={OK} textAnchor="middle">ke²/r² = mv²/r</text>
    </g>
  );
}

function EnergyLevels() {
  // Exact E_n = -1/n^2 scaling: E=0 at y=20, E1 at y=132 (span = 112)
  const yOf = (n: number) => 20 + 112 / (n * n);
  const y1 = yOf(1); // 132
  const y2 = yOf(2); // 48
  const y3 = yOf(3); // 32.4
  const y4 = yOf(4); // 27
  return (
    <g>
      <Arrow x1={26} y1={138} x2={26} y2={16} color={AXIS} width={1.2} />
      <text x={20} y={24} fontSize="8" fill={MUTED} textAnchor="end">E</text>
      <line x1={40} y1={20} x2={152} y2={20} stroke={AXIS} strokeWidth="1" strokeDasharray="3 2" />
      <line x1={40} y1={y4} x2={152} y2={y4} stroke={ACCENT} strokeWidth="1.2" />
      <line x1={40} y1={y3} x2={152} y2={y3} stroke={ACCENT} strokeWidth="1.3" />
      <line x1={40} y1={y2} x2={152} y2={y2} stroke={ACCENT} strokeWidth="1.5" />
      <line x1={40} y1={y1} x2={152} y2={y1} stroke={INK} strokeWidth="2" />
      {/* Staggered labels to prevent overlap */}
      <text x={37} y={23} fontSize="7.8" fill={MUTED} textAnchor="end">∞</text>
      <text x={156} y={29} fontSize="7.6" fill={ACCENT}>n=4</text>
      <text x={156} y={39} fontSize="7.6" fill={ACCENT}>n=3</text>
      <text x={156} y={51} fontSize="8" fill={ACCENT}>n=2</text>
      <text x={156} y={134} fontSize="8.2" fill={INK}>n=1</text>
      {/* Transitions */}
      <Arrow x1={68} y1={y2} x2={68} y2={y1} color={NG} width={1.8} />
      <Arrow x1={104} y1={y3} x2={104} y2={y2} color={OK} width={1.8} />
      <Arrow x1={134} y1={y4} x2={134} y2={y3} color={WARN} width={1.4} head={4} />
      <text x={73} y={96} fontSize="7.8" fill={NG} textAnchor="start">ライマン</text>
      <text x={104} y={61} fontSize="7.8" fill={OK} textAnchor="middle">バルマー</text>
      <text x={130} y={42} fontSize="7.2" fill={WARN} textAnchor="middle">パッシェン</text>
      {/* Right summary */}
      <rect x={182} y={42} width={66} height={68} rx="5" fill={OK_FILL} stroke={OK} strokeWidth="1" />
      <text x={215} y={62} fontSize="8.2" fill={INK} textAnchor="middle">E<tspan baselineShift="sub" fontSize="70%">n</tspan> ∝ −1/n²</text>
      <text x={215} y={80} fontSize="8" fill={NG} textAnchor="middle">ΔE = hν</text>
      <text x={215} y={96} fontSize="8" fill={OK} textAnchor="middle">= hc / λ</text>
    </g>
  );
}

export function EmAtomDiagram({
  field,
  variant,
}: {
  field: "em" | "atom";
  variant: string;
}) {
  if (field === "em") {
    switch (variant) {
      case "gaussSphere":
        return <GaussSphere />;
      case "capVQ":
        return <CapVQ />;
      case "isolatedIsland":
        return <IsolatedIsland />;
      case "dielectricSplit":
        return <DielectricSplit />;
      case "potentialMethod":
        return <PotentialMethod />;
      case "wheatstone":
        return <Wheatstone />;
      case "loadLine":
        return <LoadLine />;
      case "lorentzCircle":
        return <LorentzCircle />;
      case "magStripPass":
        return <MagStripPass />;
      case "hallEffect":
        return <HallEffect />;
      case "railRod":
        return <RailRod />;
      case "capRailRod":
        return <CapRailRod />;
      case "loopEnterExit":
        return <LoopEnterExit />;
      case "rlcSeriesVec":
        return <RlcSeriesVec />;
      case "rlcParallelVec":
        return <RlcParallelVec />;
      default:
        return null;
    }
  }
  switch (variant) {
    case "photoelectricGraph":
      return <PhotoelectricGraph />;
    case "xraySpectrum":
      return <XraySpectrum />;
    case "comptonScatter":
      return <ComptonScatter />;
    case "bohrOrbit":
      return <BohrOrbit />;
    case "energyLevels":
      return <EnergyLevels />;
    default:
      return null;
  }
}

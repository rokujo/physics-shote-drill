import React from "react";
import {
  Q_ACCENT,
  Q_FILL,
  Q_GUIDE,
  Q_INK,
  Q_MUTED,
  QArrow,
  QAxes,
  QBatteryV,
  QBCross,
  QBDot,
  QCapH,
  QCapV,
  QGround,
  QInductorH,
  QResistorH,
  QResistorV,
  QSwitch,
  type QuestionDiagramSpec,
} from "./shared";

export const EM_ATOM_Q_MAP: Record<string, QuestionDiagramSpec> = {
  "EM-01.v1": { group: "emAtom", variant: "em01v1", alt: "x軸上の+qと-qおよび原点Oの配置図" },
  "EM-01.v2": { group: "emAtom", variant: "em01v2", alt: "y軸上の2つの+qと点P(a,0)の配置図" },
  "EM-01.v3": { group: "emAtom", variant: "em01v3", alt: "正三角形の頂点の+q,+q,-2qと重心Gの図" },
  "EM-02.v1": { group: "emAtom", variant: "em02v1", alt: "一様帯電平面板+σと対称な円柱閉曲面の図" },
  "EM-02.v2": { group: "emAtom", variant: "em02v2", alt: "内半径a・外半径bの導体球殻(+Q)の断面図" },
  "EM-02.v3": { group: "emAtom", variant: "em02v3", alt: "無限直線電荷+λと同軸円柱閉曲面の図" },
  "EM-03.v1": { group: "emAtom", variant: "em03v1", alt: "孤立金属球(半径R)と距離dの点電荷+Qの図" },
  "EM-03.v2": { group: "emAtom", variant: "em03v2", alt: "接地された金属球(半径R)と点電荷+Qの図" },
  "EM-03.v3": { group: "emAtom", variant: "em03v3", alt: "同心導体球殻A(+Q)と接地されたBの断面図" },
  "EM-04.v1": { group: "emAtom", variant: "em04v1", alt: "電池V₀から切り離し極板間隔を広げるコンデンサー回路図" },
  "EM-04.v2": { group: "emAtom", variant: "em04v2", alt: "電池V₀に接続したまま誘電体を挿入するコンデンサー回路図" },
  "EM-04.v3": { group: "emAtom", variant: "em04v3", alt: "電池V₀から切り離し誘電体を挿入するコンデンサー回路図" },
  "EM-05.v1": { group: "emAtom", variant: "em05v1", alt: "充電済みコンデンサーC₁,C₂の極板A-D・B-C接続図" },
  "EM-05.v2": { group: "emAtom", variant: "em05v2", alt: "節点Xで直列につながれたC₁,C₂の接続図" },
  "EM-05.v3": { group: "emAtom", variant: "em05v3", alt: "節点Xで結ばれた3つのコンデンサーと各端子電位の図" },
  "EM-06.v1": { group: "emAtom", variant: "em06v1", alt: "極板と平行に厚さd/2の誘電体を挿入したコンデンサーの図" },
  "EM-06.v2": { group: "emAtom", variant: "em06v2", alt: "極板面積の半分に誘電体を挿入したコンデンサーの図" },
  "EM-06.v3": { group: "emAtom", variant: "em06v3", alt: "極板間に厚さd/4の帯電していない導体板を入れた図" },
  "EM-07.v1": { group: "emAtom", variant: "em07v1", alt: "孤立平行板コンデンサーの間隔をd₀から2d₀へ広げる図" },
  "EM-07.v2": { group: "emAtom", variant: "em07v2", alt: "電池接続のまま極板間隔をd₀から2d₀へ広げる回路図" },
  "EM-07.v3": { group: "emAtom", variant: "em07v3", alt: "電池接続の平行板に誘電体をxだけ差し込んだ図" },
  "EM-08.v1": { group: "emAtom", variant: "em08v1", alt: "電池E・スイッチS・抵抗R・コンデンサーCの直列回路図" },
  "EM-08.v2": { group: "emAtom", variant: "em08v2", alt: "充電済みコンデンサーを電池E=2V₀と抵抗Rでつなぐ回路図" },
  "EM-08.v3": { group: "emAtom", variant: "em08v3", alt: "充電済みC₁と未充電C₂を抵抗Rとスイッチでつなぐ回路図" },
  "EM-09.v1": { group: "emAtom", variant: "em09v1", alt: "節点A-B間に3本の枝が並列につながった直流回路図" },
  "EM-09.v2": { group: "emAtom", variant: "em09v2", alt: "枝2の電池向きを逆にした節点A-B間の3枝並列回路図" },
  "EM-09.v3": { group: "emAtom", variant: "em09v3", alt: "内部抵抗r₁,r₂を含む節点A-B間の3枝並列回路図" },
  "EM-10.v1": { group: "emAtom", variant: "em10v1", alt: "ホイートストンブリッジ回路の接続図" },
  "EM-10.v2": { group: "emAtom", variant: "em10v2", alt: "立方体の各辺に抵抗を置いた立体回路図" },
  "EM-10.v3": { group: "emAtom", variant: "em10v3", alt: "全長100cmの抵抗線を用いたメートルブリッジ回路図" },
  "EM-11.v1": { group: "emAtom", variant: "em11v1", alt: "豆電球の電圧Vと電流Iの特性曲線のグラフ" },
  "EM-11.v2": { group: "emAtom", variant: "em11v2", alt: "豆電球2個と固定抵抗Rを直列にした回路図" },
  "EM-11.v3": { group: "emAtom", variant: "em11v3", alt: "並列豆電球2個と固定抵抗Rを直列にした回路図" },
  "EM-12.v1": { group: "emAtom", variant: "em12v1", alt: "電池E・スイッチS・R₁と並列R₂,Cの回路図" },
  "EM-12.v2": { group: "emAtom", variant: "em12v2", alt: "充電済みコンデンサーを含むE・S・R・C直列回路図" },
  "EM-12.v3": { group: "emAtom", variant: "em12v3", alt: "定常状態後にSを開くE・S・R₁と並列R₂,Cの回路図" },
  "EM-14.v1": { group: "emAtom", variant: "em14v1", alt: "紙面手前向きと奥向きの2本の直線電流と原点Oの図" },
  "EM-14.v2": { group: "emAtom", variant: "em14v2", alt: "y軸上の2本の紙面手前向き直線電流と点Pの図" },
  "EM-14.v3": { group: "emAtom", variant: "em14v3", alt: "原点中心の円形コイルと(2a,0)の直線電流の図" },
  "EM-15.v1": { group: "emAtom", variant: "em15v1", alt: "紙面裏向き磁場へ右向きに入射する正電荷+qの図" },
  "EM-15.v2": { group: "emAtom", variant: "em15v2", alt: "紙面表向き磁場へ上向きに入射する電子-eの図" },
  "EM-16.v1": { group: "emAtom", variant: "em16v1", alt: "幅dの磁場領域へ角30°で斜め入射する+qの図" },
  "EM-16.v2": { group: "emAtom", variant: "em16v2", alt: "幅dの表向き磁場領域へ垂直入射する電子-eの図" },
  "EM-16.v3": { group: "emAtom", variant: "em16v3", alt: "一辺aの正方形磁場領域へ垂直入射する+qの図" },
  "EM-17.v1": { group: "emAtom", variant: "em17v1", alt: "電流Iと磁場Bを加えたn形半導体の直方体模式図" },
  "EM-17.v2": { group: "emAtom", variant: "em17v2", alt: "電流Iと磁場Bを加えたp形半導体の直方体模式図" },
  "EM-17.v3": { group: "emAtom", variant: "em17v3", alt: "平行極板と磁場Bによる速度選択器に入射する+qの図" },
  "EM-18.v1": { group: "emAtom", variant: "em18v1", alt: "x軸方向の一様磁場へ角θで入射する荷電粒子の図" },
  "EM-18.v2": { group: "emAtom", variant: "em18v2", alt: "2つのディー電極と磁場Bからなるサイクロトロンの模式図" },
  "EM-18.v3": { group: "emAtom", variant: "em18v3", alt: "一様磁場へ角60°で発射される粒子と点(L₀,0,0)の図" },
  "EM-19.v1": { group: "emAtom", variant: "em19v1", alt: "抵抗R付き水平平行レール上の導体棒PQを外力Fで引く図" },
  "EM-19.v2": { group: "emAtom", variant: "em19v2", alt: "電池Eと抵抗R付き水平平行レール上の導体棒PQの図" },
  "EM-19.v3": { group: "emAtom", variant: "em19v3", alt: "傾角θの傾斜レールと鉛直上向き磁場B中の導体棒の図" },
  "EM-20.v1": { group: "emAtom", variant: "em20v1", alt: "抵抗R付き水平レール上で外力Fを受ける導体棒の図" },
  "EM-20.v2": { group: "emAtom", variant: "em20v2", alt: "上端に抵抗Rをつないだ鉛直レールを落下する導体棒の図" },
  "EM-20.v3": { group: "emAtom", variant: "em20v3", alt: "左右に抵抗R₁,R₂をつないだ水平レール上の導体棒の図" },
  "EM-21.v1": { group: "emAtom", variant: "em21v1", alt: "未充電コンデンサーCと抵抗R付きレール上の導体棒の図" },
  "EM-21.v2": { group: "emAtom", variant: "em21v2", alt: "充電済みコンデンサーCとスイッチ・R付きレールの図" },
  "EM-21.v3": { group: "emAtom", variant: "em21v3", alt: "コンデンサーCのみをつないだレール上でFを受ける導体棒の図" },
  "EM-22.v1": { group: "emAtom", variant: "em22v1", alt: "水平レール上の導体棒A(初速v₀)と静止する棒Bの図" },
  "EM-22.v2": { group: "emAtom", variant: "em22v2", alt: "水平レール上で向かい合う速度の導体棒AとBの図" },
  "EM-22.v3": { group: "emAtom", variant: "em22v3", alt: "幅2lと幅lの段付きレール上の導体棒BとAの図" },
  "EM-23.v1": { group: "emAtom", variant: "em23v1", alt: "幅Lの磁場領域へ入る一辺a(<L)の正方形コイルの図" },
  "EM-23.v2": { group: "emAtom", variant: "em23v2", alt: "幅Lの表向き磁場へ入る横幅a(>L)の長方形コイルの図" },
  "EM-23.v3": { group: "emAtom", variant: "em23v3", alt: "高さLの水平磁場領域のすぐ上から落下するコイルの図" },
  "EM-24.v1": { group: "emAtom", variant: "em24v1", alt: "電池E・SとR₁枝・(L+R₂)枝が並列な回路図" },
  "EM-24.v2": { group: "emAtom", variant: "em24v2", alt: "節点A-B間に(L+R₁)枝とR₂枝が並列な回路図" },
  "EM-24.v3": { group: "emAtom", variant: "em24v3", alt: "E・S・R₂と並列(L||R₁)からなる回路図" },
  "EM-25": { group: "emAtom", variant: "em25", alt: "抵抗R・コイルL・コンデンサーCの交流直列回路図" },
  "EM-26": { group: "emAtom", variant: "em26", alt: "抵抗R・コイルL・コンデンサーCの交流並列回路図" },
  "EM-27": { group: "emAtom", variant: "em27", alt: "充電済みC・スイッチS・コイルLからなるLC回路図" },
  "EM-28.v1": { group: "emAtom", variant: "em28v1", alt: "理想変圧器N₁:N₂と送電線抵抗rの送電回路図" },
  "EM-28.v2": { group: "emAtom", variant: "em28v2", alt: "理想変圧器で昇圧し抵抗rの送電線で送る回路図" },
  "EM-28.v3": { group: "emAtom", variant: "em28v3", alt: "理想変圧器N₁:N₂の2次側に負荷R₂をつないだ図" },
  "AT-01.v1": { group: "emAtom", variant: "at01v1", alt: "横軸ν・縦軸Kₘₐₓに描かれた2本の平行直線A,Bのグラフ" },
  "AT-01.v2": { group: "emAtom", variant: "at01v2", alt: "横軸ν・縦軸V₀の阻止電圧と振動数の関係グラフ" },
  "AT-03.v1": { group: "emAtom", variant: "at03v1", alt: "光子が90°方向へ散乱されるコンプトン散乱の配置図" },
  "AT-03.v2": { group: "emAtom", variant: "at03v2", alt: "光子が180°方向へ後方散乱されるコンプトン散乱の図" },
  "AT-03.v3": { group: "emAtom", variant: "at03v3", alt: "光子が60°方向へ散乱されるコンプトン散乱の配置図" },
  "AT-05": { group: "emAtom", variant: "at05", alt: "原子核+eの周りを半径rₙ・速さvₙで回る電子の図" },
  "AT-06": { group: "emAtom", variant: "at06", alt: "水素原子のエネルギー準位n=1,2,3,4の模式図" },
};

/** Vertical inductor coil centered at (x, y) with gap y - h/2 .. y + h/2 */
function QInductorV({ x, y, h = 30 }: { x: number; y: number; h?: number }) {
  const y0 = y - h / 2;
  const r = h / 6;
  return (
    <path
      d={`M ${x} ${y0} A ${r + 1.5} ${r} 0 0 1 ${x} ${y0 + 2 * r} A ${r + 1.5} ${r} 0 0 1 ${x} ${y0 + 4 * r} A ${r + 1.5} ${r} 0 0 1 ${x} ${y0 + 6 * r}`}
      fill="none"
      stroke={Q_INK}
      strokeWidth="1.4"
    />
  );
}

/** AC power source circle centered at (x, y) with radius r */
function QACSource({ x, y, r = 9.5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
      <path
        d={`M ${x - 5.2} ${y} Q ${x - 2.6} ${y - 4.2} ${x} ${y} T ${x + 5.2} ${y}`}
        fill="none"
        stroke={Q_INK}
        strokeWidth="1.15"
      />
    </g>
  );
}

/** Small uniform B field grid (crosses or dots) */
function BGrid({
  x1,
  y1,
  x2,
  y2,
  cols,
  rows,
  dot = false,
  r = 3.2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cols: number;
  rows: number;
  dot?: boolean;
  r?: number;
}) {
  const els: React.ReactNode[] = [];
  for (let i = 0; i < cols; i++) {
    const cx = cols === 1 ? (x1 + x2) / 2 : x1 + ((x2 - x1) * i) / (cols - 1);
    for (let j = 0; j < rows; j++) {
      const cy = rows === 1 ? (y1 + y2) / 2 : y1 + ((y2 - y1) * j) / (rows - 1);
      els.push(
        dot ? (
          <QBDot key={`${i}-${j}`} x={cx} y={cy} r={r} />
        ) : (
          <QBCross key={`${i}-${j}`} x={cx} y={cy} r={r} />
        )
      );
    }
  }
  return <g>{els}</g>;
}

/** Dimension double-headed arrow between (x1,y1) and (x2,y2) */
function DimLine({
  x1,
  y1,
  x2,
  y2,
  color = Q_MUTED,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
}) {
  return (
    <g>
      <QArrow x1={(x1 + x2) / 2} y1={(y1 + y2) / 2} x2={x1} y2={y1} color={color} width={0.9} head={4} />
      <QArrow x1={(x1 + x2) / 2} y1={(y1 + y2) / 2} x2={x2} y2={y2} color={color} width={0.9} head={4} />
    </g>
  );
}

/** Transformer core + coils centered around (cx, cy) */
function TransformerCore({
  cx = 104,
  cy = 70,
  n1Label,
  n2Label,
}: {
  cx?: number;
  cy?: number;
  n1Label: string;
  n2Label: string;
}) {
  return (
    <g>
      {/* Iron core frame */}
      <rect x={cx - 18} y={cy - 30} width="36" height="60" rx="2" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
      <rect x={cx - 10} y={cy - 22} width="20" height="44" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.0" />
      {/* Primary coil loops (left outer side) */}
      {[cy - 18, cy - 9, cy, cy + 9].map((yy, i) => (
        <path
          key={`p-${i}`}
          d={`M ${cx - 18} ${yy} C ${cx - 26} ${yy} ${cx - 26} ${yy + 9} ${cx - 18} ${yy + 9}`}
          fill="none"
          stroke={Q_INK}
          strokeWidth="1.3"
        />
      ))}
      {/* Secondary coil loops (right outer side) */}
      {[cy - 20, cy - 12.4, cy - 4.8, cy + 2.8, cy + 10.4].map((yy, i) => (
        <path
          key={`s-${i}`}
          d={`M ${cx + 18} ${yy} C ${cx + 26} ${yy} ${cx + 26} ${yy + 7.6} ${cx + 18} ${yy + 7.6}`}
          fill="none"
          stroke={Q_INK}
          strokeWidth="1.3"
        />
      ))}
      <text x={cx - 20} y={cy - 35} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        N<tspan baselineShift="sub" fontSize="70%">{n1Label}</tspan>
      </text>
      <text x={cx + 20} y={cy - 35} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        N<tspan baselineShift="sub" fontSize="70%">{n2Label}</tspan>
      </text>
    </g>
  );
}

export function EmAtomQDiagram({ variant }: { variant: string }) {
  switch (variant) {
    // ── EM-01: Superposition of E and V ──────────────────────────────
    case "em01v1":
      return (
        <g>
          <QAxes ox={130} oy={78} xEnd={242} yEnd={22} xLabel="x" yLabel="y" />
          <line x1="26" y1="78" x2="120" y2="78" stroke={Q_GUIDE} strokeWidth="1.1" />
          <circle cx="72" cy="78" r="9.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="72" y="81.2" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <text x="72" y="99" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">(−a, 0)</text>
          <circle cx="188" cy="78" r="9.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="188" y="81.2" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontWeight="600">−q</text>
          <text x="188" y="99" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">(+a, 0)</text>
          <circle cx="130" cy="78" r="2.2" fill={Q_INK} />
          <text x="124" y="91" fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <DimLine x1={74} y1={112} x2={128} y2={112} />
          <text x="101" y="123" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">a</text>
          <DimLine x1={132} y1={112} x2={186} y2={112} />
          <text x="159" y="123" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">a</text>
        </g>
      );

    case "em01v2":
      return (
        <g>
          <QAxes ox={106} oy={70} xEnd={232} yEnd={16} xLabel="x" yLabel="y" />
          <line x1="56" y1="70" x2="96" y2="70" stroke={Q_GUIDE} strokeWidth="1.1" />
          <line x1="106" y1="80" x2="106" y2="124" stroke={Q_GUIDE} strokeWidth="1.1" />
          {/* Charges at (0, a) and (0, -a) */}
          <circle cx="106" cy="34" r="9" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="106" y="37" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <text x="90" y="37" fontSize="8.2" fill={Q_MUTED} textAnchor="end">(0, a)</text>
          <circle cx="106" cy="106" r="9" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="106" y="109" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <text x="90" y="109" fontSize="8.2" fill={Q_MUTED} textAnchor="end">(0, −a)</text>
          {/* Dashed geometry to P(a,0) */}
          <line x1="113" y1="40" x2="142" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <line x1="113" y1="100" x2="142" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <circle cx="142" cy="70" r="2.6" fill={Q_INK} />
          <text x="148" y="65" fontSize="8.8" fill={Q_INK}>P(a, 0)</text>
          <text x="99" y="81" fontSize="8" fill={Q_MUTED} textAnchor="end">O</text>
        </g>
      );

    case "em01v3":
      return (
        <g>
          {/* Equilateral triangle side a */}
          <polygon points="130,26 82,110 178,110" fill="none" stroke={Q_INK} strokeWidth="1.2" />
          {/* Medians (light guide) to centroid G */}
          <line x1="130" y1="26" x2="130" y2="82" stroke={Q_GUIDE} strokeWidth="0.85" strokeDasharray="3,2.5" />
          <line x1="82" y1="110" x2="130" y2="82" stroke={Q_GUIDE} strokeWidth="0.85" strokeDasharray="3,2.5" />
          <line x1="178" y1="110" x2="130" y2="82" stroke={Q_GUIDE} strokeWidth="0.85" strokeDasharray="3,2.5" />
          {/* Centroid G */}
          <circle cx="130" cy="82" r="2.6" fill={Q_INK} />
          <text x="137" y="80" fontSize="8.5" fill={Q_INK}>G</text>
          {/* Vertices */}
          <circle cx="130" cy="26" r="10.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="130" y="29" fontSize="8.6" fill={Q_INK} textAnchor="middle" fontWeight="600">−2q</text>
          <circle cx="82" cy="110" r="9.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="82" y="113" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <circle cx="178" cy="110" r="9.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="178" y="113" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <text x="130" y="123" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">a</text>
          <text x="95" y="64" fontSize="8.5" fill={Q_MUTED} textAnchor="end">a</text>
          <text x="165" y="64" fontSize="8.5" fill={Q_MUTED} textAnchor="start">a</text>
        </g>
      );

    // ── EM-02: Gauss's law ───────────────────────────────────────────
    case "em02v1":
      return (
        <g>
          {/* Infinite sheet (tilted parallelogram) */}
          <polygon points="94,20 166,30 166,120 94,110" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <text x="155" y="45" fontSize="9" fill={Q_INK} textAnchor="end">+σ</text>
          {/* Symmetric Gaussian cylinder perpendicular to sheet */}
          <line x1="60" y1="54" x2="200" y2="54" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <line x1="60" y1="86" x2="200" y2="86" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <ellipse cx="60" cy="70" rx="7" ry="16" fill="none" stroke={Q_ACCENT} strokeWidth="1.25" />
          <ellipse cx="130" cy="70" rx="7" ry="16" fill={Q_FILL} fillOpacity="0.6" stroke={Q_GUIDE} strokeWidth="1.0" strokeDasharray="2.5,2" />
          <ellipse cx="200" cy="70" rx="7" ry="16" fill="none" stroke={Q_ACCENT} strokeWidth="1.25" />
          <text x="48" y="73" fontSize="8.5" fill={Q_ACCENT} textAnchor="end">S</text>
          <text x="212" y="73" fontSize="8.5" fill={Q_ACCENT} textAnchor="start">S</text>
          <DimLine x1={61} y1={100} x2={128} y2={100} />
          <text x="95" y="109" fontSize="8" fill={Q_MUTED} textAnchor="middle">d</text>
          <DimLine x1={132} y1={100} x2={199} y2={100} />
          <text x="166" y="109" fontSize="8" fill={Q_MUTED} textAnchor="middle">d</text>
        </g>
      );

    case "em02v2":
      return (
        <g>
          {/* Conducting shell (annulus a..b) */}
          <circle cx="122" cy="70" r="44" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="122" cy="70" r="24" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="122" cy="70" r="2" fill={Q_INK} />
          <text x="115" y="73" fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <QArrow x1={122} y1={70} x2={139} y2={53} color={Q_INK} width={1.0} head={4} />
          <text x="137" y="64" fontSize="8" fill={Q_INK}>a</text>
          <QArrow x1={122} y1={70} x2={162} y2={87} color={Q_INK} width={1.0} head={4} />
          <text x="150" y="92" fontSize="8" fill={Q_INK}>b</text>
          <text x="184" y="42" fontSize="8.8" fill={Q_INK}>導体球殻 (+Q)</text>
        </g>
      );

    case "em02v3":
      return (
        <g>
          {/* Coaxial cylinder */}
          <ellipse cx="130" cy="36" rx="34" ry="9" fill="none" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <line x1="96" y1="36" x2="96" y2="104" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <line x1="164" y1="36" x2="164" y2="104" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <path d="M 96 104 A 34 9 0 0 0 164 104" fill="none" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4,2.5" />
          <path d="M 96 104 A 34 9 0 0 1 164 104" fill="none" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2.5,2.5" />
          {/* Infinite charged line +λ */}
          <line x1="130" y1="14" x2="130" y2="126" stroke={Q_INK} strokeWidth="2.0" />
          <text x="139" y="24" fontSize="9" fill={Q_INK}>+λ</text>
          {/* Radius r and length l */}
          <QArrow x1={130} y1={70} x2={164} y2={70} color={Q_MUTED} width={1.0} head={4} />
          <text x="148" y="65" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">r</text>
          <DimLine x1={178} y1={37} x2={178} y2={103} />
          <text x="187" y="73" fontSize="8.5" fill={Q_MUTED}>l</text>
        </g>
      );

    // ── EM-03: Conductors and grounding ──────────────────────────────
    case "em03v1":
      return (
        <g>
          <circle cx="88" cy="70" r="34" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="88" cy="70" r="2.2" fill={Q_INK} />
          <text x="81" y="73" fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <QArrow x1={88} y1={70} x2={112} y2={46} color={Q_INK} width={1.0} head={4} />
          <text x="97" y="53" fontSize="8.2" fill={Q_INK}>R</text>
          <line x1="122" y1="70" x2="176" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <circle cx="186" cy="70" r="9.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="186" y="73.2" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+Q</text>
          <text x="186" y="91" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">P</text>
          <DimLine x1={90} y1={114} x2={184} y2={114} />
          <text x="137" y="125" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">d</text>
          <text x="88" y="27" fontSize="8" fill={Q_MUTED} textAnchor="middle">孤立金属球</text>
        </g>
      );

    case "em03v2":
      return (
        <g>
          <circle cx="92" cy="64" r="32" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="92" cy="64" r="2.2" fill={Q_INK} />
          <text x="85" y="67" fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
          <QArrow x1={92} y1={64} x2={114} y2={42} color={Q_INK} width={1.0} head={4} />
          <text x="100" y="49" fontSize="8.2" fill={Q_INK}>R</text>
          {/* Ground wire from left edge of sphere */}
          <polyline points="60,64 40,64 40,96" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          <QGround x={40} y={96} />
          <line x1="124" y1="64" x2="176" y2="64" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <circle cx="186" cy="64" r="9.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="186" y="67.2" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">+Q</text>
          <text x="186" y="84" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">P</text>
          <DimLine x1={94} y1={108} x2={184} y2={108} />
          <text x="148" y="119" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">d</text>
          <text x="92" y="23" fontSize="8" fill={Q_MUTED} textAnchor="middle">接地金属球</text>
        </g>
      );

    case "em03v3":
      return (
        <g>
          {/* Concentric thin shells B (radius b) and A (radius a) */}
          <circle cx="122" cy="66" r="46" fill="none" stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="122" cy="66" r="24" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="122" cy="66" r="2" fill={Q_INK} />
          <QArrow x1={122} y1={66} x2={140} y2={50} color={Q_INK} width={0.95} head={3.8} />
          <text x="135" y="60" fontSize="8" fill={Q_INK}>a</text>
          <QArrow x1={122} y1={66} x2={160} y2={90} color={Q_INK} width={0.95} head={3.8} />
          <text x="150" y="92" fontSize="8" fill={Q_INK}>b</text>
          {/* Ground connected to outer shell B */}
          <line x1="168" y1="66" x2="196" y2="66" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="196" y1="66" x2="196" y2="96" stroke={Q_INK} strokeWidth="1.25" />
          <QGround x={196} y={96} />
          <text x="122" y="34" fontSize="8.5" fill={Q_INK} textAnchor="middle">A (+Q)</text>
          <text x="88" y="26" fontSize="8.5" fill={Q_INK} textAnchor="end">B (接地)</text>
        </g>
      );

    // ── EM-04: Constant V vs constant Q ──────────────────────────────
    case "em04v1":
      return (
        <g>
          {/* Left battery V₀ (split at y=67..73) */}
          <line x1="60" y1="36" x2="60" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="60" y1="73" x2="60" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={60} y={70} plusTop={true} />
          <text x="45" y="73" fontSize="8.8" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          {/* Top wire split around open switch S (104..132) */}
          <line x1="60" y1="36" x2="104" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={104} y={36} x2={132} closed={false} />
          <text x="118" y="23" fontSize="8.5" fill={Q_INK} textAnchor="middle">S (開)</text>
          <line x1="132" y1="36" x2="188" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          {/* Bottom wire */}
          <line x1="60" y1="104" x2="188" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right capacitor C₀ (split at y=66.5..73.5) */}
          <line x1="188" y1="36" x2="188" y2="66.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="188" y1="73.5" x2="188" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={188} y={70} w={18} />
          <text x="213" y="64" fontSize="8.8" fill={Q_INK}>
            C<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <QArrow x1={213} y1={76} x2={213} y2={92} color={Q_ACCENT} width={1.0} head={4} />
          <text x="218" y="88" fontSize="8" fill={Q_ACCENT}>d → 2d</text>
        </g>
      );

    case "em04v2":
      return (
        <g>
          {/* Left battery V₀ directly connected (split at y=67..73) */}
          <line x1="60" y1="36" x2="60" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="60" y1="73" x2="60" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={60} y={70} plusTop={true} />
          <text x="45" y="73" fontSize="8.8" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <line x1="60" y1="36" x2="180" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="60" y1="104" x2="180" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          {/* Parallel plates with gap 56..84 */}
          <line x1="180" y1="36" x2="180" y2="56" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="180" y1="84" x2="180" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="154" y1="56" x2="206" y2="56" stroke={Q_INK} strokeWidth="2.0" />
          <line x1="154" y1="84" x2="206" y2="84" stroke={Q_INK} strokeWidth="2.0" />
          {/* Dielectric slab sliding in from right */}
          <rect x="176" y="57.5" width="46" height="25" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="199" y="73" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            ε<tspan baselineShift="sub" fontSize="70%">r</tspan>=3
          </text>
          <QArrow x1={238} y1={70} x2={224} y2={70} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x="180" y="25" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">電池接続のまま</text>
        </g>
      );

    case "em04v3":
      return (
        <g>
          {/* Left battery V₀ (split at y=67..73) */}
          <line x1="58" y1="36" x2="58" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="58" y1="73" x2="58" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={58} y={70} plusTop={true} />
          <text x="43" y="73" fontSize="8.8" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          {/* Top wire split around open switch S */}
          <line x1="58" y1="36" x2="96" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={96} y={36} x2={124} closed={false} />
          <text x="110" y="23" fontSize="8.5" fill={Q_INK} textAnchor="middle">S (開)</text>
          <line x1="124" y1="36" x2="180" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="58" y1="104" x2="180" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          {/* Parallel plates gap 56..84 */}
          <line x1="180" y1="36" x2="180" y2="56" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="180" y1="84" x2="180" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="154" y1="56" x2="206" y2="56" stroke={Q_INK} strokeWidth="2.0" />
          <line x1="154" y1="84" x2="206" y2="84" stroke={Q_INK} strokeWidth="2.0" />
          {/* Dielectric εᵣ = 2 sliding in */}
          <rect x="176" y="57.5" width="46" height="25" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="199" y="73" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            ε<tspan baselineShift="sub" fontSize="70%">r</tspan>=2
          </text>
          <QArrow x1={238} y1={70} x2={224} y2={70} color={Q_ACCENT} width={1.2} head={4.5} />
        </g>
      );

    // ── EM-05: Charge conservation (NO isolated island box!) ─────────
    case "em05v1":
      return (
        <g>
          {/* Top rail A — D */}
          <line x1="78" y1="34" x2="182" y2="34" stroke={Q_INK} strokeWidth="1.3" />
          {/* Bottom rail B — C */}
          <line x1="78" y1="106" x2="182" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          {/* Left cap C₁: A (top, +30μC), B (bottom, -30μC) */}
          <line x1="78" y1="34" x2="78" y2="66.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="78" y1="73.5" x2="78" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={78} y={70} w={16} />
          <text x="56" y="61" fontSize="8.3" fill={Q_INK} textAnchor="end">A (+30)</text>
          <text x="56" y="84" fontSize="8.3" fill={Q_INK} textAnchor="end">B (−30)</text>
          <text x="78" y="122" fontSize="8.3" fill={Q_MUTED} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">1</tspan> (2μF)
          </text>
          {/* Right cap C₂: D (top, -12μC), C (bottom, +12μC) */}
          <line x1="182" y1="34" x2="182" y2="66.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="182" y1="73.5" x2="182" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={182} y={70} w={16} />
          <text x="204" y="61" fontSize="8.3" fill={Q_INK} textAnchor="start">D (−12)</text>
          <text x="204" y="84" fontSize="8.3" fill={Q_INK} textAnchor="start">C (+12)</text>
          <text x="182" y="122" fontSize="8.3" fill={Q_MUTED} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">2</tspan> (4μF)
          </text>
          <text x="130" y="25" fontSize="8" fill={Q_MUTED} textAnchor="middle">接続前の電荷 (μC)</text>
          <text x="130" y="119" fontSize="8" fill={Q_MUTED} textAnchor="middle">0 V 基準</text>
        </g>
      );

    case "em05v2":
      return (
        <g>
          {/* Horizontal series C₁ — node X — C₂ */}
          <circle cx="42" cy="70" r="2.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="42" y="55" fontSize="8.8" fill={Q_INK} textAnchor="middle">+15 V</text>
          <line x1="45" y1="70" x2="84.5" y2="70" stroke={Q_INK} strokeWidth="1.3" />
          <QCapH x={88} y={70} h={16} />
          <line x1="91.5" y1="70" x2="168.5" y2="70" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="130" cy="70" r="2.6" fill={Q_INK} />
          <text x="130" y="57" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">X</text>
          <text x="103" y="89" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">+10μC</text>
          <text x="157" y="89" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">0μC</text>
          <text x="88" y="46" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">1</tspan> (2μF)
          </text>
          <QCapH x={172} y={70} h={16} />
          <text x="172" y="46" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">2</tspan> (3μF)
          </text>
          <line x1="175.5" y1="70" x2="218" y2="70" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="218" y1="70" x2="218" y2="94" stroke={Q_INK} strokeWidth="1.3" />
          <QGround x={218} y={94} />
          <text x="218" y="58" fontSize="8.4" fill={Q_MUTED} textAnchor="middle">0 V</text>
        </g>
      );

    case "em05v3":
      return (
        <g>
          {/* Node X at center */}
          <circle cx="130" cy="78" r="2.8" fill={Q_INK} />
          <text x="130" y="96" fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">X</text>
          {/* Left branch: C₁ to 20V */}
          <line x1="130" y1="78" x2="87.5" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <QCapH x={84} y={78} h={14} />
          <line x1="80.5" y1="78" x2="46" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="43" cy="78" r="2.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="43" y="65" fontSize="8.6" fill={Q_INK} textAnchor="middle">20 V</text>
          <text x="84" y="106" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">1</tspan> (2μF)
          </text>
          {/* Top branch: C₂ to 10V */}
          <line x1="130" y1="78" x2="130" y2="51.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={130} y={48} w={14} />
          <line x1="130" y1="44.5" x2="130" y2="26" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="130" cy="23" r="2.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="142" y="26" fontSize="8.6" fill={Q_INK} textAnchor="start">10 V</text>
          <text x="150" y="51" fontSize="8.2" fill={Q_MUTED} textAnchor="start">
            C<tspan baselineShift="sub" fontSize="70%">2</tspan> (3μF)
          </text>
          {/* Right branch: C₃ to 0V */}
          <line x1="130" y1="78" x2="172.5" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <QCapH x={176} y={78} h={14} />
          <line x1="179.5" y1="78" x2="214" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="217" cy="78" r="2.8" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="217" y="65" fontSize="8.6" fill={Q_INK} textAnchor="middle">0 V</text>
          <text x="176" y="106" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">3</tspan> (5μF)
          </text>
        </g>
      );

    // ── EM-06: Dielectric & conductor plate insertion ────────────────
    case "em06v1":
      return (
        <g>
          {/* Top & bottom plates */}
          <line x1="68" y1="36" x2="188" y2="36" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="68" y1="96" x2="188" y2="96" stroke={Q_INK} strokeWidth="2.2" />
          {/* Lead wires */}
          <line x1="128" y1="16" x2="128" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="128" y1="96" x2="128" y2="116" stroke={Q_INK} strokeWidth="1.3" />
          {/* Dielectric slab bottom half: thickness d/2 */}
          <rect x="68" y="66" width="120" height="30" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="128" y="84" fontSize="8.8" fill={Q_ACCENT} textAnchor="middle">
            誘電体 (ε<tspan baselineShift="sub" fontSize="70%">r</tspan>=2)
          </text>
          <text x="128" y="54" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">真空</text>
          <DimLine x1={54} y1={37} x2={54} y2={95} />
          <text x="45" y="69" fontSize="8.5" fill={Q_MUTED} textAnchor="end">d</text>
          <DimLine x1={202} y1={67} x2={202} y2={95} />
          <text x="208" y="84" fontSize="8.2" fill={Q_MUTED}>d/2</text>
          <text x="188" y="29" fontSize="8.2" fill={Q_MUTED} textAnchor="end">面積 S</text>
        </g>
      );

    case "em06v2":
      return (
        <g>
          <line x1="68" y1="38" x2="188" y2="38" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="68" y1="98" x2="188" y2="98" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="128" y1="18" x2="128" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="128" y1="98" x2="128" y2="118" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right half filled with dielectric εᵣ = 3 */}
          <rect x="128" y="39" width="60" height="58" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="98" y="71" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">真空</text>
          <text x="158" y="66" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">誘電体</text>
          <text x="158" y="78" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            ε<tspan baselineShift="sub" fontSize="70%">r</tspan>=3
          </text>
          <DimLine x1={54} y1={39} x2={54} y2={97} />
          <text x="45" y="71" fontSize="8.5" fill={Q_MUTED} textAnchor="end">d</text>
          <text x="98" y="30" fontSize="8" fill={Q_MUTED} textAnchor="middle">S/2</text>
          <text x="158" y="30" fontSize="8" fill={Q_MUTED} textAnchor="middle">S/2</text>
        </g>
      );

    case "em06v3":
      return (
        <g>
          <line x1="68" y1="36" x2="188" y2="36" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="68" y1="100" x2="188" y2="100" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="128" y1="16" x2="128" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="128" y1="100" x2="128" y2="120" stroke={Q_INK} strokeWidth="1.3" />
          {/* Uncharged conducting plate d/4 thick */}
          <rect x="68" y="60" width="120" height="16" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.15" />
          <text x="128" y="71" fontSize="8.2" fill={Q_INK} textAnchor="middle">導体板</text>
          <DimLine x1={54} y1={37} x2={54} y2={99} />
          <text x="45" y="71" fontSize="8.5" fill={Q_MUTED} textAnchor="end">d</text>
          <DimLine x1={200} y1={61} x2={200} y2={75} />
          <text x="206" y="71" fontSize="8.2" fill={Q_MUTED}>d/4</text>
        </g>
      );

    // ── EM-07: Plate force & work ────────────────────────────────────
    case "em07v1":
      return (
        <g>
          {/* Isolated plates (no battery) */}
          <line x1="78" y1="42" x2="182" y2="42" stroke={Q_INK} strokeWidth="2.2" />
          <line x1="78" y1="90" x2="182" y2="90" stroke={Q_INK} strokeWidth="2.2" />
          <text x="130" y="34" fontSize="8.5" fill={Q_INK} textAnchor="middle">+Q</text>
          <text x="108" y="106" fontSize="8.5" fill={Q_INK} textAnchor="middle">−Q</text>
          {/* Move indicator d₀ → 2d₀ */}
          <QArrow x1={160} y1={94} x2={160} y2={120} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x="167" y="116" fontSize="8" fill={Q_ACCENT}>
            F<tspan baselineShift="sub" fontSize="70%">外</tspan>
          </text>
          <DimLine x1={62} y1={43} x2={62} y2={89} />
          <text x="53" y="69" fontSize="8.2" fill={Q_MUTED} textAnchor="end">
            d<tspan baselineShift="sub" fontSize="70%">0</tspan>→2d<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="200" y="69" fontSize="8" fill={Q_MUTED}>孤立</text>
        </g>
      );

    case "em07v2":
      return (
        <g>
          {/* Battery V₀ connected */}
          <line x1="56" y1="30" x2="56" y2="68" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="74" x2="56" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={71} plusTop={true} />
          <text x="42" y="74" fontSize="8.8" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <line x1="56" y1="30" x2="174" y2="30" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="112" x2="174" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="174" y1="30" x2="174" y2="44" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="174" y1="68" x2="174" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="142" y1="44" x2="206" y2="44" stroke={Q_INK} strokeWidth="2.1" />
          <line x1="142" y1="68" x2="206" y2="68" stroke={Q_INK} strokeWidth="2.1" />
          {/* Ghost moved plate */}
          <line x1="142" y1="92" x2="206" y2="92" stroke={Q_GUIDE} strokeWidth="1.4" strokeDasharray="4,2.5" />
          <QArrow x1={212} y1={68} x2={212} y2={90} color={Q_ACCENT} width={1.1} head={4} />
          <text x="218" y="83" fontSize="8" fill={Q_ACCENT}>
            d<tspan baselineShift="sub" fontSize="70%">0</tspan>→2d<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="174" y="21" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            C<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
        </g>
      );

    case "em07v3":
      return (
        <g>
          {/* Battery V₀ */}
          <line x1="48" y1="36" x2="48" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="73" x2="48" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={48} y={70} plusTop={true} />
          <text x="36" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <line x1="48" y1="36" x2="130" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="104" x2="130" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="130" y1="36" x2="130" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="130" y1="86" x2="130" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          {/* Plates width L */}
          <line x1="108" y1="54" x2="196" y2="54" stroke={Q_INK} strokeWidth="2.1" />
          <line x1="108" y1="86" x2="196" y2="86" stroke={Q_INK} strokeWidth="2.1" />
          {/* Partially inserted dielectric depth x */}
          <rect x="150" y="55.5" width="76" height="29" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.15" />
          <text x="190" y="73" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            ε<tspan baselineShift="sub" fontSize="70%">r</tspan>=3
          </text>
          <DimLine x1={151} y1={95} x2={195} y2={95} />
          <text x="173" y="105" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">x</text>
          <DimLine x1={109} y1={114} x2={195} y2={114} />
          <text x="152" y="124" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">L</text>
          <DimLine x1={96} y1={55} x2={96} y2={85} />
          <text x="89" y="73" fontSize="8.2" fill={Q_MUTED} textAnchor="end">d</text>
        </g>
      );

    // ── EM-08: Joule heat in RC circuit ──────────────────────────────
    case "em08v1":
      return (
        <g>
          {/* Battery E on left */}
          <line x1="56" y1="38" x2="56" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="73" x2="56" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={70} plusTop={true} />
          <text x="42" y="73" fontSize="8.8" fill={Q_INK} textAnchor="end">E</text>
          {/* Top wire: switch S, resistor R */}
          <line x1="56" y1="38" x2="86" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={86} y={38} x2={114} closed={false} />
          <text x="100" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="114" y1="38" x2="145" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={158} y={38} w={26} h={9} />
          <text x="158" y="26" fontSize="8.6" fill={Q_INK} textAnchor="middle">R</text>
          <line x1="171" y1="38" x2="202" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right: capacitor C */}
          <line x1="202" y1="38" x2="202" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="202" y1="74.5" x2="202" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={202} y={71} w={13} />
          <text x="220" y="74" fontSize="8.8" fill={Q_INK}>C</text>
          <line x1="56" y1="104" x2="202" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    case "em08v2":
      return (
        <g>
          {/* Battery E = 2V₀ on left */}
          <line x1="54" y1="38" x2="54" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="54" y1="73" x2="54" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={54} y={70} plusTop={true} />
          <text x="41" y="73" fontSize="8.4" fill={Q_INK} textAnchor="end">
            E=2V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <line x1="54" y1="38" x2="84" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={84} y={38} x2={112} closed={false} />
          <text x="98" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="112" y1="38" x2="132" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={145} y={38} w={26} h={9} />
          <text x="145" y="26" fontSize="8.6" fill={Q_INK} textAnchor="middle">R</text>
          <line x1="158" y1="38" x2="186" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right pre-charged C: A top (-CV₀), B bottom (+CV₀) */}
          <line x1="186" y1="38" x2="186" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="186" y1="74.5" x2="186" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={186} y={71} w={13} />
          <text x="203" y="63" fontSize="8" fill={Q_INK}>
            A (−CV<tspan baselineShift="sub" fontSize="70%">0</tspan>)
          </text>
          <text x="203" y="84" fontSize="8" fill={Q_INK}>
            B (+CV<tspan baselineShift="sub" fontSize="70%">0</tspan>)
          </text>
          <line x1="54" y1="104" x2="186" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    case "em08v3":
      return (
        <g>
          {/* Left charged C₁ */}
          <line x1="60" y1="38" x2="60" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="60" y1="74.5" x2="60" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={60} y={71} w={13} />
          <text x="41" y="63" fontSize="8.2" fill={Q_INK} textAnchor="end">
            C<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <text x="41" y="75" fontSize="7.6" fill={Q_MUTED} textAnchor="end">10V充電</text>
          {/* Top wire: switch S + resistor R */}
          <line x1="60" y1="38" x2="88" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={88} y={38} x2={116} closed={false} />
          <text x="102" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="116" y1="38" x2="144" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={157} y={38} w={26} h={9} />
          <text x="157" y="26" fontSize="8.6" fill={Q_INK} textAnchor="middle">R</text>
          <line x1="170" y1="38" x2="200" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right uncharged C₂ */}
          <line x1="200" y1="38" x2="200" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="200" y1="74.5" x2="200" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={200} y={71} w={13} />
          <text x="218" y="63" fontSize="8.2" fill={Q_INK}>
            C<tspan baselineShift="sub" fontSize="70%">2</tspan>
          </text>
          <text x="218" y="75" fontSize="7.6" fill={Q_MUTED}>未充電</text>
          <line x1="60" y1="104" x2="200" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-09: Nodal analysis (3 parallel branches A–B) ──────────────
    case "em09v1":
      return (
        <g>
          {/* Top & bottom rails with nodes A, B */}
          <line x1="56" y1="24" x2="204" y2="24" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="112" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="130" cy="24" r="2.5" fill={Q_INK} />
          <text x="130" y="17" fontSize="8.8" fill={Q_INK} textAnchor="middle">A</text>
          <circle cx="130" cy="112" r="2.5" fill={Q_INK} />
          <text x="130" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">B (0V)</text>
          {/* Branch 1: R₁=2Ω (top) + E₁=14V (A+, B−) */}
          <line x1="56" y1="24" x2="56" y2="39" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={56} y={50} w={9} h={22} />
          <line x1="56" y1="61" x2="56" y2="79" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={82} plusTop={true} />
          <line x1="56" y1="85" x2="56" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="46" y="53" fontSize="7.9" fill={Q_INK} textAnchor="end">2Ω</text>
          <text x="43" y="85" fontSize="7.9" fill={Q_INK} textAnchor="end">14V</text>
          {/* Branch 2: R₂=4Ω (top) + E₂=4V (A+, B−) */}
          <line x1="130" y1="24" x2="130" y2="39" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={130} y={50} w={9} h={22} />
          <line x1="130" y1="61" x2="130" y2="79" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={130} y={82} plusTop={true} />
          <line x1="130" y1="85" x2="130" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="140" y="53" fontSize="7.9" fill={Q_INK}>4Ω</text>
          <text x="143" y="85" fontSize="7.9" fill={Q_INK}>4V</text>
          {/* Branch 3: R₃=4Ω only */}
          <line x1="204" y1="24" x2="204" y2="55" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={204} y={68} w={9} h={26} />
          <line x1="204" y1="81" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="214" y="71" fontSize="7.9" fill={Q_INK}>4Ω</text>
        </g>
      );

    case "em09v2":
      return (
        <g>
          <line x1="56" y1="24" x2="204" y2="24" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="112" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="130" cy="24" r="2.5" fill={Q_INK} />
          <text x="130" y="17" fontSize="8.8" fill={Q_INK} textAnchor="middle">A</text>
          <circle cx="130" cy="112" r="2.5" fill={Q_INK} />
          <text x="130" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">B (0V)</text>
          {/* Branch 1: R₁=2Ω + E₁=20V (A+, B−) */}
          <line x1="56" y1="24" x2="56" y2="39" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={56} y={50} w={9} h={22} />
          <line x1="56" y1="61" x2="56" y2="79" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={82} plusTop={true} />
          <line x1="56" y1="85" x2="56" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="46" y="53" fontSize="7.9" fill={Q_INK} textAnchor="end">2Ω</text>
          <text x="43" y="85" fontSize="7.9" fill={Q_INK} textAnchor="end">20V</text>
          {/* Branch 2: R₂=4Ω + E₂=8V (B+, A− -> plusTop=false!) */}
          <line x1="130" y1="24" x2="130" y2="39" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={130} y={50} w={9} h={22} />
          <line x1="130" y1="61" x2="130" y2="79" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={130} y={82} plusTop={false} />
          <line x1="130" y1="85" x2="130" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="140" y="53" fontSize="7.9" fill={Q_INK}>4Ω</text>
          <text x="143" y="85" fontSize="7.9" fill={Q_INK}>8V</text>
          {/* Branch 3: R₃=4Ω only */}
          <line x1="204" y1="24" x2="204" y2="55" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={204} y={68} w={9} h={26} />
          <line x1="204" y1="81" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="214" y="71" fontSize="7.9" fill={Q_INK}>4Ω</text>
        </g>
      );

    case "em09v3":
      return (
        <g>
          <line x1="56" y1="24" x2="204" y2="24" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="112" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="130" cy="24" r="2.5" fill={Q_INK} />
          <text x="130" y="17" fontSize="8.8" fill={Q_INK} textAnchor="middle">A</text>
          <circle cx="130" cy="112" r="2.5" fill={Q_INK} />
          <text x="130" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">B (0V)</text>
          {/* Branch 1: R₁=2Ω + E₁=15V (A+, B−), r₁=1Ω */}
          <line x1="56" y1="24" x2="56" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={56} y={49} w={9} h={22} />
          <line x1="56" y1="60" x2="56" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={81} plusTop={true} />
          <line x1="56" y1="84" x2="56" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="46" y="52" fontSize="7.8" fill={Q_INK} textAnchor="end">2Ω</text>
          <text x="43" y="80" fontSize="7.8" fill={Q_INK} textAnchor="end">15V</text>
          <text x="43" y="90" fontSize="7.2" fill={Q_MUTED} textAnchor="end">
            r<tspan baselineShift="sub" fontSize="70%">1</tspan>=1Ω
          </text>
          {/* Branch 2: R₂=5Ω + E₂=6V (A+, B−), r₂=1Ω */}
          <line x1="130" y1="24" x2="130" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={130} y={49} w={9} h={22} />
          <line x1="130" y1="60" x2="130" y2="78" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={130} y={81} plusTop={true} />
          <line x1="130" y1="84" x2="130" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="140" y="52" fontSize="7.8" fill={Q_INK}>5Ω</text>
          <text x="143" y="80" fontSize="7.8" fill={Q_INK}>6V</text>
          <text x="143" y="90" fontSize="7.2" fill={Q_MUTED}>
            r<tspan baselineShift="sub" fontSize="70%">2</tspan>=1Ω
          </text>
          {/* Branch 3: R₃=6Ω */}
          <line x1="204" y1="24" x2="204" y2="55" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={204} y={68} w={9} h={26} />
          <line x1="204" y1="81" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <text x="214" y="71" fontSize="7.8" fill={Q_INK}>6Ω</text>
        </g>
      );

    // ── EM-10: Wheatstone bridge / resistor cube / meter bridge ──────
    case "em10v1":
      return (
        <g>
          {/* Terminals A(50,70), B(210,70), C(130,26), D(130,114) */}
          <line x1="30" y1="70" x2="50" y2="70" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="210" y1="70" x2="230" y2="70" stroke={Q_INK} strokeWidth="1.3" />
          {/* Diamond edges */}
          <line x1="50" y1="70" x2="130" y2="26" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="130" y1="26" x2="210" y2="70" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="50" y1="70" x2="130" y2="114" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="130" y1="114" x2="210" y2="70" stroke={Q_INK} strokeWidth="1.25" />
          {/* Center branch C-D with 12Ω */}
          <line x1="130" y1="26" x2="130" y2="57" stroke={Q_INK} strokeWidth="1.25" />
          <QResistorV x={130} y={70} w={9} h={26} />
          <line x1="130" y1="83" x2="130" y2="114" stroke={Q_INK} strokeWidth="1.25" />
          <text x="139" y="73" fontSize="8" fill={Q_INK}>12Ω</text>
          {/* Edge resistors (white-filled rotated boxes) */}
          <rect x="78" y="43" width="22" height="9" transform="rotate(-28.8 89 47.5)" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="80" y="38" fontSize="8" fill={Q_INK} textAnchor="end">2Ω</text>
          <rect x="160" y="43" width="22" height="9" transform="rotate(28.8 171 47.5)" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="180" y="38" fontSize="8" fill={Q_INK}>4Ω</text>
          <rect x="78" y="88" width="22" height="9" transform="rotate(28.8 89 92.5)" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="80" y="106" fontSize="8" fill={Q_INK} textAnchor="end">4Ω</text>
          <rect x="160" y="88" width="22" height="9" transform="rotate(-28.8 171 92.5)" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="180" y="106" fontSize="8" fill={Q_INK}>8Ω</text>
          {/* Nodes */}
          <circle cx="50" cy="70" r="2.5" fill={Q_INK} />
          <text x="42" y="65" fontSize="8.8" fill={Q_INK} textAnchor="end">A</text>
          <circle cx="210" cy="70" r="2.5" fill={Q_INK} />
          <text x="218" y="65" fontSize="8.8" fill={Q_INK}>B</text>
          <circle cx="130" cy="26" r="2.5" fill={Q_INK} />
          <text x="130" y="19" fontSize="8.6" fill={Q_INK} textAnchor="middle">C</text>
          <circle cx="130" cy="114" r="2.5" fill={Q_INK} />
          <text x="130" y="126" fontSize="8.6" fill={Q_INK} textAnchor="middle">D</text>
        </g>
      );

    case "em10v2":
      return (
        <g>
          {/* 3D resistor cube with space diagonal A(86,108) -> B(174,30) */}
          {/* Back face: (116,30)-(174,30)-(174,84)-(116,84) */}
          <line x1="116" y1="30" x2="174" y2="30" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="174" y1="30" x2="174" y2="84" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="116" y1="30" x2="116" y2="84" stroke={Q_INK} strokeWidth="1.15" strokeDasharray="3,2.5" />
          <line x1="116" y1="84" x2="174" y2="84" stroke={Q_INK} strokeWidth="1.15" strokeDasharray="3,2.5" />
          {/* Front face: (86,54)-(144,54)-(144,108)-(86,108) */}
          <polygon points="86,54 144,54 144,108 86,108" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          {/* Connecting edges */}
          <line x1="86" y1="54" x2="116" y2="30" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="144" y1="54" x2="174" y2="30" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="144" y1="108" x2="174" y2="84" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="86" y1="108" x2="116" y2="84" stroke={Q_INK} strokeWidth="1.15" strokeDasharray="3,2.5" />
          {/* Space diagonal terminals A and B */}
          <circle cx="86" cy="108" r="3" fill={Q_ACCENT} />
          <text x="77" y="114" fontSize="9.2" fill={Q_ACCENT} textAnchor="end" fontWeight="600">A</text>
          <circle cx="174" cy="30" r="3" fill={Q_ACCENT} />
          <text x="182" y="29" fontSize="9.2" fill={Q_ACCENT} fontWeight="600">B</text>
          <text x="190" y="72" fontSize="8.2" fill={Q_MUTED}>各辺すべて r</text>
          <text x="190" y="84" fontSize="8" fill={Q_MUTED}>(12本)</text>
        </g>
      );

    case "em10v3":
      return (
        <g>
          {/* Upper bridge frame with R₁ (left) and Rₓ (right) */}
          <line x1="42" y1="92" x2="42" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="42" y1="38" x2="73" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={86} y={38} w={26} h={9} />
          <text x="86" y="27" fontSize="8.4" fill={Q_INK} textAnchor="middle">
            R<tspan baselineShift="sub" fontSize="70%">1</tspan>=4Ω
          </text>
          <line x1="99" y1="38" x2="161" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={174} y={38} w={26} h={9} />
          <text x="174" y="27" fontSize="8.4" fill={Q_INK} textAnchor="middle">
            R<tspan baselineShift="sub" fontSize="70%">x</tspan>
          </text>
          <line x1="187" y1="38" x2="218" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="218" y1="38" x2="218" y2="92" stroke={Q_INK} strokeWidth="1.3" />
          {/* 100 cm uniform resistance wire */}
          <rect x="42" y="90" width="176" height="4" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.1" />
          {/* Galvanometer G from midpoint (130,38) to slider (86,90) */}
          <line x1="130" y1="38" x2="130" y2="54" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx="130" cy="63" r="8.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <text x="130" y="66" fontSize="8.5" fill={Q_INK} textAnchor="middle">G</text>
          <polyline points="130,71.5 130,79 86,79 86,87" fill="none" stroke={Q_INK} strokeWidth="1.2" />
          <polygon points="86,90 83,84 89,84" fill={Q_INK} />
          {/* DC power source across ends of meter bridge wire (long thin plate = +) */}
          <polyline points="42,92 30,92 30,125 100,125" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="100" y1="120" x2="100" y2="130" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="108" y1="122.5" x2="108" y2="127.5" stroke={Q_INK} strokeWidth="2.4" />
          <polyline points="108,125 230,125 230,92 218,92" fill="none" stroke={Q_INK} strokeWidth="1.3" />
          {/* Length labels */}
          <DimLine x1={43} y1={103} x2={85} y2={103} />
          <text x="64" y="114" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            l<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <DimLine x1={87} y1={103} x2={217} y2={103} />
          <text x="152" y="114" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            100 − l<tspan baselineShift="sub" fontSize="70%">1</tspan> (cm)
          </text>
        </g>
      );

    // ── EM-11: Nonlinear bulb V-I curve (NO load line!) ──────────────
    case "em11v1": {
      // Horizontal V: 0..10 -> x=46..236 (19px/V); Vertical I: 0..1.0 -> y=112..22 (90px/A)
      const px = (v: number) => 46 + v * 19;
      const py = (i: number) => 112 - i * 90;
      const pts: Array<[number, number]> = [
        [0, 0],
        [2, 0.32],
        [4, 0.5],
        [6, 0.64],
        [9, 0.75],
      ];
      return (
        <g>
          {/* Subtle grid */}
          {[2, 4, 6, 8, 10].map((v) => (
            <line key={`gv-${v}`} x1={px(v)} y1="22" x2={px(v)} y2="112" stroke="#E5E7EB" strokeWidth="0.7" />
          ))}
          {[0.2, 0.4, 0.6, 0.8].map((i) => (
            <line key={`gi-${i}`} x1="46" y1={py(i)} x2="236" y2={py(i)} stroke="#E5E7EB" strokeWidth="0.7" />
          ))}
          <QAxes ox={46} oy={112} xEnd={242} yEnd={16} xLabel="V [V]" yLabel="I [A]" />
          {[2, 4, 6, 8, 10].map((v) => (
            <text key={`tv-${v}`} x={px(v)} y="123" fontSize="7.4" fill={Q_MUTED} textAnchor="middle">{v}</text>
          ))}
          {[0.4, 0.8].map((i) => (
            <text key={`ti-${i}`} x="41" y={py(i) + 2.8} fontSize="7.4" fill={Q_MUTED} textAnchor="end">{i.toFixed(1)}</text>
          ))}
          <text x="41" y="122" fontSize="7.4" fill={Q_MUTED} textAnchor="end">0</text>
          {/* Smooth curve through (0,0),(2,0.32),(4,0.50),(6,0.64),(9,0.75) */}
          <path
            d={`M ${px(0)} ${py(0)} C ${px(0.8)} ${py(0.18)}, ${px(1.3)} ${py(0.25)}, ${px(2)} ${py(0.32)} S ${px(3.2)} ${py(0.44)}, ${px(4)} ${py(0.5)} S ${px(5.2)} ${py(0.59)}, ${px(6)} ${py(0.64)} S ${px(7.8)} ${py(0.72)}, ${px(9)} ${py(0.75)}`}
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth="1.6"
          />
          {pts.map(([v, i]) => (
            <circle key={`${v}-${i}`} cx={px(v)} cy={py(i)} r="2.1" fill={Q_ACCENT} />
          ))}
        </g>
      );
    }

    case "em11v2":
      return (
        <g>
          {/* Battery E */}
          <line x1="56" y1="36" x2="56" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="73" x2="56" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={70} plusTop={true} />
          <text x="43" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          {/* Top wire: 2 bulbs in series */}
          <line x1="56" y1="36" x2="90" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="99" cy="36" r="9" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="92.8" y1="29.8" x2="105.2" y2="42.2" stroke={Q_INK} strokeWidth="1.1" />
          <line x1="105.2" y1="29.8" x2="92.8" y2="42.2" stroke={Q_INK} strokeWidth="1.1" />
          <line x1="108" y1="36" x2="148" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="157" cy="36" r="9" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <line x1="150.8" y1="29.8" x2="163.2" y2="42.2" stroke={Q_INK} strokeWidth="1.1" />
          <line x1="163.2" y1="29.8" x2="150.8" y2="42.2" stroke={Q_INK} strokeWidth="1.1" />
          <line x1="166" y1="36" x2="202" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <text x="128" y="23" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">同じ電球2個 (直列)</text>
          {/* Right resistor R */}
          <line x1="202" y1="36" x2="202" y2="57" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={202} y={70} w={9} h={26} />
          <line x1="202" y1="83" x2="202" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <text x="213" y="73" fontSize="8.6" fill={Q_INK}>R</text>
          <line x1="56" y1="104" x2="202" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    case "em11v3":
      return (
        <g>
          {/* Battery E */}
          <line x1="52" y1="38" x2="52" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="52" y1="73" x2="52" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={52} y={70} plusTop={true} />
          <text x="39" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          {/* Parallel bulbs block (left x=88, right x=160) */}
          <line x1="52" y1="38" x2="88" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="88" y1="24" x2="88" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="160" y1="24" x2="160" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          {/* Upper bulb */}
          <line x1="88" y1="24" x2="115.5" y2="24" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="124" cy="24" r="8.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="118.2" y1="18.2" x2="129.8" y2="29.8" stroke={Q_INK} strokeWidth="1.05" />
          <line x1="129.8" y1="18.2" x2="118.2" y2="29.8" stroke={Q_INK} strokeWidth="1.05" />
          <line x1="132.5" y1="24" x2="160" y2="24" stroke={Q_INK} strokeWidth="1.3" />
          {/* Lower bulb */}
          <line x1="88" y1="52" x2="115.5" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="124" cy="52" r="8.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="118.2" y1="46.2" x2="129.8" y2="57.8" stroke={Q_INK} strokeWidth="1.05" />
          <line x1="129.8" y1="46.2" x2="118.2" y2="57.8" stroke={Q_INK} strokeWidth="1.05" />
          <line x1="132.5" y1="52" x2="160" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          {/* Continue to R */}
          <line x1="160" y1="38" x2="204" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="204" y1="38" x2="204" y2="57" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={204} y={70} w={9} h={26} />
          <line x1="204" y1="83" x2="204" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <text x="215" y="73" fontSize="8.6" fill={Q_INK}>R</text>
          <line x1="52" y1="104" x2="204" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-12: RC transient snapshot circuits ────────────────────────
    case "em12v1":
    case "em12v3": {
      const isV3 = variant === "em12v3";
      return (
        <g>
          {/* Left battery E */}
          <line x1="48" y1="36" x2="48" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="73" x2="48" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={48} y={70} plusTop={true} />
          <text x="35" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          {/* Top wire: S and R₁ */}
          <line x1="48" y1="36" x2="72" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={72} y={36} x2={98} closed={isV3} />
          <text x="85" y="23" fontSize="8.3" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="98" y1="36" x2="115" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={128} y={36} w={26} h={9} />
          <text x="128" y="24" fontSize="8.3" fill={Q_INK} textAnchor="middle">
            R<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <line x1="141" y1="36" x2="210" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          {/* Parallel R₂ and C */}
          <line x1="164" y1="36" x2="164" y2="57" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={164} y={70} w={9} h={26} />
          <line x1="164" y1="83" x2="164" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <text x="155" y="73" fontSize="8.3" fill={Q_INK} textAnchor="end">
            R<tspan baselineShift="sub" fontSize="70%">2</tspan>
          </text>
          <line x1="210" y1="36" x2="210" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={210} y={71} w={13} />
          <line x1="210" y1="74.5" x2="210" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <text x="228" y="74" fontSize="8.5" fill={Q_INK}>C</text>
          <line x1="48" y1="106" x2="210" y2="106" stroke={Q_INK} strokeWidth="1.3" />
          <text x="128" y="122" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            {isV3 ? "定常状態後にSを開く" : "Sを閉じる直前（C未充電）"}
          </text>
        </g>
      );
    }

    case "em12v2":
      return (
        <g>
          {/* Series E + S + R + pre-charged C */}
          <line x1="56" y1="36" x2="56" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="56" y1="73" x2="56" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={56} y={70} plusTop={true} />
          <text x="42" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          <line x1="56" y1="36" x2="84" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={84} y={36} x2={112} closed={false} />
          <text x="98" y="23" fontSize="8.3" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="112" y1="36" x2="130" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={143} y={36} w={26} h={9} />
          <text x="143" y="24" fontSize="8.5" fill={Q_INK} textAnchor="middle">R</text>
          <line x1="156" y1="36" x2="184" y2="36" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="184" y1="36" x2="184" y2="67.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={184} y={71} w={13} />
          <line x1="184" y1="74.5" x2="184" y2="104" stroke={Q_INK} strokeWidth="1.3" />
          <text x="201" y="63" fontSize="8" fill={Q_INK}>A (−40μC)</text>
          <text x="201" y="84" fontSize="8" fill={Q_INK}>B (+40μC)</text>
          <line x1="56" y1="104" x2="184" y2="104" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-14: Magnetic field from currents ──────────────────────────
    case "em14v1":
      return (
        <g>
          <QAxes ox={130} oy={76} xEnd={238} yEnd={22} xLabel="x" yLabel="y" />
          <line x1="28" y1="76" x2="120" y2="76" stroke={Q_GUIDE} strokeWidth="1.1" />
          {/* (-a, 0): ⊙ I */}
          <circle cx="74" cy="76" r="10.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="74" cy="76" r="2.6" fill={Q_INK} />
          <text x="74" y="59" fontSize="8.5" fill={Q_INK} textAnchor="middle">I (手前)</text>
          <text x="74" y="99" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">(−a, 0)</text>
          {/* (+a, 0): ⊗ I */}
          <circle cx="186" cy="76" r="10.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="179.5" y1="69.5" x2="192.5" y2="82.5" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="179.5" y1="82.5" x2="192.5" y2="69.5" stroke={Q_INK} strokeWidth="1.3" />
          <text x="186" y="59" fontSize="8.5" fill={Q_INK} textAnchor="middle">I (奥)</text>
          <text x="186" y="99" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">(+a, 0)</text>
          <circle cx="130" cy="76" r="2.2" fill={Q_INK} />
          <text x="124" y="88" fontSize="8.5" fill={Q_INK} textAnchor="end">O</text>
        </g>
      );

    case "em14v2":
      return (
        <g>
          <QAxes ox={106} oy={70} xEnd={228} yEnd={16} xLabel="x" yLabel="y" />
          <line x1="60" y1="70" x2="96" y2="70" stroke={Q_GUIDE} strokeWidth="1.1" />
          <line x1="106" y1="80" x2="106" y2="124" stroke={Q_GUIDE} strokeWidth="1.1" />
          {/* (0, +a) ⊙ I */}
          <circle cx="106" cy="34" r="9.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="106" cy="34" r="2.3" fill={Q_INK} />
          <text x="90" y="37" fontSize="8.2" fill={Q_MUTED} textAnchor="end">(0, a)</text>
          <text x="122" y="37" fontSize="8.2" fill={Q_INK}>I (手前)</text>
          {/* (0, -a) ⊙ I */}
          <circle cx="106" cy="106" r="9.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="106" cy="106" r="2.3" fill={Q_INK} />
          <text x="90" y="109" fontSize="8.2" fill={Q_MUTED} textAnchor="end">(0, −a)</text>
          <text x="122" y="109" fontSize="8.2" fill={Q_INK}>I (手前)</text>
          <line x1="113" y1="41" x2="142" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <line x1="113" y1="99" x2="142" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <circle cx="142" cy="70" r="2.5" fill={Q_INK} />
          <text x="148" y="65" fontSize="8.8" fill={Q_INK}>P(a, 0)</text>
        </g>
      );

    case "em14v3":
      return (
        <g>
          <QAxes ox={96} oy={70} xEnd={238} yEnd={18} xLabel="x" yLabel="y" />
          <line x1="40" y1="70" x2="86" y2="70" stroke={Q_GUIDE} strokeWidth="1.1" />
          <line x1="96" y1="80" x2="96" y2="120" stroke={Q_GUIDE} strokeWidth="1.1" />
          {/* Circular coil radius a, CCW 6I */}
          <circle cx="96" cy="70" r="34" fill="none" stroke={Q_INK} strokeWidth="1.5" />
          <QArrow x1={126} y1={52} x2={119} y2={44} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x="128" y="42" fontSize="8.5" fill={Q_ACCENT} textAnchor="start">6I</text>
          <line x1="96" y1="70" x2="72" y2="46" stroke={Q_INK} strokeWidth="1.0" />
          <text x="88" y="55" fontSize="8" fill={Q_MUTED} textAnchor="start">a</text>
          <circle cx="96" cy="70" r="2" fill={Q_INK} />
          <text x="90" y="81" fontSize="8" fill={Q_INK} textAnchor="end">O</text>
          {/* Straight wire at (2a, 0), +z (⊙) 16πI */}
          <circle cx="164" cy="70" r="10" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <circle cx="164" cy="70" r="2.5" fill={Q_INK} />
          <text x="164" y="54" fontSize="8.2" fill={Q_INK} textAnchor="middle">16πI (手前)</text>
          <text x="164" y="92" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">(2a, 0)</text>
        </g>
      );

    // ── EM-15: Uniform B circular motion (NO arc spoiler!) ───────────
    case "em15v1":
      return (
        <g>
          <rect x="86" y="20" width="144" height="100" fill={Q_FILL} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <BGrid x1={104} y1={34} x2={212} y2={106} cols={5} rows={4} dot={false} />
          <text x="224" y="33" fontSize="8.6" fill={Q_MUTED} textAnchor="end">B</text>
          {/* Particle +q entering rightward */}
          <circle cx="52" cy="70" r="8.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="52" y="73" fontSize="8.8" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <QArrow x1={61} y1={70} x2={96} y2={70} color={Q_ACCENT} width={1.5} head={5} />
          <text x="74" y="62" fontSize="8.6" fill={Q_ACCENT} textAnchor="middle">v</text>
        </g>
      );

    case "em15v2":
      return (
        <g>
          <rect x="52" y="18" width="156" height="82" fill={Q_FILL} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <BGrid x1={70} y1={32} x2={190} y2={86} cols={4} rows={3} dot={true} />
          <text x="202" y="31" fontSize="8.6" fill={Q_MUTED} textAnchor="end">B</text>
          {/* Electron -e entering upward */}
          <circle cx="130" cy="116" r="8.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.3" />
          <text x="130" y="119" fontSize="8.8" fill={Q_INK} textAnchor="middle" fontWeight="600">−e</text>
          <QArrow x1={130} y1={107} x2={130} y2={78} color={Q_ACCENT} width={1.5} head={5} />
          <text x="139" y="96" fontSize="8.6" fill={Q_ACCENT}>v</text>
        </g>
      );

    // ── EM-16: Bounded magnetic field strip/square (NO arc spoiler!) ─
    case "em16v1":
      return (
        <g>
          <rect x="80" y="20" width="90" height="92" fill={Q_FILL} stroke="none" />
          <line x1="80" y1="18" x2="80" y2="118" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="170" y1="18" x2="170" y2="118" stroke={Q_INK} strokeWidth="1.2" />
          <BGrid x1={96} y1={32} x2={154} y2={98} cols={3} rows={4} dot={false} />
          <QArrow x1={28} y1={90} x2={220} y2={90} color={Q_GUIDE} width={1.0} head={4.5} />
          <text x="220" y="101" fontSize="8.2" fill={Q_MUTED} textAnchor="end">x</text>
          {/* Oblique launch at 30° from (0,0) */}
          <circle cx="80" cy="90" r="3" fill={Q_INK} />
          <QArrow x1={80} y1={90} x2={112} y2={71.5} color={Q_ACCENT} width={1.5} head={5} />
          <path d="M 98 90 A 18 18 0 0 0 95.6 81" fill="none" stroke={Q_MUTED} strokeWidth="1.0" />
          <text x="102" y="86" fontSize="7.8" fill={Q_MUTED}>30°</text>
          <text x="102" y="67" fontSize="8.4" fill={Q_ACCENT}>+q, v</text>
          <DimLine x1={81} y1={117} x2={169} y2={117} />
          <text x="125" y="127" fontSize="8.4" fill={Q_MUTED} textAnchor="middle">d</text>
          <text x="163" y="30" fontSize="8.4" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em16v2":
      return (
        <g>
          <rect x="86" y="20" width="90" height="92" fill={Q_FILL} stroke="none" />
          <line x1="86" y1="18" x2="86" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="176" y1="18" x2="176" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <BGrid x1={102} y1={32} x2={160} y2={98} cols={3} rows={4} dot={true} />
          <QArrow x1={28} y1={86} x2={220} y2={86} color={Q_GUIDE} width={1.0} head={4.5} />
          <circle cx="58" cy="86" r="7.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <text x="58" y="89" fontSize="8.2" fill={Q_INK} textAnchor="middle" fontWeight="600">−e</text>
          <QArrow x1={66} y1={86} x2={96} y2={86} color={Q_ACCENT} width={1.5} head={5} />
          <text x="76" y="79" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">v</text>
          <DimLine x1={87} y1={116} x2={175} y2={116} />
          <text x="131" y="126" fontSize="8.4" fill={Q_MUTED} textAnchor="middle">d</text>
          <text x="169" y="30" fontSize="8.4" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em16v3":
      return (
        <g>
          {/* Square [0, a] x [0, a] */}
          <rect x="88" y="24" width="84" height="84" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.25" />
          <BGrid x1={104} y1={40} x2={156} y2={92} cols={3} rows={3} dot={false} />
          <circle cx="58" cy="108" r="7.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <text x="58" y="111" fontSize="8.2" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <QArrow x1={66} y1={108} x2={98} y2={108} color={Q_ACCENT} width={1.5} head={5} />
          <text x="78" y="101" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">v</text>
          <text x="130" y="122" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">a</text>
          <text x="180" y="68" fontSize="8.2" fill={Q_MUTED}>a</text>
          <text x="166" y="35" fontSize="8.4" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    // ── EM-17: Hall effect (NO charge buildup or force spoilers!) ────
    case "em17v1":
    case "em17v2": {
      const label = variant === "em17v1" ? "n形半導体" : "p形半導体";
      return (
        <g>
          {/* 3D rectangular slab */}
          <polygon points="72,48 188,48 206,36 90,36" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <rect x="72" y="48" width="116" height="44" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <polygon points="188,48 206,36 206,80 188,92" fill="#E5E7EB" stroke={Q_INK} strokeWidth="1.2" />
          {/* Current I rightward */}
          <QArrow x1={40} y1={70} x2={68} y2={70} color={Q_ACCENT} width={1.5} head={5} />
          <text x="52" y="62" fontSize="8.6" fill={Q_ACCENT} textAnchor="middle">I</text>
          <QArrow x1={208} y1={70} x2={234} y2={70} color={Q_ACCENT} width={1.5} head={5} />
          {/* Magnetic field ⊙ indicators */}
          <QBDot x={110} y={70} r={4} />
          <QBDot x={130} y={70} r={4} />
          <QBDot x={150} y={70} r={4} />
          <text x="130" y="61" fontSize="8" fill={Q_MUTED} textAnchor="middle">B</text>
          {/* Face labels P (top), Q (bottom), w, d */}
          <text x="138" y="31" fontSize="8.5" fill={Q_INK} textAnchor="middle">上面 P</text>
          <text x="130" y="105" fontSize="8.5" fill={Q_INK} textAnchor="middle">下面 Q</text>
          <text x="130" y="120" fontSize="8" fill={Q_MUTED} textAnchor="middle">{label}</text>
          <DimLine x1={34} y1={49} x2={34} y2={91} />
          <text x="28" y="73" fontSize="8" fill={Q_MUTED} textAnchor="end">w</text>
          <text x="206" y="92" fontSize="8" fill={Q_MUTED}>d</text>
        </g>
      );
    }

    case "em17v3":
      return (
        <g>
          {/* Top plate (+V) & bottom plate (0V) */}
          <line x1="76" y1="36" x2="196" y2="36" stroke={Q_INK} strokeWidth="2.4" />
          <line x1="76" y1="98" x2="196" y2="98" stroke={Q_INK} strokeWidth="2.4" />
          <text x="136" y="28" fontSize="8.6" fill={Q_INK} textAnchor="middle">+V</text>
          <text x="136" y="111" fontSize="8.6" fill={Q_INK} textAnchor="middle">0 V</text>
          {/* Uniform ⊗ B inside plates */}
          <BGrid x1={92} y1={52} x2={180} y2={82} cols={4} rows={2} dot={false} />
          <text x="196" y="54" fontSize="8.2" fill={Q_MUTED}>B</text>
          {/* Particle +q entering left */}
          <circle cx="42" cy="67" r="7.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.25" />
          <text x="42" y="70" fontSize="8.2" fill={Q_INK} textAnchor="middle" fontWeight="600">+q</text>
          <QArrow x1={51} y1={67} x2={80} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="62" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">v</text>
          <DimLine x1={210} y1={37} x2={210} y2={97} />
          <text x="217" y="70" fontSize="8.3" fill={Q_MUTED}>d</text>
        </g>
      );

    // ── EM-18: Helical motion & cyclotron ────────────────────────────
    case "em18v1":
    case "em18v3": {
      const ang = variant === "em18v1" ? "θ" : "60°";
      const x2 = variant === "em18v1" ? 106 : 89;
      const y2 = variant === "em18v1" ? 42 : 33;
      const arcEnd = variant === "em18v1" ? "81 62.5" : "75 56.9";
      const labelX = variant === "em18v1" ? 90 : 81;
      const labelY = variant === "em18v1" ? 69 : 61;
      return (
        <g>
          {/* Uniform +x magnetic field lines */}
          {[32, 54, 76, 98].map((yy) => (
            <QArrow key={yy} x1={36} y1={yy} x2={224} y2={yy} color={Q_GUIDE} width={0.9} head={4.5} />
          ))}
          <text x="224" y="25" fontSize="8.6" fill={Q_MUTED} textAnchor="end">B (+x 向き)</text>
          {/* Launch vector v at angle θ / 60° */}
          <circle cx="64" cy="76" r="3" fill={Q_INK} />
          <QArrow x1={64} y1={76} x2={x2} y2={y2} color={Q_ACCENT} width={1.6} head={5.2} />
          <path d={`M 86 76 A 22 22 0 0 0 ${arcEnd}`} fill="none" stroke={Q_MUTED} strokeWidth="1.0" />
          <text x={labelX} y={labelY} fontSize="8.2" fill={Q_MUTED}>{ang}</text>
          <text x={x2 + 4} y={y2 - 2} fontSize="8.5" fill={Q_ACCENT}>v (+q)</text>
          {variant === "em18v3" && (
            <g>
              <circle cx="192" cy="76" r="2.6" fill={Q_INK} />
              <text x="192" y="90" fontSize="8" fill={Q_INK} textAnchor="middle">
                (L<tspan baselineShift="sub" fontSize="70%">0</tspan>, 0, 0)
              </text>
            </g>
          )}
        </g>
      );
    }

    case "em18v2":
      return (
        <g>
          {/* Left Dee */}
          <path d="M 122 26 A 44 44 0 0 0 122 114 Z" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.35" />
          {/* Right Dee */}
          <path d="M 138 26 A 44 44 0 0 1 138 114 Z" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.35" />
          {/* B markers on dees */}
          <QBCross x={98} y={54} r={3.4} />
          <QBCross x={98} y={86} r={3.4} />
          <QBCross x={162} y={54} r={3.4} />
          <QBCross x={162} y={86} r={3.4} />
          <text x="188" y="54" fontSize="8.5" fill={Q_MUTED}>B</text>
          {/* Radius R label */}
          <QArrow x1={138} y1={70} x2={181} y2={70} color={Q_INK} width={0.95} head={3.8} />
          <text x="160" y="66" fontSize="8" fill={Q_INK} textAnchor="middle">R</text>
          {/* AC source connected across gap at bottom */}
          <polyline points="122,114 122,122 123.5,122" fill="none" stroke={Q_INK} strokeWidth="1.1" />
          <polyline points="138,114 138,122 136.5,122" fill="none" stroke={Q_INK} strokeWidth="1.1" />
          <QACSource x={130} y={122} r={6.5} />
          <text x="148" y="125" fontSize="7.6" fill={Q_MUTED}>
            交流 (V<tspan baselineShift="sub" fontSize="70%">0</tspan>)
          </text>
          <text x="130" y="20" fontSize="8" fill={Q_MUTED} textAnchor="middle">加速隙間</text>
        </g>
      );

    // ── EM-19: Conducting rod basic ──────────────────────────────────
    case "em19v1":
      return (
        <g>
          {/* Rails */}
          <line x1="60" y1="36" x2="220" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="60" y1="98" x2="220" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left resistor R */}
          <line x1="60" y1="36" x2="60" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={60} y={67} w={9} h={26} />
          <line x1="60" y1="80" x2="60" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="48" y="70" fontSize="8.6" fill={Q_INK} textAnchor="end">R</text>
          {/* ⊗ B field */}
          <BGrid x1={90} y1={50} x2={206} y2={84} cols={5} rows={2} dot={false} />
          <text x="218" y="50" fontSize="8.4" fill={Q_MUTED}>B</text>
          {/* Rod PQ */}
          <line x1="156" y1="32" x2="156" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="156" y="26" fontSize="8.5" fill={Q_INK} textAnchor="middle">P</text>
          <text x="156" y="114" fontSize="8.5" fill={Q_INK} textAnchor="middle">Q</text>
          <QArrow x1={159} y1={67} x2={190} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="176" y="60" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">F, v</text>
          <DimLine x1={226} y1={37} x2={226} y2={97} />
          <text x="232" y="70" fontSize="8.4" fill={Q_MUTED}>l</text>
        </g>
      );

    case "em19v2":
      return (
        <g>
          {/* Top rail split around resistor R (x=83..109) */}
          <line x1="58" y1="36" x2="83" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <QResistorH x={96} y={36} w={26} h={9} />
          <line x1="109" y1="36" x2="220" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="58" y1="98" x2="220" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left battery E (P/top is +) */}
          <line x1="58" y1="36" x2="58" y2="64" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={58} y={67} plusTop={true} />
          <line x1="58" y1="70" x2="58" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="45" y="70" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          <text x="96" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">R</text>
          <BGrid x1={90} y1={52} x2={204} y2={84} cols={5} rows={2} dot={false} />
          <text x="216" y="50" fontSize="8.4" fill={Q_MUTED}>B</text>
          {/* Rod PQ */}
          <line x1="158" y1="32" x2="158" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="158" y="26" fontSize="8.5" fill={Q_INK} textAnchor="middle">P</text>
          <text x="158" y="114" fontSize="8.5" fill={Q_INK} textAnchor="middle">Q</text>
          <QArrow x1={161} y1={67} x2={188} y2={67} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x="176" y="60" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">v</text>
          <DimLine x1={226} y1={37} x2={226} y2={97} />
          <text x="232" y="70" fontSize="8.4" fill={Q_MUTED}>l</text>
        </g>
      );

    case "em19v3":
      return (
        <g>
          {/* Horizontal reference line */}
          <line x1="36" y1="110" x2="222" y2="110" stroke={Q_GUIDE} strokeWidth="1.0" />
          {/* Inclined rails (perspective) */}
          <line x1="56" y1="110" x2="174" y2="50" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="88" y1="110" x2="206" y2="50" stroke={Q_INK} strokeWidth="1.4" />
          {/* Bottom resistor R */}
          <line x1="56" y1="110" x2="63" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={72} y={110} w={18} h={7} />
          <line x1="81" y1="110" x2="88" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <text x="72" y="124" fontSize="8" fill={Q_INK} textAnchor="middle">R</text>
          {/* Rod sliding down */}
          <line x1="126" y1="74" x2="158" y2="74" stroke={Q_ACCENT} strokeWidth="3.0" />
          <QArrow x1={142} y1={74} x2={120} y2={85} color={Q_ACCENT} width={1.3} head={4.5} />
          <text x="115" y="92" fontSize="8" fill={Q_ACCENT} textAnchor="end">v</text>
          {/* Vertical upward B arrows */}
          {[96, 128, 160].map((xx) => (
            <QArrow key={xx} x1={xx} y1={46} x2={xx} y2={20} color={Q_GUIDE} width={1.1} head={4.5} />
          ))}
          <text x="172" y="34" fontSize="8.5" fill={Q_MUTED}>B (鉛直上)</text>
          {/* Angle θ */}
          <path d="M 108 110 A 20 20 0 0 0 105.5 101" fill="none" stroke={Q_MUTED} strokeWidth="0.95" />
          <text x="114" y="105" fontSize="8" fill={Q_MUTED}>θ</text>
        </g>
      );

    // ── EM-20: Terminal velocity ─────────────────────────────────────
    case "em20v1":
      return (
        <g>
          <line x1="60" y1="36" x2="220" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="60" y1="98" x2="220" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="60" y1="36" x2="60" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={60} y={67} w={9} h={26} />
          <line x1="60" y1="80" x2="60" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="48" y="70" fontSize="8.6" fill={Q_INK} textAnchor="end">R</text>
          <BGrid x1={90} y1={50} x2={206} y2={84} cols={5} rows={2} dot={false} />
          <line x1="152" y1="32" x2="152" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="152" y="25" fontSize="8" fill={Q_MUTED} textAnchor="middle">m, r</text>
          <QArrow x1={155} y1={67} x2={188} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="174" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x="218" y="50" fontSize="8.4" fill={Q_MUTED}>B</text>
          <DimLine x1={226} y1={37} x2={226} y2={97} />
          <text x="232" y="70" fontSize="8.4" fill={Q_MUTED}>l</text>
        </g>
      );

    case "em20v2":
      return (
        <g>
          {/* Vertical rails */}
          <line x1="88" y1="28" x2="88" y2="112" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="172" y1="28" x2="172" y2="112" stroke={Q_INK} strokeWidth="1.5" />
          {/* Top resistor R */}
          <line x1="88" y1="28" x2="117" y2="28" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={130} y={28} w={26} h={9} />
          <line x1="143" y1="28" x2="172" y2="28" stroke={Q_INK} strokeWidth="1.3" />
          <text x="130" y="19" fontSize="8.6" fill={Q_INK} textAnchor="middle">R</text>
          <BGrid x1={108} y1={48} x2={152} y2={96} cols={2} rows={2} dot={false} />
          <text x="184" y="46" fontSize="8.4" fill={Q_MUTED}>B</text>
          {/* Falling rod */}
          <line x1="84" y1="70" x2="176" y2="70" stroke={Q_ACCENT} strokeWidth="3.2" />
          <QArrow x1={130} y1={73} x2={130} y2={98} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x="139" y="91" fontSize="8" fill={Q_ACCENT}>落下</text>
          <text x="76" y="73" fontSize="8" fill={Q_MUTED} textAnchor="end">m</text>
          <DimLine x1={89} y1={115} x2={171} y2={115} />
          <text x="130" y="125" fontSize="8" fill={Q_MUTED} textAnchor="middle">l</text>
        </g>
      );

    case "em20v3":
      return (
        <g>
          <line x1="56" y1="36" x2="206" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="56" y1="98" x2="206" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left resistor R₁ */}
          <line x1="56" y1="36" x2="56" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={56} y={67} w={9} h={26} />
          <line x1="56" y1="80" x2="56" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="45" y="70" fontSize="8.4" fill={Q_INK} textAnchor="end">
            R<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          {/* Right resistor R₂ */}
          <line x1="206" y1="36" x2="206" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={206} y={67} w={9} h={26} />
          <line x1="206" y1="80" x2="206" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="217" y="70" fontSize="8.4" fill={Q_INK}>
            R<tspan baselineShift="sub" fontSize="70%">2</tspan>
          </text>
          <BGrid x1={80} y1={52} x2={184} y2={84} cols={5} rows={2} dot={false} />
          <line x1="119" y1="32" x2="119" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <QArrow x1={122} y1={67} x2={155} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="141" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x="192" y="29" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
          <text x="128" y="114" fontSize="8" fill={Q_MUTED} textAnchor="middle">幅 l</text>
        </g>
      );

    // ── EM-21: Rail + capacitor circuits ─────────────────────────────
    case "em21v1":
      return (
        <g>
          {/* Top rail split around R (x=87..113) */}
          <line x1="56" y1="36" x2="87" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <QResistorH x={100} y={36} w={26} h={9} />
          <line x1="113" y1="36" x2="218" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="56" y1="98" x2="218" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left uncharged C */}
          <line x1="56" y1="36" x2="56" y2="63.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={56} y={67} w={12} />
          <line x1="56" y1="70.5" x2="56" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="38" y="70" fontSize="8.6" fill={Q_INK} textAnchor="end">C</text>
          <text x="100" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">R</text>
          <BGrid x1={88} y1={52} x2={204} y2={84} cols={5} rows={2} dot={false} />
          <line x1="158" y1="32" x2="158" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <QArrow x1={161} y1={67} x2={192} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="178" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">
            v<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="218" y="50" fontSize="8.2" fill={Q_MUTED}>B</text>
        </g>
      );

    case "em21v2":
      return (
        <g>
          {/* Top rail split cleanly around open switch S (74..98) and R (114..138) */}
          <line x1="54" y1="36" x2="74" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <QSwitch x1={74} y={36} x2={98} closed={false} />
          <line x1="98" y1="36" x2="114" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <QResistorH x={126} y={36} w={24} h={9} />
          <line x1="138" y1="36" x2="218" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="54" y1="98" x2="218" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left charged C (+ on top/P rail!) */}
          <line x1="54" y1="36" x2="54" y2="63.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={54} y={67} w={12} />
          <line x1="54" y1="70.5" x2="54" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="38" y="59" fontSize="8.6" fill={Q_INK} textAnchor="end">+</text>
          <text x="38" y="80" fontSize="8.6" fill={Q_INK} textAnchor="end">−</text>
          <text x="30" y="70" fontSize="8" fill={Q_MUTED} textAnchor="end">
            C,V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="86" y="24" fontSize="8.2" fill={Q_INK} textAnchor="middle">S</text>
          <text x="126" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">R</text>
          <BGrid x1={88} y1={52} x2={204} y2={84} cols={5} rows={2} dot={false} />
          <line x1="168" y1="32" x2="168" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="168" y="25" fontSize="8" fill={Q_MUTED} textAnchor="middle">静止</text>
          <text x="218" y="50" fontSize="8.2" fill={Q_MUTED}>B</text>
        </g>
      );

    case "em21v3":
      return (
        <g>
          <line x1="60" y1="36" x2="218" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="60" y1="98" x2="218" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          {/* Left uncharged C only (no R) */}
          <line x1="60" y1="36" x2="60" y2="63.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={60} y={67} w={13} />
          <line x1="60" y1="70.5" x2="60" y2="98" stroke={Q_INK} strokeWidth="1.3" />
          <text x="41" y="70" fontSize="8.6" fill={Q_INK} textAnchor="end">C</text>
          <BGrid x1={88} y1={52} x2={204} y2={84} cols={5} rows={2} dot={false} />
          <line x1="132" y1="32" x2="132" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <QArrow x1={135} y1={67} x2={168} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="152" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">F</text>
          <text x="218" y="50" fontSize="8.2" fill={Q_MUTED}>B</text>
          <text x="130" y="116" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">抵抗 0</text>
        </g>
      );

    // ── EM-22: Two conducting rods ───────────────────────────────────
    case "em22v1":
      return (
        <g>
          <line x1="40" y1="36" x2="220" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="40" y1="98" x2="220" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          <BGrid x1={58} y1={52} x2={202} y2={84} cols={6} rows={2} dot={false} />
          {/* Rod A (left, moving right v₀) */}
          <line x1="94" y1="32" x2="94" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="94" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">A (m)</text>
          <QArrow x1={97} y1={67} x2={128} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="114" y="60" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">
            v<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          {/* Rod B (right, at rest) */}
          <line x1="168" y1="32" x2="168" y2="102" stroke={Q_INK} strokeWidth="3.2" />
          <text x="168" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">B (2m)</text>
          <text x="168" y="113" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">静止</text>
          <text x="220" y="28" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em22v2":
      return (
        <g>
          <line x1="40" y1="36" x2="220" y2="36" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="40" y1="98" x2="220" y2="98" stroke={Q_INK} strokeWidth="1.5" />
          <BGrid x1={58} y1={52} x2={202} y2={84} cols={5} rows={2} dot={false} />
          {/* Rod A moving right v₀ */}
          <line x1="88" y1="32" x2="88" y2="102" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="88" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">A (m)</text>
          <QArrow x1={91} y1={67} x2={120} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="106" y="60" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            v<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          {/* Rod B moving left v₀ */}
          <line x1="172" y1="32" x2="172" y2="102" stroke={Q_INK} strokeWidth="3.2" />
          <text x="172" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">B (3m)</text>
          <QArrow x1={169} y1={67} x2={140} y2={67} color={Q_ACCENT} width={1.5} head={5} />
          <text x="154" y="60" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            v<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="220" y="28" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em22v3":
      return (
        <g>
          {/* Stepped rails: left width 2l (y=30..114), right width l (y=51..93) */}
          <polyline points="36,30 130,30 130,51 226,51" fill="none" stroke={Q_INK} strokeWidth="1.5" />
          <polyline points="36,114 130,114 130,93 226,93" fill="none" stroke={Q_INK} strokeWidth="1.5" />
          <BGrid x1={58} y1={44} x2={110} y2={100} cols={2} rows={3} dot={false} />
          <BGrid x1={146} y1={63} x2={210} y2={81} cols={3} rows={2} dot={false} />
          {/* Rod B on left (2l), at rest */}
          <line x1="84" y1="26" x2="84" y2="118" stroke={Q_INK} strokeWidth="3.2" />
          <text x="84" y="21" fontSize="8.2" fill={Q_INK} textAnchor="middle">B (m, 2l)</text>
          {/* Rod A on right (l), moving right v₀ */}
          <line x1="170" y1="47" x2="170" y2="97" stroke={Q_ACCENT} strokeWidth="3.2" />
          <text x="170" y="42" fontSize="8.2" fill={Q_INK} textAnchor="middle">A (m, l)</text>
          <QArrow x1={173} y1={72} x2={202} y2={72} color={Q_ACCENT} width={1.5} head={5} />
          <text x="188" y="65" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">
            v<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="226" y="43" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    // ── EM-23: Coil passing through B strip (NO current spoiler!) ────
    case "em23v1":
      return (
        <g>
          <rect x="98" y="20" width="94" height="92" fill={Q_FILL} stroke="none" />
          <line x1="98" y1="18" x2="98" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="192" y1="18" x2="192" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <BGrid x1={116} y1={34} x2={174} y2={98} cols={3} rows={3} dot={false} />
          {/* Square coil a < L entering */}
          <rect x="50" y="46" width="44" height="44" fill="none" stroke={Q_ACCENT} strokeWidth="1.8" />
          <QArrow x1={72} y1={68} x2={108} y2={68} color={Q_ACCENT} width={1.5} head={5} />
          <text x="72" y="61" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">v</text>
          <text x="72" y="101" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">a</text>
          <DimLine x1={99} y1={117} x2={191} y2={117} />
          <text x="145" y="127" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">L (&gt; a)</text>
          <text x="184" y="30" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em23v2":
      return (
        <g>
          <rect x="116" y="20" width="54" height="92" fill={Q_FILL} stroke="none" />
          <line x1="116" y1="18" x2="116" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="170" y1="18" x2="170" y2="116" stroke={Q_INK} strokeWidth="1.2" />
          <BGrid x1={130} y1={34} x2={156} y2={98} cols={2} rows={3} dot={true} />
          {/* Rectangular coil a > L entering */}
          <rect x="36" y="46" width="76" height="40" fill="none" stroke={Q_ACCENT} strokeWidth="1.8" />
          <QArrow x1={74} y1={66} x2={106} y2={66} color={Q_ACCENT} width={1.5} head={5} />
          <text x="74" y="59" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">v</text>
          <text x="74" y="97" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">a (&gt; L)</text>
          <text x="29" y="69" fontSize="8.2" fill={Q_MUTED} textAnchor="end">b</text>
          <DimLine x1={117} y1={117} x2={169} y2={117} />
          <text x="143" y="127" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">L</text>
          <text x="164" y="30" fontSize="8.2" fill={Q_MUTED} textAnchor="end">B</text>
        </g>
      );

    case "em23v3":
      return (
        <g>
          {/* Horizontal B region height L */}
          <rect x="56" y="54" width="148" height="58" fill={Q_FILL} stroke="none" />
          <line x1="56" y1="54" x2="204" y2="54" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="56" y1="112" x2="204" y2="112" stroke={Q_INK} strokeWidth="1.2" />
          <BGrid x1={74} y1={68} x2={186} y2={98} cols={5} rows={2} dot={false} />
          {/* Square coil side a right above B region */}
          <rect x="112" y="20" width="36" height="34" fill="none" stroke={Q_ACCENT} strokeWidth="1.8" />
          <text x="130" y="16" fontSize="8" fill={Q_MUTED} textAnchor="middle">a (質量m, 抵抗R)</text>
          <QArrow x1={130} y1={32} x2={130} y2={49} color={Q_ACCENT} width={1.3} head={4.5} />
          <DimLine x1={214} y1={55} x2={214} y2={111} />
          <text x="220" y="86" fontSize="8.2" fill={Q_MUTED}>L (&gt;a)</text>
          <text x="64" y="68" fontSize="8.2" fill={Q_MUTED}>B</text>
        </g>
      );

    // ── EM-24: RL transient circuits ─────────────────────────────────
    case "em24v1":
    case "em24v2": {
      const isV2 = variant === "em24v2";
      return (
        <g>
          {/* Left battery E + switch S */}
          <line x1="48" y1="26" x2="48" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="73" x2="48" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={48} y={70} plusTop={true} />
          <text x="36" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          <line x1="48" y1="26" x2="72" y2="26" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={72} y={26} x2={98} closed={isV2} />
          <text x="85" y="18" fontSize="8.2" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="98" y1="26" x2="206" y2="26" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="112" x2="206" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          {isV2 && (
            <g>
              <circle cx="134" cy="26" r="2.4" fill={Q_INK} />
              <text x="134" y="18" fontSize="8.5" fill={Q_INK} textAnchor="middle">A</text>
              <circle cx="134" cy="112" r="2.4" fill={Q_INK} />
              <text x="134" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">B</text>
            </g>
          )}
          {/* Left parallel branch */}
          <line x1="134" y1="26" x2="134" y2={isV2 ? 36 : 56} stroke={Q_INK} strokeWidth="1.3" />
          {isV2 ? (
            <g>
              <QInductorV x={134} y={51} h={30} />
              <line x1="134" y1="66" x2="134" y2="76" stroke={Q_INK} strokeWidth="1.3" />
              <QResistorV x={134} y={88} w={9} h={24} />
              <line x1="134" y1="100" x2="134" y2="112" stroke={Q_INK} strokeWidth="1.3" />
              <text x="123" y="54" fontSize="8.2" fill={Q_INK} textAnchor="end">L</text>
              <text x="123" y="91" fontSize="8.2" fill={Q_INK} textAnchor="end">
                R<tspan baselineShift="sub" fontSize="70%">1</tspan>
              </text>
            </g>
          ) : (
            <g>
              <QResistorV x={134} y={69} w={9} h={26} />
              <line x1="134" y1="82" x2="134" y2="112" stroke={Q_INK} strokeWidth="1.3" />
              <text x="123" y="72" fontSize="8.2" fill={Q_INK} textAnchor="end">
                R<tspan baselineShift="sub" fontSize="70%">1</tspan>
              </text>
            </g>
          )}
          {/* Right parallel branch */}
          <line x1="206" y1="26" x2="206" y2={isV2 ? 56 : 36} stroke={Q_INK} strokeWidth="1.3" />
          {isV2 ? (
            <g>
              <QResistorV x={206} y={69} w={9} h={26} />
              <line x1="206" y1="82" x2="206" y2="112" stroke={Q_INK} strokeWidth="1.3" />
              <text x="217" y="72" fontSize="8.2" fill={Q_INK}>
                R<tspan baselineShift="sub" fontSize="70%">2</tspan>
              </text>
            </g>
          ) : (
            <g>
              <QInductorV x={206} y={51} h={30} />
              <line x1="206" y1="66" x2="206" y2="76" stroke={Q_INK} strokeWidth="1.3" />
              <QResistorV x={206} y={88} w={9} h={24} />
              <line x1="206" y1="100" x2="206" y2="112" stroke={Q_INK} strokeWidth="1.3" />
              <text x="217" y="54" fontSize="8.2" fill={Q_INK}>L</text>
              <text x="217" y="91" fontSize="8.2" fill={Q_INK}>
                R<tspan baselineShift="sub" fontSize="70%">2</tspan>
              </text>
            </g>
          )}
        </g>
      );
    }

    case "em24v3":
      return (
        <g>
          {/* E + S + R₂ in series + parallel (L || R₁) */}
          <line x1="44" y1="30" x2="44" y2="67" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="44" y1="73" x2="44" y2="108" stroke={Q_INK} strokeWidth="1.3" />
          <QBatteryV x={44} y={70} plusTop={true} />
          <text x="33" y="73" fontSize="8.6" fill={Q_INK} textAnchor="end">E</text>
          <line x1="44" y1="30" x2="64" y2="30" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={64} y={30} x2={88} closed={false} />
          <text x="76" y="19" fontSize="8.2" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="88" y1="30" x2="103" y2="30" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={116} y={30} w={26} h={9} />
          <text x="116" y="19" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            R<tspan baselineShift="sub" fontSize="70%">2</tspan>
          </text>
          <line x1="129" y1="30" x2="210" y2="30" stroke={Q_INK} strokeWidth="1.3" />
          {/* Parallel L and R₁ */}
          <line x1="158" y1="30" x2="158" y2="54" stroke={Q_INK} strokeWidth="1.3" />
          <QInductorV x={158} y={69} h={30} />
          <line x1="158" y1="84" x2="158" y2="108" stroke={Q_INK} strokeWidth="1.3" />
          <text x="148" y="72" fontSize="8.4" fill={Q_INK} textAnchor="end">L</text>
          <line x1="210" y1="30" x2="210" y2="56" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={210} y={69} w={9} h={26} />
          <line x1="210" y1="82" x2="210" y2="108" stroke={Q_INK} strokeWidth="1.3" />
          <text x="220" y="72" fontSize="8.4" fill={Q_INK}>
            R<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <line x1="44" y1="108" x2="210" y2="108" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-25: RLC series AC (NO phasors!) ───────────────────────────
    case "em25":
      return (
        <g>
          {/* Left AC source */}
          <line x1="48" y1="40" x2="48" y2="60.5" stroke={Q_INK} strokeWidth="1.3" />
          <QACSource x={48} y={70} r={9.5} />
          <line x1="48" y1="79.5" x2="48" y2="100" stroke={Q_INK} strokeWidth="1.3" />
          <text x="33" y="73" fontSize="8.4" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">e</tspan>
          </text>
          {/* Top wire: R, L, C in series */}
          <line x1="48" y1="40" x2="73" y2="40" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={86} y={40} w={26} h={9} />
          <text x="86" y="28" fontSize="8.5" fill={Q_INK} textAnchor="middle">R</text>
          <line x1="99" y1="40" x2="122" y2="40" stroke={Q_INK} strokeWidth="1.3" />
          <QInductorH x={137} y={40} w={30} />
          <text x="137" y="28" fontSize="8.5" fill={Q_INK} textAnchor="middle">L</text>
          <line x1="152" y1="40" x2="178.5" y2="40" stroke={Q_INK} strokeWidth="1.3" />
          <QCapH x={182} y={40} h={10} />
          <text x="182" y="25" fontSize="8.5" fill={Q_INK} textAnchor="middle">C</text>
          <line x1="185.5" y1="40" x2="214" y2="40" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="214" y1="40" x2="214" y2="100" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="100" x2="214" y2="100" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-26: RLC parallel AC (NO phasors!) ─────────────────────────
    case "em26":
      return (
        <g>
          <line x1="48" y1="30" x2="48" y2="60.5" stroke={Q_INK} strokeWidth="1.3" />
          <QACSource x={48} y={70} r={9.5} />
          <line x1="48" y1="79.5" x2="48" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <text x="33" y="73" fontSize="8.4" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">e</tspan>
          </text>
          <line x1="48" y1="30" x2="210" y2="30" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="110" x2="210" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          {/* R branch */}
          <line x1="104" y1="30" x2="104" y2="57" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={104} y={70} w={9} h={26} />
          <line x1="104" y1="83" x2="104" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <text x="94" y="73" fontSize="8.5" fill={Q_INK} textAnchor="end">R</text>
          {/* L branch */}
          <line x1="158" y1="30" x2="158" y2="55" stroke={Q_INK} strokeWidth="1.3" />
          <QInductorV x={158} y={70} h={30} />
          <line x1="158" y1="85" x2="158" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <text x="148" y="73" fontSize="8.5" fill={Q_INK} textAnchor="end">L</text>
          {/* C branch */}
          <line x1="210" y1="30" x2="210" y2="66.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={210} y={70} w={12} />
          <line x1="210" y1="73.5" x2="210" y2="110" stroke={Q_INK} strokeWidth="1.3" />
          <text x="228" y="73" fontSize="8.5" fill={Q_INK}>C</text>
        </g>
      );

    // ── EM-27: LC oscillation circuit ────────────────────────────────
    case "em27":
      return (
        <g>
          {/* Left charged C (Q₀) */}
          <line x1="72" y1="38" x2="72" y2="66.5" stroke={Q_INK} strokeWidth="1.3" />
          <QCapV x={72} y={70} w={15} />
          <line x1="72" y1="73.5" x2="72" y2="102" stroke={Q_INK} strokeWidth="1.3" />
          <text x="51" y="61" fontSize="8.4" fill={Q_INK} textAnchor="end">
            +Q<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="51" y="83" fontSize="8.4" fill={Q_INK} textAnchor="end">
            −Q<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="72" y="116" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">C</text>
          {/* Top wire with switch S */}
          <line x1="72" y1="38" x2="116" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          <QSwitch x1={116} y={38} x2={144} closed={false} />
          <text x="130" y="25" fontSize="8.4" fill={Q_INK} textAnchor="middle">S</text>
          <line x1="144" y1="38" x2="188" y2="38" stroke={Q_INK} strokeWidth="1.3" />
          {/* Right ideal inductor L */}
          <line x1="188" y1="38" x2="188" y2="55" stroke={Q_INK} strokeWidth="1.3" />
          <QInductorV x={188} y={70} h={30} />
          <line x1="188" y1="85" x2="188" y2="102" stroke={Q_INK} strokeWidth="1.3" />
          <text x="202" y="73" fontSize="8.6" fill={Q_INK}>L</text>
          <line x1="72" y1="102" x2="188" y2="102" stroke={Q_INK} strokeWidth="1.3" />
        </g>
      );

    // ── EM-28: Ideal transformer & power transmission ────────────────
    case "em28v1":
    case "em28v2": {
      return (
        <g>
          {/* Primary AC source */}
          <line x1="42" y1="52" x2="42" y2="61" stroke={Q_INK} strokeWidth="1.3" />
          <QACSource x={42} y={70} r={9} />
          <line x1="42" y1="79" x2="42" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <text x="30" y="73" fontSize="8.2" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <line x1="42" y1="52" x2="86" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="42" y1="88" x2="86" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <TransformerCore cx={104} cy={70} n1Label="1" n2Label="2" />
          {/* Transmission line with total resistance r */}
          <line x1="122" y1="50" x2="159" y2="50" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorH x={172} y={50} w={26} h={8} />
          <text x="172" y="40" fontSize="8.2" fill={Q_INK} textAnchor="middle">送電線 r</text>
          <line x1="185" y1="50" x2="218" y2="50" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="122" y1="88" x2="218" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          {/* Load box */}
          <line x1="218" y1="50" x2="218" y2="58" stroke={Q_INK} strokeWidth="1.3" />
          <rect x="211" y="58" width="14" height="20" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          <line x1="218" y1="78" x2="218" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <text x="218" y="101" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">需要地</text>
          {variant === "em28v1" && (
            <text x="104" y="116" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
              N<tspan baselineShift="sub" fontSize="70%">1</tspan>:N<tspan baselineShift="sub" fontSize="70%">2</tspan>=1:10
            </text>
          )}
        </g>
      );
    }

    case "em28v3":
      return (
        <g>
          <line x1="48" y1="52" x2="48" y2="61" stroke={Q_INK} strokeWidth="1.3" />
          <QACSource x={48} y={70} r={9} />
          <line x1="48" y1="79" x2="48" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <text x="34" y="73" fontSize="8.2" fill={Q_INK} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">1</tspan>
          </text>
          <line x1="48" y1="52" x2="96" y2="52" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="48" y1="88" x2="96" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <TransformerCore cx={114} cy={70} n1Label="1" n2Label="2" />
          {/* Secondary connected to load R₂ */}
          <line x1="132" y1="50" x2="200" y2="50" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="132" y1="88" x2="200" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="200" y1="50" x2="200" y2="56" stroke={Q_INK} strokeWidth="1.3" />
          <QResistorV x={200} y={68} w={9} h={24} />
          <line x1="200" y1="80" x2="200" y2="88" stroke={Q_INK} strokeWidth="1.3" />
          <text x="212" y="71" fontSize="8.4" fill={Q_INK}>
            R<tspan baselineShift="sub" fontSize="70%">2</tspan>
          </text>
          <text x="114" y="116" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            N<tspan baselineShift="sub" fontSize="70%">1</tspan>:N<tspan baselineShift="sub" fontSize="70%">2</tspan>=1:4
          </text>
        </g>
      );

    // ── AT-01: Photoelectric effect graphs (NO slope/intercept spoiler!)
    case "at01v1":
      return (
        <g>
          {/* Axes: ν horizontal, K_max vertical (showing below zero slightly) */}
          <QArrow x1={46} y1={76} x2={232} y2={76} color={Q_GUIDE} width={1.1} head={4.8} />
          <QArrow x1={56} y1={122} x2={56} y2={16} color={Q_GUIDE} width={1.1} head={4.8} />
          <text x="232" y="87" fontSize="8.5" fill={Q_MUTED} textAnchor="end">ν</text>
          <text x="50" y="21" fontSize="8.5" fill={Q_MUTED} textAnchor="end">
            K<tspan baselineShift="sub" fontSize="70%">max</tspan>
          </text>
          <text x="50" y="86" fontSize="7.6" fill={Q_MUTED} textAnchor="end">0</text>
          {/* Parallel lines A (ν₀A smaller) and B (ν₀B larger), dashed below 0 */}
          <line x1="56" y1="96" x2="96" y2="76" stroke={Q_GUIDE} strokeWidth="1.0" strokeDasharray="3,2.5" />
          <line x1="96" y1="76" x2="188" y2="30" stroke={Q_ACCENT} strokeWidth="1.6" />
          <text x="193" y="33" fontSize="8.5" fill={Q_ACCENT}>A</text>
          <line x1="56" y1="116" x2="136" y2="76" stroke={Q_GUIDE} strokeWidth="1.0" strokeDasharray="3,2.5" />
          <line x1="136" y1="76" x2="216" y2="36" stroke={Q_INK} strokeWidth="1.6" />
          <text x="221" y="39" fontSize="8.5" fill={Q_INK}>B</text>
          {/* Intercept dots ν₀A, ν₀B */}
          <circle cx="96" cy="76" r="2" fill={Q_ACCENT} />
          <text x="96" y="88" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            ν<tspan baselineShift="sub" fontSize="70%">0A</tspan>
          </text>
          <circle cx="136" cy="76" r="2" fill={Q_INK} />
          <text x="136" y="88" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            ν<tspan baselineShift="sub" fontSize="70%">0B</tspan>
          </text>
        </g>
      );

    case "at01v2":
      return (
        <g>
          <QArrow x1={46} y1={80} x2={228} y2={80} color={Q_GUIDE} width={1.1} head={4.8} />
          <QArrow x1={56} y1={122} x2={56} y2={16} color={Q_GUIDE} width={1.1} head={4.8} />
          <text x="228" y="91" fontSize="8.5" fill={Q_MUTED} textAnchor="end">ν</text>
          <text x="50" y="21" fontSize="8.5" fill={Q_MUTED} textAnchor="end">
            V<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
          <text x="50" y="90" fontSize="7.6" fill={Q_MUTED} textAnchor="end">0</text>
          <line x1="56" y1="108" x2="112" y2="80" stroke={Q_GUIDE} strokeWidth="1.0" strokeDasharray="3,2.5" />
          <line x1="112" y1="80" x2="206" y2="33" stroke={Q_ACCENT} strokeWidth="1.6" />
          <circle cx="112" cy="80" r="2.2" fill={Q_ACCENT} />
          <text x="112" y="93" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            ν<tspan baselineShift="sub" fontSize="70%">0</tspan>
          </text>
        </g>
      );

    // ── AT-03: Compton scattering ────────────────────────────────────
    case "at03v1":
      return (
        <g>
          <line x1="128" y1="74" x2="216" y2="74" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          {/* Target electron at (128, 74) */}
          <circle cx="128" cy="74" r="5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          {/* Incident photon λ (+x) */}
          <QArrow x1={48} y1={74} x2={122} y2={74} color={Q_ACCENT} width={1.5} head={5} />
          <text x="80" y="66" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">光子 λ</text>
          {/* Scattered photon λ' (+y, 90°) */}
          <QArrow x1={128} y1={68} x2={128} y2={20} color={Q_ACCENT} width={1.5} head={5} />
          <text x="136" y="34" fontSize="8.5" fill={Q_ACCENT}>λ′</text>
          {/* Recoiling electron angle φ */}
          <QArrow x1={132} y1={77} x2={188} y2={112} color={Q_INK} width={1.4} head={4.8} />
          <path d="M 150 74 A 22 22 0 0 1 146.6 85.8" fill="none" stroke={Q_MUTED} strokeWidth="1.0" />
          <text x="155" y="86" fontSize="8.2" fill={Q_MUTED}>φ</text>
          <text x="192" y="114" fontSize="8.2" fill={Q_INK}>電子 (v)</text>
        </g>
      );

    case "at03v2":
      return (
        <g>
          {/* Target electron */}
          <circle cx="130" cy="68" r="5.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          {/* Incident photon λ (+x, slightly above centerline for clarity) */}
          <QArrow x1={42} y1={60} x2={122} y2={60} color={Q_ACCENT} width={1.5} head={5} />
          <text x="76" y="51" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">入射光子 λ</text>
          {/* Backscattered photon λ' (-x, slightly below) */}
          <QArrow x1={122} y1={76} x2={42} y2={76} color={Q_ACCENT} width={1.4} head={5} dash="4,2" />
          <text x="76" y="91" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">散乱光子 λ′ (180°)</text>
          {/* Recoiling electron (+x) */}
          <QArrow x1={137} y1={68} x2={206} y2={68} color={Q_INK} width={1.4} head={5} />
          <text x="186" y="58" fontSize="8.4" fill={Q_INK} textAnchor="middle">電子 (v)</text>
        </g>
      );

    case "at03v3":
      return (
        <g>
          <line x1="128" y1="78" x2="220" y2="78" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <circle cx="128" cy="78" r="5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.2" />
          {/* Incident photon λ */}
          <QArrow x1={48} y1={78} x2={122} y2={78} color={Q_ACCENT} width={1.5} head={5} />
          <text x="80" y="70" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">光子 λ</text>
          {/* Scattered photon at 60° above +x */}
          <QArrow x1={131} y1={73} x2={162} y2={20} color={Q_ACCENT} width={1.5} head={5} />
          <path d="M 148 78 A 20 20 0 0 0 138 60.7" fill="none" stroke={Q_MUTED} strokeWidth="1.0" />
          <text x="150" y="66" fontSize="8" fill={Q_MUTED}>60°</text>
          <text x="169" y="29" fontSize="8.5" fill={Q_ACCENT}>λ′</text>
          {/* Recoiling electron below +x */}
          <QArrow x1={132} y1={81} x2={188} y2={112} color={Q_INK} width={1.4} head={4.8} />
          <path d="M 150 78 A 22 22 0 0 1 147.2 88.8" fill="none" stroke={Q_MUTED} strokeWidth="1.0" />
          <text x="155" y="90" fontSize="8" fill={Q_MUTED}>φ</text>
          <text x="192" y="114" fontSize="8.2" fill={Q_INK}>電子 (v)</text>
        </g>
      );

    // ── AT-05: Bohr circular orbit (NO standing wave!) ───────────────
    case "at05":
      return (
        <g>
          {/* Circular orbit */}
          <circle cx="130" cy="70" r="40" fill="none" stroke={Q_GUIDE} strokeWidth="1.2" strokeDasharray="4,2.5" />
          {/* Nucleus +e */}
          <circle cx="130" cy="70" r="8.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x="130" y="73" fontSize="8.6" fill={Q_INK} textAnchor="middle" fontWeight="600">+e</text>
          {/* Radius rₙ */}
          <line x1="138" y1="67" x2="167" y2="54" stroke={Q_INK} strokeWidth="1.1" />
          <text x="150" y="54" fontSize="8.2" fill={Q_INK}>
            r<tspan baselineShift="sub" fontSize="70%">n</tspan>
          </text>
          {/* Orbiting electron -e at top + tangential velocity vₙ */}
          <circle cx="130" cy="30" r="5" fill="#FFFFFF" stroke={Q_ACCENT} strokeWidth="1.35" />
          <text x="130" y="19" fontSize="8.2" fill={Q_ACCENT} textAnchor="middle">−e (m)</text>
          <QArrow x1={135} y1={30} x2={174} y2={30} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x="179" y="33" fontSize="8.4" fill={Q_ACCENT}>
            v<tspan baselineShift="sub" fontSize="70%">n</tspan>
          </text>
        </g>
      );

    // ── AT-06: Hydrogen energy levels (NO series answer labels!) ─────
    case "at06":
      // Schematic spacing preserving relative gap order: (∞-4)=12 > (4-3)=10, (3-2)=22, (2-1)=48
      return (
        <g>
          <QArrow x1={56} y1={122} x2={56} y2={14} color={Q_GUIDE} width={1.1} head={4.5} />
          <text x="50" y="20" fontSize="8.2" fill={Q_MUTED} textAnchor="end">E</text>
          <text x="50" y="30" fontSize="6.6" fill={Q_MUTED} textAnchor="end">（模式図）</text>
          {/* n=∞ (0 eV) */}
          <line x1="68" y1="20" x2="196" y2="20" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3,2.5" />
          <text x="204" y="23" fontSize="7.8" fill={Q_MUTED}>n=∞ (0)</text>
          {/* n=4 (-0.85 eV) */}
          <line x1="68" y1="32" x2="196" y2="32" stroke={Q_INK} strokeWidth="1.2" />
          <text x="204" y="35" fontSize="7.8" fill={Q_INK}>n=4</text>
          {/* n=3 (-1.51 eV) */}
          <line x1="68" y1="42" x2="196" y2="42" stroke={Q_INK} strokeWidth="1.2" />
          <text x="204" y="45" fontSize="7.8" fill={Q_INK}>n=3</text>
          {/* n=2 (-3.40 eV) */}
          <line x1="68" y1="64" x2="196" y2="64" stroke={Q_INK} strokeWidth="1.3" />
          <text x="204" y="67" fontSize="7.8" fill={Q_INK}>n=2</text>
          {/* n=1 (-13.6 eV) */}
          <line x1="68" y1="112" x2="196" y2="112" stroke={Q_INK} strokeWidth="1.6" />
          <text x="204" y="115" fontSize="8" fill={Q_INK}>n=1</text>
        </g>
      );

    default:
      return null;
  }
}

import React from "react";
import {
  Q_ACCENT,
  Q_FILL,
  Q_GUIDE,
  Q_INK,
  Q_MUTED,
  Q_PAPER,
  QArrow,
  QAxes,
  QHatchWall,
  QSpring,
  type QuestionDiagramSpec,
} from "./shared";

export const THERMO_WAVE_Q_MAP: Record<string, QuestionDiagramSpec> = {
  // Thermodynamics (19 entries / 10 patterns)
  "TH-01": {
    group: "thermoWave",
    variant: "th01",
    alt: "一辺Lの立方体容器内の気体分子がx方向に速さvxで壁に向かう問題図",
  },
  "TH-03.v1": {
    group: "thermoWave",
    variant: "th03v1",
    alt: "P-V図上の初期状態A(V0, P0)と膨張先の体積2V0を示す縦破線",
  },
  "TH-03.v2": {
    group: "thermoWave",
    variant: "th03v2",
    alt: "P-V図上の初期状態A(V0, P0)と圧縮先の体積V0/2を示す縦破線",
  },
  "TH-04.v1": {
    group: "thermoWave",
    variant: "th04v1",
    alt: "P-V図上の長方形サイクルA→B→C→D→A（V0〜2V0、P0〜2P0）",
  },
  "TH-04.v2": {
    group: "thermoWave",
    variant: "th04v2",
    alt: "P-V図上の長方形サイクルA→B→C→D→A（V0〜3V0、P0〜2P0）",
  },
  "TH-04.v3": {
    group: "thermoWave",
    variant: "th04v3",
    alt: "P-V図上の直角三角形サイクルA→B→C→A",
  },
  "TH-05.v1": {
    group: "thermoWave",
    variant: "th05v1",
    alt: "口を上向きに置いた円筒容器と質量Mの可動ピストン、大気圧P0の問題図",
  },
  "TH-05.v2": {
    group: "thermoWave",
    variant: "th05v2",
    alt: "口を下向きに固定した円筒容器と質量Mの可動ピストン、大気圧P0の問題図",
  },
  "TH-05.v3": {
    group: "thermoWave",
    variant: "th05v3",
    alt: "口を上向きに置いた円筒容器と質量Mの可動ピストンによる加熱膨張の問題図",
  },
  "TH-06": {
    group: "thermoWave",
    variant: "th06",
    alt: "水平断熱シリンダー内のばね定数kのばね付きピストンとヒーターの問題図",
  },
  "TH-07": {
    group: "thermoWave",
    variant: "th07",
    alt: "閉じたコック付き細管でつながれた2つの断熱剛体容器AとBの問題図",
  },
  "TH-08": {
    group: "thermoWave",
    variant: "th08",
    alt: "熱を通す可動ピストンでA室とB室に仕切られた断熱シリンダーの問題図",
  },
  "TH-09": {
    group: "thermoWave",
    variant: "th09",
    alt: "断熱可動ピストンでA室とB室に仕切られ、A室にヒーターがある断熱シリンダー",
  },
  "TH-10.v1": {
    group: "thermoWave",
    variant: "th10v1",
    alt: "P-V図上の点A(V0, 4P0)から点B(4V0, P0)への直線変化",
  },
  "TH-10.v2": {
    group: "thermoWave",
    variant: "th10v2",
    alt: "P-V図上の点A(V0, 5P0)から点B(3V0, P0)への直線変化",
  },
  "TH-10.v3": {
    group: "thermoWave",
    variant: "th10v3",
    alt: "P-V図上の点A(V0, 2P0)から点B(5V0, P0)への直線変化",
  },
  "TH-14.v1": {
    group: "thermoWave",
    variant: "th14v1",
    alt: "水銀柱hで気体を封入したガラス管の上向き配置と下向き配置の比較図",
  },
  "TH-14.v2": {
    group: "thermoWave",
    variant: "th14v2",
    alt: "水銀柱hで空気を封入したガラス管の水平配置と水平から30°傾けた上向き配置",
  },
  "TH-14.v3": {
    group: "thermoWave",
    variant: "th14v3",
    alt: "液柱hで気体を封入したガラス管の鉛直上向き配置と水平配置の比較図",
  },

  // Wave (32 entries / 13 patterns)
  "WA-01.v1": {
    group: "thermoWave",
    variant: "wa01v1",
    alt: "時刻t=0に+x向きへ進む正弦波のy-xグラフ（山がx=0.50m）",
  },
  "WA-01.v2": {
    group: "thermoWave",
    variant: "wa01v2",
    alt: "時刻t=0に-x向きへ進む正弦波のy-xグラフ（山がx=1.0m）",
  },
  "WA-01.v3": {
    group: "thermoWave",
    variant: "wa01v3",
    alt: "原点x=0における媒質振動のy-tグラフ（山がt=0.20s）",
  },
  "WA-03.v1": {
    group: "thermoWave",
    variant: "wa03v1",
    alt: "x=6.0mの固定端に向かって+x方向へ進む左右対称な三角形パルス波",
  },
  "WA-03.v2": {
    group: "thermoWave",
    variant: "wa03v2",
    alt: "x=5.0mの自由端に向かって+x方向へ進む非対称な三角形パルス波",
  },
  "WA-04.v1": {
    group: "thermoWave",
    variant: "wa04v1",
    alt: "水面で一端が閉じた気柱管と開口端付近のおんさの問題図",
  },
  "WA-04.v2": {
    group: "thermoWave",
    variant: "wa04v2",
    alt: "両端が開いた長さLの開管の問題図",
  },
  "WA-04.v3": {
    group: "thermoWave",
    variant: "wa04v3",
    alt: "水面で一端が閉じた気柱管と音源による共鳴実験の問題図",
  },
  "WA-06.v1": {
    group: "thermoWave",
    variant: "wa06v1",
    alt: "静止音源Sと速さuで近づく反射板Wの問題図",
  },
  "WA-06.v2": {
    group: "thermoWave",
    variant: "wa06v2",
    alt: "静止音源Sと速さuで遠ざかる反射板Wの問題図",
  },
  "WA-06.v3": {
    group: "thermoWave",
    variant: "wa06v3",
    alt: "一直線上に並ぶ移動音源S・静止観測者O・遠ざかる反射板Wの問題図",
  },
  "WA-07.v1": {
    group: "thermoWave",
    variant: "wa07v1",
    alt: "音線と角θをなして動く音源Sと追い風の風速w、静止観測者Oの問題図",
  },
  "WA-07.v2": {
    group: "thermoWave",
    variant: "wa07v2",
    alt: "静止音源Sと音線から60°で近づく観測者O、逆風の風速wの問題図",
  },
  "WA-07.v3": {
    group: "thermoWave",
    variant: "wa07v3",
    alt: "直線距離h離れた静止観測者Oの前を速さvsで通過する音源Sの問題図",
  },
  "WA-08.v1": {
    group: "thermoWave",
    variant: "wa08v1",
    alt: "距離d離れて置かれた同位相の2波源S1とS2の問題図",
  },
  "WA-08.v2": {
    group: "thermoWave",
    variant: "wa08v2",
    alt: "距離d離れて置かれた逆位相の2波源S1とS2の問題図",
  },
  "WA-08.v3": {
    group: "thermoWave",
    variant: "wa08v3",
    alt: "2波源S1とS2を十分に取り囲む大きな円周の問題図",
  },
  "WA-09.v1": {
    group: "thermoWave",
    variant: "wa09v1",
    alt: "屈折率n1のガラスからn2の水へ入射角θ1で入射する光線",
  },
  "WA-09.v2": {
    group: "thermoWave",
    variant: "wa09v2",
    alt: "屈折率n1の水からn2のガラスへ浅い入射角θ1で入射する光線",
  },
  "WA-09.v3": {
    group: "thermoWave",
    variant: "wa09v3",
    alt: "直方体ガラスの左端面から入射角θ0で入り上の側面に向かう光線",
  },
  "WA-10.v1": {
    group: "thermoWave",
    variant: "wa10v1",
    alt: "上側スリットS1の直前に薄い薄膜を差し込んだヤングの実験装置",
  },
  "WA-10.v2": {
    group: "thermoWave",
    variant: "wa10v2",
    alt: "下側スリットS2の直前に薄い薄膜を差し込んだヤングの実験装置",
  },
  "WA-10.v3": {
    group: "thermoWave",
    variant: "wa10v3",
    alt: "水中に置かれ上側スリットS1の前にガラス板を入れたヤングの実験装置",
  },
  "WA-11": {
    group: "thermoWave",
    variant: "wa11",
    alt: "格子定数dの回折格子に垂直入射する単色光と距離Lの平行スクリーン",
  },
  "WA-12": {
    group: "thermoWave",
    variant: "wa12",
    alt: "屈折率n1・n2・n3の3層薄膜構造にほぼ垂直入射する光線の問題図",
  },
  "WA-13.v1": {
    group: "thermoWave",
    variant: "wa13v1",
    alt: "平面ガラス板上に載せた平凸レンズに上から単色光を当てる問題図",
  },
  "WA-13.v2": {
    group: "thermoWave",
    variant: "wa13v2",
    alt: "すき間を液体で満たした平凸レンズと平面ガラス板の問題図",
  },
  "WA-13.v3": {
    group: "thermoWave",
    variant: "wa13v3",
    alt: "右端に薄い箔Dを挟んだ長さLのくさび形空気層の問題図",
  },
  "WA-14.v1": {
    group: "thermoWave",
    variant: "wa14v1",
    alt: "光軸上の凹レンズ前方に物体を置いた光学配置図",
  },
  "WA-14.v2": {
    group: "thermoWave",
    variant: "wa14v2",
    alt: "間隔dで並べた凸レンズL1と凹レンズL2の組合せ光学配置図",
  },
  "WA-14.v3": {
    group: "thermoWave",
    variant: "wa14v3",
    alt: "間隔dで並べた凸レンズL1と凸レンズL2の組合せ光学配置図",
  },
  "WA-15.v1": {
    group: "thermoWave",
    variant: "wa15v1",
    alt: "空気中の厚さdの薄膜に入射角iで斜めに入射する光線の問題図",
  },
  "WA-15.v2": {
    group: "thermoWave",
    variant: "wa15v2",
    alt: "ガラス基板上の厚さdの薄膜に入射角iで斜めに入射する光線の問題図",
  },
  "WA-15.v3": {
    group: "thermoWave",
    variant: "wa15v1",
    alt: "空気中の厚さdの薄膜に入射角iで斜めに入射する光線の問題図",
  },
};

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {children}
    </tspan>
  );
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <rect x={0} y={0} width={260} height={140} rx={6} fill={Q_PAPER} />
      {children}
    </g>
  );
}

function DimLineH({
  x1,
  x2,
  y,
  label,
  labelY,
}: {
  x1: number;
  x2: number;
  y: number;
  label: React.ReactNode;
  labelY?: number;
}) {
  const ly = labelY ?? y + 10;
  return (
    <g>
      <QArrow x1={x1 + 10} y1={y} x2={x1} y2={y} color={Q_MUTED} width={0.95} head={4} />
      <line x1={x1 + 3} y1={y} x2={x2 - 3} y2={y} stroke={Q_MUTED} strokeWidth={0.95} />
      <QArrow x1={x2 - 10} y1={y} x2={x2} y2={y} color={Q_MUTED} width={0.95} head={4} />
      <text x={(x1 + x2) / 2} y={ly} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function DimLineV({
  x,
  y1,
  y2,
  label,
  side = "right",
}: {
  x: number;
  y1: number;
  y2: number;
  label: React.ReactNode;
  side?: "left" | "right";
}) {
  const lx = side === "right" ? x + 5 : x - 5;
  return (
    <g>
      <QArrow x1={x} y1={y1 + 10} x2={x} y2={y1} color={Q_MUTED} width={0.95} head={4} />
      <line x1={x} y1={y1 + 3} x2={x} y2={y2 - 3} stroke={Q_MUTED} strokeWidth={0.95} />
      <QArrow x1={x} y1={y2 - 10} x2={x} y2={y2} color={Q_MUTED} width={0.95} head={4} />
      <text
        x={lx}
        y={(y1 + y2) / 2 + 3}
        fontSize="8.5"
        fill={Q_INK}
        textAnchor={side === "right" ? "start" : "end"}
      >
        {label}
      </text>
    </g>
  );
}

function sinePath(
  xStart: number,
  xEnd: number,
  yMid: number,
  amp: number,
  cycles: number,
  steps = 72
) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = xStart + (xEnd - xStart) * t;
    const y = yMid - amp * Math.sin(t * cycles * Math.PI * 2);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function UprightCylinderDiagram({ showRise }: { showRise: boolean }) {
  const xL = 94;
  const xR = 166;
  const yTop = 26;
  const yBot = 114;
  const yPis = showRise ? 74 : 70;
  return (
    <Frame>
      <text x={130} y={21} fontSize="9" fill={Q_MUTED} textAnchor="middle">
        大気圧 P<Sub>0</Sub>
      </text>

      <rect x={xL} y={yPis + 9} width={xR - xL} height={yBot - yPis - 9} fill={Q_FILL} />
      <polyline
        points={`${xL},${yTop} ${xL},${yBot} ${xR},${yBot} ${xR},${yTop}`}
        fill="none"
        stroke={Q_INK}
        strokeWidth="2"
      />
      <rect
        x={xL + 1.5}
        y={yPis}
        width={xR - xL - 3}
        height="9"
        fill="#CBD5E1"
        stroke={Q_INK}
        strokeWidth="1.4"
      />
      <text x={130} y={yPis - 4} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        質量 M
      </text>
      <text x={130} y={99} fontSize="9" fill={Q_INK} textAnchor="middle">
        気体
      </text>
      <text x={130} y={126} fontSize="8.5" fill={Q_INK} textAnchor="middle">
        断面積 S
      </text>
      {showRise && (
        <g>
          <line
            x1={xL + 2}
            y1={yPis - 22}
            x2={xR + 14}
            y2={yPis - 22}
            stroke={Q_GUIDE}
            strokeWidth={1}
            strokeDasharray="3 2.5"
          />
          <line
            x1={xR}
            y1={yPis}
            x2={xR + 14}
            y2={yPis}
            stroke={Q_GUIDE}
            strokeWidth={1}
            strokeDasharray="3 2.5"
          />
          <DimLineV x={xR + 10} y1={yPis - 22} y2={yPis} label="h" />
        </g>
      )}
    </Frame>
  );
}

function AirColumnClosedDiagram({ forkLabel }: { forkLabel: string }) {
  return (
    <Frame>
      {/* Glass tube */}
      <rect x="114" y="34" width="32" height="82" fill={Q_FILL} fillOpacity="0.45" />
      <rect x="114" y="88" width="32" height="28" fill="#D6E6F2" />
      <line x1="114" y1="34" x2="114" y2="116" stroke={Q_INK} strokeWidth="1.8" />
      <line x1="146" y1="34" x2="146" y2="116" stroke={Q_INK} strokeWidth="1.8" />
      <line x1="114" y1="88" x2="146" y2="88" stroke={Q_ACCENT} strokeWidth="1.5" />
      <line x1="100" y1="116" x2="160" y2="116" stroke={Q_INK} strokeWidth="1.4" />
      <text x="164" y="91" fontSize="8.5" fill={Q_MUTED}>
        水面
      </text>

      {/* Sound source / tuning fork above open end (prongs facing pipe mouth) */}
      <path
        d="M123,33 L123,25 Q123,21 130,21 Q137,21 137,25 L137,33"
        fill="none"
        stroke={Q_ACCENT}
        strokeWidth={1.5}
      />
      <line x1={130} y1={21} x2={130} y2={15} stroke={Q_ACCENT} strokeWidth={1.5} />
      <text x="145" y="23" fontSize="8.5" fill={Q_INK}>
        {forkLabel}
      </text>

      {/* Length bracket */}
      <DimLineV x={100} y1={34} y2={88} label="L" side="left" />
      <text x="130" y="64" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
        気柱
      </text>
    </Frame>
  );
}

function ConvexLensShape({ x, yMid = 70, halfH = 38 }: { x: number; yMid?: number; halfH?: number }) {
  return (
    <path
      d={`M${x},${yMid - halfH} Q${x + 11},${yMid} ${x},${yMid + halfH} Q${x - 11},${yMid} ${x},${yMid - halfH} Z`}
      fill={Q_FILL}
      stroke={Q_ACCENT}
      strokeWidth="1.4"
    />
  );
}

function ConcaveLensShape({ x, yMid = 70, halfH = 38 }: { x: number; yMid?: number; halfH?: number }) {
  return (
    <path
      d={`M${x - 7},${yMid - halfH} L${x + 7},${yMid - halfH} Q${x + 1.5},${yMid} ${x + 7},${yMid + halfH} L${x - 7},${yMid + halfH} Q${x - 1.5},${yMid} ${x - 7},${yMid - halfH} Z`}
      fill={Q_FILL}
      stroke={Q_ACCENT}
      strokeWidth="1.4"
    />
  );
}

function DoubleSlitDiagram({
  slabPos,
  inWater,
}: {
  slabPos: "upper" | "lower";
  inWater: boolean;
}) {
  const s1y = 46;
  const s2y = 94;
  const slabY = slabPos === "upper" ? s1y : s2y;
  return (
    <Frame>
      {inWater && (
        <g>
          <rect x={18} y={12} width={224} height={120} rx={4} fill="#E3EFF7" stroke={Q_GUIDE} strokeWidth={0.8} />
          <text x={214} y={26} fontSize="8.5" fill={Q_ACCENT} textAnchor="end">
            水中 (n<Sub>w</Sub>)
          </text>
        </g>
      )}
      {/* Incoming parallel light arrows */}
      <QArrow x1={28} y1={s1y} x2={62} y2={s1y} color={Q_ACCENT} width={1.2} head={4.5} />
      <QArrow x1={28} y1={s2y} x2={62} y2={s2y} color={Q_ACCENT} width={1.2} head={4.5} />

      {/* Center axis */}
      <line x1={28} y1={70} x2={220} y2={70} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />

      {/* Double slit wall */}
      <g stroke={Q_INK} strokeWidth={2.4}>
        <line x1={78} y1={22} x2={78} y2={s1y - 5} />
        <line x1={78} y1={s1y + 5} x2={78} y2={s2y - 5} />
        <line x1={78} y1={s2y + 5} x2={78} y2={118} />
      </g>
      <text x={83} y={s1y - 6} fontSize="8.5" fill={Q_INK} textAnchor="start">
        S<Sub>1</Sub>
      </text>
      <text x={83} y={s2y + 14} fontSize="8.5" fill={Q_INK} textAnchor="start">
        S<Sub>2</Sub>
      </text>

      {/* Thin film slab placed right in front of chosen slit */}
      <rect
        x={67}
        y={slabY - 9}
        width={7}
        height={18}
        fill="#CBD5E1"
        stroke={Q_INK}
        strokeWidth={1.2}
      />
      <text
        x={inWater ? 20 : 64}
        y={slabPos === "upper" ? slabY - 16 : slabY + 23}
        fontSize="8"
        fill={Q_INK}
        textAnchor={inWater ? "start" : "end"}
      >
        {inWater ? (
          <>
            ガラス板 (n<Sub>g</Sub>, t)
          </>
        ) : (
          "薄膜 (n, t)"
        )}
      </text>

      {/* Screen */}
      <line x1="220" y1="20" x2="220" y2="120" stroke={Q_INK} strokeWidth="2" />
      <text x="220" y="129" fontSize="8" fill={Q_MUTED} textAnchor="middle">
        スクリーン
      </text>

      {/* Distance L */}
      <DimLineH x1={78} x2={220} y={114} label="L" labelY={124} />
    </Frame>
  );
}

function NewtonRingDiagram({ liquid }: { liquid: boolean }) {
  return (
    <Frame>
      {/* Vertical incident light arrows from above */}
      <QArrow x1={88} y1={14} x2={88} y2={38} color={Q_ACCENT} width={1.2} head={4.5} />
      <QArrow x1={130} y1={14} x2={130} y2={38} color={Q_ACCENT} width={1.2} head={4.5} />
      <QArrow x1={172} y1={14} x2={172} y2={38} color={Q_ACCENT} width={1.2} head={4.5} />
      <text x="182" y="25" fontSize="8.5" fill={Q_INK}>
        {liquid ? (
          <>
            光 λ<Sub>0</Sub>
          </>
        ) : (
          "単色光 λ"
        )}
      </text>

      {/* Liquid fill in the wedge gap */}
      {liquid && (
        <path
          d="M52,58 Q130,122 208,58 L208,90 L52,90 Z"
          fill="#D6E6F2"
        />
      )}

      {/* Flat glass plate */}
      <rect x="44" y="90" width="172" height="22" fill="#DCE4EE" stroke={Q_INK} strokeWidth="1.4" />
      <text x="208" y="104" fontSize="8.2" fill={Q_INK} textAnchor="end">
        {liquid ? (
          <>
            ガラス板 n<Sub>p</Sub>
          </>
        ) : (
          "平面ガラス板"
        )}
      </text>

      {/* Plano-convex lens resting tangent at (130, 90) */}
      <path
        d="M52,58 L208,58 Q130,122 52,58 Z"
        fill={Q_FILL}
        stroke={Q_INK}
        strokeWidth="1.5"
      />
      <text x="130" y="71" fontSize="8.5" fill={Q_INK} textAnchor="middle">
        {liquid ? (
          <>
            平凸レンズ (R, n<Sub>g</Sub>)
          </>
        ) : (
          "平凸レンズ (R)"
        )}
      </text>
      {liquid && (
        <text x={56} y={86} fontSize="8" fill={Q_ACCENT}>
          液体 n
        </text>
      )}
    </Frame>
  );
}

function NarrowGlassTubeV({
  x,
  openTop,
  gasLen,
  gasLabel,
  subLabel,
  topLabel,
}: {
  x: number;
  openTop: boolean;
  gasLen: number;
  gasLabel: React.ReactNode;
  subLabel?: React.ReactNode;
  topLabel: string;
}) {
  const w = 18;
  const xL = x - w / 2;
  const yTop = 26;
  const yBot = 112;
  const hgH = 22;
  const gasY = openTop ? yBot - gasLen : yTop;
  const hgY = openTop ? gasY - hgH : gasY + gasLen;

  return (
    <g>
      <text x={x} y="19" fontSize="8" fill={Q_MUTED} textAnchor="middle">
        {topLabel}
      </text>
      {/* Gas region */}
      <rect x={xL} y={gasY} width={w} height={gasLen} fill={Q_FILL} />
      {/* Mercury region */}
      <rect x={xL} y={hgY} width={w} height={hgH} fill="#94A3B8" />
      <text x={x + w / 2 + 5} y={hgY + hgH / 2 + 3} fontSize="8.2" fill={Q_INK}>
        h
      </text>
      <text x={x + w / 2 + 5} y={gasY + gasLen / 2 + 3} fontSize="8.2" fill={Q_INK}>
        {gasLabel}
      </text>
      {openTop ? (
        <polyline
          points={`${xL},${yTop} ${xL},${yBot} ${xL + w},${yBot} ${xL + w},${yTop}`}
          fill="none"
          stroke={Q_INK}
          strokeWidth="1.5"
        />
      ) : (
        <polyline
          points={`${xL},${yBot} ${xL},${yTop} ${xL + w},${yTop} ${xL + w},${yBot}`}
          fill="none"
          stroke={Q_INK}
          strokeWidth="1.5"
        />
      )}
      {openTop ? (
        <text x={x} y={yTop + 11} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">
          P<Sub>0</Sub>
        </text>
      ) : (
        <text x={x} y={yBot - 4} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">
          P<Sub>0</Sub>
        </text>
      )}
      {subLabel && (
        <text x={x} y="126" fontSize="8" fill={Q_MUTED} textAnchor="middle">
          {subLabel}
        </text>
      )}
    </g>
  );
}

function NarrowGlassTubeH({
  cx,
  cy,
  gasLabel,
  subLabel,
  tempLabel,
  gasW = 36,
}: {
  cx: number;
  cy: number;
  gasLabel: React.ReactNode;
  subLabel: string;
  tempLabel?: React.ReactNode;
  gasW?: number;
}) {
  const xL = cx - 42;
  const xR = cx + 42;
  const h = 16;
  const yT = cy - h / 2;
  const hgW = 22;
  return (
    <g>
      <rect x={xL} y={yT} width={gasW} height={h} fill={Q_FILL} />
      <rect x={xL + gasW} y={yT} width={hgW} height={h} fill="#94A3B8" />
      <polyline
        points={`${xR},${yT} ${xL},${yT} ${xL},${yT + h} ${xR},${yT + h}`}
        fill="none"
        stroke={Q_INK}
        strokeWidth="1.5"
      />
      <text x={xL + gasW / 2} y={yT - 5} fontSize="8.2" fill={Q_INK} textAnchor="middle">
        {gasLabel}
      </text>
      <text x={xL + gasW + hgW / 2} y={yT - 5} fontSize="8.2" fill={Q_INK} textAnchor="middle">
        h
      </text>
      <text x={xR - 10} y={cy + 3} fontSize="7.5" fill={Q_MUTED} textAnchor="middle">
        P<Sub>0</Sub>
      </text>
      {tempLabel && (
        <text x={xL + gasW / 2} y={yT + h + 11} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
          {tempLabel}
        </text>
      )}
      <text x={cx} y="126" fontSize="8" fill={Q_MUTED} textAnchor="middle">
        {subLabel}
      </text>
    </g>
  );
}

export function ThermoWaveQDiagram({ variant }: { variant: string }) {
  switch (variant) {
    /* ───────── Thermodynamics ───────── */
    case "th01": {
      return (
        <Frame>
          {/* Cube side L (square front face 68x68) */}
          <rect x={74} y={42} width={68} height={68} fill={Q_FILL} fillOpacity={0.45} stroke={Q_INK} strokeWidth={1.4} />
          {/* Right target wall perpendicular to x-axis */}
          <polygon points="142,42 170,24 170,92 142,110" fill="#DCE6F2" stroke={Q_ACCENT} strokeWidth={1.5} />
          {/* Top face */}
          <polygon points="74,42 102,24 170,24 142,42" fill={Q_FILL} fillOpacity={0.35} stroke={Q_INK} strokeWidth={1.2} />
          {/* Hidden back edges */}
          <line x1={102} y1={24} x2={102} y2={92} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={102} y1={92} x2={74} y2={110} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={102} y1={92} x2={170} y2={92} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />

          {/* Gas molecule moving right */}
          <circle cx={116} cy={74} r={4.5} fill={Q_ACCENT} />
          <text x={116} y={65} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            m
          </text>
          <QArrow x1={122} y1={74} x2={140} y2={74} color={Q_ACCENT} width={1.5} head={5} />
          <text x={131} y={86} fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            v<Sub>x</Sub>
          </text>

          {/* x-axis arrow */}
          <QArrow x1={178} y1={74} x2={212} y2={74} color={Q_GUIDE} width={1.2} head={4.5} />
          <text x={217} y={77} fontSize="8.5" fill={Q_MUTED}>
            x
          </text>

          {/* Cube side label L */}
          <DimLineH x1={74} x2={142} y={118} label="L" labelY={127} />
          <text x={64} y={79} fontSize="8.5" fill={Q_INK} textAnchor="end">
            L
          </text>
          <text x={176} y={34} fontSize="8" fill={Q_MUTED}>
            壁 (面積 L<tspan baselineShift="super" fontSize="70%">2</tspan>)
          </text>
        </Frame>
      );
    }

    case "th03v1": {
      return (
        <Frame>
          <QAxes ox={46} oy={112} xEnd={230} yEnd={18} xLabel="V" yLabel="P" />
          {/* Dashed guides */}
          <line x1="96" y1="54" x2="96" y2="112" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="46" y1="54" x2="96" y2="54" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1={146} y1={26} x2={146} y2={112} stroke={Q_ACCENT} strokeWidth={1.2} strokeDasharray="4 3" />

          {/* Start point A(V0, P0) */}
          <circle cx={96} cy={54} r={3.4} fill={Q_ACCENT} />
          <text x={90} y={47} fontSize="8.5" fill={Q_INK} textAnchor="end">
            A (V<Sub>0</Sub>, P<Sub>0</Sub>)
          </text>

          {/* Axis labels */}
          <text x={96} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>
          </text>
          <text x={146} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            2V<Sub>0</Sub>
          </text>
          <text x={41} y={57} fontSize="8.5" fill={Q_INK} textAnchor="end">
            P<Sub>0</Sub>
          </text>
          <text x={146} y={23} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            膨張先
          </text>
        </Frame>
      );
    }

    case "th03v2": {
      return (
        <Frame>
          <QAxes ox={46} oy={112} xEnd={230} yEnd={18} xLabel="V" yLabel="P" />
          {/* Dashed guides */}
          <line x1="176" y1="74" x2="176" y2="112" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="46" y1="74" x2="176" y2="74" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <line x1="111" y1="26" x2="111" y2="112" stroke={Q_ACCENT} strokeWidth="1.2" strokeDasharray="4 3" />

          {/* Start point A(V0, P0) */}
          <circle cx="176" cy="74" r="3.4" fill={Q_ACCENT} />
          <text x="181" y="69" fontSize="8.5" fill={Q_INK}>
            A (V<Sub>0</Sub>, P<Sub>0</Sub>)
          </text>

          {/* Axis labels */}
          <text x="111" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>/2
          </text>
          <text x="176" y="124" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>
          </text>
          <text x="41" y="77" fontSize="8.5" fill={Q_INK} textAnchor="end">
            P<Sub>0</Sub>
          </text>
          <text x="111" y="23" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            圧縮先
          </text>
        </Frame>
      );
    }

    case "th04v1":
    case "th04v2": {
      const isV2 = variant === "th04v2";
      const x1 = 92;
      const x2 = isV2 ? 184 : 138;
      const yB = 75;
      const yT = 38;
      const vMaxLabel = isV2 ? "3" : "2";
      return (
        <Frame>
          <QAxes ox={46} oy={112} xEnd={234} yEnd={18} xLabel="V" yLabel="P" />
          {/* Dashed guides */}
          <line x1={x1} y1={yB} x2={x1} y2={112} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={x2} y1={yB} x2={x2} y2={112} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={46} y1={yB} x2={x1} y2={yB} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={46} y1={yT} x2={x1} y2={yT} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />

          {/* Rectangle edges with clockwise arrows */}
          <rect x={x1} y={yT} width={x2 - x1} height={yB - yT} fill="none" stroke={Q_ACCENT} strokeWidth={1.6} />
          <QArrow x1={x1} y1={64} x2={x1} y2={50} color={Q_ACCENT} width={1.5} head={5} />
          <QArrow x1={(x1 + x2) / 2 - 6} y1={yT} x2={(x1 + x2) / 2 + 8} y2={yT} color={Q_ACCENT} width={1.5} head={5} />
          <QArrow x1={x2} y1={49} x2={x2} y2={63} color={Q_ACCENT} width={1.5} head={5} />
          <QArrow x1={(x1 + x2) / 2 + 6} y1={yB} x2={(x1 + x2) / 2 - 8} y2={yB} color={Q_ACCENT} width={1.5} head={5} />

          {/* Vertices */}
          <circle cx={x1} cy={yB} r={2.5} fill={Q_ACCENT} />
          <circle cx={x1} cy={yT} r={2.5} fill={Q_ACCENT} />
          <circle cx={x2} cy={yT} r={2.5} fill={Q_ACCENT} />
          <circle cx={x2} cy={yB} r={2.5} fill={Q_ACCENT} />
          <text x={x1 - 5} y={yB + 10} fontSize="8.5" fill={Q_INK} textAnchor="end">
            A
          </text>
          <text x={x1 - 5} y={yT - 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            B
          </text>
          <text x={x2 + 5} y={yT - 3} fontSize="8.5" fill={Q_INK}>
            C
          </text>
          <text x={x2 + 5} y={yB + 10} fontSize="8.5" fill={Q_INK}>
            D
          </text>

          {/* Axis ticks */}
          <text x={x1} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>
          </text>
          <text x={x2} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            {vMaxLabel}V<Sub>0</Sub>
          </text>
          <text x={41} y={yB + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            P<Sub>0</Sub>
          </text>
          <text x={41} y={yT + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            2P<Sub>0</Sub>
          </text>
        </Frame>
      );
    }

    case "th04v3": {
      const x1 = 92;
      const x2 = 184;
      const yB = 75;
      const yT = 38;
      return (
        <Frame>
          <QAxes ox={46} oy={112} xEnd={234} yEnd={18} xLabel="V" yLabel="P" />
          <line x1={x1} y1={yB} x2={x1} y2={112} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={x2} y1={yB} x2={x2} y2={112} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={46} y1={yB} x2={x1} y2={yB} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          <line x1={46} y1={yT} x2={x1} y2={yT} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />

          <polygon points={`${x1},${yB} ${x1},${yT} ${x2},${yB}`} fill="none" stroke={Q_ACCENT} strokeWidth={1.6} />
          <QArrow x1={x1} y1={64} x2={x1} y2={50} color={Q_ACCENT} width={1.5} head={5} />
          <QArrow x1={131} y1={53.7} x2={145} y2={59.3} color={Q_ACCENT} width={1.5} head={5} />
          <QArrow x1={145} y1={yB} x2={131} y2={yB} color={Q_ACCENT} width={1.5} head={5} />

          <circle cx={x1} cy={yB} r={2.5} fill={Q_ACCENT} />
          <circle cx={x1} cy={yT} r={2.5} fill={Q_ACCENT} />
          <circle cx={x2} cy={yB} r={2.5} fill={Q_ACCENT} />
          <text x={x1 - 5} y={yB + 10} fontSize="8.5" fill={Q_INK} textAnchor="end">
            A
          </text>
          <text x={x1 - 5} y={yT - 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            B
          </text>
          <text x={x2 + 5} y={yB + 10} fontSize="8.5" fill={Q_INK}>
            C
          </text>

          <text x={x1} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>
          </text>
          <text x={x2} y={123} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            3V<Sub>0</Sub>
          </text>
          <text x={41} y={yB + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            P<Sub>0</Sub>
          </text>
          <text x={41} y={yT + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            2P<Sub>0</Sub>
          </text>
        </Frame>
      );
    }

    case "th05v1":
    case "th05v3": {
      return <UprightCylinderDiagram showRise={true} />;
    }

    case "th05v2": {
      return (
        <Frame>
          {/* Ceiling support */}
          <QHatchWall x1={74} y1={24} x2={186} y2={24} count={11} dx={3} dy={-4} />
          {/* Gas chamber */}
          <rect x="94" y="25" width="72" height="54" fill={Q_FILL} />
          <polyline
            points="94,104 94,25 166,25 166,104"
            fill="none"
            stroke={Q_INK}
            strokeWidth="2"
          />
          {/* Movable piston */}
          <rect x="95.5" y="79" width="69" height="9" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="56" fontSize="9" fill={Q_INK} textAnchor="middle">
            気体
          </text>
          <text x={130} y={99} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            質量 M
          </text>
          <text x={130} y={116} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            断面積 S
          </text>
          <text x={130} y={129} fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            大気圧 P<Sub>0</Sub>
          </text>
        </Frame>
      );
    }

    case "th06": {
      return (
        <Frame>
          {/* Insulated outer cylinder shell */}
          <rect x="34" y="38" width="102" height="62" fill={Q_FILL} />
          <polyline
            points="168,38 34,38 34,100 168,100"
            fill="none"
            stroke={Q_INK}
            strokeWidth="2.8"
          />
          <polyline
            points="168,34 30,34 30,104 168,104"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1"
          />

          {/* Heater coil inside gas chamber */}
          <path
            d="M44,88 L50,88 Q54,78 58,88 Q62,78 66,88 Q70,78 74,88 L82,88"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth="1.4"
          />
          <line x1="30" y1="88" x2="44" y2="88" stroke={Q_ACCENT} strokeWidth="1.2" />
          <line x1="30" y1="92" x2="82" y2="92" stroke={Q_ACCENT} strokeWidth="1.2" />
          <line x1="82" y1="88" x2="82" y2="92" stroke={Q_ACCENT} strokeWidth="1.2" />
          <text x="63" y="75" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            ヒーター
          </text>
          <text x="82" y="59" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>, P<Sub>0</Sub>
          </text>

          {/* Piston */}
          <rect x="132" y="39.5" width="9" height="59" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.4" />
          {/* Spring attached to right wall */}
          <QSpring x1={141} y1={69} x2={212} y2={69} coils={6} amp={6} color={Q_INK} />
          <QHatchWall x1={212} y1={34} x2={212} y2={104} count={9} dx={4} dy={4} />
          <text x="178" y="56" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            k
          </text>
          <text x="178" y="88" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            P<Sub>0</Sub>
          </text>
          <text x={82} y={30} fontSize="8.5" fill={Q_INK} textAnchor="middle">
            断面積 S
          </text>
          <QArrow x1={136.5} y1={26} x2={162} y2={26} color={Q_ACCENT} width={1.3} head={4.5} />
          <text x="150" y="21" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            x
          </text>
          <text x="100" y="118" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            断熱シリンダー
          </text>
        </Frame>
      );
    }

    case "th07": {
      return (
        <Frame>
          {/* Vessel A */}
          <rect x="30" y="42" width="66" height="56" rx="4" fill={Q_FILL} stroke={Q_INK} strokeWidth="2.4" />
          <rect x="26" y="38" width="74" height="64" rx="6" fill="none" stroke={Q_GUIDE} strokeWidth="1" />
          <text x="63" y="73" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>

          {/* Vessel B */}
          <rect x="152" y="36" width="78" height="68" rx="4" fill={Q_FILL} fillOpacity="0.45" stroke={Q_INK} strokeWidth="2.4" />
          <rect x="148" y="32" width="86" height="76" rx="6" fill="none" stroke={Q_GUIDE} strokeWidth="1" />
          <text x="191" y="73" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>

          {/* Connecting tube (horizontal top/bottom walls only) */}
          <rect x={96} y={65} width={56} height={10} fill="#FFFFFF" stroke="none" />
          <line x1={96} y1={65} x2={152} y2={65} stroke={Q_INK} strokeWidth={1.5} />
          <line x1={96} y1={75} x2={152} y2={75} stroke={Q_INK} strokeWidth={1.5} />
          {/* Closed cock / valve */}
          <polygon points="116,62 124,70 116,78" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.2" />
          <polygon points="132,62 124,70 132,78" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="124" y1="62" x2="124" y2="54" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="117" y1="54" x2="131" y2="54" stroke={Q_INK} strokeWidth="1.8" />
          <text x="124" y="47" fontSize="8" fill={Q_INK} textAnchor="middle">
            コック
          </text>
          <text x="130" y="122" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            断熱剛体容器
          </text>
        </Frame>
      );
    }

    case "th08": {
      return (
        <Frame>
          {/* Insulated outer cylinder */}
          <rect x="38" y="38" width="184" height="60" fill={Q_FILL} />
          <rect x="38" y="38" width="184" height="60" fill="none" stroke={Q_INK} strokeWidth="2.8" />
          <rect x="34" y="34" width="192" height="68" fill="none" stroke={Q_GUIDE} strokeWidth="1" />

          {/* Conductive movable piston */}
          <rect x="114" y="39.5" width="9" height="57" fill="#94A3B8" stroke={Q_INK} strokeWidth="1.4" />
          <text x="76" y="71" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="172" y="71" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="118.5" y="25" fontSize="8" fill={Q_ACCENT} textAnchor="middle">
            熱を通す可動ピストン
          </text>
          <line x1="118.5" y1="28" x2="118.5" y2="38" stroke={Q_ACCENT} strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="130" y="118" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            断熱シリンダー
          </text>
        </Frame>
      );
    }

    case "th09": {
      return (
        <Frame>
          {/* Insulated outer cylinder */}
          <rect x="38" y="38" width="184" height="60" fill={Q_FILL} />
          <rect x="38" y="38" width="184" height="60" fill="none" stroke={Q_INK} strokeWidth="2.8" />
          <rect x="34" y="34" width="192" height="68" fill="none" stroke={Q_GUIDE} strokeWidth="1" />

          {/* Insulated movable piston (thick hatched) */}
          <rect x="124" y="39.5" width="12" height="57" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.6" />
          <line x1="125" y1="48" x2="135" y2="42" stroke={Q_GUIDE} strokeWidth="1" />
          <line x1="125" y1="58" x2="135" y2="52" stroke={Q_GUIDE} strokeWidth="1" />
          <line x1="125" y1="68" x2="135" y2="62" stroke={Q_GUIDE} strokeWidth="1" />
          <line x1="125" y1="78" x2="135" y2="72" stroke={Q_GUIDE} strokeWidth="1" />
          <line x1="125" y1="88" x2="135" y2="82" stroke={Q_GUIDE} strokeWidth="1" />

          {/* Heater coil inside A */}
          <path
            d="M46,84 L52,84 Q56,74 60,84 Q64,74 68,84 Q72,74 76,84 L84,84"
            fill="none"
            stroke={Q_ACCENT}
            strokeWidth="1.4"
          />
          <line x1="22" y1="84" x2="46" y2="84" stroke={Q_ACCENT} strokeWidth="1.2" />
          <line x1="22" y1="89" x2="84" y2="89" stroke={Q_ACCENT} strokeWidth="1.2" />
          <line x1="84" y1="84" x2="84" y2="89" stroke={Q_ACCENT} strokeWidth="1.2" />

          <text x="80" y="61" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="178" y="71" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="65" y="72" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            ヒーター
          </text>
          <text x="130" y="25" fontSize="8" fill={Q_ACCENT} textAnchor="middle">
            断熱可動ピストン
          </text>
          <line x1="130" y1="28" x2="130" y2="38" stroke={Q_ACCENT} strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="130" y="118" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            断熱シリンダー
          </text>
        </Frame>
      );
    }

    case "th10v1":
    case "th10v2":
    case "th10v3": {
      const cfg =
        variant === "th10v1"
          ? { xA: 81, yA: 32, xB: 186, yB: 92, vB: "4", pA: "4" }
          : variant === "th10v2"
            ? { xA: 86, yA: 22, xB: 166, yB: 94, vB: "3", pA: "5" }
            : { xA: 78, yA: 64, xB: 206, yB: 88, vB: "5", pA: "2" };
      const xm = (cfg.xA + cfg.xB) / 2;
      const ym = (cfg.yA + cfg.yB) / 2;
      const dx = cfg.xB - cfg.xA;
      const dy = cfg.yB - cfg.yA;
      const len = Math.hypot(dx, dy);
      return (
        <Frame>
          <QAxes ox={46} oy={112} xEnd={234} yEnd={18} xLabel="V" yLabel="P" />
          {/* Dashed guides */}
          <line x1={cfg.xA} y1={cfg.yA} x2={cfg.xA} y2="112" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <line x1={cfg.xB} y1={cfg.yB} x2={cfg.xB} y2="112" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <line x1="46" y1={cfg.yA} x2={cfg.xA} y2={cfg.yA} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <line x1="46" y1={cfg.yB} x2={cfg.xB} y2={cfg.yB} stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />

          {/* Straight line segment A -> B (NO hyperbola) */}
          <line x1={cfg.xA} y1={cfg.yA} x2={cfg.xB} y2={cfg.yB} stroke={Q_ACCENT} strokeWidth="1.8" />
          <QArrow
            x1={xm - (dx / len) * 6}
            y1={ym - (dy / len) * 6}
            x2={xm + (dx / len) * 8}
            y2={ym + (dy / len) * 8}
            color={Q_ACCENT}
            width={1.5}
            head={5}
          />
          <circle cx={cfg.xA} cy={cfg.yA} r="2.8" fill={Q_ACCENT} />
          <circle cx={cfg.xB} cy={cfg.yB} r="2.8" fill={Q_ACCENT} />
          <text x={cfg.xA + 5} y={cfg.yA - 4} fontSize="8.5" fill={Q_INK}>
            A
          </text>
          <text x={cfg.xB + 5} y={cfg.yB - 2} fontSize="8.5" fill={Q_INK}>
            B
          </text>

          <text x={cfg.xA} y="123" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            V<Sub>0</Sub>
          </text>
          <text x={cfg.xB} y="123" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            {cfg.vB}V<Sub>0</Sub>
          </text>
          <text x="41" y={cfg.yA + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            {cfg.pA}P<Sub>0</Sub>
          </text>
          <text x="41" y={cfg.yB + 3} fontSize="8.5" fill={Q_INK} textAnchor="end">
            P<Sub>0</Sub>
          </text>
        </Frame>
      );
    }

    case "th14v1": {
      return (
        <Frame>
          <NarrowGlassTubeV
            x={80}
            openTop={true}
            gasLen={38}
            gasLabel={
              <>
                l<Sub>1</Sub>
              </>
            }
            topLabel="口が上向き"
          />
          <QArrow x1={118} y1={68} x2={142} y2={68} color={Q_GUIDE} width={1.2} head={4.5} />
          <NarrowGlassTubeV
            x={178}
            openTop={false}
            gasLen={48}
            gasLabel={
              <>
                l<Sub>2</Sub>
              </>
            }
            topLabel="口が下向き"
          />
          <text x="130" y="126" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            水銀柱 h、温度一定
          </text>
        </Frame>
      );
    }

    case "th14v2": {
      // Verbatim TH-14.v2: horizontal (l0) vs tilted 30° from horizontal open-up (l)
      return (
        <Frame>
          <NarrowGlassTubeH
            cx={68}
            cy={76}
            gasLabel={
              <>
                l<Sub>0</Sub>
              </>
            }
            subLabel="水平"
          />
          {/* Horizontal reference dashed line */}
          <line x1="142" y1="106" x2="238" y2="106" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          {/* Tilted glass tube at 30° from horizontal (matches horizontal tube h=16, mercury=22, len=84) */}
          <g transform="translate(150, 106) rotate(-30)">
            <rect x={0} y={-16} width={32} height={16} fill={Q_FILL} />
            <rect x={32} y={-16} width={22} height={16} fill="#94A3B8" />
            <polyline points="84,-16 0,-16 0,0 84,0" fill="none" stroke={Q_INK} strokeWidth={1.5} />
            <text x={16} y={-20} fontSize="8.2" fill={Q_INK} textAnchor="middle">
              l
            </text>
            <text x={43} y={-20} fontSize="8.2" fill={Q_INK} textAnchor="middle">
              h
            </text>
            <text x={73} y={-5} fontSize="7.2" fill={Q_MUTED} textAnchor="middle">
              P<Sub>0</Sub>
            </text>
          </g>
          {/* 30° angle arc */}
          <path d="M180,106 A30,30 0 0 0 176,91" fill="none" stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="184" y="99" fontSize="8.2" fill={Q_ACCENT}>
            30°
          </text>
          <text x="192" y="126" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            上向きに30°傾ける
          </text>
        </Frame>
      );
    }

    case "th14v3": {
      // Verbatim TH-14.v3: vertical open-up (l1, T1) vs horizontal (l2, T2)
      return (
        <Frame>
          <NarrowGlassTubeV
            x={72}
            openTop={true}
            gasLen={28}
            gasLabel={
              <>
                l<Sub>1</Sub>
              </>
            }
            topLabel="鉛直・口が上向き"
            subLabel={
              <>
                T<Sub>1</Sub>
              </>
            }
          />
          <QArrow x1={112} y1={68} x2={136} y2={68} color={Q_GUIDE} width={1.2} head={4.5} />
          <NarrowGlassTubeH
            cx={188}
            cy={70}
            gasW={45}
            gasLabel={
              <>
                l<Sub>2</Sub>
              </>
            }
            tempLabel={
              <>
                T<Sub>2</Sub>
              </>
            }
            subLabel="水平"
          />
        </Frame>
      );
    }

    /* ───────── Wave ───────── */
    case "wa01v1": {
      return (
        <Frame>
          <QAxes ox={36} oy={70} xEnd={248} yEnd={20} xLabel="x [m]" yLabel="y [m]" />
          <line x1={36} y1={70} x2={36} y2={114} stroke={Q_GUIDE} strokeWidth={1.1} />
          <path d={sinePath(36, 196, 70, 34, 1)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <circle cx={116} cy={70} r={3} fill={Q_ACCENT} />

          {/* Direction arrow +x */}
          <QArrow x1={156} y1={26} x2={196} y2={26} color={Q_ACCENT} width={1.4} head={5} />
          <text x={176} y={21} fontSize="8" fill={Q_ACCENT} textAnchor="middle">
            +x 向き
          </text>
          <text x={48} y={26} fontSize="8" fill={Q_MUTED}>
            t = 0
          </text>

          {/* Labels */}
          <text x={76} y={32} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            0.50
          </text>
          <text x={106} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">
            1.0
          </text>
          <text x={156} y={114} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            1.5
          </text>
          <text x={204} y={81} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            2.0
          </text>
          <text x={32} y={39} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            +0.10
          </text>
          <text x={32} y={106} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            -0.10
          </text>
        </Frame>
      );
    }

    case "wa01v2": {
      return (
        <Frame>
          <QAxes ox={36} oy={70} xEnd={248} yEnd={20} xLabel="x [m]" yLabel="y [m]" />
          <line x1={36} y1={70} x2={36} y2={114} stroke={Q_GUIDE} strokeWidth={1.1} />
          <path d={sinePath(36, 196, 70, 34, 1)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <circle cx={116} cy={70} r={3} fill={Q_ACCENT} />

          {/* Direction arrow -x */}
          <QArrow x1={196} y1={26} x2={156} y2={26} color={Q_ACCENT} width={1.4} head={5} />
          <text x={176} y={21} fontSize="8" fill={Q_ACCENT} textAnchor="middle">
            -x 向き
          </text>
          <text x={48} y={26} fontSize="8" fill={Q_MUTED}>
            t = 0
          </text>

          <text x={76} y={32} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            1.0
          </text>
          <text x={106} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">
            2.0
          </text>
          <text x={156} y={114} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            3.0
          </text>
          <text x={204} y={81} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            4.0
          </text>
          <text x={32} y={39} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            +0.05
          </text>
          <text x={32} y={106} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            -0.05
          </text>
        </Frame>
      );
    }

    case "wa01v3": {
      return (
        <Frame>
          <QAxes ox={36} oy={70} xEnd={248} yEnd={20} xLabel="t [s]" yLabel="y [m]" />
          <line x1={36} y1={70} x2={36} y2={114} stroke={Q_GUIDE} strokeWidth={1.1} />
          <path d={sinePath(36, 196, 70, 34, 1)} fill="none" stroke={Q_ACCENT} strokeWidth={1.8} />
          <text x={48} y={26} fontSize="8" fill={Q_MUTED}>
            x = 0 の振動
          </text>

          <text x={76} y={32} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            0.20
          </text>
          <text x={106} y={81} fontSize="8" fill={Q_INK} textAnchor="middle">
            0.40
          </text>
          <text x={156} y={114} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            0.60
          </text>
          <text x={204} y={81} fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            0.80
          </text>
          <text x={32} y={39} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            +0.20
          </text>
          <text x={32} y={106} fontSize="7.6" fill={Q_MUTED} textAnchor="end">
            -0.20
          </text>
        </Frame>
      );
    }

    case "wa03v1": {
      // Verbatim WA-03.v1: symmetric triangle (1,0)-(3,+0.40)-(5,0) toward FIXED end wall at x=6.0
      return (
        <Frame>
          <QAxes ox={28} oy={94} xEnd={236} yEnd={20} xLabel="x [m]" yLabel="y" />
          {/* Pulse */}
          <polyline points="28,94 58,94 118,46 178,94 208,94" fill="none" stroke={Q_ACCENT} strokeWidth="2" />
          {/* Fixed end wall at x=6.0 */}
          <QHatchWall x1={208} y1={28} x2={208} y2={114} count={10} dx={4} dy={4} />
          <circle cx="208" cy="94" r="3" fill={Q_INK} />
          <text x="212" y="24" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            固定端
          </text>

          {/* Velocity arrow */}
          <QArrow x1={136} y1={38} x2={172} y2={38} color={Q_ACCENT} width={1.4} head={5} />
          <text x={154} y={32} fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <text x="42" y="28" fontSize="8" fill={Q_MUTED}>
            t = 0
          </text>

          {/* Coordinates */}
          <text x="58" y="106" fontSize="8" fill={Q_INK} textAnchor="middle">
            1.0
          </text>
          <text x="118" y="106" fontSize="8" fill={Q_INK} textAnchor="middle">
            3.0
          </text>
          <text x="178" y="106" fontSize="8" fill={Q_INK} textAnchor="middle">
            5.0
          </text>
          <text x="208" y="124" fontSize="8" fill={Q_INK} textAnchor="middle">
            6.0
          </text>
          <text x="118" y="40" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            +0.40
          </text>
        </Frame>
      );
    }

    case "wa03v2": {
      // Verbatim WA-03.v2: asymmetric triangle (1,0)-(4,+0.60)-(5,0) toward FREE end ring at x=5.0
      return (
        <Frame>
          <QAxes ox={28} oy={94} xEnd={236} yEnd={20} xLabel="x [m]" yLabel="y" />
          {/* Pulse */}
          <polyline points="28,94 62,94 164,38 198,94" fill="none" stroke={Q_ACCENT} strokeWidth="2" />
          {/* Free end pole with open circle ring at x=5.0 */}
          <line x1="198" y1="28" x2="198" y2="114" stroke={Q_GUIDE} strokeWidth="1.2" strokeDasharray="3 2.5" />
          <circle cx="198" cy="94" r="4.2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.6" />
          <text x="200" y="24" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            自由端
          </text>

          {/* Velocity arrow */}
          <QArrow x1={104} y1={28} x2={138} y2={28} color={Q_ACCENT} width={1.4} head={5} />
          <text x={121} y={22} fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            v
          </text>
          <text x="42" y="28" fontSize="8" fill={Q_MUTED}>
            t = 0
          </text>

          {/* Coordinates */}
          <text x="62" y="106" fontSize="8" fill={Q_INK} textAnchor="middle">
            1.0
          </text>
          <text x="164" y="106" fontSize="8" fill={Q_INK} textAnchor="middle">
            4.0
          </text>
          <text x="198" y="124" fontSize="8" fill={Q_INK} textAnchor="middle">
            5.0
          </text>
          <text x="164" y="33" fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            +0.60
          </text>
        </Frame>
      );
    }

    case "wa04v1": {
      return <AirColumnClosedDiagram forkLabel="おんさ" />;
    }

    case "wa04v2": {
      return (
        <Frame>
          <rect x="46" y="54" width="168" height="30" fill={Q_FILL} fillOpacity="0.6" />
          <line x1="46" y1="54" x2="214" y2="54" stroke={Q_INK} strokeWidth="1.9" />
          <line x1="46" y1="84" x2="214" y2="84" stroke={Q_INK} strokeWidth="1.9" />
          <text x="130" y="72" fontSize="8.8" fill={Q_MUTED} textAnchor="middle">
            開管（両端が開口）
          </text>
          <DimLineH x1={46} x2={214} y={102} label="L" labelY={113} />
          <text x="130" y="38" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            音速 V
          </text>
        </Frame>
      );
    }

    case "wa04v3": {
      return <AirColumnClosedDiagram forkLabel="音源 f" />;
    }

    case "wa06v1":
    case "wa06v2": {
      const towardS = variant === "wa06v1";
      return (
        <Frame>
          <line x1="28" y1="84" x2="232" y2="84" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          {/* Stationary source S / observer O */}
          <circle cx="58" cy="70" r="8" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.5" />
          <text x="58" y="73" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S
          </text>
          <text x="58" y="98" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            静止音源・観測者
          </text>
          {/* Sound wave arcs */}
          <path d="M74,60 A22,22 0 0 1 74,80" fill="none" stroke={Q_GUIDE} strokeWidth="1" />
          <path d="M84,54 A30,30 0 0 1 84,86" fill="none" stroke={Q_GUIDE} strokeWidth="1" />

          {/* Moving reflector W */}
          <rect x="178" y="36" width="8" height="62" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.5" />
          <text x="182" y="29" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            反射板 W
          </text>
          {towardS ? (
            <g>
              <QArrow x1={172} y1={67} x2={136} y2={67} color={Q_ACCENT} width={1.5} head={5} />
              <text x="154" y="60" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
                u
              </text>
            </g>
          ) : (
            <g>
              <QArrow x1={192} y1={67} x2={228} y2={67} color={Q_ACCENT} width={1.5} head={5} />
              <text x="210" y="60" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
                u
              </text>
            </g>
          )}
        </Frame>
      );
    }

    case "wa06v3": {
      return (
        <Frame>
          <line x1="20" y1="80" x2="240" y2="80" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          {/* Moving source S */}
          <circle cx="48" cy="68" r="8" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.5" />
          <text x="48" y="71" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S
          </text>
          <QArrow x1={59} y1={68} x2={88} y2={68} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x="74" y="60" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            v<Sub>s</Sub>
          </text>
          <text x="48" y="96" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            音源 f<Sub>0</Sub>
          </text>

          {/* Stationary observer O */}
          <circle cx="128" cy="68" r="6" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <text x="128" y="71" fontSize="8" fill={Q_INK} textAnchor="middle" fontWeight="600">
            O
          </text>
          <text x="128" y="96" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            静止観測者
          </text>

          {/* Moving reflector W */}
          <rect x="186" y="38" width="8" height="56" fill="#CBD5E1" stroke={Q_INK} strokeWidth="1.5" />
          <text x="190" y="31" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            W
          </text>
          <QArrow x1={198} y1={68} x2={228} y2={68} color={Q_ACCENT} width={1.4} head={4.8} />
          <text x="213" y="60" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            u
          </text>
          <text x="190" y="106" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            反射板
          </text>
        </Frame>
      );
    }

    case "wa07v1": {
      return (
        <Frame>
          {/* Sound line SO */}
          <line x1="56" y1="90" x2="206" y2="90" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="4 3" />
          {/* Source S */}
          <circle cx="56" cy="90" r="8" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.5" />
          <text x="56" y="93" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S
          </text>
          <text x="56" y="112" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            音源 f<Sub>0</Sub>
          </text>
          {/* Velocity vector vs at angle θ */}
          <QArrow x1={63} y1={84} x2={108} y2={46} color={Q_ACCENT} width={1.6} head={5.2} />
          <text x="96" y="42" fontSize="8.5" fill={Q_ACCENT}>
            v<Sub>s</Sub>
          </text>
          <path d="M84,90 A28,28 0 0 0 77,72" fill="none" stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="89" y="81" fontSize="8.5" fill={Q_ACCENT}>
            θ
          </text>

          {/* Wind vector w along S -> O */}
          <QArrow x1={112} y1={110} x2={162} y2={110} color={Q_MUTED} width={1.4} head={4.8} />
          <text x="137" y="124" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            風 w
          </text>

          {/* Stationary observer O */}
          <circle cx="206" cy="90" r="6.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <text x="206" y="93" fontSize="8" fill={Q_INK} textAnchor="middle" fontWeight="600">
            O
          </text>
          <text x="206" y="112" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            静止観測者
          </text>
        </Frame>
      );
    }

    case "wa07v2": {
      // Verbatim WA-07.v2: S stationary, O moving at 60° from O->S (toward S), wind w from O->S
      return (
        <Frame>
          {/* Sound line SO */}
          <line x1="56" y1="92" x2="204" y2="92" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="4 3" />
          {/* Stationary source S */}
          <circle cx="56" cy="92" r="8" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.5" />
          <text x="56" y="95" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S
          </text>
          <text x="56" y="113" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            静止音源 f<Sub>0</Sub>
          </text>

          {/* Moving observer O */}
          <circle cx="204" cy="92" r="6.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <text x="204" y="95" fontSize="8" fill={Q_INK} textAnchor="middle" fontWeight="600">
            O
          </text>
          <text x="204" y="113" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            観測者
          </text>

          {/* Velocity vector vo pointing up-left at 60° from O->S */}
          <QArrow x1={200} y1={86} x2={173} y2={39} color={Q_ACCENT} width={1.6} head={5.2} />
          <text x="164" y="42" fontSize="8.5" fill={Q_ACCENT} textAnchor="end">
            v<Sub>o</Sub>
          </text>
          <path d="M174,92 A30,30 0 0 1 189,66" fill="none" stroke={Q_ACCENT} strokeWidth="1.1" />
          <text x="169" y="75" fontSize="8.2" fill={Q_ACCENT} textAnchor="end">
            60°
          </text>

          {/* Wind vector w from O -> S (headwind to sound) */}
          <QArrow x1={162} y1={110} x2={108} y2={110} color={Q_MUTED} width={1.4} head={4.8} />
          <text x="135" y="124" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            風 w (O→S)
          </text>
        </Frame>
      );
    }

    case "wa07v3": {
      return (
        <Frame>
          {/* Horizontal trajectory */}
          <line x1="24" y1="44" x2="236" y2="44" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="4 3" />
          {/* Moving source S */}
          <circle cx="88" cy="44" r="7.5" fill={Q_FILL} stroke={Q_ACCENT} strokeWidth="1.5" />
          <text x="88" y="47" fontSize="8.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S
          </text>
          <QArrow x1={98} y1={44} x2={132} y2={44} color={Q_ACCENT} width={1.5} head={5} />
          <text x="115" y="34" fontSize="8.5" fill={Q_ACCENT} textAnchor="middle">
            v<Sub>s</Sub>
          </text>

          {/* Perpendicular distance h to O */}
          <line x1="158" y1="44" x2="158" y2="104" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          <polyline points="158,52 166,52 166,44" fill="none" stroke={Q_GUIDE} strokeWidth="0.9" />
          <DimLineV x={174} y1={44} y2={104} label="h" />

          {/* Observer O */}
          <circle cx="158" cy="104" r="6.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <text x="158" y="107" fontSize="8" fill={Q_INK} textAnchor="middle" fontWeight="600">
            O
          </text>
          <text x="158" y="122" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            静止観測者
          </text>
        </Frame>
      );
    }

    case "wa08v1":
    case "wa08v2": {
      const isSame = variant === "wa08v1";
      return (
        <Frame>
          {/* Faint source wave hint rings (no hyperbolas!) */}
          <circle cx="72" cy="68" r="14" fill="none" stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2 2" />
          <circle cx="188" cy="68" r="14" fill="none" stroke={Q_GUIDE} strokeWidth="0.7" strokeDasharray="2 2" />
          {/* Segment S1-S2 */}
          <line x1="72" y1="68" x2="188" y2="68" stroke={Q_INK} strokeWidth="1.2" />
          <circle cx="72" cy="68" r="4" fill={Q_ACCENT} />
          <circle cx="188" cy="68" r="4" fill={isSame ? Q_ACCENT : "#FFFFFF"} stroke={Q_ACCENT} strokeWidth="1.6" />
          <text x={72} y={50} fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S<Sub>1</Sub>
          </text>
          <text x={188} y={50} fontSize="9" fill={Q_INK} textAnchor="middle" fontWeight="600">
            S<Sub>2</Sub>
          </text>
          <DimLineH
            x1={72}
            x2={188}
            y={94}
            label={isSame ? "d = 6.0 m" : "d = 5.0 m"}
            labelY={106}
          />
          <text x="130" y="28" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            {isSame ? "同位相（波長 λ = 2.0 m）" : "逆位相（波長 λ = 2.0 m）"}
          </text>
        </Frame>
      );
    }

    case "wa08v3": {
      return (
        <Frame>
          <circle cx={130} cy={70} r={50} fill="none" stroke={Q_ACCENT} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1="112" y1="70" x2="148" y2="70" stroke={Q_INK} strokeWidth="1" />
          <circle cx="112" cy="70" r="3.4" fill={Q_ACCENT} />
          <circle cx="148" cy="70" r="3.4" fill={Q_ACCENT} />
          <text x="108" y="61" fontSize="8.2" fill={Q_INK} textAnchor="end">
            S<Sub>1</Sub>
          </text>
          <text x="152" y="61" fontSize="8.2" fill={Q_INK}>
            S<Sub>2</Sub>
          </text>
          <text x="130" y="84" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            d
          </text>
          <text x="190" y="34" fontSize="8.2" fill={Q_ACCENT}>
            R ≫ d
          </text>
          <text x="130" y="129" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            同位相・十分大きな円周
          </text>
        </Frame>
      );
    }

    case "wa09v1":
    case "wa09v2": {
      const isV1 = variant === "wa09v1";
      // V1: glass (n1=3/2) -> water (n2=4/3), θ1=60°; V2: water (n1=4/3) -> glass (n2=3/2), θ1=80°
      const rayX = isV1 ? 66 : 44;
      const rayY = isV1 ? 34 : 55;
      return (
        <Frame>
          {/* Media */}
          <rect x="24" y="16" width="212" height="54" fill={isV1 ? Q_FILL : "#FFFFFF"} />
          <rect x="24" y="70" width="212" height="54" fill={isV1 ? "#FFFFFF" : Q_FILL} />
          <line x1="24" y1="70" x2="236" y2="70" stroke={Q_INK} strokeWidth="1.5" />
          {/* Normal */}
          <line x1="130" y1="20" x2="130" y2="120" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3 2.5" />
          {/* Incident ray (no refracted/reflected spoiler) */}
          <QArrow x1={rayX} y1={rayY} x2={130} y2={70} color={Q_ACCENT} width={1.7} head={5.2} />
          {isV1 ? (
            <path d="M130,48 A22,22 0 0 0 111,59" fill="none" stroke={Q_ACCENT} strokeWidth="1.1" />
          ) : (
            <path d="M130,44 A26,26 0 0 0 105,65" fill="none" stroke={Q_ACCENT} strokeWidth="1.1" />
          )}
          <text x={isV1 ? 115 : 108} y={isV1 ? 45 : 49} fontSize="8.5" fill={Q_ACCENT} textAnchor="end">
            θ<Sub>1</Sub>
          </text>
          <text x="228" y="34" fontSize="8.5" fill={Q_INK} textAnchor="end">
            {isV1 ? (
              <>
                ガラス n<Sub>1</Sub>
              </>
            ) : (
              <>
                水 n<Sub>1</Sub>
              </>
            )}
          </text>
          <text x="228" y="106" fontSize="8.5" fill={Q_INK} textAnchor="end">
            {isV1 ? (
              <>
                水 n<Sub>2</Sub>
              </>
            ) : (
              <>
                ガラス n<Sub>2</Sub>
              </>
            )}
          </text>
        </Frame>
      );
    }

    case "wa09v3": {
      return (
        <Frame>
          {/* Glass block */}
          <rect x="88" y="32" width="136" height="72" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <text x="216" y="94" fontSize="8.5" fill={Q_INK} textAnchor="end">
            ガラス n
          </text>
          <text x="48" y="30" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            空気 n<Sub>0</Sub>
          </text>
          {/* Normal at left end face */}
          <line x1="56" y1="68" x2="116" y2="68" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          {/* Incident ray in air hitting left face */}
          <QArrow x1={42} y1={98} x2={88} y2={68} color={Q_ACCENT} width={1.6} head={5} />
          {/* Refracted ray inside going to top face (stops at top face) */}
          <QArrow x1={88} y1={68} x2={156} y2={32} color={Q_ACCENT} width={1.5} head={5} />
          {/* Angles θ0 and r */}
          <path d="M68,68 A20,20 0 0 0 71,79" fill="none" stroke={Q_ACCENT} strokeWidth="1" />
          <text x={60} y={77} fontSize="8.2" fill={Q_ACCENT} textAnchor="end">
            θ<Sub>0</Sub>
          </text>
          <path d="M108,68 A20,20 0 0 0 105,59" fill="none" stroke={Q_ACCENT} strokeWidth="1" />
          <text x="113" y="61" fontSize="8.2" fill={Q_ACCENT}>
            r
          </text>
          {/* Normal at top face hit point */}
          <line x1="156" y1="18" x2="156" y2="54" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
        </Frame>
      );
    }

    case "wa10v1": {
      return <DoubleSlitDiagram slabPos="upper" inWater={false} />;
    }

    case "wa10v2": {
      return <DoubleSlitDiagram slabPos="lower" inWater={false} />;
    }

    case "wa10v3": {
      return <DoubleSlitDiagram slabPos="upper" inWater={true} />;
    }

    case "wa11": {
      const slits = [32, 46, 60, 74, 88, 102];
      return (
        <Frame>
          {/* Parallel incident rays */}
          {[39, 53, 67, 81, 95].map((y) => (
            <QArrow key={y} x1={26} y1={y} x2={72} y2={y} color={Q_ACCENT} width={1.2} head={4.4} />
          ))}
          <text x="48" y="28" fontSize="8.5" fill={Q_INK} textAnchor="middle">
            光 λ
          </text>

          {/* Diffraction grating bars */}
          {slits.map((y) => (
            <line key={y} x1="84" y1={y - 4} x2="84" y2={y + 4} stroke={Q_INK} strokeWidth="2.4" />
          ))}
          <text x="84" y="18" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            回折格子
          </text>
          <DimLineV x={98} y1={60} y2={74} label="d" />

          {/* Screen */}
          <line x1="214" y1="18" x2="214" y2="116" stroke={Q_INK} strokeWidth="2" />
          <text x="214" y="128" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            スクリーン
          </text>
          <DimLineH x1={84} x2={214} y={114} label="L" labelY={124} />
        </Frame>
      );
    }

    case "wa12": {
      return (
        <Frame>
          {/* 3-layer thin film */}
          <rect x="30" y="18" width="200" height="32" fill="#FFFFFF" />
          <rect x="30" y="50" width="200" height="32" fill={Q_FILL} />
          <rect x="30" y="82" width="200" height="34" fill="#E2E8F0" />
          <line x1="30" y1="50" x2="230" y2="50" stroke={Q_INK} strokeWidth="1.3" />
          <line x1="30" y1="82" x2="230" y2="82" stroke={Q_INK} strokeWidth="1.3" />

          {/* Nearly vertical incident ray (NO phase-shift labels!) */}
          <line x1="122" y1="20" x2="122" y2="96" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="3 2.5" />
          <QArrow x1={116} y1={22} x2={122} y2={50} color={Q_ACCENT} width={1.6} head={5} />
          <text x="108" y="34" fontSize="8.2" fill={Q_INK} textAnchor="end">
            光 λ
          </text>

          {/* Layer labels */}
          <text x="220" y="38" fontSize="8.5" fill={Q_INK} textAnchor="end">
            n<Sub>1</Sub>
          </text>
          <text x="220" y="69" fontSize="8.5" fill={Q_INK} textAnchor="end">
            薄膜 n<Sub>2</Sub>
          </text>
          <text x="220" y="102" fontSize="8.5" fill={Q_INK} textAnchor="end">
            n<Sub>3</Sub>
          </text>
          <DimLineV x={44} y1={50} y2={82} label="d" />
        </Frame>
      );
    }

    case "wa13v1": {
      return <NewtonRingDiagram liquid={false} />;
    }

    case "wa13v2": {
      return <NewtonRingDiagram liquid={true} />;
    }

    case "wa13v3": {
      return (
        <Frame>
          {/* Incident light from above */}
          <QArrow x1={88} y1={16} x2={88} y2={42} color={Q_ACCENT} width={1.2} head={4.5} />
          <QArrow x1={130} y1={16} x2={130} y2={42} color={Q_ACCENT} width={1.2} head={4.5} />
          <QArrow x1={172} y1={16} x2={172} y2={42} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x="180" y="28" fontSize="8.5" fill={Q_INK}>
            単色光 λ
          </text>

          {/* Bottom flat glass plate */}
          <rect x="38" y="88" width="184" height="14" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          {/* Foil at right end */}
          <rect x="208" y="70" width="12" height="18" fill="#64748B" stroke={Q_INK} strokeWidth="1" />
          <text x="226" y="82" fontSize="8.5" fill={Q_INK}>
            D
          </text>
          {/* Top tilted flat glass plate */}
          <polygon points="38,88 220,70 218.5,56 36.5,74" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.3" />
          <text x={170} y={85} fontSize="7.6" fill={Q_MUTED} textAnchor="middle">
            くさび形空気層
          </text>
          <DimLineH x1={38} x2={220} y={114} label="L" labelY={125} />
        </Frame>
      );
    }

    case "wa14v1": {
      return (
        <Frame>
          <line x1="20" y1="70" x2="240" y2="70" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="4 3" />
          {/* Concave lens */}
          <ConcaveLensShape x={144} />
          <text x="144" y="25" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            凹レンズ (f)
          </text>
          {/* Focal marks */}
          <circle cx="96" cy="70" r="2" fill={Q_MUTED} />
          <text x="96" y="82" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            F
          </text>
          <circle cx="192" cy="70" r="2" fill={Q_MUTED} />
          <text x="192" y="82" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            F&apos;
          </text>
          {/* Object arrow */}
          <QArrow x1={66} y1={70} x2={66} y2={40} color={Q_INK} width={1.8} head={5.5} />
          <text x="66" y="34" fontSize="8" fill={Q_INK} textAnchor="middle">
            物体
          </text>
          <DimLineH x1={66} x2={144} y={116} label="a" labelY={126} />
        </Frame>
      );
    }

    case "wa14v2":
    case "wa14v3": {
      const secondConvex = variant === "wa14v3";
      return (
        <Frame>
          <line x1="20" y1="70" x2="240" y2="70" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="4 3" />
          {/* Object */}
          <QArrow x1={48} y1={70} x2={48} y2={42} color={Q_INK} width={1.8} head={5.5} />
          <text x="48" y="36" fontSize="8" fill={Q_INK} textAnchor="middle">
            物体
          </text>
          {/* Lens L1 (convex) */}
          <ConvexLensShape x={112} />
          <text x="112" y="25" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            L<Sub>1</Sub> (f<Sub>1</Sub>)
          </text>
          {/* Lens L2 */}
          {secondConvex ? <ConvexLensShape x={182} /> : <ConcaveLensShape x={182} />}
          <text x="182" y="25" fontSize="8.2" fill={Q_INK} textAnchor="middle">
            L<Sub>2</Sub> (f<Sub>2</Sub>)
          </text>
          <DimLineH
            x1={48}
            x2={112}
            y={114}
            label={
              <>
                a<Sub>1</Sub>
              </>
            }
            labelY={125}
          />
          <DimLineH x1={112} x2={182} y={114} label="d" labelY={125} />
        </Frame>
      );
    }

    case "wa15v1":
    case "wa15v2": {
      const hasSubstrate = variant === "wa15v2";
      return (
        <Frame>
          {/* 3-layer thin film */}
          <rect x={30} y={18} width={200} height={32} fill="#FFFFFF" />
          <rect x={30} y={50} width={200} height={34} fill={Q_FILL} />
          <rect x={30} y={84} width={200} height={32} fill={hasSubstrate ? "#E2E8F0" : "#FFFFFF"} />
          <line x1={30} y1={50} x2={230} y2={50} stroke={Q_INK} strokeWidth={1.3} />
          <line x1={30} y1={84} x2={230} y2={84} stroke={Q_INK} strokeWidth={1.3} />

          {/* Normal line */}
          <line x1={126} y1={18} x2={126} y2={66} stroke={Q_GUIDE} strokeWidth={0.9} strokeDasharray="3 2.5" />
          {/* Oblique incident ray entering at angle i (NO 2nd cos r spoiler!) */}
          <QArrow x1={88} y1={20} x2={126} y2={50} color={Q_ACCENT} width={1.7} head={5} />
          <path d="M126,28 A22,22 0 0 0 109,36" fill="none" stroke={Q_ACCENT} strokeWidth={1.1} />
          <text x={114} y={27} fontSize="8.5" fill={Q_ACCENT} textAnchor="end">
            i
          </text>
          <text x={78} y={30} fontSize="8" fill={Q_INK} textAnchor="end">
            光 λ
          </text>

          {/* Layer labels */}
          <text x={220} y={38} fontSize="8.5" fill={Q_INK} textAnchor="end">
            空気 n<Sub>0</Sub>
          </text>
          <text x={220} y={70} fontSize="8.5" fill={Q_INK} textAnchor="end">
            薄膜 n
          </text>
          <text x={220} y={104} fontSize="8.5" fill={Q_INK} textAnchor="end">
            {hasSubstrate ? (
              <>
                ガラス n<Sub>g</Sub>
              </>
            ) : (
              <>
                空気 n<Sub>0</Sub>
              </>
            )}
          </text>
          <DimLineV x={44} y1={50} y2={84} label="d" />
        </Frame>
      );
    }

    default:
      return null;
  }
}

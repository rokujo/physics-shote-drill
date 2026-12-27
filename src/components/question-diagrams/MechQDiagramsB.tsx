import React from "react";
import {
  Q_ACCENT,
  Q_FILL,
  Q_GUIDE,
  Q_INK,
  Q_MUTED,
  QArrow,
  QHatchWall,
  QSpring,
  type QuestionDiagramSpec,
} from "./shared";

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <tspan baselineShift="sub" fontSize="70%">
      {children}
    </tspan>
  );
}

export const MECH_B_Q_MAP: Record<string, QuestionDiagramSpec> = {
  "ME-18.v1": {
    group: "mechB",
    variant: "me18v1",
    alt: "滑らかな水平面上でばね付き物体Bへ向かって進む物体A",
  },
  "ME-18.v2": {
    group: "mechB",
    variant: "me18v2",
    alt: "自然長のばねでつながれた2物体A・Bを逆向きに打ち出す様子",
  },
  "ME-18.v3": {
    group: "mechB",
    variant: "me18v3",
    alt: "自然長のばねでつながれた物体A・Bを同じ右向きに速さ3v₀・v₀で滑らせる様子",
  },
  "ME-19.v1": {
    group: "mechB",
    variant: "me19v1",
    alt: "静止した粗い上面の板Bへ向かって進む小物体A",
  },
  "ME-19.v2": {
    group: "mechB",
    variant: "me19v2",
    alt: "静止した長さLminの板Bの左端から右向きに滑らせる小物体A",
  },
  "ME-19.v3": {
    group: "mechB",
    variant: "me19v3",
    alt: "左向きに動く板Bの上面で右向きに進む小物体A",
  },
  "ME-20.v1": {
    group: "mechB",
    variant: "me20v1",
    alt: "天井から長さLの糸でつるされた小球の円錐振り子",
  },
  "ME-20.v2": {
    group: "mechB",
    variant: "me20v2",
    alt: "傾斜角θのバンク上を半径rで水平円運動する車",
  },
  "ME-20.v3": {
    group: "mechB",
    variant: "me20v3",
    alt: "水平と角θをなす逆さ円錐の内壁の高さhで水平円運動する小球",
  },
  "ME-21.v1": {
    group: "mechB",
    variant: "me21v1",
    alt: "長さLの糸でつるした小球に最下点で水平初速v₀を与える鉛直円運動",
  },
  "ME-21.v2": {
    group: "mechB",
    variant: "me21v2",
    alt: "滑らかな曲面の高さhから半径Rの円筒内壁へ進入する小球",
  },
  "ME-21.v3": {
    group: "mechB",
    variant: "me21v3",
    alt: "長さLの軽い棒に取り付けた小球に最下点で初速v₀を与える鉛直円運動",
  },
  "ME-22.v1": {
    group: "mechB",
    variant: "me22v1",
    alt: "半径Rの滑らかな半球の頂上に置かれた小物体",
  },
  "ME-22.v2": {
    group: "mechB",
    variant: "me22v2",
    alt: "半径Rの滑らかな円筒の頂上から水平初速v₀で滑る小物体",
  },
  "ME-22.v3": {
    group: "mechB",
    variant: "me22v3",
    alt: "半径Rの滑らかな半球面上の角θ₀=60°の位置に置かれた小物体",
  },
  "ME-23.v1": {
    group: "mechB",
    variant: "me23v1",
    alt: "上向きに加速度aで上昇するエレベーターと天井のばねばかり・おもり",
  },
  "ME-23.v2": {
    group: "mechB",
    variant: "me23v2",
    alt: "右向きに加速度aで進む電車内で左に角θ傾いた振り子",
  },
  "ME-23.v3": {
    group: "mechB",
    variant: "me23v3",
    alt: "上昇しながら下向きに加速度aで減速するエレベーター内の体重計に乗る人",
  },
  "ME-24.v1": {
    group: "mechB",
    variant: "me24v1",
    alt: "右向きに加速度a₀で動く右下がりの滑らかな斜面と小物体",
  },
  "ME-24.v2": {
    group: "mechB",
    variant: "me24v2",
    alt: "左向きに加速度a₀で動く右下がりの滑らかな斜面と小物体",
  },
  "ME-24.v3": {
    group: "mechB",
    variant: "me24v3",
    alt: "右向きに加速度a₀で動く傾斜角45°の粗い斜面と小物体",
  },
  "ME-25.v1": {
    group: "mechB",
    variant: "me25v1",
    alt: "天井からつるしたばね定数kのばねとおもり、下向きのx軸",
  },
  "ME-25.v2": {
    group: "mechB",
    variant: "me25v2",
    alt: "左右の壁にばねk₁とばねk₂で挟まれた小物体",
  },
  "ME-25.v3": {
    group: "mechB",
    variant: "me25v3",
    alt: "斜面の上端に固定されたばねkにつながれた小物体",
  },
  "ME-27.v1": {
    group: "mechB",
    variant: "me27v1",
    alt: "左壁のばねkをdだけ押し縮めて接した2物体A・B",
  },
  "ME-27.v2": {
    group: "mechB",
    variant: "me27v2",
    alt: "床に立てた鉛直ばねk上の皿Aと、その上に乗る物体B",
  },
  "ME-27.v3": {
    group: "mechB",
    variant: "me27v3",
    alt: "斜面下端に固定したばねkにつながれた物体Aと接する物体B",
  },
  "ME-28.v1": {
    group: "mechB",
    variant: "me28",
    alt: "動摩擦係数μ'の粗い水平面上でばねkを自然長より右に引いた物体m",
  },
  "ME-28.v2": {
    group: "mechB",
    variant: "me28v2",
    alt: "動摩擦係数μ'の粗い水平面上でばねkを自然長より左に縮め右向きに動き出す物体m",
  },
  "ME-28.v3": {
    group: "mechB",
    variant: "me28",
    alt: "動摩擦係数μ'の粗い水平面上でばねkを自然長より右に引いた物体m",
  },
  "ME-29.v1": {
    group: "mechB",
    variant: "me29v1",
    alt: "密度ρの広い液体に直立して浮かぶ断面積S・高さHの直方体",
  },
  "ME-29.v2": {
    group: "mechB",
    variant: "me29v2",
    alt: "密度ρの広い液体に深さh₀まで沈んで浮かぶ全長Hの円柱",
  },
  "ME-29.v3": {
    group: "mechB",
    variant: "me29v3",
    alt: "ばね定数kの鉛直ばねからつるされ密度ρの液体に一部沈む円柱",
  },
  "ME-30": {
    group: "mechB",
    variant: "me30",
    alt: "支点の下dの位置に釘がある長さLの単振り子",
  },
  "ME-31": {
    group: "mechB",
    variant: "me31",
    alt: "半径Rの地球のまわりを半径rの円軌道で回る人工衛星",
  },
  "ME-32": {
    group: "mechB",
    variant: "me32",
    alt: "近地点距離r₁・遠地点距離r₂の楕円軌道を描く天体運動",
  },
  "ME-34.v1": {
    group: "mechB",
    variant: "me34v1",
    alt: "東向きに速さvで進み北向きに速さvで飛ぶボール",
  },
  "ME-34.v2": {
    group: "mechB",
    variant: "me34v2",
    alt: "鉛直壁に法線と角θで入射し反射するボール",
  },
  "ME-34.v3": {
    group: "mechB",
    variant: "me34v3",
    alt: "+x向きに速さvで進み120°曲がるボール",
  },
};

export function MechQDiagramB({ variant }: { variant: string }) {
  switch (variant) {
    case "me18v1":
      return (
        <g>
          <line x1="18" y1="102" x2="242" y2="102" stroke={Q_INK} strokeWidth="1.5" />
          <rect x="34" y="74" width="32" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="50" y="92" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="50" y="67" fontSize="9.5" fill={Q_MUTED} textAnchor="middle">
            m<Sub>A</Sub>
          </text>
          <QArrow x1={69} y1={88} x2={106} y2={88} />
          <text x="87" y="80" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
          <line x1="138" y1="82" x2="138" y2="94" stroke={Q_INK} strokeWidth="1.4" />
          <QSpring x1={138} y1={88} x2={184} y2={88} coils={6} amp={4.5} />
          <text x="161" y="76" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <rect x="184" y="74" width="34" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="201" y="92" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="201" y="67" fontSize="9.5" fill={Q_MUTED} textAnchor="middle">
            m<Sub>B</Sub> (静止)
          </text>
          <text x="130" y="120" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            滑らかな水平面
          </text>
        </g>
      );

    case "me18v2":
      return (
        <g>
          <line x1="18" y1="102" x2="242" y2="102" stroke={Q_INK} strokeWidth="1.5" />
          <QArrow x1={66} y1={88} x2={52} y2={88} />
          <text x="48" y="79" fontSize="9.2" fill={Q_ACCENT} textAnchor="middle">
            2.0 m/s
          </text>
          <rect x="68" y="74" width="32" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="84" y="92" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="84" y="67" fontSize="9.2" fill={Q_MUTED} textAnchor="middle">
            m<Sub>A</Sub>
          </text>
          <QSpring x1={100} y1={88} x2={158} y2={88} coils={7} amp={4.5} />
          <text x="129" y="74" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <text x="129" y="116" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            自然長
          </text>
          <rect x="158" y="70" width="40" height="32" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="178" y="90" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="178" y="63" fontSize="9.2" fill={Q_MUTED} textAnchor="middle">
            m<Sub>B</Sub>
          </text>
          <QArrow x1={200} y1={86} x2={240} y2={86} />
          <text x="219" y="77" fontSize="9.2" fill={Q_ACCENT} textAnchor="middle">
            6.0 m/s
          </text>
        </g>
      );

    case "me18v3":
      return (
        <g>
          <line x1="18" y1="102" x2="242" y2="102" stroke={Q_INK} strokeWidth="1.5" />
          <QArrow x1={30} y1={56} x2={90} y2={56} />
          <text x="60" y="49" fontSize="10" fill={Q_ACCENT} textAnchor="middle">
            3v<Sub>0</Sub>
          </text>
          <rect x="44" y="74" width="32" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="60" y="92" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="60" y="116" fontSize="9.2" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QSpring x1={76} y1={88} x2={146} y2={88} coils={8} amp={4.5} />
          <text x="111" y="75" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <text x="111" y="116" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            自然長
          </text>
          <rect x="146" y="74" width="32" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="162" y="92" fontSize="11" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="162" y="116" fontSize="9.2" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={181} y1={88} x2={201} y2={88} />
          <text x="191" y="79" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
        </g>
      );

    case "me19v1":
      return (
        <g>
          <line x1="18" y1="108" x2="242" y2="108" stroke={Q_INK} strokeWidth="1.5" />
          <rect x="18" y="92" width="62" height="16" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <rect x="82" y="92" width="142" height="16" fill="#E6E9ED" stroke={Q_INK} strokeWidth="1.4" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = 88 + i * 10;
            return <line key={i} x1={x} y1="92" x2={x - 3} y2="95.5" stroke={Q_GUIDE} strokeWidth="0.9" />;
          })}
          <rect x="34" y="70" width="26" height="22" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="47" y="85" fontSize="10.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="47" y="63" fontSize="9.5" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={63} y1={81} x2={100} y2={81} />
          <text x="82" y="73" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
          <text x="190" y="82" fontSize="9" fill={Q_MUTED} textAnchor="middle">
            粗い面 μ&apos;
          </text>
          <text x="153" y="122" fontSize="9.5" fill={Q_INK} textAnchor="middle">
            B (M, 静止)
          </text>
        </g>
      );

    case "me19v2":
      return (
        <g>
          <line x1="18" y1="104" x2="242" y2="104" stroke={Q_INK} strokeWidth="1.5" />
          <rect x="74" y="88" width="146" height="16" fill="#E6E9ED" stroke={Q_INK} strokeWidth="1.4" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = 80 + i * 10;
            return <line key={i} x1={x} y1="88" x2={x - 3} y2="91.5" stroke={Q_GUIDE} strokeWidth="0.9" />;
          })}
          <rect x="74" y="66" width="26" height="22" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="87" y="81" fontSize="10.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="87" y="59" fontSize="9.5" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={103} y1={77} x2={140} y2={77} />
          <text x="122" y="69" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
          <text x="188" y="77" fontSize="9" fill={Q_MUTED} textAnchor="middle">
            粗い面 μ&apos;
          </text>
          <text x="192" y="99" fontSize="8.8" fill={Q_INK} textAnchor="middle">
            B (M, 静止)
          </text>
          <line x1="74" y1="106" x2="74" y2="122" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="220" y1="106" x2="220" y2="122" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={130} y1={117} x2={76} y2={117} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={164} y1={117} x2={218} y2={117} color={Q_MUTED} width={1} head={4} />
          <text x="147" y="121" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            L<Sub>min</Sub>
          </text>
        </g>
      );

    case "me19v3":
      return (
        <g>
          <line x1="18" y1="104" x2="242" y2="104" stroke={Q_INK} strokeWidth="1.5" />
          <rect x="74" y="88" width="150" height="16" fill="#E6E9ED" stroke={Q_INK} strokeWidth="1.4" />
          {Array.from({ length: 14 }, (_, i) => {
            const x = 80 + i * 10;
            return <line key={i} x1={x} y1="88" x2={x - 3} y2="91.5" stroke={Q_GUIDE} strokeWidth="0.9" />;
          })}
          <QArrow x1={71} y1={96} x2={53} y2={96} />
          <text x="62" y="87" fontSize="9.2" fill={Q_ACCENT} textAnchor="middle">
            1.0 m/s
          </text>
          <rect x="92" y="66" width="26" height="22" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="105" y="81" fontSize="10.5" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="105" y="59" fontSize="9.5" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={121} y1={77} x2={175} y2={77} />
          <text x="148" y="69" fontSize="9.2" fill={Q_ACCENT} textAnchor="middle">
            3.0 m/s
          </text>
          <text x="200" y="79" fontSize="9" fill={Q_MUTED} textAnchor="middle">
            μ&apos;
          </text>
          <text x="149" y="120" fontSize="9.5" fill={Q_INK} textAnchor="middle">
            B (M)
          </text>
        </g>
      );

    case "me20v1":
      return (
        <g>
          <QHatchWall x1={88} y1={20} x2={172} y2={20} count={9} dx={-3} dy={-5} />
          <circle cx="130" cy="20" r="2.2" fill={Q_INK} />
          <line x1="130" y1="20" x2="130" y2="98" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,3" />
          <ellipse
            cx="130"
            cy="96"
            rx="56"
            ry="14"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1.1"
            strokeDasharray="4,3"
          />
          <path d="M 130 46 A 26 26 0 0 0 146 41" fill="none" stroke={Q_INK} strokeWidth="1.0" />
          <text x="142" y="56" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            θ
          </text>
          <line x1="130" y1="20" x2="186" y2="96" stroke={Q_INK} strokeWidth="1.4" />
          <text x="166" y="54" fontSize="10" fill={Q_INK} fontStyle="italic">
            L
          </text>
          <QArrow x1={112} y1={109} x2={146} y2={110} color={Q_ACCENT} width={1.2} head={4.5} />
          <circle cx="186" cy="96" r="7" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="199" y="100" fontSize="10" fill={Q_INK} fontStyle="italic">
            m
          </text>
        </g>
      );

    case "me20v2":
      return (
        <g>
          <line x1="48" y1="22" x2="48" y2="120" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,3" />
          <line x1="28" y1="114" x2="234" y2="114" stroke={Q_GUIDE} strokeWidth="1" />
          <polygon points="108,114 228,50 228,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <path d="M 134 114 A 26 26 0 0 0 131 102" fill="none" stroke={Q_INK} strokeWidth="1.0" />
          <text x="139" y="109" fontSize="9.5" fill={Q_INK} fontStyle="italic">
            θ
          </text>
          <line x1="48" y1="75" x2="168" y2="75" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,3" />
          <rect x="48" y="75" width="5" height="5" fill="none" stroke={Q_GUIDE} strokeWidth="0.9" />
          <line x1="169" y1="56" x2="169" y2="70" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={102} y1={60} x2={50} y2={60} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={118} y1={60} x2={168} y2={60} color={Q_MUTED} width={1} head={4} />
          <text x="110" y="63" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            r
          </text>
          <g transform="translate(171,77.9) rotate(-28.1)">
            <rect x="-12" y="-10" width="24" height="10" rx="2" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
            <circle cx="-7" cy="0" r="2.2" fill={Q_INK} />
            <circle cx="7" cy="0" r="2.2" fill={Q_INK} />
          </g>
          <text x="181" y="61" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <text x="48" y="18" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            中心軸
          </text>
        </g>
      );

    case "me20v3":
      return (
        <g>
          <ellipse cx="130" cy="28" rx="72" ry="9" fill="none" stroke={Q_INK} strokeWidth="1.2" />
          <line x1="58" y1="28" x2="130" y2="116" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="202" y1="28" x2="130" y2="116" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="130" y1="18" x2="130" y2="116" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <line x1="56" y1="116" x2="220" y2="116" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <path d="M 154 116 A 24 24 0 0 0 146 97" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="157" y="108" fontSize="9.5" fill={Q_INK} fontStyle="italic">
            θ
          </text>
          <ellipse
            cx="130"
            cy="60.2"
            rx="37.9"
            ry="10"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1.1"
            strokeDasharray="4,3"
          />
          <circle cx="167.9" cy="60.2" r="6" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="184" y="57" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <line x1="174" y1="60.2" x2="220" y2="60.2" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={214} y1={84} x2={214} y2={62} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={214} y1={96} x2={214} y2={114} color={Q_MUTED} width={1} head={4} />
          <text x="223" y="93" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            h
          </text>
        </g>
      );

    case "me21v1":
      return (
        <g>
          <circle
            cx="130"
            cy="68"
            r="42"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1.1"
            strokeDasharray="4,3"
          />
          <circle cx="130" cy="68" r="2.6" fill={Q_INK} />
          <line x1="130" y1="68" x2="130" y2="110" stroke={Q_INK} strokeWidth="1.4" />
          <text x="122" y="91" fontSize="10" fill={Q_INK} textAnchor="end" fontStyle="italic">
            L
          </text>
          <circle cx="130" cy="110" r="6.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="126" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={139} y1={110} x2={178} y2={110} />
          <text x="159" y="102" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
        </g>
      );

    case "me21v2":
      return (
        <g>
          <line x1="24" y1="114" x2="226" y2="114" stroke={Q_INK} strokeWidth="1.4" />
          <path
            d="M 40 34 C 50 48, 70 114, 118 114 L 168 114"
            fill="none"
            stroke={Q_INK}
            strokeWidth="1.8"
          />
          <path d="M 168 114 A 38 38 0 1 0 130 76" fill="none" stroke={Q_INK} strokeWidth="1.8" />
          <circle cx="168" cy="76" r="2" fill={Q_INK} />
          <line x1="168" y1="76" x2="206" y2="76" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,2" />
          <text x="187" y="70" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            R
          </text>
          <circle cx="44.7" cy="30.6" r="5.8" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="53" y="25" fontSize="9.5" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <line x1="22" y1="34" x2="36" y2="34" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={26} y1={68} x2={26} y2={36} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={26} y1={80} x2={26} y2={112} color={Q_MUTED} width={1} head={4} />
          <text x="16" y="77" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            h
          </text>
        </g>
      );

    case "me21v3":
      return (
        <g>
          <circle
            cx="130"
            cy="68"
            r="42"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1.1"
            strokeDasharray="4,3"
          />
          <line x1="130" y1="68" x2="130" y2="110" stroke={Q_INK} strokeWidth="3.6" />
          <line x1="130" y1="68" x2="130" y2="110" stroke="#FFFFFF" strokeWidth="1.1" />
          <circle cx="130" cy="68" r="3.6" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="130" cy="68" r="1.2" fill={Q_INK} />
          <text x="121" y="91" fontSize="10" fill={Q_INK} textAnchor="end" fontStyle="italic">
            L
          </text>
          <text x="136" y="86" fontSize="8.2" fill={Q_MUTED} textAnchor="start">
            軽い棒
          </text>
          <circle cx="130" cy="110" r="6.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="126" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={139} y1={110} x2={178} y2={110} />
          <text x="159" y="102" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
        </g>
      );

    case "me22v1":
      return (
        <g>
          <QHatchWall x1={40} y1={114} x2={220} y2={114} count={15} dx={-4} dy={5} />
          <path d="M 62 114 A 68 68 0 0 1 198 114 Z" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="130" cy="114" r="2.2" fill={Q_INK} />
          <line x1="130" y1="114" x2="130" y2="34" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <line x1="130" y1="114" x2="82" y2="66" stroke={Q_INK} strokeWidth="1.1" strokeDasharray="3,2" />
          <text x="102" y="96" fontSize="10" fill={Q_INK} textAnchor="end" fontStyle="italic">
            R
          </text>
          <rect x="121" y="34" width="18" height="12" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="28" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <text x="138" y="105" fontSize="8.5" fill={Q_MUTED} textAnchor="middle">
            O
          </text>
        </g>
      );

    case "me22v2":
      return (
        <g>
          <QHatchWall x1={48} y1={118} x2={212} y2={118} count={14} dx={-4} dy={5} />
          <circle cx="130" cy="76" r="42" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="130" cy="76" r="2.2" fill={Q_INK} />
          <line x1="130" y1="76" x2="100" y2="106" stroke={Q_INK} strokeWidth="1.1" strokeDasharray="3,2" />
          <text x="111" y="91" fontSize="9.8" fill={Q_INK} textAnchor="end" fontStyle="italic">
            R
          </text>
          <rect x="121" y="22" width="18" height="12" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="114" y="27" fontSize="9.8" fill={Q_INK} textAnchor="end" fontStyle="italic">
            m
          </text>
          <QArrow x1={142} y1={28} x2={184} y2={28} />
          <text x="163" y="21" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v<Sub>0</Sub>
          </text>
          <text x="130" y="70" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            O
          </text>
        </g>
      );

    case "me22v3":
      return (
        <g>
          <QHatchWall x1={40} y1={114} x2={220} y2={114} count={15} dx={-4} dy={5} />
          <path d="M 62 114 A 68 68 0 0 1 198 114 Z" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="130" cy="114" r="2.2" fill={Q_INK} />
          <line x1="130" y1="114" x2="130" y2="30" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,3" />
          <line x1="130" y1="114" x2="188.9" y2="80" stroke={Q_INK} strokeWidth="1.1" strokeDasharray="3,2" />
          <text x="164" y="106" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            R
          </text>
          <path d="M 130 88 A 26 26 0 0 1 152.5 101" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="148" y="81" fontSize="8.8" fill={Q_INK} textAnchor="middle">
            θ<Sub>0</Sub>=60°
          </text>
          <g transform="translate(188.9,80) rotate(60)">
            <rect x="-8" y="-12" width="16" height="12" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          </g>
          <text x="208" y="70" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
        </g>
      );

    case "me23v1":
      return (
        <g>
          <line x1="130" y1="10" x2="130" y2="20" stroke={Q_INK} strokeWidth="1.6" />
          <rect x="78" y="20" width="104" height="98" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.6" />
          <rect x="120" y="26" width="20" height="36" fill="#FFFFFF" stroke={Q_MUTED} strokeWidth="1" />
          <QSpring x1={130} y1={20} x2={130} y2={62} coils={5} amp={4} />
          <line x1="130" y1="62" x2="130" y2="74" stroke={Q_INK} strokeWidth="1.3" />
          <rect x="116" y="74" width="28" height="22" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="89" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <text x="99" y="47" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            ばね
          </text>
          <text x="99" y="56" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            ばかり
          </text>
          <QArrow x1={198} y1={92} x2={198} y2={42} />
          <text x="210" y="70" fontSize="10.5" fill={Q_ACCENT} fontStyle="italic">
            a
          </text>
        </g>
      );

    case "me23v2":
      return (
        <g>
          <line x1="18" y1="112" x2="242" y2="112" stroke={Q_INK} strokeWidth="1.3" />
          <rect x="40" y="24" width="152" height="74" rx="4" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="72" cy="105" r="7" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="160" cy="105" r="7" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="128" cy="24" r="2.2" fill={Q_INK} />
          <line x1="128" y1="24" x2="128" y2="82" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <line x1="128" y1="24" x2="104" y2="73" stroke={Q_INK} strokeWidth="1.4" />
          <path d="M 128 50 A 26 26 0 0 1 116.6 47.4" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="121" y="62" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            θ
          </text>
          <circle cx="104" cy="73" r="6.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="90" y="77" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={198} y1={62} x2={240} y2={62} />
          <text x="219" y="54" fontSize="10.5" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            a
          </text>
        </g>
      );

    case "me23v3":
      return (
        <g>
          <line x1="126" y1="10" x2="126" y2="20" stroke={Q_INK} strokeWidth="1.6" />
          <rect x="74" y="20" width="104" height="98" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.6" />
          <rect x="102" y="106" width="48" height="12" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="126" y="115" fontSize="7.8" fill={Q_MUTED} textAnchor="middle">
            体重計
          </text>
          <circle cx="126" cy="52" r="7" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="126" y1="59" x2="126" y2="85" stroke={Q_INK} strokeWidth="1.6" />
          <line x1="112" y1="70" x2="140" y2="70" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="126" y1="85" x2="117" y2="106" stroke={Q_INK} strokeWidth="1.5" />
          <line x1="126" y1="85" x2="135" y2="106" stroke={Q_INK} strokeWidth="1.5" />
          <text x="148" y="68" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <QArrow x1={208} y1={90} x2={208} y2={52} color={Q_MUTED} width={1.2} head={4.5} />
          <text x="211" y="45" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            上昇（減速 a）
          </text>
        </g>
      );

    case "me24v1":
      return (
        <g>
          <line x1="18" y1="114" x2="242" y2="114" stroke={Q_INK} strokeWidth="1.4" />
          <polygon points="68,42 68,114 192,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <path d="M 166 114 A 26 26 0 0 1 169.5 101" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="159" y="109" fontSize="9.5" fill={Q_INK} textAnchor="end" fontStyle="italic">
            θ
          </text>
          <g transform="translate(122,73.3) rotate(30.1)">
            <rect x="-11" y="-15" width="22" height="15" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          </g>
          <text x="136" y="59" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <QArrow x1={196} y1={80} x2={238} y2={80} />
          <text x="217" y="72" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            a<Sub>0</Sub>
          </text>
          <text x="104" y="102" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            滑らかな斜面
          </text>
        </g>
      );

    case "me24v2":
      return (
        <g>
          <line x1="18" y1="114" x2="242" y2="114" stroke={Q_INK} strokeWidth="1.4" />
          <polygon points="94,42 94,114 218,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <path d="M 192 114 A 26 26 0 0 1 195.5 101" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="185" y="109" fontSize="9.5" fill={Q_INK} textAnchor="end" fontStyle="italic">
            θ
          </text>
          <g transform="translate(148,73.3) rotate(30.1)">
            <rect x="-11" y="-15" width="22" height="15" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          </g>
          <text x="162" y="59" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <QArrow x1={86} y1={80} x2={40} y2={80} />
          <text x="63" y="72" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            a<Sub>0</Sub>
          </text>
          <text x="130" y="102" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            滑らかな斜面
          </text>
        </g>
      );

    case "me24v3":
      return (
        <g>
          <line x1="18" y1="114" x2="242" y2="114" stroke={Q_INK} strokeWidth="1.4" />
          <polygon points="82,42 82,114 154,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          {Array.from({ length: 8 }, (_, i) => {
            const x = 86 + i * 8.6;
            const y = 46 + i * 8.6;
            return <line key={i} x1={x} y1={y} x2={x - 3} y2={y + 3} stroke={Q_GUIDE} strokeWidth="0.9" />;
          })}
          <path d="M 134 114 A 20 20 0 0 1 139.8 99.8" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="128" y="109" fontSize="8.5" fill={Q_INK} textAnchor="end">
            45°
          </text>
          <g transform="translate(118,78) rotate(45)">
            <rect x="-10" y="-14" width="20" height="14" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          </g>
          <text x="136" y="61" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <text x="148" y="88" fontSize="8.5" fill={Q_MUTED}>
            粗い面 μ
          </text>
          <QArrow x1={186} y1={78} x2={230} y2={78} />
          <text x="208" y="70" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            a<Sub>0</Sub>
          </text>
        </g>
      );

    case "me25v1":
      return (
        <g>
          <QHatchWall x1={88} y1={18} x2={152} y2={18} count={7} dx={-3} dy={-5} />
          <QSpring x1={120} y1={18} x2={120} y2={74} coils={6} amp={5} />
          <text x="103" y="49" fontSize="10" fill={Q_INK} fontStyle="italic">
            k
          </text>
          <rect x="104" y="74" width="32" height="24" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="120" y="90" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <line x1="138" y1="54" x2="162" y2="54" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,2" />
          <QArrow x1={162} y1={32} x2={162} y2={120} color={Q_GUIDE} width={1.1} head={4.8} />
          <line x1="158" y1="54" x2="166" y2="54" stroke={Q_INK} strokeWidth="1.1" />
          <text x="172" y="57" fontSize="8.8" fill={Q_INK}>
            0 (自然長)
          </text>
          <text x="172" y="121" fontSize="9.8" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
        </g>
      );

    case "me25v2":
      return (
        <g>
          <line x1="34" y1="92" x2="226" y2="92" stroke={Q_INK} strokeWidth="1.4" />
          <QHatchWall x1={34} y1={44} x2={34} y2={92} count={6} dx={-5} dy={3} />
          <QHatchWall x1={226} y1={44} x2={226} y2={92} count={6} dx={5} dy={3} />
          <QSpring x1={34} y1={78} x2={112} y2={78} coils={7} amp={4.5} />
          <text x="73" y="65" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k<Sub>1</Sub>
          </text>
          <rect x="112" y="64" width="36" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="130" y="82" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QSpring x1={148} y1={78} x2={226} y2={78} coils={7} amp={4.5} />
          <text x="187" y="65" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k<Sub>2</Sub>
          </text>
          <line x1="130" y1="94" x2="130" y2="116" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={48} y1={112} x2={218} y2={112} color={Q_GUIDE} width={1.1} head={4.8} />
          <text x="130" y="126" fontSize="8.8" fill={Q_INK} textAnchor="middle">
            0 (自然長)
          </text>
          <text x="224" y="115" fontSize="9.5" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
        </g>
      );

    case "me25v3":
      return (
        <g>
          <polygon points="56,34 56,114 206,114" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <path d="M 180 114 A 26 26 0 0 1 183.5 101" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="174" y="109" fontSize="9.5" fill={Q_INK} textAnchor="end" fontStyle="italic">
            θ
          </text>
          <g transform="translate(56,34) rotate(28.1)">
            <QHatchWall x1={0} y1={-22} x2={0} y2={2} count={4} dx={-5} dy={-2} />
            <QSpring x1={0} y1={-9} x2={66} y2={-9} coils={6} amp={4.5} />
            <text x="33" y="-17" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
              k
            </text>
            <rect x="66" y="-18" width="24" height="18" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
            <text x="78" y="-5" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
              m
            </text>
            <line x1="48" y1="-28" x2="48" y2="-1" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
            <QArrow x1={28} y1={-30} x2={112} y2={-30} color={Q_GUIDE} width={1.1} head={4.5} />
            <text x="48" y="-34" fontSize="8.2" fill={Q_INK} textAnchor="middle">
              0
            </text>
            <text x="118" y="-27" fontSize="9.2" fill={Q_MUTED} fontStyle="italic">
              x
            </text>
          </g>
        </g>
      );

    case "me27v1":
      return (
        <g>
          <line x1="34" y1="96" x2="232" y2="96" stroke={Q_INK} strokeWidth="1.4" />
          <QHatchWall x1={34} y1={48} x2={34} y2={96} count={6} dx={-5} dy={3} />
          <QSpring x1={34} y1={82} x2={90} y2={82} coils={7} amp={4.2} />
          <text x="62" y="70" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <rect x="90" y="68" width="28" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="104" y="86" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontWeight="600">
            A
          </text>
          <text x="104" y="110" fontSize="9" fill={Q_MUTED} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <rect x="118" y="64" width="38" height="32" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <text x="137" y="84" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="137" y="110" fontSize="9" fill={Q_MUTED} textAnchor="middle">
            2m
          </text>
          <line x1="90" y1="66" x2="90" y2="42" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="132" y1="62" x2="132" y2="42" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={104} y1={48} x2={92} y2={48} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={118} y1={48} x2={130} y2={48} color={Q_MUTED} width={1} head={4} />
          <text x="111" y="42" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            d
          </text>
          <text x="136" y="45" fontSize="8.2" fill={Q_MUTED}>
            自然長
          </text>
        </g>
      );

    case "me27v2":
      return (
        <g>
          <QHatchWall x1={74} y1={114} x2={180} y2={114} count={10} dx={-4} dy={5} />
          <QSpring x1={126} y1={114} x2={126} y2={72} coils={5} amp={5} />
          <text x="110" y="96" fontSize="10" fill={Q_INK} fontStyle="italic">
            k
          </text>
          <rect x="98" y="64" width="56" height="8" fill="#E6E9ED" stroke={Q_INK} strokeWidth="1.4" />
          <text x="72" y="71" fontSize="9.2" fill={Q_INK} textAnchor="middle">
            A (m)
          </text>
          <rect x="110" y="42" width="32" height="22" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="126" y="57" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontWeight="600">
            B
          </text>
          <text x="96" y="55" fontSize="9" fill={Q_MUTED} textAnchor="end" fontStyle="italic">
            m
          </text>
          <line x1="152" y1="30" x2="176" y2="30" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={176} y1={108} x2={176} y2={16} color={Q_GUIDE} width={1.1} head={4.8} />
          <line x1="172" y1="30" x2="180" y2="30" stroke={Q_INK} strokeWidth="1.1" />
          <text x="184" y="33" fontSize="8.5" fill={Q_INK}>
            0 (自然長)
          </text>
          <text x="186" y="21" fontSize="9.5" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
        </g>
      );

    case "me27v3":
      return (
        <g>
          <polygon points="56,114 208,114 208,34" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <path d="M 86 114 A 30 30 0 0 0 82.5 100" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="92" y="109" fontSize="9.5" fill={Q_INK} fontStyle="italic">
            θ
          </text>
          <g transform="translate(56,114) rotate(-27.8)">
            <QHatchWall x1={0} y1={-24} x2={0} y2={0} count={4} dx={-5} dy={2} />
            <QSpring x1={0} y1={-10} x2={56} y2={-10} coils={6} amp={4.5} />
            <text x="28" y="-18" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
              k
            </text>
            <rect x="56" y="-20" width="24" height="20" fill="#E6E9ED" stroke={Q_INK} strokeWidth="1.4" />
            <text x="68" y="-6" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontWeight="600">
              A
            </text>
            <rect x="80" y="-20" width="24" height="20" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
            <text x="92" y="-6" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontWeight="600">
              B
            </text>
            <line x1="108" y1="-34" x2="108" y2="-1" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
            <QArrow x1={48} y1={-34} x2={128} y2={-34} color={Q_GUIDE} width={1.1} head={4.5} />
            <line x1="108" y1="-38" x2="108" y2="-30" stroke={Q_INK} strokeWidth="1.1" />
            <text x="102" y="-42" fontSize="7.8" fill={Q_INK} textAnchor="middle">
              0 (自然長)
            </text>
            <text x="134" y="-31" fontSize="9.2" fill={Q_MUTED} fontStyle="italic">
              x
            </text>
          </g>
        </g>
      );

    case "me28":
      return (
        <g>
          <QHatchWall x1={34} y1={92} x2={228} y2={92} count={16} dx={-4} dy={4} />
          <QHatchWall x1={34} y1={44} x2={34} y2={92} count={6} dx={-5} dy={3} />
          <QSpring x1={34} y1={78} x2={138} y2={78} coils={8} amp={4.5} />
          <text x="86" y="65" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <rect x="138" y="64" width="34" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="155" y="82" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <text x="204" y="82" fontSize="8.8" fill={Q_MUTED} textAnchor="middle">
            粗い面 μ&apos;
          </text>
          <line x1="112" y1="68" x2="112" y2="116" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={46} y1={112} x2={222} y2={112} color={Q_GUIDE} width={1.1} head={4.8} />
          <text x="112" y="126" fontSize="8.6" fill={Q_INK} textAnchor="middle">
            0 (自然長)
          </text>
          <text x="228" y="115" fontSize="9.5" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
        </g>
      );

    case "me28v2":
      return (
        <g>
          <QHatchWall x1={34} y1={92} x2={228} y2={92} count={16} dx={-4} dy={4} />
          <QHatchWall x1={34} y1={44} x2={34} y2={92} count={6} dx={-5} dy={3} />
          <QSpring x1={34} y1={78} x2={82} y2={78} coils={8} amp={4.5} />
          <text x="58" y="65" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            k
          </text>
          <rect x="82" y="64" width="34" height="28" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="99" y="82" fontSize="10.2" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={119} y1={78} x2={150} y2={78} />
          <text x="134" y="70" fontSize="8.4" fill={Q_ACCENT} textAnchor="middle">
            右向き
          </text>
          <text x="200" y="82" fontSize="8.8" fill={Q_MUTED} textAnchor="middle">
            粗い面 μ&apos;
          </text>
          <line x1="99" y1="92" x2="99" y2="116" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="162" y1="54" x2="162" y2="116" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={46} y1={112} x2={222} y2={112} color={Q_GUIDE} width={1.1} head={4.8} />
          <line x1="99" y1="109" x2="99" y2="115" stroke={Q_INK} strokeWidth="1.1" />
          <text x="99" y="126" fontSize="8.6" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            x<Sub>2</Sub>
          </text>
          <line x1="162" y1="109" x2="162" y2="115" stroke={Q_INK} strokeWidth="1.1" />
          <text x="162" y="126" fontSize="8.6" fill={Q_INK} textAnchor="middle">
            0 (自然長)
          </text>
          <text x="228" y="115" fontSize="9.5" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
        </g>
      );

    case "me29v1":
      return (
        <g>
          <rect x="44" y="68" width="172" height="50" fill={Q_FILL} stroke="none" />
          <line x1="44" y1="68" x2="216" y2="68" stroke={Q_ACCENT} strokeWidth="1.2" />
          <polyline points="44,38 44,118 216,118 216,38" fill="none" stroke={Q_INK} strokeWidth="1.6" />
          <rect x="106" y="42" width="48" height="58" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.5" />
          <rect x="106" y="68" width="48" height="32" fill="#E3ECF5" stroke="none" />
          <line x1="106" y1="68" x2="154" y2="68" stroke={Q_ACCENT} strokeWidth="1" strokeDasharray="3,2" />
          <rect x="106" y="42" width="48" height="58" fill="none" stroke={Q_INK} strokeWidth="1.5" />
          <text x="130" y="59" fontSize="10" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <text x="130" y="34" fontSize="9.2" fill={Q_INK} textAnchor="middle">
            断面積 S
          </text>
          <line x1="88" y1="42" x2="103" y2="42" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="88" y1="100" x2="103" y2="100" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={91} y1={64} x2={91} y2={44} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={91} y1={78} x2={91} y2={98} color={Q_MUTED} width={1} head={4} />
          <text x="80" y="75" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            H
          </text>
          <text x="190" y="96" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            ρ
          </text>
        </g>
      );

    case "me29v2":
      return (
        <g>
          <rect x="44" y="70" width="172" height="48" fill={Q_FILL} stroke="none" />
          <line x1="44" y1="70" x2="216" y2="70" stroke={Q_ACCENT} strokeWidth="1.2" />
          <polyline points="44,36 44,118 216,118 216,36" fill="none" stroke={Q_INK} strokeWidth="1.6" />
          <rect x="108" y="42" width="44" height="60" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <rect x="108" y="70" width="44" height="32" fill="#E3ECF5" stroke="none" />
          <line x1="108" y1="42" x2="108" y2="102" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="152" y1="42" x2="152" y2="102" stroke={Q_INK} strokeWidth="1.4" />
          <ellipse cx="130" cy="42" rx="22" ry="5.5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <path d="M 108 102 A 22 5.5 0 0 0 152 102" fill="#E3ECF5" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="108" y1="70" x2="152" y2="70" stroke={Q_ACCENT} strokeWidth="1" strokeDasharray="3,2" />
          <line x1="88" y1="42" x2="104" y2="42" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="88" y1="102" x2="104" y2="102" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={91} y1={65} x2={91} y2={44} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={91} y1={79} x2={91} y2={100} color={Q_MUTED} width={1} head={4} />
          <text x="80" y="76" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            H
          </text>
          <line x1="156" y1="102" x2="174" y2="102" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={168} y1={81} x2={168} y2={72} color={Q_MUTED} width={1} head={3.6} />
          <QArrow x1={168} y1={91} x2={168} y2={100} color={Q_MUTED} width={1} head={3.6} />
          <text x="182" y="89" fontSize="9.5" fill={Q_INK} textAnchor="middle">
            h<Sub>0</Sub>
          </text>
          <text x="202" y="96" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            ρ
          </text>
        </g>
      );

    case "me29v3":
      return (
        <g>
          <QHatchWall x1={96} y1={18} x2={164} y2={18} count={7} dx={-3} dy={-5} />
          <QSpring x1={130} y1={18} x2={130} y2={48} coils={4} amp={4.5} />
          <text x="114" y="36" fontSize="10" fill={Q_INK} fontStyle="italic">
            k
          </text>
          <rect x="44" y="78" width="172" height="44" fill={Q_FILL} stroke="none" />
          <line x1="44" y1="78" x2="216" y2="78" stroke={Q_ACCENT} strokeWidth="1.2" />
          <polyline points="44,58 44,122 216,122 216,58" fill="none" stroke={Q_INK} strokeWidth="1.6" />
          <rect x="108" y="48" width="44" height="58" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <rect x="108" y="78" width="44" height="28" fill="#E3ECF5" stroke="none" />
          <line x1="108" y1="48" x2="108" y2="106" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="152" y1="48" x2="152" y2="106" stroke={Q_INK} strokeWidth="1.4" />
          <ellipse cx="130" cy="48" rx="22" ry="5" fill="#FFFFFF" stroke={Q_INK} strokeWidth="1.4" />
          <path d="M 108 106 A 22 5 0 0 0 152 106" fill="#E3ECF5" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="108" y1="78" x2="152" y2="78" stroke={Q_ACCENT} strokeWidth="1" strokeDasharray="3,2" />
          <text x="130" y="68" fontSize="9.4" fill={Q_INK} textAnchor="middle">
            S, m
          </text>
          <text x="192" y="102" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            ρ
          </text>
        </g>
      );

    case "me30":
      return (
        <g>
          <QHatchWall x1={90} y1={18} x2={170} y2={18} count={9} dx={-3} dy={-5} />
          <circle cx="130" cy="18" r="2.2" fill={Q_INK} />
          <line x1="130" y1="18" x2="130" y2="112" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <path d="M 96.3 101.4 A 90 90 0 0 0 130 108" fill="none" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,2" />
          <path d="M 130 108 A 22 22 0 0 0 139.3 105.9" fill="none" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,2" />
          <circle cx="130" cy="86" r="3" fill={Q_INK} />
          <text x="119" y="88" fontSize="8.5" fill={Q_INK} textAnchor="end">
            釘
          </text>
          <line x1="130" y1="18" x2="96.3" y2="101.4" stroke={Q_INK} strokeWidth="1.4" />
          <text x="104" y="60" fontSize="10" fill={Q_INK} textAnchor="end" fontStyle="italic">
            L
          </text>
          <circle cx="96.3" cy="101.4" r="6.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <line x1="134" y1="86" x2="162" y2="86" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={158} y1={45} x2={158} y2={20} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={158} y1={59} x2={158} y2={84} color={Q_MUTED} width={1} head={4} />
          <text x="169" y="55" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            d
          </text>
        </g>
      );

    case "me31":
      return (
        <g>
          <circle
            cx="130"
            cy="70"
            r="48"
            fill="none"
            stroke={Q_GUIDE}
            strokeWidth="1.2"
            strokeDasharray="4,3"
          />
          <circle cx="130" cy="70" r="22" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.5" />
          <circle cx="130" cy="70" r="1.8" fill={Q_INK} />
          <line x1="130" y1="70" x2="112" y2="83" stroke={Q_INK} strokeWidth="1.1" />
          <text x="118" y="73" fontSize="9.2" fill={Q_INK} textAnchor="end" fontStyle="italic">
            R
          </text>
          <line x1="130" y1="70" x2="178" y2="70" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,2" />
          <text x="164" y="65" fontSize="9.8" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            r
          </text>
          <circle cx="171.6" cy="46" r="4.5" fill={Q_ACCENT} stroke={Q_INK} strokeWidth="1" />
          <text x="184" y="45" fontSize="9.8" fill={Q_INK} fontStyle="italic">
            m
          </text>
          <QArrow x1={168} y1={40} x2={157} y2={21} color={Q_ACCENT} width={1.2} head={4.5} />
          <text x="130" y="103" fontSize="8.2" fill={Q_MUTED} textAnchor="middle">
            地球
          </text>
        </g>
      );

    case "me32":
      return (
        <g>
          <ellipse cx="130" cy="68" rx="78" ry="56" fill="none" stroke={Q_INK} strokeWidth="1.4" />
          <line x1="42" y1="68" x2="218" y2="68" stroke={Q_GUIDE} strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="76" cy="68" r="9" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <circle cx="76" cy="68" r="1.5" fill={Q_INK} />
          <circle cx="52" cy="68" r="3.6" fill={Q_ACCENT} />
          <circle cx="208" cy="68" r="3.6" fill={Q_ACCENT} />
          <QArrow x1={52} y1={62} x2={52} y2={38} color={Q_ACCENT} width={1.2} head={4.2} />
          <text x="41" y="50" fontSize="9.2" fill={Q_ACCENT} textAnchor="end">
            v<Sub>1</Sub>
          </text>
          <QArrow x1={208} y1={74} x2={208} y2={94} color={Q_ACCENT} width={1.2} head={4.2} />
          <text x="219" y="88" fontSize="9.2" fill={Q_ACCENT}>
            v<Sub>2</Sub>
          </text>
          <line x1="52" y1="72" x2="52" y2="92" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="76" y1="78" x2="76" y2="92" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="52" y1="88" x2="76" y2="88" stroke={Q_MUTED} strokeWidth="1" />
          <text x="64" y="100" fontSize="9.2" fill={Q_INK} textAnchor="middle">
            r<Sub>1</Sub>
          </text>
          <line x1="76" y1="59" x2="76" y2="44" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <line x1="208" y1="64" x2="208" y2="44" stroke={Q_GUIDE} strokeWidth="0.9" strokeDasharray="2,2" />
          <QArrow x1={130} y1={48} x2={78} y2={48} color={Q_MUTED} width={1} head={4} />
          <QArrow x1={154} y1={48} x2={206} y2={48} color={Q_MUTED} width={1} head={4} />
          <text x="142" y="51" fontSize="9.5" fill={Q_INK} textAnchor="middle">
            r<Sub>2</Sub>
          </text>
        </g>
      );

    case "me34v1":
      return (
        <g>
          <QArrow x1={36} y1={44} x2={36} y2={21} color={Q_GUIDE} width={1} head={4} />
          <QArrow x1={36} y1={44} x2={60} y2={44} color={Q_GUIDE} width={1} head={4} />
          <text x="36" y="17" fontSize="8" fill={Q_MUTED} textAnchor="middle">
            北
          </text>
          <text x="67" y="47" fontSize="8" fill={Q_MUTED}>
            東
          </text>
          <circle cx="80" cy="96" r="6.5" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="80" y="114" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={89} y1={96} x2={156} y2={96} />
          <text x="122" y="88" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v
          </text>
          <circle cx="164" cy="96" r="4.5" fill="#FFFFFF" stroke={Q_GUIDE} strokeWidth="1.2" strokeDasharray="2,1.5" />
          <QArrow x1={164} y1={88} x2={164} y2={24} />
          <text x="176" y="57" fontSize="10" fill={Q_ACCENT} fontStyle="italic">
            v
          </text>
        </g>
      );

    case "me34v2":
      return (
        <g>
          <QHatchWall x1={184} y1={18} x2={184} y2={122} count={10} dx={5} dy={3} />
          <line x1="80" y1="70" x2="184" y2="70" stroke={Q_GUIDE} strokeWidth="1.1" strokeDasharray="3,3" />
          <text x="90" y="63" fontSize="8.2" fill={Q_MUTED}>
            法線
          </text>
          <circle cx="114" cy="111" r="5.8" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="103" y="119" fontSize="9.5" fill={Q_INK} textAnchor="end" fontStyle="italic">
            m
          </text>
          <QArrow x1={120} y1={107} x2={182} y2={71} />
          <text x="148" y="102" fontSize="9.8" fill={Q_ACCENT} fontStyle="italic">
            v
          </text>
          <QArrow x1={182} y1={69} x2={116} y2={30} />
          <text x="148" y="42" fontSize="9.8" fill={Q_ACCENT} fontStyle="italic">
            v
          </text>
          <path d="M 152 70 A 32 32 0 0 0 156.4 86.2" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="143" y="83" fontSize="9.2" fill={Q_INK} textAnchor="end" fontStyle="italic">
            θ
          </text>
          <path d="M 152 70 A 32 32 0 0 1 156.4 53.8" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="143" y="61" fontSize="9.2" fill={Q_INK} textAnchor="end" fontStyle="italic">
            θ
          </text>
        </g>
      );

    case "me34v3":
      return (
        <g>
          <QArrow x1={40} y1={88} x2={224} y2={88} color={Q_GUIDE} width={1.0} head={4.5} />
          <QArrow x1={140} y1={120} x2={140} y2={16} color={Q_GUIDE} width={1.0} head={4.5} />
          <text x="228" y="92" fontSize="9" fill={Q_MUTED} fontStyle="italic">
            x
          </text>
          <text x="132" y="21" fontSize="9" fill={Q_MUTED} fontStyle="italic">
            y
          </text>
          <circle cx="68" cy="88" r="6" fill={Q_FILL} stroke={Q_INK} strokeWidth="1.4" />
          <text x="68" y="106" fontSize="9.5" fill={Q_INK} textAnchor="middle" fontStyle="italic">
            m
          </text>
          <QArrow x1={76} y1={88} x2={136} y2={88} />
          <text x="106" y="79" fontSize="10" fill={Q_ACCENT} textAnchor="middle" fontStyle="italic">
            v
          </text>
          <line x1="140" y1="88" x2="196" y2="88" stroke={Q_ACCENT} strokeWidth="1" strokeDasharray="3,3" />
          <QArrow x1={140} y1={88} x2={111} y2={38} />
          <text x="114" y="59" fontSize="10" fill={Q_ACCENT} textAnchor="end" fontStyle="italic">
            v
          </text>
          <path d="M 164 88 A 24 24 0 0 0 128 67.2" fill="none" stroke={Q_INK} strokeWidth="1" />
          <text x="163" y="64" fontSize="8.8" fill={Q_INK}>
            120°
          </text>
        </g>
      );

    default:
      return null;
  }
}

import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const MECH_B_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "ME-18": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上で、ばね定数 $k = 300\text{ N/m}$ の軽いばね（自然長）の両端に、左側の質量 $m_A = 1.0\text{ kg}$ の物体Aと右側の質量 $m_B = 3.0\text{ kg}$ の物体Bがつながれている。Aを左向きに $2.0\text{ m/s}$、Bを右向きに $6.0\text{ m/s}$ で同時に打ち出したとき、ばねが最も伸びたときの伸び $x_{\max}$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`最離間時は両物体の速度が一致するので、運動量保存と力学的エネルギー保存を連立する`,
          isCorrect: true,
          trapReason: r`水平外力が $0$ で弾性力は保存力のため、両保存則が同時に成立する。最離間は相対速度 $0$（共通速度 $V$）なので、$x_{\max}$ が一意に求まる。`,
        },
        {
          id: "b",
          text: r`Aが折り返す瞬間（$v_A = 0$）に最離間となるので、エネルギーをBとばねに配分する`,
          isCorrect: false,
          trapReason: r`$v_A = 0$ の瞬間でもBはまだ右向きに動いているため、ばねはさらに伸び続ける。極値をとるのは相対速度が $0$ のときである。`,
        },
        {
          id: "c",
          text: r`互いに遠ざかる非弾性衝突になるので、運動量保存と反発係数 $e = 0$ の式を連立する`,
          isCorrect: false,
          trapReason: r`ばねの弾性力は保存力でありエネルギー損失は生じない。反発係数ではなく力学的エネルギー保存を使う。`,
        },
        {
          id: "d",
          text: r`AとBの運動エネルギーが個別にばねへ移るので、$K_A + K_B$ から伸びを足し合わせる`,
          isCorrect: false,
          trapReason: r`重心運動に伴う運動エネルギーはばねに蓄えられず残り続けるため、全運動エネルギーが弾性エネルギーに変換されることはない。`,
        },
      ],
      coreExplanation: r`右向きを正とすると、系全体の運動量保存から最離間時（$v_A = v_B = V$）の共通速度が求まる。

$$m_A(-2.0) + m_B(6.0) = (m_A + m_B)V$$

$16 = 4.0 V$ より $V = 4.0\text{ m/s}$。続いて力学的エネルギー保存より、

$$\frac{1}{2}(1.0)(2.0)^2 + \frac{1}{2}(3.0)(6.0)^2 = \frac{1}{2}(4.0)(4.0)^2 + \frac{1}{2}(300)x_{\max}^2$$

$56 = 32 + 150 x_{\max}^2$ より $x_{\max}^2 = 0.16$、よって $x_{\max} = 0.40\text{ m}$。`,
    },
    {
      variantId: "v3",
      question: r`滑らかな水平面上で、軽いばね（ばね定数 $k$）でつながれた2つの同じ質量 $m$ の小物体A（左）・B（右）がある。はじめ、ばねは自然長である。同じ右向きにAを速さ $3v_0$、Bを速さ $v_0$ で同時に滑らせたとき、ばねが最も縮んだときの縮み $x_{\max}$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`Bの速さが $0$ に落ちた瞬間に最接近になるので、Bの運動エネルギーがばねへ移る式を立てる`,
          isCorrect: false,
          trapReason: r`Aに押されるBは減速するのではなく加速する。さらにA・Bとも右向きに動いたまま速度が等しくなったときに最接近となる。`,
        },
        {
          id: "b",
          text: r`ばねの最大縮みは初速差で決まるので、つり合いの式 $kx_{\max} = m(3v_0 - v_0)$ を立てる`,
          isCorrect: false,
          trapReason: r`力 $kx_{\max}$ と運動量 $2mv_0$ は次元が異なるうえ、最接近の瞬間は弾性力が最大となり加速度は $0$ ではない。`,
        },
        {
          id: "c",
          text: r`重心系では全運動エネルギーが $0$ になるので、Aの運動エネルギーだけをばねに充てる`,
          isCorrect: false,
          trapReason: r`重心速度は $V = 2v_0$ なので、重心系で見てもAは速度 $+v_0$、Bは速度 $-v_0$ を持ち、それぞれ運動エネルギーがある。Aだけを取り出すことはできない。`,
        },
        {
          id: "d",
          text: r`最接近時は両物体が共通の重心速度 $V$ で動くので、運動量保存とエネルギー保存を連立する`,
          isCorrect: true,
          trapReason: r`同方向に動く2物体でも、最接近の条件は相対速度 $0$（$v_A = v_B = V$）である。運動量保存で $V = 2v_0$ を先に出しエネルギー保存へ代入する。`,
        },
      ],
      coreExplanation: r`同じ向きに動く2物体でも、水平外力が $0$ なので**最接近時は速度一致（$v_A = v_B = V$）**で運動量保存とエネルギー保存を連立する。

$$m(3v_0) + mv_0 = 2mV \implies V = 2v_0$$
$$\frac{1}{2}m(3v_0)^2 + \frac{1}{2}mv_0^2 = \frac{1}{2}(2m)(2v_0)^2 + \frac{1}{2}k x_{\max}^2$$

$5mv_0^2 - 4mv_0^2 = \frac{1}{2}kx_{\max}^2$ より、$x_{\max} = \sqrt{\frac{2m}{k}}\,v_0$。`,
    },
  ],
  "ME-19": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上に置かれた質量 $M$ の板Bが静止している。Bの粗い上面（動摩擦係数 $\mu'$）の左端から、質量 $m$ の小物体Aを右向きに速さ $v_0$ で滑らせた。AがBの右端から落ちないための最小の板の長さ $L_{\min}$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`床に対する停止条件 $\frac{1}{2}mv_0^2 = \mu' mg L_{\min}$ を立てて $L_{\min}$ を解く`,
          isCorrect: false,
          trapReason: r`滑らかな床の上では板Bも右へ動き出すため、相対停止時の運動エネルギーは $0$ ではなく共通速度 $V$ の運動エネルギーが残る。`,
        },
        {
          id: "b",
          text: r`動摩擦力の仕事が板Bの加速分と相殺し、AとBの運動エネルギーの和を一定と置く`,
          isCorrect: false,
          trapReason: r`動摩擦力は相対滑りの距離 $L_{\min}$ にわたって合計 $-\mu' mg L_{\min}$ の負の仕事をするため、力学的エネルギーの和は保存しない。`,
        },
        {
          id: "c",
          text: r`等加速度の式 $v_0^2 = 2\mu' g L_{\min}$ を立て、Aの初速だけで $L_{\min}$ を求める`,
          isCorrect: false,
          trapReason: r`これは板Bが床に固定されている場合の停止距離であり、板Bの質量 $M$ の寄与（板が逃げる効果）が入っていない。`,
        },
        {
          id: "d",
          text: r`運動量保存で共通速度 $V$ を求め、運動エネルギーの減少分を $\mu' mg L_{\min}$ と置く`,
          isCorrect: true,
          trapReason: r`右端で相対停止する瞬間が落ちない限界である。運動量保存から共通速度 $V$ を求め、失われた運動エネルギーを摩擦熱 $\mu' mg L_{\min}$ に等置する。`,
        },
      ],
      coreExplanation: r`板から落ちない限界は、**AがBの右端に達した瞬間にAとBの速度が一致（相対停止）する**ことである。運動量保存より、

$$mv_0 = (m + M)V \implies V = \frac{m}{m + M}v_0$$

力学的エネルギーの減少分を摩擦熱 $\mu' mg L_{\min}$ と等置すると、

$$\frac{1}{2}mv_0^2 - \frac{1}{2}(m + M)V^2 = \frac{1}{2}\frac{mM}{m + M}v_0^2 = \mu' mg L_{\min}$$

よって $L_{\min} = \frac{M v_0^2}{2\mu' g(m + M)}$ が得られる。`,
    },
    {
      variantId: "v3",
      question: r`滑らかな水平面上で、質量 $M = 3.0\text{ kg}$ の長い板Bが左向きに速さ $1.0\text{ m/s}$ で動いている。その上面（動摩擦係数 $\mu' = 0.30$）に、質量 $m = 1.0\text{ kg}$ の小物体Aが右向きに速さ $3.0\text{ m/s}$ で乗っている。やがて相対停止するまでにAがB上で滑る距離 $d_{\text{rel}}$ を求めたい（$g = 10\text{ m/s}^2$）。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`符号付きの運動量保存で共通速度 $V$ を出し、エネルギー減少分を $\mu' mg d_{\text{rel}}$ と置く`,
          isCorrect: true,
          trapReason: r`逆向き運動なので符号付きの運動量保存から $V = 0$（同時停止）が分かる。両物体の初運動エネルギーの和がそのまま摩擦熱 $\mu' mg d_{\text{rel}}$ になる。`,
        },
        {
          id: "b",
          text: r`逆向きの運動量が打ち消し合う条件で、両物体の速さの和の保存式を立てる`,
          isCorrect: false,
          trapReason: r`全運動量の和が $0$ であることは、最終的に両者がともに速度 $0$（停止）になることを意味し、速さの和は保存しない。`,
        },
        {
          id: "c",
          text: r`Aの床に対する停止距離の式 $\frac{1}{2}m(3.0)^2 = \mu' mg d_{\text{rel}}$ から求める`,
          isCorrect: false,
          trapReason: r`板Bも左向きに動いていたため相対変位はAの床上の移動距離より大きく、またBの運動エネルギーも摩擦熱に変わっている。`,
        },
        {
          id: "d",
          text: r`板Bの速度を一定のままとし、Aが相対速さ $4.0\text{ m/s}$ を失う距離を求める`,
          isCorrect: false,
          trapReason: r`AからBに作用反作用の動摩擦力が右向きに働くため、有限質量 $M = 3.0\text{ kg}$ の板Bも減速して最終的に静止する。`,
        },
      ],
      coreExplanation: r`右向きを正として運動量保存を立てると、初運動量の和がちょうど $0$ になる。

$$m(3.0) + M(-1.0) = 3.0 - 3.0 = (m + M)V \implies V = 0$$

つまり両者が同時に静止する。したがって**A・B両方の初運動エネルギーがすべて摩擦熱に変わる**。

$$\frac{1}{2}(1.0)(3.0)^2 + \frac{1}{2}(3.0)(1.0)^2 = \mu' mg d_{\text{rel}}$$

$4.5 + 1.5 = 3.0\,d_{\text{rel}}$ より $d_{\text{rel}} = 2.0\text{ m}$。（確認：$x_A = +1.5\text{ m}$, $x_B = -0.5\text{ m}$ なので $x_A - x_B = 2.0\text{ m}$。）`,
    },
  ],
  "ME-20": [
    {
      variantId: "v2",
      question: r`水平面から角 $\theta$ だけ傾いた滑らかなカーブ（バンク）を、質量 $m$ の車が半径 $r$ の水平円軌道に沿って摩擦に頼らずに一定速さ $v$ で走っている。この速さ $v$ を求めるための初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`斜面に垂直につり合い $N = mg\cos\theta$、平行に $mg\sin\theta = m\frac{v^2}{r}$ を立てる`,
          isCorrect: false,
          trapReason: r`車の加速度は水平中心向きであり、斜面に垂直な成分を持つため $N = mg\cos\theta$ は成り立たない。`,
        },
        {
          id: "b",
          text: r`斜面に沿う向きに重力と遠心力のつり合い $mg\sin\theta = m\frac{v^2}{r}$ を立てる`,
          isCorrect: false,
          trapReason: r`遠心力は水平外向きに働くため斜面に平行な成分は $m\frac{v^2}{r}\cos\theta$ であり、正しくは $mg\sin\theta = m\frac{v^2}{r}\cos\theta$ となる。`,
        },
        {
          id: "c",
          text: r`水平向きに $N\sin\theta = m\frac{v^2}{r}$、鉛直向きに $N\cos\theta = mg$ を立てる`,
          isCorrect: true,
          trapReason: r`加速度が水平中心向きだけに生じるため、水平・鉛直軸で垂直抗力 $N$ を分解する。2式を割れば $v = \sqrt{gr\tan\theta}$ がすぐに求まる。`,
        },
        {
          id: "d",
          text: r`カーブ前後の高さ変化とエネルギー保存 $mgh = \frac{1}{2}mv^2$ から $v$ を解く`,
          isCorrect: false,
          trapReason: r`車は水平面内で同じ高さを走り続けるため、重力位置エネルギーの変化から速さを決定することはできない。`,
        },
      ],
      coreExplanation: r`バンク走行も円錐振り子と同じく、加速度の向きは**水平面内の円の中心向き**である。垂直抗力 $N$ を水平・鉛直に分解する。

$$\text{水平:}\quad N\sin\theta = m\frac{v^2}{r}$$
$$\text{鉛直:}\quad N\cos\theta = mg$$

辺々割って $N$ を消去すると $\tan\theta = \frac{v^2}{gr}$ より、$v = \sqrt{gr\tan\theta}$ が得られる。`,
    },
    {
      variantId: "v3",
      question: r`頂点を下にし、母線が水平面と角 $\theta$ をなす滑らかな円錐の内壁に、質量 $m$ の小球を頂点から高さ $h$ の位置で水平面内の等速円運動させた。小球の速さ $v$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`壁に垂直な $N = mg\cos\theta$ と、壁に沿う $m\frac{v^2}{h} = mg\sin\theta$ を立てる`,
          isCorrect: false,
          trapReason: r`加速度は水平中心向きであり、内壁に沿う向きではない。回転半径も高さ $h$ ではなく $r = h\cot\theta$ である。`,
        },
        {
          id: "b",
          text: r`半径 $r = h\cot\theta$ を用いて、水平に $N\sin\theta = m\frac{v^2}{r}$、鉛直に $N\cos\theta = mg$ を立てる`,
          isCorrect: true,
          trapReason: r`幾何的に回転半径 $r = h\cot\theta$ を押さえ、加速度のある水平軸と鉛直軸で立式すると $\theta$ が消えて $v = \sqrt{gh}$ が得られる。`,
        },
        {
          id: "c",
          text: r`頂点と高さ $h$ のエネルギー保存 $mgh = \frac{1}{2}mv^2$ から $v = \sqrt{2gh}$ を求める`,
          isCorrect: false,
          trapReason: r`頂点から落下した運動ではなく一定高さ $h$ での等速円運動なので、正しい速さは $\sqrt{2gh}$ ではなく $\sqrt{gh}$ になる。`,
        },
        {
          id: "d",
          text: r`重力を向心力に等置し、$mg = m\frac{v^2}{h\cot\theta}$ から速さ $v$ を計算する`,
          isCorrect: false,
          trapReason: r`重力は鉛直向きで水平成分を持たない。向心力を供給しているのは垂直抗力の水平成分 $N\sin\theta$ である。`,
        },
      ],
      coreExplanation: r`内壁が水平と角 $\theta$ をなすため、垂直抗力 $N$ は鉛直上向きから角 $\theta$ 傾いている。また高さ $h$ での回転半径は $r = \frac{h}{\tan\theta} = h\cot\theta$ である。

$$\text{水平:}\quad N\sin\theta = m\frac{v^2}{r}$$
$$\text{鉛直:}\quad N\cos\theta = mg$$

割ると $v^2 = gr\tan\theta$ となり、次式が得られる。

$$v^2 = g(h\cot\theta)\tan\theta = gh \implies v = \sqrt{gh}$$

角度 $\theta$ が約分されて消えるのが特徴である。`,
    },
  ],
  "ME-21": [
    {
      variantId: "v2",
      question: r`滑らかな曲面上の高さ $h$ から質量 $m$ の小球を静かに滑らせ、水平面から半径 $R$ の滑らかな円筒軌道（内壁）へ進入させた。小球が内壁から離れずに最高点を通過できるための最小の高さ $h$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`最高点で $v_1 = 0$ の条件から $mgh = 2mgR$ を立て $h = 2R$ を求める`,
          isCorrect: false,
          trapReason: r`内壁は小球を押し返すことしかできず引き止められないため、最高点に $v_1 = 0$ で達する手前で $N = 0$ となって落下する。`,
        },
        {
          id: "b",
          text: r`始点と最高点のエネルギー保存で $v_1$ を表し、最高点で $N_1 \ge 0$ を課す`,
          isCorrect: true,
          trapReason: r`内壁は押す力しか及ぼせないため、最高点で $N_1 \ge 0$（$v_1 \ge \sqrt{gR}$）が通過条件となる。エネルギー保存と連立すると $h \ge \frac{5}{2}R$ が決まる。`,
        },
        {
          id: "c",
          text: r`軌道中心と同じ高さ $h = R$ の条件 $mgh = mgR$ から $h$ を求める`,
          isCorrect: false,
          trapReason: r`高さ $h = R$ では最高点（高さ $2R$）に到達することさえできない。`,
        },
        {
          id: "d",
          text: r`最下点で $N_0 \ge 0$ を満たす速さを求め、エネルギー保存で $h$ を逆算する`,
          isCorrect: false,
          trapReason: r`最下点では重力と垂直抗力が逆向きで常に $N_0 \ge mg > 0$ となるため、通過可否の判定条件にはならない。`,
        },
      ],
      coreExplanation: r`滑らかな円筒の内壁を1周する条件は、糸と同様に**最高点で内壁から離れないこと（$N_1 \ge 0$）**である。最高点（高さ $2R$）での運動方程式は、

$$mg + N_1 = m\frac{v_1^2}{R}$$

$N_1 \ge 0$ より $v_1^2 \ge gR$。力学的エネルギー保存より、

$$mgh = 2mgR + \frac{1}{2}mv_1^2 \ge 2mgR + \frac{1}{2}mgR = \frac{5}{2}mgR$$

したがって最小の高さは $h = \frac{5}{2}R$。`,
    },
    {
      variantId: "v3",
      question: r`長さ $L$ の軽くて丈夫な棒の一端を滑らかな回転軸に固定し、他端に質量 $m$ の小球をつけた。最下点で水平向きの初速 $v_0$ を与えるとき、小球が最高点まで到達して通過できるための $v_0$ の下限を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`最高点で張力 $T_1 \ge 0$ を課し、$v_1 \ge \sqrt{gL}$ から $v_0 \ge \sqrt{5gL}$ を求める`,
          isCorrect: false,
          trapReason: r`棒は小球を押し上げる力（圧縮力）を及ぼせるため、$T_1 < 0$ になっても軌道半径 $L$ が保たれ最高点を通過できる。`,
        },
        {
          id: "b",
          text: r`圧縮力を支えるため最高点で $v_1 = 0$ を課し、$\frac{1}{2}mv_0^2 = 2mgL$ を解く`,
          isCorrect: true,
          trapReason: r`剛な棒は最高点でも小球を上向きに押し支えて半径を保てるため、通過の下限は $v_1 = 0$ である。エネルギー保存だけで $v_0 = 2\sqrt{gL}$ が出る。`,
        },
        {
          id: "c",
          text: r`最高点で棒の力が $0$ になる $m\frac{v_1^2}{L} = mg$ から $v_0$ を逆算する`,
          isCorrect: false,
          trapReason: r`$v_1 = \sqrt{gL}$ は棒の力が引っ張りから押しへ切り替わる点であり、通過できる限界（$v_1 = 0$）より速い条件である。`,
        },
        {
          id: "d",
          text: r`棒が水平になる高さ（$L$）の到達条件から $\frac{1}{2}mv_0^2 = mgL$ を立てる`,
          isCorrect: false,
          trapReason: r`高さ $L$（真横）までしか上がらない場合、そのまま逆向きに振り子のように戻り、高さ $2L$ の最高点には到達できない。`,
        },
      ],
      coreExplanation: r`軽く剛な**棒**（または両面を挟むガイドレール）は、最高点付近で小球を**上向きに押し支える**ことができる。そのため半径が縮むことはなく、最高点を通過するための下限は **$v_1 = 0$** で決まる。

$$\frac{1}{2}mv_0^2 = 0 + 2mgL \implies v_0 = 2\sqrt{gL}$$

（実際に最高点を越え切るには $v_0 > 2\sqrt{gL}$。）`,
    },
  ],
  "ME-22": [
    {
      variantId: "v2",
      question: r`軸を水平にして床に固定された半径 $R$ の滑らかな円筒の頂上から、質量 $m$ の小物体を水平向きに初速 $v_0 = \sqrt{\frac{gR}{2}}$ で滑らせた。頂上と円筒中心を結ぶ鉛直線から角 $\theta$ の位置で面から離れるときの $\cos\theta$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`初速の影響を含めない静止スタートの式から $\cos\theta = \frac{2}{3}$ をそのまま用いる`,
          isCorrect: false,
          trapReason: r`初速 $v_0$ があるとその分だけ必要な向心力が大きくなるため、静止スタートより早い角度（$\cos\theta > \frac{2}{3}$）で離れる。`,
        },
        {
          id: "b",
          text: r`頂上ですでに速さを持つため直ちに離れる条件 $\theta = 0^\circ$（$\cos\theta = 1$）をとる`,
          isCorrect: false,
          trapReason: r`直ちに離れるのは $v_0 \ge \sqrt{gR}$ のときである。ここでは $v_0 = \sqrt{gR/2} < \sqrt{gR}$ なので頂上では $N = \frac{1}{2}mg > 0$ で接している。`,
        },
        {
          id: "c",
          text: r`初速 $v_0$ を含むエネルギー保存と動径の運動方程式を連立し $N = 0$ を解く`,
          isCorrect: true,
          trapReason: r`頂上では $v_0 < \sqrt{gR}$ よりまだ面と接している。初速込みのエネルギー保存と動径方程式で $N = 0$ を解けば $\cos\theta = \frac{5}{6}$ が求まる。`,
        },
        {
          id: "d",
          text: r`頂上での速さ $v_0$ を保つ水平投射の放物線と円筒の交点から角 $\theta$ を求める`,
          isCorrect: false,
          trapReason: r`面から離れるまでは垂直抗力を受けながら円筒面上で加速するため、離脱前の軌道は放物線ではない。`,
        },
      ],
      coreExplanation: r`まず頂上で $m\frac{v_0^2}{R} = \frac{1}{2}mg < mg$ より直ちには離れないことを確認する。角 $\theta$ でのエネルギー保存は、

$$\frac{1}{2}mv_0^2 + mgR(1 - \cos\theta) = \frac{1}{2}mv^2$$

動径方向（中心向き正）の運動方程式で $N = 0$ とすると $mg\cos\theta = m\frac{v^2}{R}$。$v_0^2 = \frac{1}{2}gR$ を代入すると、

$$mg\cos\theta = \frac{1}{2}mg + 2mg(1 - \cos\theta) \implies 3\cos\theta = \frac{5}{2} \implies \cos\theta = \frac{5}{6}$$`,
    },
    {
      variantId: "v3",
      question: r`水平な床に固定された半径 $R$ の滑らかな半球面上で、頂上から鉛直線と角 $\theta_0 = 60^\circ$ の位置に質量 $m$ の小物体を置いて静かに放した。鉛直線と角 $\theta$ の位置で球面から離れるとき、$\cos\theta$ の値を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`開始角からの相対角に公式を当てはめ、$\cos(\theta - 60^\circ) = \frac{2}{3}$ を解く`,
          isCorrect: false,
          trapReason: r`$\cos\theta = \frac{2}{3}$ は頂上（$\theta_0 = 0^\circ$）から静かに放したときだけの結果であり、重力の法線成分は常に $\theta$ そのものに依存する。`,
        },
        {
          id: "b",
          text: r`角 $\theta_0$ から $\theta$ のエネルギー保存と動径の運動方程式を連立し $N = 0$ を解く`,
          isCorrect: true,
          trapReason: r`開始角 $\theta_0$ でも手順は同じで、落差 $R(\cos\theta_0 - \cos\theta)$ から $v^2$ を出し $N = 0$ を解くと $\cos\theta = \frac{2}{3}\cos\theta_0$ が出る。`,
        },
        {
          id: "c",
          text: r`$\theta_0 = 60^\circ$ 以降は重力だけで加速する条件から $\theta = 90^\circ$ で離れると解く`,
          isCorrect: false,
          trapReason: r`水平面（$\theta = 90^\circ$）に到達する前に必要な向心力 $mv^2/R$ が重力の法線成分 $mg\cos\theta$ を上回るため、手前で離脱する。`,
        },
        {
          id: "d",
          text: r`垂直抗力を $N = mg\cos(\theta - \theta_0)$ と置き、$N = 0$ となる角 $\theta$ を求める`,
          isCorrect: false,
          trapReason: r`運動中は向心力が必要なため $N$ は静的な法線成分と一致せず、また法線成分を決める角も鉛直線からの角 $\theta$ である。`,
        },
      ],
      coreExplanation: r`角 $\theta_0$ から $\theta$ までの落差は $R(\cos\theta_0 - \cos\theta)$ である。力学的エネルギー保存より、

$$mgR(\cos\theta_0 - \cos\theta) = \frac{1}{2}mv^2$$

動径方向の運動方程式 $mg\cos\theta - N = m\frac{v^2}{R}$ で $N = 0$ とすると、

$$mg\cos\theta = 2mg(\cos\theta_0 - \cos\theta) \implies \cos\theta = \frac{2}{3}\cos\theta_0$$

$\theta_0 = 60^\circ$（$\cos\theta_0 = \frac{1}{2}$）を代入すれば $\cos\theta = \frac{1}{3}$ が得られる。`,
    },
  ],
  "ME-23": [
    {
      variantId: "v2",
      question: r`水平な直線上を右向きに大きさ $a$ の一定の加速度で進む電車の天井から、軽い糸で質量 $m$ のおもりがつるされている。おもりが車内で静止したとき糸は鉛直線と角 $\theta$ をなして左に傾いた。$\tan\theta$ を求めるための初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`左向きの慣性力 $ma$ を加え、$T, mg, ma$ の水平・鉛直つり合いを立てる`,
          isCorrect: true,
          trapReason: r`右向きの加速度と逆向きに慣性力 $ma$ を導入すると車内で静止のつり合いになる。水平・鉛直の比から $\tan\theta = \frac{a}{g}$ がすぐに求まる。`,
        },
        {
          id: "b",
          text: r`右向きの慣性力 $ma$ を加え、水平成分のつり合い $T\sin\theta = ma$ を立てる`,
          isCorrect: false,
          trapReason: r`右向きに加速しているため慣性力の向きは左向きである。向きが逆だと糸が左に傾く現象と矛盾する。`,
        },
        {
          id: "c",
          text: r`進行方向の運動エネルギーを用い、$\frac{1}{2}mv^2 = mgL(1 - \cos\theta)$ を解く`,
          isCorrect: false,
          trapReason: r`おもりは車内でつり合って静止しており、電車の速さ $v$ に無関係に一定の傾き角 $\theta$ を保つ。`,
        },
        {
          id: "d",
          text: r`糸に沿う向きで $T = mg\cos\theta$ と置き、$T\sin\theta = ma$ と連立する`,
          isCorrect: false,
          trapReason: r`水平向きの慣性力 $ma$ の糸方向成分を数えていないため、$T = mg\cos\theta$ は成立しない。正しいのは $T\cos\theta = mg$ である。`,
        },
      ],
      coreExplanation: r`車内の観測者から見ると、おもりには鉛直下向きの重力 $mg$、糸に沿う張力 $T$、そして加速度と逆向き（**水平左向き**）の慣性力 $ma$ が働いてつり合っている。

$$\text{水平:}\quad T\sin\theta = ma$$
$$\text{鉛直:}\quad T\cos\theta = mg$$

辺々割ると $\tan\theta = \frac{a}{g}$ が得られる。`,
    },
    {
      variantId: "v3",
      question: r`鉛直上向きに進んでいたエレベーターが、大きさ $a$（$a < g$）の一定の減速をしながら上昇を続けている。このときエレベーター内の体重計に乗っている質量 $m$ の人が受ける垂直抗力 $N$ を求めたい。エレベーター内の観測者の立場での初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`慣性力 $ma$ を下向きに加え、つり合い $N = mg + ma$ から $N$ を解く`,
          isCorrect: false,
          trapReason: r`減速しながらの上昇では加速度ベクトルは鉛直下向きである。慣性力は速度ではなく加速度と逆向きなので上向きになる。`,
        },
        {
          id: "b",
          text: r`減速中は無重力状態になる条件を用い、体重計からの抗力を $N = 0$ と置く`,
          isCorrect: false,
          trapReason: r`$N = 0$ となるのは自由落下（下向き加速度 $a = g$）のときだけであり、ここでは $a < g$ なので床に接したままである。`,
        },
        {
          id: "c",
          text: r`慣性力 $ma$ を上向きに加え、運動方程式 $ma = mg - N - ma$ を立てる`,
          isCorrect: false,
          trapReason: r`慣性力を導入した非慣性系では人は静止（相対加速度 $0$）しているため、運動方程式と慣性力を二重に書いてはいけない。`,
        },
        {
          id: "d",
          text: r`慣性力 $ma$ を上向きに加え、エレベーター内のつり合い $N + ma = mg$ を立てる`,
          isCorrect: true,
          trapReason: r`上向きに進みながらの減速では加速度が下向きのため、慣性力は上向きに $ma$ となる。つり合いから $N = m(g - a)$ がそのまま求まる。`,
        },
      ],
      coreExplanation: r`「上向きに進みながら減速」とは、**加速度が鉛直下向き（大きさ $a$）**という意味である。したがってエレベーター内の観測者から見た慣性力は**鉛直上向きに $ma$** となる。

$$N + ma = mg \implies N = m(g - a)$$

エレベーターが「上向き減速」でも「下向き加速」でも、加速度の向きが下向きなら結果は同じになる。`,
    },
  ],
  "ME-24": [
    {
      variantId: "v2",
      question: r`右下がりの滑らかな斜面（傾斜角 $\theta$）を持つ台が、水平左向きに一定の加速度 $a_0$（$a_0 < g\cot\theta$）で運動している。斜面上に置いた質量 $m$ の小物体の斜面に対する加速度 $a'$ と垂直抗力 $N$ を、台上の観測者の立場で求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`左向きの慣性力 $ma_0$ を加え、平行に $ma' = mg\sin\theta - ma_0\cos\theta$、垂直に $N = mg\cos\theta + ma_0\sin\theta$ を立てる`,
          isCorrect: false,
          trapReason: r`台の加速度が水平左向きなので、慣性力は逆の水平右向き（斜面を下らせる向き）に働く。`,
        },
        {
          id: "b",
          text: r`垂直抗力を $N = mg\cos\theta$ と置き、右向き慣性力込みで斜面の運動方程式を解く`,
          isCorrect: false,
          trapReason: r`右向きの慣性力に斜面に垂直上向きの成分 $ma_0\sin\theta$ があるため、垂直抗力は $N = mg\cos\theta - ma_0\sin\theta$ に減少する。`,
        },
        {
          id: "c",
          text: r`重力と慣性力の合力の大きさを $m$ で割り、$a' = \sqrt{g^2 + a_0^2}$ を求める`,
          isCorrect: false,
          trapReason: r`小物体は斜面に沿って運動するよう垂直抗力で拘束されるため、見かけの重力を斜面に平行な成分へ射影する必要がある。`,
        },
        {
          id: "d",
          text: r`右向きの慣性力 $ma_0$ を加え、平行に $ma'$ の運動方程式、垂直につり合いを立てる`,
          isCorrect: true,
          trapReason: r`台の左向き加速に対して右向きの慣性力 $ma_0$ を導入し、斜面座標に分けると相対加速度 $a'$ と垂直抗力 $N$ を同時に確定できる。`,
        },
      ],
      coreExplanation: r`台の加速度が水平左向きなので、台上の観測者から見た慣性力は**水平右向き（$ma_0$）**に働く。これを右下がり斜面座標（平行：下向き正、垂直：上向き正）に分解する。

$$\text{平行:}\quad ma' = mg\sin\theta + ma_0\cos\theta$$
$$\text{垂直:}\quad N + ma_0\sin\theta = mg\cos\theta$$

よって $a' = g\sin\theta + a_0\cos\theta$、$N = mg\cos\theta - ma_0\sin\theta$。（$a_0 < g\cot\theta$ の条件により $N > 0$ で斜面から離れないことが保証される。）`,
    },
    {
      variantId: "v3",
      question: r`右下がりの粗い斜面（傾斜角 $\theta = 45^\circ$、静止摩擦係数 $\mu = \frac{1}{3}$）を持つ台を水平右向きに加速度 $a_0$ で動かす。小物体が斜面に沿って上向きに滑り出す直前の最大加速度 $a_{\max}$ を求めたい。台上の観測者の立場での初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`左向きの慣性力 $ma_0$ と下向き $\mu N$ を加え、斜面平行・垂直のつり合いを連立する`,
          isCorrect: true,
          trapReason: r`上向きに滑り出す直前の摩擦力は下向き $\mu N$ であり、$N$ にも慣性力の垂直成分 $ma_0\sin\theta$ が入る。両方向のつり合い連立で $a_{\max} = 2g$ が求まる。`,
        },
        {
          id: "b",
          text: r`最大静止摩擦力を $\mu mg\cos\theta$ とし、$ma_0\cos\theta = mg\sin\theta + \mu mg\cos\theta$ を解く`,
          isCorrect: false,
          trapReason: r`水平左向きの慣性力によって垂直抗力が $mg\cos\theta + ma_0\sin\theta$ に増加するため、静止摩擦の最大値も同時に大きくなる。`,
        },
        {
          id: "c",
          text: r`最大静止摩擦力 $\mu N$ を上向きに加え、$ma_0\cos\theta + \mu N = mg\sin\theta$ を立てる`,
          isCorrect: false,
          trapReason: r`斜面を上向きに滑り出す直前なので、静止摩擦力はそれを妨げる斜面に沿って下向きに働く。`,
        },
        {
          id: "d",
          text: r`摩擦がない場合の上限式 $a_{\max} = g\tan\theta$ を用い、$a_{\max} = g$ を求める`,
          isCorrect: false,
          trapReason: r`$a_0 = g\tan\theta$ は摩擦力が $0$ でつり合う値であり、静止摩擦力が働く場合はさらに大きな加速度まで耐えられる。`,
        },
      ],
      coreExplanation: r`台上の観測者から見ると左向きの慣性力 $ma_0$ が働く。上向きに滑り出す直前なので、最大静止摩擦力 $\mu N$ は**斜面に沿って下向き**である。

$$\text{垂直:}\quad N = mg\cos\theta + ma_0\sin\theta$$
$$\text{平行:}\quad ma_0\cos\theta = mg\sin\theta + \mu N$$

$\theta = 45^\circ$、$\mu = \frac{1}{3}$ を代入すると $a_{\max} = g\frac{1 + 1/3}{1 - 1/3} = 2g$ が得られる。`,
    },
  ],
  "ME-25": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上で、左右の固定壁にそれぞればね定数 $k_1, k_2$ の軽いばねを取り付け、両ばねの他端をいずれも質量 $m$ の小物体に固定した。両ばねがともに自然長になる位置を原点 $x = 0$、右向きを正としたとき、この単振動の角振動数 $\omega$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`運動方程式を $ma = -(k_1 + k_2)x$ と整理し、$\omega = \sqrt{\frac{k_1 + k_2}{m}}$ を読む`,
          isCorrect: true,
          trapReason: r`片方が伸びればもう片方は縮み、2つの弾性力は同じ復元向きに加わる。標準形にまとめると並列合成定数 $K = k_1 + k_2$ と $\omega$ が直ちに読める。`,
        },
        {
          id: "b",
          text: r`直列合成定数 $K = \frac{k_1 k_2}{k_1 + k_2}$ を用い、$\omega = \sqrt{\frac{K}{m}}$ を求める`,
          isCorrect: false,
          trapReason: r`直列式は1列につないだばね同士に同じ力が伝わる場合に成り立つ。物体の両側に固定した配置では伸び・縮みが共通になり並列として足し合う。`,
        },
        {
          id: "c",
          text: r`左右の弾性力の差から $ma = -|k_1 - k_2|x$ を立て、$\omega$ を読む`,
          isCorrect: false,
          trapReason: r`物体が右（$x > 0$）へずれると左ばねは伸びて左に引き、右ばねは縮んで左に押すため、2力は逆向きではなく同じ左向きに強め合う。`,
        },
        {
          id: "d",
          text: r`片道ずつ各ばねが働くと計算し、$T = \pi\left(\sqrt{\frac{m}{k_1}} + \sqrt{\frac{m}{k_2}}\right)$ とする`,
          isCorrect: false,
          trapReason: r`両ばねは物体に固定されており常に同時に伸び縮みして力を及ぼすため、別々の半周期に分けて計算することはできない。`,
        },
      ],
      coreExplanation: r`物体が原点から右に $x$（$>0$）だけ変位すると、左ばねは $x$ 伸びて**左向きに $k_1 x$** で引き、右ばねは $x$ 縮んで**左向きに $k_2 x$** で押す。$x < 0$ でも同様に2力とも右向きに働く。

$$ma = -k_1 x - k_2 x = -(k_1 + k_2)x$$

したがって中心 $x_0 = 0$、有効ばね定数 $K = k_1 + k_2$、角振動数 $\omega = \sqrt{\frac{k_1 + k_2}{m}}$。`,
    },
    {
      variantId: "v3",
      question: r`傾斜角 $\theta$ の滑らかな斜面の上端にばね定数 $k$ の軽いばねを固定し、ばねの下端に質量 $m$ の小物体をつないだ。自然長の位置を $x = 0$、斜面に沿って下向きを正に $x$ 軸をとるとき、振動中心 $x_0$ と周期 $T$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`実効ばね定数 $K = k\sin\theta$ を用い、$T = 2\pi\sqrt{\frac{m}{k\sin\theta}}$ を求める`,
          isCorrect: false,
          trapReason: r`斜面に沿った伸び $x$ に対する弾性力はそのまま $kx$ であり、$\sin\theta$ が掛かるのは重力成分だけである。`,
        },
        {
          id: "b",
          text: r`中心を $x_0 = \frac{mg\cos\theta}{k}$ とし、垂直成分から周期 $T$ を求める`,
          isCorrect: false,
          trapReason: r`重力の垂直成分 $mg\cos\theta$ は垂直抗力 $N$ とつり合って運動に関与しない。中心を決めるのは斜面平行成分 $mg\sin\theta$ である。`,
        },
        {
          id: "c",
          text: r`運動方程式を $ma = -k(x - \frac{mg\sin\theta}{k})$ に整理し、$x_0$ と $T$ を読む`,
          isCorrect: true,
          trapReason: r`一定の重力成分 $mg\sin\theta$ は振動中心をずらすだけで $K = k$ は変わらない。標準形から $x_0 = \frac{mg\sin\theta}{k}$ と周期 $2\pi\sqrt{m/k}$ が一括で決まる。`,
        },
        {
          id: "d",
          text: r`中心を $x_0 = \frac{mg}{k}$ とし、周期を $T = 2\pi\sqrt{\frac{m\sin\theta}{k}}$ と求める`,
          isCorrect: false,
          trapReason: r`斜面上では平行重力成分が $mg\sin\theta$ に減るため中心は $\frac{mg\sin\theta}{k}$ になり、周期は角度によらず $2\pi\sqrt{\frac{m}{k}}$ のままである。`,
        },
      ],
      coreExplanation: r`斜面に沿って下向きを正とすると、平行重力成分は一定の $+mg\sin\theta$、ばねの弾性力は $-kx$ である。

$$ma = mg\sin\theta - kx = -k\left(x - \frac{mg\sin\theta}{k}\right)$$

よって振動中心は $x_0 = \frac{mg\sin\theta}{k}$、復元係数 $K = k$ となり、周期は傾斜角 $\theta$ によらず $T = 2\pi\sqrt{\frac{m}{k}}$ となる。`,
    },
  ],
  "ME-26": [
    {
      variantId: "v2",
      question: r`ばね定数 $k$ の水平ばねにつないだ質量 $m$ の小物体が、振幅 $A$、周期 $T = 2\pi\sqrt{\frac{m}{k}}$ で単振動している。振動中心 $x = 0$ を正向きに通過した瞬間から、初めて $x = +\frac{\sqrt{3}}{2}A$ に到達するまでの所要時間 $t_1$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`中心から端の距離比 $\frac{\sqrt{3}}{2}$ を $\frac{T}{4}$ に掛け、$t_1 = \frac{\sqrt{3}}{8}T$ とする`,
          isCorrect: false,
          trapReason: r`単振動は中心付近ほど速く端付近ほど遅いため、移動距離と所要時間は比例しない。`,
        },
        {
          id: "b",
          text: r`射影 $x = A\cos\theta$ に当てはめ、$\cos\theta = \frac{\sqrt{3}}{2}$ より $t_1 = \frac{T}{12}$ とする`,
          isCorrect: false,
          trapReason: r`$x = A\cos\theta$ は端 $x = +A$ を $\theta = 0$ とする設定であり、$\frac{T}{12}$ は端 $x = +A$ から $+\frac{\sqrt{3}}{2}A$ まで（逆側）の時間である。`,
        },
        {
          id: "c",
          text: r`射影 $x = A\sin\theta$ に当てはめ、$\sin\theta = \frac{\sqrt{3}}{2}$ より $t_1 = \frac{T}{6}$ とする`,
          isCorrect: true,
          trapReason: r`中心スタートなので $x = A\sin\theta$ が適合する。$\sin\theta = \frac{\sqrt{3}}{2}$ から位相角 $\frac{\pi}{3}$ を読めば、所要時間 $t_1 = \frac{T}{6}$ が素早く出る。`,
        },
        {
          id: "d",
          text: r`最大速さ $v_{\max} = A\omega$ を一定に用い、$t_1 = \frac{\sqrt{3}A}{2v_{\max}}$ と計算する`,
          isCorrect: false,
          trapReason: r`中心を離れると復元力で減速して速さが $v_{\max}$ より小さくなるため、この値は実際の所要時間より短くなる。`,
        },
      ],
      coreExplanation: r`$t = 0$ で原点 $x = 0$ を正向きに通過するので、等速円運動の射影は $x = A\sin\theta$ とおける。

$$\sin\theta_1 = \frac{\sqrt{3}}{2} \implies \theta_1 = \frac{\pi}{3}$$

位相角 $2\pi$ が周期 $T$ に対応するため、

$$t_1 = \frac{\pi/3}{2\pi}T = \frac{T}{6} = \frac{\pi}{3}\sqrt{\frac{m}{k}}$$

中心から端までのうち、最初の $\frac{\sqrt{3}}{2}A$ に $\frac{T}{6}$、残りの短い区間に $\frac{T}{12}$ がかかる。`,
    },
    {
      variantId: "v3",
      question: r`振幅 $A = 0.20\text{ m}$、周期 $T = 0.40\pi\text{ s}$ の単振動をする小物体が、振動中心から変位 $x = 0.12\text{ m}$ の位置を通過するときの速さ $v$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`中心から端の速さを直線補間し、$v = v_{\max}\left(1 - \frac{x}{A}\right)$ から算出する`,
          isCorrect: false,
          trapReason: r`位置 $x$ と速さ $v$ は直線ではなく、円（楕円）の関係 $(x/A)^2 + (v/A\omega)^2 = 1$ を満たす。`,
        },
        {
          id: "b",
          text: r`等速円運動の速さ $v = A\omega$（$\omega = \frac{2\pi}{T}$）を任意の位置 $x$ に適用する`,
          isCorrect: false,
          trapReason: r`$A\omega$ は円運動そのものの速さ（＝振動中心での最大速さ）であり、単振動の速さはその射影成分 $A\omega\sin\theta$ である。`,
        },
        {
          id: "c",
          text: r`最大加速度 $a = A\omega^2$ を等加速度式 $v^2 = v_{\max}^2 - 2ax$ に代入する`,
          isCorrect: false,
          trapReason: r`単振動の加速度は位置 $x$ に比例して変化するため、一定の最大加速度を使う等加速度公式は適用できない。`,
        },
        {
          id: "d",
          text: r`$\omega = \frac{2\pi}{T}$ から $v_{\max} = A\omega$ を出し、$v = A\omega\sin\theta$（$\cos\theta = \frac{x}{A}$）で求める`,
          isCorrect: true,
          trapReason: r`変位比 $\frac{x}{A} = \frac{3}{5}$ から速度の射影比 $\sin\theta = \frac{4}{5}$ が分かり、$v_{\max} = 1.0\text{ m/s}$ を掛けて $v = 0.80\text{ m/s}$ が求められる。`,
        },
      ],
      coreExplanation: r`まず角振動数と最大速さを確定する。

$$\omega = \frac{2\pi}{0.40\pi} = 5.0\text{ rad/s}, \qquad v_{\max} = A\omega = 1.0\text{ m/s}$$

等速円運動の射影より、

$$\cos\theta = \frac{x}{A} = \frac{0.12}{0.20} = \frac{3}{5} \implies \sin\theta = \frac{4}{5}$$

したがって、

$$v = v_{\max}\sin\theta = 1.0 \times \frac{4}{5} = 0.80\text{ m/s}$$

（次のエネルギー保存から得られる $v = \omega\sqrt{A^2 - x^2}$ とも一致する。）

$$\frac{1}{2}m\omega^2 A^2 = \frac{1}{2}mv^2 + \frac{1}{2}m\omega^2 x^2$$`,
    },
  ],
  "ME-27": [
    {
      variantId: "v2",
      question: r`床に立てたばね定数 $k$ の軽い鉛直ばねの上端に質量 $m$ の皿Aが固定され、その上に質量 $m$ の物体Bが接着せずに乗っている。自然長の位置を $x = 0$、鉛直上向きを正として、つり合い位置 $x_0 = -\frac{2mg}{k}$ から下向きに $d$（$d > \frac{2mg}{k}$）押し下げて静かに放したとき、BがAから離れる位置を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`つり合い位置 $x_0 = -\frac{2mg}{k}$ で速さが最大になるため、そこで分離すると解く`,
          isCorrect: false,
          trapReason: r`つり合い位置では加速度 $a = 0$ なので垂直抗力は $N = mg > 0$ であり、BはまだしっかりAに押されている。`,
        },
        {
          id: "b",
          text: r`放した直後の最下点で上向き加速度が最大になるため、そこで分離すると解く`,
          isCorrect: false,
          trapReason: r`最下点では加速度が上向き正（$a > 0$）なので、$N = m(g + a) > mg$ となりBはAに強く押し付けられる。`,
        },
        {
          id: "c",
          text: r`最高点 $x = x_0 + d$ で速さが $0$ になるため、最高点の座標を分離位置とする`,
          isCorrect: false,
          trapReason: r`$d > \frac{2mg}{k}$ なので最高点に達する前に自然長 $x = 0$ を通過する。自然長を越えるとばねがAを下に引くため、最高点より手前で分離する。`,
        },
        {
          id: "d",
          text: r`一体の $2ma = -kx - 2mg$ と $ma = N - mg$ を連立し、$N = 0$ の位置を求める`,
          isCorrect: true,
          trapReason: r`一体時の加速度 $a$ をBの運動方程式に入れると重力が相殺し $N = -\frac{1}{2}kx$ が得られる。振幅条件より自然長 $x = 0$ に届くため、そこで分離する。`,
        },
      ],
      coreExplanation: r`自然長を $x = 0$、鉛直上向きを正とする。密着中（$N \ge 0$）の一体およびB単体の運動方程式は、

$$2ma = -kx - 2mg \implies a = -\frac{k}{2m}x - g$$
$$ma = N - mg \implies N = m(a + g) = -\frac{1}{2}kx$$

重力の項が相殺して **$N = 0$ は自然長 $x = 0$**（$a = -g$ の自由落下加速度になる瞬間）で起こる。条件 $d > |x_0| = \frac{2mg}{k}$ より実際に自然長まで到達するので、分離位置は $x = 0$。`,
    },
    {
      variantId: "v3",
      question: r`傾斜角 $\theta$ の滑らかな斜面の下端に固定されたばね定数 $k$ の軽いばねの上端に質量 $m$ の物体Aが取り付けられ、その上側に質量 $m$ の物体Bが接して置かれている。自然長を $x = 0$、斜面上向きを正とし、つり合い位置 $x_0 = -\frac{2mg\sin\theta}{k}$ から下向きに $d$（$d > \frac{2mg\sin\theta}{k}$）押し縮めて放した。BがAから離れる位置を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`つり合い位置 $x_0 = -\frac{2mg\sin\theta}{k}$ でばね力が弱まるため、$x_0$ を分離位置とする`,
          isCorrect: false,
          trapReason: r`つり合い位置では $a = 0$ で $N = mg\sin\theta > 0$ のため、BとAはまだ密着したままである。`,
        },
        {
          id: "b",
          text: r`一体の $2ma = -kx - 2mg\sin\theta$ と $ma = N - mg\sin\theta$ を連立し、$N = 0$ の位置を求める`,
          isCorrect: true,
          trapReason: r`斜面でも重力成分 $mg\sin\theta$ が相殺して $N = -\frac{1}{2}kx$ になる。$d > |x_0|$ により自然長へ到達するので、分離位置は $x = 0$ と確定する。`,
        },
        {
          id: "c",
          text: r`斜面成分のつり合いが変わるため、自然長より上の $x = +\frac{2mg\sin\theta}{k}$ を分離位置とする`,
          isCorrect: false,
          trapReason: r`自然長 $x = 0$ を越えた瞬間にばねがAを斜面に沿って下向きに引き始めるため、$x > 0$ では密着を維持できない。`,
        },
        {
          id: "d",
          text: r`押し縮め量 $d$ だけで加速度が決まるため、$N = kd - mg\sin\theta = 0$ を解く`,
          isCorrect: false,
          trapReason: r`放した直後は $a > 0$ でBはAに強く押されており、自然長からの縮みは $d + |x_0|$ であるうえ、Bに分配される弾性力はその半分になる。`,
        },
      ],
      coreExplanation: r`自然長を $x = 0$、斜面に沿って上向きを正として、一体およびBだけの運動方程式を立てる。

$$2ma = -kx - 2mg\sin\theta \implies a = -\frac{k}{2m}x - g\sin\theta$$
$$ma = N - mg\sin\theta \implies N = m(a + g\sin\theta) = -\frac{1}{2}kx$$

やはり重力成分が相殺し、**$x = 0$（自然長）で $N = 0$** となる。振幅 $d > \frac{2mg\sin\theta}{k}$ なので自然長に確実に到達し、分離位置は $x = 0$。`,
    },
  ],
  "ME-28": [
    {
      variantId: "v2",
      question: r`粗い水平面（動摩擦係数 $\mu'$）上で、左端を固定したばね定数 $k$ の軽いばねに質量 $m$ の物体がつながれている。物体が左側の位置 $x_2 = -5x_f$（ただし $x_f = \frac{\mu' mg}{k}$）から右向き（正の向き）に動き出した（最大静止摩擦力よりばねの弾性力は大きい）。次に右端で折り返す停止位置 $x_3$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`動摩擦力を右向きに $ma = -k(x - x_f)$ と立て、中心 $+x_f$ の折り返しから $x_3$ を求める`,
          isCorrect: false,
          trapReason: r`物体は右向き（$v > 0$）に進むため、動摩擦力は運動を妨げる左向き（$-\mu' mg$）に働き、中心は負側の $-x_f$ に移る。`,
        },
        {
          id: "b",
          text: r`中心を自然長 $x = 0$ とし、片道ごとに振幅が半分になる式から $x_3 = +2.5x_f$ と置く`,
          isCorrect: false,
          trapReason: r`振幅は一定の比率（半分など）で減るのではなく、往路・復路ごとに一定の差 $2x_f$ だけ減る。`,
        },
        {
          id: "c",
          text: r`中心を $-x_f$ とし、摩擦による振幅減少 $2x_f$ を差し引いて $x_3 = -x_f + 2x_f = +x_f$ と置く`,
          isCorrect: false,
          trapReason: r`摩擦の効果は中心のずれに含まれており、振幅からさらに引くと二重計上になる。`,
        },
        {
          id: "d",
          text: r`動摩擦力を左向きに $ma = -k(x + x_f)$ と立て、中心 $-x_f$ の折り返しから $x_3$ を求める`,
          isCorrect: true,
          trapReason: r`速度と逆向き（左向き）の動摩擦力 $-\mu' mg$ を入れると振動中心は $-x_f$ になる。振幅 $4x_f$ を折り返せば停止位置 $x_3 = +3x_f$ が決まる。`,
        },
      ],
      coreExplanation: r`物体が右向き（正の向き）に進む間、動摩擦力は**左向き（負の向き）**に一定の大きさ $\mu' mg$ で働く。

$$ma = -kx - \mu' mg = -k(x + x_f)$$

中心は **$-x_f$**、振幅は $A_2 = |-5x_f - (-x_f)| = 4x_f$ である。したがって右端の折り返し位置は、

$$x_3 = -x_f + 4x_f = +3x_f$$

（次のエネルギー収支でも完全に一致する。）

$$\frac{1}{2}k(25x_f^2 - 9x_f^2) = 8kx_f^2 = \mu' mg \cdot 8x_f$$`,
    },
    {
      variantId: "v3",
      question: r`粗い水平面（動摩擦係数 $\mu'$）上で、ばね定数 $k$ のばねにつないだ質量 $m$ の物体を自然長 $x = 0$ から右向きに $x_1 = 6.0\text{ cm}$ 引いて静かに放した（$x_f = \frac{\mu' mg}{k} = 1.0\text{ cm}$ で、動き出す条件は満たす）。物体が左向きに進んで最初に停止するまでに速さが最大となる位置 $x_v$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`自然長で弾性力が $0$ になる条件から、最大速さの位置を $x_v = 0\text{ cm}$ とする`,
          isCorrect: false,
          trapReason: r`自然長 $x = 0$ では弾性力が $0$ で右向きの動摩擦力だけが残るため、すでに減速が始まっている。最大速さはそれより手前（正側）で起きる。`,
        },
        {
          id: "b",
          text: r`出発点 $x_1 = 6.0\text{ cm}$ と摩擦のずれから、左側の $x_v = -1.0\text{ cm}$ を最大速さの位置とする`,
          isCorrect: false,
          trapReason: r`左向き運動時の振動中心は $+x_f = +1.0\text{ cm}$ である。符号を反転させた $-1.0\text{ cm}$ は右向きへ折り返した後の中心位置である。`,
        },
        {
          id: "c",
          text: r`右端と自然長の中点で最大速さになる式から、$x_v = 3.0\text{ cm}$ を求める`,
          isCorrect: false,
          trapReason: r`最大速さの位置は $x_1$ ではなく $kx = \mu' mg$（合力 $0$）で決まるため、$x_v = \frac{\mu' mg}{k} = 1.0\text{ cm}$ である。`,
        },
        {
          id: "d",
          text: r`左向き運動の式 $ma = -k(x - x_f)$ の振動中心から、$x_v = +1.0\text{ cm}$ を求める`,
          isCorrect: true,
          trapReason: r`速さが最大になるのは加速度が $0$ に切り替わる振動中心である。左向き運動中の動摩擦力は右向きなので中心は $+x_f = +1.0\text{ cm}$ となる。`,
        },
      ],
      coreExplanation: r`物体が最大速さになるのは**加速度（合力）が $0$ になる位置＝その半周期の振動中心**である。左向きに動く間は動摩擦力が右向きに働くので、

$$ma = -kx + \mu' mg = -k(x - x_f)$$

したがって最大速さの位置は $x_v = +x_f = +1.0\text{ cm}$。ちなみに振幅は $6.0 - 1.0 = 5.0\text{ cm}$、左端の折り返し位置は $1.0 - 5.0 = -4.0\text{ cm}$、停止までの時間は $\pi\sqrt{\frac{m}{k}}$ である。`,
    },
  ],
  "ME-29": [
    {
      variantId: "v2",
      question: r`全長 $H$ で一様な太さの円柱が密度 $\rho$ の広い液体に直立して浮かんでおり、つり合い時の水面下の深さは $h_0$ である。つり合い位置から上下にわずかに振動させたとき（上端が出ず下端が常に水中）、周期 $T$ を $h_0$ と $g$ で表したい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`全長 $H$ を単振り子の長さに当てはめ、$T = 2\pi\sqrt{\frac{H}{g}}$ を立てる`,
          isCorrect: false,
          trapReason: r`質量 $m$ と浮力のつり合いから消去されて残るのは全長 $H$ ではなく、つり合い時の水面下の深さ $h_0$ である。`,
        },
        {
          id: "b",
          text: r`$ma = -\rho Sgx$ に $m = \rho Sh_0$ を代入し、$a = -\frac{g}{h_0}x$ から出す`,
          isCorrect: true,
          trapReason: r`つり合い式で質量 $m = \rho S h_0$ を消去すると $\rho S$ が約分され、角振動数 $\sqrt{g/h_0}$ から周期 $T = 2\pi\sqrt{h_0/g}$ が直接得られる。`,
        },
        {
          id: "c",
          text: r`質量 $m$ が未定のため周期は決まらないとし、$S$ と $\rho$ の比だけを求める`,
          isCorrect: false,
          trapReason: r`質量 $m$ はつり合い式 $m = \rho S h_0$ によって $\rho, S, h_0$ で消去できるため、$T$ は $h_0$ と $g$ だけで確定する。`,
        },
        {
          id: "d",
          text: r`水面上の高さ $H - h_0$ を用い、$T = 2\pi\sqrt{\frac{H - h_0}{g}}$ を立てる`,
          isCorrect: false,
          trapReason: r`浮力のつり合いは水面下の深さ $h_0$ で決まり、水面より上の部分の高さ $H - h_0$ は運動方程式に現れない。`,
        },
      ],
      coreExplanation: r`断面積を $S$ とすると、つり合い条件は $mg = \rho S h_0 g$。つり合い位置から下向きに $x$ だけずれたときの運動方程式は、

$$ma = mg - \rho S(h_0 + x)g = -\rho S g x$$

$m = \rho S h_0$ を代入すると $\rho S$ が約分されて、

$$a = -\frac{g}{h_0}x \implies T = 2\pi\sqrt{\frac{h_0}{g}}$$`,
    },
    {
      variantId: "v3",
      question: r`密度 $\rho$ の液体を入れた十分に広い水槽で、ばね定数 $k$ の軽い鉛直ばねからつるした断面積 $S$・質量 $m$ の円柱が一部を沈めて静止している。つり合い位置からわずかに上下に振動させたとき（上端が常に水面より上、下端が常に水中）、周期 $T$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`ばねで支えるため浮力は一定とし、$ma = -kx$ から $T = 2\pi\sqrt{\frac{m}{k}}$ を出す`,
          isCorrect: false,
          trapReason: r`円柱が上下すると液面下の深さが変化するため、浮力もばね力と同時に復元力 $-\rho S g x$ を生む。`,
        },
        {
          id: "b",
          text: r`浮力がばね力を弱める向きに働くので、$ma = -(k - \rho Sg)x$ から周期を出す`,
          isCorrect: false,
          trapReason: r`下に押し下げるとばねは上向きに引き戻し、浮力も上向きに増える。2つの復元力は同じ向きに強め合うので和 $k + \rho S g$ になる。`,
        },
        {
          id: "c",
          text: r`ばね力増分 $-kx$ と浮力増分 $-\rho Sgx$ を足し、$ma = -(k + \rho Sg)x$ から周期を出す`,
          isCorrect: true,
          trapReason: r`ばね力と浮力の増分はともに変位と逆向きに強め合うため、復元係数の和 $K = k + \rho S g$ が有効定数となり周期が確定する。`,
        },
        {
          id: "d",
          text: r`直列の合成係数 $K = \frac{k\rho Sg}{k + \rho Sg}$ を用い、$T = 2\pi\sqrt{\frac{m}{K}}$ から周期を出す`,
          isCorrect: false,
          trapReason: r`ばね力と浮力は同一の変位 $x$ に応じて並列に同じ物体へ働くため、合成定数は直列式ではなく和 $k + \rho S g$ である。`,
        },
      ],
      coreExplanation: r`つり合い位置から下向きに $x$ だけ変位すると、ばねは $x$ 伸びて**上向きに $kx$** の復元力増分を生じ、同時に液中の体積が $Sx$ 増えて**上向きに $\rho S g x$** の浮力増分を生じる。

$$ma = -(k + \rho S g)x$$

したがって有効復元係数は $K = k + \rho S g$、周期は、

$$T = 2\pi\sqrt{\frac{m}{k + \rho S g}}$$`,
    },
  ],
  "ME-30": [
    {
      variantId: "v2",
      question: r`長さ $L$ の軽い糸におもりをつるした単振り子の支点の鉛直下 $d = \frac{5}{9}L$ に釘がある。振れ角が十分小さい範囲（釘に引っかかった側でも十分小さい）の左側で静かに放したとき、この運動の1周期 $T$ を釘がないときの周期 $T_0 = 2\pi\sqrt{\frac{L}{g}}$ で表したい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`長さの平均 $\frac{13}{18}L$ を用い、$T = \sqrt{\frac{13}{18}}T_0$ とする`,
          isCorrect: false,
          trapReason: r`周期は平方根に比例する非線形関数なので、長さを算術平均してから平方根をとっても正しい値にはならない。`,
        },
        {
          id: "b",
          text: r`左の半周期 $\frac{T_0}{2}$ と、右の長さ $\frac{4}{9}L$ の半周期を足して求める`,
          isCorrect: true,
          trapReason: r`両側とも微小振動近似が成り立ち張力は仕事 $0$ なので、左右それぞれの半周期 $\frac{1}{2}T_0$ と $\frac{1}{3}T_0$ を足して $\frac{5}{6}T_0$ が求まる。`,
        },
        {
          id: "c",
          text: r`右の半周期を $\frac{4}{9}\cdot\frac{T_0}{2}$ とし、左の半周期に足して求める`,
          isCorrect: false,
          trapReason: r`周期は長さに比例するのではなく平方根に比例するため、比は $\frac{4}{9}$ ではなく $\sqrt{\frac{4}{9}} = \frac{2}{3}$ である。`,
        },
        {
          id: "d",
          text: r`釘までの距離 $d = \frac{5}{9}L$ を右側に使い、$\pi(\sqrt{L/g} + \sqrt{5L/(9g)})$ とする`,
          isCorrect: false,
          trapReason: r`釘に引っかかったあとの有効な糸の長さは $d$ ではなく残りの長さ $L - d = \frac{4}{9}L$ である。`,
        },
      ],
      coreExplanation: r`釘に引っかかった後の糸の長さは $L - d = L - \frac{5}{9}L = \frac{4}{9}L$ である。右側の半周期は、

$$\pi\sqrt{\frac{4L}{9g}} = \frac{2}{3}\pi\sqrt{\frac{L}{g}} = \frac{1}{3}T_0$$

左側の半周期 $\frac{1}{2}T_0$ と足し合わせると、

$$T = \frac{1}{2}T_0 + \frac{1}{3}T_0 = \frac{5}{6}T_0$$`,
    },
    {
      variantId: "v3",
      question: r`長さ $L$ の単振り子の支点の鉛直下 $d = \frac{3}{4}L$ に釘がある。振れ角が十分に小さい位置（左側）で静かに放してから、最初に右側の最高点に到達するまでの時間 $t_1$ を求めたい（右側でも振れ角は十分小さい）。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`左側の $\frac{1}{4}$ 周期 $\frac{\pi}{2}\sqrt{L/g}$ と右側の $\frac{1}{4}$ 周期 $\frac{\pi}{2}\sqrt{(L - d)/g}$ を足す`,
          isCorrect: true,
          trapReason: r`左端から最下点までが長さ $L$ の $\frac{1}{4}$ 周期、最下点から右端までが長さ $L - d$ の $\frac{1}{4}$ 周期なので、和から $t_1 = \frac{3\pi}{4}\sqrt{L/g}$ が出る。`,
        },
        {
          id: "b",
          text: r`左側の半周期 $\pi\sqrt{L/g}$ と右側の半周期 $\pi\sqrt{(L - d)/g}$ を足し合わせる`,
          isCorrect: false,
          trapReason: r`片側の最高点から反対側の最高点までは1往復の半分であり、それぞれの側で進むのは $\frac{1}{2}$ 周期ではなく $\frac{1}{4}$ 周期である。`,
        },
        {
          id: "c",
          text: r`左右の最高点の角度が等しいことから、所要時間を $t_1 = \pi\sqrt{L/g}$ とする`,
          isCorrect: false,
          trapReason: r`保存するのは角度ではなく高さである。糸が短い右側では角振動数 $\sqrt{g/(L-d)}$ が大きくなるため所要時間は左側より短い。`,
        },
        {
          id: "d",
          text: r`右側だけの単振動の半周期 $t_1 = \pi\sqrt{(L - d)/g}$ を用いる`,
          isCorrect: false,
          trapReason: r`鉛直線の左側を通過する間はおもりの振り子の長さは $L$ なので、$L$ 側の $\frac{1}{4}$ 周期と $L-d$ 側の $\frac{1}{4}$ 周期を足す必要がある。`,
        },
      ],
      coreExplanation: r`左の最高点から最下点（鉛直線）までは長さ $L$ の **$\frac{1}{4}$ 周期**、最下点から右の最高点までは長さ $L - d = \frac{L}{4}$ の **$\frac{1}{4}$ 周期**である。

$$t_1 = \frac{\pi}{2}\sqrt{\frac{L}{g}} + \frac{\pi}{2}\sqrt{\frac{L}{4g}} = \frac{\pi}{2}\sqrt{\frac{L}{g}}\left(1 + \frac{1}{2}\right) = \frac{3\pi}{4}\sqrt{\frac{L}{g}}$$`,
    },
  ],
  "ME-31": [
    {
      variantId: "v2",
      question: r`半径 $R$、質量 $M$、地表の重力加速度 $g$ の地球のまわりを、質量 $m$ の人工衛星が半径 $r$ の円軌道を描いて回っている。無限遠を位置エネルギーの基準としたとき、この衛星の力学的エネルギー $E$ を $g, R, r, m$ で表したい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`位置エネルギーだけを用い、$E = -G\frac{Mm}{r} = -\frac{mgR^2}{r}$ と置く`,
          isCorrect: false,
          trapReason: r`円軌道上では衛星は大きな速さ $v$ で回っているため、正の運動エネルギー $K = +\frac{GMm}{2r}$ を必ず加える必要がある。`,
        },
        {
          id: "b",
          text: r`運動エネルギーだけを用い、$E = +\frac{1}{2}mv^2 = +\frac{mgR^2}{2r}$ と置く`,
          isCorrect: false,
          trapReason: r`無限遠基準の万有引力位置エネルギー $U = -\frac{GMm}{r}$ を加える必要があり、円軌道の全エネルギーは必ず負になる。`,
        },
        {
          id: "c",
          text: r`$K = \frac{GMm}{2r}$ と $U = -\frac{GMm}{r}$ の和に $GM = gR^2$ を代入する`,
          isCorrect: true,
          trapReason: r`円運動方程式から $K = -\frac{1}{2}U$ の関係が出るため、$E = K + U = -\frac{GMm}{2r}$ に $GM = gR^2$ を入れるだけで正確に表せる。`,
        },
        {
          id: "d",
          text: r`地表基準の $mg(r - R)$ に $\frac{1}{2}mgr$ を加えて全エネルギー $E$ を求める`,
          isCorrect: false,
          trapReason: r`基準が無限遠と指定されているうえ、万有引力の変化があるため $mg(r - R)$ も $\frac{1}{2}mgr$ も使用できない。`,
        },
      ],
      coreExplanation: r`円運動方程式 $m\frac{v^2}{r} = G\frac{Mm}{r^2}$ の両辺に $\frac{r}{2}$ を掛けると、運動エネルギーがすぐに出る。

$$K = \frac{1}{2}mv^2 = \frac{GMm}{2r}$$

位置エネルギー $U = -\frac{GMm}{r}$ を足して $GM = gR^2$ を代入すると、

$$E = K + U = -\frac{GMm}{2r} = -\frac{mgR^2}{2r}$$`,
    },
    {
      variantId: "v3",
      question: r`質量 $m$ の人工衛星を、半径 $r_1 = R$ の円軌道から半径 $r_2 = 4R$ の円軌道へ移行させるために外部から与えるべきエネルギーの最小値 $\Delta E$ と、周期の比 $\frac{T_2}{T_1}$ を求めたい（地球半径 $R$、地表重力加速度 $g$）。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`全エネルギー $E = -\frac{GMm}{2r}$ の差 $E_2 - E_1$ と、$T \propto r^{3/2}$ から比を求める`,
          isCorrect: true,
          trapReason: r`軌道変更では位置エネルギーだけでなく運動エネルギーも変化する。全エネルギーの差 $\Delta E$ とケプラー第3法則を使えば両方正確に求まる。`,
        },
        {
          id: "b",
          text: r`位置エネルギー差 $\Delta U = +\frac{3}{4}mgR$ を $\Delta E$ とし、周期比を $r$ に比例する $4$ とする`,
          isCorrect: false,
          trapReason: r`軌道が高くなると運動エネルギーが減るため必要なエネルギーは $\Delta U$ の半分（$\frac{3}{8}mgR$）であり、周期比も $r^{3/2}$ で $8$ になる。`,
        },
        {
          id: "c",
          text: r`一様重力 $g$ で高さ $3R$ 上げる式 $\Delta E = 3mgR$ と、$T \propto r^{3/2}$ から比を求める`,
          isCorrect: false,
          trapReason: r`距離 $R \to 4R$ では重力が $\frac{1}{16}$ まで弱まり、さらに衛星の速さも減少するため $3mgR$ は大きく過大である。`,
        },
        {
          id: "d",
          text: r`エネルギーの式に $E = -\frac{GMm}{r^2}$ を使い、差 $E_2 - E_1$ と周期比を求める`,
          isCorrect: false,
          trapReason: r`$\frac{GMm}{r^2}$ は力の大きさでありエネルギーではない。エネルギーは距離の1乗に反比例する。`,
        },
      ],
      coreExplanation: r`各円軌道の全エネルギーは $E = -\frac{GMm}{2r} = -\frac{mgR^2}{2r}$。したがって軌道上昇に必要な最小エネルギーは、

$$\Delta E = E_2 - E_1 = -\frac{mgR}{8} - \left(-\frac{mgR}{2}\right) = +\frac{3}{8}mgR$$

また周期の式より $T \propto r^{3/2}$ なので、

$$T = \frac{2\pi r}{R}\sqrt{\frac{r}{g}} \implies \frac{T_2}{T_1} = 4^{3/2} = 8$$`,
    },
  ],
  "ME-32": [
    {
      variantId: "v2",
      question: r`質量 $M$ の恒星のまわりを、質量 $m$ の惑星が近日点距離 $r_1$、遠日点距離 $r_2$ の楕円軌道を描いて回っている。近日点での速さ $v_1$ を $G, M, r_1, r_2$ で表したい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`近日点の円運動方程式 $m\frac{v_1^2}{r_1} = G\frac{Mm}{r_1^2}$ から $v_1 = \sqrt{\frac{GM}{r_1}}$ とする`,
          isCorrect: false,
          trapReason: r`楕円軌道の近日点における曲率半径は $r_1$ より大きいため、円運動方程式の右辺と左辺は一致しない。`,
        },
        {
          id: "b",
          text: r`面積速度保存 $r_1 v_1 = r_2 v_2$ と力学的エネルギー保存を連立して $v_1$ を解く`,
          isCorrect: true,
          trapReason: r`面積速度保存で $v_2$ を $v_1$ に置き換え、力学的エネルギー保存へ代入すれば未知数が $v_1$ だけになり、近日点速度が厳密に求まる。`,
        },
        {
          id: "c",
          text: r`遠日点の速さを $v_2 = 0$ と置き、エネルギー保存 $\frac{1}{2}mv_1^2 + U_1 = U_2$ を解く`,
          isCorrect: false,
          trapReason: r`楕円軌道では遠日点でも速度は $0$ にならない。$v_2 = 0$ となるのは直線的に落下する1次元運動だけである。`,
        },
        {
          id: "d",
          text: r`長半径 $a = \frac{r_1 + r_2}{2}$ の円軌道式から $v_1 = \sqrt{\frac{GM}{a}}$ を求める`,
          isCorrect: false,
          trapReason: r`$\sqrt{\frac{GM}{a}}$ は軌道の全エネルギーと結び付く中間的な速さであり、最も速くなる近日点の速さ $v_1$ とは一致しない。`,
        },
      ],
      coreExplanation: r`2点での面積速度保存 $v_2 = \frac{r_1}{r_2}v_1$ を力学的エネルギー保存へ代入する。

$$\frac{1}{2}v_1^2\left(1 - \frac{r_1^2}{r_2^2}\right) = GM\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$$

両辺を $r_2 - r_1$（$\ne 0$）で割って整理すると、

$$v_1 = \sqrt{\frac{2GM r_2}{r_1(r_1 + r_2)}}$$

$r_2 = r_1$ とすれば円軌道の速さ $\sqrt{\frac{GM}{r_1}}$ に一致することも確かめられる。`,
    },
    {
      variantId: "v3",
      question: r`質量 $M$ の惑星を中心に半径 $R$ の円軌道を速さ $v_0 = \sqrt{\frac{GM}{R}}$ で回っている人工衛星を、ある点で瞬時に接線方向へ加速して速さを $v_1 = \frac{2}{\sqrt{3}}v_0$ にしたところ楕円軌道へ移った。最も遠ざかった点（遠点）の距離 $r_2$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`新しい円軌道 $m\frac{v_1^2}{r_2} = G\frac{Mm}{r_2^2}$ を立て、$r_2 = \frac{3}{4}R$ を求める`,
          isCorrect: false,
          trapReason: r`加速した位置が近点になるため速さは円軌道より大きく、軌道は外側へ広がって楕円になる。$r_2$ が $R$ より小さくなることはあり得ない。`,
        },
        {
          id: "b",
          text: r`遠点の速さを $v_2 = 0$ と置き、エネルギー保存だけから $r_2$ を求める`,
          isCorrect: false,
          trapReason: r`接線方向の速さが残っているため面積速度が $0$ でなく、遠点でも $v_2 = \frac{R}{r_2}v_1 > 0$ の速さを持つ。`,
        },
        {
          id: "c",
          text: r`面積速度保存 $R v_1 = r_2 v_2$ と力学的エネルギー保存を連立して $r_2$ を解く`,
          isCorrect: true,
          trapReason: r`加速した点が近点となる楕円軌道では、近点・遠点での直交条件から面積速度保存とエネルギー保存を連立して $r_2 = 2R$ が確定する。`,
        },
        {
          id: "d",
          text: r`運動量保存 $mv_1 = mv_2$ から $v_2 = v_1$ と置き、エネルギー保存を解く`,
          isCorrect: false,
          trapReason: r`万有引力により運動量は保存しない。保存するのは $r \times v$（面積速度）である。`,
        },
      ],
      coreExplanation: r`まず $v_1 = \frac{2}{\sqrt{3}}v_0 < \sqrt{2}v_0$ なので脱出せずに束縛された楕円軌道を描く。面積速度保存 $v_2 = \frac{R}{r_2}v_1$ をエネルギー保存へ代入し、$u = \frac{R}{r_2}$ と置く。

$$\frac{1}{2}v_1^2 - \frac{GM}{R} = \frac{1}{2}v_1^2 u^2 - \frac{GM}{R}u$$

$v_1^2 = \frac{4}{3}\frac{GM}{R}$ より $\frac{2}{3} - 1 = \frac{2}{3}u^2 - u$、すなわち $2u^2 - 3u + 1 = (2u - 1)(u - 1) = 0$。$u = 1$ は出発点なので $u = \frac{1}{2}$、よって **$r_2 = 2R$**。`,
    },
  ],
  "ME-33": [
    {
      variantId: "v2",
      question: r`半径 $R$、地表の重力加速度 $g$ の地球を中心に、高度 $h = R$（軌道半径 $r = 2R$）の円軌道を回る人工衛星がある。この位置から地球の万有引力を振り切って無限遠へ脱出するために必要な最小の速さ $v_{\text{esc}}$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`軌道半径 $r = 2R$ で $K + U = 0$ を立て、$GM = gR^2$ を代入して解く`,
          isCorrect: true,
          trapReason: r`出発高度によらず無限遠脱出の限界は $E = 0$ である。$r = 2R$ での位置エネルギー $U = -\frac{GMm}{2R}$ と組にすると $v_{\text{esc}} = \sqrt{gR}$ が求まる。`,
        },
        {
          id: "b",
          text: r`地表の第二宇宙速度と同じ $v_{\text{esc}} = \sqrt{2gR}$ をそのまま適用する`,
          isCorrect: false,
          trapReason: r`位置エネルギーが $-\frac{GMm}{r}$ で浅くなっているため、高い軌道ほど脱出に必要な速さは小さくなる（ここでは $\sqrt{gR}$）。`,
        },
        {
          id: "c",
          text: r`半径 $2R$ の円運動方程式 $m\frac{v^2}{2R} = G\frac{Mm}{4R^2}$ を立てて $v_{\text{esc}}$ を解く`,
          isCorrect: false,
          trapReason: r`これは半径 $2R$ の円軌道にとどまる速さ（$v_{\text{orb}} = \sqrt{\frac{gR}{2}}$）であり、無限遠へ脱出するにはその $\sqrt{2}$ 倍が必要。`,
        },
        {
          id: "d",
          text: r`現在の軌道エネルギー $E_0 = -\frac{GMm}{4R}$ の保存式 $K + U = E_0$ を解く`,
          isCorrect: false,
          trapReason: r`エネルギーが負のままでは束縛軌道にとどまり、無限遠で $v_\infty = 0$ となる脱出条件は $E = 0$ である。`,
        },
      ],
      coreExplanation: r`どの位置から出発しても、無限遠へ脱出する最小速さの条件は **$E = 0$** である。ここでは軌道半径 $r = 2R$ なので、

$$\frac{1}{2}mv_{\text{esc}}^2 - G\frac{Mm}{2R} = 0 \implies v_{\text{esc}} = \sqrt{\frac{GM}{R}} = \sqrt{gR}$$

現在の円軌道速さは $v_{\text{orb}} = \sqrt{\frac{gR}{2}}$ であり、やはり $v_{\text{esc}} = \sqrt{2}\,v_{\text{orb}}$ の関係が成り立っている。`,
    },
    {
      variantId: "v3",
      question: r`地球（半径 $R$、質量 $M$）での第二宇宙速度が $v_2$ であるとき、同じ平均密度で半径が $R_X = 2R$（質量 $M_X = 8M$）の惑星Xにおける第二宇宙速度 $v_{2,X}$ を求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`質量比 $M_X/M = 8$ をそのまま使い、$v_{2,X} = 8v_2$ を求める`,
          isCorrect: false,
          trapReason: r`第二宇宙速度は $M$ そのものではなく $\sqrt{M/R}$ に比例する。半径が $2$ 倍になる効果と平方根をともに計算する必要がある。`,
        },
        {
          id: "b",
          text: r`地表重力加速度を同じ $g$ とし、$v_{2,X} = \sqrt{2g(2R)} = \sqrt{2}v_2$ を求める`,
          isCorrect: false,
          trapReason: r`惑星Xの地表重力加速度は $g_X = \frac{GM_X}{R_X^2} = \frac{8}{4}g = 2g$ となり、地球と同じではない。`,
        },
        {
          id: "c",
          text: r`半径比の2乗の逆数 $\frac{1}{4}$ から、$v_{2,X} = \frac{1}{2}v_2$ を求める`,
          isCorrect: false,
          trapReason: r`質量が $8$ 倍に増えているため、$M_X / R_X^2 = 2 M/R^2$ となり地表の引力も脱出速度も地球より大きくなる。`,
        },
        {
          id: "d",
          text: r`$E = 0$ から $v_2 = \sqrt{\frac{2GM}{R}}$ を導き、質量比と半径比を代入する`,
          isCorrect: true,
          trapReason: r`脱出速度の一般式 $v_2 \propto \sqrt{M/R}$ を先に導けば、質量と半径の比から $v_{2,X} = 2v_2$ がミスなく求まる。`,
        },
      ],
      coreExplanation: r`脱出条件 $\frac{1}{2}mv_2^2 - \frac{GMm}{R} = 0$ より $v_2 = \sqrt{\frac{2GM}{R}}$。惑星Xとの比をとると、

$$\frac{v_{2,X}}{v_2} = \sqrt{\frac{M_X}{M}\cdot\frac{R}{R_X}} = \sqrt{8 \times \frac{1}{2}} = 2$$

したがって $v_{2,X} = 2v_2$。（密度一定の惑星では $M \propto R^3$ なので、$v_2 \propto R$ になる。）`,
    },
  ],
  "ME-34": [
    {
      variantId: "v2",
      question: r`質量 $m$ のボールが速さ $v$ で滑らかな鉛直壁に法線と角 $\theta$ をなして斜めに入射し、同じ速さ $v$・同じ角 $\theta$ で弾性反射した。このときボールが壁から受けた力積の大きさを求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`速さの変化が $0$ であることから、力積の大きさも $0$ と計算する`,
          isCorrect: false,
          trapReason: r`壁に平行な速度成分は不変だが、垂直な速度成分が $-v\cos\theta$ から $+v\cos\theta$ へ反転しているため、垂直向きに力積が生じる。`,
        },
        {
          id: "b",
          text: r`法線 $+x$・接線 $+y$ で $\vec{I} = m(\vec{v}' - \vec{v})$ を成分計算する`,
          isCorrect: true,
          trapReason: r`滑らかな壁では平行成分が保存し垂直成分だけが反転する。成分分解してベクトル差をとると大きさ $2mv\cos\theta$ が正確に求まる。`,
        },
        {
          id: "c",
          text: r`入射角を用いずに正面衝突の式 $I = 2mv$ で大きさを計算する`,
          isCorrect: false,
          trapReason: r`速度のうち向きが変わったのは法線成分 $v\cos\theta$ だけなので、力積の大きさは $2mv\cos\theta$ に減る。`,
        },
        {
          id: "d",
          text: r`平行成分 $v\sin\theta$ の反転と置き、$I = 2mv\sin\theta$ を計算する`,
          isCorrect: false,
          trapReason: r`滑らかな壁では平行成分 $v\sin\theta$ は変化しない。変化するのは法線（垂直）成分 $v\cos\theta$ だけである。`,
        },
      ],
      coreExplanation: r`壁の外向き法線を $+x$、壁に平行な向きを $+y$ とすると、衝突前後の速度ベクトルは次のとおり。

$$\vec{v} = (-v\cos\theta,\ v\sin\theta), \qquad \vec{v}' = (+v\cos\theta,\ v\sin\theta)$$

したがって力積ベクトルは、

$$\vec{I} = m(\vec{v}' - \vec{v}) = (2mv\cos\theta,\ 0)$$

大きさは $2mv\cos\theta$、向きは壁に垂直外向きである。`,
    },
    {
      variantId: "v3",
      question: r`水平面上で質量 $m$ のボールが $+x$ 向きに速さ $v$ で進んでいたところ、外力を受けて速さ $v$ のまま進行方向が $120^\circ$ 曲がった（$+y$ 側へ折れ、$-x$ 軸と $60^\circ$ の角をなす）。ボールが受けた力積の大きさを求めたい。初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`速さが $v$ で変化しないことから、力積の大きさも $0$ と計算する`,
          isCorrect: false,
          trapReason: r`向きが $120^\circ$ 変化しているため、速度ベクトル差 $|\vec{v}' - \vec{v}|$ は $0$ ではなく大きな値になる。`,
        },
        {
          id: "b",
          text: r`速度のベクトル和 $m|\vec{v}' + \vec{v}|$ から $I = 2mv\cos 60^\circ = mv$ を計算する`,
          isCorrect: false,
          trapReason: r`力積は和ではなく差 $\vec{I} = m(\vec{v}' - \vec{v})$ で定義されるため、はさむ角 $120^\circ$ の向かい合う辺を求める必要がある。`,
        },
        {
          id: "c",
          text: r`$\vec{v}, \vec{v}'$ を成分分解し、ベクトル差 $\vec{I} = m(\vec{v}' - \vec{v})$ から求める`,
          isCorrect: true,
          trapReason: r`速さが不変でも向きが $120^\circ$ 変化するため、速度ベクトル差を成分計算または作図すると $|\vec{I}| = \sqrt{3}\,mv$ が正確に得られる。`,
        },
        {
          id: "d",
          text: r`向きが変わる角度 $\frac{2\pi}{3}$ をそのまま掛け、$I = \frac{2\pi}{3}mv$ を計算する`,
          isCorrect: false,
          trapReason: r`円弧の長さ $r\theta$ と弦の長さ（ベクトル差 $\Delta\vec{v}$）は異なる。2点間の直線距離 $2v\sin 60^\circ = \sqrt{3}v$ を求めるべきである。`,
        },
      ],
      coreExplanation: r`成分分解すると $\vec{v} = (v, 0)$ および

$$\vec{v}' = \left(-\frac{v}{2},\ \frac{\sqrt{3}}{2}v\right)$$

なので、力積ベクトルは、

$$\vec{I} = m(\vec{v}' - \vec{v}) = m\left(-\frac{3}{2}v,\ \frac{\sqrt{3}}{2}v\right)$$

大きさは、

$$|\vec{I}| = mv\sqrt{\frac{9}{4} + \frac{3}{4}} = \sqrt{3}\,mv$$

（図示すると、辺 $v, v$・挟む角 $120^\circ$ の二等辺三角形の底辺 $= 2v\sin 60^\circ = \sqrt{3}\,v$ に一致する。）`,
    },
  ],
};

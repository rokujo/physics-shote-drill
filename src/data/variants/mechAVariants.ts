import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const MECH_A_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "ME-01": [
    {
      variantId: "v2",
      question: r`時刻 $t=0$ に原点から物体Aが一定の速さ $8.0\text{ m/s}$ で発進し、同時に物体Bも原点から静止状態より一定の加速度 $2.0\text{ m/s}^2$ で同じ向きに動き出した。$v$-$t$ グラフを用いて、BがAに追いつく時刻 $t$ とその位置 $x$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`Aのグラフと時間軸が囲む面積と、Bのグラフと時間軸が囲む面積が等しくなる時刻を求める`,
          isCorrect: true,
          trapReason: r`追いつき条件は位置（＝$v$-$t$ グラフの面積）の一致である。交点ではまだBがAより遅れていた距離が最大（$16\text{ m}$）になっているだけだ。`,
        },
        {
          id: "b",
          text: r`Aの水平線とBの直線が交わる時刻 $t=4.0\text{ s}$ で位置も一致するとして、そこまでの面積を距離とする`,
          isCorrect: false,
          trapReason: r`$v$-$t$ グラフの交点は「速さの一致」であって「位置の一致」ではない。$t=4.0\text{ s}$ 時点の変位はAが $32\text{ m}$、Bが $16\text{ m}$ である。`,
        },
        {
          id: "c",
          text: r`2本の直線の傾きが等しくなる時刻を求め、そこをBがAに追いつく時刻とする`,
          isCorrect: false,
          trapReason: r`Aの傾きは常に $0$、Bの傾きは常に $2.0\text{ m/s}^2$ で一致せず、加速度の一致は追いつき条件でもない。`,
        },
        {
          id: "d",
          text: r`交点より前の三角形の面積を2倍した値を追いつき時刻 $t$ の値と直接読み替える`,
          isCorrect: false,
          trapReason: r`面積の次元は距離［$\text{m}$］であり時刻［$\text{s}$］とは異なる。Aの長方形面積とBの三角形面積を等置すべきである。`,
        },
      ],
      coreExplanation: r`追いつく条件は **位置の一致＝$v$-$t$ グラフの面積の一致**。
- Aの変位（長方形）：$x_A = 8.0 t$
- Bの変位（三角形、$v_B = 2.0 t$）：$x_B = \dfrac{1}{2}\cdot t\cdot (2.0 t) = t^2$
$$8.0 t = t^2 \quad (t > 0) \implies t = 8.0\text{ s}$$
このときの位置は **$x = 8.0\times 8.0 = 64\text{ m}$**。交点 $t=4.0\text{ s}$ は「AとBの差が最大の時刻」なので、その対称性から2倍の $8.0\text{ s}$ と読んでもよい。`,
    },
    {
      variantId: "v3",
      question: r`建物の屋上から時刻 $t=0$ に小球を鉛直上向きに初速 $19.6\text{ m/s}$ で投げ上げた。その $v$-$t$ グラフは $t=2.0\text{ s}$ で $v=0$ を横切り、地上に達した $t=5.0\text{ s}$ で $v=-29.4\text{ m/s}$ となった（$g = 9.8\text{ m/s}^2$）。グラフから屋上の高さ $h$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`$t=0\sim 2.0\text{ s}$ の三角形の面積のみを求めて、屋上の高さを $h = 19.6\text{ m}$ とする`,
          isCorrect: false,
          trapReason: r`$t=0\sim 2.0\text{ s}$ の面積は「屋上から最高点までの上昇距離」にとどまり、屋上から地上までの高さ $h$ ではない。`,
        },
        {
          id: "b",
          text: r`$t=0\sim 2.0\text{ s}$ と $t=2.0\sim 5.0\text{ s}$ の三角形の面積の和を求めて $h = 63.7\text{ m}$ とする`,
          isCorrect: false,
          trapReason: r`面積の絶対値の和は上昇＋下降の総移動距離であり、屋上と地上の高度差にはならない。`,
        },
        {
          id: "c",
          text: r`直線の傾き $g=9.8\text{ m/s}^2$ のみを読み取り、自由落下式 $h = \dfrac{1}{2}g(5.0)^2 = 122.5\text{ m}$ と計算する`,
          isCorrect: false,
          trapReason: r`初速 $19.6\text{ m/s}$ で投げ上げているため、初速 $0$ の自由落下式は成り立たない。`,
        },
        {
          id: "d",
          text: r`$t=0\sim 2.0\text{ s}$ の面積から、横軸より下にある $t=2.0\sim 5.0\text{ s}$ の面積の大きさを引いて $\Delta y = -h$ とする`,
          isCorrect: true,
          trapReason: r`始点（屋上）から終点（地上）への変位 $\Delta y = -h$ は、$v$-$t$ グラフの横軸との符号付き面積で一発で求められる。`,
        },
      ],
      coreExplanation: r`屋上基準で上向きを正とすると、地上の座標は $y = -h$。$v$-$t$ グラフの符号付き面積より、
- 上昇（$t=0\sim 2.0\text{ s}$）：$S_+ = \dfrac{1}{2}\times 2.0\times 19.6 = +19.6\text{ m}$
- 下降（$t=2.0\sim 5.0\text{ s}$）：$S_- = -\dfrac{1}{2}\times 3.0\times 29.4 = -44.1\text{ m}$
$$\Delta y = 19.6 - 44.1 = -24.5\text{ m}$$
したがって屋上の高さは **$h = 24.5\text{ m}$**（式 $y = 19.6(5) - 4.9(25) = -24.5\text{ m}$ とも一致）。`,
    },
  ],
  "ME-02": [
    {
      variantId: "v2",
      question: r`高さ $h = 19.6\text{ m}$ の崖の上から、水平方向に初速 $v_0 = 14.7\text{ m/s}$ で小球を投射した（$g = 9.8\text{ m/s}^2$、空気抵抗なし）。着地点までの水平到達距離 $x$ と着地直前の速さ $v$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`落下時刻を $t = \dfrac{h}{v_0}$ で求め、水平・鉛直の式へ代入して $x, v$ を計算する`,
          isCorrect: false,
          trapReason: r`高さ $h$ は鉛直方向、初速 $v_0$ は水平方向で互いに直交しており、割って時刻を求めることはできない。`,
        },
        {
          id: "b",
          text: r`自由落下から時刻 $t$ を求め、$x = v_0 t$ と $v = v_0 + gt$ で計算する`,
          isCorrect: false,
          trapReason: r`水平速度 $v_0$ と鉛直速度 $gt$ は互いに直交するベクトルであり、スカラー加算ではなく三平方の定理で合成する。`,
        },
        {
          id: "c",
          text: r`自由落下 $h = \dfrac{1}{2}gt^2$ から時刻 $t$ を求め、$x = v_0 t$ と $v = \sqrt{v_0^2 + (gt)^2}$ で計算する`,
          isCorrect: true,
          trapReason: r`水平投射では鉛直方向の初速が $0$ なので自由落下と全く同じ時間で着地し、水平は等速・速さは2直交成分の合成で求まる。`,
        },
        {
          id: "d",
          text: r`公式 $x = \dfrac{v_0^2}{g}$ を適用し、着地時の速さは鉛直成分のみの $v = \sqrt{2gh}$ と計算する`,
          isCorrect: false,
          trapReason: r`$R=\frac{v_0^2}{g}$ は同一高度へ着地する仰角 $45^\circ$ の斜方投射の公式であり、高さ $h$ の崖からの水平投射には使えない。また着地時は水平速度 $v_0$ も残る。`,
        },
      ],
      coreExplanation: r`水平と鉛直を独立に扱うと、
- 鉛直方向（自由落下）：
$$19.6 = \dfrac{1}{2}\times 9.8\times t^2 \implies t^2 = 4.0 \implies t = 2.0\text{ s}$$
- 水平方向（等速）：
$$x = 14.7\times 2.0 = 29.4\text{ m}$$
- 着地直前の速さ（$v_x = 14.7\text{ m/s}$、$v_y = 9.8\times 2.0 = 19.6\text{ m/s}$ は $3:4$ の比）：
$$v = \sqrt{14.7^2 + 19.6^2} = 4.9\times 5 = 24.5\text{ m/s}$$
よって **$x = 29.4\text{ m}$、$v = 24.5\text{ m/s}$**。`,
    },
    {
      variantId: "v3",
      question: r`水平な床上の同じ点から、同じ初速の大きさ $v_0 = 20\text{ m/s}$ で小球Aを仰角 $30^\circ$、小球Bを仰角 $60^\circ$ に同時に投げた（$g = 10\text{ m/s}^2$）。着地までの滞空時間 $T$ と水平到達距離 $R$ を比べる最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`鉛直成分から $T = \dfrac{2v_0\sin\theta}{g}$ を出し、$R = v_0\cos\theta\cdot T$ で比べる`,
          isCorrect: true,
          trapReason: r`2軸に分解すれば滞空時間は鉛直初速だけで決まり、水平到達距離は $v_{0x}T$ から $\sin 2\theta$ の性質で正確に比較できる。`,
        },
        {
          id: "b",
          text: r`初速の大きさ $v_0$ が等しいので滞空時間 $T$ も等しいとし、水平到達距離を $\cos\theta$ の比で決める`,
          isCorrect: false,
          trapReason: r`滞空時間を決めるのは初速の大きさではなく鉛直成分 $v_0\sin\theta$ である。よって $T_B = \sqrt{3}T_A$ と異なる。`,
        },
        {
          id: "c",
          text: r`仰角が大きいBの方が早く地面に落ちると判断し、$T_A > T_B$ かつ $R_A > R_B$ と比較する`,
          isCorrect: false,
          trapReason: r`$\sin 60^\circ > \sin 30^\circ$ なのでBの方が高く長く飛ぶ。また水平距離は $R_A = R_B = 20\sqrt{3}\text{ m}$ で等しい。`,
        },
        {
          id: "d",
          text: r`最高点で速さがともに $0$ になるとして、力学的エネルギー保存から最高点高さがAとBで等しいと立式する`,
          isCorrect: false,
          trapReason: r`最高点では両球とも鉛直速度は $0$ だが、残る水平速度 $v_0\cos\theta$ の大きさがA・Bで異なる。よって最高点の高さも異なる（Aは $5\text{ m}$、Bは $15\text{ m}$）。`,
        },
      ],
      coreExplanation: r`2軸に分解してそれぞれ $T$ と $R$ を求める。
- 小球A（$30^\circ$）：$v_{Ax} = 10\sqrt{3}\text{ m/s},\ v_{Ay} = 10\text{ m/s}$
$$T_A = \dfrac{2\times 10}{10} = 2.0\text{ s},\quad R_A = 10\sqrt{3}\times 2.0 = 20\sqrt{3}\text{ m}$$
- 小球B（$60^\circ$）：$v_{Bx} = 10\text{ m/s},\ v_{By} = 10\sqrt{3}\text{ m/s}$
$$T_B = \dfrac{2\times 10\sqrt{3}}{10} = 2\sqrt{3}\text{ s},\quad R_B = 10\times 2\sqrt{3} = 20\sqrt{3}\text{ m}$$
したがって **$T_B = \sqrt{3}T_A$** だが、水平到達距離は **$R_A = R_B$** で一致する（一般にも $\sin 2\theta = \sin 2(90^\circ-\theta)$）。`,
    },
  ],
  "ME-03": [
    {
      variantId: "v2",
      question: r`水平面となす角 $30^\circ$ の斜面の点 $\text{O}$ から、斜面の下方側へ向けて水平に初速 $v_0$ で小球を投射し、斜面上の点 $\text{P}$ に着地させた。落下時刻 $t$ と斜面に沿う距離 $\text{OP} = L$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`斜面下向きを $X$・垂直上向きを $Y$ とし、垂直初速を $v_{0Y} = 0$ と置いて $Y=0$ から時刻 $t$ を求める`,
          isCorrect: false,
          trapReason: r`水平な初速ベクトルは斜面に平行ではないため、垂直上向き成分 $v_{0Y} = v_0\sin 30^\circ$ が必ず存在する。`,
        },
        {
          id: "b",
          text: r`斜面下向きを $X$・垂直上向きを $Y$ とし、初速と重力の両方を分解して $Y=0$ から時刻 $t$ を求める`,
          isCorrect: true,
          trapReason: r`軸を回転して初速と重力の両方を成分分解すれば、着地条件 $Y=0$ を解くだけで時刻 $t$ がすぐに出る。`,
        },
        {
          id: "c",
          text: r`斜面下向きを $X$・垂直上向きを $Y$ とし、着地時に垂直に当たるとして $v_X(t) = 0$ から時刻 $t$ を求める`,
          isCorrect: false,
          trapReason: r`水平投射では $X$ 方向に初速成分も重力成分も正で加わり続けるため、$v_X$ は増加するのみで決して $0$ にならない。`,
        },
        {
          id: "d",
          text: r`斜面下向きを $X$・垂直上向きを $Y$ とし、加速度の $X$ 成分を $-g\sin 30^\circ$ と置いて式を立てる`,
          isCorrect: false,
          trapReason: r`下向きを正にとれば重力成分は斜面に沿って下向きなので $+g\sin 30^\circ$（加速）となる。`,
        },
      ],
      coreExplanation: r`斜面下向きを $X$ 軸、斜面に垂直上向きを $Y$ 軸にとると、
- 初速：$(v_0\cos 30^\circ,\ v_0\sin 30^\circ)$
- 加速度：$(+g\sin 30^\circ,\ -g\cos 30^\circ)$
着地条件 $Y=0$（$t>0$）より、
$$v_0 t\sin 30^\circ - \dfrac{1}{2}(g\cos 30^\circ)t^2 = 0 \implies t = \dfrac{2v_0\tan 30^\circ}{g} = \dfrac{2v_0}{\sqrt{3}g}$$
$X$ の式に代入すると、
$$L = v_0 t\cos 30^\circ + \dfrac{1}{2}(g\sin 30^\circ)t^2 = \dfrac{v_0^2}{g} + \dfrac{v_0^2}{3g} = \dfrac{4v_0^2}{3g}$$
と **$L = \dfrac{4v_0^2}{3g}$** が得られる。`,
    },
    {
      variantId: "v3",
      question: r`水平面となす角 $45^\circ$ の斜面の下端 $\text{O}$ から、斜面となす角 $\alpha$ で初速 $v_0$ の小球を投げ上げ、斜面上の点 $\text{P}$ にちょうど斜面に垂直な向きで衝突させた。$\tan\alpha$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`垂直衝突の瞬間に垂直速度も $0$ になるとして、$v_Y(t) = 0$ と $v_X(t) = 0$ を連立する`,
          isCorrect: false,
          trapReason: r`斜面に垂直に衝突しても速度の大きさは $0$ ではないため、衝突時の垂直速度は $v_Y(t) < 0$ である。`,
        },
        {
          id: "b",
          text: r`水平面の最大射程角にならい、$\alpha = 45^\circ$ を垂直衝突の角度として採用する`,
          isCorrect: false,
          trapReason: r`斜面の傾角が $45^\circ$ のとき $\alpha = 45^\circ$ だと鉛直真上に投げることになり、斜面上の別の点 $\text{P}$ に戻れない。`,
        },
        {
          id: "c",
          text: r`斜面に沿う $X$ 軸・垂直な $Y$ 軸で重力を分解し、$Y=0$ から求めた着地時刻 $t$ に対して $v_X(t)=0$ を課す`,
          isCorrect: true,
          trapReason: r`回転座標なら「斜面に垂直に衝突」が単に $v_X(t)=0$ と1行で書けるため、着地条件 $Y=0$ と組み合わせて即座に $\tan\alpha$ が決まる。`,
        },
        {
          id: "d",
          text: r`垂直衝突の前後で運動量保存則 $mv_0\cos\alpha = 0$ を立てて角度 $\alpha$ を求める`,
          isCorrect: false,
          trapReason: r`空中を飛ぶ間ずっと重力の $X$ 成分 $-mg\sin 45^\circ$ が働くため、$X$ 方向の運動量は保存しない。`,
        },
      ],
      coreExplanation: r`斜面上向きを $X$ 軸、垂直上向きを $Y$ 軸にとると、$a_X = -g\sin 45^\circ$、$a_Y = -g\cos 45^\circ$。
- 着地条件 $Y = 0$（$t>0$）：
$$t = \dfrac{2v_0\sin\alpha}{g\cos 45^\circ}$$
- 垂直衝突条件 $v_X(t) = 0$：
$$v_0\cos\alpha - (g\sin 45^\circ)t = 0$$
$t$ を代入して整理すると、
$$\cos\alpha = 2\sin\alpha\tan 45^\circ \implies \tan\alpha = \dfrac{1}{2\tan 45^\circ} = \dfrac{1}{2}$$
よって **$\tan\alpha = \dfrac{1}{2}$**。`,
    },
  ],
  "ME-04": [
    {
      variantId: "v2",
      question: r`原点 $\text{O}$ から水平距離 $L = 14.7\text{ m}$、高さ $h = 19.6\text{ m}$ の標的を狙って小球を発射するのと同時に、標的が静かに自由落下を始めた（$g = 9.8\text{ m/s}^2$）。標的が地面に着くまでに（着地の瞬間を含む）衝突するための最小の初速 $v_0$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`最高点を越える前に命中しなければならないと仮定し、$t = \dfrac{v_0\sin\theta}{g}$ で水平距離が $L$ になる $v_0$ を求める`,
          isCorrect: false,
          trapReason: r`放物線の下降途中で標的に命中することもあるため、最高点到達前に制限する必要はない。`,
        },
        {
          id: "b",
          text: r`照準が標的の初期位置へ向いていれば、初速 $v_0$ を小さくしても着地までに命中すると判定する`,
          isCorrect: false,
          trapReason: r`初速 $v_0$ が小さすぎると、到達する前に標的（と小球）が地面 $y=0$ に達してしまう。`,
        },
        {
          id: "c",
          text: r`相対等速運動の到達時刻 $t$ が、標的の着地時刻 $t_0 = \sqrt{\dfrac{2h}{g}}$ 以下となる条件 $t \le t_0$ を課す`,
          isCorrect: true,
          trapReason: r`相対等速運動から衝突時刻 $t$ を1行で出し、それが標的の着地時刻 $t_0$ 以内という条件を課せば下限の $v_0$ が正確に決まる。`,
        },
        {
          id: "d",
          text: r`標的は落下せず高さ $h$ に静止したままとみなして、$v_0\sin\theta\cdot t - \dfrac{1}{2}gt^2 = h$ の判別式から $v_0$ を決める`,
          isCorrect: false,
          trapReason: r`標的も同時に自由落下しているため静止標的としての到達条件とは異なる。`,
        },
      ],
      coreExplanation: r`標的から見れば小球は速度 $v_0$ で距離 $d = \sqrt{L^2+h^2}$ を直進する等速運動をする。
- $L = 14.7\text{ m}$、$h = 19.6\text{ m}$ は $3:4$ の比なので、$d = 4.9\times 5 = 24.5\text{ m}$。
- 相対運動での衝突時刻：$t = \dfrac{24.5}{v_0}$。
- 標的が地面に達する時刻：
$$19.6 = \dfrac{1}{2}\times 9.8\times t_0^2 \implies t_0 = 2.0\text{ s}$$
地上すれすれの条件 $t \le t_0$ より $\dfrac{24.5}{v_0} \le 2.0$、すなわち最小初速は **$v_0 = 12.25\text{ m/s}$**（空中で衝突なら $v_0 > 12.25\text{ m/s}$）。`,
    },
    {
      variantId: "v3",
      question: r`原点 $\text{O}$ から水平距離 $L$、高さ $h$ の標的が鉛直下向きに初速 $u$（$>0$）で投げ下ろされるのと同時に、原点から仰角 $\theta$・初速 $v_0$ で小球を発射した。両者を空中で衝突させる条件を調べる最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`どちらも同じ重力加速度を受けるので、標的の初期位置 $(L, h)$ に真っすぐ照準を合わせれば命中すると判定する`,
          isCorrect: false,
          trapReason: r`標的が初速 $-u$ を持つため、相対初速度の鉛直成分は $v_0\sin\theta + u$ となり、$(L,h)$ を狙うと標的の上を通過して外れる。`,
        },
        {
          id: "b",
          text: r`相対加速度を $\vec{0}$ とし、相対初速度 $(v_0\cos\theta,\ v_0\sin\theta + u)$ の向きが $(L, h)$ を指すよう立式する`,
          isCorrect: true,
          trapReason: r`自由落下でなく投げ下ろしになっても加速度差は $0$ のままなので、相対初速度 $\vec{v}_0 - \vec{u}_{\text{標的}}$ を標的に向ければよいと原理的に導ける。`,
        },
        {
          id: "c",
          text: r`投げ下ろされた分だけ相対加速度が鉛直上向き $g$ になると置いて、相対的な等加速度運動として立式する`,
          isCorrect: false,
          trapReason: r`初速 $u$ は加速度に影響しない。両物体の加速度はともに $(0,-g)$ なので差は依然として $0$ である。`,
        },
        {
          id: "d",
          text: r`相対座標における鉛直加速度を $2g$ とし、標的の初期位置からの変位を $h + ut$ と置いて等置する`,
          isCorrect: false,
          trapReason: r`$-\frac{1}{2}gt^2$ 同士は両辺で相殺されるため $2g$ にはならない。また標的は下降するため高さは $h - ut$ の項になる。`,
        },
      ],
      coreExplanation: r`標的が鉛直下向きに初速 $u$ を持っても、2物体の加速度はともに $(0, -g)$ なので **相対加速度は $\vec{0}$**。
標的基準の小球の相対初速度は一定ベクトル
$$\vec{v}_{\text{rel}} = (v_0\cos\theta,\ v_0\sin\theta) - (0,\ -u) = (v_0\cos\theta,\ v_0\sin\theta + u)$$
したがって $(L, h)$ に到達する条件は
$$\dfrac{v_0\sin\theta + u}{v_0\cos\theta} = \dfrac{h}{L}$$
となり、**標的の初期位置より少し下を狙う** 必要がある（$u=0$ のときだけ $\tan\theta = \frac{h}{L}$ に一致）。
また、到達時刻 $t = \dfrac{L}{v_0\cos\theta}$ が標的の着地より前である条件
$$ut + \dfrac{1}{2}gt^2 < h$$
も同時に満たす必要がある（着地の瞬間を含めるなら $\le h$）。`,
    },
  ],
  "ME-05": [
    {
      variantId: "v2",
      question: r`傾角 $\theta = 30^\circ$ の粗い斜面（静止摩擦係数 $\mu = \dfrac{1}{\sqrt{3}}$）上に置かれた質量 $m$ の物体を、斜面上向きに大きさ $F = \dfrac{1}{4}mg$ の力で支えたところ静止した。物体に働く静止摩擦力 $f$ の向きと大きさを求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`斜面上向きに未知の $f$ を置いて $F + f = mg\sin 30^\circ$ を解き、上限 $\mu N$ 以下か確認する`,
          isCorrect: true,
          trapReason: r`向きが分からない段階でも符号付き未知数 $f$ としてつり合いを立て、出た符号から向き、上限 $\mu N$ との比較から静止可否を確定できる。`,
        },
        {
          id: "b",
          text: r`静止摩擦力を $f = \mu mg\cos 30^\circ = \dfrac{1}{2}mg$ と先に代入し、外力 $F$ との差で向きを判定する`,
          isCorrect: false,
          trapReason: r`静止中は $f=\mu N$ ではない。先に最大値を代入すると、実際より大きい $\frac{1}{2}mg$ を答えてしまう。`,
        },
        {
          id: "c",
          text: r`静止摩擦力の向きを斜面下向きに置いて $F = mg\sin 30^\circ + f$ と立て、向きは下向きのまま大きさを $|f|$ とする`,
          isCorrect: false,
          trapReason: r`$F = \frac{1}{4}mg$ は重力成分 $mg\sin 30^\circ = \frac{1}{2}mg$ より小さいため、ずり落ちるのを防ぐ向き（斜面上向き）に摩擦力が働く。`,
        },
        {
          id: "d",
          text: r`水平面と同様に垂直抗力を $N = mg$ と置いて、最大静止摩擦力を $\mu mg$ で評価する`,
          isCorrect: false,
          trapReason: r`傾角 $30^\circ$ の斜面上で重力に垂直な成分とつり合う垂直抗力は $N = mg\cos 30^\circ$ である。`,
        },
      ],
      coreExplanation: r`斜面上向きを正に静止摩擦力 $f$ を未知数で置く。
- 斜面方向のつり合い：
$$F + f = mg\sin 30^\circ \implies \dfrac{1}{4}mg + f = \dfrac{1}{2}mg \implies f = +\dfrac{1}{4}mg$$
- 垂直方向のつり合いと最大静止摩擦力：
$$N = mg\cos 30^\circ = \dfrac{\sqrt{3}}{2}mg,\quad f_{\max} = \mu N = \dfrac{1}{\sqrt{3}}\cdot\dfrac{\sqrt{3}}{2}mg = \dfrac{1}{2}mg$$
$|f| = \frac{1}{4}mg \le \frac{1}{2}mg$ を満たすので物体は静止し、静止摩擦力は **斜面上向きに $\dfrac{1}{4}mg$**。`,
    },
    {
      variantId: "v3",
      question: r`粗い鉛直な壁（静止摩擦係数 $\mu = 0.50$）に質量 $m = 2.0\text{ kg}$ の直方体を当て、壁に垂直な水平向きに大きさ $F = 60\text{ N}$ の力で押し付けたところ静止した（$g = 9.8\text{ m/s}^2$）。このとき壁から受ける静止摩擦力 $f$ の大きさを求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`垂直抗力 $N = F$ を使って、$f = \mu F = 30\text{ N}$ を物体に働く静止摩擦力とする`,
          isCorrect: false,
          trapReason: r`$30\text{ N}$ は滑り出す限界の最大静止摩擦力であり、重力 $19.6\text{ N}$ より大きければ物体が上へ加速してしまう。`,
        },
        {
          id: "b",
          text: r`垂直抗力を $N = mg = 19.6\text{ N}$ と置いて、最大静止摩擦力を $\mu mg = 9.8\text{ N}$ と評価する`,
          isCorrect: false,
          trapReason: r`壁は鉛直なので、面に垂直な抗力 $N$ は重力ではなく押し付け力 $F = 60\text{ N}$ とつり合う。`,
        },
        {
          id: "c",
          text: r`押し付け力 $F$ とつり合うとして、静止摩擦力を $f = F = 60\text{ N}$ と置く`,
          isCorrect: false,
          trapReason: r`押し付け力 $F$ は水平方向（面に垂直）の力であり、鉛直方向（面に平行）に働く静止摩擦力 $f$ とつり合うのは重力 $mg = 19.6\text{ N}$ である。`,
        },
        {
          id: "d",
          text: r`水平つり合いから $N = F$、鉛直つり合いから静止摩擦力 $f = mg$ と置き、$f \le \mu N$ を満たすか確かめる`,
          isCorrect: true,
          trapReason: r`面に垂直・平行な軸を壁に合わせて設定すれば、垂直抗力は $F$、静止摩擦力はつり合いから $mg$ と直ちに決まる。`,
        },
      ],
      coreExplanation: r`鉛直壁では「水平＝面に垂直」「鉛直＝面に平行」になる。
- 水平つり合い：$N = F = 60\text{ N}$
- 最大静止摩擦力：$f_{\max} = \mu N = 0.50\times 60 = 30\text{ N}$
- 鉛直つり合い（上向きに $f$）：$f = mg = 2.0\times 9.8 = 19.6\text{ N}$
$19.6\text{ N} \le 30\text{ N}$ より静止が保たれ、働く静止摩擦力は **$f = 19.6\text{ N}$**（上向き）。`,
    },
  ],
  "ME-06": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上で、質量 $m_A = 4.0\text{ kg}$ の物体Aと質量 $m_B = 1.0\text{ kg}$ の物体Bを軽い糸で結び、Bを水平右向きに大きさ $F = 15\text{ N}$ の力で引いた。糸がたるまずに動くときの張力 $T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`軽い糸の張力はどの位置でも外力に等しいとして、$T = F = 15\text{ N}$ と置く`,
          isCorrect: false,
          trapReason: r`Bにも右向きの加速度が必要なため $F - T = m_B a > 0$、すなわち $T < F$ でなければならない。`,
        },
        {
          id: "b",
          text: r`張力は物体Aの重力に等しいと置いて、$T = m_A g$ から計算を始める`,
          isCorrect: false,
          trapReason: r`運動は水平面内であり、重力 $m_A g$ は床からの垂直抗力と鉛直方向につり合っているため張力には関係しない。`,
        },
        {
          id: "c",
          text: r`全体の加速度 $a$ を出したあと、Bの質量を使って $T = m_B a$ と計算する`,
          isCorrect: false,
          trapReason: r`Bには右向きの $F$ と左向きの $T$ が働くため $F - T = m_B a$ である。張力 $T$ だけを受けるのはAなので $T = m_A a$ を使う。`,
        },
        {
          id: "d",
          text: r`全体を一体とみて $a$ を求め、A単体の式 $T = m_A a$ に代入する`,
          isCorrect: true,
          trapReason: r`一体式で内力 $T$ を消して加速度 $a$ を先に求めれば、$F$ が直接働かないA単体の1式で $T$ が求まる。`,
        },
      ],
      coreExplanation: r`一体で $a$ を出し、分離図で張力 $T$ を求める。
- 一体（右向き正）：
$$(4.0 + 1.0)a = 15 \implies a = 3.0\text{ m/s}^2$$
- A単体（右向きに $T$ のみ受ける）：
$$T = m_A a = 4.0\times 3.0 = 12\text{ N}$$
検算としてB単体を見ると、$F - T = 15 - 12 = 3.0\text{ N} = m_B a$ で一致する。`,
    },
    {
      variantId: "v3",
      question: r`傾角 $30^\circ$ の粗い斜面上で、上側の物体A（質量 $m$、動摩擦係数 $\mu'_A = \dfrac{1}{\sqrt{3}}$）と下側の物体B（質量 $m$、動摩擦係数 $\mu'_B = \dfrac{1}{2\sqrt{3}}$）を軽い糸で結び、糸がピンと張ったまま斜面を滑り降りている。糸の張力 $T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`A・Bを一体とみた運動方程式で加速度 $a$ を出し、Bの分離図で張力 $T$ を求める`,
          isCorrect: true,
          trapReason: r`全体の式で張力 $T$ を消去して $a$ を確定すれば、AとBの動摩擦係数が異なっていても分離図1枚で $T$ が正確に決まる。`,
        },
        {
          id: "b",
          text: r`同じ斜面を同じ加速度で滑り降りる2物体なので、糸はたるみ張力は $T = 0$ と判定する`,
          isCorrect: false,
          trapReason: r`$T=0$ になるのは $\mu'_A = \mu'_B$ の場合だけである。$\mu'_A > \mu'_B$ なのでBがAを引っ張り、正の張力 $T$ が生じる。`,
        },
        {
          id: "c",
          text: r`静止時と同じつり合い式 $T = mg\sin 30^\circ - f'_B$ から張力 $T$ を求める`,
          isCorrect: false,
          trapReason: r`系全体が加速度 $a$ で斜面を下向きに加速しているため、Bの合力は $0$ ではなく $ma$ である。`,
        },
        {
          id: "d",
          text: r`斜面方向の張力を上下の垂直抗力の和 $T = N_A + N_B$ と置いて計算する`,
          isCorrect: false,
          trapReason: r`垂直抗力は斜面に垂直な力、張力は斜面に平行な力であり、直交する成分をそのまま等置できない。`,
        },
      ],
      coreExplanation: r`各物体の動摩擦力は $N = mg\cos 30^\circ = \frac{\sqrt{3}}{2}mg$ より、
$$f'_A = \mu'_A N = \dfrac{1}{2}mg,\qquad f'_B = \mu'_B N = \dfrac{1}{4}mg$$
1. 一体の運動方程式（斜面下向き正）：
$$2ma = 2mg\sin 30^\circ - f'_A - f'_B = mg - \dfrac{3}{4}mg = \dfrac{1}{4}mg \implies a = \dfrac{1}{8}g$$
2. 下側のBの分離図（下向きに $mg\sin 30^\circ$、上向きに $f'_B$ と $T$）：
$$ma = \dfrac{1}{2}mg - \dfrac{1}{4}mg - T \implies T = \dfrac{1}{4}mg - \dfrac{1}{8}mg = \dfrac{1}{8}mg$$
上側のAで検算しても $\frac{1}{2}mg - \frac{1}{2}mg + T = \frac{1}{8}mg$ で一致する。`,
    },
  ],
  "ME-07": [
    {
      variantId: "v2",
      question: r`滑らかな水平机上の物体A（質量 $m_A = 5.0\text{ kg}$）に軽い糸を結び、机の端の滑らかな定滑車を通して物体B（質量 $m_B = 2.0\text{ kg}$）を鉛直につるして静かに放した（$g = 9.8\text{ m/s}^2$）。加速度 $a$ と糸の張力 $T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`張力を $T = m_B g = 19.6\text{ N}$ と置いてから、Aの運動方程式 $a = T/m_A$ で加速度を求める`,
          isCorrect: false,
          trapReason: r`Bは下向きに加速度 $a$ で下降しているため $m_B g - T = m_B a > 0$、すなわち $T < m_B g$ である。`,
        },
        {
          id: "b",
          text: r`Aは右向き正で $m_A a = T$、Bは下向き正で $m_B a = m_B g - T$ と立て、2式を辺々足して $T$ を消去する`,
          isCorrect: true,
          trapReason: r`各物体の進行方向を正に揃えて立式し辺々足せば、張力 $T$ が消えて全体の質量 $(m_A+m_B)$ を重力 $m_B g$ が引く単純な式になる。`,
        },
        {
          id: "c",
          text: r`重力を受けて加速する物体はBだけなので、$m_B a = m_B g$ から $a = g$ と求める`,
          isCorrect: false,
          trapReason: r`糸でつながったAも同時に同じ加速度 $a$ で動くため、慣性質量は $m_A + m_B$ として扱う必要がある。`,
        },
        {
          id: "d",
          text: r`Aの重力も駆動力に加えて、$(m_A + m_B)a = (m_A + m_B)g$ と立式する`,
          isCorrect: false,
          trapReason: r`Aに働く重力は机面からの垂直抗力とつり合っており、進行方向（水平）の加速度には寄与しない。`,
        },
      ],
      coreExplanation: r`進行方向を正にとり、2式を辺々足して張力 $T$ を消す。
- A（右向き正）：$m_A a = T$
- B（下向き正）：$m_B a = m_B g - T$
$$(5.0 + 2.0)a = 2.0\times 9.8 \implies a = 2.8\text{ m/s}^2$$
Aの式に戻して **$T = 5.0\times 2.8 = 14.0\text{ N}$**（確かに $T = 14.0\text{ N} < 19.6\text{ N} = m_B g$）。`,
    },
    {
      variantId: "v3",
      question: r`傾角 $30^\circ$ の滑らかな斜面上の物体A（質量 $m_A = 4.0\text{ kg}$）と、斜面頂上の滑らかな定滑車を通じて鉛直につるした物体B（質量 $m_B = 3.0\text{ kg}$）を軽い糸で結び静かに放した（$g = 9.8\text{ m/s}^2$）。動き出す向きと加速度 $a$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`質量が $m_A > m_B$ なのでAが斜面を滑り下がるとし、Aの下向きに $m_A a = m_A g - T$ を立てる`,
          isCorrect: false,
          trapReason: r`斜面方向でAを引く重力成分は $m_A g\sin 30^\circ = 19.6\text{ N}$ であり、$m_B g = 29.4\text{ N}$ より小さいため実際はBが下がる。`,
        },
        {
          id: "b",
          text: r`斜面上のAに働く重力成分を $m_A g\cos 30^\circ$ と置いて、$m_B g$ と比べ運動方程式を立てる`,
          isCorrect: false,
          trapReason: r`斜面に沿った重力成分は $\sin 30^\circ$ であり、$\cos 30^\circ$ は斜面に垂直な成分である。`,
        },
        {
          id: "c",
          text: r`張力を $T = m_A g\sin 30^\circ$ と置いて、Bの運動方程式 $m_B a = m_B g - T$ から $a$ を求める`,
          isCorrect: false,
          trapReason: r`Aも斜面上向きに加速度 $a$ で動くため、$T - m_A g\sin 30^\circ = m_A a > 0$ すなわち $T > m_A g\sin 30^\circ$ である。`,
        },
        {
          id: "d",
          text: r`$m_B g$ と $m_A g\sin 30^\circ$ を比べて向きを決め、進行方向正の2式を辺々足す`,
          isCorrect: true,
          trapReason: r`進行方向を斜面の重力成分とつり合わせて確定すれば符号ミスを防げ、辺々和で張力 $T$ を1回で消去できる。`,
        },
      ],
      coreExplanation: r`まず斜面方向の駆動力を比較する。
- Aの斜面下向き成分：$m_A g\sin 30^\circ = 4.0\times 9.8\times\dfrac{1}{2} = 19.6\text{ N}$
- Bの鉛直下向き重力：$m_B g = 3.0\times 9.8 = 29.4\text{ N}$
$29.4\text{ N} > 19.6\text{ N}$ なので **Bが下がり、Aは斜面を上る**。
- A（斜面上向き正）：$m_A a = T - m_A g\sin 30^\circ$
- B（下向き正）：$m_B a = m_B g - T$
辺々足して $(4.0 + 3.0)a = (3.0 - 2.0)\times 9.8 \implies$ **$a = 1.4\text{ m/s}^2$**（張力は $T = 3.0(9.8 - 1.4) = 25.2\text{ N}$）。`,
    },
  ],
  "ME-08": [
    {
      variantId: "v2",
      question: r`天井の滑らかな定滑車にかけた軽い糸の一端におもりA（質量 $m_A$）をつるし、他端に軽い動滑車Pをつるした。さらに別の軽い糸をPにかけ、その両端におもりB（質量 $m_B$）とC（質量 $m_C$）をつるして放した。鉛直下向きを正とした3物体の加速度 $a_A, a_B, a_C$ の束縛条件を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`2本の糸の長さ一定を $y_P$ を含めた座標で書き、それぞれ2回微分して加速度を結ぶ`,
          isCorrect: true,
          trapReason: r`2本の糸それぞれに全長一定の拘束を適用して2回微分すれば、動く動滑車Pを基準に含めた3物体の加速度関係が厳密に出る。`,
        },
        {
          id: "b",
          text: r`上の糸を $a_A = -a_P$、下の糸を独立に $a_B = -a_C$ と置いて加速度を結ぶ`,
          isCorrect: false,
          trapReason: r`動滑車P自体が加速度 $a_P$ で動くため、床から見たB・Cの加速度の和は $0$ ではなく $2a_P$ になる。`,
        },
        {
          id: "c",
          text: r`動滑車Pが軽いので糸は1本とみなせるとして、$a_A = a_B = a_C$ と仮定する`,
          isCorrect: false,
          trapReason: r`2本の独立な糸からなる系であり、各糸の張力も $T_1 = 2T_2$ と異なり、3つの加速度も等しくならない。`,
        },
        {
          id: "d",
          text: r`下の糸の長さの式を天井基準のまま $y_B + y_C = L_2$ と書いて2回微分する`,
          isCorrect: false,
          trapReason: r`BとCの糸が通っているのは天井ではなく動く滑車Pなので、各区間の長さは $y_B - y_P$ と $y_C - y_P$ と書く必要がある。`,
        },
      ],
      coreExplanation: r`天井から鉛直下向きを正として座標 $y_A, y_P, y_B, y_C$ を置く。
- 糸1（定滑車）：$y_A + y_P = L_1$（一定）$\implies a_A + a_P = 0 \implies a_P = -a_A$
- 糸2（動滑車P）：$(y_B - y_P) + (y_C - y_P) = L_2$（一定）$\implies y_B + y_C - 2y_P = L_2$
2回微分すると、
$$a_B + a_C = 2a_P = -2a_A$$
たとえば $m_B = m_C$ なら $a_B = a_C = -a_A$、$a_A = 0$（A固定）なら $a_B = -a_C$ となり両極端のチェックも完璧に一致する。`,
    },
    {
      variantId: "v3",
      question: r`滑らかな水平面上の物体A（質量 $m_A$）の右端に軽い動滑車Pを取り付け、机の右端（$x=d$）の上方にある固定点に結んだ伸びない軽い糸を左へ伸ばしてPにかけ、その下側から右へ折り返して机の右端（$x=d$）の定滑車を通し、おもりB（質量 $m_B$）につるした（水平部の2本の糸は平行、滑車・糸は滑らか）。Aの右向き加速度 $a_A$ とBの下向き加速度 $a_B$ の関係を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`糸が1本なのでAの移動距離とBの落下距離は等しいとし、$a_A = a_B$ と置く`,
          isCorrect: false,
          trapReason: r`Aが右へ $\Delta x$ 動くと、Pにかかる上下2本の水平部分がそれぞれ $\Delta x$ ずつ縮むため、Bは $2\Delta x$ 下がる。`,
        },
        {
          id: "b",
          text: r`動滑車があるからBの加速度はAの半分とみて、$a_A = 2a_B$ と置く`,
          isCorrect: false,
          trapReason: r`2倍になるのはA側ではなくB側である。2本の水平部が縮む分が1本の鉛直部へ回るため $a_B = 2a_A$ となる。`,
        },
        {
          id: "c",
          text: r`AとBのどちらにも1本分の張力 $T$ のみが働くとして運動方程式を立てる`,
          isCorrect: false,
          trapReason: r`Aに取り付けられたPを右向きに引く糸は上下の2本なので、Aを右に引く合力は $2T$ である。`,
        },
        {
          id: "d",
          text: r`固定点と定滑車の位置 $x = d$ から糸の全長一定の式を書き、時間で2回微分する`,
          isCorrect: true,
          trapReason: r`固定端 $d$ を基準に各線分の長さを数式化し2回微分することで、係数 $2$ と符号のミスを完全に排除できる。`,
        },
      ],
      coreExplanation: r`机の右端の壁・定滑車の $x$ 座標を $d$、Aの座標を $x_A$（右向き正）、Bの深さを $y_B$（下向き正）とする。
Pから壁・定滑車までの水平な糸が2本あるため、糸の全長は
$$2(d - x_A) + y_B = L\text{（一定）}$$
時間で2回微分すると、
$$-2a_A + a_B = 0 \implies a_B = 2a_A$$
運動方程式は $m_A a_A = 2T$、$m_B a_B = m_B g - T$ となり、仮想仕事の原理（$2T\Delta x_A = T\Delta y_B$）とも完全に整合する。`,
    },
  ],
  "ME-09": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上の質量 $M = 4.0\text{ kg}$ の板Bの上に、質量 $m = 2.0\text{ kg}$ の小物体Aが載っている（A・B間の静止摩擦係数 $\mu = 0.50$、動摩擦係数 $\mu' = 0.30$）。今度は上の小物体Aを水平右向きに $F = 12\text{ N}$ で引いたとき、AとBは一体で動くか滑るかを判定する最初の一手はどれか（$g = 9.8\text{ m/s}^2$）？`,
      choices: [
        {
          id: "a",
          text: r`Aを引く力 $F = 12\text{ N}$ が最大静止摩擦力 $\mu mg = 9.8\text{ N}$ を超えているので、AはBの上で滑り出すと判定する`,
          isCorrect: false,
          trapReason: r`外力 $F$ はAに働く力であり、A・B間に必要な摩擦力は「摩擦力だけで加速するB」の運動方程式から $f = Ma = 8.0\text{ N}$ と求めるべきで、$9.8\text{ N}$ 以下なので滑らない。`,
        },
        {
          id: "b",
          text: r`一体時の必要摩擦力 $f = Ma$ を動摩擦力 $\mu' mg$ と比べ、超えるため滑ると判定する`,
          isCorrect: false,
          trapReason: r`滑り出すかどうかの判定基準は動摩擦力 $\mu' mg = 5.88\text{ N}$ ではなく最大静止摩擦力 $\mu mg = 9.8\text{ N}$ である。$8.0\text{ N} \le 9.8\text{ N}$ なので実際には滑らない。`,
        },
        {
          id: "c",
          text: r`一体と仮定して $a = \dfrac{F}{M+m}$ を求め、Bの必要摩擦力 $f = Ma$ が $\mu mg$ 以下か判定する`,
          isCorrect: true,
          trapReason: r`どちらの物体を引いても「一体仮定 → 摩擦力のみ受ける側の必要摩擦力 $f$ → $\mu N$ と比較」の手順で誤りなく判定できる。`,
        },
        {
          id: "d",
          text: r`Bが右に動き出す以上は動摩擦力 $\mu' mg$ がBを加速すると置き、$a_B = \dfrac{\mu' mg}{M}$ を求める`,
          isCorrect: false,
          trapReason: r`Bが床に対して動いていても、AとBの間の相対運動がなければ働くのは静止摩擦力である。`,
        },
      ],
      coreExplanation: r`今回は **外力 $F$ がAに働き、Bは摩擦力 $f$ のみで加速される**。
1. 一体と仮定：
$$(4.0 + 2.0)a = 12 \implies a = 2.0\text{ m/s}^2$$
2. Bに必要な静止摩擦力：
$$f = Ma = 4.0\times 2.0 = 8.0\text{ N}$$
3. A・B間の最大静止摩擦力：
$$f_{\max} = \mu mg = 0.50\times 2.0\times 9.8 = 9.8\text{ N}$$
$F = 12\text{ N} > 9.8\text{ N}$ であるにもかかわらず、**$f = 8.0\text{ N} \le 9.8\text{ N}$** を満たすため **AとBは滑らず一体で $a = 2.0\text{ m/s}^2$ で進む**。`,
    },
    {
      variantId: "v3",
      question: r`粗い水平面（床とBの間の静止摩擦係数 $\mu_0 = 0.10$、動摩擦係数 $\mu'_0 = 0.10$）上に質量 $M = 2.0\text{ kg}$ の板Bがあり、その上に質量 $m = 2.0\text{ kg}$ の小物体A（A・B間の静止摩擦係数 $\mu = 0.40$）が載っている。板Bを水平右向きに $F = 18\text{ N}$ で引いたとき、AがBに対して滑るか判定する最初の一手はどれか（$g = 9.8\text{ m/s}^2$）？`,
      choices: [
        {
          id: "a",
          text: r`まず床の動摩擦力 $\mu'_0(M+m)g$ を引いた全体式で $a$ を求め、Aの必要摩擦力 $f = ma$ が $\mu mg$ 以下か判定する`,
          isCorrect: true,
          trapReason: r`床との摩擦があると一体時の加速度 $a$ が下がるため、必ず外力から床の摩擦力を差し引いた全体の式で $a$ を求めてから $f=ma$ を判定する。`,
        },
        {
          id: "b",
          text: r`床の摩擦を入れずに、一体時の加速度を $a = \dfrac{F}{M+m}$ で計算し $f = ma$ を $\mu mg$ と比べる`,
          isCorrect: false,
          trapReason: r`床の摩擦を入れないと $a=4.5\text{ m/s}^2,\ f=9.0\text{ N} > 7.84\text{ N}$ と誤って「滑る」と判定してしまう。実際は $a=3.52\text{ m/s}^2,\ f=7.04\text{ N}$ で滑らない。`,
        },
        {
          id: "c",
          text: r`床から受ける垂直抗力を $Mg$ だけとして、床の動摩擦力を $\mu'_0 Mg$ で全体式に入れる`,
          isCorrect: false,
          trapReason: r`Aの重さもBを通じて床を押すため、床からの垂直抗力は $(M+m)g$ である。`,
        },
        {
          id: "d",
          text: r`床とA・B間の最大静止摩擦力を足し合わせて、$F \le \mu_0(M+m)g + \mu mg$ を一体運動の条件とする`,
          isCorrect: false,
          trapReason: r`床の摩擦は全体を減速させる向き、A・B間の摩擦は内力なので、単純な和を $F$ と比較する根拠はない。`,
        },
      ],
      coreExplanation: r`床とBの間の最大静止摩擦力は次の通り $18\text{ N}$ より小さいため、Bは右へ動き出す。
$$\mu_0(M+m)g = 0.10\times 4.0\times 9.8 = 3.92\text{ N} < 18\text{ N}$$
1. A・Bが一体と仮定して全体の運動方程式を立てる：
$$(2.0 + 2.0)a = 18 - 3.92 = 14.08 \implies a = 3.52\text{ m/s}^2$$
2. Aに必要な静止摩擦力：
$$f = ma = 2.0\times 3.52 = 7.04\text{ N}$$
3. A・B間の最大静止摩擦力：
$$f_{\max} = \mu mg = 0.40\times 2.0\times 9.8 = 7.84\text{ N}$$
**$f = 7.04\text{ N} \le 7.84\text{ N}$** より、床が滑らかなときと違って **AはBの上で滑らない**。`,
    },
  ],
  "ME-10": [
    {
      variantId: "v2",
      question: r`一様で質量 $M$・長さ $L$ の棒ABのA端を鉛直壁の蝶番（ちょうつがい）で留め、棒を水平に保ったままB端を軽い糸で壁上の点C（Aの真上）へ結んだ（糸と棒のなす角 $\theta$）。糸の張力 $T$ を1本の式で求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`蝶番Aの反力の向きを水平右向きのみと置いて、鉛直・水平の力のつり合い2式だけを立てる`,
          isCorrect: false,
          trapReason: r`蝶番Aからの反力には鉛直上向き成分 $R_y = \frac{Mg}{2}$ も働くため、水平のみと決めると誤る。`,
        },
        {
          id: "b",
          text: r`点Aを回転軸に選び、張力 $T$ と重力 $Mg$ のモーメントのつり合いを立てる`,
          isCorrect: true,
          trapReason: r`蝶番の反力2成分がともに通る点Aを軸にすれば未知数が一掃され、$T$ だけの1式で確定できる。`,
        },
        {
          id: "c",
          text: r`糸と棒の結合点Bを回転軸に選び、蝶番反力の水平成分 $R_x$ と重力のモーメントのつり合いを立てる`,
          isCorrect: false,
          trapReason: r`点Bを軸にすると求めたい $T$ が消えてしまううえ、$R_x$ の作用線も点Bを通るため腕の長さが $0$ になる。`,
        },
        {
          id: "d",
          text: r`糸の張力の鉛直成分だけで棒全体の重さを支えるものとして $T\sin\theta = Mg$ と置く`,
          isCorrect: false,
          trapReason: r`棒の重さの半分は蝶番Aの鉛直反力 $R_y$ が負担しているため、$T\sin\theta = \frac{Mg}{2}$ である。`,
        },
      ],
      coreExplanation: r`蝶番からの反力 $(R_x, R_y)$ は大きさも向きも未知なので、**点Aを回転軸に選んで消去する**。
$$T\sin\theta\cdot L = Mg\cdot\dfrac{L}{2} \implies T = \dfrac{Mg}{2\sin\theta}$$
求めた $T$ を力のつり合いに戻せば、$R_x = T\cos\theta = \dfrac{Mg}{2\tan\theta}$、$R_y = Mg - T\sin\theta = \dfrac{Mg}{2}$ も続けて確定する。`,
    },
    {
      variantId: "v3",
      question: r`一様で質量 $M$・長さ $L$ の棒ABが、Aから $\dfrac{L}{4}$ の支点PとBから $\dfrac{L}{4}$ の支点Qの2点で水平に支えられており、B端に質量 $m$（$m < M$）のおもりを載せた。支点Pからの垂直抗力 $N_P$ を1本の式で求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`支点Pを回転軸に選び、$N_Q$ と重力のモーメントのつり合いだけで $N_P$ を読み取る`,
          isCorrect: false,
          trapReason: r`Pを回転軸にすると求めたい $N_P$ の腕の長さが $0$ となり、その式には $N_P$ が現れない。`,
        },
        {
          id: "b",
          text: r`2つの支点が全重量を均等に支えるとして、$N_P = \dfrac{M+m}{2}g$ と置く`,
          isCorrect: false,
          trapReason: r`おもり $m$ がB端（Q側）に偏って載っているため、$N_Q > N_P$ となる。`,
        },
        {
          id: "c",
          text: r`支点Qを回転軸に選び、$N_P$・$Mg$・$mg$ についてのモーメントのつり合いを立てる`,
          isCorrect: true,
          trapReason: r`Qを軸に選べば不要な未知数 $N_Q$ が消え、$N_P$ に関する1次方程式が1本だけ残る。`,
        },
        {
          id: "d",
          text: r`B端を回転軸に選び、$N_P = N_Q$ が成り立つと置いて垂直抗力を計算する`,
          isCorrect: false,
          trapReason: r`おもりによる荷重が非対称な配置では $N_P = N_Q$ は成立しない。`,
        },
      ],
      coreExplanation: r`各力の位置は P が $\frac{L}{4}$、重心Gが $\frac{L}{2}$、Q が $\frac{3L}{4}$、おもり $m$ が $L$。
未知力 $N_Q$ を消去するため **支点Qを回転軸** にとる（時計回りを正）。
$$N_P\cdot\dfrac{L}{2} + mg\cdot\dfrac{L}{4} = Mg\cdot\dfrac{L}{4}$$
両辺を $\frac{L}{4}$ で割ると $2N_P + mg = Mg$ より、**$N_P = \dfrac{M-m}{2}g$** が1式で求まる（$m = M$ でPから浮き上がる限界になる）。`,
    },
  ],
  "ME-11": [
    {
      variantId: "v2",
      question: r`粗い水平床（静止摩擦係数 $\mu = 0.25$）の上に、底面の幅 $2a = 0.60\text{ m}$・高さ $2b = 0.80\text{ m}$ の一様な直方体（質量 $M$）を置き、側面の上端（高さ $h = 0.80\text{ m}$）を水平力 $F$ で押す。$F$ を徐々に増やすとき、先に滑るか倒れるかを判定する最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`直方体が縦長（高さ＞幅）であることから、摩擦の条件より形を優先して先に倒れると判定する`,
          isCorrect: false,
          trapReason: r`$\mu = 0.25$ が小さく $\frac{a}{h} = 0.375$ を下回っているため、縦長でも実際には先に滑る。`,
        },
        {
          id: "b",
          text: r`滑り限界力も底面中央まわりのモーメントから $F_{\text{滑}} = \dfrac{b}{a}Mg$ と求めて比較する`,
          isCorrect: false,
          trapReason: r`滑り限界は水平方向の力のつり合い $F_{\text{滑}} = \mu N = \mu Mg$ で決まる。`,
        },
        {
          id: "c",
          text: r`滑り限界 $F_{\text{滑}} = \mu Mg$ と、端を軸とした転倒限界 $F_{\text{倒}} = \dfrac{a}{h}Mg$ を別々に求め、大小を比べる`,
          isCorrect: true,
          trapReason: r`縦長・横長という見た目によらず、$\mu$ と $\frac{a}{h}$ の定量的比較によって先に到達する限界が確定する。`,
        },
        {
          id: "d",
          text: r`滑り出す瞬間の垂直抗力を底面の端に置いたうえで、$F + f = Mg$ を立てて $F$ を求める`,
          isCorrect: false,
          trapReason: r`$F$ と静止摩擦力 $f$ は互いに逆向きの水平力であり、鉛直方向の $Mg$ と足し合わせることはできない。`,
        },
      ],
      coreExplanation: r`2つの限界力をそれぞれ計算して比較する（半幅 $a = 0.30\text{ m}$、作用点高さ $h = 0.80\text{ m}$）。
- 滑り限界：$F_{\text{滑}} = \mu Mg = 0.25 Mg$
- 転倒限界：$F_{\text{倒}} = \dfrac{a}{h}Mg = \dfrac{0.30}{0.80}Mg = 0.375 Mg$
$F_{\text{滑}} = 0.25 Mg < 0.375 Mg = F_{\text{倒}}$ より、**先に滑り出す**（このとき垂直抗力の作用点は中央から $0.20\text{ m} < 0.30\text{ m}$ だけずれて底面内にとどまる）。`,
    },
    {
      variantId: "v3",
      question: r`幅 $2a = 0.40\text{ m}$・高さ $2b = 0.60\text{ m}$ の一様な直方体を粗い板（静止摩擦係数 $\mu = 0.80$）の上に置き、板の傾角 $\theta$ をゆっくり大きくしていく。先に滑り出すか先に倒れ出すかを判定する最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`転倒限界でも垂直抗力は底面中央を通ると置き、重心まわりのつり合いから $\tan\theta_{\text{倒}} = \dfrac{b}{a}$ を求める`,
          isCorrect: false,
          trapReason: r`倒れ始める瞬間は重力の作用線が下側の端を通り垂直抗力もその端へ移るため、条件は $\tan\theta_{\text{倒}} = \frac{a}{b}$ である。`,
        },
        {
          id: "b",
          text: r`滑り限界を $\sin\theta = \mu$、転倒限界を $\tan\theta = \dfrac{b}{a}$ と置いてそれぞれの角度を比較する`,
          isCorrect: false,
          trapReason: r`滑り限界は $\frac{mg\sin\theta}{mg\cos\theta}=\tan\theta=\mu$ であり、転倒限界は半幅 $a$ と重心高さ $b$ の比から $\tan\theta=\frac{a}{b}$ である。誤った式では $53^\circ < 56^\circ$ となり「先に滑る」と誤判定する。`,
        },
        {
          id: "c",
          text: r`静止摩擦係数 $\mu = 0.80$ が $1$ 未満なので、直方体は先に滑り出すと判定する`,
          isCorrect: false,
          trapReason: r`$\frac{a}{b} = \frac{0.20}{0.30} = \frac{2}{3} \approx 0.67$ は $0.80$ より小さいため、$\mu < 1$ でも先に倒れ出す。`,
        },
        {
          id: "d",
          text: r`滑り限界 $\tan\theta_{\text{滑}} = \mu$ と転倒限界 $\tan\theta_{\text{倒}} = \dfrac{a}{b}$ をそれぞれ求め、小さい方の角度を選ぶ`,
          isCorrect: true,
          trapReason: r`傾角 $\theta$ を $0$ から増やしたとき先に達する限界は $\tan\theta$ が小さい方であり、幾何条件と摩擦条件を切り分けて確実に判定できる。`,
        },
      ],
      coreExplanation: r`傾角 $\theta$ を増やすときの2つの限界を比較する。
- 滑り限界：
$$mg\sin\theta = \mu mg\cos\theta \implies \tan\theta_{\text{滑}} = \mu = 0.80$$
- 転倒限界（重力の作用線が下側の端を通る）：
$$\tan\theta_{\text{倒}} = \dfrac{a}{b} = \dfrac{0.20}{0.30} = \dfrac{2}{3} \approx 0.67$$
$\tan\theta_{\text{倒}} < \tan\theta_{\text{滑}}$ より $\theta_{\text{倒}} < \theta_{\text{滑}}$ となるので、**先に倒れ出す**。`,
    },
  ],
  "ME-12": [
    {
      variantId: "v2",
      question: r`一辺 $2a$ の一様な正方形の板（中心が原点 $\text{O}(0,0)$、質量 $M$）から、右上の4分の1（$0 \le x \le a,\ 0 \le y \le a$）を切り落としたL字型の板の重心 $\text{G}(x_G, y_G)$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`切り落とした小正方形を正の質量 $+\dfrac{M}{4}$ として元の正方形に足し、分母を $M + \dfrac{M}{4}$ で重心公式を立てる`,
          isCorrect: false,
          trapReason: r`取り除いた領域は負の質量 $-\frac{M}{4}$ として加算し、分母も $M - \frac{M}{4} = \frac{3}{4}M$ にする必要がある。`,
        },
        {
          id: "b",
          text: r`切り落とした部分の重心 $(\frac{a}{2}, \frac{a}{2})$ の符号を反転した $(-\frac{a}{2}, -\frac{a}{2})$ を全体の重心と置く`,
          isCorrect: false,
          trapReason: r`$(-\frac{a}{2},-\frac{a}{2})$ は左下の4分の1領域だけの重心であり、左上と右下の領域の寄与が含まれていない。`,
        },
        {
          id: "c",
          text: r`元の正方形（質量 $M$、重心 $(0,0)$）に負の質量 $-\dfrac{M}{4}$（重心 $(\frac{a}{2}, \frac{a}{2})$）の小正方形を重ねた重心公式を立てる`,
          isCorrect: true,
          trapReason: r`3分割して平均をとるよりも計算量が減り、負の質量法1式で $x_G, y_G$ の両方が直ちに求まる。`,
        },
        {
          id: "d",
          text: r`対称性から $x_G = y_G$ と読み、残った板の重心も元の原点 $(0,0)$ のままと結論づける`,
          isCorrect: false,
          trapReason: r`直線 $y=x$ に関する対称性から $x_G = y_G$ は言えるが、右上が欠けているため重心は原点ではなく左下側へ移動する。`,
        },
      ],
      coreExplanation: r`元の正方形（質量 $M$、$(0,0)$）と、切り落とした右上1/4（負の質量 $-\frac{M}{4}$、$(\frac{a}{2},\frac{a}{2})$）を合成する。
$$x_G = \dfrac{M\cdot 0 + \left(-\dfrac{M}{4}\right)\cdot\dfrac{a}{2}}{M - \dfrac{M}{4}} = \dfrac{-\dfrac{1}{8}a}{\dfrac{3}{4}} = -\dfrac{a}{6}$$
対称性より $y_G = x_G = -\dfrac{a}{6}$。よって重心は **$\left(-\dfrac{a}{6},\ -\dfrac{a}{6}\right)$**（残る3個の小正方形の重心を平均しても同じ結果）。`,
    },
    {
      variantId: "v3",
      question: r`原点 $\text{O}(0,0)$ を中心とする一辺 $2L$ の一様な正方形の板（$-L \le x \le L,\ -L \le y \le L$、質量 $M$）から、頂点 $(0,0),\ (L,L),\ (L,-L)$ を結ぶ直角二等辺三角形部分をくり抜いた。残った板の重心座標 $x_G$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`元の正方形に、重心 $x=\dfrac{2}{3}L$・負の質量 $-\dfrac{M}{4}$ の三角形を重ねる`,
          isCorrect: true,
          trapReason: r`面積比 $\frac{L^2}{4L^2}=\frac{1}{4}$ と三角形の重心位置（頂点から高さの $\frac{2}{3}$）を押さえれば、負の質量法で一発で確定する。`,
        },
        {
          id: "b",
          text: r`くり抜き三角形の重心を高さの中点 $x = \dfrac{L}{2}$ と置いて負の質量法を適用する`,
          isCorrect: false,
          trapReason: r`三角形の重心は頂点と底辺の中点を $2:1$ に内分する点であり、原点 $(0,0)$ からは $x = \frac{2}{3}L$ の位置にある。`,
        },
        {
          id: "c",
          text: r`くり抜き三角形の質量比を辺の長さから $-\dfrac{M}{2}$ として重心公式に代入する`,
          isCorrect: false,
          trapReason: r`三角形の面積は $\frac{1}{2}(2L)L = L^2$、正方形は $4L^2$ なので質量比は $\frac{1}{4}$ である。`,
        },
        {
          id: "d",
          text: r`残った図形の各部分の面積ではなく周の長さに比例した質量を掛けて合成する`,
          isCorrect: false,
          trapReason: r`一様な平面板の質量は面積に比例する。周の長さが効くのは一様な針金（1次元）の場合のみである。`,
        },
      ],
      coreExplanation: r`くり抜いた三角形の面積は $\frac{1}{2}\times 2L\times L = L^2$ で、正方形面積 $4L^2$ の $\frac{1}{4}$。
また、3頂点 $(0,0),(L,L),(L,-L)$ の平均より、三角形の重心は $\left(\frac{2}{3}L,\ 0\right)$。
負の質量法により、
$$x_G = \dfrac{M\cdot 0 + \left(-\dfrac{M}{4}\right)\cdot\dfrac{2}{3}L}{M - \dfrac{M}{4}} = \dfrac{-\dfrac{1}{6}L}{\dfrac{3}{4}} = -\dfrac{2}{9}L$$
よって重心は **$\left(-\dfrac{2}{9}L,\ 0\right)$**。`,
    },
  ],
  "ME-13": [
    {
      variantId: "v2",
      question: r`傾角 $30^\circ$ の粗い斜面（動摩擦係数 $\mu' = \dfrac{1}{2\sqrt{3}}$）の下端から、質量 $m$ の小物体を初速 $v_0$ で斜面上向きに滑らせた。物体が最高点で一瞬静止するまでに斜面に沿って進む距離 $L$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`位置エネルギーの増加と摩擦熱を等置して $mgL\sin 30^\circ = \mu' mgL\cos 30^\circ$ と立てる`,
          isCorrect: false,
          trapReason: r`初めの運動エネルギー $\frac{1}{2}mv_0^2$ が抜けているうえ、$L$ が両辺で約分されて求められない。`,
        },
        {
          id: "b",
          text: r`動摩擦力の仕事を含め、$mgL\sin 30^\circ - \dfrac{1}{2}mv_0^2 = -\mu' mgL\cos 30^\circ$ と立てる`,
          isCorrect: true,
          trapReason: r`力学的エネルギーの変化（位置エネ増$-$運動エネ減）を動摩擦力の負の仕事に直接つなぐことで、加速度を求めずに1式で $L$ が解ける。`,
        },
        {
          id: "c",
          text: r`動摩擦力を水平面と同じ $\mu' mg$ として、$mgL\sin 30^\circ - \dfrac{1}{2}mv_0^2 = -\mu' mgL$ と立式する`,
          isCorrect: false,
          trapReason: r`斜面上の垂直抗力は $N = mg\cos 30^\circ$ なので、動摩擦力の大きさは $\mu' mg\cos 30^\circ$ である。`,
        },
        {
          id: "d",
          text: r`最高点へ向かうときは摩擦力が上向きに働くとして、右辺を $+\mu' mgL\cos 30^\circ$ と立てる`,
          isCorrect: false,
          trapReason: r`動摩擦力は常に速度と逆向き（斜面下向き）に働くため、仕事は負の符号になる。`,
        },
      ],
      coreExplanation: r`下端（$E_{\text{前}} = \frac{1}{2}mv_0^2$）から最高点（$E_{\text{後}} = mgL\sin 30^\circ$）へエネルギー原理 $\Delta E = W_{\text{非保存}}$ を適用する。
$$mgL\sin 30^\circ - \dfrac{1}{2}mv_0^2 = -\mu' mgL\cos 30^\circ$$
$\sin 30^\circ = \frac{1}{2}$ および
$$\mu'\cos 30^\circ = \dfrac{1}{2\sqrt{3}}\cdot\dfrac{\sqrt{3}}{2} = \dfrac{1}{4}$$
を代入すると、
$$\left(\dfrac{1}{2} + \dfrac{1}{4}\right)mgL = \dfrac{1}{2}mv_0^2 \implies L = \dfrac{2v_0^2}{3g}$$
と **$L = \dfrac{2v_0^2}{3g}$** が求まる。`,
    },
    {
      variantId: "v3",
      question: r`粗い水平面（動摩擦係数 $\mu'$）上に静止している質量 $m$ の物体を、一定の水平外力 $F$（$F > \mu' mg$）で距離 $d$ だけ引っ張ったときの速さ $v$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`外力 $F$ がした仕事のみを運動エネルギーと等置して $\dfrac{1}{2}mv^2 = Fd$ と立てる`,
          isCorrect: false,
          trapReason: r`粗い面を滑る間に動摩擦力 $\mu' mg$ も負の仕事 $-\mu' mg d$ をしているため、$Fd$ だけだと速さを過大評価する。`,
        },
        {
          id: "b",
          text: r`外力と摩擦力の大きさを足して $\dfrac{1}{2}mv^2 = (F + \mu' mg)d$ と立式する`,
          isCorrect: false,
          trapReason: r`動摩擦力は運動と逆向きなので仕事は負となり、引くべきところを足してはいけない。`,
        },
        {
          id: "c",
          text: r`外力と動摩擦力の仕事を符号付きで足し、$\dfrac{1}{2}mv^2 = Fd - \mu' mg d$ と立てる`,
          isCorrect: true,
          trapReason: r`外力と動摩擦力の両方が非保存力なので、それぞれの仕事を符号付きで足し合わせた $W_{\text{非保存}}$ を $\Delta E$ に等置すれば正確に解ける。`,
        },
        {
          id: "d",
          text: r`重力の寄与も非保存力に含めて、$\dfrac{1}{2}mv^2 = Fd - \mu' mg d - mgd$ と立てる`,
          isCorrect: false,
          trapReason: r`重力は保存力であるうえ、水平変位 $d$ に対して鉛直に直交するため仕事は $0$ である。`,
        },
      ],
      coreExplanation: r`水平面上のため重力位置エネルギーの変化は $0$。非保存力の仕事は
- 外力 $F$ の仕事：$+Fd$
- 動摩擦力 $\mu' mg$ の仕事：$-\mu' mg d$
よってエネルギー原理 $\Delta E = W_{\text{非保存}}$ より
$$\dfrac{1}{2}mv^2 - 0 = Fd - \mu' mg d \implies v = \sqrt{\dfrac{2(F - \mu' mg)d}{m}}$$
運動方程式 $ma = F - \mu' mg$ と $v^2 = 2ad$ からも同一の結果が得られる。`,
    },
  ],
  "ME-14": [
    {
      variantId: "v2",
      question: r`床に鉛直に立てたばね定数 $k$ の軽いばねの自然長の位置より高さ $h$ の上空から、質量 $m$ のおもりを静かに落とした。おもりはばねの上端に接したあと縮み続け、最下点で一瞬静止した。ばねの最大縮み $x$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`ばねが縮む間の重力位置エネルギー変化を含めず、$mgh = \dfrac{1}{2}kx^2$ のみで最大縮み $x$ を解く`,
          isCorrect: false,
          trapReason: r`おもりは自然長からさらに距離 $x$ だけ下がるため、その分の重力位置エネルギー $mgx$ も弾性エネルギーに変わる。`,
        },
        {
          id: "b",
          text: r`接触時にエネルギーが失われるとして $mgh$ を除き、$mgx = \dfrac{1}{2}kx^2$ だけを解く`,
          isCorrect: false,
          trapReason: r`質量のない軽いばねへの接触は非弾性衝突ではないため、落下で得た運動エネルギー $\frac{1}{2}mv^2=mgh$ もそのままばねへ蓄えられる。`,
        },
        {
          id: "c",
          text: r`最大縮みの位置で弾性力と重力がつり合うとして、$kx = mg$ から $x$ を求める`,
          isCorrect: false,
          trapReason: r`$kx = mg$ は速さが最大になる通過点であり、最下点では $kx > mg$ で上向きの復元力が最も大きい。`,
        },
        {
          id: "d",
          text: r`最下点を重力位置エネルギーの基準に統一し、落下総距離 $h+x$ を含めた $mg(h+x) = \dfrac{1}{2}kx^2$ を立てる`,
          isCorrect: true,
          trapReason: r`始点（高さ $h$）と終点（自然長から $x$ 下）の2状態で重力と弾性力の両方を同一基準で評価すれば、漏れなく2次方程式を立てられる。`,
        },
      ],
      coreExplanation: r`最下点を重力位置エネルギーの基準（$U_g = 0$）にすると、
- 始点（自然長より $h$ 上、静止）：$E_1 = mg(h + x)$
- 終点（最下点、縮み $x$、静止）：$E_2 = \dfrac{1}{2}kx^2$
$$mg(h + x) = \dfrac{1}{2}kx^2 \implies kx^2 - 2mgx - 2mgh = 0$$
正の解をとると **$x = \dfrac{mg + \sqrt{m^2g^2 + 2mkgh}}{k}$**（$h=0$ なら $x = \frac{2mg}{k}$ に一致して検算OK）。`,
    },
    {
      variantId: "v3",
      question: r`天井からつるした鉛直ばね（ばね定数 $k$）の下端に質量 $m$ のおもりがつり合って静止している（自然長からの伸び $x_0 = \dfrac{mg}{k}$）。このつり合い位置からさらに $d$ だけ下へ引いて静かに放したとき、つり合い位置を通過する瞬間の速さ $v$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`つり合い位置基準の弾性項から重力変化を引いて、$\dfrac{1}{2}mv^2 = \dfrac{1}{2}kd^2 - mgd$ と立式する`,
          isCorrect: false,
          trapReason: r`つり合い位置基準の有効ポテンシャル $\frac{1}{2}k(x-x_0)^2$ の中には重力変化 $-mgd$ がすでに相殺されて組み込まれているため、二重に引いてしまう。`,
        },
        {
          id: "b",
          text: r`つり合い位置基準の弾性エネルギーのみで、$\dfrac{1}{2}mv^2 = \dfrac{1}{2}kd^2$ と立式する`,
          isCorrect: true,
          trapReason: r`つり合い位置 $x_0 = \frac{mg}{k}$ を基準にすれば重力と弾性力の1次項が厳密に相殺し、水平ばね単振動と全く同じ形で一瞬で解ける。`,
        },
        {
          id: "c",
          text: r`自然長基準の弾性エネルギー差のみで、$\dfrac{1}{2}mv^2 = \dfrac{1}{2}k(x_0+d)^2 - \dfrac{1}{2}kx_0^2$ と立式する`,
          isCorrect: false,
          trapReason: r`自然長基準で弾性エネルギー差だけ書くと、$kx_0 d = mgd$ が相殺されずに残ってしまう。自然長基準なら重力変化 $-mgd$ も必ず並べる。`,
        },
        {
          id: "d",
          text: r`つり合い位置からの高さ変化のみを考えて、$\dfrac{1}{2}mv^2 = mgd$ と立式する`,
          isCorrect: false,
          trapReason: r`ばねの弾性エネルギーの変化が全く含まれておらず、$k$ に依存しない誤った式になる。`,
        },
      ],
      coreExplanation: r`つり合い位置 $x = x_0$ を重力位置エネルギーの基準（$U_g = 0$）、ばねの自然長を弾性エネルギーの基準（$U_e = 0$）とすると、$x = x_0 + d$ から $x = x_0$ への保存則は
$$\dfrac{1}{2}k(x_0 + d)^2 - mgd = \dfrac{1}{2}kx_0^2 + \dfrac{1}{2}mv^2$$
（自然長を $U_g = 0$ の基準としても両辺に $-mgx_0$ が加わるだけで同じ式になる。）展開して $kx_0 = mg$ を使うと $kx_0 d - mgd = 0$ が消え、**つり合い位置基準の1行** と完全に一致する。
$$\dfrac{1}{2}kd^2 = \dfrac{1}{2}mv^2 \implies v = d\sqrt{\dfrac{k}{m}}$$`,
    },
  ],
  "ME-15": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上を右向きに速さ $v_0 = 4.0\text{ m/s}$ で進んでいた質量 $M = 3.0\text{ kg}$ の物体が、内部の爆発によって前方の小片A（質量 $m_A = 1.0\text{ kg}$）と後方の小片B（質量 $m_B = 2.0\text{ kg}$）に分裂した。爆発直後のAの速度が右向き $10\text{ m/s}$ のとき、Bの速度 $v_B$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`爆発は内力のみが働く短時間の現象なので、運動量保存則 $M v_0 = m_A v_A + m_B v_B$ を立てる`,
          isCorrect: true,
          trapReason: r`爆発によって力学的エネルギーは増加するが、水平外力が $0$ であれば分裂前後で運動量の総和は厳密に保存する。`,
        },
        {
          id: "b",
          text: r`力学的エネルギー保存則 $\frac{1}{2}Mv_0^2 = \frac{1}{2}m_A v_A^2 + \frac{1}{2}m_B v_B^2$ を立てる`,
          isCorrect: false,
          trapReason: r`爆発では化学エネルギーが運動エネルギーへ変換されて増える（今回は $24\text{ J} \to 51\text{ J}$）ため、力学的エネルギーは保存しない。`,
        },
        {
          id: "c",
          text: r`分裂後の重心速度が $0$ になるとして、$0 = m_A v_A + m_B v_B$ を立てる`,
          isCorrect: false,
          trapReason: r`分裂前に $v_0 = 4.0\text{ m/s}$ で進んでいたため、全運動量は $0$ ではなく $Mv_0 = 12\text{ kg}\cdot\text{m/s}$ である。`,
        },
        {
          id: "d",
          text: r`弾性衝突の反発係数式 $v_A - v_B = v_0$ を用いて $v_B$ を求める`,
          isCorrect: false,
          trapReason: r`爆発・分裂には外部からエネルギーが注入されるため、反発係数 $e=1$ の衝突式は成り立たない。`,
        },
      ],
      coreExplanation: r`爆発は内力だけの短時間現象なので、**運動量保存則** が厳密に成り立つ（右向き正）。
$$3.0\times 4.0 = 1.0\times 10 + 2.0 v_B \implies 12 = 10 + 2.0 v_B \implies v_B = +1.0\text{ m/s}$$
よってBは **右向きに $1.0\text{ m/s}$** で進む（運動エネルギーは $24\text{ J} \to 50 + 1.0 = 51\text{ J}$ に増加）。`,
    },
    {
      variantId: "v3",
      question: r`滑らかな水平面上で、質量 $m_1 = 2.0\text{ kg}$ の球Aが右向き $v_1 = 5.0\text{ m/s}$、質量 $m_2 = 3.0\text{ kg}$ の球Bが左向き $v_2 = 5.0\text{ m/s}$ で正面衝突し、一体となって進んだ。衝突後の速度 $V$ と失われた力学的エネルギー $\Delta K$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`両球の速さをともに正の数値として $m_1 v_1 + m_2 v_2 = (m_1+m_2)V$ を立てる`,
          isCorrect: false,
          trapReason: r`運動量はベクトルであり、右向き正なら左向きに進む球Bの速度は $-5.0\text{ m/s}$ と符号を付けなければならない。`,
        },
        {
          id: "b",
          text: r`符号付きで $m_1 v_1 + m_2(-v_2) = (m_1+m_2)V$ を立て、運動エネルギー差から $\Delta K$ を出す`,
          isCorrect: true,
          trapReason: r`完全非弾性衝突（$e=0$）では一体速度 $V$ が運動量保存1式で決まり、失われたエネルギーは前後の運動エネルギー差として厳密に求まる。`,
        },
        {
          id: "c",
          text: r`滑らかな面での衝突だから力学的エネルギーが保存するとみなして、$\Delta K = 0\text{ J}$ とする`,
          isCorrect: false,
          trapReason: r`一体になる完全非弾性衝突（$e=0$）では、相対運動エネルギーのすべてが熱や音として失われる。`,
        },
        {
          id: "d",
          text: r`衝突後の速度を $V_A, V_B$ として、運動量保存則と反発係数 $e=1$ の式 $V_B - V_A = v_1 + v_2$ を連立する`,
          isCorrect: false,
          trapReason: r`衝突後に一体となって進む場合、相対速度は $0$ であり反発係数は $e=0$ である。`,
        },
      ],
      coreExplanation: r`右向きを正に符号付きで運動量保存則を立てる。
$$2.0\times(+5.0) + 3.0\times(-5.0) = (2.0 + 3.0)V \implies -5.0 = 5.0 V \implies V = -1.0\text{ m/s}$$
よって一体となった球は **左向きに $1.0\text{ m/s}$** で進む。
- 衝突前の運動エネルギー：
$$K_{\text{前}} = \dfrac{1}{2}(2.0)(5.0)^2 + \dfrac{1}{2}(3.0)(5.0)^2 = 25 + 37.5 = 62.5\text{ J}$$
- 衝突後の運動エネルギー：
$$K_{\text{後}} = \dfrac{1}{2}(5.0)(1.0)^2 = 2.5\text{ J}$$
失われたエネルギーは **$\Delta K = 62.5 - 2.5 = 60\text{ J}$**。`,
    },
  ],
  "ME-16": [
    {
      variantId: "v2",
      question: r`滑らかな鉛直の壁に対し、壁の法線（水平方向）とのなす角 $\theta_i = 30^\circ$ で入射した小球が、反発係数 $e = \dfrac{1}{3}$ で跳ね返った。跳ね返り直後に速度が法線となす角 $\theta_r$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`斜め衝突の公式 $\tan\theta_r = e\tan\theta_i$ をそのまま当てはめて $\theta_r$ を計算する`,
          isCorrect: false,
          trapReason: r`$\tan\theta_r = e\tan\theta_i$ は「面とのなす角」のときの式であり、法線とのなす角では垂直成分が $\cos$・平行成分が $\sin$ になるため $\frac{\tan\theta_i}{e}$ が正しい。`,
        },
        {
          id: "b",
          text: r`入射角と反射角は等しいと置いて、そのまま $\theta_r = 30^\circ$ と計算する`,
          isCorrect: false,
          trapReason: r`$\theta_r = \theta_i$ は $e = 1$ の弾性衝突のときのみ成り立つ。$e < 1$ では法線成分が縮むため角度は大きくなる。`,
        },
        {
          id: "c",
          text: r`小球単体の水平・鉛直両方向の運動量が保存すると置いて連立し $\theta_r$ を求める`,
          isCorrect: false,
          trapReason: r`壁が固定されているため、壁からの垂直な力積によって法線（水平）方向の運動量は保存しない。`,
        },
        {
          id: "d",
          text: r`平行成分 $v'_y$ を不変、垂直成分を $e$ 倍して $\tan\theta_r = \dfrac{v'_y}{v'_x}$ を計算する`,
          isCorrect: true,
          trapReason: r`角度が法線基準か面基準かを問われても、平行不変・垂直 $e$ 倍の成分分解から書けば公式の取り違えが起きない。`,
        },
      ],
      coreExplanation: r`法線（水平）となす角が $\theta_i = 30^\circ$ なので、
- 壁に平行な成分（鉛直、不変）：$v'_y = v_0\sin 30^\circ$
- 壁に垂直な成分（水平、$e$ 倍）：$v'_x = e v_0\cos 30^\circ = \dfrac{1}{3}v_0\cos 30^\circ$
したがって法線とのなす角 $\theta_r$ は
$$\tan\theta_r = \dfrac{v'_y}{v'_x} = \dfrac{\tan 30^\circ}{e} = \dfrac{1/\sqrt{3}}{1/3} = \sqrt{3} \implies \theta_r = 60^\circ$$
法線方向の速度が減るため、壁に沿う向きへ大きく寝て跳ね返る（**$\theta_r = 60^\circ$**）。`,
    },
    {
      variantId: "v3",
      question: r`水平な床から仰角 $60^\circ$・初速 $v_0 = 20\text{ m/s}$ で投げた小球が、滑らかな水平床に1回弾んだ後、1回目の着地点から2回目の着地点までの水平距離 $R_2$ を求める最初の一手はどれか（反発係数 $e = 0.50$、$g = 10\text{ m/s}^2$）？`,
      choices: [
        {
          id: "a",
          text: r`水平速度 $v_x$ は不変、鉛直速度のみ $e$ 倍して $T_2 = e T_1$ から $R_2 = v_x T_2$ を求める`,
          isCorrect: true,
          trapReason: r`滑らかな床では水平成分がそのまま引き継がれ、滞空時間だけが $e$ 倍になるため、$R_2 = e R_1$ が直ちに導ける。`,
        },
        {
          id: "b",
          text: r`跳ね返り後に水平速度も鉛直速度も $e$ 倍になるとして、$R_2 = e^2 R_1$ と計算する`,
          isCorrect: false,
          trapReason: r`滑らかな床では水平方向の力積は $0$ なので水平速度 $v_x$ は減らず、$R_2$ は $e^2 R_1$ ではなく $e R_1$ である。`,
        },
        {
          id: "c",
          text: r`1回目と2回目の放物線が相似になると仮定し、最高点の高さも $e$ 倍だとして計算する`,
          isCorrect: false,
          trapReason: r`最高点の高さは $H = \frac{v_y^2}{2g}$ なので $e^2$ 倍に縮む一方、飛距離は $e$ 倍にとどまるため2つの軌道は相似ではない。`,
        },
        {
          id: "d",
          text: r`衝突しても $v_x, v_y$ の大きさは不変として、$T_2 = T_1,\ R_2 = R_1$ と計算する`,
          isCorrect: false,
          trapReason: r`滑らかな床で $e = 0.50 < 1$ のときは、床に垂直な鉛直速度成分が $e$ 倍になって滞空時間も $e$ 倍に縮むため、$R_2 = R_1$ にはならない。`,
        },
      ],
      coreExplanation: r`1回目は $v_{x1} = 20\cos 60^\circ = 10\text{ m/s}$、$v_{y1} = 20\sin 60^\circ = 10\sqrt{3}\text{ m/s}$。
- 1回目の滞空時間と飛距離：
$$T_1 = \dfrac{2v_{y1}}{g} = 2\sqrt{3}\text{ s},\quad R_1 = v_{x1}T_1 = 20\sqrt{3}\text{ m}$$
- 床との衝突後（滑らか）：$v_{x2} = 10\text{ m/s}$（不変）、$v_{y2} = 0.50\times 10\sqrt{3} = 5\sqrt{3}\text{ m/s}$。
- 2回目の滞空時間と飛距離：
$$T_2 = \dfrac{2v_{y2}}{g} = \sqrt{3}\text{ s},\quad R_2 = 10\times\sqrt{3} = 10\sqrt{3}\text{ m}$$
よって **$R_2 = e R_1 = 10\sqrt{3}\text{ m}$**（一方で最高点の高さは $e^2 = \frac{1}{4}$ 倍になる）。`,
    },
  ],
  "ME-17": [
    {
      variantId: "v2",
      question: r`滑らかな水平面上に質量 $M = 3.0\text{ kg}$ の台（右側に滑らかな曲面・斜面が続く）が静止している。質量 $m = 1.0\text{ kg}$ の小物体が水平右向きに速さ $v_0 = 8.0\text{ m/s}$ で台に進入し、斜面を上って台に対する最高点（高さ $h_{\max}$）に達した（$g = 10\text{ m/s}^2$）。$h_{\max}$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`最高点では小物体も台も床に対して静止するとして、$\dfrac{1}{2}mv_0^2 = mgh_{\max}$ を立てる`,
          isCorrect: false,
          trapReason: r`水平方向の全運動量 $mv_0$ は保存し続けるため、最高点でも小物体と台はともに右向きに速度 $V = \frac{m}{M+m}v_0$ で動く。`,
        },
        {
          id: "b",
          text: r`最高点での共通速度 $V$ を求めるため、運動エネルギー保存則 $\dfrac{1}{2}mv_0^2 = \dfrac{1}{2}(M+m)V^2$ を立てる`,
          isCorrect: false,
          trapReason: r`最高点では高さ $h_{\max}$ 分の位置エネルギー $mgh_{\max}$ が増えているため、運動エネルギーだけを切り出して保存と置くことはできない。`,
        },
        {
          id: "c",
          text: r`最高点では小物体のみが一瞬静止し台が全運動量を持つとして、$mv_0 = MV$ と置く`,
          isCorrect: false,
          trapReason: r`最高点は「台から見た相対速度が $0$」すなわち小物体と台の水平速度が一致する点である。`,
        },
        {
          id: "d",
          text: r`水平運動量保存 $mv_0 = (M+m)V$ と、全系のエネルギー保存を連立して $h_{\max}$ を求める`,
          isCorrect: true,
          trapReason: r`最高点での速度一致 $v = V$ と水平運動量保存・全系エネルギー保存を組にすれば、重心運動の運動エネルギーを差し引いた上昇高さが厳密に求まる。`,
        },
      ],
      coreExplanation: r`最高点では台に対する相対速度が $0$ となるため、**2物体の水平速度はともに $V$ で一致する**。
- 水平運動量保存：
$$1.0\times 8.0 = (3.0 + 1.0)V \implies V = 2.0\text{ m/s}$$
- 全系のエネルギー保存：
$$\dfrac{1}{2}(1.0)(8.0)^2 = \dfrac{1}{2}(4.0)(2.0)^2 + (1.0)(10)h_{\max}$$
$$32 = 8.0 + 10 h_{\max} \implies h_{\max} = 2.4\text{ m}$$
固定された台なら $\frac{v_0^2}{2g} = 3.2\text{ m}$ だが、台が動くため **$\dfrac{M}{M+m} = \dfrac{3}{4}$ 倍の $2.4\text{ m}$** までしか上がらない。`,
    },
    {
      variantId: "v3",
      question: r`滑らかな水平面上に質量 $M$ の三角台（右向きに傾角 $\theta$ で下る滑らかな直線斜面）を置き、左上の高さ $h$ から質量 $m$ の小物体を静かに滑らせた。水平右向き・鉛直上向きを正とし、静止状態から鉛直に $h$ だけ下った瞬間の台の速度を $V$（$<0$）、小物体の床に対する速度成分を $(v_x, v_y)$（$v_x > 0,\ v_y < 0$）とするとき、これらとエネルギー保存をつなぐ最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`床から見た小物体の速度ベクトルが斜面に沿うとみなして、$\dfrac{-v_y}{v_x} = \tan\theta$ と置く`,
          isCorrect: false,
          trapReason: r`台が左へ後退するため、床から見た小物体の軌跡は斜面の傾角 $\theta$ より急になる。斜面に沿うのは台に対する相対速度 $(v_x - V, v_y)$ である。`,
        },
        {
          id: "b",
          text: r`水平運動量保存 $mv_x + MV = 0$ と相対速度の束縛条件 $\dfrac{-v_y}{v_x - V} = \tan\theta$、全系エネルギー保存を連立する`,
          isCorrect: true,
          trapReason: r`動く直線斜面では未知数が $v_x, v_y, V$ の3個になるため、水平運動量保存・全系エネルギー保存に加えて相対速度の束縛条件の3式が必須になる。`,
        },
        {
          id: "c",
          text: r`台の運動エネルギー $\dfrac{1}{2}MV^2$ を除外して、小物体のみで $\dfrac{1}{2}m(v_x^2 + v_y^2) = mgh$ を立てる`,
          isCorrect: false,
          trapReason: r`垂直抗力の仕事は小物体と台の合算で相殺されるため、両者の運動エネルギーの和が $mgh$ に等しい。`,
        },
        {
          id: "d",
          text: r`鉛直に $h$ だけ下った瞬間も水平速度が一致するとして、$v_x = V$ と置く`,
          isCorrect: false,
          trapReason: r`小物体は右へ進み（$v_x > 0$）、台は左へ後退する（$V < 0$）ため向きが逆である。`,
        },
      ],
      coreExplanation: r`動く直線斜面上の運動では、未知数 $(v_x, v_y, V)$ に対し **3本の独立式** を揃える。
1. 水平運動量保存：$mv_x + MV = 0 \implies V = -\dfrac{m}{M}v_x$
2. 相対速度の束縛条件（台から見た小物体の速度 $(v_x - V,\ v_y)$ が傾角 $\theta$ の斜面に沿う）：
$$\dfrac{-v_y}{v_x - V} = \tan\theta$$
3. 全系の力学的エネルギー保存：
$$mgh = \dfrac{1}{2}m(v_x^2 + v_y^2) + \dfrac{1}{2}MV^2$$
式1を式2へ入れると $-v_y = \left(1 + \frac{m}{M}\right)v_x\tan\theta$ となり、床から見た軌跡角は $\theta$ より大きくなることが直ちに確認できる。`,
    },
  ],
};

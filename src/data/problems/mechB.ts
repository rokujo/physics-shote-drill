import type { Problem } from "@/types/physics";

const r = String.raw;

export const MECH_B_PROBLEMS: Problem[] = [
  {
    id: "ME-18",
    field: "mech",
    unit: r`運動量保存`,
    difficulty: "niji",
    strategyTitle: r`ばね付き2物体の重心運動と最接近・最離間（速度一致）`,
    question: r`滑らかな水平面上に、質量 $m_A = 2.0\text{ kg}$ の小物体Aと、左端にばね定数 $k = 100\text{ N/m}$ の軽いばねを取り付けた質量 $m_B = 2.0\text{ kg}$ の小物体Bが置かれている。静止しているBに向かってAを右向きに速さ $v_0 = 4.0\text{ m/s}$ で滑らせ、ばねが最も縮んだときの縮み $x_{\max}$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`最接近時はAが静止する（$v_A = 0$）ので、$\frac{1}{2}m_A v_0^2 = \frac{1}{2}k x_{\max}^2$ を解く`,
        isCorrect: false,
        trapReason: r`最接近の瞬間に静止するのはBに対するAの相対速度であり、床に対するAの速度は $0$ ではなくBと同じ重心速度 $V$ になる。`,
      },
      {
        id: "b",
        text: r`完全非弾性衝突で2物体が合体するので、運動エネルギーの減少分を内部熱に換算する`,
        isCorrect: false,
        trapReason: r`ばねの弾性力は保存力であるため熱損失は生じない。減少した運動エネルギーはすべて弾性エネルギーに蓄えられる。`,
      },
      {
        id: "c",
        text: r`最接近時は相対速度が $0$（$v_A = v_B = V$）になるので、運動量保存とエネルギー保存を連立する`,
        isCorrect: true,
        trapReason: r`水平外力が $0$ で弾性力は保存力のため、両保存則が同時に成り立つ。速度一致 $v_A = v_B = V$ を先に置くと縮み $x_{\max}$ を一発で求められる。`,
      },
      {
        id: "d",
        text: r`最大弾性力がAの初運動量に等しいので、$kx_{\max} = m_A v_0$ から $x_{\max}$ を解く`,
        isCorrect: false,
        trapReason: r`力 $kx_{\max}$ と運動量 $m_A v_0$ は次元が異なるうえ、ばねが縮む間は弾性力が連続的に変化するためこの等式は成り立たない。`,
      },
    ],
    coreExplanation: r`**水平外力が $0$ なので運動量保存、ばねの弾性力は保存力なので力学的エネルギー保存**が同時に成り立つ。ばねが最も縮む瞬間はAとBの相対速度が $0$、すなわち共通の重心速度 $V$ で動くときである。

$$m_A v_0 = (m_A + m_B)V$$

数値を入れると $V = 2.0\text{ m/s}$ となる。続いて力学的エネルギー保存を立てる。

$$\frac{1}{2}m_A v_0^2 = \frac{1}{2}(m_A + m_B)V^2 + \frac{1}{2}k x_{\max}^2$$

$16 = 8.0 + 50 x_{\max}^2$ より $x_{\max}^2 = 0.16$、よって $x_{\max} = 0.40\text{ m}$。`,
    examTip: r`2物体の距離が極値（最接近・最離間）をとるときは「相対速度 $= 0$」＝「2物体の速度一致」が合言葉。重心速度 $V$ を先に出すと計算ミスが激減する。`,
  },
  {
    id: "ME-19",
    field: "mech",
    unit: r`運動量保存`,
    difficulty: "niji",
    strategyTitle: r`動く板上の摩擦運動（運動量保存＋相対停止と摩擦熱）`,
    question: r`滑らかな水平面上に質量 $M = 3.0\text{ kg}$ の長い板Bが静止している。Bの上面は粗く、動摩擦係数を $\mu' = 0.30$ とする。質量 $m = 1.0\text{ kg}$ の小物体Aを右向きに速さ $v_0 = 4.0\text{ m/s}$ でB上に進入させ、AがB上で滑らなくなるまでにB上で滑った距離 $L$ を求めたい（$g = 10\text{ m/s}^2$）。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{1}{2}m v_0^2 = \mu' m g L$ を立て、Aの床に対する停止距離から $L$ を求める`,
        isCorrect: false,
        trapReason: r`板Bも右向きに加速するため、Aは静止せずに共通速度 $V$ に達し、発生する摩擦熱は床に対する移動距離ではなく板上の相対距離 $L$ に比例する。`,
      },
      {
        id: "b",
        text: r`運動量保存で共通速度 $V$ を出し、運動エネルギーの減少分を $\mu' m g L$ に等置する`,
        isCorrect: true,
        trapReason: r`床が滑らかで水平外力が $0$ なので運動量保存から共通速度 $V$ が確定する。減少した運動エネルギーはすべて動摩擦力と相対距離 $L$ の積（摩擦熱）に等しい。`,
      },
      {
        id: "c",
        text: r`AとBの力学的エネルギーの和を一定と置き、動摩擦力の仕事を含めずに $L$ を解く`,
        isCorrect: false,
        trapReason: r`動摩擦力は作用反作用で運動量変化は相殺するが、仕事は相対変位にわたって負の総仕事 $-\mu' m g L$ となるため力学的エネルギーは保存しない。`,
      },
      {
        id: "d",
        text: r`運動量保存と反発係数 $e = 1$ の式を連立し、板Bが跳ね返る条件から $L$ を求める`,
        isCorrect: false,
        trapReason: r`摩擦による相対停止は相対速度が $0$ になる過程であり、弾性衝突の条件 $e = 1$ は適用できない。`,
      },
    ],
    coreExplanation: r`A・B間の動摩擦力は内力であり、床が滑らかなので**水平方向の運動量保存則**が成り立つ。相対停止時は共通速度 $V$ となる。

$$m v_0 = (m + M)V$$

代入すると $V = 1.0\text{ m/s}$。一方、失われた力学的エネルギーが動摩擦力と**相対移動距離 $L$** の積（摩擦熱）に等しい。

$$\frac{1}{2}m v_0^2 - \frac{1}{2}(m + M)V^2 = \mu' m g L$$

$8.0 - 2.0 = 3.0 L$ より $L = 2.0\text{ m}$。（別解として $a_A = -3.0\text{ m/s}^2$, $a_B = 1.0\text{ m/s}^2$ から $t = 1.0\text{ s}$ を求めても $x_A - x_B = 2.5 - 0.5 = 2.0\text{ m}$ と一致する。）`,
    examTip: r`動く板上の滑り問題は「運動量保存で $V$ 確定 → エネルギー差 $= \mu' m g \times$ 相対距離」が最短。時刻 $t$ を問われたときだけ個別の運動方程式へ移る。`,
  },
  {
    id: "ME-20",
    field: "mech",
    unit: r`円運動`,
    difficulty: "kyotsu",
    strategyTitle: r`水平面内円運動（円錐振り子・バンク）の水平・鉛直軸設定`,
    question: r`長さ $L$ の軽い糸の一端を天井に固定し、他端に質量 $m$ の小球をつけて水平面内で等速円運動させた。糸は鉛直方向と一定の角 $\theta$ をなしている。小球の角速度 $\omega$ を求めるための初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`水平中心向きに運動方程式、鉛直向きに力のつり合いの式をそれぞれ立てる`,
        isCorrect: true,
        trapReason: r`円錐振り子の加速度は水平面の中心向きだけに生じる。水平・鉛直軸に分けて張力 $T$ を消去すると、角速度 $\omega$ が素早く求まる。`,
      },
      {
        id: "b",
        text: r`糸に沿う方向につり合い $T = mg\cos\theta$、糸に垂直方向に運動方程式を立てる`,
        isCorrect: false,
        trapReason: r`小球の加速度は水平方向（円の中心向き）であり、糸に沿う成分は $0$ ではない。そのため $T = mg\cos\theta$ は成り立たない。`,
      },
      {
        id: "c",
        text: r`最下点基準の力学的エネルギー保存で速さ $v$ を出し、$\omega = v/L$ と計算する`,
        isCorrect: false,
        trapReason: r`小球は常に一定の高さで等速円運動しているためエネルギー変化から速さは決まらず、さらに円運動の半径は $L$ ではなく $L\sin\theta$ である。`,
      },
      {
        id: "d",
        text: r`回転半径を $L$ とし、重力成分が向心力の式 $mg\sin\theta = mL\omega^2$ を立てる`,
        isCorrect: false,
        trapReason: r`重力は鉛直下向きなので水平成分は $0$ である。向心力を担うのは張力 $T$ の水平成分 $T\sin\theta$ であり、回転半径も $L\sin\theta$ となる。`,
      },
    ],
    coreExplanation: r`円錐振り子の加速度は**水平面内の円の中心向き**にしか生じない。したがって座標軸は糸ではなく、**水平軸と鉛直軸**にとる。回転半径は $r = L\sin\theta$ である。

$$\text{鉛直:}\quad T\cos\theta = mg$$
$$\text{水平:}\quad T\sin\theta = m(L\sin\theta)\omega^2$$

2式から $T$ を消去すると $\sin\theta$ も約分され、次式が得られる。

$$\omega = \sqrt{\frac{g}{L\cos\theta}}$$`,
    examTip: r`「加速度がある軸に1本の座標軸を合わせる」のが力学の鉄則。水平円運動（円錐振り子・バンク・円錐内壁）はすべて水平・鉛直軸で立式する。`,
  },
  {
    id: "ME-21",
    field: "mech",
    unit: r`円運動`,
    difficulty: "kyotsu",
    strategyTitle: r`鉛直面内円運動の通過条件（$T \ge 0$ / $N \ge 0$）`,
    question: r`長さ $L$ の軽く伸び縮みしない糸の一端を固定し、他端に質量 $m$ の小球をつるした。最下点で水平向きの初速 $v_0$ を与え、糸がたるまずに鉛直面内で1回転するための $v_0$ の下限を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`最下点で張力 $T_0 \ge 0$ の条件 $m\frac{v_0^2}{L} - mg \ge 0$ を立てて解く`,
        isCorrect: false,
        trapReason: r`糸が最もたるみやすいのは重力と向心力が同じ向きになる最高点であり、最下点で $T_0 \ge 0$ でも最高点に到達する前にたるむ。`,
      },
      {
        id: "b",
        text: r`最高点で $v_1 = 0$ の条件から $\frac{1}{2}mv_0^2 = 2mgL$ を立て $v_0 = 2\sqrt{gL}$ を得る`,
        isCorrect: false,
        trapReason: r`$v_1 = 0$ で最高点を通過できるのは圧縮力を支えられる軽い棒の場合であり、糸では $v_1 = 0$ に達する前に $T < 0$ となってたるんでしまう。`,
      },
      {
        id: "c",
        text: r`最下点と最高点の角運動量保存 $m v_0 L = m v_1 L$ と最高点のつり合いを立てる`,
        isCorrect: false,
        trapReason: r`重力が固定点まわりにモーメントを及ぼすため、鉛直面内の円運動では角運動量（$mvL$）は保存しない。使うべきは力学的エネルギー保存である。`,
      },
      {
        id: "d",
        text: r`最下点と最高点のエネルギー保存で $v_1$ を表し、最高点で $T_1 \ge 0$ を課す`,
        isCorrect: true,
        trapReason: r`糸が最もたるみやすい最高点で $T_1 \ge 0$（$v_1 \ge \sqrt{gL}$）を満たせば1回転できる。エネルギー保存と組にして $v_0 \ge \sqrt{5gL}$ が確定する。`,
      },
    ],
    coreExplanation: r`糸でつるした鉛直面内円運動で1回転する条件は、**最高点でも糸がたるまないこと（$T_1 \ge 0$）**である。最高点では重力と張力がともに下向き（中心向き）に働く。

$$mg + T_1 = m\frac{v_1^2}{L}$$

$T_1 \ge 0$ より $v_1^2 \ge gL$。最下点と最高点の力学的エネルギー保存より、

$$\frac{1}{2}mv_0^2 = \frac{1}{2}mv_1^2 + 2mgL \ge \frac{5}{2}mgL$$

したがって $v_0 \ge \sqrt{5gL}$ が得られる。`,
    examTip: r`最高点の境界条件は「糸・内壁なら $T \ge 0, N \ge 0$（$v_1 \ge \sqrt{gL}$, $v_0 \ge \sqrt{5gL}$）」「剛体の棒なら $v_1 \ge 0$（$v_0 \ge 2\sqrt{gL}$）」。拘束の種類を最初に確認する。`,
  },
  {
    id: "ME-22",
    field: "mech",
    unit: r`円運動`,
    difficulty: "niji",
    strategyTitle: r`滑らかな球面・円筒面から離れる角度の決定（$N=0$）`,
    question: r`水平な床上に固定された半径 $R$ の滑らかな半球の頂上から、質量 $m$ の小物体を静かに滑らせた。頂上と球心を結ぶ鉛直線から角 $\theta$ の位置で小物体が球面から離れるとき、$\cos\theta$ の値を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`頂上と角 $\theta$ のエネルギー保存と動径の運動方程式を連立し $N = 0$ を解く`,
        isCorrect: true,
        trapReason: r`球面から離れる条件は $N = 0$ である。エネルギー保存で $v^2$ を表し動径方向の運動方程式へ代入すると、$\cos\theta = \frac{2}{3}$ が導ける。`,
      },
      {
        id: "b",
        text: r`重力の法線成分が $0$ になる条件 $mg\cos\theta = 0$ を立てて角 $\theta$ を解く`,
        isCorrect: false,
        trapReason: r`$mg\cos\theta = 0$（$\theta = 90^\circ$）は静止した物体を置いた場合の限界であり、運動中は向心力が必要なためそれより手前で離れる。`,
      },
      {
        id: "c",
        text: r`球面上のつり合い $N = mg\cos\theta$ を立て、$N$ が最小になる角 $\theta$ を探す`,
        isCorrect: false,
        trapReason: r`曲面上で円運動している間は中心向きに加速度 $v^2/R$ が生じているため、$N = mg\cos\theta$ のつり合いは成り立たない。`,
      },
      {
        id: "d",
        text: r`水平方向の運動量保存を立て、球面を離れる条件に $v = 0$ を代入する`,
        isCorrect: false,
        trapReason: r`半球が床に固定されているため垂直抗力の水平成分は外力であり、水平運動量は保存しない。離れる瞬間も速さ $v$ は $0$ ではない。`,
      },
    ],
    coreExplanation: r`面から離れる瞬間は**垂直抗力 $N = 0$** で決まる。頂上から角 $\theta$ だけ下がる高さは $R(1 - \cos\theta)$ である。力学的エネルギー保存より、

$$mgR(1 - \cos\theta) = \frac{1}{2}mv^2$$

球心（内側）向きを正とした動径方向の運動方程式は、

$$mg\cos\theta - N = m\frac{v^2}{R}$$

$N = 0$ として $v^2 = 2gR(1 - \cos\theta)$ を代入すると $mg\cos\theta = 2mg(1 - \cos\theta)$ より、

$$\cos\theta = \frac{2}{3}$$`,
    examTip: r`球面・円筒面の離脱は「エネルギー保存 → 動径の運動方程式 → $N=0$」の3ステップが定番。初速 $v_0$ や開始角 $\theta_0$ が付いても全く同じ手順で解ける。`,
  },
  {
    id: "ME-23",
    field: "mech",
    unit: r`慣性力`,
    difficulty: "kyotsu",
    strategyTitle: r`加速する乗り物・エレベーター内の慣性力`,
    question: r`鉛直上向きに大きさ $a$ の一定の加速度で上昇しているエレベーターの天井から、ばねばかりを介して質量 $m$ のおもりがつるされている。エレベーター内の観測者の立場でばねばかりの示す値 $T$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`慣性力 $ma$ を上向きに加え、つり合い $T + ma = mg$ から $T$ を解く`,
        isCorrect: false,
        trapReason: r`慣性力は観測者の加速度と逆向きに働く。加速度が鉛直上向きなので、慣性力の向きは鉛直下向きである。`,
      },
      {
        id: "b",
        text: r`エレベーター内での力学的エネルギー保存の式から $T$ を解く`,
        isCorrect: false,
        trapReason: r`エレベーターの床や天井から働く力（非保存力）が仕事をするうえ、静止している座標系ではエネルギー差から張力は求まらない。`,
      },
      {
        id: "c",
        text: r`慣性力 $ma$ を下向きに加え、エレベーター内のつり合い $T = mg + ma$ を立てる`,
        isCorrect: true,
        trapReason: r`観測者の加速度が上向きなので慣性力は下向きに $ma$ となる。エレベーター内でおもりは静止しているため、力のつり合いだけで $T = m(g + a)$ が決まる。`,
      },
      {
        id: "d",
        text: r`慣性力 $ma$ を下向きに加え、運動方程式 $ma = T - mg - ma$ を立てる`,
        isCorrect: false,
        trapReason: r`非慣性系で慣性力を導入したとき、観測者から見た物体の加速度は $0$ である。運動方程式の左辺 $ma$ と慣性力を二重に計上している。`,
      },
    ],
    coreExplanation: r`鉛直上向きに加速度 $a$ で運動する観測者から見ると、おもりには**鉛直下向きに大きさ $ma$ の慣性力**が働くように見える。エレベーター内ではおもりは静止しているので、力のつり合いは次式になる。

$$T = mg + ma = m(g + a)$$

これは見かけの重力加速度が $g' = g + a$ に増えたことと等価であり、地上系での運動方程式 $ma = T - mg$ とも一致する。`,
    examTip: r`慣性力は「速度」ではなく「加速度」と逆向き。見かけの重力 $g' = g + a$（上向き加速）や $g' = g - a$（下向き加速）は単振り子にもそのまま流用できる。`,
  },
  {
    id: "ME-24",
    field: "mech",
    unit: r`慣性力`,
    difficulty: "niji",
    strategyTitle: r`加速する斜面上の小物体の運動（非慣性系＋斜面座標）`,
    question: r`傾斜角 $\theta$ の滑らかな斜面（右下がり）を持つ台を水平右向きに一定の加速度 $a_0$ で動かしたところ、斜面上に置いた質量 $m$ の小物体が斜面に対して静止し続けた。$a_0$ と垂直抗力 $N$ を求めたい。台上の観測者の立場での初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`静止しているため慣性力を含めず、つり合い $mg\sin\theta = N\cos\theta$ を立てる`,
        isCorrect: false,
        trapReason: r`台の観測者から見て静止していても、台自身が加速しているため慣性力は必ず作用する。さらに $N$ は斜面に垂直で斜面に平行な成分を持たない。`,
      },
      {
        id: "b",
        text: r`左向きの慣性力 $ma_0$ を加え、斜面に平行・垂直な2方向でつり合いを立てる`,
        isCorrect: true,
        trapReason: r`台の加速度と逆向き（左向き）の慣性力 $ma_0$ を加えると、台上で静止するつり合い問題になる。斜面座標への分解で $a_0$ と $N$ がともに求まる。`,
      },
      {
        id: "c",
        text: r`斜面に沿う向きに慣性力 $ma_0$ を加え、$ma_0 = mg\sin\theta$・$N = mg\cos\theta$ と置く`,
        isCorrect: false,
        trapReason: r`慣性力は台の加速度の逆向き（水平左向き）に働くため、斜面に垂直な成分 $ma_0\sin\theta$ も生じ、$N$ は $mg\cos\theta$ より大きくなる。`,
      },
      {
        id: "d",
        text: r`右向きの慣性力 $ma_0$ を加え、重力との合力が斜面に平行になる条件を解く`,
        isCorrect: false,
        trapReason: r`慣性力の向きが逆であるうえ、静止し続けるには重力と慣性力の合力が垂直抗力 $N$ とつり合う、すなわち斜面に垂直になる必要がある。`,
      },
    ],
    coreExplanation: r`台上の観測者から見ると、小物体には鉛直下向きの重力 $mg$、斜面に垂直上向きの垂直抗力 $N$、そして**水平左向きの慣性力 $ma_0$** の3力が働き、静止（つり合い）している。

斜面に平行（右下がり正）および垂直（上向き正）に分解すると、

$$mg\sin\theta - ma_0\cos\theta = 0$$
$$N - mg\cos\theta - ma_0\sin\theta = 0$$

これより $a_0 = g\tan\theta$ が得られ、垂直抗力は次のように求まる。

$$N = mg\cos\theta + mg\frac{\sin^2\theta}{\cos\theta} = \frac{mg}{\cos\theta}$$

（地上系の $N\sin\theta = ma_0$, $N\cos\theta = mg$ とも一致する。）`,
    examTip: r`動く斜面上で物体が滑るか静止するかを判定するときは、非慣性系で「水平の慣性力 $-m\vec{a}_0$ を足してから斜面座標に分解」が格段に見通しがよい。`,
  },
  {
    id: "ME-25",
    field: "mech",
    unit: r`単振動`,
    difficulty: "kyotsu",
    strategyTitle: r`運動方程式 $ma = -K(x - x_0)$ による中心と角振動数の確定`,
    question: r`天井につるしたばね定数 $k$ の軽いばねの下端に質量 $m$ のおもりをつけた。ばねの自然長の位置を原点 $x = 0$ とし、鉛直下向きを正に $x$ 軸をとる。この単振動の振動中心 $x_0$ と角振動数 $\omega$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`重力を復元係数に含め、$ma = -(k + mg)x$ から $\omega = \sqrt{\frac{k+mg}{m}}$ を読む`,
        isCorrect: false,
        trapReason: r`$k$ と $mg$ は次元が異なるため足し合わせることはできない。一定の重力は $\omega$ を変えず、振動中心 $x_0$ をずらすだけである。`,
      },
      {
        id: "b",
        text: r`つり合い後の重力を除き、$ma = +kx$ から振動中心を $x_0 = 0$ と決める`,
        isCorrect: false,
        trapReason: r`加速度の符号が正（$a = +\frac{k}{m}x$）だと原点から離れるほど加速する発散運動になり、また鉛直ばねの振動中心は自然長ではなくつり合い位置である。`,
      },
      {
        id: "c",
        text: r`自然長で速さ最大とし、エネルギー保存 $\frac{1}{2}mv^2 = \frac{1}{2}kx^2$ から周期を出す`,
        isCorrect: false,
        trapReason: r`鉛直ばねでは重力も働くため速さが最大になるのはつり合い位置であり、自然長ではない。`,
      },
      {
        id: "d",
        text: r`運動方程式を $ma = -k(x - \frac{mg}{k})$ に直し、中心 $x_0$ と $\omega$ を読む`,
        isCorrect: true,
        trapReason: r`単振動の標準形 $ma = -K(x - x_0)$ と係数を比べるだけで、振動中心 $x_0 = \frac{mg}{k}$ と角振動数 $\omega = \sqrt{k/m}$ が同時に確定する。`,
      },
    ],
    coreExplanation: r`単振動は、任意の位置 $x$ での合力を **$ma = -K(x - x_0)$** の標準形に直すだけですべて決まる。下向きを正とし自然長を $x = 0$ とすると、重力は $+mg$、弾性力は $-kx$ である。

$$ma = mg - kx = -k\left(x - \frac{mg}{k}\right)$$

係数比較より、振動中心 $x_0 = \frac{mg}{k}$（自然長から伸びたつり合い位置）、復元係数 $K = k$、角振動数 $\omega = \sqrt{\frac{k}{m}}$、周期 $T = 2\pi\sqrt{\frac{m}{k}}$ が確定する。`,
    examTip: r`一定の力（重力・一様な電場・運動の向きが変わらない区間の動摩擦力など）が加わっても角振動数 $\omega$ は不変で、中心 $x_0$ だけがシフトする。まずは標準形 $-K(x - x_0)$ に括り出す癖をつけよう。`,
  },
  {
    id: "ME-26",
    field: "mech",
    unit: r`単振動`,
    difficulty: "kyotsu",
    strategyTitle: r`単振動の最大速さ・所要時間を等速円運動の射影で読む`,
    question: r`周期 $T$、振幅 $A$ で $x$ 軸上を単振動する小物体が、時刻 $t = 0$ に正の端 $x = +A$ から静かに動き出した。最初に $x = +\frac{A}{2}$ を通過する時刻 $t_1$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`中心までの時間 $\frac{T}{4}$ と距離の比例計算から $t_1 = \frac{T}{8}$ を求める`,
        isCorrect: false,
        trapReason: r`単振動は等速ではない。端 $x = +A$ 付近では速さが小さいため、前半の移動距離 $\frac{A}{2}$ の方が後半より多くの時間がかかる。`,
      },
      {
        id: "b",
        text: r`円運動の射影 $x = A\cos\theta$ で位相角 $\Delta\theta = \frac{\pi}{3}$ から $t_1$ を求める`,
        isCorrect: true,
        trapReason: r`位相角は時間に比例するため、$\cos\theta = \frac{1}{2}$ から $\Delta\theta = \frac{\pi}{3}$ を読めば、$t_1 = \frac{T}{6}$ が即座に決まる。`,
      },
      {
        id: "c",
        text: r`最大速さ $v_{\max} = A\omega$ の等速近似で $t_1 = \frac{A/2}{v_{\max}}$ を計算する`,
        isCorrect: false,
        trapReason: r`端から $x = +\frac{A}{2}$ までの区間は速さが $0$ から $\frac{\sqrt{3}}{2}v_{\max}$ までしか上がらず、最大速さ $v_{\max}$ よりずっと遅い。`,
      },
      {
        id: "d",
        text: r`変位の式 $x = A\sin\omega t$ に $x = \frac{A}{2}$ を代入し $\omega t_1 = \frac{\pi}{6}$ を解く`,
        isCorrect: false,
        trapReason: r`$x = A\sin\omega t$ は $t = 0$ で原点 $x = 0$ を正向きに通る振動の式であり、端から出発する場合は $x = A\cos\omega t$ を使う必要がある。`,
      },
    ],
    coreExplanation: r`単振動の所要時間は、**対応する等速円運動の位相角 $\Delta\theta$** から一瞬で出る。$t = 0$ で $x = +A$ にあるので $x = A\cos\theta$ とおける。

$$\cos\theta_1 = \frac{1}{2} \implies \theta_1 = \frac{\pi}{3}$$

1周 $2\pi$ が周期 $T$ に対応するため、

$$t_1 = \frac{\pi/3}{2\pi}T = \frac{T}{6}$$

（残りの $x = +\frac{A}{2} \to 0$ は $\Delta\theta = \frac{\pi}{6}$ なので $\frac{T}{12}$。足すと $\frac{T}{6} + \frac{T}{12} = \frac{T}{4}$ と一致する。）`,
    examTip: r`単振動の区間は必ず円運動の図を描く。$\frac{A}{2}$ で区切ると端側 $\frac{T}{6}$・中心側 $\frac{T}{12}$、$\frac{\sqrt{3}}{2}A$ で区切ると中心側 $\frac{T}{6}$・端側 $\frac{T}{12}$ と覚えて検算に使うと強い。`,
  },
  {
    id: "ME-27",
    field: "mech",
    unit: r`単振動`,
    difficulty: "niji",
    strategyTitle: r`ばね付き2物体の分離条件（自然長で垂直抗力 $N=0$）`,
    question: r`滑らかな水平面上で、左壁に固定したばね定数 $k$ のばねの右端に質量 $m$ の物体Aが取り付けられ、Aの右側に質量 $2m$ の物体Bが接着せずに接して置かれている。自然長から左向きに $d$ だけ押し縮めて静かに放したとき、BがAから離れる位置と離れる瞬間の速さ $v$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`右端 $x = +d$ を分離位置とし、エネルギー保存から $v = 0$ を求める`,
        isCorrect: false,
        trapReason: r`自然長を超えるとばねがAを左向きに引き戻すが、接着されていないBには負の垂直抗力を働かせられないため、右端へ行く前の自然長で分離する。`,
      },
      {
        id: "b",
        text: r`一体の $a = -\frac{k}{3m}x$ を $2ma = N$ に入れ、$N = 0$ とエネルギー保存で解く`,
        isCorrect: true,
        trapReason: r`分離する条件は内力 $N = 0$ であり、全体の加速度をBの式に代入すると $x = 0$（自然長）と決まる。その点でのエネルギー保存で速さ $v$ が求まる。`,
      },
      {
        id: "c",
        text: r`放した直後 $x = -d$ を分離位置とし、$N = kd$ のつり合いを解く`,
        isCorrect: false,
        trapReason: r`放した直後はばねがA・Bを右向きに強く押しており、$N = \frac{2}{3}kd > 0$ で密着したまま加速する。`,
      },
      {
        id: "d",
        text: r`A・Bの運動量保存則と反発係数 $e = 1$ を連立し、Bの速さ $v$ を求める`,
        isCorrect: false,
        trapReason: r`ばねが壁に固定されているため、ばね力という水平外力が常にAへ働いており、A・Bの運動量は保存しない。`,
      },
    ],
    coreExplanation: r`自然長を $x = 0$、右向きを正とする。接触している間（$N \ge 0$）の全体の運動方程式と、Bだけの運動方程式を立てる。

$$3ma = -kx \implies a = -\frac{k}{3m}x$$
$$2ma = N \implies N = -\frac{2}{3}kx$$

したがって $x \le 0$ の間は $N \ge 0$ で密着するが、**$x = 0$（自然長）で $N = 0$** となり、その先ではばねがAを左へ引くためBが等速で飛び出す。エネルギー保存より、

$$\frac{1}{2}kd^2 = \frac{1}{2}(3m)v^2 \implies v = d\sqrt{\frac{k}{3m}}$$`,
    examTip: r`2物体の分離条件は「一体時の加速度 $a$ を内力 $N$ の式に代入して $N = 0$ を解く」。自然長まで到達する振幅なら、鉛直ばねや斜面でもA・Bが離れるのはつり合い位置ではなく自然長 $x = 0$ である。`,
  },
  {
    id: "ME-28",
    field: "mech",
    unit: r`単振動`,
    difficulty: "niji",
    strategyTitle: r`動摩擦力が働くばね単振動（往路・復路の中心シフト）`,
    question: r`粗い水平面（動摩擦係数 $\mu'$）上で、ばね定数 $k$ のばねの右端につないだ質量 $m$ の物体を自然長 $x = 0$ から右向きに $x_1$（ばねの弾性力は最大静止摩擦力より大きい）だけ引いて静かに放した。物体が左向きに進んで最初に停止する位置 $x_2$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`動摩擦力を左向きに $ma = -kx - \mu' mg$ と立て、中心 $-\frac{\mu' mg}{k}$ で折り返しを調べる`,
        isCorrect: false,
        trapReason: r`物体は左向き（$v < 0$）に進むため、動摩擦力は運動を妨げる右向き（$+\mu' mg$）に働く。符号が逆になっている。`,
      },
      {
        id: "b",
        text: r`中心を自然長 $x = 0$ とし、角振動数が $\omega = \sqrt{\frac{k - \mu' mg}{m}}$ に減る式を立てる`,
        isCorrect: false,
        trapReason: r`一定の動摩擦力は次元が異なる $k$ の値を変えず、角振動数 $\omega = \sqrt{k/m}$ を保ったまま振動中心だけをずらす。`,
      },
      {
        id: "c",
        text: r`動摩擦力を右向きに加え $ma = -k(x - x_f)$（$x_f = \mu' mg/k$）を解く`,
        isCorrect: true,
        trapReason: r`速度と逆向き（右向き）の動摩擦力 $+\mu' mg$ を入れると標準形になり、中心 $x_f$ を軸とした折り返し $x_2 = 2x_f - x_1$ がそのまま求まる。`,
      },
      {
        id: "d",
        text: r`動摩擦力が復元力と同向きに働く条件で、反対側の $-x_1$ を停止位置と決める`,
        isCorrect: false,
        trapReason: r`摩擦熱で力学的エネルギーが減るため左端の変位は $|x_2| < x_1$ となる。また、動摩擦力は常に速度と逆向きであり復元力と同じ向きとは限らない。`,
      },
    ],
    coreExplanation: r`物体が左向き（負の向き）に進む間、動摩擦力は**右向き（正の向き）**に一定の大きさ $\mu' mg$ で働く。$x_f = \frac{\mu' mg}{k}$ と置くと運動方程式は、

$$ma = -kx + \mu' mg = -k(x - x_f)$$

すなわち **中心 $x_f$、角振動数 $\omega = \sqrt{\frac{k}{m}}$** の単振動の半分である。振幅は $A_1 = x_1 - x_f$ なので、左端（折り返し位置）は中心から反対側へ $A_1$ だけ行った点になる。

$$x_2 = x_f - (x_1 - x_f) = 2x_f - x_1$$

（同じ結果は次のエネルギー収支からも得られる。）

$$\frac{1}{2}kx_1^2 - \frac{1}{2}kx_2^2 = \mu' mg(x_1 - x_2)$$`,
    examTip: r`摩擦ありの単振動は「進む向きが変わるたびに中心が $\pm x_f$ に切り替わる」。半周期の所要時間は変わらず $\pi\sqrt{\frac{m}{k}}$、最大速さはその向きの中心を通るときに出る。`,
  },
  {
    id: "ME-29",
    field: "mech",
    unit: r`単振動`,
    difficulty: "niji",
    strategyTitle: r`液体中で浮力を受ける物体の単振動`,
    question: r`十分に広い水槽に入った密度 $\rho$ の液体に、断面積 $S$、高さ $H$、質量 $m$ の直方体が直立して浮かんでいる。つり合い位置から鉛直下向きにわずかに押し込んで静かに放した（上端が水面下に沈まず、下端も常に液体中にある）。この単振動の周期 $T$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`浮力増分から $ma = -\rho Sgx$ を立て、復元係数 $K = \rho Sg$ で周期を出す`,
        isCorrect: true,
        trapReason: r`つり合い分の重力と浮力が相殺するため、液面下体積増分 $Sx$ による浮力増分 $-\rho Sgx$ が復元力となり、周期 $T = 2\pi\sqrt{m/(\rho Sg)}$ が得られる。`,
      },
      {
        id: "b",
        text: r`直方体の密度 $\rho_0 = \frac{m}{SH}$ で $ma = -\rho_0 Sgx$ を立て、周期を出す`,
        isCorrect: false,
        trapReason: r`浮力は物体が押しのけた「液体」の重さに等しいため、復元力係数に現れる密度は直方体ではなく液体の密度 $\rho$ である。`,
      },
      {
        id: "c",
        text: r`つり合い時の浮力 $F_0 = \rho Sh_0 g$ を一定力とし、重力との合力で運動を解く`,
        isCorrect: false,
        trapReason: r`物体が上下すると液面下の体積が $S(h_0 + x)$ へと変化するため、浮力は一定ではなく $x$ に比例した復元力成分 $-\rho S g x$ を持つ。`,
      },
      {
        id: "d",
        text: r`全体の浮力 $\rho SHg$ を復元係数に用い、$T = 2\pi\sqrt{\frac{m}{\rho SHg}}$ を求める`,
        isCorrect: false,
        trapReason: r`$\rho S H g$ は力の次元であり、復元係数（単位長さあたりの力）ではない。また高さ $H$ を掛けてしまうと次元が合わなくなる。`,
      },
    ],
    coreExplanation: r`つり合い時の喫水（水面下の深さ）を $h_0$ とすると $mg = \rho S h_0 g$。つり合い位置から下向きに $x$ だけ動いたとき、重力と浮力の合力は次のようになる。

$$ma = mg - \rho S(h_0 + x)g = -\rho S g x$$

これはばね定数相当が **$K = \rho S g$** の単振動の式である。したがって角振動数と周期は、

$$\omega = \sqrt{\frac{\rho S g}{m}}, \qquad T = 2\pi\sqrt{\frac{m}{\rho S g}}$$`,
    examTip: r`浮力単振動は「増えた水面下体積 $S x$ × $\rho g$」がそのまま復元力 $Kx$。液体が十分に広い水槽で液面高さの変化を考えなくてよい前提も確認しよう。`,
  },
  {
    id: "ME-30",
    field: "mech",
    unit: r`単振動`,
    difficulty: "kyotsu",
    strategyTitle: r`途中に釘がある単振り子の周期（前半・後半の半周期分離）`,
    question: r`長さ $L$ の軽い糸におもりをつるした単振り子があり、支点の鉛直下 $d = \frac{3}{4}L$ の位置に釘が打たれている。振れ角が十分に小さい範囲の左側で静かに放したところ、糸は鉛直線を越えた側で釘に引っかかり、長さ $L - d$ で振り上がった（釘側でも振れ角は十分小さい）。この運動の1周期 $T$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`長さの平均 $L_{\text{avg}} = \frac{2L - d}{2}$ を入れ、$T = 2\pi\sqrt{L_{\text{avg}}/g}$ とする`,
        isCorrect: false,
        trapReason: r`単振り子の周期は長さの平方根 $\sqrt{l}$ に比例する非線形な関数であるため、長さの平均値を入れても正しい周期にはならない。`,
      },
      {
        id: "b",
        text: r`左右の1周期をそのまま足し、$T = 2\pi(\sqrt{L/g} + \sqrt{(L - d)/g})$ とする`,
        isCorrect: false,
        trapReason: r`1往復のうちそれぞれの長さで動くのは半分ずつなので、各長さに掛ける係数は $2\pi$（1周期）ではなく $\pi$（半周期）である。`,
      },
      {
        id: "c",
        text: r`釘との接触で張力が仕事をするため、エネルギー保存は成り立たないと扱う`,
        isCorrect: false,
        trapReason: r`釘に接している点（瞬間中心）の速度は $0$ であり、糸の張力は常におもりの速度に垂直なので仕事をせず、力学的エネルギーは保存する。`,
      },
      {
        id: "d",
        text: r`左右の半周期をそれぞれ足し、$T = \pi(\sqrt{L/g} + \sqrt{(L - d)/g})$ とする`,
        isCorrect: true,
        trapReason: r`釘の張力は仕事 $0$ で速さが連続し、両側とも振れ角が十分小さいため、各長さの半周期をそのまま足し合わせて1周期にできる。`,
      },
    ],
    coreExplanation: r`釘による張力は速度と垂直なので仕事 $0$ であり、おもりの速さは連続的に保たれる。左右どちらも振れ角が十分小さいため、**左側と右側でそれぞれ単振り子の半周期**を足し合わせれば1周期になる。

$$T = \frac{1}{2}\left(2\pi\sqrt{\frac{L}{g}}\right) + \frac{1}{2}\left(2\pi\sqrt{\frac{L - d}{g}}\right)$$

$d = \frac{3}{4}L$ より $L - d = \frac{L}{4}$ なので、

$$T = \pi\sqrt{\frac{L}{g}} + \frac{\pi}{2}\sqrt{\frac{L}{g}} = \frac{3}{2}\pi\sqrt{\frac{L}{g}}$$`,
    examTip: r`釘あり振り子の周期は「半周期＋半周期」。また、両側の振れ角が十分小さいという微小振動近似が必須条件であることも意識しておこう。`,
  },
  {
    id: "ME-31",
    field: "mech",
    unit: r`万有引力`,
    difficulty: "kyotsu",
    strategyTitle: r`円軌道衛星の速さ・周期・エネルギーと $GM=gR^2$ 置換`,
    question: r`半径 $R$、地表での重力加速度の大きさ $g$ の地球のまわりを、質量 $m$ の人工衛星が地球中心からの距離 $r$ の円軌道を描いて回っている。衛星の速さ $v$ と周期 $T$ を $g, R, r$ を用いて表したい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`衛星にも地表の重力 $mg$ が働く式 $m\frac{v^2}{r} = mg$ を解き、$v = \sqrt{gr}$ とする`,
        isCorrect: false,
        trapReason: r`万有引力は距離の2乗に反比例して弱まるため、高度がある軌道上の衛星に働く力は $mg$ ではなく $mg\frac{R^2}{r^2}$ である。`,
      },
      {
        id: "b",
        text: r`万有引力＝向心力 $m\frac{v^2}{r} = G\frac{Mm}{r^2}$ を立て、$GM = gR^2$ で $GM$ を消去する`,
        isCorrect: true,
        trapReason: r`軌道半径 $r$ での向心力が万有引力であることから $v$ が定まり、地表の $GM = gR^2$ を代入すると指定の変数 $g, R, r$ で表せる。`,
      },
      {
        id: "c",
        text: r`地表の半径 $R$ を円軌道の式に使い、$m\frac{v^2}{R} = G\frac{Mm}{R^2}$ から $v = \sqrt{gR}$ とする`,
        isCorrect: false,
        trapReason: r`軌道半径は地表の $R$ ではなく地球中心からの距離 $r$ である。$\sqrt{gR}$ は地表すれすれの第一宇宙速度であり、高度のある軌道では速さが異なる。`,
      },
      {
        id: "d",
        text: r`力学的エネルギー $E = 0$ の式 $\frac{1}{2}mv^2 = G\frac{Mm}{r}$ から $v$ を求める`,
        isCorrect: false,
        trapReason: r`$E = 0$ は無限遠へ脱出する放物軌道の条件（第二宇宙速度）であり、束縛された円軌道では全エネルギー $E = -\frac{GMm}{2r} < 0$ となる。`,
      },
    ],
    coreExplanation: r`円軌道運動の出発点は**万有引力＝向心力**、そして地表の重力加速度への書き換えは **$GM = gR^2$** である。

$$m\frac{v^2}{r} = G\frac{Mm}{r^2} \implies v = \sqrt{\frac{GM}{r}} = R\sqrt{\frac{g}{r}}$$

周期は $T = \frac{2\pi r}{v}$ より、

$$T = \frac{2\pi r}{R}\sqrt{\frac{r}{g}}$$

となり、$T^2 \propto r^3$（ケプラー第3法則）もそのまま導ける。`,
    examTip: r`万有引力の問題文に $g$ と $R$ が与えられたら、まず欄外に $GM = gR^2$ とメモしておくと、後半の置換で迷わない。`,
  },
  {
    id: "ME-32",
    field: "mech",
    unit: r`万有引力`,
    difficulty: "niji",
    strategyTitle: r`楕円軌道の近日点・遠日点（面積速度保存＋エネルギー保存）`,
    question: r`半径 $R$、地表重力加速度 $g$ の地球のまわりを、質量 $m$ の人工衛星が近地点距離 $r_1 = R$、遠地点距離 $r_2 = 3R$ の楕円軌道を描いて回っている。近地点での速さ $v_1$ と遠地点での速さ $v_2$ を求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`近地点の円運動方程式 $m\frac{v_1^2}{r_1} = G\frac{Mm}{r_1^2}$ を立て、$v_2 = v_1$ を解く`,
        isCorrect: false,
        trapReason: r`楕円軌道の近地点での曲率半径は $r_1$ と一致せず、また遠地点では速さが遅くなるため $v_2 = v_1$ も成り立たない。`,
      },
      {
        id: "b",
        text: r`一様重力で $mg(r_2 - r_1) = \frac{1}{2}m(v_1^2 - v_2^2)$ を立て、$v_1, v_2$ を解く`,
        isCorrect: false,
        trapReason: r`地球中心から $R$〜$3R$ の範囲では重力加速度が大きく変化するため一様な $mg\Delta h$ は使えず、さらに未知数 $v_1, v_2$ に対し式が1本足りない。`,
      },
      {
        id: "c",
        text: r`運動量保存 $mv_1 = mv_2$ を立て、ケプラー第3法則と連立して解く`,
        isCorrect: false,
        trapReason: r`万有引力が常に作用しているため運動量は保存しない。保存するのは中心力に対する面積速度（角運動量）であり、ケプラー第3法則は周期を求める式である。`,
      },
      {
        id: "d",
        text: r`面積速度保存 $r_1 v_1 = r_2 v_2$ と力学的エネルギー保存を連立して解く`,
        isCorrect: true,
        trapReason: r`近地点・遠地点では位置と速度が直交するため面積速度保存が $r_1 v_1 = r_2 v_2$ と簡単になる。エネルギー保存と連立すれば2未知数 $v_1, v_2$ が求まる。`,
      },
    ],
    coreExplanation: r`近地点・遠地点では**位置ベクトルと速度ベクトルが直交する**ため、面積速度保存は単純に $r_1 v_1 = r_2 v_2$ となる。これと万有引力を含めた力学的エネルギー保存を連立する。

$$R v_1 = 3R v_2 \implies v_2 = \frac{1}{3}v_1$$
$$\frac{1}{2}mv_1^2 - G\frac{Mm}{R} = \frac{1}{2}mv_2^2 - G\frac{Mm}{3R}$$

$GM = gR^2$ と $v_2 = \frac{1}{3}v_1$ を代入すると $\frac{4}{9}v_1^2 = \frac{2}{3}gR$ より、

$$v_1 = \sqrt{\frac{3}{2}gR}, \qquad v_2 = \sqrt{\frac{gR}{6}}$$`,
    examTip: r`楕円軌道の2未知数 $v_1, v_2$ は「面積速度保存＋エネルギー保存」の2本セットで必ず解ける。近地点で円運動方程式 $mv_1^2/r_1 = GMm/r_1^2$ を立てないこと。`,
  },
  {
    id: "ME-33",
    field: "mech",
    unit: r`万有引力`,
    difficulty: "kyotsu",
    strategyTitle: r`第一・第二宇宙速度（無限遠脱出条件 $E=0$）`,
    question: r`地球表面（半径 $R$、質量 $M$、重力加速度の大きさ $g$）から物体を打ち上げて、地球の万有引力を振り切って無限遠まで脱出させるための最小の初速（第二宇宙速度）$v_2$ を求めたい（空気抵抗は考えない）。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`地表すれすれの円運動方程式 $m\frac{v_2^2}{R} = G\frac{Mm}{R^2}$ を立てて $v_2$ を解く`,
        isCorrect: false,
        trapReason: r`これが与えるのは第一宇宙速度 $v_1 = \sqrt{gR}$ であり、地表周回の円軌道にとどまる速さであって無限遠へは脱出できない。`,
      },
      {
        id: "b",
        text: r`一様重力 $g$ の式 $\frac{1}{2}mv_2^2 = mgH$（$H \to \infty$）を立てて $v_2$ を解く`,
        isCorrect: false,
        trapReason: r`万有引力は距離とともに $1/r^2$ で弱まるため $mgH$ は使えない。一様重力とみなすと有限の脱出速度が存在しなくなる。`,
      },
      {
        id: "c",
        text: r`無限遠で $E = 0$ になる条件 $\frac{1}{2}mv_2^2 - G\frac{Mm}{R} = 0$ を立てて解く`,
        isCorrect: true,
        trapReason: r`無限遠基準で $U_\infty = 0$ なので、$v_\infty = 0$ で到達できる脱出限界は全エネルギー $E = 0$ となる。$GM = gR^2$ と組にして $v_2 = \sqrt{2gR}$ が出る。`,
      },
      {
        id: "d",
        text: r`無限遠の運動エネルギーを $+\frac{GMm}{2R}$ とし、$K_0 - G\frac{Mm}{R} = +G\frac{Mm}{2R}$ を解く`,
        isCorrect: false,
        trapReason: r`無限遠へぎりぎり脱出する最小の初速では $v_\infty = 0$（$K_\infty = 0$）でよいため、右辺に $+G\frac{Mm}{2R}$ を置くと $v_2 = \sqrt{3gR}$ と過大になる。`,
      },
    ],
    coreExplanation: r`無限遠を位置エネルギーの基準（$U_\infty = 0$）にとると、無限遠にぎりぎり到達（$v_\infty = 0$）する脱出限界は**力学的エネルギー $E = 0$** である。

$$\frac{1}{2}mv_2^2 - G\frac{Mm}{R} = 0$$

$GM = gR^2$ を用いて整理すると、

$$v_2 = \sqrt{\frac{2GM}{R}} = \sqrt{2gR} = \sqrt{2}\,v_1$$

（$v_1 = \sqrt{gR}$ は第一宇宙速度。）`,
    examTip: r`宇宙速度は2つをセットで区別する。「第一 $v_1 = \sqrt{gR}$：円運動方程式」「第二 $v_2 = \sqrt{2gR}$：無限遠で $E = 0$」。比 $v_2/v_1 = \sqrt{2}$ はどの天体・軌道半径でも成立する。`,
  },
  {
    id: "ME-34",
    field: "mech",
    unit: r`運動量と力積`,
    difficulty: "niji",
    strategyTitle: r`2次元衝突・反射における力積のベクトル差 $\Delta \vec{v}$`,
    question: r`質量 $m = 0.20\text{ kg}$ のボールが東向きに速さ $v = 10\text{ m/s}$ で飛んできたところをバットで打ち返したところ、速さは同じ $v = 10\text{ m/s}$ のまま北向きに飛んでいった。ボールが受けた力積 $\vec{I}$ の大きさと向きを求めたい。初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`東 $+x$・北 $+y$ で $\vec{I} = m(\vec{v}' - \vec{v})$ を成分計算し、大きさと向きを求める`,
        isCorrect: true,
        trapReason: r`2次元の力積は運動量のベクトル差である。直交成分に分解して $\vec{v}' - \vec{v}$ を計算すれば、大きさ $2.0\sqrt{2}\text{ N}\cdot\text{s}$ と北西向きが正確に求まる。`,
      },
      {
        id: "b",
        text: r`前後の速さが等しいため $I = m(|\vec{v}'| - |\vec{v}|) = 0$ と計算する`,
        isCorrect: false,
        trapReason: r`力積と運動量はベクトル量であり、速さが同じでも向きが $90^\circ$ 変われば速度ベクトルは大きく変化するため力積は $0$ にならない。`,
      },
      {
        id: "c",
        text: r`前後の速さの和を用い、$I = m(|\vec{v}'| + |\vec{v}|) = 4.0\text{ N}\cdot\text{s}$ と計算する`,
        isCorrect: false,
        trapReason: r`力積は速さのスカラー和ではなく運動量のベクトル差 $\vec{I} = m(\vec{v}' - \vec{v})$ で求める必要がある。直交する向きを足し合わせた $4.0\text{ N}\cdot\text{s}$ は真値 $2.0\sqrt{2}\text{ N}\cdot\text{s}$ より過大である。`,
      },
      {
        id: "d",
        text: r`運動エネルギー変化 $\Delta K$ を用い、$I = \frac{\Delta K}{v}$ で大きさを計算する`,
        isCorrect: false,
        trapReason: r`$\Delta K$ はスカラー量であり向きの変化を反映しないため、速さが同じ本問では $0$ になり力積の算出には使えない。`,
      },
    ],
    coreExplanation: r`2次元の力積は必ず**ベクトル差 $\vec{I} = m(\vec{v}' - \vec{v})$** として求める。東向きを $+x$、北向きを $+y$ とすると、$\vec{v} = (10, 0)$、$\vec{v}' = (0, 10)$ なので、

$$\vec{I} = 0.20\bigl((0, 10) - (10, 0)\bigr) = (-2.0,\ 2.0)\text{ N}\cdot\text{s}$$

したがって力積の大きさは、

$$|\vec{I}| = \sqrt{(-2.0)^2 + 2.0^2} = 2.0\sqrt{2}\text{ N}\cdot\text{s}$$

向きは**北西向き**（西から北へ $45^\circ$）。`,
    examTip: r`力積の矢印は「始点をそろえて、前の矢先から後の矢先へ引く」。東向きから北向きに変わるなら、力積は「西へ止めつつ北へ押し出す＝北西」と作図でも検算する。`,
  },
];

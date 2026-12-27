import type { Problem } from "@/types/physics";

const r = String.raw;

export const MECH_A_PROBLEMS: Problem[] = [
  {
    id: "ME-01",
    field: "mech",
    unit: "運動の記述",
    difficulty: "kyotsu",
    strategyTitle: r`$v$-$t$ グラフの傾きと符号付き面積を読む`,
    question: r`直線上を動く物体の速度 $v$［$\text{m/s}$］が、$t=0$ で $v=0$ から直線的に増加して $t=2.0\text{ s}$ で $6.0\text{ m/s}$ となり、$t=5.0\text{ s}$ まで等速を保った後、直線的に減少して $t=7.0\text{ s}$ で $0$、さらに同じ傾きで $t=9.0\text{ s}$ に $-6.0\text{ m/s}$ に達した。
$t=5.0\sim 9.0\text{ s}$ の加速度 $a$ と、$t=0\sim 9.0\text{ s}$ の変位 $\Delta x$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`全区間の平均速度を $\bar{v}=\dfrac{v(0)+v(9.0)}{2}$ で計算し、時間 $9.0\text{ s}$ を掛けて $\Delta x$ を求める`,
        isCorrect: false,
        trapReason: r`$\bar{v}=\frac{v_0+v}{2}$ は等加速度運動のみ成立する公式。途中から傾きが変わる折れ線には適用できない。`,
      },
      {
        id: "b",
        text: r`$t=0\sim 7.0\text{ s}$ の面積と $t=7.0\sim 9.0\text{ s}$ の面積の絶対値を足し合わせて $\Delta x$ とする`,
        isCorrect: false,
        trapReason: r`面積の絶対値の和で求まるのは総移動距離（道のり）$36\text{ m}$ であり、符号付きの変位 $\Delta x = +24\text{ m}$ とは異なる。`,
      },
      {
        id: "c",
        text: r`$t=5.0\sim 9.0\text{ s}$ の直線の傾きを $a$ とし、横軸より上の面積から下の面積の大きさを引いて $\Delta x$ を求める`,
        isCorrect: true,
        trapReason: r`$v$-$t$ グラフでは傾きが加速度 $a$、横軸との間の符号付き面積が変位 $\Delta x$ を直接表すため、区間ごとの傾きと面積から正確に読める。`,
      },
      {
        id: "d",
        text: r`$t=5.0\sim 9.0\text{ s}$ の面積を $a$、各区間の直線の傾きの合計を $\Delta x$ として算出する`,
        isCorrect: false,
        trapReason: r`微分と積分の対応が逆である。$a=\frac{\Delta v}{\Delta t}$ が傾き、$\Delta x=\int v\,dt$ が面積に対応する。`,
      },
    ],
    coreExplanation: r`$v$-$t$ グラフの基本対応は **傾き $=$ 加速度 $a$、符号付き面積 $=$ 変位 $\Delta x$** である。
- $t=5.0\sim 9.0\text{ s}$ の加速度：
$$a = \dfrac{-6.0 - 6.0}{9.0 - 5.0} = -3.0\text{ m/s}^2$$
- $t=0\sim 7.0\text{ s}$ の面積（台形、正の向きに進む）：
$$S_+ = \dfrac{1}{2}(3.0 + 7.0)\times 6.0 = 30\text{ m}$$
- $t=7.0\sim 9.0\text{ s}$ の面積（三角形、負の向きに戻る）：
$$S_- = \dfrac{1}{2}\times 2.0\times 6.0 = 6.0\text{ m}$$
したがって変位は **$\Delta x = 30 - 6.0 = +24\text{ m}$** となる（道のりなら $30+6.0=36\text{ m}$）。`,
    examTip: r`問われているのが「変位」か「道のり（移動距離）」かを最初に丸で囲む。$v$ の符号が変わる時刻が折り返し点だとグラフ上で即座にわかる。`,
  },
  {
    id: "ME-02",
    field: "mech",
    unit: "落体の運動",
    difficulty: "kyotsu",
    strategyTitle: r`水平は等速・鉛直は等加速度の2軸独立分解`,
    question: r`水平な地面から初速 $v_0 = 25\text{ m/s}$、仰角 $\theta$（$\sin\theta=\frac{4}{5},\ \cos\theta=\frac{3}{5}$）で小球を投射したところ、水平距離 $L = 45\text{ m}$ 先の壁の上端をちょうど通過した。重力加速度の大きさを $g = 10\text{ m/s}^2$、空気抵抗はないものとして、壁の上端の高さ $h$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`投射点から壁上端への斜め距離 $\sqrt{L^2+h^2}$ に沿って加速度 $-g$ の等加速度直線運動の式を立てる`,
        isCorrect: false,
        trapReason: r`重力加速度は鉛直下向きのみであり、斜め直線方向に対して平行ではない。直線運動の公式を斜め距離に直接は使えない。`,
      },
      {
        id: "b",
        text: r`水平方向は等速 $L = v_0 t\cos\theta$、鉛直方向は $h = v_0 t\sin\theta - \frac{1}{2}gt^2$ と分けて時刻 $t$ でつなぐ`,
        isCorrect: true,
        trapReason: r`互いに直交する水平・鉛直軸に分けると、水平は加速度 $0$、鉛直は $-g$ と独立に解け、共通の時刻 $t$ から $h$ が直ちに決まる。`,
      },
      {
        id: "c",
        text: r`水平方向にも重力成分を減速側に入れて $L = v_0 t\cos\theta - \frac{1}{2}gt^2\cos\theta$ と立て、$t$ を求める`,
        isCorrect: false,
        trapReason: r`水平軸は鉛直軸に直交するため重力加速度の水平成分は $0$ である。$g\cos\theta$ が入るのは斜面座標など傾けた軸を選んだときのみ。`,
      },
      {
        id: "d",
        text: r`壁の上端で鉛直速度が $0$ になるものとして、$t = \dfrac{v_0\sin\theta}{g}$ から通過時刻 $t$ を求める`,
        isCorrect: false,
        trapReason: r`初速の鉛直成分 $20\text{ m/s}$ より最高点時刻は $2.0\text{ s}$（$x=30\text{ m}$）であり、$L=45\text{ m}$ の壁は下降中に通過するため鉛直速度は $0$ でない。`,
      },
    ],
    coreExplanation: r`重力は鉛直下向きのみなので、**水平と鉛直に独立分解して時刻 $t$ を共有する**。
初速の各成分は $v_{0x} = 25\times\frac{3}{5} = 15\text{ m/s}$、$v_{0y} = 25\times\frac{4}{5} = 20\text{ m/s}$。
- 水平方向（等速）：
$$45 = 15 t \implies t = 3.0\text{ s}$$
- 鉛直方向（等加速度）：
$$h = 20\times 3.0 - \dfrac{1}{2}\times 10\times 3.0^2 = 60 - 45 = 15\text{ m}$$
壁の上端の高さは **$h = 15\text{ m}$**。通過時は $t=3.0\text{ s}>2.0\text{ s}$ なので下降局面であることも確認できる。`,
    examTip: r`斜方投射で「最高点」と明記されていない限り $v_y=0$ は使えない。まず $x$ の式で $t$ を抜き出し、$y$ の式へ代入する流れを徹底しよう。`,
  },
  {
    id: "ME-03",
    field: "mech",
    unit: "落体の運動",
    difficulty: "niji",
    strategyTitle: r`斜面に沿う・垂直な座標軸への回転と $Y=0$`,
    question: r`水平面となす角 $30^\circ$ の滑らかな斜面の下端 $\text{O}$ から、斜面となす角 $30^\circ$（水平から $60^\circ$）の向きに初速 $v_0$ で小球を投げた。小球が再び斜面上の点 $\text{P}$ に着地するまでの距離 $\text{OP}=L$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`斜面に平行な $X$ 軸・垂直な $Y$ 軸をとるが、$X$ 方向は等速 $X = v_0 t\cos 30^\circ$、$Y$ 方向の加速度を $-g\cos 30^\circ$ と置く`,
        isCorrect: false,
        trapReason: r`重力加速度 $g$ を斜面座標へ分解すると、平行成分 $-g\sin 30^\circ$ も必ず生じる。$X$ 方向を等速直線運動とは置けない。`,
      },
      {
        id: "b",
        text: r`斜面に垂直な $Y$ 軸の加速度を $-g$ として、着地時刻を $t = \dfrac{2v_0\sin 30^\circ}{g}$ と置く`,
        isCorrect: false,
        trapReason: r`水平な地面とは異なり、斜面に垂直な方向の加速度成分は $g$ ではなく $g\cos 30^\circ$ である。`,
      },
      {
        id: "c",
        text: r`着地位置 $\text{P}$ では斜面に垂直な速度が $0$ になるとして、$v_Y(t)=0$ から着地時刻 $t$ を求める`,
        isCorrect: false,
        trapReason: r`$v_Y=0$ は斜面からの距離が最大になる時刻（飛行時間の半分）であり、斜面へ着地する条件は変位 $Y=0$ である。`,
      },
      {
        id: "d",
        text: r`斜面に平行な $X$ 軸・垂直な $Y$ 軸で重力を $(-g\sin 30^\circ,\ -g\cos 30^\circ)$ に分解し、$Y=0$ から時刻 $t$ を求める`,
        isCorrect: true,
        trapReason: r`着地境界が直線 $Y=0$ になるよう座標軸を傾けると、着地条件が1次方程式に帰着し、水平・垂直軸の連立よりも見通しよく解ける。`,
      },
    ],
    coreExplanation: r`斜面上向きを $X$ 軸、斜面に垂直上向きを $Y$ 軸とすると、
- 初速：$(v_0\cos 30^\circ,\ v_0\sin 30^\circ)$
- 加速度：$(-g\sin 30^\circ,\ -g\cos 30^\circ)$
着地条件 $Y=0$（$t>0$）より、
$$v_0 t\sin 30^\circ - \dfrac{1}{2}(g\cos 30^\circ)t^2 = 0 \implies t = \dfrac{2v_0\sin 30^\circ}{g\cos 30^\circ} = \dfrac{2v_0}{\sqrt{3}g}$$
これを $X$ の式に代入すると、
$$L = v_0 t\cos 30^\circ - \dfrac{1}{2}(g\sin 30^\circ)t^2 = \dfrac{v_0^2}{g} - \dfrac{v_0^2}{3g} = \dfrac{2v_0^2}{3g}$$
と **$L = \dfrac{2v_0^2}{3g}$** が得られる。`,
    examTip: r`軸を回転させたら「初速の2成分」だけでなく「重力加速度の2成分（$g\sin\theta$ と $g\cos\theta$）」も忘れずに両方書く習慣をつけよう。`,
  },
  {
    id: "ME-04",
    field: "mech",
    unit: "落体の運動",
    difficulty: "kyotsu",
    strategyTitle: r`相対加速度 $0$ を使うモンキーハンティング`,
    question: r`原点 $\text{O}$ から水平距離 $L$、高さ $h$ の位置にある目標物に向け、小球を初速 $\vec{v}_0$ で発射するのと同時に、目標物が初速度 $0$ で自由落下を始めた。両者が空中で衝突するための条件を調べる最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`目標物から見た小球の相対加速度が $\vec{0}$ となることから、目標物を基準にした等速直線運動として扱う`,
        isCorrect: true,
        trapReason: r`両物体とも同じ重力加速度 $(0,-g)$ を受けるため、相対加速度が相殺されて $0$ になり、初期の照準方向へそのまま直進する問題に帰着する。`,
      },
      {
        id: "b",
        text: r`目標物から見た小球の相対加速度を鉛直下向き $2g$ と置いて、等加速度直線運動の衝突条件を立てる`,
        isCorrect: false,
        trapReason: r`相対加速度はベクトル差 $\vec{a}_{\text{球}}-\vec{a}_{\text{目標}}=(0,-g)-(0,-g)=\vec{0}$ であり、足して $2g$ にはならない。`,
      },
      {
        id: "c",
        text: r`小球と目標物を合わせた系に運動量保存則を立て、衝突するまでの時刻 $t$ を求める`,
        isCorrect: false,
        trapReason: r`飛行中はどちらにも鉛直下向きに重力が外力として働き続けるため、運動量は保存しない。`,
      },
      {
        id: "d",
        text: r`小球は重力の影響を受けない等速直線運動、目標物のみが自由落下すると置いて $y$ 座標を等置する`,
        isCorrect: false,
        trapReason: r`地上基準では小球にも重力 $-\frac{1}{2}gt^2$ が働く。重力の項が消えるのは相対座標系で差をとった場合だけである。`,
      },
    ],
    coreExplanation: r`地上から見た2物体の加速度はどちらも $\vec{a}=(0,-g)$。したがって目標物に対する小球の相対加速度は
$$\vec{a}_{\text{rel}} = (0,-g) - (0,-g) = \vec{0}$$
目標物の初速度が $\vec{0}$ なので、目標物から見た小球は **初速 $\vec{v}_0$ の等速直線運動** をする。
よって衝突条件は次の2つである。
1. 照準が目標物の初期位置 $(L, h)$ に向いている（$\tan\theta = \dfrac{h}{L}$）。
2. 目標物が地面（$y=0$）に落ちる時刻 $t_0=\sqrt{\dfrac{2h}{g}}$ より前に到達する（$t=\dfrac{\sqrt{L^2+h^2}}{v_0} < \sqrt{\dfrac{2h}{g}}$）。`,
    examTip: r`「同時に落下開始」を見たら相対加速度 $0$ を即座に思い浮かべよう。さらに「地面より上で当たるか」という $v_0$ の下限チェックも共通テストの定番である。`,
  },
  {
    id: "ME-05",
    field: "mech",
    unit: "力のつり合い",
    difficulty: "kyotsu",
    strategyTitle: r`静止摩擦力はまず未知数 $f$ としてつり合いで解く`,
    question: r`粗い水平床（静止摩擦係数 $\mu = 0.50$、動摩擦係数 $\mu' = 0.40$）上に静止している質量 $m = 4.0\text{ kg}$ の物体に、水平右向きに大きさ $F = 12\text{ N}$ の力を加えた。重力加速度の大きさを $g = 9.8\text{ m/s}^2$ とするとき、物体に働く摩擦力の大きさを求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`静止摩擦力の式に値を代入して、$f = \mu mg$ を物体に働く摩擦力とする`,
        isCorrect: false,
        trapReason: r`$f=\mu N$ は動き出す直前の最大値（最大静止摩擦力）でのみ成り立つ。静止中に $f=19.6\text{ N}$ が働くと左向きに加速してしまう。`,
      },
      {
        id: "b",
        text: r`右向きの力が働いているため動いているとみなして、動摩擦力 $f = \mu' mg$ とする`,
        isCorrect: false,
        trapReason: r`外力 $12\text{ N}$ は最大静止摩擦力 $19.6\text{ N}$ より小さいため物体は滑り出さず、動摩擦力は働かない。`,
      },
      {
        id: "c",
        text: r`静止していると仮定して未知数 $f$ で力のつり合いを立て、最大静止摩擦力 $\mu N$ 以下かを判定する`,
        isCorrect: true,
        trapReason: r`静止摩擦力は外力に応じて $0\le f\le \mu N$ の値をとる受動的な力なので、まず未知数 $f$ としてつり合い式から求め、その後で上限判定を行う。`,
      },
      {
        id: "d",
        text: r`水平力 $F$ と重力 $mg$ の合成力 $\sqrt{F^2+(mg)^2}$ に $\mu$ を掛けた値を摩擦力とする`,
        isCorrect: false,
        trapReason: r`摩擦力の限界を決めるのは面に垂直な抗力 $N$ であり、水平外力 $F$ を含めた合力ではない。`,
      },
    ],
    coreExplanation: r`静止摩擦力はつり合いを満たす大きさに自動調整される未知数 $f$ である。
1. 鉛直方向のつり合いより垂直抗力：$N = mg = 4.0\times 9.8 = 39.2\text{ N}$
2. 最大静止摩擦力：$f_{\max} = \mu N = 0.50\times 39.2 = 19.6\text{ N}$
3. 静止と仮定した水平方向のつり合い：$f = F = 12\text{ N}$
**$f = 12\text{ N} \le 19.6\text{ N}$** を満たすため物体は静止したままであり、働く静止摩擦力は **$f = 12\text{ N}$**（左向き）である。`,
    examTip: r`静止摩擦力の問題では「$f=\mu N$」を先に書かない。必ず ①未知数 $f$ でつり合い → ②$f \le \mu N$ チェック の2段階を徹底する。`,
  },
  {
    id: "ME-06",
    field: "mech",
    unit: "運動方程式",
    difficulty: "kyotsu",
    strategyTitle: r`2物体連結・接触は「一体で $a$ → 分離で内力」`,
    question: r`滑らかな水平面上に、質量 $m_A = 2.0\text{ kg}$ の物体Aと質量 $m_B = 3.0\text{ kg}$ の物体Bを接触させて並べ、Aの左面から水平右向きに大きさ $F = 20\text{ N}$ の力を加えて押した。AとBが互いに押し合う力の大きさ $R$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`外力 $F$ がそのままBへ伝わるとして、$R = F = 20\text{ N}$ と置く`,
        isCorrect: false,
        trapReason: r`もし $R=20\text{ N}$ ならAに働く合力は $F-R=0$ となり、Aが加速できなくなってしまう。`,
      },
      {
        id: "b",
        text: r`A・Bを一体とみて $a$ を出し、B単体の式 $R = m_B a$ で内力を求める`,
        isCorrect: true,
        trapReason: r`全体を一つの系とみれば作用・反作用の内力 $R$ が消えて加速度 $a$ が1式で求まり、続いて分離図をとれば $R$ が直ちに確定する。`,
      },
      {
        id: "c",
        text: r`Aの質量配分とみて $R = \dfrac{m_A}{m_A+m_B}F = 8.0\text{ N}$ と計算する`,
        isCorrect: false,
        trapReason: r`$\frac{m_A}{m_A+m_B}F = 8.0\text{ N}$ はAに働く合力 $F-R$ であり、AがBを押す力 $R$ は $\frac{m_B}{m_A+m_B}F = 12\text{ N}$ である。`,
      },
      {
        id: "d",
        text: r`押し合う力 $R$ は反作用と相殺するので、A単体の運動方程式を $m_A a = F$ と立てて $a$ を求める`,
        isCorrect: false,
        trapReason: r`内力の相殺が起こるのはA・B全体を一体とみなした式のみである。A単体にはBからの左向きの抗力 $-R$ が実際に働く。`,
      },
    ],
    coreExplanation: r`2物体の接触・連結では **「一体で $a$ を出す → 単体分離で内力を出す」** が最短ルート。
- 一体（右向き正）：
$$(2.0 + 3.0)a = 20 \implies a = 4.0\text{ m/s}^2$$
- B単体（右向きに $R$ のみ受ける）：
$$R = m_B a = 3.0\times 4.0 = 12\text{ N}$$
検算としてA単体を見ると、$F - R = 20 - 12 = 8.0\text{ N} = m_A a$ が成り立ち、答えは **$R = 12\text{ N}$**。`,
    examTip: r`押される側（B）と押す側（A）で内力は $R = \dfrac{m_{\text{前（押される側）}}}{m_{\text{全体}}}F$（糸で引く場合は引かれる側）になる。「自分が連れていく質量分だけ力が必要」と物理的意味でも検算できる。`,
  },
  {
    id: "ME-07",
    field: "mech",
    unit: "運動方程式",
    difficulty: "kyotsu",
    strategyTitle: r`定滑車の2物体は進行方向正で立て辺々足す`,
    question: r`天井に固定された滑らかな軽い定滑車に軽い糸をかけ、両端に質量 $m_A = 3.0\text{ kg}$ のおもりAと $m_B = 1.0\text{ kg}$ のおもりBをつるして静かに放した（$g = 9.8\text{ m/s}^2$）。2物体の加速度の大きさ $a$ と糸の張力 $T$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`Aは下向き正で $m_A a = m_A g - T$、Bは上向き正で $m_B a = T - m_B g$ と立て、2式を辺々足して $T$ を消去する`,
        isCorrect: true,
        trapReason: r`各物体の進む向きを正にとると同じ大きさの加速度 $a$ を共有でき、辺々を足すだけで張力 $T$ が消去されて $a$ が1回で求まる。`,
      },
      {
        id: "b",
        text: r`張力 $T$ はつり合いから $T = m_B g$ と置いて、それをAの運動方程式に代入して $a$ を求める`,
        isCorrect: false,
        trapReason: r`加速中はAが下降・Bが上昇するため $m_B g < T < m_A g$ であり、$T$ はどちらの重力とも等しくない。`,
      },
      {
        id: "c",
        text: r`AとBの両方で鉛直上向きを正として $m_A a = T - m_A g$、$m_B a = T - m_B g$ と書き、そのまま辺々を足す`,
        isCorrect: false,
        trapReason: r`Aが下がればBは上がるため加速度は $a_A = -a_B$ であり同じ $a$ と置けず、そのまま足すと $T$ も消えない。`,
      },
      {
        id: "d",
        text: r`糸の張力を2つの重力の和 $T = (m_A+m_B)g$ と置いて、単体の運動方程式から $a$ を求める`,
        isCorrect: false,
        trapReason: r`Aは下向きに加速するので $T < m_A g$ でなければならない。$(m_A + m_B)g$ は $m_A g$ を超えるため成り立たない。`,
      },
    ],
    coreExplanation: r`重いAが下がり軽いBが上がるので、**進行方向をそれぞれ正**にする。
- A（下向き正）：$m_A a = m_A g - T$
- B（上向き正）：$m_B a = T - m_B g$
2式を辺々足して張力 $T$ を消去する。
$$(m_A + m_B)a = (m_A - m_B)g \implies 4.0 a = 2.0\times 9.8 \implies a = 4.9\text{ m/s}^2$$
Bの式へ戻すと **$T = m_B(g+a) = 1.0\times(9.8+4.9) = 14.7\text{ N}$**（$9.8 < 14.7 < 29.4$ で整合）。`,
    examTip: r`答えが出たら、各物体の運動方程式で合力の向きが加速の向きと一致するか確認する（アトウッドで $m_A > m_B$ なら $m_B g < T < m_A g$）。`,
  },
  {
    id: "ME-08",
    field: "mech",
    unit: "運動方程式",
    difficulty: "niji",
    strategyTitle: r`動滑車の束縛条件は糸の全長一定を2回微分`,
    question: r`一端を天井に固定した伸びない軽い糸を軽い動滑車Pにかけ、天井の定滑車を通して他端に質量 $m_A$ のおもりAをつるした。さらに動滑車Pの軸に質量 $m_B$ のおもりBをつるして静かに放した（滑車・糸は滑らかで、糸の鉛直部は互いに平行）。AとBの加速度の関係を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`1本の糸でつながれているのでAとBの加速度の大きさは等しいとし、$a_A = a_B$ と置く`,
        isCorrect: false,
        trapReason: r`動滑車Pは2本の糸で吊り下げられているため、Pが $1$ だけ動くとA側の糸は $2$ だけ変化し、加速度の大きさは等しくならない。`,
      },
      {
        id: "b",
        text: r`動滑車が2本の糸で支えられているため、Bの方がAより2倍大きく加速するとみて $a_B = 2a_A$ と置く`,
        isCorrect: false,
        trapReason: r`係数が逆である。Pが $y$ だけ下がるには糸が $2y$ だけ必要になるので、動く距離も加速度もAの方が2倍大きい（$a_A = 2a_B$）。`,
      },
      {
        id: "c",
        text: r`天井からの鉛直下向き座標 $y_A, y_P$ で糸の全長一定の式を書き、時間で2回微分して加速度の関係を出す`,
        isCorrect: true,
        trapReason: r`複雑な滑車系でも「各糸の全長一定」を座標で表し2回微分すれば、符号を含めた加速度の束縛条件を機械的かつ正確に確定できる。`,
      },
      {
        id: "d",
        text: r`おもりA側の糸の張力を $2T$、動滑車Pの両側をそれぞれ $T$ と置いて運動方程式を立てる`,
        isCorrect: false,
        trapReason: r`軽い定滑車と1本の連続した糸なので、Aを引く張力も動滑車Pの左右の糸の張力もすべて等しく $T$ であり、Pを上向きに引く合力が $2T$ となる。`,
      },
    ],
    coreExplanation: r`動滑車を含む系では、運動方程式の前に **糸の全長一定の拘束条件** を確定する。
天井を原点に鉛直下向きを正として、Aの位置を $y_A$、動滑車P（およびB）の位置を $y_P$ とすると、定滑車の円弧部などの定数を除いて
$$y_A + 2y_P = L\text{（一定）}$$
時間で2回微分すると加速度の関係
$$a_A + 2a_P = 0 \implies a_A = -2a_P$$
を得る（大きさは $a_A = 2a_B$）。動滑車Pは軽いので上向き $2T$ とBを引く糸の張力 $T_B$ がつり合い（$T_B = 2T$）、PとBを一体とした運動方程式とAの式から $m_A a_A = m_A g - T$、$m_B a_P = m_B g - 2T$ を一意に解ける。`,
    examTip: r`加速度の符号と2倍の関係で迷う原因は頭の中だけで想像すること。必ず座標軸を1本引き「糸の長さ一定」の式を書いて2回微分しよう。`,
  },
  {
    id: "ME-09",
    field: "mech",
    unit: "運動方程式",
    difficulty: "niji",
    strategyTitle: r`2段重ねは「一体仮定 → 必要摩擦力 $\le \mu N$」`,
    question: r`滑らかな水平面上の質量 $M = 4.0\text{ kg}$ の板Bの上に、質量 $m = 2.0\text{ kg}$ の小物体Aが載っている（A・B間の静止摩擦係数 $\mu = 0.30$、動摩擦係数 $\mu' = 0.20$）。板Bを水平右向きに大きさ $F = 15\text{ N}$ の力で引いたとき、AがBの上で滑るかどうかを判定する最初の一手はどれか（$g = 9.8\text{ m/s}^2$）？`,
    choices: [
      {
        id: "a",
        text: r`外力 $F = 15\text{ N}$ をそのまま最大静止摩擦力 $\mu mg$ と比べ、$F > \mu mg$ なので滑ると判定する`,
        isCorrect: false,
        trapReason: r`外力 $F$ は板Bを引く力であり、Aに働く摩擦力と直接等しいわけではない。Aを加速させるのに必要な摩擦力は $\frac{m}{M+m}F = 5.0\text{ N} \le 5.88\text{ N}$ なので実際には滑らない。`,
      },
      {
        id: "b",
        text: r`AとBを一体と仮定して共通加速度 $a = \dfrac{F}{M+m}$ を求め、Aの必要摩擦力 $f = ma$ が $\mu mg$ 以下か確かめる`,
        isCorrect: true,
        trapReason: r`一体運動に必要な静止摩擦力 $f$ を上限 $\mu N$ と比較する手順を踏めば、外力をどちらの物体に加えても確実に滑るか否かを判定できる。`,
      },
      {
        id: "c",
        text: r`一体時の加速度 $a$ から必要摩擦力を $f = Ma$ と求め、$\mu mg$ を超えるため滑ると判定する`,
        isCorrect: false,
        trapReason: r`板Bには外力 $F$ と摩擦力の両方が働くため $F - f = Ma$ であり、$f = Ma$（$10\text{ N}$）ではない。摩擦力だけで加速するAの式 $f = ma = 5.0\text{ N}$ を使うので滑らない。`,
      },
      {
        id: "d",
        text: r`A・B間の摩擦力を最初から動摩擦力 $\mu' mg$ と置いて、AとBそれぞれの運動方程式を解く`,
        isCorrect: false,
        trapReason: r`今回は $f = 5.0\text{ N} \le 5.88\text{ N}$ で滑らず静止摩擦力が働くため、滑ることの確認なしに動摩擦力を適用すると誤答につながる。`,
      },
    ],
    coreExplanation: r`2段重ねではまず **一体と仮定して必要摩擦力 $f$ を求め、$\mu N$ と比べる**。
1. 一体と仮定：
$$(M+m)a = F \implies 6.0 a = 15 \implies a = 2.5\text{ m/s}^2$$
2. Aは摩擦力 $f$ だけで加速されるため、必要摩擦力は
$$f = ma = 2.0\times 2.5 = 5.0\text{ N}$$
3. A・B間の最大静止摩擦力：
$$f_{\max} = \mu mg = 0.30\times 2.0\times 9.8 = 5.88\text{ N}$$
**$f = 5.0\text{ N} \le 5.88\text{ N}$** を満たすため、**AはBの上で滑らず、一体となって $a = 2.5\text{ m/s}^2$ で進む**。`,
    examTip: r`「外力を受ける物体」と「摩擦力だけで加速する物体」を見分けるのがコツ。必ず摩擦力だけで加速する側（外力を受けない方。Bを引けばA、Aを引けばB）の式から必要摩擦力 $f$ を出そう。`,
  },
  {
    id: "ME-10",
    field: "mech",
    unit: "剛体のつり合い",
    difficulty: "kyotsu",
    strategyTitle: r`未知力が最も集中する点を回転軸に選ぶ`,
    question: r`一様で質量 $M$・長さ $L$ の棒ABのA端を粗い水平床に置き、B端を滑らかな鉛直壁に立てかけて、棒と水平床のなす角 $\theta$ で静止している。壁から受ける垂直抗力の大きさ $N_B$ を1本の式で直接求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`棒の重心Gを回転軸に選び、$N_A, f_A, N_B$ についてのモーメントのつり合いを立てる`,
        isCorrect: false,
        trapReason: r`重心Gを軸にすると未知の力 $N_A, f_A, N_B$ がすべてモーメントに残り、1式だけでは $N_B$ を決められない。`,
      },
      {
        id: "b",
        text: r`滑らかな壁との接点Bを回転軸に選び、重心Gの重力と床からの力のモーメントを立てる`,
        isCorrect: false,
        trapReason: r`求めたい $N_B$ が回転軸Bを通るため腕の長さが $0$ になり、式から消えてしまう。`,
      },
      {
        id: "c",
        text: r`水平方向のつり合い $f_A = N_B$ と鉛直方向のつり合い $N_A = Mg$ の2式だけを立てて $N_B$ を解く`,
        isCorrect: false,
        trapReason: r`未知数が $N_A, f_A, N_B$ の3個なのに対し式が2本しかなく、$N_B$ の値は一意に定まらない。`,
      },
      {
        id: "d",
        text: r`床との接点Aを回転軸に選び、$N_B$ と重力 $Mg$ についてのモーメントのつり合いを立てる`,
        isCorrect: true,
        trapReason: r`未知の垂直抗力 $N_A$ と静止摩擦力 $f_A$ の作用線がともにAを通るため腕の長さが $0$ になり、$N_B$ のみの1式に簡約できる。`,
      },
    ],
    coreExplanation: r`剛体のモーメントのつり合いでは、**求めない未知力が最も多く集まる点** を回転軸に選ぶのが鉄則。
接点Aには未知力 $N_A$ と $f_A$ の2つが働くので、Aを軸にとると残るのは $N_B$ と重力 $Mg$ だけになる。
$$N_B\cdot L\sin\theta = Mg\cdot \dfrac{L}{2}\cos\theta$$
これより **$N_B = \dfrac{Mg}{2\tan\theta}$** が1式で求まる（さらに力のつり合いから $f_A = N_B$、$N_A = Mg$ も即座に決まる）。`,
    examTip: r`回転軸はどこにとっても正しい式が出るが、試験時間内でミスなく解く鍵は「未知力2本の交点」を選ぶこと。粗い接触面を軸にするケースが最も多い。`,
  },
  {
    id: "ME-11",
    field: "mech",
    unit: "剛体のつり合い",
    difficulty: "kyotsu",
    strategyTitle: r`滑り限界と転倒限界の力を別々に計算して比較`,
    question: r`粗い水平床（静止摩擦係数 $\mu = 0.40$）の上に、底面の幅 $2a = 0.40\text{ m}$・高さ $2b = 0.80\text{ m}$ の一様な直方体（質量 $M$）が置かれている。側面の上端（床からの高さ $h = 0.80\text{ m}$）を水平力 $F$ で押して $F$ を徐々に大きくするとき、先に滑るか倒れるかを判定する最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`滑り限界 $F_{\text{滑}} = \mu Mg$ と、端を軸とした転倒限界 $F_{\text{倒}} = \dfrac{a}{h}Mg$ を別々に求め、小さい方を選ぶ`,
        isCorrect: true,
        trapReason: r`滑りと転倒は異なる限界条件であり、$F$ を $0$ から増やしたとき先に到達する（値の小さい）方の現象が実際に起こる。`,
      },
      {
        id: "b",
        text: r`転倒直前でも垂直抗力は底面中央を通ると置き、中央を回転軸としたモーメントのつり合いから転倒限界力を求める`,
        isCorrect: false,
        trapReason: r`外力 $F$ のモーメントを打ち消すため、垂直抗力の作用点は進行側の端へ移動していく。転倒の限界は作用点が端に到達した瞬間である。`,
      },
      {
        id: "c",
        text: r`押す高さ $h$ は用いず重心の高さ $b$ を使って転倒限界力を $F_{\text{倒}} = \dfrac{a}{b}Mg$ とし、$\mu Mg$ と比べる`,
        isCorrect: false,
        trapReason: r`下端の角を軸にしたとき水平力 $F$ の腕の長さは重心高さ $b$ ではなく作用点の高さ $h$ である。`,
      },
      {
        id: "d",
        text: r`$f = \mu Mg$ と $Fh = Mga$ を同時に成り立つ連立方程式として解き、限界の $F$ を1つ求める`,
        isCorrect: false,
        trapReason: r`2つの式が同時に成立するのは $\mu = \frac{a}{h}$ という特別な場合に限られる。一般には2つの $F$ を別々に求めて大小比較する。`,
      },
    ],
    coreExplanation: r`滑り限界と転倒限界は **別々に $F$ を算出し、小さい方（先に起きる方）** を選ぶ。
- 滑り限界（静止摩擦力が最大 $f=\mu N=\mu Mg$）：
$$F_{\text{滑}} = \mu Mg = 0.40 Mg$$
- 転倒限界（垂直抗力の作用点が進行側の下端へ移動し、そこを軸にモーメントつり合い）：
$$F_{\text{倒}}\cdot h = Mg\cdot a \implies F_{\text{倒}} = \dfrac{0.20}{0.80}Mg = 0.25 Mg$$
$F_{\text{倒}} = 0.25 Mg < 0.40 Mg = F_{\text{滑}}$ なので、**$F=0.25 Mg$ に達した時点で先に倒れ出す**。`,
    examTip: r`押す高さ $h$ が高いほど $F_{\text{倒}}=\frac{a}{h}Mg$ は小さくなり倒れやすい。逆に低い位置を押すと $F_{\text{滑}}$ が先に達して滑る、という物理感覚で検算しよう。`,
  },
  {
    id: "ME-12",
    field: "mech",
    unit: "剛体のつり合い",
    difficulty: "kyotsu",
    strategyTitle: r`くり抜き板の重心は負の質量法で1式決定`,
    question: r`半径 $R$・中心 $\text{O}$ の一様な薄い円板から、半径 $\dfrac{R}{2}$ で中心が $\text{O}$ から右へ $\dfrac{R}{2}$ の位置にある円板をくり抜いた。$\text{O}$ を原点・右向きを $x$ 軸正方向として、残った図形の重心座標 $x_G$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`くり抜いた円板の質量を半径の比から $-\dfrac{M}{2}$ と置き、重心公式に代入する`,
        isCorrect: false,
        trapReason: r`一様な薄い板の質量は半径ではなく面積（$\propto R^2$）に比例する。半径が $\frac{1}{2}$ なので質量比は $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ である。`,
      },
      {
        id: "b",
        text: r`元の円板（質量 $M$、重心 $x=0$）に負の質量 $-\dfrac{M}{4}$（重心 $x=\dfrac{R}{2}$）の円板を重ねた合成重心の公式を立てる`,
        isCorrect: true,
        trapReason: r`「くり抜き $=$ 元の図形＋負の質量」と捉えることで、複雑な領域を積分せずに通常の重心公式1本で即座に座標を求められる。`,
      },
      {
        id: "c",
        text: r`重心公式の分母を元の円板の質量 $M$ のままにして、$x_G = \dfrac{-\frac{M}{4}\cdot\frac{R}{2}}{M}$ を計算する`,
        isCorrect: false,
        trapReason: r`分母には合成後の正味の質量 $M + (-\frac{M}{4}) = \frac{3}{4}M$ が入る。`,
      },
      {
        id: "d",
        text: r`くり抜かれた反対側へ同じ半径分だけ重心が移るとして、$x_G = -\dfrac{R}{2}$ と置く`,
        isCorrect: false,
        trapReason: r`残りの質量 $\frac{3}{4}M$ はくり抜き部の質量 $\frac{1}{4}M$ の3倍なので、原点からの距離も $\frac{1}{3}$ 倍の $-\frac{R}{6}$ になる。`,
      },
    ],
    coreExplanation: r`一様な板なので質量は面積に比例する。元の円板の質量を $M$ とすると、半径 $\frac{R}{2}$ のくり抜き部は質量 $\frac{M}{4}$。これを **負の質量 $-\frac{M}{4}$** として元の円板と合成する。
$$x_G = \dfrac{M\cdot 0 + \left(-\dfrac{M}{4}\right)\cdot\dfrac{R}{2}}{M - \dfrac{M}{4}} = \dfrac{-\dfrac{1}{8}R}{\dfrac{3}{4}} = -\dfrac{R}{6}$$
検算：「残った板（$\frac{3}{4}M$、$x_G$）」と「戻した小円板（$\frac{1}{4}M$、$\frac{R}{2}$）」の重心は $\frac{3}{4}(-\frac{R}{6})+\frac{1}{4}(\frac{R}{2})=0$ で元の中心 $\text{O}$ に一致する。`,
    examTip: r`2次元の板は「面積比」だが、中身の詰まった球のくり抜きなら「体積比（$\propto R^3$）」になる。次元チェックを最初の一秒で挟もう。`,
  },
  {
    id: "ME-13",
    field: "mech",
    unit: "仕事とエネルギー",
    difficulty: "kyotsu",
    strategyTitle: r`非保存力があるときは $\Delta E = W_{\text{非保存}}$`,
    question: r`質量 $m = 2.0\text{ kg}$ の小物体が、高さ $h = 2.0\text{ m}$ の滑らかな斜面の上端から静かに滑り降り、続けて粗い水平面（動摩擦係数 $\mu' = 0.25$）に入って距離 $d$ だけ滑って静止した（$g = 9.8\text{ m/s}^2$）。距離 $d$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`外力が加わっていないため力学的エネルギー保存則 $E_{\text{後}} = E_{\text{前}}$ が全区間で成り立つとして立式する`,
        isCorrect: false,
        trapReason: r`粗い水平面の動摩擦力は非保存力であり、物体に負の仕事をして力学的エネルギーを熱へ変えるため保存しない。`,
      },
      {
        id: "b",
        text: r`始点と終点のエネルギー変化に対し、動摩擦力の仕事を正の符号で置いて $0 - mgh = +\mu' mg d$ と立式する`,
        isCorrect: false,
        trapReason: r`動摩擦力は進行方向と逆向きに働くため仕事は負（$-\mu' mg d$）である。正に置くと $d$ が負になってしまう。`,
      },
      {
        id: "c",
        text: r`水平面での運動量と力の積として $mv = \mu' mg d$ を立てて距離 $d$ を直接求める`,
        isCorrect: false,
        trapReason: r`運動量変化に等しい力積は「力×時間 $F\Delta t$」であり、「力×距離 $Fd$」はエネルギー変化（仕事）に対応する。`,
      },
      {
        id: "d",
        text: r`始点と終点の間でエネルギー原理 $\Delta E = W_{\text{非保存}}$ を用い、$0 - mgh = -\mu' mg d$ と立式する`,
        isCorrect: true,
        trapReason: r`動摩擦力のような非保存力が働く区間では、途中の最下点速さを経ずに始点と終点の $\Delta E$ を非保存力の仕事と直接つなぐのが最も正確かつ速い。`,
      },
    ],
    coreExplanation: r`非保存力が仕事をするときは **（後の力学的エネルギー）$-$（前の力学的エネルギー）$=$（非保存力のした仕事）** と固定して立てる。
- 前（斜面高さ $h$、静止）：$E_{\text{前}} = mgh$
- 後（水平面、静止）：$E_{\text{後}} = 0$
- 非保存力（動摩擦力）の仕事：$W_{\text{非保存}} = -\mu' mg d$
$$0 - mgh = -\mu' mg d \implies d = \dfrac{h}{\mu'} = \dfrac{2.0}{0.25} = 8.0\text{ m}$$
質量 $m$ と $g$ が約分され、**$d = 8.0\text{ m}$** が1行で求まる。`,
    examTip: r`符号ミスを防ぐ合言葉は「あと引くまえイコール非保存の仕事」。摩擦熱の大きさ $Q=\mu' mg d$ を使うなら「$E_{\text{前}} = E_{\text{後}} + Q$」の形と混ざらないよう片方に統一しよう。`,
  },
  {
    id: "ME-14",
    field: "mech",
    unit: "仕事とエネルギー",
    difficulty: "kyotsu",
    strategyTitle: r`鉛直ばねはエネルギー基準を統一する`,
    question: r`ばね定数 $k$ の軽いばねを天井から鉛直につるし、下端に質量 $m$ のおもりを付けて、ばねが自然長になる位置で静かに放した。おもりが達する最下点におけるばねの伸び $x_{\max}$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`自然長の位置を重力位置エネルギーの基準に統一して $0 = -mgx_{\max} + \dfrac{1}{2}kx_{\max}^2$ と立式する`,
        isCorrect: true,
        trapReason: r`重力と弾性力の基準位置を一致させる（自然長基準か、つり合い位置基準 $x_0=\frac{mg}{k}$ か）ことで、漏れや二重計上なく $x_{\max}$ が確定する。`,
      },
      {
        id: "b",
        text: r`重力の位置エネルギー変化を入れず、ばねの弾性エネルギーを重力と直接等置して $\dfrac{1}{2}kx_{\max}^2 = mg$ と立式する`,
        isCorrect: false,
        trapReason: r`左辺はエネルギー［$\text{J}$］、右辺は力［$\text{N}$］で次元が合わない。重力による仕事は $mgx_{\max}$ である。`,
      },
      {
        id: "c",
        text: r`最下点ではおもりにかかる合力が $0$ になるものとして、$kx_{\max} = mg$ から $x_{\max} = \dfrac{mg}{k}$ を求める`,
        isCorrect: false,
        trapReason: r`$kx = mg$ は静止のつり合い位置であり、自然長から放した場合はそこで速さが最大になるため、さらに下まで伸びる。`,
      },
      {
        id: "d",
        text: r`重力位置エネルギーはつり合い位置基準で $mg(x_{\max}-x_0)$、弾性エネルギーは自然長基準で $\dfrac{1}{2}kx_{\max}^2$ と置いて等置する`,
        isCorrect: false,
        trapReason: r`2つのエネルギーを別々の基準と形で混ぜると重力項がずれる。自然長基準で書くなら $mgx_{\max} = \frac{1}{2}kx_{\max}^2$ と揃える必要がある。`,
      },
    ],
    coreExplanation: r`鉛直ばねでは、**自然長基準** と **つり合い位置基準** のどちらかに統一して立てる。
- 自然長基準（$y=0$ を自然長、下向き正）：
  放した瞬間 $E_1 = 0$、最下点 $E_2 = -mgx_{\max} + \frac{1}{2}kx_{\max}^2$ より
$$0 = -mgx_{\max} + \dfrac{1}{2}kx_{\max}^2 \implies x_{\max} = \dfrac{2mg}{k}$$
- つり合い位置基準（$x_0 = \frac{mg}{k}$）：
  放した位置はつり合い位置から上へ $x_0$ なので、
$$\dfrac{1}{2}k x_0^2 = \dfrac{1}{2}k(x_{\max} - x_0)^2 \implies x_{\max} = 2x_0 = \dfrac{2mg}{k}$$
どちらも **$x_{\max} = \dfrac{2mg}{k}$** で一致する。`,
    examTip: r`つり合い位置基準に直せば重力項を消して水平ばねと同じ式 $\frac{1}{2}k(x-x_0)^2$ で処理できる。ただし「途中の速さ」や「自然長から離れるか」のときは基準を間違えないよう検算しよう。`,
  },
  {
    id: "ME-15",
    field: "mech",
    unit: "運動量保存",
    difficulty: "kyotsu",
    strategyTitle: r`瞬間衝突は「運動量保存＋反発係数」を連立`,
    question: r`滑らかな水平面上で、質量 $m_1 = 2.0\text{ kg}$ の球Aが右向きに速さ $v_1 = 6.0\text{ m/s}$ で進み、静止していた質量 $m_2 = 4.0\text{ kg}$ の球Bと正面衝突した（反発係数 $e = 0.50$）。右向きを正として、衝突直後の速度 $v_1', v_2'$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`滑らかな水平面で外力が働かないことから、運動量保存則と力学的エネルギー保存則の2式を連立する`,
        isCorrect: false,
        trapReason: r`反発係数 $e = 0.50 < 1$ の非弾性衝突では衝突時に熱や音へエネルギーが失われるため、力学的エネルギー保存則は成り立たない。`,
      },
      {
        id: "b",
        text: r`反発係数の式を $v_2' - v_1' = e(v_1' + v_1)$ と置いて、運動量保存則と連立する`,
        isCorrect: false,
        trapReason: r`反発係数は衝突前後の「相対速度の比の負」で定義され、正しい式は $v_2' - v_1' = -e(v_2 - v_1) = e(v_1 - v_2)$ である。`,
      },
      {
        id: "c",
        text: r`運動量保存則 $m_1 v_1 = m_1 v_1' + m_2 v_2'$ と反発係数の式 $v_2' - v_1' = e v_1$ を連立する`,
        isCorrect: true,
        trapReason: r`衝突で水平外力が働かなければ $e$ の値にかかわらず運動量保存則が成立し、反発係数の式と組にすれば $v_1', v_2'$ が一意に決まる。`,
      },
      {
        id: "d",
        text: r`衝突前の運動エネルギーを $e : (1-e)$ の比でAとBに分配し、それぞれの衝突後の速さを求める`,
        isCorrect: false,
        trapReason: r`反発係数 $e$ は運動エネルギーの分配比ではなく、衝突前後の相対速度の大きさの比である。`,
      },
    ],
    coreExplanation: r`2球の正面衝突は **運動量保存則＋反発係数式** が鉄則。
- 運動量保存則（右向き正）：
$$2.0\times 6.0 + 0 = 2.0 v_1' + 4.0 v_2' \implies v_1' + 2v_2' = 6.0$$
- 反発係数式（$v_2 = 0$）：
$$v_2' - v_1' = -0.50(0 - 6.0) = 3.0$$
2式を辺々足すと $3v_2' = 9.0$ より **$v_2' = +3.0\text{ m/s}$**、戻して **$v_1' = 0\text{ m/s}$**。
衝突前の運動エネルギーは $36\text{ J}$、衝突後は $18\text{ J}$ で、確かに半分が失われている。`,
    examTip: r`反発係数式は両辺とも $2-1$ の順で引くのが安全。$v_2' - v_1' = -e(v_2 - v_1)$ のように左右の添字順を揃えれば符号ミスが消える。`,
  },
  {
    id: "ME-16",
    field: "mech",
    unit: "運動量保存",
    difficulty: "kyotsu",
    strategyTitle: r`滑らかな面への斜め衝突は平行不変・垂直に $e$ 倍`,
    question: r`滑らかな水平床に対し、小球が速さ $v_0$ で床面とのなす角 $\theta = 60^\circ$ の向きから斜めに衝突し、反発係数 $e = \dfrac{1}{\sqrt{3}}$ で跳ね返った。跳ね返り直後の速さ $v'$ と床面とのなす角 $\phi$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`速さ全体を $v' = e v_0$ とし、入射角と反射角が等しいことから $\phi = 60^\circ$ と置く`,
        isCorrect: false,
        trapReason: r`滑らかな床から受ける力積は鉛直方向だけなので、水平成分は減らない。そのため速さは $ev_0$ より大きく、角度も $\phi < 60^\circ$ に変わる。`,
      },
      {
        id: "b",
        text: r`床に平行な速度成分 $v_x' = v_0\cos 60^\circ$ は不変とし、床に垂直な成分だけ $v_y' = e v_0\sin 60^\circ$ として合成する`,
        isCorrect: true,
        trapReason: r`滑らかな面では接線方向の力が $0$ で平行成分が保存し、法線方向の力積による跳ね返りだけに反発係数 $e$ が適用される。`,
      },
      {
        id: "c",
        text: r`床に平行な成分に $e$ を掛けて $v_x' = e v_0\cos 60^\circ$ とし、垂直成分 $v_0\sin 60^\circ$ は不変とする`,
        isCorrect: false,
        trapReason: r`反発係数 $e$ を掛けるのは面に垂直な成分である。滑らかな面では平行成分は減速されない。`,
      },
      {
        id: "d",
        text: r`滑らかな床なので力学的エネルギーが保存すると置いて $v' = v_0$ を求め、運動量保存から $\phi$ を出す`,
        isCorrect: false,
        trapReason: r`$e < 1$ では垂直成分が小さくなるため力学的エネルギーは減少し、床が固定されている限り垂直方向の運動量も保存しない。`,
      },
    ],
    coreExplanation: r`滑らかな面との斜め衝突は、**面に平行な成分は不変、垂直な成分のみ $e$ 倍** にする。
- 平行成分（水平）：$v_x' = v_0\cos 60^\circ = \dfrac{1}{2}v_0$
- 垂直成分（鉛直上向き）：
$$v_y' = e v_0\sin 60^\circ = \dfrac{1}{\sqrt{3}}\cdot\dfrac{\sqrt{3}}{2}v_0 = \dfrac{1}{2}v_0$$
したがって跳ね返り直後の速さは **$v' = \sqrt{v_x'^2 + v_y'^2} = \dfrac{\sqrt{2}}{2}v_0$**、床面との角は $\tan\phi = \dfrac{v_y'}{v_x'} = 1$ より **$\phi = 45^\circ$**。`,
    examTip: r`問題文の角度が「面とのなす角」か「法線とのなす角」かで $\tan\phi = e\tan\theta$ と $\frac{\tan\theta}{e}$ が入れ替わる。公式暗記ではなく、必ず成分分解から入ろう。`,
  },
  {
    id: "ME-17",
    field: "mech",
    unit: "運動量保存",
    difficulty: "niji",
    strategyTitle: r`動く台は「水平運動量保存＋全系エネルギー保存」`,
    question: r`滑らかな水平面上に質量 $M = 3.0\text{ kg}$ の台（上部の滑らかな曲面が下端で水平につながっている）が静止している。台の左上の高さ $h = 2.4\text{ m}$ の位置から質量 $m = 1.0\text{ kg}$ の小物体を静かに滑らせた（すべての面に摩擦なし、$g = 10\text{ m/s}^2$）。小物体が台の最下点に達したときの小物体と台の水平速度 $v, V$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`小物体単体で力学的エネルギー保存則 $\dfrac{1}{2}mv^2 = mgh$ を立てて $v$ を出し、その後に水平運動量保存から $V$ を求める`,
        isCorrect: false,
        trapReason: r`台が左へ後退する間、垂直抗力は動く台に正の仕事・小物体に負の仕事をするため、小物体単体のエネルギーは保存しない。`,
      },
      {
        id: "b",
        text: r`外力が一切ないものとして、水平・鉛直の両方向で小物体と台の全運動量保存則を立てる`,
        isCorrect: false,
        trapReason: r`鉛直方向には重力と床からの垂直抗力が外力として働くため運動量は保存しない。保存するのは水平方向のみである。`,
      },
      {
        id: "c",
        text: r`小物体が台から離れる現象を弾性衝突とみなし、水平運動量保存と反発係数 $e=1$ の式 $v - V = \sqrt{2gh}$ を連立する`,
        isCorrect: false,
        trapReason: r`滑らかな曲面上を重力で降りる連続運動の到達相対速度は $\sqrt{2gh}$ とはならない（実際は $v - V = 8.0 > \sqrt{48}$）。エネルギー保存を立てるべきである。`,
      },
      {
        id: "d",
        text: r`水平運動量保存 $0 = mv + MV$ と、全系のエネルギー保存 $mgh = \dfrac{1}{2}mv^2 + \dfrac{1}{2}MV^2$ を連立する`,
        isCorrect: true,
        trapReason: r`垂直抗力は小物体と台それぞれには仕事をするが、作用・反作用で合算すると仕事は $0$ になるため、水平運動量保存と全系エネルギー保存の2式が厳密に成立する。`,
      },
    ],
    coreExplanation: r`摩擦のない動く台では **「水平運動量保存」と「全系の力学的エネルギー保存」** を連立する（右向きを正）。
- 水平運動量保存：
$$0 = 1.0 v + 3.0 V \implies v = -3V$$
- 全系のエネルギー保存：
$$1.0\times 10\times 2.4 = \dfrac{1}{2}(1.0)v^2 + \dfrac{1}{2}(3.0)V^2$$
$v = -3V$ を代入すると $24 = \frac{9}{2}V^2 + \frac{3}{2}V^2 = 6V^2 \implies V^2 = 4$。
小物体が右へ進むので **$V = -2.0\text{ m/s}$、$v = +6.0\text{ m/s}$**。台が動かない場合の $\sqrt{2gh} \approx 6.9\text{ m/s}$ より小物体は遅くなる。`,
    examTip: r`答えが出たら必ず $\frac{1}{2}mv^2 < mgh$（高さ $h$ から静かに放す型では、台が動いた分だけ小物体のエネルギーが減る）を確認する癖をつけよう。`,
  },
];

import type { Problem } from "@/types/physics";

const r = String.raw;

export const ATOM_PROBLEMS: Problem[] = [
  {
    id: "AT-01",
    field: "atom",
    unit: r`光電効果`,
    difficulty: "kyotsu",
    strategyTitle: r`$K_{\max}$-$\nu$ グラフの傾き $h$ の普遍性と切片 $-W$ を読む`,
    question: r`2種類の金属A、Bに振動数 $\nu$ の光を当てて光電効果を起こし、横軸に $\nu$、縦軸に光電子の最大運動エネルギー $K_{\max}$ をとったグラフを描いた。仕事関数は $W_A = 2.0\text{ eV}$、$W_B = 4.0\text{ eV}$ である。2本の直線の傾きの比と限界振動数の比 $\nu_{0A} : \nu_{0B}$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`光電効果の式を $K_{\max} = (h - W)\nu$ と変形し、金属ごとの傾き $h - W$ と横軸切片を比較する。`,
        isCorrect: false,
        trapReason: r`仕事関数 $W$ は振動数 $\nu$ の係数ではなく定数項であるため、傾きが $h - W$ になることはない。`,
      },
      {
        id: "b",
        text: r`光電効果の式を $K_{\max} = h\nu - W$ と1次関数に整理し、傾き $h$ と $\nu_0 = \frac{W}{h}$ を比較する。`,
        isCorrect: true,
        trapReason: r`傾きは金属の種類によらないプランク定数 $h$、横軸切片（$K_{\max}=0$）は $\nu_0 = \frac{W}{h}$ として仕事関数との比例関係を正確に比較できる。`,
      },
      {
        id: "c",
        text: r`光電効果の式を $K_{\max} = h\nu + W$ と1次関数に整理し、傾き $h$ と $\nu_0 = -\frac{W}{h}$ を比較する。`,
        isCorrect: false,
        trapReason: r`仕事関数 $W$ は電子を金属外へ取り出すために消費されるエネルギーなので、光子エネルギー $h\nu$ から差し引く $-W$ が正しい。`,
      },
      {
        id: "d",
        text: r`仕事関数に応じて傾きが変わると置き、$K_{\max} = \frac{h}{W}\nu - W$ の傾きと $\nu_0 = \frac{W^2}{h}$ を比較する。`,
        isCorrect: false,
        trapReason: r`グラフの傾きは普遍定数 $h$ であり、仕事関数 $W$ や金属の種類に依存しない平行な直線になる。`,
      },
    ],
    coreExplanation: r`アインシュタインの光電効果の式は、
$$K_{\max} = eV_0 = h\nu - W$$
これを横軸 $\nu$・縦軸 $K_{\max}$ の1次関数 $y = ax + b$ に対応させると、
- 傾き：$a = h$（金属の種類によらず**常に等しい** $\implies 1 : 1$）
- 縦軸切片：$b = -W$
- 横軸切片（限界振動数）：$\nu_0 = \frac{W}{h}$ より
$$\nu_{0A} : \nu_{0B} = W_A : W_B = 2.0 : 4.0 = 1 : 2$$`,
    examTip: r`光電効果のグラフ問題は、縦軸がエネルギー $K_{\max}$ か阻止電圧 $V_0$ かを最初に丸で囲んで確認する。$V_0$ なら傾きは $\frac{h}{e}$ になる。`,
  },
  {
    id: "AT-02",
    field: "atom",
    unit: r`X線`,
    difficulty: "kyotsu",
    strategyTitle: r`連続X線最短波長は加速電圧のみ、固有X線は陽極金属のみで決まる`,
    question: r`X線管の陽極（ターゲット）金属はそのままで、加速電圧 $V$ を $20\text{ kV}$ から $40\text{ kV}$ に上げた。連続X線の最短波長 $\lambda_{\min}$ と固有X線（特性X線）の波長 $\lambda_K$ の変化を調べる最初の一手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{hc}{\lambda_{\min}} = eV$ と $\frac{hc}{\lambda_K} = eV$ を立て、両波長とも加速電圧 $V$ だけで決まると整理する。`,
        isCorrect: false,
        trapReason: r`固有X線の波長 $\lambda_K$ は陽極原子の内殻エネルギー準位差で決まるため、加速電圧 $V$ の式からは求まらない。`,
      },
      {
        id: "b",
        text: r`$\lambda_{\min}$ は陽極金属だけで決まると置き、固有X線は電子エネルギーの式 $\frac{hc}{\lambda_K} = eV$ から整理する。`,
        isCorrect: false,
        trapReason: r`決定要因が逆である。加速電圧 $V$ で決まるのは連続X線の最短波長 $\lambda_{\min}$、陽極金属で決まるのは固有X線の波長 $\lambda_K$ である。`,
      },
      {
        id: "c",
        text: r`$\frac{hc}{\lambda_{\min}} = eV$ で $\lambda_{\min}$ を $V$ と結びつけ、$\lambda_K$ は陽極原子の準位差 $\Delta E$ で決まると切り分ける。`,
        isCorrect: true,
        trapReason: r`連続X線最短波長は加速電圧のみ、固有X線は陽極金属の内殻準位差のみで決まるという独立な決定要因を正しく切り分けている。`,
      },
      {
        id: "d",
        text: r`加速された電子のエネルギーを $\frac{1}{2}eV^2$ と置いて $\frac{hc}{\lambda_{\min}} = \frac{1}{2}eV^2$ とし、$\lambda_K$ を準位差で整理する。`,
        isCorrect: false,
        trapReason: r`電位差 $V$ で加速された電気量 $e$ の電子が得る運動エネルギーは $\frac{1}{2}eV^2$ ではなく $eV$ である。`,
      },
    ],
    coreExplanation: r`X線スペクトルに現れる2種類の波長は、**決定要因が完全に独立**している。
1. **連続X線の最短波長 $\lambda_{\min}$**：電子の運動エネルギー $eV$ がすべて1個の光子になったときなので、
$$\frac{hc}{\lambda_{\min}} = eV \implies \lambda_{\min} = \frac{hc}{eV}$$
陽極金属によらず**加速電圧 $V$ のみ**で決まる。$V$ が2倍になれば $\lambda_{\min}$ は $\frac{1}{2}$ 倍。
2. **固有X線の波長 $\lambda_K$**：陽極金属原子の内殻電子が抜けた穴へ外殻電子が落ちる際の準位差 $\Delta E$ で決まる。金属が不変なら**波長は不変**。`,
    examTip: r`「連続X線最短＝電圧だけ」「固有X線＝金属だけ」の切り分け表を頭に置いておけば、グラフ比較問題を即座にさばける。`,
  },
  {
    id: "AT-03",
    field: "atom",
    unit: r`粒子性と波動性`,
    difficulty: "niji",
    strategyTitle: r`光子の $p=\frac{h}{\lambda}$ と $E=\frac{hc}{\lambda}$ で2次元運動量・エネルギーを連立する`,
    question: r`波長 $\lambda$ のX線光子が静止している質量 $m$ の自由電子と弾性衝突し、元の進行方向（$x$ 軸正方向）と垂直（$y$ 軸正方向）に波長 $\lambda'$ の光子として散乱された。電子が $x$ 軸から角 $\phi$ の向き（$y < 0$ 側）に速さ $v$ で弾き飛ばされたとき、連立する最初の一手（保存式の立て方）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`運動量 $\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda'} = mv\sin\phi$ と、$\frac{hc}{\lambda} = \frac{hc}{\lambda'}\cos\phi + \frac{1}{2}mv^2$ を立てる。`,
        isCorrect: false,
        trapReason: r`エネルギーはスカラー量なので角度因子 $\cos\phi$ は掛けない。運動量保存の成分分解とスカラーのエネルギー和は区別する必要がある。`,
      },
      {
        id: "b",
        text: r`運動量 $\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda} = mv\sin\phi$ と、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ を立てる。`,
        isCorrect: false,
        trapReason: r`散乱後の光子は電子にエネルギーを渡して波長が $\lambda'$ へ変化するため、$y$ 成分の光子運動量は $\frac{h}{\lambda}$ ではなく $\frac{h}{\lambda'}$ である。`,
      },
      {
        id: "c",
        text: r`運動量 $\frac{h}{\lambda} + \frac{h}{\lambda'} = mv\cos\phi$、$0 = mv\sin\phi$ と、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ を立てる。`,
        isCorrect: false,
        trapReason: r`散乱光子は $y$ 軸正方向に進むため、その運動量 $\frac{h}{\lambda'}$ は $x$ 方向ではなく $y$ 方向の運動量保存式に入れる。`,
      },
      {
        id: "d",
        text: r`運動量 $\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda'} = mv\sin\phi$ と、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ を立てる。`,
        isCorrect: true,
        trapReason: r`光子の運動量 $p=\frac{h}{\lambda}$ とエネルギー $E=\frac{hc}{\lambda}$ を用い、$x, y$ 軸の運動量保存とスカラーのエネルギー保存の3式を正しく立式している。`,
      },
    ],
    coreExplanation: r`コンプトン散乱は、光子（運動量 $p=\frac{h}{\lambda}$、エネルギー $E=\frac{hc}{\lambda}$）と電子の**2次元弾性衝突**として3本立てる。
- $x$ 方向の運動量保存：$\frac{h}{\lambda} = 0 + mv\cos\phi$
- $y$ 方向の運動量保存：$0 = \frac{h}{\lambda'} - mv\sin\phi \implies \frac{h}{\lambda'} = mv\sin\phi$
- エネルギー保存（スカラー）：$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$

この後、前2式の2乗和から $\phi$ を消去し、$mv$ をエネルギー保存式に代入すれば波長変化 $\lambda' - \lambda$ が求まる。`,
    examTip: r`光子は「$E = cp$」を満たす粒子として扱い、散乱前後で必ず「$\lambda' > \lambda$」になっているかを確かめる。`,
  },
  {
    id: "AT-04",
    field: "atom",
    unit: r`粒子性と波動性`,
    difficulty: "kyotsu",
    strategyTitle: r`$\frac{1}{2}mv^2=eV$ から運動量 $\sqrt{2meV}$ を出し $\lambda=\frac{h}{\sqrt{2meV}}$ を作る`,
    question: r`静止していた質量 $m$、電気量の大きさ $e$ の電子を電圧 $V$ で加速する。電子の物質波（ド・ブロイ波）の波長 $\lambda$ を $V$ の関数として表す最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`運動エネルギー $\frac{1}{2}mv^2 = eV$ から $v = \sqrt{\frac{2eV}{m}}$ を求め、$\lambda = \frac{h}{mv}$ へ代入して $V$ の関数にする。`,
        isCorrect: true,
        trapReason: r`$\frac{1}{2}mv^2 = eV$ から $mv = \sqrt{2meV}$ を得てド・ブロイ波長 $\lambda = \frac{h}{mv}$ へつなぐことで、正しい式 $\lambda = \frac{h}{\sqrt{2meV}}$ を導ける。`,
      },
      {
        id: "b",
        text: r`運動エネルギーを $mv^2 = eV$ と置いて $v = \sqrt{\frac{eV}{m}}$ を求め、$\lambda = \frac{h}{mv}$ へ代入して $V$ の関数にする。`,
        isCorrect: false,
        trapReason: r`正しくは $\frac{1}{2}mv^2 = eV$ より $\lambda = \frac{h}{\sqrt{2meV}}$ であり、$mv^2 = eV$ では $\lambda = \frac{h}{\sqrt{meV}}$ となって係数 $\sqrt{2}$ がずれる。`,
      },
      {
        id: "c",
        text: r`光子のエネルギー関係式 $\frac{hc}{\lambda} = eV$ を電子にも適用し、電圧 $V$ と波長 $\lambda$ の反比例関係をそのまま立てる。`,
        isCorrect: false,
        trapReason: r`$\frac{hc}{\lambda} = eV$ は連続X線（光子）の最短波長の式であり、質量 $m$ をもつ電子の物質波には適用できない。`,
      },
      {
        id: "d",
        text: r`運動エネルギー $\frac{1}{2}mv^2 = eV$ を整理し、$\lambda = \frac{h}{2meV}$ の形で $V$ の関数にまとめる。`,
        isCorrect: false,
        trapReason: r`$(mv)^2 = 2meV$ から運動量 $mv = \sqrt{2meV}$ を求める際に平方根が必要であり、そのままでは次元が合わない。`,
      },
    ],
    coreExplanation: r`加速された電子の運動エネルギーは $\frac{1}{2}mv^2 = eV$。両辺を $2m$ 倍すると、
$$(mv)^2 = 2meV \implies p = mv = \sqrt{2meV}$$
したがってド・ブロイ波長は
$$\lambda = \frac{h}{p} = \frac{h}{\sqrt{2meV}}$$
$V \to 4V$ とすると $\frac{1}{\sqrt{4}} = \frac{1}{2}$ 倍になる。`,
    examTip: r`光子は $\lambda = \frac{hc}{eV} \propto V^{-1}$、電子の物質波は $\lambda = \frac{h}{\sqrt{2meV}} \propto V^{-1/2}$。指数の違いは頻出の比較ポイント。`,
  },
  {
    id: "AT-05",
    field: "atom",
    unit: r`原子構造`,
    difficulty: "kyotsu",
    strategyTitle: r`円運動の運動方程式と量子条件 $2\pi r_n = n\frac{h}{mv_n}$ を連立する`,
    question: r`ボーアの水素原子モデルにおいて、質量 $m$・電気量 $-e$ の電子が量子数 $n$ の円軌道（半径 $r_n$、速さ $v_n$）を回っている。半径 $r_n$、速さ $v_n$、全エネルギー $E_n$ の量子数 $n$ への依存性を導く最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`クーロン力の運動方程式 $m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2}$ と、半波長条件 $2\pi r_n = \frac{nh}{2mv_n}$ の2本を連立する。`,
        isCorrect: false,
        trapReason: r`円軌道で定常波が滑らかにつながる量子条件は、1周が物質波の波長の整数倍になる $2\pi r_n = n\frac{h}{mv_n}$ である。`,
      },
      {
        id: "b",
        text: r`クーロン力の運動方程式 $m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2}$ と、量子条件 $2\pi r_n = n\frac{h}{mv_n}$ の2本を連立する。`,
        isCorrect: true,
        trapReason: r`円運動の力学式と物質波の量子条件の2本を連立すれば、$v_n, r_n, E_n$ の $n$ 依存性をすべて一意に導出できる。`,
      },
      {
        id: "c",
        text: r`全エネルギー $E_n = \frac{1}{2}mv_n^2 - k\frac{e^2}{r_n} = 0$ の式と、量子条件 $2\pi r_n = n\frac{h}{mv_n}$ の2本を連立する。`,
        isCorrect: false,
        trapReason: r`原子核に束縛された軌道電子は $E_n < 0$ を満たすため、$E_n = 0$ の電離境界の式は成り立たない。`,
      },
      {
        id: "d",
        text: r`クーロン力の運動方程式 $m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2}$ と、波長を逆にした $2\pi r_n = \frac{nhv_n}{m}$ を連立する。`,
        isCorrect: false,
        trapReason: r`物質波の波長は $\lambda = \frac{h}{mv_n}$ であり、速さ $v_n$ は分子ではなく分母に来る。`,
      },
    ],
    coreExplanation: r`ボーアモデルの出発点は常に次の2式である。
1. 円運動の運動方程式：$m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2} \implies mv_n^2 r_n = ke^2$
2. 量子条件：$2\pi r_n = n\frac{h}{mv_n} \implies mv_n r_n = n\frac{h}{2\pi}$

①を②で割ると $v_n = \frac{2\pi ke^2}{nh} \propto \mathbf{\frac{1}{n}}$。
これを②へ戻すと $r_n = \frac{h^2}{4\pi^2 kme^2}n^2 \propto \mathbf{n^2}$。
さらに①より、
$$E_n = \frac{1}{2}mv_n^2 - k\frac{e^2}{r_n} = -\frac{ke^2}{2r_n} \propto -\frac{1}{n^2}$$`,
    examTip: r`丸暗記せず「①$mv^2r=ke^2$」を「②$mvr=\frac{nh}{2\pi}$」で割るだけで、試験場で30秒以内に $v_n, r_n, E_n$ すべてを導出できる。`,
  },
  {
    id: "AT-06",
    field: "atom",
    unit: r`原子構造`,
    difficulty: "kyotsu",
    strategyTitle: r`エネルギー準位差 $E_{n'}-E_n = \frac{hc}{\lambda}$ から波長と系列を確定する`,
    question: r`水素原子のエネルギー準位は $E_n = -\frac{13.6}{n^2}\text{ eV}$ で表される。$n=3$ の状態から $n=2$ の状態へ遷移するときに放出される光子（バルマー系列）のエネルギー $\Delta E$ と波長 $\lambda$ を求めたい（$hc \approx 1.24\times 10^3\text{ eV}\cdot\text{nm}$）。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`準位差 $\Delta E = E_2 - E_1$ を立て、光子エネルギーの関係式 $\Delta E = \frac{hc}{\lambda}$ から波長 $\lambda$ を求める。`,
        isCorrect: false,
        trapReason: r`$n=2 \to n=1$ は紫外線のライマン系列であり、$n=3 \to n=2$ のバルマー系列の遷移とは異なる。`,
      },
      {
        id: "b",
        text: r`$\Delta E = |E_3| + |E_2|$ を立て、光子エネルギーの関係式 $\Delta E = \frac{hc}{\lambda}$ から波長 $\lambda$ を求める。`,
        isCorrect: false,
        trapReason: r`ともに負のエネルギー準位どうしの差をとる際に、$|E_3| + |E_2|$ と足すと実際の遷移エネルギーより過大になる。`,
      },
      {
        id: "c",
        text: r`高い準位から低い準位を引く $\Delta E = E_3 - E_2$ を立て、関係式 $\Delta E = \frac{hc}{\lambda}$ から波長 $\lambda$ を求める。`,
        isCorrect: true,
        trapReason: r`放出光子のエネルギーは高準位と低準位の差 $E_3 - E_2$ に等しく、$\frac{hc}{\lambda}$ と結ぶことでバルマー系列の波長を正確に求められる。`,
      },
      {
        id: "d",
        text: r`高い準位から低い準位を引く $\Delta E = E_3 - E_2$ を立て、関係式 $\Delta E = h\frac{\lambda}{c}$ から波長 $\lambda$ を求める。`,
        isCorrect: false,
        trapReason: r`振動数は $\nu = \frac{c}{\lambda}$ であり、光子エネルギーは波長に反比例する $\frac{hc}{\lambda}$ が正しい。`,
      },
    ],
    coreExplanation: r`各準位のエネルギーを求め、高い準位から低い準位を引く。
- $E_3 = -\frac{13.6}{3^2} = -1.51\text{ eV}$
- $E_2 = -\frac{13.6}{2^2} = -3.40\text{ eV}$

放出光子のエネルギーは
$$\Delta E = E_3 - E_2 = -1.51 - (-3.40) = 1.89\text{ eV}$$
$hc \approx 1.24\times 10^3\text{ eV}\cdot\text{nm}$ を用いると、
$$\lambda = \frac{hc}{\Delta E} \approx \frac{1240}{1.89} \approx 656\text{ nm}$$
これはバルマー系列の $\mathrm{H}\alpha$ 線（赤色の可視光）である。`,
    examTip: r`可視光の目安「約 $380\text{〜}750\text{ nm}$（$\approx 1.7\text{〜}3.3\text{ eV}$）」と $hc\approx 1240\text{ eV}\cdot\text{nm}$ を覚えておくと、単位・桁ミスの検算が一瞬でできる。`,
  },
  {
    id: "AT-07",
    field: "atom",
    unit: r`原子核`,
    difficulty: "kyotsu",
    strategyTitle: r`崩壊回数（質量数→原子番号）と半減期 $(1/2)^{t/T}$ の立て分け`,
    question: r`ウラン238（$ {}^{238}_{92}\mathrm{U}$）が $\alpha$ 崩壊を $x$ 回、$\beta^-$ 崩壊を $y$ 回繰り返して、安定な鉛206（$ {}^{206}_{82}\mathrm{Pb}$）になった。回数 $(x, y)$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\beta^-$ 崩壊で質量数が不変な点を使い、先に $238 = 206 + 4x$ で $x$ を定め、次に $92 = 82 + 2x - y$ を立てる。`,
        isCorrect: true,
        trapReason: r`$\alpha$ 粒子は $ {}^4_2\mathrm{He}$、$\beta^-$ 粒子は $ {}^0_{-1}\mathrm{e}$ であるため、質量数保存から $x$ を先に確定し原子番号保存へ代入すれば一意に解ける。`,
      },
      {
        id: "b",
        text: r`$\beta^-$ 崩壊の質量数を $1$ と置いて先に $92 - 2x - y = 82$ を立て、次に質量数の式 $238 - 4x - y = 206$ を立てる。`,
        isCorrect: false,
        trapReason: r`$\beta^-$ 粒子（電子 $ {}^0_{-1}\mathrm{e}$）の質量数は $0$ であり、1回の崩壊で原子番号は $+1$ 増えるため符号も逆である。`,
      },
      {
        id: "c",
        text: r`$\alpha$ 崩壊による原子番号の減少を含めず $92 - y = 82$ から $y$ を定め、次に $238 = 206 + 4x$ で $x$ を定める。`,
        isCorrect: false,
        trapReason: r`$\alpha$ 崩壊1回ごとに原子番号が $2$ 減少するため、$2x$ の項を含めないと $\beta^-$ 崩壊の回数を正しく決定できない。`,
      },
      {
        id: "d",
        text: r`$\alpha$ 粒子の質量数を $2$、原子番号を $4$ として、$238 = 206 + 2x$ と $92 = 82 + 4x - y$ の2本を連立する。`,
        isCorrect: false,
        trapReason: r`$\alpha$ 粒子（$ {}^4_2\mathrm{He}$）の質量数は $4$、原子番号は $2$ であり、2つの数値が入れ替わっている。`,
      },
    ],
    coreExplanation: r`$\alpha$ 粒子は $ {}^4_2\mathrm{He}$（質量数 $4$、電荷 $+2$）、$\beta^-$ 粒子は電子 $ {}^0_{-1}\mathrm{e}$（質量数 $0$、電荷 $-1$）である。
$\beta^-$ 崩壊で質量数が変わらないため、必ず**質量数→原子番号**の順に解く。
1. 質量数保存：$238 = 206 + 4x \implies 4x = 32 \implies x = 8$
2. 原子番号保存：$92 = 82 + 2x - y \implies 92 = 82 + 16 - y \implies y = 6$

検算：$92 - 2(8) + 6 = 92 - 16 + 6 = 82$。`,
    examTip: r`反応式
$$ {}^{238}_{92}\mathrm{U} \to {}^{206}_{82}\mathrm{Pb} + x\,{}^4_2\mathrm{He} + y\,{}^0_{-1}\mathrm{e}$$
を書いて左右の数字を足し算で合わせれば、$\beta^-$ の符号ミスが起きない。半減期の問題では、まず経過した回数 $k = \frac{t}{T}$ を出し、残存数は $N_0\left(\frac{1}{2}\right)^{t/T}$、崩壊数は $N_0 - N$ と切り分ける。`,
  },
  {
    id: "AT-08",
    field: "atom",
    unit: r`原子核`,
    difficulty: "kyotsu",
    strategyTitle: r`発熱反応では「質量は減り、結合エネルギーは増える」向きで符号を固定する`,
    question: r`重水素（$ {}^2_1\mathrm{H}$、1核子あたりの結合エネルギー $1.1\text{ MeV}$）と三重水素（$ {}^3_1\mathrm{H}$、1核子あたりの結合エネルギー $2.8\text{ MeV}$）が核融合し、ヘリウム4（$ {}^4_2\mathrm{He}$、1核子あたりの結合エネルギー $7.1\text{ MeV}$）と中性子（$ {}^1_0\mathrm{n}$、結合エネルギー $0$）になる。この核反応で放出されるエネルギー $Q$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`与えられた結合エネルギーを用いて $Q = (1.1 + 2.8) - 7.1$ の形で立て、放出エネルギーを求める。`,
        isCorrect: false,
        trapReason: r`与えられた数値は1核子あたりなので質量数を掛けて全結合エネルギーへ換算する必要があり、結合エネルギーの差の向きも後−前（$B_{\text{後}} - B_{\text{前}}$）が正しい。`,
      },
      {
        id: "b",
        text: r`各核種に質量数を掛けて全結合エネルギー $B_{\text{前}}, B_{\text{後}}$ を作り、反応前から引く $Q = B_{\text{前}} - B_{\text{後}}$ を立てる。`,
        isCorrect: false,
        trapReason: r`結合エネルギーは大きいほど安定になるため、放出エネルギーは質量差とは逆向きの $Q = B_{\text{後}} - B_{\text{前}}$ になる。`,
      },
      {
        id: "c",
        text: r`各核種に質量数を掛けて全結合エネルギー $B_{\text{前}}, B_{\text{後}}$ を作り、前後の和をとる $Q = B_{\text{前}} + B_{\text{後}}$ を立てる。`,
        isCorrect: false,
        trapReason: r`放出エネルギーは反応前後の結合エネルギーの差であり、前後を足し合わせる和の式では求められない。`,
      },
      {
        id: "d",
        text: r`各核種に質量数を掛けて全結合エネルギー $B_{\text{前}}, B_{\text{後}}$ を作り、反応後から引く $Q = B_{\text{後}} - B_{\text{前}}$ を立てる。`,
        isCorrect: true,
        trapReason: r`1核子あたりの値に質量数を掛けて全結合エネルギーへ直し、安定化による増加分 $B_{\text{後}} - B_{\text{前}}$ として放出エネルギーを正しく立式している。`,
      },
    ],
    coreExplanation: r`与えられた値が「**1核子あたり**」か「原子核全体」かをまず確認し、全結合エネルギー $B$ を計算する。
- 反応前：$B_{\text{前}} = 2\times 1.1 + 3\times 2.8 = 2.2 + 8.4 = 10.6\text{ MeV}$
- 反応後：$B_{\text{後}} = 4\times 7.1 + 0 = 28.4\text{ MeV}$

結合エネルギーが大きいほど安定で質量が軽いため、放出エネルギーは
$$Q = (M_{\text{前}} - M_{\text{後}})c^2 = B_{\text{後}} - B_{\text{前}} = 28.4 - 10.6 = 17.8\text{ MeV}$$`,
    examTip: r`核反応で符号を迷ったら「**質量は前−後、結合エネは後−前**」と唱えるか、エネルギー準位が深い（$-B$）図を1本描けば絶対に逆転しない。`,
  },
];

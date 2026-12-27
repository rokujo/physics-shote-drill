import type { Problem } from "@/types/physics";

const r = String.raw;

export const ATOM_PROBLEMS: Problem[] = [
  {
    id: "AT-01",
    field: "atom",
    unit: r`光電効果`,
    difficulty: "kyotsu",
    strategyTitle: r`$K_{\max}$-$\nu$ グラフの傾き $h$ の普遍性と切片 $-W$ を読む`,
    question: r`2種類の金属A、Bに振動数 $\nu$ の光を当てて光電効果を起こし、横軸に $\nu$、縦軸に光電子の最大運動エネルギー $K_{\max}$ をとったグラフを描いた。仕事関数は $W_A = 2.0\text{ eV}$、$W_B = 4.0\text{ eV}$ である。2本の直線の傾きの比と、横軸切片（限界振動数）の比 $\nu_{0A} : \nu_{0B}$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`傾きの比 $1 : 2$、$\nu_{0A} : \nu_{0B} = 1 : 2$`,
        isCorrect: false,
        trapReason: r`グラフの傾きはプランク定数 $h$ であり、金属の種類や仕事関数には一切依存せず平行な直線になる。`,
      },
      {
        id: "b",
        text: r`傾きの比 $1 : 1$、$\nu_{0A} : \nu_{0B} = 1 : 2$`,
        isCorrect: true,
        trapReason: r`傾きは金属によらず $h$ で等しく、$K_{\max}=0$ の横軸切片 $\nu_0 = \frac{W}{h}$ は仕事関数に比例して $1:2$ となる。`,
      },
      {
        id: "c",
        text: r`傾きの比 $1 : 1$、$\nu_{0A} : \nu_{0B} = 2 : 1$`,
        isCorrect: false,
        trapReason: r`限界振動数 $\nu_0 = \frac{W}{h}$ は仕事関数が大きい金属Bほど高くなるため、比は $1:2$ である。`,
      },
      {
        id: "d",
        text: r`傾きの比 $2 : 1$、$\nu_{0A} : \nu_{0B} = 1 : 2$`,
        isCorrect: false,
        trapReason: r`傾きは普遍定数 $h$ であり、仕事関数が小さい金属Aの方が傾きが急になることはない。`,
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
    question: r`X線管の陽極（ターゲット）金属はそのままで、加速電圧 $V$ を $20\text{ kV}$ から $40\text{ kV}$ に上げた。連続X線の最短波長 $\lambda_{\min}$ と、観測される固有X線（特性X線）の波長 $\lambda_K$ はどのように変化するか。`,
    choices: [
      {
        id: "a",
        text: r`$\lambda_{\min}$ は $\frac{1}{2}$ 倍、$\lambda_K$ も $\frac{1}{2}$ 倍になる`,
        isCorrect: false,
        trapReason: r`固有X線の波長は陽極原子の内殻エネルギー準位差で決まるため、加速電圧を上げても変化しない。`,
      },
      {
        id: "b",
        text: r`$\lambda_{\min}$ は変わらない、$\lambda_K$ は $\frac{1}{2}$ 倍になる`,
        isCorrect: false,
        trapReason: r`連続X線の最短波長 $\lambda_{\min}=\frac{hc}{eV}$ は加速電圧 $V$ に反比例するため、$V$ を2倍にすると $\frac{1}{2}$ 倍になる。`,
      },
      {
        id: "c",
        text: r`$\lambda_{\min}$ は $\frac{1}{2}$ 倍、$\lambda_K$ は変わらない`,
        isCorrect: true,
        trapReason: r`$\lambda_{\min}=\frac{hc}{eV}$ は $V$ だけで決まり $\frac{1}{2}$ 倍、固有X線は陽極金属が不変なので波長も不変である。`,
      },
      {
        id: "d",
        text: r`$\lambda_{\min}$ は $2$ 倍、$\lambda_K$ は変わらない`,
        isCorrect: false,
        trapReason: r`加速電圧を上げると電子の運動エネルギーが増え、放出光子の最大エネルギーが大きくなるため最短波長は短くなる。`,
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
    question: r`波長 $\lambda$ のX線光子が静止している質量 $m$ の自由電子と弾性衝突し、元の進行方向（$x$ 軸正方向）と垂直（$y$ 軸正方向）に波長 $\lambda'$ の光子として散乱された。電子が $x$ 軸から角 $\phi$ の向き（$y < 0$ 側）に速さ $v$ で弾き飛ばされたとき、成り立つ3本の保存式の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda'} = mv\sin\phi$、$\frac{hc}{\lambda} = \frac{hc}{\lambda'}\cos\phi + \frac{1}{2}mv^2$`,
        isCorrect: false,
        trapReason: r`エネルギーはスカラー量であり角度 $\cos\phi$ は掛けない。運動量保存の成分分解とスカラー和の区別が必要である。`,
      },
      {
        id: "b",
        text: r`$\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda} = mv\sin\phi$、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$`,
        isCorrect: false,
        trapReason: r`散乱後の光子は電子へエネルギーを渡して波長が $\lambda' > \lambda$ に伸びているため、$y$ 成分の光子運動量は $\frac{h}{\lambda'}$ である。`,
      },
      {
        id: "c",
        text: r`$\frac{h}{\lambda} + \frac{h}{\lambda'} = mv\cos\phi$、$0 = mv\sin\phi$、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$`,
        isCorrect: false,
        trapReason: r`散乱光子は $y$ 軸方向に進むため、その運動量 $\frac{h}{\lambda'}$ は $x$ 方向ではなく $y$ 方向の式に入る。`,
      },
      {
        id: "d",
        text: r`$\frac{h}{\lambda} = mv\cos\phi$、$\frac{h}{\lambda'} = mv\sin\phi$、$\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$`,
        isCorrect: true,
        trapReason: r`$x, y$ 各軸の運動量保存とスカラーのエネルギー保存の3式がすべて正しく立式されている。`,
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
    question: r`静止していた質量 $m$、電気量の大きさ $e$ の電子を電圧 $V$ で加速したときの物質波（ド・ブロイ波）の波長 $\lambda$ の式と、加速電圧を $4V$ に上げたときの波長倍率の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\lambda = \frac{h}{\sqrt{2meV}}$、$\frac{1}{2}$ 倍`,
        isCorrect: true,
        trapReason: r`$mv=\sqrt{2meV}$ を $\lambda=\frac{h}{mv}$ に代入した正しい式であり、$V$ を4倍にすると $\lambda$ は $\frac{1}{\sqrt{4}}=\frac{1}{2}$ 倍となる。`,
      },
      {
        id: "b",
        text: r`$\lambda = \frac{h}{\sqrt{meV}}$、$\frac{1}{2}$ 倍`,
        isCorrect: false,
        trapReason: r`$\frac{1}{2}mv^2 = eV$ の両辺に $2m$ を掛けて $m^2v^2 = 2meV$ となるため、根号の中の係数 $2$ が抜けている。`,
      },
      {
        id: "c",
        text: r`$\lambda = \frac{h}{\sqrt{2meV}}$、$\frac{1}{4}$ 倍`,
        isCorrect: false,
        trapReason: r`電子の物質波波長は $\frac{1}{\sqrt{V}}$ に比例する。$\frac{1}{V}$ に比例するのは連続X線の最短波長 $\frac{hc}{eV}$ である。`,
      },
      {
        id: "d",
        text: r`$\lambda = \frac{h}{2meV}$、$\frac{1}{4}$ 倍`,
        isCorrect: false,
        trapReason: r`運動量は $2meV$ の平方根 $\sqrt{2meV}$ である。平方根をとらないと次元が合わない。`,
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
    question: r`ボーアの水素原子モデルにおいて、質量 $m$・電気量 $-e$ の電子が量子数 $n$ の円軌道（半径 $r_n$、速さ $v_n$）を回っている。半径 $r_n$、速さ $v_n$、全エネルギー $E_n$ の量子数 $n$ に対する依存性の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$r_n \propto n$、$v_n \propto \frac{1}{n}$、$E_n \propto -\frac{1}{n}$`,
        isCorrect: false,
        trapReason: r`クーロン力＝向心力と量子条件 $mv_n r_n = n\frac{h}{2\pi}$ を連立すると、$r_n$ は $n^2$ に比例し $E_n$ は $-\frac{1}{n^2}$ に比例する。`,
      },
      {
        id: "b",
        text: r`$r_n \propto n^2$、$v_n \propto \frac{1}{n}$、$E_n \propto -\frac{1}{n^2}$`,
        isCorrect: true,
        trapReason: r`2式の連立から $r_n = \frac{h^2}{4\pi^2 k m e^2}n^2$、$v_n = \frac{2\pi k e^2}{nh}$、$E_n = -\frac{ke^2}{2r_n} \propto -\frac{1}{n^2}$ が導かれる。`,
      },
      {
        id: "c",
        text: r`$r_n \propto n^2$、$v_n \propto \frac{1}{n^2}$、$E_n \propto -\frac{1}{n^2}$`,
        isCorrect: false,
        trapReason: r`量子条件 $v_n r_n \propto n$ より $r_n \propto n^2$ なら $v_n \propto \frac{n}{n^2} = \frac{1}{n}$ でなければならない。`,
      },
      {
        id: "d",
        text: r`$r_n \propto n^2$、$v_n \propto \frac{1}{n}$、$E_n \propto -\frac{1}{n}$`,
        isCorrect: false,
        trapReason: r`全エネルギーは $E_n = -\frac{ke^2}{2r_n}$ であり、$r_n \propto n^2$ を代入すると $-\frac{1}{n^2}$ に比例する。`,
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
    question: r`水素原子のエネルギー準位は $E_n = -\frac{13.6}{n^2}\text{ eV}$ で表される。$n=3$ の状態から $n=2$ の状態へ遷移するときに放出される光子（バルマー系列）のエネルギー $\Delta E$ と波長 $\lambda$ の組として正しいものはどれか（$hc \approx 1.24\times 10^3\text{ eV}\cdot\text{nm}$）。`,
    choices: [
      {
        id: "a",
        text: r`$\Delta E = 10.2\text{ eV}$、$\lambda \approx 122\text{ nm}$`,
        isCorrect: false,
        trapReason: r`これは $n=2 \to n=1$ のライマン系列（紫外線）の値であり、$n=3 \to n=2$ の遷移ではない。`,
      },
      {
        id: "b",
        text: r`$\Delta E = 1.89\text{ eV}$、$\lambda \approx 189\text{ nm}$`,
        isCorrect: false,
        trapReason: r`エネルギーと波長は反比例する（$\lambda = \frac{1240}{\Delta E}$）。$\Delta E = 1.89\text{ eV}$ の波長は可視光の赤色領域 $656\text{ nm}$ である。`,
      },
      {
        id: "c",
        text: r`$\Delta E = 1.89\text{ eV}$、$\lambda \approx 656\text{ nm}$`,
        isCorrect: true,
        trapReason: r`$E_3-E_2=-1.51-(-3.40)=1.89\text{ eV}$ であり、$\lambda=\frac{1240}{1.89}\approx 656\text{ nm}$ の赤色可視光に対応する。`,
      },
      {
        id: "d",
        text: r`$\Delta E = 4.91\text{ eV}$、$\lambda \approx 253\text{ nm}$`,
        isCorrect: false,
        trapReason: r`負のエネルギー準位どうしの差をとる際に、$|E_3| + |E_2| = 1.51 + 3.40$ と足し算してしまっている。`,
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
    strategyTitle: r`質量数から先に $\alpha$ 回数を決め、次に原子番号から $\beta^-$ 回数を出す`,
    question: r`ウラン238（$ {}^{238}_{92}\mathrm{U}$）が $\alpha$ 崩壊を $x$ 回、$\beta^-$ 崩壊を $y$ 回繰り返して、安定な鉛206（$ {}^{206}_{82}\mathrm{Pb}$）になった。$(x, y)$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$(x, y) = (8, 6)$`,
        isCorrect: true,
        trapReason: r`質量数保存 $238-4x=206$ から $x=8$、原子番号保存 $92-2(8)+y=82$ から $y=6$ と一意に定まる。`,
      },
      {
        id: "b",
        text: r`$(x, y) = (8, 10)$`,
        isCorrect: false,
        trapReason: r`$\alpha$ 崩壊による原子番号の減少 $2x=16$ を反映せず、単純な原子番号差 $92-82=10$ を $\beta^-$ 崩壊の回数としている。`,
      },
      {
        id: "c",
        text: r`$(x, y) = (6, 8)$`,
        isCorrect: false,
        trapReason: r`$\alpha$ 崩壊と $\beta^-$ 崩壊の回数が入れ替わっている。$\alpha$ 崩壊が6回では質量数は $238 - 24 = 214$ までしか減らない。`,
      },
      {
        id: "d",
        text: r`$(x, y) = (16, 22)$`,
        isCorrect: false,
        trapReason: r`$\alpha$ 粒子（$ {}^4_2\mathrm{He}$）の質量数は $4$ である。質量数差 $32$ を $2$ で割ると $x=16$ と2倍になってしまう。`,
      },
    ],
    coreExplanation: r`$\alpha$ 粒子は $ {}^4_2\mathrm{He}$（質量数 $4$、電荷 $+2$）、$\beta^-$ 粒子は電子 $ {}^0_{-1}\mathrm{e}$（質量数 $0$、電荷 $-1$）である。
$\beta^-$ 崩壊で質量数が変わらないため、必ず**質量数→原子番号**の順に解く。
1. 質量数保存：$238 = 206 + 4x \implies 4x = 32 \implies x = 8$
2. 原子番号保存：$92 = 82 + 2x - y \implies 92 = 82 + 16 - y \implies y = 6$

検算：$92 - 2(8) + 6 = 92 - 16 + 6 = 82$。`,
    examTip: r`反応式
$$ {}^{238}_{92}\mathrm{U} \to {}^{206}_{82}\mathrm{Pb} + x\,{}^4_2\mathrm{He} + y\,{}^0_{-1}\mathrm{e}$$
を書いて左右の数字を足し算で合わせれば、$\beta^-$ の符号ミスが起きない。`,
  },
  {
    id: "AT-08",
    field: "atom",
    unit: r`原子核`,
    difficulty: "kyotsu",
    strategyTitle: r`発熱反応では「質量は減り、結合エネルギーは増える」向きで符号を固定する`,
    question: r`重水素（$ {}^2_1\mathrm{H}$、1核子あたりの結合エネルギー $1.1\text{ MeV}$）と三重水素（$ {}^3_1\mathrm{H}$、1核子あたりの結合エネルギー $2.8\text{ MeV}$）が核融合し、ヘリウム4（$ {}^4_2\mathrm{He}$、1核子あたりの結合エネルギー $7.1\text{ MeV}$）と中性子（$ {}^1_0\mathrm{n}$、結合エネルギー $0$）になる。この核反応で放出されるエネルギー $Q$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$Q = 3.2\text{ MeV}$`,
        isCorrect: false,
        trapReason: r`与えられた数値は「1核子あたり」の結合エネルギーなので、それぞれの質量数を掛けて全結合エネルギーへ直す必要がある。`,
      },
      {
        id: "b",
        text: r`$Q = -17.8\text{ MeV}$`,
        isCorrect: false,
        trapReason: r`反応後の方がより強く結びつき安定になる発熱反応であり、放出エネルギーは $Q = B_{\text{後}} - B_{\text{前}} > 0$ である。`,
      },
      {
        id: "c",
        text: r`$Q = 39.0\text{ MeV}$`,
        isCorrect: false,
        trapReason: r`結合エネルギーは差 $B_{\text{後}} - B_{\text{前}}$ で求める量であり、和 $B_{\text{後}} + B_{\text{前}}$ をとってはいけない。`,
      },
      {
        id: "d",
        text: r`$Q = 17.8\text{ MeV}$`,
        isCorrect: true,
        trapReason: r`$B_{\text{前}} = 2(1.1)+3(2.8)=10.6\text{ MeV}$、$B_{\text{後}} = 4(7.1)=28.4\text{ MeV}$ より $Q=B_{\text{後}}-B_{\text{前}}=17.8\text{ MeV}$ となる。`,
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

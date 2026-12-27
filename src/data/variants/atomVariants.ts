import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const ATOM_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "AT-01": [
    {
      variantId: "v2",
      question: r`ある金属表面に振動数 $\nu$ の光を当て、横軸に $\nu$、縦軸に阻止電圧 $V_0$ をとった直線グラフを描いた。電気素量を $e$、プランク定数を $h$、この金属の仕事関数を $W$ とするとき、直線の傾きと縦軸切片の絶対値の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`傾き $h$、縦軸切片の絶対値 $W$`,
          isCorrect: false,
          trapReason: r`傾き $h$・切片 $-W$ となるのは縦軸がエネルギー $K_{\max}$ のときである。縦軸が電圧 $V_0$ なので両辺を $e$ で割る必要がある。`,
        },
        {
          id: "b",
          text: r`傾き $eh$、縦軸切片の絶対値 $eW$`,
          isCorrect: false,
          trapReason: r`$eV_0 = h\nu - W$ を $V_0$ について解く際は $e$ を掛けるのではなく $e$ で割る。`,
        },
        {
          id: "c",
          text: r`傾き $\frac{h}{e}$、縦軸切片の絶対値 $W$`,
          isCorrect: false,
          trapReason: r`傾きだけ $e$ で割り、切片の $-W$ を $e$ で割っていない。縦軸が電圧なら定数項も $\frac{W}{e}$（単位 $\text{V}$）になる。`,
        },
        {
          id: "d",
          text: r`傾き $\frac{h}{e}$、縦軸切片の絶対値 $\frac{W}{e}$`,
          isCorrect: true,
          trapReason: r`$V_0 = \frac{h}{e}\nu - \frac{W}{e}$ の傾きと切片の大きさが正しく読み取られている。`,
        },
      ],
      coreExplanation: r`阻止電圧 $V_0$ は最大運動エネルギーと $eV_0 = K_{\max}$ の関係にある。アインシュタインの式を $V_0$ について解くと、
$$V_0 = \frac{h}{e}\nu - \frac{W}{e}$$
したがって横軸 $\nu$・縦軸 $V_0$ のグラフでは、
- 傾き：$\frac{h}{e}$
- 縦軸切片：$-\frac{W}{e}$（絶対値は $\frac{W}{e}$）
- 横軸切片：$\nu_0 = \frac{W}{h}$（こちらは $K_{\max}$-$\nu$ グラフと**同じ値**）`,
    },
    {
      variantId: "v3",
      question: r`仕事関数 $W = 2.2\text{ eV}$ の金属表面に、1個あたり $5.4\text{ eV}$ のエネルギーを持つ単色光を当てた。このときの阻止電圧 $V_0$ と、光の振動数を変えずに光の強さ（単位時間あたりの光子数）だけを2倍にしたときの阻止電圧 $V_0'$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_0 = 3.2\text{ V}$、$V_0' = 3.2\text{ V}$`,
          isCorrect: true,
          trapReason: r`$eV_0=5.4-2.2=3.2\text{ eV}$ より $V_0=3.2\text{ V}$。光の強さを2倍にしても光子1個のエネルギーは変わらないため阻止電圧も不変である。`,
        },
        {
          id: "b",
          text: r`$V_0 = 3.2\text{ V}$、$V_0' = 6.4\text{ V}$`,
          isCorrect: false,
          trapReason: r`光の強さ（光子数）を2倍にすると増えるのは単位時間あたりの光電子数（飽和光電流）であり、阻止電圧は変わらない。`,
        },
        {
          id: "c",
          text: r`$V_0 = 7.6\text{ V}$、$V_0' = 7.6\text{ V}$`,
          isCorrect: false,
          trapReason: r`仕事関数 $W$ は電子を金属外へ取り出すために消費されるエネルギーなので、光子エネルギーから差し引く。`,
        },
        {
          id: "d",
          text: r`$V_0 = 3.2\text{ V}$、$V_0' = 1.6\text{ V}$`,
          isCorrect: false,
          trapReason: r`光の強さは電子1個の最大運動エネルギー $K_{\max}=h\nu-W$ には影響しない。`,
        },
      ],
      coreExplanation: r`光電子1個の最大運動エネルギーは $eV_0 = h\nu - W$ で与えられる。
$$eV_0 = 5.4\text{ eV} - 2.2\text{ eV} = 3.2\text{ eV} \implies V_0 = 3.2\text{ V}$$
同じ振動数の光を強くすると**光子数が増えるだけ**であり、1個の光子のエネルギー $5.4\text{ eV}$ は変わらない。よって飛び出す電子の最大運動エネルギーも変わらず、阻止電圧は $V_0' = 3.2\text{ V}$ のままである。`,
    },
  ],
  "AT-02": [
    {
      variantId: "v2",
      question: r`X線管の加速電圧を $V = 30\text{ kV}$ に設定したときの連続X線の最短波長 $\lambda_{\min}$ はおよそいくらか。プランク定数 $h = 6.6\times 10^{-34}\text{ J}\cdot\text{s}$、光速 $c = 3.0\times 10^8\text{ m/s}$、電気素量 $e = 1.6\times 10^{-19}\text{ C}$ とする。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda_{\min} \approx 4.1\times 10^{-11}\text{ m}$`,
          isCorrect: true,
          trapReason: r`$hc=1.98\times 10^{-25}\text{ J}\cdot\text{m}$ を $eV=4.8\times 10^{-15}\text{ J}$ で割ると $4.125\times 10^{-11}\text{ m}$ となる。`,
        },
        {
          id: "b",
          text: r`$\lambda_{\min} \approx 4.1\times 10^{-8}\text{ m}$`,
          isCorrect: false,
          trapReason: r`$30\text{ kV} = 3.0\times 10^4\text{ V}$ の $\text{k}$（$10^3$）を落として $30\text{ V}$ として計算した値である。`,
        },
        {
          id: "c",
          text: r`$\lambda_{\min} \approx 4.1\times 10^{-10}\text{ m}$`,
          isCorrect: false,
          trapReason: r`指数が1桁大きい。$10^{-25}/10^{-15}=10^{-10}$ で仮数部が $1.98/4.8 \approx 0.4125$ なので $4.1\times 10^{-11}\text{ m}$ になる。`,
        },
        {
          id: "d",
          text: r`$\lambda_{\min} \approx 2.1\times 10^{-11}\text{ m}$`,
          isCorrect: false,
          trapReason: r`電子の運動エネルギーの係数を $2eV$ として計算した値であり、本来の値は $eV$ である。`,
        },
      ],
      coreExplanation: r`最短波長の条件 $\frac{hc}{\lambda_{\min}} = eV$ に、$V = 30\text{ kV} = 3.0\times 10^4\text{ V}$ を単位に注意して代入する。
$$\lambda_{\min} = \frac{hc}{eV} = \frac{6.6\times 10^{-34}\times 3.0\times 10^8}{1.6\times 10^{-19}\times 3.0\times 10^4} = \frac{1.98\times 10^{-25}}{4.8\times 10^{-15}}$$
$$\approx 0.413\times 10^{-10}\text{ m} \approx 4.1\times 10^{-11}\text{ m}\ (0.41\text{ \AA})$$`,
    },
    {
      variantId: "v3",
      question: r`X線管の加速電圧 $V$ を一定に保ったまま、陽極金属を原子番号 $Z_1$ の金属から、より原子番号の大きい金属（$Z_2 > Z_1$）に取り替えた（両金属とも固有X線を励起するのに十分な電圧が加わっている）。連続X線の最短波長 $\lambda_{\min}$ と、L殻からK殻への遷移で出る固有X線（K$\alpha$線）の波長 $\lambda_K$ の変化として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda_{\min}$ は短くなり、$\lambda_K$ も短くなる`,
          isCorrect: false,
          trapReason: r`連続X線の最短波長 $\lambda_{\min}=\frac{hc}{eV}$ は加速電圧 $V$ だけで決まり、陽極金属の種類には依存しない。`,
        },
        {
          id: "b",
          text: r`$\lambda_{\min}$ は変わらず、$\lambda_K$ は短くなる`,
          isCorrect: true,
          trapReason: r`$V$ 不変のため $\lambda_{\min}$ は不変であり、$Z$ が大きいほど原子核のクーロン引力が強く内殻準位差が広がるため $\lambda_K$ は短くなる。`,
        },
        {
          id: "c",
          text: r`$\lambda_{\min}$ は変わらず、$\lambda_K$ は長くなる`,
          isCorrect: false,
          trapReason: r`原子番号が大きいほど内殻のエネルギー準位はより深く落ち込み遷移エネルギー $\Delta E$ が大きくなるため、波長 $\frac{hc}{\Delta E}$ は短くなる。`,
        },
        {
          id: "d",
          text: r`$\lambda_{\min}$ は短くなり、$\lambda_K$ は変わらない`,
          isCorrect: false,
          trapReason: r`変化する要因が逆である。加速電圧が変わらなければ $\lambda_{\min}$ が不変で、金属を変えれば固有X線が変わる。`,
        },
      ],
      coreExplanation: r`加速電圧 $V$ が一定のため、連続X線の最短波長 $\lambda_{\min} = \frac{hc}{eV}$ は**変化しない**。
一方、陽極の原子番号 $Z$ が大きくなると、原子核の正電荷 $+Ze$ による引力が強まり、内殻（K殻・L殻）のエネルギー準位がより深くなる（準位差 $\Delta E$ が大きくなる）。したがって固有X線の波長は
$$\lambda_K = \frac{hc}{\Delta E} \implies \text{短くなる}$$`,
    },
  ],
  "AT-03": [
    {
      variantId: "v2",
      question: r`波長 $\lambda$ のX線光子が静止電子（質量 $m$）と弾性衝突し、元の進行方向と真逆（散乱角 $180^\circ$）に波長 $\lambda'$ の光子として散乱された。$\lambda' \approx \lambda$ と近似したとき、波長変化 $\lambda' - \lambda$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda' - \lambda \approx \frac{h}{mc}$`,
          isCorrect: false,
          trapReason: r`$\frac{h}{mc}$ は散乱角 $90^\circ$ のときの波長変化である。$180^\circ$ 反転では光子の運動量変化が2倍になる。`,
        },
        {
          id: "b",
          text: r`$\lambda' - \lambda \approx \frac{2h}{mc}$`,
          isCorrect: true,
          trapReason: r`運動量保存 $mv = h(\frac{1}{\lambda}+\frac{1}{\lambda'})\approx \frac{2h}{\lambda}$ とエネルギー保存を連立すると $\frac{2h}{mc}$ が得られる。`,
        },
        {
          id: "c",
          text: r`$\lambda' - \lambda \approx \frac{h}{2mc}$`,
          isCorrect: false,
          trapReason: r`散乱光子の運動量を落として $mv \approx \frac{h}{\lambda}$ とすると $\Delta\lambda \approx \frac{h}{2mc}$ となる。正しくは $mv = \frac{h}{\lambda} + \frac{h}{\lambda'} \approx \frac{2h}{\lambda}$ である。`,
        },
        {
          id: "d",
          text: r`$\lambda' - \lambda = 0$`,
          isCorrect: false,
          trapReason: r`電子が反跳して運動エネルギーを得るため、光子のエネルギーは必ず減少し波長は長くなる。`,
        },
      ],
      coreExplanation: r`入射方向を正とすると、1次元の運動量保存とエネルギー保存は次の通り。
$$\frac{h}{\lambda} = -\frac{h}{\lambda'} + mv \implies mv = h\left(\frac{1}{\lambda} + \frac{1}{\lambda'}\right) \approx \frac{2h}{\lambda}$$
$$\frac{hc}{\lambda} - \frac{hc}{\lambda'} = \frac{1}{2}mv^2 = \frac{(mv)^2}{2m}$$
左辺を $hc\frac{\lambda'-\lambda}{\lambda\lambda'}$ とし $\lambda'\approx\lambda$ を使うと、
$$hc\frac{\lambda'-\lambda}{\lambda^2} \approx \frac{4h^2}{2m\lambda^2} \implies \lambda' - \lambda \approx \frac{2h}{mc}$$
（一般式 $\Delta\lambda = \frac{h}{mc}(1-\cos\theta)$ に $\theta=180^\circ$ を入れても一致。）`,
    },
    {
      variantId: "v3",
      question: r`波長 $\lambda$ のX線光子が静止電子に衝突し、散乱角 $\theta = 60^\circ$ で波長 $\lambda'$ として散乱された。コンプトン波長を $\frac{h}{mc} \approx 2.4\times 10^{-12}\text{ m}$ として、波長変化 $\Delta\lambda = \lambda' - \lambda$ と光子のエネルギー変化 $\Delta E$ の符号の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\Delta\lambda \approx 2.4\times 10^{-12}\text{ m}$、$\Delta E < 0$`,
          isCorrect: false,
          trapReason: r`$\Delta\lambda = \frac{h}{mc}(1-\cos\theta)$ の $\cos 60^\circ = \frac{1}{2}$ を代入すると $1-\cos 60^\circ = \frac{1}{2}$ となる。$2.4\times 10^{-12}\text{ m}$ は $\theta=90^\circ$ の値。`,
        },
        {
          id: "b",
          text: r`$\Delta\lambda \approx 1.2\times 10^{-12}\text{ m}$、$\Delta E > 0$`,
          isCorrect: false,
          trapReason: r`波長が長くなる（$\lambda' > \lambda$）と光子エネルギー $E=\frac{hc}{\lambda}$ は減少するため、$\Delta E < 0$ である。`,
        },
        {
          id: "c",
          text: r`$\Delta\lambda \approx 1.2\times 10^{-12}\text{ m}$、$\Delta E < 0$`,
          isCorrect: true,
          trapReason: r`$1-\cos 60^\circ = \frac{1}{2}$ より $\Delta\lambda = 1.2\times 10^{-12}\text{ m}$ となり、電子にエネルギーを渡すので $\Delta E < 0$ である。`,
        },
        {
          id: "d",
          text: r`$\Delta\lambda \approx 4.8\times 10^{-12}\text{ m}$、$\Delta E < 0$`,
          isCorrect: false,
          trapReason: r`$4.8\times 10^{-12}\text{ m}$ は散乱角 $\theta = 180^\circ$（後方散乱）のときの最大波長変化である。`,
        },
      ],
      coreExplanation: r`コンプトン散乱の波長変化の式は
$$\Delta\lambda = \lambda' - \lambda = \frac{h}{mc}(1 - \cos\theta)$$
$\theta = 60^\circ$ では $\cos 60^\circ = \frac{1}{2}$ だから、
$$\Delta\lambda \approx 2.4\times 10^{-12}\times\left(1 - \frac{1}{2}\right) = 1.2\times 10^{-12}\text{ m}$$
波長が伸びるため光子のエネルギーは減少し、$\Delta E = E' - E < 0$（減少分は電子の運動エネルギーへ移る）。`,
    },
  ],
  "AT-04": [
    {
      variantId: "v2",
      question: r`電圧 $V$ で加速した電子線（質量 $m$、電気量の大きさ $e$）を、格子面間隔 $d$ の結晶に、結晶面となす角 $\theta$ で入射させた。$n$ 次（$n=1,2,\dots$）の強い反射（ブラッグ反射）が観測される条件式として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$2d\cos\theta = \frac{nh}{\sqrt{2meV}}$`,
          isCorrect: false,
          trapReason: r`$\theta$ が「結晶面とのなす角」で定義されている場合、上下の結晶面で反射する電子波の経路差は $2d\cos\theta$ ではなく $2d\sin\theta$ になる。`,
        },
        {
          id: "b",
          text: r`$d\sin\theta = \frac{nh}{\sqrt{2meV}}$`,
          isCorrect: false,
          trapReason: r`結晶の深い面で反射する波は入射時と反射時の両方で $d\sin\theta$ だけ余分に進むため、経路差は $2d\sin\theta$ である。`,
        },
        {
          id: "c",
          text: r`$2d\sin\theta = \frac{nh}{\sqrt{2meV}}$`,
          isCorrect: true,
          trapReason: r`ブラッグの経路差 $2d\sin\theta$ と加速電子のド・ブロイ波長 $\lambda=\frac{h}{\sqrt{2meV}}$ が正しく組み合わされている。`,
        },
        {
          id: "d",
          text: r`$2d\sin\theta = \frac{nhc}{eV}$`,
          isCorrect: false,
          trapReason: r`$\frac{hc}{eV}$ は連続X線の最短波長であり、質量 $m$ をもつ加速電子のド・ブロイ波長は $\frac{h}{\sqrt{2meV}}$ である。`,
        },
      ],
      coreExplanation: r`格子面間隔 $d$ の隣り合う結晶面に角 $\theta$ で入射した波の経路差は、往復で $2d\sin\theta$ となる（ブラッグの条件）。
$$2d\sin\theta = n\lambda$$
ここに加速電子のド・ブロイ波長 $\lambda = \frac{h}{\sqrt{2meV}}$ を代入すると、
$$2d\sin\theta = \frac{nh}{\sqrt{2meV}}$$`,
    },
    {
      variantId: "v3",
      question: r`静止状態から電圧 $V = 150\text{ V}$ で加速された電子のド・ブロイ波長 $\lambda$ はおよそいくらか。$h = 6.6\times 10^{-34}\text{ J}\cdot\text{s}$、$m = 9.1\times 10^{-31}\text{ kg}$、$e = 1.6\times 10^{-19}\text{ C}$ とする。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda \approx 1.4\times 10^{-10}\text{ m}$`,
          isCorrect: false,
          trapReason: r`根号の中の係数 $2$ を落として $\frac{h}{\sqrt{meV}}$ としたため、正しい値の $\sqrt{2}$ 倍になっている。`,
        },
        {
          id: "b",
          text: r`$\lambda \approx 8.3\times 10^{-9}\text{ m}$`,
          isCorrect: false,
          trapReason: r`光子（X線）の波長公式 $\frac{hc}{eV}$ を使って計算した値であり、電子の物質波には適用できない。`,
        },
        {
          id: "c",
          text: r`$\lambda \approx 1.0\times 10^{-11}\text{ m}$`,
          isCorrect: false,
          trapReason: r`桁数が1桁小さい。$10^{-34} / 10^{-24} = 10^{-10}\text{ m}$（約 $1\text{ \AA}$）となる。`,
        },
        {
          id: "d",
          text: r`$\lambda \approx 1.0\times 10^{-10}\text{ m}$`,
          isCorrect: true,
          trapReason: r`$\sqrt{2meV} \approx 6.61\times 10^{-24}\text{ kg}\cdot\text{m/s}$ より $\lambda \approx 1.0\times 10^{-10}\text{ m}$（$1.0\text{ \AA}$）となる。`,
        },
      ],
      coreExplanation: r`ド・ブロイ波長の公式 $\lambda = \frac{h}{\sqrt{2meV}}$ の根号内を先に計算する。
$$2meV = 2\times 9.1\times 10^{-31}\times 1.6\times 10^{-19}\times 150 = 43.68\times 10^{-48}$$
$6.6^2 = 43.56$ に非常に近いため、$\sqrt{2meV} \approx 6.61\times 10^{-24}\text{ kg}\cdot\text{m/s}$。したがって
$$\lambda = \frac{6.6\times 10^{-34}}{6.61\times 10^{-24}} \approx 1.0\times 10^{-10}\text{ m}\ (1.0\text{ \AA})$$`,
    },
  ],
  "AT-05": [
    {
      variantId: "v2",
      question: r`ボーアの水素原子モデルにおいて、無限遠を静電エネルギー（位置エネルギー）の基準とする。電子が半径 $r_n$ の円軌道を速さ $v_n$ で運動しているとき、運動エネルギー $K_n$、静電エネルギー $U_n$、全エネルギー $E_n$ の関係として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$E_n = +K_n = -\frac{1}{2}U_n$`,
          isCorrect: false,
          trapReason: r`束縛状態にある電子の全エネルギーは負であり、$U_n = -2K_n$ のため $E_n = K_n + U_n = -K_n < 0$ となる。`,
        },
        {
          id: "b",
          text: r`$E_n = -\frac{3}{2}K_n$、$U_n = -\frac{5}{2}K_n$`,
          isCorrect: false,
          trapReason: r`クーロン力＝向心力から $K_n = \frac{ke^2}{2r_n}$ となり、$U_n = -\frac{ke^2}{r_n}$ との比は正確に $-2 : 1$ である。`,
        },
        {
          id: "c",
          text: r`$U_n = -K_n$、$E_n = 0$`,
          isCorrect: false,
          trapReason: r`$E_n = 0$ は無限遠まで電離する境界状態であり、原子核に束縛されている軌道電子は $E_n < 0$ を満たす。`,
        },
        {
          id: "d",
          text: r`$U_n = -2K_n$、$E_n = -K_n = \frac{1}{2}U_n$`,
          isCorrect: true,
          trapReason: r`円運動の式より $K_n=\frac{ke^2}{2r_n}$、静電エネ $U_n=-\frac{ke^2}{r_n}$ となるため $U_n=-2K_n,\ E_n=-K_n$ が成り立つ。`,
        },
      ],
      coreExplanation: r`円運動の運動方程式 $m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2}$ の両辺に $\frac{r_n}{2}$ を掛けると、
$$K_n = \frac{1}{2}mv_n^2 = \frac{ke^2}{2r_n}$$
一方、無限遠基準の静電エネルギーは $U_n = -\frac{ke^2}{r_n} = -2K_n$ である。したがって全エネルギーは
$$E_n = K_n + U_n = K_n - 2K_n = -K_n = \frac{1}{2}U_n < 0$$`,
    },
    {
      variantId: "v3",
      question: r`ボーアの水素原子モデルで、基底状態（$n=1$）の軌道半径を $r_1$、速さを $v_1$、全エネルギーを $E_1 = -13.6\text{ eV}$ とする。$n=2$ の状態における $(r_2, v_2, E_2, K_2)$（$K_2$ は運動エネルギー）の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$(2r_1,\ \frac{v_1}{2},\ -6.8\text{ eV},\ +6.8\text{ eV})$`,
          isCorrect: false,
          trapReason: r`$r_n \propto n^2$ かつ $E_n \propto -\frac{1}{n^2}$ なので、$n=2$ では半径は $4r_1$、全エネルギーは $-3.4\text{ eV}$ になる。`,
        },
        {
          id: "b",
          text: r`$(4r_1,\ \frac{v_1}{2},\ -3.4\text{ eV},\ +3.4\text{ eV})$`,
          isCorrect: true,
          trapReason: r`$r_2=2^2 r_1=4r_1$、$v_2=\frac{v_1}{2}$、$E_2=\frac{-13.6}{4}=-3.4\text{ eV}$、そして $K_2=-E_2=+3.4\text{ eV}$ がすべて一致する。`,
        },
        {
          id: "c",
          text: r`$(4r_1,\ \frac{v_1}{4},\ -3.4\text{ eV},\ +3.4\text{ eV})$`,
          isCorrect: false,
          trapReason: r`速さは $v_n \propto \frac{1}{n}$ なので $v_2 = \frac{v_1}{2}$ である。$v_2 = \frac{v_1}{4}$ では $K_2$ が $K_1$ の $\frac{1}{16}$ になり矛盾する。`,
        },
        {
          id: "d",
          text: r`$(4r_1,\ \frac{v_1}{2},\ -3.4\text{ eV},\ -3.4\text{ eV})$`,
          isCorrect: false,
          trapReason: r`運動エネルギー $K_2 = \frac{1}{2}mv_2^2$ は必ず正の値である。全エネルギー $E_2$ と符号が反転している（$K_2 = -E_2$）。`,
        },
      ],
      coreExplanation: r`$r_n \propto n^2$、$v_n \propto \frac{1}{n}$、$E_n \propto -\frac{1}{n^2}$、$K_n = -E_n$ に $n = 2$ を代入する。
- $r_2 = 2^2 r_1 = 4r_1$
- $v_2 = \frac{v_1}{2}$
- $E_2 = \frac{-13.6}{2^2} = -3.4\text{ eV}$
- $K_2 = -E_2 = +3.4\text{ eV}$（静電エネは $U_2 = -6.8\text{ eV}$）`,
    },
  ],
  "AT-06": [
    {
      variantId: "v2",
      question: r`$n=4$ の励起状態にある多数の水素原子が、遷移を繰り返して基底状態（$n=1$）まで落ちるとき、放出されうる異なる波長の光子は全部で何種類あるか。またそのうち、バルマー系列（$n=2$ へ遷移）に属するものは何種類か。`,
      choices: [
        {
          id: "a",
          text: r`全部で $3$ 種類、バルマー系列は $1$ 種類`,
          isCorrect: false,
          trapReason: r`$4\to 3\to 2\to 1$ の1段ずつの落下だけでなく、$4\to 2$ や $4\to 1$、$3\to 1$ の飛び越し遷移もすべて起こりうる。`,
        },
        {
          id: "b",
          text: r`全部で $6$ 種類、バルマー系列は $2$ 種類`,
          isCorrect: true,
          trapReason: r`4準位から2準位を選ぶ組合せ $ {}_4\mathrm{C}_2=6$ 種類のうち、下端が $n=2$ のものは $4\to 2$ と $3\to 2$ の2種類である。`,
        },
        {
          id: "c",
          text: r`全部で $6$ 種類、バルマー系列は $3$ 種類`,
          isCorrect: false,
          trapReason: r`バルマー系列は「終点（下端）」が $n=2$ の遷移を指す。$2\to 1$ は終点が $n=1$ なのでライマン系列である。`,
        },
        {
          id: "d",
          text: r`全部で $4$ 種類、バルマー系列は $2$ 種類`,
          isCorrect: false,
          trapReason: r`異なる2準位の組の総数は $ {}_4\mathrm{C}_2 = 6$ 通りであり、$n=4$ から出る3本に $n=3\to 2, 3\to 1, 2\to 1$ が加わる。`,
        },
      ],
      coreExplanation: r`異なる2つの準位 $(n', n)$（$4 \ge n' > n \ge 1$）を選ぶすべての組合せが放出光子の種類になる。
$$ {}_4\mathrm{C}_2 = \frac{4\times 3}{2} = 6\text{ 種類}$$
内訳を系列ごとに整理すると、
- ライマン系列（$n=1$ 終点）：$4\to 1,\ 3\to 1,\ 2\to 1$（3種類・紫外）
- **バルマー系列（$n=2$ 終点）：$4\to 2,\ 3\to 2$（2種類・可視）**
- パッシェン系列（$n=3$ 終点）：$4\to 3$（1種類・赤外）`,
    },
    {
      variantId: "v3",
      question: r`水素原子の $n=2 \to n=1$ 遷移で放出される光子の波長を $\lambda_1$、$n=3 \to n=2$ 遷移で放出される光子の波長を $\lambda_2$ とする。$n=3 \to n=1$ へ直接遷移するときに放出される光子の波長 $\lambda_3$ を $\lambda_1, \lambda_2$ で表した式として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda_3 = \lambda_1 + \lambda_2$`,
          isCorrect: false,
          trapReason: r`足し算が成り立つのは波長ではなくエネルギー（または振動数 $\nu_3 = \nu_1 + \nu_2$）である。`,
        },
        {
          id: "b",
          text: r`$\lambda_3 = \lambda_2 - \lambda_1$`,
          isCorrect: false,
          trapReason: r`$3\to 1$ のエネルギーは $2\to 1$ より大きいため、波長 $\lambda_3$ は $\lambda_1$ よりもさらに短くなる必要がある。`,
        },
        {
          id: "c",
          text: r`$\lambda_3 = \frac{\lambda_1 + \lambda_2}{2}$`,
          isCorrect: false,
          trapReason: r`相加平均では $\lambda_1 < \lambda_3 < \lambda_2$ となってしまい、エネルギー最大の直接遷移が最小波長になることと矛盾する。`,
        },
        {
          id: "d",
          text: r`$\lambda_3 = \frac{\lambda_1 \lambda_2}{\lambda_1 + \lambda_2}$`,
          isCorrect: true,
          trapReason: r`$\frac{hc}{\lambda_3}=\frac{hc}{\lambda_1}+\frac{hc}{\lambda_2}$ から逆数の和の公式となり、$\lambda_3 < \lambda_1 < \lambda_2$ を満たす。`,
        },
      ],
      coreExplanation: r`リッツの結合則より、遷移エネルギーの和が成り立つ。
$$E_3 - E_1 = (E_3 - E_2) + (E_2 - E_1)$$
各遷移を $\frac{hc}{\lambda}$ に置き換えて $hc$ で割ると、
$$\frac{1}{\lambda_3} = \frac{1}{\lambda_2} + \frac{1}{\lambda_1} = \frac{\lambda_1 + \lambda_2}{\lambda_1 \lambda_2} \implies \lambda_3 = \frac{\lambda_1 \lambda_2}{\lambda_1 + \lambda_2}$$`,
    },
  ],
  "AT-07": [
    {
      variantId: "v2",
      question: r`トリウム232（$ {}^{232}_{90}\mathrm{Th}$）が $\alpha$ 崩壊を $x$ 回、$\beta^-$ 崩壊を $y$ 回繰り返して安定な鉛208（$ {}^{208}_{82}\mathrm{Pb}$）になった。$(x, y)$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$(x, y) = (6, 4)$`,
          isCorrect: true,
          trapReason: r`質量数差 $232-208=24=4x$ より $x=6$、原子番号 $90-2(6)+y=82$ より $y=4$ が得られる。`,
        },
        {
          id: "b",
          text: r`$(x, y) = (6, 8)$`,
          isCorrect: false,
          trapReason: r`$\alpha$ 崩壊による原子番号の減少 $2x=12$ を反映せず、単純な原子番号差 $90-82=8$ を $\beta^-$ 崩壊の回数としている。`,
        },
        {
          id: "c",
          text: r`$(x, y) = (4, 6)$`,
          isCorrect: false,
          trapReason: r`$\alpha$ 崩壊と $\beta^-$ 崩壊の回数が逆になっている。$\alpha$ 崩壊が4回では質量数が $216$ にしかならない。`,
        },
        {
          id: "d",
          text: r`$(x, y) = (12, 16)$`,
          isCorrect: false,
          trapReason: r`$\alpha$ 粒子の質量数 $4$ ではなく原子番号 $2$ で質量数差 $24$ を割ってしまっている。`,
        },
      ],
      coreExplanation: r`次の反応式より、質量数→原子番号の順に確定する。
$$ {}^{232}_{90}\mathrm{Th} \to {}^{208}_{82}\mathrm{Pb} + x\,{}^4_2\mathrm{He} + y\,{}^0_{-1}\mathrm{e}$$
1. 質量数：$232 = 208 + 4x \implies 4x = 24 \implies x = 6$
2. 原子番号：$90 = 82 + 2(6) - y \implies 90 = 94 - y \implies y = 4$

検算：$90 - 12 + 4 = 82$。`,
    },
    {
      variantId: "v3",
      question: r`半減期が $T = 10$ 日である放射性同位体がある。はじめにあった原子核の個数を $N_0$ としたとき、$30$ 日経過後に崩壊せずに残っている個数 $N$ と、その $30$ 日間に崩壊した個数 $N_{\text{崩壊}}$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$N = \frac{1}{6}N_0$、$N_{\text{崩壊}} = \frac{5}{6}N_0$`,
          isCorrect: false,
          trapReason: r`半減期3回後の残存率は $\frac{1}{2\times 3}=\frac{1}{6}$ ではなく、指数関数的減衰 $\left(\frac{1}{2}\right)^3=\frac{1}{8}$ である。`,
        },
        {
          id: "b",
          text: r`$N = \frac{7}{8}N_0$、$N_{\text{崩壊}} = \frac{1}{8}N_0$`,
          isCorrect: false,
          trapReason: r`残存した個数と崩壊した個数が入れ替わっている。半減期を経るごとに残る割合は小さくなる。`,
        },
        {
          id: "c",
          text: r`$N = \frac{1}{8}N_0$、$N_{\text{崩壊}} = \frac{7}{8}N_0$`,
          isCorrect: true,
          trapReason: r`$\frac{30}{10}=3$ 回半減して残存数は $\left(\frac{1}{2}\right)^3 N_0 = \frac{1}{8}N_0$、崩壊数は $N_0-\frac{1}{8}N_0=\frac{7}{8}N_0$ である。`,
        },
        {
          id: "d",
          text: r`$N = \frac{1}{4}N_0$、$N_{\text{崩壊}} = \frac{3}{4}N_0$`,
          isCorrect: false,
          trapReason: r`$\frac{1}{4}N_0$ は半減期2回（$20$ 日）経過後の個数であり、$30$ 日後はもう1回半分になる。`,
        },
      ],
      coreExplanation: r`経過時間 $t = 30$ 日は半減期 $T = 10$ 日の $\frac{30}{10} = 3$ 回分にあたる。
- 残っている個数：
$$N = N_0\left(\frac{1}{2}\right)^{30/10} = N_0\left(\frac{1}{2}\right)^3 = \frac{1}{8}N_0$$
- 崩壊した個数：
$$N_{\text{崩壊}} = N_0 - N = N_0 - \frac{1}{8}N_0 = \frac{7}{8}N_0$$`,
    },
  ],
  "AT-08": [
    {
      variantId: "v2",
      question: r`核反応前の全質量を $M_{\text{前}}$、反応後の全質量を $M_{\text{後}}$、反応前の全結合エネルギーを $B_{\text{前}}$、反応後の全結合エネルギーを $B_{\text{後}}$ とする。この核反応で外部へ放出されるエネルギー $Q$（$Q > 0$ が発熱反応）の表し方として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$Q = (M_{\text{後}} - M_{\text{前}})c^2 = B_{\text{後}} - B_{\text{前}}$`,
          isCorrect: false,
          trapReason: r`発熱反応では質量が減少するため $M_{\text{前}} > M_{\text{後}}$ となる。質量差は前−後にとらなければ正にならない。`,
        },
        {
          id: "b",
          text: r`$Q = (M_{\text{前}} - M_{\text{後}})c^2 = B_{\text{前}} - B_{\text{後}}$`,
          isCorrect: false,
          trapReason: r`発熱反応で安定化すると結合エネルギーは大きくなる（$B_{\text{後}} > B_{\text{前}}$）ため、結合エネルギー差は後−前になる。`,
        },
        {
          id: "c",
          text: r`$Q = (M_{\text{前}} - M_{\text{後}})c^2 = B_{\text{後}} - B_{\text{前}}$`,
          isCorrect: true,
          trapReason: r`反応で失われた質量がエネルギーに変わり、結合がより強くなるため $(M_{\text{前}}-M_{\text{後}})c^2 = B_{\text{後}}-B_{\text{前}}$ が成立する。`,
        },
        {
          id: "d",
          text: r`$Q = (M_{\text{後}} - M_{\text{前}})c^2 = B_{\text{前}} - B_{\text{後}}$`,
          isCorrect: false,
          trapReason: r`質量差と結合エネルギー差の両方の符号が逆であり、これは外部から吸収されるエネルギーを表す式になっている。`,
        },
      ],
      coreExplanation: r`構成核子の総質量を $M_{\text{核子}}$ とすると、結合エネルギーは $B = (M_{\text{核子}} - M)c^2$ と定義される。
反応前後で核子の総数（陽子数・中性子数）は保存されるので $M_{\text{核子}}$ は消去でき、
$$B_{\text{後}} - B_{\text{前}} = (M_{\text{核子}} - M_{\text{後}})c^2 - (M_{\text{核子}} - M_{\text{前}})c^2 = (M_{\text{前}} - M_{\text{後}})c^2 = Q$$
発熱反応（$Q > 0$）では、**質量は減り、結合エネルギーは増える**。`,
    },
    {
      variantId: "v3",
      question: r`核反応 $ {}^7_3\mathrm{Li} + {}^1_1\mathrm{H} \to 2\,{}^4_2\mathrm{He}$ において、各原子（中性原子）の質量を $ {}^7_3\mathrm{Li}$：$7.0160\text{ u}$、$ {}^1_1\mathrm{H}$：$1.0078\text{ u}$、$ {}^4_2\mathrm{He}$：$4.0026\text{ u}$ とする（電子の質量は反応の前後で打ち消し合う）。$1\text{ u}\cdot c^2 = 931\text{ MeV}$ として、放出エネルギー $Q$ はおよそいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$Q \approx 17.3\text{ MeV}$`,
          isCorrect: true,
          trapReason: r`質量減少 $\Delta M = 8.0238 - 8.0052 = 0.0186\text{ u}$ に $931\text{ MeV/u}$ を掛けて $17.3\text{ MeV}$ が得られる。`,
        },
        {
          id: "b",
          text: r`$Q \approx -17.3\text{ MeV}$`,
          isCorrect: false,
          trapReason: r`反応前の方が質量が大きく、その減少分が放出エネルギーとなる発熱反応なので $Q = (M_{\text{前}}-M_{\text{後}})c^2 > 0$ である。`,
        },
        {
          id: "c",
          text: r`$Q \approx 3.74\times 10^3\text{ MeV}$`,
          isCorrect: false,
          trapReason: r`生成する $ {}^4_2\mathrm{He}$ は2個であるため、$M_{\text{後}} = 2\times 4.0026 = 8.0052\text{ u}$ と2倍にして差し引く必要がある。`,
        },
        {
          id: "d",
          text: r`$Q \approx 8.7\text{ MeV}$`,
          isCorrect: false,
          trapReason: r`この値は $ {}^4_2\mathrm{He}$ 1個あたりに分けたエネルギーであり、核反応1回あたりの放出エネルギー $Q$ は $17.3\text{ MeV}$ である。`,
        },
      ],
      coreExplanation: r`反応前後それぞれの全質量をまず合計する。
- $M_{\text{前}} = 7.0160 + 1.0078 = 8.0238\text{ u}$
- $M_{\text{後}} = 2\times 4.0026 = 8.0052\text{ u}$

質量減少 $\Delta M = M_{\text{前}} - M_{\text{後}} = 0.0186\text{ u}$ だから、放出エネルギーは
$$Q = \Delta M\cdot c^2 = 0.0186\times 931 \approx 17.3\text{ MeV}$$`,
    },
  ],
};

import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const ATOM_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "AT-01": [
    {
      variantId: "v2",
      question: r`ある金属表面に振動数 $\nu$ の光を当て、横軸に $\nu$、縦軸に阻止電圧 $V_0$ をとった直線グラフを描いた。電気素量を $e$、プランク定数を $h$、この金属の仕事関数を $W$ とするとき、直線の傾きと縦軸切片の絶対値を読み取る最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$eV_0 = h\nu - W$ を $V_0 = h\nu - W$ と変形し、横軸 $\nu$・縦軸 $V_0$ の傾きと切片の絶対値を読む。`,
          isCorrect: false,
          trapReason: r`傾き $h$・切片 $-W$ となるのは縦軸が $K_{\max}$ のときである。縦軸が電圧 $V_0$ なので $eV_0 = h\nu - W$ の両辺を $e$ で割る必要がある。`,
        },
        {
          id: "b",
          text: r`$eV_0 = h\nu - W$ を $V_0 = eh\nu - eW$ と変形し、横軸 $\nu$・縦軸 $V_0$ の傾きと切片の絶対値を読む。`,
          isCorrect: false,
          trapReason: r`最大運動エネルギーは $eV_0$ なので、$V_0$ について解くときは $e$ を掛けるのではなく $e$ で割る。`,
        },
        {
          id: "c",
          text: r`$eV_0 = h\nu - W$ を $V_0 = \frac{h}{e}\nu - W$ と変形し、縦軸 $V_0$ の傾きと切片の絶対値を読む。`,
          isCorrect: false,
          trapReason: r`左辺を $e$ で割るときは定数項の $-W$ も同じ $e$ で割り、電圧の次元をもつ $-\frac{W}{e}$ としなければならない。`,
        },
        {
          id: "d",
          text: r`$eV_0 = h\nu - W$ を $V_0 = \frac{h}{e}\nu - \frac{W}{e}$ と変形し、傾きと切片の絶対値を読む。`,
          isCorrect: true,
          trapReason: r`阻止電圧と最大運動エネルギーの関係 $eV_0 = K_{\max}$ を使って $V_0$ の1次関数に正しく変形できている。`,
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
      question: r`仕事関数 $W = 2.2\text{ eV}$ の金属表面に、1個あたり $5.4\text{ eV}$ のエネルギーを持つ単色光を当てた。このときの阻止電圧 $V_0$ と、光の振動数を変えずに光の強さ（単位時間あたりの光子数）だけを2倍にしたときの阻止電圧 $V_0'$ を求める最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$eV_0 = h\nu - W$ を立て、光の強さ増加は光子数のみで光子1個の $h\nu$ は不変と整理する。`,
          isCorrect: true,
          trapReason: r`最大運動エネルギーから阻止電圧を求め、同じ振動数の光が強くなっても光子1個のエネルギーは変わらないと正しく切り分けている。`,
        },
        {
          id: "b",
          text: r`$eV_0 = h\nu - W$ を立て、光の強さを2倍にすると電子1個が得る $h\nu$ も2倍と整理する。`,
          isCorrect: false,
          trapReason: r`光の強さを2倍にすると増えるのは単位時間あたりの光電子数（飽和光電流）であり、光子1個のエネルギー $h\nu$ は変わらない。`,
        },
        {
          id: "c",
          text: r`$eV_0 = h\nu + W$ を立て、光の強さの変化は阻止電圧に影響を与えないと整理する。`,
          isCorrect: false,
          trapReason: r`仕事関数 $W$ は電子を金属外へ取り出すために必要なエネルギーなので、光子エネルギー $h\nu$ から差し引く。`,
        },
        {
          id: "d",
          text: r`$eV_0 = h\nu - W$ を立て、光子数が2倍になると仕事関数 $W$ が半分になると整理する。`,
          isCorrect: false,
          trapReason: r`仕事関数 $W$ は金属の種類で決まる固有の量であり、光の強さや光子数によっては変化しない。`,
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
      question: r`X線管の加速電圧を $V = 30\text{ kV}$ に設定した。プランク定数 $h = 6.6\times 10^{-34}\text{ J}\cdot\text{s}$、光速 $c = 3.0\times 10^8\text{ m/s}$、電気素量 $e = 1.6\times 10^{-19}\text{ C}$ とするとき、連続X線の最短波長 $\lambda_{\min}$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{hc}{\lambda_{\min}} = eV$ を立て、電圧を $V = 3.0\times 10^4\text{ V}$ に換算してから $\lambda_{\min}$ を求める。`,
          isCorrect: true,
          trapReason: r`電子の全運動エネルギー $eV$ が1個の光子になる条件を立て、$\text{kV}$ を $\text{V}$ に単位換算して代入する正しい初手である。`,
        },
        {
          id: "b",
          text: r`$\frac{hc}{\lambda_{\min}} = eV$ を立て、電圧に $V = 30\text{ V}$ を代入して $\lambda_{\min}$ を求める。`,
          isCorrect: false,
          trapReason: r`SI単位の定数 $h, c, e$ に合わせるため、$30\text{ kV} = 3.0\times 10^4\text{ V}$ と $\text{k}$（$10^3$）を換算する必要がある。`,
        },
        {
          id: "c",
          text: r`$\frac{hc}{\lambda_{\min}} = 2eV$ を立て、電圧を $V = 3.0\times 10^4\text{ V}$ に換算してから $\lambda_{\min}$ を求める。`,
          isCorrect: false,
          trapReason: r`電圧 $V$ で加速された電子1個の運動エネルギーは $eV$ であり、係数 $2$ を掛ける根拠はない。`,
        },
        {
          id: "d",
          text: r`$\frac{h\lambda_{\min}}{c} = eV$ を立て、電圧を $V = 3.0\times 10^4\text{ V}$ に換算してから $\lambda_{\min}$ を求める。`,
          isCorrect: false,
          trapReason: r`光子の振動数は $\nu = \frac{c}{\lambda}$ なので、エネルギーは $\frac{hc}{\lambda_{\min}}$ と波長に反比例する。`,
        },
      ],
      coreExplanation: r`最短波長の条件 $\frac{hc}{\lambda_{\min}} = eV$ に、$V = 30\text{ kV} = 3.0\times 10^4\text{ V}$ を単位に注意して代入する。
$$\lambda_{\min} = \frac{hc}{eV} = \frac{6.6\times 10^{-34}\times 3.0\times 10^8}{1.6\times 10^{-19}\times 3.0\times 10^4} = \frac{1.98\times 10^{-25}}{4.8\times 10^{-15}}$$
$$\approx 0.413\times 10^{-10}\text{ m} \approx 4.1\times 10^{-11}\text{ m}\ (0.41\text{ \AA})$$`,
    },
    {
      variantId: "v3",
      question: r`X線管の加速電圧 $V$ を一定に保ったまま、陽極金属を原子番号 $Z_1$ の金属から、より原子番号の大きい金属（$Z_2 > Z_1$）に取り替えた（両金属とも固有X線を励起するのに十分な電圧が加わっている）。連続X線の最短波長 $\lambda_{\min}$ と、L殻からK殻への遷移で出る固有X線（K$\alpha$線）の波長 $\lambda_K$ の変化を調べる最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda_{\min} = \frac{hc}{\Delta E}$ と $\lambda_K = \frac{hc}{\Delta E}$ を立て、どちらも原子番号 $Z$ の準位差で比べる。`,
          isCorrect: false,
          trapReason: r`連続X線の最短波長 $\lambda_{\min}=\frac{hc}{eV}$ は加速電圧 $V$ のみで決まり、陽極金属の原子番号 $Z$ には依存しない。`,
        },
        {
          id: "b",
          text: r`$\lambda_{\min} = \frac{hc}{eV}$ は $V$ で決まると切り分け、$\lambda_K = \frac{hc}{\Delta E}$ を $Z$ に伴う準位差で比べる。`,
          isCorrect: true,
          trapReason: r`連続X線最短波長は電圧依存、固有X線は陽極原子の内殻準位差依存と正しく切り分け、原子番号 $Z$ の影響を調べられる。`,
        },
        {
          id: "c",
          text: r`$\lambda_K = \frac{hc}{eV}$ は $V$ で決まると切り分け、$\lambda_{\min} = \frac{hc}{\Delta E}$ を $Z$ に伴う準位差で比べる。`,
          isCorrect: false,
          trapReason: r`2つの波長の決定要因が入れ替わっている。$V$ だけで決まるのが $\lambda_{\min}$、陽極金属の準位差で決まるのが $\lambda_K$ である。`,
        },
        {
          id: "d",
          text: r`$\lambda_{\min} = \frac{hc}{eV}$ は $V$ で決まると切り分け、$Z$ が大きいほど核引力が弱まり $\Delta E$ が縮むと置く。`,
          isCorrect: false,
          trapReason: r`原子番号 $Z$ が大きいほど原子核の正電荷 $+Ze$ によるクーロン引力は強まり、内殻のエネルギー準位差 $\Delta E$ は広がる。`,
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
      question: r`波長 $\lambda$ のX線光子が静止電子（質量 $m$）と弾性衝突し、元の進行方向と真逆（散乱角 $180^\circ$）に波長 $\lambda'$ の光子として散乱された。$\lambda' \approx \lambda$ と近似できるとき、波長変化 $\lambda' - \lambda$ を導く最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`入射方向を正に $\frac{h}{\lambda} = \frac{h}{\lambda'} + mv$ と置き、エネルギー保存 $\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ と連立する。`,
          isCorrect: false,
          trapReason: r`散乱光子は入射方向と真逆（負の向き）へ跳ね返るため、右辺の散乱光子の運動量は $-\frac{h}{\lambda'}$ と負符号を付ける必要がある。`,
        },
        {
          id: "b",
          text: r`入射方向を正に $\frac{h}{\lambda} = -\frac{h}{\lambda'} + mv$ と置き、エネルギー保存 $\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ と連立する。`,
          isCorrect: true,
          trapReason: r`1次元衝突の符号付き運動量保存とエネルギー保存を正しく連立しており、近似 $\lambda' \approx \lambda$ を用いて波長変化を導ける。`,
        },
        {
          id: "c",
          text: r`散乱光子の運動量を除いた $\frac{h}{\lambda} = mv$ と置き、エネルギー保存 $\frac{hc}{\lambda} = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$ と連立する。`,
          isCorrect: false,
          trapReason: r`散乱後の光子も運動量 $-\frac{h}{\lambda'}$ を持ち去るため、運動量保存式に散乱光子の項を含める必要がある。`,
        },
        {
          id: "d",
          text: r`入射方向を正に $\frac{h}{\lambda} = -\frac{h}{\lambda'} + mv$ と置き、反跳電子の運動項を除いた $\frac{hc}{\lambda} = \frac{hc}{\lambda'}$ と連立する。`,
          isCorrect: false,
          trapReason: r`電子が反跳して運動エネルギー $\frac{1}{2}mv^2$ を得るため、エネルギー保存式からその項を除くと波長変化が $0$ になる。`,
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
      question: r`波長 $\lambda$ のX線光子が静止電子に衝突し、散乱角 $\theta = 60^\circ$ で波長 $\lambda'$ として散乱された。コンプトン波長を $\frac{h}{mc} \approx 2.4\times 10^{-12}\text{ m}$ とするとき、波長変化 $\Delta\lambda = \lambda' - \lambda$ と光子のエネルギー変化 $\Delta E$ の符号を求める最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\Delta\lambda = \frac{h}{mc}(1 + \cos\theta)$ に $\theta = 60^\circ$ を代入し、$E = \frac{hc}{\lambda}$ の増減から $\Delta E$ の符号を調べる。`,
          isCorrect: false,
          trapReason: r`コンプトン散乱の波長変化の式は $1 + \cos\theta$ ではなく $1 - \cos\theta$ である（$\theta = 0^\circ$ で $\Delta\lambda = 0$）。`,
        },
        {
          id: "b",
          text: r`$\Delta\lambda = \frac{h}{mc}(1 - \cos\theta)$ に $\theta = 60^\circ$ を代入し、$E = hc\lambda$ の増減から $\Delta E$ の符号を調べる。`,
          isCorrect: false,
          trapReason: r`光子1個のエネルギーは波長に比例する $hc\lambda$ ではなく、波長に反比例する $E = \frac{hc}{\lambda}$ である。`,
        },
        {
          id: "c",
          text: r`$\Delta\lambda = \frac{h}{mc}(1 - \cos\theta)$ に $\theta = 60^\circ$ を代入し、$E = \frac{hc}{\lambda}$ の増減から $\Delta E$ の符号を調べる。`,
          isCorrect: true,
          trapReason: r`正しいコンプトン散乱の式で $\Delta\lambda$ を出し、波長とエネルギーの反比例関係から $\Delta E$ の符号を正確に判定できる。`,
        },
        {
          id: "d",
          text: r`$\Delta\lambda = \frac{h}{mc}(1 - \sin\theta)$ に $\theta = 60^\circ$ を代入し、$E = \frac{hc}{\lambda}$ の増減から $\Delta E$ の符号を調べる。`,
          isCorrect: false,
          trapReason: r`角度依存の因子は $\sin\theta$ ではなく $\cos\theta$ であり、$\theta = 0^\circ$ で $\Delta\lambda = 0$・$\theta = 180^\circ$ で最大となる。`,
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
      question: r`電圧 $V$ で加速した電子線（質量 $m$、電気量の大きさ $e$）を、格子面間隔 $d$ の結晶に、結晶面となす角 $\theta$ で入射させた。$n$ 次（$n=1,2,\dots$）の強い反射（ブラッグ反射）が観測される条件式を立てる最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`往復の経路差を $2d\cos\theta$ と置き、電子のド・ブロイ波長 $\lambda = \frac{h}{\sqrt{2meV}}$ で $2d\cos\theta = n\lambda$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\theta$ が結晶面とのなす角で定義されているとき、隣り合う格子面での反射波の経路差は $2d\cos\theta$ ではなく $2d\sin\theta$ である。`,
        },
        {
          id: "b",
          text: r`片道分の経路差を $d\sin\theta$ と置き、電子のド・ブロイ波長 $\lambda = \frac{h}{\sqrt{2meV}}$ で $d\sin\theta = n\lambda$ を立てる。`,
          isCorrect: false,
          trapReason: r`深い面で反射する波は入射時と反射時の両方で $d\sin\theta$ だけ長く進むため、経路差は係数 $2$ を付けた $2d\sin\theta$ である。`,
        },
        {
          id: "c",
          text: r`往復の経路差を $2d\sin\theta$ と置き、電子のド・ブロイ波長 $\lambda = \frac{h}{\sqrt{2meV}}$ で $2d\sin\theta = n\lambda$ を立てる。`,
          isCorrect: true,
          trapReason: r`ブラッグ反射の経路差 $2d\sin\theta$ と加速電子の物質波波長 $\frac{h}{\sqrt{2meV}}$ を正しく組み合わせて立式している。`,
        },
        {
          id: "d",
          text: r`往復の経路差を $2d\sin\theta$ と置き、連続X線の最短波長式 $\lambda = \frac{hc}{eV}$ で $2d\sin\theta = n\lambda$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\frac{hc}{eV}$ は連続X線（光子）の最短波長であり、質量 $m$ をもつ加速電子のド・ブロイ波長は $\frac{h}{\sqrt{2meV}}$ である。`,
        },
      ],
      coreExplanation: r`格子面間隔 $d$ の隣り合う結晶面に角 $\theta$ で入射した波の経路差は、往復で $2d\sin\theta$ となる（ブラッグの条件）。
$$2d\sin\theta = n\lambda$$
ここに加速電子のド・ブロイ波長 $\lambda = \frac{h}{\sqrt{2meV}}$ を代入すると、
$$2d\sin\theta = \frac{nh}{\sqrt{2meV}}$$`,
    },
    {
      variantId: "v3",
      question: r`静止状態から電圧 $V = 150\text{ V}$ で加速された電子について考える。$h = 6.6\times 10^{-34}\text{ J}\cdot\text{s}$、$m = 9.1\times 10^{-31}\text{ kg}$、$e = 1.6\times 10^{-19}\text{ C}$ とするとき、ド・ブロイ波長 $\lambda$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$mv^2 = eV$ から $p = \sqrt{meV}$ を得て、$\lambda = \frac{h}{p}$ に各定数と $V = 150\text{ V}$ を代入する。`,
          isCorrect: false,
          trapReason: r`正しくは $\frac{1}{2}mv^2 = eV$ より $mv = \sqrt{2meV}$ であり、根号内の係数 $2$ が抜けると結果が $\sqrt{2}$ 倍ずれる。`,
        },
        {
          id: "b",
          text: r`光子の波長式 $\lambda = \frac{hc}{eV}$ を選び、$h$ と光速 $c = 3.0\times 10^8\text{ m/s}$ を用いて $eV$ で割る。`,
          isCorrect: false,
          trapReason: r`$\frac{hc}{eV}$ は光子（X線）の波長式であり、質量 $m$ をもつ電子の物質波の波長計算には使えない。`,
        },
        {
          id: "c",
          text: r`$\frac{1}{2}mv^2 = eV$ から $p = 2meV$ を得て、$\lambda = \frac{h}{p}$ に各定数と $V = 150\text{ V}$ を代入する。`,
          isCorrect: false,
          trapReason: r`$2meV$ は運動量の2乗 $(mv)^2$ に等しいため、平方根をとらないと次元が合わない。`,
        },
        {
          id: "d",
          text: r`$\frac{1}{2}mv^2 = eV$ から $p = \sqrt{2meV}$ を得て、$\lambda = \frac{h}{p}$ に各定数と $V = 150\text{ V}$ を代入する。`,
          isCorrect: true,
          trapReason: r`電子の運動エネルギーから運動量を正しく導き、物質波の定義式へ代入する正しい計算手順になっている。`,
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
      question: r`ボーアの水素原子モデルにおいて、無限遠を静電エネルギー（位置エネルギー）の基準とする。電子が半径 $r_n$ の円軌道を速さ $v_n$ で運動しているとき、運動エネルギー $K_n$、静電エネルギー $U_n$、全エネルギー $E_n$ の関係を導く最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`円運動の式から $K_n = \frac{ke^2}{r_n}$ と出し、静電エネルギーを $U_n = +\frac{ke^2}{r_n}$ と置いて $E_n = K_n + U_n$ を求める。`,
          isCorrect: false,
          trapReason: r`向心力式に $\frac{r_n}{2}$ を掛けるため $K_n = \frac{ke^2}{2r_n}$ であり、引力による無限遠基準の静電エネルギーは負になる。`,
        },
        {
          id: "b",
          text: r`円運動の式から $K_n = \frac{ke^2}{2r_n}$ と出し、静電エネルギーを $U_n = -\frac{ke^2}{2r_n}$ と置いて $E_n = K_n + U_n$ を求める。`,
          isCorrect: false,
          trapReason: r`点電荷どうしの無限遠基準の静電エネルギーには分母の係数 $2$ は付かず、$U_n = -\frac{ke^2}{r_n}$ である。`,
        },
        {
          id: "c",
          text: r`円運動の式から $K_n = \frac{ke^2}{r_n}$ と出し、静電エネルギーを $U_n = -\frac{ke^2}{r_n}$ と置いて $E_n = K_n + U_n$ を求める。`,
          isCorrect: false,
          trapReason: r`$K_n = \frac{1}{2}mv_n^2$ なので向心力式 $mv_n^2 = \frac{ke^2}{r_n}$ から導かれる運動エネルギーは $\frac{ke^2}{2r_n}$ である。`,
        },
        {
          id: "d",
          text: r`円運動の式から $K_n = \frac{ke^2}{2r_n}$ と出し、静電エネルギーを $U_n = -\frac{ke^2}{r_n}$ と置いて $E_n = K_n + U_n$ を求める。`,
          isCorrect: true,
          trapReason: r`運動エネルギー $\frac{ke^2}{2r_n}$ と静電エネルギー $-\frac{ke^2}{r_n}$ を正確に表すことで、$U_n = -2K_n$ と $E_n = -K_n$ が導かれる。`,
        },
      ],
      coreExplanation: r`円運動の運動方程式 $m\frac{v_n^2}{r_n} = k\frac{e^2}{r_n^2}$ の両辺に $\frac{r_n}{2}$ を掛けると、
$$K_n = \frac{1}{2}mv_n^2 = \frac{ke^2}{2r_n}$$
一方、無限遠基準の静電エネルギーは $U_n = -\frac{ke^2}{r_n} = -2K_n$ である。したがって全エネルギーは
$$E_n = K_n + U_n = K_n - 2K_n = -K_n = \frac{1}{2}U_n < 0$$`,
    },
    {
      variantId: "v3",
      question: r`ボーアの水素原子モデルで、基底状態（$n=1$）の軌道半径を $r_1$、速さを $v_1$、全エネルギーを $E_1 = -13.6\text{ eV}$ とする。$n=2$ の状態における $(r_2, v_2, E_2, K_2)$（$K_2$ は運動エネルギー）を求める最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$r_n \propto n^2$・$v_n \propto \frac{1}{n}$・$E_n \propto -\frac{1}{n^2}$ の比例則と $K_n = -E_n$ を用い、$n=2$ での倍率を立てる。`,
          isCorrect: true,
          trapReason: r`ボーアモデルの正しい量子数依存性と束縛状態の $K_n = -E_n > 0$ を揃えれば、4つの量を一気に正しく求められる。`,
        },
        {
          id: "b",
          text: r`$r_n \propto n$・$v_n \propto \frac{1}{n}$・$E_n \propto -\frac{1}{n}$ の比例則と $K_n = -E_n$ を用い、$n=2$ での倍率を立てる。`,
          isCorrect: false,
          trapReason: r`クーロン力＝向心力と量子条件を連立すると、半径は $n^2$ に比例し全エネルギーは $-\frac{1}{n^2}$ に比例する。`,
        },
        {
          id: "c",
          text: r`$r_n \propto n^2$・$v_n \propto \frac{1}{n^2}$・$E_n \propto -\frac{1}{n^2}$ の比例則と $K_n = -E_n$ を用い、$n=2$ での倍率を立てる。`,
          isCorrect: false,
          trapReason: r`量子条件 $v_n r_n \propto n$ より、$r_n \propto n^2$ と組み合わせると速さは $v_n \propto \frac{1}{n}$ となる。`,
        },
        {
          id: "d",
          text: r`$r_n \propto n^2$・$v_n \propto \frac{1}{n}$・$E_n \propto -\frac{1}{n^2}$ の比例則と $K_n = E_n$ を用い、$n=2$ での倍率を立てる。`,
          isCorrect: false,
          trapReason: r`運動エネルギー $K_n = \frac{1}{2}mv_n^2$ は正の値であり、負の全エネルギー $E_n$ とは符号が逆（$K_n = -E_n$）である。`,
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
      question: r`$n=4$ の励起状態にある多数の水素原子が、遷移を繰り返して基底状態（$n=1$）まで落ちるとき、放出されうる異なる波長の光子の総数と、そのうちバルマー系列に属する種類数を求める最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$4\to 3\to 2\to 1$ の1段ずつの落下だけを総数とし、$n=2$ を始点とする遷移をバルマー系列として数える。`,
          isCorrect: false,
          trapReason: r`多数の原子があるため飛び越し遷移もすべて起こり、またバルマー系列は始点ではなく終点（下端）が $n=2$ の遷移である。`,
        },
        {
          id: "b",
          text: r`4準位から異なる2つを選ぶ組合せ $ {}_4\mathrm{C}_2$ を総数とし、終点（下端）が $n=2$ の遷移を数え上げる。`,
          isCorrect: true,
          trapReason: r`異なる2準位の組がそれぞれ固有の波長に対応するため組合せ $ {}_4\mathrm{C}_2$ で漏れなく数え、下端が $n=2$ のものを抽出できる。`,
        },
        {
          id: "c",
          text: r`4準位から異なる2つを選ぶ組合せ $ {}_4\mathrm{C}_2$ を総数とし、始点または終点が $n=2$ の遷移を数え上げる。`,
          isCorrect: false,
          trapReason: r`バルマー系列は終点が $n=2$ の遷移を指すため、始点が $n=2$ の $2\to 1$（ライマン系列）は含めてはいけない。`,
        },
        {
          id: "d",
          text: r`始点が $n=4$ から直接落ちる遷移の本数だけを総数とし、終点が $n=2$ 以下の遷移をバルマー系列として数える。`,
          isCorrect: false,
          trapReason: r`途中の $n=3$ や $n=2$ からもさらに遷移が起きるため、$n=4$ 始点の遷移だけでは総数も内訳も不足する。`,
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
      question: r`水素原子の $n=2 \to n=1$ 遷移で放出される光子の波長を $\lambda_1$、$n=3 \to n=2$ 遷移で放出される光子の波長を $\lambda_2$ とする。$n=3 \to n=1$ へ直接遷移するときに放出される光子の波長 $\lambda_3$ を $\lambda_1, \lambda_2$ で表す最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`波長の和が成り立つと考え、$\lambda_3 = \lambda_1 + \lambda_2$ の関係式を立てて直接遷移の波長を求める。`,
          isCorrect: false,
          trapReason: r`加法性が成り立つのは波長ではなくエネルギー差（または振動数 $\nu_3 = \nu_1 + \nu_2$）である。`,
        },
        {
          id: "b",
          text: r`波長の差が成り立つと考え、$\lambda_3 = \lambda_2 - \lambda_1$ の関係式を立てて直接遷移の波長を求める。`,
          isCorrect: false,
          trapReason: r`エネルギーは逆数 $\frac{1}{\lambda}$ に比例するため、波長の引き算からは正しい直接遷移の波長は得られない。`,
        },
        {
          id: "c",
          text: r`遷移エネルギーの差 $E_3 - E_1 = (E_3 - E_2) - (E_2 - E_1)$ を立て、各差を $\frac{hc}{\lambda}$ に置き換える。`,
          isCorrect: false,
          trapReason: r`エネルギー準位の高さは $E_3 > E_2 > E_1$ なので、$n=3 \to 1$ のエネルギー差は2段階の差ではなく和 $(E_3 - E_2) + (E_2 - E_1)$ である。`,
        },
        {
          id: "d",
          text: r`遷移エネルギーの和 $E_3 - E_1 = (E_3 - E_2) + (E_2 - E_1)$ を立て、各差を $\frac{hc}{\lambda}$ に置き換える。`,
          isCorrect: true,
          trapReason: r`リッツの結合則をエネルギーの和で正しく立式し、$\frac{hc}{\lambda}$ を代入して逆数の和の関係へ導く定石である。`,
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
      question: r`トリウム232（$ {}^{232}_{90}\mathrm{Th}$）が $\alpha$ 崩壊を $x$ 回、$\beta^-$ 崩壊を $y$ 回繰り返して安定な鉛208（$ {}^{208}_{82}\mathrm{Pb}$）になった。回数 $(x, y)$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`右辺に $x\,{}^4_2\mathrm{He}$ と $y\,{}^0_{-1}\mathrm{e}$ を置き、先に $90 = 82 - y$、次に $232 = 208 + 4x$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\alpha$ 崩壊1回で原子番号が $2$ 減るため、$-2x$ の寄与を含めなければ $\beta^-$ 崩壊の回数は求まらない。`,
        },
        {
          id: "b",
          text: r`右辺に $x\,{}^2_4\mathrm{He}$ と $y\,{}^0_{-1}\mathrm{e}$ を置き、先に $232 = 208 + 2x$、次に $90 = 82 + 4x - y$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\alpha$ 粒子（$ {}^4_2\mathrm{He}$）の質量数は $4$、原子番号は $2$ であり、上下の数字が入れ替わっている。`,
        },
        {
          id: "c",
          text: r`右辺に $x\,{}^4_2\mathrm{He}$ と $y\,{}^0_{-1}\mathrm{e}$ を置き、先に $232 = 208 + 4x$、次に $90 = 82 + 2x - y$ を立てる。`,
          isCorrect: true,
          trapReason: r`質量数保存で $x$ を先に確定してから原子番号保存へ代入すれば、$\beta^-$ の符号も含めて確実に解ける。`,
        },
        {
          id: "d",
          text: r`右辺に $x\,{}^4_2\mathrm{He}$ と $y\,{}^0_{+1}\mathrm{e}$ を置き、先に $232 = 208 + 4x$、次に $90 = 82 + 2x + y$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\beta^-$ 崩壊で放出される粒子は電子 $ {}^0_{-1}\mathrm{e}$（電荷 $-1$）であり、陽電子 $ {}^0_{+1}\mathrm{e}$ ではない。`,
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
      question: r`半減期が $T = 10$ 日である放射性同位体がある。はじめにあった原子核の個数を $N_0$ としたとき、$30$ 日経過後に崩壊せずに残っている個数 $N$ と、その $30$ 日間に崩壊した個数 $N_{\text{崩壊}}$ を求める最初の一手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`半減期の回数 $k = \frac{t}{T}$ で割った $N = \frac{N_0}{2k}$ を残存数とし、崩壊した個数を $N_{\text{崩壊}} = N_0 - N$ と立てる。`,
          isCorrect: false,
          trapReason: r`放射性崩壊は回数 $k$ に反比例して減るのではなく、1回ごとに半分になる指数関数的な減衰 $\left(\frac{1}{2}\right)^k$ に従う。`,
        },
        {
          id: "b",
          text: r`指数減衰の式 $N = N_0\left(\frac{1}{2}\right)^{t/T}$ を残存数とし、崩壊した個数を $N_{\text{崩壊}} = N_0 - N$ と立てる。`,
          isCorrect: true,
          trapReason: r`残存する個数を指数減衰の公式で求め、初期個数から差し引いて崩壊した個数を得る正しい手順である。`,
        },
        {
          id: "c",
          text: r`指数減衰の式 $N_{\text{崩壊}} = N_0\left(\frac{1}{2}\right)^{t/T}$ を崩壊数とし、残存数を $N = N_0 - N_{\text{崩壊}}$ と立てる。`,
          isCorrect: false,
          trapReason: r`$\left(\frac{1}{2}\right)^{t/T}$ 倍になるのは崩壊せずに残っている原子核の個数であり、崩壊した個数とは役割が逆である。`,
        },
        {
          id: "d",
          text: r`指数を $k = \frac{t}{T} - 1$ とした $N = N_0\left(\frac{1}{2}\right)^k$ を残存数とし、崩壊数を $N_{\text{崩壊}} = N_0 - N$ と立てる。`,
          isCorrect: false,
          trapReason: r`時刻 $t = T$ でちょうど1回半減するため、指数は $\frac{t}{T} - 1$ ではなく $\frac{t}{T}$ である。`,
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
      question: r`核反応前の全質量を $M_{\text{前}}$、反応後の全質量を $M_{\text{後}}$、反応前の全結合エネルギーを $B_{\text{前}}$、反応後の全結合エネルギーを $B_{\text{後}}$ とする。この核反応で外部へ放出されるエネルギー $Q$（$Q > 0$ が発熱反応）の表し方を導く最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`核子総質量 $M_{\text{核子}}$ の保存を用い、$B = (M_{\text{核子}} - M)c^2$ から $B_{\text{後}} - B_{\text{前}}$ を質量差で表す。`,
          isCorrect: true,
          trapReason: r`定義式を前後に立てて核子総質量を消去すれば、質量減少と結合エネルギー増加が同じ放出エネルギー $Q$ に等しいことが厳密に導ける。`,
        },
        {
          id: "b",
          text: r`定義を $B = (M - M_{\text{核子}})c^2$ と置き、発熱反応で質量が増えるとして $Q = (M_{\text{後}} - M_{\text{前}})c^2$ を立てる。`,
          isCorrect: false,
          trapReason: r`原子核はバラバラの核子より軽いため結合エネルギーは $(M_{\text{核子}} - M)c^2 > 0$ であり、発熱反応では質量が減少する。`,
        },
        {
          id: "c",
          text: r`反応で質量が減り結合エネルギーも減ると考え、$Q = (M_{\text{前}} - M_{\text{後}})c^2$ と $Q = B_{\text{前}} - B_{\text{後}}$ を結ぶ。`,
          isCorrect: false,
          trapReason: r`発熱反応で安定化すると結合エネルギーは大きくなる（$B_{\text{後}} > B_{\text{前}}$）ため、結合エネルギー差は後−前になる。`,
        },
        {
          id: "d",
          text: r`核子質量が消えるとして $B = M_{\text{核子}}c^2$ と置き、反応後の増加分から $Q = (M_{\text{後}} - M_{\text{前}})c^2$ を立てる。`,
          isCorrect: false,
          trapReason: r`反応前後で陽子数と中性子数の和は保存され、結合エネルギーは原子核の質量欠損 $(M_{\text{核子}} - M)c^2$ で定義される。`,
        },
      ],
      coreExplanation: r`構成核子の総質量を $M_{\text{核子}}$ とすると、結合エネルギーは $B = (M_{\text{核子}} - M)c^2$ と定義される。
反応前後で核子の総数（陽子数・中性子数）は保存されるので $M_{\text{核子}}$ は消去でき、
$$B_{\text{後}} - B_{\text{前}} = (M_{\text{核子}} - M_{\text{後}})c^2 - (M_{\text{核子}} - M_{\text{前}})c^2 = (M_{\text{前}} - M_{\text{後}})c^2 = Q$$
発熱反応（$Q > 0$）では、**質量は減り、結合エネルギーは増える**。`,
    },
    {
      variantId: "v3",
      question: r`核反応 $ {}^7_3\mathrm{Li} + {}^1_1\mathrm{H} \to 2\,{}^4_2\mathrm{He}$ において、各原子（中性原子）の質量を $ {}^7_3\mathrm{Li}$：$7.0160\text{ u}$、$ {}^1_1\mathrm{H}$：$1.0078\text{ u}$、$ {}^4_2\mathrm{He}$：$4.0026\text{ u}$ とする（電子の質量は反応の前後で打ち消し合う）。$1\text{ u}\cdot c^2 = 931\text{ MeV}$ とするとき、放出エネルギー $Q$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\Delta M = 2M_{\mathrm{He}} - (M_{\mathrm{Li}} + M_{\mathrm{H}})$ を立て、$931\text{ MeV/u}$ を掛けて $Q$ とする。`,
          isCorrect: false,
          trapReason: r`発熱反応で外部へ放出されるエネルギーは反応前の質量から反応後の質量を引いた減少分 $(M_{\text{前}} - M_{\text{後}})c^2$ である。`,
        },
        {
          id: "b",
          text: r`$\Delta M = (M_{\mathrm{Li}} + M_{\mathrm{H}}) - M_{\mathrm{He}}$ を立て、$931\text{ MeV/u}$ を掛けて $Q$ とする。`,
          isCorrect: false,
          trapReason: r`反応式より $ {}^4_2\mathrm{He}$ は2個生成されるため、反応後の全質量は $2M_{\mathrm{He}}$ として差し引く必要がある。`,
        },
        {
          id: "c",
          text: r`$\Delta M = (M_{\mathrm{Li}} + M_{\mathrm{H}}) - 2M_{\mathrm{He}}$ を立て、$931\text{ MeV/u}$ を掛けて $Q$ とする。`,
          isCorrect: true,
          trapReason: r`反応前後の核数（係数2）を正しく揃えて質量減少 $\Delta M = M_{\text{前}} - M_{\text{後}}$ を作り、エネルギー換算係数で $Q$ を求めている。`,
        },
        {
          id: "d",
          text: r`$\Delta M = (M_{\mathrm{Li}} + M_{\mathrm{H}}) - 2M_{\mathrm{He}}$ を立て、$2$ で割った値に $931\text{ MeV/u}$ を掛けて $Q$ とする。`,
          isCorrect: false,
          trapReason: r`2で割ると生成した $ {}^4_2\mathrm{He}$ 1個あたりの分配エネルギーになり、核反応1回あたりの放出エネルギー $Q$ にはならない。`,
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

import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const THERMO_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "TH-01": [
    {
      variantId: "v2",
      question: r`一辺 $2L$ の立方体容器に質量 $m$ の理想気体分子が $N$ 個入っている。絶対温度を一定に保ったまま、同じ種類の分子数を $2N$ 個に増やし、容器を一辺 $L$ の立方体に縮めた。壁の1面が受ける平均の力 $F$ と気体の圧力 $P$ は、それぞれ初めの何倍になるか。`,
      choices: [
        {
          id: "a",
          text: r`$F$ は $2$ 倍、$P$ は $8$ 倍`,
          isCorrect: false,
          trapReason: r`容器の一辺が半分になると同じ壁への衝突回数も2倍になるため、分子数2倍と合わせて力 $F$ は4倍、面積 $\frac{1}{4}$ 倍も含めて圧力 $P$ は16倍になる。`,
        },
        {
          id: "b",
          text: r`$F$ は $1$ 倍、$P$ は $4$ 倍`,
          isCorrect: false,
          trapReason: r`壁の1面の面積 $\frac{1}{4}$ 倍による圧力4倍のみ反映されており、分子数2倍と衝突回数2倍の積（力 $F$ が4倍）が抜けている。`,
        },
        {
          id: "c",
          text: r`$F$ は $8$ 倍、$P$ は $32$ 倍`,
          isCorrect: false,
          trapReason: r`衝突回数を面積比の4倍と誤るなどして $F$ を8倍とした値である。温度一定では $\overline{v^2}$ は不変であり、分子数2倍と衝突回数2倍の積は4倍、圧力 $P$ は16倍になる。`,
        },
        {
          id: "d",
          text: r`$F$ は $4$ 倍、$P$ は $16$ 倍`,
          isCorrect: true,
          trapReason: r`分子数2倍×衝突回数2倍で力 $F$ が4倍になり、面積 $\frac{1}{4}$ 倍で圧力 $P$ が16倍になる。`,
        },
      ],
      coreExplanation: r`温度一定より2乗平均速度 $\overline{v^2}$ は不変である。壁1面が受ける平均の力 $F$ は分子運動論より、
$$F = N\cdot \overline{\left(2mv_x\cdot \frac{v_x}{2L_{\text{辺}}}\right)} = \frac{Nm\overline{v^2}}{3L_{\text{辺}}}$$
$N \to 2N$、$L_{\text{辺}} \to \frac{1}{2}L_{\text{辺}}$ より $F$ は $2\times 2 = \mathbf{4}$ 倍になる。さらに壁1面の面積 $S = L_{\text{辺}}^2$ は $\frac{1}{4}$ 倍になるため、
$$P = \frac{F}{S} \implies \frac{P'}{P} = 4 \div \frac{1}{4} = \mathbf{16}$$
（よって圧力は16倍。状態方程式 $PV=nRT$ で $n$ が2倍・$V$ が $\frac{1}{8}$ 倍からも $P$ は16倍と検算一致。）`,
    },
    {
      variantId: "v3",
      question: r`1個の質量 $m = 6.0\times 10^{-26}\text{ kg}$、速さの2乗平均の平方根が $5.0\times 10^2\text{ m/s}$ の単原子分子理想気体が、体積 $V = 2.0\times 10^{-2}\text{ m}^3$ の容器内で圧力 $P = 1.0\times 10^5\text{ Pa}$ を保っている。1分子の平均運動エネルギー $\overline{K}$ と全分子数 $N$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\overline{K} = 7.5\times 10^{-21}\text{ J}$、$N = 4.0\times 10^{23}\text{ 個}$`,
          isCorrect: true,
          trapReason: r`$\overline{K}=\frac{1}{2}m\overline{v^2}$ と $PV=\frac{2}{3}N\overline{K}$ の両方が正しく計算されている。`,
        },
        {
          id: "b",
          text: r`$\overline{K} = 7.5\times 10^{-21}\text{ J}$、$N = 2.0\times 10^{23}\text{ 個}$`,
          isCorrect: false,
          trapReason: r`衝突回数を $\frac{v_x}{L}$ とした式 $PV=\frac{4}{3}N\overline{K}$ を用いており、往復距離 $2L$ による係数 $\frac{1}{2}$ が抜けている。`,
        },
        {
          id: "c",
          text: r`$\overline{K} = 2.5\times 10^{-21}\text{ J}$、$N = 1.2\times 10^{24}\text{ 個}$`,
          isCorrect: false,
          trapReason: r`1軸方向のみの平均運動エネルギー $\frac{1}{2}m\overline{v_x^2} = 2.5\times 10^{-21}\text{ J}$ を誤って $PV=\frac{2}{3}N\overline{K}$ に代入した値であり、3軸合計の $\overline{K}$ はその3倍である。`,
        },
        {
          id: "d",
          text: r`$\overline{K} = 1.5\times 10^{-20}\text{ J}$、$N = 2.0\times 10^{23}\text{ 個}$`,
          isCorrect: false,
          trapReason: r`係数 $\frac{1}{2}$ を落とした $m\overline{v^2} = 1.5\times 10^{-20}\text{ J}$ を $PV=\frac{2}{3}N\overline{K}$ に代入した値であり、正しくは $\overline{K}=\frac{1}{2}m\overline{v^2}$ である。`,
        },
      ],
      coreExplanation: r`まず $\overline{v^2} = (5.0\times 10^2)^2 = 2.5\times 10^5\text{ m}^2/\text{s}^2$ より、1分子の平均運動エネルギーは
$$\overline{K} = \frac{1}{2}m\overline{v^2} = \frac{1}{2}\times 6.0\times 10^{-26}\times 2.5\times 10^5 = 7.5\times 10^{-21}\text{ J}$$
次に分子運動論の結果 $PV = \frac{1}{3}Nm\overline{v^2} = \frac{2}{3}N\overline{K}$ へ $PV = 1.0\times 10^5\times 2.0\times 10^{-2} = 2.0\times 10^3\text{ J}$ を代入すると、
$$N = \frac{3PV}{2\overline{K}} = \frac{6.0\times 10^3}{1.5\times 10^{-20}} = 4.0\times 10^{23}\text{ 個}$$`,
    },
  ],
  "TH-02": [
    {
      variantId: "v2",
      question: r`単原子分子理想気体が外部へ $250\text{ J}$ の熱を放出しながら膨張し、気体が外部に $400\text{ J}$ の仕事をした。この変化における内部エネルギー変化 $\Delta U$ と絶対温度の変化として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\Delta U = -650\text{ J}$（温度は下がる）`,
          isCorrect: true,
          trapReason: r`放熱より $Q=-250\text{ J}$、気体が外部にした仕事 $W=+400\text{ J}$ なので、$Q=\Delta U+W$ から $\Delta U=-650\text{ J}$ となる。`,
        },
        {
          id: "b",
          text: r`$\Delta U = +150\text{ J}$（温度は上がる）`,
          isCorrect: false,
          trapReason: r`放熱は $Q=-250\text{ J}$ と正しくおいたが、仕事を $W=-400\text{ J}$ と誤ると、$-250 = \Delta U - 400$ より $\Delta U = +150\text{ J}$ となる。`,
        },
        {
          id: "c",
          text: r`$\Delta U = -150\text{ J}$（温度は下がる）`,
          isCorrect: false,
          trapReason: r`放熱 $Q$ の負の符号を落とし $+250 = \Delta U + 400$ として計算した値である。`,
        },
        {
          id: "d",
          text: r`$\Delta U = +650\text{ J}$（温度は上がる）`,
          isCorrect: false,
          trapReason: r`熱力学第一法則の移項符号が逆になり $\Delta U = W - Q$ とした値である。`,
        },
      ],
      coreExplanation: r`熱力学第一法則 $Q = \Delta U + W$（$W$ は**気体が外部にした仕事**）に符号を固定して代入する。
- 放熱 $250\text{ J} \implies Q = -250\text{ J}$
- 膨張し外部へ仕事 $400\text{ J} \implies W = +400\text{ J}$
$$-250 = \Delta U + 400 \implies \Delta U = -650\text{ J}$$
$\Delta U = \frac{3}{2}nR\Delta T < 0$ なので、温度は下がる。`,
    },
    {
      variantId: "v3",
      question: r`断熱容器内の理想気体をピストンで押し込み、外部から $180\text{ J}$ の仕事をして圧縮した。気体が外部にした仕事 $W$ を用いて $Q = \Delta U + W$ から得られる内部エネルギー変化 $\Delta U$ と温度変化として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\Delta U = -180\text{ J}$（温度は下がる）`,
          isCorrect: false,
          trapReason: r`圧縮されたため気体が外部にした仕事 $W$ は負の $-180\text{ J}$ であり、$\Delta U = -W = +180\text{ J}$ となる。`,
        },
        {
          id: "b",
          text: r`$\Delta U = 0\text{ J}$（温度は変わらない）`,
          isCorrect: false,
          trapReason: r`断熱は $Q=0$ を意味するだけで、圧縮仕事が加わる限り内部エネルギーは増加して温度が上がる。`,
        },
        {
          id: "c",
          text: r`$\Delta U = +360\text{ J}$（温度は上がる）`,
          isCorrect: false,
          trapReason: r`外部からされた仕事 $180\text{ J}$ がそのまま内部エネルギー増加になり、2倍にはならない。`,
        },
        {
          id: "d",
          text: r`$\Delta U = +180\text{ J}$（温度は上がる）`,
          isCorrect: true,
          trapReason: r`$Q=0$、気体が外部にした仕事 $W=-180\text{ J}$ より $0=\Delta U+(-180)$、すなわち $\Delta U=+180\text{ J}$ である。`,
        },
      ],
      coreExplanation: r`断熱変化のため $Q = 0$。また外部から $180\text{ J}$ の仕事をされて圧縮されているので、**気体が外部にした仕事**は $W = -180\text{ J}$ である。
$$0 = \Delta U + (-180) \implies \Delta U = +180\text{ J}$$
内部エネルギーが増加するため、気体の温度は上がる（断熱圧縮による昇温）。`,
    },
  ],
  "TH-03": [
    {
      variantId: "v2",
      question: r`同じ状態 $(V_0, P_0, T_0)$ にある単原子分子理想気体を、体積が $V_0$ から $\frac{V_0}{2}$ になるまで、(i) 定圧変化、(ii) 等温変化、(iii) 断熱変化 の3通りで準静的に圧縮した。最終圧力 $P_{\text{定圧}}, P_{\text{等温}}, P_{\text{断熱}}$ の大小関係と断熱圧縮後の温度 $T_{\text{断熱}}$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$P_{\text{定圧}} > P_{\text{等温}} > P_{\text{断熱}}$ かつ $T_{\text{断熱}} < T_0$`,
          isCorrect: false,
          trapReason: r`これは体積を増やす膨張時の大小関係である。体積を半分に圧縮すると圧力の順位は完全に逆転する。`,
        },
        {
          id: "b",
          text: r`$P_{\text{等温}} > P_{\text{断熱}} > P_{\text{定圧}}$ かつ $T_{\text{断熱}} > T_0$`,
          isCorrect: false,
          trapReason: r`断熱圧縮では外部からされた仕事がすべて内部エネルギー増加になるため $T_{\text{断熱}} > T_0$ であり、断熱圧縮後の圧力は $2P_0$ より高いので、$P_{\text{等温}} > P_{\text{断熱}}$ は誤りである。`,
        },
        {
          id: "c",
          text: r`$P_{\text{断熱}} > P_{\text{等温}} > P_{\text{定圧}}$ かつ $T_{\text{断熱}} > T_0$`,
          isCorrect: true,
          trapReason: r`断熱圧縮の圧力は $2^{5/3}P_0 > 2P_0 > P_0$ となり、昇温して $T_{\text{断熱}} = 2^{2/3}T_0 > T_0$ を満たす。`,
        },
        {
          id: "d",
          text: r`$P_{\text{断熱}} > P_{\text{等温}} > P_{\text{定圧}}$ かつ $T_{\text{断熱}} = T_0$`,
          isCorrect: false,
          trapReason: r`温度が $T_0$ のまま不変なのは等温変化であり、断熱圧縮では $Q=0,\ W<0$ から $\Delta U>0$ となり昇温する。`,
        },
      ],
      coreExplanation: r`体積を $V_0 \to \frac{V_0}{2}$ に圧縮すると、最終圧力は次のようになる。
- 定圧変化：$P_{\text{定圧}} = P_0$（$T = \frac{1}{2}T_0$）
- 等温変化：$P_{\text{等温}} = 2P_0$（$T = T_0$）
- 断熱変化（$\gamma=\frac{5}{3}$）：$P_{\text{断熱}} = 2^{5/3}P_0 > 2P_0$（$T_{\text{断熱}} = 2^{2/3}T_0 > T_0$）

$P$-$V$ 図上で左へたどるとき、傾きが急な断熱曲線の方が等温曲線より**上側へ駆け上がる**ため $P_{\text{断熱}} > P_{\text{等温}} > P_{\text{定圧}}$ となる。`,
    },
    {
      variantId: "v3",
      question: r`単原子分子理想気体の状態 $(V_0, P_0)$ を通る等温曲線の $P$-$V$ 図上の傾きが $-k$（$k > 0$）であるとき、同じ点 $(V_0, P_0)$ を通る断熱曲線の傾きとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$-\frac{5}{3}k$`,
          isCorrect: true,
          trapReason: r`断熱曲線の傾きは等温曲線の傾きの $\gamma$ 倍であり、単原子分子では $\gamma=\frac{5}{3}$ である。`,
        },
        {
          id: "b",
          text: r`$-\frac{7}{5}k$`,
          isCorrect: false,
          trapReason: r`$\gamma = \frac{7}{5}$ は二原子分子理想気体の比熱比であり、単原子分子では $\frac{5}{3}$ を用いる。`,
        },
        {
          id: "c",
          text: r`$-\frac{3}{5}k$`,
          isCorrect: false,
          trapReason: r`比熱比の逆数 $\frac{1}{\gamma}$ を掛けており、断熱曲線が等温曲線より緩やかになってしまう。`,
        },
        {
          id: "d",
          text: r`$-k$`,
          isCorrect: false,
          trapReason: r`等温と断熱の傾きが等しくなるのは $\gamma=1$ の仮想的な場合であり、実在する単原子分子では $\gamma=\frac{5}{3}>1$ である。`,
        },
      ],
      coreExplanation: r`等温曲線 $PV = C$ を $V$ で微分すると、$P + V\frac{dP}{dV} = 0$ より点 $(V_0, P_0)$ での傾きは
$$\left(\frac{dP}{dV}\right)_{\text{等温}} = -\frac{P_0}{V_0} = -k$$
一方、断熱曲線 $PV^\gamma = C'$ を微分すると、$\gamma PV^{\gamma-1} + V^\gamma\frac{dP}{dV} = 0$ より
$$\left(\frac{dP}{dV}\right)_{\text{断熱}} = -\gamma\frac{P_0}{V_0} = -\gamma k$$
単原子分子では $\gamma = \frac{C_P}{C_V} = \frac{5/2}{3/2} = \frac{5}{3}$ だから、傾きは $-\frac{5}{3}k$ となる。`,
    },
  ],
  "TH-04": [
    {
      variantId: "v2",
      question: r`一定量の二原子分子理想気体（$C_V=\frac{5}{2}R,\ C_P=\frac{7}{2}R$）が、$P$-$V$ 図上で次の長方形サイクルを1周する。
$$\mathrm{A}(V_0, P_0)\to\mathrm{B}(V_0, 2P_0)\to\mathrm{C}(3V_0, 2P_0)$$
$$\to\mathrm{D}(3V_0, P_0)\to\mathrm{A}(V_0, P_0)$$
この熱機関の熱効率 $e$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$e = \frac{4}{23}$`,
          isCorrect: false,
          trapReason: r`単原子分子の $C_V=\frac{3}{2}R,\ C_P=\frac{5}{2}R$ で計算した値 $Q_{\text{in}}=\frac{23}{2}P_0V_0$ を使っている。`,
        },
        {
          id: "b",
          text: r`$e = \frac{4}{33}$`,
          isCorrect: true,
          trapReason: r`正味仕事 $2P_0V_0$ を、二原子分子の吸熱過程和 $Q_{\text{in}}=\frac{5}{2}P_0V_0+14P_0V_0=\frac{33}{2}P_0V_0$ で割った正しい熱効率である。`,
        },
        {
          id: "c",
          text: r`$e = \frac{4}{29}$`,
          isCorrect: false,
          trapReason: r`分母の $\frac{29}{2}P_0V_0$ は放熱過程 $\mathrm{C}\to\mathrm{D}$ と $\mathrm{D}\to\mathrm{A}$ の放熱量の和 $Q_{\text{out}}$ である。`,
        },
        {
          id: "d",
          text: r`$e = \frac{1}{7}$`,
          isCorrect: false,
          trapReason: r`定圧膨張 $\mathrm{B}\to\mathrm{C}$ の吸熱 $14P_0V_0$ のみを分母とし、定積過程 $\mathrm{A}\to\mathrm{B}$ の吸熱 $\frac{5}{2}P_0V_0$ が含まれていない。`,
        },
      ],
      coreExplanation: r`二原子分子では $\Delta U = \frac{5}{2}\Delta(PV)$、定圧変化の熱量は $Q = \frac{7}{2}P\Delta V$ となる。
- $\mathrm{A}\to\mathrm{B}$（定積）：$Q_{\mathrm{AB}} = \frac{5}{2}V_0(2P_0-P_0) = +\frac{5}{2}P_0V_0 > 0$（吸熱）
- $\mathrm{B}\to\mathrm{C}$（定圧）：$Q_{\mathrm{BC}} = \frac{7}{2}(2P_0)(2V_0) = +14P_0V_0 > 0$（吸熱）
- $\mathrm{C}\to\mathrm{D}$（定積）：$Q_{\mathrm{CD}} = \frac{5}{2}(3V_0)(-P_0) = -\frac{15}{2}P_0V_0 < 0$（放熱）
- $\mathrm{D}\to\mathrm{A}$（定圧）：$Q_{\mathrm{DA}} = \frac{7}{2}P_0(-2V_0) = -7P_0V_0 < 0$（放熱）

よって $Q_{\text{in}} = \frac{33}{2}P_0V_0$、$Q_{\text{out}} = \frac{29}{2}P_0V_0$、$W_{\text{net}} = P_0\cdot 2V_0 = 2P_0V_0$（$Q_{\text{in}}-Q_{\text{out}}=2P_0V_0$ で検算一致）。
$$e = \frac{2P_0V_0}{\frac{33}{2}P_0V_0} = \frac{4}{33}$$`,
    },
    {
      variantId: "v3",
      question: r`一定量の単原子分子理想気体が、$P$-$V$ 図上で次の直角三角形サイクルを1周する。
$$\mathrm{A}(V_0, P_0)\to\mathrm{B}(V_0, 2P_0)\to\mathrm{C}(3V_0, P_0)\to\mathrm{A}(V_0, P_0)$$
直線 $\mathrm{B}\to\mathrm{C}$ で吸熱する区間に注意して、この熱機関の熱効率 $e$ を求めよ。`,
      choices: [
        {
          id: "a",
          text: r`$e = \frac{1}{5}$`,
          isCorrect: false,
          trapReason: r`$5P_0V_0$ は定圧圧縮 $\mathrm{C}\to\mathrm{A}$ での放熱量 $Q_{\text{out}}$ であり、吸熱量 $Q_{\text{in}}=6P_0V_0$ を分母にする必要がある。`,
        },
        {
          id: "b",
          text: r`$e = \frac{2}{9}$`,
          isCorrect: false,
          trapReason: r`$\mathrm{B}\to\mathrm{C}$ の吸熱 $\frac{9}{2}P_0V_0$ のみを用いており、$\mathrm{A}\to\mathrm{B}$ の吸熱 $\frac{3}{2}P_0V_0$ が抜けている。`,
        },
        {
          id: "c",
          text: r`$e = \frac{1}{6}$`,
          isCorrect: true,
          trapReason: r`三角形の面積 $W_{\text{net}}=P_0V_0$ を、吸熱合計 $Q_{\text{in}}=\frac{3}{2}P_0V_0+\frac{9}{2}P_0V_0=6P_0V_0$ で割った正しい値である。`,
        },
        {
          id: "d",
          text: r`$e = \frac{1}{3}$`,
          isCorrect: false,
          trapReason: r`三角形の面積の係数 $\frac{1}{2}$ を落として正味仕事を $2P_0V_0$ とした値である。`,
        },
      ],
      coreExplanation: r`各過程の熱量 $Q = \Delta U + W$（$W$ は気体が外部にした仕事）を求める。
- $\mathrm{A}\to\mathrm{B}$（定積）：$W=0$、$\Delta U = \frac{3}{2}P_0V_0$ より $Q_{\mathrm{AB}} = +\frac{3}{2}P_0V_0 > 0$
- $\mathrm{B}\to\mathrm{C}$（直線）：$W_{\mathrm{BC}} = \frac{2P_0+P_0}{2}(2V_0)=3P_0V_0$、$\Delta U_{\mathrm{BC}}=\frac{3}{2}P_0V_0$ より $Q_{\mathrm{BC}}=+\frac{9}{2}P_0V_0$
  ※直線 $P=\frac{5}{2}P_0-\frac{P_0}{2V_0}V$ に沿って
  $$\frac{dQ}{dV}=\frac{5}{2}P+\frac{3}{2}V\frac{dP}{dV}=\frac{25}{4}P_0-\frac{2P_0}{V_0}V$$
  端点 $V=3V_0$ でも $+\frac{1}{4}P_0>0$ だから**全区間で吸熱**である。
- $\mathrm{C}\to\mathrm{A}$（定圧）：$W_{\mathrm{CA}}=-2P_0V_0$、$\Delta U_{\mathrm{CA}}=-3P_0V_0$ より $Q_{\mathrm{CA}}=-5P_0V_0 < 0$

よって $Q_{\text{in}}=\frac{3}{2}P_0V_0+\frac{9}{2}P_0V_0=6P_0V_0$、正味仕事は三角形面積 $W_{\text{net}}=\frac{1}{2}\cdot 2V_0\cdot P_0 = P_0V_0$ より
$$e = \frac{W_{\text{net}}}{Q_{\text{in}}} = \frac{P_0V_0}{6P_0V_0} = \frac{1}{6}$$`,
    },
  ],
  "TH-05": [
    {
      variantId: "v2",
      question: r`断面積 $S$、質量 $M$ の滑らかなピストンで理想気体を閉じ込めた円筒容器を、口を下向きにして鉛直に固定した。大気圧を $P_0$、重力加速度を $g$ とする（ただし $P_0 S > Mg$）。ピストンが静止しているとき、容器内の気体の圧力 $P$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$P = P_0 + \frac{Mg}{S}$`,
          isCorrect: false,
          trapReason: r`口が下向きの場合、ピストンの重力は気体から離れる下向きに働くため、封入気体の圧力は大気圧より低くなる。`,
        },
        {
          id: "b",
          text: r`$P = \frac{Mg}{S}$`,
          isCorrect: false,
          trapReason: r`ピストンの下面を上向きに押している大気圧の力 $P_0 S$ がつり合い式から抜けている。`,
        },
        {
          id: "c",
          text: r`$P = P_0 - \frac{Mg}{S}$`,
          isCorrect: true,
          trapReason: r`ピストンに働く下向きの力 $PS+Mg$ と上向きの力 $P_0 S$ がつり合う正しい式である。`,
        },
        {
          id: "d",
          text: r`$P = P_0$`,
          isCorrect: false,
          trapReason: r`ピストンの質量が有限であるため、その重力 $Mg$ を大気圧の一部が支えることになり、気体の圧力は $P_0$ より小さくなる。`,
        },
      ],
      coreExplanation: r`ピストンに働く鉛直方向の力をすべて列挙する。
- 下向き：封入気体の押す力 $PS$ ＋ ピストンの重力 $Mg$
- 上向き：大気圧がピストン下面を押す力 $P_0 S$

静止時のつり合いより、
$$PS + Mg = P_0 S \implies P = P_0 - \frac{Mg}{S}$$`,
    },
    {
      variantId: "v3",
      question: r`断面積 $S = 2.0\times 10^{-3}\text{ m}^2$、質量 $M = 4.0\text{ kg}$ の滑らかなピストンで理想気体を鉛直に閉じ込めた（口は上向き）。大気圧 $P_0 = 1.0\times 10^5\text{ Pa}$、重力加速度 $g = 10\text{ m/s}^2$ の下でゆっくり加熱してピストンを $h = 0.10\text{ m}$ 上昇させた。気体が外部にした仕事 $W$ と、そのうちピストンの位置エネルギー増加 $\Delta E_{\text{p}}$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$W = 20\text{ J}$、$\Delta E_{\text{p}} = 4.0\text{ J}$`,
          isCorrect: false,
          trapReason: r`$20\text{ J}$ は大気圧に逆らった仕事 $P_0 Sh$ のみであり、ピストンを持ち上げる仕事 $Mgh = 4.0\text{ J}$ が加算されていない。`,
        },
        {
          id: "b",
          text: r`$W = 24\text{ J}$、$\Delta E_{\text{p}} = 4.0\text{ J}$`,
          isCorrect: true,
          trapReason: r`$P = 1.2\times 10^5\text{ Pa}$、$\Delta V = 2.0\times 10^{-4}\text{ m}^3$ より $W = 24\text{ J}$ となり、大気仕事 $20\text{ J}$ と位置エネルギー増加 $4.0\text{ J}$ の和に一致する。`,
        },
        {
          id: "c",
          text: r`$W = 16\text{ J}$、$\Delta E_{\text{p}} = 4.0\text{ J}$`,
          isCorrect: false,
          trapReason: r`気体の圧力を $P_0 - \frac{Mg}{S} = 8.0\times 10^4\text{ Pa}$ としており、口が上向きのときの重力符号が逆である。`,
        },
        {
          id: "d",
          text: r`$W = 24\text{ J}$、$\Delta E_{\text{p}} = 20\text{ J}$`,
          isCorrect: false,
          trapReason: r`$20\text{ J}$ は大気に対する仕事 $P_0 Sh$ であり、ピストンの位置エネルギー増加は $Mgh = 4.0\text{ J}$ である。`,
        },
      ],
      coreExplanation: r`ピストンのつり合いから気体の圧力は定圧で、
$$P = P_0 + \frac{Mg}{S} = 1.0\times 10^5 + \frac{4.0\times 10}{2.0\times 10^{-3}} = 1.2\times 10^5\text{ Pa}$$
体積増加は $\Delta V = Sh = 2.0\times 10^{-4}\text{ m}^3$ だから、気体が外部にした仕事 $W$ は
$$W = P\Delta V = 1.2\times 10^5\times 2.0\times 10^{-4} = 24\text{ J}$$
その内訳は大気仕事 $P_0 Sh = 20\text{ J}$ と位置エネルギー増加 $\Delta E_{\text{p}} = Mgh = 4.0\text{ J}$ の和 $24\text{ J}$ である。`,
    },
  ],
  "TH-06": [
    {
      variantId: "v2",
      question: r`断面積 $S = 1.0\times 10^{-2}\text{ m}^2$ の水平な断熱シリンダーに、自然長にあるばね定数 $k = 4.0\times 10^3\text{ N/m}$ のばねが付いたピストン（質量無視可）で理想気体を封入した。大気圧 $P_0 = 1.0\times 10^5\text{ Pa}$ の下、シリンダー内のヒーターでゆっくり加熱してピストンを $x = 0.050\text{ m}$ 押し出したときの最終圧力 $P_1$ と、気体が外部にした仕事 $W$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$P_1 = 1.2\times 10^5\text{ Pa}$、$W = 55\text{ J}$`,
          isCorrect: true,
          trapReason: r`最終圧力 $P_1 = 1.0\times 10^5 + 2.0\times 10^4 = 1.2\times 10^5\text{ Pa}$ と台形面積 $W = 55\text{ J}$ が一致する。`,
        },
        {
          id: "b",
          text: r`$P_1 = 1.2\times 10^5\text{ Pa}$、$W = 60\text{ J}$`,
          isCorrect: false,
          trapReason: r`$60\text{ J}$ は長方形面積 $P_1\Delta V$ であり、押し出し初期の圧力が $P_0$ から徐々に上がったことが反映されていない。`,
        },
        {
          id: "c",
          text: r`$P_1 = 1.2\times 10^5\text{ Pa}$、$W = 50\text{ J}$`,
          isCorrect: false,
          trapReason: r`$50\text{ J}$ は大気仕事 $P_0\Delta V$ のみで、ばねの弾性エネルギー増加 $\frac{1}{2}kx^2 = 5.0\text{ J}$ が抜けている。`,
        },
        {
          id: "d",
          text: r`$P_1 = 1.1\times 10^5\text{ Pa}$、$W = 55\text{ J}$`,
          isCorrect: false,
          trapReason: r`$1.1\times 10^5\text{ Pa}$ は初期と最終の平均圧力であり、最終状態での圧力は $P_0 + \frac{kx}{S} = 1.2\times 10^5\text{ Pa}$ である。`,
        },
      ],
      coreExplanation: r`最終状態での力のつり合いより、
$$P_1 = P_0 + \frac{kx}{S} = 1.0\times 10^5 + \frac{4.0\times 10^3\times 0.050}{1.0\times 10^{-2}} = 1.2\times 10^5\text{ Pa}$$
体積変化は $\Delta V = Sx = 5.0\times 10^{-4}\text{ m}^3$ なので、台形面積から気体が外部にした仕事 $W$ は
$$W = \frac{1.0\times 10^5 + 1.2\times 10^5}{2}\times 5.0\times 10^{-4} = 55\text{ J}$$
検算：
$$P_0 Sx + \frac{1}{2}kx^2 = 50 + \frac{1}{2}(4.0\times 10^3)(0.050)^2 = 55\text{ J}$$`,
    },
    {
      variantId: "v3",
      question: r`断面積 $S$ の水平なシリンダーに、自然長にあるばね定数 $k$ のばねが付いたピストン（質量無視可）で単原子分子理想気体（初期圧力は大気圧 $P_0$、初期体積 $V_0$）を封入した。ゆっくり加熱してピストンを $x$ だけ押し出したとき、気体に与えた熱量 $Q$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$Q = \frac{5}{2}P_0 Sx + \frac{3kV_0 x}{2S} + \frac{5}{2}kx^2$`,
          isCorrect: false,
          trapReason: r`気体が外部にした仕事 $W$ を長方形面積 $P_1 Sx = P_0 Sx + kx^2$ として計算したため、$kx^2$ の係数が $\frac{1}{2}$ 大きくなっている。`,
        },
        {
          id: "b",
          text: r`$Q = \frac{5}{2}P_0 Sx + \frac{3kV_0 x}{2S} + 2kx^2$`,
          isCorrect: true,
          trapReason: r`$\Delta U=\frac{3}{2}(P_1V_1-P_0V_0)$ と台形面積 $W=P_0Sx+\frac{1}{2}kx^2$ の和を正しく整理した結果である。`,
        },
        {
          id: "c",
          text: r`$Q = \frac{5}{2}P_0 Sx + \frac{1}{2}kx^2$`,
          isCorrect: false,
          trapReason: r`内部エネルギー変化を定圧変化の $\frac{3}{2}P_0 Sx$ で代用しており、圧力上昇に伴う $\frac{3}{2}\left(\frac{kV_0x}{S}+kx^2\right)$ が抜けている。`,
        },
        {
          id: "d",
          text: r`$Q = \frac{3}{2}P_0 Sx + \frac{3kV_0 x}{2S} + \frac{3}{2}kx^2$`,
          isCorrect: false,
          trapReason: r`この式は内部エネルギー変化 $\Delta U$ そのものであり、気体が外部にした仕事 $W=P_0Sx+\frac{1}{2}kx^2$ を足し合わせる必要がある。`,
        },
      ],
      coreExplanation: r`最終状態は $P_1 = P_0 + \frac{kx}{S}$、$V_1 = V_0 + Sx$。単原子分子の内部エネルギー変化は
$$\Delta U = \frac{3}{2}(P_1 V_1 - P_0 V_0) = \frac{3}{2}\left(P_0 Sx + \frac{kV_0 x}{S} + kx^2\right)$$
気体が外部にした仕事は台形面積（＝大気仕事＋ばね弾性エネ）より
$$W = P_0 Sx + \frac{1}{2}kx^2$$
よって第一法則 $Q = \Delta U + W$ より、
$$Q = \frac{5}{2}P_0 Sx + \frac{3kV_0 x}{2S} + 2kx^2$$`,
    },
  ],
  "TH-07": [
    {
      variantId: "v2",
      question: r`断熱剛体容器A（体積 $V_A=1.0\text{ L}$）に $1.0\text{ mol}$・温度 $300\text{ K}$・圧力 $P_A$ の単原子分子理想気体が、断熱剛体容器B（体積 $V_B=2.0\text{ L}$）に $2.0\text{ mol}$・温度 $600\text{ K}$ の同種気体が入っている。コックを開いて十分時間がたった後の温度 $T$ と、$P_A$ に対する最終圧力比 $\frac{P}{P_A}$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$T = 450\text{ K}$、$\frac{P}{P_A} = \frac{3}{2}$`,
          isCorrect: false,
          trapReason: r`温度を単純平均 $(300+600)/2$ で求めているが、物質量が $1.0\text{ mol}$ と $2.0\text{ mol}$ で異なるため加重平均をとる必要がある。`,
        },
        {
          id: "b",
          text: r`$T = 500\text{ K}$、$\frac{P}{P_A} = \frac{5}{3}$`,
          isCorrect: true,
          trapReason: r`内部エネルギー保存より $T=500\text{ K}$ となり、物質量和 $3.0\text{ mol}$・体積和 $3.0\text{ L}$ から $P=\frac{5}{3}P_A$ となる。`,
        },
        {
          id: "c",
          text: r`$T = 400\text{ K}$、$\frac{P}{P_A} = \frac{4}{3}$`,
          isCorrect: false,
          trapReason: r`AとBの物質量の重み付けが逆になっている。物質量の多い $600\text{ K}$ 側へ最終温度が偏る。`,
        },
        {
          id: "d",
          text: r`$T = 500\text{ K}$、$\frac{P}{P_A} = \frac{4}{3}$`,
          isCorrect: false,
          trapReason: r`$T=500\text{ K}$ は正しいが、$P/P_A = (3.0\times 500/3.0) \div (1.0\times 300/1.0) = \frac{5}{3}$ となる。`,
        },
      ],
      coreExplanation: r`全体は断熱かつ剛体壁なので $Q=0,\ W=0 \implies U_{\text{前}}=U_{\text{後}}$ が成り立つ。
$$\frac{3}{2}(n_A T_A + n_B T_B)R = \frac{3}{2}(n_A + n_B)RT$$
$$T = \frac{1.0\times 300 + 2.0\times 600}{1.0 + 2.0} = \frac{1500}{3.0} = 500\text{ K}$$
圧力比は状態方程式より $P_A = \frac{1.0\cdot R\cdot 300}{1.0\text{ L}}$、$P = \frac{3.0\cdot R\cdot 500}{3.0\text{ L}}$ だから、
$$\frac{P}{P_A} = \frac{500}{300} = \frac{5}{3}$$`,
    },
    {
      variantId: "v3",
      question: r`コックのついた細管でつながれた断熱剛体容器A、Bがあり、容器Aに温度 $300\text{ K}$、$1.0\text{ mol}$ の単原子分子理想気体（$C_V=\frac{3}{2}R$）を、容器Bに温度 $540\text{ K}$、$1.0\text{ mol}$ の二原子分子理想気体（$C_V=\frac{5}{2}R$）を封入した。コックを開いて熱平衡に達した後の温度 $T$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$T = 450\text{ K}$`,
          isCorrect: true,
          trapReason: r`定積熱容量 $\frac{3}{2}R$ と $\frac{5}{2}R$ の加重平均 $\frac{3\times 300 + 5\times 540}{3+5}=450\text{ K}$ が正しい最終温度である。`,
        },
        {
          id: "b",
          text: r`$T = 420\text{ K}$`,
          isCorrect: false,
          trapReason: r`モル数が同じという理由だけで単純平均をとっており、単原子分子と二原子分子の内部エネルギー係数の違いが反映されていない。`,
        },
        {
          id: "c",
          text: r`$T = 390\text{ K}$`,
          isCorrect: false,
          trapReason: r`単原子分子と二原子分子の $C_V$ の比 $3:5$ が逆の重みで代入されている。`,
        },
        {
          id: "d",
          text: r`$T = 440\text{ K}$`,
          isCorrect: false,
          trapReason: r`定圧モル比熱 $C_P$（$\frac{5}{2}R,\ \frac{7}{2}R$）で加重平均した値であり、剛体容器での内部エネルギー保存には $C_V$ を使う。`,
        },
      ],
      coreExplanation: r`異なる種類の理想気体を断熱剛体容器内で混ぜる場合も、全内部エネルギー不変 $U_{\text{前}}=U_{\text{後}}$ を使う（$U = n C_V T$）。
$$1.0\cdot \frac{3}{2}R(300) + 1.0\cdot \frac{5}{2}R(540) = \left(1.0\cdot\frac{3}{2}R + 1.0\cdot\frac{5}{2}R\right)T$$
両辺を $\frac{R}{2}$ で割ると、
$$900 + 2700 = (3 + 5)T \implies 8T = 3600 \implies T = 450\text{ K}$$`,
    },
  ],
  "TH-08": [
    {
      variantId: "v2",
      question: r`断熱された全体積 $3V_0$ のシリンダーが、熱を通す滑らかなピストンでA室とB室に仕切られている。最初ピストンを固定し、A室（体積 $V_0$）に圧力 $2P_0$・温度 $T_0$、B室（体積 $2V_0$）に圧力 $P_0$・温度 $2T_0$ の単原子分子理想気体を入れた。固定を外して十分時間がたった後の最終圧力 $P$ と温度 $T$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$P = \frac{3}{2}P_0$、$T = \frac{3}{2}T_0$`,
          isCorrect: false,
          trapReason: r`圧力・温度を初期値の単純平均で求めているが、物質量 $n_A : n_B = 2 : 1$ の違いと全内部エネルギー保存を連立する必要がある。`,
        },
        {
          id: "b",
          text: r`$P = \frac{4}{3}P_0$、$T = \frac{4}{3}T_0$`,
          isCorrect: true,
          trapReason: r`全内部エネルギー $\frac{3}{2}(4P_0V_0)=\frac{3}{2}P(3V_0)$ から $P=\frac{4}{3}P_0$、全物質量 $\frac{3P_0V_0}{RT_0}$ から $T=\frac{4}{3}T_0$ が求まる。`,
        },
        {
          id: "c",
          text: r`$P = \frac{4}{3}P_0$、$T = \frac{3}{2}T_0$`,
          isCorrect: false,
          trapReason: r`最終状態 $P(3V_0)=(n_A+n_B)RT$ に $P=\frac{4}{3}P_0$ を代入すると $4P_0V_0 = \frac{3P_0V_0}{T_0}T$ より $T=\frac{4}{3}T_0$ である。`,
        },
        {
          id: "d",
          text: r`$P = 2P_0$、$T = \frac{4}{3}T_0$`,
          isCorrect: false,
          trapReason: r`全体積が $3V_0$ であるのに $P(2V_0)=4P_0V_0$ とした値になっている。`,
        },
      ],
      coreExplanation: r`まず各室の物質量を状態方程式から求める。
$$n_A = \frac{2P_0 V_0}{RT_0},\quad n_B = \frac{P_0\cdot 2V_0}{R\cdot 2T_0} = \frac{P_0 V_0}{RT_0} \implies n_A + n_B = \frac{3P_0 V_0}{RT_0}$$
外枠が断熱で外部仕事 $0$ だから、全内部エネルギー不変と $P_A=P_B=P,\ V_A+V_B=3V_0$ より、
$$\frac{3}{2}(2P_0V_0 + 2P_0V_0) = \frac{3}{2}P(3V_0) \implies P = \frac{4}{3}P_0$$
また $T_A = T_B = T$ と $P(3V_0) = (n_A + n_B)RT$ より、
$$4P_0V_0 = \frac{3P_0V_0}{T_0}T \implies T = \frac{4}{3}T_0$$
（なお体積は $V_A = 2V_0,\ V_B = V_0$ へピストンが移動してつり合う。）`,
    },
    {
      variantId: "v3",
      question: r`全体積 $4V_0$ の断熱シリンダーが熱を通す滑らかなピストンで仕切られ、A室に $n_A=1\text{ mol}$、B室に $n_B=3\text{ mol}$ の単原子分子理想気体が温度 $T_0$ で平衡している。A室にのみヒーターで熱量 $Q$ をゆっくり与えて再び平衡に達したとき、A室の体積 $V_A$ と温度の上昇量 $\Delta T$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_A > V_0$、$\Delta T = \frac{2Q}{3R}$`,
          isCorrect: false,
          trapReason: r`ピストンが熱を通すため、与えた熱量はB室にも移動し最終的に $T_A=T_B$ かつ $P_A=P_B$ になる。$Q$ は両室の昇温に使われる。`,
        },
        {
          id: "b",
          text: r`$V_A > V_0$、$\Delta T = \frac{Q}{6R}$`,
          isCorrect: false,
          trapReason: r`十分時間後は再び $P_A=P_B,\ T_A=T_B$ に戻るため、体積比 $V_A : V_B = n_A : n_B = 1 : 3$ は不変であり、$V_A = V_0$ のまま変わらない。`,
        },
        {
          id: "c",
          text: r`$V_A = V_0$、$\Delta T = \frac{Q}{10R}$`,
          isCorrect: false,
          trapReason: r`シリンダー全体の体積は $4V_0$ で一定（外部仕事 $0$）なので、$C_P=\frac{5}{2}R$ ではなく $C_V=\frac{3}{2}R$ を使う。`,
        },
        {
          id: "d",
          text: r`$V_A = V_0$、$\Delta T = \frac{Q}{6R}$`,
          isCorrect: true,
          trapReason: r`平衡後も $V_A:V_B=1:3$ より $V_A=V_0$ のまま変わらず、全モル数 $4\text{ mol}$ の定積昇温 $Q=4\cdot\frac{3}{2}R\Delta T$ から $\Delta T=\frac{Q}{6R}$ となる。`,
        },
      ],
      coreExplanation: r`熱を通すピストンであるため、加熱後の再平衡状態でも $P_A = P_B,\ T_A = T_B$ が成立する。よって体積はモル数比 $n_A : n_B = 1 : 3$ のまま変わらず、
$$V_A = \frac{1}{1+3}(4V_0) = V_0$$
シリンダー全体は外部と断熱で仕事もしないため、与えた熱量 $Q$ はすべて2室合わせた内部エネルギー増加になる。
$$Q = (n_A + n_B)\frac{3}{2}R\Delta T = 4\cdot\frac{3}{2}R\Delta T = 6R\Delta T \implies \Delta T = \frac{Q}{6R}$$`,
    },
  ],
  "TH-09": [
    {
      variantId: "v2",
      question: r`断熱シリンダーが断熱材の滑らかな可動ピストンでA室とB室に仕切られ、初期は両室とも $(P_0, V_0, T_0)$ の単原子分子理想気体であった。A室をゆっくり加熱したところ、B室の温度が $T_B = \frac{9}{4}T_0$ になった。B室の体積 $V_B$ と、気体Bが外部にした仕事 $W_B$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_B = \frac{8}{27}V_0$、$W_B = +\frac{15}{8}P_0V_0$`,
          isCorrect: false,
          trapReason: r`B室はピストンに押されて圧縮されているため、気体Bが外部にした仕事 $W_B$ の符号は負の $-\frac{15}{8}P_0V_0$ である。`,
        },
        {
          id: "b",
          text: r`$V_B = \frac{4}{9}V_0$、$W_B = -\frac{15}{8}P_0V_0$`,
          isCorrect: false,
          trapReason: r`$TV=\text{const}$ ではなく、単原子分子の断熱式 $TV^{2/3}=\text{const}$ を使うと $\frac{V_0}{V_B} = \left(\frac{9}{4}\right)^{3/2} = \frac{27}{8}$ となる。`,
        },
        {
          id: "c",
          text: r`$V_B = \frac{8}{27}V_0$、$W_B = -\frac{15}{8}P_0V_0$`,
          isCorrect: true,
          trapReason: r`$TV^{2/3}=\text{const}$ から $V_B=\frac{8}{27}V_0$、$Q_B=0=\Delta U_B+W_B$ から $W_B=-\frac{15}{8}P_0V_0$ が求まる。`,
        },
        {
          id: "d",
          text: r`$V_B = \frac{4}{9}V_0$、$W_B = +\frac{15}{8}P_0V_0$`,
          isCorrect: false,
          trapReason: r`$TV=\text{const}$ と誤って $V_B = \frac{4}{9}V_0$ とし、さらにB室は圧縮されているのに外部にした仕事の符号も正（$+\frac{15}{8}P_0V_0$）と誤った値である。`,
        },
      ],
      coreExplanation: r`B室は単原子分子（$\gamma = \frac{5}{3}$）の断熱変化であり、$TV^{\gamma-1} = TV^{2/3} = \text{const}$ が成立する。
$$\left(\frac{V_0}{V_B}\right)^{2/3} = \frac{T_B}{T_0} = \frac{9}{4} = \left(\frac{3}{2}\right)^2 \implies \frac{V_0}{V_B} = \left(\frac{3}{2}\right)^3 = \frac{27}{8}$$
よって $V_B = \frac{8}{27}V_0$。またB室の断熱変化に第一法則 $Q_B = \Delta U_B + W_B$（$W_B$ は気体Bが外部にした仕事）を適用すると、
$$0 = \frac{3}{2}P_0V_0\left(\frac{9}{4} - 1\right) + W_B \implies W_B = -\frac{15}{8}P_0V_0$$`,
    },
    {
      variantId: "v3",
      question: r`断熱シリンダーが断熱材の滑らかなピストンでA室・B室に仕切られ、初期状態では両室とも $(P_0, V_0, T_0)$ の単原子分子理想気体が入っている。A室に熱量 $Q$ をゆっくり与えて平衡したときの両室の温度を $T_A, T_B$ とする。熱量 $Q$ の式と温度の大小関係として正しいものはどれか（$n = \frac{P_0V_0}{RT_0}$）。`,
      choices: [
        {
          id: "a",
          text: r`$Q = \frac{3}{2}nR(T_A + T_B - 2T_0)$ かつ $T_A = T_B > T_0$`,
          isCorrect: false,
          trapReason: r`ピストンが断熱材であるため熱はB室へ直接伝わらない。膨張するA室の方が体積が大きくなり $T_A > T_B$ となる。`,
        },
        {
          id: "b",
          text: r`$Q = \frac{3}{2}nR(T_A + T_B - 2T_0)$ かつ $T_A > T_B > T_0$`,
          isCorrect: true,
          trapReason: r`全体で $Q=\Delta U_A+\Delta U_B$ が成立し、同圧 $P_A=P_B$ かつ $V_A > V_0 > V_B$ より $T_A > T_B > T_0$ となる。`,
        },
        {
          id: "c",
          text: r`$Q = \frac{3}{2}nR(T_A - T_0)$ かつ $T_A > T_B > T_0$`,
          isCorrect: false,
          trapReason: r`A室はB室を圧縮する仕事をしているため、与えた熱量 $Q$ は $\Delta U_A$ だけでなく $\Delta U_B$ にも配分される。`,
        },
        {
          id: "d",
          text: r`$Q = \frac{3}{2}nR(T_A - T_0)$ かつ $T_A > T_B = T_0$`,
          isCorrect: false,
          trapReason: r`B室は断熱圧縮されて温度が上昇するため $T_B > T_0$ となり、等温変化にはならない。`,
        },
      ],
      coreExplanation: r`全体は断熱で外部仕事 $0$ なので、第一法則より
$$Q = \Delta U_A + \Delta U_B = \frac{3}{2}nR(T_A - T_0) + \frac{3}{2}nR(T_B - T_0) = \frac{3}{2}nR(T_A + T_B - 2T_0)$$
また、B室は断熱圧縮されるので $T_B > T_0$。一方、最終状態ではピストンのつり合いより $P_A = P_B$ であり、A室は膨張しB室は圧縮されたので $V_A > V_0 > V_B$。状態方程式 $PV = nRT$（同モル数）より
$$\frac{T_A}{T_B} = \frac{V_A}{V_B} > 1 \implies T_A > T_B > T_0$$`,
    },
  ],
  "TH-10": [
    {
      variantId: "v2",
      question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 5P_0)$ から点 $\mathrm{B}(3V_0, P_0)$ まで直線に沿って変化する。この変化の途中で温度が最高になる点の $(V, P)$ と、最高温度 $T_{\max}$ と点Aの温度 $T_A$ の比 $\frac{T_{\max}}{T_A}$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\left(\frac{7}{4}V_0, \frac{7}{2}P_0\right)$、$\frac{T_{\max}}{T_A} = \frac{49}{40}$`,
          isCorrect: true,
          trapReason: r`直線 $P=7P_0-\frac{2P_0}{V_0}V$ に対し $PV$ の頂点は $V=\frac{7}{4}V_0$（線分ABの内側）にあり、$\frac{49/8}{5}=\frac{49}{40}$ を与える。`,
        },
        {
          id: "b",
          text: r`$(2V_0, 3P_0)$、$\frac{T_{\max}}{T_A} = \frac{6}{5}$`,
          isCorrect: false,
          trapReason: r`$(2V_0, 3P_0)$ は線分ABの中点であり、$PV=6P_0V_0$ となるが、$(\frac{7}{4}V_0, \frac{7}{2}P_0)$ での $PV=\frac{49}{8}P_0V_0=6.125P_0V_0$ より小さい。`,
        },
        {
          id: "c",
          text: r`$\left(\frac{7}{4}V_0, \frac{7}{2}P_0\right)$、$\frac{T_{\max}}{T_A} = \frac{7}{4}$`,
          isCorrect: false,
          trapReason: r`体積比 $\frac{V}{V_0}$ ではなく圧力と体積の積比 $\frac{PV}{P_AV_A} = \frac{49/8}{5} = \frac{49}{40}$ が温度比になる。`,
        },
        {
          id: "d",
          text: r`$(V_0, 5P_0)$、$\frac{T_{\max}}{T_A} = 1$`,
          isCorrect: false,
          trapReason: r`端点Aでの $PV$ は $5P_0V_0$ であり、線分内部の頂点における $\frac{49}{8}P_0V_0$ より小さい。`,
        },
      ],
      coreExplanation: r`2点 $\mathrm{A}(V_0, 5P_0)$ と $\mathrm{B}(3V_0, P_0)$ を通る直線の式は、傾き $-\frac{2P_0}{V_0}$ より
$$P(V) = 7P_0 - \frac{2P_0}{V_0}V$$
$PV$ を平方完成すると、
$$PV = -\frac{2P_0}{V_0}\left(V - \frac{7}{4}V_0\right)^2 + \frac{49}{8}P_0V_0$$
頂点 $V = \frac{7}{4}V_0 = 1.75V_0$ は線分ABの定義域 $V_0 \le V \le 3V_0$ の内部にある（線分の中点 $2V_0$ とは**一致しない**点に注意）。ここで $P = \frac{7}{2}P_0$ となり、点A（$P_AV_A = 5P_0V_0$）との比は
$$\frac{T_{\max}}{T_A} = \frac{\frac{49}{8}P_0V_0}{5P_0V_0} = \frac{49}{40}$$`,
    },
    {
      variantId: "v3",
      question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 2P_0)$ から点 $\mathrm{B}(5V_0, P_0)$ まで直線に沿って変化する。この変化全体における最高温度 $T_{\max}$ は、点Aの温度 $T_A$ の何倍か。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{9}{4}$ 倍`,
          isCorrect: false,
          trapReason: r`線分ABの中点 $(3V_0, \frac{3}{2}P_0)$ での $PV=\frac{9}{2}P_0V_0$ は、端点Bの $5P_0V_0$ よりさらに低く、最高温度点ではない。`,
        },
        {
          id: "b",
          text: r`$\frac{5}{2}$ 倍`,
          isCorrect: false,
          trapReason: r`端点Bでの $PV=5P_0V_0$ より、定義域内 $V=\frac{9}{2}V_0$ の頂点での $PV=\frac{81}{16}P_0V_0=5.0625P_0V_0$ の方が大きい。`,
        },
        {
          id: "c",
          text: r`$1$ 倍`,
          isCorrect: false,
          trapReason: r`端点Aでの $PV=2P_0V_0$ はこの変化における最低温度である。`,
        },
        {
          id: "d",
          text: r`$\frac{81}{32}$ 倍`,
          isCorrect: true,
          trapReason: r`放物線 $PV$ の頂点 $V=\frac{9}{2}V_0$ が定義域 $V_0\le V\le 5V_0$ にギリギリ含まれ、$\frac{81/16}{2}=\frac{81}{32}$ が最大倍率となる。`,
        },
      ],
      coreExplanation: r`2点 $\mathrm{A}(V_0, 2P_0)$ と $\mathrm{B}(5V_0, P_0)$ を結ぶ直線は、傾き $-\frac{P_0}{4V_0}$ より
$$P(V) = \frac{9}{4}P_0 - \frac{P_0}{4V_0}V$$
$PV$ を平方完成すると、
$$PV = -\frac{P_0}{4V_0}\left(V - \frac{9}{2}V_0\right)^2 + \frac{81}{16}P_0V_0$$
頂点 $V = \frac{9}{2}V_0 = 4.5V_0$ は定義域 $V_0 \le V \le 5V_0$ の**内側にある**ため、端点B（$5P_0V_0$）をわずかに上回って最大値 $\frac{81}{16}P_0V_0$ をとる。点Aでは $P_AV_A = 2P_0V_0$ なので、
$$\frac{T_{\max}}{T_A} = \frac{\frac{81}{16}P_0V_0}{2P_0V_0} = \frac{81}{32}$$`,
    },
  ],
  "TH-11": [
    {
      variantId: "v2",
      question: r`ある理想気体を定圧のまま加熱したとき、吸収した熱量 $Q$ のうち、内部エネルギーの増加に使われた割合が $\frac{5}{7}$、気体が外部にした仕事 $W$ に使われた割合が $\frac{2}{7}$ であった。この気体の定積モル比熱 $C_V$ と比熱比 $\gamma = \frac{C_P}{C_V}$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$C_V = \frac{3}{2}R$、$\gamma = \frac{5}{3}$`,
          isCorrect: false,
          trapReason: r`単原子分子では $\Delta U : W = 3 : 2$ のため、内部エネルギー増加の割合は $\frac{3}{5}$、仕事の割合は $\frac{2}{5}$ になる。`,
        },
        {
          id: "b",
          text: r`$C_V = \frac{7}{2}R$、$\gamma = \frac{7}{5}$`,
          isCorrect: false,
          trapReason: r`$\frac{7}{2}R$ は定圧モル比熱 $C_P$ であり、マイヤーの関係 $C_V = C_P - R$ から $C_V = \frac{5}{2}R$ となる。`,
        },
        {
          id: "c",
          text: r`$C_V = \frac{5}{2}R$、$\gamma = \frac{5}{7}$`,
          isCorrect: false,
          trapReason: r`比熱比は $\gamma = \frac{C_P}{C_V} > 1$ で定義される。分子と分母が逆になっている。`,
        },
        {
          id: "d",
          text: r`$C_V = \frac{5}{2}R$、$\gamma = \frac{7}{5}$`,
          isCorrect: true,
          trapReason: r`$\frac{R}{C_P}=\frac{2}{7}$ から $C_P=\frac{7}{2}R$、$C_V=C_P-R=\frac{5}{2}R$、$\gamma=\frac{7}{5}$ が一意に確定する。`,
        },
      ],
      coreExplanation: r`定圧変化では $Q = nC_P\Delta T$、$\Delta U = nC_V\Delta T$、気体が外部にした仕事 $W = P\Delta V = nR\Delta T$ である。
与えられた割合より、
$$\frac{W}{Q} = \frac{R}{C_P} = \frac{2}{7} \implies C_P = \frac{7}{2}R$$
マイヤーの関係 $C_P - C_V = R$ を用いると、
$$C_V = C_P - R = \frac{5}{2}R,\quad \gamma = \frac{C_P}{C_V} = \frac{7}{5}$$
（これは二原子分子理想気体に対応する値である。）`,
    },
    {
      variantId: "v3",
      question: r`ある多原子分子理想気体の定積モル比熱が $C_V = 3R$ である。この気体 $n\text{ mol}$ を定圧で $\Delta T$ だけ昇温させるときの吸収熱 $Q$ と、同じ気体の比熱比 $\gamma$ の組として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$Q = 4nR\Delta T$、$\gamma = \frac{4}{3}$`,
          isCorrect: true,
          trapReason: r`マイヤーの関係より $C_P = C_V + R = 4R$ となり、$Q=nC_P\Delta T=4nR\Delta T$、$\gamma=\frac{4R}{3R}=\frac{4}{3}$ が得られる。`,
        },
        {
          id: "b",
          text: r`$Q = 3nR\Delta T$、$\gamma = \frac{4}{3}$`,
          isCorrect: false,
          trapReason: r`$3nR\Delta T$ は定積変化の吸収熱（内部エネルギー変化 $\Delta U$）であり、定圧変化では膨張仕事 $nR\Delta T$ が加わる。`,
        },
        {
          id: "c",
          text: r`$Q = 4nR\Delta T$、$\gamma = \frac{3}{4}$`,
          isCorrect: false,
          trapReason: r`比熱比は $\gamma = \frac{C_P}{C_V}$ で常に $1$ より大きい。$\frac{3}{4}$ は逆数である。`,
        },
        {
          id: "d",
          text: r`$Q = \frac{7}{2}nR\Delta T$、$\gamma = \frac{7}{5}$`,
          isCorrect: false,
          trapReason: r`これは二原子分子（$C_V=\frac{5}{2}R$）の値であり、$C_V=3R$ の多原子分子には当てはまらない。`,
        },
      ],
      coreExplanation: r`分子の構造に関わらず、理想気体では常にマイヤーの関係 $C_P = C_V + R$ が成り立つ。
$$C_V = 3R \implies C_P = 3R + R = 4R$$
したがって定圧昇温の吸収熱と比熱比は、
$$Q = nC_P\Delta T = 4nR\Delta T,\quad \gamma = \frac{C_P}{C_V} = \frac{4R}{3R} = \frac{4}{3}$$`,
    },
  ],
  "TH-12": [
    {
      variantId: "v2",
      question: r`断熱容器内の $-20^\circ\text{C}$ の氷 $50\text{ g}$ に、$90^\circ\text{C}$ の水 $100\text{ g}$ を加えて熱平衡にした。容器の熱容量は無視でき、氷の比熱 $2.1\text{ J/(g}\cdot\text{K)}$、水の比熱 $4.2\text{ J/(g}\cdot\text{K)}$、氷の融解熱 $336\text{ J/g}$ とする。最終温度 $t$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$t = 30^\circ\text{C}$`,
          isCorrect: true,
          trapReason: r`氷の昇温熱 $2100\text{ J}$ と融解熱 $16800\text{ J}$ の合計 $18900\text{ J}$ が水の最大放熱量 $37800\text{ J}$ を下回るため全融解し、熱量保存から $30^\circ\text{C}$ となる。`,
        },
        {
          id: "b",
          text: r`$t = 0^\circ\text{C}$`,
          isCorrect: false,
          trapReason: r`$90^\circ\text{C}$ の水 $100\text{ g}$ が $0^\circ\text{C}$ まで冷えて出す熱量 $37800\text{ J}$ は、氷をすべて $0^\circ\text{C}$ の水にする熱量 $18900\text{ J}$ より大きく、全融解後に温度が上がる。`,
        },
        {
          id: "c",
          text: r`$t = 33.3^\circ\text{C}$`,
          isCorrect: false,
          trapReason: r`氷を $-20^\circ\text{C}$ から $0^\circ\text{C}$ に温める顕熱 $2100\text{ J}$ が熱量保存式から抜けている。`,
        },
        {
          id: "d",
          text: r`$t = 56.7^\circ\text{C}$`,
          isCorrect: false,
          trapReason: r`融解熱 $336\text{ J/g}$ の項のみを $0$ と置いた値（融解熱なしで氷が水に変わるとみなした値）である。`,
        },
      ],
      coreExplanation: r`まず $0^\circ\text{C}$ を境界として熱量を比較する。
- 氷を $0^\circ\text{C}$ の水にするのに必要な総熱量：
$$50\times 2.1\times 20 + 50\times 336 = 2100 + 16800 = 18900\text{ J}$$
- $90^\circ\text{C}$ の水が $0^\circ\text{C}$ まで冷えるときの最大放熱量：
$$100\times 4.2\times 90 = 37800\text{ J}$$

$37800 > 18900$ なので**氷はすべて融け**、最終温度 $t > 0^\circ\text{C}$ が確定する。熱量保存式（両辺を $4.2$ で割って $18900/4.2=4500$）：
$$4500 + 50t = 100(90 - t) \implies 150t = 4500 \implies t = 30^\circ\text{C}$$`,
    },
    {
      variantId: "v3",
      question: r`断熱容器内の $20^\circ\text{C}$ の水 $180\text{ g}$ に、常圧下で $100^\circ\text{C}$ の水蒸気 $20\text{ g}$ を吹き込んで熱平衡にした。容器の熱容量は無視でき、水の比熱 $4.2\text{ J/(g}\cdot\text{K)}$、水の蒸発熱 $2268\text{ J/g}$ とする。最終温度と状態として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$100^\circ\text{C}$ で水と水蒸気の混合状態`,
          isCorrect: false,
          trapReason: r`水蒸気が全量凝縮しても出す熱量は $45360\text{ J}$ で、水 $180\text{ g}$ を $100^\circ\text{C}$ にする熱量 $60480\text{ J}$ に届かないため全量凝縮する。`,
        },
        {
          id: "b",
          text: r`$80^\circ\text{C}$ の水 $200\text{ g}$`,
          isCorrect: false,
          trapReason: r`凝縮してできた $100^\circ\text{C}$ の水 $20\text{ g}$ が最終温度 $t$ まで冷えるときの放熱量 $20\times 4.2(100-t)$ が抜けている。`,
        },
        {
          id: "c",
          text: r`$28^\circ\text{C}$ の水 $200\text{ g}$`,
          isCorrect: false,
          trapReason: r`水蒸気が水に変わるときの凝縮潜熱 $2268\text{ J/g}$ が含まれていない。`,
        },
        {
          id: "d",
          text: r`$82^\circ\text{C}$ の水 $200\text{ g}$`,
          isCorrect: true,
          trapReason: r`境界比較で全量凝縮（$t<100^\circ\text{C}$）を確定し、凝縮熱＋凝縮水の冷却熱と低温水の吸熱をつなぐと $82^\circ\text{C}$ となる。`,
        },
      ],
      coreExplanation: r`$100^\circ\text{C}$ を境界として熱量を比較する。
- $20^\circ\text{C}$ の水 $180\text{ g}$ を $100^\circ\text{C}$ にするのに必要な熱量：
$$180\times 4.2\times 80 = 60480\text{ J}$$
- $100^\circ\text{C}$ の水蒸気 $20\text{ g}$ がすべて凝縮するときの放熱量：
$$20\times 2268 = 45360\text{ J}$$

$45360 < 60480$ なので**水蒸気は全量凝縮**し、最終温度 $t < 100^\circ\text{C}$ となる。$2268 / 4.2 = 540$ を使って熱量保存を両辺 $4.2$ で割ると、
$$180(t - 20) = 20\times 540 + 20(100 - t)$$
$$200t = 3600 + 10800 + 2000 = 16400 \implies t = 82^\circ\text{C}$$`,
    },
  ],
  "TH-13": [
    {
      variantId: "v2",
      question: r`比熱比 $\gamma$ の理想気体の断熱変化を表すポアソンの法則 $PV^\gamma = \text{const}$ から、状態方程式を用いて体積 $V$ を消去したとき、絶対温度 $T$ と圧力 $P$ の関係式として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$T^\gamma P^{\gamma-1} = \text{const}$`,
          isCorrect: false,
          trapReason: r`$\left(\frac{1}{P}\right)^\gamma$ と前の $P^1$ を掛けたときの指数は $1 - \gamma$ であり、$\gamma - 1$ ではない。`,
        },
        {
          id: "b",
          text: r`$T P^{\gamma-1} = \text{const}$`,
          isCorrect: false,
          trapReason: r`断熱圧縮（$P$ 増加）では温度 $T$ が上昇するはずだが、$\gamma > 1$ のためこの式では $P$ が増えると $T$ が下がってしまう。`,
        },
        {
          id: "c",
          text: r`$T^\gamma P^{1-\gamma} = \text{const}$`,
          isCorrect: true,
          trapReason: r`$V = \frac{nRT}{P}$ を $PV^\gamma=\text{const}$ へ代入すると $T^\gamma P^{1-\gamma}=\text{const}$ が得られ、圧縮時に $P$ と $T$ が同時に上昇する。`,
        },
        {
          id: "d",
          text: r`$T^{1-\gamma} P^\gamma = \text{const}$`,
          isCorrect: false,
          trapReason: r`$T$ と $P$ の指数が入れ替わっている。$V \propto \frac{T}{P}$ なので $T$ の指数が $+\gamma$、$P$ の指数が $1-\gamma$ である。`,
        },
      ],
      coreExplanation: r`状態方程式 $PV = nRT$ を $V = \frac{nRT}{P}$ に変形し、ポアソンの法則 $PV^\gamma = \text{const}$ へ代入する。
$$P\left(\frac{nRT}{P}\right)^\gamma = \text{const}$$
定数 $(nR)^\gamma$ を右辺へまとめ、$P$ の指数を足し合わせると $1 + (-\gamma) = 1 - \gamma$ だから、
$$T^\gamma P^{1-\gamma} = \text{const}\quad \left(\text{同値：}T P^{\frac{1-\gamma}{\gamma}} = \text{const}\right)$$
$\gamma > 1$ なので $1 - \gamma < 0$。圧縮で $P$ が増えると $T$ も増えることで符号の妥当性をすぐ検算できる。`,
    },
    {
      variantId: "v3",
      question: r`初期温度 $T_0 = 300\text{ K}$、圧力 $P_0$ の二原子分子理想気体（比熱比 $\gamma = \frac{7}{5}$）を準静的に断熱圧縮して、圧力を $2^{7/2}P_0$ にした。このときの最終温度 $T$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$T = 7.9\times 10^2\text{ K}$`,
          isCorrect: false,
          trapReason: r`単原子分子の指数 $\frac{\gamma-1}{\gamma}=\frac{2}{5}$ を用いると $300\cdot 2^{7/5}\approx 7.9\times 10^2\text{ K}$ となる。二原子分子（$\gamma=\frac{7}{5}$）では $\frac{\gamma-1}{\gamma}=\frac{2}{7}$ である。`,
        },
        {
          id: "b",
          text: r`$T = 1.7\times 10^3\text{ K}$`,
          isCorrect: false,
          trapReason: r`$\frac{1}{\gamma}=\frac{5}{7}$ を指数として掛けて分子の $\gamma-1$ を落とすと、$300\cdot 2^{5/2}\approx 1.7\times 10^3\text{ K}$ となる。`,
        },
        {
          id: "c",
          text: r`$T = 6.0\times 10^2\text{ K}$`,
          isCorrect: true,
          trapReason: r`$T \propto P^{\frac{\gamma-1}{\gamma}} = P^{2/7}$ より $\left(2^{7/2}\right)^{2/7}=2$ となり、$T=600\text{ K}=6.0\times 10^2\text{ K}$ が求まる。`,
        },
        {
          id: "d",
          text: r`$T = 1.2\times 10^3\text{ K}$`,
          isCorrect: false,
          trapReason: r`$\frac{T}{T_0} = \left(2^{7/2}\right)^{2/7} = 2^1 = 2$ であり、$2^2 = 4$ 倍（$1.2\times 10^3\text{ K}$）にはならない。`,
        },
      ],
      coreExplanation: r`$T$-$P$ 形のポアソン式 $T^\gamma P^{1-\gamma} = \text{const}$ より、
$$\frac{T}{T_0} = \left(\frac{P}{P_0}\right)^{\frac{\gamma-1}{\gamma}}$$
二原子分子では $\gamma = \frac{7}{5}$ だから、
$$\frac{\gamma - 1}{\gamma} = \frac{\frac{2}{5}}{\frac{7}{5}} = \frac{2}{7}$$
よって $\frac{P}{P_0} = 2^{7/2}$ を代入すると、
$$T = 300\times \left(2^{7/2}\right)^{2/7} = 300\times 2 = 600\text{ K}\ (= 6.0\times 10^2\text{ K})$$`,
    },
  ],
  "TH-14": [
    {
      variantId: "v2",
      question: r`一端が閉じた細いガラス管に、長さ $h = 38\text{ cm}$ の水銀柱で空気を閉じ込めた。大気圧は $P_0 = 76\text{ cmHg}$、温度は一定とする。管を水平に置いたときの空気柱の長さが $l_0 = 25\text{ cm}$ であるとき、口を上向きにして水平面から $30^\circ$ の角度に傾けたときの空気柱の長さ $l$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$l = 20\text{ cm}$`,
          isCorrect: true,
          trapReason: r`水銀柱の管軸方向重力成分が $38\sin 30^\circ=19\text{ cmHg}$ となるため $P=95\text{ cmHg}$、ボイルの法則から $l=20\text{ cm}$ である。`,
        },
        {
          id: "b",
          text: r`$l = 16.7\text{ cm}$`,
          isCorrect: false,
          trapReason: r`水銀柱の長さ $38\text{ cm}$ をそのまま加えて $P = 76+38=114\text{ cmHg}$ とした値で、傾き角 $30^\circ$ が反映されていない。`,
        },
        {
          id: "c",
          text: r`$l = 33.3\text{ cm}$`,
          isCorrect: false,
          trapReason: r`口が上向きで水銀柱が空気を押し込んでいるのに、$76 - 19 = 57\text{ cmHg}$ と引き算した値である。`,
        },
        {
          id: "d",
          text: r`$l = 17.4\text{ cm}$`,
          isCorrect: false,
          trapReason: r`水平面からの角が $30^\circ$ のとき、水銀柱の鉛直高さ差は $h\cos 30^\circ$ ではなく $h\sin 30^\circ$ である。`,
        },
      ],
      coreExplanation: r`管が水平のときは水銀柱の重力が管軸に垂直なので、封入空気の圧力は $P_0 = 76\text{ cmHg}$。
口を上向きにして**水平面から $30^\circ$** 傾けると、水銀柱の鉛直高さは $h\sin 30^\circ = 38\times\frac{1}{2} = 19\text{ cm}$ となる。よって
$$P = 76 + 19 = 95\text{ cmHg}$$
温度一定よりボイルの法則 $P_0 l_0 = P l$ を適用すると、
$$76\times 25 = 95\times l \implies l = \frac{4}{5}\times 25 = 20\text{ cm}$$`,
    },
    {
      variantId: "v3",
      question: r`密度 $\rho$・長さ $h = 30\text{ cm}$ の液体柱で、一端が閉じた細いガラス管内に理想気体を封じ込めた。大気圧は液体柱の高さ換算で $P_0 = \rho g H$（$H = 90\text{ cm}$）とする。口を上向きに鉛直に立てて温度 $T_1 = 300\text{ K}$ で気柱の長さが $l_1 = 30\text{ cm}$ のとき、管を水平に置いて温度を $T_2 = 360\text{ K}$ にしたときの気柱の長さ $l_2$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$l_2 = 40\text{ cm}$`,
          isCorrect: false,
          trapReason: r`ボイルの法則のみで計算しており、温度が $300\text{ K}$ から $360\text{ K}$ へ上昇したことによる膨張が抜けている。`,
        },
        {
          id: "b",
          text: r`$l_2 = 48\text{ cm}$`,
          isCorrect: true,
          trapReason: r`$P_1=120\rho g$ から $P_2=90\rho g$、$T_1=300\text{ K}$ から $T_2=360\text{ K}$ をボイル・シャルルの法則へ代入すると $48\text{ cm}$ となる。`,
        },
        {
          id: "c",
          text: r`$l_2 = 36\text{ cm}$`,
          isCorrect: false,
          trapReason: r`シャルルの法則のみで計算しており、管を水平にして液柱の重みが気体から外れた圧力低下が抜けている。`,
        },
        {
          id: "d",
          text: r`$l_2 = 27\text{ cm}$`,
          isCorrect: false,
          trapReason: r`圧力比 $\frac{P_1}{P_2}$ が逆になっており、圧力が下がったのに気柱が短くなる矛盾が起きている。`,
        },
      ],
      coreExplanation: r`各状態での封入気体の圧力を、液柱のつり合いから立てる（管の断面積を $S$ とする）。
- 状態1（鉛直・口上向き）：$P_1 = \rho g(H + h) = 120\rho g$、$V_1 = 30S$、$T_1 = 300\text{ K}$
- 状態2（水平）：$P_2 = \rho g H = 90\rho g$、$V_2 = l_2 S$、$T_2 = 360\text{ K}$

ボイル・シャルルの法則 $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$ より、$\rho g S$ を約分して
$$l_2 = l_1\cdot\frac{P_1}{P_2}\cdot\frac{T_2}{T_1} = 30\times\frac{120}{90}\times\frac{360}{300} = 30\times\frac{4}{3}\times\frac{6}{5} = 48\text{ cm}$$`,
    },
  ],
};

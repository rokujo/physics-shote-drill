import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const THERMO_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "TH-01": [
    {
      variantId: "v2",
      question: r`一辺 $2L$ の立方体容器に質量 $m$ の理想気体分子が $N$ 個入っている。絶対温度を一定に保ったまま、同じ種類の分子数を $2N$ 個に増やし、容器を一辺 $L$ の立方体に縮めた。壁の1面が受ける平均の力 $F$ と圧力 $P$ が初めの何倍になるか求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`温度一定なので速さの2乗平均は不変とおき、$F \propto N$ だけから力の倍率を出し、面積比 $\frac{1}{4}$ で圧力比を算出する`,
          isCorrect: false,
          trapReason: r`一辺の長さが半分になると分子が同じ壁に戻る往復距離も半分になり、単位時間の衝突回数も2倍になる効果が抜けている。`,
        },
        {
          id: "b",
          text: r`壁の面積が $\frac{1}{4}$ 倍になることから圧力 $P$ の倍率を出し、平均の力 $F$ は分子数や辺の長さに依らず不変とみなして扱う`,
          isCorrect: false,
          trapReason: r`分子数が2倍になり一辺の長さも半分になるため、壁1面が受ける平均の力 $F = \frac{Nm\overline{v^2}}{3L_{\text{辺}}}$ は大きく増加する。`,
        },
        {
          id: "c",
          text: r`衝突回数は壁の面積 $L_{\text{辺}}^2$ に反比例するとおいて $F \propto \frac{N}{L_{\text{辺}}^2}$ を立て、$P = \frac{F}{S}$ で圧力比を算出する`,
          isCorrect: false,
          trapReason: r`同じ壁への往復時間は距離 $2L_{\text{辺}}$ に比例するため、衝突回数は面積 $L_{\text{辺}}^2$ ではなく辺の長さ $L_{\text{辺}}$ に反比例する。`,
        },
        {
          id: "d",
          text: r`温度一定より $\overline{v^2}$ は不変とおき、$F \propto \frac{N}{L_{\text{辺}}}$ と $P = \frac{F}{L_{\text{辺}}^2}$ から倍率を順に立てる`,
          isCorrect: true,
          trapReason: r`平均の力 $F$ が分子数と往復回数の両方に比例することを式で捉え、さらに面積変化で割って圧力比を求める正しい手順である。`,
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
      question: r`1個の質量 $m = 6.0\times 10^{-26}\text{ kg}$、速さの2乗平均の平方根が $5.0\times 10^2\text{ m/s}$ の単原子分子理想気体が、体積 $V = 2.0\times 10^{-2}\text{ m}^3$ の容器内で圧力 $P = 1.0\times 10^5\text{ Pa}$ を保っている。1分子の平均運動エネルギー $\overline{K}$ と全分子数 $N$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`1分子の平均運動エネルギーを $\overline{K} = \frac{1}{2}m\overline{v^2}$ と定義し、分子運動論の式 $PV = \frac{2}{3}N\overline{K}$ と連立させる`,
          isCorrect: true,
          trapReason: r`$PV = \frac{1}{3}Nm\overline{v^2}$ を $\overline{K}=\frac{1}{2}m\overline{v^2}$ で書き換えると $PV = \frac{2}{3}N\overline{K}$ となり、既知の $P, V, m, \overline{v^2}$ から2量がすぐ求まる。`,
        },
        {
          id: "b",
          text: r`1分子の平均運動エネルギーを $\overline{K} = \frac{1}{2}m\overline{v^2}$ と定義し、衝突回数 $\frac{v_x}{L}$ による $PV = \frac{4}{3}N\overline{K}$ に代入する`,
          isCorrect: false,
          trapReason: r`分子が同じ壁に戻る往復距離は $2L$ のため衝突回数は $\frac{v_x}{2L}$ である。その結果 $PV = \frac{2}{3}N\overline{K}$ となり、係数 $\frac{4}{3}$ は誤り。`,
        },
        {
          id: "c",
          text: r`1軸成分の平均運動エネルギー $\overline{K} = \frac{1}{2}m\overline{v_x^2} = \frac{1}{6}m\overline{v^2}$ を定義し、$PV = \frac{2}{3}N\overline{K}$ と連立させる`,
          isCorrect: false,
          trapReason: r`1分子の平均運動エネルギーは3軸合計の $\frac{1}{2}m\overline{v^2}$ である。1軸分だけを $\overline{K}$ に入れると $N$ が3倍にずれる。`,
        },
        {
          id: "d",
          text: r`1分子の平均運動エネルギーを $\overline{K} = m\overline{v^2}$ と定義し、$PV = \frac{2}{3}N\overline{K}$ にそのまま数値を代入する`,
          isCorrect: false,
          trapReason: r`運動エネルギーの定義には係数 $\frac{1}{2}$ が必要である。$\overline{K} = m\overline{v^2}$ ではエネルギーが2倍、分子数 $N$ が半分になる。`,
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
      question: r`単原子分子理想気体が外部へ $250\text{ J}$ の熱を放出しながら膨張し、気体が外部に $400\text{ J}$ の仕事をした。この変化の内部エネルギー変化 $\Delta U$ と絶対温度の上昇・低下を判定する最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`放熱を $Q = -250\text{ J}$、気体が外部にした仕事を $W = +400\text{ J}$ として、$Q = \Delta U + W$ の符号から $\Delta U$ を求める`,
          isCorrect: true,
          trapReason: r`放熱は $Q<0$、膨張して外部へ仕事をする過程は $W>0$ であり、$Q=\Delta U+W$ に正しく符号固定できている。`,
        },
        {
          id: "b",
          text: r`放熱を $Q = -250\text{ J}$、気体の膨張による仕事を $W = -400\text{ J}$ として、$Q = \Delta U + W$ に代入して $\Delta U$ を求める`,
          isCorrect: false,
          trapReason: r`膨張しながら外部へ仕事をしているので、気体が外部にした仕事 $W$ は正の $+400\text{ J}$ とおく。負符号は圧縮のときに用いる。`,
        },
        {
          id: "c",
          text: r`外部へ移った熱量を $Q = +250\text{ J}$、膨張の仕事を $W = +400\text{ J}$ として、$Q = \Delta U + W$ に代入して $\Delta U$ を求める`,
          isCorrect: false,
          trapReason: r`外部へ熱を放出している過程なので、$Q$ は正ではなく負の $-250\text{ J}$ として第一法則へ代入しなければならない。`,
        },
        {
          id: "d",
          text: r`放熱を $Q = -250\text{ J}$、膨張の仕事を $W = +400\text{ J}$ とし、第一法則を $W = Q + \Delta U$ と書いて $\Delta U$ を求める`,
          isCorrect: false,
          trapReason: r`第一法則は $Q = \Delta U + W$ であり、移項すれば $\Delta U = Q - W$ である。$W = Q + \Delta U$ では符号が逆転してしまう。`,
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
      question: r`断熱容器内の理想気体をピストンで押し込み、外部から $180\text{ J}$ の仕事をして圧縮した。気体が外部にした仕事 $W$ を用いて、内部エネルギー変化 $\Delta U$ と温度変化を判定する最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`断熱より $Q = 0$、圧縮の仕事を $W = +180\text{ J}$ と定め、$Q = \Delta U + W$ から $\Delta U$ の符号を判定する`,
          isCorrect: false,
          trapReason: r`外部から仕事をされて圧縮されているため、気体が外部にした仕事 $W$ は正ではなく負の $-180\text{ J}$ になる。`,
        },
        {
          id: "b",
          text: r`断熱より温度が一定とみて $\Delta U = 0$ と定め、$Q = \Delta U + W$ から気体の仕事と熱量を判定する`,
          isCorrect: false,
          trapReason: r`断熱は $Q=0$ を意味するだけであり、外部から圧縮仕事を受ける限り $\Delta U > 0$ となって温度は上昇する。`,
        },
        {
          id: "c",
          text: r`断熱より $Q = 0$、圧縮の仕事を $W = -180\text{ J}$ と定めた上で、第一法則 $\Delta U = Q + W$ に代入し $\Delta U$ の符号を判定する`,
          isCorrect: false,
          trapReason: r`外部から仕事をされて圧縮されたときに $W = -180\text{ J}$ とおく場合の第一法則は $\Delta U = Q - W$ である。$\Delta U = Q + W$ に代入すると $\Delta U = -180\text{ J}$ と符号が反転する。`,
        },
        {
          id: "d",
          text: r`断熱より $Q = 0$、気体が外部にした仕事を $W = -180\text{ J}$ と定め、$Q = \Delta U + W$ から $\Delta U$ の符号を判定する`,
          isCorrect: true,
          trapReason: r`$Q=0$ と圧縮による $W=-180\text{ J}$ を正しく固定しており、$\Delta U = -W > 0$ から昇温が直ちに導かれる。`,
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
      question: r`同じ状態 $(V_0, P_0, T_0)$ にある単原子分子理想気体を、体積が $V_0$ から $\frac{V_0}{2}$ になるまで、(i) 定圧変化、(ii) 等温変化、(iii) 断熱変化 の3通りで準静的に圧縮した。最終圧力 $P_{\text{定圧}}, P_{\text{等温}}, P_{\text{断熱}}$ の大小と断熱後の温度変化を判定する最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`膨張時と同じく $P$-$V$ 図で断熱を等温より下側に描き、体積を半分へ戻すときの圧力の高さを上から比べる`,
          isCorrect: false,
          trapReason: r`初期状態 $(V_0, P_0)$ より左側（圧縮側）へたどるときは、傾きが急な断熱曲線の方が等温曲線より上側へ駆け上がる。`,
        },
        {
          id: "b",
          text: r`断熱の傾きの大きさを $\frac{1}{\gamma}\frac{P}{V}$ として等温より緩やかに描き、$V = \frac{V_0}{2}$ における圧力を比較する`,
          isCorrect: false,
          trapReason: r`断熱曲線の傾きの大きさは $\gamma\frac{P}{V}$ であり $\gamma = \frac{5}{3} > 1$ のため、圧縮側では等温曲線より急に上昇する。`,
        },
        {
          id: "c",
          text: r`傾きが等温の $\gamma$ 倍で急な断熱曲線を圧縮側では等温より上に描き、断熱では $Q=0,\ W<0$ から $\Delta U>0$ も確認する`,
          isCorrect: true,
          trapReason: r`左方向へたどる際の曲線の並びが正しく「断熱＞等温＞定圧」と読め、第一法則から断熱圧縮の昇温も同時に確定する。`,
        },
        {
          id: "d",
          text: r`断熱圧縮では外部との熱交換がないため $T_{\text{断熱}} = T_0$ とし、等温と同じ曲線 $PV = \text{const}$ を描いて比較する`,
          isCorrect: false,
          trapReason: r`熱交換がないのは $Q=0$ の意味であり、外部からの圧縮仕事 $W<0$ によって温度が上がるため等温曲線とは一致しない。`,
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
      question: r`単原子分子理想気体の状態 $(V_0, P_0)$ を通る等温曲線の $P$-$V$ 図上の傾きが $-k$（$k > 0$）であるとき、同じ点 $(V_0, P_0)$ を通る断熱曲線の傾きを求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$PV=\text{const}$ と $PV^\gamma=\text{const}$ を微分して傾き比を求め、$\gamma = \frac{5}{3}$ を用いる`,
          isCorrect: true,
          trapReason: r`等温の傾き $-\frac{P}{V}$ と断熱の傾き $-\gamma\frac{P}{V}$ の比が $\gamma$ になることを微分で示し、単原子分子の $\gamma=\frac{5}{3}$ を代入する正しい方針である。`,
        },
        {
          id: "b",
          text: r`$PV=\text{const}$ と $PV^\gamma=\text{const}$ を微分して傾き比を求め、$\gamma = \frac{7}{5}$ を用いる`,
          isCorrect: false,
          trapReason: r`比熱比 $\gamma = \frac{7}{5}$ は二原子分子理想気体の値であり、本問の単原子分子理想気体では $\gamma = \frac{5}{3}$ を用いる。`,
        },
        {
          id: "c",
          text: r`$PV^\gamma=\text{const}$ の微分より断熱の傾きを等温の $\frac{1}{\gamma}$ 倍と導き、$\gamma = \frac{5}{3}$ を代入する`,
          isCorrect: false,
          trapReason: r`$\gamma PV^{\gamma-1} + V^\gamma\frac{dP}{dV} = 0$ より傾きは $-\gamma\frac{P}{V}$ となり、等温の $\gamma$ 倍であって $\frac{1}{\gamma}$ 倍ではない。`,
        },
        {
          id: "d",
          text: r`同じ状態点 $(V_0, P_0)$ を通る等温曲線と断熱曲線は接線傾きが等しいものとおき、断熱曲線の傾きも等温曲線と同じ値 $-k$ と立式する`,
          isCorrect: false,
          trapReason: r`2曲線は点 $(V_0, P_0)$ で交わるが接線傾きは異なり、断熱曲線の方が $\gamma > 1$ 倍だけ急な右下がりになる。`,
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
この熱機関の熱効率 $e$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U = \frac{3}{2}\Delta(PV)$ と $W$ から全過程の $Q>0$ を集めて $e = \frac{W_{\text{net}}}{Q_{\text{in}}}$ を立てる`,
          isCorrect: false,
          trapReason: r`$\Delta U = \frac{3}{2}\Delta(PV)$ は単原子分子の値である。二原子分子理想気体では $\Delta U = \frac{5}{2}\Delta(PV)$ を使う必要がある。`,
        },
        {
          id: "b",
          text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U = \frac{5}{2}\Delta(PV)$ と $W$ から全過程の $Q>0$ を集めて $e = \frac{W_{\text{net}}}{Q_{\text{in}}}$ を立てる`,
          isCorrect: true,
          trapReason: r`二原子分子の内部エネルギー式 $\frac{5}{2}\Delta(PV)$ を正しく用い、全4過程の吸熱だけを集めて熱効率の定義へ代入する方針である。`,
        },
        {
          id: "c",
          text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U = \frac{5}{2}\Delta(PV)$ と $W$ から放熱量 $Q_{\text{out}}$ を集めて $e = \frac{W_{\text{net}}}{Q_{\text{out}}}$ を立てる`,
          isCorrect: false,
          trapReason: r`熱効率は正味仕事を総吸熱量 $Q_{\text{in}}$ で割る量である。放熱量 $Q_{\text{out}}$ を分母にすると正しい効率より大きくずれる。`,
        },
        {
          id: "d",
          text: r`囲まれた面積を $W_{\text{net}}$ とし、膨張する $\mathrm{B}\to\mathrm{C}$ の吸熱量だけを使って $e = \frac{W_{\text{net}}}{Q_{\mathrm{BC}}}$ と立式する`,
          isCorrect: false,
          trapReason: r`定積昇温 $\mathrm{A}\to\mathrm{B}$ でも吸熱が生じるため、全過程の $Q = \Delta U + W$ を調べて $Q>0$ の和を分母にすべきである。`,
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
この熱機関の熱効率 $e$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`三角形の面積を $W_{\text{net}}$ とし、定圧圧縮 $\mathrm{C}\to\mathrm{A}$ での $|Q_{\mathrm{CA}}|$ を分母として $e = \frac{W_{\text{net}}}{|Q_{\mathrm{CA}}|}$ を立てる`,
          isCorrect: false,
          trapReason: r`$\mathrm{C}\to\mathrm{A}$ は定圧圧縮による放熱過程である。熱効率の分母には放熱量ではなく吸熱量 $Q_{\text{in}}$ を入れなければならない。`,
        },
        {
          id: "b",
          text: r`三角形の面積 $\frac{1}{2}\Delta V\Delta P$ を $W_{\text{net}}$ とし、直線 $\mathrm{B}\to\mathrm{C}$ の吸熱符号を確認した $Q_{\mathrm{BC}}$ のみを分母に $e = \frac{W_{\text{net}}}{Q_{\mathrm{BC}}}$ を立てる`,
          isCorrect: false,
          trapReason: r`定積昇温 $\mathrm{A}\to\mathrm{B}$ でも吸熱が起きるため、$Q_{\mathrm{AB}}$ と $Q_{\mathrm{BC}}$ の両方を調べて吸熱量の和を分母にする必要がある。`,
        },
        {
          id: "c",
          text: r`三角形の面積 $\frac{1}{2}\Delta V\Delta P$ を $W_{\text{net}}$ とし、全過程の $Q=\Delta U+W$ と直線 $\mathrm{B}\to\mathrm{C}$ の $\frac{dQ}{dV}$ の符号を確認し $Q_{\text{in}}$ を集める`,
          isCorrect: true,
          trapReason: r`正味仕事に三角形の面積を使い、直線過程でも途中で放熱へ切り替わらないかを $\frac{dQ}{dV}$ で確かめる厳密な立式方針である。`,
        },
        {
          id: "d",
          text: r`外接長方形の面積 $\Delta V\Delta P$ を $W_{\text{net}}$ とし、各過程の $Q$ の符号を確認して全過程の $Q>0$ の和を分母に $e = \frac{W_{\text{net}}}{Q_{\text{in}}}$ を立てる`,
          isCorrect: false,
          trapReason: r`サイクルが囲む図形は三角形であるため、正味仕事は外接長方形の半分 $\frac{1}{2}\Delta V\Delta P$ としなければならない。`,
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
      question: r`断面積 $S$、質量 $M$ の滑らかなピストンで理想気体を閉じ込めた円筒容器を、口を下向きにして鉛直に固定した。大気圧を $P_0$、重力加速度を $g$ とする（ただし $P_0 S > Mg$）。容器内の気体の圧力 $P$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`上向きの力 $PS$ と下向きの力 $P_0 S + Mg$ がつり合うとして、$PS = P_0 S + Mg$ から圧力 $P$ を求める`,
          isCorrect: false,
          trapReason: r`口が下向きの容器では気体がピストンを下向きに押し、大気圧がピストンを上向きに押し支えるため、力の向きが逆である。`,
        },
        {
          id: "b",
          text: r`封入気体がピストンの重力のみとつり合うとして、大気圧を含まない $PS = Mg$ から圧力 $P$ を求める`,
          isCorrect: false,
          trapReason: r`ピストンの下面には大気圧による上向きの力 $P_0 S$ が働いており、これが重力と気体の圧力の両方を支えている。`,
        },
        {
          id: "c",
          text: r`下向きの力 $PS + Mg$ と上向きの力 $P_0 S$ がつり合うとして、$PS + Mg = P_0 S$ から圧力 $P$ を求める`,
          isCorrect: true,
          trapReason: r`気体がピストンを押す力と重力がいずれも下向き、大気圧が押す力が上向きであるため、静止時のつり合いが正しく立式される。`,
        },
        {
          id: "d",
          text: r`ピストンは静止して動かないことから、重力の影響を外して $PS = P_0 S$ とし $P = P_0$ を確定させる`,
          isCorrect: false,
          trapReason: r`ピストンには有限の質量 $M$ があるため、大気圧の力 $P_0 S$ が重力 $Mg$ を分担する分だけ封入気体の圧力は小さくなる。`,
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
      question: r`断面積 $S = 2.0\times 10^{-3}\text{ m}^2$、質量 $M = 4.0\text{ kg}$ の滑らかなピストンで理想気体を鉛直に閉じ込めた（口は上向き）。大気圧 $P_0 = 1.0\times 10^5\text{ Pa}$、重力加速度 $g = 10\text{ m/s}^2$ の下でゆっくり加熱してピストンを $h = 0.10\text{ m}$ 上昇させた。気体が外部にした仕事 $W$ とピストンの位置エネルギー増加 $\Delta E_{\text{p}}$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`気体の圧力を大気圧 $P_0$ として $W = P_0 Sh$ を立て、位置エネルギー増加を $\Delta E_{\text{p}} = Mgh$ として別々に算出する`,
          isCorrect: false,
          trapReason: r`気体が押し上げるのは大気だけでなく質量 $M$ のピストンも対象なので、$W$ には位置エネルギー増加分 $Mgh$ が含まれなければならない。`,
        },
        {
          id: "b",
          text: r`つり合い $PS = P_0 S + Mg$ から定圧 $P$ を出して $W = PSh$ を立て、位置エネルギー増加を $\Delta E_{\text{p}} = Mgh$ とする`,
          isCorrect: true,
          trapReason: r`定圧 $P = P_0 + \frac{Mg}{S}$ の下での仕事 $W = P_0 Sh + Mgh$ は大気仕事とピストンの位置エネルギー増加の和に厳密に一致する。`,
        },
        {
          id: "c",
          text: r`つり合い $PS + Mg = P_0 S$ から定圧 $P$ を出して $W = PSh$ を立て、位置エネルギー増加を $\Delta E_{\text{p}} = Mgh$ とする`,
          isCorrect: false,
          trapReason: r`口が上向きの容器ではピストンの重力 $Mg$ は大気圧と同じ下向きに働くため、気体の圧力は $P_0$ より高くなる。`,
        },
        {
          id: "d",
          text: r`つり合い $PS = P_0 S + Mg$ から $W = PSh$ を立て、位置エネルギー増加を大気圧分の $\Delta E_{\text{p}} = P_0 Sh$ とする`,
          isCorrect: false,
          trapReason: r`$P_0 Sh$ は大気を押し退ける仕事であり、ピストンの位置エネルギー増加は重力に逆らう仕事 $\Delta E_{\text{p}} = Mgh$ である。`,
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
      question: r`断面積 $S = 1.0\times 10^{-2}\text{ m}^2$ の水平な断熱シリンダーに、自然長にあるばね定数 $k = 4.0\times 10^3\text{ N/m}$ のばねが付いたピストン（質量無視可）で理想気体を封入した。大気圧 $P_0 = 1.0\times 10^5\text{ Pa}$ の下、シリンダー内のヒーターでゆっくり加熱してピストンを $x = 0.050\text{ m}$ 押し出したときの最終圧力 $P_1$ と仕事 $W$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`つり合い $P_1 S = P_0 S + kx$ から最終圧力を出し、台形面積 $W = \frac{P_0 + P_1}{2}\cdot Sx$ を立てる`,
          isCorrect: true,
          trapReason: r`圧力が $P_0$ から $P_1$ へ1次式で増加するため台形面積が厳密な仕事を与え、大気仕事とばね弾性エネルギーの和とも一致する。`,
        },
        {
          id: "b",
          text: r`変位 $x$ でのつり合い $P_1 S = P_0 S + kx$ から最終圧力 $P_1$ を出し、長方形面積 $W = P_1 Sx$ で気体の仕事を立てる`,
          isCorrect: false,
          trapReason: r`押し出しの途中では圧力は $P_1$ より小さいため、$P_1 Sx$ を用いるとばねを縮める仕事が実際の2倍に計算されてしまう。`,
        },
        {
          id: "c",
          text: r`変位 $x$ でのつり合い $P_1 S = P_0 S + kx$ から最終圧力 $P_1$ を出し、仕事は外気に対する $W = P_0 Sx$ のみで立てる`,
          isCorrect: false,
          trapReason: r`ピストンがばねを押し縮めているため、外気に対する仕事に加えてばねの弾性エネルギー増加分 $\frac{1}{2}kx^2$ も計上すべきである。`,
        },
        {
          id: "d",
          text: r`変位 $x$ でのつり合い $P_1 S = P_0 S + kx$ から最終圧力 $P_1$ を出し、$W = \frac{1}{2}(P_1 - P_0)Sx$ で仕事を立てる`,
          isCorrect: false,
          trapReason: r`$\frac{1}{2}(P_1 - P_0)Sx = \frac{1}{2}kx^2$ はばねを縮める仕事だけであり、大気圧分の仕事 $P_0 Sx$ が抜けている。`,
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
      question: r`断面積 $S$ の水平なシリンダーに、自然長にあるばね定数 $k$ のばねが付いたピストン（質量無視可）で単原子分子理想気体（初期圧力は大気圧 $P_0$、初期体積 $V_0$）を封入した。ゆっくり加熱してピストンを $x$ だけ押し出し体積が $V_1 = V_0 + Sx$ になったとき、気体に与えた熱量 $Q$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`$P_1 = P_0 + \frac{kx}{S}$ を用いて $\Delta U = \frac{3}{2}(P_1 V_1 - P_0 V_0)$ とし、仕事 $W = P_1 Sx$ を第一法則 $Q = \Delta U + W$ に入れる`,
          isCorrect: false,
          trapReason: r`圧力が直線的に変化するため、気体が外部にした仕事は長方形面積 $P_1 Sx$ ではなく台形面積 $P_0 Sx + \frac{1}{2}kx^2$ でなければならない。`,
        },
        {
          id: "b",
          text: r`$P_1 = P_0 + \frac{kx}{S}$ から $\Delta U = \frac{3}{2}(P_1 V_1 - P_0 V_0)$ を出し、台形面積 $W$ と $Q = \Delta U + W$ を立てる`,
          isCorrect: true,
          trapReason: r`始終の積差から厳密に $\Delta U$ を求め、台形面積の $W = P_0 Sx + \frac{1}{2}kx^2$ と足し合わせる完璧な立式である。`,
        },
        {
          id: "c",
          text: r`圧力変化は小さいとみて定圧の $\Delta U = \frac{3}{2}P_0 Sx$ を用い、仕事 $W = P_0 Sx + \frac{1}{2}kx^2$ と $Q = \Delta U + W$ を立てる`,
          isCorrect: false,
          trapReason: r`最終圧力は $P_0 + \frac{kx}{S}$ に上昇しており、$\Delta U = \frac{3}{2}(P_1 V_1 - P_0 V_0)$ には $k$ を含む項が厳密に現れる。`,
        },
        {
          id: "d",
          text: r`与えた熱量はすべて内部エネルギー増加に費やされるとして、外部仕事を加えず $Q = \Delta U = \frac{3}{2}(P_1 V_1 - P_0 V_0)$ だけを立てる`,
          isCorrect: false,
          trapReason: r`気体はピストンを押し出して外気とばねに仕事 $W > 0$ をしているため、$Q$ には $\Delta U$ に加えて $W$ を足さなければならない。`,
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
      question: r`断熱剛体容器A（体積 $V_A=1.0\text{ L}$）に $1.0\text{ mol}$・温度 $300\text{ K}$・圧力 $P_A$ の単原子分子理想気体が、断熱剛体容器B（体積 $V_B=4.0\text{ L}$）に $2.0\text{ mol}$・温度 $600\text{ K}$ の同種気体が入っている。コックを開いて十分時間がたった後の温度 $T$ と圧力比 $\frac{P}{P_A}$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`同じ単原子分子の混合なので温度を単純平均 $T = \frac{T_A + T_B}{2}$ とし、全体積 $V_A + V_B$ で状態方程式を立てる`,
          isCorrect: false,
          trapReason: r`物質量が $n_A = 1.0\text{ mol}$ と $n_B = 2.0\text{ mol}$ で異なるため、内部エネルギー保存からは単純平均ではなく加重平均になる。`,
        },
        {
          id: "b",
          text: r`全体で $Q=0,\ W=0$ より内部エネルギー保存 $n_A T_A + n_B T_B = (n_A + n_B)T$ を立て、全体積と総モル数で状態方程式を比較する`,
          isCorrect: true,
          trapReason: r`断熱剛体容器での気体混合は $U_{\text{前}} = U_{\text{後}}$ が厳密に成立し、得た $T$ を状態方程式に入れて圧力比を出せる。`,
        },
        {
          id: "c",
          text: r`体積の逆比で温度を加重平均し、$V_B T_A + V_A T_B = (V_A + V_B)T$ から最終温度 $T$ を立てて状態方程式に入れる`,
          isCorrect: false,
          trapReason: r`内部エネルギー $U = \frac{3}{2}nRT$ の重みは体積の逆比ではなく各容器の物質量 $n_A, n_B$ で決まる。`,
        },
        {
          id: "d",
          text: r`内部エネルギー保存 $n_A T_A + n_B T_B = (n_A + n_B)T$ を立てた後、体積一定として圧力比を $\frac{P}{P_A} = \frac{T}{T_A}$ だけで求める`,
          isCorrect: false,
          trapReason: r`コックを開いた後はモル数と体積の両方が変化する（$\frac{n_A}{V_A} = 1.0 \neq \frac{n_A+n_B}{V_A+V_B} = 0.6$）ため、$\frac{T}{T_A} = \frac{5}{3}$ とすると正答の $\frac{P}{P_A} = 1$ と一致しない。状態方程式 $PV=nRT$ に $n_A + n_B$ と $V_A + V_B$ を入れて比をとる。`,
        },
      ],
      coreExplanation: r`全体は断熱かつ剛体壁なので $Q=0,\ W=0 \implies U_{\text{前}}=U_{\text{後}}$ が成り立つ。
$$\frac{3}{2}(n_A T_A + n_B T_B)R = \frac{3}{2}(n_A + n_B)RT$$
$$T = \frac{1.0\times 300 + 2.0\times 600}{1.0 + 2.0} = \frac{1500}{3.0} = 500\text{ K}$$
圧力比は状態方程式より $P_A = \frac{1.0\cdot R\cdot 300}{1.0\text{ L}} = 300R$、$P = \frac{3.0\cdot R\cdot 500}{5.0\text{ L}} = 300R$ だから、
$$\frac{P}{P_A} = \frac{300R}{300R} = 1$$`,
    },
    {
      variantId: "v3",
      question: r`コックのついた細管でつながれた断熱剛体容器A、Bがあり、容器Aに温度 $300\text{ K}$、$1.0\text{ mol}$ の単原子分子理想気体（$C_V=\frac{3}{2}R$）を、容器Bに温度 $540\text{ K}$、$1.0\text{ mol}$ の二原子分子理想気体（$C_V=\frac{5}{2}R$）を封入した。コックを開いて熱平衡に達した後の温度 $T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`$Q=0,\ W=0$ より $n_A C_{VA} T_A + n_B C_{VB} T_B = (n_A C_{VA} + n_B C_{VB})T$ を立てて $T$ を求める`,
          isCorrect: true,
          trapReason: r`定積熱容量 $nC_V$ を重みにした内部エネルギー保存が異種気体混合の一般則であり、そのまま最終温度 $T$ が求まる。`,
        },
        {
          id: "b",
          text: r`両室の物質量がいずれも $1.0\text{ mol}$ と等しいことから、単純な算術平均 $T = \frac{T_A + T_B}{2}$ を立式して温度を求める`,
          isCorrect: false,
          trapReason: r`単原子分子と二原子分子では定積モル比熱 $C_V$ が異なるため、同じモル数でも温度1 Kあたりの内部エネルギー変化が異なる。`,
        },
        {
          id: "c",
          text: r`自由度による係数を入れ替えて、$n_A C_{VB} T_A + n_B C_{VA} T_B = (n_A C_{VA} + n_B C_{VB})T$ の内部エネルギー保存式を立てる`,
          isCorrect: false,
          trapReason: r`各気体の内部エネルギーは自身の定積モル比熱 $C_V$ に比例するため、$C_{VA}$ と $C_{VB}$ を逆にかけてはいけない。`,
        },
        {
          id: "d",
          text: r`定圧モル比熱 $C_P$ を重みにとった保存式 $n_A C_{PA} T_A + n_B C_{PB} T_B = (n_A C_{PA} + n_B C_{PB})T$ を立てて $T$ を求める`,
          isCorrect: false,
          trapReason: r`断熱された剛体容器内では体積が変化せず外部への仕事は $0$ なので、定圧過程で用いる $C_P$ ではなく内部エネルギーに対応する定積モル比熱 $C_V$ で保存式を立てる。`,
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
      question: r`断熱された全体積 $3V_0$ のシリンダーが、熱を通す滑らかなピストンでA室とB室に仕切られている。最初ピストンを固定し、A室（体積 $V_0$）に圧力 $2P_0$・温度 $T_0$、B室（体積 $2V_0$）に圧力 $P_0$・温度 $2T_0$ の単原子分子理想気体を入れた。固定を外して十分時間がたった後の最終圧力 $P$ と温度 $T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`2室の初期圧力と初期温度のそれぞれ単純平均をとり、$P = \frac{2P_0 + P_0}{2}$ および $T = \frac{T_0 + 2T_0}{2}$ とおいて平衡状態を決める`,
          isCorrect: false,
          trapReason: r`A室とB室は体積も物質量も異なるため、単純平均ではなく全内部エネルギー保存と各室の物質量保存を連立する必要がある。`,
        },
        {
          id: "b",
          text: r`各室の物質量 $n_A, n_B$ を状態方程式で表し、全体で $U_{\text{前}} = U_{\text{後}}$ と同圧・同温・$V_A+V_B=3V_0$ を連立させる`,
          isCorrect: true,
          trapReason: r`外枠が断熱で外部仕事 $0$ より $U_{\text{前}}=U_{\text{後}}$ から $P$ が定まり、さらに全物質量と状態方程式から $T$ が確定する。`,
        },
        {
          id: "c",
          text: r`各室の物質量和を出した後、ピストンの透熱を前提に $T_A = T_B$ と各室の体積不変 $V_A=V_0,\ V_B=2V_0$ を連立させる`,
          isCorrect: false,
          trapReason: r`ピストンの固定を外すと滑らかに移動して $P_A = P_B$ となるまでつり合うため、各室の体積は初期値のまま保たれない。`,
        },
        {
          id: "d",
          text: r`全体で $U_{\text{前}} = U_{\text{後}}$ を立てる際に、ピストン移動後の有効体積を大きい方の $2V_0$ として $P(2V_0) = P_A V_A + P_B V_B$ とおく`,
          isCorrect: false,
          trapReason: r`平衡後の2室が占める体積の合計はシリンダーの全体積 $V_0 + 2V_0 = 3V_0$ であり、$2V_0$ ではない。`,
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
      question: r`全体積 $4V_0$ の断熱シリンダーが熱を通す滑らかなピストンで仕切られ、A室に $n_A=1\text{ mol}$、B室に $n_B=3\text{ mol}$ の単原子分子理想気体が温度 $T_0$ で平衡している。A室にのみヒーターで熱量 $Q$ をゆっくり与えて再び平衡に達したとき、A室の体積 $V_A$ と温度上昇量 $\Delta T$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`ヒーターがA室のみにあるため熱はA室に留まるとし、A室の定積昇温 $Q = n_A \frac{3}{2}R\Delta T$ と膨張体積 $V_A > V_0$ を立てる`,
          isCorrect: false,
          trapReason: r`ピストンが熱を通すため、A室へ与えた熱量はB室へも伝わって最終的に両室は同温・同圧の平衡状態になる。`,
        },
        {
          id: "b",
          text: r`再平衡時にA室が膨張して $V_A > V_0$ になると仮定し、全体で定積昇温の式 $Q = (n_A + n_B)\frac{3}{2}R\Delta T$ を立てる`,
          isCorrect: false,
          trapReason: r`透熱可動ピストンでは再平衡後も $P_A=P_B,\ T_A=T_B$ が成立するため、体積比は $n_A : n_B = 1 : 3$ に戻り $V_A = V_0$ のままである。`,
        },
        {
          id: "c",
          text: r`再平衡後の体積比を $V_A : V_B = n_A : n_B$ と確定した上で、全体の加熱式に定圧モル比熱 $Q = (n_A + n_B)\frac{5}{2}R\Delta T$ を立てる`,
          isCorrect: false,
          trapReason: r`シリンダー全体は剛体容器で全体積 $4V_0$ が一定（外部仕事 $0$）なので、$C_P = \frac{5}{2}R$ ではなく定積の $C_V = \frac{3}{2}R$ を用いる。`,
        },
        {
          id: "d",
          text: r`再平衡後も $V_A : V_B = n_A : n_B$ で $V_A$ を確定し、全体断熱・仕事 $0$ より $Q = (n_A + n_B)\frac{3}{2}R\Delta T$ を立てる`,
          isCorrect: true,
          trapReason: r`体積比がモル比に戻ることと、全体系では外部への仕事が $0$ で $Q$ が全内部エネルギー増加になることの両方を正しく捉えている。`,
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
      question: r`断熱シリンダーが断熱材の滑らかな可動ピストンでA室とB室に仕切られ、初期は両室とも $(P_0, V_0, T_0)$ の単原子分子理想気体であった。A室をゆっくり加熱したところ、B室の温度が $T_B = \frac{9}{4}T_0$ になった。B室の体積 $V_B$ と、気体Bが外部にした仕事 $W_B$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`B室に断熱式 $T_0 V_0^{2/3} = T_B V_B^{2/3}$ を立てて $V_B$ を出し、圧縮仕事の符号を $W_B = +\Delta U_B$ として求める`,
          isCorrect: false,
          trapReason: r`B室は断熱かつ圧縮されているため、$Q_B = 0 = \Delta U_B + W_B$ より気体Bが外部にした仕事は負の $W_B = -\Delta U_B$ である。`,
        },
        {
          id: "b",
          text: r`B室の断熱変化に $T_0 V_0 = T_B V_B$ を立てて $V_B$ を出し、第一法則 $0 = \Delta U_B + W_B$ から仕事 $W_B$ を求める`,
          isCorrect: false,
          trapReason: r`温度と体積の関係は $TV = \text{const}$ ではなく、単原子分子のポアソンの法則 $TV^{\gamma - 1} = TV^{2/3} = \text{const}$ である。`,
        },
        {
          id: "c",
          text: r`B室に $T_0 V_0^{2/3} = T_B V_B^{2/3}$ を立てて $V_B$ を出し、$0 = \Delta U_B + W_B$ から $W_B$ を求める`,
          isCorrect: true,
          trapReason: r`$T$-$V$ 形のポアソン式と $Q_B = 0$ の第一法則の両方が正しく、$W_B < 0$ の符号も自然に得られる立式方針である。`,
        },
        {
          id: "d",
          text: r`B室の体積変化を $T_0 V_0 = T_B V_B$ から求め、$W_B = P_0(V_0 - V_B)$ と定圧圧縮の式で気体Bの仕事を算出する`,
          isCorrect: false,
          trapReason: r`B室は温度も圧力も変化する準静的断熱圧縮であり、$TV=\text{const}$ も定圧の仕事式 $P_0\Delta V$ も成立しない。`,
        },
      ],
      coreExplanation: r`B室は単原子分子（$\gamma = \frac{5}{3}$）の断熱変化であり、$TV^{\gamma-1} = TV^{2/3} = \text{const}$ が成立する。
$$\left(\frac{V_0}{V_B}\right)^{2/3} = \frac{T_B}{T_0} = \frac{9}{4} = \left(\frac{3}{2}\right)^2 \implies \frac{V_0}{V_B} = \left(\frac{3}{2}\right)^3 = \frac{27}{8}$$
よって $V_B = \frac{8}{27}V_0$。またB室の断熱変化に第一法則 $Q_B = \Delta U_B + W_B$（$W_B$ は気体Bが外部にした仕事）を適用すると、
$$0 = \frac{3}{2}P_0V_0\left(\frac{9}{4} - 1\right) + W_B \implies W_B = -\frac{15}{8}P_0V_0$$`,
    },
    {
      variantId: "v3",
      question: r`断熱シリンダーが断熱材の滑らかなピストンでA室・B室に仕切られ、初期状態では両室とも $(P_0, V_0, T_0)$ の単原子分子理想気体が入っている。A室に熱量 $Q$ をゆっくり与えて平衡したときの両室の温度 $T_A, T_B$ に関し、$Q$ の式と温度の大小関係を判定する最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`全体系で $Q = \Delta U_A + \Delta U_B$ を立てた上で、最終平衡で熱が均等化するものとして $T_A = T_B > T_0$ と判定する`,
          isCorrect: false,
          trapReason: r`ピストンが断熱材のため熱移動は起きず、平衡時でも同圧・異体積（$V_A > V_B$）なので状態方程式より $T_A > T_B$ となる。`,
        },
        {
          id: "b",
          text: r`全体系で $Q = \Delta U_A + \Delta U_B$ を立て、$P_A = P_B$ と $V_A > V_0 > V_B$・B室断熱圧縮で大小を比べる`,
          isCorrect: true,
          trapReason: r`ピストン仕事の消去に全体系の第一法則を使い、$P_A=P_B$ と同モル数の状態方程式 $\frac{T_A}{T_B}=\frac{V_A}{V_B}>1$ で温度順まで完璧に決まる。`,
        },
        {
          id: "c",
          text: r`ヒーターがA室にあることから $Q = \Delta U_A$ のみを立て、$P_A = P_B$ と $V_A > V_0 > V_B$ より $T_A > T_B > T_0$ と比較する`,
          isCorrect: false,
          trapReason: r`A室はピストンを押してB室を圧縮する仕事をしているため、$Q$ は $\Delta U_A$ だけでなく $\Delta U_B$ の増加分も含めた全体系で立てる必要がある。`,
        },
        {
          id: "d",
          text: r`A室のみの第一法則 $Q = \Delta U_A$ を立て、非加熱のB室は等温として $T_A > T_B = T_0$ と判定する`,
          isCorrect: false,
          trapReason: r`非加熱のB室は断熱圧縮されて外部から仕事をされるため $\Delta U_B > 0$ となり、必ず $T_B > T_0$ に昇温する。`,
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
      question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 5P_0)$ から点 $\mathrm{B}(3V_0, P_0)$ まで直線に沿って変化する。この変化の途中で温度が最高になる点と、温度比 $\frac{T_{\max}}{T_A}$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`2点 $\mathrm{A}, \mathrm{B}$ を結ぶ直線 $P(V)$ を $PV$ へ代入して平方完成し、頂点が定義域 $V_0 \le V \le 3V_0$ にあるかを確かめる`,
          isCorrect: true,
          trapReason: r`端点温度が異なる直線（$T_A \neq T_B$）では線分の中点が最高温度点にならないため、$PV$ の2次関数を平方完成するのが確実である。`,
        },
        {
          id: "b",
          text: r`線分 $\mathrm{AB}$ の幾何学的な中点 $\left(\frac{V_A + V_B}{2}, \frac{P_A + P_B}{2}\right)$ を最高温度点とおき、そこでの $PV$ 比を算出する`,
          isCorrect: false,
          trapReason: r`線分の中点と $PV$ の頂点が一致するのは $T_A = T_B$ の場合だけである。本問は $P_A V_A = 5P_0 V_0 \neq P_B V_B = 3P_0 V_0$ なのでずれる。`,
        },
        {
          id: "c",
          text: r`2点を通る直線 $P(V)$ を $PV$ へ代入して頂点の体積 $V_{\max}$ を出し、温度比を体積比 $\frac{V_{\max}}{V_A}$ だけで立式する`,
          isCorrect: false,
          trapReason: r`温度比は体積比ではなく積の比 $\frac{P_{\max} V_{\max}}{P_A V_A}$ である。圧力も同時に変化しているため $V$ だけの比では誤り。`,
        },
        {
          id: "d",
          text: r`端点 $\mathrm{A}$ と $\mathrm{B}$ を結ぶ直線の傾きから温度も単調に減少すると判定し、$\frac{T_{\max}}{T_A} = 1$ と結論する`,
          isCorrect: false,
          trapReason: r`右下がり直線の途中で等温双曲線が線分の内側に接するため、内部の極大値が両端点の $PV$ を上回るかどうかの確認が必要である。`,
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
      question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 2P_0)$ から点 $\mathrm{B}(5V_0, P_0)$ まで直線に沿って変化する。この変化全体における最高温度 $T_{\max}$ が点Aの温度 $T_A$ の何倍かを求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`線分 $\mathrm{AB}$ の中点 $(3V_0, \frac{3}{2}P_0)$ を最高温度点と確定し、そこでの積 $PV$ と $P_A V_A$ の比を立てる`,
          isCorrect: false,
          trapReason: r`端点温度が大きく異なるため、線分の中点は端点 $\mathrm{B}$ の $PV$ より低くなり、最高温度点にはまったく一致しない。`,
        },
        {
          id: "b",
          text: r`端点 $\mathrm{B}$ の方が $P_A V_A$ より大きいことから $T_{\max} = T_B$ と確定し、$\frac{P_B V_B}{P_A V_A}$ だけで倍率を求める`,
          isCorrect: false,
          trapReason: r`放物線 $PV$ の頂点 $V$ が定義域 $V_0 \le V \le 5V_0$ の内部にギリギリ含まれる場合、端点 $\mathrm{B}$ を上回る最大値が存在する。`,
        },
        {
          id: "c",
          text: r`直線が右下がりで圧力が下がり続けることから端点 $\mathrm{A}$ を最高温度点と判定し、$T_{\max} = T_A$ として倍率を $1$ 倍と求める`,
          isCorrect: false,
          trapReason: r`体積が $V_0$ から $5V_0$ まで大きく増える一方で圧力は半分にしか下がらないため、端点 $\mathrm{A}$ はむしろ最低温度である。`,
        },
        {
          id: "d",
          text: r`直線 $P(V)$ を積 $PV$ へ代入して平方完成し、頂点の $V$ が区間 $[V_0, 5V_0]$ の内側か外側かを判定して $P_A V_A$ と比をとる`,
          isCorrect: true,
          trapReason: r`定義域内に頂点が含まれるかを平方完成で確かめる手順が、端点 $\mathrm{B}$ をわずかに超える最大値を取り逃さない確実な初手である。`,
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
      question: r`ある理想気体を定圧のまま加熱したとき、吸収した熱量 $Q$ のうち、内部エネルギーの増加に使われた割合が $\frac{5}{7}$、気体が外部にした仕事 $W$ に使われた割合が $\frac{2}{7}$ であった。この気体の定積モル比熱 $C_V$ と比熱比 $\gamma = \frac{C_P}{C_V}$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`分子種を単原子分子とみなして $C_V = \frac{3}{2}R$ を先に代入し、マイヤーの関係 $C_P = C_V + R$ から比熱比 $\gamma$ を立てる`,
          isCorrect: false,
          trapReason: r`単原子分子なら $\Delta U : W = 3 : 2$ より割合は $\frac{3}{5}, \frac{2}{5}$ となる。与えられた $\frac{5}{7}, \frac{2}{7}$ から比熱を逆算すべきである。`,
        },
        {
          id: "b",
          text: r`仕事の割合を $\frac{W}{Q} = \frac{R}{C_V} = \frac{2}{7}$ と立式して $C_V$ を求め、$C_P = C_V + R$ から $\gamma = \frac{C_P}{C_V}$ を算出する`,
          isCorrect: false,
          trapReason: r`定圧変化での吸収熱は $Q = nC_P\Delta T$ であるため、仕事の割合は $\frac{R}{C_V}$ ではなく $\frac{R}{C_P}$ である。`,
        },
        {
          id: "c",
          text: r`$\frac{W}{Q} = \frac{R}{C_P} = \frac{2}{7}$ から $C_P$ と $C_V = C_P - R$ を出し、比熱比の定義を $\gamma = \frac{C_V}{C_P}$ として計算する`,
          isCorrect: false,
          trapReason: r`比熱比の定義は $\gamma = \frac{C_P}{C_V} > 1$ である。分子と分母を逆にすると値が $1$ 未満になってしまう。`,
        },
        {
          id: "d",
          text: r`定圧の分配比 $\frac{W}{Q} = \frac{R}{C_P} = \frac{2}{7}$ から $C_P$ を出し、マイヤーの関係 $C_V = C_P - R$ と $\gamma = \frac{C_P}{C_V}$ を立てる`,
          isCorrect: true,
          trapReason: r`$Q = nC_P\Delta T$ と $W = nR\Delta T$ の比から $C_P$ を先に確定し、$C_V$ と $\gamma$ へつなぐ筋道が完全に正しい。`,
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
      question: r`ある多原子分子理想気体の定積モル比熱が $C_V = 3R$ である。この気体 $n\text{ mol}$ を定圧で $\Delta T$ だけ昇温させるときの吸収熱 $Q$ と、同じ気体の比熱比 $\gamma$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`マイヤーの関係 $C_P = C_V + R$ で定圧モル比熱 $C_P$ を求め、$Q = nC_P\Delta T$ と定義 $\gamma = \frac{C_P}{C_V}$ を立てる`,
          isCorrect: true,
          trapReason: r`分子構造が単原子・二原子以外でも理想気体なら $C_P = C_V + R$ が成り立ち、定圧吸収熱と比熱比が即座に求められる。`,
        },
        {
          id: "b",
          text: r`吸収熱を定積の式と同じ $Q = nC_V\Delta T$ とおき、比熱比のみマイヤーの関係 $C_P = C_V + R$ から $\gamma = \frac{C_P}{C_V}$ を立てる`,
          isCorrect: false,
          trapReason: r`定圧昇温では気体が膨張して外部に仕事 $W = nR\Delta T$ をするため、吸収熱は $nC_V\Delta T$ ではなく $nC_P\Delta T$ となる。`,
        },
        {
          id: "c",
          text: r`マイヤーの関係 $C_P = C_V + R$ から $Q = nC_P\Delta T$ を立て、比熱比を $\gamma = \frac{C_V}{C_P}$ の形で算出する`,
          isCorrect: false,
          trapReason: r`比熱比は $\gamma = \frac{C_P}{C_V}$ であり、$C_P > C_V$ より $1$ を超える値となる。分母と分子が逆になっている。`,
        },
        {
          id: "d",
          text: r`単原子分子以外は共通の係数をもつとみて $C_V = \frac{5}{2}R,\ C_P = \frac{7}{2}R$ を用い、$Q = nC_P\Delta T$ と $\gamma = \frac{C_P}{C_V}$ を立てる`,
          isCorrect: false,
          trapReason: r`$C_V = \frac{5}{2}R$ は二原子分子の値である。本問では $C_V = 3R$ と与えられているため、それをそのまま使って $C_P$ を出す。`,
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
      question: r`断熱容器内の $-20^\circ\text{C}$ の氷 $50\text{ g}$ に、$90^\circ\text{C}$ の水 $100\text{ g}$ を加えて熱平衡にした。容器の熱容量は無視でき、氷の比熱 $2.1\text{ J/(g}\cdot\text{K)}$、水の比熱 $4.2\text{ J/(g}\cdot\text{K)}$、氷の融解熱 $336\text{ J/g}$ とする。最終温度 $t$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`氷の融解熱のみを左辺に取り出して水の放熱量 $100\cdot 4.2\cdot 90$ と比べ、全融解すれば $50\cdot 336 + 50\cdot 4.2\cdot t = 100\cdot 4.2(90 - t)$ と立てる`,
          isCorrect: false,
          trapReason: r`氷が $-20^\circ\text{C}$ から $0^\circ\text{C}$ まで温度上昇する際の顕熱 $50\cdot 2.1\cdot 20$ が、比較にも熱量保存式にも抜けている。`,
        },
        {
          id: "b",
          text: r`境界比較をせずに氷水共存を前提として $t = 0^\circ\text{C}$ と固定し、融解する氷の質量を求める式 $m\cdot 336 = 100\cdot 4.2\cdot 90$ を立てる`,
          isCorrect: false,
          trapReason: r`先に $0^\circ\text{C}$ 境界での熱量比較をしないと、氷が全融解してさらに昇温する場合でも誤って $0^\circ\text{C}$ 扱いになってしまう。さらに氷を $-20^\circ\text{C}$ から $0^\circ\text{C}$ へ温める熱量 $50\cdot 2.1\cdot 20$ も式から抜けている。`,
        },
        {
          id: "c",
          text: r`境界 $0^\circ\text{C}$ で氷の昇温熱＋融解熱 $50\cdot 2.1\cdot 20 + 50\cdot 336$ と水の最大放熱量 $100\cdot 4.2\cdot 90$ を比べ、相を確定して立式する`,
          isCorrect: true,
          trapReason: r`$-20^\circ\text{C}$ の氷を $0^\circ\text{C}$ の水にする全熱量と、$90^\circ\text{C}$ の水が出せる最大熱量を先に比べることで最終状態の相が正確に決まる。`,
        },
        {
          id: "d",
          text: r`融解熱を含まない顕熱のみの熱量保存 $50\cdot 2.1\cdot 20 + 50\cdot 4.2\cdot t = 100\cdot 4.2(90 - t)$ を立てて $t$ を求める`,
          isCorrect: false,
          trapReason: r`氷が固体から液体へ相転移するときに必要な融解潜熱 $50\cdot 336\text{ J}$ が欠けているため、最終温度が高くずれる。`,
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
      question: r`断熱容器内の $20^\circ\text{C}$ の水 $180\text{ g}$ に、常圧下で $100^\circ\text{C}$ の水蒸気 $20\text{ g}$ を吹き込んで熱平衡にした。容器の熱容量は無視でき、水の比熱 $4.2\text{ J/(g}\cdot\text{K)}$、水の蒸発熱 $2268\text{ J/g}$ とする。最終温度と状態を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`沸点 $100^\circ\text{C}$ での混合を前提として $m\cdot 2268 = 180\cdot 4.2\cdot 80$ を立て、その質量が凝縮して $100^\circ\text{C}$ で平衡すると結論する`,
          isCorrect: false,
          trapReason: r`この式を解くと $m \approx 26.7\text{ g} > 20\text{ g}$ となり、用意した水蒸気の質量を超えて矛盾する。実際は全量凝縮し、最終温度は $100^\circ\text{C}$ 未満になる。`,
        },
        {
          id: "b",
          text: r`全量凝縮を確かめた上で、凝縮後の水が冷える放熱を置かず $180\cdot 4.2(t - 20) = 20\cdot 2268$ と熱量保存を立てる`,
          isCorrect: false,
          trapReason: r`凝縮してできた $100^\circ\text{C}$ の水 $20\text{ g}$ が最終温度 $t$ まで冷えるときの放熱量 $20\cdot 4.2(100 - t)$ も右辺に加える必要がある。`,
        },
        {
          id: "c",
          text: r`凝縮潜熱の項を含めず、同物質の顕熱のみの熱量保存 $180\cdot 4.2(t - 20) = 20\cdot 4.2(100 - t)$ を立てて $t$ を求める`,
          isCorrect: false,
          trapReason: r`水蒸気が水に変わるときには大きな凝縮潜熱 $20\cdot 2268\text{ J}$ が放出されるため、顕熱だけの保存式では成立しない。`,
        },
        {
          id: "d",
          text: r`境界 $100^\circ\text{C}$ で水の必要吸熱量と水蒸気の全凝縮放熱量を比較し、全量凝縮を確認後 $100^\circ\text{C}$ 水の冷却熱も込めて立式する`,
          isCorrect: true,
          trapReason: r`境界比較で最終状態の相（$t < 100^\circ\text{C}$ の液体のみ）を確定し、凝縮熱＋凝縮水の冷却熱と低温水の吸熱を結ぶ正しい手順である。`,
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
      question: r`比熱比 $\gamma$ の理想気体の断熱変化を表すポアソンの法則 $PV^\gamma = \text{const}$ から、状態方程式を用いて体積 $V$ を消去し、絶対温度 $T$ と圧力 $P$ の関係式を導く最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`状態方程式を $V = \frac{nRT}{P}$ として代入し、$P^1 \cdot P^{-\gamma}$ の指数を $\gamma - 1$ と整理して $T^\gamma P^{\gamma-1} = \text{const}$ を導く`,
          isCorrect: false,
          trapReason: r`$P^1 \cdot P^{-\gamma}$ の指数和は $1 + (-\gamma) = 1 - \gamma$ であり、$\gamma - 1$ とすると符号が反転してしまう。`,
        },
        {
          id: "b",
          text: r`状態方程式から $V \propto \frac{T}{P}$ を代入して $T$ のべき指数を $1$ に保ったまま、$T P^{\gamma-1} = \text{const}$ と整理する`,
          isCorrect: false,
          trapReason: r`$\left(\frac{T}{P}\right)^\gamma = \frac{T^\gamma}{P^\gamma}$ となるため $T$ にも指数 $\gamma$ が付く。また $TP^{\gamma-1}=\text{const}$ では圧縮時に温度が下がり矛盾する。`,
        },
        {
          id: "c",
          text: r`状態方程式を $V = \frac{nRT}{P}$ と変形して $PV^\gamma = \text{const}$ へ代入し、$P^1 \cdot P^{-\gamma} = P^{1-\gamma}$ と指数をまとめる`,
          isCorrect: true,
          trapReason: r`$\left(\frac{nRT}{P}\right)^\gamma$ を正確に展開すると $T^\gamma P^{1-\gamma}=\text{const}$ が得られ、圧縮時に $P$ と $T$ が同時に上昇する整合性も確認できる。`,
        },
        {
          id: "d",
          text: r`状態方程式を $V = \frac{P}{nRT}$ と変形して $PV^\gamma = \text{const}$ へ代入し、$T$ と $P$ のべき指数を整理する`,
          isCorrect: false,
          trapReason: r`状態方程式 $PV = nRT$ を $V$ について解くと $V = \frac{nRT}{P}$ である。分母と分子が逆になっている。`,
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
      question: r`初期温度 $T_0 = 300\text{ K}$、圧力 $P_0$ の二原子分子理想気体（比熱比 $\gamma = \frac{7}{5}$）を準静的に断熱圧縮して、圧力を $2^{7/2}P_0$ にした。このときの最終温度 $T$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`比熱比 $\gamma = \frac{5}{3}$ を選び、$\frac{T}{T_0} = \left(\frac{P}{P_0}\right)^{(\gamma-1)/\gamma}$ に指数 $\frac{2}{5}$ を代入して求める`,
          isCorrect: false,
          trapReason: r`本問は二原子分子（$\gamma = \frac{7}{5}$）であるため、指数は $\frac{2}{5}$ ではなく $\frac{7/5 - 1}{7/5} = \frac{2}{7}$ である。`,
        },
        {
          id: "b",
          text: r`$T^\gamma P^{1-\gamma} = \text{const}$ を $T$ について解く際に分子の $\gamma - 1$ を落として、$\frac{T}{T_0} = \left(\frac{P}{P_0}\right)^{1/\gamma}$ を立てる`,
          isCorrect: false,
          trapReason: r`$T^\gamma P^{1-\gamma}=\text{const}$ より $T \propto P^{(\gamma-1)/\gamma}$ となる。分子の $\gamma-1$ がないと温度上昇を過大に算出する。`,
        },
        {
          id: "c",
          text: r`$T$-$P$ 形の関係で体積変化がないとみなし、ゲイ・リュサックの法則 $\frac{P}{T} = \text{const}$ から $\frac{T}{T_0} = \frac{P}{P_0}$ を立てる`,
          isCorrect: false,
          trapReason: r`断熱圧縮では体積も小さくなるため定積の式は使えない。圧力比に等しい割合では温度は上がらず、べき乗則になる。`,
        },
        {
          id: "d",
          text: r`$T^\gamma P^{1-\gamma}=\text{const}$ から $T \propto P^{(\gamma-1)/\gamma}$ を導き、$\gamma = \frac{7}{5}$ より指数 $\frac{2}{7}$ を代入する`,
          isCorrect: true,
          trapReason: r`状態方程式で $V$ を消去した $T$-$P$ 形ポアソン式と二原子分子の $\gamma = \frac{7}{5}$ を組み合わせる正しい初手である。`,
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
      question: r`一端が閉じた細いガラス管に、長さ $h = 38\text{ cm}$ の水銀柱で空気を閉じ込めた。大気圧は $P_0 = 76\text{ cmHg}$、温度は一定とする。管を水平に置いたときの空気柱の長さが $l_0 = 25\text{ cm}$ であるとき、口を上向きにして水平面から $30^\circ$ の角度に傾けたときの空気柱の長さ $l$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`傾けても管内の水銀柱の長さは変わらないため圧力も $P = P_0 + h$ と確定し、等温のボイルの法則 $P_0 l_0 = P l$ を立てる`,
          isCorrect: false,
          trapReason: r`管が水平面から $30^\circ$ 傾いているため、圧力差に寄与するのは水銀柱の長さ $h$ ではなく鉛直高さ成分 $h\sin 30^\circ$ である。`,
        },
        {
          id: "b",
          text: r`口が上向きで傾けたときの圧力を $P = P_0 - h\sin 30^\circ$ と確定し、ボイルの法則 $P_0 l_0 = P l$ を立てる`,
          isCorrect: false,
          trapReason: r`口が上向きの場合、水銀柱の重力成分は封入空気を押し込む向きに働くため、大気圧に $h\sin 30^\circ$ を足す必要がある。`,
        },
        {
          id: "c",
          text: r`水銀柱の鉛直高さを $h\sin 30^\circ$ として圧力 $P = P_0 + h\sin 30^\circ$ を確定し、ボイルの法則 $P_0 l_0 = P l$ を立てる`,
          isCorrect: true,
          trapReason: r`水平からの傾き角 $30^\circ$ に対する管軸方向の重力成分 $h\sin 30^\circ$ を正しく大気圧に加え、等温のボイルの法則へつないでいる。`,
        },
        {
          id: "d",
          text: r`水銀柱の鉛直高さを $h\cos 30^\circ$ として圧力 $P = P_0 + h\cos 30^\circ$ を確定し、ボイルの法則 $P_0 l_0 = P l$ を立てる`,
          isCorrect: false,
          trapReason: r`水平面となす角が $30^\circ$ のとき、鉛直方向の高さ差は $h\cos 30^\circ$ ではなく $h\sin 30^\circ$ である。`,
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
      question: r`密度 $\rho$・長さ $h = 30\text{ cm}$ の液体柱で、一端が閉じた細いガラス管内に理想気体を封じ込めた。大気圧は液体柱の高さ換算で $P_0 = \rho g H$（$H = 90\text{ cm}$）とする。口を上向きに鉛直に立てて温度 $T_1 = 300\text{ K}$ で気柱の長さが $l_1 = 30\text{ cm}$ のとき、管を水平に置いて温度を $T_2 = 360\text{ K}$ にしたときの気柱の長さ $l_2$ を求める最初の一手はどれか？`,
      choices: [
        {
          id: "a",
          text: r`液柱のつり合いから $P_1 = \rho g(H + h),\ P_2 = \rho g H$ と確定した後、温度一定としてボイルの法則 $P_1 l_1 = P_2 l_2$ を立てる`,
          isCorrect: false,
          trapReason: r`温度が $T_1 = 300\text{ K}$ から $T_2 = 360\text{ K}$ へ上昇しているため、ボイルの法則ではなくボイル・シャルルの法則を立てる必要がある。`,
        },
        {
          id: "b",
          text: r`$P_1 = \rho g(H + h),\ P_2 = \rho g H$ を確定し、断面積を約分したボイル・シャルルの法則 $\frac{P_1 l_1}{T_1} = \frac{P_2 l_2}{T_2}$ を立てる`,
          isCorrect: true,
          trapReason: r`鉛直時の液柱加算と水平時の大気圧一致を確定し、圧力と温度の両方が変わるためボイル・シャルルの法則を正しく立式している。`,
        },
        {
          id: "c",
          text: r`管の向きを水平に倒しても液柱の圧力は同じとみて、定圧のシャルルの法則 $\frac{l_1}{T_1} = \frac{l_2}{T_2}$ で気柱の長さ $l_2$ を立てる`,
          isCorrect: false,
          trapReason: r`鉛直から水平に倒すと液柱の重力が気体を押さなくなり圧力が低下するため、定圧のシャルルの法則は適用できない。`,
        },
        {
          id: "d",
          text: r`$P_1 = \rho g(H + h),\ P_2 = \rho g H$ を確定した後、$\frac{l_1}{P_1 T_1} = \frac{l_2}{P_2 T_2}$ と置いて気柱の長さ $l_2$ を求める`,
          isCorrect: false,
          trapReason: r`ボイル・シャルルの法則は $\frac{PV}{T} = \text{const}$ であり、$P$ を分母に入れると圧力低下時に気柱が縮む逆の比例になる。`,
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

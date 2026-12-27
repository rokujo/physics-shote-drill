import type { Problem } from "@/types/physics";

const r = String.raw;

export const THERMO_PROBLEMS: Problem[] = [
  {
    id: "TH-01",
    field: "thermo",
    unit: r`分子運動論`,
    difficulty: "kyotsu",
    strategyTitle: r`力積・衝突回数・3方向等方性の3段階で圧力を導く`,
    question: r`一辺 $L$ の立方体容器に、質量 $m$ の理想気体分子 $N$ 個が閉じ込められている。壁と分子の衝突は完全弾性衝突とし、分子の速さの2乗平均を $\overline{v^2}$ とする。$v_x > 0$ の分子に着目し、$x$ 軸に垂直な1面の壁が受ける圧力 $P$ を導く手順と結果として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`1回の衝突力積 $mv_x$、単位時間の衝突回数 $\frac{v_x}{2L}$、等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ より $P=\frac{Nm\overline{v^2}}{6L^3}$`,
        isCorrect: false,
        trapReason: r`完全弾性衝突では速度の $x$ 成分が $+v_x$ から $-v_x$ へ反転するため、1回の衝突力積の大きさは $mv_x$ ではなく $2mv_x$ である。`,
      },
      {
        id: "b",
        text: r`1回の衝突力積 $2mv_x$、単位時間の衝突回数 $\frac{v_x}{2L}$、等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ より $P=\frac{Nm\overline{v^2}}{3L^3}$`,
        isCorrect: true,
        trapReason: r`力積 $2mv_x$・往復距離 $2L$ による衝突回数 $\frac{v_x}{2L}$・3方向等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ のすべてが正しい。`,
      },
      {
        id: "c",
        text: r`1回の衝突力積 $2mv_x$、単位時間の衝突回数 $\frac{v_x}{L}$、等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ より $P=\frac{2Nm\overline{v^2}}{3L^3}$`,
        isCorrect: false,
        trapReason: r`同じ1面の壁に再び衝突するまでに分子は対向壁まで往復し、$x$ 方向に距離 $2L$ 進むため、衝突回数は $\frac{v_x}{2L}$ である。`,
      },
      {
        id: "d",
        text: r`1回の衝突力積 $2mv_x$、単位時間の衝突回数 $\frac{v_x}{2L}$ とし、全分子が $x$ 軸方向に運動すると置いて $P=\frac{Nm\overline{v^2}}{L^3}$`,
        isCorrect: false,
        trapReason: r`3次元空間をランダムに運動する気体分子では
$$\overline{v^2}=\overline{v_x^2}+\overline{v_y^2}+\overline{v_z^2}=3\overline{v_x^2}$$
が成り立つため、$\frac{1}{3}$ の係数が必要になる。`,
      },
    ],
    coreExplanation: r`分子運動論の圧力導出は、次の**3ステップ**を順番に積算する。
1. 1回の弾性衝突で壁が受ける力積：速度が $v_x \to -v_x$ に反転するので $2mv_x$。
2. 1分子が同じ壁に1秒間に衝突する回数：往復距離 $2L$ より $\frac{v_x}{2L}$（$v_x > 0$ のとき）。
3. 全 $N$ 分子の合計を面積 $L^2$ で割り、3方向の等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ を適用する。
$$P = \frac{1}{L^2}\cdot N\cdot \overline{\left(2mv_x\cdot \frac{v_x}{2L}\right)} = \frac{Nm\overline{v_x^2}}{L^3} = \frac{Nm\overline{v^2}}{3L^3}$$`,
    examTip: r`「$2mv_x$」「$2L$」「$\frac{1}{3}$」の3つの数字の由来を毎回口ずさんで立式すれば、係数の過不足を防げる。`,
  },
  {
    id: "TH-02",
    field: "thermo",
    unit: r`熱力学第一法則`,
    difficulty: "kyotsu",
    strategyTitle: r`吸収熱・温度上昇・気体の膨張を正に固定して立式する`,
    question: r`単原子分子理想気体が外部から $300\text{ J}$ の熱を吸収し、同時に外部から $120\text{ J}$ の仕事をされて圧縮された。気体が外部にした仕事 $W$ を用いた熱力学第一法則 $Q=\Delta U + W$ から得られる $\Delta U$ として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$300 = \Delta U + 120$ より $\Delta U = +180\text{ J}$`,
        isCorrect: false,
        trapReason: r`気体は外部から仕事をされて圧縮されているため、気体が外部にした仕事 $W$ は $+120\text{ J}$ ではなく $-120\text{ J}$ である。`,
      },
      {
        id: "b",
        text: r`$-300 = \Delta U - 120$ より $\Delta U = -180\text{ J}$`,
        isCorrect: false,
        trapReason: r`外部から熱を吸収しているので $Q$ は正の $+300\text{ J}$ とおく。負の符号は放熱のときに用いる。`,
      },
      {
        id: "c",
        text: r`$300 = \Delta U + (-120)$ より $\Delta U = +420\text{ J}$`,
        isCorrect: true,
        trapReason: r`吸熱より $Q=+300\text{ J}$、圧縮より気体が外部にした仕事 $W=-120\text{ J}$ であり、符号が正しく固定されている。`,
      },
      {
        id: "d",
        text: r`$-300 = \Delta U + 120$ より $\Delta U = -420\text{ J}$`,
        isCorrect: false,
        trapReason: r`吸熱 $Q$ と、気体が外部にした仕事 $W$ の符号がどちらも反転している。`,
      },
    ],
    coreExplanation: r`熱力学第一法則は、**気体が外部にした仕事 $W$** を用いて
$$Q = \Delta U + W$$
に符号規約を固定すると、次のように一意に決まる。
- 吸熱なら $Q > 0$、放熱なら $Q < 0$（今回は $Q = +300\text{ J}$）
- 膨張（外部に仕事をする）なら $W > 0$、圧縮（外部から仕事をされる）なら $W < 0$（今回は $W = -120\text{ J}$）
したがって
$$300 = \Delta U + (-120) \implies \Delta U = +420\text{ J}$$
となり、温度は上昇する。`,
    examTip: r`問題文に「外部から仕事をされた」とあれば、必ずその場で「$W < 0$」と書き換えてから第一法則へ代入しよう。`,
  },
  {
    id: "TH-03",
    field: "thermo",
    unit: r`状態変化`,
    difficulty: "kyotsu",
    strategyTitle: r`$PV^\gamma$ の急な傾きから膨張後の圧力と仕事を比べる`,
    question: r`同じ状態 $(V_0, P_0)$ にある単原子分子理想気体を、体積が $V_0$ から $2V_0$ になるまで、(i) 定圧変化、(ii) 等温変化、(iii) 断熱変化 の3通りの準静的変化で膨張させた。最終圧力 $P_{\text{定圧}}, P_{\text{等温}}, P_{\text{断熱}}$ と、気体が外部にした仕事 $W_{\text{定圧}}, W_{\text{等温}}, W_{\text{断熱}}$ の大小関係として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$P_{\text{定圧}} > P_{\text{断熱}} > P_{\text{等温}}$ かつ $W_{\text{定圧}} > W_{\text{断熱}} > W_{\text{等温}}$`,
        isCorrect: false,
        trapReason: r`比熱比 $\gamma = \frac{5}{3} > 1$ のため、体積が2倍になると断熱変化の圧力は $2^{-5/3}P_0$ となり、等温変化の $2^{-1}P_0$ より低くなる。`,
      },
      {
        id: "b",
        text: r`$P_{\text{定圧}} > P_{\text{等温}} > P_{\text{断熱}}$ かつ $W_{\text{定圧}} > W_{\text{等温}} > W_{\text{断熱}}$`,
        isCorrect: true,
        trapReason: r`断熱膨張では温度が下がるため、$P$-$V$ 図の曲線が等温曲線より下側を通り、最終圧力も面積（仕事）も最も小さい。`,
      },
      {
        id: "c",
        text: r`$P_{\text{定圧}} > P_{\text{等温}} > P_{\text{断熱}}$ かつ $W_{\text{定圧}} = W_{\text{等温}} = W_{\text{断熱}}$`,
        isCorrect: false,
        trapReason: r`体積変化 $\Delta V = V_0$ が同じでも、$P$-$V$ 図上の曲線の下の面積は変化の経路ごとに異なるため仕事は一致しない。`,
      },
      {
        id: "d",
        text: r`$P_{\text{断熱}} > P_{\text{等温}} > P_{\text{定圧}}$ かつ $W_{\text{断熱}} > W_{\text{等温}} > W_{\text{定圧}}$`,
        isCorrect: false,
        trapReason: r`膨張では圧力が下がるため、定圧変化が最も高い圧力 $P_0$ を保つ。大小の順序が逆になっている。`,
      },
    ],
    coreExplanation: r`同じ初期状態 $(V_0, P_0)$ から $V = 2V_0$ まで膨張させたときの最終圧力は次の通り。
- 定圧変化：$P_{\text{定圧}} = P_0$
- 等温変化（$PV=\text{const}$）：$P_{\text{等温}} = \frac{1}{2}P_0$
- 断熱変化（$PV^\gamma=\text{const},\ \gamma=\frac{5}{3}$）：$P_{\text{断熱}} = 2^{-5/3}P_0 < \frac{1}{2}P_0$

また $P$-$V$ 図上での曲線の傾きの大きさは、等温が $\frac{P}{V}$、断熱が $\gamma\frac{P}{V}$ であり $\gamma > 1$ から**断熱曲線の方が急に下がる**。よって全区間で曲線が上から順に「定圧 → 等温 → 断熱」と並び、最終圧力も面積（気体が外部にした仕事 $W$）も同じ順になる。`,
    examTip: r`「膨張＝断熱は等温の下」「圧縮＝断熱は等温の上」と、常に傾きの急さから描けば左右どちらの変化でも迷わない。`,
  },
  {
    id: "TH-04",
    field: "thermo",
    unit: r`熱サイクル`,
    difficulty: "kyotsu",
    strategyTitle: r`正味仕事は面積で出し、分母 $Q_{\text{in}}$ は $Q>0$ の過程だけ拾う`,
    question: r`一定量の単原子分子理想気体が $P$-$V$ 図上で次の長方形サイクルを1周する。
$$\mathrm{A}(V_0, P_0)\to\mathrm{B}(V_0, 2P_0)\to\mathrm{C}(2V_0, 2P_0)$$
$$\to\mathrm{D}(2V_0, P_0)\to\mathrm{A}(V_0, P_0)$$
この熱機関の熱効率 $e$ として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$e = \frac{2}{19}$`,
        isCorrect: false,
        trapReason: r`二原子分子のモル比熱（$C_V=\frac{5}{2}R, C_P=\frac{7}{2}R$）を使うと $Q_{\text{in}}=\frac{19}{2}P_0V_0$ となるが、本問は単原子分子理想気体である。`,
      },
      {
        id: "b",
        text: r`$e = \frac{2}{11}$`,
        isCorrect: false,
        trapReason: r`$\frac{11}{2}P_0V_0$ は放熱量 $Q_{\text{out}}$（$\mathrm{C}\to\mathrm{D}$ と $\mathrm{D}\to\mathrm{A}$ の和）であり、熱効率の分母には吸熱量 $Q_{\text{in}}$ を入れる。`,
      },
      {
        id: "c",
        text: r`$e = \frac{1}{5}$`,
        isCorrect: false,
        trapReason: r`定圧膨張 $\mathrm{B}\to\mathrm{C}$ の吸熱 $5P_0V_0$ のみしか分母に入れておらず、定積昇温 $\mathrm{A}\to\mathrm{B}$ の吸熱 $\frac{3}{2}P_0V_0$ が抜けている。`,
      },
      {
        id: "d",
        text: r`$e = \frac{2}{13}$`,
        isCorrect: true,
        trapReason: r`正味仕事 $W_{\text{net}}=P_0V_0$ を、吸熱過程 $\mathrm{A}\to\mathrm{B}$ と $\mathrm{B}\to\mathrm{C}$ の和 $Q_{\text{in}}=\frac{13}{2}P_0V_0$ で割った正しい熱効率である。`,
      },
    ],
    coreExplanation: r`各過程の内部エネルギー変化 $\Delta U = \frac{3}{2}\Delta(PV)$ と、気体が外部にした仕事 $W$ から熱量 $Q=\Delta U+W$ を調べる。
- $\mathrm{A}\to\mathrm{B}$（定積）：$W=0$、$\Delta U=\frac{3}{2}P_0V_0$ より $Q_{\mathrm{AB}}=+\frac{3}{2}P_0V_0 > 0$（吸熱）
- $\mathrm{B}\to\mathrm{C}$（定圧）：$W=2P_0V_0$、$\Delta U=3P_0V_0$ より $Q_{\mathrm{BC}}=+5P_0V_0 > 0$（吸熱）
- $\mathrm{C}\to\mathrm{D}$（定積）：$W=0$、$\Delta U=-3P_0V_0$ より $Q_{\mathrm{CD}}=-3P_0V_0 < 0$（放熱）
- $\mathrm{D}\to\mathrm{A}$（定圧）：$W=-P_0V_0$、$\Delta U=-\frac{3}{2}P_0V_0$ より $Q_{\mathrm{DA}}=-\frac{5}{2}P_0V_0 < 0$（放熱）

よって吸熱の合計は $Q_{\text{in}} = \frac{3}{2}P_0V_0 + 5P_0V_0 = \frac{13}{2}P_0V_0$。またサイクルの正味仕事は面積より $W_{\text{net}} = P_0V_0$（$Q_{\text{in}}-Q_{\text{out}}=\frac{13}{2}-\frac{11}{2}=1$ で検算一致）。
$$e = \frac{W_{\text{net}}}{Q_{\text{in}}} = \frac{P_0V_0}{\frac{13}{2}P_0V_0} = \frac{2}{13}$$`,
    examTip: r`必ず全過程の $Q$ を出して $Q_{\text{in}} - Q_{\text{out}} = W_{\text{net}}$ が成り立つかを検算すると、計算ミスをほぼゼロにできる。`,
  },
  {
    id: "TH-05",
    field: "thermo",
    unit: r`ピストン問題`,
    difficulty: "kyotsu",
    strategyTitle: r`ピストンの力のつり合いから封入気体の圧力 $P$ を先に確定する`,
    question: r`断面積 $S$ の円筒容器を口を上にして鉛直に置き、質量 $M$ の滑らかに動くピストンで理想気体を閉じ込めた。大気圧を $P_0$、重力加速度を $g$ とする。気体をゆっくり加熱してピストンを高さ $h$ だけ上昇させたとき、封入気体の圧力 $P$ と、気体が外部にした仕事 $W$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$P = P_0 + \frac{Mg}{S}$、$W = P_0 Sh + Mgh$`,
        isCorrect: true,
        trapReason: r`ピストンに働く上向きの気体の力と、下向きの大気圧の力および重力のつり合いから $P$ が定圧に保たれる。`,
      },
      {
        id: "b",
        text: r`$P = P_0 - \frac{Mg}{S}$、$W = P_0 Sh - Mgh$`,
        isCorrect: false,
        trapReason: r`口が上向きの容器ではピストンの重力は下向きに気体を押すため、大気圧に $\frac{Mg}{S}$ を加える必要がある。`,
      },
      {
        id: "c",
        text: r`$P = \frac{Mg}{S}$、$W = Mgh$`,
        isCorrect: false,
        trapReason: r`ピストンの上面から大気圧による力 $P_0 S$ が下向きに働いており、これが圧力と仕事から抜けている。`,
      },
      {
        id: "d",
        text: r`$P = P_0$、$W = P_0 Sh$`,
        isCorrect: false,
        trapReason: r`ピストンに質量 $M$ があるため重力 $Mg$ を支える分の圧力が上乗せされ、仕事にも位置エネルギー増加分 $Mgh$ が含まれる。`,
      },
    ],
    coreExplanation: r`ゆっくり加熱している間、ピストンは常につり合いの状態にある。鉛直上向きを正としてピストンの力のつり合いを立てると、
$$PS = P_0 S + Mg \implies P = P_0 + \frac{Mg}{S}$$
ピストン上昇中も $P_0, M, g, S$ は変わらないため、これは**定圧変化**である。体積変化は $\Delta V = Sh$ だから、気体が外部にした仕事 $W$ は
$$W = P\Delta V = \left(P_0 + \frac{Mg}{S}\right)Sh = P_0 Sh + Mgh$$
これは「大気を押し退ける仕事 $P_0 Sh$」と「ピストンの位置エネルギー増加 $Mgh$」の和に等しい。`,
    examTip: r`ピストン問題を見たら状態方程式を書く前に、まずピストンの作図と力のつり合い $PS=\dots$ を書いて圧力の一定／変化を確定させる。`,
  },
  {
    id: "TH-06",
    field: "thermo",
    unit: r`ピストン問題`,
    difficulty: "niji",
    strategyTitle: r`圧力が体積の1次式になるばね付きピストンは台形面積で仕事を出す`,
    question: r`断面積 $S$ の水平な断熱シリンダーに、質量が無視できる滑らかなピストンで単原子分子理想気体が封入されている。ピストンには自然長にあるばね定数 $k$ のばねが取り付けられ、初期の圧力は大気圧 $P_0$ に等しく体積は $V_0$ である。シリンダー内のヒーターでゆっくり加熱してピストンを $x$ だけ外へ押し出したとき、気体が外部にした仕事 $W$ として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$W = P_0 Sx + kx^2$`,
        isCorrect: false,
        trapReason: r`最終圧力 $P_0 + \frac{kx}{S}$ が全区間で一定とみなした長方形の面積になっており、ばねの弾性力の増加分が2倍に評価されている。`,
      },
      {
        id: "b",
        text: r`$W = P_0 Sx$`,
        isCorrect: false,
        trapReason: r`大気圧に対する仕事のみであり、押し出される途中でばねを縮めるのに費やした仕事 $\frac{1}{2}kx^2$ が抜けている。`,
      },
      {
        id: "c",
        text: r`$W = \frac{1}{2}P_0 Sx + \frac{1}{2}kx^2$`,
        isCorrect: false,
        trapReason: r`大気圧 $P_0$ は最初から一定なので、大気に対する仕事は台形ではなく長方形面積 $P_0 Sx$ になる。`,
      },
      {
        id: "d",
        text: r`$W = P_0 Sx + \frac{1}{2}kx^2$`,
        isCorrect: true,
        trapReason: r`圧力 $P(x)=P_0+\frac{kx}{S}$ の台形面積からも、大気仕事とばね弾性エネルギーの和からも同じ式が得られる。`,
      },
    ],
    coreExplanation: r`変位 $x$（体積増加 $\Delta V = Sx$）でのピストンの力のつり合いは、
$$PS = P_0 S + kx \implies P = P_0 + \frac{kx}{S} = P_0 + \frac{k}{S^2}(V - V_0)$$
圧力 $P$ が体積 $V$ の1次式で増加するため、気体が外部にした仕事 $W$ は $P$-$V$ 図の**台形面積**で求まる。
$$W = \frac{P_0 + \left(P_0 + \frac{kx}{S}\right)}{2}\cdot Sx = P_0 Sx + \frac{1}{2}kx^2$$
エネルギー収支（外気を押す仕事＋ばねの弾性エネルギー増加）とも完全に一致する。`,
    examTip: r`ばね付きピストンでは「$P$-$V$ 台形面積」と「$P_0\Delta V + \frac{1}{2}kx^2$」の両方で計算し、一致することを検算ルールにしよう。`,
  },
  {
    id: "TH-07",
    field: "thermo",
    unit: r`気体混合`,
    difficulty: "kyotsu",
    strategyTitle: r`断熱自由膨張では $Q=0,\ W=0$ から内部エネルギー不変を確定する`,
    question: r`断熱された剛体容器A（体積 $V$）に温度 $T_0$、圧力 $P_0$ の単原子分子理想気体が封入され、コックを隔てた断熱剛体容器B（体積 $2V$）は真空になっている。コックを開いて十分時間がたった後の気体の温度 $T$ と圧力 $P$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$T = T_0$、$P = \frac{1}{3}P_0$`,
        isCorrect: true,
        trapReason: r`真空への自由膨張は $Q=0$ かつ気体が外部にした仕事 $W=0$ なので、$\Delta U=0$ より温度一定となりボイルの法則が成り立つ。`,
      },
      {
        id: "b",
        text: r`$T = 3^{-2/3}T_0$、$P = 3^{-5/3}P_0$`,
        isCorrect: false,
        trapReason: r`ポアソンの法則 $PV^\gamma=\text{const}$ は準静的な断熱変化（外部に仕事をしながらの膨張）に限り成立し、真空への自由膨張には適用できない。`,
      },
      {
        id: "c",
        text: r`$T = T_0$、$P = \frac{1}{2}P_0$`,
        isCorrect: false,
        trapReason: r`コック開放後の全体積は容器Bの $2V$ だけでなく、AとBの和 $V + 2V = 3V$ になる。`,
      },
      {
        id: "d",
        text: r`$T = \frac{1}{3}T_0$、$P = \frac{1}{3}P_0$`,
        isCorrect: false,
        trapReason: r`内部エネルギー保存より温度は $T_0$ のまま不変である。体積が3倍になったときに圧力と温度の両方が $\frac{1}{3}$ になるわけではない。`,
      },
    ],
    coreExplanation: r`断熱された剛体容器の中で真空へ気体が広がる現象を**断熱自由膨張**という。
- 断熱壁のため熱の出入り $Q = 0$
- 壁は動かず、真空側からの抗力もないため気体が外部にした仕事 $W = 0$

熱力学第一法則 $Q = \Delta U + W$ より $\Delta U = 0$ となり、理想気体では**温度が $T = T_0$ のまま不変**になる。全体積は $V + 2V = 3V$ に広がるため、状態方程式より
$$P_0 V = P(3V) \implies P = \frac{1}{3}P_0$$`,
    examTip: r`「断熱」という言葉を見ても即座に $PV^\gamma=\text{const}$ に飛びつかず、まず「準静的に仕事をしたか、真空への自由膨張か」を判定しよう。`,
  },
  {
    id: "TH-08",
    field: "thermo",
    unit: r`気体混合`,
    difficulty: "niji",
    strategyTitle: r`熱を通す可動ピストンは「同圧・同温・体積和・モル保存」の4条件を連立`,
    question: r`断熱された全体積 $V_0$ のシリンダーが、熱をよく通す滑らかな可動ピストンでA室とB室に仕切られている。A室に $n_A = 1.0\text{ mol}$、B室に $n_B = 3.0\text{ mol}$ の単原子分子理想気体を封入し、十分時間がたってつり合った。最終状態における2室の体積比 $V_A : V_B$ と、成立する条件の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$V_A : V_B = 3 : 1$（$P_A = P_B,\ T_A = T_B$）`,
        isCorrect: false,
        trapReason: r`圧力と温度が等しいとき、状態方程式 $PV=nRT$ から体積は物質量に正比例するため、$V_A : V_B = n_A : n_B = 1 : 3$ となる。`,
      },
      {
        id: "b",
        text: r`$V_A : V_B = 1 : 1$（$P_A = P_B,\ T_A = 3T_B$）`,
        isCorrect: false,
        trapReason: r`ピストンが熱をよく通すため、十分時間がたてば熱平衡に達し $T_A = T_B$ が成り立つ。`,
      },
      {
        id: "c",
        text: r`$V_A : V_B = 1 : 3$（$P_A = P_B,\ T_A = T_B$）`,
        isCorrect: true,
        trapReason: r`可動ピストンで $P_A=P_B$、透熱壁で $T_A=T_B$ が同時に成り立ち、各室のモル数比がそのまま体積比になる。`,
      },
      {
        id: "d",
        text: r`$V_A : V_B = 1 : 9$（$P_A = 3P_B,\ T_A = T_B$）`,
        isCorrect: false,
        trapReason: r`ピストンが滑らかに動いて静止したとき、左右からピストンを押す力のつり合いより $P_A = P_B$ である。`,
      },
    ],
    coreExplanation: r`熱を通す滑らかなピストンで仕切られた2室が平衡に達すると、次の**4条件**が同時に成り立つ。
1. 力のつり合い：$P_A = P_B = P$
2. 熱平衡：$T_A = T_B = T$
3. 全体積一定：$V_A + V_B = V_0$
4. 各室の物質量保存：$n_A,\ n_B$ は不変

状態方程式より $V_A = \frac{n_A RT}{P},\ V_B = \frac{n_B RT}{P}$ だから、
$$V_A : V_B = n_A : n_B = 1 : 3$$
となる（$V_A = \frac{1}{4}V_0,\ V_B = \frac{3}{4}V_0$）。`,
    examTip: r`2室問題では、ピストンの「可動／固定」と「透熱／断熱」の2×2表を最初にチェックし、4条件を箇条書きにしてから解く。`,
  },
  {
    id: "TH-09",
    field: "thermo",
    unit: r`気体混合`,
    difficulty: "niji",
    strategyTitle: r`断熱ピストン問題では非加熱側の断熱式 $PV^\gamma$ を先に確定する`,
    question: r`断熱されたシリンダーが、断熱材でできた滑らかな可動ピストンでA室とB室に仕切られている。初期状態では両室とも圧力 $P_0$、体積 $V_0$、温度 $T_0$ の単原子分子理想気体が入っている。A室のヒーターで熱量 $Q$ をゆっくり与えたところ、B室の体積が $\frac{V_0}{8}$ になった。B室の最終圧力 $P_B$ と、与えた熱量 $Q$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$P_B = 32P_0$、$Q = 93P_0V_0$`,
        isCorrect: true,
        trapReason: r`B室に断熱変化 $P_0V_0^{5/3}=P_B(V_0/8)^{5/3}$ を適用して $P_B=32P_0$ とし、全体で $Q=\Delta U_A+\Delta U_B$ を計算した結果と一致する。`,
      },
      {
        id: "b",
        text: r`$P_B = 8P_0$、$Q = 21P_0V_0$`,
        isCorrect: false,
        trapReason: r`B室は断熱壁に囲まれており、圧縮時に温度が上昇する。等温変化 $PV=\text{const}$ は成立しない。`,
      },
      {
        id: "c",
        text: r`$P_B = 32P_0$、$Q = \frac{177}{2}P_0V_0$`,
        isCorrect: false,
        trapReason: r`$\frac{177}{2}P_0V_0$ はA室の内部エネルギー増加 $\Delta U_A$ のみであり、A室がピストンを通してB室にした仕事（$=\Delta U_B=\frac{9}{2}P_0V_0$）が抜けている。`,
      },
      {
        id: "d",
        text: r`$P_B = 32P_0$、$Q = 96P_0V_0$`,
        isCorrect: false,
        trapReason: r`$96P_0V_0$ は最終状態の全内部エネルギー $U_A+U_B$ の値であり、初期状態の内部エネルギー $3P_0V_0$ を差し引く必要がある。`,
      },
    ],
    coreExplanation: r`断熱ピストンの非加熱側（B室）は**準静的な断熱変化**になる。単原子分子（$\gamma=\frac{5}{3}$）より、
$$P_0 V_0^{5/3} = P_B\left(\frac{V_0}{8}\right)^{5/3} \implies P_B = 8^{5/3}P_0 = 32P_0$$
力のつり合いから $P_A = P_B = 32P_0$、全体積一定より $V_A = 2V_0 - \frac{V_0}{8} = \frac{15}{8}V_0$。
- $P_A V_A = 32P_0\cdot\frac{15}{8}V_0 = 60P_0V_0$
- $P_B V_B = 32P_0\cdot\frac{1}{8}V_0 = 4P_0V_0$

シリンダー全体は断熱で外部仕事 $0$ なので、
$$Q = \Delta U_A + \Delta U_B = \frac{3}{2}(60P_0V_0 - P_0V_0) + \frac{3}{2}(4P_0V_0 - P_0V_0) = 93P_0V_0$$`,
    examTip: r`断熱ピストンの2室加熱では「$Q = \Delta U_A + \Delta U_B$」と全体系で第一法則を書けば、ピストンを介した未知の仕事 $W$ を求めずに済む。`,
  },
  {
    id: "TH-10",
    field: "thermo",
    unit: r`状態変化`,
    difficulty: "kyotsu",
    strategyTitle: r`$PV$ を2次関数と見て、頂点が線分内にあるかを確認する`,
    question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 4P_0)$ から点 $\mathrm{B}(4V_0, P_0)$ まで直線に沿って変化する。この変化の途中で温度が最高になる点の $(V, P)$ と、最高温度 $T_{\max}$ の点Aの温度 $T_A$ に対する比 $\frac{T_{\max}}{T_A}$ として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$(2V_0, 3P_0)$、$\frac{T_{\max}}{T_A} = \frac{3}{2}$`,
        isCorrect: false,
        trapReason: r`$(2V_0, 3P_0)$ での $PV$ は $6P_0V_0$ であり、$(\frac{5}{2}V_0, \frac{5}{2}P_0)$ での $\frac{25}{4}P_0V_0=6.25P_0V_0$ より小さい。`,
      },
      {
        id: "b",
        text: r`$\left(\frac{5}{2}V_0, \frac{5}{2}P_0\right)$、$\frac{T_{\max}}{T_A} = \frac{5}{4}$`,
        isCorrect: false,
        trapReason: r`$\frac{5}{4} = \sqrt{\frac{25}{16}}$ であり、温度比 $\frac{T_{\max}}{T_A} = \frac{P_{\max}V_{\max}}{P_A V_A}$ の平方根をとってしまった値である。正しくは $\frac{25/4}{4}=\frac{25}{16}$ である。`,
      },
      {
        id: "c",
        text: r`$\left(\frac{5}{2}V_0, \frac{5}{2}P_0\right)$、$\frac{T_{\max}}{T_A} = \frac{25}{16}$`,
        isCorrect: true,
        trapReason: r`$PV$ の平方完成の頂点 $V=\frac{5}{2}V_0$ が線分AB（$V_0\le V\le 4V_0$）の内側にあり、最大値 $\frac{25}{4}P_0V_0$ を与える。`,
      },
      {
        id: "d",
        text: r`$(V_0, 4P_0)$、$\frac{T_{\max}}{T_A} = 1$`,
        isCorrect: false,
        trapReason: r`直線が右下がりでも、双曲線 $PV=\text{const}$ が線分の内側に接する点で $PV$ は端点 $4P_0V_0$ を上回る。`,
      },
    ],
    coreExplanation: r`状態方程式 $PV = nRT$ より、温度の最大は **$PV$ の最大**に対応する。点 $\mathrm{A}(V_0, 4P_0)$ と点 $\mathrm{B}(4V_0, P_0)$ を結ぶ直線は、
$$P(V) = 5P_0 - \frac{P_0}{V_0}V$$
よって積 $PV$ を平方完成すると、
$$PV = 5P_0 V - \frac{P_0}{V_0}V^2 = -\frac{P_0}{V_0}\left(V - \frac{5}{2}V_0\right)^2 + \frac{25}{4}P_0V_0$$
頂点 $V = \frac{5}{2}V_0$ は定義域 $V_0 \le V \le 4V_0$ の内部にあるため、そこで $P = \frac{5}{2}P_0$ となり最高温度に達する。点Aでは $P_AV_A = 4P_0V_0$ だから、
$$\frac{T_{\max}}{T_A} = \frac{\frac{25}{4}P_0V_0}{4P_0V_0} = \frac{25}{16}$$`,
    examTip: r`最高温度点は直線の**軸切片どうしの中点（$PV$ の頂点）**。線分ABの中点と一致するのは $T_A = T_B$ の場合だけ（例：$\mathrm{A}(V_0, 4P_0),\ \mathrm{B}(4V_0, P_0)$）。必ず定義域内に頂点が入るかも確認しよう。`,
  },
  {
    id: "TH-11",
    field: "thermo",
    unit: r`比熱と内部エネルギー`,
    difficulty: "kyotsu",
    strategyTitle: r`分子種に応じた $C_V$ とマイヤーの関係 $C_P=C_V+R$ で分配する`,
    question: r`室温付近にある $n = 2.0\text{ mol}$ の二原子分子理想気体（定積モル比熱 $C_V = \frac{5}{2}R$）を、定圧のまま温度を $\Delta T = 10\text{ K}$ だけ上昇させた。気体定数を $R = 8.3\text{ J/(mol}\cdot\text{K)}$ として、吸収した熱量 $Q$、内部エネルギー変化 $\Delta U$、気体が外部にした仕事 $W$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$Q = 581\text{ J}$、$\Delta U = 415\text{ J}$、$W = 166\text{ J}$`,
        isCorrect: true,
        trapReason: r`マイヤーの関係より $C_P=\frac{7}{2}R$ となり、$Q=nC_P\Delta T$、$\Delta U=nC_V\Delta T$、$W=nR\Delta T$ がすべて一致する。`,
      },
      {
        id: "b",
        text: r`$Q = 415\text{ J}$、$\Delta U = 249\text{ J}$、$W = 166\text{ J}$`,
        isCorrect: false,
        trapReason: r`これは単原子分子理想気体（$C_V=\frac{3}{2}R,\ C_P=\frac{5}{2}R$）の値であり、二原子分子には回転自由度の分が不足する。`,
      },
      {
        id: "c",
        text: r`$Q = 415\text{ J}$、$\Delta U = 415\text{ J}$、$W = 0\text{ J}$`,
        isCorrect: false,
        trapReason: r`定圧変化では膨張に伴って気体が外部へ仕事 $W = P\Delta V = nR\Delta T$ をするため、$C_P$ は $C_V$ より $R$ だけ大きくなる。`,
      },
      {
        id: "d",
        text: r`$Q = 249\text{ J}$、$\Delta U = 415\text{ J}$、$W = -166\text{ J}$`,
        isCorrect: false,
        trapReason: r`マイヤーの関係は $C_P = C_V + R$ であり、定圧昇温では気体が膨張するため $W > 0$ となる。`,
      },
    ],
    coreExplanation: r`マイヤーの関係 $C_P - C_V = R$ より、二原子分子理想気体の定圧モル比熱は $C_P = \frac{5}{2}R + R = \frac{7}{2}R$ である。また $nR\Delta T = 2.0\times 8.3\times 10 = 166\text{ J}$ を単位にすると計算が速い。
- 吸収熱：$Q = nC_P\Delta T = \frac{7}{2}\times 166 = 581\text{ J}$
- 内部エネルギー変化：$\Delta U = nC_V\Delta T = \frac{5}{2}\times 166 = 415\text{ J}$
- 気体が外部にした仕事：$W = P\Delta V = nR\Delta T = 166\text{ J}$

検算：$\Delta U + W = 415 + 166 = 581\text{ J} = Q$。`,
    examTip: r`定圧変化では $nR\Delta T$ を塊で先に計算すると、単原子なら $Q:\Delta U:W = 5:3:2$、二原子なら $7:5:2$ と一瞬で3量が求まる。`,
  },
  {
    id: "TH-12",
    field: "thermo",
    unit: r`熱量保存`,
    difficulty: "kyotsu",
    strategyTitle: r`顕熱と潜熱を先に比較し、最終状態の相を確定してから立式する`,
    question: r`断熱容器内の $0^\circ\text{C}$ の氷 $100\text{ g}$ に、$60^\circ\text{C}$ の水 $100\text{ g}$ を入れて熱平衡に達した。容器の熱容量は無視でき、氷の融解熱を $336\text{ J/g}$、水の比熱を $4.2\text{ J/(g}\cdot\text{K)}$ とする。最終温度と状態として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$30^\circ\text{C}$ の水 $200\text{ g}$`,
        isCorrect: false,
        trapReason: r`氷を融かすための潜熱 $336\text{ J/g}$ が考慮されておらず、単なる同質量・同物質の温度平均になっている。`,
      },
      {
        id: "b",
        text: r`$0^\circ\text{C}$ で氷が $75\text{ g}$、水が $125\text{ g}$`,
        isCorrect: false,
        trapReason: r`放出熱 $25200\text{ J}$ で融解するのは $75\text{ g}$ の氷であるため、残る氷は $25\text{ g}$、水は合計 $175\text{ g}$ になる。`,
      },
      {
        id: "c",
        text: r`$0^\circ\text{C}$ で氷が $25\text{ g}$、水が $175\text{ g}$`,
        isCorrect: true,
        trapReason: r`高温水が出せる熱量 $25200\text{ J}$ が全氷融解に必要な熱量 $33600\text{ J}$ より小さいため、$0^\circ\text{C}$ で氷が $25\text{ g}$ 残る。`,
      },
      {
        id: "d",
        text: r`$-10^\circ\text{C}$ の氷 $200\text{ g}$`,
        isCorrect: false,
        trapReason: r`最初の系に $0^\circ\text{C}$ より低い物体が存在しないため、熱平衡温度が $0^\circ\text{C}$ を下回ることはない。`,
      },
    ],
    coreExplanation: r`状態変化を伴う熱量保存では、**$0^\circ\text{C}$ を境界とした顕熱と潜熱の比較**を最初に行う。
- $60^\circ\text{C}$ の水 $100\text{ g}$ が $0^\circ\text{C}$ まで冷えるときの最大放熱量：
$$Q_{\text{放,max}} = 100\times 4.2\times 60 = 25200\text{ J}$$
- $0^\circ\text{C}$ の氷 $100\text{ g}$ をすべて融かすのに必要な潜熱：
$$Q_{\text{融,all}} = 100\times 336 = 33600\text{ J}$$

$Q_{\text{放,max}} < Q_{\text{融,all}}$ なので氷は全部は融けきらず、最終温度は **$0^\circ\text{C}$** に確定する。融解する氷の質量は
$$m = \frac{25200}{336} = 75\text{ g}$$
よって氷は $100 - 75 = 25\text{ g}$ 残り、水は $100 + 75 = 175\text{ g}$ となる。`,
    examTip: r`最初から未知温度 $t$ で1本の方程式を立てると相が変わったときに破綻する。必ず「境界温度までにやり取りする熱量」を2つ並べて比べよう。`,
  },
  {
    id: "TH-13",
    field: "thermo",
    unit: r`断熱変化`,
    difficulty: "niji",
    strategyTitle: r`ポアソンの法則に状態方程式を代入して問われた2変数へ変換する`,
    question: r`初期温度 $T_0$、圧力 $P_0$、体積 $V_0$ の単原子分子理想気体を、断熱のまま体積が $8V_0$ になるまでゆっくり膨張させた。このときの最終温度 $T$ と最終圧力 $P$ の組として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$T = \frac{T_0}{8}$、$P = \frac{P_0}{8}$`,
        isCorrect: false,
        trapReason: r`体積が8倍で圧力が $\frac{1}{8}$ になるのは等温変化（$T=T_0$）の場合である。さらに温度まで $\frac{1}{8}$ になると状態方程式とも矛盾する。`,
      },
      {
        id: "b",
        text: r`$T = \frac{T_0}{4}$、$P = \frac{P_0}{32}$`,
        isCorrect: true,
        trapReason: r`単原子分子の $\gamma=\frac{5}{3}$ により $TV^{2/3}=\text{const}$ から $T=\frac{T_0}{4}$、$PV^{5/3}=\text{const}$ から $P=\frac{P_0}{32}$ が得られる。`,
      },
      {
        id: "c",
        text: r`$T = \frac{T_0}{2}$、$P = \frac{P_0}{16}$`,
        isCorrect: false,
        trapReason: r`$8^{1/3}=2$ より $T$ のべき指数を $\frac{1}{3}$ としたものだが、単原子分子では $\gamma-1=\frac{2}{3}$ であり $8^{2/3}=4$ となる。`,
      },
      {
        id: "d",
        text: r`$T = \frac{T_0}{4}$、$P = \frac{P_0}{16}$`,
        isCorrect: false,
        trapReason: r`$\frac{P}{P_0}=\frac{T}{T_0}\cdot\frac{V_0}{V}=\frac{1}{4}\cdot\frac{1}{8}=\frac{1}{32}$ であり、状態方程式による検算が一致しない。`,
      },
    ],
    coreExplanation: r`単原子分子理想気体の比熱比は $\gamma = \frac{C_P}{C_V} = \frac{5/2}{3/2} = \frac{5}{3}$ である。
まずポアソンの法則 $PV^\gamma = \text{const}$ より最終圧力は、
$$P = P_0\left(\frac{V_0}{8V_0}\right)^{5/3} = P_0\cdot 8^{-5/3} = P_0\cdot 2^{-5} = \frac{P_0}{32}$$
また状態方程式 $P = \frac{nRT}{V}$ を代入した $TV^{\gamma-1} = TV^{2/3} = \text{const}$ より、
$$T = T_0\left(\frac{V_0}{8V_0}\right)^{2/3} = T_0\cdot 8^{-2/3} = T_0\cdot 2^{-2} = \frac{T_0}{4}$$
状態方程式検算：
$$PV = \frac{P_0}{32}\cdot 8V_0 = \frac{1}{4}P_0V_0 \implies T = \frac{T_0}{4}$$`,
    examTip: r`断熱変化で2つの量を求めたら、必ず「$\frac{P}{P_0}\cdot\frac{V}{V_0} = \frac{T}{T_0}$」が成立しているか最後の1秒で検算する。`,
  },
  {
    id: "TH-14",
    field: "thermo",
    unit: r`気体と力学`,
    difficulty: "niji",
    strategyTitle: r`管の向きに応じた水銀柱の重力成分を加減して圧力を先に立てる`,
    question: r`一端が閉じた一様な断面積の細いガラス管に、長さ $h = 19\text{ cm}$ の水銀柱で理想気体が閉じ込められている。大気圧を $P_0 = 76\text{ cmHg}$、温度を一定とする。管を鉛直に立てて口を上向きにしたときの気柱の長さが $l_1 = 24\text{ cm}$ であった。同じ管を鉛直に立てて口を下向き（水銀はこぼれない）にしたときの気柱の長さ $l_2$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$l_2 = 24\text{ cm}$`,
        isCorrect: false,
        trapReason: r`管を上下反転させると水銀柱の重力が封入気体を圧縮する向きから引き離す向きに変わるため、圧力が低下し気柱は長くなる。`,
      },
      {
        id: "b",
        text: r`$l_2 = 14.4\text{ cm}$`,
        isCorrect: false,
        trapReason: r`ボイルの法則は $P_1 l_1 = P_2 l_2$ であり、$l_2 = \frac{P_2}{P_1}l_1$ と逆比で掛けてしまっている。`,
      },
      {
        id: "c",
        text: r`$l_2 = 30\text{ cm}$`,
        isCorrect: false,
        trapReason: r`口を下向きにしたときの圧力は $P_0$ ではなく、大気圧から水銀柱の重さ分を引いた $P_0 - 19 = 57\text{ cmHg}$ である。`,
      },
      {
        id: "d",
        text: r`$l_2 = 40\text{ cm}$`,
        isCorrect: true,
        trapReason: r`$P_1 = 76+19=95\text{ cmHg}$ と $P_2 = 76-19=57\text{ cmHg}$ をボイルの法則に代入すると $l_2=40\text{ cm}$ となる。`,
      },
    ],
    coreExplanation: r`水銀柱の力のつり合いから、管の向きごとに封入気体の圧力を確定する。
- 口が上向き：$P_1 = P_0 + 19 = 76 + 19 = 95\text{ cmHg}$
- 口が下向き：$P_2 + 19 = P_0 \implies P_2 = 76 - 19 = 57\text{ cmHg}$

温度と断面積が一定なので、ボイルの法則 $P_1 l_1 = P_2 l_2$ より
$$95 \times 24 = 57 \times l_2$$
$95 = 5\times 19,\ 57 = 3\times 19$ と約分すれば、
$$l_2 = \frac{5}{3}\times 24 = 40\text{ cm}$$`,
    examTip: r`水銀柱の長さ $h$ をそのまま圧力単位 $\text{cmHg}$ で扱えば、$\rho g$ を毎回掛ける必要がなく、$76$ や $19$ のような整数の約分もすぐ見つかる。`,
  },
];

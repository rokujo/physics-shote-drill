import type { Problem } from "@/types/physics";

const r = String.raw;

export const THERMO_PROBLEMS: Problem[] = [
  {
    id: "TH-01",
    field: "thermo",
    unit: r`分子運動論`,
    difficulty: "kyotsu",
    strategyTitle: r`力積・衝突回数・3方向等方性の3段階で圧力を導く`,
    question: r`一辺 $L$ の立方体容器に、質量 $m$ の理想気体分子 $N$ 個が閉じ込められている。壁と分子の衝突は完全弾性衝突とし、分子の速さの2乗平均を $\overline{v^2}$ とする。分子の速度の $x$ 成分を $v_x$ とする（向きにかかわらず同じ壁へ衝突する速さは $|v_x|$）。$x$ 軸に垂直な1面の壁が受ける圧力 $P$ を導く最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`1回の衝突力積を $m|v_x|$、往復距離 $2L$ から衝突回数を $\frac{|v_x|}{2L}$ とおき、$N$ 個分を合計して $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ で面積 $L^2$ で割る`,
        isCorrect: false,
        trapReason: r`完全弾性衝突では速度の $x$ 成分の符号が反転するため、1回の衝突で壁が受ける力積の大きさは $m|v_x|$ ではなく $2m|v_x|$ である。`,
      },
      {
        id: "b",
        text: r`1回の衝突力積を $2m|v_x|$、往復距離 $2L$ から衝突回数を $\frac{|v_x|}{2L}$ とおき、$N$ 個分を合計して $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ で面積 $L^2$ で割る`,
        isCorrect: true,
        trapReason: r`弾性衝突の力積 $2m|v_x|$、同じ壁への往復衝突回数 $\frac{|v_x|}{2L}$、$N$ 分子の合計、3方向等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$、面積 $L^2$ のすべてが正しくそろう。`,
      },
      {
        id: "c",
        text: r`1回の衝突力積を $2m|v_x|$、片道距離 $L$ から衝突回数を $\frac{|v_x|}{L}$ とおき、$N$ 個分を合計して $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ で面積 $L^2$ で割る`,
        isCorrect: false,
        trapReason: r`着目している1面の壁に再び衝突するまでに分子は対向壁まで往復し、$x$ 方向に距離 $2L$ 進むため、衝突回数は $\frac{|v_x|}{2L}$ となる。`,
      },
      {
        id: "d",
        text: r`1回の衝突力積を $2m|v_x|$、往復距離 $2L$ から衝突回数を $\frac{|v_x|}{2L}$ とおき、$N$ 個分を合計して $\overline{v_x^2}=\overline{v^2}$ として面積 $L^2$ で割る`,
        isCorrect: false,
        trapReason: r`3次元空間をランダムに運動する気体分子では $\overline{v^2}=\overline{v_x^2}+\overline{v_y^2}+\overline{v_z^2}=3\overline{v_x^2}$ が成り立つため、$\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ を使う。`,
      },
    ],
    coreExplanation: r`分子運動論の圧力導出は、次の**3ステップ**を順番に積算する。
1. 1回の弾性衝突で壁が受ける力積：速度の $x$ 成分の向きが反転するので大きさは $2m|v_x|$。
2. 1分子が同じ壁に1秒間に衝突する回数：$v_x$ の符号にかかわらず往復距離 $2L$ ごとに1回衝突するので $\frac{|v_x|}{2L}$。
3. 全 $N$ 分子の合計を面積 $L^2$ で割り、3方向の等方性 $\overline{v_x^2}=\frac{1}{3}\overline{v^2}$ を適用する。
$$P = \frac{1}{L^2}\cdot N\cdot \overline{\left(2m|v_x|\cdot \frac{|v_x|}{2L}\right)} = \frac{Nm\overline{v_x^2}}{L^3} = \frac{Nm\overline{v^2}}{3L^3}$$`,
    examTip: r`「$2m|v_x|$」「$2L$」「$\frac{1}{3}$」の3つの数字の由来を毎回口ずさんで立式すれば、係数の過不足を防げる。`,
  },
  {
    id: "TH-02",
    field: "thermo",
    unit: r`熱力学第一法則`,
    difficulty: "kyotsu",
    strategyTitle: r`吸収熱・温度上昇・気体の膨張を正に固定して立式する`,
    question: r`単原子分子理想気体が外部から $300\text{ J}$ の熱を吸収し、同時に外部から $120\text{ J}$ の仕事をされて圧縮された。気体が外部にした仕事 $W$ を用いて内部エネルギー変化 $\Delta U$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`吸熱を $Q=+300\text{ J}$、外部からの仕事を $W=+120\text{ J}$ と定めて $Q=\Delta U+W$ に代入する`,
        isCorrect: false,
        trapReason: r`気体は外部から仕事をされて圧縮されているため、気体が外部にした仕事 $W$ は正ではなく負の値 $-120\text{ J}$ とおく必要がある。`,
      },
      {
        id: "b",
        text: r`熱の出入りを $Q=-300\text{ J}$、圧縮の仕事を $W=-120\text{ J}$ と定めて $Q=\Delta U+W$ に代入する`,
        isCorrect: false,
        trapReason: r`外部から熱を吸収している過程なので、吸熱の $Q$ は正の $+300\text{ J}$ とする。負符号は放熱のときに用いる。`,
      },
      {
        id: "c",
        text: r`吸熱を $Q=+300\text{ J}$、気体が外部にした仕事を $W=-120\text{ J}$ と定めて $Q=\Delta U+W$ に代入する`,
        isCorrect: true,
        trapReason: r`吸熱を $Q>0$、圧縮により気体が外部にした仕事を $W<0$ と一貫して固定しており、第一法則の符号が正しくそろう。`,
      },
      {
        id: "d",
        text: r`熱の出入りを $Q=-300\text{ J}$、気体の仕事を $W=+120\text{ J}$ と定めて $Q=\Delta U+W$ に代入する`,
        isCorrect: false,
        trapReason: r`吸熱 $Q$ と、気体が外部にした仕事 $W$ の符号がどちらも本来の定義とは逆向きになっている。`,
      },
    ],
    coreExplanation: r`第一法則 $Q = \Delta U + W$ では、符号を次のように固定する（$W$ は**気体が外部にした仕事**）。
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
    question: r`同じ状態 $(V_0, P_0)$ にある単原子分子理想気体を、体積が $V_0$ から $2V_0$ になるまで、(i) 定圧変化、(ii) 等温変化、(iii) 断熱変化 の3通りの準静的変化で膨張させた。最終圧力と気体が外部にした仕事 $W$ の大小関係を判定する最初の一手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$P$-$V$ 図上で断熱の傾きの大きさを $\frac{1}{\gamma}\frac{P}{V}$ として等温より上側に描き、各曲線下の面積を比べる`,
        isCorrect: false,
        trapReason: r`断熱曲線 $PV^\gamma=\text{const}$ の傾きの大きさは $\gamma\frac{P}{V}$ であり $\gamma>1$ なので、等温の $\frac{P}{V}$ より急に下がって下側を通る。`,
      },
      {
        id: "b",
        text: r`$P$-$V$ 図上で断熱の傾きの大きさを $\gamma\frac{P}{V}$ として等温より下側に描き、各曲線下の面積を比べる`,
        isCorrect: true,
        trapReason: r`$\gamma=\frac{5}{3}>1$ より膨張時の曲線が上から「定圧・等温・断熱」と並び、最終圧力と仕事（面積）の順序が同時に確定する。`,
      },
      {
        id: "c",
        text: r`体積変化 $\Delta V=V_0$ が3通りとも共通なので、仕事は同じ $P_0\Delta V$ で比較し、最終圧力のみ状態方程式で比べる`,
        isCorrect: false,
        trapReason: r`体積変化が同じでも、気体が外部にした仕事は $P$-$V$ 図の各曲線の下の面積で決まるため、圧力が変わる等温・断熱では $P_0\Delta V$ にならない。`,
      },
      {
        id: "d",
        text: r`断熱膨張では $Q=0$ のため温度不変とみて、$P$-$V$ 図では断熱と等温を同じ曲線 $PV=\text{const}$ として並べる`,
        isCorrect: false,
        trapReason: r`断熱は $Q=0$ を意味するだけで、膨張で外部に仕事 $W>0$ をすると第一法則より $\Delta U = -W < 0$ となり温度が下がる。そのため断熱は等温より急に下がる曲線になる。`,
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
この熱機関の熱効率 $e$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U=\frac{5}{2}\Delta(PV)$ と $W$ から全4過程の $Q>0$ を拾い $e=\frac{W_{\text{net}}}{Q_{\text{in}}}$ を立てる`,
        isCorrect: false,
        trapReason: r`$\Delta U=\frac{5}{2}\Delta(PV)$ は二原子分子理想気体の式である。本問の単原子分子理想気体では $\Delta U=\frac{3}{2}\Delta(PV)$ を用いる。`,
      },
      {
        id: "b",
        text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U=\frac{3}{2}\Delta(PV)$ と $W$ から放熱過程の $|Q|$ の和を分母に入れて $e=\frac{W_{\text{net}}}{Q_{\text{out}}}$ を立てる`,
        isCorrect: false,
        trapReason: r`熱効率の定義は正味仕事を総吸熱量 $Q_{\text{in}}$ で割る $e=\frac{W_{\text{net}}}{Q_{\text{in}}}$ であり、放熱量 $Q_{\text{out}}$ を分母にしてはいけない。`,
      },
      {
        id: "c",
        text: r`囲まれた面積を $W_{\text{net}}$ とし、体積が増える膨張過程 $\mathrm{B}\to\mathrm{C}$ の吸収熱だけを取り出して $e=\frac{W_{\text{net}}}{Q_{\mathrm{BC}}}$ を立てる`,
        isCorrect: false,
        trapReason: r`定積昇温 $\mathrm{A}\to\mathrm{B}$ でも $W=0,\ \Delta U>0$ より吸熱が起きるため、膨張過程だけでなく全4過程の $Q$ を調べて $Q>0$ をすべて拾う必要がある。`,
      },
      {
        id: "d",
        text: r`囲まれた面積を $W_{\text{net}}$ とし、$\Delta U=\frac{3}{2}\Delta(PV)$ と $W$ から全4過程の $Q>0$ を拾い $e=\frac{W_{\text{net}}}{Q_{\text{in}}}$ を立てる`,
        isCorrect: true,
        trapReason: r`正味仕事を面積で求め、単原子分子の $\Delta U$ と $W$ から全過程の $Q=\Delta U+W$ を判定して $Q>0$ のみを分母に集める正しい方針である。`,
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
    question: r`断面積 $S$ の円筒容器を口を上にして鉛直に置き、質量 $M$ の滑らかに動くピストンで理想気体を閉じ込めた。大気圧を $P_0$、重力加速度を $g$ とする。気体をゆっくり加熱してピストンを高さ $h$ だけ上昇させたとき、封入気体の圧力 $P$ と気体が外部にした仕事 $W$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`ピストンの鉛直方向のつり合い $PS = P_0 S + Mg$ から定圧であることを確定し、$W = PSh$ を立てる`,
        isCorrect: true,
        trapReason: r`上向きの気体の力 $PS$ と下向きの大気圧の力 $P_0 S$・重力 $Mg$ がつり合うため定圧変化とわかり、$W=P\Delta V=PSh$ がそのまま使える。`,
      },
      {
        id: "b",
        text: r`ピストンの鉛直方向のつり合い $PS + Mg = P_0 S$ から圧力を確定し、体積増加分 $Sh$ を掛けて $W = PSh$ を立てる`,
        isCorrect: false,
        trapReason: r`口が上向きの容器ではピストンの重力 $Mg$ は下向きに気体を押す側であり、$P_0 S$ と同じ辺に加えなければならない。`,
      },
      {
        id: "c",
        text: r`ピストンの重力のみを支えるつり合い $PS = Mg$ から圧力を確定し、気体が外部にした仕事 $W = PSh$ を立てる`,
        isCorrect: false,
        trapReason: r`ピストンの上面には大気圧による下向きの力 $P_0 S$ も働いており、つり合い式に $P_0 S$ が欠かせない。`,
      },
      {
        id: "d",
        text: r`封入気体の圧力は外気と等しい $P = P_0$ とし、仕事は定圧の式 $W = P_0 Sh$ に位置エネルギーを加えず立てる`,
        isCorrect: false,
        trapReason: r`ピストンに質量 $M$ があるため重力 $Mg$ を支える分の圧力が上乗せされ、$P$ は大気圧 $P_0$ より大きくなる。`,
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
    question: r`断面積 $S$ の水平な断熱シリンダーに、質量が無視できる滑らかなピストンで単原子分子理想気体が封入されている。ピストンには自然長にあるばね定数 $k$ のばねが取り付けられ、初期の圧力は大気圧 $P_0$ に等しく体積は $V_0$ である。シリンダー内のヒーターでゆっくり加熱してピストンを $x$ だけ外へ押し出したとき、気体が外部にした仕事 $W$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`押し出し後の圧力 $P_1 = P_0 + \frac{kx}{S}$ を定圧とみなして、長方形の面積 $W = P_1 Sx$ で仕事を立てる`,
        isCorrect: false,
        trapReason: r`押し出し途中で圧力は $P_0$ から $P_1$ へ直線的に増えるため、$P_1 Sx$ はばねに対する仕事を2倍に過大評価してしまう。`,
      },
      {
        id: "b",
        text: r`外気圧 $P_0$ に対する仕事だけをとり、ばねからの弾性力は外力から外して $W = P_0 Sx$ のみで仕事を立てる`,
        isCorrect: false,
        trapReason: r`ばねは気体系の外部からピストンを押し返す力を及ぼすため、ばねを縮める仕事 $\frac{1}{2}kx^2$ も気体が外部にした仕事に含まれる。`,
      },
      {
        id: "c",
        text: r`初期圧力を $0$、最終圧力を $P_1 = P_0 + \frac{kx}{S}$ とする三角形の面積 $W = \frac{1}{2}P_1 Sx$ で仕事を立てる`,
        isCorrect: false,
        trapReason: r`初期の圧力は $0$ ではなく大気圧 $P_0$ であるため、$P$-$V$ 図の領域は三角形ではなく上底 $P_0$・下底 $P_1$ の台形になる。`,
      },
      {
        id: "d",
        text: r`$PS = P_0 S + kx$ より圧力を変位の1次式と確かめ、台形面積 $W = \frac{P_0 + P}{2}\cdot Sx$ を立てる`,
        isCorrect: true,
        trapReason: r`$P(x)=P_0+\frac{kx}{S}$ は体積の1次式なので台形面積が厳密に仕事を与え、大気仕事とばね弾性エネルギーの和とも一致する。`,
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
    question: r`断熱された剛体容器A（体積 $V$）に温度 $T_0$、圧力 $P_0$ の単原子分子理想気体が封入され、コックを隔てた断熱剛体容器B（体積 $2V$）は真空になっている。コックを開いて十分時間がたった後の気体の温度 $T$ と圧力 $P$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`断熱かつ真空への膨張で $Q=0,\ W=0$ とし、第一法則から $\Delta U=0$（温度一定）を得て全体積 $3V$ でボイルの法則を立てる`,
        isCorrect: true,
        trapReason: r`断熱剛体容器での真空自由膨張は熱の出入りも外部への仕事も $0$ であり、理想気体では内部エネルギー保存から等温となる。`,
      },
      {
        id: "b",
        text: r`断熱壁で囲まれているので、準静的断熱変化のポアソンの法則 $P_0 V^{5/3} = P(3V)^{5/3}$ を立てて $P$ と $T$ を求める`,
        isCorrect: false,
        trapReason: r`ポアソンの法則 $PV^\gamma=\text{const}$ は気体が外部に仕事をしながら準静的に変化するときのみ成り立ち、真空への自由膨張には使えない。`,
      },
      {
        id: "c",
        text: r`断熱かつ真空への膨張で $Q=0,\ W=0$ から温度一定を得て、気体が容器Bへ移るとしてボイルの法則 $P_0 V = P(2V)$ を立てる`,
        isCorrect: false,
        trapReason: r`コック開放後の気体は容器AとBの両方に広がるため、最終体積は $2V$ ではなく $V + 2V = 3V$ として立式する。`,
      },
      {
        id: "d",
        text: r`容器の圧力 $P_0$ を保ったまま体積が $3V$ へ広がる定圧膨張とみなし、シャルルの法則 $\frac{V}{T_0}=\frac{3V}{T}$ で温度を求める`,
        isCorrect: false,
        trapReason: r`自由膨張では外部から熱を受け取らず内部エネルギーが保存されるため、定圧で温度が3倍に上がる現象は起こらない。`,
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
    question: r`断熱された全体積 $V_0$ のシリンダーが、熱をよく通す滑らかな可動ピストンでA室とB室に仕切られている。A室に $n_A = 1.0\text{ mol}$、B室に $n_B = 3.0\text{ mol}$ の単原子分子理想気体を封入し、十分時間がたってつり合った。最終状態における2室の体積比 $V_A : V_B$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`左右の体積は等分 $V_A = V_B$ とおき、熱平衡 $T_A = T_B$ から各室の圧力比 $P_A : P_B = n_A : n_B$ を求める`,
        isCorrect: false,
        trapReason: r`ピストンが滑らかに可動なので、静止時には左右の圧力が等しく $P_A = P_B$ となり、体積は物質量に応じて変化する。`,
      },
      {
        id: "b",
        text: r`力のつり合い $P_A = P_B$ と断熱条件 $P_A V_A^{5/3} = P_B V_B^{5/3}$ を連立させ、各室の温度を別に算出する`,
        isCorrect: false,
        trapReason: r`仕切りは熱をよく通すピストンなので熱平衡 $T_A = T_B$ が成立する。また断熱式は同一気体の準静的変化に使う式である。`,
      },
      {
        id: "c",
        text: r`可動と透熱の条件から $P_A = P_B,\ T_A = T_B$ と全体積 $V_A + V_B = V_0$、各室のモル保存を連立させ状態方程式を比較する`,
        isCorrect: true,
        trapReason: r`同圧・同温・体積和・モル保存の4条件がそろい、状態方程式 $PV=nRT$ から直ちに $V_A : V_B = n_A : n_B$ と導ける。`,
      },
      {
        id: "d",
        text: r`透熱条件 $T_A = T_B$ を用い、物質量が多い側が押し勝つため $P_A V_A = P_B V_B$ となる圧力条件を先に立てる`,
        isCorrect: false,
        trapReason: r`状態方程式より $PV \propto nT$ だから、$T_A = T_B$ かつ $n_A \neq n_B$ では $P_A V_A \neq P_B V_B$ であり、等しいのは $P_A = P_B$ である。`,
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
    question: r`断熱されたシリンダーが、断熱材でできた滑らかな可動ピストンでA室とB室に仕切られている。初期状態では両室とも圧力 $P_0$、体積 $V_0$、温度 $T_0$ の単原子分子理想気体が入っている。A室のヒーターで熱量 $Q$ をゆっくり与えたところ、B室の体積が $\frac{V_0}{8}$ になった。B室の最終圧力 $P_B$ と与えた熱量 $Q$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`B室に断熱式 $P_0 V_0^{5/3} = P_B V_B^{5/3}$ を立てて $P_B$ を出し、全体で $Q = \Delta U_A + \Delta U_B$ を立てる`,
        isCorrect: true,
        trapReason: r`断熱ピストンの非加熱側B室は準静的な断熱圧縮となる。$P_A=P_B$ と全体積一定を使えば未知のピストン仕事を求めずに $Q$ が決まる。`,
      },
      {
        id: "b",
        text: r`B室の温度は不変とみてボイルの法則 $P_0 V_0 = P_B V_B$ で $P_B$ を求め、全体系で $Q = \Delta U_A + \Delta U_B$ を立てる`,
        isCorrect: false,
        trapReason: r`B室は断熱壁に囲まれて圧縮されるため温度が上がる。等温変化のボイルの法則は適用できず、ポアソンの法則が必要である。`,
      },
      {
        id: "c",
        text: r`B室に断熱式 $P_0 V_0^{5/3} = P_B V_B^{5/3}$ を立てて $P_B$ を確定し、加熱側A室のみで $Q = \Delta U_A$ とおいて熱量を求める`,
        isCorrect: false,
        trapReason: r`A室はピストンを押してB室に仕事（$=\Delta U_B$）をしているため、$Q$ はA室の内部エネルギー増加だけでなくB室の増加分も含む。`,
      },
      {
        id: "d",
        text: r`断熱ピストンの両側で熱平衡 $T_A = T_B$ が成り立つとし、つり合い $P_A = P_B$ と全体積一定から状態量と熱量 $Q$ を連立する`,
        isCorrect: false,
        trapReason: r`仕切りが断熱材のピストンであるため熱はB室へ直接移動せず、両室の最終温度は等しくならない（$T_A > T_B$）。`,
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
    question: r`一定量の理想気体の状態が、$P$-$V$ 図上で点 $\mathrm{A}(V_0, 4P_0)$ から点 $\mathrm{B}(4V_0, P_0)$ まで直線に沿って変化する。この変化の途中で温度が最高になる点と、そのときの温度比 $\frac{T_{\max}}{T_A}$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`直線上の変化では温度も直線的に変わるとみなし、両端点の平均 $\frac{T_A+T_B}{2}$ をとって $\frac{T_{\max}}{T_A}$ を求める`,
        isCorrect: false,
        trapReason: r`状態方程式より $T \propto PV$ であり、直線 $P(V)$ 上では $PV$ が上に凸の2次関数となるため、温度は端点どうしで直線的には変化せず内部で極大をとる。`,
      },
      {
        id: "b",
        text: r`圧力と体積が逆比例するボイルの法則 $PV = \text{const}$ を適用し、変化中の温度は一定値 $T_A$ に保たれるとして比を定める`,
        isCorrect: false,
        trapReason: r`ボイルの法則は双曲線上の変化で成り立ち、$P$-$V$ 図の直線上の変化では $PV$ が2次関数として増減するため温度は変化する。`,
      },
      {
        id: "c",
        text: r`直線の方程式 $P(V)$ を積 $PV$ に代入して平方完成し、その頂点の $V$ が定義域 $V_0 \le V \le 4V_0$ に入るか確認する`,
        isCorrect: true,
        trapReason: r`$T \propto PV$ なので、$V$ の2次関数である $PV$ を平方完成して頂点と定義域の位置関係を確かめるのが確実な初手である。`,
      },
      {
        id: "d",
        text: r`体積 $V$ が最も大きい端点 $\mathrm{B}$ を最高温度点と判定し、端点での体積比 $\frac{V_B}{V_A}$ から温度比を算出する`,
        isCorrect: false,
        trapReason: r`体積が大きいだけでは圧力が下がっているため最高温度になるとは限らない。状態方程式より $T \propto PV$ の最大を調べる必要がある。`,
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
    question: r`室温付近にある $n = 2.0\text{ mol}$ の二原子分子理想気体（定積モル比熱 $C_V = \frac{5}{2}R$）を、定圧のまま温度を $\Delta T = 10\text{ K}$ だけ上昇させた。気体定数を $R = 8.3\text{ J/(mol}\cdot\text{K)}$ として、吸収熱 $Q$・内部エネルギー変化 $\Delta U$・気体が外部にした仕事 $W$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`マイヤーの関係 $C_P = C_V + R$ で二原子分子の $C_P = \frac{7}{2}R$ を求め、$nR\Delta T$ を単位に3量を $Q:\Delta U:W = 7:5:2$ と分配する`,
        isCorrect: true,
        trapReason: r`定圧変化では $Q=nC_P\Delta T,\ \Delta U=nC_V\Delta T,\ W=nR\Delta T$ が成り立ち、二原子分子の $C_V=\frac{5}{2}R$ と $C_P=\frac{7}{2}R$ に正しく対応する。`,
      },
      {
        id: "b",
        text: r`理想気体の公式として $C_V = \frac{3}{2}R,\ C_P = \frac{5}{2}R$ を選び、$nR\Delta T$ を単位に3量を $Q:\Delta U:W = 5:3:2$ と分配する`,
        isCorrect: false,
        trapReason: r`$C_V=\frac{3}{2}R,\ C_P=\frac{5}{2}R$ は単原子分子理想気体の値であり、回転自由度をもつ二原子分子理想気体には当てはまらない。`,
      },
      {
        id: "c",
        text: r`定圧変化の吸収熱を $Q = nC_V\Delta T$、内部エネルギー変化を $\Delta U = nC_V\Delta T$ とおき、第一法則から $W = 0$ とする`,
        isCorrect: false,
        trapReason: r`定圧昇温では気体が膨張して外部に仕事 $W = P\Delta V = nR\Delta T$ をするため、$Q = nC_P\Delta T$ として仕事分を加える必要がある。`,
      },
      {
        id: "d",
        text: r`関係式 $C_P = C_V - R$ から $C_P = \frac{3}{2}R$ を求め、$Q = nC_P\Delta T$ と $\Delta U = nC_V\Delta T$ を第一法則へ代入する`,
        isCorrect: false,
        trapReason: r`マイヤーの関係は $C_P - C_V = R$ すなわち $C_P = C_V + R$ であり、定圧昇温では $W > 0$ のため $C_P$ は $C_V$ より大きい。`,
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
    question: r`断熱容器内の $0^\circ\text{C}$ の氷 $100\text{ g}$ に、$60^\circ\text{C}$ の水 $100\text{ g}$ を入れて熱平衡に達した。容器の熱容量は無視でき、氷の融解熱を $336\text{ J/g}$、水の比熱を $4.2\text{ J/(g}\cdot\text{K)}$ とする。最終温度と状態を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`氷と水を同じ比熱 $4.2\text{ J/(g}\cdot\text{K)}$ の液体とみて、熱量保存 $100\cdot 4.2\cdot t = 100\cdot 4.2(60 - t)$ を立てる`,
        isCorrect: false,
        trapReason: r`氷が水に変わる際に必要な融解潜熱 $336\text{ J/g}$ が含まれていないため、そのまま顕熱だけで平衡式を立てると破綻する。`,
      },
      {
        id: "b",
        text: r`全氷が融けて最終温度 $t > 0^\circ\text{C}$ になると仮定して熱量保存 $100\cdot 336 + 100\cdot 4.2\cdot t = 100\cdot 4.2(60 - t)$ を立て、得られた $t$ をそのまま最終温度とする`,
        isCorrect: false,
        trapReason: r`この式を解くと $t = -10^\circ\text{C}$ となり、全融解（$t > 0^\circ\text{C}$）の仮定と矛盾する。先に境界温度 $0^\circ\text{C}$ での熱量比較を行う必要がある。`,
      },
      {
        id: "c",
        text: r`境界温度 $0^\circ\text{C}$ を基準に、水の最大放熱量 $100\cdot 4.2\cdot 60$ と全氷の融解熱 $100\cdot 336$ を比較して相を先に確定させる`,
        isCorrect: true,
        trapReason: r`高温水が出せる顕熱と全氷融解に必要な潜熱を最初に比べることで、$0^\circ\text{C}$ の氷水共存か全融解かを確実に判定できる。`,
      },
      {
        id: "d",
        text: r`氷が水から熱を奪いきるとして最終温度を $t < 0^\circ\text{C}$ とおき、水の凝固熱を含む熱量保存式を立てて $t$ を求める`,
        isCorrect: false,
        trapReason: r`初期状態に $0^\circ\text{C}$ 未満の物体は存在しないため、熱平衡温度が $0^\circ\text{C}$ より低くなることはなく、水が凍ることも起きない。`,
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
    question: r`初期温度 $T_0$、圧力 $P_0$、体積 $V_0$ の単原子分子理想気体を、断熱のまま体積が $8V_0$ になるまでゆっくり膨張させた。最終温度 $T$ と最終圧力 $P$ を求める最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`ボイルの法則 $P_0 V_0 = P(8V_0)$ で圧力 $P$ を求め、次にシャルルの法則 $\frac{V_0}{T_0}=\frac{8V_0}{T}$ で温度 $T$ を別に求める`,
        isCorrect: false,
        trapReason: r`断熱膨張では温度も圧力も同時に変化するため、等温のボイルの法則や定圧のシャルルの法則は適用できない。`,
      },
      {
        id: "b",
        text: r`比熱比 $\gamma=\frac{5}{3}$ を用いた $PV^{5/3}=\text{const}$ と、状態方程式を代入した $TV^{2/3}=\text{const}$ を立てる`,
        isCorrect: true,
        trapReason: r`単原子分子の $\gamma=\frac{5}{3}$ より $P$-$V$ 形と $T$-$V$ 形（$\gamma-1=\frac{2}{3}$）がそろい、2変数 $P, T$ を直接求められる。`,
      },
      {
        id: "c",
        text: r`比熱比 $\gamma=\frac{7}{5}$ を用いた $PV^{7/5}=\text{const}$ と、$TV^{2/5}=\text{const}$ を立てて $P, T$ を求める`,
        isCorrect: false,
        trapReason: r`本問は単原子分子理想気体であり、比熱比は $\gamma=\frac{5}{3}$、指数 $\gamma-1$ は $\frac{2}{3}$ である。$\frac{7}{5}$ は二原子分子の値である。`,
      },
      {
        id: "d",
        text: r`温度と圧力の指数を同じとみた $PV^{2/3}=\text{const}$ と $TV^{5/3}=\text{const}$ を立て、状態方程式で検算する`,
        isCorrect: false,
        trapReason: r`ポアソンの法則は $PV^\gamma=\text{const}$ であり、$P=\frac{nRT}{V}$ を代入して得られるのが $TV^{\gamma-1}=\text{const}$ で、指数が入れ替わっている。`,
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
    question: r`一端が閉じた一様な断面積の細いガラス管に、長さ $h = 19\text{ cm}$ の水銀柱で理想気体が閉じ込められている。大気圧を $P_0 = 76\text{ cmHg}$、温度を一定とする。管を鉛直に立てて口を上向きにしたときの気柱の長さが $l_1 = 24\text{ cm}$ であった。同じ管を鉛直に立てて口を下向き（水銀はこぼれない）にしたときの気柱の長さ $l_2$ を求める最初の一手はどれか？`,
    choices: [
      {
        id: "a",
        text: r`管の向きを変えても水銀柱の重力は同じとみて $P_1 = P_2 = P_0 + h$ とおき、ボイルの法則 $P_1 l_1 = P_2 l_2$ を立てる`,
        isCorrect: false,
        trapReason: r`口を下向きにすると水銀柱の重力は気体から離れる下向きに働くため、封入気体の圧力は $P_0 + h$ ではなく $P_0 - h$ に低下する。`,
      },
      {
        id: "b",
        text: r`圧力を $P_1 = P_0 + h,\ P_2 = P_0 - h$ と確定した後、温度一定の比として $P_1 / l_1 = P_2 / l_2$ を立てる`,
        isCorrect: false,
        trapReason: r`温度と断面積が一定のとき圧力と気柱の長さは反比例するため、$P_1 / l_1 = P_2 / l_2$ ではなく積が一定の $P_1 l_1 = P_2 l_2$ を立てる。`,
      },
      {
        id: "c",
        text: r`口が上向きで $P_1 = P_0 + h$、口が下向きでは大気圧のみが押す $P_2 = P_0$ と確定し、$P_1 l_1 = P_2 l_2$ を立てる`,
        isCorrect: false,
        trapReason: r`口を下向きにしたときも水銀柱の重力 $h$ は下向きに作用しており、大気圧 $P_0$ が気体の圧力 $P_2$ と水銀柱の重みを両方支えている。`,
      },
      {
        id: "d",
        text: r`水銀柱の力のつり合いから $P_1 = P_0 + h,\ P_2 = P_0 - h$ を $\text{cmHg}$ 単位で確定し、$P_1 l_1 = P_2 l_2$ を立てる`,
        isCorrect: true,
        trapReason: r`上向きでは加算・下向きでは減算となる圧力の確定と、温度一定のボイルの法則 $P_1 l_1 = P_2 l_2$ の両方が正しく立式されている。`,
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

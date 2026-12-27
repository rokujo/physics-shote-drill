import type { Problem } from "@/types/physics";

const r = String.raw;

export const EM_A_PROBLEMS: Problem[] = [
  {
    id: "EM-01",
    field: "em",
    unit: r`静電場`,
    difficulty: "kyotsu",
    strategyTitle: r`電場はベクトル和・電位はスカラー和`,
    question: r`真空中で $x$ 軸上の $(-a, 0)$ に点電荷 $+q$、$(+a, 0)$ に点電荷 $-q$ が固定されている（$q>0, a>0$）。無限遠を電位の基準とし、クーロン定数を $k$ とする。原点 $O(0, 0)$ における電場の大きさ $E$ と電位 $V$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$E = 0,\ V = 0$`,
        isCorrect: false,
        trapReason: r`符号の異なる電荷が等距離にあるため、向きのある電場まで打ち消し合うとしてしまった。$+q$ の電場と $-q$ の電場はどちらも $+x$ 向きで強め合う。`,
      },
      {
        id: "b",
        text: r`$E = \frac{2kq}{a^2},\ V = 0$`,
        isCorrect: true,
        trapReason: r`原点では $+q$ と $-q$ がつくる電場がともに $+x$ 向きで強め合って $E = \frac{2kq}{a^2}$ になる。電位はスカラー和なので符号込みで $V = \frac{kq}{a} + \frac{k(-q)}{a} = 0$。`,
      },
      {
        id: "c",
        text: r`$E = \frac{2kq}{a^2},\ V = \frac{2kq}{a}$`,
        isCorrect: false,
        trapReason: r`電位はスカラー量であり、電荷の符号をそのまま足す必要がある。電荷の大きさだけを足すと負電荷の寄与が正に変わってしまう。`,
      },
      {
        id: "d",
        text: r`$E = 0,\ V = \frac{2kq}{a}$`,
        isCorrect: false,
        trapReason: r`電場と電位の計算規則（ベクトル和とスカラー和）が入れ替わっている。`,
      },
    ],
    coreExplanation: r`**初手は「電場は向き付きベクトル和、電位は符号付きスカラー和」と分けること。**

原点 $O$ に $+1\text{ C}$ を置くと、$(-a, 0)$ の $+q$ からは $+x$ 向きに反発し、$(+a, 0)$ の $-q$ からは $+x$ 向きに引かれる。したがって合成電場は $+x$ 向きで、

$$E = \frac{kq}{a^2} + \frac{kq}{a^2} = \frac{2kq}{a^2}$$

一方、電位は向きを持たないスカラー量なので、電荷の符号を含めてそのまま足す。

$$V = \frac{kq}{a} + \frac{k(-q)}{a} = 0$$`,
    examTip: r`「電場は矢印を描く、電位は符号ごと足す」。双極子の中点では $E \ne 0$ かつ $V = 0$ になるのが定番。`,
  },
  {
    id: "EM-02",
    field: "em",
    unit: r`静電場`,
    difficulty: "kyotsu",
    strategyTitle: r`対称性に合わせた閉曲面とガウスの法則`,
    question: r`真空中に、単位面積あたり $+\sigma$（$\sigma > 0$）の電荷が一様に分布した無限に広い薄い平面板がある。軸が板に垂直で、上下の底面積が $S$ であり両底面が板の両側の距離 $d$ にある円柱を閉曲面としてガウスの法則を適用し、板から距離 $d$ の点の電場の大きさ $E$ を求めよ。クーロン定数を $k$ とする。`,
    choices: [
      {
        id: "a",
        text: r`$E = 4\pi k\sigma$`,
        isCorrect: false,
        trapReason: r`電気力線は板の表と裏の両側へ出ていくため、円柱の2つの底面を貫く。片面分の $ES$ だけを左辺に置くと2倍大きくなる。`,
      },
      {
        id: "b",
        text: r`$E = \pi k\sigma$`,
        isCorrect: false,
        trapReason: r`ガウスの法則の左辺の貫通面積を $4S$ と二重に数えている。円柱の側面は電気力線と平行なため貫かず、貫くのは上下2つの底面 $2S$ だけである。`,
      },
      {
        id: "c",
        text: r`$E = 2\pi k\sigma$`,
        isCorrect: true,
        trapReason: r`電気力線は板の表裏2つの底面（合計面積 $2S$）を垂直に貫く。ガウスの法則 $E \cdot 2S = 4\pi k(\sigma S)$ より距離 $d$ によらず $E = 2\pi k\sigma$ となる。`,
      },
      {
        id: "d",
        text: r`$E = 8\pi k\sigma$`,
        isCorrect: false,
        trapReason: r`薄い板の表裏それぞれに $+\sigma$ があるとして内部電荷を $2\sigma S$ と数え、さらに貫く面積を片面分の $S$ としている。内部電荷は $\sigma S$、貫く面積は $2S$ である。`,
      },
    ],
    coreExplanation: r`**初手は「電場が貫く底面の枚数を数えて $ES_{\text{貫通}} = 4\pi k Q_{\text{内}}$ を立てる」こと。**

対称性より電気力線は板に垂直に両側へ伸びる。円柱の側面は貫かず、上下2つの底面（合計面積 $2S$）を垂直に貫く。閉曲面内の電荷は $Q_{\text{内}} = \sigma S$ なので、

$$E \cdot 2S = 4\pi k (\sigma S)$$

$$E = 2\pi k\sigma$$

$4\pi k = \frac{1}{\varepsilon_0}$ より $E = \frac{\sigma}{2\varepsilon_0}$ とも表せる。距離 $d$ によらない一様電場である。`,
    examTip: r`ガウスの法則の左辺は「表面積」ではなく「電場が垂直に貫く面積の合計」。平面は2面（$2S$）、球は $4\pi r^2$、無限円柱は側面 $2\pi rl$。`,
  },
  {
    id: "EM-03",
    field: "em",
    unit: r`静電場`,
    difficulty: "kyotsu",
    strategyTitle: r`導体内部の等電位性と誘導電荷の総和`,
    question: r`帯電していない孤立した半径 $R$ の金属球（中心 $O$）が真空中に置かれている。$O$ から距離 $d$（$d > R$）の点 $P$ に点電荷 $+Q$ を置き、静電平衡に達した。無限遠を電位の基準とし、クーロン定数を $k$ とするとき、金属球の中心 $O$ における電位 $V_O$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$V_O = 0$`,
        isCorrect: false,
        trapReason: r`静電平衡の導体内部では電場が $E = 0$ だが、電位まで $0$ になるわけではない。導体が接地されていない限り電位は外部電荷で決まる。`,
      },
      {
        id: "b",
        text: r`$V_O = \frac{kQ}{d - R}$`,
        isCorrect: false,
        trapReason: r`点 $P$ から最も近い球面上の点までの距離を使っている。球面上に分布する誘導電荷の寄与を合計すると、中心 $O$ の電位は点電荷 $+Q$ だけで決まる。`,
      },
      {
        id: "c",
        text: r`$V_O = \frac{kQ}{d + R}$`,
        isCorrect: false,
        trapReason: r`点 $P$ から最も遠い球面上の点までの距離を代入している。中心 $O$ と $+Q$ の距離は $d$ である。`,
      },
      {
        id: "d",
        text: r`$V_O = \frac{kQ}{d}$`,
        isCorrect: true,
        trapReason: r`孤立した金属球の誘導電荷はすべて中心 $O$ から等距離 $R$ にあり総和が $0$ なので、$O$ での電位への寄与は $0$。よって外部の $+Q$ だけで $V_O = \frac{kQ}{d}$ と決まる。`,
      },
    ],
    coreExplanation: r`**初手は「孤立導体の表面誘導電荷はすべて中心から等距離 $R$ で、総和が $0$」と使うこと。**

静電誘導で金属球の表面には負電荷と正電荷が現れるが、孤立しており帯電していないため、表面電荷の総和は $\sum \Delta q = 0$ である。また、すべての $\Delta q$ は中心 $O$ から距離 $R$ にあるため、誘導電荷が $O$ につくる電位の和は

$$\sum \frac{k\Delta q}{R} = \frac{k}{R}\sum \Delta q = 0$$

したがって中心 $O$ の電位は外部の $+Q$ による寄与のみとなる。

$$V_O = \frac{kQ}{d}$$

さらに導体内部は $E = 0$ で等電位なので、金属球全体の電位が $\frac{kQ}{d}$ に等しい。`,
    examTip: r`導体球の電位を問われたら、表面電荷分布を求めずに「中心 $O$ での電位」を計算すれば一発で球全体の電位が決まる。`,
  },
  {
    id: "EM-04",
    field: "em",
    unit: r`コンデンサー`,
    difficulty: "kyotsu",
    strategyTitle: r`極板操作の前に「$V$ 一定」か「$Q$ 一定」か確定`,
    question: r`電気容量 $C_0$、極板間隔 $d$ の平行板コンデンサーを起電力 $V_0$ の電池で充電し、スイッチを開いて電池から切り離した（このときの極板間電場を $E_0$、静電エネルギーを $U_0$ とする）。その後、極板間隔を $2d$ に広げた。操作後の極板間電圧 $V$、電場の大きさ $E$、静電エネルギー $U$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$V = 2V_0,\ E = E_0,\ U = 2U_0$`,
        isCorrect: true,
        trapReason: r`電池を切り離した後の操作なので電気量 $Q_0$ が保存され、容量は $C = \frac{C_0}{2}$ に半減する。したがって $V = \frac{Q_0}{C} = 2V_0$、$E = \frac{V}{2d} = E_0$、$U = \frac{Q_0^2}{2C} = 2U_0$。`,
      },
      {
        id: "b",
        text: r`$V = V_0,\ E = \frac{1}{2}E_0,\ U = \frac{1}{2}U_0$`,
        isCorrect: false,
        trapReason: r`電池につないだままの「$V$ 一定」の条件で計算している。スイッチを開いて孤立させた後は電気量 $Q$ が保存される。`,
      },
      {
        id: "c",
        text: r`$V = 2V_0,\ E = 2E_0,\ U = 2U_0$`,
        isCorrect: false,
        trapReason: r`電圧 $V$ が2倍になったことだけを見て電場を2倍にしているが、極板間隔も $2d$ になっているため $E = V/d$ は変わらない。`,
      },
      {
        id: "d",
        text: r`$V = \frac{1}{2}V_0,\ E = \frac{1}{4}E_0,\ U = \frac{1}{2}U_0$`,
        isCorrect: false,
        trapReason: r`$Q = CV$ の関係を $V = QC$ のように扱って $V = \frac{1}{2}V_0$ とし、極板間隔 $2d$ で割って $E = \frac{1}{4}E_0$、さらに容量半減から $U = \frac{1}{2}U_0$ としてしまっている。`,
      },
    ],
    coreExplanation: r`**初手は「電池から切り離されたので $Q = Q_0$ 一定」と確定すること。**

極板間隔を $d \to 2d$ にすると電気容量は $C = \frac{C_0}{2}$ になる。$Q = Q_0 = C_0 V_0$ が一定なので、

$$V = \frac{Q_0}{C} = \frac{C_0 V_0}{C_0 / 2} = 2V_0$$

$$E = \frac{V}{2d} = \frac{2V_0}{2d} = E_0$$

$$U = \frac{Q_0^2}{2C} = \frac{Q_0^2}{2(C_0 / 2)} = 2U_0$$

$Q$ 一定のとき $U = \frac{Q^2}{2C}$、$V$ 一定のとき $U = \frac{1}{2}CV^2$ を選ぶと増減が一目でわかる。`,
    examTip: r`極板が孤立して $Q$ が一定なら、極板間隔を変えても極板間電場 $E = Q/(\varepsilon_0 S)$ は一定（端の効果は無視）。`,
  },
  {
    id: "EM-05",
    field: "em",
    unit: r`コンデンサー`,
    difficulty: "kyotsu",
    strategyTitle: r`孤立島の符号付き総電荷保存`,
    question: r`電気容量 $C_1 = 2\ \mu\text{F}$ のコンデンサーを $15\text{ V}$ で充電し、極板 A に $+30\ \mu\text{C}$、極板 B に $-30\ \mu\text{C}$ を蓄えた。また $C_2 = 4\ \mu\text{F}$ のコンデンサーを $3\text{ V}$ で充電し、極板 C に $+12\ \mu\text{C}$、極板 D に $-12\ \mu\text{C}$ を蓄えた。両方を電池から外し、A と D、B と C をそれぞれ導線でつないだ。十分時間後の極板 A・B 間の電圧 $V$ と極板 A の電荷 $Q_{\text{A}}'$ の組合せはどれか（B・C の電位を $0\text{ V}$ とする）。`,
    choices: [
      {
        id: "a",
        text: r`$V = 7\text{ V},\ Q_{\text{A}}' = +14\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`A と D にあった電荷の絶対値 $30 + 12 = 42\ \mu\text{C}$ を足している。接続前に D は負に帯電していたため、符号付きで足すと $+18\ \mu\text{C}$ になる。`,
      },
      {
        id: "b",
        text: r`$V = 9\text{ V},\ Q_{\text{A}}' = +18\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`容量の異なるコンデンサーを接続しているのに、充電電圧の単純平均 $\frac{15 + 3}{2} = 9\text{ V}$ を使っている。`,
      },
      {
        id: "c",
        text: r`$V = 3\text{ V},\ Q_{\text{A}}' = +6\ \mu\text{C}$`,
        isCorrect: true,
        trapReason: r`孤立島 A-D の総電荷は符号付きで $+30 + (-12) = +18\ \mu\text{C}$ が保存される。$(2+4)V = 18$ より $V = 3\text{ V}$、$Q_{\text{A}}' = 2 \times 3 = +6\ \mu\text{C}$。`,
      },
      {
        id: "d",
        text: r`$V = 6\text{ V},\ Q_{\text{A}}' = +12\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`逆極性であることを入れて電圧差の半分 $\frac{15 - 3}{2} = 6\text{ V}$ としたが、$C_1$ と $C_2$ の容量比が反映されていない。`,
      },
    ],
    coreExplanation: r`**初手は「孤立した極板群 A-D について、符号を含めた電荷保存則を立てる」こと。**

B・C 側の電位を $0\text{ V}$、A・D 側の電位を $V$ と置く。接続前の A-D 孤立島の総電荷は

$$Q_{\text{前}} = (+30) + (-12) = +18\ \mu\text{C}$$

接続後の A-D 孤立島の総電荷は $C_1 V + C_2 V$ なので、

$$(2 + 4)V = 18 \implies V = 3\text{ V}$$

よって極板 A の電荷は $Q_{\text{A}}' = C_1 V = 2 \times 3 = +6\ \mu\text{C}$、極板 D は $+12\ \mu\text{C}$ となり、合計 $+18\ \mu\text{C}$ が保存される。`,
    examTip: r`逆極性でつなぐ問題は頻出。図の各極板に「$+$」「$-$」の数字を書き込み、導線で結ばれた島ごとに「前＝後」を1本ずつ立てる。`,
  },
  {
    id: "EM-06",
    field: "em",
    unit: r`コンデンサー`,
    difficulty: "kyotsu",
    strategyTitle: r`平行挿入は直列分割・垂直挿入は並列分割`,
    question: r`極板面積 $S$、極板間隔 $d$ の真空平行板コンデンサー（電気容量 $C_0 = \frac{\varepsilon_0 S}{d}$）の極板間に、極板と平行に厚さ $\frac{d}{2}$、面積 $S$、比誘電率 $\varepsilon_r = 2$ の誘電体板を挿入した。全体の合成電気容量 $C$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{4}{3}C_0$`,
        isCorrect: true,
        trapReason: r`極板と平行な挿入は厚み方向の直列分割で、誘電体層 $4C_0$ と真空層 $2C_0$ の直列接続になる。$\frac{1}{C} = \frac{1}{4C_0} + \frac{1}{2C_0}$ より $C = \frac{4}{3}C_0$。`,
      },
      {
        id: "b",
        text: r`$\frac{3}{2}C_0$`,
        isCorrect: false,
        trapReason: r`面積を半分に分ける並列分割の式 $\frac{1}{2}(2C_0) + \frac{1}{2}C_0$ を使っている。極板に平行な挿入は厚み方向の直列分割になる。`,
      },
      {
        id: "c",
        text: r`$6C_0$`,
        isCorrect: false,
        trapReason: r`同じ厚さ $\frac{d}{2}$ の誘電体層（$4C_0$）と真空層（$2C_0$）の容量をそのまま足して $6C_0$ としている。極板に平行な層は直列接続なので、逆数の和から $\frac{4}{3}C_0$ を求める必要がある。`,
      },
      {
        id: "d",
        text: r`$\frac{3}{4}C_0$`,
        isCorrect: false,
        trapReason: r`直列合成の逆数の和 $\frac{1}{C} = \frac{3}{4C_0}$ まで求めた後、最後に逆数へ戻していない。`,
      },
    ],
    coreExplanation: r`**初手は「極板に平行な境界は等電位面になるため、直列コンデンサーに分割する」こと。**

誘電体層（厚さ $\frac{d}{2}$、比誘電率 $2$）の容量 $C_1$ と、真空層（厚さ $\frac{d}{2}$）の容量 $C_2$ は、

$$C_1 = \frac{2\varepsilon_0 S}{d/2} = 4C_0$$

$$C_2 = \frac{\varepsilon_0 S}{d/2} = 2C_0$$

これらが直列に接続されるから、

$$\frac{1}{C} = \frac{1}{4C_0} + \frac{1}{2C_0} = \frac{3}{4C_0} \implies C = \frac{4}{3}C_0$$

なお、誘電体板を極板間のどの高さに置いても合成容量は変わらない。`,
    examTip: r`誘電体・導体板を「極板と平行に入れたら直列」「極板と垂直（面積分割）に入れたら並列」と切るだけで迷わなくなる。`,
  },
  {
    id: "EM-07",
    field: "em",
    unit: r`コンデンサー`,
    difficulty: "niji",
    strategyTitle: r`極板間引力の $\frac{1}{2}QE$ と外力の仕事`,
    question: r`電気量 $Q$（一定）を蓄えた孤立平行板コンデンサー（極板間隔 $d_0$、極板間電場の大きさ $E_0$、電圧 $V_0$）がある。外力を加えて極板間隔を $d_0$ から $2d_0$ までゆっくりと広げた。広げている間に極板同士が引き合う力の大きさ $F$ と、外力がした仕事 $W_{\text{外}}$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$F = QE_0,\ W_{\text{外}} = QV_0$`,
        isCorrect: false,
        trapReason: r`片方の極板が受ける力に合成電場 $E_0$ を掛けている。自分自身が作る電場 $\frac{E_0}{2}$ は自分自身に力を及ぼさないため、他方の極板が作る $\frac{E_0}{2}$ を使う。`,
      },
      {
        id: "b",
        text: r`$F = \frac{1}{2}QE_0,\ W_{\text{外}} = -\frac{1}{2}QV_0$`,
        isCorrect: false,
        trapReason: r`引力に逆らって極板を引き離す向きに外力を加えているため、外力の向きと変位の向きは一致し、仕事 $W_{\text{外}}$ は正になる。`,
      },
      {
        id: "c",
        text: r`$F = \frac{1}{4}QE_0,\ W_{\text{外}} = \frac{1}{4}QV_0$`,
        isCorrect: false,
        trapReason: r`片側電場の係数 $\frac{1}{2}$ をエネルギー式と重ねて二重に掛けてしまっている。`,
      },
      {
        id: "d",
        text: r`$F = \frac{1}{2}QE_0,\ W_{\text{外}} = \frac{1}{2}QV_0$`,
        isCorrect: true,
        trapReason: r`他方の極板が作る電場 $\frac{E_0}{2}$ を使うため引力は $F = \frac{1}{2}QE_0$ で一定。間隔を $d_0$ 広げる外力の仕事は正で $W_{\text{外}} = Fd_0 = \frac{1}{2}QV_0$ となる。`,
      },
    ],
    coreExplanation: r`**初手は「極板1枚が作る電場は $\frac{E_0}{2}$ なので、引力は $F = \frac{1}{2}QE_0$」と立てること。**

$Q$ が一定なら極板間電場 $E_0 = \frac{Q}{\varepsilon_0 S}$ は間隔 $d$ によらず一定である。一方の極板が他方の極板の位置に作る電場は $\frac{E_0}{2}$ なので、極板間引力は

$$F = Q \cdot \frac{E_0}{2} = \frac{1}{2}QE_0$$

外力は引力に釣り合う大きさで間隔を $d_0$ だけ広げるため、

$$W_{\text{外}} = F d_0 = \frac{1}{2}QE_0 d_0 = \frac{1}{2}QV_0$$

電池は切り離されており $W_B = 0$ なので、エネルギー変化 $\Delta U = \frac{Q^2}{2(C_0/2)} - \frac{Q^2}{2C_0} = \frac{1}{2}QV_0$ と完全に一致する。`,
    examTip: r`静電力の導出で $QE$ と書きそうになったら「自分自身の電場を除くから半分」。エネルギー収支 $W_{\text{外}} + W_B = \Delta U + Q_{\text{J}}$（ゆっくり操作なら $Q_{\text{J}} = 0$）で検算する。`,
  },
  {
    id: "EM-08",
    field: "em",
    unit: r`コンデンサー`,
    difficulty: "kyotsu",
    strategyTitle: r`電池の仕事と静電エネルギー差でジュール熱を出す`,
    question: r`充電されていない電気容量 $C$ のコンデンサーを、抵抗値 $R$ の抵抗を通して起電力 $E$ の電池に接続し、十分時間が経過した。この間に抵抗 $R$ で発生したジュール熱 $Q_{\text{J}}$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{1}{2}CE^2$`,
        isCorrect: true,
        trapReason: r`充電完了までに電池がする仕事 $W_B = CE^2$ のうち、$\Delta U = \frac{1}{2}CE^2$ が静電エネルギーになる。残りの $Q_{\text{J}} = W_B - \Delta U = \frac{1}{2}CE^2$ が $R$ によらず熱に変わる。`,
      },
      {
        id: "b",
        text: r`$CE^2$`,
        isCorrect: false,
        trapReason: r`電池がした仕事 $W_B = CE^2$ をそのままジュール熱としている。半分はコンデンサーの静電エネルギーとして蓄えられる。`,
      },
      {
        id: "c",
        text: r`$\frac{1}{4}CE^2$`,
        isCorrect: false,
        trapReason: r`抵抗の平均電圧 $\frac{E}{2}$ に通過電荷も半分の $\frac{CE}{2}$ として掛け、$\frac{1}{4}CE^2$ としている。通過電荷は $CE$ である。`,
      },
      {
        id: "d",
        text: r`$R$ の数値が与えられていないため定まらない`,
        isCorrect: false,
        trapReason: r`ジュール熱の総量は初期状態と最終状態のエネルギー差だけで決まり、途中の抵抗値 $R$（充電の速さ）には依存しない。`,
      },
    ],
    coreExplanation: r`**初手は「$W_B = \Delta U + Q_{\text{J}}$ のエネルギー収支を立てる」こと。**

充電完了時の極板電荷は $Q = CE$ なので、電池を通過した電気量は $\Delta Q = CE$。電池がした仕事 $W_B$ と静電エネルギー変化 $\Delta U$ はそれぞれ

$$W_B = E\Delta Q = CE^2$$

$$\Delta U = \frac{1}{2}CE^2 - 0 = \frac{1}{2}CE^2$$

したがって抵抗で発生したジュール熱は

$$Q_{\text{J}} = W_B - \Delta U = \frac{1}{2}CE^2$$

抵抗値 $R$ が大きいと電流が小さくなり時間が延びるだけで、総ジュール熱は $R$ によらない。`,
    examTip: r`過渡電流 $I(t)$ を積分する必要はない。電池がした仕事 $E\Delta Q$ から $\Delta U$ を引くだけで1行で求まる。`,
  },
  {
    id: "EM-09",
    field: "em",
    unit: r`直流回路`,
    difficulty: "kyotsu",
    strategyTitle: r`基準電位 $0\text{ V}$ と節点の電流収支（電位法）`,
    question: r`2つの節点 A・B の間に3本の枝が並列につながっている。枝1には起電力 $E_1 = 14\text{ V}$（B 側が負極、A 側が正極）の電池と抵抗 $R_1 = 2\ \Omega$、枝2には起電力 $E_2 = 4\text{ V}$（B 側が負極、A 側が正極）の電池と抵抗 $R_2 = 4\ \Omega$、枝3には抵抗 $R_3 = 4\ \Omega$ のみが直列に入っている。B の電位を $0\text{ V}$ としたとき、A の電位 $V_{\text{A}}$ と $R_3$ を A から B へ流れる電流 $I_3$ の組合せはどれか。電池の内部抵抗は無視する。`,
    choices: [
      {
        id: "a",
        text: r`$V_{\text{A}} = 9\text{ V},\ I_3 = 2.25\text{ A}$`,
        isCorrect: false,
        trapReason: r`2つの電池の起電力の平均 $\frac{14+4}{2} = 9\text{ V}$ をそのまま節点電位としている。抵抗値の違いや枝3の電流収支が入っていない。`,
      },
      {
        id: "b",
        text: r`$V_{\text{A}} = 6\text{ V},\ I_3 = 1.5\text{ A}$`,
        isCorrect: false,
        trapReason: r`3本の枝の抵抗値がすべて等しい場合のように $\frac{14+4+0}{3} = 6\text{ V}$ としている。枝1は $2\ \Omega$ で他の枝の半分である。`,
      },
      {
        id: "c",
        text: r`$V_{\text{A}} = 7\text{ V},\ I_3 = 1.75\text{ A}$`,
        isCorrect: false,
        trapReason: r`枝2の起電力 $E_2 = 4\text{ V}$ を $0\text{ V}$ として立式すると $4V_{\text{A}} = 28$ から $7\text{ V}$ になってしまう。`,
      },
      {
        id: "d",
        text: r`$V_{\text{A}} = 8\text{ V},\ I_3 = 2\text{ A}$`,
        isCorrect: true,
        trapReason: r`$V_{\text{B}} = 0\text{ V}$ を基準に節点 A で流出電流の和 $= 0$ を解くと $V_{\text{A}} = 8\text{ V}$ が1式で求まる。よって枝3の電流は $I_3 = \frac{8}{4} = 2\text{ A}$。`,
      },
    ],
    coreExplanation: r`**初手は「$V_{\text{B}} = 0\text{ V}$ と置き、節点 A で流出電流の和 $= 0$ を書く」こと。**

各枝の抵抗の片側電位が $V_{\text{A}}$、反対側がそれぞれ $14\text{ V},\ 4\text{ V},\ 0\text{ V}$ なので、キルヒホッフ第1法則は未知数 $V_{\text{A}}$ の1次方程式1本だけで済む。

$$\frac{V_{\text{A}} - 14}{2} + \frac{V_{\text{A}} - 4}{4} + \frac{V_{\text{A}} - 0}{4} = 0$$

両辺に $4$ を掛けると

$$2(V_{\text{A}} - 14) + (V_{\text{A}} - 4) + V_{\text{A}} = 0$$

$$4V_{\text{A}} = 32 \implies V_{\text{A}} = 8\text{ V}$$

よって $I_3 = \frac{V_{\text{A}}}{R_3} = \frac{8}{4} = 2\text{ A}$。ちなみに枝1は $3\text{ A}$ で放電、枝2は $1\text{ A}$ で充電向きに流れる。`,
    examTip: r`未知電流を $I_1, I_2, I_3$ と置いて連立するより、「基準 $0\text{ V}$＋節点電位 $V_{\text{A}}$」の電位法なら1変数で圧倒的に計算ミスが減る。`,
  },
  {
    id: "EM-10",
    field: "em",
    unit: r`直流回路`,
    difficulty: "kyotsu",
    strategyTitle: r`ブリッジ平衡判定と中央枝の切断`,
    question: r`端子 A・B 間に組まれたホイートストンブリッジ回路がある。上側の枝は A-C 間が $2\ \Omega$、C-B 間が $4\ \Omega$。下側の枝は A-D 間が $4\ \Omega$、D-B 間が $8\ \Omega$。さらに C-D 間に $12\ \Omega$ の抵抗が接続されている。端子 A-B 間の合成抵抗 $R_{\text{AB}}$ はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$6\ \Omega$`,
        isCorrect: false,
        trapReason: r`上側の経路（$2\ \Omega + 4\ \Omega = 6\ \Omega$）だけを数えている。下側の経路（$4\ \Omega + 8\ \Omega = 12\ \Omega$）との並列合成が必要である。`,
      },
      {
        id: "b",
        text: r`$4\ \Omega$`,
        isCorrect: true,
        trapReason: r`たすき掛け積 $2 \times 8 = 4 \times 4 = 16$ よりブリッジは平衡し、中央の $12\ \Omega$ を取り外せる。上側 $6\ \Omega$ と下側 $12\ \Omega$ の並列合成で $R_{\text{AB}} = 4\ \Omega$。`,
      },
      {
        id: "c",
        text: r`$9\ \Omega$`,
        isCorrect: false,
        trapReason: r`上側経路 $6\ \Omega$ と下側経路 $12\ \Omega$ の単純平均 $\frac{6+12}{2}$ を求めている。並列合成は逆数の和で計算する。`,
      },
      {
        id: "d",
        text: r`$18\ \Omega$`,
        isCorrect: false,
        trapReason: r`上側経路 $6\ \Omega$ と下側経路 $12\ \Omega$ が並列ではなく直列につながっているとして足している。`,
      },
    ],
    coreExplanation: r`**初手は「たすき掛けの積 $R_{\text{AC}} R_{\text{DB}} = R_{\text{CB}} R_{\text{AD}}$ で平衡を確認する」こと。**

数値を当てはめると

$$2 \times 8 = 16,\qquad 4 \times 4 = 16$$

平衡条件が成り立つため、節点 C と D は等電位となり、中央の $12\ \Omega$ には電流が流れない。よって $12\ \Omega$ を取り外して考えると、上側 $2 + 4 = 6\ \Omega$ と下側 $4 + 8 = 12\ \Omega$ の並列接続になる。

$$R_{\text{AB}} = \frac{6 \times 12}{6 + 12} = \frac{72}{18} = 4\ \Omega$$`,
    examTip: r`複雑な抵抗網を見たらまず「ブリッジ平衡」と「対称性による等電位点」を探す。中央枝を切る（または短絡する）と一瞬で並列・直列に分解できる。`,
  },
  {
    id: "EM-11",
    field: "em",
    unit: r`直流回路`,
    difficulty: "kyotsu",
    strategyTitle: r`非線形抵抗は負荷直線と特性曲線の交点で解く`,
    question: r`ある豆電球の電圧 $V$ と電流 $I$ の特性曲線は、次の5点を通る滑らかな増加曲線である：$(0\text{ V}, 0\text{ A})$、$(2.0\text{ V}, 0.32\text{ A})$、$(4.0\text{ V}, 0.50\text{ A})$、$(6.0\text{ V}, 0.64\text{ A})$、$(9.0\text{ V}, 0.75\text{ A})$。この豆電球と固定抵抗 $R = 10\ \Omega$ を直列にし、起電力 $E = 9.0\text{ V}$ の電池（内部抵抗 $0$）に接続したとき、豆電球にかかる電圧 $V$ と電流 $I$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$V = 2.0\text{ V},\ I = 0.32\text{ A}$`,
        isCorrect: false,
        trapReason: r`特性曲線上の点を選んだだけで、回路の式を満たすか確認していない。$V + 10I = 9.0$ に代入すると $5.2\text{ V}$ となり、起電力 $9.0\text{ V}$ と一致しない。`,
      },
      {
        id: "b",
        text: r`$V = 6.0\text{ V},\ I = 0.64\text{ A}$`,
        isCorrect: false,
        trapReason: r`特性曲線上の点を選んだだけで、回路の式を満たすか確認していない。$V + 10I = 9.0$ に代入すると $12.4\text{ V}$ となり、起電力 $9.0\text{ V}$ を超えてしまう。`,
      },
      {
        id: "c",
        text: r`$V = 4.0\text{ V},\ I = 0.50\text{ A}$`,
        isCorrect: true,
        trapReason: r`回路式 $V + 10I = 9.0$（負荷直線）と与えられた特性曲線の両方を同時に満たす交点は $(4.0\text{ V},\ 0.50\text{ A})$ である。`,
      },
      {
        id: "d",
        text: r`$V = 4.9\text{ V},\ I = 0.41\text{ A}$`,
        isCorrect: false,
        trapReason: r`$9.0\text{ V}$ 点での抵抗値 $12\ \Omega$ を定数としてオームの法則を適用している。豆電球は電圧が下がると温度が低下して抵抗値も小さくなる。`,
      },
    ],
    coreExplanation: r`**初手は「抵抗値を一定と置かず、回路式 $V = E - RI$（負荷直線）を立てて特性曲線との交点を探す」こと。**

キルヒホッフ第2法則より

$$9.0 = V + 10I \implies V = 9.0 - 10I$$

これが横軸 $V$・縦軸 $I$ 上に引く負荷直線（切片 $(9.0\text{ V}, 0)$ と $(0, 0.90\text{ A})$）である。与えられた特性曲線上の点を代入して確かめると、$(4.0\text{ V}, 0.50\text{ A})$ で

$$4.0 + 10 \times 0.50 = 9.0\text{ V}$$

となり、負荷直線と特性曲線の両方を同時に満たす。`,
    examTip: r`電球・ダイオードの問題で1点の $V/I$ から抵抗値を固定するのは典型的な失点源。必ず負荷直線 $I = \frac{E - V}{R}$ の両切片を打って結ぶ。`,
  },
  {
    id: "EM-12",
    field: "em",
    unit: r`直流回路`,
    difficulty: "kyotsu",
    strategyTitle: r`未充電直後は導線・十分時間後は断線`,
    question: r`起電力 $E = 12\text{ V}$ の電池（内部抵抗 $0$）、スイッチ S、抵抗 $R_1 = 2\ \Omega$ が直列につながり、その先に抵抗 $R_2 = 4\ \Omega$ と未充電のコンデンサー $C = 5\ \mu\text{F}$ が並列につながっている。スイッチ S を閉じた直後の $R_1$ の電流 $I_1(0)$ と、十分時間が経過した後の $R_1$ の電流 $I_1(\infty)$ および $C$ の電気量 $Q$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$I_1(0) = 6\text{ A},\ I_1(\infty) = 2\text{ A},\ Q = 40\ \mu\text{C}$`,
        isCorrect: true,
        trapReason: r`未充電直後は $C$ が導線となり $R_2$ を短絡するため $I_1(0) = \frac{12}{2} = 6\text{ A}$。十分時間後は断線で $I_1(\infty) = \frac{12}{6} = 2\text{ A}$、$V_C = 8\text{ V}$ より $Q = 40\ \mu\text{C}$。`,
      },
      {
        id: "b",
        text: r`$I_1(0) = 2\text{ A},\ I_1(\infty) = 6\text{ A},\ Q = 60\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`スイッチ直後と十分時間後のコンデンサーの振る舞い（導線と断線）が逆になっており、断線時の $C$ に電源電圧 $12\text{ V}$ がかかるとした。`,
      },
      {
        id: "c",
        text: r`$I_1(0) = 6\text{ A},\ I_1(\infty) = 2\text{ A},\ Q = 60\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`定常状態のコンデンサー電圧を電池電圧 $12\text{ V}$ としている。並列な $R_2$ にかかる分圧 $8\text{ V}$ がコンデンサー電圧になる。`,
      },
      {
        id: "d",
        text: r`$I_1(0) = 2\text{ A},\ I_1(\infty) = 2\text{ A},\ Q = 40\ \mu\text{C}$`,
        isCorrect: false,
        trapReason: r`直後の $C$ を断線扱いしている。$C$ を断線にしても $R_1$–$R_2$ の経路は残るため $I_1(0) = 2\text{ A}$ になるが、未充電直後は $V_C = 0$ の導線として $R_2$ を短絡する。`,
      },
    ],
    coreExplanation: r`**初手は「未充電 $C$ は直後 $V_C = 0$（導線）、十分時間後 $I_C = 0$（断線）に置き換える」こと。**

スイッチ直後は $C$ が導線となり、並列の $R_2$ は短絡されて電流が流れない。よって

$$I_1(0) = \frac{12}{2} = 6\text{ A}$$

十分時間後は $C$ が断線となり、$R_1$ と $R_2$ の直列回路になる。

$$I_1(\infty) = \frac{12}{2 + 4} = 2\text{ A}$$

このとき $C$ と並列な $R_2$ の電圧は $V_C = R_2 I_1(\infty) = 4 \times 2 = 8\text{ V}$ なので、

$$Q = CV_C = 5 \times 8 = 40\ \mu\text{C}$$`,
    examTip: r`直後は $C$ の電圧・$L$ の電流が直前の値を保つ（未充電の $C$ は導線、電流 $0$ の $L$ は断線）。直流の定常状態では $C$ は断線、$L$ は導線。`,
  },
  {
    id: "EM-13",
    field: "em",
    unit: r`直流回路`,
    difficulty: "kyotsu",
    strategyTitle: r`分流器は並列（電圧一致）・倍率器は直列（電流一致）`,
    question: r`内部抵抗 $r_A = 9\ \Omega$、最大目盛りの電流 $I_0 = 10\text{ mA}$ の電流計がある。この電流計を使って最大 $I = 100\text{ mA}$ まで測定できるようにしたい。追加する抵抗（分流器）$R_s$ の接続方法と抵抗値として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`直列に $81\ \Omega$`,
        isCorrect: false,
        trapReason: r`電圧計の測定範囲を広げる倍率器の接続法と計算式を電流計に適用している。直列につないでも電流計本体に $100\text{ mA}$ が流れてしまう。`,
      },
      {
        id: "b",
        text: r`並列に $0.9\ \Omega$`,
        isCorrect: false,
        trapReason: r`測定範囲が10倍だから $r_A / 10$ としている。分流器には残りの $90\text{ mA}$（電流計の9倍）を逃がす必要がある。`,
      },
      {
        id: "c",
        text: r`並列に $1\ \Omega$`,
        isCorrect: true,
        trapReason: r`電流計と並列に分流器 $R_s$ をつないで残りの $90\text{ mA}$ を流す。電圧一致 $9 \times 10 = R_s \times 90$ より $R_s = 1\ \Omega$。`,
      },
      {
        id: "d",
        text: r`並列に $81\ \Omega$`,
        isCorrect: false,
        trapReason: r`抵抗比を逆にして $r_A$ を $9$ 倍している。大きい電流を通す分流器は電流計より小さい抵抗値にする必要がある。`,
      },
    ],
    coreExplanation: r`**初手は「電流計は並列に分流器をつなぎ、余分な電流 $I - I_0$ を逃がす（電圧一致）」こと。**

最大 $100\text{ mA}$ を流すとき、電流計本体には $I_0 = 10\text{ mA}$ だけ流し、残りの $I - I_0 = 90\text{ mA}$ を並列接続した分流器 $R_s$ に流す。並列で電圧降下が等しいので、

$$r_A I_0 = R_s (I - I_0)$$

$$9 \times 10 = R_s \times 90 \implies R_s = 1\ \Omega$$

一般には $n$ 倍に広げるとき、分流器は $R_s = \frac{r_A}{n - 1}$ となる。`,
    examTip: r`電流計の測定範囲を $n$ 倍なら「並列に $\frac{r_A}{n-1}$」、電圧計を $n$ 倍なら「直列に $(n-1)r_V$」。公式丸暗記より「電圧一致／電流一致」から毎回1行で導くのが確実。`,
  },
  {
    id: "EM-14",
    field: "em",
    unit: r`磁場`,
    difficulty: "kyotsu",
    strategyTitle: r`右ねじの法則で向きを描いてからベクトル合成`,
    question: r`$xy$ 平面に垂直な2本の無限長直線導線がある。$(-a, 0)$ を通る導線1には紙面手前向き（$+z$ 向き）に大きさ $I$ の電流が、$(+a, 0)$ を通る導線2には紙面奥向き（$-z$ 向き）に大きさ $I$ の電流が流れている。原点 $O(0, 0)$ における合成磁場の向きと大きさ $H$ はどれか。`,
    choices: [
      {
        id: "a",
        text: r`$H = 0$`,
        isCorrect: false,
        trapReason: r`2本の導線が逆向きに電流を流していることから、中点で磁場も打ち消し合うとしている。中点では左右からの磁場が同じ向きに重なる。`,
      },
      {
        id: "b",
        text: r`$-y$ 向きに $\frac{I}{\pi a}$`,
        isCorrect: false,
        trapReason: r`右ねじを回す向きを逆にとっている。導線1の電流（$+z$ 向き）に対して $+x$ 側では $+y$ 向きの磁場が生じる。`,
      },
      {
        id: "c",
        text: r`$+y$ 向きに $\frac{I}{2\pi a}$`,
        isCorrect: false,
        trapReason: r`片方の導線が作る磁場の大きさだけを答えている。もう一方の導線からの $+y$ 向きの寄与を加算する必要がある。`,
      },
      {
        id: "d",
        text: r`$+y$ 向きに $\frac{I}{\pi a}$`,
        isCorrect: true,
        trapReason: r`右ねじの法則より、導線1・2のどちらも原点 $O$ で $+y$ 向きの磁場 $\frac{I}{2\pi a}$ を作る。同方向に足し合わせて $+y$ 向きに $\frac{I}{\pi a}$。`,
      },
    ],
    coreExplanation: r`**初手は「各導線について右ねじの法則で磁場の矢印を1本ずつ描く」こと。**

原点 $O$ での各磁場の大きさはいずれも $\frac{I}{2\pi a}$ である。

- 導線1（$-a, 0$、$+z$ 向き）：右ねじの回転は反時計回り。その右側にあたる原点では **$+y$ 向き**。
- 導線2（$+a, 0$、$-z$ 向き）：右ねじの回転は時計回り。その左側にあたる原点では **$+y$ 向き**。

同じ向きに強め合うので合成磁場は **$+y$ 向き** で、

$$H = \frac{I}{2\pi a} + \frac{I}{2\pi a} = \frac{I}{\pi a}$$`,
    examTip: r`等しい大きさの2本の直線電流の磁場は「同方向なら間で弱め合う（中点で $0$）」「逆方向なら間で強め合う（2倍）」。まず向きを図に描き込もう。`,
  },
];

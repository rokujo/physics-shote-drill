import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const EM_A_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "EM-01": [
    {
      variantId: "v2",
      question: r`真空中で $y$ 軸上の $(0, a)$ と $(0, -a)$ に同じ点電荷 $+q$ が固定されている（$q>0, a>0$）。無限遠を電位の基準、クーロン定数を $k$ とするとき、点 $P(a, 0)$ における電場の大きさ $E$ と電位 $V$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$E = \frac{kq}{a^2},\ V = \frac{\sqrt{2}kq}{a}$`,
          isCorrect: false,
          trapReason: r`各電場の大きさ $\frac{kq}{2a^2}$ をそのまま足して $2$ 倍している。実際には $x$ 軸から $\pm 45^\circ$ の向きを向くため、$\cos 45^\circ$ を掛けて合成する。`,
        },
        {
          id: "b",
          text: r`$E = \frac{\sqrt{2}kq}{2a^2},\ V = 0$`,
          isCorrect: false,
          trapReason: r`上下対称な配置から電位の寄与まで打ち消し合うとしている。どちらも正電荷なので電位は正の値で加算される。`,
        },
        {
          id: "c",
          text: r`$E = \frac{2kq}{a^2},\ V = \frac{2kq}{a}$`,
          isCorrect: false,
          trapReason: r`各電荷から点 $P$ までの距離が $a$ ではなく $\sqrt{2}a$ であり、電場の成分分解も行われていない。`,
        },
        {
          id: "d",
          text: r`$E = \frac{\sqrt{2}kq}{2a^2},\ V = \frac{\sqrt{2}kq}{a}$`,
          isCorrect: true,
          trapReason: r`距離 $r = \sqrt{2}a$ を用い、電場は $y$ 成分が相殺して $x$ 成分だけ残るため $E = 2 \cdot \frac{kq}{2a^2}\cos 45^\circ = \frac{\sqrt{2}kq}{2a^2}$。電位はスカラー和で $V = \frac{2kq}{\sqrt{2}a} = \frac{\sqrt{2}kq}{a}$。`,
        },
      ],
      coreExplanation: r`**初手は「距離 $r = \sqrt{2}a$ を確定し、電場は成分分解・電位はそのまま足す」こと。**

各電荷が点 $P$ につくる電場の大きさは $E_1 = \frac{kq}{(\sqrt{2}a)^2} = \frac{kq}{2a^2}$。$y$ 成分は上下対称で打ち消し合い、$x$ 成分だけが強め合う。

$$E = 2 E_1 \cos 45^\circ = 2 \cdot \frac{kq}{2a^2} \cdot \frac{1}{\sqrt{2}} = \frac{\sqrt{2}kq}{2a^2}$$

一方、電位はスカラー和なので

$$V = \frac{kq}{\sqrt{2}a} + \frac{kq}{\sqrt{2}a} = \frac{\sqrt{2}kq}{a}$$`,
    },
    {
      variantId: "v3",
      question: r`1辺 $a$ の正三角形の各頂点に、点電荷 $+q$、$+q$、$-2q$（$q > 0$）が固定されている。無限遠を電位の基準、クーロン定数を $k$ とするとき、正三角形の重心 $G$ における電場の大きさ $E$ と電位 $V$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$E = \frac{9kq}{a^2},\ V = 0$`,
          isCorrect: true,
          trapReason: r`各頂点から重心までの距離は $r = \frac{a}{\sqrt{3}}$。電位は符号付き和で $V = 0$ となり、電場はすべて $-2q$ 向きに強め合って $E = \frac{3kq}{r^2} = \frac{9kq}{a^2}$。`,
        },
        {
          id: "b",
          text: r`$E = 0,\ V = 0$`,
          isCorrect: false,
          trapReason: r`3電荷の合計が $0$ であることから電場まで $0$ としている。重心で3つの電場ベクトルの和が $0$ にならない。`,
        },
        {
          id: "c",
          text: r`$E = \frac{3kq}{a^2},\ V = 0$`,
          isCorrect: false,
          trapReason: r`2つの $+q$ の合成電場を $-2q$ の電場と逆向きとして引き算している。重心ではすべて $-2q$ の頂点向きに強め合う。`,
        },
        {
          id: "d",
          text: r`$E = \frac{9kq}{a^2},\ V = \frac{4\sqrt{3}kq}{a}$`,
          isCorrect: false,
          trapReason: r`$-2q$ の負号を外して電荷の絶対値 $q + q + 2q = 4q$ で電位を計算している。`,
        },
      ],
      coreExplanation: r`**初手は「重心から各頂点までの距離 $r = \frac{a}{\sqrt{3}}$ を出し、電場は重ね合わせ・電位は符号付き和で求める」こと。**

電位は3電荷が等距離 $r$ にあるため

$$V = \frac{k(q + q - 2q)}{r} = 0$$

電場は、$-2q$ の頂点向きを正とすると、$-2q$ から $\frac{2kq}{r^2}$、2つの $+q$ からはそれぞれ $60^\circ$ 傾いた方向なので合成して $2 \cdot \frac{kq}{r^2}\cos 60^\circ = \frac{kq}{r^2}$ が同じ向きに加わる。

$$E = \frac{2kq}{r^2} + \frac{kq}{r^2} = \frac{3kq}{a^2/3} = \frac{9kq}{a^2}$$

（「$+q$ を3頂点に置くと $E=0$」に $-3q$ を重ねたと見ても同じ結果になる。）`,
    },
  ],
  "EM-02": [
    {
      variantId: "v2",
      question: r`内半径 $a$、外半径 $b$ の孤立した導体球殻に全体で $+Q$（$Q>0$）の電荷を与えた。球殻の中心 $O$ から距離 $r$ の点における電場の大きさ $E$ について、空洞内（$r < a$）と球殻外（$r > b$）の組合せとして正しいものはどれか。クーロン定数を $k$ とする。`,
      choices: [
        {
          id: "a",
          text: r`$r < a$ で $E = 0$、$r > b$ で $E = \frac{kQ}{r^2}$`,
          isCorrect: true,
          trapReason: r`同心球面のガウス面内の電荷は $r < a$ で $Q_{\text{内}} = 0$ なので $E = 0$。$r > b$ では $Q_{\text{内}} = +Q$ なので $E = \frac{kQ}{r^2}$。`,
        },
        {
          id: "b",
          text: r`$r < a$ で $E = \frac{kQ}{a^2}$、$r > b$ で $E = \frac{kQ}{r^2}$`,
          isCorrect: false,
          trapReason: r`空洞内の電場を内表面での値のまま一様としている。内部に電荷がないため、閉曲面内の電荷は $0$ である。`,
        },
        {
          id: "c",
          text: r`$r < a$ で $E = 0$、$r > b$ で $E = \frac{kQ}{(r - b)^2}$`,
          isCorrect: false,
          trapReason: r`距離を中心からではなく外表面から測っている。球対称のガウス面の面積は $4\pi r^2$ である。`,
        },
        {
          id: "d",
          text: r`$r < a$ で $E = \frac{kQ}{r^2}$、$r > b$ で $E = \frac{kQ}{r^2}$`,
          isCorrect: false,
          trapReason: r`半径 $r < a$ のガウス面が全電荷 $+Q$ を囲んでいるかのように扱っている。電荷はすべて外表面 $r = b$ に分布する。`,
        },
      ],
      coreExplanation: r`**初手は「中心 $O$ と同心の半径 $r$ の球面をガウス面にとり、内部電荷 $Q_{\text{内}}$ を数える」こと。**

空洞内（$r < a$）には電荷が存在しないため $Q_{\text{内}} = 0$。球対称性より

$$4\pi r^2 E = 4\pi k \cdot 0 \implies E = 0$$

球殻外（$r > b$）では球殻全体 $+Q$ が内部に含まれるため、

$$4\pi r^2 E = 4\pi k Q \implies E = \frac{kQ}{r^2}$$

外側から見れば中心に点電荷 $+Q$ があるのと全く同じ電場になる。`,
    },
    {
      variantId: "v3",
      question: r`真空中に、単位長さあたり $+\lambda$（$\lambda > 0$）の電荷が一様に分布した無限に長い直線がある。この直線を軸とする半径 $r$、長さ $l$ の円柱を閉曲面としてガウスの法則を適用し、直線から距離 $r$ の点の電場の大きさ $E$ を求めよ。真空の誘電率を $\varepsilon_0$ とする。`,
      choices: [
        {
          id: "a",
          text: r`$E = \frac{\lambda}{4\pi\varepsilon_0 r}$`,
          isCorrect: false,
          trapReason: r`クーロン定数 $k = \frac{1}{4\pi\varepsilon_0}$ から点電荷と同様に距離の1乗に反比例する式をそのまま当てはめ、係数 $2$ を落としている（貫く面積を $4\pi rl$ と誤っている）。直線対称の電場を垂直に貫くのは円柱の側面 $2\pi rl$ である。`,
        },
        {
          id: "b",
          text: r`$E = \frac{\lambda}{2\pi\varepsilon_0 r}$`,
          isCorrect: true,
          trapReason: r`同軸円柱の側面（面積 $2\pi rl$）だけを電場が垂直に貫くため、ガウスの法則 $E \cdot 2\pi rl = \frac{\lambda l}{\varepsilon_0}$ より $E = \frac{\lambda}{2\pi\varepsilon_0 r}$。`,
        },
        {
          id: "c",
          text: r`$E = \frac{\lambda}{\pi\varepsilon_0 r}$`,
          isCorrect: false,
          trapReason: r`円周を $\pi r$ としているため、電場が本来の2倍になっている。半径 $r$ の円周は $2\pi r$ である。`,
        },
        {
          id: "d",
          text: r`$E = \frac{\lambda l}{2\pi\varepsilon_0 r(l + r)}$`,
          isCorrect: false,
          trapReason: r`円柱の上下の底面（合計面積 $2\pi r^2$）まで貫通面積に含めて $E(2\pi rl + 2\pi r^2) = \frac{\lambda l}{\varepsilon_0}$ としている。電場は直線から放射状に伸びるため底面は貫かず、側面 $2\pi rl$ だけを通る。`,
        },
      ],
      coreExplanation: r`**初手は「同軸円柱の側面面積 $2\pi rl$ と内部電荷 $\lambda l$ でガウスの法則を立てる」こと。**

対称性より電場は直線から放射状に垂直に伸びるため、上下の円板（底面）は貫かず、側面（面積 $2\pi rl$）だけを垂直に貫く。内部電荷は $Q_{\text{内}} = \lambda l$ だから、

$$E \cdot 2\pi rl = \frac{\lambda l}{\varepsilon_0}$$

$$E = \frac{\lambda}{2\pi\varepsilon_0 r}$$

クーロン定数 $k = \frac{1}{4\pi\varepsilon_0}$ を使えば $E = \frac{2k\lambda}{r}$ と同じ式である。`,
    },
  ],
  "EM-03": [
    {
      variantId: "v2",
      question: r`半径 $R$ の金属球（中心 $O$）が導線で接地されている。$O$ から距離 $d$（$d > R$）の点 $P$ に点電荷 $+Q$ を置き、静電平衡に達した。大地と無限遠の電位を $0$ とするとき、金属球全体に誘導された総電荷 $q$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$q = -\frac{R}{d}Q$`,
          isCorrect: true,
          trapReason: r`接地条件より金属球全体の電位は $0$。中心 $O$ での電位式 $V_O = \frac{kQ}{d} + \frac{kq}{R} = 0$ から $q = -\frac{R}{d}Q$ が決まる。`,
        },
        {
          id: "b",
          text: r`$q = -Q$`,
          isCorrect: false,
          trapReason: r`接地導体には外部電荷と等量異符号の電荷が常に現れるとしている。これは外部電荷を完全に囲む閉じた導体殻のときに成り立つ。`,
        },
        {
          id: "c",
          text: r`$q = -\frac{d}{R}Q$`,
          isCorrect: false,
          trapReason: r`電位式を解く際に $R$ と $d$ の比が逆になっており、$+Q$ を遠ざけるほど $|q|$ が増えるという非物理的な結果になる。`,
        },
        {
          id: "d",
          text: r`$q = -\frac{R^2}{d^2}Q$`,
          isCorrect: false,
          trapReason: r`中心での電場が $0$ になる式 $\frac{kQ}{d^2} + \frac{kq}{R^2} = 0$ を立てている。接地の境界条件は「電位 $V = 0$」である。`,
        },
      ],
      coreExplanation: r`**初手は「接地により金属球全体の電位が $0$ なので、中心 $O$ で $V_O = 0$ を立てる」こと。**

金属球上の誘導電荷 $q$ はすべて中心 $O$ から距離 $R$ の表面にある。分布が一様でなくても中心 $O$ につくる電位は $\frac{kq}{R}$ なので、

$$V_O = \frac{kQ}{d} + \frac{kq}{R} = 0 \implies q = -\frac{R}{d}Q$$

$d \to \infty$ で $q \to 0$ となり、物理的にも妥当である。`,
    },
    {
      variantId: "v3",
      question: r`中心を共有する2つの薄い導体球殻 A（半径 $a$）と B（半径 $b > a$）がある。内側の A に電荷 $+Q$ を与え、外側の B を接地して静電平衡に達した。無限遠を電位の基準、クーロン定数を $k$ とするとき、B 上の総電荷 $q_B$ と A の電位 $V_A$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$q_B = 0,\ V_A = \frac{kQ}{a}$`,
          isCorrect: false,
          trapReason: r`接地された B が電気的に中性のままだとしている。実際には $V_B = 0$ を保つように大地から負電荷が流入する。`,
        },
        {
          id: "b",
          text: r`$q_B = -Q,\ V_A = 0$`,
          isCorrect: false,
          trapReason: r`外殻 B を接地したことで内殻 A まで電位 $0$ になるとしている。A は B と絶縁されており、A-B 間には径方向の電場が存在する。`,
        },
        {
          id: "c",
          text: r`$q_B = -Q,\ V_A = kQ\left(\frac{1}{a} - \frac{1}{b}\right)$`,
          isCorrect: true,
          trapReason: r`外殻の接地条件 $V_B = \frac{kQ}{b} + \frac{kq_B}{b} = 0$ から $q_B = -Q$。この $-Q$ の寄与 $\frac{-kQ}{b}$ を内殻に重ねて $V_A = kQ(\frac{1}{a} - \frac{1}{b})$。`,
        },
        {
          id: "d",
          text: r`$q_B = -\frac{a}{b}Q,\ V_A = \frac{kQ}{a}$`,
          isCorrect: false,
          trapReason: r`$+Q$ は B に完全に囲まれているので $q_B = -Q$。$-\frac{R}{d}Q$ は球の外部に点電荷がある場合の式であり、ここには適用できない。`,
        },
      ],
      coreExplanation: r`**初手は「接地条件 $V_B = 0$ で $q_B$ を確定し、その値を使って $V_A$ を重ね合わせる」こと。**

球殻 A（$+Q$）と B（$q_B$）が半径 $b$ の B 上につくる電位は

$$V_B = \frac{kQ}{b} + \frac{kq_B}{b} = 0 \implies q_B = -Q$$

このとき B の内表面に $-Q$ が集まり、外表面の電荷は $0$ となる（静電遮蔽）。次に、A 上（$r = a$）の電位は B 内部の電位 $\frac{kq_B}{b}$ が一様に加わるため、

$$V_A = \frac{kQ}{a} + \frac{k(-Q)}{b} = kQ\left(\frac{1}{a} - \frac{1}{b}\right)$$`,
    },
  ],
  "EM-04": [
    {
      variantId: "v2",
      question: r`電気容量 $C_0$、極板間隔 $d$ の真空平行板コンデンサーを起電力 $V_0$ の電池につないだまま（充電量 $Q_0$、電場 $E_0$、静電エネルギー $U_0$）、極板間全体を比誘電率 $\varepsilon_r = 3$ の誘電体で満たした。操作後の電気量 $Q$、電場の大きさ $E$、静電エネルギー $U$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$Q = Q_0,\ E = \frac{1}{3}E_0,\ U = \frac{1}{3}U_0$`,
          isCorrect: false,
          trapReason: r`スイッチを開いた後の「$Q$ 一定」の条件で計算している。電池に接続したままなら極板間電圧 $V_0$ が一定に保たれる。`,
        },
        {
          id: "b",
          text: r`$Q = 3Q_0,\ E = \frac{1}{3}E_0,\ U = 3U_0$`,
          isCorrect: false,
          trapReason: r`電場だけ「誘電体を入れると $\frac{1}{\varepsilon_r}$ 倍になる」と扱っている。電圧 $V_0$ と間隔 $d$ が変わらないので $E = V_0/d$ は一定である。`,
        },
        {
          id: "c",
          text: r`$Q = 3Q_0,\ E = E_0,\ U = 3U_0$`,
          isCorrect: true,
          trapReason: r`電池接続中で $V_0$ が一定のまま容量が $C = 3C_0$ になる。よって $Q = CV_0 = 3Q_0$、$E = \frac{V_0}{d} = E_0$、$U = \frac{1}{2}CV_0^2 = 3U_0$。`,
        },
        {
          id: "d",
          text: r`$Q = 3Q_0,\ E = 3E_0,\ U = 9U_0$`,
          isCorrect: false,
          trapReason: r`容量が $C = 3C_0$ に増えているのに $E \propto Q$ や $U = \frac{Q^2}{2C_0}$ のように $C_0$ を変えずに計算している。`,
        },
      ],
      coreExplanation: r`**初手は「電池接続中のままなので $V = V_0$ 一定」と確定すること。**

比誘電率 $3$ の誘電体で満たすと容量は $C = 3C_0$ になる。$V_0$ 一定なので、

$$Q = CV_0 = 3C_0 V_0 = 3Q_0$$

$$E = \frac{V_0}{d} = E_0$$

$$U = \frac{1}{2}CV_0^2 = 3U_0$$

電池から追加の電荷 $2Q_0$ が供給されるため、電場は誘電分極による弱まりを打ち消して $E_0$ のまま保たれる。`,
    },
    {
      variantId: "v3",
      question: r`真空平行板コンデンサーを電圧 $V_0$ で充電した（電場 $E_0$、静電エネルギー $U_0$）後、スイッチを開いて電池から切り離した。極板間全体を比誘電率 $\varepsilon_r = 2$ の誘電体で満たしたとき、電圧 $V$、電場の大きさ $E$、静電エネルギー $U$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V = \frac{1}{2}V_0,\ E = \frac{1}{2}E_0,\ U = \frac{1}{4}U_0$`,
          isCorrect: false,
          trapReason: r`$U = \frac{1}{2}C_0 V^2$ のように容量を $C_0$ のままにして計算している。容量も $2C_0$ へ変化する。`,
        },
        {
          id: "b",
          text: r`$V = V_0,\ E = E_0,\ U = 2U_0$`,
          isCorrect: false,
          trapReason: r`電池接続中の「$V$ 一定」で計算している。孤立後なので極板電荷 $Q_0$ は変化できない。`,
        },
        {
          id: "c",
          text: r`$V = 2V_0,\ E = 2E_0,\ U = 2U_0$`,
          isCorrect: false,
          trapReason: r`誘電体挿入で電気容量が半分になるとして計算している。容量は $\varepsilon_r = 2$ 倍になる。`,
        },
        {
          id: "d",
          text: r`$V = \frac{1}{2}V_0,\ E = \frac{1}{2}E_0,\ U = \frac{1}{2}U_0$`,
          isCorrect: true,
          trapReason: r`電池から切り離されて $Q_0$ が一定のまま容量が $C = 2C_0$ になる。よって $V = \frac{Q_0}{C} = \frac{1}{2}V_0$、$E = \frac{1}{2}E_0$、$U = \frac{Q_0^2}{2C} = \frac{1}{2}U_0$。`,
        },
      ],
      coreExplanation: r`**初手は「電池から切り離された後の誘電体挿入なので $Q = Q_0$ 一定」と確定すること。**

電気容量は $C = 2C_0$ になる。$Q_0 = C_0 V_0$ が一定だから、

$$V = \frac{Q_0}{2C_0} = \frac{1}{2}V_0,\qquad E = \frac{V}{d} = \frac{1}{2}E_0$$

$$U = \frac{Q_0^2}{2(2C_0)} = \frac{1}{2}U_0$$

エネルギーが半分に減った分は、誘電体板が極板間へ引き込まれるときに静電力がした仕事に等しい。`,
    },
  ],
  "EM-05": [
    {
      variantId: "v2",
      question: r`電気容量 $C_1 = 2\ \mu\text{F}$ と $C_2 = 3\ \mu\text{F}$ のコンデンサーが節点 X で直列につながっている。接続前、X につながる $C_1$ の極板には $+10\ \mu\text{C}$、$C_2$ の極板には $0\ \mu\text{C}$ の電荷があった。この状態で、$C_1$ の外側極板を $+15\text{ V}$ の電源に、$C_2$ の外側極板を接地（$0\text{ V}$）に接続した。十分時間後の節点 X の電位 $V_X$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$V_X = 6\text{ V}$`,
          isCorrect: false,
          trapReason: r`節点 X の初期電荷を $0$ として $2(V_X - 15) + 3V_X = 0$ を解いている。初期の $+10\ \mu\text{C}$ を右辺に残す必要がある。`,
        },
        {
          id: "b",
          text: r`$V_X = 8\text{ V}$`,
          isCorrect: true,
          trapReason: r`孤立節点 X の電荷保存 $2(V_X - 15) + 3V_X = +10$ を立てて整理すると $5V_X = 40$ より $V_X = 8\text{ V}$。`,
        },
        {
          id: "c",
          text: r`$V_X = 4\text{ V}$`,
          isCorrect: false,
          trapReason: r`右辺の初期電荷を $-10\ \mu\text{C}$ としている。問題文の符号通り $+10\ \mu\text{C}$ で保存則を立てる。`,
        },
        {
          id: "d",
          text: r`$V_X = 11\text{ V}$`,
          isCorrect: false,
          trapReason: r`$C_1$ と $C_2$ の値を取り違えて $3(V_X - 15) + 2V_X = 10$ を解いた値になっている。`,
        },
      ],
      coreExplanation: r`**初手は「孤立点 X の電位を $V_X$ と置き、各極板の電荷を $C(V_X - V_{\text{対向}})$ で揃える」こと。**

接続前、節点 X に集まった2枚の極板の電荷の和は $+10 + 0 = +10\ \mu\text{C}$。接続後も X はどの電源にも直接つながらない孤立島なので、電荷保存則より

$$C_1(V_X - 15) + C_2(V_X - 0) = +10$$

$$2(V_X - 15) + 3V_X = 10 \implies 5V_X = 40 \implies V_X = 8\text{ V}$$

確認すると $C_1$ の X 側は $-14\ \mu\text{C}$、$C_2$ の X 側は $+24\ \mu\text{C}$ となり、合計 $+10\ \mu\text{C}$ に一致する。`,
    },
    {
      variantId: "v3",
      question: r`未充電の3つのコンデンサー $C_1 = 2\ \mu\text{F}$、$C_2 = 3\ \mu\text{F}$、$C_3 = 5\ \mu\text{F}$ の片方の極板同士が1つの節点 X でつながっている。各コンデンサーのもう片方の極板を、電位がそれぞれ $20\text{ V}$、$10\text{ V}$、$0\text{ V}$ の端子に接続したとき、節点 X の電位 $V_X$ と、$C_2$ の節点 X 側の極板に現れる電荷 $Q_2$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_X = 10\text{ V},\ Q_2 = 0\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`容量の重みを入れずに3点の電圧を平均 $\frac{20+10+0}{3} = 10\text{ V}$ としている。$C_3 = 5\ \mu\text{F}$ が最も大きいため $V_X$ は $0\text{ V}$ 寄りに下がる。`,
        },
        {
          id: "b",
          text: r`$V_X = 7\text{ V},\ Q_2 = +9\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`$V_X = 7\text{ V}$ は対向極板 $10\text{ V}$ より低電位なので、X 側の極板には負電荷が現れる。符号が逆である。`,
        },
        {
          id: "c",
          text: r`$V_X = 13\text{ V},\ Q_2 = +9\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`$V_X = 20 - 7 = 13\text{ V}$ と、$20\text{ V}$ 側を基準に取り違えた。基準は $0\text{ V}$ である。`,
        },
        {
          id: "d",
          text: r`$V_X = 7\text{ V},\ Q_2 = -9\ \mu\text{C}$`,
          isCorrect: true,
          trapReason: r`孤立点 X の電荷和 $= 0$ より $10V_X = 70$ から $V_X = 7\text{ V}$。対向極板 $10\text{ V}$ との電位差から $Q_2 = 3(7 - 10) = -9\ \mu\text{C}$。`,
        },
      ],
      coreExplanation: r`**初手は「孤立点 X の全電荷和 $= 0$ を $C_i(V_X - V_i)$ で一気に書く」こと。**

初期状態が未充電なので、節点 X の総電荷保存は

$$2(V_X - 20) + 3(V_X - 10) + 5(V_X - 0) = 0$$

$$10V_X - 70 = 0 \implies V_X = 7\text{ V}$$

$C_2$ の X 側極板は $V_X = 7\text{ V}$ で、向かい合う極板が $10\text{ V}$ なので、

$$Q_2 = C_2(V_X - 10) = 3(7 - 10) = -9\ \mu\text{C}$$`,
    },
  ],
  "EM-06": [
    {
      variantId: "v2",
      question: r`極板面積 $S$、極板間隔 $d$ の真空平行板コンデンサー（電気容量 $C_0 = \frac{\varepsilon_0 S}{d}$）の極板間に、厚さ $d$（極板間隔いっぱい）、面積 $\frac{S}{2}$、比誘電率 $\varepsilon_r = 3$ の誘電体板を挿入して右半分を満たした。全体の合成電気容量 $C$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{3}{2}C_0$`,
          isCorrect: false,
          trapReason: r`厚み方向に分割する直列公式 $\frac{2\varepsilon_r}{\varepsilon_r + 1}C_0$ を使っている。面積を半分に分ける挿入は並列分割である。`,
        },
        {
          id: "b",
          text: r`$3C_0$`,
          isCorrect: false,
          trapReason: r`極板間全体が誘電体で満たされた場合の値を答えている。誘電体が入っているのは面積の半分 $\frac{S}{2}$ だけである。`,
        },
        {
          id: "c",
          text: r`$2C_0$`,
          isCorrect: true,
          trapReason: r`極板に垂直な面積分割は並列合成になる。誘電体部 $\frac{3}{2}C_0$ と真空部 $\frac{1}{2}C_0$ を足して $C = 2C_0$。`,
        },
        {
          id: "d",
          text: r`$\frac{3}{8}C_0$`,
          isCorrect: false,
          trapReason: r`左右の容量 $\frac{3}{2}C_0$ と $\frac{1}{2}C_0$ を求めた後、並列ではなく直列合成の式に代入している。`,
        },
      ],
      coreExplanation: r`**初手は「極板に垂直な境界で面積分割し、電圧共通の並列コンデンサーとみなす」こと。**

誘電体部（面積 $\frac{S}{2}$、比誘電率 $3$）と真空部（面積 $\frac{S}{2}$）は同じ2枚の極板に挟まれているため電圧が等しい。

$$C_1 = \frac{3\varepsilon_0 (S/2)}{d} = \frac{3}{2}C_0$$

$$C_2 = \frac{\varepsilon_0 (S/2)}{d} = \frac{1}{2}C_0$$

並列に足し合わせると、

$$C = C_1 + C_2 = \frac{3}{2}C_0 + \frac{1}{2}C_0 = 2C_0$$`,
    },
    {
      variantId: "v3",
      question: r`極板面積 $S$、極板間隔 $d$ の真空平行板コンデンサー（電気容量 $C_0 = \frac{\varepsilon_0 S}{d}$）の極板間に、極板と平行に帯電していない厚さ $\frac{d}{4}$、面積 $S$ の導体板を、どちらの極板にも触れないように挿入した。合成電気容量 $C$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{3}{4}C_0$`,
          isCorrect: false,
          trapReason: r`真空部分の実効距離が $\frac{3}{4}d$ になったときに、逆数ではなくそのまま $\frac{3}{4}$ を掛けている。`,
        },
        {
          id: "b",
          text: r`$\frac{4}{3}C_0$`,
          isCorrect: true,
          trapReason: r`導体内部は電場 $0$ なので実質的な真空ギャップの合計は $d_1 + d_2 = \frac{3}{4}d$。2層の直列合成より $C = \frac{4}{3}C_0$。`,
        },
        {
          id: "c",
          text: r`$4C_0$`,
          isCorrect: false,
          trapReason: r`導体板の厚さ $\frac{d}{4}$ を残った隙間の間隔として代入している。`,
        },
        {
          id: "d",
          text: r`$\frac{8}{3}C_0$`,
          isCorrect: false,
          trapReason: r`導体板を中央に入れたときの片側の隙間 $\frac{3}{8}d$ の容量だけを計算し、もう片方との直列合成を行っていない。`,
        },
      ],
      coreExplanation: r`**初手は「導体内部は電場 $0$ なので、導体板の厚さ分だけ実質的な極板間隔が縮む」ことを直列式で確認すること。**

導体板の上下の隙間を $d_1, d_2$（ただし $d_1 + d_2 = d - \frac{d}{4} = \frac{3}{4}d$）とすると、2つの真空コンデンサーの直列接続になる。

$$\frac{1}{C} = \frac{d_1}{\varepsilon_0 S} + \frac{d_2}{\varepsilon_0 S} = \frac{d_1 + d_2}{\varepsilon_0 S}$$

$$= \frac{3d}{4\varepsilon_0 S} = \frac{3}{4C_0}$$

$$C = \frac{4}{3}C_0$$

$d_1, d_2$ の和だけで決まるため、導体板をどの高さに入れても結果は等しい。`,
    },
  ],
  "EM-07": [
    {
      variantId: "v2",
      question: r`電気容量 $C_0$、極板間隔 $d_0$ の平行板コンデンサーを起電力 $V_0$ の電池につないだまま、外力で極板間隔を $d_0$ から $2d_0$ までゆっくりと広げた。この過程における外力の仕事 $W_{\text{外}}$ と電池がした仕事 $W_B$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$W_{\text{外}} = -\frac{1}{4}C_0 V_0^2,\ W_B = -\frac{1}{2}C_0 V_0^2$`,
          isCorrect: false,
          trapReason: r`外力の仕事を静電エネルギー変化 $\Delta U$ と等しいとしている。電池が接続されているときはエネルギー収支に $W_B$ を加える必要がある。`,
        },
        {
          id: "b",
          text: r`$W_{\text{外}} = +\frac{1}{4}C_0 V_0^2,\ W_B = -\frac{1}{2}C_0 V_0^2$`,
          isCorrect: true,
          trapReason: r`$V_0$ 一定で容量が半減するため $\Delta U = -\frac{1}{4}C_0 V_0^2$、電荷が電池に戻り $W_B = -\frac{1}{2}C_0 V_0^2$。収支 $W_{\text{外}} = \Delta U - W_B = +\frac{1}{4}C_0 V_0^2$。`,
        },
        {
          id: "c",
          text: r`$W_{\text{外}} = +\frac{1}{2}C_0 V_0^2,\ W_B = -\frac{1}{2}C_0 V_0^2$`,
          isCorrect: false,
          trapReason: r`極板を広げても引力が初期値 $\frac{C_0 V_0^2}{2d_0}$ のまま一定としている。$V_0$ 一定では引力は $1/x^2$ で弱くなる。`,
        },
        {
          id: "d",
          text: r`$W_{\text{外}} = +\frac{1}{4}C_0 V_0^2,\ W_B = +\frac{1}{2}C_0 V_0^2$`,
          isCorrect: false,
          trapReason: r`電池の仕事 $W_B$ の符号が正になっている。間隔を広げると蓄電量が減って電荷が電池へ押し戻されるため $W_B < 0$ である。`,
        },
      ],
      coreExplanation: r`**初手は「電池接続中は $V_0$ 一定なので、ゆっくり操作の収支 $W_{\text{外}} + W_B = \Delta U$ を書く」こと。**

容量が $C_0 \to \frac{1}{2}C_0$ に変化するため、

$$\Delta U = \frac{1}{2}\left(\frac{1}{2}C_0\right)V_0^2 - \frac{1}{2}C_0 V_0^2 = -\frac{1}{4}C_0 V_0^2$$

$$\Delta Q = \left(\frac{1}{2}C_0 - C_0\right)V_0 = -\frac{1}{2}C_0 V_0$$

$$W_B = V_0\Delta Q = -\frac{1}{2}C_0 V_0^2$$

ジュール熱は $0$（準静的変化）だから、

$$W_{\text{外}} = \Delta U - W_B = -\frac{1}{4}C_0 V_0^2 + \frac{1}{2}C_0 V_0^2 = +\frac{1}{4}C_0 V_0^2$$

力の積分でも同じ値になる。

$$\int_{d_0}^{2d_0} \frac{\varepsilon_0 S V_0^2}{2x^2}\,dx = \frac{1}{4}C_0 V_0^2$$`,
    },
    {
      variantId: "v3",
      question: r`1辺 $L$ の正方形極板（間隔 $d$、真空容量 $C_0 = \frac{\varepsilon_0 L^2}{d}$）の平行板コンデンサーを起電力 $V_0$ の電池に接続している。ここへ厚さ $d$、1辺 $L$、比誘電率 $\varepsilon_r = 3$ の誘電体板を、板面を極板に平行に保ち、一辺の方向に沿って距離 $x$（$0 < x < L$）だけ差し込んだとき、誘電体板に働く静電力の向きと大きさはどれか。`,
      choices: [
        {
          id: "a",
          text: r`引き込む向きに $\frac{2C_0 V_0^2}{L}$`,
          isCorrect: false,
          trapReason: r`電池の微小仕事 $dW_B = V_0^2\,dC$ を静電力の仕事として計算している。その半分は静電エネルギーの増加 $dU$ に使われる。`,
        },
        {
          id: "b",
          text: r`押し出す向きに $\frac{C_0 V_0^2}{L}$`,
          isCorrect: false,
          trapReason: r`電池の仕事 $W_B$ を入れずに $F_{\text{静電}} = -\frac{dU}{dx}$ としている。電池接続中は $U$ が増加しつつも静電力は引き込む向きに働く。`,
        },
        {
          id: "c",
          text: r`引き込む向きに $\frac{C_0 V_0^2}{L}$`,
          isCorrect: true,
          trapReason: r`電池接続中の収支 $dW_{\text{外}} = dU - dW_B = -\frac{1}{2}V_0^2\,dC$ と $\frac{dC}{dx} = \frac{2C_0}{L}$ より、静電力は引き込む向きに $\frac{C_0 V_0^2}{L}$。`,
        },
        {
          id: "d",
          text: r`引き込む向きに $\frac{3C_0 V_0^2}{2L}$`,
          isCorrect: false,
          trapReason: r`容量変化率 $\frac{dC}{dx}$ で、真空部が誘電体に置き換わる分 $(\varepsilon_r - 1)$ ではなく $\varepsilon_r$ をそのまま掛けている。`,
        },
      ],
      coreExplanation: r`**初手は「微小変位 $dx$ のエネルギー収支 $dW_{\text{外}} + dW_B = dU$ から $F_{\text{静電}} = -F_{\text{外}}$ を求める」こと。**

差し込んだ深さ $x$ における並列合成容量は

$$C(x) = C_0\left(\frac{3x}{L} + \frac{L - x}{L}\right) = C_0\left(1 + \frac{2x}{L}\right)$$

よって $dx$ だけ差し込むとき $dC = \frac{2C_0}{L}\,dx$ であり、$dU = \frac{1}{2}V_0^2\,dC$、$dW_B = V_0^2\,dC$ となる。準静的収支より

$$dW_{\text{外}} = dU - dW_B = -\frac{1}{2}V_0^2\,dC = -\frac{C_0 V_0^2}{L}\,dx$$

外力が負の仕事（引っ張って支える）をするので、静電力は**引き込む向き**に大きさ $\frac{C_0 V_0^2}{L}$ である。`,
    },
  ],
  "EM-08": [
    {
      variantId: "v2",
      question: r`電気容量 $C$ のコンデンサーを電圧 $V_0$ で充電し、極板 A に $-CV_0$、極板 B に $+CV_0$ の電荷を与えた。次にこのコンデンサーを、抵抗 $R$ を通して起電力 $E = 2V_0$ の電池に、A 側が正極・B 側が負極となるように接続して十分時間が経過した。この間に抵抗 $R$ で発生したジュール熱 $Q_{\text{J}}$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{1}{2}CV_0^2$`,
          isCorrect: false,
          trapReason: r`電圧差を $2V_0 - V_0 = V_0$ としている。極板 A の電位は $-V_0$ から $+2V_0$ へ反転して $3V_0$ 変化する。`,
        },
        {
          id: "b",
          text: r`$\frac{3}{2}CV_0^2$`,
          isCorrect: false,
          trapReason: r`静電エネルギーの増加分 $\Delta U = U_f - U_i$ をそのままジュール熱としている。電池の仕事との差を取る必要がある。`,
        },
        {
          id: "c",
          text: r`$\frac{9}{2}CV_0^2$`,
          isCorrect: true,
          trapReason: r`極板 A が $-CV_0$ から $+2CV_0$ に変化するため $\Delta Q = 3CV_0$、$W_B = 6CV_0^2$。$\Delta U = \frac{3}{2}CV_0^2$ を引いて $Q_{\text{J}} = \frac{9}{2}CV_0^2$。`,
        },
        {
          id: "d",
          text: r`$6CV_0^2$`,
          isCorrect: false,
          trapReason: r`電池がした仕事 $W_B = E\Delta Q$ の全体をジュール熱としている。$\Delta U = \frac{3}{2}CV_0^2$ だけ差し引く必要がある。`,
        },
      ],
      coreExplanation: r`**初手は「極板 A の電荷変化 $\Delta Q = Q_{\text{後}} - Q_{\text{前}}$ を符号付きで求める」こと。**

極板 A の電荷は $-CV_0$ から $+2CV_0$ へ変わるため、電池の正極を通って流れた電荷は

$$\Delta Q = (+2CV_0) - (-CV_0) = 3CV_0$$

電池の仕事と静電エネルギー変化は

$$W_B = (2V_0)(3CV_0) = 6CV_0^2$$

$$\Delta U = \frac{1}{2}C(2V_0)^2 - \frac{1}{2}CV_0^2 = \frac{3}{2}CV_0^2$$

よって発生したジュール熱は

$$Q_{\text{J}} = W_B - \Delta U = 6CV_0^2 - \frac{3}{2}CV_0^2 = \frac{9}{2}CV_0^2$$`,
    },
    {
      variantId: "v3",
      question: r`電気容量 $C_1 = 2\ \mu\text{F}$ のコンデンサーを $10\text{ V}$ で充電して電池から切り離し、未充電の $C_2 = 3\ \mu\text{F}$ のコンデンサーと抵抗 $R$ を通して並列に接続した。十分時間が経過したとき、抵抗 $R$ で発生したジュール熱 $Q_{\text{J}}$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$40\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`接続後に残った静電エネルギー $U_{\text{後}} = 40\ \mu\text{J}$ をそのまま答えている。ジュール熱は減少分 $U_{\text{前}} - U_{\text{後}}$ である。`,
        },
        {
          id: "b",
          text: r`$60\ \mu\text{J}$`,
          isCorrect: true,
          trapReason: r`電池がなく $W_B = 0$ のため、減少した静電エネルギーがそのまま熱になる。最終電圧 $4\text{ V}$ より $Q_{\text{J}} = 100 - 40 = 60\ \mu\text{J}$。`,
        },
        {
          id: "c",
          text: r`$50\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`初期エネルギーのちょうど半分が必ず熱になるとしている。それは電池による充電や同容量同士の接続のときに限られる。`,
        },
        {
          id: "d",
          text: r`$0\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`電荷が保存されることから静電エネルギーも保存されるとしている。電圧差のある状態でつなぐと必ずエネルギーが熱として失われる。`,
        },
      ],
      coreExplanation: r`**初手は「電池がないから $W_B = 0$。電荷保存で最終電圧 $V$ を出して $Q_{\text{J}} = U_{\text{前}} - U_{\text{後}}$」とすること。**

初期電荷 $Q_0 = 2 \times 10 = 20\ \mu\text{C}$ が $C_1 + C_2 = 5\ \mu\text{F}$ に分配されるので、最終電圧は $V = \frac{20}{5} = 4\text{ V}$。

$$U_{\text{前}} = \frac{1}{2} \times 2 \times 10^2 = 100\ \mu\text{J}$$

$$U_{\text{後}} = \frac{1}{2} \times 5 \times 4^2 = 40\ \mu\text{J}$$

電池が存在しないため、失われたエネルギーはすべて抵抗 $R$ のジュール熱になる。

$$Q_{\text{J}} = 100 - 40 = 60\ \mu\text{J}$$`,
    },
  ],
  "EM-09": [
    {
      variantId: "v2",
      question: r`節点 A・B 間に3本の枝が並列につながっている。枝1には起電力 $E_1 = 20\text{ V}$（A 側が正極）の電池と $R_1 = 2\ \Omega$、枝2には起電力 $E_2 = 8\text{ V}$（B 側が正極・A 側が負極）の電池と $R_2 = 4\ \Omega$、枝3には抵抗 $R_3 = 4\ \Omega$ のみが直列に入っている。B の電位を $0\text{ V}$ としたとき、A の電位 $V_{\text{A}}$ と $R_2$ を A から B へ流れる電流 $I_2$ の組合せはどれか。電池の内部抵抗は無視する。`,
      choices: [
        {
          id: "a",
          text: r`$V_{\text{A}} = 12\text{ V},\ I_2 = 1\text{ A}$`,
          isCorrect: false,
          trapReason: r`枝2の電池の向きを見誤り、抵抗反対側の電位を $+8\text{ V}$ として立式している。B 側が正極なので $-8\text{ V}$ になる。`,
        },
        {
          id: "b",
          text: r`$V_{\text{A}} = 8\text{ V},\ I_2 = 4\text{ A}$`,
          isCorrect: true,
          trapReason: r`枝2は B 側が正極なので抵抗反対側の電位は $-8\text{ V}$。節点 A の第1法則より $V_{\text{A}} = 8\text{ V}$ が得られ、$I_2 = \frac{8 - (-8)}{4} = 4\text{ A}$。`,
        },
        {
          id: "c",
          text: r`$V_{\text{A}} = 8\text{ V},\ I_2 = 0\text{ A}$`,
          isCorrect: false,
          trapReason: r`$V_{\text{A}} = 8\text{ V}$ を得た後、$R_2$ の反対側電位を $+8\text{ V}$ として電位差を $0$ にしている。`,
        },
        {
          id: "d",
          text: r`$V_{\text{A}} = 10\text{ V},\ I_2 = 2.5\text{ A}$`,
          isCorrect: false,
          trapReason: r`枝2の起電力 $E_2$ を $0\text{ V}$ として $2(V_{\text{A}} - 20) + V_{\text{A}} + V_{\text{A}} = 0$ を解いた値になっている。`,
        },
      ],
      coreExplanation: r`**初手は「$V_{\text{B}} = 0\text{ V}$ を基準に、電池の正負極の向きから各抵抗の反対側電位を確定する」こと。**

枝2は B 側が正極で $0\text{ V}$ なので、A 側（負極側）の電位は **$-8\text{ V}$** である。節点 A でのキルヒホッフ第1法則は

$$\frac{V_{\text{A}} - 20}{2} + \frac{V_{\text{A}} - (-8)}{4} + \frac{V_{\text{A}} - 0}{4} = 0$$

両辺に $4$ を掛けて整理すると

$$2(V_{\text{A}} - 20) + (V_{\text{A}} + 8) + V_{\text{A}} = 0$$

$$4V_{\text{A}} = 32 \implies V_{\text{A}} = 8\text{ V}$$

したがって $R_2$ を A から B へ流れる電流は

$$I_2 = \frac{8 - (-8)}{4} = 4\text{ A}$$`,
    },
    {
      variantId: "v3",
      question: r`節点 A・B 間に3本の枝が並列につながっている。枝1には起電力 $E_1 = 15\text{ V}$・内部抵抗 $r_1 = 1\ \Omega$ の電池（A 側が正極）と $R_1 = 2\ \Omega$、枝2には起電力 $E_2 = 6\text{ V}$・内部抵抗 $r_2 = 1\ \Omega$ の電池（A 側が正極）と $R_2 = 5\ \Omega$、枝3には抵抗 $R_3 = 6\ \Omega$ がある。B の電位を $0\text{ V}$ としたとき、A の電位 $V_{\text{A}}$ と電池1の端子電圧 $V_1$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_{\text{A}} = 9\text{ V},\ V_1 = 9\text{ V}$`,
          isCorrect: false,
          trapReason: r`節点 A の電位をそのまま電池1の端子電圧としている。電池1と A の間には $R_1 = 2\ \Omega$ による電圧降下がある。`,
        },
        {
          id: "b",
          text: r`$V_{\text{A}} = 12\text{ V},\ V_1 = 14\text{ V}$`,
          isCorrect: false,
          trapReason: r`枝3の電流収支を式に含めずに $2(V_{\text{A}} - 15) + (V_{\text{A}} - 6) = 0$ を解いている。`,
        },
        {
          id: "c",
          text: r`$V_{\text{A}} = 9\text{ V},\ V_1 = 13\text{ V}$`,
          isCorrect: true,
          trapReason: r`内部抵抗を各枝に合算して電位法を解くと $V_{\text{A}} = 9\text{ V}$、放電電流 $I_1 = 2\text{ A}$。よって電池1の端子電圧は $V_1 = 15 - 1 \times 2 = 13\text{ V}$。`,
        },
        {
          id: "d",
          text: r`$V_{\text{A}} = 9\text{ V},\ V_1 = 17\text{ V}$`,
          isCorrect: false,
          trapReason: r`放電している電池1で $V_1 = E_1 + r_1 I_1$ と符号を足している。放電時は内部抵抗の電圧降下を引く。`,
        },
      ],
      coreExplanation: r`**初手は「内部抵抗 $r_i$ を枝の抵抗 $R_i$ に合算してから節点 A の電位法を立てる」こと。**

枝1の全抵抗は $1 + 2 = 3\ \Omega$、枝2の全抵抗は $1 + 5 = 6\ \Omega$。よって

$$\frac{V_{\text{A}} - 15}{3} + \frac{V_{\text{A}} - 6}{6} + \frac{V_{\text{A}}}{6} = 0$$

$$2(V_{\text{A}} - 15) + (V_{\text{A}} - 6) + V_{\text{A}} = 0$$

$$4V_{\text{A}} = 36 \implies V_{\text{A}} = 9\text{ V}$$

枝1の放電電流は $I_1 = \frac{15 - 9}{3} = 2\text{ A}$ なので、電池1の端子電圧は

$$V_1 = E_1 - r_1 I_1 = 15 - 1 \times 2 = 13\text{ V}$$`,
    },
  ],
  "EM-10": [
    {
      variantId: "v2",
      question: r`抵抗値 $r$ の全く同じ抵抗12本を、立方体の12本の辺それぞれに配置した回路がある。この立方体の空間対角線（最も遠い2つの頂点 A・B）間の合成抵抗 $R_{\text{AB}}$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$3r$`,
          isCorrect: false,
          trapReason: r`A から B への最短経路の1本（3辺直列）だけを計算している。実際には電流が複数の並列経路に分流する。`,
        },
        {
          id: "b",
          text: r`$r$`,
          isCorrect: false,
          trapReason: r`$3r$ の枝が3本だけ独立に並列になっているとしている。途中の頂点同士を結ぶ6本の辺も電流を分担する。`,
        },
        {
          id: "c",
          text: r`$\frac{3}{4}r$`,
          isCorrect: false,
          trapReason: r`これは面の対角線（距離 $\sqrt{2}$）の2頂点間の合成抵抗である。空間対角線では対称グループが3層（3本・6本・3本）になる。`,
        },
        {
          id: "d",
          text: r`$\frac{5}{6}r$`,
          isCorrect: true,
          trapReason: r`対称性で A 隣接の3点と B 隣接の3点をそれぞれ等電位にまとめると、3本並列・6本並列・3本並列の直列となり $R_{\text{AB}} = \frac{r}{3} + \frac{r}{6} + \frac{r}{3} = \frac{5}{6}r$。`,
        },
      ],
      coreExplanation: r`**初手は「対称性から等電位の頂点グループを見つけて重ねて（短絡して）しまう」こと。**

A に隣り合う3頂点（グループ P）は対称性よりすべて等電位、B に隣り合う3頂点（グループ Q）もすべて等電位である。すると回路は次の3段階の直列になる。

- A-P 間：3本並列（$\frac{r}{3}$）
- P-Q 間：6本並列（$\frac{r}{6}$）
- Q-B 間：3本並列（$\frac{r}{3}$）

$$R_{\text{AB}} = \frac{r}{3} + \frac{r}{6} + \frac{r}{3} = \frac{5}{6}r$$`,
    },
    {
      variantId: "v3",
      question: r`一様な抵抗線（全長 $100\text{ cm}$）を用いたメートルブリッジ回路で、左側に既知抵抗 $R_1 = 4\ \Omega$、右側に未知抵抗 $R_x$ を接続したところ、左端から $l_1 = 25\text{ cm}$ の位置で検流計の針が $0$ になった。次に $R_x$ と直列に $4\ \Omega$ の抵抗を追加すると、針が $0$ になる位置は左端から $l_1'$ に移った。$R_x$ と $l_1'$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$R_x = 12\ \Omega,\ l_1' = 20\text{ cm}$`,
          isCorrect: true,
          trapReason: r`1回目の平衡 $\frac{4}{R_x} = \frac{25}{75}$ より $R_x = 12\ \Omega$。直列追加で右側が $16\ \Omega$ になるため $\frac{4}{16} = \frac{l_1'}{100 - l_1'}$ より $l_1' = 20\text{ cm}$。`,
        },
        {
          id: "b",
          text: r`$R_x = 12\ \Omega,\ l_1' = 25\text{ cm}$`,
          isCorrect: false,
          trapReason: r`2回目の平衡条件で $\frac{l_1'}{100 - l_1'}$ ではなく全長で割った $\frac{l_1'}{100} = \frac{4}{16}$ を解いている。`,
        },
        {
          id: "c",
          text: r`$R_x = 12\ \Omega,\ l_1' = 80\text{ cm}$`,
          isCorrect: false,
          trapReason: r`2回目の平衡比で左右の抵抗比を逆にして $\frac{l_1'}{100 - l_1'} = \frac{16}{4}$ を解いている。`,
        },
        {
          id: "d",
          text: r`$R_x = 16\ \Omega,\ l_1' = 20\text{ cm}$`,
          isCorrect: false,
          trapReason: r`右側の抵抗線の長さを $100 - l_1$ ではなく全長 $100\text{ cm}$ のままとして $\frac{R_1}{R_x} = \frac{l_1}{100}$ を立てている。`,
        },
      ],
      coreExplanation: r`**初手は「一様抵抗線の抵抗値は長さに比例するため、平衡条件を $\frac{R_1}{R_x} = \frac{l_1}{100 - l_1}$ で立てる」こと。**

1回目の平衡より

$$\frac{4}{R_x} = \frac{25}{75} = \frac{1}{3} \implies R_x = 12\ \Omega$$

次に $R_x$ と直列に $4\ \Omega$ を追加すると右側は $R_x' = 12 + 4 = 16\ \Omega$ になる。2回目の平衡より

$$\frac{4}{16} = \frac{l_1'}{100 - l_1'}$$

$$100 - l_1' = 4l_1' \implies l_1' = 20\text{ cm}$$`,
    },
  ],
  "EM-11": [
    {
      variantId: "v2",
      question: r`全く同じ非線形抵抗の豆電球2個を直列につなぎ、さらに固定抵抗 $R = 10\ \Omega$ と直列にして起電力 $E = 14.0\text{ V}$ の電池（内部抵抗 $0$）に接続した。豆電球1個分の特性曲線（横軸 $V$・縦軸 $I$）のグラフ上で動作点を求めるとき、重ねて描くべき負荷直線とその両切片として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V = 7.0 - 5I$（切片 $(7.0\text{ V}, 0)$ と $(0, 1.4\text{ A})$）`,
          isCorrect: true,
          trapReason: r`直列の閉回路式 $14.0 = 2V + 10I$ を2で割って1個分の $(V, I)$ に揃えると $V = 7.0 - 5I$ となり、両切片は $(7.0\text{ V}, 0)$ と $(0, 1.4\text{ A})$。`,
        },
        {
          id: "b",
          text: r`$V = 14.0 - 10I$（切片 $(14.0\text{ V}, 0)$ と $(0, 1.4\text{ A})$）`,
          isCorrect: false,
          trapReason: r`豆電球2個が直列なので合計電圧は $2V$ になる。$V$ のままでは豆電球1個分の特性曲線と重ねられない。`,
        },
        {
          id: "c",
          text: r`$V = 14.0 - 5I$（切片 $(14.0\text{ V}, 0)$ と $(0, 2.8\text{ A})$）`,
          isCorrect: false,
          trapReason: r`抵抗の係数だけ半分にし、起電力 $14.0\text{ V}$ を2で割り忘れた式になっている。`,
        },
        {
          id: "d",
          text: r`$V = 7.0 - 10I$（切片 $(7.0\text{ V}, 0)$ と $(0, 0.7\text{ A})$）`,
          isCorrect: false,
          trapReason: r`起電力だけ2で割り、抵抗の項 $10I$ をそのまま残した式になっている。`,
        },
      ],
      coreExplanation: r`**初手は「1個の豆電球の $(V, I)$ で閉回路の式を立て、$V = \cdots$ の形に整理する」こと。**

同じ電球が直列なので、各電球の電圧は等しく $V$、電流も共通の $I$ である。キルヒホッフ第2法則より

$$14.0 = 2V + 10I$$

両辺を $2$ で割ると、1個分の特性曲線グラフに引く負荷直線が得られる。

$$V = 7.0 - 5I$$

$I = 0$ で $V = 7.0\text{ V}$、$V = 0$ で $I = 1.4\text{ A}$ を通る直線である。`,
    },
    {
      variantId: "v3",
      question: r`全く同じ非線形抵抗の豆電球2個を並列につなぎ、この並列ブロックと固定抵抗 $R = 5.0\ \Omega$ を直列にして起電力 $E = 10.0\text{ V}$ の電池（内部抵抗 $0$）に接続した。豆電球1個分の特性曲線（横軸 $V$・縦軸 $I$）のグラフ上に重ねて描くべき負荷直線とその両切片として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V = 10.0 - 5.0I$（切片 $(10.0\text{ V}, 0)$ と $(0, 2.0\text{ A})$）`,
          isCorrect: false,
          trapReason: r`固定抵抗 $R$ を流れる電流を電球1個分の $I$ としている。2個並列なので $R$ には $2I$ が流れる。`,
        },
        {
          id: "b",
          text: r`$V = 5.0 - 2.5I$（切片 $(5.0\text{ V}, 0)$ と $(0, 2.0\text{ A})$）`,
          isCorrect: false,
          trapReason: r`直列接続のときのように起電力 $E$ を2で割っている。並列では2個とも電圧が同じ $V$ になる。`,
        },
        {
          id: "c",
          text: r`$V = 10.0 - 2.5I$（切片 $(10.0\text{ V}, 0)$ と $(0, 4.0\text{ A})$）`,
          isCorrect: false,
          trapReason: r`固定抵抗を流れる電流を $2I$ ではなく $\frac{I}{2}$ として計算している。`,
        },
        {
          id: "d",
          text: r`$V = 10.0 - 10.0I$（切片 $(10.0\text{ V}, 0)$ と $(0, 1.0\text{ A})$）`,
          isCorrect: true,
          trapReason: r`並列なので合流後の抵抗 $5.0\ \Omega$ には電流 $2I$ が流れる。回路式 $10.0 = V + 5.0(2I)$ を整理すると $V = 10.0 - 10.0I$。`,
        },
      ],
      coreExplanation: r`**初手は「電球1個の電流を $I$ と置き、枝の合流先 $R$ には $2I$ が流れると書く」こと。**

同じ電球2個が並列なので、どちらの電球も電圧 $V$・電流 $I$ であり、合流して固定抵抗 $R = 5.0\ \Omega$ を流れる電流は $2I$ になる。キルヒホッフ第2法則より

$$10.0 = V + 5.0 \times (2I) \implies V = 10.0 - 10.0I$$

$I = 0$ で $V = 10.0\text{ V}$、$V = 0$ で $I = 1.0\text{ A}$ を結ぶ直線と特性曲線の交点が動作点である。`,
    },
  ],
  "EM-12": [
    {
      variantId: "v2",
      question: r`起電力 $E = 12\text{ V}$ の電池（内部抵抗 $0$）、スイッチ S、抵抗 $R = 4\ \Omega$、コンデンサー $C = 10\ \mu\text{F}$ が直列につながっている。スイッチ S を閉じる前、電池正極側の極板 A には $-40\ \mu\text{C}$、負極側の極板 B には $+40\ \mu\text{C}$ が蓄えられていた。S を閉じた直後に電池の正極から出る電流 $I(0)$ と、十分時間が経つまでに $R$ を通過した電荷量 $\Delta Q$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$I(0) = 3\text{ A},\ \Delta Q = 120\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`コンデンサーが未充電（$V_C = 0$）として計算している。充電済みの場合は直後も初期電圧が保たれる。`,
        },
        {
          id: "b",
          text: r`$I(0) = 2\text{ A},\ \Delta Q = 80\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`初期極性を逆にとり、極板 A の電位を $+4\text{ V}$ として電池と打ち消し合う向きに計算している。`,
        },
        {
          id: "c",
          text: r`$I(0) = 4\text{ A},\ \Delta Q = 80\ \mu\text{C}$`,
          isCorrect: false,
          trapReason: r`直後の電流は正しく求めたが、$\Delta Q$ の計算で初期電荷 $-40\ \mu\text{C}$ の符号を正として引いている。`,
        },
        {
          id: "d",
          text: r`$I(0) = 4\text{ A},\ \Delta Q = 160\ \mu\text{C}$`,
          isCorrect: true,
          trapReason: r`直後は初期電圧 $-4\text{ V}$ が電池を強める向きに残るため $I(0) = \frac{12 + 4}{4} = 4\text{ A}$。電荷は $-40\ \mu\text{C}$ から $+120\ \mu\text{C}$ へ変化し $\Delta Q = 160\ \mu\text{C}$。`,
        },
      ],
      coreExplanation: r`**初手は「充電済み $C$ の直後は、初期電圧を保つ電池として扱う」こと。**

初期の極板 A-B 間の電位差は $V_{\text{A}} - V_{\text{B}} = \frac{-40}{10} = -4\text{ V}$（B 側が高電位）。スイッチ直後はこの電圧が保たれるため、電池 $E = 12\text{ V}$ を強める向きになり、

$$12 - 4I(0) - (-4) = 0 \implies I(0) = \frac{16}{4} = 4\text{ A}$$

十分時間後は $I = 0$ で極板 A が $+12\text{ V}$（$Q_{\text{A}}' = +120\ \mu\text{C}$）になるので、$R$ を通って A へ流れた電荷量は

$$\Delta Q = (+120) - (-40) = 160\ \mu\text{C}$$`,
    },
    {
      variantId: "v3",
      question: r`起電力 $E = 10\text{ V}$ の電池（内部抵抗 $0$）、スイッチ S、抵抗 $R_1 = 2\ \Omega$ が直列につながり、その先に抵抗 $R_2 = 3\ \Omega$ とコンデンサー $C = 6\ \mu\text{F}$ が並列につながっている。S を閉じて十分時間が経った後、S を開いた。S を開いた直後に $R_2$ を流れる電流 $I_2$ の大きさと向き、およびその後 $R_2$ で発生する総ジュール熱 $Q_{\text{J}}$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$I_2 = 2\text{ A}$（閉時と同じ向き）、$Q_{\text{J}} = 108\ \mu\text{J}$`,
          isCorrect: true,
          trapReason: r`開く直前の $V_C = 6\text{ V}$ が保たれたまま高電位側から $R_2$ へ放電されるため、閉時と同じ向きに $I_2 = 2\text{ A}$。蓄電エネルギー $108\ \mu\text{J}$ がすべて熱になる。`,
        },
        {
          id: "b",
          text: r`$I_2 = 2\text{ A}$（閉時と逆向き）、$Q_{\text{J}} = 108\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`放電時の $R_2$ の電流の向きが逆になっている。$C$ の高電位側から低電位側へ $R_2$ を通る向きは、S を閉じていたときと同じ向きである。`,
        },
        {
          id: "c",
          text: r`$I_2 = \frac{10}{3}\text{ A}$（閉時と同じ向き）、$Q_{\text{J}} = 300\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`S を閉じていた定常状態の $C$ の電圧を $10\text{ V}$ としている。実際には $R_1$ で $4\text{ V}$ 降下するため $V_C = 6\text{ V}$ である。`,
        },
        {
          id: "d",
          text: r`$I_2 = 0\text{ A}$、$Q_{\text{J}} = 108\ \mu\text{J}$`,
          isCorrect: false,
          trapReason: r`S を開くと電池側の電流が止まるため、$R_2$-$C$ 閉ループの電流まで直ちに $0$ になるとしている。`,
        },
      ],
      coreExplanation: r`**初手は「S を開く直前の $V_C$ と高電位側極板を確定し、S を開いた後は $C$ を電池とみなして $R_2$ だけの閉ループを解く」こと。**

S を閉じて定常状態のとき、$I_C = 0$ より $I_1 = I_2 = \frac{10}{2+3} = 2\text{ A}$。よって

$$V_C = V_{R_2} = 3 \times 2 = 6\text{ V}$$

蓄えられた静電エネルギーは $U = \frac{1}{2} \times 6 \times 6^2 = 108\ \mu\text{J}$。S を開いた直後も $V_C = 6\text{ V}$ が保たれ、高電位側（閉時に $R_2$ の電流の上流側だった極板）から $R_2$ へ放電されるため、**閉時と同じ向き**に

$$I_2 = \frac{6}{3} = 2\text{ A}$$

が流れる。最終的に静電エネルギーはすべて $R_2$ のジュール熱となるため $Q_{\text{J}} = 108\ \mu\text{J}$。`,
    },
  ],
  "EM-13": [
    {
      variantId: "v2",
      question: r`内部抵抗 $r_V = 2.0\text{ k}\Omega$、最大目盛りの電圧 $V_0 = 5.0\text{ V}$ の電圧計がある。この電圧計を使って最大 $V = 25\text{ V}$ まで測定できるようにしたい。追加する抵抗（倍率器）$R_m$ の接続方法と抵抗値として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`直列に $8.0\text{ k}\Omega$`,
          isCorrect: true,
          trapReason: r`電圧計と直列に倍率器 $R_m$ をつなぎ残りの $20\text{ V}$ を分担させる。電流一致 $\frac{5.0}{2.0\text{ k}\Omega} = \frac{20}{R_m}$ より $R_m = 8.0\text{ k}\Omega$。`,
        },
        {
          id: "b",
          text: r`直列に $10\text{ k}\Omega$`,
          isCorrect: false,
          trapReason: r`測定範囲が5倍だから $5r_V$ をつなぐとしている。電圧計自身の分圧 $5.0\text{ V}$ があるため、倍率器が受け持つのは残り $20\text{ V}$（4倍）である。`,
        },
        {
          id: "c",
          text: r`並列に $0.50\text{ k}\Omega$`,
          isCorrect: false,
          trapReason: r`電流計の分流器の式と接続法を電圧計に適用している。並列につないでも電圧計本体に $25\text{ V}$ が直接かかってしまう。`,
        },
        {
          id: "d",
          text: r`直列に $0.50\text{ k}\Omega$`,
          isCorrect: false,
          trapReason: r`倍率器の抵抗値を $r_V / (5 - 1)$ と逆数にして計算している。高い電圧を分担させるには大きい抵抗を直列につなぐ。`,
        },
      ],
      coreExplanation: r`**初手は「電圧計は直列に倍率器をつなぎ、余分な電圧 $V - V_0$ を分担させる（電流一致）」こと。**

最大 $25\text{ V}$ を測るとき、電圧計には $V_0 = 5.0\text{ V}$、直列につないだ倍率器 $R_m$ には残りの $V - V_0 = 20\text{ V}$ がかかる。直列で電流が等しいので、

$$\frac{V_0}{r_V} = \frac{V - V_0}{R_m}$$

$$R_m = \frac{20}{5.0} \times 2.0\text{ k}\Omega = 8.0\text{ k}\Omega$$

一般には $n$ 倍に広げるとき、倍率器は $R_m = (n - 1)r_V$ となる。`,
    },
    {
      variantId: "v3",
      question: r`内部抵抗 $r = 20\ \Omega$、最大目盛りの電流 $I_0 = 5.0\text{ mA}$ の電流計を改造し、最大 $V = 10\text{ V}$ まで測れる電圧計にしたい。追加する抵抗 $R_m$ の接続方法と抵抗値として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`直列に $2000\ \Omega$`,
          isCorrect: false,
          trapReason: r`全体の必要抵抗 $\frac{V}{I_0} = 2000\ \Omega$ をそのまま $R_m$ としている。電流計自身の内部抵抗 $20\ \Omega$ を引く必要がある。`,
        },
        {
          id: "b",
          text: r`直列に $1980\ \Omega$`,
          isCorrect: true,
          trapReason: r`直列抵抗に $10\text{ V}$ をかけてちょうど $5.0\text{ mA}$ 流すため、合計抵抗 $2000\ \Omega$ から内部抵抗 $20\ \Omega$ を引いて $R_m = 1980\ \Omega$。`,
        },
        {
          id: "c",
          text: r`直列に $2020\ \Omega$`,
          isCorrect: false,
          trapReason: r`内部抵抗 $20\ \Omega$ を引くのではなく足してしまっている。`,
        },
        {
          id: "d",
          text: r`並列に $1980\ \Omega$`,
          isCorrect: false,
          trapReason: r`電圧計に改造するには電流計に直列で高抵抗をつなぐ必要がある。並列では端子電圧 $10\text{ V}$ がそのまま電流計に加わる。`,
        },
      ],
      coreExplanation: r`**初手は「$V = 10\text{ V}$ を加えたときに流れる電流がちょうど $I_0 = 5.0\text{ mA}$ になる直列抵抗を立てる」こと。**

電流計と倍率器 $R_m$ を直列につなぎ、オームの法則を適用すると

$$V = (r + R_m)I_0$$

$$10 = (20 + R_m) \times 5.0 \times 10^{-3} \implies 20 + R_m = 2000$$

$$R_m = 1980\ \Omega$$

電流計の最大電圧 $rI_0 = 0.10\text{ V}$ から $100$ 倍（$n = 100$）なので、$(100 - 1) \times 20 = 1980\ \Omega$ とも検算できる。`,
    },
  ],
  "EM-14": [
    {
      variantId: "v2",
      question: r`$xy$ 平面に垂直な2本の無限長直線導線がある。$(0, +a)$ を通る導線1と $(0, -a)$ を通る導線2のどちらにも、紙面手前向き（$+z$ 向き）に同じ大きさ $I$ の電流が流れている。点 $P(a, 0)$ における合成磁場の向きと大きさ $H$ はどれか。`,
      choices: [
        {
          id: "a",
          text: r`$+x$ 向きに $\frac{I}{2\pi a}$`,
          isCorrect: false,
          trapReason: r`各磁場ベクトルの向きを $90^\circ$ ずらして考えている。導線1・2から $P$ へ向かう向きに垂直（反時計回り）に矢印を引くと $x$ 成分が打ち消し合う。`,
        },
        {
          id: "b",
          text: r`$+y$ 向きに $\frac{I}{2\pi a}$`,
          isCorrect: true,
          trapReason: r`距離 $\sqrt{2}a$ で各磁場 $\frac{I}{2\pi\sqrt{2}a}$ が右上・左上 $45^\circ$ を向く。$x$ 成分が相殺し $y$ 成分が足し合わされて $+y$ 向きに $\frac{I}{2\pi a}$。`,
        },
        {
          id: "c",
          text: r`$+y$ 向きに $\frac{I}{\sqrt{2}\pi a}$`,
          isCorrect: false,
          trapReason: r`2つの磁場の大きさ $\frac{I}{2\pi\sqrt{2}a}$ を方向を揃えずにそのまま2倍している。$y$ 成分の $\cos 45^\circ$ が必要である。`,
        },
        {
          id: "d",
          text: r`$H = 0$`,
          isCorrect: false,
          trapReason: r`上下対称から磁場全体が打ち消し合うとしている。消えるのは $x$ 成分だけで、$y$ 成分は強め合う。`,
        },
      ],
      coreExplanation: r`**初手は「距離 $r = \sqrt{2}a$ を求め、右ねじの接線ベクトルを2本描いて成分分解する」こと。**

各磁場の大きさはいずれも $H_1 = H_2 = \frac{I}{2\pi\sqrt{2}a}$。どちらも $+z$ 向きの電流なので、反時計回りに接線を引くと、

- 導線1（$0, +a$）からの磁場：$+x$ と $+y$ の間（$45^\circ$ 右上）
- 導線2（$0, -a$）からの磁場：$-x$ と $+y$ の間（$45^\circ$ 左上）

$x$ 成分は相殺され、$y$ 成分が2倍になるので、向きは **$+y$ 向き** で

$$H = 2 \cdot \frac{I}{2\pi\sqrt{2}a} \cdot \cos 45^\circ = \frac{I}{2\pi a}$$`,
    },
    {
      variantId: "v3",
      question: r`$xy$ 平面上で原点 $O$ を中心とする半径 $a$ の1回巻き円形コイルに、$+z$ 側から見て反時計回りに $I_1 = 6I$ の電流が流れている。さらに $xy$ 平面に垂直で $(2a, 0)$ を通る無限長直線導線に、紙面手前向き（$+z$ 向き）に $I_2 = 16\pi I$ の電流が流れている。原点 $O$ における合成磁場の大きさ $H$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{5I}{a}$`,
          isCorrect: true,
          trapReason: r`円形コイルは $+z$ 向きに $\frac{3I}{a}$、直線導線は $-y$ 向きに $\frac{4I}{a}$ を作る。直交する2ベクトルの合成なので $H = \sqrt{3^2 + 4^2}\,\frac{I}{a} = \frac{5I}{a}$。`,
        },
        {
          id: "b",
          text: r`$\frac{7I}{a}$`,
          isCorrect: false,
          trapReason: r`2つの磁場の大きさ $\frac{3I}{a}$ と $\frac{4I}{a}$ をスカラー和で足している。$+z$ 向きと $-y$ 向きは直交する。`,
        },
        {
          id: "c",
          text: r`$\frac{I}{a}$`,
          isCorrect: false,
          trapReason: r`2つの磁場が逆向きであるとして差を取っている。互いに $90^\circ$ の角度をなすため三平方の定理で合成する。`,
        },
        {
          id: "d",
          text: r`$\frac{\sqrt{73}I}{a}$`,
          isCorrect: false,
          trapReason: r`直線導線と原点 $O$ の距離を $2a$ ではなく $a$ として計算し、$\sqrt{3^2 + 8^2}$ を求めている。`,
        },
      ],
      coreExplanation: r`**初手は「円形コイルと直線導線が作る磁場の向き（空間3次元）を先に確定し、直交成分の三平方で合成する」こと。**

円形コイルが原点 $O$ に作る磁場（右ねじの法則で **$+z$ 向き**）：

$$H_{\text{円}} = \frac{I_1}{2a} = \frac{6I}{2a} = \frac{3I}{a}$$

直線導線（$2a, 0$、$+z$ 向き）が原点 $O$ に作る磁場（反時計回りの接線なので **$-y$ 向き**）：

$$H_{\text{直}} = \frac{I_2}{2\pi (2a)} = \frac{16\pi I}{4\pi a} = \frac{4I}{a}$$

$+z$ 向きと $-y$ 向きは直交するので、合成磁場の大きさは

$$H = \sqrt{\left(\frac{3I}{a}\right)^2 + \left(\frac{4I}{a}\right)^2} = \frac{5I}{a}$$`,
    },
  ],
};

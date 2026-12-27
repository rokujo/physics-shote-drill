import type { Problem } from "@/types/physics";

const r = String.raw;

export const WAVE_PROBLEMS: Problem[] = [
  {
    id: "WA-01",
    field: "wave",
    unit: "波のグラフ",
    difficulty: "kyotsu",
    strategyTitle: r`$y$-$x$ 波形を微小時間ずらして $y$-$t$ を確定する`,
    question: r`時刻 $t = 0$ の $y$-$x$ グラフで、$x = 0$ で $y = 0$、$x = 0.50\text{ m}$ で山（$y = +0.10\text{ m}$）、$x = 1.0\text{ m}$ で $y = 0$、$x = 1.5\text{ m}$ で谷（$y = -0.10\text{ m}$）をとる正弦波が、$x$ 軸の正の向きに周期 $T = 0.40\text{ s}$・波長 $\lambda = 2.0\text{ m}$ で進んでいる。位置 $x = 1.0\text{ m}$ の媒質の動き出しと $y$-$t$ グラフの式として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$y = 0$ から $-y$ 向きに動き出し、$y = -0.10\sin(5\pi t)\text{ [m]}$`,
        isCorrect: false,
        trapReason: r`波形を $-x$ 向きにずらした結果になっている。$+x$ 向きへずらすと $x = 0.50\text{ m}$ の山が近づく。`,
      },
      {
        id: "b",
        text: r`$y = 0$ から $+y$ 向きに動き出し、$y = 0.10\sin(5\pi t)\text{ [m]}$`,
        isCorrect: true,
        trapReason: r`波形を $+x$ 向きに微小量ずらすと $x = 1.0\text{ m}$ は $+y$ 側へ変位し、角振動数は $\omega = \frac{2\pi}{0.40} = 5\pi\text{ rad/s}$。`,
      },
      {
        id: "c",
        text: r`$y = +0.10\text{ m}$ から動き出し、$y = 0.10\cos(5\pi t)\text{ [m]}$`,
        isCorrect: false,
        trapReason: r`$t = 0$ で山 $y = +0.10\text{ m}$ にあるのは $x = 0.50\text{ m}$ の媒質であり、$x = 1.0\text{ m}$ は $y = 0$。`,
      },
      {
        id: "d",
        text: r`$y = 0$ から $+y$ 向きに動き出し、$y = 0.10\sin(\pi t)\text{ [m]}$`,
        isCorrect: false,
        trapReason: r`角振動数 $\omega = \frac{2\pi}{T}$ に周期 $T = 0.40\text{ s}$ ではなく波長 $\lambda = 2.0\text{ m}$ の数値を用いている。`,
      },
    ],
    coreExplanation: r`**初手**：$y$-$x$ 波形を進行方向（$+x$ 向き）へわずかに平行移動し、$x = 1.0\text{ m}$ の点が上下どちらへ動くかを直接読む。

1. $t = 0$ の時点で $x = 1.0\text{ m}$ の左隣（$x = 0.50\text{ m}$ 側）には正の変位（山）がある。
2. 波が $+x$ 向きに進むと、その山が $x = 1.0\text{ m}$ に近づくため、$x = 1.0\text{ m}$ の媒質は $y = 0$ から **$+y$ 向き**に動き出す。
3. 周期 $T = 0.40\text{ s}$ より $\omega = \frac{2\pi}{T} = 5\pi\text{ rad/s}$ となり、$y$-$t$ グラフの式は次で確定する。

$$y = 0.10\sin(5\pi t)\text{ [m]}$$

検算：$t = 0.10\text{ s}\ (= T/4)$ で波は $+0.50\text{ m}$ 進むので山が $x = 1.0\text{ m}$ に到達し、式も $0.10\sin(\pi/2) = +0.10\text{ m}$ を与える。`,
    examTip: r`微小時間ずらし法なら、進行方向が $+x$ でも $-x$ でも1秒で初動の符号を確定できる。必ず $t = T/4$ での山・谷の到達で検算しよう。`,
  },
  {
    id: "WA-02",
    field: "wave",
    unit: "波の式",
    difficulty: "kyotsu",
    strategyTitle: r`$x = 0$ の $y$-$t$ 式を確定し $t \to t \mp x/v$ で置換する`,
    question: r`振幅 $0.15\text{ m}$、周期 $T = 0.50\text{ s}$、波長 $\lambda = 3.0\text{ m}$ の正弦波が $x$ 軸の正の向きに進んでいる。原点 $x = 0$ の媒質が $y(0, t) = 0.15\sin(4\pi t)\text{ [m]}$ で単振動するとき、任意の位置 $x\text{ [m]}$・時刻 $t\text{ [s]}$ の変位 $y\text{ [m]}$ を表す式はどれか。`,
    choices: [
      {
        id: "a",
        text: r`$y = 0.15\sin 2\pi\left(\frac{t}{0.50} + \frac{x}{3.0}\right)$`,
        isCorrect: false,
        trapReason: r`位相が $\frac{t}{T} + \frac{x}{\lambda} = \text{const}$ となるため $dx/dt = -\lambda/T < 0$ となり、$-x$ 向きに進む波を表す。`,
      },
      {
        id: "b",
        text: r`$y = 0.15\sin 2\pi\left(\frac{x}{3.0} - \frac{t}{0.50}\right)$`,
        isCorrect: false,
        trapReason: r`進行方向は $+x$ 向きだが、$x = 0$ を代入すると $y(0, t) = -0.15\sin(4\pi t)$ となり初動が逆向きになる。`,
      },
      {
        id: "c",
        text: r`$y = 0.15\cos 2\pi\left(\frac{t}{0.50} - \frac{x}{3.0}\right)$`,
        isCorrect: false,
        trapReason: r`$x = 0,\ t = 0$ で $y = +0.15\text{ m}$ となり、条件 $y(0, 0) = 0$ を満たさない。`,
      },
      {
        id: "d",
        text: r`$y = 0.15\sin 2\pi\left(\frac{t}{0.50} - \frac{x}{3.0}\right)$`,
        isCorrect: true,
        trapReason: r`$x = 0$ で $y = 0.15\sin(4\pi t)$ を再現し、$t - \frac{x}{v}$ の形より $+x$ 向きに速さ $v = 6.0\text{ m/s}$ で進む。`,
      },
    ],
    coreExplanation: r`**初手**：原点 $x = 0$ の振動式 $y(0, t)$ を基準に、$+x$ 向き進行なら $t$ を $t - \frac{x}{v}$ に置き換える。

1. 位置 $x > 0$ の媒質は、原点より時間 $\frac{x}{v}$ だけ**遅れて**同じ振動をする。
2. 速さは $v = \frac{\lambda}{T} = \frac{3.0}{0.50} = 6.0\text{ m/s}$ なので、$\frac{t - x/v}{T} = \frac{t}{T} - \frac{x}{\lambda}$ と変形できる。

$$y(x, t) = 0.15\sin 2\pi\left(\frac{t}{0.50} - \frac{x}{3.0}\right)$$

**検算**：
- $x = 0,\ t = 0$ で $y = 0$。
- $x = 0$ での時間微分は $\left.\frac{\partial y}{\partial t}\right|_{0,0} = +0.60\pi > 0$（$+y$ 向き初動）。
- $t = 0$ での空間傾きは $\left.\frac{\partial y}{\partial x}\right|_{0,0} = -0.10\pi < 0$（$+x$ 進行と整合）。`,
    examTip: r`波の式の選択肢は ① $x=0, t=0$ の値、② $x=0, t=0$ での $\partial y/\partial t$ の符号、③ 位相一定の式から $dx/dt$ の符号、の3点チェックで確実に絞れる。`,
  },
  {
    id: "WA-03",
    field: "wave",
    unit: "反射と定常波",
    difficulty: "kyotsu",
    strategyTitle: r`境界の奥へ仮想波を進ませ折り返して重ね合わせる`,
    question: r`時刻 $t = 0$ に、底辺が $1.0\text{ m} \le x \le 5.0\text{ m}$、頂点（高さ $y = +0.40\text{ m}$）が $x = 3.0\text{ m}$ にある左右対称の三角形パルス波が、$x$ 軸の正の向きに速さ $v = 2.0\text{ m/s}$ で進んでいる。$x = 6.0\text{ m}$ が固定端のとき、時刻 $t = 1.0\text{ s}$ における位置 $x = 5.5\text{ m}$ の合成波の変位はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$+0.40\text{ m}$`,
        isCorrect: false,
        trapReason: r`折り返した仮想波を上下反転せずそのまま足しており、自由端反射の変位になっている。`,
      },
      {
        id: "b",
        text: r`$+0.30\text{ m}$`,
        isCorrect: false,
        trapReason: r`時刻 $t = 1.0\text{ s}$ の入射波のみを読み取っており、固定端からの反射波との重ね合わせが抜けている。`,
      },
      {
        id: "c",
        text: r`$+0.20\text{ m}$`,
        isCorrect: true,
        trapReason: r`入射波 $+0.30\text{ m}$ と、鏡像点 $x = 6.5\text{ m}$ の仮想波 $+0.10\text{ m}$ を反転した反射波 $-0.10\text{ m}$ の和で $+0.20\text{ m}$。`,
      },
      {
        id: "d",
        text: r`$-0.10\text{ m}$`,
        isCorrect: false,
        trapReason: r`固定端からの反射波のみの値であり、入射波との重ね合わせが抜けている。`,
      },
    ],
    coreExplanation: r`**初手**：固定端 $x = 6.0\text{ m}$ を越えた奥の領域に仮想の透過波を描き、上下反転して折り返した反射波を入射波に足す。

1. $t = 1.0\text{ s}$ の間に波は $v t = 2.0\text{ m}$ 右へ進む。仮想透過波は底辺 $[3.0,\ 7.0]$、頂点 $+0.40\text{ m}$ が $x = 5.0\text{ m}$ に来る。
2. 右斜面の傾きは $-\frac{0.40}{2.0} = -0.20\text{ m/m}$ なので、$x = 5.5\text{ m}$ での入射波は次の通り。
   $$y_{\text{in}}(5.5) = 0.40 - 0.20(5.5 - 5.0) = +0.30\text{ m}$$
3. $x = 5.5\text{ m}$ の $x = 6.0\text{ m}$ に対する鏡像点は $x_{\text{virt}} = 6.5\text{ m}$。仮想波の変位は $y_{\text{virt}}(6.5) = 0.40 - 0.20(6.5 - 5.0) = +0.10\text{ m}$。
4. 固定端では上下反転するため $y_{\text{ref}}(5.5) = -0.10\text{ m}$。重ね合わせの原理より次を得る。

$$y(5.5) = +0.30 + (-0.10) = +0.20\text{ m}$$`,
    examTip: r`固定端では境界の変位が常に $0$（$y_{\text{in}} + y_{\text{ref}} = 0$）、自由端では上下反転せず同符号で折り返す。鏡像点 $2x_{\text{壁}} - x$ を使えばグラフなしでも正確に計算できる。`,
  },
  {
    id: "WA-04",
    field: "wave",
    unit: "音波",
    difficulty: "kyotsu",
    strategyTitle: r`隣接する共鳴長の差 $\Delta L = \lambda/2$ で開口端補正を消す`,
    question: r`片端が水面で閉じた気柱におんさを近づけて共鳴を調べたところ、水面を下げていくと管長 $L_1 = 0.16\text{ m}$ で1回目、$L_2 = 0.50\text{ m}$ で2回目の共鳴が起きた。音速を $V = 340\text{ m/s}$ とするとき、おんさの振動数 $f$ と開口端補正 $\Delta x$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$f = 500\text{ Hz}$、$\Delta x = 1.0\text{ cm}$`,
        isCorrect: true,
        trapReason: r`$\Delta L = L_2 - L_1 = 0.34\text{ m} = \frac{\lambda}{2}$ より $\lambda = 0.68\text{ m}$、$f = 500\text{ Hz}$、$\Delta x = \frac{\lambda}{4} - L_1 = 1.0\text{ cm}$。`,
      },
      {
        id: "b",
        text: r`$f = 531\text{ Hz}$、$\Delta x = 0\text{ cm}$`,
        isCorrect: false,
        trapReason: r`開口端補正を $0$ とみなして $L_1 = \frac{\lambda}{4}$ から $\lambda = 0.64\text{ m}$ を出しており、$L_2 = 0.50\text{ m}$ と矛盾する。`,
      },
      {
        id: "c",
        text: r`$f = 1000\text{ Hz}$、$\Delta x = 1.0\text{ cm}$`,
        isCorrect: false,
        trapReason: r`隣接する共鳴位置の差（節と節の間隔）は $\lambda$ ではなく $\frac{\lambda}{2}$ である。この $\lambda = 0.34\text{ m}$ では $\Delta x = 1.0\text{ cm}$ とも整合しない。`,
      },
      {
        id: "d",
        text: r`$f = 500\text{ Hz}$、$\Delta x = 2.0\text{ cm}$`,
        isCorrect: false,
        trapReason: r`1回目の共鳴条件 $L_1 + \Delta x = \frac{\lambda}{4} = 0.17\text{ m}$ から $\Delta x = 0.01\text{ m}$ となる。補正値を2倍している。`,
      },
    ],
    coreExplanation: r`**初手**：1回目の共鳴長 $L_1$ から直接 $\lambda$ を出さず、まず隣接共鳴長の差 $\Delta L = L_2 - L_1 = \frac{\lambda}{2}$ で開口端補正 $\Delta x$ を消去する。

1. 閉管の共鳴条件は $L_1 + \Delta x = \frac{\lambda}{4}$、$L_2 + \Delta x = \frac{3\lambda}{4}$。
2. 辺々引くと $\Delta x$ が消え、波長が確定する。
   $$\frac{\lambda}{2} = L_2 - L_1 = 0.50 - 0.16 = 0.34\text{ m} \implies \lambda = 0.68\text{ m}$$
3. 振動数と開口端補正は次の通り求まる。
   $$f = \frac{V}{\lambda} = \frac{340}{0.68} = 500\text{ Hz}$$
   $$\Delta x = \frac{\lambda}{4} - L_1 = 0.17 - 0.16 = 0.01\text{ m} = 1.0\text{ cm}$$

検算：$L_2 + \Delta x = 0.50 + 0.01 = 0.51\text{ m} = \frac{3\lambda}{4}$。`,
    examTip: r`気柱共鳴の数値問題で $L_1$ と $L_2$ が与えられたら、開管でも閉管でも初手は必ず $L_2 - L_1 = \lambda/2$。開口端補正の計算ミスを構造的に防げる。`,
  },
  {
    id: "WA-05",
    field: "wave",
    unit: "音波",
    difficulty: "kyotsu",
    strategyTitle: r`うなりから2候補を並べ張力・質量の増減方向で絞る`,
    question: r`振動数 $440\text{ Hz}$ の基準おんさとバイオリンの弦を同時に鳴らすと、1秒間に $4$ 回のうなりが聞こえた。次に弦の張力をわずかに強くして再び同時に鳴らしたところ、うなりは1秒間に $2$ 回に減った。張力を強める前の弦の振動数はいくらか。`,
    choices: [
      {
        id: "a",
        text: r`$444\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`張力を強くすると弦の振動数は上昇するため、$444\text{ Hz}$ なら $440\text{ Hz}$ から遠ざかりうなりが $4$ 回より増える。`,
      },
      {
        id: "b",
        text: r`$438\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`これは張力を強くした後の振動数（$440 - 2$）であり、変更前の振動数ではない。`,
      },
      {
        id: "c",
        text: r`$436\text{ Hz}$`,
        isCorrect: true,
        trapReason: r`2候補 $436\text{ Hz},\ 444\text{ Hz}$ のうち、張力増大による振動数上昇で $440\text{ Hz}$ に近づくのは $436\text{ Hz}$ のみ。`,
      },
      {
        id: "d",
        text: r`$442\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`張力を強くした後に $440\text{ Hz}$ と $2\text{ Hz}$ のうなりを作る上側候補であり、変更前の振動数ではない。`,
      },
    ],
    coreExplanation: r`**初手**：うなりの公式 $f_{\text{b}} = |f_1 - f_2|$ から先に2候補を書き出し、物理量の変化方向（増減）で1つに絞る。

1. 変更前のうなりが $4\text{ Hz}$ より、弦の振動数候補は次の2つ。
   $$f = 440 \pm 4 = 436\text{ Hz}\ \text{または}\ 444\text{ Hz}$$
2. 弦の基本振動数は $f = \frac{1}{2l}\sqrt{\frac{S}{\rho}}$ なので、張力 $S$ を強めると **$f$ は増加する**。
3. うなりが $4\text{ Hz} \to 2\text{ Hz}$ と減少した（$440\text{ Hz}$ に近づいた）のは、上昇して $440\text{ Hz}$ に接近できる **$436\text{ Hz}$** だけである。`,
    examTip: r`「張力を強める→ $f$ 増」「弦を長くする→ $f$ 減」「おんさにテープを貼る→質量増で $f$ 減」の3パターンを、2候補の絞り込みとセットで反射的に使えるようにする。`,
  },
  {
    id: "WA-06",
    field: "wave",
    unit: "ドップラー効果",
    difficulty: "kyotsu",
    strategyTitle: r`動く反射板は「受信→再放射」の2段階で処理する`,
    question: r`振動数 $f_0 = 680\text{ Hz}$ の静止音源から出た音波（音速 $V = 340\text{ m/s}$）が、音源に向かって速さ $u = 20\text{ m/s}$ で近づく反射板で反射され、音源の位置にいる静止観測者に届いた。反射板が受け取る振動数 $f'$ と、観測者が聞く反射音の振動数 $f''$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$f' = 720\text{ Hz}$、$f'' = 760\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`分子に $2u$ を足す式 $\frac{V+2u}{V}f_0$ を用いているが、反射板は再放射時に動く音源となるため分母が $V - u$ になる。`,
      },
      {
        id: "b",
        text: r`$f' = 720\text{ Hz}$、$f'' = 765\text{ Hz}$`,
        isCorrect: true,
        trapReason: r`① $f' = \frac{340+20}{340} \times 680 = 720\text{ Hz}$、② $f'' = \frac{340}{340-20} \times 720 = 765\text{ Hz}$ の2段階処理が厳密解。`,
      },
      {
        id: "c",
        text: r`$f' = 680\text{ Hz}$、$f'' = 722.5\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`反射板が音源へ近づく際に受ける1段階目のドップラー効果（$f'$ の変化）が反映されていない。`,
      },
      {
        id: "d",
        text: r`$f' = 720\text{ Hz}$、$f'' = 720\text{ Hz}$`,
        isCorrect: false,
        trapReason: r`動く反射板が反射音を再放射する2段階目のドップラー効果（動く音源としての効果）が抜けている。`,
      },
    ],
    coreExplanation: r`**初手**：動く反射板を一括の公式で処理せず、①動く観測者として受信する振動数 $f'$、②動く音源として再放射する振動数 $f''$ の2段階に分ける。

1. **1段階目（反射板＝近づく観測者）**：
   $$f' = \frac{V + u}{V}f_0 = \frac{340 + 20}{340} \times 680 = 720\text{ Hz}$$
2. **2段階目（反射板＝近づく音源、振動数 $f'$）**：
   $$f'' = \frac{V}{V - u}f' = \frac{340}{340 - 20} \times 720 = \frac{17}{16} \times 720 = 765\text{ Hz}$$

合体式 $f'' = \frac{V+u}{V-u}f_0$ は $\frac{V+2u}{V}f_0$ や $\frac{V}{V-2u}f_0$ のいずれとも異なる厳密式である。`,
    examTip: r`反射板の鏡像が速さ $2u$ で近づくと捉えて $\frac{V}{V-2u}f_0$ や $\frac{V+2u}{V}f_0$ とすると誤りになる。必ず2段階に分けて立式すること。`,
  },
  {
    id: "WA-07",
    field: "wave",
    unit: "ドップラー効果",
    difficulty: "niji",
    strategyTitle: r`音線方向への速度射影と風速 $V \to V \pm w$ を同時に適用する`,
    question: r`振動数 $f_0$ の音を出す音源 $\text{S}$ が、静止観測者 $\text{O}$ を結ぶ音線（$\text{S} \to \text{O}$ の向き）と角度 $\theta$ をなしながら、$\text{O}$ に近づく向きに速さ $v_s$ で進んでいる。同時に、$\text{S}$ から $\text{O}$ へ向かう音線に沿って速さ $w$ の風が吹いている（無風時の音速を $V$ とし、$v_s < V + w$）。この瞬間に $\text{S}$ が発した音を $\text{O}$ が聞くときの振動数 $f$ はどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\frac{V + w}{V + w - v_s}f_0$`,
        isCorrect: false,
        trapReason: r`音源の速度をそのまま分母へ入れており、音線方向の速度成分 $v_s\cos\theta$ への射影が反映されていない。`,
      },
      {
        id: "b",
        text: r`$\frac{V}{V + w - v_s\cos\theta}f_0$`,
        isCorrect: false,
        trapReason: r`風速による音速の置き換え $V \to V + w$ を分母だけに適用しており、分子にも $V + w$ が必要である。`,
      },
      {
        id: "c",
        text: r`$\frac{V - w}{V - w - v_s\cos\theta}f_0$`,
        isCorrect: false,
        trapReason: r`風が音の進行向き（$\text{S} \to \text{O}$）と一致している場合、対地音速は $V - w$ ではなく $V + w$ に増える。`,
      },
      {
        id: "d",
        text: r`$\frac{V + w}{V + w - v_s\cos\theta}f_0$`,
        isCorrect: true,
        trapReason: r`対地音速を $V + w$ に置換し、音源速度の音線方向成分 $v_s\cos\theta$ を近づく符号（分母で引く）で入れる。`,
      },
    ],
    coreExplanation: r`**初手**：ドップラー効果に効くのは音線方向の速度成分だけである。まず $V \to V + w$ とし、音源速度を音線へ射影する。

1. 風は音の伝播向き（$\text{S} \to \text{O}$）と同じ向きに速さ $w$ で吹くため、$\text{S}$ から $\text{O}$ へ向かう音の対地速さは $V + w$ になる。
2. $\text{S}$ の速度のうち $\text{O}$ へ向かう成分は $v_s\cos\theta$。
3. 分子・分母の両方の $V$ を $V + w$ に置換して次式を得る。

$$f = \frac{V + w}{(V + w) - v_s\cos\theta}f_0$$

検算：媒質（風）に乗った座標系では音速 $V$、観測者は $\text{S}$ へ近づく向きに速さ $w$、音源は $\text{O}$ へ近づく向きに速さ $v_s\cos\theta - w$ となり、同じく $\frac{V + w}{V - (v_s\cos\theta - w)}f_0$ を得る。`,
    examTip: r`風が吹くときは「音の進行向きと同じなら $+w$、逆なら $-w$」を分子・分母の両方に適用し、その後で媒質静止系から検算すると符号ミスがゼロになる。`,
  },
  {
    id: "WA-08",
    field: "wave",
    unit: "波の干渉",
    difficulty: "kyotsu",
    strategyTitle: r`条件式に $|r_1 - r_2| < d$（線分端除外）を課して整数を数える`,
    question: r`距離 $d = 6.0\text{ m}$ 離れた2つの波源 $\text{S}_1,\ \text{S}_2$ が、同じ位相・同じ振動数で波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。線分 $\text{S}_1\text{S}_2$ 上で、両端 $\text{S}_1,\ \text{S}_2$ を除く区間にできる腹（強め合う点）の個数と節（弱め合う点）の個数の組合せはどれか。`,
    choices: [
      {
        id: "a",
        text: r`腹 $5$ 個、節 $6$ 個`,
        isCorrect: true,
        trapReason: r`$|r_1 - r_2| < 6.0\text{ m}$ を満たすのは腹 $r_1 - r_2 = 0, \pm 2, \pm 4\text{ m}$ の5個、節 $\pm 1, \pm 3, \pm 5\text{ m}$ の6個。`,
      },
      {
        id: "b",
        text: r`腹 $7$ 個、節 $6$ 個`,
        isCorrect: false,
        trapReason: r`$|r_1 - r_2| = 6.0\text{ m} = d$ を満たす波源 $\text{S}_1,\ \text{S}_2$ の2点（端点）まで腹に含めている。`,
      },
      {
        id: "c",
        text: r`腹 $5$ 個、節 $4$ 個`,
        isCorrect: false,
        trapReason: r`節の条件 $|r_1 - r_2| = 2.5\lambda = 5.0\text{ m} < 6.0\text{ m}$ の2点（$x = 0.5\text{ m},\ 5.5\text{ m}$）が抜けている。`,
      },
      {
        id: "d",
        text: r`腹 $3$ 個、節 $3$ 個`,
        isCorrect: false,
        trapReason: r`$|r_1 - r_2|$ の正側（$m \ge 0$）のみを数えており、$r_1 < r_2$ 側の対称な点が抜けている。`,
      },
    ],
    coreExplanation: r`**初手**：線分 $\text{S}_1\text{S}_2$ 上（両端を除く）では $0 \le |r_1 - r_2| < d$ が成り立つことを先に不等式で書く。

$\text{S}_1$ を原点、$\text{S}_2$ を $x = 6.0\text{ m}$ に置くと、$0 < x < 6.0$ で $r_1 - r_2 = 2x - 6.0$ は $-6.0 < r_1 - r_2 < 6.0$ を動く。

1. **腹（同位相）**：$r_1 - r_2 = m\lambda = 2.0m$
   $$-6.0 < 2.0m < 6.0 \implies m = -2,\ -1,\ 0,\ 1,\ 2 \quad (\mathbf{5}\text{ 個})$$
   （座標は $x = 1, 2, 3, 4, 5\text{ m}$。$m = \pm 3$ は端点 $\text{S}_1,\ \text{S}_2$ に当たるため除外。）
2. **節（同位相）**：$r_1 - r_2 = \left(m + \frac{1}{2}\right)\lambda = 2m + 1$
   $$-6.0 < 2m + 1 < 6.0 \implies m = -3,\ -2,\ -1,\ 0,\ 1,\ 2 \quad (\mathbf{6}\text{ 個})$$
   （座標は $x = 0.5, 1.5, 2.5, 3.5, 4.5, 5.5\text{ m}$。）`,
    examTip: r`$d$ がその条件の経路差にちょうど一致するときは、不等号が $<$ か $\le$ かで答えが2個ズレる。「波源の間（端を除く）」なら $< d$、「十分大きい円周上」なら延長線上の $\pm d$ も含めて $\le d$ と切り分ける。`,
  },
  {
    id: "WA-09",
    field: "wave",
    unit: "光の屈折",
    difficulty: "kyotsu",
    strategyTitle: r`屈折率の大→小を確認し $\sin\theta_c = n_2/n_1$ で判定する`,
    question: r`屈折率 $n_1 = \frac{3}{2}$ のガラスから屈折率 $n_2 = \frac{4}{3}$ の水へ光を入射させる。臨界角 $\theta_c$ の正弦 $\sin\theta_c$ の値と、入射角 $\theta_1 = 60^\circ$ のときに境界面で全反射が起こるかどうかの判定として正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\sin\theta_c = \frac{8}{9}$、全反射する`,
        isCorrect: false,
        trapReason: r`$\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0.866$ は $\frac{8}{9} \approx 0.889$ より小さく、臨界角に達していない。`,
      },
      {
        id: "b",
        text: r`$\sin\theta_c = \frac{9}{8}$、全反射しない`,
        isCorrect: false,
        trapReason: r`臨界角は $\sin\theta_c = \frac{n_2}{n_1} \le 1$ となるように屈折率の小さい側を分子に置く。$\frac{9}{8} > 1$ は存在しない。`,
      },
      {
        id: "c",
        text: r`$\sin\theta_c = \frac{8}{9}$、全反射しない`,
        isCorrect: true,
        trapReason: r`$n_1 > n_2$ より全反射可能で $\sin\theta_c = \frac{4/3}{3/2} = \frac{8}{9}$。2乗比較で $\frac{3}{4} < \frac{64}{81}$ のため $\theta_1 < \theta_c$。`,
      },
      {
        id: "d",
        text: r`$\sin\theta_c = \frac{2}{3}$、全反射する`,
        isCorrect: false,
        trapReason: r`水ではなく空気（$n_2 = 1$）へ出るときの臨界角 $\frac{1}{n_1} = \frac{2}{3}$ を計算している。`,
      },
    ],
    coreExplanation: r`**初手**：まず「屈折率の大→小か？」を確認し、スネルの法則 $n_1\sin\theta_c = n_2\sin 90^\circ$ から臨界角を出す。

1. $n_1 = \frac{3}{2} > n_2 = \frac{4}{3}$ なので全反射が起こりうる。
2. 臨界角の正弦は次式で求まる。
   $$\sin\theta_c = \frac{n_2}{n_1} = \frac{4/3}{3/2} = \frac{8}{9}$$
3. $\sin 60^\circ = \frac{\sqrt{3}}{2}$ と $\frac{8}{9}$ を **2乗して厳密比較**する。
   $$\sin^2 60^\circ = \frac{3}{4} = \frac{243}{324} < \frac{256}{324} = \frac{64}{81} = \sin^2\theta_c$$
4. したがって $\theta_1 = 60^\circ < \theta_c$ であり、光は全反射せず水の中へ屈折して進む。`,
    examTip: r`ルートと分数の大小比較は小数概算に頼らず2乗して通分すれば100%確実。また必ず「$\sin\theta_c \le 1$ になっているか」を検算しよう。`,
  },
  {
    id: "WA-10",
    field: "wave",
    unit: "光の干渉",
    difficulty: "kyotsu",
    strategyTitle: r`薄膜挿入による光学距離増 $(n-1)t$ で中央明線の移動を読む`,
    question: r`空気中で行うヤングの実験に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を当てて干渉縞をスクリーンに映した。ここで、上側のスリット $\text{S}_1$ の直前に厚さ $t = 2.4 \times 10^{-6}\text{ m}$、屈折率 $n = 1.5$ の透明薄膜を差し込んだ。中央明線（$m = 0$）はどの向きに、元の明線間隔の何倍だけ移動するか。`,
    choices: [
      {
        id: "a",
        text: r`下向き（$\text{S}_2$ 側）に明線間隔の $2$ 倍移動する`,
        isCorrect: false,
        trapReason: r`$\text{S}_1$ 側の光路長が $(n - 1)t$ だけ伸びた分を幾何距離 $r_1$ で縮めて相殺するため、中央明線は $\text{S}_1$ 側（上向き）へ移動する。`,
      },
      {
        id: "b",
        text: r`上向き（$\text{S}_1$ 側）に明線間隔の $2$ 倍移動する`,
        isCorrect: true,
        trapReason: r`光学距離の増加量は $(n - 1)t = 0.5 \times 2.4 \times 10^{-6} = 1.2 \times 10^{-6}\text{ m} = 2\lambda$ なので、$\text{S}_1$ 側へ明線間隔の2倍移動する。`,
      },
      {
        id: "c",
        text: r`上向き（$\text{S}_1$ 側）に明線間隔の $6$ 倍移動する`,
        isCorrect: false,
        trapReason: r`差し込んだ薄膜分の空気（距離 $t$）が置き換わった分を引かず、$nt$ を光学距離の増加量にしている。`,
      },
      {
        id: "d",
        text: r`下向き（$\text{S}_2$ 側）に明線間隔の $4$ 倍移動する`,
        isCorrect: false,
        trapReason: r`屈折率を含まない厚さ $t = 4\lambda$ をそのまま光路差とし、移動向きも反対になっている。`,
      },
    ],
    coreExplanation: r`**初手**：薄膜を差し込んだ経路では、空気 $t$ を薄膜 $nt$ に置き換えたことになるため、光学距離が **$(n - 1)t$** だけ増加する。

1. $\text{S}_1$ 側の光路長は $L_1 = r_1 - t + nt = r_1 + (n - 1)t$、$\text{S}_2$ 側は $L_2 = r_2$。
2. 中央明線（光路差 $L_2 - L_1 = 0$）は次を満たす位置へ移る。
   $$r_2 - r_1 = (n - 1)t > 0$$
3. $r_1 < r_2$ となるのは $\text{S}_1$ に近い点なので、中央明線は **上向き（$\text{S}_1$ 側）**へ移動する。
4. 移動した縞の本数は、増加分を波長で割れば求まる。
   $$N = \frac{(n - 1)t}{\lambda} = \frac{(1.5 - 1) \times 2.4 \times 10^{-6}}{6.0 \times 10^{-7}} = 2$$`,
    examTip: r`「膜の屈折率が周囲より大きければ、縞は薄膜を入れた側へ動く」と物理的意味（遅れた光を追いかけるには近い点へ行けばよい）で覚えておけば向きを間違えない。`,
  },
  {
    id: "WA-11",
    field: "wave",
    unit: "光の干渉",
    difficulty: "kyotsu",
    strategyTitle: r`回折格子は $|\sin\theta| < 1$（有限スクリーン）で最大次数を判定する`,
    question: r`格子定数 $d = 2.0 \times 10^{-6}\text{ m}$ の回折格子に、波長 $\lambda = 5.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射し、格子と平行な有限距離の十分に広い平板スクリーンに明点を映す。スクリーン上で観測できる明点は $0$ 次を含めて合計何本か。`,
    choices: [
      {
        id: "a",
        text: r`$7$ 本（$m = 0,\ \pm 1,\ \pm 2,\ \pm 3$）`,
        isCorrect: true,
        trapReason: r`平板スクリーンへ届く条件は $|\sin\theta| = \frac{|m|}{4} < 1$ なので $|m| \le 3$。$m = \pm 4$ は $\theta = \pm 90^\circ$ でスクリーンに到達しない。`,
      },
      {
        id: "b",
        text: r`$9$ 本（$m = 0,\ \pm 1,\ \pm 2,\ \pm 3,\ \pm 4$）`,
        isCorrect: false,
        trapReason: r`$m = \pm 4$ では $\sin\theta = \pm 1$（$\theta = \pm 90^\circ$）となり回折光が格子面に平行に進むため、平板スクリーンと交わらない。`,
      },
      {
        id: "c",
        text: r`$4$ 本（$m = 0,\ 1,\ 2,\ 3$）`,
        isCorrect: false,
        trapReason: r`中央の $0$ 次から片側（$m \ge 0$）だけを数えており、反対側（$m < 0$）の明点が抜けている。`,
      },
      {
        id: "d",
        text: r`$3$ 本（$m = 1,\ 2,\ 3$）`,
        isCorrect: false,
        trapReason: r`正の次数 $m \ge 1$ のみで、$0$ 次と負の次数が含まれていない。`,
      },
    ],
    coreExplanation: r`**初手**：回折格子の明線条件 $d\sin\theta = m\lambda$ に、平板スクリーン上へ到達する厳密条件 **$|\sin\theta| < 1$** を課す。

1. 数値を代入すると $\sin\theta$ は次式になる。
   $$\sin\theta = \frac{m\lambda}{d} = \frac{m \times 5.0 \times 10^{-7}}{2.0 \times 10^{-6}} = \frac{m}{4}$$
2. $m = \pm 4$ では $\sin\theta = \pm 1$（$\theta = \pm 90^\circ$）となり、光はスクリーンと平行に進むため無限遠以外では当たらない。
3. よって $|\sin\theta| < 1 \iff |m| < 4$ より、観測できる次数は $m = -3, -2, -1, 0, 1, 2, 3$ の **合計 $7$ 本**。`,
    examTip: r`最大次数の問題で $d/\lambda$ がちょうど整数になったら要注意。有限距離の平板スクリーンでは $\theta = \pm 90^\circ$ の端の2本を必ず除く（$|\sin\theta| < 1$）。`,
  },
  {
    id: "WA-12",
    field: "wave",
    unit: "光の干渉",
    difficulty: "kyotsu",
    strategyTitle: r`上下2境界面で「小→大」反射の位相 $\pi$ ずれを数える`,
    question: r`空気中（屈折率 $n_1 = 1.0$）に浮かぶ屈折率 $n_2 = 1.4$、厚さ $d$ のシャボン膜に、波長 $\lambda = 560\text{ nm}$ の単色光をほぼ垂直に当てて反射光を観察する。上下2境界面での位相ずれ回数、強め合いの条件式、および反射光が強め合う最小の膜厚 $d$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`位相ずれ $0$ 回、$2n_2 d = m\lambda$、$d = 200\text{ nm}$`,
        isCorrect: false,
        trapReason: r`上面の反射（空気 $1.0 \to$ 膜 $1.4$）は屈折率が小→大のため位相が $\pi$ ずれる。合計は $0$ 回ではなく $1$ 回。`,
      },
      {
        id: "b",
        text: r`位相ずれ $2$ 回、$2n_2 d = m\lambda$、$d = 200\text{ nm}$`,
        isCorrect: false,
        trapReason: r`下面の反射（膜 $1.4 \to$ 空気 $1.0$）は大→小の反射であり、位相ずれは生じない。`,
      },
      {
        id: "c",
        text: r`位相ずれ $1$ 回、$2d = \left(m + \frac{1}{2}\right)\lambda$、$d = 140\text{ nm}$`,
        isCorrect: false,
        trapReason: r`条件式に膜の屈折率 $n_2 = 1.4$ が抜けており、幾何経路 $2d = \frac{\lambda}{2}$ から $140\text{ nm}$ と計算している。`,
      },
      {
        id: "d",
        text: r`位相ずれ $1$ 回、$2n_2 d = \left(m + \frac{1}{2}\right)\lambda$、$d = 100\text{ nm}$`,
        isCorrect: true,
        trapReason: r`上面のみ小→大で位相 $\pi$ ずれ（合計1回）。強め合いは $2(1.4)d = \frac{560}{2}$ より最小 $d = 100\text{ nm}$。`,
      },
    ],
    coreExplanation: r`**初手**：暗記で決めず、上下2つの反射面ごとに屈折率の大小（小→大なら位相 $\pi$ ずれ）を数えてから条件式を立てる。

1. **上面反射**（$1.0 \to 1.4$、小→大）：位相 $\pi$ ずれ（あり）
2. **下面反射**（$1.4 \to 1.0$、大→小）：位相ずれ $0$（なし）
3. 合計 **$1$ 回**（奇数回）ずれるため、強め合い条件は半整数波長になる（$m = 0, 1, 2, \dots$）。
   $$2n_2 d = \left(m + \frac{1}{2}\right)\lambda$$
4. 最小の厚さ（$m = 0$）を求める。
   $$2 \times 1.4 \times d = \frac{560}{2} = 280\text{ nm} \implies d = 100\text{ nm}$$`,
    examTip: r`空気・膜・ガラスのように屈折率の並びが変わると位相ずれ回数が $1$ 回と $2$ 回で入れ替わる。毎回必ず2つの矢印（$n_1 \to n_2$ と $n_2 \to n_3$）を書く癖をつけよう。`,
  },
  {
    id: "WA-13",
    field: "wave",
    unit: "光の干渉",
    difficulty: "niji",
    strategyTitle: r`ニュートンリングは三平方近似 $d \approx r^2/(2R)$ と上下2面の位相ずれ回数を組む`,
    question: r`空気中で、曲率半径 $R = 4.0\text{ m}$ の平凸レンズ（ガラス屈折率 $n = 1.5$）の曲面を平面ガラス板（屈折率 $n = 1.5$）の上に載せ、上から波長 $\lambda = 5.0 \times 10^{-7}\text{ m}$ の単色光を垂直に当てて反射光を観察する。中心の明暗と、中心の点（$m = 0$）を除いて内側から数えて $2$ 番目の暗環（$m = 2$）の半径 $r_2$ の組合せはどれか。`,
    choices: [
      {
        id: "a",
        text: r`中心は暗く、$r_2 = \sqrt{2}\text{ mm}$（約 $1.4\text{ mm}$）`,
        isCorrect: false,
        trapReason: r`幾何近似を $d \approx \frac{r^2}{R}$ としており、$r^2 + (R - d)^2 = R^2$ の展開係数 $2$ が抜けている。`,
      },
      {
        id: "b",
        text: r`中心は明るく、$r_2 = \sqrt{3}\text{ mm}$（約 $1.7\text{ mm}$）`,
        isCorrect: false,
        trapReason: r`空気層下面（$1.0 \to 1.5$）の位相 $\pi$ ずれが反映されておらず、中心が明るいとして条件が反転している。`,
      },
      {
        id: "c",
        text: r`中心は暗く、$r_2 = 1.0\text{ mm}$`,
        isCorrect: false,
        trapReason: r`これは $2d = \frac{\lambda}{2}$ を満たす最内側の明環（$m = 0$）の半径であり、2番目の暗環ではない。`,
      },
      {
        id: "d",
        text: r`中心は暗く、$r_2 = 2.0\text{ mm}$`,
        isCorrect: true,
        trapReason: r`下面のみ小→大で1回位相ずれ（中心は暗）。$2d \approx \frac{r^2}{R} = 2\lambda$ より $r_2 = \sqrt{2R\lambda} = 2.0\text{ mm}$。`,
      },
    ],
    coreExplanation: r`**初手**：三平方の定理から $d \approx \frac{r^2}{2R}$ を導き、空気層の上下反射の位相ずれ回数を確定する。

1. **反射位相ずれ**：空気層上面（$1.5 \to 1.0$）は $0$、下面（$1.0 \to 1.5$）は $\pi$。合計1回ずれるので、$d = 0$ の**中心は暗い**。
2. **幾何近似**：$d \ll R$ より次式が成り立つ。
   $$r^2 + (R - d)^2 = R^2 \implies r^2 = 2Rd - d^2 \approx 2Rd \implies 2d \approx \frac{r^2}{R}$$
3. **暗環条件**：$2d = m\lambda$（$m = 0, 1, 2, \dots$）に $m = 2$ を代入する。
   $$r_2 = \sqrt{2R\lambda} = \sqrt{2 \times 4.0 \times 5.0 \times 10^{-7}} = \sqrt{4.0 \times 10^{-6}} = 2.0 \times 10^{-3}\text{ m} = 2.0\text{ mm}$$`,
    examTip: r`ニュートンリングの「2倍のあり・なし」は毎回 $r^2 + (R-d)^2 = R^2$ を1行書いて導けば絶対に迷わない。$2d$ がそのまま $\frac{r^2}{R}$ になるのも確認しやすい。`,
  },
  {
    id: "WA-14",
    field: "wave",
    unit: "レンズ",
    difficulty: "kyotsu",
    strategyTitle: r`符号を固定し（凹レンズは $f < 0$、虚像は $b < 0$）、組合せは $a_2 = d - b_1$ で引き継ぐ`,
    question: r`焦点距離の大きさ $20\text{ cm}$ の凹レンズの前方 $a = 30\text{ cm}$ の位置に物体を置いた。レンズの公式 $\frac{1}{a} + \frac{1}{b} = \frac{1}{f}$ の標準符号ルール（凹レンズは $f < 0$、レンズ後方の実像は $b > 0$、前方の虚像は $b < 0$）を用いて求めた像の位置・種類・倍率の組合せはどれか。`,
    choices: [
      {
        id: "a",
        text: r`レンズの後方 $60\text{ cm}$ に倒立実像（倍率 $2.0$）`,
        isCorrect: false,
        trapReason: r`凹レンズの焦点距離を $f = +20\text{ cm}$（凸レンズ）として代入している。`,
      },
      {
        id: "b",
        text: r`レンズの前方 $60\text{ cm}$ に正立虚像（倍率 $2.0$）`,
        isCorrect: false,
        trapReason: r`$\frac{1}{b} = \frac{1}{20} - \frac{1}{30} = \frac{1}{60}$ のように $f$ の符号を反転したうえで前方の虚像としている。`,
      },
      {
        id: "c",
        text: r`レンズの前方 $12\text{ cm}$ に正立虚像（倍率 $0.40$）`,
        isCorrect: true,
        trapReason: r`$\frac{1}{30} + \frac{1}{b} = -\frac{1}{20}$ より $b = -12\text{ cm}$。$b < 0$ は前方虚像、倍率 $|b/a| = \frac{12}{30} = 0.40$。`,
      },
      {
        id: "d",
        text: r`レンズの後方 $12\text{ cm}$ に倒立実像（倍率 $0.40$）`,
        isCorrect: false,
        trapReason: r`$b = -12\text{ cm}$ の大きさは合っているが、負の符号が前方虚像であることを逆にとらえている。`,
      },
    ],
    coreExplanation: r`**初手**：計算前に「凹レンズなので $f = -20\text{ cm}$」と符号付きで書き下す。

1. レンズの公式へ符号付きのまま代入する。
   $$\frac{1}{30} + \frac{1}{b} = \frac{1}{-20} \implies \frac{1}{b} = -\frac{3 + 2}{60} = -\frac{1}{12} \implies b = -12\text{ cm}$$
2. $b < 0$ より像は**レンズの前方（物体と同じ側）$12\text{ cm}$ にできる正立虚像**。
3. 倍率は次式で確定する。
   $$m = \left|\frac{b}{a}\right| = \frac{12}{30} = 0.40$$`,
    examTip: r`凹レンズに実物（$a > 0$）を置いたときの像は「前方・焦点より内側・縮小正立虚像」なので、$|b| < |f|$（ここでは $12 < 20$）で定性チェックできる。2枚の組合せレンズでも符号を固定し、$a_2 = d - b_1$ で機械的に引き継ごう。`,
  },
  {
    id: "WA-15",
    field: "wave",
    unit: "光の干渉",
    difficulty: "niji",
    strategyTitle: r`斜め入射の光路差は膜内の屈折角 $r$ を用いて $2nd\cos r$`,
    question: r`空気中（$n_0 = 1.0$）にある屈折率 $n = \sqrt{2}$、厚さ $d$ の薄膜に、真空中波長 $\lambda$ の単色光を入射角 $i = 45^\circ$ で斜めに入射させ、反射光を観察する。強め合いの条件式として正しいものはどれか（$m = 0, 1, 2, \dots$）。`,
    choices: [
      {
        id: "a",
        text: r`$2d = \left(m + \frac{1}{2}\right)\lambda$`,
        isCorrect: false,
        trapReason: r`光路差 $2nd\cos r$ の角度に膜内の屈折角 $r = 30^\circ$ ではなく入射角 $i = 45^\circ$ を代入して $2\sqrt{2}d\cos 45^\circ = 2d$ としている。`,
      },
      {
        id: "b",
        text: r`$\sqrt{6}\,d = \left(m + \frac{1}{2}\right)\lambda$`,
        isCorrect: true,
        trapReason: r`スネルの法則より $\sin r = \frac{1}{2}$、$\cos r = \frac{\sqrt{3}}{2}$。光路差 $2nd\cos r = \sqrt{6}\,d$ に上面1回の位相ずれを組み合わせた。`,
      },
      {
        id: "c",
        text: r`$\sqrt{6}\,d = m\lambda$`,
        isCorrect: false,
        trapReason: r`光路差 $\sqrt{6}\,d$ は正しいが、膜上面（$1.0 \to \sqrt{2}$）の反射位相 $\pi$ ずれが抜けている。`,
      },
      {
        id: "d",
        text: r`$\frac{4\sqrt{6}}{3}\,d = \left(m + \frac{1}{2}\right)\lambda$`,
        isCorrect: false,
        trapReason: r`膜内の往復光学距離 $\frac{2nd}{\cos r}$ から空気側の余分な光路差 $2d\tan r\sin i$ を引いていない。`,
      },
    ],
    coreExplanation: r`**初手**：斜め入射の薄膜光路差は入射角 $i$ ではなく**膜内の屈折角 $r$** を用いた $2nd\cos r$ で立てる。

1. **屈折角の確定**：スネルの法則より
   $$1.0 \cdot \sin 45^\circ = \sqrt{2}\sin r \implies \sin r = \frac{1}{2} \implies r = 30^\circ$$
2. **光路差**：$\cos 30^\circ = \frac{\sqrt{3}}{2}$ を代入する。
   $$\Delta L = 2nd\cos r = 2(\sqrt{2})d\left(\frac{\sqrt{3}}{2}\right) = \sqrt{6}\,d$$
3. **位相ずれ判定**：上面（$1.0 \to \sqrt{2}$）は $\pi$ ずれ、下面（$\sqrt{2} \to 1.0$）はずれ $0$。合計1回より、強め合いは次式。

$$\sqrt{6}\,d = \left(m + \frac{1}{2}\right)\lambda$$`,
    examTip: r`膜を往復する光学距離は $\frac{2nd}{\cos r}$ で増えるのに、空気中の経路差を引くと差し引き $2nd\cos r$ に減る。$r = 0$ で $2nd$ に戻ることと、$i \to 90^\circ$ で減少することを検算軸にしよう。`,
  },
  {
    id: "WA-16",
    field: "wave",
    unit: "波の性質",
    difficulty: "niji",
    strategyTitle: r`媒質変化は振動数 $f$ 不変を軸に $v, \lambda$ を $1/n$ 倍する`,
    question: r`真空中で振動数 $f_0 = 5.0 \times 10^{14}\text{ Hz}$、波長 $\lambda_0 = 6.0 \times 10^{-7}\text{ m}$ の単色光（光速 $c = 3.0 \times 10^8\text{ m/s}$）が、屈折率 $n = 1.5$ のガラスに入射した。ガラス中での振動数 $f$ と波長 $\lambda$ の組合せとして正しいものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$f = 5.0 \times 10^{14}\text{ Hz}$、$\lambda = 4.0 \times 10^{-7}\text{ m}$`,
        isCorrect: true,
        trapReason: r`境界面を越えても振動数 $f$ は不変。速さが $v = c/n = 2.0 \times 10^8\text{ m/s}$ になるため、$\lambda = \lambda_0 / n = 4.0 \times 10^{-7}\text{ m}$。`,
      },
      {
        id: "b",
        text: r`$f = \frac{10}{3} \times 10^{14}\text{ Hz}$、$\lambda = 6.0 \times 10^{-7}\text{ m}$`,
        isCorrect: false,
        trapReason: r`波長を不変にして振動数を $1/n$ 倍しているが、波の境界面で保たれるのは振動数であり波長ではない。`,
      },
      {
        id: "c",
        text: r`$f = 5.0 \times 10^{14}\text{ Hz}$、$\lambda = 9.0 \times 10^{-7}\text{ m}$`,
        isCorrect: false,
        trapReason: r`媒質中の波長を $\lambda_0 / n$ ではなく $n\lambda_0$ としている。$f\lambda = 4.5 \times 10^8\text{ m/s} > c$ で矛盾する。`,
      },
      {
        id: "d",
        text: r`$f = 7.5 \times 10^{14}\text{ Hz}$、$\lambda = 4.0 \times 10^{-7}\text{ m}$`,
        isCorrect: false,
        trapReason: r`振動数を $n$ 倍しているが、1秒間に境界を通過する波の個数が連続である限り $f$ は変化しない。`,
      },
    ],
    coreExplanation: r`**初手**：媒質境界で波面が途切れないため、**振動数 $f$（および周期 $T$）は不変**と最初に固定する。

1. ガラス中の速さは屈折率の定義より減少する。
   $$v = \frac{c}{n} = \frac{3.0 \times 10^8}{1.5} = 2.0 \times 10^8\text{ m/s}$$
2. $f = f_0 = 5.0 \times 10^{14}\text{ Hz}$ のまま $v = f\lambda$ に適用すると、波長も $1/n$ 倍に縮む。
   $$\lambda = \frac{v}{f_0} = \frac{\lambda_0}{n} = \frac{6.0 \times 10^{-7}}{1.5} = 4.0 \times 10^{-7}\text{ m}$$

検算：$f\lambda = (5.0 \times 10^{14})(4.0 \times 10^{-7}) = 2.0 \times 10^8\text{ m/s} = v$。`,
    examTip: r`光に限らず水面波や弦の波でも、境界を越えるときの不変量は「振動数 $f$」。速さ $v$ が変わった割合そのままに波長 $\lambda$ が伸び縮みする。`,
  },
];

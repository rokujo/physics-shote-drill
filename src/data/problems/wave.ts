import type { Problem } from "@/types/physics";

const r = String.raw;

export const WAVE_PROBLEMS: Problem[] = [
  {
    id: "WA-01",
    field: "wave",
    unit: "波のグラフ",
    difficulty: "kyotsu",
    strategyTitle: r`$y$-$x$ 波形を微小時間ずらして $y$-$t$ を確定する`,
    question: r`時刻 $t = 0$ の $y$-$x$ グラフで、$x = 0$ で $y = 0$、$x = 0.50\text{ m}$ で山（$y = +0.10\text{ m}$）、$x = 1.0\text{ m}$ で $y = 0$、$x = 1.5\text{ m}$ で谷（$y = -0.10\text{ m}$）をとる正弦波が、$x$ 軸の正の向きに周期 $T = 0.40\text{ s}$・波長 $\lambda = 2.0\text{ m}$ で進んでいる。位置 $x = 1.0\text{ m}$ の媒質の動き出しと $y$-$t$ グラフの式を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`波形を $-x$ 向きに微小量ずらして $x = 1.0\text{ m}$ の初動の符号を読み、$\omega = \frac{2\pi}{T}$ で式を組む`,
        isCorrect: false,
        trapReason: r`波は $+x$ 向きに進むため、$-x$ 向きにずらすと右隣の谷が近づく逆向きの動き出しになる。`,
      },
      {
        id: "b",
        text: r`波形を $+x$ 向きに微小量ずらして $x = 1.0\text{ m}$ の初動の符号を読み、$\omega = \frac{2\pi}{T}$ で式を組む`,
        isCorrect: true,
        trapReason: r`進行方向（$+x$ 向き）へわずかに平行移動すると左隣の山が近づくことが直接わかり、$y$-$t$ の角振動数は $\omega = \frac{2\pi}{T}$ で決まる。`,
      },
      {
        id: "c",
        text: r`波形を $-x$ 向きに微小量ずらして $x = 1.0\text{ m}$ の初動の符号を読み、$\omega = \frac{2\pi}{\lambda}$ で式を組む`,
        isCorrect: false,
        trapReason: r`ずらす向きが進行方向と逆で、$y$-$t$ の角振動数 $\omega = \frac{2\pi}{T}$ にも波長 $\lambda$ を使っている。`,
      },
      {
        id: "d",
        text: r`波形を $+x$ 向きに微小量ずらして $x = 1.0\text{ m}$ の初動の符号を読み、$\omega = \frac{2\pi}{\lambda}$ で式を組む`,
        isCorrect: false,
        trapReason: r`初動の向きは正しいが、$y$-$t$ グラフの角振動数 $\omega = \frac{2\pi}{T}$ に波長 $\lambda$ を代入している。`,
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
    question: r`振幅 $0.15\text{ m}$、周期 $T = 0.50\text{ s}$、波長 $\lambda = 3.0\text{ m}$ の正弦波が $x$ 軸の正の向きに進んでいる。原点 $x = 0$ の媒質が $y(0, t) = 0.15\sin(4\pi t)\text{ [m]}$ で単振動するとき、任意の位置 $x\text{ [m]}$・時刻 $t\text{ [s]}$ の変位 $y\text{ [m]}$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$y(0, t)$ を基準に速さ $v = \frac{\lambda}{T}$ を求め、$t$ を $t + \frac{x}{v}$ へ置き換えて展開する`,
        isCorrect: false,
        trapReason: r`位相が $\frac{t}{T} + \frac{x}{\lambda} = \text{const}$ となるため $dx/dt = -v < 0$ となり、$-x$ 向きに進む波を表す。`,
      },
      {
        id: "b",
        text: r`波の速さ $v = \frac{\lambda}{T}$ を求め、$y(0, t)$ の位相を $2\pi\left(\frac{x}{\lambda} - \frac{t}{T}\right)$ の形に入れ替えて式を立てる`,
        isCorrect: false,
        trapReason: r`進行方向は $+x$ 向きだが、$x = 0$ を代入すると $y(0, t) = -0.15\sin(4\pi t)$ となり初動の符号が逆になる。`,
      },
      {
        id: "c",
        text: r`$y(0, t)$ を $0.15\cos(4\pi t)$ と置き換え、$t$ を $t - \frac{x}{v}$ へ代入して展開する`,
        isCorrect: false,
        trapReason: r`$0.15\cos(4\pi t)$ と置くと $x = 0,\ t = 0$ で $y = +0.15\text{ m}$ となり、条件 $y(0, 0) = 0$ を満たさない。`,
      },
      {
        id: "d",
        text: r`$y(0, t)$ を基準に速さ $v = \frac{\lambda}{T}$ を求め、$t$ を $t - \frac{x}{v}$ へ置き換えて展開する`,
        isCorrect: true,
        trapReason: r`$+x$ 向きに進む波では位置 $x > 0$ の媒質が原点より $\frac{x}{v}$ 遅れて振動するため、$t \to t - \frac{x}{v}$ で $y(0, t)$ も進行方向も正確に再現できる。`,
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
    question: r`時刻 $t = 0$ に、底辺が $1.0\text{ m} \le x \le 5.0\text{ m}$、頂点（高さ $y = +0.40\text{ m}$）が $x = 3.0\text{ m}$ にある左右対称の三角形パルス波が、$x$ 軸の正の向きに速さ $v = 2.0\text{ m/s}$ で進んでいる。$x = 6.0\text{ m}$ が固定端のとき、時刻 $t = 1.0\text{ s}$ における位置 $x = 5.5\text{ m}$ の合成波の変位を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`波形を $vt$ だけ $+x$ 側へ進ませ、$x = 6.0\text{ m}$ より奥を反転せず折り返して入射波と足し合わせる`,
        isCorrect: false,
        trapReason: r`上下反転させずに折り返すと自由端反射の作図になり、固定端の条件（境界で変位 $0$）を満たさない。`,
      },
      {
        id: "b",
        text: r`波形を $vt$ だけ $+x$ 側へ進ませ、固定端より手前に残った入射波だけの高さを $x = 5.5\text{ m}$ で読む`,
        isCorrect: false,
        trapReason: r`波の先端は $x = 7.0\text{ m}$ まで達しており、すでに反射波が $x = 5.5\text{ m}$ に戻って重なっている。`,
      },
      {
        id: "c",
        text: r`波形を $vt$ だけ $+x$ 側へ進ませ、$x = 6.0\text{ m}$ より奥を上下反転して折り返し入射波と足し合わせる`,
        isCorrect: true,
        trapReason: r`固定端の奥に仮想波を描いて上下反転・左右折り返しをすると、鏡像点 $x = 2x_{\text{壁}} - x$ の符号反転として反射波が正確に求まる。`,
      },
      {
        id: "d",
        text: r`波形を $vt$ だけ $+x$ 側へ進ませ、鏡像点 $2x_{\text{壁}} - x$ の仮想波を上下反転した値だけで変位を決める`,
        isCorrect: false,
        trapReason: r`これは反射波のみの変位であり、同じ時刻に $x = 5.5\text{ m}$ へ届いている入射波との重ね合わせが抜けている。`,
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
    question: r`片端が水面で閉じた気柱におんさを近づけて共鳴を調べたところ、水面を下げていくと管長 $L_1 = 0.16\text{ m}$ で1回目、$L_2 = 0.50\text{ m}$ で2回目の共鳴が起きた。音速を $V = 340\text{ m/s}$ とするとき、おんさの振動数 $f$ と開口端補正 $\Delta x$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$L_2 - L_1 = \frac{\lambda}{2}$ で $\Delta x$ を消去して $\lambda$ を出し、$f = \frac{V}{\lambda}$ と $L_1 + \Delta x = \frac{\lambda}{4}$ を立てる`,
        isCorrect: true,
        trapReason: r`閉管の隣り合う共鳴長は $L_1 + \Delta x = \frac{\lambda}{4}$ と $L_2 + \Delta x = \frac{3\lambda}{4}$ のため、差をとれば $\Delta x$ を消去して厳密に $\lambda$ を確定できる。`,
      },
      {
        id: "b",
        text: r`$L_2 - L_1 = \lambda$ から $\lambda$ を出し、$f = \frac{V}{\lambda}$ と $L_1 + 2\Delta x = \frac{\lambda}{4}$ から $\Delta x$ を求める`,
        isCorrect: false,
        trapReason: r`隣り合う共鳴長の差は $\frac{\lambda}{2}$ であり、閉管の開口端は1か所なので補正項も $2\Delta x$ ではなく $\Delta x$ である。`,
      },
      {
        id: "c",
        text: r`$L_2 - L_1 = \lambda$ と置いて $\lambda$ を出し、$f = \frac{V}{\lambda}$ と $L_1 + \Delta x = \frac{\lambda}{2}$ から $\Delta x$ を求める`,
        isCorrect: false,
        trapReason: r`隣り合う節と節の間隔（共鳴位置の差）は1波長 $\lambda$ ではなく半波長 $\frac{\lambda}{2}$ である。`,
      },
      {
        id: "d",
        text: r`$L_2 - L_1 = \frac{\lambda}{2}$ から $\lambda$ を出し、$f = \frac{V}{\lambda}$ と $L_1 + 2\Delta x = \frac{\lambda}{4}$ から $\Delta x$ を求める`,
        isCorrect: false,
        trapReason: r`片端が閉じた閉管では開口端は1か所だけなので、補正項は $2\Delta x$ ではなく $\Delta x$ である。`,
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
    question: r`振動数 $440\text{ Hz}$ の基準おんさとバイオリンの弦を同時に鳴らすと、1秒間に $4$ 回のうなりが聞こえた。次に弦の張力をわずかに強くして再び同時に鳴らしたところ、うなりは1秒間に $2$ 回に減った。張力を強める前の弦の振動数を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`初期候補を $f = 440 \pm 4\text{ Hz}$ と置き、張力増加で $f$ が下がる向きに動いて $440\text{ Hz}$ に近づく方を選ぶ`,
        isCorrect: false,
        trapReason: r`弦の基本振動数は $f = \frac{1}{2l}\sqrt{\frac{S}{\rho}}$ なので、張力 $S$ を強めると $f$ は下がらず上昇する。`,
      },
      {
        id: "b",
        text: r`変更後のうなりから $f = 440 \pm 2\text{ Hz}$ と置き、張力増加で $f$ が上がる向きに合う小さい方を選ぶ`,
        isCorrect: false,
        trapReason: r`うなり $2\text{ Hz}$ から決まるのは張力を強めた後の振動数候補であり、変更前の振動数ではない。`,
      },
      {
        id: "c",
        text: r`初期候補を $f = 440 \pm 4\text{ Hz}$ と置き、張力増加で $f$ が上がる向きに動いて $440\text{ Hz}$ に近づく方を選ぶ`,
        isCorrect: true,
        trapReason: r`うなり公式 $|f - 440| = 4$ の2候補から、張力増大による振動数上昇（$f \propto \sqrt{S}$）とうなり減少（接近）を組み合わせれば1つに確定する。`,
      },
      {
        id: "d",
        text: r`初期候補を $f = 440 \pm 4\text{ Hz}$ と置き、張力増加で $f$ が上がる向きに動いて $440\text{ Hz}$ から遠ざかる方を選ぶ`,
        isCorrect: false,
        trapReason: r`うなりが $4$ 回から $2$ 回に減っているため、基準振動数 $440\text{ Hz}$ から遠ざかるのではなく近づいている。`,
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
    question: r`振動数 $f_0 = 680\text{ Hz}$ の静止音源から出た音波（音速 $V = 340\text{ m/s}$）が、音源に向かって速さ $u = 20\text{ m/s}$ で近づく反射板で反射され、音源の位置にいる静止観測者に届いた。観測者が聞く反射音の振動数を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`反射板の鏡像が速さ $2u$ で近づく観測者とみなし、1段階で $f'' = \frac{V + 2u}{V}f_0$ の式を立てる`,
        isCorrect: false,
        trapReason: r`再放射時は反射板が動く音源として働くため分母が $V - u$ になり、分子に $2u$ を足す式とは一致しない。`,
      },
      {
        id: "b",
        text: r`受信 $f' = \frac{V + u}{V}f_0$ と再放射 $f'' = \frac{V}{V - u}f'$ の2段階に分けて立式する`,
        isCorrect: true,
        trapReason: r`動く反射板を①近づく観測者、②振動数 $f'$ で近づく音源、の2段階に分解することで厳密なドップラー効果の式が得られる。`,
      },
      {
        id: "c",
        text: r`反射板の受信振動数は $f' = f_0$ のままとし、再放射の1段階だけ $f'' = \frac{V}{V - u}f_0$ と立てる`,
        isCorrect: false,
        trapReason: r`反射板自体が音源へ近づきながら波を受けるため、1段階目の受信振動数 $f'$ も $f_0$ より高くなる。`,
      },
      {
        id: "d",
        text: r`反射板を近づく観測者として $f' = \frac{V + u}{V}f_0$ を立て、再放射時の反射音も $f'' = f'$ と置く`,
        isCorrect: false,
        trapReason: r`反射板は静止観測者へ向かって動きながら波を返すため、2段階目の動く音源による効果も必要になる。`,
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
    question: r`振動数 $f_0$ の音を出す音源 $\text{S}$ が、静止観測者 $\text{O}$ を結ぶ音線（$\text{S} \to \text{O}$ の向き）と角度 $\theta$ をなしながら、$\text{O}$ に近づく向きに速さ $v_s$ で進んでいる。同時に、$\text{S}$ から $\text{O}$ へ向かう音線に沿って速さ $w$ の風が吹いている（無風時の音速を $V$ とし、$v_s < V + w$）。この瞬間に $\text{S}$ が発した音を $\text{O}$ が聞くときの振動数 $f$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`分子・分母の両方で音速を $V + w$ に置き換え、分母の音源速度には $v_s$ をそのまま代入して立てる`,
        isCorrect: false,
        trapReason: r`ドップラー効果に寄与するのは音線方向の速度成分のみであり、$v_s$ をそのまま入れると斜め成分が過大になる。`,
      },
      {
        id: "b",
        text: r`音速の置き換え $V + w$ は分母だけに適用し、分子は $V$ のまま分母に $v_s\cos\theta$ を引いて立てる`,
        isCorrect: false,
        trapReason: r`風による対地音速の変化 $V \to V + w$ は、観測者側の分子と音源側の分母の両方へ同じ向きに適用する必要がある。`,
      },
      {
        id: "c",
        text: r`分子・分母の両方で音速を $V - w$ に置き換え、分母から音線成分 $v_s\cos\theta$ を引いて式を立てる`,
        isCorrect: false,
        trapReason: r`風は音の進行向き（$\text{S} \to \text{O}$）と同じ向きに吹いているため、対地音速は $V - w$ ではなく $V + w$ に増える。`,
      },
      {
        id: "d",
        text: r`分子・分母の両方で音速を $V + w$ に置き換え、分母から音線成分 $v_s\cos\theta$ を引いて式を立てる`,
        isCorrect: true,
        trapReason: r`追い風の対地音速 $V + w$ を分子・分母に適用し、接近する音源速度の音線成分 $v_s\cos\theta$ を分母で引くのが厳密な立式。`,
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
    question: r`距離 $d = 6.0\text{ m}$ 離れた2つの波源 $\text{S}_1,\ \text{S}_2$ が、同じ位相・同じ振動数で波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。線分 $\text{S}_1\text{S}_2$ 上で、両端 $\text{S}_1,\ \text{S}_2$ を除く区間にできる腹（強め合う点）と節（弱め合う点）の個数を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`腹 $r_1 - r_2 = m\lambda$、節 $r_1 - r_2 = (m + \frac{1}{2})\lambda$ に $-d < r_1 - r_2 < d$ を課す`,
        isCorrect: true,
        trapReason: r`同位相では整数波長が腹・半整数波長が節であり、波源の両端を除く線分内では経路差が $-d < r_1 - r_2 < d$ を動く。`,
      },
      {
        id: "b",
        text: r`腹 $r_1 - r_2 = m\lambda$、節 $r_1 - r_2 = (m + \frac{1}{2})\lambda$ に $-d \le r_1 - r_2 \le d$ を課す`,
        isCorrect: false,
        trapReason: r`等号を含めると $|r_1 - r_2| = d$ となる波源 $\text{S}_1,\ \text{S}_2$ 自身（両端の2点）まで個数に入る。`,
      },
      {
        id: "c",
        text: r`腹 $r_1 - r_2 = (m + \frac{1}{2})\lambda$、節 $r_1 - r_2 = m\lambda$ に $-d < r_1 - r_2 < d$ を課す`,
        isCorrect: false,
        trapReason: r`これは2波源が逆位相のときの条件であり、同位相では腹と節の対応が逆になる。`,
      },
      {
        id: "d",
        text: r`腹 $r_1 - r_2 = (m + \frac{1}{2})\lambda$、節 $r_1 - r_2 = m\lambda$ に $-d \le r_1 - r_2 \le d$ を課す`,
        isCorrect: false,
        trapReason: r`逆位相の条件になっており、等号を含めると波源 $\text{S}_1,\ \text{S}_2$ 自身（両端の2点）まで個数に入る。`,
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
    question: r`屈折率 $n_1 = \frac{3}{2}$ のガラスから屈折率 $n_2 = \frac{4}{3}$ の水へ光を入射させる。臨界角 $\theta_c$ の正弦 $\sin\theta_c$ の値と、入射角 $\theta_1 = 60^\circ$ のときに境界面で全反射が起こるかどうかを判定したい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$n_1 > n_2$ を確認し、$n_2\sin\theta_c = n_1\sin 90^\circ$ から $\sin\theta_c = \frac{n_1}{n_2}$ を出して $\sin\theta_1$ と比べる`,
        isCorrect: false,
        trapReason: r`屈折率の大きい側を分子に置くと $\sin\theta_c > 1$ となり、スネルの法則を満たす臨界角が存在しなくなる。`,
      },
      {
        id: "b",
        text: r`境界面側の屈折率を空気 $1$ と置き、$\sin\theta_c = \frac{1}{n_1}$ を出して $\sin^2\theta_1$ と $\sin^2\theta_c$ を比べる`,
        isCorrect: false,
        trapReason: r`この問題では水（$n_2 = \frac{4}{3}$）へ入射させるため、相対屈折率の比に空気の屈折率 $1$ は使えない。`,
      },
      {
        id: "c",
        text: r`$n_1 > n_2$ を確認し、$n_1\sin\theta_c = n_2\sin 90^\circ$ から $\sin\theta_c = \frac{n_2}{n_1}$ を出して $\sin^2\theta_1$ と比べる`,
        isCorrect: true,
        trapReason: r`大→小の入射で全反射の可否を確認し、スネルの法則から $\sin\theta_c = \frac{n_2}{n_1} \le 1$ を導いて2乗比較するのが確実。`,
      },
      {
        id: "d",
        text: r`$n_1 > n_2$ を確認し、$n_1\cos\theta_c = n_2\sin 90^\circ$ から $\cos\theta_c = \frac{n_2}{n_1}$ を出して $\cos\theta_1$ と比べる`,
        isCorrect: false,
        trapReason: r`入射角・臨界角は境界面の法線からの角で測るため、スネルの法則に使う三角関数は $\cos$ ではなく $\sin$ である。`,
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
    question: r`空気中で行うヤングの実験に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を当てて干渉縞をスクリーンに映した。ここで、上側のスリット $\text{S}_1$ の直前に厚さ $t = 2.4 \times 10^{-6}\text{ m}$、屈折率 $n = 1.5$ の透明薄膜を差し込んだ。中央明線（$m = 0$）がどの向きに明線間隔の何倍だけ移動するか求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$\text{S}_1$ の光路長を $r_1 + (n - 1)t$ と置き、$r_1 - r_2 = (n - 1)t$ から向きと $\frac{(n - 1)t}{\lambda}$ を出す`,
        isCorrect: false,
        trapReason: r`等光路長条件は $r_1 + (n - 1)t = r_2$ すなわち $r_2 - r_1 = (n - 1)t$ であり、引き算の符号が逆のため $\text{S}_2$ 側へ動く式になる。`,
      },
      {
        id: "b",
        text: r`$\text{S}_1$ の光路長を $r_1 + (n - 1)t$ と置き、$r_2 - r_1 = (n - 1)t$ から向きと $\frac{(n - 1)t}{\lambda}$ を出す`,
        isCorrect: true,
        trapReason: r`空気 $t$ を薄膜 $nt$ に置き換えた光路増は $(n - 1)t$ であり、等光路長条件 $r_1 + (n - 1)t = r_2$ から移動向きと本数が決まる。`,
      },
      {
        id: "c",
        text: r`$\text{S}_1$ の光路長を $r_1 + nt$ と置き、$r_2 - r_1 = nt$ から移動する向きと移動本数 $\frac{nt}{\lambda}$ を出す`,
        isCorrect: false,
        trapReason: r`差し込んだ薄膜の厚さ分の空気（距離 $t$）が置き換わっているため、増分は $nt$ ではなく $nt - t = (n - 1)t$ である。`,
      },
      {
        id: "d",
        text: r`$\text{S}_1$ の光路長を $r_1 + t$ と置き、$r_1 - r_2 = t$ から移動する向きと移動本数 $\frac{t}{\lambda}$ を出す`,
        isCorrect: false,
        trapReason: r`薄膜の屈折率 $n$ が光学距離に反映されておらず、幾何距離の引き算の符号も反対になっている。`,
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
    question: r`格子定数 $d = 2.0 \times 10^{-6}\text{ m}$ の回折格子に、波長 $\lambda = 5.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射し、格子と平行な有限距離の十分に広い平板スクリーンに明点を映す。スクリーン上で観測できる明点の総数（$0$ 次を含む）を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$d\sin\theta = m\lambda$ に有限平板スクリーンの条件 $|\sin\theta| < 1$ を課し、正・負・$0$ の整数 $m$ を数える`,
        isCorrect: true,
        trapReason: r`$\theta = \pm 90^\circ$（$|\sin\theta| = 1$）では回折光がスクリーンと平行に進んで到達しないため、厳密不等号 $|\sin\theta| < 1$ が必要。`,
      },
      {
        id: "b",
        text: r`$d\sin\theta = m\lambda$ に条件 $|\sin\theta| \le 1$ を課し、$\theta = \pm 90^\circ$ を含めて整数 $m$ を数える`,
        isCorrect: false,
        trapReason: r`$\sin\theta = \pm 1$ の光は格子面に沿って進むため、有限距離に置いた平行な平板スクリーン上には像を結ばない。`,
      },
      {
        id: "c",
        text: r`$d\sin\theta = m\lambda$ に条件 $0 \le \sin\theta < 1$ を課し、非負の整数 $m \ge 0$ の個数を数える`,
        isCorrect: false,
        trapReason: r`中央の $0$ 次から片側しか数えておらず、反対側（$m < 0$）にできる対称な明点が抜けている。`,
      },
      {
        id: "d",
        text: r`$d\tan\theta = m\lambda$ に条件 $|\tan\theta| < 1$ を課し、$|\theta| < 45^\circ$ の範囲の整数 $m$ を数える`,
        isCorrect: false,
        trapReason: r`回折格子の経路差は $d\tan\theta$ ではなく $d\sin\theta$ であり、大角度では $\theta > 45^\circ$ にも明点が届く。`,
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
    question: r`空気中（屈折率 $n_1 = 1.0$）に浮かぶ屈折率 $n_2 = 1.4$、厚さ $d$ のシャボン膜に、波長 $\lambda = 560\text{ nm}$ の単色光をほぼ垂直に当てて反射光を観察する。上下2境界面での位相ずれ回数、強め合いの条件式、および反射光が強め合う最小の膜厚 $d$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`上下とも位相ずれ $0$ 回とし、強め合い $2n_2 d = m\lambda$ に最小の正の整数 $m = 1$ を当てて解く`,
        isCorrect: false,
        trapReason: r`上面反射（空気 $1.0 \to$ 膜 $1.4$）は屈折率が小→大の境界面なので位相が $\pi$ ずれる。`,
      },
      {
        id: "b",
        text: r`上下とも位相 $\pi$ ずれ（$2$ 回）とし、強め合い $2n_2 d = m\lambda$ に最小の正の整数 $m = 1$ を当てて解く`,
        isCorrect: false,
        trapReason: r`下面反射（膜 $1.4 \to$ 空気 $1.0$）は屈折率が大→小の境界面なので位相ずれは起きない。`,
      },
      {
        id: "c",
        text: r`上面のみ位相 $\pi$ ずれ（$1$ 回）とし、強め合い $2d = (m + \frac{1}{2})\lambda$ に $m = 0$ を当てて解く`,
        isCorrect: false,
        trapReason: r`位相ずれ回数は正しいが、膜内を往復する光学距離 $2n_2 d$ から屈折率 $n_2$ が抜けている。`,
      },
      {
        id: "d",
        text: r`上面のみ位相 $\pi$ ずれ（$1$ 回）とし、強め合い $2n_2 d = (m + \frac{1}{2})\lambda$ に $m = 0$ を当てて解く`,
        isCorrect: true,
        trapReason: r`小→大反射は上面の1回だけなので反射光の強め合いは半整数波長になり、往復光学距離 $2n_2 d$ で最小膜厚 $m = 0$ が求まる。`,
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
    question: r`空気中で、曲率半径 $R = 4.0\text{ m}$ の平凸レンズ（ガラス屈折率 $n = 1.5$）の曲面を平面ガラス板（屈折率 $n = 1.5$）の上に載せ、上から波長 $\lambda = 5.0 \times 10^{-7}\text{ m}$ の単色光を垂直に当てて反射光を観察する。中心の明暗と、中心の点（$m = 0$）を除いて内側から数えて $2$ 番目の暗環の半径 $r_2$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`位相ずれ $1$ 回より中心を暗とし、幾何近似 $d \approx \frac{r^2}{R}$ と暗環条件 $2d = m\lambda$（$m = 2$）を組む`,
        isCorrect: false,
        trapReason: r`三平方の定理 $r^2 + (R - d)^2 = R^2$ の近似から出るのは $r^2 \approx 2Rd$ であり、$d \approx \frac{r^2}{R}$ は2倍ずれている。`,
      },
      {
        id: "b",
        text: r`位相ずれ $0$ 回より中心を明とし、幾何近似 $d \approx \frac{r^2}{2R}$ と暗環条件 $2d = (m + \frac{1}{2})\lambda$ を組む`,
        isCorrect: false,
        trapReason: r`空気層下面（$1.0 \to 1.5$）の小→大反射で位相が $\pi$ ずれるため、中心は暗くなり暗環条件も反転する。`,
      },
      {
        id: "c",
        text: r`位相ずれ $1$ 回より中心を暗とし、幾何近似 $d \approx \frac{r^2}{2R}$ と条件 $2d = (m + \frac{1}{2})\lambda$（$m = 2$）を組む`,
        isCorrect: false,
        trapReason: r`位相ずれ $1$ 回のとき $2d = (m + \frac{1}{2})\lambda$ は暗環ではなく明環の条件である。`,
      },
      {
        id: "d",
        text: r`位相ずれ $1$ 回より中心を暗とし、幾何近似 $d \approx \frac{r^2}{2R}$ と暗環条件 $2d = m\lambda$（$m = 2$）を組む`,
        isCorrect: true,
        trapReason: r`下面のみの1回位相ずれで中心は暗になり、$r^2 + (R - d)^2 = R^2$ から $2d \approx \frac{r^2}{R}$ を得て暗環 $2d = m\lambda$ へつなぐ。`,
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
    question: r`焦点距離の大きさ $20\text{ cm}$ の凹レンズの前方 $a = 30\text{ cm}$ の位置に物体を置いた。レンズの公式 $\frac{1}{a} + \frac{1}{b} = \frac{1}{f}$ の標準符号ルールを用いて像の位置・種類・倍率を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$f = +20\text{ cm}$ と置いて $\frac{1}{30} + \frac{1}{b} = \frac{1}{20}$ を解き、$b > 0$ を後方実像・倍率 $|\frac{b}{a}|$ とする`,
        isCorrect: false,
        trapReason: r`凹レンズは発散レンズなので焦点距離の符号は負（$f < 0$）であり、$f > 0$ は凸レンズの立式になっている。`,
      },
      {
        id: "b",
        text: r`$f = +20\text{ cm}$ と置いて $\frac{1}{b} = \frac{1}{20} - \frac{1}{30}$ を解き、結果を前方虚像・倍率 $|\frac{b}{a}|$ とする`,
        isCorrect: false,
        trapReason: r`凹レンズで $f = +20\text{ cm}$ と置いたうえで正の解を虚像とみなしており、符号ルールが二重に合わない。`,
      },
      {
        id: "c",
        text: r`$f = -20\text{ cm}$ と置いて $\frac{1}{30} + \frac{1}{b} = -\frac{1}{20}$ を解き、$b < 0$ を前方虚像・倍率 $|\frac{b}{a}|$ とする`,
        isCorrect: true,
        trapReason: r`標準符号ルールでは凹レンズが $f < 0$、像距離 $b < 0$ がレンズ前方の正立虚像を表し、倍率は $|\frac{b}{a}|$ で求まる。`,
      },
      {
        id: "d",
        text: r`$f = -20\text{ cm}$ と置いて $\frac{1}{30} + \frac{1}{b} = -\frac{1}{20}$ を解き、$b < 0$ を後方実像・倍率 $|\frac{b}{a}|$ とする`,
        isCorrect: false,
        trapReason: r`立式は合っているが、$b < 0$ はレンズ後方の実像ではなくレンズ前方の正立虚像を意味する。`,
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
    question: r`空気中（$n_0 = 1.0$）にある屈折率 $n = \sqrt{2}$、厚さ $d$ の薄膜に、真空中波長 $\lambda$ の単色光を入射角 $i = 45^\circ$ で斜めに入射させ、反射光を観察する。強め合いの条件式（$m = 0, 1, 2, \dots$）を立てたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`入射角 $i$ をそのまま使って光路差を $2nd\cos i$ と置き、位相ずれ $1$ 回として $(m + \frac{1}{2})\lambda$ に結ぶ`,
        isCorrect: false,
        trapReason: r`斜め入射の薄膜光路差に効く角度は空気側の入射角 $i$ ではなく、膜内を進む屈折角 $r$ である。`,
      },
      {
        id: "b",
        text: r`$n_0\sin i = n\sin r$ で屈折角 $r$ を出し、$2nd\cos r$ を位相ずれ $1$ 回で $(m + \frac{1}{2})\lambda$ に結ぶ`,
        isCorrect: true,
        trapReason: r`スネルの法則から膜内の $\cos r$ を求め、上面1回（$1.0 \to \sqrt{2}$）の位相ずれと組み合わせる手順が厳密。`,
      },
      {
        id: "c",
        text: r`$n_0\sin i = n\sin r$ で屈折角 $r$ を出し、$2nd\cos r$ を位相ずれ $0$ 回として $m\lambda$ に結ぶ`,
        isCorrect: false,
        trapReason: r`光路差の立式は正しいが、膜上面（$1.0 \to \sqrt{2}$）で起きる位相 $\pi$ ずれが反映されていない。`,
      },
      {
        id: "d",
        text: r`入射角 $i$ をそのまま使って光路差を $2nd\cos i$ と置き、位相ずれ $0$ 回として $m\lambda$ に結ぶ`,
        isCorrect: false,
        trapReason: r`光路差に効くのは膜内の屈折角 $r$ であり、上面（$1.0 \to \sqrt{2}$）の位相 $\pi$ ずれも抜けている。`,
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
    question: r`真空中で振動数 $f_0 = 5.0 \times 10^{14}\text{ Hz}$、波長 $\lambda_0 = 6.0 \times 10^{-7}\text{ m}$ の単色光（光速 $c = 3.0 \times 10^8\text{ m/s}$）が、屈折率 $n = 1.5$ のガラスに入射した。ガラス中での振動数 $f$ と波長 $\lambda$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`境界で振動数を $f = f_0$ と固定し、速さ $v = \frac{c}{n}$ から $\lambda = \frac{v}{f_0} = \frac{\lambda_0}{n}$ で求める`,
        isCorrect: true,
        trapReason: r`境界面で波の連続性より振動数 $f$ が保たれるため、速さの低下（$v = c/n$）そのままに波長が $\lambda_0/n$ へ縮む。`,
      },
      {
        id: "b",
        text: r`境界で波長を $\lambda = \lambda_0$ と固定し、速さ $v = \frac{c}{n}$ から $f = \frac{v}{\lambda_0} = \frac{f_0}{n}$ で求める`,
        isCorrect: false,
        trapReason: r`境界面を越えるときに保たれる不変量は波長ではなく振動数 $f$ である。`,
      },
      {
        id: "c",
        text: r`境界で振動数を $f = f_0$ と固定し、速さ $v = nc$ から $\lambda = \frac{v}{f_0} = n\lambda_0$ で求める`,
        isCorrect: false,
        trapReason: r`屈折率 $n > 1$ のガラス中では光速は $c$ より小さくなるため、$v = nc$ は真空中の光速を超える。`,
      },
      {
        id: "d",
        text: r`境界で速さを $v = c$ と固定し、波長 $\lambda = \frac{\lambda_0}{n}$ から $f = \frac{c}{\lambda} = nf_0$ で求める`,
        isCorrect: false,
        trapReason: r`媒質中では光速が $c/n$ に減少し、一方で振動数 $f$ は境界を通過しても変わらない。`,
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

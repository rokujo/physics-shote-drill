import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const WAVE_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "WA-01": [
    {
      variantId: "v2",
      question: r`時刻 $t = 0$ の $y$-$x$ グラフで、$x = 0$ で $y = 0$、$x = 1.0\text{ m}$ で山（$y = +0.05\text{ m}$）、$x = 2.0\text{ m}$ で $y = 0$、$x = 3.0\text{ m}$ で谷（$y = -0.05\text{ m}$）をとる正弦波が、$x$ 軸の負の向きに速さ $v = 8.0\text{ m/s}$、波長 $\lambda = 4.0\text{ m}$ で進んでいる。位置 $x = 2.0\text{ m}$ の媒質の $t = 0$ 直後の動き出しと、$t = 0.125\text{ s}$ の変位の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$+y$ 向きに動き出し、$t = 0.125\text{ s}$ で $+0.05\text{ m}$`,
          isCorrect: false,
          trapReason: r`波形を $+x$ 向きにずらした結果になっている。負の向きに進む波なので、右隣の $x = 3.0\text{ m}$ の谷が近づく。`,
        },
        {
          id: "b",
          text: r`$-y$ 向きに動き出し、$t = 0.125\text{ s}$ で $0\text{ m}$`,
          isCorrect: false,
          trapReason: r`周期は $T = \frac{4.0}{8.0} = 0.50\text{ s}$ であり、$t = 0.125\text{ s}$ は $T/2$ ではなく $T/4$ にあたるため谷に達する。`,
        },
        {
          id: "c",
          text: r`$-y$ 向きに動き出し、$t = 0.125\text{ s}$ で $-0.05\text{ m}$`,
          isCorrect: true,
          trapReason: r`波形を $-x$ 向きにずらすと $x = 3.0\text{ m}$ の谷が移動し、$0.125\text{ s} = T/4$ 後に $1.0\text{ m}$ 左の $x = 2.0\text{ m}$ へ届く。`,
        },
        {
          id: "d",
          text: r`$+y$ 向きに動き出し、$t = 0.125\text{ s}$ で $0\text{ m}$`,
          isCorrect: false,
          trapReason: r`進行向きが $+x$ と逆になっており、$t = 0.125\text{ s}$ を半周期 $T/2$ として計算している。`,
        },
      ],
      coreExplanation: r`**初手**：波の進行方向（$-x$ 向き）へ波形を少しずらして $x = 2.0\text{ m}$ の次の変位を読む。

1. $x = 2.0\text{ m}$ の右隣（$x = 3.0\text{ m}$）に谷 $y = -0.05\text{ m}$ があるため、$-x$ 進行ではその谷が接近し、**$-y$ 向き**に動き出す。
2. 周期は $T = \frac{\lambda}{v} = \frac{4.0}{8.0} = 0.50\text{ s}$。
3. $t = 0.125\text{ s} = \frac{T}{4}$ の間に波は $-v t = -1.0\text{ m}$ 進むので、$x = 3.0\text{ m}$ の谷がちょうど $x = 2.0\text{ m}$ に到達する。

$$y(2.0,\ 0.125) = -0.05\text{ m}$$`,
    },
    {
      variantId: "v3",
      question: r`速さ $v = 5.0\text{ m/s}$ で $x$ 軸の正の向きに進む正弦波がある。原点 $x = 0$ の $y$-$t$ グラフは、$t = 0$ で $y = 0$、$t = 0.20\text{ s}$ で山（$y = +0.20\text{ m}$）、$t = 0.40\text{ s}$ で $y = 0$、$t = 0.60\text{ s}$ で谷（$y = -0.20\text{ m}$）をとる周期 $T = 0.80\text{ s}$ の振動である。時刻 $t = 0$ の $y$-$x$ グラフ（$0 \le x \le 4.0\text{ m}$）の特徴として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$x = 1.0\text{ m}$ で谷、$x = 3.0\text{ m}$ で山となる波形`,
          isCorrect: true,
          trapReason: r`$\lambda = vT = 4.0\text{ m}$。$t = 0.20\text{ s}$ の山が $x = 0$ に届くには $t = 0$ に $x = -1.0\text{ m}$（等価的に $3.0\text{ m}$）に山が必要。`,
        },
        {
          id: "b",
          text: r`$x = 1.0\text{ m}$ で山、$x = 3.0\text{ m}$ で谷となる波形`,
          isCorrect: false,
          trapReason: r`$y$-$t$ グラフの形をそのまま $y$-$x$ グラフへ移した波形になっており、$+x$ 向きに進めると $x = 0$ は谷側へ動き出す。`,
        },
        {
          id: "c",
          text: r`$x = 0$ で山、$x = 2.0\text{ m}$ で谷となる波形`,
          isCorrect: false,
          trapReason: r`$t = 0$ における $x = 0$ の変位は $y = 0$ であり、山 $y = +0.20\text{ m}$ ではない。`,
        },
        {
          id: "d",
          text: r`$x = 0.20\text{ m}$ で谷、$x = 0.60\text{ m}$ で山となる波形`,
          isCorrect: false,
          trapReason: r`横軸の時刻 $t = 0.20\text{ s},\ 0.60\text{ s}$ の数値をそのまま位置座標にし、さらに山谷も反転している。`,
        },
      ],
      coreExplanation: r`**初手**：$y$-$t$ から $y$-$x$ を戻すときは、まず波長 $\lambda = vT$ を確定し、次に「$t = T/4$ 後に $x = 0$ へ届く山・谷は今どこにあるか」を逆算する。

1. 波長は $\lambda = vT = 5.0 \times 0.80 = 4.0\text{ m}$。
2. $x = 0$ は $t = 0$ に $y = 0$ から $+y$ 向きに動き出し、$t = 0.20\text{ s}\ (= T/4)$ に山が来る。
3. 波は $+x$ 向きに $0.20\text{ s}$ で $v t = 1.0\text{ m}$ 進むので、$t = 0$ では山が $x = -1.0\text{ m}$、谷が $x = +1.0\text{ m}$ にある。
4. 1波長 $\lambda = 4.0\text{ m}$ の周期性より、$0 \le x \le 4.0\text{ m}$ では **$x = 1.0\text{ m}$ で谷、$x = 3.0\text{ m}$ で山**となる。

検算：$y(x, t) = 0.20\sin 2\pi\left(\frac{t}{0.80} - \frac{x}{4.0}\right)$ で $t = 0$ を入れると $y(x, 0) = -0.20\sin\frac{\pi x}{2}$。`,
    },
  ],
  "WA-02": [
    {
      variantId: "v2",
      question: r`振幅 $0.08\text{ m}$、周期 $T = 0.40\text{ s}$、速さ $v = 5.0\text{ m/s}$ の正弦波が $x$ 軸の負の向きに進んでいる。時刻 $t = 0$ における $y$-$x$ グラフが $y(x, 0) = 0.08\sin(\pi x)\text{ [m]}$ で表されるとき、任意の位置 $x\text{ [m]}$・時刻 $t\text{ [s]}$ の変位 $y\text{ [m]}$ の式はどれか。`,
      choices: [
        {
          id: "a",
          text: r`$y = 0.08\sin 2\pi\left(\frac{t}{0.40} + \frac{x}{2.0}\right)$`,
          isCorrect: true,
          trapReason: r`$\lambda = vT = 2.0\text{ m}$。$-x$ 進行のため $t/T + x/\lambda$ の符号となり、$t = 0$ で $0.08\sin(\pi x)$ を再現する。`,
        },
        {
          id: "b",
          text: r`$y = 0.08\sin 2\pi\left(\frac{t}{0.40} - \frac{x}{2.0}\right)$`,
          isCorrect: false,
          trapReason: r`位相の進行が $+x$ 向きであり、$t = 0$ を代入しても $y(x, 0) = -0.08\sin(\pi x)$ と符号が反転する。`,
        },
        {
          id: "c",
          text: r`$y = 0.08\sin 2\pi\left(\frac{x}{2.0} - \frac{t}{0.40}\right)$`,
          isCorrect: false,
          trapReason: r`$t = 0$ の波形は $0.08\sin(\pi x)$ に一致するが、$\frac{x}{2.0} - \frac{t}{0.40} = \text{const}$ より $+x$ 向きに進む波を表す。`,
        },
        {
          id: "d",
          text: r`$y = 0.08\cos 2\pi\left(\frac{t}{0.40} + \frac{x}{2.0}\right)$`,
          isCorrect: false,
          trapReason: r`$t = 0,\ x = 0$ で $y = +0.08\text{ m}$ となり、初期波形 $y(0, 0) = 0$ と合わない。`,
        },
      ],
      coreExplanation: r`**初手**：与えられた $t = 0$ の波形 $y(x, 0)$ に対し、$-x$ 向きに速さ $v$ で進む波なら **$x$ を $x + vt$ に置換する**。

1. 波長は $\lambda = vT = 5.0 \times 0.40 = 2.0\text{ m}$ より、$y(x, 0) = 0.08\sin\left(\frac{2\pi x}{2.0}\right)$。
2. $x \to x + vt$ と置き換えると次式になる。
   $$y(x, t) = 0.08\sin 2\pi\left(\frac{x + 5.0t}{2.0}\right) = 0.08\sin 2\pi\left(\frac{t}{0.40} + \frac{x}{2.0}\right)$$

**検算**：
- $t = 0$ で $y = 0.08\sin(\pi x)$（$x = 0.50\text{ m}$ に山）。
- $\left.\frac{\partial y}{\partial t}\right|_{0,0} = +0.40\pi > 0$（右隣の山が $-x$ 進行で原点に来るため上昇）。`,
    },
    {
      variantId: "v3",
      question: r`振幅 $0.10\text{ m}$、周期 $T = 0.25\text{ s}$、波長 $\lambda = 1.0\text{ m}$ の正弦波が $x$ 軸の正の向きに進んでいる。時刻 $t = 0$ において原点 $x = 0$ の媒質が谷（$y = -0.10\text{ m}$）の位置にあるとき、波の式 $y(x, t)\text{ [m]}$ として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$y = -0.10\cos 2\pi\left(\frac{t}{0.25} + \frac{x}{1.0}\right)$`,
          isCorrect: false,
          trapReason: r`$\frac{t}{T} + \frac{x}{\lambda}$ の形は $x$ 軸の負の向きに進む波を表す。`,
        },
        {
          id: "b",
          text: r`$y = -0.10\cos 2\pi\left(\frac{t}{0.25} - \frac{x}{1.0}\right)$`,
          isCorrect: true,
          trapReason: r`$x = 0$ で $y(0, t) = -0.10\cos(8\pi t)$（$t = 0$ で谷）となり、$t \to t - x/v$ より $+x$ 向きに伝播する。`,
        },
        {
          id: "c",
          text: r`$y = -0.10\sin 2\pi\left(\frac{t}{0.25} - \frac{x}{1.0}\right)$`,
          isCorrect: false,
          trapReason: r`$x = 0,\ t = 0$ で $y = 0$ となり、谷 $y = -0.10\text{ m}$ の初期条件を満たさない。`,
        },
        {
          id: "d",
          text: r`$y = 0.10\cos 2\pi\left(\frac{t}{0.25} - \frac{x}{1.0}\right)$`,
          isCorrect: false,
          trapReason: r`$x = 0,\ t = 0$ で山（$y = +0.10\text{ m}$）となり、初期変位の符号が逆である。`,
        },
      ],
      coreExplanation: r`**初手**：原点 $x = 0$ が $t = 0$ で谷にある単振動を $-A\cos\!\left(\frac{2\pi t}{T}\right)$ と確定し、$+x$ 進行のため $t \to t - \frac{x}{v}$ に置換する。

1. $x = 0$ での振動式は $y(0, t) = -0.10\cos\left(\frac{2\pi t}{0.25}\right)$。
2. 速さ $v = \frac{\lambda}{T} = 4.0\text{ m/s}$ より $t \to t - \frac{x}{4.0}$ と置換する。

$$y(x, t) = -0.10\cos 2\pi\left(\frac{t}{0.25} - \frac{x}{1.0}\right)$$

**検算**：
- $x = 0,\ t = 0$ で $y = -0.10\text{ m}$（谷）。
- $t = 0,\ x = 0.50\text{ m}\ (=\lambda/2)$ で $y = -0.10\cos(-\pi) = +0.10\text{ m}$（山）。
- 位相一定条件 $\frac{t}{0.25} - \frac{x}{1.0} = \text{const}$ より $\frac{dx}{dt} = +4.0\text{ m/s}$。`,
    },
  ],
  "WA-03": [
    {
      variantId: "v2",
      question: r`時刻 $t = 0$ に、$(1.0\text{ m},\ 0)$、$(4.0\text{ m},\ +0.60\text{ m})$、$(5.0\text{ m},\ 0)$ を頂点とする非対称な三角形パルス波が、$x$ 軸の正の向きに速さ $v = 1.0\text{ m/s}$ で進んでいる。$x = 5.0\text{ m}$ が自由端のとき、時刻 $t = 2.0\text{ s}$ における位置 $x = 4.0\text{ m}$ の合成波の変位はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$-0.40\text{ m}$`,
          isCorrect: false,
          trapReason: r`折り返し時に上下反転して反射波を $-0.60\text{ m}$ としており、固定端反射の変位になっている。`,
        },
        {
          id: "b",
          text: r`$+0.80\text{ m}$`,
          isCorrect: true,
          trapReason: r`$t = 2.0\text{ s}$ での入射波 $y_{\text{in}}(4.0) = +0.20\text{ m}$ と、鏡像点 $x = 6.0\text{ m}$ の頂点 $+0.60\text{ m}$ を反転せず足した値。`,
        },
        {
          id: "c",
          text: r`$+0.40\text{ m}$`,
          isCorrect: false,
          trapReason: r`非対称パルスの左右を反転せずに折り返したため、$x = 4.0\text{ m}$ に入射波と同じ $+0.20\text{ m}$ を重ねている。`,
        },
        {
          id: "d",
          text: r`$+0.60\text{ m}$`,
          isCorrect: false,
          trapReason: r`自由端からの反射波のみの値であり、同じ位置にある入射波 $+0.20\text{ m}$ を加えていない。`,
        },
      ],
      coreExplanation: r`**初手**：非対称パルス波こそ、境界を越えた仮想波を「そのまま鏡のように左右反転して折り返す」手順が効く。

1. $t = 2.0\text{ s}$ の間に波は $vt = 2.0\text{ m}$ 右へ進み、仮想透過波の頂点は $(3.0,\ 0)$、$(6.0,\ +0.60)$、$(7.0,\ 0)$ へ移る。
2. 緩やかな左斜面 $[3.0,\ 6.0]$ の傾きは $\frac{0.60}{3.0} = +0.20\text{ m/m}$ より、$x = 4.0\text{ m}$ での入射波は
   $$y_{\text{in}}(4.0) = 0.20(4.0 - 3.0) = +0.20\text{ m}$$
3. $x = 4.0\text{ m}$ の自由端 $x = 5.0\text{ m}$ に対する鏡像点は $x_{\text{virt}} = 2(5.0) - 4.0 = 6.0\text{ m}$。ちょうど仮想波の頂点なので $y_{\text{virt}}(6.0) = +0.60\text{ m}$。
4. 自由端では上下反転しないため $y_{\text{ref}}(4.0) = +0.60\text{ m}$。

$$y(4.0) = +0.20 + 0.60 = +0.80\text{ m}$$`,
    },
    {
      variantId: "v3",
      question: r`波長 $\lambda = 2.0\text{ m}$ の連続な正弦波が $x$ 軸の正の向きに進み、$x = 5.0\text{ m}$ の固定端で完全に反射して定常波ができている。固定端 $x = 5.0\text{ m}$ に最も近い腹の位置と、固定端自身を除く最も近い節の位置の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`腹 $x = 5.0\text{ m}$、節 $x = 4.5\text{ m}$`,
          isCorrect: false,
          trapReason: r`境界 $x = 5.0\text{ m}$ を腹にしているが、固定端は常に変位 $0$ の節になる。`,
        },
        {
          id: "b",
          text: r`腹 $x = 4.0\text{ m}$、節 $x = 3.0\text{ m}$`,
          isCorrect: false,
          trapReason: r`節と腹の間隔を $\frac{\lambda}{2}$、節と節の間隔を $\lambda$ としており、定常波の間隔が2倍になっている。`,
        },
        {
          id: "c",
          text: r`腹 $x = 4.5\text{ m}$、節 $x = 3.5\text{ m}$`,
          isCorrect: false,
          trapReason: r`最も近い腹は合っているが、次の節は固定端から $\frac{\lambda}{2} = 1.0\text{ m}$ の $x = 4.0\text{ m}$ に存在する。`,
        },
        {
          id: "d",
          text: r`腹 $x = 4.5\text{ m}$、節 $x = 4.0\text{ m}$`,
          isCorrect: true,
          trapReason: r`固定端 $x = 5.0\text{ m}$ が節なので、$\frac{\lambda}{4} = 0.50\text{ m}$ 手前の $4.5\text{ m}$ が腹、$\frac{\lambda}{2} = 1.0\text{ m}$ 手前の $4.0\text{ m}$ が次の節。`,
        },
      ],
      coreExplanation: r`**初手**：固定端反射の定常波は「境界が必ず節」、節どうし・腹どうしの間隔が $\frac{\lambda}{2}$、節と腹の間隔が $\frac{\lambda}{4}$ から確定する。

1. $x = 5.0\text{ m}$ は固定端のため**節**。
2. $\lambda = 2.0\text{ m}$ より、$\frac{\lambda}{4} = 0.50\text{ m}$、$\frac{\lambda}{2} = 1.0\text{ m}$。
3. 固定端側から並べると、節 $5.0\text{ m}$ → **腹 $4.5\text{ m}$** → **節 $4.0\text{ m}$** → 腹 $3.5\text{ m}$ … となる。`,
    },
  ],
  "WA-04": [
    {
      variantId: "v2",
      question: r`両端が開いた長さ $L = 0.80\text{ m}$ の開管がある。両端それぞれに開口端補正 $\Delta x = 2.5\text{ cm}$ があり、音速を $V = 340\text{ m/s}$ とする。この開管で生じる基本振動数 $f_1$ と、2番目に低い固有振動数 $f_2$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_1 = 100\text{ Hz}$、$f_2 = 300\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`開管にもかかわらず閉管の条件（$\lambda_1 = 4L_{\text{eff}}$、奇数倍振動のみ）を適用している。`,
        },
        {
          id: "b",
          text: r`$f_1 = 212.5\text{ Hz}$、$f_2 = 425\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`両端の開口端補正 $2\Delta x = 0.05\text{ m}$ を含めず、管長 $L = 0.80\text{ m}$ のまま計算している。`,
        },
        {
          id: "c",
          text: r`$f_1 = 206\text{ Hz}$、$f_2 = 412\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`開管には開口端が2つあるため補正は $2\Delta x$ だが、$\Delta x$ を1回分しか加えていない。`,
        },
        {
          id: "d",
          text: r`$f_1 = 200\text{ Hz}$、$f_2 = 400\text{ Hz}$`,
          isCorrect: true,
          trapReason: r`実効長 $L_{\text{eff}} = 0.80 + 2(0.025) = 0.85\text{ m} = \frac{\lambda_1}{2}$ より $\lambda_1 = 1.70\text{ m}$、$f_1 = 200\text{ Hz}$。開管は全整数倍なので $f_2 = 400\text{ Hz}$。`,
        },
      ],
      coreExplanation: r`**初手**：開管は「両端が腹・開口端補正は両端分で $2\Delta x$・全整数倍振動（$1, 2, 3, \dots$）」を先に確定する。

1. 実効的な気柱の長さは両端の補正を足した値。
   $$L_{\text{eff}} = L + 2\Delta x = 0.80 + 2 \times 0.025 = 0.85\text{ m}$$
2. 基本振動は両端が腹（間に節1つ）なので $\frac{\lambda_1}{2} = L_{\text{eff}} \implies \lambda_1 = 1.70\text{ m}$。
   $$f_1 = \frac{V}{\lambda_1} = \frac{340}{1.70} = 200\text{ Hz}$$
3. 開管は2倍振動が存在するため、2番目に低い固有振動数は $f_2 = 2f_1 = 400\text{ Hz}$。`,
    },
    {
      variantId: "v3",
      question: r`振動数 $f = 850\text{ Hz}$ の音源を用いて閉管の気柱共鳴実験を行ったところ（音速 $V = 340\text{ m/s}$）、1回目の共鳴が管長 $L_1 = 8.5\text{ cm}$ で観測された。同じ音源のまま水面をさらに下げたとき、3回目に共鳴する管長 $L_3$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$42.5\text{ cm}$`,
          isCorrect: false,
          trapReason: r`開口端補正 $\Delta x$ を含まず $L_3 = 5L_1$ としており、実際の補正分 $4\Delta x = 6.0\text{ cm}$ だけ短くなっている。`,
        },
        {
          id: "b",
          text: r`$48.5\text{ cm}$`,
          isCorrect: true,
          trapReason: r`$\lambda = \frac{340}{850} = 0.40\text{ m}$ より隣接間隔 $\Delta L = \frac{\lambda}{2} = 20\text{ cm}$。$L_3 = L_1 + 2\Delta L = 48.5\text{ cm}$。`,
        },
        {
          id: "c",
          text: r`$28.5\text{ cm}$`,
          isCorrect: false,
          trapReason: r`これは $L_1 + \Delta L$ で求まる2回目の共鳴長 $L_2$（実効長 $\frac{3\lambda}{4}$）である。`,
        },
        {
          id: "d",
          text: r`$50.0\text{ cm}$`,
          isCorrect: false,
          trapReason: r`これは実効長 $\frac{5\lambda}{4}$ の値であり、開口端補正 $\Delta x = 1.5\text{ cm}$ を引いていない。`,
        },
      ],
      coreExplanation: r`**初手**：$L_3 = 5L_1$ は開口端補正 $\Delta x$ が $0$ のときしか成り立たない。必ず $\Delta L = \frac{\lambda}{2}$ を足し上げて求める。

1. 波長は $\lambda = \frac{V}{f} = \frac{340}{850} = 0.40\text{ m} = 40\text{ cm}$。
2. 隣接する共鳴位置の間隔は $\Delta L = \frac{\lambda}{2} = 20\text{ cm}$。
3. 1回目から3回目へは $\Delta L$ が2区間分なので、$\Delta x$ を一度も計算せずに次式で確定する。

$$L_3 = L_1 + 2\Delta L = 8.5 + 2 \times 20 = 48.5\text{ cm}$$

検算：$\Delta x = \frac{\lambda}{4} - L_1 = 10.0 - 8.5 = 1.5\text{ cm}$ より、$L_3 + \Delta x = 50.0\text{ cm} = \frac{5\lambda}{4}$。`,
    },
  ],
  "WA-05": [
    {
      variantId: "v2",
      question: r`振動数 $f_A = 512\text{ Hz}$ のおんさ A と、振動数がわからないおんさ B を同時に鳴らすと、1秒間に $3$ 回のうなりが生じた。次におんさ B の先端に小さなテープを貼って再び A と同時に鳴らしたところ、うなりが1秒間に $5$ 回に増えた。テープを貼る前のおんさ B の振動数 $f_B$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$515\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`おんさに質量を付けると固有振動数が下がるため、$515\text{ Hz}$ なら $512\text{ Hz}$ に近づきうなりは $3$ 回より減るはず。`,
        },
        {
          id: "b",
          text: r`$509\text{ Hz}$`,
          isCorrect: true,
          trapReason: r`2候補 $509\text{ Hz},\ 515\text{ Hz}$ のうち、テープ貼付による振動数低下で $512\text{ Hz}$ から遠ざかるのは $509\text{ Hz}$。`,
        },
        {
          id: "c",
          text: r`$507\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`これはテープを貼った後の振動数（$512 - 5$）であり、貼る前の値ではない。`,
        },
        {
          id: "d",
          text: r`$517\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`テープ貼付後のうなり $5\text{ Hz}$ を基準振動数に足してしまっている。`,
        },
      ],
      coreExplanation: r`**初手**：うなり $3\text{ Hz}$ から $f_B$ の2候補を先に並べ、テープ貼付（質量増加）による振動数の低下方向で絞る。

1. 貼付前の候補は $f_B = 512 \pm 3 = 509\text{ Hz}$ または $515\text{ Hz}$。
2. 質量が増えると振動しやすさ（固有振動数）は**低下**する。
3. 振動数が下がって $512\text{ Hz}$ との差が $3\text{ Hz} \to 5\text{ Hz}$ に広がる（遠ざかる）のは、もともと低かった **$509\text{ Hz}$** だけである。`,
    },
    {
      variantId: "v3",
      question: r`張力を一定に保った弦の長さ $l_0 = 0.60\text{ m}$ の部分の基本振動と、振動数 $300\text{ Hz}$ のおんさを同時に鳴らすと $6\text{ Hz}$ のうなりが聞こえた。張力を変えずに弦の長さを $l = 0.612\text{ m}$ にわずかに伸ばしたところ、うなりが消えて一致した。元の長さ $l_0$ での基本振動数 $f_1$ と、弦を伝わる横波の速さ $v$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_1 = 294\text{ Hz}$、$v = 352.8\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`弦を長くすると振動数は下がるため、$294\text{ Hz}$ から伸ばしても $300\text{ Hz}$ には一致しない。`,
        },
        {
          id: "b",
          text: r`$f_1 = 306\text{ Hz}$、$v = 183.6\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`基本振動の波長を $\lambda = 2l_0$ ではなく $\lambda = l_0$ として速さ $v$ を計算している。`,
        },
        {
          id: "c",
          text: r`$f_1 = 294\text{ Hz}$、$v = 176.4\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`長さ変化による振動数の増減方向と、基本振動の波長 $\lambda = 2l_0$ の両方が合っていない。`,
        },
        {
          id: "d",
          text: r`$f_1 = 306\text{ Hz}$、$v = 367.2\text{ m/s}$`,
          isCorrect: true,
          trapReason: r`弦を伸ばすと $f$ が減って $300\text{ Hz}$ に合うため $f_1 = 306\text{ Hz}$。速さは $v = 2l_0 f_1 = 2(0.60)(306) = 367.2\text{ m/s}$。`,
        },
      ],
      coreExplanation: r`**初手**：2候補 $294\text{ Hz},\ 306\text{ Hz}$ を出したうえで、$f_1 = \frac{v}{2l}$ より「$l$ 増 $\implies f_1$ 減」で確定する。

1. うなり $6\text{ Hz}$ より $f_1 = 300 \pm 6 = 294\text{ Hz}$ または $306\text{ Hz}$。
2. 弦を $0.60\text{ m} \to 0.612\text{ m}$ に伸ばすと振動数は下がるので、$300\text{ Hz}$ に一致できるのは **$f_1 = 306\text{ Hz}$**（検算：$306 \times \frac{0.60}{0.612} = 300\text{ Hz}$）。
3. 基本振動では $\frac{\lambda}{2} = l_0$ なので $\lambda = 2l_0 = 1.20\text{ m}$。
   $$v = f_1 \lambda = 306 \times 1.20 = 367.2\text{ m/s}$$`,
    },
  ],
  "WA-06": [
    {
      variantId: "v2",
      question: r`振動数 $f_0 = 765\text{ Hz}$ の静止音源から出た音波（音速 $V = 340\text{ m/s}$）が、音源から遠ざかる向きに速さ $u = 20\text{ m/s}$ で動く反射板で反射され、音源の位置の静止観測者に届いた。反射音の振動数 $f''$ を表す式と、その数値の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{V - 2u}{V}f_0$（$675\text{ Hz}$）`,
          isCorrect: false,
          trapReason: r`分子で $2u$ を引く式になっており、反射板が動く音源として再放射する際の分母 $V + u$ の効果が反映されていない。`,
        },
        {
          id: "b",
          text: r`$\frac{V - u}{V}f_0$（$720\text{ Hz}$）`,
          isCorrect: false,
          trapReason: r`反射板が受け取る1段階目の振動数 $f'$ で計算を止めており、再放射時の2段階目が抜けている。`,
        },
        {
          id: "c",
          text: r`$\frac{V - u}{V + u}f_0$（$680\text{ Hz}$）`,
          isCorrect: true,
          trapReason: r`①遠ざかる観測者 $f' = \frac{320}{340} \times 765 = 720\text{ Hz}$、②遠ざかる音源 $f'' = \frac{340}{360} \times 720 = 680\text{ Hz}$。`,
        },
        {
          id: "d",
          text: r`$\frac{V}{V + u}f_0$（$722.5\text{ Hz}$）`,
          isCorrect: false,
          trapReason: r`$f' = f_0$ とみなし、再放射の段階だけを考えている。`,
        },
      ],
      coreExplanation: r`**初手**：遠ざかる反射板も「①受信→②再放射」の2段階で符号を確定する。

1. **1段階目（遠ざかる観測者）**：
   $$f' = \frac{V - u}{V}f_0 = \frac{340 - 20}{340} \times 765 = \frac{16}{17} \times 765 = 720\text{ Hz}$$
2. **2段階目（遠ざかる音源）**：
   $$f'' = \frac{V}{V + u}f' = \frac{340}{340 + 20} \times 720 = \frac{17}{18} \times 720 = 680\text{ Hz}$$

合体すると $f'' = \frac{V - u}{V + u}f_0$ となり、近づく場合と分子・分母の符号がちょうど反転する。`,
    },
    {
      variantId: "v3",
      question: r`一直線上に音源 $\text{S}$、静止観測者 $\text{O}$、反射板 $\text{W}$ がこの順に並んでいる。$\text{S}$（固有振動数 $f_0$）は $\text{W}$ に向かって速さ $v_s$ で進み、$\text{W}$ は $\text{S}$ から遠ざかる向きに速さ $u$ で進んでいる（音速を $V$ とし、$v_s < V,\ u < V$）。$\text{W}$ で反射されて $\text{O}$ に届く音波の振動数 $f''$ はどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{V(V - u)}{(V + u)(V - v_s)}f_0$`,
          isCorrect: true,
          trapReason: r`① $\text{W}$ 受信時は $f' = \frac{V - u}{V - v_s}f_0$、② $\text{W}$ から $\text{O}$ へは遠ざかる音源として $f'' = \frac{V}{V + u}f'$。`,
        },
        {
          id: "b",
          text: r`$\frac{V - u}{V - v_s}f_0$`,
          isCorrect: false,
          trapReason: r`反射板 $\text{W}$ が受け取る振動数 $f'$ であり、$\text{W}$ が動く音源として $\text{O}$ へ返す2段階目が抜けている。`,
        },
        {
          id: "c",
          text: r`$\frac{V(V + u)}{(V - u)(V - v_s)}f_0$`,
          isCorrect: false,
          trapReason: r`反射板の速度 $u$ の符号が逆であり、$\text{S}$ に近づく反射板の式になっている。`,
        },
        {
          id: "d",
          text: r`$\frac{V(V - u)}{(V + u)(V + v_s)}f_0$`,
          isCorrect: false,
          trapReason: r`音源 $\text{S}$ は反射板へ近づく向きに進むため、分母は $V + v_s$ ではなく $V - v_s$ である。`,
        },
      ],
      coreExplanation: r`**初手**：音源も動く場合は、1段階目で音源と反射板の両方の動きを、2段階目で反射板と観測者の動きだけを入れる。

1. **1段階目（$\text{S} \to \text{W}$ の伝播）**：音源 $\text{S}$ は近づく（分母 $V - v_s$）、観測者 $\text{W}$ は遠ざかる（分子 $V - u$）。
   $$f' = \frac{V - u}{V - v_s}f_0$$
2. **2段階目（$\text{W} \to \text{O}$ の反射波）**：音源 $\text{W}$ は静止観測者 $\text{O}$ から遠ざかる（分母 $V + u$、分子 $V$）。
   $$f'' = \frac{V}{V + u}f' = \frac{V(V - u)}{(V + u)(V - v_s)}f_0$$

極限検算：$u = v_s$ なら $f' = f_0$ となり、$f'' = \frac{V}{V + u}f_0$ に帰着する。`,
    },
  ],
  "WA-07": [
    {
      variantId: "v2",
      question: r`振動数 $f_0 = 640\text{ Hz}$ の静止音源 $\text{S}$ に対し、観測者 $\text{O}$ が速さ $v_o = 40\text{ m/s}$ で移動している。ある瞬間、$\text{O}$ の進む向きは $\text{O}$ から $\text{S}$ へ向かう音線と $60^\circ$ の角をなしていた（$\text{S}$ に近づく向き）。同時に $\text{O}$ から $\text{S}$ へ向かう向きに速さ $w = 20\text{ m/s}$ の風が吹いている（無風時の音速 $V = 340\text{ m/s}$）。この瞬間 $\text{O}$ が聞く振動数 $f$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$680\text{ Hz}$`,
          isCorrect: true,
          trapReason: r`音は $\text{S} \to \text{O}$ へ逆風なので対地音速は $V - w = 320\text{ m/s}$。$v_o\cos 60^\circ = 20\text{ m/s}$ より $f = \frac{320 + 20}{320} \times 640 = 680\text{ Hz}$。`,
        },
        {
          id: "b",
          text: r`$720\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`観測者の速さ $v_o = 40\text{ m/s}$ を音線方向へ射影せず、$\cos 60^\circ = \frac{1}{2}$ を掛けていない。`,
        },
        {
          id: "c",
          text: r`$600\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`観測者が音源へ近づく向きなのに、分子を $V_{\text{eff}} - v_o\cos 60^\circ$ としている。`,
        },
        {
          id: "d",
          text: r`$640\text{ Hz}$`,
          isCorrect: false,
          trapReason: r`空気系に移った際、観測者の速度から風速を引いた一方、静止音源が空気に対して動く効果を反映していない。`,
        },
      ],
      coreExplanation: r`**初手**：音は $\text{S} \to \text{O}$ へ伝わるのに対し風は $\text{O} \to \text{S}$ の逆向きなので、有効音速は $V_{\text{eff}} = V - w$。観測者速度は音線成分 $v_o\cos 60^\circ$ だけを使う。

1. 有効音速：$V_{\text{eff}} = 340 - 20 = 320\text{ m/s}$。
2. 観測者の $\text{S}$ 向き速度成分：$v_o\cos 60^\circ = 40 \times \frac{1}{2} = 20\text{ m/s}$。
3. 静止音源・近づく観測者の式へ代入する。

$$f = \frac{V_{\text{eff}} + v_o\cos 60^\circ}{V_{\text{eff}}}f_0 = \frac{320 + 20}{320} \times 640 = 680\text{ Hz}$$

検算（風に乗った空気系）：音速 $340\text{ m/s}$、$\text{O}$ の音線方向の速度成分は $0$（$20 - 20 = 0$）、$\text{S}$ が $\text{O}$ へ速さ $20\text{ m/s}$ で近づくため $\frac{340}{340 - 20} \times 640 = 680\text{ Hz}$。`,
    },
    {
      variantId: "v3",
      question: r`一定の速さ $v_s$ で直線上を進む音源（固有振動数 $f_0$）と、その直線から距離 $h > 0$ 離れた静止観測者 $\text{O}$ がある（無風、音速 $V$、$v_s < V$）。音源が $\text{O}$ への最接近点（垂線の足）を通過する瞬間に「発した音」を $\text{O}$ が聞くときの振動数 $f_1$ と、音源が最接近点を通過する瞬間に「ちょうど $\text{O}$ が聞いている音」の振動数 $f_2$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_1 = \frac{V}{V - v_s}f_0$、$f_2 = f_0$`,
          isCorrect: false,
          trapReason: r`最接近点で発する音の視線方向成分は $v_s\cos 90^\circ = 0$ であり、音が届く時刻の遅れも逆に捉えている。`,
        },
        {
          id: "b",
          text: r`$f_1 = f_0$、$f_2 = f_0$`,
          isCorrect: false,
          trapReason: r`最接近点を通過した瞬間に聞こえる音は、時間 $h/V$ より前に近づきながら発した音であり、$f_0$ より高い。`,
        },
        {
          id: "c",
          text: r`$f_1 = f_0$、$f_2 > f_0$`,
          isCorrect: true,
          trapReason: r`発射時に $\theta = 90^\circ$ の音は $f_1 = f_0$。通過瞬間に届く音はそれ以前（$\theta < 90^\circ$、接近中）に出た音なので $f_2 > f_0$。`,
        },
        {
          id: "d",
          text: r`$f_1 > f_0$、$f_2 = f_0$`,
          isCorrect: false,
          trapReason: r`音の伝播に有限の時間 $\frac{h}{V}$ がかかる点が、$f_1$ と $f_2$ で入れ替わっている。`,
        },
      ],
      coreExplanation: r`**初手**：「その瞬間に**発した**音」と「その瞬間に**聞こえる**音」は、音の伝播時間分だけ対応する発射位置が異なる。

1. **最接近点で発した音（$f_1$）**：速度ベクトルと音線が直交（$\theta = 90^\circ$）するため視線成分は $v_s\cos 90^\circ = 0$。よって $f_1 = f_0$（これは通過から $\frac{h}{V}$ 後に聞こえる）。
2. **通過瞬間に聞いている音（$f_2$）**：斜めの距離を伝わる時間 $\frac{h}{\sqrt{V^2 - v_s^2}}$ だけ**前**の位置（音源がまだ近づいていた $\theta < 90^\circ$ の区間）で発射された音なので、$v_s\cos\theta > 0$ より **$f_2 > f_0$**。`,
    },
  ],
  "WA-08": [
    {
      variantId: "v2",
      question: r`距離 $d = 5.0\text{ m}$ 離れた2つの波源 $\text{S}_1,\ \text{S}_2$ が、逆位相・同じ振動数で波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。線分 $\text{S}_1\text{S}_2$ 上で、両端 $\text{S}_1,\ \text{S}_2$ を除く区間にできる腹の個数と節の個数の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`腹 $5$ 個、節 $4$ 個`,
          isCorrect: false,
          trapReason: r`同位相のときの腹・節の条件式を適用しており、腹と節が入れ替わっている。`,
        },
        {
          id: "b",
          text: r`腹 $6$ 個、節 $5$ 個`,
          isCorrect: false,
          trapReason: r`$|r_1 - r_2| = 5.0\text{ m} = 2.5\lambda$ を満たす両端 $\text{S}_1,\ \text{S}_2$ まで腹に含めている。`,
        },
        {
          id: "c",
          text: r`腹 $2$ 個、節 $3$ 個`,
          isCorrect: false,
          trapReason: r`片側（$r_1 \ge r_2$）だけを数えており、反対側の対称な腹・節が抜けている。`,
        },
        {
          id: "d",
          text: r`腹 $4$ 個、節 $5$ 個`,
          isCorrect: true,
          trapReason: r`逆位相で $|r_1 - r_2| < 5.0\text{ m}$。腹は $r_1 - r_2 = \pm 1, \pm 3\text{ m}$ の4個、節は $0, \pm 2, \pm 4\text{ m}$ の5個。`,
        },
      ],
      coreExplanation: r`**初手**：逆位相では「腹と節の条件が同位相と反転する」と最初に書き換え、$|r_1 - r_2| < 5.0\text{ m}$ を解く。

$\text{S}_1$ を原点、$\text{S}_2$ を $x = 5.0\text{ m}$ に置くと、$0 < x < 5.0$ で $r_1 - r_2 = 2x - 5.0$ は $-5.0 < r_1 - r_2 < 5.0$ を動く。

1. **腹（逆位相）**：$r_1 - r_2 = \left(m + \frac{1}{2}\right)\lambda = 2m + 1$
   $$-5.0 < r_1 - r_2 < 5.0 \implies r_1 - r_2 = -3,\ -1,\ +1,\ +3 \quad (\mathbf{4}\text{ 個})$$
   （$\pm 5.0$ は端点 $\text{S}_1,\ \text{S}_2$ のため除外。）
2. **節（逆位相）**：$r_1 - r_2 = m\lambda = 2m$
   $$-5.0 < r_1 - r_2 < 5.0 \implies r_1 - r_2 = -4,\ -2,\ 0,\ +2,\ +4 \quad (\mathbf{5}\text{ 個})$$`,
    },
    {
      variantId: "v3",
      question: r`距離 $d = 6.0\text{ m}$ 離れた2つの同位相の波源 $\text{S}_1,\ \text{S}_2$ が、波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。2波源の中点を中心とし、$\text{S}_1\text{S}_2$ を十分に取り囲む大きな円周（半径 $R \gg d$）上で観測される腹（強め合う点）の総数はいくつか。`,
      choices: [
        {
          id: "a",
          text: r`$12$ 個`,
          isCorrect: true,
          trapReason: r`直線1本と双曲線の分枝4本（$m = 0, \pm 1, \pm 2$）が各2交点で10個、さらに延長線上の半直線（$m = \pm 3$）が各1交点で2個、計12個。`,
        },
        {
          id: "b",
          text: r`$10$ 個`,
          isCorrect: false,
          trapReason: r`線分端の外側へ延びる半直線 $|r_1 - r_2| = d$（$m = \pm 3$）上の2交点が抜けている。`,
        },
        {
          id: "c",
          text: r`$14$ 個`,
          isCorrect: false,
          trapReason: r`$m = \pm 3$ の延長線はそれぞれ半直線1本（円周との交点1個）なのに、双曲線と同じ2交点として数えている。`,
        },
        {
          id: "d",
          text: r`$6$ 個`,
          isCorrect: false,
          trapReason: r`半円周分（$0 \le \theta < \pi$）だけを数えており、反対側の対称交点が抜けている。`,
        },
      ],
      coreExplanation: r`**初手**：大きな円周上では延長線（$|r_1 - r_2| = d$）も交わるため不等号は $\le d$。ただし $m = 0, \pm 1, \pm 2$ と端の $m = \pm 3$ で交点数が違う点に注意する。

中点から $\text{S}_2$ の向きを $\theta = 0$ とすると、遠方（方位角 $\theta$）での経路差は $r_1 - r_2 \approx d\cos\theta = 6.0\cos\theta$。強め合い条件 $6.0\cos\theta = 2.0m$ より $\cos\theta = \frac{m}{3}$。

1. $m = 0,\ \pm 1,\ \pm 2$（$|\cos\theta| < 1$）：$0 \le \theta < 2\pi$ にそれぞれ **$2$ 解**ずつ $\implies 5 \times 2 = 10$ 個。
2. $m = +3$（$\cos\theta = +1$）：$\theta = 0$ の **$1$ 解**のみ。
3. $m = -3$（$\cos\theta = -1$）：$\theta = \pi$ の **$1$ 解**のみ。

したがって円周上の腹の総数は $10 + 1 + 1 = \mathbf{12}$ **個**。`,
    },
  ],
  "WA-09": [
    {
      variantId: "v2",
      question: r`屈折率 $n_1 = \frac{4}{3}$ の水から屈折率 $n_2 = \frac{3}{2}$ のガラスへ、入射角 $\theta_1 = 80^\circ$ の非常に浅い角度で光を入射させる。境界面での光のふるまいとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`全反射は起こらず、屈折角は $\theta_2 < \theta_1$ となる`,
          isCorrect: true,
          trapReason: r`$n_1 < n_2$（小→大）のため全反射は起こらない。スネルの法則より $\sin\theta_2 = \frac{8}{9}\sin 80^\circ < \sin\theta_1$ なので $\theta_2 < \theta_1$。`,
        },
        {
          id: "b",
          text: r`$\sin\theta_c = \frac{8}{9}$ を超えているため、水とガラスの境界面で全反射する`,
          isCorrect: false,
          trapReason: r`全反射は屈折率の大→小でのみ起きる。水からガラス（小→大）では任意の入射角で臨界角は存在しない。`,
        },
        {
          id: "c",
          text: r`全反射は起こらず、屈折角は $\theta_2 > \theta_1$ となる`,
          isCorrect: false,
          trapReason: r`$n_1 < n_2$ より $\sin\theta_2 = \frac{n_1}{n_2}\sin\theta_1 < \sin\theta_1$ となるため、法線側へ折れて $\theta_2 < \theta_1$。`,
        },
        {
          id: "d",
          text: r`$\sin\theta_1 > \frac{2}{3}$ のため、ガラスへ入る前に全反射する`,
          isCorrect: false,
          trapReason: r`$\frac{2}{3} = \frac{1}{n_2}$ はガラスから空気へ出るときの臨界角の正弦であり、水→ガラスの入射条件とは無関係。`,
        },
      ],
      coreExplanation: r`**初手**：スネルの法則を書く前に、まず屈折率の大小方向を確認する。

1. $n_1 = \frac{4}{3} < n_2 = \frac{3}{2}$（小→大）なので、**全反射は絶対に起こらない**。
2. スネルの法則より次式が成り立つ。
   $$\sin\theta_2 = \frac{n_1}{n_2}\sin\theta_1 = \frac{4/3}{3/2}\sin 80^\circ = \frac{8}{9}\sin 80^\circ$$
3. $\sin 80^\circ < 1$ なので $\sin\theta_2 < \frac{8}{9} < 1$ を満たす実角 $\theta_2$ が必ず存在し、光は法線側へ折れて（$\theta_2 < \theta_1$）ガラスへ屈折する。`,
    },
    {
      variantId: "v3",
      question: r`空気中（$n_0 = 1.0$）に置かれた屈折率 $n = \frac{\sqrt{5}}{2}$ の直方体ガラスの左の端面に、入射角 $\theta_0$ で光を入射させる。屈折角 $r$ でガラス内へ入った光が上の側面で全反射して外へ漏れないための $\theta_0$ の条件はどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\sin\theta_0 \le \frac{2}{\sqrt{5}}$`,
          isCorrect: false,
          trapReason: r`上の側面の臨界角条件 $\sin i' \ge \frac{1}{n}$ をそのまま左の端面の入射角 $\theta_0$ の上限式として用いている。`,
        },
        {
          id: "b",
          text: r`$\sin\theta_0 \le \frac{1}{\sqrt{5}}$`,
          isCorrect: false,
          trapReason: r`ガラス内部の屈折角 $r$ に対する上限 $\sin r \le \frac{1}{\sqrt{5}}$ であり、スネルの法則で空気側の $\theta_0$ へ戻していない。`,
        },
        {
          id: "c",
          text: r`$\sin\theta_0 \ge \frac{1}{2}$`,
          isCorrect: false,
          trapReason: r`$\theta_0$ が大きいほど上の側面への入射角 $i' = 90^\circ - r$ が小さくなり全反射しにくくなるため、不等号の向きが逆。`,
        },
        {
          id: "d",
          text: r`$\sin\theta_0 \le \frac{1}{2}$`,
          isCorrect: true,
          trapReason: r`上の側面での全反射 $\cos r \ge \frac{1}{n}$ に $\sin r = \frac{\sin\theta_0}{n}$ を代入すると $\sin^2\theta_0 \le n^2 - 1 = \frac{1}{4}$。`,
        },
      ],
      coreExplanation: r`**初手**：左の端面と上の側面は直交するため、上の側面への入射角は $i' = 90^\circ - r$。よって全反射条件は $\sin i' = \cos r \ge \frac{1}{n}$ となる。

1. **左の端面でのスネルの法則**：$\sin\theta_0 = n\sin r \implies \sin r = \frac{\sin\theta_0}{n}$。
2. **上の側面での全反射条件**：
   $$\cos^2 r = 1 - \frac{\sin^2\theta_0}{n^2} \ge \frac{1}{n^2} \implies \sin^2\theta_0 \le n^2 - 1$$
3. $n = \frac{\sqrt{5}}{2}$ より $n^2 - 1 = \frac{5}{4} - 1 = \frac{1}{4}$。

$$\sin\theta_0 \le \frac{1}{2} \iff \theta_0 \le 30^\circ$$`,
    },
  ],
  "WA-10": [
    {
      variantId: "v2",
      question: r`空気中で行うヤングの実験で、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を用いる。下側のスリット $\text{S}_2$ の直前に屈折率 $n = 1.6$ の透明薄膜を差し込んだところ、中央明線が下向き（$\text{S}_2$ 側）に明線間隔の $4$ 倍だけ移動した。薄膜の厚さ $t$ と、薄膜挿入後の明線間隔の変化として正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$t = 1.5\ \mu\text{m}$、明線間隔は変化しない`,
          isCorrect: false,
          trapReason: r`光学距離の増加量を $(n - 1)t$ ではなく $nt = 4\lambda$ と置いて計算している。`,
        },
        {
          id: "b",
          text: r`$t = 2.4\ \mu\text{m}$、明線間隔は変化しない`,
          isCorrect: false,
          trapReason: r`$(n - 1)$ を掛けずに $t = 4\lambda = 2.4\ \mu\text{m}$ としている。`,
        },
        {
          id: "c",
          text: r`$t = 4.0\ \mu\text{m}$、明線間隔は $\frac{1}{1.6}$ 倍になる`,
          isCorrect: false,
          trapReason: r`空間全体を屈折率 $1.6$ の媒質で満たした場合と異なり、片側スリットへの薄膜挿入では明線間隔は変わらない。`,
        },
        {
          id: "d",
          text: r`$t = 4.0\ \mu\text{m}$、明線間隔は変化しない`,
          isCorrect: true,
          trapReason: r`$(1.6 - 1)t = 4(6.0 \times 10^{-7})$ より $t = 4.0\ \mu\text{m}$。光路差に定数が加わるだけなので間隔は不変。`,
        },
      ],
      coreExplanation: r`**初手**：片側スリットへの薄膜挿入は、干渉条件に定数 $(n - 1)t$ を加えるだけであり、全体の縞が平行移動する。

1. $4$ 本分の移動条件より：
   $$(n - 1)t = 4\lambda \implies 0.6t = 4 \times 6.0 \times 10^{-7} = 2.4 \times 10^{-6}\text{ m} \implies t = 4.0\ \mu\text{m}$$
2. スクリーン位置 $x$ に関する条件は $\frac{dx}{L} + (n - 1)t = m\lambda$ となるため、隣接明線の間隔 $\Delta x = \frac{L\lambda}{d}$ は**変化しない**。`,
    },
    {
      variantId: "v3",
      question: r`ヤングの実験装置全体を屈折率 $n_w = \frac{4}{3}$ の水中に沈め、さらに上側スリット $\text{S}_1$ の直前に屈折率 $n_g = \frac{3}{2}$、厚さ $t$ の薄いガラス板を入れた。空気中での実験と比べたときの、中央明線の移動向き・光路差の変化分（空気換算）、および明線間隔の倍率の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`下向き（$\text{S}_2$ 側）に移動、光路差変化 $(n_g - n_w)t = \frac{1}{6}t$、明線間隔 $\frac{3}{4}$ 倍`,
          isCorrect: false,
          trapReason: r`$n_g > n_w$ なので $\text{S}_1$ 側の光路長が増えており、中央明線は $\text{S}_1$ 側（上向き）へ引き寄せられる。`,
        },
        {
          id: "b",
          text: r`上向き（$\text{S}_1$ 側）に移動、光路差変化 $(n_g - 1)t = \frac{1}{2}t$、明線間隔 $\frac{3}{4}$ 倍`,
          isCorrect: false,
          trapReason: r`周囲が空気ではなく水（$n_w = \frac{4}{3}$）であるため、ガラス板に置き換わるのは空気 $t$ ではなく水 $t$ である。`,
        },
        {
          id: "c",
          text: r`上向き（$\text{S}_1$ 側）に移動、光路差変化 $(n_g - n_w)t = \frac{1}{6}t$、明線間隔 $\frac{3}{4}$ 倍`,
          isCorrect: true,
          trapReason: r`水 $t$ がガラス $t$ に替わり $\text{S}_1$ の光路が $(n_g - n_w)t = \frac{1}{6}t$ 増加。水中波長 $\frac{\lambda_0}{n_w}$ より間隔は $\frac{3}{4}$ 倍。`,
        },
        {
          id: "d",
          text: r`上向き（$\text{S}_1$ 側）に移動、光路差変化 $(n_g - n_w)t = \frac{1}{6}t$、明線間隔 $\frac{4}{3}$ 倍`,
          isCorrect: false,
          trapReason: r`水中では波長が $n_w$ 倍ではなく $\frac{1}{n_w} = \frac{3}{4}$ 倍に縮むため、明線間隔も狭くなる。`,
        },
      ],
      coreExplanation: r`**初手**：水中にある装置へガラス板を入れるときは、「周囲の媒質（水）の光学距離 $n_w t$」を「ガラスの光学距離 $n_g t$」で置き換える。

1. $\text{S}_1$ 側の光路差増分（空気換算）：
   $$\Delta L = (n_g - n_w)t = \left(\frac{3}{2} - \frac{4}{3}\right)t = \frac{1}{6}t > 0$$
2. $\Delta L > 0$ より $\text{S}_1$ 側が光学的に長くなるため、中央明線は**上向き（$\text{S}_1$ 側）**へ移動する。
3. 装置全体が水中にあるため波長は $\lambda_w = \frac{\lambda_0}{n_w} = \frac{3}{4}\lambda_0$ となり、明線間隔は $\Delta x' = \frac{L\lambda_w}{d} = \frac{3}{4}\Delta x$ に縮む。`,
    },
  ],
  "WA-11": [
    {
      variantId: "v2",
      question: r`$1\text{ mm}$ あたり $1000$ 本の溝が刻まれた回折格子に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射する。格子から $L = 1.0\text{ m}$ 離れた平行な平板スクリーン上で、$1$ 次の明点（$m = 1$）ができる位置の中心からの距離 $x_1$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$x_1 = 0.60\text{ m}$`,
          isCorrect: false,
          trapReason: r`微小角近似 $\tan\theta \approx \sin\theta$ を使って $\frac{L\lambda}{d} = 0.60\text{ m}$ としているが、$\sin\theta_1 = 0.60$ では近似が成り立たない。`,
        },
        {
          id: "b",
          text: r`$x_1 = 0.75\text{ m}$`,
          isCorrect: true,
          trapReason: r`$d = 1.0 \times 10^{-6}\text{ m}$ より $\sin\theta_1 = 0.60$、$\cos\theta_1 = 0.80$、$\tan\theta_1 = \frac{3}{4} = 0.75$ となり $x_1 = L\tan\theta_1 = 0.75\text{ m}$。`,
        },
        {
          id: "c",
          text: r`$x_1 = 0.80\text{ m}$`,
          isCorrect: false,
          trapReason: r`$\tan\theta_1 = \frac{\sin\theta_1}{\cos\theta_1}$ ではなく $\cos\theta_1 = 0.80$ をそのまま $L$ に掛けている。`,
        },
        {
          id: "d",
          text: r`$x_1 = 1.33\text{ m}$`,
          isCorrect: false,
          trapReason: r`$\tan\theta_1 = \frac{3}{4}$ の逆数 $\frac{4}{3}$ を $L$ に掛けてしまっている。`,
        },
      ],
      coreExplanation: r`**初手**：回折格子では $\sin\theta$ が大きくなるため、$\sin\theta \approx \tan\theta$ を使わずに正確な三角比で $x_1 = L\tan\theta_1$ を出す。

1. 格子定数：$d = \frac{1.0 \times 10^{-3}\text{ m}}{1000} = 1.0 \times 10^{-6}\text{ m}$。
2. $m = 1$ の回折角：
   $$\sin\theta_1 = \frac{\lambda}{d} = \frac{6.0 \times 10^{-7}}{1.0 \times 10^{-6}} = 0.60 = \frac{3}{5}$$
3. $3$-$4$-$5$ の直角三角形より $\cos\theta_1 = \frac{4}{5}$、$\tan\theta_1 = \frac{3}{4} = 0.75$。

$$x_1 = L\tan\theta_1 = 1.0 \times 0.75 = 0.75\text{ m}$$

（微小角近似の $0.60\text{ m}$ と比べると $20\%$ 以上もの大きな差が出る。）`,
    },
    {
      variantId: "v3",
      question: r`$1\text{ mm}$ あたり $400$ 本の溝がある回折格子に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射し、格子から距離 $L$ の平行な十分に広い平板スクリーンに映す。観測できる明点の総数（$0$ 次を含む）と、最も外側（最大次数）の明点の位置の比 $\frac{x_{\max}}{L}$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$9$ 本、$\frac{x_{\max}}{L} = 0.96$`,
          isCorrect: false,
          trapReason: r`$\sin\theta_4 = 0.96$ のように $90^\circ$ に近い大角度に対して $\tan\theta_4 \approx \sin\theta_4$ と近似してしまっている。`,
        },
        {
          id: "b",
          text: r`$11$ 本、$\frac{x_{\max}}{L} = 1.2$`,
          isCorrect: false,
          trapReason: r`$m = \pm 5$ は $\sin\theta_5 = 1.2 > 1$ となり回折条件の解が存在しない。`,
        },
        {
          id: "c",
          text: r`$5$ 本、$\frac{x_{\max}}{L} = \frac{24}{7}$`,
          isCorrect: false,
          trapReason: r`$\frac{x_{\max}}{L}$ は正確だが、明点数を $m \ge 0$ の片側しか数えていない。`,
        },
        {
          id: "d",
          text: r`$9$ 本、$\frac{x_{\max}}{L} = \frac{24}{7}$`,
          isCorrect: true,
          trapReason: r`$d = 2.5 \times 10^{-6}\text{ m}$ より $\sin\theta = \frac{6m}{25} < 1 \implies |m| \le 4$（計9本）。$m = 4$ で $\sin\theta_4 = \frac{24}{25}$、$\cos\theta_4 = \frac{7}{25}$ より $\tan\theta_4 = \frac{24}{7}$。`,
        },
      ],
      coreExplanation: r`**初手**：$|\sin\theta| < 1$ で最大次数を確定してから、$\cos\theta = \sqrt{1 - \sin^2\theta}$ を経由して $\frac{x_{\max}}{L} = \tan\theta_{\max}$ を正確に求める。

1. 格子定数：$d = \frac{1.0 \times 10^{-3}}{400} = 2.5 \times 10^{-6}\text{ m}$。
2. $\sin\theta = \frac{m\lambda}{d} = \frac{6m}{25}$。$|m| \le 4$ のとき $|\sin\theta| \le \frac{24}{25} < 1$（$m = \pm 5$ は $\frac{30}{25} = 1.2 > 1$ で不可）。
3. $m = 0, \pm 1, \pm 2, \pm 3, \pm 4$ の **合計 $9$ 本**。
4. $m = 4$ のとき $7$-$24$-$25$ の比（$7^2 + 24^2 = 25^2$）より $\cos\theta_4 = \frac{7}{25}$。

$$\frac{x_{\max}}{L} = \tan\theta_4 = \frac{24/25}{7/25} = \frac{24}{7}$$`,
    },
  ],
  "WA-12": [
    {
      variantId: "v2",
      question: r`反射防止コートを施したガラスレンズ（屈折率 $n_3 = 1.5$）がある。空気（$n_1 = 1.0$）とガラスの間に、屈折率 $n_2 = 1.25$、厚さ $d$ の薄膜を挟み、波長 $\lambda = 550\text{ nm}$ の光をほぼ垂直に当てる。反射光が弱め合う（反射防止される）最小の膜厚 $d$ はいくらか。`,
      choices: [
        {
          id: "a",
          text: r`$d = 220\text{ nm}$`,
          isCorrect: false,
          trapReason: r`位相ずれを1回分として弱め合い条件を $2n_2 d = m\lambda$（$m = 1$）にした値であり、実際は上下2回とも位相がずれる。`,
        },
        {
          id: "b",
          text: r`$d = 137.5\text{ nm}$`,
          isCorrect: false,
          trapReason: r`光学距離の $n_2 = 1.25$ を掛けずに $2d = \frac{\lambda}{2}$ から計算している。`,
        },
        {
          id: "c",
          text: r`$d = 110\text{ nm}$`,
          isCorrect: true,
          trapReason: r`上面（$1.0 \to 1.25$）・下面（$1.25 \to 1.5$）とも小→大で計2回（位相差 $0$）。弱め合い $2(1.25)d = \frac{550}{2}$ より $d = 110\text{ nm}$。`,
        },
        {
          id: "d",
          text: r`$d = 55\text{ nm}$`,
          isCorrect: false,
          trapReason: r`往復光学距離 $2n_2 d$ を $\frac{\lambda}{2}$ ではなく $\frac{\lambda}{4}$ と置いている（$n_2 d = \frac{\lambda}{8}$）。`,
        },
      ],
      coreExplanation: r`**初手**：$n_1 < n_2 < n_3$ と階段状に屈折率が増えるため、上下2面とも位相が $\pi$ ずれ、反射光どうしの**位相差の追加は $2\pi \equiv 0$**。

1. 上面（$1.0 \to 1.25$）：位相 $\pi$ ずれ。
2. 下面（$1.25 \to 1.5$）：位相 $\pi$ ずれ。
3. 合計2回より、反射光の**弱め合い**条件は半整数波長（$m = 0, 1, 2, \dots$）。
   $$2n_2 d = \left(m + \frac{1}{2}\right)\lambda$$
4. 最小膜厚（$m = 0$）：
   $$2 \times 1.25 \times d = \frac{550}{2} = 275\text{ nm} \implies d = 110\text{ nm}$$`,
    },
    {
      variantId: "v3",
      question: r`空気（$n_1 = 1.0$）と水（$n_3 = 1.33$）の間に、屈折率 $n_2 = 1.5$、厚さ $d$ の油膜がある。上から波長 $\lambda = 600\text{ nm}$ の単色光をほぼ垂直に入射し、水面側へ通り抜ける透過光の強め合いを調べる。直接透過光と膜内で2回反射した透過光の間の位相ずれ（反射によるもの）、強め合いの条件式、および強め合う最小の正の膜厚 $d$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`位相ずれ $\pi$、$2n_2 d = \left(m + \frac{1}{2}\right)\lambda$、$d = 300\text{ nm}$`,
          isCorrect: false,
          trapReason: r`位相ずれの判定が誤りで、$d$ も最小値（$m = 0$ の $100\text{ nm}$）ではない。`,
        },
        {
          id: "b",
          text: r`位相ずれ $\pi$、$2n_2 d = \left(m + \frac{1}{2}\right)\lambda$、$d = 100\text{ nm}$`,
          isCorrect: false,
          trapReason: r`これは反射光側での位相ずれと強め合い条件である。透過光では反射面が異なるためエネルギー保存で明暗が反転する。`,
        },
        {
          id: "c",
          text: r`位相ずれ $0$、$2d = m\lambda$、$d = 300\text{ nm}$`,
          isCorrect: false,
          trapReason: r`光学距離の屈折率 $n_2 = 1.5$ が抜け、$2d = 600\text{ nm}$ としている。`,
        },
        {
          id: "d",
          text: r`位相ずれ $0$、$2n_2 d = m\lambda$、$d = 200\text{ nm}$`,
          isCorrect: true,
          trapReason: r`膜内2回反射は $1.5 \to 1.33$ と $1.5 \to 1.0$ でどちらも大→小（位相ずれ計0回）。$2(1.5)d = 600\text{ nm}$ より $d = 200\text{ nm}$。`,
        },
      ],
      coreExplanation: r`**初手**：透過光では「直接透過光（反射0回）」と「下面・上面の2回反射を経た透過光」を比較する。

1. **下面反射**（油 $1.5 \to$ 水 $1.33$、大→小）：位相ずれ $0$。
2. **上面反射**（油 $1.5 \to$ 空気 $1.0$、大→小）：位相ずれ $0$。
3. 反射による位相差は **$0$** なので、透過光の強め合いは整数波長（$m = 0, 1, 2, \dots$）。
   $$2n_2 d = m\lambda$$
4. 最小の正の厚さ（$m = 1$）：$2(1.5)d = 600\text{ nm} \implies d = 200\text{ nm}$。

検算：反射光側では $1.0 \to 1.5$（$\pi$）と $1.5 \to 1.33$（$0$）の1回ずれで弱め合いが $2n_2 d = m\lambda$ となり、エネルギー保存と完全に整合する。`,
    },
  ],
  "WA-13": [
    {
      variantId: "v2",
      question: r`屈折率 $n_g = 1.5$ の平凸レンズ（曲率半径 $R$）を屈折率 $n_p = 1.8$ の平面ガラス板に載せ、そのすき間を屈折率 $n = 1.6$ の液体で満たした。上から真空中波長 $\lambda_0$ の単色光をほぼ垂直に当てて反射光を観察するとき、中心の明暗と液層厚 $d$ における明環の条件式（$m = 0, 1, 2, \dots$）はどれか。`,
      choices: [
        {
          id: "a",
          text: r`中心は暗く、明環は $2nd = \left(m + \frac{1}{2}\right)\lambda_0$`,
          isCorrect: false,
          trapReason: r`空気層のときと同じく位相ずれ1回と決めているが、ここでは $n_g < n < n_p$ のため両面とも位相が $\pi$ ずれる。`,
        },
        {
          id: "b",
          text: r`中心は明るく、明環は $2nd = m\lambda_0$`,
          isCorrect: true,
          trapReason: r`上面（$1.5 \to 1.6$）・下面（$1.6 \to 1.8$）とも小→大で計2回（位相差 $0$）。中心は明るく、明環は $2nd = m\lambda_0$。`,
        },
        {
          id: "c",
          text: r`中心は明るく、明環は $2d = m\lambda_0$`,
          isCorrect: false,
          trapReason: r`液層内の光学距離に屈折率 $n = 1.6$ を掛けていない。`,
        },
        {
          id: "d",
          text: r`中心は暗く、明環は $\frac{2d}{n} = m\lambda_0$`,
          isCorrect: false,
          trapReason: r`液層中の波長は $\lambda_0 / n$ なので光路差は $n$ 倍になる（$2nd = m\lambda_0$）。位相ずれ回数も合っていない。`,
        },
      ],
      coreExplanation: r`**初手**：ニュートンリングでもすき間を液体で満たしたら、必ず「レンズ→液体」と「液体→板」の屈折率の大小を毎回チェックする。

1. **液層上面**（$1.5 \to 1.6$、小→大）：位相 $\pi$ ずれ。
2. **液層下面**（$1.6 \to 1.8$、小→大）：位相 $\pi$ ずれ。
3. 合計2回（位相差 $2\pi \equiv 0$）なので、$d = 0$ の**中心は明るい**。
4. 液層内の往復光学距離は $2nd \approx \frac{nr^2}{R}$ より、明環条件は次式。

$$2nd = m\lambda_0 \quad \left(r = \sqrt{\frac{mR\lambda_0}{n}}\right)$$`,
    },
    {
      variantId: "v3",
      question: r`屈折率 $n_g = 1.5$ の同じ平板ガラス2枚を重ね、一端を密着させて他端に厚さ $D = 3.0 \times 10^{-5}\text{ m}$ の薄い箔を挟み、長さ $L = 10\text{ cm}$ のくさび形空気層を作った。上から波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に当てて反射光を観察するとき、接触線の明暗と隣り合う暗線の間隔 $\Delta x$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`接触線は明るく、$\Delta x = 1.0\text{ mm}$`,
          isCorrect: false,
          trapReason: r`空気層下面（$1.0 \to 1.5$）の反射で位相が $\pi$ ずれるため、$d = 0$ の接触線は暗くなる。`,
        },
        {
          id: "b",
          text: r`接触線は暗く、$\Delta x = 2.0\text{ mm}$`,
          isCorrect: false,
          trapReason: r`往復経路 $2d$ の係数 $2$ が抜けており、$\frac{D}{L}\Delta x = \lambda$ から計算している。`,
        },
        {
          id: "c",
          text: r`接触線は暗く、$\Delta x = 1.0\text{ mm}$`,
          isCorrect: true,
          trapReason: r`下面のみ1回位相ずれ（接触線は暗）。$2\frac{D}{L}\Delta x = \lambda$ より $\Delta x = \frac{0.10 \times 6.0 \times 10^{-7}}{2 \times 3.0 \times 10^{-5}} = 1.0\text{ mm}$。`,
        },
        {
          id: "d",
          text: r`接触線は暗く、$\Delta x = 0.50\text{ mm}$`,
          isCorrect: false,
          trapReason: r`隣り合う暗線の間隔は $2d$ が $\lambda$ 増える距離であり、$\frac{\lambda}{2}$ 増える距離（明暗の間隔）ではない。`,
        },
      ],
      coreExplanation: r`**初手**：接触線から距離 $x$ での空気層の厚さは相似より $d(x) = \frac{D}{L}x$。上下反射の位相ずれ回数を確定する。

1. 空気層上面（$1.5 \to 1.0$）：ずれ $0$。下面（$1.0 \to 1.5$）：ずれ $\pi$。合計1回より、$d = 0$ の**接触線は暗い**。
2. 暗線条件 $2d = m\lambda$ より、隣り合う暗線間では $2\Delta d = \lambda$ が成り立つ。
   $$2\frac{D}{L}\Delta x = \lambda \implies \Delta x = \frac{L\lambda}{2D} = \frac{0.10 \times 6.0 \times 10^{-7}}{2 \times 3.0 \times 10^{-5}} = 1.0 \times 10^{-3}\text{ m} = 1.0\text{ mm}$$`,
    },
  ],
  "WA-14": [
    {
      variantId: "v2",
      question: r`焦点距離 $f_1 = +15\text{ cm}$ の凸レンズ $\text{L}_1$ の後方 $d = 20\text{ cm}$ の位置に、焦点距離の大きさ $20\text{ cm}$ の凹レンズ $\text{L}_2$ を同軸に置いた。$\text{L}_1$ の前方 $a_1 = 30\text{ cm}$ に物体を置くとき、$\text{L}_2$ に対する物体距離 $a_2$ の符号付きの値と、最終的な像の位置・種類の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$a_2 = -10\text{ cm}$ とおき、$\text{L}_2$ の後方 $20\text{ cm}$ に実像ができる`,
          isCorrect: true,
          trapReason: r`$\text{L}_1$ の実像は $b_1 = +30\text{ cm}$（$\text{L}_2$ の後方 $10\text{ cm}$）なので $a_2 = -10\text{ cm}$。$\frac{1}{-10} + \frac{1}{b_2} = \frac{1}{-20}$ より $b_2 = +20\text{ cm}$。`,
        },
        {
          id: "b",
          text: r`$a_2 = +10\text{ cm}$ とおき、$\text{L}_2$ の前方 $\frac{20}{3}\text{ cm}$ に虚像ができる`,
          isCorrect: false,
          trapReason: r`$\text{L}_1$ の像が $\text{L}_2$ の後方（仮想物体）にあるにもかかわらず、$a_2$ を正で代入している。`,
        },
        {
          id: "c",
          text: r`$a_2 = -10\text{ cm}$ とおき、$\text{L}_2$ の後方 $\frac{20}{3}\text{ cm}$ に実像ができる`,
          isCorrect: false,
          trapReason: r`仮想物体 $a_2 = -10\text{ cm}$ は合っているが、凹レンズ $\text{L}_2$ の焦点距離を $f_2 = +20\text{ cm}$ として代入している。`,
        },
        {
          id: "d",
          text: r`$a_2 = +10\text{ cm}$ とおき、$\text{L}_2$ の前方 $20\text{ cm}$ に虚像ができる`,
          isCorrect: false,
          trapReason: r`仮想物体距離 $a_2 = -10\text{ cm}$ と凹レンズの焦点距離 $f_2 = -20\text{ cm}$ の両方の符号が逆になっている。`,
        },
      ],
      coreExplanation: r`**初手**：組合せレンズの引き継ぎは常に **$a_2 = d - b_1$** と機械的に処理する（1枚目の像が2枚目の後方にできれば仮想物体 $a_2 < 0$）。

1. **1枚目（凸レンズ $\text{L}_1$）**：
   $$\frac{1}{30} + \frac{1}{b_1} = \frac{1}{15} \implies b_1 = +30\text{ cm}$$
2. **引き継ぎ**：$\text{L}_2$ は後方 $20\text{ cm}$ にあるため、$\text{L}_1$ の像は $\text{L}_2$ の後方 $10\text{ cm}$ に位置する。
   $$a_2 = d - b_1 = 20 - 30 = -10\text{ cm}$$
3. **2枚目（凹レンズ $\text{L}_2$、$f_2 = -20\text{ cm}$）**：
   $$\frac{1}{-10} + \frac{1}{b_2} = \frac{1}{-20} \implies \frac{1}{b_2} = \frac{1}{10} - \frac{1}{20} = +\frac{1}{20} \implies b_2 = +20\text{ cm}$$

$b_2 > 0$ より、最終像は **$\text{L}_2$ の後方 $20\text{ cm}$ の実像**（倍率は $(-b_1/a_1)(-b_2/a_2) = (-1)(+2) = -2$ の倒立）。`,
    },
    {
      variantId: "v3",
      question: r`焦点距離 $f_1 = +20\text{ cm}$ の凸レンズ $\text{L}_1$ と $f_2 = +20\text{ cm}$ の凸レンズ $\text{L}_2$ を間隔 $d = 10\text{ cm}$ で同軸に並べた。$\text{L}_1$ の前方 $a_1 = 10\text{ cm}$ に物体を置くとき、$\text{L}_2$ に対する物体距離 $a_2$ と最終像の位置・種類の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$a_2 = +10\text{ cm}$ とおき、$\text{L}_2$ の前方 $20\text{ cm}$ に虚像ができる`,
          isCorrect: false,
          trapReason: r`$\text{L}_1$ の虚像は $\text{L}_1$ の前方 $20\text{ cm}$ にあるため、$\text{L}_2$ までの距離は $|b_1| - d$ ではなく $|b_1| + d = 30\text{ cm}$。`,
        },
        {
          id: "b",
          text: r`$a_2 = +30\text{ cm}$ とおき、$\text{L}_2$ の後方 $60\text{ cm}$ に実像ができる`,
          isCorrect: true,
          trapReason: r`$\text{L}_1$ で $b_1 = -20\text{ cm}$ より $a_2 = d - b_1 = +30\text{ cm}$。$\frac{1}{30} + \frac{1}{b_2} = \frac{1}{20}$ から $b_2 = +60\text{ cm}$。`,
        },
        {
          id: "c",
          text: r`$a_2 = -10\text{ cm}$ とおき、$\text{L}_2$ の後方 $\frac{20}{3}\text{ cm}$ に実像ができる`,
          isCorrect: false,
          trapReason: r`$b_1$ の負符号を外して $d - |b_1| = -10\text{ cm}$ としており、$\text{L}_2$ より後方にある仮想物体と混同した計算になっている。`,
        },
        {
          id: "d",
          text: r`$a_2 = -30\text{ cm}$ とおき、$\text{L}_2$ の後方 $12\text{ cm}$ に実像ができる`,
          isCorrect: false,
          trapReason: r`虚像（$b_1 < 0$）であっても $\text{L}_2$ より前方から光が広がって届くため、$\text{L}_2$ からは実物として $a_2 = +30\text{ cm} > 0$。`,
        },
      ],
      coreExplanation: r`**初手**：1枚目の像が虚像（$b_1 < 0$）でも、**$a_2 = d - b_1$** はそのまま成り立つ。

1. **1枚目（$\text{L}_1$）**：
   $$\frac{1}{10} + \frac{1}{b_1} = \frac{1}{20} \implies b_1 = -20\text{ cm}\ (\text{L}_1\text{ の前方 }20\text{ cm の虚像})$$
2. **引き継ぎ**：$\text{L}_1$ の前方 $20\text{ cm}$ は $\text{L}_2$ の前方 $20 + 10 = 30\text{ cm}$ なので、$a_2 = d - b_1 = 10 - (-20) = +30\text{ cm}$。
3. **2枚目（$\text{L}_2$）**：
   $$\frac{1}{30} + \frac{1}{b_2} = \frac{1}{20} \implies \frac{1}{b_2} = \frac{1}{60} \implies b_2 = +60\text{ cm}$$

$b_2 > 0$ より **$\text{L}_2$ の後方 $60\text{ cm}$ に実像**ができる（合成倍率は $(+2)(-2) = -4$ の倒立）。`,
    },
  ],
  "WA-15": [
    {
      variantId: "v2",
      question: r`ガラス基板（屈折率 $n_g = 1.5$）の上に屈折率 $n = \frac{4}{3}$、厚さ $d$ の薄膜が塗られている。空気中（$n_0 = 1.0$）から真空中波長 $\lambda$ の単色光を $\sin i = \frac{2}{3}$ となる入射角 $i$ で斜めに入射させるとき、反射光が弱め合う条件式はどれか（$m = 0, 1, 2, \dots$）。`,
      choices: [
        {
          id: "a",
          text: r`$\frac{4\sqrt{3}}{3}\,d = \left(m + \frac{1}{2}\right)\lambda$`,
          isCorrect: true,
          trapReason: r`$\sin r = \frac{2/3}{4/3} = \frac{1}{2}$、$\cos r = \frac{\sqrt{3}}{2}$ より $2nd\cos r = \frac{4\sqrt{3}}{3}d$。両面小→大の2回ずれで弱め合いは半整数波長。`,
        },
        {
          id: "b",
          text: r`$\frac{8\sqrt{5}}{9}\,d = \left(m + \frac{1}{2}\right)\lambda$`,
          isCorrect: false,
          trapReason: r`光路差の余弦に屈折角 $r$（$\cos r = \frac{\sqrt{3}}{2}$）ではなく入射角 $i$（$\cos i = \frac{\sqrt{5}}{3}$）を代入して $2\left(\frac{4}{3}\right)d\left(\frac{\sqrt{5}}{3}\right) = \frac{8\sqrt{5}}{9}d$ としている。`,
        },
        {
          id: "c",
          text: r`$\frac{4\sqrt{3}}{3}\,d = m\lambda$`,
          isCorrect: false,
          trapReason: r`光路差は正しいが、位相ずれを1回のみと数えて弱め合いを整数波長としている。`,
        },
        {
          id: "d",
          text: r`$\frac{16\sqrt{3}}{9}\,d = \left(m + \frac{1}{2}\right)\lambda$`,
          isCorrect: false,
          trapReason: r`膜内往復光学距離 $\frac{2nd}{\cos r} = \frac{16\sqrt{3}}{9}d$ をそのまま光路差にしており、空気側経路差を引いていない。`,
        },
      ],
      coreExplanation: r`**初手**：スネルの法則から膜内の $\cos r$ を出し、上下2面の位相ずれ回数と組み合わせて立式する。

1. **膜内の屈折角 $r$**：
   $$1.0 \cdot \frac{2}{3} = \frac{4}{3}\sin r \implies \sin r = \frac{1}{2} \implies \cos r = \frac{\sqrt{3}}{2}$$
2. **光路差**：
   $$\Delta L = 2nd\cos r = 2 \cdot \frac{4}{3} \cdot d \cdot \frac{\sqrt{3}}{2} = \frac{4\sqrt{3}}{3}\,d$$
3. **位相ずれ判定**：上面（$1.0 \to \frac{4}{3}$）・下面（$\frac{4}{3} \to 1.5$）とも小→大で計2回（追加位相差 $0$）。よって反射光の**弱め合い**は半整数波長。

$$\frac{4\sqrt{3}}{3}\,d = \left(m + \frac{1}{2}\right)\lambda$$`,
    },
    {
      variantId: "v3",
      question: r`空気中にある屈折率 $n = 1.5$、厚さ $d = 300\text{ nm}$ の薄膜に白色光を当てて反射光を観察する。垂直入射（$i = 0^\circ$）では可視光域で $m = 1$ の明波長 $\lambda_0 = 600\text{ nm}$ の光が強く反射して見えた。ここから入射角を傾けて $\sin i = 0.90$ としたとき、強く反射する波長のずれる向きと、同じ $m = 1$ の明波長 $\lambda'$ の組合せはどれか。`,
      choices: [
        {
          id: "a",
          text: r`長波長側へずれ、$\lambda' = 750\text{ nm}$ になる`,
          isCorrect: false,
          trapReason: r`傾けるほど $2nd\cos r$ は小さくなる。$\frac{600}{0.80} = 750\text{ nm}$ は $\cos r$ を分母に入れた結果である。`,
        },
        {
          id: "b",
          text: r`短波長側へずれ、$\lambda' = 480\text{ nm}$ になる`,
          isCorrect: true,
          trapReason: r`$\sin r = \frac{0.90}{1.5} = 0.60$、$\cos r = 0.80$ より $2nd\cos r = 900 \times 0.80 = 720\text{ nm}$。$\lambda' = \frac{720}{1.5} = 480\text{ nm}$。`,
        },
        {
          id: "c",
          text: r`短波長側へずれ、$\lambda' = 262\text{ nm}$ になる`,
          isCorrect: false,
          trapReason: r`$\cos r = 0.80$ ではなく空気側の入射角に対する $\cos i = \sqrt{1 - 0.90^2} \approx 0.436$ を掛けて計算している。`,
        },
        {
          id: "d",
          text: r`明波長は $\lambda' = 600\text{ nm}$ のまま変化しない`,
          isCorrect: false,
          trapReason: r`薄膜干渉の光路差 $2nd\cos r$ は屈折角 $r$ に依存するため、見る角度を変えると反射光の色がシフトする。`,
        },
      ],
      coreExplanation: r`**初手**：斜めに見る角度を増やすと $r$ が増え、$\cos r$ が**減少**する。したがって光路差 $2nd\cos r$ が減り、強め合う波長は**短波長側（青側）**へシフトする。

1. 垂直入射時（$m = 1$、上面1回位相ずれ）：
   $$2nd = 2(1.5)(300) = 900\text{ nm} = \left(1 + \frac{1}{2}\right)\lambda_0 \implies \lambda_0 = 600\text{ nm}$$
2. $\sin i = 0.90$ のとき、スネルの法則より $\sin r = \frac{0.90}{1.5} = 0.60 \implies \cos r = 0.80$。
3. 新しい光路差と明波長：
   $$2nd\cos r = 900 \times 0.80 = 720\text{ nm} = 1.5\lambda' \implies \lambda' = 480\text{ nm}$$`,
    },
  ],
  "WA-16": [
    {
      variantId: "v2",
      question: r`屈折率 $n_1 = 1.5$ のガラス中を波長 $\lambda_1 = 4.0 \times 10^{-7}\text{ m}$ で進む単色光（真空中の光速 $c = 3.0 \times 10^8\text{ m/s}$）が、屈折率 $n_2 = 1.2$ の液体中へ垂直に入射した。液体中での波長 $\lambda_2$ と光の速さ $v_2$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda_2 = 3.2 \times 10^{-7}\text{ m}$、$v_2 = 1.6 \times 10^8\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`屈折率が小さくなる媒質（$1.5 \to 1.2$）へ入るのに速さと波長が縮んでおり、比 $\frac{n_1}{n_2}$ を逆数に掛けている。`,
        },
        {
          id: "b",
          text: r`$\lambda_2 = 4.0 \times 10^{-7}\text{ m}$、$v_2 = 2.5 \times 10^8\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`速さの変化は正しいが、振動数ではなく波長が不変になるように扱っている。`,
        },
        {
          id: "c",
          text: r`$\lambda_2 = 5.0 \times 10^{-7}\text{ m}$、$v_2 = 2.5 \times 10^8\text{ m/s}$`,
          isCorrect: true,
          trapReason: r`真空中波長 $\lambda_0 = n_1\lambda_1 = 6.0 \times 10^{-7}\text{ m}$ より $\lambda_2 = \frac{\lambda_0}{n_2} = 5.0 \times 10^{-7}\text{ m}$、$v_2 = \frac{c}{n_2} = 2.5 \times 10^8\text{ m/s}$。`,
        },
        {
          id: "d",
          text: r`$\lambda_2 = 3.3 \times 10^{-7}\text{ m}$、$v_2 = 2.5 \times 10^8\text{ m/s}$`,
          isCorrect: false,
          trapReason: r`ガラス中の波長 $\lambda_1$ を真空中波長とみなして、そのまま $n_2 = 1.2$ で割ってしまっている。`,
        },
      ],
      coreExplanation: r`**初手**：2媒質間の変換は、まず **真空中換算 $n_1\lambda_1 = n_2\lambda_2 = \lambda_0$**（光学距離・位相の連続性）と $n_1 v_1 = n_2 v_2 = c$ を書く。

1. 真空中での波長（不変の基準量）：
   $$\lambda_0 = n_1\lambda_1 = 1.5 \times 4.0 \times 10^{-7} = 6.0 \times 10^{-7}\text{ m}$$
2. 液体中（$n_2 = 1.2$）での波長と速さ：
   $$\lambda_2 = \frac{\lambda_0}{n_2} = \frac{6.0 \times 10^{-7}}{1.2} = 5.0 \times 10^{-7}\text{ m}$$
   $$v_2 = \frac{c}{n_2} = \frac{3.0 \times 10^8}{1.2} = 2.5 \times 10^8\text{ m/s}$$

検算：振動数は両媒質とも $f = \frac{v_2}{\lambda_2} = 5.0 \times 10^{14}\text{ Hz}$ で一致。`,
    },
    {
      variantId: "v3",
      question: r`媒質1（速さ $v_1 = 0.60\text{ m/s}$）を振動数 $f_1 = 2.0\text{ Hz}$ で伝わる平面波が、入射角 $\theta_1 = 60^\circ$ で媒質2との境界に入射し、屈折角 $\theta_2 = 30^\circ$ で進んだ。媒質2での振動数 $f_2$ と波長 $\lambda_2$ の組合せとして正しいものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_2 = 2.0\text{ Hz}$、$\lambda_2 = 0.30\sqrt{3}\text{ m}$`,
          isCorrect: false,
          trapReason: r`屈折の法則 $\frac{\sin\theta_1}{\sin\theta_2} = \frac{\lambda_1}{\lambda_2}$ の比が逆になり、$\theta_2 < \theta_1$ なのに波長を長くしている。`,
        },
        {
          id: "b",
          text: r`$f_2 = \frac{2.0}{\sqrt{3}}\text{ Hz}$、$\lambda_2 = 0.30\text{ m}$`,
          isCorrect: false,
          trapReason: r`境界で不変な振動数を $\frac{1}{\sqrt{3}}$ 倍し、本来縮むはずの波長を一定のままにしている。`,
        },
        {
          id: "c",
          text: r`$f_2 = 2.0\text{ Hz}$、$\lambda_2 = 0.10\sqrt{3}\text{ m}$`,
          isCorrect: true,
          trapReason: r`$f_2 = f_1 = 2.0\text{ Hz}$ 不変。$\frac{\lambda_1}{\lambda_2} = \frac{\sin 60^\circ}{\sin 30^\circ} = \sqrt{3}$ より $\lambda_2 = \frac{0.30}{\sqrt{3}} = 0.10\sqrt{3}\text{ m}$。`,
        },
        {
          id: "d",
          text: r`$f_2 = 2.0\text{ Hz}$、$\lambda_2 = 0.15\text{ m}$`,
          isCorrect: false,
          trapReason: r`正弦の比 $\frac{\sin 60^\circ}{\sin 30^\circ} = \sqrt{3}$ ではなく、角度の比 $\frac{60^\circ}{30^\circ} = 2$ で波長を割っている。`,
        },
      ],
      coreExplanation: r`**初手**：波の種類を問わず、境界を越えるときの振動数は **$f_2 = f_1$**、屈折の法則は $\frac{\sin\theta_1}{\sin\theta_2} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$。

1. 媒質1での波長：$\lambda_1 = \frac{v_1}{f_1} = \frac{0.60}{2.0} = 0.30\text{ m}$。
2. 屈折の法則より速度・波長比は
   $$\frac{\lambda_1}{\lambda_2} = \frac{\sin 60^\circ}{\sin 30^\circ} = \frac{\sqrt{3}/2}{1/2} = \sqrt{3}$$
3. よって媒質2では $f_2 = 2.0\text{ Hz}$ のまま、波長は次になる。

$$\lambda_2 = \frac{0.30}{\sqrt{3}} = 0.10\sqrt{3}\text{ m} \quad (v_2 = 0.20\sqrt{3}\text{ m/s})$$`,
    },
  ],
};

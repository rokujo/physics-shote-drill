import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const WAVE_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "WA-01": [
    {
      variantId: "v2",
      question: r`時刻 $t = 0$ の $y$-$x$ グラフで、$x = 0$ で $y = 0$、$x = 1.0\text{ m}$ で山（$y = +0.05\text{ m}$）、$x = 2.0\text{ m}$ で $y = 0$、$x = 3.0\text{ m}$ で谷（$y = -0.05\text{ m}$）をとる正弦波が、$x$ 軸の負の向きに速さ $v = 8.0\text{ m/s}$、波長 $\lambda = 4.0\text{ m}$ で進んでいる。位置 $x = 2.0\text{ m}$ の媒質の $t = 0$ 直後の動き出しと、$t = 0.125\text{ s}$ の変位を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`波形を $+x$ 向きに微小量ずらして初動の符号を読み、$T = \frac{\lambda}{v}$ から $t = \frac{T}{4}$ として変位を追う`,
          isCorrect: false,
          trapReason: r`進行方向は $-x$ 向きのため、$+x$ 向きにずらすと左隣の山が近づく逆向きの動き出しになる。`,
        },
        {
          id: "b",
          text: r`波形を $-x$ 向きに微小量ずらして初動の符号を読み、$T = \frac{\lambda}{v}$ から $t = \frac{T}{2}$ として変位を追う`,
          isCorrect: false,
          trapReason: r`初動の向きは正しいが、$T = \frac{4.0}{8.0} = 0.50\text{ s}$ なので $t = 0.125\text{ s}$ は $\frac{T}{2}$ ではなく $\frac{T}{4}$ である。`,
        },
        {
          id: "c",
          text: r`波形を $-x$ 向きに微小量ずらして初動の符号を読み、$T = \frac{\lambda}{v}$ から $t = \frac{T}{4}$ として変位を追う`,
          isCorrect: true,
          trapReason: r`進行方向（$-x$ 向き）へずらすと右隣の谷が近づくことがわかり、$t = 0.125\text{ s} = \frac{T}{4}$ から次の到達変位が確定する。`,
        },
        {
          id: "d",
          text: r`波形を $+x$ 向きに微小量ずらして初動の符号を読み、$T = \frac{\lambda}{v}$ から $t = \frac{T}{2}$ として変位を追う`,
          isCorrect: false,
          trapReason: r`波形をずらす向きが進行方向と反対であり、時刻 $t = 0.125\text{ s}$ が周期の何分のいくつかも合っていない。`,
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
      question: r`速さ $v = 5.0\text{ m/s}$ で $x$ 軸の正の向きに進む正弦波がある。原点 $x = 0$ の $y$-$t$ グラフは、$t = 0$ で $y = 0$、$t = 0.20\text{ s}$ で山（$y = +0.20\text{ m}$）、$t = 0.40\text{ s}$ で $y = 0$、$t = 0.60\text{ s}$ で谷（$y = -0.20\text{ m}$）をとる周期 $T = 0.80\text{ s}$ の振動である。時刻 $t = 0$ の $y$-$x$ グラフ（$0 \le x \le 4.0\text{ m}$）を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\lambda = vT$ を出し、$t = \frac{T}{4}$ の山を $x = -\frac{\lambda}{4}$ へ戻して周期性で描く`,
          isCorrect: true,
          trapReason: r`$\frac{T}{4}$ 後に原点へ届く山は $t = 0$ の時点で上流側 $x = -\frac{\lambda}{4}$ にあるため、逆算してから1波長ずらせば波形が決まる。`,
        },
        {
          id: "b",
          text: r`$\lambda = vT$ を出し、$y$-$t$ グラフの横軸 $t$ をそのまま正の $x$ 軸へ写して山・谷の順に描く`,
          isCorrect: false,
          trapReason: r`$+x$ 向きに進む波では時間の順序と空間の並びが反転するため、そのまま写すと初動が谷側になる。`,
        },
        {
          id: "c",
          text: r`$\lambda = vT$ を出し、$t = 0$ の原点に山を置いてから $\frac{\lambda}{4}$ ごとに $x$ 軸の正側へ波形を描く`,
          isCorrect: false,
          trapReason: r`$t = 0$ で $x = 0$ の変位は $y = 0$ であり、山の位置にはない。`,
        },
        {
          id: "d",
          text: r`横軸の時刻 $t = 0.20\text{ s},\ 0.60\text{ s}$ をそのまま位置座標に読み替え、山・谷を並べて描く`,
          isCorrect: false,
          trapReason: r`時刻の数値に位置の単位をそのまま当てることはできず、速さ $v$ を掛けて距離 $vt$ へ変換する必要がある。`,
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
      question: r`振幅 $0.08\text{ m}$、周期 $T = 0.40\text{ s}$、速さ $v = 5.0\text{ m/s}$ の正弦波が $x$ 軸の負の向きに進んでいる。時刻 $t = 0$ における $y$-$x$ グラフが $y(x, 0) = 0.08\sin(\pi x)\text{ [m]}$ で表されるとき、任意の位置 $x\text{ [m]}$・時刻 $t\text{ [s]}$ の変位 $y\text{ [m]}$ の式を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`波長 $\lambda = vT$ を確認し、初期波形 $y(x, 0)$ の変数 $x$ を $x + vt$ に置き換えて式を展開する`,
          isCorrect: true,
          trapReason: r`$-x$ 向きに速さ $v$ で平行移動する関数は $f(x + vt)$ であり、$t = 0$ の波形 $y(x, 0)$ と進行方向の両方を満たす。`,
        },
        {
          id: "b",
          text: r`$\lambda = vT$ を確認し、初期波形 $y(x, 0)$ の変数 $x$ を $x - vt$ に置き換えて式を展開する`,
          isCorrect: false,
          trapReason: r`$f(x - vt)$ は $x$ 軸の正の向きに進む波を表し、この問題の $-x$ 進行と逆向きになる。`,
        },
        {
          id: "c",
          text: r`$\lambda = vT$ を確認し、初期波形の符号を保ったまま位相を $2\pi(\frac{x}{\lambda} - \frac{t}{T})$ と置いて式を組む`,
          isCorrect: false,
          trapReason: r`$t = 0$ の形は一致するが、位相一定から $dx/dt = +\frac{\lambda}{T} > 0$ となり $+x$ 進行を表す式になる。`,
        },
        {
          id: "d",
          text: r`$\lambda = vT$ を確認し、$\sin(\pi x)$ を $\cos(\pi x)$ に取り替えてから、$x$ を $x + vt$ に置き換える`,
          isCorrect: false,
          trapReason: r`$\cos(\pi x)$ に取り替えると $x = 0,\ t = 0$ で $y = +0.08\text{ m}$ となり、条件 $y(0, 0) = 0$ と一致しない。`,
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
      question: r`振幅 $0.10\text{ m}$、周期 $T = 0.25\text{ s}$、波長 $\lambda = 1.0\text{ m}$ の正弦波が $x$ 軸の正の向きに進んでいる。時刻 $t = 0$ において原点 $x = 0$ の媒質が谷（$y = -0.10\text{ m}$）の位置にあるとき、波の式 $y(x, t)\text{ [m]}$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`原点の振動式を $-A\cos(\frac{2\pi t}{T})$ と確定し、$v = \frac{\lambda}{T}$ として $t$ を $t + \frac{x}{v}$ に置換する`,
          isCorrect: false,
          trapReason: r`$t \to t + \frac{x}{v}$ の置換は位相が $\frac{t}{T} + \frac{x}{\lambda}$ となり、$-x$ 向きに進む波を表す。`,
        },
        {
          id: "b",
          text: r`原点の振動式を $-A\cos(\frac{2\pi t}{T})$ と確定し、$v = \frac{\lambda}{T}$ として $t$ を $t - \frac{x}{v}$ に置換する`,
          isCorrect: true,
          trapReason: r`$t = 0$ で谷（$y = -A$）の原点振動式を先に固定し、$+x$ 進行のため $t \to t - \frac{x}{v}$ と置けば厳密に一致する。`,
        },
        {
          id: "c",
          text: r`原点の振動式を $-A\sin(\frac{2\pi t}{T})$ と確定し、$v = \frac{\lambda}{T}$ として $t$ を $t - \frac{x}{v}$ に置換する`,
          isCorrect: false,
          trapReason: r`$-A\sin(\frac{2\pi t}{T})$ は $t = 0$ で $y = 0$ となり、原点で谷 $y = -A$ にある条件を満たさない。`,
        },
        {
          id: "d",
          text: r`原点の振動式を $+A\cos(\frac{2\pi t}{T})$ と確定し、$v = \frac{\lambda}{T}$ として $t$ を $t - \frac{x}{v}$ に置換する`,
          isCorrect: false,
          trapReason: r`$+A\cos(\frac{2\pi t}{T})$ は $t = 0$ で山（$y = +A$）となり、初期変位の符号が逆である。`,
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
      question: r`時刻 $t = 0$ に、$(1.0\text{ m},\ 0)$、$(4.0\text{ m},\ +0.60\text{ m})$、$(5.0\text{ m},\ 0)$ を頂点とする非対称な三角形パルス波が、$x$ 軸の正の向きに速さ $v = 1.0\text{ m/s}$ で進んでいる。$x = 5.0\text{ m}$ が自由端のとき、時刻 $t = 2.0\text{ s}$ における位置 $x = 4.0\text{ m}$ の合成波の変位を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`波形を $vt$ だけ進め、$x = 5.0\text{ m}$ より奥を上下反転して左右折り返し、入射波と足し合わせる`,
          isCorrect: false,
          trapReason: r`上下反転を伴うのは固定端反射の作図であり、自由端反射では変位の符号を保って折り返す。`,
        },
        {
          id: "b",
          text: r`波形を $vt$ だけ進め、$x = 5.0\text{ m}$ より奥を上下反転せず左右折り返し、入射波と足し合わせる`,
          isCorrect: true,
          trapReason: r`自由端では境界の奥の仮想波を上下そのまま・左右鏡映で折り返すため、非対称パルスでも正確な反射波が求まる。`,
        },
        {
          id: "c",
          text: r`波形を $vt$ だけ進め、$x = 5.0\text{ m}$ より奥を左右の向きを保って平行に重ね、入射波と足す`,
          isCorrect: false,
          trapReason: r`先に境界へ到達した先端から順に跳ね返るため、非対称パルスを左右反転せずに重ねると形がずれる。`,
        },
        {
          id: "d",
          text: r`波形を $vt$ だけ進め、鏡像点 $2x_{\text{壁}} - x$ での仮想波の値だけで変位とする`,
          isCorrect: false,
          trapReason: r`これは反射波のみの変位であり、同じ時刻に $x = 4.0\text{ m}$ に存在する入射波との重ね合わせが抜けている。`,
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
      question: r`波長 $\lambda = 2.0\text{ m}$ の連続な正弦波が $x$ 軸の正の向きに進み、$x = 5.0\text{ m}$ の固定端で完全に反射して定常波ができている。固定端 $x = 5.0\text{ m}$ に最も近い腹の位置と、固定端自身を除く最も近い節の位置を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`固定端 $x = 5.0\text{ m}$ を腹に定め、手前側へ $\frac{\lambda}{4}$ 戻って最初の節の位置を定める`,
          isCorrect: false,
          trapReason: r`固定端は媒質が動けない境界なので腹ではなく節になる。自由端反射の配置になっている。`,
        },
        {
          id: "b",
          text: r`固定端 $x = 5.0\text{ m}$ を節に定め、手前側へ $\frac{\lambda}{2}$ で腹、さらに $\frac{\lambda}{2}$ で次の節を定める`,
          isCorrect: false,
          trapReason: r`定常波の節と腹の間隔は $\frac{\lambda}{4}$、節と節の間隔は $\frac{\lambda}{2}$ であり、この配置は間隔が2倍になっている。`,
        },
        {
          id: "c",
          text: r`固定端 $x = 5.0\text{ m}$ を節に定め、手前側へ $\frac{\lambda}{4}$ で腹、さらに $\frac{\lambda}{2}$ で次の節を定める`,
          isCorrect: false,
          trapReason: r`節から腹までは $\frac{\lambda}{4}$ だが、その腹から次の節までも $\frac{\lambda}{4}$ であり、合計 $\frac{3\lambda}{4}$ 先は別の腹になる。`,
        },
        {
          id: "d",
          text: r`固定端 $x = 5.0\text{ m}$ を節に定め、手前側へ $\frac{\lambda}{4}$ で腹、固定端から $\frac{\lambda}{2}$ で次の節を定める`,
          isCorrect: true,
          trapReason: r`固定端が節となり、節と腹の間隔が $\frac{\lambda}{4}$、隣り合う節どうしの間隔が $\frac{\lambda}{2}$ となる基本配置から直ちに決まる。`,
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
      question: r`両端が開いた長さ $L = 0.80\text{ m}$ の開管がある。両端それぞれに開口端補正 $\Delta x = 2.5\text{ cm}$ があり、音速を $V = 340\text{ m/s}$ とする。この開管で生じる基本振動数 $f_1$ と、2番目に低い固有振動数 $f_2$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`実効長 $L_{\text{eff}} = L + 2\Delta x$ を $\frac{\lambda_1}{4}$ と置いて $f_1$ を出し、次を $f_2 = 3f_1$ と置く`,
          isCorrect: false,
          trapReason: r`両端が開いた開管では両端とも腹になるため、閉管用の $\frac{\lambda_1}{4}$ と奇数倍のみの式は成り立たない。`,
        },
        {
          id: "b",
          text: r`管長 $L$ をそのまま $\frac{\lambda_1}{2}$ と置いて $f_1 = \frac{V}{\lambda_1}$ を出し、次を $f_2 = 2f_1$ と置く`,
          isCorrect: false,
          trapReason: r`両端にそれぞれ開口端補正 $\Delta x$ があるため、実効的な気柱の長さは $L$ ではなく $L + 2\Delta x$ になる。`,
        },
        {
          id: "c",
          text: r`実効長 $L_{\text{eff}} = L + \Delta x$ を $\frac{\lambda_1}{2}$ と置いて $f_1$ を出し、次を $f_2 = 2f_1$ と置く`,
          isCorrect: false,
          trapReason: r`開管は開口端が両端の2か所にあるため、開口端補正も片側分の $\Delta x$ ではなく $2\Delta x$ を足す必要がある。`,
        },
        {
          id: "d",
          text: r`実効長 $L_{\text{eff}} = L + 2\Delta x$ を $\frac{\lambda_1}{2}$ と置いて $f_1$ を出し、次を $f_2 = 2f_1$ と置く`,
          isCorrect: true,
          trapReason: r`開管では両端に補正を加えて実効長を $L + 2\Delta x$ とし、基本振動 $L_{\text{eff}} = \frac{\lambda_1}{2}$ と全整数倍振動 $f_2 = 2f_1$ を適用する。`,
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
      question: r`振動数 $f = 850\text{ Hz}$ の音源を用いて閉管の気柱共鳴実験を行ったところ（音速 $V = 340\text{ m/s}$）、1回目の共鳴が管長 $L_1 = 8.5\text{ cm}$ で観測された。同じ音源のまま水面をさらに下げたとき、3回目に共鳴する管長 $L_3$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`開口端補正は $0$ とし、閉管の共鳴比 $\frac{5\lambda/4}{\lambda/4} = 5$ から $L_3 = 5L_1$ で計算する`,
          isCorrect: false,
          trapReason: r`$L_3 + \Delta x = 5(L_1 + \Delta x)$ なので、管長そのものを5倍すると開口端補正の $4\Delta x$ 分だけずれる。`,
        },
        {
          id: "b",
          text: r`$\lambda = \frac{V}{f}$ から $\Delta L = \frac{\lambda}{2}$ を求め、$L_3 = L_1 + 2\Delta L$ で出す`,
          isCorrect: true,
          trapReason: r`隣接間隔 $\Delta L = \frac{\lambda}{2}$ を2区間分足せば開口端補正 $\Delta x$ がそのまま相殺され、確実に $L_3$ が決まる。`,
        },
        {
          id: "c",
          text: r`$\lambda = \frac{V}{f}$ から $\Delta L = \frac{\lambda}{2}$ を求め、$L_3 = L_1 + \Delta L$ で出す`,
          isCorrect: false,
          trapReason: r`$L_1 + \Delta L$ で求まるのは2回目の共鳴長 $L_2$ であり、3回目には $\Delta L$ を2回分足す必要がある。`,
        },
        {
          id: "d",
          text: r`$\lambda = \frac{V}{f}$ から実効長を求め、補正を引かずに $L_3 = \frac{5\lambda}{4}$ を管長とする`,
          isCorrect: false,
          trapReason: r`$\frac{5\lambda}{4}$ は開口端補正 $\Delta x$ を含んだ実効長 $L_3 + \Delta x$ であり、実際の管長より $\Delta x$ 長い。`,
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
      question: r`振動数 $f_A = 512\text{ Hz}$ のおんさ A と、振動数がわからないおんさ B を同時に鳴らすと、1秒間に $3$ 回のうなりが生じた。次におんさ B の先端に小さなテープを貼って再び A と同時に鳴らしたところ、うなりが1秒間に $5$ 回に増えた。テープを貼る前のおんさ B の振動数 $f_B$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`初期候補を $f_B = 512 \pm 3\text{ Hz}$ と置き、質量増加で $f_B$ が下がると見て $512\text{ Hz}$ に近づく方を選ぶ`,
          isCorrect: false,
          trapReason: r`うなりが $3$ 回から $5$ 回に増えているため、基準振動数 $512\text{ Hz}$ との差は縮まらず広がっている。`,
        },
        {
          id: "b",
          text: r`初期候補を $f_B = 512 \pm 3\text{ Hz}$ と置き、質量増加で $f_B$ が下がると見て $512\text{ Hz}$ から遠ざかる方を選ぶ`,
          isCorrect: true,
          trapReason: r`うなり $3\text{ Hz}$ から2候補を出し、質量増加による振動数低下とうなり増加（離れる）を合わせれば一意に絞れる。`,
        },
        {
          id: "c",
          text: r`貼付後のうなりから $f_B = 512 \pm 5\text{ Hz}$ と置き、質量増加で $f_B$ が下がる向きに合う小さい方を選ぶ`,
          isCorrect: false,
          trapReason: r`うなり $5\text{ Hz}$ から決まるのはテープを貼った後の振動数候補であり、貼付前の $f_B$ ではない。`,
        },
        {
          id: "d",
          text: r`貼付後のうなりから $f_B = 512 \pm 5\text{ Hz}$ と置き、質量増加で $f_B$ が上がる向きに合う大きい方を選ぶ`,
          isCorrect: false,
          trapReason: r`貼付後のうなりを使っている点に加え、おんさの先端にテープを貼ると振動数は上昇せず低下する。`,
        },
      ],
      coreExplanation: r`**初手**：うなり $3\text{ Hz}$ から $f_B$ の2候補を先に並べ、テープ貼付（質量増加）による振動数の低下方向で絞る。

1. 貼付前の候補は $f_B = 512 \pm 3 = 509\text{ Hz}$ または $515\text{ Hz}$。
2. 質量が増えると振動しやすさ（固有振動数）は**低下**する。
3. 振動数が下がって $512\text{ Hz}$ との差が $3\text{ Hz} \to 5\text{ Hz}$ に広がる（遠ざかる）のは、もともと低かった **$509\text{ Hz}$** だけである。`,
    },
    {
      variantId: "v3",
      question: r`張力を一定に保った弦の長さ $l_0 = 0.60\text{ m}$ の部分の基本振動と、振動数 $300\text{ Hz}$ のおんさを同時に鳴らすと $6\text{ Hz}$ のうなりが聞こえた。張力を変えずに弦の長さを $l = 0.612\text{ m}$ にわずかに伸ばしたところ、うなりが消えて一致した。元の長さ $l_0$ での基本振動数 $f_1$ と、弦を伝わる横波の速さ $v$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_1 = 300 \pm 6\text{ Hz}$ と置き、$l$ 増加で $f_1$ が上がる向きで $300\text{ Hz}$ に近づく方を選び $v = 2l_0 f_1$ とする`,
          isCorrect: false,
          trapReason: r`張力一定では $v$ が一定のため $f_1 = \frac{v}{2l}$ は長さに反比例し、弦を伸ばすと $f_1$ は下がる。`,
        },
        {
          id: "b",
          text: r`$f_1 = 300 \pm 6\text{ Hz}$ と置き、$l$ 増加で $f_1$ が下がる向きで $300\text{ Hz}$ に近づく方を選び $v = l_0 f_1$ とする`,
          isCorrect: false,
          trapReason: r`$f_1$ の選定方針は正しいが、基本振動の波長は $l_0$ ではなく $2l_0$ のため $v = 2l_0 f_1$ である。`,
        },
        {
          id: "c",
          text: r`$f_1 = 300 \pm 6\text{ Hz}$ と置き、$l$ 増加で $f_1$ が上がる向きで $300\text{ Hz}$ に近づく方を選び $v = l_0 f_1$ とする`,
          isCorrect: false,
          trapReason: r`弦の長さ変化に対する振動数の増減方向と、基本振動の波長 $\lambda = 2l_0$ の両方が合っていない。`,
        },
        {
          id: "d",
          text: r`$f_1 = 300 \pm 6\text{ Hz}$ と置き、$l$ 増加で $f_1$ が下がる向きで $300\text{ Hz}$ に近づく方を選び $v = 2l_0 f_1$ とする`,
          isCorrect: true,
          trapReason: r`$f_1 = \frac{v}{2l}$ より弦を伸ばすと $f_1$ が低下する向きに合う候補を選び、$\lambda = 2l_0$ から速さ $v$ を求めるのが確実。`,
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
      question: r`振動数 $f_0 = 765\text{ Hz}$ の静止音源から出た音波（音速 $V = 340\text{ m/s}$）が、音源から遠ざかる向きに速さ $u = 20\text{ m/s}$ で動く反射板で反射され、音源の位置の静止観測者に届いた。反射音の振動数 $f''$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`反射板の鏡像が速さ $2u$ で遠ざかる観測者とみなし、1段階で $f'' = \frac{V - 2u}{V}f_0$ と立てる`,
          isCorrect: false,
          trapReason: r`再放射時は反射板が動く音源として働くため分母が $V + u$ になり、分子で $2u$ を引く式とは一致しない。`,
        },
        {
          id: "b",
          text: r`反射板を遠ざかる観測者として $f' = \frac{V - u}{V}f_0$ を立て、再放射時の反射音も $f'' = f'$ と置く`,
          isCorrect: false,
          trapReason: r`反射板は音源位置の静止観測者から遠ざかりながら再放射するため、2段階目の動く音源の効果も入る。`,
        },
        {
          id: "c",
          text: r`受信 $f' = \frac{V - u}{V}f_0$ と再放射 $f'' = \frac{V}{V + u}f'$ の2段階に分けて立式する`,
          isCorrect: true,
          trapReason: r`遠ざかる反射板を①遠ざかる観測者、②振動数 $f'$ で遠ざかる音源、の2段階に分解して厳密式を作る。`,
        },
        {
          id: "d",
          text: r`反射板の受信振動数は $f' = f_0$ のままとし、再放射の1段階だけ $f'' = \frac{V}{V + u}f_0$ と立てる`,
          isCorrect: false,
          trapReason: r`反射板自身が音源から遠ざかりながら波を受信するため、1段階目の $f'$ も $f_0$ より低下する。`,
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
      question: r`一直線上に音源 $\text{S}$、静止観測者 $\text{O}$、反射板 $\text{W}$ がこの順に並んでいる。$\text{S}$（固有振動数 $f_0$）は $\text{W}$ に向かって速さ $v_s$ で進み、$\text{W}$ は $\text{S}$ から遠ざかる向きに速さ $u$ で進んでいる（音速を $V$ とし、$v_s < V,\ u < V$）。$\text{W}$ で反射されて $\text{O}$ に届く音波の振動数 $f''$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`1段階目を $f' = \frac{V - u}{V - v_s}f_0$、2段階目を $f'' = \frac{V}{V + u}f'$ として順に立式する`,
          isCorrect: true,
          trapReason: r`$\text{S} \to \text{W}$ では近づく音源・遠ざかる観測者、$\text{W} \to \text{O}$ では遠ざかる音源・静止観測者として符号が正しく揃う。`,
        },
        {
          id: "b",
          text: r`$\text{S} \to \text{W}$ の1段階目 $f' = \frac{V - u}{V - v_s}f_0$ だけを立て、それをそのまま $f''$ とする`,
          isCorrect: false,
          trapReason: r`これは反射板 $\text{W}$ が受け取る振動数であり、$\text{W}$ が遠ざかる音源として $\text{O}$ へ返す2段階目が抜けている。`,
        },
        {
          id: "c",
          text: r`1段階目を $f' = \frac{V + u}{V - v_s}f_0$、2段階目を $f'' = \frac{V}{V - u}f'$ として順に立式する`,
          isCorrect: false,
          trapReason: r`反射板 $\text{W}$ は遠ざかる向きに動くため、$u$ の符号が1段階目・2段階目とも逆になっている。`,
        },
        {
          id: "d",
          text: r`1段階目を $f' = \frac{V - u}{V + v_s}f_0$、2段階目を $f'' = \frac{V}{V + u}f'$ として順に立式する`,
          isCorrect: false,
          trapReason: r`音源 $\text{S}$ は反射板 $\text{W}$ に近づく向きに進むため、1段階目の分母は $V + v_s$ ではなく $V - v_s$ である。`,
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
      question: r`振動数 $f_0 = 640\text{ Hz}$ の静止音源 $\text{S}$ に対し、観測者 $\text{O}$ が速さ $v_o = 40\text{ m/s}$ で移動している。ある瞬間、$\text{O}$ の進む向きは $\text{O}$ から $\text{S}$ へ向かう音線と $60^\circ$ の角をなしていた（$\text{S}$ に近づく向き）。同時に $\text{O}$ から $\text{S}$ へ向かう向きに速さ $w = 20\text{ m/s}$ の風が吹いている（無風時の音速 $V = 340\text{ m/s}$）。この瞬間 $\text{O}$ が聞く振動数 $f$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`逆風で $V_{\text{eff}} = V - w$ とし、音線成分 $v_o\cos 60^\circ$ を用いて $f = \frac{V_{\text{eff}} + v_o\cos 60^\circ}{V_{\text{eff}}}f_0$ と立てる`,
          isCorrect: true,
          trapReason: r`音は $\text{S} \to \text{O}$ へ逆風で進むため $V_{\text{eff}} = V - w$ とし、音源へ近づく音線成分 $v_o\cos 60^\circ$ を分子に足すのが厳密。`,
        },
        {
          id: "b",
          text: r`逆風で $V_{\text{eff}} = V - w$ とし、観測者の速さ $v_o$ を射影せず $f = \frac{V_{\text{eff}} + v_o}{V_{\text{eff}}}f_0$ と立てる`,
          isCorrect: false,
          trapReason: r`ドップラー効果に効くのは音線方向の速度成分のみであり、$\cos 60^\circ$ の射影が抜けている。`,
        },
        {
          id: "c",
          text: r`逆風で $V_{\text{eff}} = V - w$ とし、音線成分 $v_o\cos 60^\circ$ を引いて $f = \frac{V_{\text{eff}} - v_o\cos 60^\circ}{V_{\text{eff}}}f_0$ と立てる`,
          isCorrect: false,
          trapReason: r`観測者は音源に近づく向きへ進んでいるため、分子では $v_o\cos 60^\circ$ を引くのではなく足す必要がある。`,
        },
        {
          id: "d",
          text: r`追い風で $V_{\text{eff}} = V + w$ とし、音線成分 $v_o\cos 60^\circ$ を用いて $f = \frac{V_{\text{eff}} + v_o\cos 60^\circ}{V_{\text{eff}}}f_0$ と立てる`,
          isCorrect: false,
          trapReason: r`音は $\text{S} \to \text{O}$ へ進むのに風は $\text{O} \to \text{S}$ 向きのため逆風であり、対地音速は $V - w$ になる。`,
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
      question: r`一定の速さ $v_s$ で直線上を進む音源（固有振動数 $f_0$）と、その直線から距離 $h > 0$ 離れた静止観測者 $\text{O}$ がある（無風、音速 $V$、$v_s < V$）。音源が $\text{O}$ への最接近点（垂線の足）を通過する瞬間に「発した音」を $\text{O}$ が聞くときの振動数 $f_1$ と、音源が最接近点を通過する瞬間に「ちょうど $\text{O}$ が聞いている音」の振動数 $f_2$ を比べたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$f_1$ は音源の速さ $v_s$ を接近向きにそのまま代入し、$f_2$ は最接近点の $\theta = 90^\circ$ から判定する`,
          isCorrect: false,
          trapReason: r`最接近点で発射される音は速度ベクトルと音線が直交し、音の到達遅れによる $f_1$ と $f_2$ の役割も反対である。`,
        },
        {
          id: "b",
          text: r`音の伝播時間はゼロとして $f_1$ と $f_2$ の両方を最接近点（$\theta = 90^\circ$）での発射音として判定する`,
          isCorrect: false,
          trapReason: r`有限の音速 $V$ があるため、通過瞬間に届く音はそれより前に近づきながら発射された音である。`,
        },
        {
          id: "c",
          text: r`$f_1$ は $\theta = 90^\circ$ で視線成分 $0$ とし、$f_2$ は到達遅れ前の接近位置（$\theta < 90^\circ$）で判定する`,
          isCorrect: true,
          trapReason: r`「発した瞬間」と「聞こえる瞬間」は伝播時間分だけ発射位置がずれるため、$f_1$ は直交位置・$f_2$ は接近中の位置で評価する。`,
        },
        {
          id: "d",
          text: r`$f_1$ を到達遅れ分の前の接近位置（$\theta < 90^\circ$）で判定し、$f_2$ を発射時の $\theta = 90^\circ$ で判定する`,
          isCorrect: false,
          trapReason: r`最接近点で発射される音（$f_1$）と通過瞬間に届く音（$f_2$）の対応が入れ替わっている。`,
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
      question: r`距離 $d = 5.0\text{ m}$ 離れた2つの波源 $\text{S}_1,\ \text{S}_2$ が、逆位相・同じ振動数で波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。線分 $\text{S}_1\text{S}_2$ 上で、両端 $\text{S}_1,\ \text{S}_2$ を除く区間にできる腹の個数と節の個数を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`腹 $r_1 - r_2 = m\lambda$、節 $r_1 - r_2 = (m + \frac{1}{2})\lambda$ に $-d < r_1 - r_2 < d$ を課す`,
          isCorrect: false,
          trapReason: r`これは2波源が同位相のときの条件であり、逆位相では強め合いと弱め合いの対応が反転する。`,
        },
        {
          id: "b",
          text: r`腹 $r_1 - r_2 = (m + \frac{1}{2})\lambda$、節 $r_1 - r_2 = m\lambda$ に $-d \le r_1 - r_2 \le d$ を課す`,
          isCorrect: false,
          trapReason: r`等号を含めると $|r_1 - r_2| = d$ を満たす波源 $\text{S}_1,\ \text{S}_2$ 自身（両端の2点）まで個数に入る。`,
        },
        {
          id: "c",
          text: r`腹 $r_1 - r_2 = m\lambda$、節 $r_1 - r_2 = (m + \frac{1}{2})\lambda$ に $-d \le r_1 - r_2 \le d$ を課す`,
          isCorrect: false,
          trapReason: r`同位相の条件になっており、等号を含めると波源 $\text{S}_1,\ \text{S}_2$ 自身（両端の2点）まで個数に入る。`,
        },
        {
          id: "d",
          text: r`腹 $r_1 - r_2 = (m + \frac{1}{2})\lambda$、節 $r_1 - r_2 = m\lambda$ に $-d < r_1 - r_2 < d$ を課す`,
          isCorrect: true,
          trapReason: r`逆位相では半整数波長が腹・整数波長が節となり、両端を除く線分内では経路差が $-d < r_1 - r_2 < d$ の範囲をとる。`,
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
      question: r`距離 $d = 6.0\text{ m}$ 離れた2つの同位相の波源 $\text{S}_1,\ \text{S}_2$ が、波長 $\lambda = 2.0\text{ m}$ の円形波を送り出している。2波源の中点を中心とし、$\text{S}_1\text{S}_2$ を十分に取り囲む大きな円周（半径 $R \gg d$）上で観測される腹（強め合う点）の総数を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$d\cos\theta = m\lambda$ で $|\cos\theta| \le 1$ とし、$|\cos\theta| < 1$ は $2$ 解、$\pm 1$ は各 $1$ 解とする`,
          isCorrect: true,
          trapReason: r`大きな円周上では延長線（$\theta = 0,\ \pi$）も各1回ずつ交わるため、$|\cos\theta| < 1$ の2解と区別して数えるのが厳密。`,
        },
        {
          id: "b",
          text: r`$d\cos\theta = m\lambda$ で $|\cos\theta| < 1$ とし、延長線上の $\cos\theta = \pm 1$ を除いて各 $2$ 解で数える`,
          isCorrect: false,
          trapReason: r`線分端と異なり大きな円周上では延長線上の半直線（$|r_1 - r_2| = d$）とも交わるため、2交点が抜ける。`,
        },
        {
          id: "c",
          text: r`$d\cos\theta = m\lambda$ で $|\cos\theta| \le 1$ とし、$\cos\theta = \pm 1$ も含めて全整数 $m$ を各 $2$ 解で数える`,
          isCorrect: false,
          trapReason: r`$\cos\theta = +1$ は $\theta = 0$ の1点、$\cos\theta = -1$ は $\theta = \pi$ の1点のみと交わるため2倍に数えすぎている。`,
        },
        {
          id: "d",
          text: r`$d\cos\theta = m\lambda$ を $0 \le \theta < \pi$ の範囲で解き、条件を満たす整数 $m$ ごとに $1$ 解ずつ数える`,
          isCorrect: false,
          trapReason: r`半円周上の交点だけ数えることになり、$\pi < \theta < 2\pi$ 側にできる対称な交点が抜ける。`,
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
      question: r`屈折率 $n_1 = \frac{4}{3}$ の水から屈折率 $n_2 = \frac{3}{2}$ のガラスへ、入射角 $\theta_1 = 80^\circ$ の非常に浅い角度で光を入射させる。境界面での光のふるまいを判定したい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$n_1 < n_2$ より全反射は起きないと判定し、$\sin\theta_2 = \frac{n_1}{n_2}\sin\theta_1$ から $\theta_2$ と $\theta_1$ を比べる`,
          isCorrect: true,
          trapReason: r`屈折率の小→大では臨界角が存在せず、スネルの法則から $\sin\theta_2 < \sin\theta_1$（法線側への屈折）が直接わかる。`,
        },
        {
          id: "b",
          text: r`臨界角を $\sin\theta_c = \frac{n_1}{n_2}$ と置いて求め、$\sin\theta_1$ と $\sin\theta_c$ の大小比較で全反射を判定する`,
          isCorrect: false,
          trapReason: r`全反射は屈折率の大→小の入射でのみ起きる現象であり、水→ガラス（$n_1 < n_2$）には臨界角が存在しない。`,
        },
        {
          id: "c",
          text: r`$n_1 < n_2$ より全反射は起きないと判定し、$\sin\theta_2 = \frac{n_2}{n_1}\sin\theta_1$ から $\theta_2$ と $\theta_1$ を比べる`,
          isCorrect: false,
          trapReason: r`スネルの法則 $n_1\sin\theta_1 = n_2\sin\theta_2$ を変形した屈折率比の分子・分母が逆になっている。`,
        },
        {
          id: "d",
          text: r`ガラスから空気への臨界角 $\sin\theta_c = \frac{1}{n_2}$ を求め、$\sin\theta_1$ との大小比較で全反射を判定する`,
          isCorrect: false,
          trapReason: r`問題文は水とガラスの境界面での入射であり、空気へ出る際の臨界角は判定条件にならない。`,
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
      question: r`空気中（$n_0 = 1.0$）に置かれた屈折率 $n = \frac{\sqrt{5}}{2}$ の直方体ガラスの左の端面に、入射角 $\theta_0$ で光を入射させる。屈折角 $r$ でガラス内へ入った光が上の側面で全反射して外へ漏れないための $\theta_0$ の条件を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`上の側面の全反射条件を $\sin\theta_0 \ge \frac{1}{n}$ と置き、そのまま空気側の入射角 $\theta_0$ の範囲を解く`,
          isCorrect: false,
          trapReason: r`上の側面への入射角は $\theta_0$ ではなく、端面の屈折角 $r$ と余角の関係にある $i' = 90^\circ - r$ である。`,
        },
        {
          id: "b",
          text: r`上の側面の全反射条件 $\cos r \ge \frac{1}{n}$ から出る $r$ の上限を、そのまま $\theta_0$ の上限とする`,
          isCorrect: false,
          trapReason: r`空気側とガラス内では屈折によって角が変わり、$\theta_0 = r$ ではないため、スネルの法則 $\sin\theta_0 = n\sin r$ で換算する必要がある。`,
        },
        {
          id: "c",
          text: r`$\sin\theta_0 = n\sin r$ と上の側面での条件 $\cos r \le \frac{1}{n}$ を連立し、$r$ を消去して $\theta_0$ を解く`,
          isCorrect: false,
          trapReason: r`全反射が起きる条件は $\sin(90^\circ - r) = \cos r \ge \frac{1}{n}$ であり、不等号の向きが逆になっている。`,
        },
        {
          id: "d",
          text: r`端面の $\sin\theta_0 = n\sin r$ と側面の $\cos r \ge \frac{1}{n}$ を連立し、$r$ を消去する`,
          isCorrect: true,
          trapReason: r`端面と側面が直交するため側面への入射角は $90^\circ - r$ となり、スネルの法則と $\cos r \ge \frac{1}{n}$ の連立で厳密に解ける。`,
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
      question: r`空気中で行うヤングの実験で、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を用いる。下側のスリット $\text{S}_2$ の直前に屈折率 $n = 1.6$ の透明薄膜を差し込んだところ、中央明線が下向き（$\text{S}_2$ 側）に明線間隔の $4$ 倍だけ移動した。薄膜の厚さ $t$ と、薄膜挿入後の明線間隔の変化を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`光路差の増分を $nt$ として $nt = 4\lambda$ を立て、明線間隔は $\Delta x = \frac{L\lambda}{d}$ で不変と判定する`,
          isCorrect: false,
          trapReason: r`薄膜に置き換わる空気の厚さ $t$ の分を引く必要があるため、光路差の増分は $nt$ ではなく $(n - 1)t$。`,
        },
        {
          id: "b",
          text: r`光路差の増分を $t$ として $t = 4\lambda$ を立て、明線間隔は $\Delta x = \frac{L\lambda}{d}$ で不変と判定する`,
          isCorrect: false,
          trapReason: r`屈折率 $n$ による光学距離の伸び $(n - 1)t$ ではなく、幾何学的な厚さ $t$ のみを用いている。`,
        },
        {
          id: "c",
          text: r`光路差の増分を $(n - 1)t$ として $(n - 1)t = 4\lambda$ を立て、明線間隔は $\frac{1}{n}$ 倍と判定する`,
          isCorrect: false,
          trapReason: r`片側スリットへの薄膜挿入では干渉条件に定数項が加わるだけなので、明線間隔 $\frac{L\lambda}{d}$ は縮まない。`,
        },
        {
          id: "d",
          text: r`光路差増分を $(n - 1)t$ とし $(n - 1)t = 4\lambda$ を立て、間隔 $\frac{L\lambda}{d}$ は不変とする`,
          isCorrect: true,
          trapReason: r`空気 $t$ を薄膜 $nt$ に替えた増分は $(n - 1)t$ であり、全明線に同じ定数が加わるため縞間隔は保たれる。`,
        },
      ],
      coreExplanation: r`**初手**：片側スリットへの薄膜挿入は、干渉条件に定数 $(n - 1)t$ を加えるだけであり、全体の縞が平行移動する。

1. $4$ 本分の移動条件より：
   $$(n - 1)t = 4\lambda \implies 0.6t = 4 \times 6.0 \times 10^{-7} = 2.4 \times 10^{-6}\text{ m} \implies t = 4.0\ \mu\text{m}$$
2. スクリーン位置 $x$ に関する条件は $\frac{dx}{L} + (n - 1)t = m\lambda$ となるため、隣接明線の間隔 $\Delta x = \frac{L\lambda}{d}$ は**変化しない**。`,
    },
    {
      variantId: "v3",
      question: r`ヤングの実験装置全体を屈折率 $n_w = \frac{4}{3}$ の水中に沈め、さらに上側スリット $\text{S}_1$ の直前に屈折率 $n_g = \frac{3}{2}$、厚さ $t$ の薄いガラス板を入れた。空気中での実験と比べたときの、中央明線の移動向き・光路差の変化分（空気換算）、および明線間隔の倍率を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`光路差変化を $(n_g - n_w)t$ とし、$n_w(r_1 - r_2) = (n_g - n_w)t$ と水中波長 $\lambda_w = \frac{\lambda_0}{n_w}$ を組む`,
          isCorrect: false,
          trapReason: r`$\text{S}_1$ 側の光路長が増えるため等光路長条件は $n_w(r_2 - r_1) = (n_g - n_w)t$ であり、移動向きの符号が逆。`,
        },
        {
          id: "b",
          text: r`光路差変化を $(n_g - 1)t$ とし、$n_w(r_2 - r_1) = (n_g - 1)t$ と水中波長 $\lambda_w = \frac{\lambda_0}{n_w}$ を組む`,
          isCorrect: false,
          trapReason: r`周囲は空気ではなく水（屈折率 $n_w$）であるため、ガラス板に置き換わるのは空気 $t$ ではなく水 $t$。`,
        },
        {
          id: "c",
          text: r`光路差変化を $(n_g - n_w)t$ とし、$n_w(r_2 - r_1) = (n_g - n_w)t$ と水中波長 $\lambda_w = \frac{\lambda_0}{n_w}$ を組む`,
          isCorrect: true,
          trapReason: r`水 $n_w t$ をガラス $n_g t$ に替えた増分 $(n_g - n_w)t$ と、水中の等光路長条件 $n_w(r_2 - r_1) = (n_g - n_w)t$ および水中波長 $\frac{\lambda_0}{n_w}$ を正確に組み合わせた立式。`,
        },
        {
          id: "d",
          text: r`光路差変化を $(n_g - n_w)t$ とし、$n_w(r_2 - r_1) = (n_g - n_w)t$ と水中波長 $\lambda_w = n_w\lambda_0$ を組む`,
          isCorrect: false,
          trapReason: r`水中では波長が $n_w$ 倍ではなく $\frac{1}{n_w}$ 倍に縮むため、明線間隔の倍率が逆数になる。`,
        },
      ],
      coreExplanation: r`**初手**：水中にある装置へガラス板を入れるときは、「周囲の媒質（水）の光学距離 $n_w t$」を「ガラスの光学距離 $n_g t$」で置き換える。

1. $\text{S}_1$ 側の光路差増分（空気換算）：
   $$\Delta L = (n_g - n_w)t = \left(\frac{3}{2} - \frac{4}{3}\right)t = \frac{1}{6}t > 0$$
2. 等光路長条件 $n_w r_1 + (n_g - n_w)t = n_w r_2$ より $n_w(r_2 - r_1) = (n_g - n_w)t > 0$。$\text{S}_1$ 側が光学的に長くなるため、中央明線は**上向き（$\text{S}_1$ 側）**へ移動する。
3. 装置全体が水中にあるため波長は $\lambda_w = \frac{\lambda_0}{n_w} = \frac{3}{4}\lambda_0$ となり、明線間隔は $\Delta x' = \frac{L\lambda_w}{d} = \frac{3}{4}\Delta x$ に縮む。
4. 移動本数は $\lambda_0 = n_w\lambda_w$ より $N = \frac{r_2 - r_1}{\lambda_w} = \frac{(n_g - n_w)t}{n_w\lambda_w} = \frac{(n_g - n_w)t}{\lambda_0}$ となる。`,
    },
  ],
  "WA-11": [
    {
      variantId: "v2",
      question: r`$1\text{ mm}$ あたり $1000$ 本の溝が刻まれた回折格子に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射する。格子から $L = 1.0\text{ m}$ 離れた平行な平板スクリーン上で、$1$ 次の明点（$m = 1$）ができる位置の中心からの距離 $x_1$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`格子定数 $d$ から $\sin\theta_1 = \frac{\lambda}{d}$ を求め、微小角近似を用いて $x_1 \approx L\sin\theta_1$ と置く`,
          isCorrect: false,
          trapReason: r`回折格子では回折角が大きくなりやすく、$\sin\theta_1 = 0.60$ のような角度で $\tan\theta_1 \approx \sin\theta_1$ の近似は成り立たない。`,
        },
        {
          id: "b",
          text: r`格子定数 $d$ から $\sin\theta_1 = \frac{\lambda}{d}$ と $\cos\theta_1$ を求め、厳密に $x_1 = L\tan\theta_1$ と置く`,
          isCorrect: true,
          trapReason: r`平板スクリーン上の位置は三角比から $x_1 = L\tan\theta_1 = L\frac{\sin\theta_1}{\sqrt{1 - \sin^2\theta_1}}$ で厳密に決まる。`,
        },
        {
          id: "c",
          text: r`格子定数 $d$ から $\sin\theta_1 = \frac{\lambda}{d}$ と $\cos\theta_1$ を求め、厳密に $x_1 = L\cos\theta_1$ と置く`,
          isCorrect: false,
          trapReason: r`スクリーン距離 $L$ は隣辺、明点位置 $x_1$ は対辺にあたるため、比 $\frac{x_1}{L}$ は $\cos\theta_1$ ではなく $\tan\theta_1$。`,
        },
        {
          id: "d",
          text: r`格子定数 $d$ から $\sin\theta_1 = \frac{\lambda}{d}$ と $\cos\theta_1$ を求め、$x_1 = \frac{L}{\tan\theta_1}$ と置く`,
          isCorrect: false,
          trapReason: r`$\tan\theta_1 = \frac{x_1}{L}$ の関係から $x_1$ を解く際の乗除が逆になっている。`,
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
      question: r`$1\text{ mm}$ あたり $400$ 本の溝がある回折格子に、波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に入射し、格子から距離 $L$ の平行な十分に広い平板スクリーンに映す。観測できる明点の総数（$0$ 次を含む）と、最も外側（最大次数）の明点の位置の比 $\frac{x_{\max}}{L}$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$|\sin\theta| < 1$ で全整数 $m$ を数え、最大次数では $\frac{x_{\max}}{L} \approx \sin\theta_{\max}$ と近似する`,
          isCorrect: false,
          trapReason: r`最大次数は $90^\circ$ に近い大角度となるため、$\tan\theta_{\max} \approx \sin\theta_{\max}$ の微小角近似は大きくずれる。`,
        },
        {
          id: "b",
          text: r`$|\sin\theta| < 1$ で数え、$\frac{x_{\max}}{L} = \frac{\sin\theta_{\max}}{\sqrt{1 + \sin^2\theta_{\max}}}$ とする`,
          isCorrect: false,
          trapReason: r`$\cos\theta = \sqrt{1 - \sin^2\theta}$ の根号内の符号が誤っている。`,
        },
        {
          id: "c",
          text: r`$0 \le \sin\theta < 1$ の範囲で $m$ を数え、$\cos\theta_{\max}$ 経由で $\frac{x_{\max}}{L} = \tan\theta_{\max}$ を求める`,
          isCorrect: false,
          trapReason: r`非負の次数 $m \ge 0$ だけ数えており、反対側（$m < 0$）に現れる対称な明点が抜けている。`,
        },
        {
          id: "d",
          text: r`$|\sin\theta| < 1$ で正・負・$0$ の $m$ を数え、$\cos\theta_{\max}$ 経由で $\frac{x_{\max}}{L} = \tan\theta_{\max}$ を求める`,
          isCorrect: true,
          trapReason: r`有限平板スクリーン条件 $|\sin\theta| < 1$ で両側の明点を数え、$\cos\theta = \sqrt{1 - \sin^2\theta}$ から厳密に $\tan\theta_{\max}$ を出すのが正攻法。`,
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
      question: r`反射防止コートを施したガラスレンズ（屈折率 $n_3 = 1.5$）がある。空気（$n_1 = 1.0$）とガラスの間に、屈折率 $n_2 = 1.25$、厚さ $d$ の薄膜を挟み、波長 $\lambda = 550\text{ nm}$ の光をほぼ垂直に当てる。反射光が弱め合う（反射防止される）最小の膜厚 $d$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`位相ずれを $1$ 回とし、弱め合い条件 $2n_2 d = m\lambda$ に最小の正の整数 $m = 1$ を代入して解く`,
          isCorrect: false,
          trapReason: r`上面（$1.0 \to 1.25$）・下面（$1.25 \to 1.5$）とも小→大のため位相ずれは1回ではなく2回起きる。`,
        },
        {
          id: "b",
          text: r`位相ずれを $2$ 回とし、弱め合い条件 $2d = (m + \frac{1}{2})\lambda$ に $m = 0$ を代入して解く`,
          isCorrect: false,
          trapReason: r`位相ずれ回数と半整数波長の選択は合っているが、膜内の往復光学距離 $2n_2 d$ に屈折率 $n_2$ が掛かっていない。`,
        },
        {
          id: "c",
          text: r`位相ずれを $2$ 回とし、弱め合い条件 $2n_2 d = (m + \frac{1}{2})\lambda$ に $m = 0$ を代入して解く`,
          isCorrect: true,
          trapReason: r`上下2面とも小→大反射で追加位相差は $0$（計 $2\pi$）のため、反射光の弱め合いは $2n_2 d = (m + \frac{1}{2})\lambda$ の $m = 0$ で最小になる。`,
        },
        {
          id: "d",
          text: r`位相ずれを $2$ 回とし、弱め合い条件 $4n_2 d = (m + \frac{1}{2})\lambda$ に $m = 0$ を代入して解く`,
          isCorrect: false,
          trapReason: r`膜を1往復する幾何距離は $2d$ のため、光学距離の係数も $4n_2 d$ ではなく $2n_2 d$ である。`,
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
      question: r`空気（$n_1 = 1.0$）と水（$n_3 = 1.33$）の間に、屈折率 $n_2 = 1.5$、厚さ $d$ の油膜がある。上から波長 $\lambda = 600\text{ nm}$ の単色光をほぼ垂直に入射し、水面側へ通り抜ける透過光の強め合いを調べる。直接透過光と膜内で2回反射した透過光の間の位相ずれ、強め合いの条件式、および強め合う最小の正の膜厚 $d$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`反射光と同様に位相ずれ $1$ 回とし、$2n_2 d = (m + \frac{1}{2})\lambda$ を $m = 1$ で解く`,
          isCorrect: false,
          trapReason: r`透過光側で比較するのは膜内の2回反射（ともに大→小）であり、反射光側とは位相ずれ回数が異なる。`,
        },
        {
          id: "b",
          text: r`反射光と同様に位相ずれ $1$ 回とし、$2n_2 d = (m + \frac{1}{2})\lambda$ を $m = 0$ で解く`,
          isCorrect: false,
          trapReason: r`これは反射光側の強め合い条件であり、エネルギー保存により透過光側では明暗が反転する。`,
        },
        {
          id: "c",
          text: r`膜内2回反射の位相ずれを $0$ 回とし、強め合い $2d = m\lambda$ を $m = 1$ で解く`,
          isCorrect: false,
          trapReason: r`位相ずれ回数の判定は正しいが、膜内往復の光学距離 $2n_2 d$ から屈折率 $n_2$ が抜けている。`,
        },
        {
          id: "d",
          text: r`膜内2回反射の位相ずれを $0$ 回とし、強め合い $2n_2 d = m\lambda$ を $m = 1$ で解く`,
          isCorrect: true,
          trapReason: r`下面（$1.5 \to 1.33$）・上面（$1.5 \to 1.0$）とも大→小反射で位相ずれ $0$ のため、透過光の強め合いは $2n_2 d = m\lambda$。`,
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
      question: r`屈折率 $n_g = 1.5$ の平凸レンズ（曲率半径 $R$）を屈折率 $n_p = 1.8$ の平面ガラス板に載せ、そのすき間を屈折率 $n = 1.6$ の液体で満たした。上から真空中波長 $\lambda_0$ の単色光をほぼ垂直に当てて反射光を観察するとき、中心の明暗と液層厚 $d$ における明環の条件式（$m = 0, 1, 2, \dots$）を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`上下反射の位相ずれを $1$ 回（中心は暗）とし、明環条件を $2nd = (m + \frac{1}{2})\lambda_0$ と置く`,
          isCorrect: false,
          trapReason: r`ここでは $n_g < n < n_p$ の順に屈折率が大きくなるため、上面・下面とも位相が $\pi$ ずれる計2回となる。`,
        },
        {
          id: "b",
          text: r`上下反射の位相ずれを $2$ 回（中心は明）とし、明環条件を $2nd = m\lambda_0$ と置いて解く`,
          isCorrect: true,
          trapReason: r`上面（$1.5 \to 1.6$）・下面（$1.6 \to 1.8$）とも小→大で追加位相差が $0$ のため、中心は明るく明環は $2nd = m\lambda_0$。`,
        },
        {
          id: "c",
          text: r`上下反射の位相ずれを $2$ 回（中心は明）とし、明環条件を $2d = m\lambda_0$ と置く`,
          isCorrect: false,
          trapReason: r`液体で満たした層の光学距離には屈折率 $n$ を掛ける必要があるため、$2d$ ではなく $2nd$ になる。`,
        },
        {
          id: "d",
          text: r`上下反射の位相ずれを $1$ 回（中心は暗）とし、明環条件を $\frac{2d}{n} = m\lambda_0$ と置く`,
          isCorrect: false,
          trapReason: r`液層内の波長は $\frac{\lambda_0}{n}$ なので光路差は $n$ 倍（$2nd$）になり、位相ずれ回数も合っていない。`,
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
      question: r`屈折率 $n_g = 1.5$ の同じ平板ガラス2枚を重ね、一端を密着させて他端に厚さ $D = 3.0 \times 10^{-5}\text{ m}$ の薄い箔を挟み、長さ $L = 10\text{ cm}$ のくさび形空気層を作った。上から波長 $\lambda = 6.0 \times 10^{-7}\text{ m}$ の単色光を垂直に当てて反射光を観察するとき、接触線の明暗と隣り合う暗線の間隔 $\Delta x$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`位相ずれを $0$ 回（接触線は明）とし、$d(x) = \frac{D}{L}x$ と $2\Delta d = \lambda$ から $\Delta x$ を出す`,
          isCorrect: false,
          trapReason: r`空気層下面（$1.0 \to 1.5$）の反射で位相が $\pi$ ずれるため、$d = 0$ の接触線は暗くなる。`,
        },
        {
          id: "b",
          text: r`位相ずれを $1$ 回（接触線は暗）とし、$d(x) = \frac{D}{L}x$ と $\Delta d = \lambda$ から $\Delta x$ を出す`,
          isCorrect: false,
          trapReason: r`光は空気層を往復するため、光路差の変化は $\Delta d$ ではなく $2\Delta d$ になる。`,
        },
        {
          id: "c",
          text: r`位相ずれを $1$ 回（接触線は暗）とし、$d(x) = \frac{D}{L}x$ と $2\Delta d = \lambda$ から $\Delta x$ を出す`,
          isCorrect: true,
          trapReason: r`下面のみの1回位相ずれで接触線は暗くなり、相似関係 $d(x) = \frac{D}{L}x$ と往復光路差増分 $2\Delta d = \lambda$ から間隔が確定する。`,
        },
        {
          id: "d",
          text: r`位相ずれを $1$ 回（接触線は暗）とし、$d(x) = \frac{D}{L}x$ と $2\Delta d = \frac{\lambda}{2}$ から $\Delta x$ を出す`,
          isCorrect: false,
          trapReason: r`$2\Delta d = \frac{\lambda}{2}$ は暗線と明線の間隔であり、隣り合う暗線どうしの間隔には $\lambda$ 分の変化が必要。`,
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
      question: r`焦点距離 $f_1 = +15\text{ cm}$ の凸レンズ $\text{L}_1$ の後方 $d = 20\text{ cm}$ の位置に、焦点距離の大きさ $20\text{ cm}$ の凹レンズ $\text{L}_2$ を同軸に置いた。$\text{L}_1$ の前方 $a_1 = 30\text{ cm}$ に物体を置くとき、$\text{L}_2$ に対する物体距離 $a_2$ の符号付きの値と、最終的な像の位置・種類を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\text{L}_1$ の像距離 $b_1$ から $a_2 = d - b_1$ と引き継ぎ、凹レンズ $\text{L}_2$ に $f_2 = -20\text{ cm}$ を代入する`,
          isCorrect: true,
          trapReason: r`標準符号ルールで $a_2 = d - b_1$ と置けば $\text{L}_2$ 後方の仮想物体も負の $a_2$ として正しく扱え、凹レンズは $f_2 < 0$。`,
        },
        {
          id: "b",
          text: r`$\text{L}_1$ の像距離 $b_1$ から $a_2 = b_1 - d$ と引き継ぎ、凹レンズ $\text{L}_2$ に $f_2 = -20\text{ cm}$ を代入する`,
          isCorrect: false,
          trapReason: r`$\text{L}_1$ の像は $\text{L}_2$ の後方（仮想物体）にあるため、$a_2 = d - b_1 < 0$ と負符号にする必要がある。`,
        },
        {
          id: "c",
          text: r`$\text{L}_1$ の像距離 $b_1$ から $a_2 = d - b_1$ と引き継ぎ、凹レンズ $\text{L}_2$ に $f_2 = +20\text{ cm}$ を代入する`,
          isCorrect: false,
          trapReason: r`仮想物体への引き継ぎは正しいが、凹レンズ $\text{L}_2$ は発散レンズなので焦点距離の符号は負（$f_2 = -20\text{ cm}$）。`,
        },
        {
          id: "d",
          text: r`$\text{L}_1$ の像距離 $b_1$ から $a_2 = b_1 - d$ と引き継ぎ、凹レンズ $\text{L}_2$ に $f_2 = +20\text{ cm}$ を代入する`,
          isCorrect: false,
          trapReason: r`仮想物体距離 $a_2 = d - b_1$ の符号と、凹レンズの焦点距離 $f_2 = -20\text{ cm}$ の符号がどちらも反転している。`,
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
      question: r`焦点距離 $f_1 = +20\text{ cm}$ の凸レンズ $\text{L}_1$ と $f_2 = +20\text{ cm}$ の凸レンズ $\text{L}_2$ を間隔 $d = 10\text{ cm}$ で同軸に並べた。$\text{L}_1$ の前方 $a_1 = 10\text{ cm}$ に物体を置くとき、$\text{L}_2$ に対する物体距離 $a_2$ と最終像の位置・種類を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\text{L}_1$ の虚像距離 $b_1 < 0$ に対し $a_2 = |b_1| - d$ と置き、$\text{L}_2$ の公式（$f_2 = +20\text{ cm}$）へ代入する`,
          isCorrect: false,
          trapReason: r`虚像は $\text{L}_1$ のさらに前方にできるため、$\text{L}_2$ からの距離は差ではなく和（$|b_1| + d = d - b_1$）になる。`,
        },
        {
          id: "b",
          text: r`$\text{L}_1$ の虚像距離 $b_1 < 0$ に対し $a_2 = d - b_1$ と置き、$\text{L}_2$ の公式（$f_2 = +20\text{ cm}$）へ代入する`,
          isCorrect: true,
          trapReason: r`$b_1 < 0$ の場合も引き継ぎ式 $a_2 = d - b_1$ がそのまま成立し、$\text{L}_2$ 前方の実物として正の $a_2$ を得られる。`,
        },
        {
          id: "c",
          text: r`$\text{L}_1$ の虚像距離 $b_1 < 0$ に対し $a_2 = d - |b_1|$ と置き、$\text{L}_2$ の公式（$f_2 = +20\text{ cm}$）へ代入する`,
          isCorrect: false,
          trapReason: r`$b_1$ の負符号を外して引くと $\text{L}_2$ 後方の仮想物体として扱ってしまい、実際の像の位置と合わない。`,
        },
        {
          id: "d",
          text: r`$\text{L}_1$ の虚像距離 $b_1 < 0$ に対し $a_2 = -(d - b_1)$ と置き、$\text{L}_2$ の公式（$f_2 = +20\text{ cm}$）へ代入する`,
          isCorrect: false,
          trapReason: r`$\text{L}_1$ の虚像は $\text{L}_2$ より前方にあり光はそこから広がって届くため、$\text{L}_2$ にとっての物体距離 $a_2$ は正。`,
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
      question: r`ガラス基板（屈折率 $n_g = 1.5$）の上に屈折率 $n = \frac{4}{3}$、厚さ $d$ の薄膜が塗られている。空気中（$n_0 = 1.0$）から真空中波長 $\lambda$ の単色光を $\sin i = \frac{2}{3}$ となる入射角 $i$ で斜めに入射させるとき、反射光が弱め合う条件式（$m = 0, 1, 2, \dots$）を立てたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$n_0\sin i = n\sin r$ で屈折角 $r$ を出し、$2nd\cos r$ を位相ずれ $2$ 回で $(m + \frac{1}{2})\lambda$ に結ぶ`,
          isCorrect: true,
          trapReason: r`スネルの法則から膜内の $\cos r$ を求め、上下とも小→大の2回位相ずれから弱め合いを半整数波長にするのが厳密。`,
        },
        {
          id: "b",
          text: r`入射角 $i$ をそのまま使って光路差を $2nd\cos i$ と置き、位相ずれ $2$ 回で $(m + \frac{1}{2})\lambda$ に結ぶ`,
          isCorrect: false,
          trapReason: r`光路差 $2nd\cos r$ に入る角度は空気側の入射角 $i$ ではなく、膜内を進む光の屈折角 $r$ である。`,
        },
        {
          id: "c",
          text: r`$n_0\sin i = n\sin r$ で屈折角 $r$ を出し、$2nd\cos r$ を位相ずれ $1$ 回として $m\lambda$ に結ぶ`,
          isCorrect: false,
          trapReason: r`上面（$1.0 \to \frac{4}{3}$）と下面（$\frac{4}{3} \to 1.5$）の両方が小→大反射のため、位相ずれは2回（追加位相差 $0$）になる。`,
        },
        {
          id: "d",
          text: r`入射角 $i$ をそのまま使って光路差を $2nd\cos i$ と置き、位相ずれ $1$ 回として $m\lambda$ に結ぶ`,
          isCorrect: false,
          trapReason: r`光路差に効くのは膜内の屈折角 $r$ であり、上下2面とも小→大のため位相ずれも2回（追加位相差 $0$）になる。`,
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
      question: r`空気中にある屈折率 $n = 1.5$、厚さ $d = 300\text{ nm}$ の薄膜に白色光を当てて反射光を観察する。垂直入射（$i = 0^\circ$）では可視光域で $m = 1$ の明波長 $\lambda_0 = 600\text{ nm}$ の光が強く反射して見えた。ここから入射角を傾けて $\sin i = 0.90$ としたとき、強く反射する波長のずれる向きと、同じ $m = 1$ の明波長 $\lambda'$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$\sin i = n\sin r$ から $\cos r$ を出し、光路差 $\frac{2nd}{\cos r} = \frac{3}{2}\lambda'$ として長波長側へずらして解く`,
          isCorrect: false,
          trapReason: r`傾けるほど光路差は $2nd\cos r$ に従って減少するため、$\cos r$ を分母に入れるとずれる向きが逆になる。`,
        },
        {
          id: "b",
          text: r`$\sin i = n\sin r$ から $\cos r$ を出し、光路差 $2nd\cos r = \frac{3}{2}\lambda'$ として短波長側へずらして解く`,
          isCorrect: true,
          trapReason: r`屈折角 $r$ の増加で $\cos r$ が減少するため光路差 $2nd\cos r$ が小さくなり、同じ次数 $m = 1$ の明波長は短波長側へ移る。`,
        },
        {
          id: "c",
          text: r`入射角 $i$ の $\cos i$ を直接用い、光路差 $2nd\cos i = \frac{3}{2}\lambda'$ として短波長側へずらして解く`,
          isCorrect: false,
          trapReason: r`薄膜光路差の余弦に入るのは空気側の入射角 $i$ ではなく、スネルの法則から求める膜内の屈折角 $r$ である。`,
        },
        {
          id: "d",
          text: r`光路差は膜厚だけで決まる $2nd$ のまま不変とし、入射角を傾けても明波長 $\lambda' = \lambda_0$ と置く`,
          isCorrect: false,
          trapReason: r`薄膜干渉の光路差は $2nd\cos r$ として屈折角 $r$ に依存するため、観察角度を変えると強め合う波長がシフトする。`,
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
      question: r`屈折率 $n_1 = 1.5$ のガラス中を波長 $\lambda_1 = 4.0 \times 10^{-7}\text{ m}$ で進む単色光（真空中の光速 $c = 3.0 \times 10^8\text{ m/s}$）が、屈折率 $n_2 = 1.2$ の液体中へ垂直に入射した。液体中での波長 $\lambda_2$ と光の速さ $v_2$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`振動数 $f$ 不変から $\lambda_2 = \frac{n_2}{n_1}\lambda_1$ と置き、速さも比をそのまま用いて $v_2 = \frac{n_2}{n_1}v_1$ と立てる`,
          isCorrect: false,
          trapReason: r`波長・速さは屈折率に反比例するため、正しい関係は $n_1\lambda_1 = n_2\lambda_2$ であり、比の分子・分母が逆。`,
        },
        {
          id: "b",
          text: r`波長を $\lambda_2 = \lambda_1$ のまま固定し、速さ $v_2 = \frac{c}{n_2}$ から振動数が変化するものとして式を立てる`,
          isCorrect: false,
          trapReason: r`境界面で連続に保たれるのは振動数 $f$ であり、波長 $\lambda$ は速さに比例して変化する。`,
        },
        {
          id: "c",
          text: r`振動数 $f$ 不変から $n_1\lambda_1 = n_2\lambda_2 = \lambda_0$ と置き、速さ $v_2 = \frac{c}{n_2}$ と合わせて求める`,
          isCorrect: true,
          trapReason: r`真空中波長 $\lambda_0 = n_1\lambda_1$ と光速 $c = n_1 v_1$ を基準に置けば、屈折率 $n_2$ の媒質への変換が正確に決まる。`,
        },
        {
          id: "d",
          text: r`ガラス中の $\lambda_1$ を基準の真空中波長とみなして $\lambda_2 = \frac{\lambda_1}{n_2}$ とし、$v_2 = \frac{c}{n_2}$ で求める`,
          isCorrect: false,
          trapReason: r`$\lambda_1$ はすでに屈折率 $n_1$ で縮んだ波長なので、真空中波長へ戻すにはまず $n_1\lambda_1$ を計算する必要がある。`,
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
      question: r`媒質1（速さ $v_1 = 0.60\text{ m/s}$）を振動数 $f_1 = 2.0\text{ Hz}$ で伝わる平面波が、入射角 $\theta_1 = 60^\circ$ で媒質2との境界に入射し、屈折角 $\theta_2 = 30^\circ$ で進んだ。媒質2での振動数 $f_2$ と波長 $\lambda_2$ を求めたい。最初の一手（立式方針）として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`振動数 $f_2 = f_1$ と固定し、$\lambda_1 = \frac{v_1}{f_1}$ を出してから $\lambda_2 = \frac{\sin\theta_1}{\sin\theta_2}\lambda_1$ と立てる`,
          isCorrect: false,
          trapReason: r`屈折の法則は $\frac{\sin\theta_1}{\sin\theta_2} = \frac{\lambda_1}{\lambda_2}$ のため、$\lambda_2 = \frac{\sin\theta_2}{\sin\theta_1}\lambda_1$ となり比が逆。`,
        },
        {
          id: "b",
          text: r`波長を $\lambda_2 = \lambda_1$ と固定し、屈折の法則の比を用いて $f_2 = \frac{\sin\theta_2}{\sin\theta_1}f_1$ と立てる`,
          isCorrect: false,
          trapReason: r`境界面で保たれる不変量は振動数 $f$ であり、波長 $\lambda$ の方が屈折角に応じて変化する。`,
        },
        {
          id: "c",
          text: r`振動数 $f_2 = f_1$ と固定し、$\lambda_1 = \frac{v_1}{f_1}$ を出してから $\frac{\lambda_1}{\lambda_2} = \frac{\sin\theta_1}{\sin\theta_2}$ と立てる`,
          isCorrect: true,
          trapReason: r`媒質境界での $f_2 = f_1$ 不変と、屈折の法則 $\frac{\sin\theta_1}{\sin\theta_2} = \frac{\lambda_1}{\lambda_2}$ を組み合わせれば直ちに確定する。`,
        },
        {
          id: "d",
          text: r`振動数 $f_2 = f_1$ と固定し、$\lambda_1 = \frac{v_1}{f_1}$ を出してから角度比 $\frac{\lambda_1}{\lambda_2} = \frac{\theta_1}{\theta_2}$ と立てる`,
          isCorrect: false,
          trapReason: r`屈折の法則は角度そのものの比ではなく、正弦（$\sin$）の比で表される関係式である。`,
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

import type { ProblemVariant } from "@/types/physics";

const r = String.raw;

export const EM_B_VARIANTS: Record<string, [ProblemVariant, ProblemVariant]> = {
  "EM-15": [
    {
      variantId: "v2",
      question: r`質量 $m$、電気量 $-e$（$e > 0$）の電子が、紙面の裏から表向き（$\odot$）の一様磁場 $B$ 中に、上向き（$+y$ 方向）の速さ $v$ で垂直に入射した。回転の向きと、速さを $2v$ にしたときの軌道半径 $r$・周期 $T$ の変化を判定する初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`力を左向き（反時計回り）と確定し、$r$ と $T$ はともに $2$ 倍になると判定する。`,
          isCorrect: false,
          trapReason: r`回転向きと $r \propto v$ は正しいが、周期 $T = \frac{2\pi m}{eB}$ には速さ $v$ が含まれず変化しない。`,
        },
        {
          id: "b",
          text: r`力を右向き（時計回り）と確定し、$r = \frac{mv}{eB}$ は $2$ 倍・$T = \frac{2\pi m}{eB}$ は不変と判定する。`,
          isCorrect: false,
          trapReason: r`電子は負電荷なので、電流向きは $-y$（下向き）。フレミング左手の法則より力は $-x$（左向き・反時計回り）になる。`,
        },
        {
          id: "c",
          text: r`力を左向き（反時計回り）と確定し、$r$ は $2$ 倍・周期は $T = \frac{2\pi r}{v}$ より $\frac{1}{2}$ 倍と判定する。`,
          isCorrect: false,
          trapReason: r`分子の $r$ も同時に $2$ 倍になるため、比 $\frac{r}{v}$ は一定で $T$ は変わらない。`,
        },
        {
          id: "d",
          text: r`力を左向き（反時計回り）と確定し、$m\frac{v^2}{r} = evB$ から $r$ は $2$ 倍・$T = \frac{2\pi m}{eB}$ は不変と判定する。`,
          isCorrect: true,
          trapReason: r`電流を $-y$ に読み替えて力の向きを左と定め、$r$ の比例関係と $T$ の速さ非依存性を正しく導いている。`,
        },
      ],
      coreExplanation: r`① **負電荷の力の向き**：電子が $+y$ へ進むことは電流が $-y$ へ流れることと同じ。$\vec{B}$ が $+z$（$\odot$）なので力は **$-x$（左向き）**、すなわち**反時計回り**。
② **半径と周期**：
$$m\frac{v^2}{r} = evB \implies r = \frac{mv}{eB} \propto v$$
$$T = \frac{2\pi r}{v} = \frac{2\pi m}{eB}\;\text{（}v\text{ によらず不変）}$$
したがって速さ $2v$ で $r$ は **$2$ 倍**、$T$ は**不変**。`,
    },
    {
      variantId: "v3",
      question: r`静止状態の陽子（質量 $m$、電気量 $+e$）と $\alpha$ 粒子（質量 $4m$、電気量 $+2e$）を同じ電圧 $V$ で加速し、同一の一様磁場 $B$ に垂直に入射させた。円軌道の半径比 $\frac{r_\alpha}{r_p}$ と周期比 $\frac{T_\alpha}{T_p}$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`加速式 $\frac{1}{2}Mv^2 = QV$ と $r = \frac{Mv}{QB}$ を連立し、$r \propto \sqrt{\frac{M}{Q}}$・$T \propto \frac{M}{Q}$ から $r_\alpha = \sqrt{2}\,r_p$・$T_\alpha = 2T_p$ とする。`,
          isCorrect: true,
          trapReason: r`電圧 $V$ が同じなら速度 $v = \sqrt{2QV/M}$ が異なるため、$v$ を消去して比電荷 $\frac{Q}{M}$ の関数に揃えるのが定石。`,
        },
        {
          id: "b",
          text: r`加速電圧が同じなら速さ $v$ も等しいと置いて $r \propto \frac{M}{Q}$ とし、$r_\alpha = 2r_p$・$T_\alpha = 2T_p$ とする。`,
          isCorrect: false,
          trapReason: r`$\alpha$ 粒子は $\frac{Q}{M}$ が陽子の $\frac{1}{2}$ なので、同じ電圧 $V$ で加速後の速さは $v_\alpha = \frac{v_p}{\sqrt{2}}$ にしかならない。`,
        },
        {
          id: "c",
          text: r`加速後の運動量 $Mv$ が等しいと置いて $r \propto \frac{1}{Q}$ とし、$r_\alpha = \frac{1}{2}r_p$・$T_\alpha = 2T_p$ とする。`,
          isCorrect: false,
          trapReason: r`同じ電圧で加速したときに増えるのは運動エネルギー $QV$ であり、運動量 $Mv = \sqrt{2MQV}$ は等しくならない。`,
        },
        {
          id: "d",
          text: r`$\frac{1}{2}Mv^2 = QV$ を代入して $r \propto \frac{M}{Q}$・$T \propto \sqrt{\frac{M}{Q}}$ とし、$r_\alpha = 2r_p$・$T_\alpha = \sqrt{2}\,T_p$ とする。`,
          isCorrect: false,
          trapReason: r`べき乗が $r$ と $T$ で入れ替わっている。$v = \sqrt{2QV/M}$ を代入すると $r \propto \sqrt{M/Q}$、$T = \frac{2\pi M}{QB} \propto M/Q$。`,
        },
      ],
      coreExplanation: r`① **加速後の速さの消去**：
$$\frac{1}{2}Mv^2 = QV \implies v = \sqrt{\frac{2QV}{M}}$$
② **半径と周期の比較**：
$$r = \frac{Mv}{QB} = \frac{1}{B}\sqrt{\frac{2MV}{Q}} \implies \frac{r_\alpha}{r_p} = \sqrt{\frac{4m/2e}{m/e}} = \sqrt{2}$$
$$T = \frac{2\pi M}{QB} \implies \frac{T_\alpha}{T_p} = \frac{4m/2e}{m/e} = 2$$`,
    },
  ],
  "EM-16": [
    {
      variantId: "v2",
      question: r`領域 $0 \le x \le d$ に紙面の裏から表向き（$\odot$）の一様磁場 $B$ がある。質量 $m$、電気量 $-e$ の電子が $(0,0)$ から $+x$ 向きに速さ $v$ で垂直入射した。軌道半径が $r = 2d$ のとき、磁場を出るときの偏向角 $\theta$ と磁場滞在時間 $t$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`中心を $(0, r)$（上側）に置き、境界 $x = d$ との直角三角形から $\sin\theta = \frac{d}{r} = \frac{1}{2}$ を立て、$\theta = \frac{\pi}{6}$・$t = \frac{T}{12}$ とする。`,
          isCorrect: true,
          trapReason: r`電子は $+y$ 向きに力を受けるため中心は $(0, r)$。斜辺 $r$ と水平脚 $d$ より $\sin\theta = d/r$ で中心角と滞在時間が決まる。`,
        },
        {
          id: "b",
          text: r`中心を $(0, -r)$（下側）に置き、$\cos\theta = \frac{d}{r} = \frac{1}{2}$ から $\theta = \frac{\pi}{3}$・$t = \frac{T}{6}$ とする。`,
          isCorrect: false,
          trapReason: r`電子の力の向きは上向き（$+y$）なので中心は $(0, r)$ であり、また水平距離 $d$ は中心角 $\theta$ の対辺のため $\sin\theta = \frac{d}{r}$。`,
        },
        {
          id: "c",
          text: r`中心を $(0, r)$ に置き、$x$ 方向の幅 $d$ と半径 $r$ から $\tan\theta = \frac{d}{r} = \frac{1}{2}$ を立てて $\theta$ を求める。`,
          isCorrect: false,
          trapReason: r`半径 $r$ は直角三角形の斜辺であり、$\tan\theta$ の分母には鉛直脚 $\sqrt{r^2 - d^2}$ が来る。`,
        },
        {
          id: "d",
          text: r`$x$ 方向の速さは $v$ のまま変わらないとして滞在時間を $t = \frac{d}{v}$ とし、$\theta = \frac{2\pi t}{T}$ から求める。`,
          isCorrect: false,
          trapReason: r`曲がるにつれて $v_x = v\cos\phi$ が小さくなるため、実際の円弧長 $r\theta$ は $d$ より長く、$t = \frac{d}{v}$ では短すぎる。`,
        },
      ],
      coreExplanation: r`① **中心と作図**：電子（$-e$）が $+x$ 向きに $\odot$ 磁場へ入ると、ローレンツ力は **$+y$（上向き）**。よって円の中心は **$C = (0, r)$**。
② **直角三角形と滞在時間**：脱出点 $(d, y_1)$ と $C$ を結ぶ半径 $r = 2d$ が斜辺、水平方向の長さ $d$ が対辺なので、中心角（＝偏向角）$\theta$ は
$$\sin\theta = \frac{d}{r} = \frac{1}{2} \implies \theta = \frac{\pi}{6}$$
$$t = \frac{\theta}{2\pi}T = \frac{T}{12} = \frac{\pi m}{6eB}$$`,
    },
    {
      variantId: "v3",
      question: r`正方形領域 $0 \le x \le a,\; 0 \le y \le a$ に紙面の表から裏向き（$\otimes$）の一様磁場 $B$ がある。質量 $m$、電気量 $+q$ の粒子が $(0, 0)$ から $+x$ 向きに垂直入射したとき、上辺 $y = a$（$0 < x < a$）から飛び出すための軌道半径 $r$ の条件を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`左辺から抜けない限界を $r = a$ とし、上辺通過の条件を $a < r < 2a$ と置く。`,
          isCorrect: false,
          trapReason: r`$r = a$ のとき軌道は右上隅 $(a, a)$ を通るため、$r > a$ では右辺 $x = a$ から飛び出す。`,
        },
        {
          id: "b",
          text: r`中心を $(0, r)$ に置き、$(0, a)$ で上辺に接する限界と右上隅 $(a, a)$ を通る限界から $\frac{a}{2} < r < a$ を導く。`,
          isCorrect: true,
          trapReason: r`正電荷で $\otimes$ より中心は $(0, r)$。$y_{\max} = 2r > a$ かつ $x = a$ 到達前の $(a, a)$ 通過限界 $r = a$ の間が上辺脱出範囲。`,
        },
        {
          id: "c",
          text: r`右上隅 $(a, a)$ を通る直径が $\sqrt{2}a$ であるとして $2r = \sqrt{2}a$ と置き、$\frac{a}{2} < r < \frac{a}{\sqrt{2}}$ を導く。`,
          isCorrect: false,
          trapReason: r`$(0,0)$ での接線が $x$ 軸なので中心は $y$ 軸上の $(0, r)$ に固定され、$(0,0)$ と $(a, a)$ を結ぶ線分は直径にならない。`,
        },
        {
          id: "d",
          text: r`中心を $(0, r)$ に置き、$r > a$ なら上辺から出るとして $r > \frac{a}{2}$ を導く。`,
          isCorrect: false,
          trapReason: r`下限 $r > \frac{a}{2}$ は正しいが、$r = a$ で右上隅 $(a, a)$ を通るため、$r > a$ では右辺 $x = a$ から飛び出す。`,
        },
      ],
      coreExplanation: r`① **円の方程式**：正電荷が $+x$ で $\otimes$ 磁場に入るため力は $+y$（上向き）。中心は $(0, r)$ なので
$$x^2 + (y - r)^2 = r^2$$
② **2つの境界条件**：
・左辺の点 $(0, 2r)$ へ戻らず上辺に届く下限：$2r = a \implies r = \frac{a}{2}$
・右上隅 $(a, a)$ を通る上限：$a^2 + (a - r)^2 = r^2 \implies r = a$
よって求める範囲は **$\frac{a}{2} < r < a$**。`,
    },
  ],
  "EM-17": [
    {
      variantId: "v2",
      question: r`幅 $w$（上面 $P$・下面 $Q$ の距離）、奥行き（磁場方向の厚さ）$d$、正孔密度 $p$ のp形半導体に、右向き（$+x$）の電流 $I$ と紙面の裏から表向き（$\odot$、$+z$）の一様磁場 $B$ を加えた。電気素量を $e$ とする。定常状態で高電位になる面とホール電圧 $V_H$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`正孔が上面 $P$ へ偏って $P$ が高電位になるとし、$V_H = \frac{IB}{epd}$ を立てる。`,
          isCorrect: false,
          trapReason: r`正孔の速度は電流と同じ $+x$ 向きで、$\vec{B}$ が $+z$（$\odot$）のときローレンツ力は $-y$（下面 $Q$ 向き）になる。`,
        },
        {
          id: "b",
          text: r`正孔が下面 $Q$ へ偏って $Q$ が高電位になるとし、$V_H = \frac{IB}{epd}$ を立てる。`,
          isCorrect: true,
          trapReason: r`正孔の移動向き $+x$ からローレンツ力を $-y$（$Q$ 側）と確定し、n形と逆極性の $Q$ 高電位・$V_H = \frac{IB}{epd}$ を導いている。`,
        },
        {
          id: "c",
          text: r`電流と磁場の向きが同じならキャリアの符号によらず上面 $P$ が高電位になるとし、$V_H = \frac{IB}{epd}$ を立てる。`,
          isCorrect: false,
          trapReason: r`ローレンツ力の向き自体はどちらも下向き（$Q$ 側）だが、負電荷が集まるか正電荷が集まるかで電位の高低が反転する。`,
        },
        {
          id: "d",
          text: r`正孔が下面 $Q$ へ偏って $Q$ が高電位になるとし、$V_H = \frac{IB}{epw}$ を立てる。`,
          isCorrect: false,
          trapReason: r`$V_H = vBw$ に $v = \frac{I}{epwd}$ を代入すると幅 $w$ が約分され、分母には磁場方向の厚さ $d$ が残る。`,
        },
      ],
      coreExplanation: r`① **電位の高低**：p形のキャリアは正孔（$+e$）で、電流と同じ右向き（$+x$）に移動する。$\vec{B}$ が $+z$（$\odot$）のとき、ローレンツ力は **$-y$（下面 $Q$ 向き）**。下面 $Q$ が正、上面 $P$ が負となり、**下面 $Q$ が高電位**。
② **つり合いと電流式**：
$$e\frac{V_H}{w} = evB,\quad I = epvwd \implies V_H = \frac{IB}{epd}$$`,
    },
    {
      variantId: "v3",
      question: r`間隔 $d$ の水平な平行極板（上極板が $+V$、下極板が $0\text{ V}$）の間に、紙面の表から裏向き（$\otimes$）の一様磁場 $B$ を加えた速度選択器へ、電気量 $+q$ のイオンを左から右向き（$+x$）の速さ $v$ で入射させた。直進する速さ $v_0$ と、$v > v_0$ で入射したときの偏向向きを求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`下向きの静電力 $q\frac{V}{d}$ と上向きのローレンツ力 $qvB$ のつり合いから $v_0 = \frac{V}{Bd}$ とし、$v > v_0$ では上向きに曲がるとする。`,
          isCorrect: true,
          trapReason: r`直進条件 $qE = qv_0 B$ を正しく立て、$v > v_0$ では速さに比例する上向きのローレンツ力が静電力を上回ると判定している。`,
        },
        {
          id: "b",
          text: r`$q\frac{V}{d} = qv_0 B$ から $v_0 = \frac{V}{Bd}$ とするが、$v > v_0$ では静電力が勝って下向きに曲がるとする。`,
          isCorrect: false,
          trapReason: r`静電力 $q\frac{V}{d}$ は速さに依存せず一定であり、$v$ が大きくなると上向きのローレンツ力 $qvB$ の方が強まる。`,
        },
        {
          id: "c",
          text: r`極板間のエネルギー式 $\frac{1}{2}mv_0^2 = qV$ から通過速度 $v_0 = \sqrt{\frac{2qV}{m}}$ を求め、$v > v_0$ では上向きに曲がるとする。`,
          isCorrect: false,
          trapReason: r`極板は入射方向に平行に置かれており、粒子を電位差 $V$ で加速するのではなく横方向の力を磁場とつり合わせている。`,
        },
        {
          id: "d",
          text: r`静電力とローレンツ力のつり合いを $qVd = qv_0 B$ と置いて $v_0 = \frac{Vd}{B}$ とし、$v > v_0$ では上向きに曲がるとする。`,
          isCorrect: false,
          trapReason: r`一様電場は $E = Vd$ ではなく $E = \frac{V}{d}$ であり、つり合い式は $q\frac{V}{d} = qv_0 B$ となる。`,
        },
      ],
      coreExplanation: r`① **直進条件（力のつり合い）**：電場は下向きに $E = \frac{V}{d}$。正電荷 $+q$ には静電力が下向きに $q\frac{V}{d}$、ローレンツ力が上向きに $qvB$ 働く。
$$q\frac{V}{d} = qv_0 B \implies v_0 = \frac{V}{Bd}$$
② **$v > v_0$ の向き**：$qvB > q\frac{V}{d}$ より合力は**上向き**となり、上極板側へ曲がる（なお、負電荷でも両方の力が反転するため $v_0 = \frac{V}{Bd}$ は同じ）。`,
    },
  ],
  "EM-18": [
    {
      variantId: "v2",
      question: r`ディーの半径が $R$、一様磁場 $B$ が面に垂直に加わっているサイクロトロンで、質量 $m$・電気量 $+q$ の陽イオンを交流電圧（最大値 $V_0$）で加速する。共振させる交流の振動数 $f$ と、取り出される最大運動エネルギー $K_{\max}$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`1周の周期 $T = \frac{2\pi m}{qB}$ に合わせて $f = \frac{qB}{2\pi m}$ とし、$R = \frac{mv_{\max}}{qB}$ から $K_{\max} = \frac{q^2 B^2 R^2}{2m}$ を立てる。`,
          isCorrect: true,
          trapReason: r`交流は1周期に2回向きが反転するため電源振動数は $1/T$ で一致し、最終エネルギーは出口半径 $R$ と $B$ だけで決まる。`,
        },
        {
          id: "b",
          text: r`1周の間に隙間を2回通過するため電源振動数を $f = \frac{qB}{\pi m}$ とし、$K_{\max} = \frac{q^2 B^2 R^2}{2m}$ を立てる。`,
          isCorrect: false,
          trapReason: r`交流は半周期ごとに電界の向きが逆転するので、半周ごとに隙間を通る粒子と同期させるには $T_{\text{AC}} = T$、すなわち $f = \frac{1}{T}$ が正しい。`,
        },
        {
          id: "c",
          text: r`電源振動数を $f = \frac{qB}{2\pi m}$ とし、$K_{\max}$ は加速電圧 $V_0$ に比例して増大すると立てる。`,
          isCorrect: false,
          trapReason: r`$V_0$ を大きくすると周回数は減るが、最大軌道半径 $R$ で決まる $K_{\max} = \frac{q^2 B^2 R^2}{2m}$ は $V_0$ に依存しない。`,
        },
        {
          id: "d",
          text: r`軌道半径 $r$ が大きくなるほど1周に時間がかかるとして、電源周期 $T$ を徐々に延ばす条件を立て、$K_{\max} = \frac{q^2 B^2 R^2}{2m}$ とする。`,
          isCorrect: false,
          trapReason: r`非相対論的領域では円運動周期 $T = \frac{2\pi m}{qB}$ は $r$ や $v$ に無関係に一定であり、これがサイクロトロン加速の原理である。`,
        },
      ],
      coreExplanation: r`① **共振振動数**：半周（$\frac{T}{2}$）ごとに隙間を逆向きに通るため、交流の半周期と一致させる。
$$T_{\text{AC}} = T = \frac{2\pi m}{qB} \implies f = \frac{1}{T} = \frac{qB}{2\pi m}$$
② **最大運動エネルギー**：出口の最大半径 $R$ で
$$R = \frac{mv_{\max}}{qB} \implies K_{\max} = \frac{1}{2}mv_{\max}^2 = \frac{q^2 B^2 R^2}{2m}$$`,
    },
    {
      variantId: "v3",
      question: r`質量 $m$、電気量 $+q$ の荷電粒子が、原点から $+x$ 向きの一様磁場 $B$ 中に、$+x$ 軸と $60^\circ$ の角をなす速さ $v$ で発射された。粒子が原点を出たあと最初に $x$ 軸を通る点が $(L_0, 0, 0)$ となるようにする磁束密度 $B$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`半周期 $t = \frac{T}{2}$ で $x$ 軸に戻るとし、$L_0 = v\cos 60^\circ \cdot \frac{T}{2}$ から $B = \frac{\pi mv}{2qL_0}$ を立てる。`,
          isCorrect: false,
          trapReason: r`$\frac{T}{2}$ の時点では $yz$ 面内の円上で出発点の反対側（$x$ 軸から距離 $2r$）にいるため、$x$ 軸上に戻っていない。`,
        },
        {
          id: "b",
          text: r`円運動成分を使って $L_0 = v\sin 60^\circ \cdot T$ と置き、$B = \frac{\sqrt{3}\pi mv}{qL_0}$ を立てる。`,
          isCorrect: false,
          trapReason: r`$x$ 軸方向に進む速度成分は $v\sin 60^\circ$ ではなく磁場に平行な $v\cos 60^\circ = \frac{v}{2}$ である。`,
        },
        {
          id: "c",
          text: r`円軌道の直径 $2r$ が $L_0$ に等しいとして、$2\frac{mv\sin 60^\circ}{qB} = L_0$ から $B = \frac{\sqrt{3}mv}{qL_0}$ を立てる。`,
          isCorrect: false,
          trapReason: r`直径 $2r$ は $x$ 軸に垂直な $yz$ 面内の寸法であり、$x$ 軸方向の前進距離 $L_0$ とは対応しない。`,
        },
        {
          id: "d",
          text: r`$yz$ 面内の円運動が原点に戻る最初の時刻 $t = T = \frac{2\pi m}{qB}$ を用い、$L_0 = v\cos 60^\circ \cdot T$ から $B = \frac{\pi mv}{qL_0}$ を立てる。`,
          isCorrect: true,
          trapReason: r`$yz$ 射影の円運動が1周した時刻 $t = T$ にちょうど $x$ 軸と交わることから、ピッチ $p = L_0$ で $B$ を正確に決定している。`,
        },
      ],
      coreExplanation: r`① **$x$ 軸へ戻る条件**：$yz$ 面への射影は原点を通る等速円運動なので、再び $(y, z) = (0, 0)$ に戻る最初の時刻は1周期 $t = T = \frac{2\pi m}{qB}$。
② **前進距離 $L_0$**：
$$L_0 = v\cos 60^\circ \cdot T = \frac{v}{2} \cdot \frac{2\pi m}{qB} = \frac{\pi mv}{qB}$$
$$B = \frac{\pi mv}{qL_0}$$`,
    },
  ],
  "EM-19": [
    {
      variantId: "v2",
      question: r`間隔 $l$ の滑らかな水平平行レールの左端に、起電力 $E$ の電池（上レール P 側が $+$、下レール Q 側が $-$）と抵抗 $R$ をつなぎ、紙面の表から裏向き（$\otimes$）の一様磁場 $B$ を加えた。静止状態から右向きに動き出した導体棒（抵抗 $0$、質量 $m$）の速さが $v$ の瞬間の回路式と運動方程式として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`誘導起電力が電池と同向きに加わるとして $E + vBl = RI$（P→Q向き）とし、$ma = IBl$ を立てる。`,
          isCorrect: false,
          trapReason: r`右向き運動による誘導起電力は P 側が高電位となるため電池の $+$ 極と向きが逆になり、電流を妨げる逆起電力として働く。`,
        },
        {
          id: "b",
          text: r`電池のみで電流が $E = RI$ と決まるとして、一定の加速度 $a = \frac{EBl}{mR}$ を立てる。`,
          isCorrect: false,
          trapReason: r`導体棒が動き出すと逆起電力 $vBl$ が発生して電流が減少し、$v = \frac{E}{Bl}$ に近づいて加速度は $0$ へ向かう。`,
        },
        {
          id: "c",
          text: r`P側が高電位の逆起電力 $vBl$ とみて $E - vBl = RI$（P→Q向き）とし、$ma = IBl$ を立てる。`,
          isCorrect: true,
          trapReason: r`$\vec{v}\times\vec{B}$ が上向き（P側高電位）なので電池 $E$ を差し引く逆起電力となり、右向き電磁力 $IBl$ が棒を加速する。`,
        },
        {
          id: "d",
          text: r`Q側を高電位とみて $vBl - E = RI$（P→Q向き）とし、$ma = IBl$ を立てる。`,
          isCorrect: false,
          trapReason: r`回路式の符号が逆で、静止直後に $I < 0$（Q→P）となり左へ動くことになる。`,
        },
      ],
      coreExplanation: r`① **逆起電力の向き**：右向き（$+x$）に動く導体棒内の正電荷は $\vec{v}\times\vec{B}$ で上向き（**P側が高電位**）に押されるため、電池（P側が $+$）を打ち消す逆起電力になる。
② **回路式と運動方程式**：電流 $I$ を棒内で P→Q 向きに正とすると、電磁力は右向きに $IBl$。
$$E - vBl = RI,\quad ma = IBl$$`,
    },
    {
      variantId: "v3",
      question: r`水平面と角 $\theta$ をなす間隔 $l$ の滑らかな平行レールの下端に抵抗 $R$ をつなぎ、鉛直上向きの一様磁場 $B$ を加えた。質量 $m$（抵抗 $0$）の導体棒が斜面に沿って下向きに速さ $v$ で滑っている瞬間の回路式と運動方程式として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`起電力を $V = vBl$、斜面上向きの電磁力を $IBl$ として、$vBl = RI$ と $ma = mg\sin\theta - IBl$ を立てる。`,
          isCorrect: false,
          trapReason: r`磁場は鉛直上向きで斜面に垂直ではないため、斜面垂直成分 $B\cos\theta$ を取り出す必要がある。`,
        },
        {
          id: "b",
          text: r`鉛直磁場の斜面垂直成分 $B\cos\theta$ を用い、$vBl\cos\theta = RI$ と $ma = mg\sin\theta - IBl\cos\theta$ を立てる。`,
          isCorrect: true,
          trapReason: r`起電力は $v_\perp Bl = vBl\cos\theta$、水平向きの電磁力 $IBl$ の斜面成分も $IBl\cos\theta$ となり、仕事率 $IBl\cos\theta\cdot v = I^2R$ が厳密に一致する。`,
        },
        {
          id: "c",
          text: r`起電力は $vBl\cos\theta = RI$ とするが、電磁力 $IBl$ はそのまま斜面成分として $ma = mg\sin\theta - IBl$ を立てる。`,
          isCorrect: false,
          trapReason: r`電流 $\vec{L}$ は水平、$\vec{B}$ は鉛直なので電磁力 $IBl$ は水平向きであり、斜面上向きの成分は $IBl\cos\theta$ である。`,
        },
        {
          id: "d",
          text: r`斜面に沿う磁場成分 $B\sin\theta$ だけを用い、$vBl\sin\theta = RI$ と $ma = mg\sin\theta - IBl\sin\theta$ を立てる。`,
          isCorrect: false,
          trapReason: r`斜面に沿う磁場成分は導体棒の速度 $\vec{v}$ に平行なため、$\vec{v}\times\vec{B}$ の寄与が $0$ である。`,
        },
      ],
      coreExplanation: r`① **磁場の成分分解**：鉛直上向きの磁場 $\vec{B}$ のうち、斜面に垂直な成分は **$B_\perp = B\cos\theta$**（沿う成分は $\vec{v}$ に平行で無関係）。
$$V = vBl\cos\theta = RI$$
② **運動方程式（斜面下向き正）**：水平向きの電磁力 $IBl$ の斜面上向き成分は $IBl\cos\theta$。
$$ma = mg\sin\theta - IBl\cos\theta$$`,
    },
  ],
  "EM-20": [
    {
      variantId: "v2",
      question: r`鉛直に立てた間隔 $l = 1.0\text{ m}$ の滑らかな平行レール（抵抗 $0$）の上端に抵抗 $R = 4.0\,\Omega$ をつなぎ、レール面に垂直な一様磁場 $B = 2.0\text{ T}$ を加えた。質量 $m = 0.40\text{ kg}$（抵抗 $0$）の導体棒を落下させたとき（$g = 10\text{ m/s}^2$）、終端速度 $v_\infty$ と消費電力を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$mg = \frac{v_\infty Bl}{R}$ を立てて $v_\infty = 8.0\text{ m/s}$ とし、消費電力は $I_\infty^2 R = 64\text{ W}$ とする。`,
          isCorrect: false,
          trapReason: r`電磁力は $IBl = \frac{vB^2l^2}{R}$ であり $Bl$ が1つ欠けている。重力仕事率 $mgv_\infty = 32\text{ W}$ とも一致しない。`,
        },
        {
          id: "b",
          text: r`終端状態では運動エネルギー変化が $0$ のため消費電力を $0\text{ W}$ とし、$v_\infty = 4.0\text{ m/s}$ とする。`,
          isCorrect: false,
          trapReason: r`落下中は位置エネルギーが減り続けており、その減少率 $mgv_\infty = 16\text{ W}$ がすべてジュール熱に変わっている。`,
        },
        {
          id: "c",
          text: r`消費電力が重力仕事率の半分になるとして $I_\infty^2 R = \frac{1}{2}mgv_\infty$ を立て、$v_\infty = 2.0\text{ m/s}$ とする。`,
          isCorrect: false,
          trapReason: r`終端速度では運動エネルギー変化が $0$ なので、重力仕事率の $100\%$ がジュール熱として消費される。`,
        },
        {
          id: "d",
          text: r`$mg = I_\infty Bl$ と $v_\infty Bl = RI_\infty$ から $v_\infty = 4.0\text{ m/s}$・$P = 16\text{ W}$ とする。`,
          isCorrect: true,
          trapReason: r`$I_\infty = 2.0\text{ A}$ から $v_\infty = 4.0\text{ m/s}$ を求め、重力仕事率とジュール熱消費がともに $16\text{ W}$ で一致することを確認している。`,
        },
      ],
      coreExplanation: r`① **終端のつり合い（$a = 0$）**：$mg = 4.0\text{ N}$、$Bl = 2.0\text{ T}\cdot\text{m}$ より
$$I_\infty = \frac{mg}{Bl} = \frac{4.0}{2.0} = 2.0\text{ A}$$
$$v_\infty = \frac{I_\infty R}{Bl} = \frac{2.0 \times 4.0}{2.0} = 4.0\text{ m/s}$$
② **仕事率収支の検算**：
$$mgv_\infty = 4.0 \times 4.0 = 16\text{ W},\quad I_\infty^2 R = 2.0^2 \times 4.0 = 16\text{ W}$$`,
    },
    {
      variantId: "v3",
      question: r`間隔 $l$ の滑らかな水平平行レールの左端に抵抗 $R_1$、右端に抵抗 $R_2$ をつなぎ、一様磁場 $B$（$\otimes$）中で抵抗 $0$ の導体棒を一定の右向き外力 $F$ で引いた。終端速度 $v_\infty$ と、2抵抗での消費電力比 $P_1 : P_2$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`2抵抗を直列とみて合成抵抗 $R_1 + R_2$ を用い、$v_\infty = \frac{(R_1 + R_2)F}{B^2l^2}$・$P_1 : P_2 = R_1 : R_2$ とする。`,
          isCorrect: false,
          trapReason: r`導体棒の両端に $R_1$ と $R_2$ がそれぞれ直接つながるため、電池 $vBl$ に対する並列接続である。`,
        },
        {
          id: "b",
          text: r`並列合成抵抗 $R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$ を用い、電力比は電流が等しいと置いて $P_1 : P_2 = R_1 : R_2$ とする。`,
          isCorrect: false,
          trapReason: r`並列接続で共通なのは電圧 $v_\infty Bl$ なので、$P = \frac{V^2}{R}$ より消費電力比は逆比 $R_2 : R_1$ になる。`,
        },
        {
          id: "c",
          text: r`導体棒を電池とみた並列接続 $R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$ で $v_\infty = \frac{R_{\text{eq}} F}{B^2l^2}$ を出し、$P_1 : P_2 = R_2 : R_1$ とする。`,
          isCorrect: true,
          trapReason: r`棒を流れる全電流が $I_1 + I_2 = \frac{vBl}{R_{\text{eq}}}$ であることを捉え、同一電圧下の逆比で消費電力を正しく評価している。`,
        },
        {
          id: "d",
          text: r`左ループの $R_1$ のみで電流が決まるとして $v_\infty = \frac{R_1 F}{B^2l^2}$ とし、$R_2$ の消費電力は $0$ とする。`,
          isCorrect: false,
          trapReason: r`導体棒が動くと右ループの磁束も変化するため、$R_2$ にも $I_2 = \frac{vBl}{R_2}$ が流れる。`,
        },
      ],
      coreExplanation: r`① **等価並列回路**：導体棒は両端に電圧 $vBl$ を生じる電池として働き、$R_1$ と $R_2$ に並列に接続される。
$$I = I_1 + I_2 = \frac{vBl}{R_1} + \frac{vBl}{R_2} = \frac{vBl}{R_{\text{eq}}},\quad R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$$
② **終端速度と電力比**：$F = I_\infty Bl$ より
$$v_\infty = \frac{R_{\text{eq}} F}{B^2l^2},\quad P_1 : P_2 = \frac{V^2}{R_1} : \frac{V^2}{R_2} = R_2 : R_1$$`,
    },
  ],
  "EM-21": [
    {
      variantId: "v2",
      question: r`電圧 $V_0$ に充電された電気容量 $C$ のコンデンサー（＋側の極板を上のレール（P側）につないだ）を、スイッチと抵抗 $R$ を介して間隔 $l$ の滑らかな水平平行レールにつないだ。鉛直下向き（$\otimes$）の一様磁場 $B$ 中に質量 $m$ の導体棒を静止させてからスイッチを閉じたとき、十分時間後の右向き速度 $v'$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`静電エネルギーがすべて運動エネルギーに変わるとして $\frac{1}{2}CV_0^2 = \frac{1}{2}mv'^2$ を立てる。`,
          isCorrect: false,
          trapReason: r`定常状態でもコンデンサーに電荷 $q' = Cv'Bl$ が残り、さらに抵抗 $R$ でジュール熱が発生する。`,
        },
        {
          id: "b",
          text: r`全電荷 $CV_0$ が完全に放電されるとして $mv' = BlCV_0$ を立て、$v' = \frac{CBlV_0}{m}$ とする。`,
          isCorrect: false,
          trapReason: r`棒の逆起電力 $v'Bl$ が残存電圧 $\frac{q'}{C}$ と等しくなった時点で放電は止まるため、$q' > 0$ が残る。`,
        },
        {
          id: "c",
          text: r`放電後の電荷も加わるとして $mv' = Bl(CV_0 + q')$ と $v'Bl = \frac{q'}{C}$ を連立する。`,
          isCorrect: false,
          trapReason: r`コンデンサーから流出した電気量は和 $CV_0 + q'$ ではなく、減少量（放電量）$\Delta q = CV_0 - q'$ である。`,
        },
        {
          id: "d",
          text: r`$mv' = Bl(CV_0 - q')$ と $v'Bl = \frac{q'}{C}$ を連立し、$v' = \frac{CBlV_0}{m + CB^2l^2}$ とする。`,
          isCorrect: true,
          trapReason: r`$I = -\frac{dq}{dt}$ より力積が $Bl(Q_0 - q')$ になることと、逆起電力による放電停止条件を正確に連立している。`,
        },
      ],
      coreExplanation: r`① **力積＝放電量**：電流 $I = -\frac{dq}{dt}$ が棒を上から下へ流れるため電磁力は右向きに $IBl$。
$$m\frac{dv}{dt} = -Bl\frac{dq}{dt} \implies mv' = Bl(CV_0 - q')$$
② **定常条件（$I = 0$）**：$v'Bl = \frac{q'}{C} \implies q' = CBv'l$ を代入して
$$(m + CB^2l^2)v' = CBlV_0 \implies v' = \frac{CBlV_0}{m + CB^2l^2}$$`,
    },
    {
      variantId: "v3",
      question: r`間隔 $l$ の滑らかな水平平行レールの左端に、未充電の電気容量 $C$ のコンデンサーのみをつないだ（回路全体の抵抗 $0$）。一様磁場 $B$（$\otimes$）中で、静止した状態の質量 $m$ の導体棒に一定の右向き外力 $F$ を加え続けたときの運動を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`やがて終端速度に達するとして $a = 0$・$F = IBl$ を立てる。`,
          isCorrect: false,
          trapReason: r`抵抗 $0$ でコンデンサーがつながっている限り $I = CBla$ が流れ続け、加速度は $0$ にならず一定の値に保たれる。`,
        },
        {
          id: "b",
          text: r`$q = CBlv$ の微分 $I = CBla$ と $ma = F - IBl$ から、一定加速度 $a = \frac{F}{m + CB^2l^2}$ とする。`,
          isCorrect: true,
          trapReason: r`充電電流が加速度 $a$ に比例するため、コンデンサーが等価質量 $CB^2l^2$ として働く等加速度運動になる。`,
        },
        {
          id: "c",
          text: r`抵抗が $0$ なので充電電流が無限大に発散するとし、導体棒は動き出せないと置く。`,
          isCorrect: false,
          trapReason: r`$v$ は $0$ から連続的に変化し $q/C = vBl$ を満たしながら充電されるため、電流は有限の $CBla$ に保たれる。`,
        },
        {
          id: "d",
          text: r`誘導起電力が常にコンデンサー電圧に打ち消されて $I = 0$ になるとして、$a = \frac{F}{m}$ を立てる。`,
          isCorrect: false,
          trapReason: r`$v$ が増える間 $\frac{q}{C} = vBl$ を維持し続けるには充電電流 $I = \frac{dq}{dt} = CBla \neq 0$ が流れ続ける必要がある。`,
        },
      ],
      coreExplanation: r`① **充電電流と加速度**：抵抗 $0$ より常に $vBl = \frac{q}{C} \implies q = CBlv$。両辺を時間で微分すると
$$I = \frac{dq}{dt} = CBl\frac{dv}{dt} = CBla$$
② **運動方程式**：
$$ma = F - IBl = F - CB^2l^2 a \implies a = \frac{F}{m + CB^2l^2}\;\text{（一定）}$$
（コンデンサーが等価質量 $CB^2l^2$ として働き、等加速度運動となる）`,
    },
  ],
  "EM-22": [
    {
      variantId: "v2",
      question: r`同じ間隔 $l$ の滑らかな水平平行レール上に、質量 $m$ の導体棒 A と質量 $3m$ の導体棒 B（ともに抵抗 $R$）を置き、一様磁場 $B$（$\otimes$）を加えた。2本の棒は衝突しないものとする。A に右向きの速さ $v_0$、B に左向きの速さ $v_0$ を同時に与えたとき、十分時間後の速度 $v'$ と全ジュール熱 $Q_J$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`両棒の速さがともに $v_0$ であるとして、$mv_0 + 3mv_0 = 4mv'$ から $v' = v_0$・$Q_J = 0$ を求める。`,
          isCorrect: false,
          trapReason: r`運動量はベクトル量であり、右向きを正にとれば左向きに動く B の初期運動量は $-3mv_0$ と負の符号が付く。`,
        },
        {
          id: "b",
          text: r`右向きを正に $mv_0 - 3mv_0 = 4mv'$ と $v_A' = v_B'$ を立て、$v' = -\frac{1}{2}v_0$・$Q_J = \frac{3}{2}mv_0^2$ とする。`,
          isCorrect: true,
          trapReason: r`符号付き運動量保存から終速度（左向き $\frac{1}{2}v_0$）を決め、運動エネルギー減少量から全ジュール熱を正確に算出している。`,
        },
        {
          id: "c",
          text: r`正面から向かい合っているため最終的にともに静止する（$v' = 0$）とし、$Q_J = 2mv_0^2$ とする。`,
          isCorrect: false,
          trapReason: r`系の全運動量は $-2mv_0 \neq 0$ で保存されるため、2棒が同時に静止することはできない。`,
        },
        {
          id: "d",
          text: r`磁場から受ける力（外力）が逆向き等大より $\Delta v_A = -\Delta v_B$ を立て、$v_A' = v_B'$ と連立する。`,
          isCorrect: false,
          trapReason: r`等しいのは力積 $m\Delta v_A = -3m\Delta v_B$ であり、質量が $3$ 倍違うため速度変化の大きさは $3 : 1$ になる。`,
        },
      ],
      coreExplanation: r`① **符号付き運動量保存**（右向き正）：外力和 $0$ なので
$$mv_0 + 3m(-v_0) = (m + 3m)v' \implies v' = -\frac{1}{2}v_0\;\text{（左向き）}$$
② **全ジュール熱**：
$$Q_J = \left(\frac{1}{2}mv_0^2 + \frac{1}{2}\cdot 3mv_0^2\right) - \frac{1}{2}(4m)\left(\frac{v_0}{2}\right)^2 = \frac{3}{2}mv_0^2$$`,
    },
    {
      variantId: "v3",
      question: r`右側に幅 $l$ のレール、左側に幅 $2l$ のレールを段差なく接続した滑らかな水平回路に、一様磁場 $B$（$\otimes$）が加わっている。右側レールに質量 $m$ の棒 A、左側レールに質量 $m$ の棒 B を置き、Bを静止させてAに右向き初速度 $v_0$ を与えた。A、Bはそれぞれ抵抗をもつ。レールは十分長く、各棒は自分の区間内を運動する。十分時間後の速度 $v_A', v_B'$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`電磁力の大きさが $1:2$ で運動量は保存しないため、$m(v_A' - v_0) = -Bl\Delta q$・$mv_B' = 2Bl\Delta q$ と $v_A' = 2v_B'$ を連立する。`,
          isCorrect: true,
          trapReason: r`レール幅が異なるため力積比が $1:2$、さらに面積変化率 $0$（$I=0$）の条件も $v_A' = 2v_B'$ になる点を正確に捉えている。`,
        },
        {
          id: "b",
          text: r`逆向きの電磁力がつり合うとして運動量保存 $mv_0 = mv_A' + mv_B'$ と等速条件 $v_A' = v_B'$ を連立する。`,
          isCorrect: false,
          trapReason: r`レール幅が異なるため $F_A = -IBl$ と $F_B = +2IBl$ の和が $0$ にならず、運動量は保存しない。`,
        },
        {
          id: "c",
          text: r`運動量保存 $mv_0 = mv_A' + mv_B'$ と、起電力のつり合い $v_A' = 2v_B'$ を連立する。`,
          isCorrect: false,
          trapReason: r`$I = 0$ の条件 $v_A' = 2v_B'$ は正しいが、電磁力の大きさが $2$ 倍違うため全運動量は保存されない。`,
        },
        {
          id: "d",
          text: r`力積を $m(v_A' - v_0) = -2Bl\Delta q$・$mv_B' = Bl\Delta q$ と置き、$v_A' = v_B'$ を連立する。`,
          isCorrect: false,
          trapReason: r`幅 $l$ の A と幅 $2l$ の B で係数が逆になっており、また電流停止条件も $v_A' = 2v_B'$ である。`,
        },
      ],
      coreExplanation: r`① **各棒の力積式**：共通電流 $I$ でも長さが $l$ と $2l$ で異なるため $F_A = -IBl$、$F_B = +2IBl$（和 $\neq 0$ で**運動量非保存**）。
$$m(v_A' - v_0) = -Bl\Delta q,\quad mv_B' = 2Bl\Delta q$$
よって $2(v_A' - v_0) = -v_B'$。
② **定常条件（$I = 0$）**：閉回路の合成起電力 $v_A' Bl - v_B' B(2l) = 0$ より **$v_A' = 2v_B'$**。
連立すると $v_B' = \frac{2}{5}v_0,\; v_A' = \frac{4}{5}v_0$。`,
    },
  ],
  "EM-23": [
    {
      variantId: "v2",
      question: r`幅 $L$（$0 \le x \le L$）の領域に紙面の裏から表向き（$\odot$）の一様磁場 $B$ がある。横幅 $a$（$a > L$）・縦幅 $b$・抵抗 $R$ の長方形コイルを右向きに一定速度 $v$ で通過させた。コイル右端の座標を $x$ として、誘導電流の向きと大きさを3区間分離する初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$L < x < a$ では2本の縦辺が磁場内を横切るとして、2倍の電流 $\frac{2vBb}{R}$ が流れると判定する。`,
          isCorrect: false,
          trapReason: r`$L < x < a$ では磁場帯がコイル内部にすっぽり収まり、貫く磁束 $\Phi = BbL$ が一定のため電流は $0$ である。`,
        },
        {
          id: "b",
          text: r`進入（$0<x<L$）は時計回り $\frac{vBb}{R}$、またぎ（$L<x<a$）は $I=0$、退出（$a<x<a+L$）は反時計回り $\frac{vBb}{R}$ とする。`,
          isCorrect: true,
          trapReason: r`$a > L$ に合わせて区間境界を $L$ と $a$ に設定し、$\odot$ 磁束の増減から電流の向きと起電力 $vBb$ を正確に決めている。`,
        },
        {
          id: "c",
          text: r`進入区間を $0 < x < a$ とし、磁場幅 $L$ を用いて電流の大きさを $I = \frac{vBL}{R}$ と置く。`,
          isCorrect: false,
          trapReason: r`誘導起電力を生む導線長は磁場を垂直に横切る縦幅 $b$ であり、進入区間は右端が $x = L$ に達した時点で終わる。`,
        },
        {
          id: "d",
          text: r`進入（$0<x<L$）は反時計回り $\frac{vBb}{R}$、またぎ（$L<x<a$）は $I=0$、退出（$a<x<a+L$）は時計回り $\frac{vBb}{R}$ とする。`,
          isCorrect: false,
          trapReason: r`磁場は表向き（$\odot$）なので、進入時は $\odot$ 増加を妨げる裏向き（$\otimes$）の磁場を作る時計回り電流が流れる。`,
        },
      ],
      coreExplanation: r`① **進入（$0 < x < L$）**：右辺のみ磁場内。$\odot$ 磁束 $Bbx$ が増加 → $\otimes$ を作る**時計回り**。$I = \frac{vBb}{R}$。
② **またぎ区間（$L < x < a$）**：磁場帯（幅 $L$）がコイル内に完全収容。$\Phi = BbL$ 一定 → **$I = 0$**。
③ **退出（$a < x < a+L$）**：左辺のみ磁場内。$\odot$ 磁束が減少 → 補う $\odot$ を作る**反時計回り**。$I = \frac{vBb}{R}$。`,
    },
    {
      variantId: "v3",
      question: r`一辺 $a$、質量 $m$、抵抗 $R$ の正方形コイルを、鉛直な高さ $L$（$L > a$）の水平一様磁場領域のすぐ上から静かに自由落下させた。コイル面は鉛直で磁場に垂直、下辺は水平を保つ。進入完了の瞬間の速さ $v_1$ の進入時と、退出開始の瞬間の速さ $v_2$ の退出時とで、最大の誘導電流 $|I|$ およびコイルの1断面を通過する電気量 $\Delta q$ の大小を比較する初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`退出時の方が速さが大きいため、最大電流も電気量も退出時が大きいと判定する。`,
          isCorrect: false,
          trapReason: r`電流 $|I|$ は大きくなるが所要時間 $\Delta t$ が短くなるため、$\Delta q = \frac{|\Delta\Phi|}{R} = \frac{Ba^2}{R}$ は速さによらず等しい。`,
        },
        {
          id: "b",
          text: r`$v_2 < v_1$ より最大電流は進入時が大きく、電気量は等しいと判定する。`,
          isCorrect: false,
          trapReason: r`$a < L$ より磁場内部滞在中は磁束一定で $I = 0$ となり、重力のみで自由落下して加速するため $v_2 > v_1$ となる。`,
        },
        {
          id: "c",
          text: r`内部で加速して $v_2 > v_1$ より最大電流は退出時が大きく、電気量は等しいと判定する。`,
          isCorrect: true,
          trapReason: r`3区間分離で内部加速（$v_2 > v_1$）を確認し、さらに電気量を時間積分 $\frac{|\Delta\Phi|}{R}$ で評価する定石を完璧に使っている。`,
        },
        {
          id: "d",
          text: r`磁場変化の区間距離が進入も退出も $a$ で等しいため、所要時間・最大電流・電気量がいずれも等しいと判定する。`,
          isCorrect: false,
          trapReason: r`重力によって内部で加速し $v_2 > v_1$ となるため、退出時の方が短時間かつ大電流になる。`,
        },
      ],
      coreExplanation: r`① **速度と電流の比較**：$a < L$ のため完全内部では $I = 0$ となり自由落下で加速する。進入中は静かな落下から単調加速して速さは $v_1$ 以下、また $v_2^2 = v_1^2 + 2g(L - a)$ より退出開始時の速さ $v_2$（退出中の最大値も $v_1$ を超える）なので、誘導電流 $|I| = \frac{vBa}{R}$ の最大値は**退出時の方が大きい**。
② **通過電気量 $\Delta q$ の比較**：
$$\Delta q = \int |I|\,dt = \frac{1}{R}\int \left|\frac{d\Phi}{dt}\right|dt = \frac{|\Delta\Phi|}{R} = \frac{Ba^2}{R}$$
進入（$0 \to Ba^2$）も退出（$Ba^2 \to 0$）も $|\Delta\Phi| = Ba^2$ で共通なので、**大きさは等しい**（向きは逆）。`,
    },
  ],
  "EM-24": [
    {
      variantId: "v2",
      question: r`節点 A・B の間に「理想コイル $L$＋抵抗 $R_1 = 2.0\,\Omega$ の枝」と「抵抗 $R_2 = 6.0\,\Omega$ の枝」が並列につながれ、節点 A・B には $E = 12\text{ V}$ の電池（A側が $+$）とスイッチ $S$ が直列につながっている。十分時間が経って定常状態になった後、スイッチ $S$ を開いて電池のみを切り離した直後の、$R_2$ の両端電圧と電流の向きを求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`電池が切り離されたため電流は流れず、$R_2$ の両端電圧を $0\text{ V}$ とする。`,
          isCorrect: false,
          trapReason: r`コイルを流れる電流 $I_L$ は不連続に変化できないため、スイッチ開放直後も $I_L = 6.0\text{ A}$ が閉ループを流れ続ける。`,
        },
        {
          id: "b",
          text: r`開放直前の $R_2$ の電流（A→B向きに $2.0\text{ A}$）がそのまま保たれ、$R_2$ の電圧を $12\text{ V}$ とする。`,
          isCorrect: false,
          trapReason: r`連続性が保たれるのはコイル $L$ の電流（$6.0\text{ A}$）であり、$R_2$ の電流は $6.0\text{ A}$（逆向き）へ急変する。`,
        },
        {
          id: "c",
          text: r`開放直後も $I_L = 6.0\text{ A}$ が $R_2$ を B→A へ流れ、電圧を $36\text{ V}$ とする。`,
          isCorrect: true,
          trapReason: r`定常電流 $I_L = 12/2.0 = 6.0\text{ A}$ を引き継いで閉ループ A→$L,R_1$→B→$R_2$→A をたどり、電池電圧の $3$ 倍の逆向き電圧を正確に導いている。`,
        },
        {
          id: "d",
          text: r`コイルの誘導起電力が $12\text{ V}$ に保たれ、B→A向きに $I = \frac{12}{2.0 + 6.0} = 1.5\text{ A}$ が流れ、電圧を $9.0\text{ V}$ とする。`,
          isCorrect: false,
          trapReason: r`直後のコイル起電力は電流連続（$I_L = 6.0\text{ A}$）を満たすように $V_L = 6.0 \times (2.0 + 6.0) = 48\text{ V}$ となる。`,
        },
      ],
      coreExplanation: r`① **開放直前の定常状態（$V_L = 0$）**：
$$I_L = \frac{E}{R_1} = \frac{12}{2.0} = 6.0\text{ A}\;\text{（A}\to\text{B）}$$
② **開放直後（コイル電流連続）**：電池が切れると、$I_L = 6.0\text{ A}$ はそのまま A→($L,R_1$)→B→($R_2$)→A の閉ループを回る。したがって $R_2$ には **B→A 向きに $6.0\text{ A}$** が流れ、
$$V_{BA} = I_L R_2 = 6.0 \times 6.0 = 36\text{ V}$$
（なお、コイルの起電力は瞬間的に $48\text{ V}$ になる）`,
    },
    {
      variantId: "v3",
      question: r`理想コイル $L$ と抵抗 $R_1$ の並列回路に、抵抗 $R_2$ とスイッチ $S$・直流電源 $E$ を直列につないだ。スイッチ $S$ を閉じた直後の電源電流 $I_0$ と、十分時間後にコイルに蓄えられている磁気エネルギー $U_L$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`直後は断線で $I_0 = \frac{E}{R_1 + R_2}$、十分時間後は並列回路とみて $I_\infty = \frac{E}{R_1} + \frac{E}{R_2}$・$U_L = \frac{1}{2}L\left(\frac{E}{R_1}\right)^2$ とする。`,
          isCorrect: false,
          trapReason: r`十分時間後は理想コイルが $V_L = 0$ の導線となり、並列の $R_1$ が短絡されて $R_1$ には電流が流れなくなる。`,
        },
        {
          id: "b",
          text: r`直後は断線で $I_0 = \frac{E}{R_1 + R_2}$、十分時間後はコイルが $R_1$ を短絡するとして $I_\infty = \frac{E}{R_2}$・$U_L = \frac{1}{2}L\left(\frac{E}{R_2}\right)^2$ とする。`,
          isCorrect: true,
          trapReason: r`直後の直列回路と、十分時間後の $R_1$ 短絡（$V_L = 0$）の2枚のスナップショット回路から正確に導いている。`,
        },
        {
          id: "c",
          text: r`直後からコイルが $R_1$ を短絡するとして $I_0 = \frac{E}{R_2}$ とし、$U_L = \frac{1}{2}L\left(\frac{E}{R_1 + R_2}\right)^2$ とする。`,
          isCorrect: false,
          trapReason: r`直後は断線（$I_L = 0$）で $I_0 = \frac{E}{R_1 + R_2}$、十分時間後に短絡して $I_L = \frac{E}{R_2}$ であり、2時点が逆になっている。`,
        },
        {
          id: "d",
          text: r`直後は断線で $I_0 = \frac{E}{R_1 + R_2}$、十分時間後も $R_1$ の分圧が残るとして $I_\infty = \frac{E}{R_1 + R_2}$・$U_L = \frac{1}{2}L\left(\frac{E}{R_1 + R_2}\right)^2$ とする。`,
          isCorrect: false,
          trapReason: r`定常状態の理想コイルの端子電圧は $0$ なので、並列接続された $R_1$ の電圧も $0$ となり全電流がコイルを通る。`,
        },
      ],
      coreExplanation: r`① **スイッチ直後（コイル断線）**：$R_1$ と $R_2$ の直列回路となり
$$I_0 = \frac{E}{R_1 + R_2}$$
② **十分時間後（コイル導線：$V_L = 0$）**：並列の $R_1$ が**短絡**されて $I_{R_1} = 0$ となり、全電流がコイルを通る。
$$I_\infty = \frac{E}{R_2},\quad U_L = \frac{1}{2}LI_\infty^2 = \frac{1}{2}L\left(\frac{E}{R_2}\right)^2$$`,
    },
  ],
  "EM-25": [
    {
      variantId: "v2",
      question: r`抵抗 $R$、自己インダクタンス $L$ のコイル、電気容量 $C$ のコンデンサーを直列につなぎ、角周波数 $\omega$ が可変で実効電圧 $V_e$ が一定の交流電源に接続した。共振が起きる条件と、共振時のインピーダンス $Z$・電流実効値 $I_e$・平均消費電力 $P$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`共振時はコイルとコンデンサーの各電圧が $V_L = V_C = 0$ になると置き、$Z = R$・$I_e = \frac{V_e}{R}$ とする。`,
          isCorrect: false,
          trapReason: r`共振時でも個別の $V_L = \omega_0 L I_e$ や $V_C = \frac{I_e}{\omega_0 C}$ は $0$ ではなく（$V_e$ を超えることも多い）、打ち消し合うのはベクトル和 $V_L - V_C$ である。`,
        },
        {
          id: "b",
          text: r`共振条件を $\omega L = \frac{1}{\omega C}$ と置き、共振時は $Z \to \infty$ で $I_e = 0$（$P = 0$）になるとする。`,
          isCorrect: false,
          trapReason: r`直列共振では $X_L - X_C = 0$ により $Z = \sqrt{R^2 + (X_L - X_C)^2}$ は最小値 $R$ となり、$I_e = \frac{V_e}{R}$ が最大になる（$Z$ 最大は並列共振の特徴）。`,
        },
        {
          id: "c",
          text: r`$I_e = \frac{V_e}{R}$ となるが、コイルとコンデンサーも電力を消費するとして $P = \frac{V_e^2}{R} + I_e^2(X_L + X_C)$ とする。`,
          isCorrect: false,
          trapReason: r`理想的なコイルとコンデンサーでは電圧と電流の位相差が $\frac{\pi}{2}$ なので、平均消費電力は $0$ である。`,
        },
        {
          id: "d",
          text: r`ベクトル図で $V_L = V_C$ が打ち消し合う条件 $\omega_0 L = \frac{1}{\omega_0 C}$ を立て、$Z = R$・$I_e = \frac{V_e}{R}$・$P = \frac{V_e^2}{R}$ とする。`,
          isCorrect: true,
          trapReason: r`上下逆向きの $V_L$ と $V_C$ が等大で相殺される直列共振の本質を押さえ、$Z$ 最小・$I_e$ 最大・消費電力は $R$ のみを導いている。`,
        },
      ],
      coreExplanation: r`① **直列共振条件**：電流 $I$ 基準のベクトル図で上向きの $V_L$ と下向きの $V_C$ が打ち消し合うとき $Z = \sqrt{R^2 + (X_L - X_C)^2}$ が最小となる。
$$\omega_0 L = \frac{1}{\omega_0 C} \implies \omega_0 = \frac{1}{\sqrt{LC}}$$
② **共振時の諸量**：$Z = R$、位相差 $\phi = 0$ となり
$$I_e = \frac{V_e}{R}\;\text{（最大）},\quad P = V_e I_e \cos 0 = \frac{V_e^2}{R}$$`,
    },
    {
      variantId: "v3",
      question: r`抵抗 $R = 40\,\Omega$、誘導リアクタンス $X_L = 20\,\Omega$、容量リアクタンス $X_C = 50\,\Omega$ を直列につなぎ、実効値 $V_e = 100\text{ V}$ の交流電源に接続した。電流実効値 $I_e$、平均消費電力 $P$、および位相関係を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$Z = 50\,\Omega$・$I_e = 2.0\text{ A}$ とし、$P = V_e I_e \frac{R}{Z} = 160\text{ W}$（電流が電圧より位相進み）とする。`,
          isCorrect: true,
          trapReason: r`力率 $\cos\phi = R/Z = 0.80$ を正確に掛けて電力を求め、$X_C > X_L$ より電圧が遅れる（電流が進む）ことも正しく判定している。`,
        },
        {
          id: "b",
          text: r`$Z = 50\,\Omega$・$I_e = 2.0\text{ A}$ から $P = V_e I_e = 200\text{ W}$ とし、電圧が電流より位相遅れとする。`,
          isCorrect: false,
          trapReason: r`交流の平均消費電力は力率 $\cos\phi = \frac{R}{Z} = 0.80$ を掛けた $P = V_e I_e \cos\phi = 160\text{ W}$ である。`,
        },
        {
          id: "c",
          text: r`$Z = 50\,\Omega$・$I_e = 2.0\text{ A}$ とし、$P = V_e I_e \frac{X_C - X_L}{Z} = 120\text{ W}$（電流が電圧より位相進み）とする。`,
          isCorrect: false,
          trapReason: r`$\frac{X_C - X_L}{Z}$ は $\sin\phi$（無効電力側）であり、有効消費電力の力率は $\cos\phi = \frac{R}{Z}$ である。`,
        },
        {
          id: "d",
          text: r`$Z = 50\,\Omega$・$I_e = 2.0\text{ A}$・$P = 160\text{ W}$ とし、$X_C > X_L$ より電圧が電流より位相進みとする。`,
          isCorrect: false,
          trapReason: r`$V_C > V_L$ なので合成電圧ベクトルは第4象限（下側）を向き、電圧は電流より遅れる（電流が電圧より進む）。`,
        },
      ],
      coreExplanation: r`① **インピーダンスと電流**：
$$Z = \sqrt{40^2 + (20 - 50)^2} = 50\,\Omega,\quad I_e = \frac{100}{50} = 2.0\text{ A}$$
② **位相と消費電力**：$V_C > V_L$ で合成電圧は $I$ より遅れるため、**電流が電圧より位相進み**。力率 $\cos\phi = \frac{R}{Z} = \frac{40}{50} = 0.80$ より
$$P = V_e I_e \cos\phi = 100 \times 2.0 \times 0.80 = 160\text{ W}\;(= I_e^2 R)$$`,
    },
  ],
  "EM-26": [
    {
      variantId: "v2",
      question: r`抵抗 $R$、コイル $L$、コンデンサー $C$ を並列につなぎ、実効値 $V_e$ が一定で角周波数 $\omega$ が可変の交流電源に接続した。並列共振（$\omega_0 = \frac{1}{\sqrt{LC}}$）が起きたときの全電流実効値 $I_e$、合成インピーダンス $Z$、各枝電流 $I_C, I_L$ の特徴として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$I_C = I_L$ で打ち消し合い、全電流 $I_e = \frac{V_e}{R}$ が最小・インピーダンス $Z = R$ が最大になると立てる。`,
          isCorrect: true,
          trapReason: r`電圧基準ベクトル図で上下逆向きの $I_C$ と $I_L$ が相殺されるため、電源からの全電流は $I_R = V_e/R$ で最小になる。`,
        },
        {
          id: "b",
          text: r`直列共振と同じく、共振時には全電流 $I_e$ が最大・合成インピーダンス $Z$ が最小になると立てる。`,
          isCorrect: false,
          trapReason: r`並列共振では $I_C$ と $I_L$ が逆位相で打ち消し合うため、電源電流 $I_e$ は**最小**、インピーダンス $Z = R$ は**最大**になる。`,
        },
        {
          id: "c",
          text: r`共振時にはコンデンサー枝とコイル枝に流れる各電流 $I_C, I_L$ がともに $0\text{ A}$ になると立てる。`,
          isCorrect: false,
          trapReason: r`$I_C = V_e \omega_0 C$ と $I_L = \frac{V_e}{\omega_0 L}$ はどちらも $0$ ではなく等しい大きさで流れ、$L$ と $C$ の間でエネルギーを往復させている。`,
        },
        {
          id: "d",
          text: r`3枝の単純和 $I_e = \frac{V_e}{R} + V_e\omega_0 C + \frac{V_e}{\omega_0 L}$ と立てる。`,
          isCorrect: false,
          trapReason: r`$I_C$ と $I_L$ は逆位相のため単純和にならず互いに打ち消し合い、全電流は $I_e = \frac{V_e}{R}$ で最小となる。`,
        },
      ],
      coreExplanation: r`① **電圧基準の電流ベクトル図**：$I_C = V_e\omega C$（上）と $I_L = \frac{V_e}{\omega L}$（下）が等しくなるとき打ち消し合う。
$$V_e\omega_0 C = \frac{V_e}{\omega_0 L} \implies \omega_0 = \frac{1}{\sqrt{LC}}$$
② **全電流とインピーダンス**：
$$I_e = \sqrt{I_R^2 + (I_C - I_L)^2} = I_R = \frac{V_e}{R}\;\text{（最小）}$$
よって合成インピーダンス $Z = \frac{V_e}{I_e} = R$ は**最大**となる。`,
    },
    {
      variantId: "v3",
      question: r`抵抗 $R = 25\,\Omega$、誘導リアクタンス $X_L = 20\,\Omega$、容量リアクタンス $X_C = 50\,\Omega$ を並列につなぎ、実効値 $V_e = 100\text{ V}$ の交流電源に接続した。全電流 $I_e$、位相関係、および平均消費電力 $P$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`逆数和 $\frac{1}{Z} = \frac{1}{R} + \frac{1}{X_L} + \frac{1}{X_C}$ から $I_e = 11\text{ A}$（同位相）、$P = V_e I_e = 1100\text{ W}$ とする。`,
          isCorrect: false,
          trapReason: r`各枝電流は位相が異なるため逆数和は成り立たず、また消費電力は抵抗枝の分のみである。`,
        },
        {
          id: "b",
          text: r`$I_e = \sqrt{4.0^2 + (2.0-5.0)^2} = 5.0\text{ A}$（全電流は電圧より位相遅れ）、$P = V_e I_e = 500\text{ W}$ とする。`,
          isCorrect: false,
          trapReason: r`電圧と全電流の間の力率 $\cos\phi = \frac{I_R}{I_e} = 0.80$ を掛けて $P = 400\text{ W}$ とする必要がある。`,
        },
        {
          id: "c",
          text: r`$I_e = 5.0\text{ A}$・$P = 400\text{ W}$ とし、$X_C > X_L$ より全電流は電圧より位相進みとする。`,
          isCorrect: false,
          trapReason: r`並列では $X_C > X_L$ のとき分母の大きい $I_C = \frac{V_e}{X_C}$ の方が $I_L = \frac{V_e}{X_L}$ より小さくなり、$I_L > I_C$ で電流が遅れる。`,
        },
        {
          id: "d",
          text: r`$I_e = \sqrt{4.0^2 + (2.0-5.0)^2} = 5.0\text{ A}$（電圧より位相遅れ）、$P = V_e I_R = 400\text{ W}$ とする。`,
          isCorrect: true,
          trapReason: r`並列特有の大小逆転（$X_C > X_L \implies I_L > I_C$）を正確に判定し、$P = V_e I_R = \frac{V_e^2}{R}$ を導いている。`,
        },
      ],
      coreExplanation: r`① **各枝電流**：
$$I_R = \frac{100}{25} = 4.0\text{ A},\quad I_L = \frac{100}{20} = 5.0\text{ A}\;\text{（下）},\quad I_C = \frac{100}{50} = 2.0\text{ A}\;\text{（上）}$$
② **全電流・位相・消費電力**：$I_L > I_C$ で合成電流は第4象限なので、**全電流は電圧より位相遅れ**。
$$I_e = \sqrt{4.0^2 + (2.0 - 5.0)^2} = 5.0\text{ A}$$
$$P = V_e I_e \cos\phi = V_e I_R = 100 \times 4.0 = 400\text{ W}$$`,
    },
  ],
  "EM-27": [
    {
      variantId: "v2",
      question: r`電気量 $Q_0$ に充電した電気容量 $C$ のコンデンサーと理想コイル $L$ による LC 電気振動で、最大電流を $I_0$ とする。コンデンサーの電荷の大きさが $\frac{Q_0}{2}$ となった瞬間の電流の大きさ $I$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`電荷が半分になったので残りの電流も半分になるとして、$I = \frac{1}{2}I_0$ とする。`,
          isCorrect: false,
          trapReason: r`エネルギーは $Q^2$ と $I^2$ に比例するため、$Q = \frac{1}{2}Q_0$ でも残りの磁気エネルギーは $\frac{3}{4}$ になり、$I = \frac{\sqrt{3}}{2}I_0$ となる。`,
        },
        {
          id: "b",
          text: r`エネルギー保存式 $\frac{Q_0^2}{2C} = \frac{(Q_0/2)^2}{2C} + \frac{1}{2}LI^2$ を立て、$I = \frac{\sqrt{3}}{2}I_0$ とする。`,
          isCorrect: true,
          trapReason: r`静電エネルギー $\frac{1}{4}$・磁気エネルギー $\frac{3}{4}$ の配分から $\sqrt{3}/2$ 倍を正確に導いている。`,
        },
        {
          id: "c",
          text: r`電荷が半分になると静電エネルギーも半分になると置いて、$I = \frac{1}{\sqrt{2}}I_0$ とする。`,
          isCorrect: false,
          trapReason: r`静電エネルギー $\frac{Q^2}{2C}$ は $Q$ の2乗に比例するため、$Q = \frac{Q_0}{2}$ では $\frac{1}{4}$ 倍になる。`,
        },
        {
          id: "d",
          text: r`磁気エネルギーを $LI^2$ と置いて $\frac{Q_0^2}{2C} = \frac{(Q_0/2)^2}{2C} + LI^2$ を立て、$I = \frac{\sqrt{6}}{4}I_0$ とする。`,
          isCorrect: false,
          trapReason: r`コイルの磁気エネルギーは $LI^2$ ではなく $\frac{1}{2}LI^2$ であり、正しくは $I = \frac{\sqrt{3}}{2}I_0$ となる。`,
        },
      ],
      coreExplanation: r`① **エネルギー保存則**：$\frac{Q_0^2}{2C} = \frac{1}{2}LI_0^2$ を用いて、$Q = \frac{Q_0}{2}$ の瞬間を立式する。
$$\frac{Q_0^2}{2C} = \frac{(Q_0/2)^2}{2C} + \frac{1}{2}LI^2 = \frac{1}{4}\frac{Q_0^2}{2C} + \frac{1}{2}LI^2$$
② **解**：
$$\frac{1}{2}LI^2 = \frac{3}{4}\left(\frac{1}{2}LI_0^2\right) \implies I = \frac{\sqrt{3}}{2}I_0$$`,
    },
    {
      variantId: "v3",
      question: r`電気容量 $C$ のコンデンサーを電圧 $V_0$ に充電して理想コイル $L$ につないだときの振動周期を $T_1$、最大電流を $I_{01}$ とする。次に、同じコイル $L$ に、同じ電圧 $V_0$ に充電した電気容量 $4C$ のコンデンサーをつないだときの周期 $T_2$ と最大電流 $I_{02}$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$T = 2\pi\sqrt{LC}$ と $\frac{1}{2}CV_0^2 = \frac{1}{2}LI_0^2$ を立て、$T_2 = 2T_1$・$I_{02} = 2I_{01}$ とする。`,
          isCorrect: true,
          trapReason: r`初期条件が $V_0$ 一定なので静電エネルギーは $C$ に比例して $4$ 倍、したがって $T$ と $I_0$ はともに $\sqrt{4} = 2$ 倍になる。`,
        },
        {
          id: "b",
          text: r`電気容量が $4$ 倍になるため周期も最大電流もそのまま $4$ 倍とし、$T_2 = 4T_1$・$I_{02} = 4I_{01}$ とする。`,
          isCorrect: false,
          trapReason: r`$T$ も $I_0$（$V_0$ 一定時）も $C$ の平方根 $\sqrt{C}$ に比例するため、$4$ 倍ではなく $2$ 倍になる。`,
        },
        {
          id: "c",
          text: r`初期電圧が $V_0$ で同じなら最大電流は不変として、$T_2 = 2T_1$・$I_{02} = I_{01}$ とする。`,
          isCorrect: false,
          trapReason: r`電圧 $V_0$ が同じでも容量 $4C$ では蓄積エネルギー $\frac{1}{2}(4C)V_0^2$ が $4$ 倍になるため、最大電流は $2$ 倍に増える。`,
        },
        {
          id: "d",
          text: r`周期が容量の平方根に反比例するとして $T_2 = \frac{1}{2}T_1$ とし、$I_{02} = 2I_{01}$ とする。`,
          isCorrect: false,
          trapReason: r`容量が大きいほど充放電に時間がかかるため、$T = 2\pi\sqrt{LC}$ は $C$ の増大とともに長くなる（$2T_1$）。`,
        },
      ],
      coreExplanation: r`① **周期の比**：
$$T = 2\pi\sqrt{LC} \implies \frac{T_2}{T_1} = \sqrt{\frac{4C}{C}} = 2 \implies T_2 = 2T_1$$
② **最大電流の比（初期電圧 $V_0$ が同じ）**：$\frac{1}{2}CV_0^2 = \frac{1}{2}LI_0^2$ より $I_0 = V_0\sqrt{\frac{C}{L}}$。
$$\frac{I_{02}}{I_{01}} = \sqrt{\frac{4C}{C}} = 2 \implies I_{02} = 2I_{01}$$`,
    },
  ],
  "EM-28": [
    {
      variantId: "v2",
      question: r`送電電力 $P$ と往復の送電線抵抗 $r$ を一定に保ったまま、理想変圧器で送電電圧を $V$ から $5V$ に昇圧した。送電電流 $I$、送電線での電圧降下 $\Delta V$、および電力損失 $P_{\text{loss}}$ の変化を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`電流と電圧降下 $\Delta V$ は $\frac{1}{5}$ 倍、電力損失 $P_{\text{loss}}$ は $\frac{1}{25}$ 倍とする。`,
          isCorrect: true,
          trapReason: r`一定電力下では $I \propto 1/V$ なので電圧降下も $\frac{1}{5}$ 倍になり、2乗が効く電力損失は $\frac{1}{25}$ 倍に激減する。`,
        },
        {
          id: "b",
          text: r`$P_{\text{loss}} = \frac{V^2}{r}$ より、昇圧によって電力損失は $25$ 倍に増大するとする。`,
          isCorrect: false,
          trapReason: r`送電線抵抗 $r$ にかかるのは送電電圧 $V$ ではなく電圧降下 $\Delta V = Ir$ のみであり、$V$ を直接代入できない。`,
        },
        {
          id: "c",
          text: r`電力が一定なので送電電流は $\frac{1}{5}$ 倍になり、電力損失も同じ比率で $\frac{1}{5}$ 倍になるとする。`,
          isCorrect: false,
          trapReason: r`電力損失は $I^2 r = \frac{P^2 r}{V^2}$ と電流の2乗に比例するため、$\left(\frac{1}{5}\right)^2 = \frac{1}{25}$ 倍になる。`,
        },
        {
          id: "d",
          text: r`送電電圧が $5$ 倍なので電圧降下 $\Delta V$ も $5$ 倍になり、積 $I\Delta V$ の電力損失は不変とする。`,
          isCorrect: false,
          trapReason: r`電圧降下は $\Delta V = Ir = \frac{Pr}{V}$ であり、電流が $\frac{1}{5}$ 倍になるため電圧降下も $\frac{1}{5}$ 倍に下がる。`,
        },
      ],
      coreExplanation: r`① **送電電流と電圧降下**：$P$ 一定のもとで $V \to 5V$ にすると
$$I = \frac{P}{V} \implies I' = \frac{1}{5}I,\quad \Delta V' = I'r = \frac{1}{5}\Delta V$$
② **電力損失**：
$$P_{\text{loss}} = I^2 r = \frac{P^2 r}{V^2} \implies P_{\text{loss}}' = \frac{1}{25}P_{\text{loss}}$$`,
    },
    {
      variantId: "v3",
      question: r`巻数比 $N_1 : N_2 = 1 : 4$ の理想変圧器の1次側に実効電圧 $V_1 = 100\text{ V}$ の交流電源、2次側に抵抗 $R_2 = 160\,\Omega$ の負荷をつないだ。2次電流 $I_2$、1次電流 $I_1$、および1次側から見た等価抵抗 $R_{\text{eq}} = \frac{V_1}{I_1}$ を求める初手として最も適切なものはどれか。`,
      choices: [
        {
          id: "a",
          text: r`$V_2 = 400\text{ V}$・$I_2 = 2.5\text{ A}$ とし、電流も巻数比に比例するとして $I_1 = \frac{1}{4}I_2 = 0.625\text{ A}$・$R_{\text{eq}} = 160\,\Omega$ とする。`,
          isCorrect: false,
          trapReason: r`理想変圧器の電力保存 $V_1 I_1 = V_2 I_2$ より電流比は巻数比の逆比 $\frac{I_1}{I_2} = \frac{N_2}{N_1}$ となる。`,
        },
        {
          id: "b",
          text: r`$V_2 = \frac{N_2}{N_1}V_1 = 400\text{ V}$ から $I_2 = 2.5\text{ A}$ を出し、$V_1 I_1 = V_2 I_2$ より $I_1 = 10\text{ A}$・$R_{\text{eq}} = \frac{V_1}{I_1} = 10\,\Omega$ とする。`,
          isCorrect: true,
          trapReason: r`電圧比で $V_2$ と $I_2$ を決めてから電力保存で $I_1$ を求め、等価抵抗が $\left(\frac{N_1}{N_2}\right)^2 R_2 = 10\,\Omega$ になることを示している。`,
        },
        {
          id: "c",
          text: r`等価抵抗は巻数比に比例するとして $R_{\text{eq}} = \frac{1}{4}R_2 = 40\,\Omega$ とし、$I_1 = 2.5\text{ A}$ とする。`,
          isCorrect: false,
          trapReason: r`電圧が $\frac{N_1}{N_2}$ 倍、電流が $\frac{N_2}{N_1}$ 倍なので、比 $R_{\text{eq}} = \frac{V_1}{I_1}$ は $\left(\frac{N_1}{N_2}\right)^2 R_2$ と2乗で変換される。`,
        },
        {
          id: "d",
          text: r`負荷 $R_2$ に $V_1 = 100\text{ V}$ がかかるとみて $I_2 = 0.625\text{ A}$、$I_1 = \frac{N_1}{N_2}I_2 \approx 0.156\text{ A}$・$R_{\text{eq}} = 640\,\Omega$ とする。`,
          isCorrect: false,
          trapReason: r`負荷 $R_2$ にかかるのは昇圧後の2次電圧 $V_2 = 400\text{ V}$ で $I_2 = 2.5\text{ A}$ となり、電流比も逆比 $I_1 = \frac{N_2}{N_1}I_2 = 10\text{ A}$ である。`,
        },
      ],
      coreExplanation: r`① **2次側の電圧・電流**：
$$V_2 = \frac{N_2}{N_1}V_1 = 4 \times 100 = 400\text{ V},\quad I_2 = \frac{V_2}{R_2} = \frac{400}{160} = 2.5\text{ A}$$
② **1次電流と等価抵抗**：電力保存 $V_1 I_1 = V_2 I_2$ より
$$I_1 = \frac{N_2}{N_1}I_2 = 4 \times 2.5 = 10\text{ A}$$
$$R_{\text{eq}} = \frac{V_1}{I_1} = \frac{100}{10} = 10\,\Omega\;\left(= \left(\frac{N_1}{N_2}\right)^2 R_2\right)$$`,
    },
  ],
};

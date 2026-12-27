import type { Problem } from "@/types/physics";

const r = String.raw;

export const EM_B_PROBLEMS: Problem[] = [
  {
    id: "EM-15",
    field: "em",
    unit: r`磁場`,
    difficulty: "kyotsu",
    strategyTitle: r`ローレンツ力＝向心力で円運動の半径・周期を決定する`,
    question: r`質量 $m$、電気量 $+q$ の荷電粒子が、紙面の表から裏向き（$\otimes$）の一様磁場 $B$ の領域に、磁場に垂直な右向き（$+x$ 方向）の速さ $v$ で入射した。粒子が描く軌道の向きと半径 $r$・周期 $T$ を求める最初の一手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`ローレンツ力が1周あたり $qvB \cdot 2\pi r$ の仕事をするとして、エネルギー変化から $r$ と $T$ を立てる。`,
        isCorrect: false,
        trapReason: r`ローレンツ力は常に速度 $\vec{v}$ に垂直なので仕事は $0$ であり、速さ $v$ は一定に保たれる。`,
      },
      {
        id: "b",
        text: r`力の向きを上向き（反時計回り）と確定し、向心力の方程式 $m\frac{v^2}{r} = qvB$ と $T = \frac{2\pi r}{v}$ を立てる。`,
        isCorrect: true,
        trapReason: r`正電荷で $+x$ 向きに進入し $\vec{B}$ が $\otimes$ のとき力は $+y$（上向き）。速さ不変の等速円運動として $r = \frac{mv}{qB}$・$T = \frac{2\pi m}{qB}$ を得る。`,
      },
      {
        id: "c",
        text: r`力の向きを下向き（時計回り）と確定し、向心力の方程式 $m\frac{v^2}{r} = qvB$ と $T = \frac{2\pi r}{v}$ を立てる。`,
        isCorrect: false,
        trapReason: r`フレミング左手の法則（中指：右、人差し指：裏向き）より、正電荷に働く力は親指の上向き（反時計回り）になる。`,
      },
      {
        id: "d",
        text: r`向心力の式 $m\frac{v^2}{r} = qvB$ を立てた上で、周期は速さ $v$ に反比例するとして $T = \frac{2\pi m}{qvB}$ と置く。`,
        isCorrect: false,
        trapReason: r`$r = \frac{mv}{qB}$ を $T = \frac{2\pi r}{v}$ に代入すると $v$ が約分され、$T = \frac{2\pi m}{qB}$ となる。次元も一致しない。`,
      },
    ],
    coreExplanation: r`① **力の向き**：正電荷 $+q$ が $+x$、磁場 $\vec{B}$ が $-z$（$\otimes$）なので、ローレンツ力 $\vec{F} = q\vec{v}\times\vec{B}$ は **$+y$（上向き）**となり、反時計回りに曲がる。
② **運動方程式と周期**：ローレンツ力は常に速度に垂直（仕事 $0$・速さ $v$ 一定）なので等速円運動となる。
$$m\frac{v^2}{r} = qvB \implies r = \frac{mv}{qB}$$
$$T = \frac{2\pi r}{v} = \frac{2\pi m}{qB}$$`,
    examTip: r`電荷の正負で回転の向きを最初に確定する。周期 $T = \frac{2\pi m}{|q|B}$ は速さ $v$ や半径 $r$ に依存しない点も定番のチェック項目だ。`,
  },
  {
    id: "EM-16",
    field: "em",
    unit: r`磁場`,
    difficulty: "niji",
    strategyTitle: r`入射速度に垂直な線上に円軌道の中心を置いて作図する`,
    question: r`領域 $0 \le x \le d$ に、紙面の表から裏向き（$\otimes$）の一様磁場 $B$ が存在する。質量 $m$、電気量 $+q$ の粒子が原点 $(0,0)$ から、$+x$ 軸より上向きに $30^\circ$ の角をなす速度 $\vec{v}$ で磁場へ入射した。粒子が境界 $x = d$ を通過するための限界（接線）条件を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`円軌道の中心を $y$ 軸上の $(0, r)$ に置き、右端が $x = d$ に接する条件 $r = d$ を立てる。`,
        isCorrect: false,
        trapReason: r`中心が $(0, r)$ になるのは $+x$ 軸に平行な垂直入射（$\theta = 0^\circ$）の場合のみである。`,
      },
      {
        id: "b",
        text: r`中心を $(r\sin 30^\circ, -r\cos 30^\circ)$ に置き、最右端が境界に接する条件 $r(1 + \sin 30^\circ) = d$ を立てる。`,
        isCorrect: false,
        trapReason: r`正電荷で $\vec{B}$ が $\otimes$ の場合、ローレンツ力は速度から反時計回りに $90^\circ$ 回した向きに働くため、中心は左上側になる。`,
      },
      {
        id: "c",
        text: r`中心を $(-r\sin 30^\circ, r\cos 30^\circ)$ に置き、最右端の接線条件 $r(1 - \sin 30^\circ) = d$ を立てる。`,
        isCorrect: true,
        trapReason: r`速度 $(\cos 30^\circ, \sin 30^\circ)$ に直交する左上方 $(-\sin 30^\circ, \cos 30^\circ)$ へ半径 $r$ 進んだ点が中心で、$x_{\max} = x_C + r = d$ が通過限界となる。`,
      },
      {
        id: "d",
        text: r`入射速度の $x$ 成分 $v\cos 30^\circ$ のみから $r = \frac{mv\cos 30^\circ}{qB}$ を出し、$r = d$ を立てる。`,
        isCorrect: false,
        trapReason: r`磁場は $xy$ 平面の速度全体に垂直なため半径は速さ $v$ 全体で決まり、また斜め入射なので $x_{\max} = r$ にもならない。`,
      },
    ],
    coreExplanation: r`① **中心座標の確定**：入射方向の単位ベクトルは $(\cos 30^\circ, \sin 30^\circ)$。$\vec{B}$ が $-z$（$\otimes$）のとき、正電荷のローレンツ力向きは左上向きの $(-\sin 30^\circ, \cos 30^\circ)$ となる。
$$C = \left(-r\sin 30^\circ,\; r\cos 30^\circ\right)$$
② **境界との接線条件**：反時計回りに回るときの最右端は $x_{\max} = x_C + r$ なので、$x = d$ に接する条件は
$$r(1 - \sin 30^\circ) = d \implies \frac{r}{2} = d \implies r = 2d$$
よって通過する条件は $v > \frac{2qBd}{m}$。`,
    examTip: r`境界からの飛び出し位置や通過限界は、入射点と境界を結ぶ半径 $r$ の直角三角形（または接線条件）を先に描くと見通しが立つ。`,
  },
  {
    id: "EM-17",
    field: "em",
    unit: r`磁場`,
    difficulty: "kyotsu",
    strategyTitle: r`キャリアの符号を特定し、静電力とローレンツ力をつり合わせる`,
    question: r`幅 $w$（上面 $P$・下面 $Q$ の距離が $w$）、奥行き（磁場に平行な厚さ）$d$、自由電子密度 $n$ のn形半導体に、右向き（$+x$）の電流 $I$ を流し、紙面の裏から表向き（$\odot$、$+z$）の一様磁場 $B$ を加えた。電気素量を $e$ とする。定常状態で高電位になる面とホール電圧 $V_H$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`下面 $Q$ が高電位になるとして、$e\frac{V_H}{w} = evB$ と $I = envwd$ から $V_H = \frac{IB}{enw}$ を立てる。`,
        isCorrect: false,
        trapReason: r`電子は負電荷なので下面 $Q$ にたまるほど $Q$ が低電位になり、また $w$ が約分されて分母には厚さ $d$ が残る。`,
      },
      {
        id: "b",
        text: r`下面 $Q$ が高電位になるとして、$e\frac{V_H}{w} = evB$ と $I = envwd$ から $V_H = \frac{IB}{end}$ を立てる。`,
        isCorrect: false,
        trapReason: r`$V_H$ の大きさは正しいが、負電荷である電子が下面 $Q$ 側に偏るため上面 $P$ の方が高電位になる。`,
      },
      {
        id: "c",
        text: r`上面 $P$ が高電位になるとして、$e\frac{V_H}{w} = evB$ と $I = envwd$ から $V_H = \frac{IB}{enw}$ を立てる。`,
        isCorrect: false,
        trapReason: r`$V_H = vBw$ に $v = \frac{I}{enwd}$ を代入すると、幅 $w$ が消えて分母に残るのは磁場方向の厚さ $d$ である。`,
      },
      {
        id: "d",
        text: r`上面 $P$ が高電位になるとして、$e\frac{V_H}{w} = evB$ と $I = envwd$ から $V_H = \frac{IB}{end}$ を立てる。`,
        isCorrect: true,
        trapReason: r`電子の移動は $-x$ 向きでローレンツ力は $-y$（下面 $Q$ 側）。$Q$ が負・$P$ が正に帯電し、静電力とのつり合いと $I$ の式から $V_H = \frac{IB}{end}$ が得られる。`,
      },
    ],
    coreExplanation: r`① **電位の高低**：n形のキャリアは電子（$-e$）で、右向き電流 $I$ に対して左向き（$-x$）に移動する。$\vec{B}$ が $+z$（$\odot$）のとき、電子のローレンツ力は **$-y$（下面 $Q$ 向き）**。下面 $Q$ が負、上面 $P$ が正となり、**上面 $P$ が高電位**。
② **力のつり合いと電流式**：ホール電場 $E_H = \frac{V_H}{w}$ について
$$e\frac{V_H}{w} = evB \implies V_H = vBw$$
断面積 $S = wd$ より $I = envwd$ を代入して
$$V_H = \frac{IB}{end}$$`,
    examTip: r`ホール効果では「電流の向き」と「キャリアの実際の移動方向」が正孔か電子かで逆になる。まずキャリアに働くローレンツ力の向きを確定しよう。`,
  },
  {
    id: "EM-18",
    field: "em",
    unit: r`磁場`,
    difficulty: "niji",
    strategyTitle: r`磁場に平行・垂直成分に分解し、周期 $T = \frac{2\pi m}{|q|B}$ で結ぶ`,
    question: r`質量 $m$、電気量 $+q$ の荷電粒子が、$+x$ 方向の一様磁場 $B$ 中に、$+x$ 軸と角 $\theta$（$0 < \theta < \frac{\pi}{2}$）をなす初速度 $\vec{v}$ で飛び込んだ。粒子が描くらせん軌道のピッチ（1周ごとの $x$ 方向前進距離）$p$ を求める最初の一手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`円運動の速さを $v$ のまま $r = \frac{mv}{qB}$ とし、周期 $T$ を用いて $p = v\sin\theta \cdot T$ を立てる。`,
        isCorrect: false,
        trapReason: r`磁場に平行な等速直線成分は $v\cos\theta$、垂直な円運動成分が $v\sin\theta$ であり、半径に $v$、ピッチに垂直成分 $v\sin\theta$ を使っている。`,
      },
      {
        id: "b",
        text: r`磁場方向に加速度 $a = \frac{qvB\cos\theta}{m}$ が働くとして、$p = \frac{1}{2}aT^2$ を立てる。`,
        isCorrect: false,
        trapReason: r`磁場に平行な速度成分は磁場から力を受けないため、$x$ 方向の加速度は $0$ である。`,
      },
      {
        id: "c",
        text: r`$v_\parallel = v\cos\theta$ と $T = \frac{2\pi m}{qB}$ から、$p = \frac{2\pi mv\cos\theta}{qB}$ を立てる。`,
        isCorrect: true,
        trapReason: r`磁場に平行な等速直線運動と、垂直面内の等速円運動に完全分離でき、1周期の進む距離 $p = v_\parallel T$ で一発決定する。`,
      },
      {
        id: "d",
        text: r`垂直成分 $v_\perp = v\sin\theta$ を使って周期を $T = \frac{2\pi m}{qB\sin\theta}$ と置き、$p = v\cos\theta \cdot T$ を立てる。`,
        isCorrect: false,
        trapReason: r`$r = \frac{mv\sin\theta}{qB}$ を $T = \frac{2\pi r}{v\sin\theta}$ に代入すると $\sin\theta$ が消え、周期は $T = \frac{2\pi m}{qB}$ のままである。`,
      },
    ],
    coreExplanation: r`① **2成分への分解**：磁場（$+x$）に平行な成分 $v_\parallel = v\cos\theta$ はローレンツ力 $0$ で**等速直線運動**、垂直な成分 $v_\perp = v\sin\theta$ は $yz$ 面内で**等速円運動**する。
② **周期とピッチ**：
$$m\frac{v_\perp^2}{r} = qv_\perp B \implies T = \frac{2\pi r}{v_\perp} = \frac{2\pi m}{qB}$$
$$p = v_\parallel T = \frac{2\pi mv\cos\theta}{qB}$$`,
    examTip: r`らせん運動のピッチもサイクロトロン加速の電源周期も、軸となるのは速さに依らない円運動の周期 $T = \frac{2\pi m}{|q|B}$ だ。`,
  },
  {
    id: "EM-19",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "kyotsu",
    strategyTitle: r`起電力・回路式・運動方程式の3点セットを順に立てる`,
    question: r`間隔 $l$ の滑らかな水平平行レール（抵抗 $0$）の左端に抵抗 $R$ がつながれ、紙面の表から裏向き（$\otimes$）の一様磁場 $B$ が加わっている。質量 $m$・抵抗 $r$ の導体棒 PQ（上が P、下が Q）を一定の右向き外力 $F$ で引いたとき、右向きの速さが $v$ の瞬間の立式として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`P側を高電位として $vBl = (R + r)I$ とし、左向きの電磁力を入れて $ma = F - IBl$ を立てる。`,
        isCorrect: true,
        trapReason: r`$\vec{v}\times\vec{B}$ が上向き（P側が高電位）で電流は Q→P、電磁力は左向きとなり、内部抵抗 $r$ を含む3点セットが揃う。`,
      },
      {
        id: "b",
        text: r`Q側を高電位として $vBl = (R + r)I$ とし、右向きの電磁力を入れて $ma = F + IBl$ を立てる。`,
        isCorrect: false,
        trapReason: r`正電荷に働くローレンツ力向きは P 側であり、また電磁力が運動を加速させる向きではレンツの法則（エネルギー保存）に反する。`,
      },
      {
        id: "c",
        text: r`P側を高電位として $vBl = RI$ とし、左向きの電磁力を入れて $ma = F - IBl$ を立てる。`,
        isCorrect: false,
        trapReason: r`導体棒自身の抵抗 $r$ が閉回路に直列に含まれるため、合成抵抗は $R$ ではなく $R + r$ にする必要がある。`,
      },
      {
        id: "d",
        text: r`回路式を $vBl = (R + r)I$ とした上で、運動方程式を $ma = F - \frac{vB^2l^2}{R}$ と立てる。`,
        isCorrect: false,
        trapReason: r`$I = \frac{vBl}{R+r}$ を $ma = F - IBl$ に代入すると分母は $R+r$ となり、回路式と整合しない。`,
      },
    ],
    coreExplanation: r`① **誘導起電力と向き**：導体棒内の正電荷は $\vec{v}\times\vec{B}$ により上向き（**P側が高電位**）に力を受ける。起電力の大きさは $V = vBl$。
② **回路式**（反時計回り電流 $I$）：棒の抵抗 $r$ も直列に足す。
$$vBl = (R + r)I$$
③ **運動方程式**（右向き正）：棒内の電流 Q→P に働く電磁力は左向きに $IBl$。
$$ma = F - IBl$$`,
    examTip: r`導体棒の運動は、①誘導起電力 $V = vBl$ と高電位側の確定、②閉回路のオーム（キルヒホッフ）式、③電磁力 $IBl$ の向きを含む運動方程式の3式を揃えるのが鉄則。`,
  },
  {
    id: "EM-20",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "kyotsu",
    strategyTitle: r`終端速度は $a = 0$ のつり合いから出し、仕事率収支で検算する`,
    question: r`間隔 $l$ の滑らかな水平平行レール（抵抗 $0$）の左端に抵抗 $R$ をつなぎ、一様磁場 $B$（$\otimes$）中で、質量 $m$・抵抗 $r$ の導体棒を一定の右向き外力 $F$ で引き続けた。十分時間後の終端速度 $v_\infty$ と、外側の抵抗 $R$ での消費電力 $P_R$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`終端で $F = I_\infty Bl$ と $v_\infty Bl = RI_\infty$ から $v_\infty = \frac{RF}{B^2l^2}$ を出し、$P_R = \frac{(v_\infty Bl)^2}{R + r}$ とする。`,
        isCorrect: false,
        trapReason: r`$v_\infty$ の式で導体棒の内部抵抗 $r$ を落としており、また $P_R = \frac{(v_\infty Bl)^2}{R+r}$ は $R$ と $r$ の合計消費電力になってしまう。`,
      },
      {
        id: "b",
        text: r`終端で $v_\infty = \frac{(R+r)F}{B^2l^2}$ を出し、$P_R = \frac{R}{R+r}Fv_\infty$ とする。`,
        isCorrect: true,
        trapReason: r`力のつり合いから終端電流 $I_\infty$ と $v_\infty$ を確定し、全仕事率 $Fv_\infty = I_\infty^2(R+r)$ のうち $R$ 分を正確に抽出している。`,
      },
      {
        id: "c",
        text: r`$v_\infty = \frac{(R+r)F}{B^2l^2}$ を求めた上で、外力の仕事率がすべて $R$ で消費されるとして $P_R = Fv_\infty$ とする。`,
        isCorrect: false,
        trapReason: r`外力の仕事率 $Fv_\infty$ は $R$ と $r$ の合計消費電力 $I_\infty^2(R+r)$ に等しく、$r$ の消費分 $\frac{r}{R+r}Fv_\infty$ を差し引く必要がある。`,
      },
      {
        id: "d",
        text: r`移動距離 $x$ にわたる外力の仕事と運動エネルギーの保存則 $Fx = \frac{1}{2}mv_\infty^2$ から $v_\infty$ を求める。`,
        isCorrect: false,
        trapReason: r`電流によるジュール熱が絶えず発生するため、力学的エネルギー保存則は成り立たない。`,
      },
    ],
    coreExplanation: r`① **終端状態（$a = 0$）**：力のつり合いと回路式を連立する。
$$F = I_\infty Bl,\quad v_\infty Bl = (R+r)I_\infty$$
$$I_\infty = \frac{F}{Bl},\quad v_\infty = \frac{(R+r)F}{B^2l^2}$$
② **エネルギー収支による検算**：全消費電力は $Fv_\infty = I_\infty^2(R+r)$ で一致する。外側の抵抗 $R$ での消費電力は
$$P_R = I_\infty^2 R = \frac{R}{R+r}Fv_\infty$$`,
    examTip: r`終端速度では運動エネルギー変化が $0$ になるため、「外力・重力の仕事率 ＝ 回路全体のジュール熱」が必ず成り立つ。計算ミスを防ぐ最強の検算式だ。`,
  },
  {
    id: "EM-21",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "niji",
    strategyTitle: r`運動方程式の時間積分（力積＝電荷変化）と終端電圧式を連立する`,
    question: r`間隔 $l$ の滑らかな水平平行レールの左端に、未充電の電気容量 $C$ のコンデンサーと抵抗 $R$ が直列につながれ、鉛直下向き（$\otimes$）の一様磁場 $B$ が加わっている。質量 $m$ の導体棒に右向きの初速度 $v_0$ を与えて手を離した（外力なし）。十分時間後の速さ $v'$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`$ma = -IBl$ を時間積分した $m(v' - v_0) = -Blq'$ と、定常条件 $v'Bl = \frac{q'}{C}$ を連立する。`,
        isCorrect: true,
        trapReason: r`$I = \frac{dq}{dt}$ を用いて力積を電荷変化に直せば、変化する $I(t)$ を直接解かずに終速度 $v' = \frac{m}{m + CB^2l^2}v_0$ が決まる。`,
      },
      {
        id: "b",
        text: r`運動エネルギーと静電エネルギーの和が保存するとして $\frac{1}{2}mv_0^2 = \frac{1}{2}mv'^2 + \frac{1}{2}C(v'Bl)^2$ を立てる。`,
        isCorrect: false,
        trapReason: r`充電電流が抵抗 $R$ を流れる間にジュール熱が発生するため、力学的＋静電エネルギーの総和は減少する。`,
      },
      {
        id: "c",
        text: r`充電が完了するまで電磁力が減速させ続けて導体棒は必ず静止するとして、$v' = 0$・$q' = Cv_0 Bl$ と置く。`,
        isCorrect: false,
        trapReason: r`棒の誘導起電力 $v'Bl$ とコンデンサー電圧 $\frac{q'}{C}$ が等しくなった瞬間に電流が $0$ となるため、棒は $v' > 0$ の等速で進み続ける。`,
      },
      {
        id: "d",
        text: r`初期電流 $I_0 = \frac{v_0 Bl}{R}$ が一定のまま流れる等加速度運動とみて、$a = -\frac{v_0 B^2l^2}{mR}$ から $v'$ を求める。`,
        isCorrect: false,
        trapReason: r`速さ $v$ の低下とコンデンサー電圧 $\frac{q}{C}$ の上昇に伴い電流 $I(t)$ は減衰するため、等加速度にはならない。`,
      },
    ],
    coreExplanation: r`① **力積＝電荷変化**：充電電流 $I = \frac{dq}{dt}$ が流れる間、導体棒は左向きに電磁力 $IBl$ を受ける。
$$m\frac{dv}{dt} = -Bl\frac{dq}{dt} \implies m(v' - v_0) = -Blq'$$
② **定常条件（$I = 0$）**：起電力とコンデンサー電圧がつり合う。
$$v'Bl = \frac{q'}{C} \implies q' = CBv'l$$
連立すると
$$v' = \frac{m}{m + CB^2l^2}v_0$$`,
    examTip: r`抵抗を含み外力がない場合は $I(t)$ が変化するので $m\Delta v = \pm Bl\Delta q$ を使う。抵抗 $0$ で一定外力の場合は $I = CBla$ となり等加速度になる。`,
  },
  {
    id: "EM-22",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "niji",
    strategyTitle: r`各棒が磁場から受ける力積を比べ、和が $0$ なら全運動量保存を立てる`,
    question: r`同じ間隔 $l$ の滑らかな水平平行レール上に、質量 $m$ の導体棒 A と質量 $2m$ の導体棒 B（ともに抵抗 $R$）を平行に置き、一様磁場 $B$（$\otimes$）を加えた。2本の棒は衝突しないものとする。Bを静止させた状態でAに右向きの初速度 $v_0$ を与えたとき、十分時間後の共通速度 $v'$ と発生した全ジュール熱 $Q_J$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`弾性衝突と同様に運動量保存と運動エネルギー保存を連立し、$v_A' = -\frac{1}{3}v_0$・$v_B' = \frac{2}{3}v_0$・$Q_J = 0$ を得る。`,
        isCorrect: false,
        trapReason: r`回路を流れる電流によってジュール熱が発生するため、2棒の運動エネルギーの和は保存しない。`,
      },
      {
        id: "b",
        text: r`棒 A が静止するまで棒 B に力が働き続けると置いて、$mv_0 = 2mv_B'$ から $v_B' = \frac{1}{2}v_0$・$v_A' = 0$・$Q_J = \frac{1}{4}mv_0^2$ を得る。`,
        isCorrect: false,
        trapReason: r`誘導起電力は相対速度 $(v_A - v_B)Bl$ で決まるため、$v_A = v_B$ になった瞬間に電流と電磁力はともに $0$ になる。`,
      },
      {
        id: "c",
        text: r`磁場から受ける力が逆向き等大より $mv_0 = 3mv'$ と $I = 0$ を立て、$v' = \frac{1}{3}v_0$・$Q_J = \frac{1}{3}mv_0^2$ を得る。`,
        isCorrect: true,
        trapReason: r`同じレール幅 $l$・同じ電流 $I$ なので2棒が磁場から受ける力（外力）が逆向き等大で和が $0$ となり運動量保存が成立し、失われた運動エネルギーが全ジュール熱となる。`,
      },
      {
        id: "d",
        text: r`2棒が逆向き等速になるまで電流が続くとして、$v_A' = -v_B'$ と運動量保存を連立し、終速度と $Q_J$ を求める。`,
        isCorrect: false,
        trapReason: r`2棒の速度が逆向きなら相対速度が残り起電力が発生し続ける。電流が止まるのは $v_A' = v_B'$ のときである。`,
      },
    ],
    coreExplanation: r`① **全運動量保存**：同じレール幅 $l$ に共通電流 $I$ が逆向きに通るため、電磁力は $F_A = -IBl$・$F_B = +IBl$ で和が $0$。
$$mv_0 = (m + 2m)v' \implies v' = \frac{1}{3}v_0$$
② **定常とジュール熱**：$v_A' = v_B' = v'$ で $I = 0$。エネルギー差が全ジュール熱になる。
$$Q_J = \frac{1}{2}mv_0^2 - \frac{1}{2}(3m)\left(\frac{v_0}{3}\right)^2 = \frac{1}{3}mv_0^2$$`,
    examTip: r`2本導体棒は「各棒の力積比」から入り、レール幅が等しく外力 $0$ のときだけ運動量保存になる。終端は常に $I = 0$（回路の合成起電力 $0$）だ。`,
  },
  {
    id: "EM-23",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "kyotsu",
    strategyTitle: r`進入・内部滞在・退出の3区間に分け、磁束変化と向きを判定する`,
    question: r`幅 $L$（$0 \le x \le L$）の領域に紙面の表から裏向き（$\otimes$）の一様磁場 $B$ がある。一辺 $a$（$a < L$）・抵抗 $R$ の正方形コイルを、一定の右向き速度 $v$ でこの領域に通過させた。コイル右端の座標を $x$ として、3区間における誘導電流の向きと等速維持に必要な外力の向きを判定する初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`進入時は反時計回り、内部滞在時は一定電流が流れ続け、退出時は時計回りとし、外力は3区間とも右向きと判定する。`,
        isCorrect: false,
        trapReason: r`コイル全体が磁場中にある $a < x < L$ の間は貫く磁束 $\Phi = Ba^2$ が一定なので、$\frac{d\Phi}{dt} = 0$ より電流は $0$ である。`,
      },
      {
        id: "b",
        text: r`電流は反時計回り→$0$→時計回りとし、進入時は右向き外力、退出時は左向き外力で等速維持すると判定する。`,
        isCorrect: false,
        trapReason: r`レンツの法則より、進入時も退出時もコイルには運動を妨げる左向きの電磁力が働くため、等速維持にはどちらも右向き外力が必要。`,
      },
      {
        id: "c",
        text: r`進入時は時計回り、内部滞在時は $I = 0$、退出時は反時計回りとし、進入・退出とも外力は右向きと判定する。`,
        isCorrect: false,
        trapReason: r`進入時は裏向き（$\otimes$）の磁束が増えるため、それを打ち消す表向き（$\odot$）の磁場を作る反時計回りの電流が流れる。`,
      },
      {
        id: "d",
        text: r`進入時は反時計回り、内部滞在時は $I = 0$、退出時は時計回りとし、進入・退出とも外力は右向きと判定する。`,
        isCorrect: true,
        trapReason: r`磁束の増減・一定の3区間に正確に分け、レンツの法則から電流の向きと常に右向きの外力の必要性を確定している。`,
      },
    ],
    coreExplanation: r`① **進入（$0 < x < a$）**：$\otimes$ 磁束が増加 → 妨げる $\odot$ 磁場を作るため**反時計回り**。
$$I = \frac{vBa}{R},\quad F_{\text{外}} = IBa = \frac{vB^2a^2}{R}\;\text{（右向き）}$$
② **内部滞在（$a < x < L$）**：$\Phi = Ba^2$ 一定 → **$I = 0,\; F_{\text{外}} = 0$**。
③ **退出（$L < x < L+a$）**：$\otimes$ 磁束が減少 → 補う $\otimes$ 磁場を作るため**時計回り**。電磁力はやはり左向きなので、外力は**右向き**に $\frac{vB^2a^2}{R}$。`,
    examTip: r`コイル幅 $a$ と磁場幅 $L$ の大小関係を最初に確認しよう。$a < L$ なら「完全内部」は磁束一定で $I = 0$、$a > L$ なら「磁場をまたぐ区間」が磁束一定で $I = 0$ になる。`,
  },
  {
    id: "EM-24",
    field: "em",
    unit: r`電磁誘導`,
    difficulty: "kyotsu",
    strategyTitle: r`コイルは直後が電流連続（未通電なら断線）、十分時間後が導線とみなす`,
    question: r`起電力 $E$ の直流電源（内部抵抗 $0$）とスイッチ $S$ に、「抵抗 $R_1$ の枝」と「自己インダクタンス $L$ の理想コイル＋抵抗 $R_2$ が直列の枝」を並列につないだ。スイッチ $S$ を閉じた直後の電源電流 $I_0$ と、十分時間後の電源電流 $I_\infty$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`直後はコイルを断線とみて $I_0 = \frac{E}{R_1}$ とし、十分時間後はコイルを導線（$V_L = 0$）とみて $I_\infty = \frac{E}{R_1} + \frac{E}{R_2}$ とする。`,
        isCorrect: true,
        trapReason: r`閉成前は $I_L = 0$ なので直後も $I_L = 0$（断線扱い）、十分時間後は定常電流で $\frac{dI_L}{dt} = 0$ より $V_L = 0$（導線扱い）になる。`,
      },
      {
        id: "b",
        text: r`直後はコイルを導線とみて $I_0 = \frac{E}{R_1} + \frac{E}{R_2}$ とし、十分時間後は断線とみて $I_\infty = \frac{E}{R_1}$ とする。`,
        isCorrect: false,
        trapReason: r`直後に導線・十分時間後に断線となるのは未充電コンデンサーの振る舞いであり、コイルとはちょうど逆である。`,
      },
      {
        id: "c",
        text: r`コイルの誘導起電力が常に電源 $E$ を打ち消し続けるとして、$I_0 = I_\infty = \frac{E}{R_1}$ とする。`,
        isCorrect: false,
        trapReason: r`コイルの起電力 $L\frac{dI_L}{dt}$ は電流変化が続く間だけ生じる。十分時間後の定常状態では $V_L = 0$ となり $R_2$ にも $\frac{E}{R_2}$ が流れる。`,
      },
      {
        id: "d",
        text: r`直後は自己誘導で回路全体が遮断されるとして $I_0 = 0$、十分時間後はコイルに全電流が集中し $I_\infty = \frac{E}{R_2}$ とする。`,
        isCorrect: false,
        trapReason: r`$R_1$ の枝はコイルを含まないため直後から $\frac{E}{R_1}$ が流れ、十分時間後も $R_1$ と $R_2$ は並列接続のままである。`,
      },
    ],
    coreExplanation: r`① **スイッチ直後（電流連続：$I_L = 0$）**：コイルのある $R_2$ の枝は**断線**とみなせる。
$$I_0 = \frac{E}{R_1}$$
② **十分時間後（定常状態：$V_L = 0$）**：理想コイルは抵抗 $0$ の**導線**とみなせるため、$R_1$ と $R_2$ の並列回路となる。
$$I_\infty = \frac{E}{R_1} + \frac{E}{R_2}$$`,
    examTip: r`直流回路のコイルは「切り替えた直後は電流値が直前と同じ」「十分時間後は定常状態で $V_L = 0$（理想コイルなら短絡導線）」の2枚のスナップショット回路を描こう。`,
  },
  {
    id: "EM-25",
    field: "em",
    unit: r`交流`,
    difficulty: "kyotsu",
    strategyTitle: r`共通の電流 $I$ を横軸基準に、電圧のベクトル和でインピーダンスを組む`,
    question: r`抵抗 $R = 30\,\Omega$、誘導リアクタンス $X_L = 80\,\Omega$、容量リアクタンス $X_C = 40\,\Omega$ を直列につなぎ、実効値 $V_e = 100\text{ V}$ の交流電源に接続した。インピーダンス $Z$、電流実効値 $I_e$、および電圧と電流の位相関係を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`3素子の抵抗値をそのまま足して $Z = 30 + 80 + 40 = 150\,\Omega$ とし、電圧と電流は同位相とする。`,
        isCorrect: false,
        trapReason: r`$V_L$ と $V_C$ は $V_R$ に対してそれぞれ $\pm\frac{\pi}{2}$ の位相差を持つため、スカラー和は成立しない。`,
      },
      {
        id: "b",
        text: r`$Z = \sqrt{R^2 + (X_L - X_C)^2} = 50\,\Omega$・$I_e = 2.0\text{ A}$ とし、電圧が電流より位相進みとする。`,
        isCorrect: true,
        trapReason: r`直列回路の共通量 $I$ を基準軸にとり、$X_L - X_C = +40\,\Omega$ より $3\text{:}4\text{:}5$ の直角三角形で $Z$ と位相進みを正確に決定している。`,
      },
      {
        id: "c",
        text: r`直交する2成分として $Z = \sqrt{R^2 + (X_L + X_C)^2}$ を立て、$X_L > X_C$ より電圧が電流より位相遅れとする。`,
        isCorrect: false,
        trapReason: r`$V_L$（$+\frac{\pi}{2}$）と $V_C$（$-\frac{\pi}{2}$）は互いに逆向き（位相差 $\pi$）なので引き算になり、$X_L > X_C$ では電圧が進む。`,
      },
      {
        id: "d",
        text: r`$Z = \sqrt{30^2 + (80 - 40)^2} = 50\,\Omega$・$I_e = 2.0\text{ A}$ とし、$X_L > X_C$ より電流が電圧より位相進みとする。`,
        isCorrect: false,
        trapReason: r`コイルでは電圧 $V_L$ が電流 $I$ より $\frac{\pi}{2}$ 進む。$V_L > V_C$ なら合成電圧 $V$ が電流 $I$ より進む（電流は遅れる）。`,
      },
    ],
    coreExplanation: r`① **電圧ベクトル図（$I$ 基準）**：共通の電流 $I$ を右向き（横軸）にとると、$V_R$ は右、$V_L$ は上（$+\frac{\pi}{2}$）、$V_C$ は下（$-\frac{\pi}{2}$）。
$$Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{30^2 + 40^2} = 50\,\Omega$$
② **電流と位相**：$I_e = \frac{100}{50} = 2.0\text{ A}$。$X_L > X_C$ で合成電圧は第1象限を向くため、**電圧が電流より位相進み**（$\tan\phi = \frac{4}{3}$）。`,
    examTip: r`直列回路では電流 $I$ が全素子で共通。$V_R$ は同位相（右）、$V_L$ は $+\frac{\pi}{2}$ 進み（上）、$V_C$ は $-\frac{\pi}{2}$ 遅れ（下）の図を描いて三平方を立てよう。`,
  },
  {
    id: "EM-26",
    field: "em",
    unit: r`交流`,
    difficulty: "kyotsu",
    strategyTitle: r`共通の電圧 $V$ を横軸基準に、各枝の電流ベクトルを合成する`,
    question: r`抵抗 $R = 30\,\Omega$、容量リアクタンス $X_C = 24\,\Omega$、誘導リアクタンス $X_L = 60\,\Omega$ を並列につなぎ、実効値 $V_e = 120\text{ V}$ の交流電源に接続した。電源を流れる全電流の実効値 $I_e$ と位相を求める最初の一手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`各枝電流の単純和 $I_e = I_R + I_C + I_L = 11\text{ A}$ とし、電源電圧と同位相とする。`,
        isCorrect: false,
        trapReason: r`$I_C$ と $I_L$ は電圧 $V$ に対してそれぞれ $\pm\frac{\pi}{2}$ ずれるため、そのままスカラー和はできない。`,
      },
      {
        id: "b",
        text: r`電圧 $V$ を横軸基準に $I_L = 2.0\text{ A}$ を上・$I_C = 5.0\text{ A}$ を下に描き、$I_e = 5.0\text{ A}$（全電流が電圧より位相遅れ）とする。`,
        isCorrect: false,
        trapReason: r`並列の電流ベクトル図ではコンデンサー電流 $I_C$ が上（$+\frac{\pi}{2}$ 進み）、コイル電流 $I_L$ が下（$-\frac{\pi}{2}$ 遅れ）となり上下が逆。`,
      },
      {
        id: "c",
        text: r`電圧 $V$ を横軸基準に $I_C = 5.0\text{ A}$ を上・$I_L = 2.0\text{ A}$ を下に描き、$I_e = 5.0\text{ A}$（全電流が電圧より位相進み）とする。`,
        isCorrect: true,
        trapReason: r`並列共通量 $V$ を基準軸にとり、$I_C$ 進み・$I_L$ 遅れでベクトル和を組めば $3\text{:}4\text{:}5$ から $I_e = 5.0\text{ A}$ と位相進みが直ちに決まる。`,
      },
      {
        id: "d",
        text: r`直列と同じ式 $Z = \sqrt{R^2 + (X_L - X_C)^2}$ から $I_e = \frac{V_e}{Z}$ とし、全電流は電圧より位相遅れとする。`,
        isCorrect: false,
        trapReason: r`並列回路ではインピーダンスではなく各枝の電流（$\frac{V_e}{R}, \frac{V_e}{X_C}, \frac{V_e}{X_L}$）をベクトル合成する。`,
      },
    ],
    coreExplanation: r`① **各枝電流の実効値**：共通の電圧 $V$ を右向き（横軸）にとる。
$$I_R = \frac{120}{30} = 4.0\text{ A}\;\text{（右）}$$
$$I_C = \frac{120}{24} = 5.0\text{ A}\;\text{（上：}+\tfrac{\pi}{2}\text{）},\quad I_L = \frac{120}{60} = 2.0\text{ A}\;\text{（下：}-\tfrac{\pi}{2}\text{）}$$
② **ベクトル合成**：$I_C - I_L = 3.0\text{ A}$（上向き）なので
$$I_e = \sqrt{4.0^2 + 3.0^2} = 5.0\text{ A}$$
合成電流は第1象限のため、**全電流が電圧より位相進み**。`,
    examTip: r`並列回路では電圧 $V$ が共通基準。$I_R$ は同位相（右）、$I_C$ は $+\frac{\pi}{2}$ 進み（上）、$I_L$ は $-\frac{\pi}{2}$ 遅れ（下）と、直列図と $L, C$ の上下が反転する点に注意しよう。`,
  },
  {
    id: "EM-27",
    field: "em",
    unit: r`交流`,
    difficulty: "kyotsu",
    strategyTitle: r`静電・磁気エネルギーの和一定と振動周期 $T = 2\pi\sqrt{LC}$ を立てる`,
    question: r`電気量 $Q_0$ に充電された電気容量 $C$ のコンデンサーを、時刻 $t = 0$ に自己インダクタンス $L$ の理想コイル（抵抗 $0$）に接続して電気振動を起こさせた。最大電流 $I_0$ と、最初に電流の大きさが $I_0$ に達する時刻 $t_1$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`エネルギー保存 $\frac{Q_0^2}{2C} = \frac{1}{2}LI_0^2$ を立て、$t_1$ は半周期 $t_1 = \pi\sqrt{LC}$ とする。`,
        isCorrect: false,
        trapReason: r`半周期 $\frac{T}{2} = \pi\sqrt{LC}$ では電荷が $-Q_0$ に反転し、電流は再び $0$ になる。`,
      },
      {
        id: "b",
        text: r`最大電流を $I_0 = Q_0\sqrt{LC}$ とし、最初の時刻を $t_1 = \frac{\pi}{2}\sqrt{LC}$ とする。`,
        isCorrect: false,
        trapReason: r`$\frac{Q_0^2}{2C} = \frac{1}{2}LI_0^2$ を解くと $I_0 = \frac{Q_0}{\sqrt{LC}}$ であり、$\sqrt{LC}$ は分母に来る。`,
      },
      {
        id: "c",
        text: r`1周期で放電が完了するとして $t_1 = 2\pi\sqrt{LC}$ とし、$I_0 = \frac{Q_0}{2\sqrt{LC}}$ を立てる。`,
        isCorrect: false,
        trapReason: r`最大電荷から電荷 $0$（最大電流）までは $\frac{1}{4}$ 周期であり、エネルギー式の係数 $\frac{1}{2}$ も両辺で約分される。`,
      },
      {
        id: "d",
        text: r`最大電流を $I_0 = \frac{Q_0}{\sqrt{LC}}$ とし、最初の時刻を $t_1 = \frac{\pi}{2}\sqrt{LC}$ とする。`,
        isCorrect: true,
        trapReason: r`静電エネルギーがすべて磁気エネルギーに変わる瞬間が最大電流であり、$Q$ 最大から $Q = 0$ まではちょうど $1/4$ 周期にあたる。`,
      },
    ],
    coreExplanation: r`① **エネルギー保存（最大値同士の比較）**：抵抗 $0$ より、$Q = Q_0, I = 0$ と $Q = 0, I = I_0$ のエネルギーが等しい。
$$\frac{Q_0^2}{2C} = \frac{1}{2}LI_0^2 \implies I_0 = \frac{Q_0}{\sqrt{LC}}$$
② **所要時間**：周期は $T = 2\pi\sqrt{LC}$。$Q$ 最大→$Q = 0$（$I$ 最大）は $\frac{1}{4}$ 周期なので
$$t_1 = \frac{T}{4} = \frac{\pi}{2}\sqrt{LC}$$`,
    examTip: r`電気振動で「電荷が最大→電流が最大」は $1/4$ 周期 $\frac{\pi}{2}\sqrt{LC}$。途中の時刻で $Q$ と $I$ をつなぐときはエネルギー保存が最短ルートだ。`,
  },
  {
    id: "EM-28",
    field: "em",
    unit: r`交流`,
    difficulty: "kyotsu",
    strategyTitle: r`巻数比で2次電圧を決め、$I = \frac{P}{V}$ を $I^2 r$ に代入する`,
    question: r`発電所から電力 $P = 200\text{ kW}$ を実効電圧 $V_1 = 2.0\text{ kV}$ で送り出し、巻数比 $N_1 : N_2 = 1 : 10$ の理想変圧器で昇圧してから、往復の全抵抗 $r = 5.0\,\Omega$ の送電線で送電する。送電電流 $I_2$ と送電線での電力損失 $P_{\text{loss}}$ を求める初手として最も適切なものはどれか。`,
    choices: [
      {
        id: "a",
        text: r`昇圧後の電圧 $V_2 = 20\text{ kV}$ をそのまま用い、損失を $P_{\text{loss}} = \frac{V_2^2}{r}$ として計算する。`,
        isCorrect: false,
        trapReason: r`$\frac{V^2}{r}$ の $V$ は抵抗の両端電圧降下 $\Delta V = I_2 r$ であるべきで、送電電圧 $V_2$ ではない。`,
      },
      {
        id: "b",
        text: r`1次側の電流 $I_1 = \frac{P}{V_1} = 100\text{ A}$ が送電線にもそのまま流れるとして、$P_{\text{loss}} = I_1^2 r = 50\text{ kW}$ とする。`,
        isCorrect: false,
        trapReason: r`理想変圧器で電圧を $10$ 倍に上げると、電力保存 $V_1 I_1 = V_2 I_2$ により2次側の送電電流は $\frac{1}{10}$ 倍になる。`,
      },
      {
        id: "c",
        text: r`$V_2 = \frac{N_2}{N_1}V_1 = 20\text{ kV}$ から $I_2 = \frac{P}{V_2} = 10\text{ A}$ を求め、$P_{\text{loss}} = I_2^2 r = 500\text{ W}$ とする。`,
        isCorrect: true,
        trapReason: r`巻数比で2次電圧を確定してから $I_2 = P/V_2$ で送電電流を出し、電力損失公式 $I_2^2 r$ に正しく代入している。`,
      },
      {
        id: "d",
        text: r`巻数比から $V_2 = \frac{N_1}{N_2}V_1 = 200\text{ V}$・$I_2 = 1.0 \times 10^3\text{ A}$ を出し、$P_{\text{loss}} = I_2^2 r$ を計算する。`,
        isCorrect: false,
        trapReason: r`電圧比は巻数比に比例する（$\frac{V_2}{V_1} = \frac{N_2}{N_1}$）ので、$N_1 < N_2$ の昇圧変圧器で電圧は $10$ 倍に上がる。`,
      },
    ],
    coreExplanation: r`① **2次電圧と送電電流**：理想変圧器より
$$V_2 = \frac{N_2}{N_1}V_1 = 10 \times 2.0\text{ kV} = 20\text{ kV}$$
$$I_2 = \frac{P}{V_2} = \frac{2.0 \times 10^5}{2.0 \times 10^4} = 10\text{ A}$$
② **送電線の電力損失**：送電線抵抗にかかる電圧降下は $\Delta V = I_2 r = 50\text{ V}$ であり、損失は
$$P_{\text{loss}} = I_2^2 r = 10^2 \times 5.0 = 500\text{ W}$$`,
    examTip: r`送電損失は $P_{\text{loss}} = I^2 r$ に $I = \frac{P}{V}$ を代入した $\frac{P^2 r}{V^2}$。送電電圧 $V$ を $n$ 倍に昇圧すると、送電電流は $\frac{1}{n}$ 倍、損失は $\frac{1}{n^2}$ 倍になる。`,
  },
];

import type { Field } from "@/types/physics";

export type PhysicsDiagramSpec = {
  field: Field;
  variant: string;
  caption: string;
};

export const DIAGRAM_MAP: Record<string, PhysicsDiagramSpec> = {
  // ===== 力学（20） =====
  "ME-01": {
    field: "mech",
    variant: "vtGraph",
    caption: "v-tグラフの傾きは加速度a、符号付き面積は変位Δxを表す",
  },
  "ME-02": {
    field: "mech",
    variant: "projectile2D",
    caption: "水平は等速（vₓ一定）、鉛直は等加速度（g）に分けて時刻tで結ぶ",
  },
  "ME-03": {
    field: "mech",
    variant: "inclineProjectile",
    caption: "斜面に沿うx'軸と垂直y'軸をとり、gをg sinαとg cosαに分解する",
  },
  "ME-05": {
    field: "mech",
    variant: "staticFriction",
    caption: "静止摩擦力はつり合いでfと置き、最大静止摩擦力μN以下か判定する",
  },
  "ME-07": {
    field: "mech",
    variant: "atwoodPulley",
    caption: "進行方向を正に2式を立て、辺々足して張力Tを消去する",
  },
  "ME-08": {
    field: "mech",
    variant: "movablePulley",
    caption: "糸の全長一定を2回微分して加速度の束縛式（a₂=−2a₁）を先に確定する",
  },
  "ME-09": {
    field: "mech",
    variant: "twoBlocks",
    caption: "一体と仮定して共通加速度aと必要摩擦力fを出し、f≤μNを確かめる",
  },
  "ME-10": {
    field: "mech",
    variant: "rigidTorque",
    caption: "未知力（N₂とf）が集中する接地点Oを回転軸に選ぶと式が減る",
  },
  "ME-11": {
    field: "mech",
    variant: "slideVsTip",
    caption: "滑り限界（f=μN）と転倒限界（Nが端へ移動）の外力を個別に比較する",
  },
  "ME-12": {
    field: "mech",
    variant: "cutoutCom",
    caption: "元の円板に負の質量−mを重ねた重心公式でGの位置を一発決定する",
  },
  "ME-14": {
    field: "mech",
    variant: "verticalSpring",
    caption: "自然長基準とつり合い位置基準（½k(x−x₀)²）を整理してエネルギー保存を立てる",
  },
  "ME-16": {
    field: "mech",
    variant: "obliqueBounce",
    caption: "滑らかな面への斜め衝突は接線成分vₓ不変、法線成分のみ−e倍",
  },
  "ME-17": {
    field: "mech",
    variant: "movingWedge",
    caption: "水平外力0から水平運動量保存、垂直抗力の仕事相殺から全エネルギー保存を使う",
  },
  "ME-18": {
    field: "mech",
    variant: "twoMassSpring",
    caption: "ばね付き2物体の最接近・最離間では相対速度0（v₁=v₂=v_G）になる",
  },
  "ME-20": {
    field: "mech",
    variant: "conicalPendulum",
    caption: "円錐振り子は中心向き（水平）に運動方程式、鉛直に力のつり合いを立てる",
  },
  "ME-21": {
    field: "mech",
    variant: "verticalCircle",
    caption: "最高点での速さをエネルギー保存で出し、糸はT≥0・面はN≥0を課す",
  },
  "ME-22": {
    field: "mech",
    variant: "sphereLeave",
    caption: "角度θでのエネルギー保存と動径方向運動方程式を連立しN=0で離れる角度を求める",
  },
  "ME-23": {
    field: "mech",
    variant: "elevatorInertia",
    caption: "加速座標系では加速度と逆向きに慣性力−maを加えて力のつり合いに持ち込む",
  },
  "ME-26": {
    field: "mech",
    variant: "shmCircleProj",
    caption: "単振動は等速円運動の射影として位相角Δθ=ωΔtから所要時間を読む",
  },
  "ME-32": {
    field: "mech",
    variant: "ellipseOrbit",
    caption: "近日点・遠日点はrとvが直交するため、面積速度保存r₁v₁=r₂v₂とE保存を連立する",
  },

  // ===== 熱力学（8） =====
  "TH-01": {
    field: "thermo",
    variant: "kineticBox",
    caption: "1回衝突の力積2mvₓ×単位時間回数vₓ/2L×(N/L²)×等方性1/3で圧力を導く",
  },
  "TH-03": {
    field: "thermo",
    variant: "pvFourCurves",
    caption: "P-V図では断熱曲線（PV^γ一定）は等温曲線（PV一定）より急に下がる",
  },
  "TH-04": {
    field: "thermo",
    variant: "pvCycle",
    caption: "熱サイクルの正味仕事は閉曲線面積、熱効率の分母は吸熱過程のみ足す",
  },
  "TH-05": {
    field: "thermo",
    variant: "pistonBalance",
    caption: "ピストン静止中は大気圧P₀S・重力Mg・気体圧PSのつり合いから圧力を確定する",
  },
  "TH-06": {
    field: "thermo",
    variant: "springPistonPv",
    caption: "ばね付きピストンにおいて気体が外部にする仕事はP-V図の台形面積（P₀ΔV+½kΔx²）に一致する",
  },
  "TH-07": {
    field: "thermo",
    variant: "cockMixing",
    caption: "断熱容器のコック開閉ではQ=0・W=0より全内部エネルギーとモル数が保存する",
  },
  "TH-08": {
    field: "thermo",
    variant: "conductivePiston",
    caption: "熱を通す可動ピストンの平衡後はP_A=P_B・T_A=T_B・体積和一定・モル数保存",
  },
  "TH-10": {
    field: "thermo",
    variant: "pvLineMaxT",
    caption: "直線変化の最高温度は双曲線PV=constが直線に接する点（軸切片どうしの中点・定義域内のとき）で実現する",
  },

  // ===== 波動（12） =====
  "WA-01": {
    field: "wave",
    variant: "waveShift",
    caption: "y-x波形を進行方向に微小量ずらすと各媒質の次の変位方向（y-tの初動）が読める",
  },
  "WA-03": {
    field: "wave",
    variant: "fixedFreeReflect",
    caption: "仮想透過波を自由端はそのまま、固定端は上下反転（位相πずれ）して折り返す",
  },
  "WA-04": {
    field: "wave",
    variant: "pipeResonance",
    caption: "隣接共鳴位置の差ΔL=λ/2を使うと開口端補正Δxを先に消去できる",
  },
  "WA-06": {
    field: "wave",
    variant: "movingReflector",
    caption: "動く反射板は①観測者として受信f'、②音源として再放射f''の2段階で解く",
  },
  "WA-07": {
    field: "wave",
    variant: "obliqueDoppler",
    caption: "斜め方向のドップラー効果は音線方向の速度成分v_s cosθと風速V±wを使う",
  },
  "WA-08": {
    field: "wave",
    variant: "twoSourceInterf",
    caption: "2波源干渉は経路差条件に|r₁−r₂|<dを課して腹線・節線の本数を数える",
  },
  "WA-09": {
    field: "wave",
    variant: "snellCritical",
    caption: "屈折率の大→小の入射でのみ全反射が起こり、臨界角はsinθ_c=n₂/n₁で決まる",
  },
  "WA-10": {
    field: "wave",
    variant: "youngFilm",
    caption: "スリット前に厚さt・屈折率nの膜を挿入すると光学距離が(n−1)t伸び縞が膜側へ動く",
  },
  "WA-12": {
    field: "wave",
    variant: "thinFilmPhase",
    caption: "上下2境界面それぞれで「小→大」反射なら位相π（λ/2）ずれを数える",
  },
  "WA-13": {
    field: "wave",
    variant: "newtonRing",
    caption: "ニュートンリングは三平方r²+(R−d)²=R²から空気層厚さd≈r²/2Rを近似する",
  },
  "WA-14": {
    field: "wave",
    variant: "lensRay",
    caption: "平行光線とレンズ中心光線の作図とともに符号ルール（a, b, f）を固定する",
  },
  "WA-15": {
    field: "wave",
    variant: "obliqueThinFilm",
    caption: "斜め入射の薄膜干渉の光路差は入射角iではなく膜内の屈折角rで2nd cos r",
  },

  // ===== 電磁気（15） =====
  "EM-02": {
    field: "em",
    variant: "gaussSphere",
    caption: "対称性に合わせた閉曲面をとり、貫く電気力線数ES=4πkQ_内から電場を求める",
  },
  "EM-04": {
    field: "em",
    variant: "capVQ",
    caption: "電池接続中はV一定（½CV²）、スイッチ開放後は孤立でQ一定（Q²/2C）を確定する",
  },
  "EM-05": {
    field: "em",
    variant: "isolatedIsland",
    caption: "電源につながらない極板群（孤立島）の総電荷保存と未知電位Vₓを連立する",
  },
  "EM-06": {
    field: "em",
    variant: "dielectricSplit",
    caption: "誘電体の平行挿入は直列分割、垂直（面積）挿入は並列分割に組み直す",
  },
  "EM-09": {
    field: "em",
    variant: "potentialMethod",
    caption: "基準電位0Vを1か所に置き、未知節点Vₓでキルヒホッフ第1法則（電流収支）を立てる",
  },
  "EM-10": {
    field: "em",
    variant: "wheatstone",
    caption: "たすき掛け積R₁R₄=R₂R₃で平衡なら中央枝は等電位となり切断してよい",
  },
  "EM-11": {
    field: "em",
    variant: "loadLine",
    caption: "非線形抵抗のV-I特性曲線に負荷直線V=E−rIを引いて交点の(I, V)を読む",
  },
  "EM-15": {
    field: "em",
    variant: "lorentzCircle",
    caption: "ローレンツ力Fは常に速度vに垂直で仕事0、mv²/r=qvBで半径と周期が決まる",
  },
  "EM-16": {
    field: "em",
    variant: "magStripPass",
    caption: "入射速度に垂直な方向に円軌道中心Oを置き、境界との幾何（dとr）で通過判定する",
  },
  "EM-17": {
    field: "em",
    variant: "hallEffect",
    caption: "荷電粒子が偏り静電力qEとローレンツ力qvBがつり合うことでホール電圧が生じる",
  },
  "EM-19": {
    field: "em",
    variant: "railRod",
    caption: "導体棒は①誘導起電力V=vBl→②回路式→③電磁力IBl入りの運動方程式の3点セット",
  },
  "EM-21": {
    field: "em",
    variant: "capRailRod",
    caption: "コンデンサー付きレールはma=−IBlの時間積分mΔv=−BlΔqとv'Bl=q'/Cを連立する",
  },
  "EM-23": {
    field: "em",
    variant: "loopEnterExit",
    caption: "磁場を通過するコイルは磁束変化が生じる進入・退出とI=0の内部滞在を3区間分離",
  },
  "EM-25": {
    field: "em",
    variant: "rlcSeriesVec",
    caption: "RLC直列は共通電流Iを横軸基準に、V_L(+π/2)・V_C(−π/2)をベクトル合成する",
  },
  "EM-26": {
    field: "em",
    variant: "rlcParallelVec",
    caption: "RLC並列は共通電圧Vを横軸基準に、I_C(+π/2)・I_L(−π/2)をベクトル合成する",
  },

  // ===== 原子物理（5） =====
  "AT-01": {
    field: "atom",
    variant: "photoelectricGraph",
    caption: "K_max=hν−Wの傾きhは金属不変で、切片−Wと限界振動数ν₀が金属ごとに決まる",
  },
  "AT-02": {
    field: "atom",
    variant: "xraySpectrum",
    caption: "最短波長λ_minは加速電圧Vのみ、固有X線（K_α, K_β）は陽極金属のみで決まる",
  },
  "AT-03": {
    field: "atom",
    variant: "comptonScatter",
    caption: "コンプトン散乱は光子の運動量p=h/λとエネルギー保存を2次元で連立する",
  },
  "AT-05": {
    field: "atom",
    variant: "bohrOrbit",
    caption: "ボーアモデルはクーロン力＝向心力と定常波の量子条件2πr_n=n(h/mv_n)を連立する",
  },
  "AT-06": {
    field: "atom",
    variant: "energyLevels",
    caption: "エネルギー準位E_n∝−1/n²はn増大で間隔が狭まり、差ΔE=hc/λの光子が放出される",
  },
};

export function getDiagramForStrategy(problemId: string): PhysicsDiagramSpec | null {
  return DIAGRAM_MAP[problemId] ?? null;
}

export const DIAGRAM_STRATEGY_COUNT = Object.keys(DIAGRAM_MAP).length;

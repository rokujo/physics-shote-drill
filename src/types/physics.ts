export type Field = "mech" | "thermo" | "wave" | "em" | "atom";

export type Difficulty = "kyotsu" | "niji";

export interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  trapReason: string;
}

export interface ProblemVariant {
  variantId: string; // "v1" | "v2" | "v3"
  question: string;
  choices: [Choice, Choice, Choice, Choice];
  coreExplanation: string;
}

export interface Problem {
  id: string;
  field: Field;
  unit: string;
  difficulty: Difficulty;
  strategyTitle: string;
  question: string;
  choices: [Choice, Choice, Choice, Choice];
  coreExplanation: string;
  examTip: string;
}

export interface CatalogItem {
  id: string;
  field: Field;
  unit: string;
  theme: string;
  strategySummary: string;
  difficulty: Difficulty;
}

export interface ProgressEntry {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  bookmarked: boolean;
  lastVariantId?: string;
  updatedAt: number;
}

export type ProgressMap = Record<string, ProgressEntry>;

export interface FieldMeta {
  id: Field;
  label: string;
  shortLabel: string;
  description: string;
}

export const FIELD_LIST: FieldMeta[] = [
  {
    id: "mech",
    label: "力学",
    shortLabel: "力学",
    description: "運動方程式・エネルギー・運動量・円運動・単振動・万有引力",
  },
  {
    id: "thermo",
    label: "熱力学",
    shortLabel: "熱力学",
    description: "分子運動論・第一法則・P-Vサイクル・ピストン・気体混合",
  },
  {
    id: "wave",
    label: "波動",
    shortLabel: "波動",
    description: "波のグラフ・反射・気柱・ドップラー・干渉・薄膜・レンズ",
  },
  {
    id: "em",
    label: "電磁気",
    shortLabel: "電磁気",
    description: "静電場・コンデンサー・直流回路・磁場・電磁誘導・交流",
  },
  {
    id: "atom",
    label: "原子物理",
    shortLabel: "原子",
    description: "光電効果・X線・コンプトン・ボーアモデル・原子核",
  },
];

export const FIELD_MAP: Record<Field, FieldMeta> = FIELD_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<Field, FieldMeta>
);

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  kyotsu: "共通テスト",
  niji: "国公立二次",
};

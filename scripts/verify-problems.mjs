import fs from "node:fs";
import path from "node:path";
import katex from "katex";
import ts from "typescript";

const ROOT = process.cwd();

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: fullPath,
  });

  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", outputText);
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

const CONTROL_CHAR_REGEX = /[\x08\x0c\x09\x0b]/;

function checkControlChars(text, label, errors) {
  if (typeof text !== "string") return;
  if (CONTROL_CHAR_REGEX.test(text)) {
    const found = text.match(/[\x08\x0c\x09\x0b]/g).map((c) => `0x${c.charCodeAt(0).toString(16)}`);
    errors.push(`[ControlChar] ${label}: found ${found.join(",")} (missing String.raw?)`);
  }
}

function checkNoBold(text, label, errors) {
  if (typeof text !== "string") return;
  if (text.includes("**")) {
    errors.push(`[BoldSpoiler] ${label}: found "**" marker in "${text.slice(0, 60)}"`);
  }
}

function checkMathInText(text, label, errors) {
  if (typeof text !== "string") return 0;
  checkControlChars(text, label, errors);
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\])+\$)/g;
  let match;
  let count = 0;
  while ((match = regex.exec(text)) !== null) {
    count += 1;
    const token = match[0];
    const displayMode = token.startsWith("$$") && token.endsWith("$$");
    const expr = displayMode ? token.slice(2, -2).trim() : token.slice(1, -1).trim();
    try {
      katex.renderToString(expr, {
        displayMode,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      errors.push(`[KaTeX] ${label}: "${expr}" -> ${err.message}`);
    }
  }
  const stripped = text.replace(regex, "");
  if (stripped.includes("$")) {
    errors.push(`[Unmatched $] ${label}: "${stripped}"`);
  }
  return count;
}

const GIVEAWAY_REGEX =
  /(混同|忘れ|誤認|誤記|誤って|間違え|勘違い|思い込|決めつけ|勝手に|無視|省い|省き|無理やり|闇雲|放置|適当|勘で|直感で|てしまう|取り違え|決め打ち|飛ばして|見ずに|考えず|気にせず|確認せず|確かめず|調べず|書かずに|逆にして|符号を落|見落と|根拠なし|使わず|だけで済ませ|瞬殺|一択|圧倒的|見抜き|見抜い|即適用|即答)/;

const SHOTE_QUESTION_REGEX = /(初手|最初の一手|方針|立式|回路式)/;

function checkShoteQuestion(question, label, errors) {
  if (typeof question !== "string" || !SHOTE_QUESTION_REGEX.test(question)) {
    errors.push(`[NotShoteQ] ${label}: question does not ask for first step / formulation`);
  }
}

function checkChoices(choices, label, errors) {
  let count = 0;
  if (!Array.isArray(choices) || choices.length !== 4) {
    errors.push(`[Choices] ${label} must have exactly 4 choices`);
    return count;
  }
  const correctCount = choices.filter((c) => c.isCorrect).length;
  if (correctCount !== 1) {
    errors.push(`[Choices] ${label} must have exactly 1 correct choice, got ${correctCount}`);
  }
  const choiceIds = new Set();
  let totalLen = 0;
  for (const c of choices) {
    if (choiceIds.has(c.id)) errors.push(`[Choices] ${label} duplicate choice id ${c.id}`);
    choiceIds.add(c.id);
    if (GIVEAWAY_REGEX.test(c.text)) {
      const m = c.text.match(GIVEAWAY_REGEX);
      errors.push(`[Giveaway] ${label}.choice.${c.id}: matched "${m[0]}" in "${c.text}"`);
    }
    if (typeof c.text === "string") {
      totalLen += c.text.length;
      if (c.text.includes("$$")) {
        errors.push(`[BlockMathInChoice] ${label}.choice.${c.id}: contains "$$" display math`);
      }
    }
    if (typeof c.trapReason !== "string" || c.trapReason.trim().length === 0) {
      errors.push(`[EmptyReason] ${label}.choice.${c.id}.trapReason is empty`);
    }
    checkNoBold(c.text, `${label}.choice.${c.id}.text`, errors);
    count += checkMathInText(c.text, `${label}.choice.${c.id}.text`, errors);
    count += checkMathInText(c.trapReason, `${label}.choice.${c.id}.trapReason`, errors);
  }
  if (totalLen / 4 < 22) {
    errors.push(`[ShortChoices] ${label}: avg choice length ${(totalLen / 4).toFixed(1)} < 22 chars (looks like final-answer format)`);
  }
  return count;
}

const errors = [];
let totalTexExpressions = 0;

// 1. カタログ検証（100定石）
const { CATALOG_ITEMS } = loadTsModule("src/data/catalog.ts");
const catalogIds = new Set();
const catalogMap = new Map();
for (const item of CATALOG_ITEMS) {
  if (catalogIds.has(item.id)) errors.push(`[Catalog] Duplicate ID: ${item.id}`);
  catalogIds.add(item.id);
  catalogMap.set(item.id, item);
  totalTexExpressions += checkMathInText(item.theme, `catalog:${item.id}.theme`, errors);
  totalTexExpressions += checkMathInText(item.strategySummary, `catalog:${item.id}.strategySummary`, errors);
}
if (CATALOG_ITEMS.length !== 100) {
  errors.push(`[Catalog] Expected 100 items, got ${CATALOG_ITEMS.length}`);
}

// 2. 問題本体検証（100問）
const problemFiles = [
  ["src/data/problems/mechA.ts", "MECH_A_PROBLEMS"],
  ["src/data/problems/mechB.ts", "MECH_B_PROBLEMS"],
  ["src/data/problems/thermo.ts", "THERMO_PROBLEMS"],
  ["src/data/problems/wave.ts", "WAVE_PROBLEMS"],
  ["src/data/problems/emA.ts", "EM_A_PROBLEMS"],
  ["src/data/problems/emB.ts", "EM_B_PROBLEMS"],
  ["src/data/problems/atom.ts", "ATOM_PROBLEMS"],
];

const allProblems = [];
const seenIds = new Set();
const byField = {};

for (const [file, exportName] of problemFiles) {
  const mod = loadTsModule(file);
  const list = mod[exportName];
  if (!Array.isArray(list)) {
    errors.push(`[Problems] Missing export ${exportName} in ${file}`);
    continue;
  }
  allProblems.push(...list);
}

if (allProblems.length !== 100) {
  errors.push(`[Problems] Expected 100 strategies, got ${allProblems.length}`);
}

const EXPECTED_FIELD_COUNTS = { mech: 34, thermo: 14, wave: 16, em: 28, atom: 8 };

for (const p of allProblems) {
  if (seenIds.has(p.id)) errors.push(`[Problems] Duplicate ID: ${p.id}`);
  seenIds.add(p.id);
  const cat = catalogMap.get(p.id);
  if (!cat) {
    errors.push(`[Problems] ID ${p.id} not found in catalog.ts`);
  } else {
    if (cat.field !== p.field) errors.push(`[CatalogMatch] ${p.id} field mismatch: ${p.field} vs ${cat.field}`);
    if (cat.unit !== p.unit) errors.push(`[CatalogMatch] ${p.id} unit mismatch: ${p.unit} vs ${cat.unit}`);
    if (cat.difficulty !== p.difficulty) errors.push(`[CatalogMatch] ${p.id} difficulty mismatch: ${p.difficulty} vs ${cat.difficulty}`);
  }
  checkNoBold(p.question, `${p.id}.v1.question`, errors);
  checkShoteQuestion(p.question, `${p.id}.v1`, errors);
  totalTexExpressions += checkChoices(p.choices, `${p.id}.v1`, errors);
  totalTexExpressions += checkMathInText(p.strategyTitle, `${p.id}.strategyTitle`, errors);
  totalTexExpressions += checkMathInText(p.question, `${p.id}.v1.question`, errors);
  totalTexExpressions += checkMathInText(p.coreExplanation, `${p.id}.v1.coreExplanation`, errors);
  totalTexExpressions += checkMathInText(p.examTip, `${p.id}.examTip`, errors);
  byField[p.field] = (byField[p.field] || 0) + 1;
}

for (const [f, expected] of Object.entries(EXPECTED_FIELD_COUNTS)) {
  if ((byField[f] || 0) !== expected) {
    errors.push(`[FieldCount] ${f}: expected ${expected}, got ${byField[f] || 0}`);
  }
}

// 3. 追加バリエーション検証（100問 × 2 = 200パターン、合計300パターン）
const variantFiles = [
  ["src/data/variants/mechAVariants.ts", "MECH_A_VARIANTS"],
  ["src/data/variants/mechBVariants.ts", "MECH_B_VARIANTS"],
  ["src/data/variants/thermoVariants.ts", "THERMO_VARIANTS"],
  ["src/data/variants/waveVariants.ts", "WAVE_VARIANTS"],
  ["src/data/variants/emAVariants.ts", "EM_A_VARIANTS"],
  ["src/data/variants/emBVariants.ts", "EM_B_VARIANTS"],
  ["src/data/variants/atomVariants.ts", "ATOM_VARIANTS"],
];

const extraVariants = {};
for (const [file, exportName] of variantFiles) {
  const mod = loadTsModule(file);
  const map = mod[exportName];
  if (!map || typeof map !== "object") {
    errors.push(`[Variants] Missing export ${exportName} in ${file}`);
    continue;
  }
  for (const [id, arr] of Object.entries(map)) {
    if (extraVariants[id]) errors.push(`[Variants] Duplicate variant map for ${id}`);
    extraVariants[id] = arr;
  }
}

let totalPatterns = 0;
for (const p of allProblems) {
  totalPatterns += 1; // v1
  const extras = extraVariants[p.id];
  if (!Array.isArray(extras) || extras.length !== 2) {
    errors.push(`[Variants] ${p.id} must have exactly 2 extra variants (v2, v3)`);
    continue;
  }
  const seenVarIds = new Set(["v1"]);
  for (const v of extras) {
    if (seenVarIds.has(v.variantId)) {
      errors.push(`[Variants] ${p.id} duplicate variantId ${v.variantId}`);
    }
    seenVarIds.add(v.variantId);
    totalPatterns += 1;
    checkNoBold(v.question, `${p.id}.${v.variantId}.question`, errors);
    checkShoteQuestion(v.question, `${p.id}.${v.variantId}`, errors);
    totalTexExpressions += checkChoices(v.choices, `${p.id}.${v.variantId}`, errors);
    totalTexExpressions += checkMathInText(v.question, `${p.id}.${v.variantId}.question`, errors);
    totalTexExpressions += checkMathInText(v.coreExplanation, `${p.id}.${v.variantId}.coreExplanation`, errors);
  }
}

for (const id of Object.keys(extraVariants)) {
  if (!seenIds.has(id)) {
    errors.push(`[Variants] Orphan variant entry for unknown problem ID: ${id}`);
  }
}

// 4. SVG図マッピング検証
const { DIAGRAM_MAP, DIAGRAM_STRATEGY_COUNT } = loadTsModule("src/data/diagrams.ts");
const mechDiagSrc = fs.readFileSync(path.join(ROOT, "src/components/diagrams/MechDiagrams.tsx"), "utf8");
const twDiagSrc = fs.readFileSync(path.join(ROOT, "src/components/diagrams/ThermoWaveDiagrams.tsx"), "utf8");
const eaDiagSrc = fs.readFileSync(path.join(ROOT, "src/components/diagrams/EmAtomDiagrams.tsx"), "utf8");

if (!DIAGRAM_MAP || typeof DIAGRAM_MAP !== "object") {
  errors.push("[Diagrams] Missing DIAGRAM_MAP export in src/data/diagrams.ts");
} else {
  for (const [id, spec] of Object.entries(DIAGRAM_MAP)) {
    if (!seenIds.has(id)) {
      errors.push(`[Diagrams] Unknown problem ID in diagrams.ts: ${id}`);
    }
    const targetSrc =
      spec.field === "mech"
        ? mechDiagSrc
        : spec.field === "thermo" || spec.field === "wave"
        ? twDiagSrc
        : eaDiagSrc;
    if (!targetSrc.includes(`"${spec.variant}"`)) {
      errors.push(`[Diagrams] Variant "${spec.variant}" (${id}, field=${spec.field}) not found in corresponding diagram component`);
    }
  }
}

// 5. 問題図（解答前・ネタバレなしSVG）マッピング検証
const qDiagFiles = [
  ["src/components/question-diagrams/MechQDiagramsA.tsx", "MECH_A_Q_MAP"],
  ["src/components/question-diagrams/MechQDiagramsB.tsx", "MECH_B_Q_MAP"],
  ["src/components/question-diagrams/ThermoWaveQDiagrams.tsx", "THERMO_WAVE_Q_MAP"],
  ["src/components/question-diagrams/EmAtomQDiagrams.tsx", "EM_ATOM_Q_MAP"],
];
let qDiagCount = 0;
const coveredPatterns = new Set();
for (const [relFile, exportName] of qDiagFiles) {
  const fullPath = path.join(ROOT, relFile);
  if (!fs.existsSync(fullPath)) {
    errors.push(`[QDiagrams] Missing file ${relFile}`);
    continue;
  }
  const src = fs.readFileSync(fullPath, "utf8");
  const modMatch = src.match(new RegExp(`export const ${exportName}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};`));
  if (!modMatch) {
    errors.push(`[QDiagrams] Missing export ${exportName} in ${relFile}`);
    continue;
  }
  const entryRegex = /"([A-Z]{2}-\d{2}(?:\.v[123])?)":\s*\{\s*group:\s*"([^"]+)",\s*variant:\s*"([^"]+)"/g;
  let m;
  while ((m = entryRegex.exec(modMatch[1])) !== null) {
    qDiagCount += 1;
    const [, key, , variant] = m;
    const [pid, vid] = key.split(".");
    if (!seenIds.has(pid)) {
      errors.push(`[QDiagrams] Unknown problem ID in ${relFile}: ${key}`);
    }
    if (!src.includes(`case "${variant}":`)) {
      errors.push(`[QDiagrams] Missing case "${variant}": in ${relFile} for ${key}`);
    }
    if (vid) {
      coveredPatterns.add(`${pid}.${vid}`);
    } else {
      coveredPatterns.add(`${pid}.v1`);
      coveredPatterns.add(`${pid}.v2`);
      coveredPatterns.add(`${pid}.v3`);
    }
  }
}

console.log(`Catalog items:          ${CATALOG_ITEMS.length}`);
console.log(`Implemented strategies: ${allProblems.length} (expected 100)`);
console.log(`Total patterns:         ${totalPatterns} (expected 300)`);
console.log(`By field:               ${JSON.stringify(byField)}`);
console.log(`SVG diagrams (answer):  ${DIAGRAM_STRATEGY_COUNT ?? 0}`);
console.log(`SVG diagrams (Q):       ${qDiagCount} (${coveredPatterns.size}/300 patterns covered)`);
console.log(`KaTeX checks:           ${totalTexExpressions} expressions parsed`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

console.log("\nALL CHECKS PASSED.");

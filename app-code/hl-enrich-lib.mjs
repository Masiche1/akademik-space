import fs from "node:fs";
import path from "node:path";

export const COURSE_BASE = path.resolve("src/content/courses");

const FIGURE_NAMES = new Set([
  "graphFigure", "curveGraph", "vectorFigure", "forceDiagram", "freeBodyFigure",
  "vectorArrowFigure", "transverseWaveFigure", "longitudinalWaveFigure",
  "mirrorFigure", "refractionFigure", "convexLensFigure", "concaveLensFigure",
  "eyeFigure", "emSpectrumFigure", "pendulumFigure", "leverFigure",
  "inclinedPlaneFigure", "springFigure", "buoyancyFigure", "fluidPressureFigure",
  "seriesCircuit", "parallelCircuit", "ivGraph", "electromagnetFigure",
  "transformerFigure", "barMagnetFigure", "motorEffectFigure", "generatorFigure",
  "thermometerFigure", "diffractionFigure", "echoFigure", "prismDispersionFigure",
  "labeledFigure", "geo", "acctTable", "compareTables", "processFigure",
  "gasLawGraph", "gasPressureFigure", "heatTransferFigure", "conductionFigure",
  "convectionFigure", "radiationFigure", "expansionFigure", "coolingCurveFigure",
  "statesFigure", "emSpectrumFigure", "solarSystemFigure", "galaxyFigure",
  "hrDiagram", "decayFigure", "halfLifeGraph", "bindingEnergyFigure",
  "nuclearProcessFigure", "stabilityFigure", "hydraulicFigure", "starFigure",
  "tirPrismFigure", "diffusionFigure",
]);

export function figureNames(expr) {
  const names = new Set();
  for (const m of expr.matchAll(/\b([A-Za-z][A-Za-z0-9]*)\s*\(/g)) names.add(m[1]);
  return [...names];
}

export function ensureImport(src, names) {
  const wanted = [...new Set(names)].filter((n) => FIGURE_NAMES.has(n)).sort();
  if (wanted.length === 0) return src;
  const importLine = `import { ${wanted.join(", ")} } from "../figures.ts";\n`;
  if (src.includes('from "../figures.ts"')) {
    const re = /import \{([^}]*)\} from "\.\.\/figures\.ts";/;
    return src.replace(re, (m, list) => {
      const cur = list.split(",").map((s) => s.trim()).filter(Boolean);
      const all = [...new Set([...cur, ...wanted])].sort();
      return `import { ${all.join(", ")} } from "../figures.ts";`;
    });
  }
  return src.replace(/(import type \{ Lesson \} from "[^"]+";\n)/, `$1${importLine}`);
}

export function addSectionFigures(src, exprs) {
  let i = 0;
  const out = src.replace(/^( {12}heading: "[^"]+",)\n( {12})body:/gm, (m, h, ind) => {
    const expr = exprs[i++];
    if (!expr) throw new Error(`extra section at ${i}`);
    return `${h}\n${ind}figure: ${expr},\n${ind}body:`;
  });
  if (i !== exprs.length) throw new Error(`expected ${exprs.length} sections, inserted ${i}`);
  return out;
}

export function addWorkedFigures(src, exprs) {
  let i = 0;
  const out = src.replace(/^( {8}workedExample: \{\n)( {10})(problem:)/gm, (m, a, ind, p) => {
    const expr = exprs[i++];
    if (!expr) throw new Error(`extra worked example at ${i}`);
    return `${a}${ind}figure: ${expr},\n${ind}${p}`;
  });
  if (i !== exprs.length) throw new Error(`expected ${exprs.length} worked examples, inserted ${i}`);
  return out;
}

export function addQuestionFigure(src, id, expr) {
  const idIdx = src.indexOf(`id: "${id}"`);
  if (idIdx < 0) throw new Error(`missing question ${id}`);
  const stemIdx = src.indexOf('stem: "', idIdx);
  if (stemIdx < 0) throw new Error(`missing stem for ${id}`);
  const eol = src.indexOf("\n", stemIdx);
  if (eol < 0) throw new Error(`missing eol for ${id}`);
  const before = src.slice(0, eol + 1);
  const after = src.slice(eol + 1);
  if (after.startsWith("          figure:")) throw new Error(`figure already present for ${id}`);
  return before + `          figure: ${expr},\n` + after;
}

export function addNewQuestion(src, newQ) {
  const marker = "\n      ],\n    },\n  ],\n};";
  const idx = src.lastIndexOf(marker);
  if (idx < 0) throw new Error("tail marker not found");
  return src.slice(0, idx) + "\n" + newQ + src.slice(idx);
}

export function applyFile(rel, data) {
  const file = path.join(COURSE_BASE, rel);
  let src = fs.readFileSync(file, "utf8");
  if (src.includes('from "../figures.ts"')) {
    console.log(`skip already updated ${rel}`);
    return;
  }
  const allExprs = [
    ...data.sections,
    ...data.worked,
    ...Object.values(data.q),
    data.newQ,
  ];
  const names = allExprs.flatMap(figureNames);
  src = ensureImport(src, names);
  src = addSectionFigures(src, data.sections);
  src = addWorkedFigures(src, data.worked);
  for (const [id, expr] of Object.entries(data.q)) src = addQuestionFigure(src, id, expr);
  src = addNewQuestion(src, data.newQ);
  fs.writeFileSync(file, src);
  console.log(`updated ${rel}`);
}

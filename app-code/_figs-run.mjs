// Temporary runner: injects figures + figure-based questions into the
// cie-igcse-additional-maths and cie-o-level-additional-maths lesson files.
// Data lives in _figs-d*.mjs modules. Delete _figs-* files after use.
import fs from "node:fs";
import path from "node:path";
import { emit, questionLines } from "./_figs-emit.mjs";
import d1 from "./_figs-d1.mjs";
import d2 from "./_figs-d2.mjs";
import d3 from "./_figs-d3.mjs";
import d4 from "./_figs-d4.mjs";
import d5 from "./_figs-d5.mjs";
import d6 from "./_figs-d6.mjs";

const DATA = process.argv.includes("--d6") ? d6 : { ...d1, ...d2, ...d3, ...d4, ...d5 };
const COURSES = ["cie-igcse-additional-maths", "cie-o-level-additional-maths"];
const ROOT = path.resolve("src/content/courses");
const DRY = process.argv.includes("--dry");

// ---- brace matching that skips double-quoted strings ----
function matchBrace(text, openIdx) {
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

// Build the insertion for adding `figure:` to the object whose `{` is at openBrace.
// Returns {pos, ins} — a pure insertion — or null.
function figureInsertion(text, openBrace, fig, propIndHint, eol) {
  const closeBrace = matchBrace(text, openBrace);
  if (closeBrace < 0) return null;
  const between = text.slice(openBrace + 1, closeBrace);
  const singleLine = !between.includes("\n") && !between.includes("\r");
  if (singleLine) {
    // insert ", figure: {...} " before the closing brace
    const ins = ", figure: " + emit(fig, propIndHint).replace(/\n/g, eol) + " ";
    return { pos: closeBrace, ins };
  }
  // multiline: find last non-whitespace char before closeBrace
  let j = closeBrace - 1;
  while (j > openBrace && /\s/.test(text[j])) j--;
  const needComma = text[j] !== "," && text[j] !== "{";
  // indent for the new property = indent of closeBrace's line + 2
  const lineStart = text.lastIndexOf("\n", closeBrace - 1) + 1;
  const closeIndent = (text.slice(lineStart, closeBrace).match(/^ */) || [""])[0].length;
  const propInd = closeIndent + 2;
  const ins =
    (needComma ? "," : "") +
    eol +
    " ".repeat(propInd) +
    "figure: " +
    emit(fig, propInd).replace(/\n/g, eol) +
    ",";
  return { pos: j + 1, ins };
}

function conceptSlices(text) {
  const slices = [];
  const startRe = /^ {4}\{\r?\n {6}id: "([^"]+)",/gm;
  let m;
  const starts = [];
  while ((m = startRe.exec(text))) starts.push({ idx: m.index, id: m[1] });
  for (let i = 0; i < starts.length; i++) {
    const end = i + 1 < starts.length ? starts[i + 1].idx : text.length;
    const slice = text.slice(starts[i].idx, end);
    if (slice.includes("lesson: {")) {
      slices.push({ id: starts[i].id, start: starts[i].idx, end });
    }
  }
  return slices;
}

function processFile(filePath, cfg) {
  const text = fs.readFileSync(filePath, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const warnings = [];
  const inserts = []; // {pos, ins}

  const slices = conceptSlices(text);
  const findConcept = (key) => {
    const hit = slices.filter((s) => s.id === key || s.id.endsWith("-" + key));
    if (hit.length !== 1) {
      warnings.push(`concept '${key}': ${hit.length} matches (${hit.map((h) => h.id).join(", ")})`);
      return null;
    }
    return hit[0];
  };

  // ---- section figures ----
  for (const s of cfg.sections ?? []) {
    const c = findConcept(s.concept);
    if (!c) continue;
    const sliceText = text.slice(c.start, c.end);
    const needle = "heading: " + JSON.stringify(s.heading);
    const hIdx = sliceText.indexOf(needle);
    if (hIdx < 0) {
      warnings.push(`section heading not found: ${s.concept} / ${JSON.stringify(s.heading)}`);
      continue;
    }
    const openIdx = sliceText.lastIndexOf("{", hIdx);
    const between = sliceText.slice(openIdx + 1, hIdx);
    if (openIdx < 0 || !/^\s*$/.test(between)) {
      warnings.push(`brace mismatch for section ${s.heading}`);
      continue;
    }
    // prop indent hint: indent of the line containing `{` + 2
    const ls = sliceText.lastIndexOf("\n", openIdx) + 1;
    const baseInd = (sliceText.slice(ls, openIdx).match(/^ */) || [""])[0].length;
    const ins = figureInsertion(text, c.start + openIdx, s.fig, baseInd + 2, eol);
    if (!ins) warnings.push(`figure insert failed for section ${s.heading}`);
    else inserts.push(ins);
  }

  // ---- worked-example figures ----
  for (const [key, fig] of Object.entries(cfg.we ?? {})) {
    const c = findConcept(key);
    if (!c) continue;
    const sliceText = text.slice(c.start, c.end);
    const wIdx = sliceText.indexOf("workedExample: {");
    if (wIdx < 0) {
      warnings.push(`workedExample not found: ${key}`);
      continue;
    }
    const openIdx = sliceText.indexOf("{", wIdx);
    const ins = figureInsertion(text, c.start + openIdx, fig, 10, eol);
    if (!ins) warnings.push(`figure insert failed for workedExample ${key}`);
    else inserts.push(ins);
  }

  // ---- new questions ----
  for (const [key, qs] of Object.entries(cfg.questions ?? {})) {
    const c = findConcept(key);
    if (!c) continue;
    const sliceText = text.slice(c.start, c.end);
    // existing question id prefix + max number within this concept
    const qRe = /id: "([^"]*-q)(\d+)"/g;
    let qm;
    const prefixes = new Set();
    let maxN = 0;
    while ((qm = qRe.exec(sliceText))) {
      prefixes.add(qm[1]);
      maxN = Math.max(maxN, parseInt(qm[2], 10));
    }
    if (prefixes.size !== 1) {
      warnings.push(`question prefixes in ${key}: ${[...prefixes].join(" | ")}`);
      continue;
    }
    const prefix = [...prefixes][0];
    const qIdx = sliceText.indexOf("questions: [");
    if (qIdx < 0) {
      warnings.push(`questions array not found: ${key}`);
      continue;
    }
    const pos = c.start + qIdx + "questions: [".length;
    const blocks = qs.map((q, i) =>
      questionLines(q, prefix + String(maxN + i + 1), 8).join(eol),
    );
    inserts.push({ pos, ins: eol + blocks.join(eol) });
  }

  if (warnings.length) return { changed: false, warnings };
  if (!inserts.length) return { changed: false, warnings: ["no inserts"] };

  // apply insertions from last position to first
  inserts.sort((a, b) => b.pos - a.pos);
  let out = text;
  for (const ins of inserts) {
    out = out.slice(0, ins.pos) + ins.ins + out.slice(ins.pos);
  }
  if (!DRY) fs.writeFileSync(filePath, out);
  return { changed: true, warnings, inserts: inserts.length };
}

let totalChanged = 0;
const allWarnings = [];
for (const course of COURSES) {
  for (const [lessonKey, cfg] of Object.entries(DATA)) {
    const unit = lessonKey.split("-")[1];
    const rel = path.join(ROOT, course, `unit-${unit}`, `${lessonKey}.ts`);
    if (!fs.existsSync(rel)) {
      allWarnings.push(`MISSING FILE ${rel}`);
      continue;
    }
    const res = processFile(rel, cfg);
    if (res.changed) totalChanged++;
    for (const w of res.warnings) allWarnings.push(`${course}/${lessonKey}: ${w}`);
    if (res.changed) console.log(`OK ${course}/${lessonKey} (${res.inserts} inserts)`);
  }
}
console.log(`\n${DRY ? "DRY RUN " : ""}files changed: ${totalChanged}`);
if (allWarnings.length) {
  console.log("WARNINGS:");
  for (const w of allWarnings) console.log("  " + w);
}

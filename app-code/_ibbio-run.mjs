// Injects figures + one figure-question into IB Bio HL lesson files.
// Data modules: _ibbio-d-hl1.mjs, _ibbio-d-hl2.mjs (default exports).
import fs from "node:fs";
import path from "node:path";
import { emit } from "./_figs-emit.mjs";
import hl1a from "./_ibbio-d-hl1.mjs";
import hl1b from "./_ibbio-d-hl1b.mjs";
import hl1c from "./_ibbio-d-hl1c.mjs";
import hl2a from "./_ibbio-d-hl2a.mjs";
import hl2b from "./_ibbio-d-hl2b.mjs";
import hl2c from "./_ibbio-d-hl2c.mjs";

const hl1 = Object.assign({}, hl1a, hl1b, hl1c);
const hl2 = Object.assign({}, hl2a, hl2b, hl2c);
const DATA = { "ib-bio-hl-1": hl1, "ib-bio-hl-2": hl2 };
const ROOT = path.resolve("src/content/courses");
const DRY = process.argv.includes("--dry");

function matchPair(text, openIdx, open, close) {
  let depth = 0, inStr = false, esc = false;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === open) depth++;
    else if (ch === close) { depth--; if (depth === 0) return i; }
  }
  return -1;
}
const matchBrace = (t, i) => matchPair(t, i, "{", "}");
const matchBracket = (t, i) => matchPair(t, i, "[", "]");

// emit a figure spec: raw object OR {call, args}
function emitFig(spec, ind) {
  if (spec && spec.call) {
    const args = spec.args.map((a) =>
      typeof a === "string" ? JSON.stringify(a) : emit(a, ind + 2),
    );
    return spec.call + "(" + args.join(", ") + ")";
  }
  return emit(spec, ind);
}

// Insert `figure: <spec>` as the LAST property of the object whose `{` is at openBrace.
// Returns {pos, ins} insertion or null.
function figInsert(text, openBrace, spec, eol) {
  const closeBrace = matchBrace(text, openBrace);
  if (closeBrace < 0) return null;
  const between = text.slice(openBrace + 1, closeBrace);
  if (!between.includes("\n")) {
    const ins = ", figure: " + emitFig(spec, 0).replace(/\n/g, eol) + " ";
    return { pos: closeBrace, ins };
  }
  let j = closeBrace - 1;
  while (j > openBrace && /\s/.test(text[j])) j--;
  const needComma = text[j] !== "," && text[j] !== "{";
  const lineStart = text.lastIndexOf("\n", closeBrace - 1) + 1;
  const closeIndent = (text.slice(lineStart, closeBrace).match(/^ */) || [""])[0].length;
  const propInd = closeIndent + 2;
  const ins =
    (needComma ? "," : "") +
    eol +
    " ".repeat(propInd) +
    "figure: " +
    emitFig(spec, propInd).replace(/\n/g, eol) +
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
    if (slice.includes("lesson: {")) slices.push({ id: starts[i].id, start: starts[i].idx, end });
  }
  return slices;
}

// find question object slices within a concept slice text
function questionObjs(sliceText) {
  const qre = /\n {8}\{/g;
  let m;
  const starts = [];
  while ((m = qre.exec(sliceText))) starts.push(m.index + 1);
  const out = [];
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i];
    const e = i + 1 < starts.length ? starts[i + 1] : sliceText.length;
    out.push({ start: s, end: e, text: sliceText.slice(s, e) });
  }
  return out;
}

function processFile(filePath, cfg) {
  const text = fs.readFileSync(filePath, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const warnings = [];
  const inserts = [];
  const usedCalls = new Set();
  const collectCalls = (spec) => {
    if (spec && spec.call) usedCalls.add(spec.call);
  };

  const slices = conceptSlices(text);
  const lastConcept = slices[slices.length - 1];

  for (const c of slices) {
    const cd = cfg[c.id];
    if (!cd) continue;
    const sliceText = text.slice(c.start, c.end);

    // ---- sections ----
    for (const [heading, spec] of Object.entries(cd.sections || {})) {
      collectCalls(spec);
      const needle = "heading: " + JSON.stringify(heading);
      const hIdx = sliceText.indexOf(needle);
      if (hIdx < 0) { warnings.push(`${c.id}: heading not found ${heading}`); continue; }
      const openIdx = sliceText.lastIndexOf("{", hIdx);
      const between = sliceText.slice(openIdx + 1, hIdx);
      if (openIdx < 0 || !/^\s*$/.test(between)) { warnings.push(`${c.id}: brace mismatch section ${heading}`); continue; }
      const ins = figInsert(text, c.start + openIdx, spec, eol);
      if (!ins) warnings.push(`${c.id}: fig insert failed section ${heading}`);
      else inserts.push(ins);
    }

    // ---- workedExample ----
    if (cd.we) {
      collectCalls(cd.we);
      const wIdx = sliceText.indexOf("workedExample: {");
      if (wIdx < 0) warnings.push(`${c.id}: no workedExample`);
      else {
        const openIdx = sliceText.indexOf("{", wIdx);
        const ins = figInsert(text, c.start + openIdx, cd.we, eol);
        if (!ins) warnings.push(`${c.id}: fig insert failed workedExample`);
        else inserts.push(ins);
      }
    }

    // ---- questions ----
    const qobjs = questionObjs(sliceText);
    for (const q of qobjs) {
      const idm = q.text.match(/id: "([^"]+)"/);
      if (!idm) continue;
      const qid = idm[1];
      const suffix = qid.match(/-(q\d+)$/)?.[1];
      const isNumeric = /response: \{\s*\r?\n?\s*type: "numeric"/.test(q.text) ||
        /type: "numeric"/.test(q.text);
      let spec = null;
      if (cd.qfig && suffix && cd.qfig[suffix]) spec = cd.qfig[suffix];
      else if (cd.numFig && isNumeric) spec = cd.numFig;
      if (!spec) continue;
      collectCalls(spec);
      // question object `{` is at q.start (the char at q.start is '{')
      const ins = figInsert(text, c.start + q.start, spec, eol);
      if (!ins) warnings.push(`${c.id}: fig insert failed question ${qid}`);
      else inserts.push(ins);
    }

    // ---- new figure question (LAST concept only) ----
    if (cd.newq && c === lastConcept) {
      const qIdx = sliceText.indexOf("questions: [");
      if (qIdx < 0) { warnings.push(`${c.id}: no questions array for newq`); }
      else {
        const bOpen = qIdx + "questions: [".length - 1;
        const bClose = matchBracket(sliceText, bOpen);
        if (bClose < 0) warnings.push(`${c.id}: questions bracket match failed`);
        else {
          // find max q number for id convention
          const qre = /id: "([^"]*-q)(\d+)"/g;
          let qm, maxN = 0; const prefixes = new Set();
          while ((qm = qre.exec(sliceText))) { prefixes.add(qm[1]); maxN = Math.max(maxN, +qm[2]); }
          if (prefixes.size !== 1) warnings.push(`${c.id}: question prefixes ${[...prefixes].join("|")}`);
          else {
            const prefix = [...prefixes][0];
            const nq = cd.newq;
            collectCalls(nq.figure);
            const lines = [];
            const ind = "        ";
            const p2 = ind + "  ", p3 = ind + "    ", p4 = ind + "      ", p5 = ind + "        ", p6 = ind + "          ";
            lines.push(ind + "{");
            lines.push(p2 + `id: ${JSON.stringify(prefix + String(maxN + 1))}, difficulty: ${JSON.stringify(nq.difficulty)}, paper: ${JSON.stringify(nq.paper)},`);
            lines.push(p2 + `totalMarks: ${nq.totalMarks},`);
            lines.push(p2 + "stem: " + JSON.stringify(nq.stem) + ",");
            if (nq.figure) lines.push(p2 + "figure: " + emitFig(nq.figure, 12).replace(/\n/g, eol) + ",");
            // response
            const r = nq.response;
            if (r.type === "open") lines.push(p2 + 'response: { type: "open" },');
            else if (r.type === "mcq") {
              lines.push(p2 + 'response: { type: "mcq", choices: [');
              for (const ch of r.choices) lines.push(p3 + `{ id: ${JSON.stringify(ch.id)}, text: ${JSON.stringify(ch.text)} },`);
              lines.push(p3 + `], correctChoiceId: ${JSON.stringify(r.correctChoiceId)} },`);
            } else if (r.type === "numeric") {
              const parts = r.parts.map((pp) => {
                let s = `{ label: ${JSON.stringify(pp.label)}, answer: ${pp.answer}`;
                if (pp.unit !== undefined) s += `, unit: ${JSON.stringify(pp.unit)}`;
                if (pp.tolerance !== undefined) s += `, tolerance: ${pp.tolerance}`;
                return s + " }";
              }).join(", ");
              lines.push(p2 + `response: { type: "numeric", parts: [${parts}]${r.unordered ? ", unordered: true" : ""} },`);
            }
            // markscheme
            const ms = nq.markscheme;
            lines.push(p2 + "markscheme: {");
            lines.push(p3 + "principles: [");
            for (const pr of ms.principles) lines.push(p4 + `{ kind: ${JSON.stringify(pr.kind)}, name: ${JSON.stringify(pr.name)}, statement: ${JSON.stringify(pr.statement)} },`);
            lines.push(p3 + "],");
            lines.push(p3 + "steps: [");
            for (const st of ms.steps) {
              let s = p4 + `{ reasoning: ${JSON.stringify(st.reasoning)}`;
              if (st.working !== undefined) s += `, working: ${JSON.stringify(st.working)}`;
              if (st.part !== undefined) s += `, part: ${JSON.stringify(st.part)}`;
              s += `, marks: ${st.marks}, markCode: ${JSON.stringify(st.markCode)} },`;
              lines.push(s);
            }
            lines.push(p3 + "],");
            lines.push(p3 + `finalAnswer: ${JSON.stringify(ms.finalAnswer)},`);
            if (ms.commonErrors && ms.commonErrors.length)
              lines.push(p3 + "commonErrors: [" + ms.commonErrors.map((x) => JSON.stringify(x)).join(", ") + "],");
            lines.push(p2 + "},");
            lines.push(ind + "},");
            // insert before the closing bracket; keep the indent of `]` line
            const closeLineStart = text.lastIndexOf("\n", c.start + bClose - 1) + 1;
            const closeIndentStr = text.slice(closeLineStart, c.start + bClose).match(/^ */)[0];
            inserts.push({ pos: c.start + bClose, ins: lines.join(eol) + eol + closeIndentStr });
          }
        }
      }
    }
  }

  if (warnings.length) return { changed: false, warnings };
  if (!inserts.length) return { changed: false, warnings: ["no inserts"] };

  inserts.sort((a, b) => b.pos - a.pos);
  let out = text;
  for (const ins of inserts) out = out.slice(0, ins.pos) + ins.ins + out.slice(ins.pos);

  // add factory import if needed
  if (usedCalls.size) {
    const names = [...usedCalls].sort();
    const importLine = `import { ${names.join(", ")} } from "../figures.ts";`;
    const typeImport = 'import type { Lesson } from "../../../types.ts";';
    if (out.includes('from "../figures.ts"')) {
      // merge into existing import
      out = out.replace(/import \{([^}]*)\} from "\.\.\/figures\.ts";/, (mm, names0) => {
        const set = new Set(names0.split(",").map((s) => s.trim()).filter(Boolean));
        for (const n of names) set.add(n);
        return `import { ${[...set].sort().join(", ")} } from "../figures.ts";`;
      });
    } else if (out.includes(typeImport)) {
      out = out.replace(typeImport, typeImport + eol + importLine);
    } else {
      out = importLine + eol + out;
    }
  }

  if (!DRY) fs.writeFileSync(filePath, out);
  return { changed: true, warnings, inserts: inserts.length, calls: [...usedCalls] };
}

let totalChanged = 0;
const allWarnings = [];
for (const [course, data] of Object.entries(DATA)) {
  for (const [lessonKey, cfg] of Object.entries(data)) {
    // lessonKey like "unit-1/lesson-1-1"
    const rel = path.join(ROOT, course, lessonKey + ".ts");
    if (!fs.existsSync(rel)) { allWarnings.push(`MISSING ${rel}`); continue; }
    const res = processFile(rel, cfg);
    if (res.changed) { totalChanged++; console.log(`OK ${course}/${lessonKey} (${res.inserts} inserts${res.calls?.length ? ", calls: " + res.calls.join(",") : ""})`); }
    for (const w of res.warnings) allWarnings.push(`${course}/${lessonKey}: ${w}`);
  }
}
console.log(`\n${DRY ? "DRY RUN " : ""}files changed: ${totalChanged}`);
if (allWarnings.length) { console.log("WARNINGS:"); for (const w of allWarnings) console.log("  " + w); }

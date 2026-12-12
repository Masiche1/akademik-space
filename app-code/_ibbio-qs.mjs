import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src/content/courses");
const COURSES = ["ib-bio-hl-1", "ib-bio-hl-2"];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/^lesson-.*\.ts$/.test(e.name)) out.push(p);
  }
  return out;
}

function matchBrace(text, openIdx) {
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
    else if (ch === "{") depth++;
    else if (ch === "}") { depth--; if (depth === 0) return i; }
  }
  return -1;
}
function matchBracket(text, openIdx) {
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
    else if (ch === "[") depth++;
    else if (ch === "]") { depth--; if (depth === 0) return i; }
  }
  return -1;
}

const out = {};
for (const c of COURSES) {
  for (const f of walk(path.join(ROOT, c)).sort()) {
    const text = fs.readFileSync(f, "utf8");
    const concepts = [];
    const startRe = /^ {4}\{\r?\n {6}id: "([^"]+)",/gm;
    let m;
    const starts = [];
    while ((m = startRe.exec(text))) starts.push({ idx: m.index, id: m[1] });
    for (let i = 0; i < starts.length; i++) {
      const end = i + 1 < starts.length ? starts[i + 1].idx : text.length;
      const slice = text.slice(starts[i].idx, end);
      if (!slice.includes("lesson: {")) continue;
      // questions array
      const qIdx = slice.indexOf("questions: [");
      let qs = [];
      if (qIdx >= 0) {
        const bOpen = qIdx + "questions: [".length - 1;
        const bClose = matchBracket(slice, bOpen);
        const arr = slice.slice(bOpen + 1, bClose);
        // split top-level question objects: find "\n        {" at 8-space indent
        const qre = /\n {8}\{/g;
        let qm;
        const qstarts = [];
        while ((qm = qre.exec(arr))) qstarts.push(qm.index);
        for (let j = 0; j < qstarts.length; j++) {
          const qs0 = qstarts[j] + 1;
          const qe = j + 1 < qstarts.length ? qstarts[j + 1] : arr.length;
          const qtext = arr.slice(qs0, qe);
          const idm = qtext.match(/id: "([^"]+)"/);
          const tm = qtext.match(/totalMarks: (\d+)/);
          const pm = qtext.match(/paper: "(\d)"/);
          const dm = qtext.match(/difficulty: "(\w+)"/);
          const stemM = qtext.match(/stem: "((?:[^"\\]|\\.)*)"/);
          const typeM = qtext.match(/response: \{\r?\n?\s*type: "(\w+)"/);
          const hasParts = /parts: \[/.test(qtext);
          qs.push({
            id: idm ? idm[1] : "?",
            marks: tm ? +tm[1] : 0,
            paper: pm ? pm[1] : null,
            difficulty: dm ? dm[1] : null,
            type: typeM ? typeM[1] : "?",
            hasParts,
            stem: stemM ? stemM[1].slice(0, 160) : "",
          });
        }
      }
      concepts.push({ id: starts[i].id, questions: qs });
    }
    out[path.relative(ROOT, f).replace(/\\/g, "/")] = concepts;
  }
}
fs.writeFileSync("_ibbio_qs.json", JSON.stringify(out, null, 1));
console.log("done");

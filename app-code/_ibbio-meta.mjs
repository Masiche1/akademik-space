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

const out = {};
for (const c of COURSES) {
  for (const f of walk(path.join(ROOT, c)).sort()) {
    const text = fs.readFileSync(f, "utf8");
    const concepts = [];
    // concept starts: 4-space indent "{" then id
    const startRe = /^ {4}\{\r?\n {6}id: "([^"]+)",\r?\n {6}title: "([^"]*)",/gm;
    let m;
    const starts = [];
    while ((m = startRe.exec(text))) starts.push({ idx: m.index, id: m[1], title: m[2] });
    for (let i = 0; i < starts.length; i++) {
      const end = i + 1 < starts.length ? starts[i + 1].idx : text.length;
      const slice = text.slice(starts[i].idx, end);
      const headings = [...slice.matchAll(/heading: "((?:[^"\\]|\\.)*)"/g)].map((x) => x[1]);
      const we = slice.match(/workedExample: \{\r?\n {10}problem: "((?:[^"\\]|\\.)*)"/);
      const qids = [...slice.matchAll(/id: "([^"]*-q\d+)"/g)].map((x) => x[1]);
      const qTypes = [...slice.matchAll(/response: \{ type: "(\w+)"/g)].map((x) => x[1]);
      const qMarks = [...slice.matchAll(/totalMarks: (\d+)/g)].map((x) => parseInt(x[1]));
      const papers = [...slice.matchAll(/paper: "(\d)"/g)].map((x) => x[1]);
      concepts.push({
        id: starts[i].id,
        title: starts[i].title,
        headings,
        weProblem: we ? we[1].slice(0, 140) : null,
        qCount: qids.length,
        qTypes,
        qMarks,
        papers,
      });
    }
    out[path.relative(ROOT, f).replace(/\\/g, "/")] = concepts;
  }
}
fs.writeFileSync("_ibbio_meta.json", JSON.stringify(out, null, 1));
console.log("done", Object.keys(out).length);

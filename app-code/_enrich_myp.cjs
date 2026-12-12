// Enrich MYP Sciences Y1+Y2 lessons with figures.
// Driven by _myp_spec.cjs / _myp_spec2.cjs.
const fs = require("fs");
const path = require("path");

const ROOT = "src/content/courses";
const specs = [
  ...require("./_myp_spec.cjs"),
  ...require("./_myp_spec2.cjs"),
];

const KNOWN = [
  "acctTable", "compareTables", "processFigure", "labeledFigure", "graphFigure",
  "dataGraph", "forceFigure", "leverFigure", "cellFigure", "atomFigure",
  "particleFigure",
];
const MYP_RE = /\bmypSci[A-Za-z]+\b/g;

const ind = (n, s) => " ".repeat(n) + s;
const J = (s) => JSON.stringify(s);

function collectNames(exprs) {
  const names = new Set();
  for (const e of exprs) {
    for (const n of KNOWN) if (new RegExp(`\\b${n}\\b`).test(e)) names.add(n);
    for (const m of e.match(MYP_RE) ?? []) names.add(m);
  }
  const base = KNOWN.filter((n) => names.has(n));
  const myp = [...names].filter((n) => n.startsWith("mypSci")).sort();
  return [...base, ...myp];
}

let done = 0;
const problems = [];

for (const spec of specs) {
  const file = path.join(ROOT, spec.file);
  let src = fs.readFileSync(file, "utf8");
  const orig = src;

  // 1) sections: heading -> figure
  for (const [heading, expr] of Object.entries(spec.sections ?? {})) {
    const needle = `heading: ${J(heading)},`;
    const count = src.split(needle).length - 1;
    if (count !== 1) { problems.push(`${spec.file}: heading "${heading}" found ${count}x`); continue; }
    src = src.replace(needle, `${needle}\n            figure: ${expr},`);
  }

  // 2) worked examples: insert figure before each `solution:` in order
  const sols = [...src.matchAll(/^(\s+)solution:$/gm)];
  if ((spec.worked ?? []).length && sols.length !== spec.worked.length) {
    problems.push(`${spec.file}: expected ${spec.worked.length} workedExamples, found ${sols.length} solution: keys`);
  } else {
    // insert from last to first to keep indices valid
    for (let i = sols.length - 1; i >= 0; i--) {
      const m = sols[i];
      const expr = spec.worked[i];
      if (!expr) continue;
      const at = m.index;
      src = src.slice(0, at) + `${m[1]}figure: ${expr},\n` + src.slice(at);
    }
  }

  // 3) question figures: after the question's id line
  for (const [qid, expr] of Object.entries(spec.questionFigs ?? {})) {
    const needle = `id: ${J(qid)},`;
    const count = src.split(needle).length - 1;
    if (count !== 1) { problems.push(`${spec.file}: qid "${qid}" found ${count}x`); continue; }
    src = src.replace(needle, `${needle}\n          figure: ${expr},`);
  }

  // 4) new question at end of last concept's questions array
  if (spec.newQuestion) {
    const q = spec.newQuestion;
    const lines = [ind(8, "{")];
    lines.push(ind(10, `id: ${J(q.id)},`));
    lines.push(ind(10, `difficulty: ${J(q.difficulty)},`));
    lines.push(ind(10, `totalMarks: ${q.totalMarks},`));
    lines.push(ind(10, `stem: ${J(q.stem)},`));
    if (q.figure) lines.push(ind(10, `figure: ${q.figure},`));
    // response
    if (q.response.type === "mcq") {
      lines.push(ind(10, "response: {"));
      lines.push(ind(12, 'type: "mcq",'));
      lines.push(ind(12, "choices: ["));
      for (const c of q.response.choices) {
        lines.push(ind(14, `{ id: ${J(c.id)}, text: ${J(c.text)} },`));
      }
      lines.push(ind(12, "],"));
      lines.push(ind(12, `correctChoiceId: ${J(q.response.correctChoiceId)},`));
      lines.push(ind(10, "},"));
    } else {
      lines.push(ind(10, 'response: { type: "open" },'));
    }
    // markscheme
    lines.push(ind(10, "markscheme: {"));
    lines.push(ind(12, "principles: ["));
    for (const p of q.markscheme.principles) {
      lines.push(ind(14, `{ kind: ${J(p.kind)}, name: ${J(p.name)}, statement: ${J(p.statement)} },`));
    }
    lines.push(ind(12, "],"));
    lines.push(ind(12, "steps: ["));
    for (const s of q.markscheme.steps) {
      lines.push(ind(14, `{ reasoning: ${J(s.reasoning)}${s.working ? `, working: ${J(s.working)}` : ""}${s.part ? `, part: ${J(s.part)}` : ""}, marks: ${s.marks}, markCode: ${J(s.markCode)} },`));
    }
    lines.push(ind(12, "],"));
    lines.push(ind(12, `finalAnswer: ${J(q.markscheme.finalAnswer)},`));
    if (q.markscheme.commonErrors) {
      lines.push(ind(12, `commonErrors: [${q.markscheme.commonErrors.map(J).join(", ")}],`));
    }
    if (q.markscheme.examinerNote) {
      lines.push(ind(12, `examinerNote: ${J(q.markscheme.examinerNote)},`));
    }
    lines.push(ind(10, "},"));
    lines.push(ind(8, "},"));
    const qText = lines.join("\n");
    const tail = "\n      ],\n    },\n  ],\n};";
    const idx = src.lastIndexOf(tail);
    if (idx === -1) { problems.push(`${spec.file}: tail not found`); }
    else {
      src = src.slice(0, idx) + "\n" + qText + src.slice(idx);
    }
  }

  // 5) imports
  if (src !== orig) {
    const allExprs = [
      ...Object.values(spec.sections ?? {}),
      ...(spec.worked ?? []),
      ...Object.values(spec.questionFigs ?? {}),
      spec.newQuestion?.figure ?? "",
    ];
    const names = collectNames(allExprs);
    if (names.length) {
      const importLine = `import { ${names.join(", ")} } from "../figures.ts";`;
      const lines = src.split("\n");
      // insert after last top import line
      let lastImport = -1;
      lines.forEach((l, i) => { if (/^import /.test(l)) lastImport = i; });
      if (lastImport === -1) problems.push(`${spec.file}: no import line found`);
      else lines.splice(lastImport + 1, 0, importLine);
      src = lines.join("\n");
    }
    fs.writeFileSync(file, src);
    done++;
    console.log("enriched", spec.file);
  }
}

console.log("done:", done);
if (problems.length) {
  console.log("PROBLEMS:");
  problems.forEach((p) => console.log(" -", p));
}

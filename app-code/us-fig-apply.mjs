// Injects workedExample figures + new figure-based questions into
// us-math-g0 / us-math-g1 lesson files, driven by us-fig-data-g0/g1.mjs.
import fs from "node:fs";
import path from "node:path";
import { G0 } from "./us-fig-data-g0.mjs";
import { G1 } from "./us-fig-data-g1.mjs";

const COURSES = { "us-math-g0": G0, "us-math-g1": G1 };
const ROOT = path.resolve("src/content/courses");

function finalFrom(resp) {
  if (resp.type === "numeric") {
    return resp.parts.map((p) => `$${p.answer}$${p.unit ? ` ${p.unit}` : ""}`).join(", ");
  }
  if (resp.type === "mcq") {
    const c = resp.choices.find((ch) => ch.id === resp.correctChoiceId);
    return `**(${resp.correctChoiceId})** ${c ? c.text : ""}`;
  }
  return "**See markscheme**";
}

function stepObj(s) {
  if (typeof s === "string") return { reasoning: s, marks: 1, markCode: "A" };
  return {
    reasoning: s[0],
    ...(s[1] ? { working: s[1] } : {}),
    marks: s[2] ?? 1,
    markCode: s[3] ?? "A",
  };
}

function buildSteps(steps, totalMarks) {
  const objs = steps.map(stepObj);
  const sum = objs.reduce((a, s) => a + s.marks, 0);
  if (sum === totalMarks) return objs;
  // Merge into a single step carrying the full reasoning chain.
  const reasoning = objs.map((s) => s.reasoning).join(" ");
  const working = objs.map((s) => s.working).filter(Boolean).join("; ");
  return [
    {
      reasoning,
      ...(working ? { working } : {}),
      marks: totalMarks,
      markCode: "A",
    },
  ];
}

function emitQuestion(id, spec) {
  const marks = spec.marks ?? 1;
  const obj = {
    id,
    difficulty: spec.d ?? "core",
    totalMarks: marks,
    stem: spec.stem,
    ...(spec.fig ? { figure: spec.fig } : {}),
    response: spec.resp,
    markscheme: {
      principles: [{ kind: "method", name: "Solve", statement: spec.ms.principle }],
      steps: buildSteps(spec.ms.steps, marks),
      finalAnswer: finalFrom(spec.resp),
      ...(spec.ms.commonErrors ? { commonErrors: spec.ms.commonErrors } : {}),
    },
  };
  return JSON.stringify(obj, null, 2)
    .split("\n")
    .map((l) => "        " + l)
    .join("\n");
}

function nextIds(src, count) {
  const re = /id: "([^"]+-q)(\d+)"/g;
  const groups = new Map();
  let m;
  while ((m = re.exec(src))) {
    const p = m[1];
    if (!groups.has(p)) groups.set(p, []);
    groups.get(p).push(Number(m[2]));
  }
  // choose the prefix used by the most questions
  let best = null,
    bestN = -1;
  for (const [p, nums] of groups) {
    if (nums.length > bestN) {
      bestN = nums.length;
      best = p;
    }
  }
  if (!best) throw new Error("no question id prefix found");
  const start = Math.max(...groups.get(best)) + 1;
  return Array.from({ length: count }, (_, i) => `${best}${start + i}`);
}

const TAIL = /\n(      \],\n    \},\n  \],\n\};)\s*$/;
const WE_TAIL = /(workedExample: \{[\s\S]*?\n)(        \},\n      \},\n      questions: \[)/;

let filesChanged = 0,
  questionsAdded = 0;
const problems = [];

for (const [course, data] of Object.entries(COURSES)) {
  for (const [key, spec] of Object.entries(data)) {
    const rel = path.join(course, ...key.split("/")) + ".ts";
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) {
      problems.push(`MISSING FILE ${rel}`);
      continue;
    }
    let src = fs.readFileSync(file, "utf8");
    if (!spec.qs?.length) continue;

    const ids = nextIds(src, spec.qs.length);
    const blocks = spec.qs.map((s, i) => emitQuestion(ids[i], s) + ",");

    const tm = src.match(TAIL);
    if (!tm) {
      problems.push(`NO TAIL MATCH ${rel}`);
      continue;
    }
    src = src.replace(TAIL, () => "\n" + blocks.join("\n") + "\n" + tm[1]);

    if (spec.we) {
      const wm = src.match(WE_TAIL);
      if (!wm) {
        problems.push(`NO WORKEDEXAMPLE MATCH ${rel}`);
      } else {
        const figJson = JSON.stringify(spec.we);
        src = src.replace(
          WE_TAIL,
          (_m, g1, g2) => `${g1}          figure: ${figJson},\n${g2}`,
        );
      }
    }
    fs.writeFileSync(file, src);
    filesChanged++;
    questionsAdded += spec.qs.length;
  }
}

console.log(`files changed: ${filesChanged}, questions added: ${questionsAdded}`);
if (problems.length) {
  console.log("PROBLEMS:");
  problems.forEach((p) => console.log(" -", p));
}

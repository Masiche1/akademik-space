import fs from "node:fs";
import path from "node:path";

const DIR = "src/content/courses/edx-ias-biology";
const files = [
  "unit-1/lesson-1-1.ts","unit-1/lesson-1-2.ts","unit-1/lesson-1-3.ts",
  "unit-2/lesson-2-1.ts","unit-2/lesson-2-2.ts","unit-2/lesson-2-3.ts",
  "unit-3/lesson-3-1.ts","unit-3/lesson-3-2.ts","unit-3/lesson-3-3.ts",
  "unit-4/lesson-4-1.ts","unit-4/lesson-4-2.ts","unit-4/lesson-4-3.ts",
  "unit-5/lesson-5-1.ts","unit-5/lesson-5-2.ts","unit-5/lesson-5-3.ts",
];
const NEWQ_IDS = [
  "ediasbio-org-q5","ediasbio-prot-q5","ediasbio-div-q5",
  "ediasbio-active-q5","ediasbio-fish-q5","ediasbio-circ-q5",
  "ediasbio-u3-l1c2-q5","ediasbio-u3-l2c2-q5","ediasbio-u3-l3c2-q5",
  "ediasbio-u4-abs-q7","ediasbio-u4-adh-q7","ediasbio-u4-temp-q7",
  "ediasbio-u5-ref-q7","ediasbio-u5-fb-q7","ediasbio-u5-dev-q7",
];

for (const rel of files) {
  const file = path.join(DIR, rel);
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const out = [];
  let removedFig = 0, removedQ = 0;

  // 1) drop a `figure:` line identical to the immediately preceding figure line
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*figure: /.test(l) && out.length > 0 && out[out.length - 1] === l) {
      removedFig++;
      continue;
    }
    out.push(l);
  }

  // 2) for each new-question id appearing twice, remove the SECOND object block
  for (const qid of NEWQ_IDS) {
    const idLines = [];
    out.forEach((l, i) => { if (l.includes(`id: "${qid}"`)) idLines.push(i); });
    if (idLines.length <= 1) continue;
    // remove the LAST occurrence's enclosing object: find its `        {` above
    // and its closing `        },` below
    const idx = idLines[idLines.length - 1];
    let start = idx;
    while (start > 0 && !/^        \{\s*$/.test(out[start])) start--;
    let end = idx;
    while (end < out.length && !/^        \},\s*$/.test(out[end])) end++;
    if (end < out.length) {
      out.splice(start, end - start + 1);
      removedQ++;
    }
  }

  fs.writeFileSync(file, out.join("\n"));
  console.log(`${rel}: removed ${removedFig} dup figure lines, ${removedQ} dup questions`);
}

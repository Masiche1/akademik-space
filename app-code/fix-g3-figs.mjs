// Repair pass for us-math-g3 figure insertions:
// 1) remove accidental double comma before the first -qf question
// 2) move section `figure:` after the section `body:` line
import fs from "node:fs";
import path from "node:path";

const DIRS = [
  "src/content/courses/us-math-g3/unit-1",
  "src/content/courses/us-math-g3/unit-2",
  "src/content/courses/us-math-g3/unit-3",
  "src/content/courses/us-math-g3/unit-4",
  "src/content/courses/us-math-g3/unit-5",
  "src/content/courses/us-math-g3/unit-6",
  "src/content/courses/us-math-g3/unit-7",
  "src/content/courses/us-math-g3/unit-8",
];

let fixed = 0;
for (const dir of DIRS) {
  for (const f of fs.readdirSync(dir)) {
    if (!f.startsWith("lesson-") || !f.endsWith(".ts")) continue;
    const p = path.join(dir, f);
    let src = fs.readFileSync(p, "utf8");
    const orig = src;

    // 1) double comma before first -qf question
    src = src.replace(/\},,\n(\s*)\{"id":("[^"]*-qf1")/, '},\n$1{"id":$2');

    // 2) figure before body -> body before figure (section objects only)
    src = src.replace(
      /            figure: (.*),\n            body: (.*),/,
      "            body: $2,\n            figure: $1,",
    );

    if (src !== orig) {
      fs.writeFileSync(p, src);
      fixed++;
      console.log("fixed", p);
    }
  }
}
console.log("total", fixed);

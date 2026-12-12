import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve("src/content/courses");
const files = [
  ...[1, 3, 5].map((x) => `edx-primary-maths-y5/unit-1/lesson-1-x${x}.ts`),
  ...[1, 3, 5].map((x) => `edx-primary-maths-y5/unit-2/lesson-2-x${x}.ts`),
  ...[1, 3, 5].map((x) => `edx-primary-maths-y6/unit-1/lesson-1-x${x}.ts`),
];
for (const rel of files) {
  const p = path.join(ROOT, rel);
  let s = fs.readFileSync(p, "utf8");
  // locate the inserted question: it is the only one containing kind: "table"
  const idx = s.indexOf('kind: "table"');
  if (idx === -1) { console.log("NO FIG", rel); continue; }
  // find the question start before idx: last "totalMarks:" before idx within ~2000 chars
  const before = s.slice(0, idx);
  const tmIdx = before.lastIndexOf("totalMarks:");
  const seg = s.slice(tmIdx, tmIdx + 20);
  if (!seg.startsWith("totalMarks: 1,")) { console.log("SKIP", rel, seg); continue; }
  s = s.slice(0, tmIdx) + "totalMarks: 2," + s.slice(tmIdx + "totalMarks: 1,".length);
  fs.writeFileSync(p, s);
  console.log("fixed", rel);
}

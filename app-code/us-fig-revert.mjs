// Reverts us-fig-apply.mjs changes: removes the workedExample figure and the
// appended "-qq" questions from every lesson file in us-math-g0 / us-math-g1.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("src/content/courses");
const COURSES = ["us-math-g0", "us-math-g1"];
const TAIL = /\n {6}\],\n {4}\},\n {2}\],\n\};\s*$/;

function removeWorkedExampleFigure(src) {
  const weIdx = src.indexOf("workedExample: {");
  if (weIdx === -1) return src;
  const figIdx = src.indexOf("\n          figure: ", weIdx);
  if (figIdx === -1) return src;
  const braceStart = src.indexOf("{", figIdx);
  // balance braces (figure JSON/objects contain no braces inside strings here)
  let depth = 0,
    i = braceStart;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) break;
    }
  }
  // consume trailing comma + newline
  let end = i + 1;
  if (src[end] === ",") end++;
  if (src[end] === "\n") end++;
  return src.slice(0, figIdx + 1) + src.slice(end);
}

function removeAppendedQuestions(src) {
  const qq = src.indexOf('-qq');
  if (qq === -1) return src;
  // the inserted blocks start with "\n        {"; find the one opening the first -qq question
  const blockStart = src.lastIndexOf("\n        {", qq);
  if (blockStart === -1) return src;
  const tm = src.match(TAIL);
  if (!tm) return src;
  const tailStart = src.length - tm[0].length; // index of the "\n" before "      ],"
  return src.slice(0, blockStart) + src.slice(tailStart);
}

let reverted = 0,
  skipped = 0;
for (const course of COURSES) {
  const dir = path.join(ROOT, course);
  for (const unit of fs.readdirSync(dir)) {
    const udir = path.join(dir, unit);
    if (!fs.statSync(udir).isDirectory()) continue;
    for (const f of fs.readdirSync(udir)) {
      if (!/^lesson-.*\.ts$/.test(f)) continue;
      const file = path.join(udir, f);
      const src = fs.readFileSync(file, "utf8");
      let out = removeAppendedQuestions(removeWorkedExampleFigure(src));
      if (out === src) {
        skipped++;
        continue;
      }
      fs.writeFileSync(file, out);
      reverted++;
    }
  }
}
console.log(`reverted: ${reverted}, skipped: ${skipped}`);

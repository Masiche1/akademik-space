import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
let n = 0;
for (const l of unit7.lessons) {
  let ln = 0;
  for (const c of l.concepts) ln += c.questions.length;
  console.log(l.id, ln);
  n += ln;
}
console.log("UNIT7 TOTAL", n);

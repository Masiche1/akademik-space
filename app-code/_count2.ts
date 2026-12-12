import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
for (const l of unit7.lessons) {
  let n = 0;
  for (const c of l.concepts) n += c.questions.length;
  console.log(l.id, n, l.concepts.map(c=>c.questions.length).join(","));
}

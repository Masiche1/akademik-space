import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
const want = new Set(["bank-u7-mat-s5-q01","bank-u7-gph-s7-q07","bank-u7-mod-s9-q04","bank-u7-sub-s9-q05","bank-u7-elm-s9-q01","bank-u7-mat-s8-q01","bank-u7-gph-s6-q08"]);
for (const l of unit7.lessons) for (const c of l.concepts) for (const q of c.questions) {
  if (!want.has(q.id)) continue;
  console.log("=====", q.id, "| marks", q.totalMarks);
  console.log("STEM:", q.stem.slice(0,140).replace(/\n/g," "));
  for (const s of q.markscheme.steps) console.log(` ${s.markCode}${s.marks} ${s.reasoning.slice(0,70)} :: ${s.working.slice(0,110)}`);
  console.log("ANS:", q.markscheme.finalAnswer);
}

// lightweight validation: marks sum, ids unique, steps non-empty
import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
const ids = new Set<string>();
let bad = 0, n = 0;
for (const u of [unit7]) for (const l of u.lessons) for (const c of l.concepts) {
  for (const q of c.questions) {
    n++;
    if (ids.has(q.id)) { console.log("DUP ID", q.id); bad++; }
    ids.add(q.id);
    const stepMarks = q.markscheme.steps.reduce((s, st) => s + st.marks, 0);
    if (stepMarks !== q.totalMarks) { console.log("MARKS MISMATCH", q.id, stepMarks, q.totalMarks); bad++; }
    if (!q.markscheme.finalAnswer) { console.log("NO ANSWER", q.id); bad++; }
    if (q.markscheme.steps.length === 0) { console.log("NO STEPS", q.id); bad++; }
  }
}
console.log("checked", n, "bad", bad);

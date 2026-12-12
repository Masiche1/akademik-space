import { lesson91 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-1.ts";
import { lesson92 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-2.ts";
import { lesson93 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-3.ts";
import { lesson94 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-4.ts";
import { lesson95 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-5.ts";
import { lesson96 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-6.ts";
import { lesson97 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-7.ts";
import { lesson98 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-8.ts";
import { lesson99 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-9.ts";
import { lesson910 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-10.ts";
import { lesson911 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-11.ts";
import { lesson912 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-12.ts";
import { lesson913 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-13.ts";
import { lesson914 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-14.ts";
import { lesson915 } from "./src/content/courses/shared-practice-bank/unit-9/lesson-9-15.ts";

for (const lesson of [lesson91, lesson92, lesson93, lesson94, lesson95, lesson96, lesson97, lesson98, lesson99, lesson910, lesson911, lesson912, lesson913, lesson914, lesson915]) {
  let n = 0,
    bad = 0;
  for (const c of lesson.concepts) {
    for (const q of c.questions) {
      n++;
      const stepSum = q.markscheme.steps.reduce((s, st) => s + st.marks, 0);
      if (q.parts) {
        const partSum = q.parts.reduce((s, p) => s + p.marks, 0);
        if (partSum !== q.totalMarks) {
          console.log(`${q.id}: totalMarks ${q.totalMarks} != parts ${partSum}`);
          bad++;
        }
        // per-part step sums
        for (const p of q.parts) {
          const ps = q.markscheme.steps
            .filter((s) => s.part === p.label)
            .reduce((s, st) => s + st.marks, 0);
          if (ps !== p.marks) {
            console.log(`${q.id} part ${p.label}: steps ${ps} != marks ${p.marks}`);
            bad++;
          }
        }
        // unparted steps
        const un = q.markscheme.steps.filter((s) => !s.part).reduce((s, st) => s + st.marks, 0);
        if (un !== 0) {
          console.log(`${q.id}: ${un} marks on unparted steps`);
          bad++;
        }
      } else if (stepSum !== q.totalMarks) {
        console.log(`${q.id}: totalMarks ${q.totalMarks} != steps ${stepSum}`);
        bad++;
      }
    }
  }
  console.log(`${lesson.id}: questions ${n} bad ${bad}`);
}

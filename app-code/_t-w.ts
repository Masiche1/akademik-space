import { unit7 } from "./src/content/courses/shared-practice-bank/unit-7/index.ts";
const units = (unit7 as any).units ?? [unit7];
for (const u of units)
  for (const l of u.lessons)
    for (const c of l.concepts)
      for (const q of c.questions)
        for (const s of q.markscheme?.steps ?? [])
          if (typeof s.working === "string" && s.working.includes("$"))
            console.log(q.id, "|", s.working);

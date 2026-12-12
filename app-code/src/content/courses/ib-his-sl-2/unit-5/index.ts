import type { Unit } from "../../../types.ts";
import { lesson51 } from "./lesson-5-1.ts";
import { lesson52 } from "./lesson-5-2.ts";
import { lesson53 } from "./lesson-5-3.ts";

export const unit5: Unit = {
  id: "his-u5",
  code: "5",
  title: "Civil Rights and Social Movements",
  description:
    "Trace the US civil rights movement from Montgomery to the Voting Rights Act, examine global movements for women's rights, anti-colonialism and student protest, and analyse resistance and reform in the Eastern bloc.",
  lessons: [lesson51, lesson52, lesson53],
};

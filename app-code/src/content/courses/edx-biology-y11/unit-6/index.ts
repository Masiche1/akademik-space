import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";

export const unit6: Unit = {
  id: "ebi11-u6",
  code: "6",
  number: 6,
  title: "Biological Molecules and Enzymes",
  description:
    "Study carbohydrates, proteins and lipids, food tests, enzyme action and specificity, effects of temperature and pH, and enzyme investigations.",
  lessons: [lesson61, lesson62, lesson63],
};

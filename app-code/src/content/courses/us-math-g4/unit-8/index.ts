import type { Unit } from "../../../types.ts";
import { lesson81 } from "./lesson-8-1.ts";
import { lesson82 } from "./lesson-8-2.ts";
import { lesson83 } from "./lesson-8-3.ts";
import { lesson84 } from "./lesson-8-4.ts";
import { lesson85 } from "./lesson-8-5.ts";
import { lesson86 } from "./lesson-8-6.ts";

export const unit8: Unit = {
  id: "m4-u8",
  code: "8",
  title: "Grade 4 Math Review",
  description:
    "Review all Grade 4 math topics: place value, operations, fractions, decimals, measurement, data and geometry.",
  lessons: [lesson81, lesson82, lesson83, lesson84, lesson85, lesson86],
};

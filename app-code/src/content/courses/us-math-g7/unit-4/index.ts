import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "m7-u4",
  code: "4",
  title: "Capstone: Applying Grade 7 Math",
  description:
    "Apply proportional reasoning, rational numbers, expressions, geometry, statistics, and probability to real-world problems and review key course concepts.",
  lessons: [lesson41, lesson42, lesson43],
};

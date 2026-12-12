import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";
import { lesson44 } from "./lesson-4-4.ts";
import { lesson45 } from "./lesson-4-5.ts";

export const unit4: Unit = {
  id: "mpk-u4",
  code: "4",
  title: "Measurement and Data",
  description:
    "Compare lengths and weights, sort objects into groups, and describe patterns in data.",
  lessons: [lesson41, lesson42, lesson43, lesson44, lesson45],
};

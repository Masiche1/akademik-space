import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";
import { lesson34 } from "./lesson-3-4.ts";
import { lesson35 } from "./lesson-3-5.ts";

export const unit3: Unit = {
  id: "m5-u3",
  code: "3",
  title: "Fractions: Multiplication and Division",
  description:
    "Multiply and divide fractions, multiply whole numbers by fractions, divide unit fractions.",
  lessons: [lesson31, lesson32, lesson33, lesson34, lesson35],
};

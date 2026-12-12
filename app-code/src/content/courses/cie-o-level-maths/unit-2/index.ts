import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";
import { lesson24 } from "./lesson-2-4.ts";
import { lesson25 } from "./lesson-2-5.ts";
import { lesson26 } from "./lesson-2-6.ts";
import { lesson27 } from "./lesson-2-7.ts";
import { lesson28 } from "./lesson-2-8.ts";

export const unit2: Unit = {
  id: "olm-u2",
  code: "2",
  title: "Algebra and Graphs",
  description:
    "Expressions, equations, inequalities, formulae, sequences, algebraic fractions, indices, proportion, functions and graph sketching.",
  lessons: [
    lesson21,
    lesson22,
    lesson23,
    lesson24,
    lesson25,
    lesson26,
    lesson27,
    lesson28,
  ],
};

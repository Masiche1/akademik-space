import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "mypme5-u2",
  code: "2",
  title: "Functions and Modelling",
  description:
    "Function transformations and inverses, composite functions, modelling with linear/quadratic/exponential/rational functions, rational and trigonometric graphs, and exponential/logarithmic/piecewise functions.",
  lessons: [lesson21, lesson22, lesson23],
};

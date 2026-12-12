import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "m9-u1",
  code: "1",
  title: "Linear Equations and Inequalities",
  description:
    "Solve multi-step equations, rewrite formulas, and solve and graph linear inequalities.",
  lessons: [lesson11, lesson12, lesson13],
};

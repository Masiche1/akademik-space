import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "mypms4-u1",
  code: "1",
  title: "Number and Algebra Foundations",
  description:
    "Simplify surds and apply index laws including negative powers, solve linear and compound inequalities with integer solutions, calculate in standard form, and solve direct and inverse proportion and compound measure problems.",
  lessons: [lesson11, lesson12, lesson13],
};

import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "mypme4-u1",
  code: "1",
  title: "Number: Extended",
  description:
    "Apply fractional and rational indices, use logarithms and their laws, find upper and lower bounds, work with number systems and quadratic and geometric sequences, and solve absolute value equations and inequalities.",
  lessons: [lesson11, lesson12, lesson13],
};

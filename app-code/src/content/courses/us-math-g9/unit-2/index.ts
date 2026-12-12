import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "m9-u2",
  code: "2",
  title: "Functions and Linear Graphs",
  description:
    "Identify functions, find domain and range, compute slope, and write equations of lines.",
  lessons: [lesson21, lesson22, lesson23],
};

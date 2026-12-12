import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "mypme4-u2",
  code: "2",
  title: "Functions",
  description:
    "Apply transformations of function graphs, find composite and inverse functions, and use functions to model real-life situations.",
  lessons: [lesson21, lesson22, lesson23],
};

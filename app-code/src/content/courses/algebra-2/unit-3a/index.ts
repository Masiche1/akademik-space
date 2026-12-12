import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3a: Unit = {
  id: "alg2-3a",
  code: "3A",
  title: "Linear Functions",
  description:
    "Build fluency with linear functions by analyzing their domains, rates of change, equations, and transformations.",
  lessons: [lesson31, lesson32, lesson33],
};

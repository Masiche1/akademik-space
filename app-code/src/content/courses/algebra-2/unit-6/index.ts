import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";

export const unit6: Unit = {
  id: "alg2-u6",
  code: "6",
  title: "Exponential and Logarithmic Functions",
  description:
    "Analyze exponential and logarithmic functions, solve equations, and apply growth, decay, cooling, pH, and sound-level models.",
  lessons: [lesson61, lesson62, lesson63],
};

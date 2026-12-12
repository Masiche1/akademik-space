import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "m9-u3",
  code: "3",
  title: "Systems of Equations and Exponents",
  description:
    "Solve systems by substitution and elimination, and apply exponent laws to simplify expressions and model exponential growth.",
  lessons: [lesson31, lesson32, lesson33],
};

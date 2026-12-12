import type { Unit } from "../../../types.ts";
import { lesson51 } from "./lesson-5-1.ts";
import { lesson52 } from "./lesson-5-2.ts";
import { lesson53 } from "./lesson-5-3.ts";
import { lesson54 } from "./lesson-5-4.ts";

export const unit5: Unit = {
  id: "bank-u5-modelling",
  code: "5",
  title: "Quadratic Modelling",
  description:
    "Practice translating real-world situations into quadratic expressions and equations: areas, dimensions, consecutive numbers, perimeter relationships and optimisation problems.",
  lessons: [lesson51, lesson52, lesson53, lesson54],
};

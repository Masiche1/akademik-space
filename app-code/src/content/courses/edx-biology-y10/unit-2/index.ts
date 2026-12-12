import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "ebi10-u2",
  code: "2",
  title: "Nutrition and Transport",
  description:
    "Study photosynthesis and leaf structure, human diet, digestion and energy in food, and transport in the blood and in plants.",
  lessons: [lesson21, lesson22, lesson23],
};

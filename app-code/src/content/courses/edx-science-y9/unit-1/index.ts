import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "esc9-u1",
  code: "1",
  title: "Biology: Body Systems and Inheritance",
  description:
    "Investigate nutrition and digestion, gas exchange and respiration, and how DNA, variation and natural selection explain inheritance and evolution.",
  lessons: [lesson11, lesson12, lesson13],
};

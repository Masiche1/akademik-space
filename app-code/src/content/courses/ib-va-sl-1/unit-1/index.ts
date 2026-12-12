import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "va-u1",
  code: "1",
  title: "Studio Practice and Materials",
  description:
    "Build foundational studio skills in drawing, mark-making, colour, form and mixed media, and learn to select and combine materials deliberately.",
  lessons: [lesson11, lesson12, lesson13],
};

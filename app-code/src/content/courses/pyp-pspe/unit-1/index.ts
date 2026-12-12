import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "pyppe-u1",
  code: "1",
  title: "Identity, Interactions and Wellbeing",
  description:
    "Develop self-awareness, emotional literacy, respectful relationships, intercultural understanding and everyday wellbeing.",
  lessons: [lesson11, lesson12, lesson13],
};

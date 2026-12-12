import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";

export const unit3: Unit = {
  id: "apsa-u3",
  code: "3",
  title: "2D Design and Drawing",
  description:
    "Design principles and drawing techniques for AP Studio Art 2D portfolio.",
  lessons: [lesson31, lesson32],
};

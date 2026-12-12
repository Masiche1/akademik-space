import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "et11-u3",
  code: "3",
  title: "Exam Mastery",
  description:
    "Build timed poetry responses, sharper arguments and alternative interpretations, integrated context, and complete exam-style answers.",
  lessons: [lesson31, lesson32, lesson33],
};

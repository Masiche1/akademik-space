import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";

export const unit2: Unit = {
  id: "apr-u2",
  code: "2",
  title: "Academic Writing and Communication",
  description:
    "Structuring research papers, writing academically, and presenting findings.",
  lessons: [lesson21, lesson22],
};

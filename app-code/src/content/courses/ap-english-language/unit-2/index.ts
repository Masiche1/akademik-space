import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";

export const unit2: Unit = {
  id: "apel-u2",
  code: "2",
  title: "Argumentative and Synthesis Writing",
  description:
    "Building arguments with evidence and synthesizing multiple sources.",
  lessons: [lesson21, lesson22],
};

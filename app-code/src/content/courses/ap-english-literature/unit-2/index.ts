import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";
import { lesson24 } from "./lesson-2-4.ts";

export const unit2: Unit = {
  id: "apelit-u2",
  code: "2",
  title: "Literary Analysis in Depth",
  description:
    "Advanced analysis of complex texts — ambiguity, narrative technique, and interpretive argument.",
  lessons: [lesson21, lesson22, lesson23, lesson24],
};

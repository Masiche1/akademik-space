import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "va-u2",
  code: "2",
  title: "Critical and Contextual Studies",
  description:
    "Learn to analyse artworks through formal elements, context and audience, and to situate them within contemporary visual culture.",
  lessons: [lesson21, lesson22, lesson23],
};

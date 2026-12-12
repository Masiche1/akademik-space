import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "ess12-u2",
  code: "2",
  title: "Space Science and Earth's Place",
  description:
    "Explore Earth's place in the solar system, celestial motion and space exploration.",
  lessons: [lesson21, lesson22, lesson23],
};

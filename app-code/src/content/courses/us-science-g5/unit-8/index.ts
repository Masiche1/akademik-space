import type { Unit } from "../../../types.ts";
import { lesson81 } from "./lesson-8-1.ts";
import { lesson82 } from "./lesson-8-2.ts";
import { lesson83 } from "./lesson-8-3.ts";
import { lesson84 } from "./lesson-8-4.ts";
import { lesson85 } from "./lesson-8-5.ts";

export const unit8: Unit = {
  id: "sci5-u8",
  code: "8",
  title: "Grade 5 Science Review",
  description:
    "Review all Grade 5 science topics: matter, energy, cells, ecosystems, Earth systems, Earth's history and engineering.",
  lessons: [lesson81, lesson82, lesson83, lesson84, lesson85],
};

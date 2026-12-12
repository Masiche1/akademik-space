import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";
import { lesson64 } from "./lesson-6-4.ts";
import { lesson65 } from "./lesson-6-5.ts";

export const unit6: Unit = {
  id: "sci6-u6",
  code: "6",
  title: "Earth's Systems",
  description:
    "Geosphere, hydrosphere, atmosphere, and interactions between Earth's systems.",
  lessons: [lesson61, lesson62, lesson63, lesson64, lesson65],
};

import type { Unit } from "../../../types.ts";
import { lesson81 } from "./lesson-8-1.ts";
import { lesson82 } from "./lesson-8-2.ts";
import { lesson83 } from "./lesson-8-3.ts";
import { lesson84 } from "./lesson-8-4.ts";

export const unit8: Unit = {
  id: "olm-u8",
  code: "8",
  title: "Statistics",
  description:
    "Averages, data presentation, grouped data, cumulative frequency, scatter diagrams and stem-and-leaf diagrams.",
  lessons: [lesson81, lesson82, lesson83, lesson84],
};

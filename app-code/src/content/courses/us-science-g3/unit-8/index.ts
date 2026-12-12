import type { Unit } from "../../../types.ts";
import { lesson81 } from "./lesson-8-1.ts";
import { lesson82 } from "./lesson-8-2.ts";
import { lesson83 } from "./lesson-8-3.ts";
import { lesson84 } from "./lesson-8-4.ts";
import { lesson85 } from "./lesson-8-5.ts";

export const unit8: Unit = {
  id: "sci3-u8",
  code: "8",
  title: "Weather and Engineering",
  description:
    "Weather patterns, severe weather, and engineering design solutions.",
  lessons: [lesson81, lesson82, lesson83, lesson84, lesson85],
};

import type { Unit } from "../../../types.ts";
import { lesson51 } from "./lesson-5-1.ts";
import { lesson52 } from "./lesson-5-2.ts";
import { lesson53 } from "./lesson-5-3.ts";
import { lesson54 } from "./lesson-5-4.ts";

export const unit5: Unit = {
  id: "geo-u5",
  code: "5",
  title: "Food and Agriculture",
  description:
    "Food systems and production, agricultural systems and intensification including GMOs, and food security, sustainability and future challenges.",
  lessons: [lesson51, lesson52, lesson53, lesson54],
};

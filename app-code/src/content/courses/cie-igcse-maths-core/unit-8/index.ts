import type { Unit } from "../../../types.ts";
import { lesson81 } from "./lesson-8-1.ts";
import { lesson82 } from "./lesson-8-2.ts";

export const unit8: Unit = {
  id: "cimg-u8",
  code: "8",
  title: "Statistics",
  description:
    "Averages, frequency tables, grouped data, cumulative frequency and scatter diagrams.",
  lessons: [lesson81, lesson82],
};

import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";
import { lesson64 } from "./lesson-6-4.ts";

export const unit6: Unit = {
  id: "geo-u6",
  code: "6",
  title: "Health and Medical Geography",
  description:
    "Disease patterns and epidemiology, health systems, access and inequalities, medical tourism and pandemics — plus the core 'global change' topic of population, climate and resource security.",
  lessons: [lesson61, lesson62, lesson63, lesson64],
};

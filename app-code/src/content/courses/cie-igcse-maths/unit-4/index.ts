import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";
import { lesson44 } from "./lesson-4-4.ts";
import { lesson45 } from "./lesson-4-5.ts";
import { lesson46 } from "./lesson-4-6.ts";
import { lesson47 } from "./lesson-4-7.ts";

export const unit4: Unit = {
  id: "ciem-u4",
  code: "4",
  title: "Geometry",
  description:
    "Angle properties, polygon angle sums, quadrilaterals, triangle congruence and similarity, and circle theorems — Cambridge IGCSE Mathematics 0580, Extended tier.",
  lessons: [
    lesson41,
    lesson42,
    lesson43,
    lesson44,
    lesson45,
    lesson46,
    lesson47,
  ],
};

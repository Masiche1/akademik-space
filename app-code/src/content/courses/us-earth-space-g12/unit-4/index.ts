import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "ess12-u4",
  code: "4",
  title: "Space Science Applications",
  description:
    "Explore how space science informs Earth science and technology.",
  lessons: [lesson41, lesson42, lesson43],
};

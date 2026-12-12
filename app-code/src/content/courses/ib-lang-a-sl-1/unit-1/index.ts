import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "langa-u1",
  code: "1",
  title: "Reading and Text Analysis",
  description:
    "Identify prose, poetry and drama genres and conventions, practise close reading of language and literary devices, and begin connecting texts to context and authorial purpose.",
  lessons: [lesson11, lesson12, lesson13],
};

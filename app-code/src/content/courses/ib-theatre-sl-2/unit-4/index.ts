import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "theatre-u4",
  code: "4",
  title: "Comparative Theatre Studies",
  description:
    "Compare dramatic texts across genres, themes and critical frameworks to develop sophisticated analytical skills.",
  lessons: [lesson41, lesson42, lesson43],
};

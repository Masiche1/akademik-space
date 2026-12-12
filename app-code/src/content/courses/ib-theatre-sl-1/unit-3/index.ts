import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "theatre-u3",
  code: "3",
  title: "Devising and Scriptwork",
  description:
    "Develop devising skills for original theatre and script analysis and staging techniques for performance.",
  lessons: [lesson31, lesson32, lesson33],
};

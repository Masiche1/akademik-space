import type { Unit } from "../../../types.ts";
import { lesson71 } from "./lesson-7-1.ts";
import { lesson72 } from "./lesson-7-2.ts";

export const unit7: Unit = {
  id: "olam-u7",
  code: "7",
  title: "Factors of Polynomials",
  description:
    "Remainder and factor theorems, factorising cubics and solving polynomial equations.",
  lessons: [lesson71, lesson72],
};

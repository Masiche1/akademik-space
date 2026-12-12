import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "alg1-u4",
  code: "4",
  title: "Polynomials and Factoring",
  description:
    "Develop fluency with polynomial operations and factoring, then use quadratic functions to interpret graphs and solve equations in mathematical and real-world contexts.",
  lessons: [lesson41, lesson42, lesson43],
};

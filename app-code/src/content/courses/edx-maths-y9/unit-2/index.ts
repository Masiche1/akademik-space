import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "edm9-u2",
  code: "2",
  title: "Algebra",
  description:
    "Expand double brackets, factorise quadratics, solve simultaneous equations and inequalities, rearrange formulae, and use graphs of straight lines, real-life situations and quadratics.",
  lessons: [lesson21, lesson22, lesson23],
};

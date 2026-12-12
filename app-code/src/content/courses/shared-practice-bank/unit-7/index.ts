import type { Unit } from "../../../types.ts";
import { lesson71 } from "./lesson-7-1.ts";
import { lesson72 } from "./lesson-7-2.ts";
import { lesson73 } from "./lesson-7-3.ts";
import { lesson74 } from "./lesson-7-4.ts";
import { lesson75 } from "./lesson-7-5.ts";

export const unit7: Unit = {
  id: "bank-u7",
  code: "7",
  title: "Systems of Linear Equations",
  description:
    "Reusable practice sets covering solving pairs of simultaneous equations by elimination, substitution, matrices and graphing, plus modelling word problems, shared across relevant grades, levels and pathways.",
  lessons: [lesson71, lesson72, lesson73, lesson74, lesson75],
};

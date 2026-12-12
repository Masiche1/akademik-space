import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "edm10-u2",
  code: "2",
  title: "Equations, Formulae and Identities",
  description:
    "Expanding and factorising, including quadratics and algebraic fractions; solving quadratic and simultaneous equations; linear and quadratic inequalities and regions.",
  lessons: [lesson21, lesson22, lesson23],
};

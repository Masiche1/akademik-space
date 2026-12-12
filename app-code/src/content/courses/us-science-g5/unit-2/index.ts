import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";
import { lesson24 } from "./lesson-2-4.ts";
import { lesson25 } from "./lesson-2-5.ts";

export const unit2: Unit = {
  id: "sci5-u2",
  code: "2",
  title: "Energy: Transfer and Conservation",
  description:
    "Energy transfer, conservation, kinetic and potential energy, heat and sound.",
  lessons: [lesson21, lesson22, lesson23, lesson24, lesson25],
};

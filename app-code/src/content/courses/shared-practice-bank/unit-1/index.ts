import type { Unit } from "../../../types.ts";
import { lesson111 } from "./lesson-1-1.ts";
import { lesson112 } from "./lesson-1-2.ts";
import { lesson113 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "bank-u1",
  code: "1",
  title: "Algebraic Factorisation",
  description:
    "Reusable practice sets for algebraic factorisation topics that can be shared across relevant grades, levels and pathways.",
  lessons: [lesson111, lesson112, lesson113],
};

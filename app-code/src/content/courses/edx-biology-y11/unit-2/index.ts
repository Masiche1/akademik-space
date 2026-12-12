import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "ebi11-u2",
  code: "2",
  title: "Reproduction and Inheritance",
  description:
    "Study sexual and asexual reproduction in plants and humans, how DNA is copied and passed on by mitosis and meiosis, genetic crosses and pedigrees, and how mutation and natural selection drive variation and evolution.",
  lessons: [lesson21, lesson22, lesson23],
};

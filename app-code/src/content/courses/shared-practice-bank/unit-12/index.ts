import type { Unit } from "../../../types.ts";
import { lesson121 } from "./lesson-12-1.ts";
import { lesson122 } from "./lesson-12-2.ts";
import { lesson123 } from "./lesson-12-3.ts";
import { lesson124 } from "./lesson-12-4.ts";

export const unit12: Unit = {
  id: "bank-u12",
  code: "12",
  title: "Mixed Topics & Literacy",
  description:
    "Cross-topic practice sets covering polynomial roots and complex numbers, matrices, quadratic systems and break-even analysis, functions (asymptotes, inverses, composites, modelling), financial literacy (interest, loans, retirement accounts) and data/statistics literacy (study design, sampling, graphs, counting and probability) — shared across relevant grades, levels and pathways.",
  lessons: [lesson121, lesson122, lesson123, lesson124],
};

import type { Unit } from "../../../types.ts";
import { lesson111 } from "./lesson-11-1.ts";
import { lesson112 } from "./lesson-11-2.ts";
import { lesson113 } from "./lesson-11-3.ts";
import { lesson114 } from "./lesson-11-4.ts";
import { lesson115 } from "./lesson-11-5.ts";

export const unit11: Unit = {
  id: "bank-u11",
  code: "11",
  title: "IB Statistics & Inference",
  description:
    "Reusable practice sets covering sampling and the central limit theorem, hypothesis testing for means and proportions, chi-squared tests for goodness of fit and independence, and non-parametric tests — shared across relevant grades, levels and pathways.",
  lessons: [
    lesson111,
    lesson112,
    lesson113,
    lesson114,
    lesson115,
  ],
};

import type { Unit } from "../../../types.ts";
import { lesson131 } from "./lesson-13-1.ts";
import { lesson132 } from "./lesson-13-2.ts";
import { lesson133 } from "./lesson-13-3.ts";
import { lesson134 } from "./lesson-13-4.ts";
import { lesson135 } from "./lesson-13-5.ts";

export const unit13: Unit = {
  id: "bank-u13",
  code: "13",
  title: "Integrated Probability and Statistics",
  description:
    "A sequenced synthesis of pulled source material: binomial probability, normal distributions and approximations, joint distributions and moments, correlation and regression, then sampling, hypothesis testing and chi-square inference.",
  lessons: [lesson131, lesson132, lesson133, lesson134, lesson135],
};
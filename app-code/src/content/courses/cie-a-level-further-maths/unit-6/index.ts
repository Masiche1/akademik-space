import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";
import { lesson64 } from "./lesson-6-4.ts";
import { lesson65 } from "./lesson-6-5.ts";

export const unit6: Unit = {
  id: "cialfm-u6",
  code: "6",
  title: "Vectors and Probability",
  description:
    "Three-dimensional vectors, lines and planes, discrete distributions, Poisson, normal and hypothesis testing.",
  lessons: [lesson61, lesson62, lesson63, lesson64, lesson65],
};

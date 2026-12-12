import type { Unit } from "../../../types.ts";
import { lesson71 } from "./lesson-7-1.ts";
import { lesson72 } from "./lesson-7-2.ts";
import { lesson73 } from "./lesson-7-3.ts";

export const unit7: Unit = {
  id: "alg2-u7",
  code: "7",
  title: "Function Operations, Sequences and Series",
  description:
    "Combine and invert functions; represent sequences recursively and explicitly; and evaluate finite and infinite series in algebraic and real-world contexts.",
  lessons: [lesson71, lesson72, lesson73],
};

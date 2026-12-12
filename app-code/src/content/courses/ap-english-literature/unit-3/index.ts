import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";
import { lesson34 } from "./lesson-3-4.ts";
import { lesson35 } from "./lesson-3-5.ts";

export const unit3: Unit = {
  id: "apelit-u3",
  code: "3",
  title: "Literary Argument and Essay Writing",
  description:
    "Constructing defensible literary arguments and writing timed comparative essays.",
  lessons: [lesson31, lesson32, lesson33, lesson34, lesson35],
};

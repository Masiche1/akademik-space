import type { Unit } from "../../../types.ts";
import { lesson61 } from "./lesson-6-1.ts";
import { lesson62 } from "./lesson-6-2.ts";
import { lesson63 } from "./lesson-6-3.ts";
import { lesson64 } from "./lesson-6-4.ts";

export const unit6: Unit = {
  id: "spk-u6",
  code: "6",
  title: "Forces and Motion",
  description:
    "Explore push, pull, gravity and simple machines that help us move things.",
  lessons: [lesson61, lesson62, lesson63, lesson64],
};

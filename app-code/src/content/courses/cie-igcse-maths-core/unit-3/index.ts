import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "cimg-u3",
  code: "3",
  title: "Graphs and Coordinate Geometry",
  description:
    "Linear and quadratic graphs, real-life graphs, midpoints, distances and gradients.",
  lessons: [lesson31, lesson32, lesson33],
};

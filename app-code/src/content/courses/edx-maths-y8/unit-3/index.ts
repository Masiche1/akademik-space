import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "edm8-u3",
  code: "3",
  title: "Geometry and Measures",
  description:
    "Use angle facts and polygon properties, find areas, volumes and surface areas, and carry out transformations, bearings, scale drawings and constructions.",
  lessons: [lesson31, lesson32, lesson33],
};

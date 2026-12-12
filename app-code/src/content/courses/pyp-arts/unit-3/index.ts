import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "pypa-u3",
  code: "3",
  title: "Arts in Context and Collaboration",
  description:
    "Explore arts across cultures, digital and media arts, and collaborative projects that connect creativity with community and the world.",
  lessons: [lesson31, lesson32, lesson33],
};

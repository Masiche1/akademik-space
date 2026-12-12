import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "music-u3",
  code: "3",
  title: "Composing and Arranging",
  description:
    "Develop compositional skills — elements, structure, melody, harmony and rhythm — and learn to arrange and produce music effectively.",
  lessons: [lesson31, lesson32, lesson33],
};

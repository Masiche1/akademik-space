import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "music-u4",
  code: "4",
  title: "Global Music Traditions",
  description:
    "Explore African, Afro-Caribbean, Asian and Indigenous music traditions, and analyse fusion and cross-cultural musical exchange.",
  lessons: [lesson41, lesson42, lesson43],
};

import type { Unit } from "../../../types.ts";
import { lesson41 } from "./lesson-4-1.ts";
import { lesson42 } from "./lesson-4-2.ts";
import { lesson43 } from "./lesson-4-3.ts";

export const unit4: Unit = {
  id: "langa-u4",
  code: "4",
  title: "Advanced Literary Analysis",
  description:
    "Apply critical theory and interpretive frameworks, connect texts to context and intertextuality, and perform fine-grained stylistic analysis.",
  lessons: [lesson41, lesson42, lesson43],
};

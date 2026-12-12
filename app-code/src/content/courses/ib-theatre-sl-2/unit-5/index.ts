import type { Unit } from "../../../types.ts";
import { lesson51 } from "./lesson-5-1.ts";
import { lesson52 } from "./lesson-5-2.ts";
import { lesson53 } from "./lesson-5-3.ts";

export const unit5: Unit = {
  id: "theatre-u5",
  code: "5",
  title: "Directing and Production",
  description:
    "Develop directorial interpretation and rehearsal skills, and apply design elements — set, costume, lighting, sound — to create cohesive productions.",
  lessons: [lesson51, lesson52, lesson53],
};

import type { Unit } from "../../../types.ts";
import { lesson21 } from "./lesson-2-1.ts";
import { lesson22 } from "./lesson-2-2.ts";
import { lesson23 } from "./lesson-2-3.ts";

export const unit2: Unit = {
  id: "myps1-u2",
  code: "2",
  title: "Living Things",
  description:
    "Explore what makes something alive, study cell structures and specialised cells, use a microscope and calculate magnification, classify organisms with keys, explain variation and adaptation, and evaluate how humans affect ecosystems.",
  lessons: [lesson21, lesson22, lesson23],
};

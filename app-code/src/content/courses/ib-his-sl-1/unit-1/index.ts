import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";
import { lesson14 } from "./lesson-1-4.ts";

export const unit1: Unit = {
  id: "his-u1",
  code: "1",
  title: "Early Societies to World War I",
  description:
    "Explore the achievements of early American and European civilisations, the revolutions and nation-building of the 18th–19th centuries, and the imperial rivalries that produced World War I.",
  lessons: [lesson11, lesson12, lesson13, lesson14],
};

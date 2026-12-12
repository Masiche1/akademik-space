import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "et9-u1",
  code: "1",
  title: "Gothic Fiction",
  description:
    "Explore the conventions of gothic writing through Frankenstein, Jekyll and Hyde, Poe and Dracula-style extracts, and learn to analyse atmosphere, narration, doubles and Victorian context.",
  lessons: [lesson11, lesson12, lesson13],
};

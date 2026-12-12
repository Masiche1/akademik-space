import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "el10-u1",
  code: "1",
  title: "Paper 1 Section A: Non-fiction Reading",
  description:
    "Retrieve information, explain writers' views, analyse language and structure, embed evidence and compare two non-fiction texts in the style of 4EA1 Paper 1 Section A.",
  lessons: [lesson11, lesson12, lesson13],
};

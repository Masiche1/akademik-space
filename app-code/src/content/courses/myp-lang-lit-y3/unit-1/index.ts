import type { Unit } from "../../../types.ts";
import { lesson11 } from "./lesson-1-1.ts";
import { lesson12 } from "./lesson-1-2.ts";
import { lesson13 } from "./lesson-1-3.ts";

export const unit1: Unit = {
  id: "myl3u1",
  code: "1",
  title: "Literary and Non-Literary Texts",
  description:
    "Distinguish fiction from non-fiction, read articles and reports critically, and make deeper inferences from both.",
  lessons: [lesson11, lesson12, lesson13],
};

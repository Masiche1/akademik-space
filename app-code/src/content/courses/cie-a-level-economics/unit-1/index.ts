import type { Unit } from "../../../types.ts";
import { lesson411 } from "./lesson-1-1.ts";
import { lesson412 } from "./lesson-1-2.ts";
import { lesson413 } from "./lesson-1-3.ts";
import { lesson414 } from "./lesson-1-4.ts";

export const unit1: Unit = {
  id: "ciealecon-u1",
  code: "1",
  title: "Microeconomics",
  description:
    "Demand/supply, elasticity, market failure, government intervention.",
  lessons: [lesson411, lesson412, lesson413, lesson414],
};

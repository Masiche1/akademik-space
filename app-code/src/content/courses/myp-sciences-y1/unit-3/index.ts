import type { Unit } from "../../../types.ts";
import { lesson31 } from "./lesson-3-1.ts";
import { lesson32 } from "./lesson-3-2.ts";
import { lesson33 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "myps1-u3",
  code: "3",
  title: "Forces, Energy and Space",
  description:
    "Investigate balanced and unbalanced forces, weight and friction, track energy stores and transfers, evaluate renewable and non-renewable energy resources, and explain day and night, the seasons, the phases of the Moon, eclipses and orbits.",
  lessons: [lesson31, lesson32, lesson33],
};

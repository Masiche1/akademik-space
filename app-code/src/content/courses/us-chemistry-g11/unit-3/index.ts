import type { Unit } from "../../../types.ts";
import { lesson131 } from "./lesson-3-1.ts";
import { lesson132 } from "./lesson-3-2.ts";
import { lesson133 } from "./lesson-3-3.ts";

export const unit3: Unit = {
  id: "chem11-u3",
  code: "3",
  title: "Acids, Bases and Applications",
  description:
    "Master acid-base theories, pH calculations, buffers and titrations, then explore salts, solubility rules, precipitation and electrolysis.",
  lessons: [lesson131, lesson132, lesson133],
};

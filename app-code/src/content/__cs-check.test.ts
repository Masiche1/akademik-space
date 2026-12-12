import { describe, expect, it } from "vitest";
import { cieIgcseComputerScience } from "./courses/cie-igcse-computer-science/index.ts";
import { cieALevelComputerScience } from "./courses/cie-a-level-computer-science/index.ts";
import { cieOLevelComputerScience } from "./courses/cie-o-level-computer-science/index.ts";
import { validateUnit } from "./validate.ts";

const courses = [
  ["cie-igcse-computer-science", cieIgcseComputerScience],
  ["cie-a-level-computer-science", cieALevelComputerScience],
  ["cie-o-level-computer-science", cieOLevelComputerScience],
] as const;

const units = courses.flatMap(([course, c]) =>
  c.units.map((unit, i) => [`${course}-u${i + 1}`, unit] as const),
);

describe("cie computer science figures", () => {
  it.each(units)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

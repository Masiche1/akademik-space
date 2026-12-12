import { describe, expect, it } from "vitest";
import { usScienceG3 } from "./courses/us-science-g3/index.ts";
import { usScienceG4 } from "./courses/us-science-g4/index.ts";
import { usScienceG5 } from "./courses/us-science-g5/index.ts";
import { usScienceG6 } from "./courses/us-science-g6/index.ts";
import { validateUnit } from "./validate.ts";

describe("us-science g3-g6 figures", () => {
  it.each([
    ["us-science-g3", usScienceG3.units],
    ["us-science-g4", usScienceG4.units],
    ["us-science-g5", usScienceG5.units],
    ["us-science-g6", usScienceG6.units],
  ] as const)("%s units validate", (_name, units) => {
    for (const unit of units) {
      expect(validateUnit(unit)).toEqual([]);
    }
  });
});

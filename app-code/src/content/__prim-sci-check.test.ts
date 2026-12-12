import { describe, expect, it } from "vitest";
import { unit1 } from "./courses/cie-primary-science/unit-1/index.ts";
import { unit2 } from "./courses/cie-primary-science/unit-2/index.ts";
import { validateUnit } from "./validate.ts";

describe("cie-primary-science figures", () => {
  it.each([
    ["unit-1", unit1],
    ["unit-2", unit2],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

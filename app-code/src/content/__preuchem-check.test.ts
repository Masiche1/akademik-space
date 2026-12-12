import { describe, expect, it } from "vitest";
import { unit1 } from "./courses/cie-pre-u-chemistry/unit-1/index.ts";
import { unit2 } from "./courses/cie-pre-u-chemistry/unit-2/index.ts";
import { unit3 } from "./courses/cie-pre-u-chemistry/unit-3/index.ts";
import { validateUnit } from "./validate.ts";

describe("cie-pre-u-chemistry figures", () => {
  it.each([
    ["unit-1", unit1],
    ["unit-2", unit2],
    ["unit-3", unit3],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

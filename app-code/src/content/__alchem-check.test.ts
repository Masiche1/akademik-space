import { describe, expect, it } from "vitest";
import { unit1 } from "./courses/cie-a-level-chemistry/unit-1/index.ts";
import { unit2 } from "./courses/cie-a-level-chemistry/unit-2/index.ts";
import { unit3 } from "./courses/cie-a-level-chemistry/unit-3/index.ts";
import { unit4 } from "./courses/cie-a-level-chemistry/unit-4/index.ts";
import { unit5 } from "./courses/cie-a-level-chemistry/unit-5/index.ts";
import { unit6 } from "./courses/cie-a-level-chemistry/unit-6/index.ts";
import { validateUnit } from "./validate.ts";

describe("cie-a-level-chemistry figures", () => {
  it.each([
    ["unit-1", unit1],
    ["unit-2", unit2],
    ["unit-3", unit3],
    ["unit-4", unit4],
    ["unit-5", unit5],
    ["unit-6", unit6],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

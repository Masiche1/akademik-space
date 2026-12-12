import { describe, expect, it } from "vitest";
import { unit1 } from "./courses/edx-primary-science-y6/unit-1/index.ts";
import { unit2 } from "./courses/edx-primary-science-y6/unit-2/index.ts";
import { unit3 } from "./courses/edx-primary-science-y6/unit-3/index.ts";
import { unit4 } from "./courses/edx-primary-science-y6/unit-4/index.ts";
import { unit5 } from "./courses/edx-primary-science-y6/unit-5/index.ts";
import { unit6 } from "./courses/edx-primary-science-y6/unit-6/index.ts";
import { validateUnit } from "./validate.ts";

describe("edx-primary-science-y6 figures", () => {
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

import { describe, expect, it } from "vitest";
import { unit1 } from "./courses/cie-o-level-chemistry/unit-1/index.ts";
import { unit2 } from "./courses/cie-o-level-chemistry/unit-2/index.ts";
import { unit3 } from "./courses/cie-o-level-chemistry/unit-3/index.ts";
import { unit4 } from "./courses/cie-o-level-chemistry/unit-4/index.ts";
import { unit5 } from "./courses/cie-o-level-chemistry/unit-5/index.ts";
import { unit6 } from "./courses/cie-o-level-chemistry/unit-6/index.ts";
import { unit7 } from "./courses/cie-o-level-chemistry/unit-7/index.ts";
import { unit8 } from "./courses/cie-o-level-chemistry/unit-8/index.ts";
import { unit9 } from "./courses/cie-o-level-chemistry/unit-9/index.ts";
import { unit10 } from "./courses/cie-o-level-chemistry/unit-10/index.ts";
import { unit11 } from "./courses/cie-o-level-chemistry/unit-11/index.ts";
import { validateUnit } from "./validate.ts";

describe("cie-o-level-chemistry figures", () => {
  it.each([
    ["unit-1", unit1],
    ["unit-2", unit2],
    ["unit-3", unit3],
    ["unit-4", unit4],
    ["unit-5", unit5],
    ["unit-6", unit6],
    ["unit-7", unit7],
    ["unit-8", unit8],
    ["unit-9", unit9],
    ["unit-10", unit10],
    ["unit-11", unit11],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

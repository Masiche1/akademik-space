import { describe, expect, it } from "vitest";
import { unit1 as hl1u1 } from "./courses/ib-phys-hl-1/unit-1/index.ts";
import { unit2 as hl1u2 } from "./courses/ib-phys-hl-1/unit-2/index.ts";
import { unit3 as hl1u3 } from "./courses/ib-phys-hl-1/unit-3/index.ts";
import { unit1 as sl1u1 } from "./courses/ib-phys-sl-1/unit-1/index.ts";
import { unit2 as sl1u2 } from "./courses/ib-phys-sl-1/unit-2/index.ts";
import { unit3 as sl1u3 } from "./courses/ib-phys-sl-1/unit-3/index.ts";
import { unit4 as hl2u4 } from "./courses/ib-phys-hl-2/unit-4/index.ts";
import { unit5 as hl2u5 } from "./courses/ib-phys-hl-2/unit-5/index.ts";
import { unit6 as hl2u6 } from "./courses/ib-phys-hl-2/unit-6/index.ts";
import { unit4 as sl2u4 } from "./courses/ib-phys-sl-2/unit-4/index.ts";
import { unit5 as sl2u5 } from "./courses/ib-phys-sl-2/unit-5/index.ts";
import { unit6 as sl2u6 } from "./courses/ib-phys-sl-2/unit-6/index.ts";
import { validateUnit } from "./validate.ts";

describe("ib physics figures", () => {
  it.each([
    ["ib-phys-hl-1/u1", hl1u1],
    ["ib-phys-hl-1/u2", hl1u2],
    ["ib-phys-hl-1/u3", hl1u3],
    ["ib-phys-sl-1/u1", sl1u1],
    ["ib-phys-sl-1/u2", sl1u2],
    ["ib-phys-sl-1/u3", sl1u3],
    ["ib-phys-hl-2/u4", hl2u4],
    ["ib-phys-hl-2/u5", hl2u5],
    ["ib-phys-hl-2/u6", hl2u6],
    ["ib-phys-sl-2/u4", sl2u4],
    ["ib-phys-sl-2/u5", sl2u5],
    ["ib-phys-sl-2/u6", sl2u6],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";
import { unit1 as hl1u1 } from "./courses/ib-bio-hl-1/unit-1/index.ts";
import { unit2 as hl1u2 } from "./courses/ib-bio-hl-1/unit-2/index.ts";
import { unit3 as hl1u3 } from "./courses/ib-bio-hl-1/unit-3/index.ts";
import { unit1 as sl1u1 } from "./courses/ib-bio-sl-1/unit-1/index.ts";
import { unit2 as sl1u2 } from "./courses/ib-bio-sl-1/unit-2/index.ts";
import { unit3 as sl1u3 } from "./courses/ib-bio-sl-1/unit-3/index.ts";
import { validateUnit } from "./validate.ts";

describe("ib biology figures", () => {
  it.each([
    ["ib-bio-hl-1/u1", hl1u1],
    ["ib-bio-hl-1/u2", hl1u2],
    ["ib-bio-hl-1/u3", hl1u3],
    ["ib-bio-sl-1/u1", sl1u1],
    ["ib-bio-sl-1/u2", sl1u2],
    ["ib-bio-sl-1/u3", sl1u3],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

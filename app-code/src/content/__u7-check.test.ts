import { describe, expect, it } from "vitest";
import { unit7 } from "./courses/shared-practice-bank/unit-7/index.ts";
import { validateUnit } from "./validate.ts";

describe("unit-7 systems of equations", () => {
  it("is valid", { timeout: 300000 }, () => {
    expect(validateUnit(unit7)).toEqual([]);
  });
});

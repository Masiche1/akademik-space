import { describe, expect, it } from "vitest";
import { unit1 as pk1 } from "./courses/us-science-prek/unit-1/index.ts";
import { unit2 as pk2 } from "./courses/us-science-prek/unit-2/index.ts";
import { unit3 as pk3 } from "./courses/us-science-prek/unit-3/index.ts";
import { unit4 as pk4 } from "./courses/us-science-prek/unit-4/index.ts";
import { unit5 as pk5 } from "./courses/us-science-prek/unit-5/index.ts";
import { unit6 as pk6 } from "./courses/us-science-prek/unit-6/index.ts";
import { unit7 as pk7 } from "./courses/us-science-prek/unit-7/index.ts";
import { unit8 as pk8 } from "./courses/us-science-prek/unit-8/index.ts";
import { unit1 as g01 } from "./courses/us-science-g0/unit-1/index.ts";
import { unit2 as g02 } from "./courses/us-science-g0/unit-2/index.ts";
import { unit3 as g03 } from "./courses/us-science-g0/unit-3/index.ts";
import { unit4 as g04 } from "./courses/us-science-g0/unit-4/index.ts";
import { unit5 as g05 } from "./courses/us-science-g0/unit-5/index.ts";
import { unit6 as g06 } from "./courses/us-science-g0/unit-6/index.ts";
import { unit7 as g07 } from "./courses/us-science-g0/unit-7/index.ts";
import { unit8 as g08 } from "./courses/us-science-g0/unit-8/index.ts";
import { unit1 as g11 } from "./courses/us-science-g1/unit-1/index.ts";
import { unit2 as g12 } from "./courses/us-science-g1/unit-2/index.ts";
import { unit3 as g13 } from "./courses/us-science-g1/unit-3/index.ts";
import { unit4 as g14 } from "./courses/us-science-g1/unit-4/index.ts";
import { unit5 as g15 } from "./courses/us-science-g1/unit-5/index.ts";
import { unit6 as g16 } from "./courses/us-science-g1/unit-6/index.ts";
import { unit7 as g17 } from "./courses/us-science-g1/unit-7/index.ts";
import { unit8 as g18 } from "./courses/us-science-g1/unit-8/index.ts";
import { unit1 as g21 } from "./courses/us-science-g2/unit-1/index.ts";
import { unit2 as g22 } from "./courses/us-science-g2/unit-2/index.ts";
import { unit3 as g23 } from "./courses/us-science-g2/unit-3/index.ts";
import { unit4 as g24 } from "./courses/us-science-g2/unit-4/index.ts";
import { unit5 as g25 } from "./courses/us-science-g2/unit-5/index.ts";
import { unit6 as g26 } from "./courses/us-science-g2/unit-6/index.ts";
import { unit7 as g27 } from "./courses/us-science-g2/unit-7/index.ts";
import { unit8 as g28 } from "./courses/us-science-g2/unit-8/index.ts";
import { validateUnit } from "./validate.ts";

describe("us-science figures", () => {
  it.each([
    ["prek unit-1", pk1],
    ["prek unit-2", pk2],
    ["prek unit-3", pk3],
    ["prek unit-4", pk4],
    ["prek unit-5", pk5],
    ["prek unit-6", pk6],
    ["prek unit-7", pk7],
    ["prek unit-8", pk8],
    ["g0 unit-1", g01],
    ["g0 unit-2", g02],
    ["g0 unit-3", g03],
    ["g0 unit-4", g04],
    ["g0 unit-5", g05],
    ["g0 unit-6", g06],
    ["g0 unit-7", g07],
    ["g0 unit-8", g08],
    ["g1 unit-1", g11],
    ["g1 unit-2", g12],
    ["g1 unit-3", g13],
    ["g1 unit-4", g14],
    ["g1 unit-5", g15],
    ["g1 unit-6", g16],
    ["g1 unit-7", g17],
    ["g1 unit-8", g18],
    ["g2 unit-1", g21],
    ["g2 unit-2", g22],
    ["g2 unit-3", g23],
    ["g2 unit-4", g24],
    ["g2 unit-5", g25],
    ["g2 unit-6", g26],
    ["g2 unit-7", g27],
    ["g2 unit-8", g28],
  ] as const)("%s validates", (_name, unit) => {
    expect(validateUnit(unit)).toEqual([]);
  });
});

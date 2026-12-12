import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, valuesTable, withFigure } from "../figures.ts";
import {
  fracOpQuestion,
  fracEqQuestion,
  simpQuestion,
  expandQuestion,
  factQuestion,
  openQuestion,
} from "./alg6.ts";

const C1: Question[] = [
  fracOpQuestion({
    id: "bank-u6-divf-s01-q01",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "x" },
      { num: "4", den: "x" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q02",
    difficulty: "foundation",
    fracs: [
      { num: "3", den: "a" },
      { num: "6", den: "a" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q03",
    difficulty: "foundation",
    fracs: [
      { num: "5", den: "x" },
      { num: "10", den: "y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q04",
    difficulty: "foundation",
    fracs: [
      { num: "4", den: "m" },
      { num: "2", den: "n" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q05",
    difficulty: "foundation",
    fracs: [
      { num: "6", den: "p" },
      { num: "3", den: "q" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q06",
    difficulty: "foundation",
    fracs: [
      { num: "8", den: "x" },
      { num: "4", den: "y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q07",
    difficulty: "foundation",
    fracs: [
      { num: "9", den: "a" },
      { num: "3", den: "b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q08",
    difficulty: "foundation",
    fracs: [
      { num: "10", den: "m" },
      { num: "5", den: "n" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q09",
    difficulty: "foundation",
    fracs: [
      { num: "12", den: "x" },
      { num: "6", den: "y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s01-q10",
    difficulty: "foundation",
    fracs: [
      { num: "15", den: "a" },
      { num: "5", den: "b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q01",
    difficulty: "foundation",
    fracs: [
      { num: "2x", den: "3" },
      { num: "4x", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q02",
    difficulty: "foundation",
    fracs: [
      { num: "3a", den: "4" },
      { num: "6a", den: "7" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q03",
    difficulty: "foundation",
    fracs: [
      { num: "5x", den: "2y" },
      { num: "10x", den: "3y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q04",
    difficulty: "foundation",
    fracs: [
      { num: "4m", den: "5n" },
      { num: "2m", den: "3n" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q05",
    difficulty: "foundation",
    fracs: [
      { num: "6a^2", den: "5b" },
      { num: "3a", den: "10b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q06",
    difficulty: "foundation",
    fracs: [
      { num: "8x^2", den: "3y" },
      { num: "4x", den: "9y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q07",
    difficulty: "foundation",
    fracs: [
      { num: "12p^2", den: "5q" },
      { num: "6p", den: "15q" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q08",
    difficulty: "foundation",
    fracs: [
      { num: "9a^2b", den: "4c" },
      { num: "3ab", den: "8c" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q09",
    difficulty: "foundation",
    fracs: [
      { num: "15x^3", den: "7y^2" },
      { num: "5x^2", den: "14y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s02-q10",
    difficulty: "foundation",
    fracs: [
      { num: "18m^2n", den: "5p" },
      { num: "6mn^2", den: "15p" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q01",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "x+1" },
      { num: "2x", den: "x+1" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q02",
    difficulty: "foundation",
    fracs: [
      { num: "a+2", den: "3" },
      { num: "2(a+2)", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q03",
    difficulty: "foundation",
    fracs: [
      { num: "2x", den: "x-3" },
      { num: "4x", den: "x-3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q04",
    difficulty: "foundation",
    fracs: [
      { num: "3a", den: "a+1" },
      { num: "6a", den: "a+1" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q05",
    difficulty: "foundation",
    fracs: [
      { num: "x+4", den: "2x" },
      { num: "3(x+4)", den: "4x" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q06",
    difficulty: "foundation",
    fracs: [
      { num: "5m", den: "m-2" },
      { num: "10m", den: "3(m-2)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q07",
    difficulty: "foundation",
    fracs: [
      { num: "2a(a+1)", den: "3b" },
      { num: "4a(a+1)", den: "9b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q08",
    difficulty: "foundation",
    fracs: [
      { num: "6x(x-2)", den: "5y" },
      { num: "3x(x-2)", den: "10y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q09",
    difficulty: "foundation",
    fracs: [
      { num: "4p(p+3)", den: "7q" },
      { num: "8p(p+3)", den: "21q" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s03-q10",
    difficulty: "foundation",
    fracs: [
      { num: "9a(a-2)", den: "4b^2" },
      { num: "3a(a-2)", den: "8b^2" },
    ],
    ops: ["/"],
  }),
];
const C2: Question[] = [
  fracOpQuestion({
    id: "bank-u6-divf-s04-q01",
    difficulty: "core",
    fracs: [
      { num: "x+2", den: "3" },
      { num: "x+2", den: "6" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q02",
    difficulty: "core",
    fracs: [
      { num: "2(x-1)", den: "5" },
      { num: "4(x-1)", den: "15" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q03",
    difficulty: "core",
    fracs: [
      { num: "3(x+4)", den: "2x" },
      { num: "6(x+4)", den: "5x" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q04",
    difficulty: "core",
    fracs: [
      { num: "5(a-2)", den: "3b" },
      { num: "10(a-2)", den: "9b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q05",
    difficulty: "core",
    fracs: [
      { num: "2(x+1)(x-3)", den: "5" },
      { num: "4(x+1)", den: "15" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q06",
    difficulty: "core",
    fracs: [
      { num: "3(a+2)(a-1)", den: "4" },
      { num: "6(a+2)", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q07",
    difficulty: "core",
    fracs: [
      { num: "4x(x+3)", den: "7(x-1)" },
      { num: "8x", den: "21(x-1)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q08",
    difficulty: "core",
    fracs: [
      { num: "5m(m-2)", den: "6(n+1)" },
      { num: "10m", den: "9(n+1)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q09",
    difficulty: "core",
    fracs: [
      { num: "6a(a+1)", den: "5(a-2)" },
      { num: "9a", den: "10(a-2)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s04-q10",
    difficulty: "core",
    fracs: [
      { num: "8x(x-4)", den: "3(x+2)" },
      { num: "4x", den: "9(x+2)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q01",
    difficulty: "core",
    fracs: [
      { num: "x^2-4", den: "x+2" },
      { num: "x-2", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q02",
    difficulty: "core",
    fracs: [
      { num: "x^2-9", den: "x+3" },
      { num: "x-3", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q03",
    difficulty: "core",
    fracs: [
      { num: "x^2+5x+6", den: "x+2" },
      { num: "x+3", den: "4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q04",
    difficulty: "core",
    fracs: [
      { num: "x^2-5x+6", den: "x-2" },
      { num: "x-3", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q05",
    difficulty: "core",
    fracs: [
      { num: "x^2+7x+12", den: "x+3" },
      { num: "x+4", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q06",
    difficulty: "core",
    fracs: [
      { num: "x^2-7x+12", den: "x-3" },
      { num: "x-4", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q07",
    difficulty: "core",
    fracs: [
      { num: "a^2+6a+8", den: "a+2" },
      { num: "a+4", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q08",
    difficulty: "core",
    fracs: [
      { num: "m^2-9m+20", den: "m-4" },
      { num: "m-5", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q09",
    difficulty: "core",
    fracs: [
      { num: "2x^2+7x+3", den: "2x+1" },
      { num: "2x+3", den: "6" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s05-q10",
    difficulty: "core",
    fracs: [
      { num: "3x^2-12", den: "x+2" },
      { num: "3(x-2)", den: "4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q01",
    difficulty: "core",
    fracs: [
      { num: "x^2-16", den: "x+4" },
      { num: "x-4", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q02",
    difficulty: "core",
    fracs: [
      { num: "x^2-25", den: "x-5" },
      { num: "x+5", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q03",
    difficulty: "core",
    fracs: [
      { num: "a^2-9", den: "a+3" },
      { num: "a-3", den: "4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q04",
    difficulty: "core",
    fracs: [
      { num: "4x^2-25", den: "2x+5" },
      { num: "2x-5", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q05",
    difficulty: "core",
    fracs: [
      { num: "9a^2-16", den: "3a-4" },
      { num: "3a+4", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q06",
    difficulty: "core",
    fracs: [
      { num: "25m^2-1", den: "5m+1" },
      { num: "5m-1", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q07",
    difficulty: "core",
    fracs: [
      { num: "x^2-y^2", den: "x-y" },
      { num: "x+y", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q08",
    difficulty: "core",
    fracs: [
      { num: "4a^2-9b^2", den: "2a-3b" },
      { num: "2a+3b", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q09",
    difficulty: "core",
    fracs: [
      { num: "16x^2-81", den: "4x+9" },
      { num: "4x-9", den: "6" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s06-q10",
    difficulty: "core",
    fracs: [
      { num: "49p^2-64q^2", den: "7p-8q" },
      { num: "7p+8q", den: "3" },
    ],
    ops: ["/"],
  }),
];
const C3: Question[] = [
  fracOpQuestion({
    id: "bank-u6-divf-s07-q01",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x" },
      { num: "4", den: "y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q02",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "a" },
      { num: "6", den: "b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "2" },
      { num: "3x", den: "4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q04",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "3y" },
      { num: "4x", den: "5y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "2" },
      { num: "x+1", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q06",
    difficulty: "challenge",
    fracs: [
      { num: "a-2", den: "a+1" },
      { num: "2(a-2)", den: "3(a+1)" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q07",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4", den: "x+2" },
      { num: "x-2", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q08",
    difficulty: "challenge",
    fracs: [
      { num: "x^2+5x+6", den: "x+2" },
      { num: "x+3", den: "4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q09",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-9", den: "a+3" },
      { num: "a-3", den: "5" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s07-q10",
    difficulty: "challenge",
    fracs: [
      { num: "4x^2-1", den: "2x+1" },
      { num: "2x-1", den: "6" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q01",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x+1" },
      { num: "2", den: "x+1" },
      { num: "4", den: "x" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q02",
    difficulty: "challenge",
    fracs: [
      { num: "2a", den: "a-3" },
      { num: "4", den: "a-3" },
      { num: "3", den: "a" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-9", den: "x+3" },
      { num: "x-3", den: "2" },
      { num: "1", den: "x" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q04",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-4", den: "a-2" },
      { num: "a+2", den: "3" },
      { num: "2", den: "a" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x^2+5x+6", den: "x+2" },
      { num: "x+3", den: "4" },
      { num: "2", den: "x+3" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q06",
    difficulty: "challenge",
    fracs: [
      { num: "m^2-16", den: "m+4" },
      { num: "m-4", den: "3" },
      { num: "2", den: "m" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q07",
    difficulty: "challenge",
    fracs: [
      { num: "2x^2+6x", den: "x+3" },
      { num: "2x", den: "5" },
      { num: "1", den: "x" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q08",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-25", den: "a+5" },
      { num: "a-5", den: "2" },
      { num: "3", den: "a" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q09",
    difficulty: "challenge",
    fracs: [
      { num: "3x^2-12", den: "x+2" },
      { num: "3(x-2)", den: "4" },
      { num: "2", den: "x" },
    ],
    ops: ["/", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-divf-s08-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-y^2", den: "x-y" },
      { num: "x+y", den: "2" },
      { num: "3", den: "x" },
    ],
    ops: ["/", "*"],
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q01",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x" },
      { num: "4", den: "x" },
    ],
    ops: ["/"],
    rhs: "3",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "3" },
      { num: "x+2", den: "6" },
    ],
    ops: ["/"],
    rhs: "2",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-9", den: "x+3" },
      { num: "x-3", den: "2" },
    ],
    ops: ["/"],
    rhs: "4",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q04",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4", den: "x-2" },
      { num: "x+2", den: "3" },
    ],
    ops: ["/"],
    rhs: "6",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x-2" },
      { num: "2", den: "x-2" },
    ],
    ops: ["/"],
    rhs: "3",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q06",
    difficulty: "challenge",
    fracs: [
      { num: "x^2+5x+6", den: "x+2" },
      { num: "x+3", den: "2" },
    ],
    ops: ["/"],
    rhs: "5",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q07",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-16", den: "x+4" },
      { num: "x-4", den: "3" },
    ],
    ops: ["/"],
    rhs: "6",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q08",
    difficulty: "challenge",
    fracs: [
      { num: "2x^2+6x", den: "x+3" },
      { num: "2x", den: "5" },
    ],
    ops: ["/"],
    rhs: "10",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q09",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-25", den: "x-5" },
      { num: "x+5", den: "4" },
    ],
    ops: ["/"],
    rhs: "8",
  }),
  fracEqQuestion({
    id: "bank-u6-divf-s09-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-1", den: "x+1" },
      { num: "x-1", den: "3" },
    ],
    ops: ["/"],
    rhs: "9",
  }),
];
const lesson610Content = {
  sections: [
    {
      heading: "Invert and multiply",
      body: "Dividing by a fraction is the same as multiplying by its reciprocal. Flip the second fraction, then proceed as for multiplication.",
      figure: tableFigure(
        [
          {
            title: "Example: $\\frac{2}{3}\\div\\frac{4}{5}$",
            columns: ["Step", "Working"],
            rows: [
              ["Invert", "$\\frac{2}{3}\\times\\frac{5}{4}$"],
              ["Multiply", "$\\frac{10}{12}$"],
              ["Simplify", "$\\frac56$"],
            ],
          },
        ],
        "Division becomes multiplication by the reciprocal.",
      ),
    },
    {
      heading: "Watch the exclusions",
      body: "The flipped fraction brings its own denominator into play; every original denominator still contributes restrictions.",
    },
    {
      heading: "Simplify before solving",
      body: "In equations like $\\frac{x+2}{3}\\div\\frac{x+2}{6}=2$ the variable cancels immediately — simplify first, then interpret the result.",
    },
  ],
  keyFormulas: [
    {
      name: "Division rule",
      statement:
        "$\\frac{A}{B}\\div\\frac{C}{D}=\\frac{A}{B}\\times\\frac{D}{C}$",
    },
    { name: "Difference of squares", statement: "$a^2-b^2=(a-b)(a+b)$." },
    {
      name: "Restrictions",
      statement: "Exclude zeros of every original denominator.",
    },
  ],
  workedExample: {
    problem: "Simplify $\\frac{x^2-4}{x-2}\\div\\frac{x+2}{3}$.",
    solution:
      "Reciprocal: $\\frac{(x-2)(x+2)}{x-2}\\times\\frac{3}{x+2}$. Cancel $(x-2)$ and $(x+2)$: result $3$, with $x\\neq2,-2$.",
    figure: valuesTable("D(x)", [0, 3, 5], [3, 3, 3], {
      title: "Values of $\\frac{x^2-4}{x-2}\\div\\frac{x+2}{3}$",
      caption: "Every value is $3$ — the quotient simplifies to $3$.",
    }),
  },
};

const eqStep = (
  reasoning: string,
  working: string,
  markCode: "M" | "A" | "R",
  marks = 1,
) => ({
  reasoning,
  working,
  markCode,
  marks,
});

C1.push(
  withFigure(
    openQuestion({
      id: "bank-u6-divf-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $\\frac{6x}{5}\\div\\frac{2x}{15}$ for different $x$. Write the quotient in its simplest form.",
      steps: [
        eqStep(
          "Multiply by the reciprocal: $\\frac{6x}{5}\\times\\frac{15}{2x}$.",
          "$\\frac{6x\\times15}{5\\times2x}$",
          "M",
        ),
        eqStep("Cancel common factors.", "$9$", "A"),
      ],
      finalAnswer: "$9$",
      commonErrors: [
        "Dividing the numerators and denominators separately instead of multiplying by the reciprocal.",
      ],
    }),
    valuesTable("D(x)", [1, 2, 4], [9, 9, 9], {
      title: "Values of $\\frac{6x}{5}\\div\\frac{2x}{15}$",
      caption: "Every value is $9$ — the quotient simplifies to $9$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-divf-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $\\frac{x^2-9}{x-3}\\div\\frac{x+3}{x+1}$ and of $x+1$. Write the quotient in its simplest form.",
      steps: [
        eqStep(
          "Factorise and invert: $\\frac{(x-3)(x+3)}{x-3}\\times\\frac{x+1}{x+3}$.",
          "$\\frac{(x-3)(x+3)(x+1)}{(x-3)(x+3)}$",
          "M",
        ),
        eqStep("Cancel $(x-3)$ and $(x+3)$.", "$x+1$", "A"),
      ],
      finalAnswer: "$x+1$",
      commonErrors: [
        "Dividing by $\\frac{x+3}{x+1}$ without inverting it first.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of the quotient and $x+1$",
          columns: ["$x$", "Quotient", "$x+1$"],
          rows: [
            ["0", "1", "1"],
            ["4", "5", "5"],
            ["6", "7", "7"],
          ],
        },
      ],
      "The columns agree wherever the quotient is defined.",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-divf-fig-q03",
      difficulty: "core",
      stem: "The table shows values of $\\frac{x+2}{x+5}\\div\\frac{x+2}{x+5}$ for different $x$. What is the value of the expression?",
      steps: [
        eqStep(
          "A quantity divided by itself equals $1$ wherever it is defined.",
          "$1$",
          "M",
        ),
        eqStep("State the restrictions $x\\neq-5,-2$.", "$1$", "A"),
      ],
      finalAnswer: "$1$",
      commonErrors: [
        "Cancelling to get $0$ — division of identical nonzero expressions gives $1$.",
      ],
    }),
    valuesTable("E(x)", [0, 1, 3], [1, 1, 1], {
      title: "Values of $\\frac{x+2}{x+5}\\div\\frac{x+2}{x+5}$",
      caption: "Every value is $1$.",
    }),
  ),
);

export const lesson610: Lesson = {
  id: "bank-u6-divf",
  code: "6-10",
  title: "Dividing Algebraic Fractions",
  goal: "I CAN divide algebraic fractions by multiplying by the reciprocal, factorising, cancelling and stating restrictions.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Reciprocal",
      definition: "For $\\frac{a}{b}$ the reciprocal is $\\frac{b}{a}$.",
    },
    {
      term: "Complex fraction",
      definition:
        "A fraction whose numerator or denominator is itself a fraction.",
    },
    {
      term: "Restrictions",
      definition: "Values of the variable that make a denominator zero.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-divf-c1",
      title: "Division as reciprocal multiplication",
      skill:
        "Replace division by multiplication by the reciprocal: $\frac{A}{B}\div\frac{C}{D}=\frac{A}{B}\times\frac{D}{C}$.",
      lesson: lesson610Content,
      questions: C1,
    },
    {
      id: "bank-u6-divf-c2",
      title: "Factorising quadratics and difference of squares",
      skill:
        "Factorise every numerator and denominator, then cancel common factors.",
      lesson: lesson610Content,
      questions: C2,
    },
    {
      id: "bank-u6-divf-c3",
      title: "Equations involving division",
      skill:
        "In equations, simplify first — many fraction expressions collapse to a constant.",
      lesson: lesson610Content,
      questions: C3,
    },
  ],
};

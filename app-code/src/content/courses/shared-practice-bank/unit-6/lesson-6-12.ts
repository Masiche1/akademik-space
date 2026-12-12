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
    id: "bank-u6-subf-s01-q01",
    difficulty: "foundation",
    fracs: [
      { num: "5", den: "x" },
      { num: "2", den: "x" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q02",
    difficulty: "foundation",
    fracs: [
      { num: "8", den: "a" },
      { num: "3", den: "a" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q03",
    difficulty: "foundation",
    fracs: [
      { num: "7x", den: "y" },
      { num: "2x", den: "y" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q04",
    difficulty: "foundation",
    fracs: [
      { num: "9", den: "2x" },
      { num: "4", den: "2x" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q05",
    difficulty: "foundation",
    fracs: [
      { num: "7a", den: "3b" },
      { num: "2a", den: "3b" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q06",
    difficulty: "foundation",
    fracs: [
      { num: "5x+3", den: "x" },
      { num: "2x+1", den: "x" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q07",
    difficulty: "foundation",
    fracs: [
      { num: "8a-2", den: "a" },
      { num: "3a+4", den: "a" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q08",
    difficulty: "foundation",
    fracs: [
      { num: "5x+3", den: "x+1" },
      { num: "2x-1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q09",
    difficulty: "foundation",
    fracs: [
      { num: "4a^2+3a", den: "a+1" },
      { num: "2a^2-a", den: "a+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s01-q10",
    difficulty: "foundation",
    fracs: [
      { num: "5x^2+3x-2", den: "x-2" },
      { num: "2x^2-x+4", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q01",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "2" },
      { num: "x", den: "3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q02",
    difficulty: "foundation",
    fracs: [
      { num: "a", den: "3" },
      { num: "a", den: "4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q03",
    difficulty: "foundation",
    fracs: [
      { num: "3x", den: "5" },
      { num: "x", den: "10" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q04",
    difficulty: "foundation",
    fracs: [
      { num: "5a", den: "6" },
      { num: "a", den: "4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q05",
    difficulty: "foundation",
    fracs: [
      { num: "x+1", den: "2" },
      { num: "x-1", den: "3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q06",
    difficulty: "foundation",
    fracs: [
      { num: "2a+1", den: "3" },
      { num: "a-2", den: "6" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q07",
    difficulty: "foundation",
    fracs: [
      { num: "3x-2", den: "4" },
      { num: "x+5", den: "8" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q08",
    difficulty: "foundation",
    fracs: [
      { num: "4y+3", den: "5" },
      { num: "2y-1", den: "10" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q09",
    difficulty: "foundation",
    fracs: [
      { num: "2a+3", den: "3" },
      { num: "a-1", den: "4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s02-q10",
    difficulty: "foundation",
    fracs: [
      { num: "5x+2", den: "6" },
      { num: "2x-4", den: "9" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q01",
    difficulty: "foundation",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "y" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q02",
    difficulty: "foundation",
    fracs: [
      { num: "3", den: "a" },
      { num: "2", den: "b" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q03",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "y" },
      { num: "y", den: "x" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q04",
    difficulty: "foundation",
    fracs: [
      { num: "3", den: "x" },
      { num: "2", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q05",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "a+1" },
      { num: "1", den: "a" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q06",
    difficulty: "foundation",
    fracs: [
      { num: "4", den: "x-1" },
      { num: "2", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q07",
    difficulty: "foundation",
    fracs: [
      { num: "2x", den: "x+2" },
      { num: "1", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q08",
    difficulty: "foundation",
    fracs: [
      { num: "4a", den: "a+1" },
      { num: "2a", den: "a-1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q09",
    difficulty: "foundation",
    fracs: [
      { num: "x+2", den: "x" },
      { num: "x-1", den: "x+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s03-q10",
    difficulty: "foundation",
    fracs: [
      { num: "3x+1", den: "x+1" },
      { num: "2x-1", den: "x-1" },
    ],
    ops: ["-"],
  }),
];
const C2: Question[] = [
  fracOpQuestion({
    id: "bank-u6-subf-s04-q01",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x+2" },
      { num: "1", den: "x+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q02",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x+1" },
      { num: "2", den: "x+2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q03",
    difficulty: "core",
    fracs: [
      { num: "2", den: "2x+1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q04",
    difficulty: "core",
    fracs: [
      { num: "3x", den: "x-3" },
      { num: "x", den: "x+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q05",
    difficulty: "core",
    fracs: [
      { num: "2x+1", den: "x+2" },
      { num: "x-1", den: "x+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q06",
    difficulty: "core",
    fracs: [
      { num: "4a", den: "a+2" },
      { num: "2a", den: "a+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q07",
    difficulty: "core",
    fracs: [
      { num: "2a+1", den: "a-2" },
      { num: "a-3", den: "a+2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q08",
    difficulty: "core",
    fracs: [
      { num: "3x-2", den: "2x+1" },
      { num: "x+4", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q09",
    difficulty: "core",
    fracs: [
      { num: "4x+1", den: "x+4" },
      { num: "2x-3", den: "x-4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s04-q10",
    difficulty: "core",
    fracs: [
      { num: "3a+2", den: "3a+1" },
      { num: "a-1", den: "2a-1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q01",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2" },
      { num: "1", den: "x" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q02",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x^2-1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q03",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2-4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q04",
    difficulty: "core",
    fracs: [
      { num: "4", den: "a^2-9" },
      { num: "2", den: "a+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q05",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2+3x" },
      { num: "1", den: "x+3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q06",
    difficulty: "core",
    fracs: [
      { num: "3", den: "a^2+5a+6" },
      { num: "1", den: "a+2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q07",
    difficulty: "core",
    fracs: [
      { num: "4", den: "x^2-5x+6" },
      { num: "2", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q08",
    difficulty: "core",
    fracs: [
      { num: "5", den: "x^2-4x+4" },
      { num: "2", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q09",
    difficulty: "core",
    fracs: [
      { num: "2", den: "a^2-4" },
      { num: "1", den: "a^2+4a+4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s05-q10",
    difficulty: "core",
    fracs: [
      { num: "4", den: "x^2-9" },
      { num: "2", den: "x^2+6x+9" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q01",
    difficulty: "core",
    fracs: [
      { num: "5x", den: "x^2+1" },
      { num: "2x", den: "x^2+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q02",
    difficulty: "core",
    fracs: [
      { num: "4", den: "x^2+1" },
      { num: "1", den: "x^2+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q03",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x^2" },
      { num: "1", den: "x^2+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q04",
    difficulty: "core",
    fracs: [
      { num: "x", den: "x^2-1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q05",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2+2x+1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q06",
    difficulty: "core",
    fracs: [
      { num: "x+1", den: "x^2-4" },
      { num: "2", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q07",
    difficulty: "core",
    fracs: [
      { num: "3x", den: "x^2-4" },
      { num: "x", den: "x+2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q08",
    difficulty: "core",
    fracs: [
      { num: "4", den: "x^2-2x" },
      { num: "2", den: "x^2-4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q09",
    difficulty: "core",
    fracs: [
      { num: "x+2", den: "x^2+3x+2" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s06-q10",
    difficulty: "core",
    fracs: [
      { num: "3x+1", den: "x^2-1" },
      { num: "x-2", den: "x^2+2x+1" },
    ],
    ops: ["-"],
  }),
];
const C3: Question[] = [
  fracOpQuestion({
    id: "bank-u6-subf-s07-q01",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x" },
      { num: "2", den: "x^2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q02",
    difficulty: "challenge",
    fracs: [
      { num: "5", den: "x^2" },
      { num: "2", den: "x^3" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x+1" },
      { num: "1", den: "x^2-1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q04",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x-1" },
      { num: "2", den: "x^2-1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x^2-4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q06",
    difficulty: "challenge",
    fracs: [
      { num: "3x", den: "x^2-4" },
      { num: "2", den: "x^2+4x+4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q07",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x^2-4" },
      { num: "1", den: "x^2-4x+4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q08",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x^2-9" },
      { num: "1", den: "x^2+6x+9" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q09",
    difficulty: "challenge",
    fracs: [
      { num: "3x+1", den: "x^2-5x+6" },
      { num: "x-2", den: "x^2-4" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s07-q10",
    difficulty: "challenge",
    fracs: [
      { num: "4", den: "x^2-1" },
      { num: "2x", den: "x^2+2x+1" },
    ],
    ops: ["-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q01",
    difficulty: "challenge",
    fracs: [
      { num: "6", den: "x" },
      { num: "2", den: "x" },
      { num: "1", den: "x" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q02",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "x+1" },
      { num: "1", den: "x+2" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q03",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "a" },
      { num: "2", den: "a+1" },
      { num: "1", den: "a-1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q04",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x-1" },
      { num: "2", den: "x" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q05",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x+1" },
      { num: "x", den: "x-1" },
      { num: "1", den: "x^2-1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q06",
    difficulty: "challenge",
    fracs: [
      { num: "4", den: "x^2-1" },
      { num: "1", den: "x-1" },
      { num: "2", den: "x+1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q07",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x^2" },
      { num: "2", den: "x" },
      { num: "1", den: "x+1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q08",
    difficulty: "challenge",
    fracs: [
      { num: "4", den: "a^2-4" },
      { num: "2", den: "a-2" },
      { num: "1", den: "a+2" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q09",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x^2-1" },
      { num: "2", den: "x+1" },
      { num: "1", den: "x-1" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s08-q10",
    difficulty: "challenge",
    fracs: [
      { num: "3x", den: "x^2-4" },
      { num: "2", den: "x^2+4x+4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["-", "-"],
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q01",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x" },
      { num: "2", den: "x+1" },
    ],
    ops: ["-"],
    stem: "Simplify $\\frac{3}{x}-\\frac{2}{x+1}$. State all values of $x$ that are not permitted.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q02",
    difficulty: "challenge",
    fracs: [
      { num: "2x+3", den: "x-1" },
      { num: "x-2", den: "x+1" },
    ],
    ops: ["-"],
    stem: "Given $A=\\frac{2x+3}{x-1}$ and $B=\\frac{x-2}{x+1}$, find $A-B$.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q03",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x-1" },
      { num: "5x+3", den: "x^2-1" },
    ],
    ops: ["-"],
    stem: "The difference between two algebraic fractions is $\\frac{5x+3}{x^2-1}$. The first fraction is $\\frac{3}{x-1}$. Find the second fraction.",
  }),
  openQuestion({
    id: "bank-u6-subf-s09-q04",
    difficulty: "challenge",
    stem: "A learner claims $\\frac{1}{x}-\\frac{1}{x+1}=\\frac{0}{2x+1}$. Explain the error and find the correct answer.",
    steps: [
      {
        reasoning:
          "The error is subtracting denominators as well as numerators; use a common denominator instead.",
        working: "\\frac{1}{x}-\\frac{1}{x+1}\\neq\\frac{0}{2x+1}",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning: "LCD is $x(x+1)$: $\\frac{x+1}{x(x+1)}-\\frac{x}{x(x+1)}$.",
        working: "\\frac{x+1}{x(x+1)}-\\frac{x}{x(x+1)}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "Subtract the entire second numerator: $\\frac{(x+1)-x}{x(x+1)}=\\frac{1}{x(x+1)}$.",
        working: "\\frac{1}{x(x+1)}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "\\frac{1}{x(x+1)}",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q05",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x^2-4" },
      { num: "1", den: "x+2" },
    ],
    ops: ["-"],
    stem: "Simplify $\\frac{2x}{x^2-4}-\\frac{1}{x+2}$. State all excluded values.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x-3" },
      { num: "1", den: "x+3" },
    ],
    ops: ["-"],
    stem: "Given $f(x)=\\frac{2}{x-3}$ and $g(x)=\\frac{1}{x+3}$, find and simplify $f(x)-g(x)$.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q07",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x^2-1" },
      { num: "x-1", den: "x^2+2x+1" },
    ],
    ops: ["-"],
    stem: "Simplify $\\frac{x+1}{x^2-1}-\\frac{x-1}{x^2+2x+1}$.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q08",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "x+2" },
    ],
    ops: ["-"],
    stem: "A machine completes $\\frac{1}{x}$ of a task per hour, while another completes $\\frac{1}{x+2}$ of the task per hour. Express the difference in their hourly work rates as a single algebraic fraction.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q09",
    difficulty: "challenge",
    fracs: [
      { num: "3x", den: "x^2-1" },
      { num: "2", den: "x^2+2x+1" },
    ],
    ops: ["-"],
    stem: "Simplify and factorise the numerator: $\\frac{3x}{x^2-1}-\\frac{2}{x^2+2x+1}$.",
  }),
  fracOpQuestion({
    id: "bank-u6-subf-s09-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x-2" },
      { num: "2x-1", den: "x+2" },
    ],
    ops: ["-"],
    stem: "Given $P=\\frac{x+2}{x-2}$ and $Q=\\frac{2x-1}{x+2}$, find $P-Q$, and state its restrictions.",
  }),
];
const lesson612Content = {
  sections: [
    {
      heading: "The whole numerator is subtracted",
      body: "After finding the LCD, compute $\\frac{A}{L}-\\frac{B}{L}=\\frac{A-B}{L}$ where $B$ keeps all its terms and signs inside the subtraction.",
      figure: tableFigure(
        [
          {
            title: "Example: $\\frac{3}{x}-\\frac{1}{x+1}$",
            columns: ["Step", "Working"],
            rows: [
              ["LCD", "$x(x+1)$"],
              ["Rewrite", "$\\frac{3(x+1)}{x(x+1)}-\\frac{x}{x(x+1)}$"],
              ["Subtract", "$\\frac{3x+3-x}{x(x+1)}$"],
              ["Simplify", "$\\frac{2x+3}{x(x+1)}$"],
            ],
          },
        ],
        "Every term of the second numerator is subtracted.",
      ),
    },
    {
      heading: "Factor before cancelling",
      body: "Combine first, then factorise the resulting numerator — only then look for common factors with the denominator.",
    },
    {
      heading: "Check the sign",
      body: "A common slip is forgetting to negate every term of the second numerator.",
    },
  ],
  keyFormulas: [
    {
      name: "Subtraction rule",
      statement: "$\\frac{a}{d}-\\frac{b}{d}=\\frac{a-b}{d}$",
    },
    {
      name: "Common denominator",
      statement: "$\\frac{a}{b}-\\frac{c}{d}=\\frac{ad-bc}{bd}$",
    },
    {
      name: "Restrictions",
      statement: "Exclude zeros of every original denominator.",
    },
  ],
  workedExample: {
    problem: "Simplify $\\frac{3}{x}-\\frac{1}{x+1}$.",
    solution:
      "LCD $x(x+1)$: $\\frac{3(x+1)-x}{x(x+1)}=\\frac{2x+3}{x(x+1)}$, with $x\\neq0,-1$.",
    figure: valuesTable("D(x)", [1, 2], [2.5, "$\\frac{7}{6}$"], {
      title: "Values of $\\frac{3}{x}-\\frac{1}{x+1}$",
      caption: "The difference equals $\\frac{2x+3}{x(x+1)}$.",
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
      id: "bank-u6-subf-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $\\frac{7}{x}-\\frac{3}{x}$ for different $x$. Write the difference in its simplest form.",
      steps: [
        eqStep(
          "Like denominators: subtract the numerators only.",
          "$\\frac{7-3}{x}$",
          "M",
        ),
        eqStep("Simplify.", "$\\frac{4}{x}$", "A"),
      ],
      finalAnswer: "$\\frac{4}{x}$",
      commonErrors: [
        "Writing $\\frac{7-3}{x-x}$ — denominators are never subtracted.",
      ],
    }),
    valuesTable("D(x)", [1, 2, 4], [4, 2, 1], {
      title: "Values of $\\frac{7}{x}-\\frac{3}{x}$",
      caption: "Each value equals $\\frac{4}{x}$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-subf-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $\\frac{2}{x}-\\frac{1}{x+2}$ and of $\\frac{x+4}{x(x+2)}$. Write the difference in its simplest form.",
      steps: [
        eqStep(
          "LCD $x(x+2)$: $\\frac{2(x+2)-x}{x(x+2)}$.",
          "$\\frac{2x+4-x}{x(x+2)}$",
          "M",
        ),
        eqStep("Simplify the numerator.", "$\\frac{x+4}{x(x+2)}$", "A"),
      ],
      finalAnswer: "$\\frac{x+4}{x(x+2)}$",
      commonErrors: [
        "Writing $\\frac{2-1}{x-(x+2)}$ — find the LCD and subtract whole numerators.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of the difference and $\\frac{x+4}{x(x+2)}$",
          columns: ["$x$", "Difference", "Simplified"],
          rows: [
            ["1", "1", "1"],
            ["2", "$\\frac{1}{2}$", "$\\frac{1}{2}$"],
          ],
        },
      ],
      "The columns agree wherever both expressions are defined.",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-subf-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $\\frac{2x+1}{x-1}-\\frac{x}{x-1}$ for different $x$. Write the difference in its simplest form.",
      steps: [
        eqStep(
          "Like denominators: subtract the numerators, keeping signs.",
          "$\\frac{(2x+1)-x}{x-1}$",
          "M",
        ),
        eqStep("Simplify.", "$\\frac{x+1}{x-1}$", "A"),
      ],
      finalAnswer: "$\\frac{x+1}{x-1}$",
      commonErrors: [
        "Writing $\\frac{2x+1-x}{x-1}$ incorrectly — the whole numerator $x$ is subtracted, but $2x+1-x$ still gives $x+1$; the real error is dropping the bracket around $x$ when it has several terms.",
      ],
    }),
    valuesTable("D(x)", [2, 3, 5], [3, 2, "$\\frac{3}{2}$"], {
      title: "Values of $\\frac{2x+1}{x-1}-\\frac{x}{x-1}$",
      caption: "Each value equals $\\frac{x+1}{x-1}$.",
    }),
  ),
);

export const lesson612: Lesson = {
  id: "bank-u6-subf",
  code: "6-12",
  title: "Subtracting Algebraic Fractions",
  goal: "I CAN subtract algebraic fractions using a common denominator, applying the minus sign to the whole second numerator.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Lowest common denominator (LCD)",
      definition: "The smallest expression divisible by every denominator.",
    },
    {
      term: "Subtracting numerators",
      definition:
        "The minus sign applies to every term of the second numerator.",
    },
    {
      term: "Restrictions",
      definition: "Values of the variable that make a denominator zero.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-subf-c1",
      title: "Same and different denominators",
      skill: "With the same denominator, subtract the numerators only.",
      lesson: lesson612Content,
      questions: C1,
    },
    {
      id: "bank-u6-subf-c2",
      title: "The minus sign rule",
      skill:
        "Always obtain a common denominator first, then subtract the entire second numerator.",
      lesson: lesson612Content,
      questions: C2,
    },
    {
      id: "bank-u6-subf-c3",
      title: "Complex denominators",
      skill:
        "Writing $\frac{a}{b}-\frac{c}{d}=\frac{a-c}{b-d}$ is a classic error.",
      lesson: lesson612Content,
      questions: C3,
    },
  ],
};

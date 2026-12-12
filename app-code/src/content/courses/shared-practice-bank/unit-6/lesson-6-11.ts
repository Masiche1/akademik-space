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
    id: "bank-u6-addf-s01-q01",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "x" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q02",
    difficulty: "foundation",
    fracs: [
      { num: "4", den: "a" },
      { num: "5", den: "a" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q03",
    difficulty: "foundation",
    fracs: [
      { num: "3x", den: "y" },
      { num: "2x", den: "y" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q04",
    difficulty: "foundation",
    fracs: [
      { num: "5", den: "2x" },
      { num: "3", den: "2x" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q05",
    difficulty: "foundation",
    fracs: [
      { num: "2a", den: "3b" },
      { num: "4a", den: "3b" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q06",
    difficulty: "foundation",
    fracs: [
      { num: "x+1", den: "x" },
      { num: "2x+3", den: "x" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q07",
    difficulty: "foundation",
    fracs: [
      { num: "3a-2", den: "a" },
      { num: "5a+4", den: "a" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q08",
    difficulty: "foundation",
    fracs: [
      { num: "2x+3", den: "x+1" },
      { num: "x-2", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q09",
    difficulty: "foundation",
    fracs: [
      { num: "a^2+2a", den: "a+1" },
      { num: "3a^2-a", den: "a+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s01-q10",
    difficulty: "foundation",
    fracs: [
      { num: "2x^2+3x-1", den: "x-2" },
      { num: "x^2-4x+5", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q01",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "2" },
      { num: "x", den: "3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q02",
    difficulty: "foundation",
    fracs: [
      { num: "a", den: "3" },
      { num: "a", den: "4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q03",
    difficulty: "foundation",
    fracs: [
      { num: "2x", den: "5" },
      { num: "x", den: "10" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q04",
    difficulty: "foundation",
    fracs: [
      { num: "3a", den: "4" },
      { num: "a", den: "6" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q05",
    difficulty: "foundation",
    fracs: [
      { num: "x+1", den: "2" },
      { num: "x-1", den: "3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q06",
    difficulty: "foundation",
    fracs: [
      { num: "2a+1", den: "3" },
      { num: "a-2", den: "6" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q07",
    difficulty: "foundation",
    fracs: [
      { num: "3x-2", den: "4" },
      { num: "x+5", den: "8" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q08",
    difficulty: "foundation",
    fracs: [
      { num: "2y+3", den: "5" },
      { num: "3y-1", den: "10" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q09",
    difficulty: "foundation",
    fracs: [
      { num: "a+2", den: "3" },
      { num: "2a-1", den: "4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s02-q10",
    difficulty: "foundation",
    fracs: [
      { num: "3x+2", den: "6" },
      { num: "5x-4", den: "9" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q01",
    difficulty: "foundation",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "y" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q02",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "a" },
      { num: "3", den: "b" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q03",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "y" },
      { num: "y", den: "x" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q04",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q05",
    difficulty: "foundation",
    fracs: [
      { num: "1", den: "a+1" },
      { num: "2", den: "a" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q06",
    difficulty: "foundation",
    fracs: [
      { num: "3", den: "x-1" },
      { num: "2", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q07",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "x+2" },
      { num: "2", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q08",
    difficulty: "foundation",
    fracs: [
      { num: "2a", den: "a+1" },
      { num: "3a", den: "a-1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q09",
    difficulty: "foundation",
    fracs: [
      { num: "x+1", den: "x" },
      { num: "x-2", den: "x+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s03-q10",
    difficulty: "foundation",
    fracs: [
      { num: "2x-1", den: "x+1" },
      { num: "3x+2", den: "x-1" },
    ],
    ops: ["+"],
  }),
];
const C2: Question[] = [
  fracOpQuestion({
    id: "bank-u6-addf-s04-q01",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x+2" },
      { num: "1", den: "x+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q02",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x+1" },
      { num: "3", den: "x+2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q03",
    difficulty: "core",
    fracs: [
      { num: "3", den: "2x+1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q04",
    difficulty: "core",
    fracs: [
      { num: "x", den: "x-3" },
      { num: "2x", den: "x+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q05",
    difficulty: "core",
    fracs: [
      { num: "2x+1", den: "x+2" },
      { num: "x-1", den: "x+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q06",
    difficulty: "core",
    fracs: [
      { num: "3a", den: "a+2" },
      { num: "2a", den: "a+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q07",
    difficulty: "core",
    fracs: [
      { num: "a+1", den: "a-2" },
      { num: "2a-3", den: "a+2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q08",
    difficulty: "core",
    fracs: [
      { num: "2x-3", den: "2x+1" },
      { num: "x+4", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q09",
    difficulty: "core",
    fracs: [
      { num: "3x+1", den: "x+4" },
      { num: "2x-5", den: "x-4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s04-q10",
    difficulty: "core",
    fracs: [
      { num: "2a+3", den: "3a+1" },
      { num: "a-2", den: "2a-1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q01",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x^2" },
      { num: "2", den: "x" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q02",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x^2-1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q03",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x^2-4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q04",
    difficulty: "core",
    fracs: [
      { num: "3", den: "a^2-9" },
      { num: "2", den: "a+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q05",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x^2+3x" },
      { num: "2", den: "x+3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q06",
    difficulty: "core",
    fracs: [
      { num: "2", den: "a^2+5a+6" },
      { num: "1", den: "a+2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q07",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2-5x+6" },
      { num: "1", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q08",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x^2-4x+4" },
      { num: "3", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q09",
    difficulty: "core",
    fracs: [
      { num: "1", den: "a^2-4" },
      { num: "2", den: "a^2+4a+4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s05-q10",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2-9" },
      { num: "2", den: "x^2+6x+9" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q01",
    difficulty: "core",
    fracs: [
      { num: "x", den: "x^2+1" },
      { num: "2x", den: "x^2+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q02",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x^2+1" },
      { num: "2", den: "x^2+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q03",
    difficulty: "core",
    fracs: [
      { num: "1", den: "x^2" },
      { num: "1", den: "x^2+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q04",
    difficulty: "core",
    fracs: [
      { num: "x", den: "x^2-1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q05",
    difficulty: "core",
    fracs: [
      { num: "2", den: "x^2+2x+1" },
      { num: "1", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q06",
    difficulty: "core",
    fracs: [
      { num: "x+1", den: "x^2-4" },
      { num: "2", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q07",
    difficulty: "core",
    fracs: [
      { num: "2x", den: "x^2-4" },
      { num: "x", den: "x+2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q08",
    difficulty: "core",
    fracs: [
      { num: "3", den: "x^2-2x" },
      { num: "2", den: "x^2-4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q09",
    difficulty: "core",
    fracs: [
      { num: "x+2", den: "x^2+3x+2" },
      { num: "1", den: "x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s06-q10",
    difficulty: "core",
    fracs: [
      { num: "2x+1", den: "x^2-1" },
      { num: "x-2", den: "x^2+2x+1" },
    ],
    ops: ["+"],
  }),
];
const C3: Question[] = [
  fracOpQuestion({
    id: "bank-u6-addf-s07-q01",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "2", den: "x^2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q02",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x^2" },
      { num: "2", den: "x^3" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x+1" },
      { num: "1", den: "x^2-1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q04",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x-1" },
      { num: "3", den: "x^2-1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x^2-4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x^2-4" },
      { num: "3", den: "x^2+4x+4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q07",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x^2-4" },
      { num: "2", den: "x^2-4x+4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q08",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x^2-9" },
      { num: "2", den: "x^2+6x+9" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q09",
    difficulty: "challenge",
    fracs: [
      { num: "2x+1", den: "x^2-5x+6" },
      { num: "x-1", den: "x^2-4" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s07-q10",
    difficulty: "challenge",
    fracs: [
      { num: "3", den: "x^2-1" },
      { num: "2x", den: "x^2+2x+1" },
    ],
    ops: ["+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q01",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "2", den: "x" },
      { num: "3", den: "x" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q02",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "x+1" },
      { num: "1", den: "x+2" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q03",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "a" },
      { num: "3", den: "a+1" },
      { num: "1", den: "a-1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q04",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x-1" },
      { num: "2", den: "x" },
      { num: "3", den: "x+1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x+1" },
      { num: "2x", den: "x-1" },
      { num: "1", den: "x^2-1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x^2-1" },
      { num: "1", den: "x-1" },
      { num: "3", den: "x+1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q07",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x^2" },
      { num: "2", den: "x" },
      { num: "3", den: "x+1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q08",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "a^2-4" },
      { num: "3", den: "a-2" },
      { num: "1", den: "a+2" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q09",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x^2-1" },
      { num: "2", den: "x+1" },
      { num: "3", den: "x-1" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s08-q10",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x^2-4" },
      { num: "3", den: "x^2+4x+4" },
      { num: "1", den: "x-2" },
    ],
    ops: ["+", "+"],
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q01",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "x+1" },
    ],
    ops: ["+"],
    stem: "Simplify $\\frac{2}{x}+\\frac{3}{x+1}$. State the values of $x$ that are not permitted.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x-1" },
      { num: "2x-3", den: "x+1" },
    ],
    ops: ["+"],
    stem: "Given $A=\\frac{x+2}{x-1}$ and $B=\\frac{2x-3}{x+1}$, find $A+B$.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q03",
    difficulty: "challenge",
    fracs: [
      { num: "5x+1", den: "x^2-1" },
      { num: "2", den: "x-1" },
    ],
    ops: ["-"],
    stem: "The sum of two algebraic fractions is $\\frac{5x+1}{x^2-1}$. One fraction is $\\frac{2}{x-1}$. Find the other fraction.",
  }),
  openQuestion({
    id: "bank-u6-addf-s09-q04",
    difficulty: "challenge",
    stem: "A learner claims $\\frac{1}{x}+\\frac{1}{x+1}=\\frac{2}{2x+1}$. Explain the error and give the correct answer.",
    steps: [
      {
        reasoning:
          "The error is adding the numerators and denominators separately; denominators cannot be added.",
        working: "\\frac{1}{x}+\\frac{1}{x+1}\\neq\\frac{2}{2x+1}",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning:
          "Use the LCD $x(x+1)$: $\\frac{x+1}{x(x+1)}+\\frac{x}{x(x+1)}$.",
        working: "\\frac{x+1}{x(x+1)}+\\frac{x}{x(x+1)}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Combine the numerators over the common denominator.",
        working: "\\frac{2x+1}{x(x+1)}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "\\frac{2x+1}{x(x+1)}",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x^2-4" },
      { num: "2", den: "x+2" },
    ],
    ops: ["+"],
    stem: "Simplify $\\frac{x}{x^2-4}+\\frac{2}{x+2}$. State all excluded values.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q06",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x-2" },
      { num: "2", den: "x+2" },
    ],
    ops: ["+"],
    stem: "Given $f(x)=\\frac{1}{x-2}$ and $g(x)=\\frac{2}{x+2}$, find and simplify $f(x)+g(x)$.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q07",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x^2-1" },
      { num: "x-1", den: "x^2+2x+1" },
    ],
    ops: ["+"],
    stem: "Simplify $\\frac{x+1}{x^2-1}+\\frac{x-1}{x^2+2x+1}$.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q08",
    difficulty: "challenge",
    fracs: [
      { num: "1", den: "x" },
      { num: "1", den: "x+2" },
    ],
    ops: ["+"],
    stem: "A worker completes $\\frac{1}{x}$ of a task per hour, while another completes $\\frac{1}{x+2}$ of the task per hour. Express their combined hourly work rate as a single algebraic fraction.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q09",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x^2-1" },
      { num: "3", den: "x^2+2x+1" },
    ],
    ops: ["+"],
    stem: "Simplify and factorise the numerator: $\\frac{2x}{x^2-1}+\\frac{3}{x^2+2x+1}$.",
  }),
  fracOpQuestion({
    id: "bank-u6-addf-s09-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "x-2" },
      { num: "x+1", den: "x+2" },
    ],
    ops: ["+"],
    stem: "Given $P=\\frac{x}{x-2}$ and $Q=\\frac{x+1}{x+2}$, find $P+Q$, and determine its restrictions.",
  }),
];
const lesson611Content = {
  sections: [
    {
      heading: "Same denominator",
      body: "If the denominators are identical, keep the denominator and add the numerators: $\\frac{a}{d}+\\frac{b}{d}=\\frac{a+b}{d}$.",
      figure: tableFigure(
        [
          {
            title: "Example: $\\frac{3}{x}+\\frac{2}{x}$",
            columns: ["Step", "Working"],
            rows: [
              ["Add numerators", "$\\frac{3+2}{x}$"],
              ["Simplify", "$\\frac{5}{x}$"],
            ],
          },
        ],
        "Like denominators add directly — denominators are never added.",
      ),
    },
    {
      heading: "Building the LCD",
      body: "Factorise each denominator first — $x^2-1=(x-1)(x+1)$ — then take each distinct factor to its highest power.",
    },
    {
      heading: "Sign discipline",
      body: "When rewriting each fraction over the LCD, multiply the whole numerator by the missing factors.",
    },
  ],
  keyFormulas: [
    {
      name: "Addition rule",
      statement: "$\\frac{a}{d}+\\frac{b}{d}=\\frac{a+b}{d}$",
    },
    {
      name: "LCD",
      statement: "Product of each distinct factor raised to its highest power.",
    },
    {
      name: "Restrictions",
      statement: "Exclude zeros of every original denominator.",
    },
  ],
  workedExample: {
    problem: "Simplify $\\frac{1}{x}+\\frac{1}{x+1}$.",
    solution:
      "LCD is $x(x+1)$: $\\frac{x+1}{x(x+1)}+\\frac{x}{x(x+1)}=\\frac{2x+1}{x(x+1)}$, with $x\\neq0,-1$.",
    figure: valuesTable("S(x)", [1, 2], ["$\\frac{3}{2}$", "$\\frac{5}{6}$"], {
      title: "Values of $\\frac{1}{x}+\\frac{1}{x+1}$",
      caption: "The sum equals $\\frac{2x+1}{x(x+1)}$.",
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
      id: "bank-u6-addf-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $\\frac{5}{x}+\\frac{2}{x}$ for different $x$. Write the sum in its simplest form.",
      steps: [
        eqStep(
          "Like denominators: add the numerators only.",
          "$\\frac{5+2}{x}$",
          "M",
        ),
        eqStep("Simplify.", "$\\frac{7}{x}$", "A"),
      ],
      finalAnswer: "$\\frac{7}{x}$",
      commonErrors: [
        "Writing $\\frac{5+2}{x+x}=\\frac{7}{2x}$ — denominators are never added.",
      ],
    }),
    valuesTable("S(x)", [1, 2, 7], [7, 3.5, 1], {
      title: "Values of $\\frac{5}{x}+\\frac{2}{x}$",
      caption: "Each value equals $\\frac{7}{x}$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-addf-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $\\frac{1}{x}+\\frac{1}{x+2}$ and of $\\frac{2x+2}{x(x+2)}$. Write the sum in its simplest form.",
      steps: [
        eqStep(
          "LCD is $x(x+2)$: $\\frac{x+2}{x(x+2)}+\\frac{x}{x(x+2)}$.",
          "$\\frac{2x+2}{x(x+2)}$",
          "M",
        ),
        eqStep(
          "State the simplified sum and restrictions $x\\neq0,-2$.",
          "$\\frac{2x+2}{x(x+2)}$",
          "A",
        ),
      ],
      finalAnswer: "$\\frac{2x+2}{x(x+2)}$",
      commonErrors: [
        "Writing $\\frac{2}{2x+2}$ — denominators are never added.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of the sum and $\\frac{2x+2}{x(x+2)}$",
          columns: ["$x$", "Sum", "Simplified"],
          rows: [
            ["1", "1.5", "1.5"],
            ["2", "$\\frac{5}{6}$", "$\\frac{5}{6}$"],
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
      id: "bank-u6-addf-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $\\frac{x}{x-1}+\\frac{1}{x-1}+\\frac{1}{x+1}$ for different $x$. Write the sum in its simplest form.",
      steps: [
        eqStep(
          "Combine the like denominators first: $\\frac{x+1}{x-1}+\\frac{1}{x+1}$.",
          "$\\frac{x+1}{x-1}+\\frac{1}{x+1}$",
          "M",
        ),
        eqStep(
          "LCD $(x-1)(x+1)$: $\\frac{(x+1)^2+(x-1)}{(x-1)(x+1)}=\\frac{x^2+3x}{x^2-1}$.",
          "$\\frac{x^2+3x}{x^2-1}$",
          "A",
        ),
      ],
      finalAnswer: "$\\frac{x^2+3x}{x^2-1}$",
      commonErrors: [
        "Adding all three denominators — combine like denominators in pairs first.",
      ],
    }),
    valuesTable("S(x)", [2, 3], ["$\\frac{10}{3}$", "$\\frac{9}{4}$"], {
      title: "Values of $\\frac{x}{x-1}+\\frac{1}{x-1}+\\frac{1}{x+1}$",
      caption: "At $x=2$ the sum is $\\frac{10}{3}$.",
    }),
  ),
);

export const lesson611: Lesson = {
  id: "bank-u6-addf",
  code: "6-11",
  title: "Adding Algebraic Fractions",
  goal: "I CAN add algebraic fractions by finding the lowest common denominator, combining numerators and simplifying.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Lowest common denominator (LCD)",
      definition: "The smallest expression divisible by every denominator.",
    },
    {
      term: "Like denominators",
      definition:
        "Fractions sharing the same denominator can be added directly.",
    },
    {
      term: "Restrictions",
      definition: "Values of the variable that make a denominator zero.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-addf-c1",
      title: "Common denominators",
      skill: "With the same denominator, add the numerators only.",
      lesson: lesson611Content,
      questions: C1,
    },
    {
      id: "bank-u6-addf-c2",
      title: "Finding the LCD by factorising",
      skill:
        "With different denominators, factorise each denominator and build the LCD from the highest power of each factor.",
      lesson: lesson611Content,
      questions: C2,
    },
    {
      id: "bank-u6-addf-c3",
      title: "Adding three fractions",
      skill:
        "Never add denominators: $\frac{a}{b}+\frac{c}{d}\neq\frac{a+c}{b+d}$.",
      lesson: lesson611Content,
      questions: C3,
    },
  ],
};

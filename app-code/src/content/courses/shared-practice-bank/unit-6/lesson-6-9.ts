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
    id: "bank-u6-mulf-s01-q01",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "y" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q02",
    difficulty: "foundation",
    fracs: [
      { num: "4", den: "a" },
      { num: "5", den: "b" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q03",
    difficulty: "foundation",
    fracs: [
      { num: "3x", den: "y" },
      { num: "2", den: "z" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q04",
    difficulty: "foundation",
    fracs: [
      { num: "5", den: "2x" },
      { num: "4", den: "y" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q05",
    difficulty: "foundation",
    fracs: [
      { num: "2a", den: "3b" },
      { num: "6b", den: "5c" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q06",
    difficulty: "foundation",
    fracs: [
      { num: "3x", den: "4y" },
      { num: "8y", den: "9z" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q07",
    difficulty: "foundation",
    fracs: [
      { num: "5a", den: "6b" },
      { num: "3b", den: "10c" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q08",
    difficulty: "foundation",
    fracs: [
      { num: "7x", den: "2y" },
      { num: "4y", den: "21z" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q09",
    difficulty: "foundation",
    fracs: [
      { num: "3m", den: "5n" },
      { num: "10n", den: "9p" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s01-q10",
    difficulty: "foundation",
    fracs: [
      { num: "8a", den: "15b" },
      { num: "5b", den: "12c" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q01",
    difficulty: "foundation",
    fracs: [
      { num: "x", den: "2" },
      { num: "3", den: "y" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q02",
    difficulty: "foundation",
    fracs: [
      { num: "2a", den: "3" },
      { num: "b", den: "4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q03",
    difficulty: "foundation",
    fracs: [
      { num: "x+1", den: "2" },
      { num: "4", den: "x" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q04",
    difficulty: "foundation",
    fracs: [
      { num: "2x", den: "3y" },
      { num: "6y", den: "x+1" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q05",
    difficulty: "foundation",
    fracs: [
      { num: "a+2", den: "3" },
      { num: "6", den: "a" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q06",
    difficulty: "foundation",
    fracs: [
      { num: "3x+2", den: "4" },
      { num: "8", den: "x-1" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q07",
    difficulty: "foundation",
    fracs: [
      { num: "2a-1", den: "5" },
      { num: "10", den: "a+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q08",
    difficulty: "foundation",
    fracs: [
      { num: "x+2", den: "3y" },
      { num: "6y", den: "x-2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q09",
    difficulty: "foundation",
    fracs: [
      { num: "3m+1", den: "4n" },
      { num: "8n", den: "m-2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s02-q10",
    difficulty: "foundation",
    fracs: [
      { num: "2x+3", den: "5y" },
      { num: "15y", den: "4x-1" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q01",
    difficulty: "foundation",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "x^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q02",
    difficulty: "foundation",
    fracs: [
      { num: "4a", den: "b" },
      { num: "3", den: "a^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q03",
    difficulty: "foundation",
    fracs: [
      { num: "5x^2", den: "y" },
      { num: "2y", den: "3x" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q04",
    difficulty: "foundation",
    fracs: [
      { num: "3a", den: "2b^2" },
      { num: "4b", den: "9a^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q05",
    difficulty: "foundation",
    fracs: [
      { num: "2x^2", den: "3y" },
      { num: "9y^2", den: "4x" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q06",
    difficulty: "foundation",
    fracs: [
      { num: "5m^2", den: "6n" },
      { num: "3n^2", den: "10m" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q07",
    difficulty: "foundation",
    fracs: [
      { num: "4a^2b", den: "5c" },
      { num: "10c^2", den: "8ab^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q08",
    difficulty: "foundation",
    fracs: [
      { num: "6x^3", den: "7y^2" },
      { num: "14y^3", den: "9x^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q09",
    difficulty: "foundation",
    fracs: [
      { num: "3p^2q", den: "4r^2" },
      { num: "8r^3", den: "9pq^2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s03-q10",
    difficulty: "foundation",
    fracs: [
      { num: "5a^3b^2", den: "6c" },
      { num: "12c^2", den: "15a^2b^3" },
    ],
    ops: ["*"],
  }),
];
const C2: Question[] = [
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q01",
    difficulty: "core",
    fracs: [
      { num: "x+2", den: "x" },
      { num: "x", den: "x+2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q02",
    difficulty: "core",
    fracs: [
      { num: "x+3", den: "2" },
      { num: "4", den: "x+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q03",
    difficulty: "core",
    fracs: [
      { num: "a+2", den: "a" },
      { num: "3a", den: "a+2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q04",
    difficulty: "core",
    fracs: [
      { num: "x^2-4", den: "x" },
      { num: "2x", den: "x+2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q05",
    difficulty: "core",
    fracs: [
      { num: "a^2-9", den: "a+3" },
      { num: "2", den: "a-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q06",
    difficulty: "core",
    fracs: [
      { num: "x^2+5x", den: "x" },
      { num: "2", den: "x+5" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q07",
    difficulty: "core",
    fracs: [
      { num: "a^2+4a+4", den: "a+2" },
      { num: "3", den: "a+2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q08",
    difficulty: "core",
    fracs: [
      { num: "x^2-6x+9", den: "x-3" },
      { num: "4", den: "x-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q09",
    difficulty: "core",
    fracs: [
      { num: "2x^2+6x", den: "x^2-9" },
      { num: "x-3", den: "4x" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s04-q10",
    difficulty: "core",
    fracs: [
      { num: "a^2-16", den: "a^2+8a+16" },
      { num: "a+4", den: "a-4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q01",
    difficulty: "core",
    fracs: [
      { num: "x^2-9", den: "x+3" },
      { num: "2", den: "x-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q02",
    difficulty: "core",
    fracs: [
      { num: "a^2-25", den: "a-5" },
      { num: "3", den: "a+5" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q03",
    difficulty: "core",
    fracs: [
      { num: "x^2-16", den: "x^2-4" },
      { num: "x+2", den: "x+4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q04",
    difficulty: "core",
    fracs: [
      { num: "a^2-49", den: "a^2-7a" },
      { num: "a", den: "a+7" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q05",
    difficulty: "core",
    fracs: [
      { num: "4x^2-9", den: "2x+3" },
      { num: "5", den: "2x-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q06",
    difficulty: "core",
    fracs: [
      { num: "9a^2-16", den: "3a-4" },
      { num: "2", den: "3a+4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q07",
    difficulty: "core",
    fracs: [
      { num: "x^2-1", den: "x^2+2x+1" },
      { num: "x+1", den: "x-1" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q08",
    difficulty: "core",
    fracs: [
      { num: "4x^2-25", den: "4x^2-20x+25" },
      { num: "2x-5", den: "2x+5" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q09",
    difficulty: "core",
    fracs: [
      { num: "a^2-36", den: "a^2+12a+36" },
      { num: "a+6", den: "a-6" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s05-q10",
    difficulty: "core",
    fracs: [
      { num: "25x^2-4y^2", den: "5x+2y" },
      { num: "3", den: "5x-2y" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q01",
    difficulty: "core",
    fracs: [
      { num: "x^2+3x+2", den: "x+1" },
      { num: "2", den: "x+2" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q02",
    difficulty: "core",
    fracs: [
      { num: "x^2+5x+6", den: "x+2" },
      { num: "3", den: "x+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q03",
    difficulty: "core",
    fracs: [
      { num: "a^2-5a+6", den: "a-2" },
      { num: "4", den: "a-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q04",
    difficulty: "core",
    fracs: [
      { num: "x^2-7x+12", den: "x-3" },
      { num: "2", den: "x-4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q05",
    difficulty: "core",
    fracs: [
      { num: "a^2+7a+12", den: "a+3" },
      { num: "5", den: "a+4" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q06",
    difficulty: "core",
    fracs: [
      { num: "2x^2+7x+3", den: "2x+1" },
      { num: "4", den: "x+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q07",
    difficulty: "core",
    fracs: [
      { num: "3a^2-10a+3", den: "3a-1" },
      { num: "2", den: "a-3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q08",
    difficulty: "core",
    fracs: [
      { num: "2x^2-x-6", den: "x-2" },
      { num: "3", den: "2x+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q09",
    difficulty: "core",
    fracs: [
      { num: "x^2-2x-15", den: "x-5" },
      { num: "2", den: "x+3" },
    ],
    ops: ["*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s06-q10",
    difficulty: "core",
    fracs: [
      { num: "3a^2+11a+6", den: "3a+2" },
      { num: "4", den: "a+3" },
    ],
    ops: ["*"],
  }),
];
const C3: Question[] = [
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q01",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "y" },
      { num: "4", den: "z" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "2y" },
      { num: "4y", den: "3z" },
      { num: "6z", den: "5x" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q03",
    difficulty: "challenge",
    fracs: [
      { num: "a+1", den: "a" },
      { num: "a", den: "a-1" },
      { num: "a-1", den: "a+1" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q04",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x" },
      { num: "x-2", den: "x+1" },
      { num: "x", den: "x-2" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q05",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-4", den: "a+2" },
      { num: "a+1", den: "a-2" },
      { num: "2", den: "a+1" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q06",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-9", den: "x^2+3x" },
      { num: "x+3", den: "x-3" },
      { num: "2x", den: "x+3" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q07",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-1", den: "a^2+2a+1" },
      { num: "a+1", den: "a-1" },
      { num: "3", den: "a+1" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q08",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4", den: "x^2-5x+6" },
      { num: "x-3", den: "x+2" },
      { num: "2x", den: "x-2" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q09",
    difficulty: "challenge",
    fracs: [
      { num: "2a^2+6a", den: "a^2-9" },
      { num: "a-3", den: "4a" },
      { num: "a+3", den: "a+2" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s07-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-16", den: "x^2+8x+16" },
      { num: "x+4", den: "x-4" },
      { num: "3", den: "x+4" },
    ],
    ops: ["*", "*"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q01",
    difficulty: "challenge",
    fracs: [
      { num: "2", den: "x" },
      { num: "3", den: "y" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x", den: "a" },
      { num: "y", den: "b" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x+1", den: "x" },
      { num: "x-1", den: "2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q04",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-4", den: "a+2" },
      { num: "a-2", den: "3" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-9", den: "x+3" },
      { num: "x-3", den: "x" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x+1" },
      { num: "4x^2", den: "x^2-1" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q07",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-1", den: "a+1" },
      { num: "a-1", den: "a+2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q08",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4", den: "x^2+4x+4" },
      { num: "x-2", den: "x+2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q09",
    difficulty: "challenge",
    fracs: [
      { num: "3a^2-12", den: "a^2-4a+4" },
      { num: "3(a+2)", den: "a-2" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s08-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-16", den: "x^2-8x+16" },
      { num: "x+4", den: "x-4" },
    ],
    ops: ["/"],
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q01",
    difficulty: "challenge",
    fracs: [
      { num: "x+2", den: "x-3" },
      { num: "2x", den: "x+1" },
    ],
    ops: ["*"],
    stem: "Given $A=\\frac{x+2}{x-3}$ and $B=\\frac{2x}{x+1}$, find $A\\times B$.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-25", den: "x^2+5x" },
      { num: "x", den: "x-5" },
    ],
    ops: ["*"],
    stem: "Simplify $\\frac{x^2-25}{x^2+5x}\\times\\frac{x}{x-5}$. State all excluded values.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x+3", den: "x-2" },
      { num: "2x", den: "x+3" },
    ],
    ops: ["*"],
    stem: "A rectangle has length $\\frac{x+3}{x-2}$ metres and width $\\frac{2x}{x+3}$ metres. Find its area in simplified form.",
  }),
  openQuestion({
    id: "bank-u6-mulf-s09-q04",
    difficulty: "challenge",
    stem: "A learner simplifies $\\frac{x+2}{x+3}\\times\\frac{x+3}{x+4}$ to $\\frac{x+2}{x+4}$. Explain why the cancellation is valid and state the restrictions.",
    steps: [
      {
        reasoning:
          "The factor $(x+3)$ appears in both a numerator and a denominator, so it is a common factor and may be cancelled: $\\frac{(x+2)(x+3)}{(x+3)(x+4)}$.",
        working: "\\frac{(x+2)(x+3)}{(x+3)(x+4)}=\\frac{x+2}{x+4}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "Cancellation is only valid where the cancelled factor is non-zero, so the original restrictions still apply.",
        working: "x\\neq-3,\\;x\\neq-4",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "\\frac{x+2}{x+4},\\quad x\\neq-3,-4",
    examinerNote:
      "Award M for identifying the common factor, A for the restrictions.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4", den: "x+2" },
      { num: "x+1", den: "x-2" },
    ],
    ops: ["*"],
    stem: "Given $f(x)=\\frac{x^2-4}{x+2}$ and $g(x)=\\frac{x+1}{x-2}$, find and simplify $f(x)\\times g(x)$.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2x", den: "x+1" },
      { num: "x^2-1", den: "2x" },
    ],
    ops: ["*"],
    stem: "A machine processes $\\frac{2x}{x+1}$ units per hour. Another machine operates at $\\frac{x^2-1}{2x}$ times its rate. Find the second machine's processing rate.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q07",
    difficulty: "challenge",
    fracs: [
      { num: "2x^2+7x+3", den: "x^2-9" },
      { num: "x^2-3x", den: "2x+1" },
    ],
    ops: ["*"],
    stem: "Simplify $\\frac{2x^2+7x+3}{x^2-9}\\times\\frac{x^2-3x}{2x+1}$.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q08",
    difficulty: "challenge",
    fracs: [
      { num: "a^2-9", den: "a^2+6a+9" },
      { num: "a+3", den: "a-3" },
    ],
    ops: ["*"],
    stem: "Given $P=\\frac{a^2-9}{a^2+6a+9}$ and $Q=\\frac{a+3}{a-3}$, find $P\\times Q$.",
  }),
  fracOpQuestion({
    id: "bank-u6-mulf-s09-q09",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-16", den: "(x-2)^2" },
      { num: "x+4", den: "x-2" },
    ],
    ops: ["/"],
    stem: "The area of a rectangle is $A=\\frac{x^2-16}{(x-2)^2}$. If its width is $\\frac{x+4}{x-2}$, find its length.",
  }),
  openQuestion({
    id: "bank-u6-mulf-s09-q10",
    difficulty: "challenge",
    stem: "Explain why $\\frac{x+3}{x}$ cannot be simplified by cancelling the $x$ terms across the addition sign. Give an equivalent expression that shows the correct simplification.",
    steps: [
      {
        reasoning:
          "Only common factors of the whole numerator and denominator may be cancelled. Here the numerator is a sum, $x+3$, which shares no factor with $x$.",
        working: "\\frac{x+3}{x}",
        markCode: "R",
        marks: 1,
      },
      {
        reasoning:
          "Split the numerator instead: $\\frac{x+3}{x}=\\frac{x}{x}+\\frac{3}{x}$.",
        working: "\\frac{x+3}{x}=1+\\frac{3}{x}",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "The simplified form is $1+\\frac{3}{x}$; no cancellation across the plus sign is possible.",
        working: "1+\\frac{3}{x}",
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: "1+\\frac{3}{x}",
  }),
];
const lesson69Content = {
  sections: [
    {
      heading: "Multiply across",
      body: "To multiply $\\frac{a}{b}\\times\\frac{c}{d}$ form $\\frac{ac}{bd}$, but always factorise first so common factors can be cancelled before multiplying.",
      figure: tableFigure(
        [
          {
            title: "Example: $\\frac{2}{3}\\times\\frac{3}{4}$",
            columns: ["Step", "Working"],
            rows: [
              ["Multiply", "$\\frac{2\\times3}{3\\times4}=\\frac{6}{12}$"],
              ["Simplify", "$\\frac12$"],
            ],
          },
        ],
        "Numeric fractions follow the same multiply-then-simplify rule.",
      ),
    },
    {
      heading: "Cancel, do not expand blindly",
      body: "Writing every product out and then cancelling is slower and error-prone; cancelling factors first keeps numbers small.",
    },
    {
      heading: "Restrictions survive cancellation",
      body: "Even when a factor cancels, the original denominator still forbids its zero values.",
    },
  ],
  keyFormulas: [
    {
      name: "Product of fractions",
      statement: "$\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}$",
    },
    {
      name: "Cancellation",
      statement: "$\\frac{ac}{bc}=\\frac{a}{b}$ for $c\\neq0$.",
    },
    {
      name: "Restrictions",
      statement: "Exclude zeros of every original denominator.",
    },
  ],
  workedExample: {
    problem: "Simplify $\\frac{x^2-9}{x^2+5x+6}\\times\\frac{x+2}{x-3}$.",
    solution:
      "Factorise: $\\frac{(x-3)(x+3)}{(x+2)(x+3)}\\times\\frac{x+2}{x-3}$. Cancel $(x+3)$, $(x+2)$ and $(x-3)$: result $1$, with $x\\neq-3,-2,3$.",
    figure: valuesTable("P(x)", [0, 1, 4], [1, 1, 1], {
      title: "Values of $\\frac{x^2-9}{x^2+5x+6}\\times\\frac{x+2}{x-3}$",
      caption: "Every value is $1$ — the product simplifies to $1$.",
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
      id: "bank-u6-mulf-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $\\frac{2x}{3}\\times\\frac{9}{4x}$ for different $x$. Write the product in its simplest form.",
      steps: [
        eqStep(
          "Multiply: $\\frac{2x\\times9}{3\\times4x}=\\frac{18x}{12x}$.",
          "$\\frac{18x}{12x}$",
          "M",
        ),
        eqStep("Cancel $6x$ (for $x\\neq0$).", "$\\frac32$", "A"),
      ],
      finalAnswer: "$\\frac32$",
      commonErrors: [
        "Cancelling the $x$ in $2x$ with the $x$ in $4x$ term-by-term — cancel the whole factor $x$ once.",
      ],
    }),
    valuesTable("P(x)", [1, 2, 3], [1.5, 1.5, 1.5], {
      title: "Values of $\\frac{2x}{3}\\times\\frac{9}{4x}$",
      caption: "Every value is $\\frac32$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-mulf-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $\\frac{x^2-1}{x+1}\\times\\frac{x+2}{x-1}$ and of $x+2$. Write the product in its simplest form.",
      steps: [
        eqStep(
          "Factorise: $\\frac{(x-1)(x+1)}{x+1}\\times\\frac{x+2}{x-1}$.",
          "$\\frac{(x-1)(x+1)(x+2)}{(x+1)(x-1)}$",
          "M",
        ),
        eqStep("Cancel $(x+1)$ and $(x-1)$.", "$x+2$", "A"),
      ],
      finalAnswer: "$x+2$",
      commonErrors: [
        "Cancelling $x^2-1$ with $x+1$ without factorising first.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of the product and $x+2$",
          columns: ["$x$", "Product", "$x+2$"],
          rows: [
            ["2", "4", "4"],
            ["3", "5", "5"],
            ["4", "6", "6"],
          ],
        },
      ],
      "The columns agree wherever the product is defined.",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-mulf-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $\\frac{x+1}{x-1}\\times\\frac{x-1}{x+2}\\times\\frac{x+2}{x+1}$ for different $x$. Simplify the product completely.",
      steps: [
        eqStep(
          "Every factor cancels in turn: $(x+1)$, $(x-1)$ and $(x+2)$.",
          "$1$",
          "M",
        ),
        eqStep(
          "State the result and restrictions $x\\neq\\pm1,-2$.",
          "$1$",
          "A",
        ),
      ],
      finalAnswer: "$1$",
      commonErrors: [
        "Forgetting the restrictions — the original denominators forbid $x=1,-1,-2$ even though the factors cancel.",
      ],
    }),
    valuesTable("P(x)", [0, 3, 4], [1, 1, 1], {
      title: "Values of the triple product",
      caption: "Every value is $1$ — the product simplifies to $1$.",
    }),
  ),
);

export const lesson69: Lesson = {
  id: "bank-u6-mulf",
  code: "6-9",
  title: "Multiplying Algebraic Fractions",
  goal: "I CAN multiply algebraic fractions by factorising first, cancelling common factors and stating restrictions.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Algebraic fraction",
      definition:
        "A fraction whose numerator and/or denominator contains algebraic expressions.",
    },
    {
      term: "Lowest terms",
      definition:
        "A fraction where numerator and denominator share no common factor.",
    },
    {
      term: "Restrictions",
      definition: "Values of the variable that make a denominator zero.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-mulf-c1",
      title: "Products of two fractions",
      skill:
        "Multiply numerators together and denominators together after factorising.",
      lesson: lesson69Content,
      questions: C1,
    },
    {
      id: "bank-u6-mulf-c2",
      title: "Factorising before multiplying",
      skill:
        "Cancel common factors across the whole product, never terms either side of a plus sign.",
      lesson: lesson69Content,
      questions: C2,
    },
    {
      id: "bank-u6-mulf-c3",
      title: "Chains of three or more fractions",
      skill: "State every value that makes an original denominator zero.",
      lesson: lesson69Content,
      questions: C3,
    },
  ],
};

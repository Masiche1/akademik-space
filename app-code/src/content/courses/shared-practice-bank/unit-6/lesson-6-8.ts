import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, valuesTable, withFigure } from "../figures.ts";
import {
  algEvalQuestion,
  eqQuestion,
  openQuestion,
  quadEqQuestion,
} from "./alg6.ts";

const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];

C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q01",
    difficulty: "foundation",
    expr: "x+5",
    env: { x: 3 },
    envTex: "x=3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q02",
    difficulty: "foundation",
    expr: "a-4",
    env: { a: 9 },
    envTex: "a=9",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q03",
    difficulty: "foundation",
    expr: "3x",
    env: { x: 6 },
    envTex: "x=6",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q04",
    difficulty: "foundation",
    expr: "5y",
    env: { y: 4 },
    envTex: "y=4",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q05",
    difficulty: "foundation",
    expr: "2m+3",
    env: { m: 5 },
    envTex: "m=5",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q06",
    difficulty: "foundation",
    expr: "4p-7",
    env: { p: 6 },
    envTex: "p=6",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q07",
    difficulty: "foundation",
    expr: "3a+8",
    env: { a: 7 },
    envTex: "a=7",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q08",
    difficulty: "foundation",
    expr: "6b-5",
    env: { b: 3 },
    envTex: "b=3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q09",
    difficulty: "foundation",
    expr: "2x+3x",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s1-q10",
    difficulty: "foundation",
    expr: "7y-2y+5",
    env: { y: 6 },
    envTex: "y=6",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q01",
    difficulty: "foundation",
    expr: "x+y",
    env: { x: 3, y: 5 },
    envTex: "x=3, y=5",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q02",
    difficulty: "foundation",
    expr: "2x+y",
    env: { x: 4, y: 6 },
    envTex: "x=4, y=6",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q03",
    difficulty: "foundation",
    expr: "3a-2b",
    env: { a: 5, b: 3 },
    envTex: "a=5, b=3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q04",
    difficulty: "foundation",
    expr: "4m+3n",
    env: { m: 2, n: 5 },
    envTex: "m=2, n=5",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q05",
    difficulty: "foundation",
    expr: "5p-2q",
    env: { p: 4, q: 7 },
    envTex: "p=4, q=7",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q06",
    difficulty: "foundation",
    expr: "2x+3y-4",
    env: { x: 3, y: 2 },
    envTex: "x=3, y=2",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q07",
    difficulty: "foundation",
    expr: "6a-b+5",
    env: { a: 4, b: 9 },
    envTex: "a=4, b=9",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q08",
    difficulty: "foundation",
    expr: "3m+4n-2",
    env: { m: 5, n: 3 },
    envTex: "m=5, n=3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q09",
    difficulty: "foundation",
    expr: "7p-3q+2",
    env: { p: 6, q: 4 },
    envTex: "p=6, q=4",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s2-q10",
    difficulty: "foundation",
    expr: "5x+2y-3z",
    env: { x: 3, y: 4, z: 2 },
    envTex: "x=3, y=4, z=2",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q01",
    difficulty: "foundation",
    expr: "x+7",
    env: { x: -3 },
    envTex: "x=-3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q02",
    difficulty: "foundation",
    expr: "a-5",
    env: { a: -4 },
    envTex: "a=-4",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q03",
    difficulty: "foundation",
    expr: "3x",
    env: { x: -6 },
    envTex: "x=-6",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q04",
    difficulty: "foundation",
    expr: "-2y+5",
    env: { y: -3 },
    envTex: "y=-3",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q05",
    difficulty: "foundation",
    expr: "4m-7",
    env: { m: -2 },
    envTex: "m=-2",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q06",
    difficulty: "foundation",
    expr: "3a+2b",
    env: { a: -4, b: 5 },
    envTex: "a=-4, b=5",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q07",
    difficulty: "foundation",
    expr: "5x-3y",
    env: { x: -2, y: -4 },
    envTex: "x=-2, y=-4",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q08",
    difficulty: "foundation",
    expr: "2p+4q-6",
    env: { p: -3, q: -2 },
    envTex: "p=-3, q=-2",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q09",
    difficulty: "foundation",
    expr: "6a-2b+3",
    env: { a: -2, b: -5 },
    envTex: "a=-2, b=-5",
  }),
);
C1.push(
  algEvalQuestion({
    id: "bank-u6-eval-s3-q10",
    difficulty: "foundation",
    expr: "4x-3y+2z",
    env: { x: -2, y: 3, z: -4 },
    envTex: "x=-2, y=3, z=-4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q01",
    difficulty: "core",
    expr: "x^2+3",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q02",
    difficulty: "core",
    expr: "a^2-5",
    env: { a: 6 },
    envTex: "a=6",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q03",
    difficulty: "core",
    expr: "2x^2",
    env: { x: 5 },
    envTex: "x=5",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q04",
    difficulty: "core",
    expr: "3y^2+2",
    env: { y: 3 },
    envTex: "y=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q05",
    difficulty: "core",
    expr: "x^2+2x",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q06",
    difficulty: "core",
    expr: "a^2+3a-4",
    env: { a: 5 },
    envTex: "a=5",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q07",
    difficulty: "core",
    expr: "2m^2-3m",
    env: { m: 4 },
    envTex: "m=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q08",
    difficulty: "core",
    expr: "3p^2-2p+1",
    env: { p: 3 },
    envTex: "p=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q09",
    difficulty: "core",
    expr: "x^2+y^2",
    env: { x: 3, y: 4 },
    envTex: "x=3, y=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s4-q10",
    difficulty: "core",
    expr: "2a^2-3b^2+5",
    env: { a: 3, b: 2 },
    envTex: "a=3, b=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q01",
    difficulty: "core",
    expr: "3(x+2)",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q02",
    difficulty: "core",
    expr: "5(a-3)",
    env: { a: 7 },
    envTex: "a=7",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q03",
    difficulty: "core",
    expr: "2(3x+4)",
    env: { x: 5 },
    envTex: "x=5",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q04",
    difficulty: "core",
    expr: "4(2y-3)",
    env: { y: 6 },
    envTex: "y=6",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q05",
    difficulty: "core",
    expr: "3(x+2)+5",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q06",
    difficulty: "core",
    expr: "2(4a-3)-5",
    env: { a: 3 },
    envTex: "a=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q07",
    difficulty: "core",
    expr: "5(2m+1)-3m",
    env: { m: 4 },
    envTex: "m=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q08",
    difficulty: "core",
    expr: "3(2p-4)+2(p+5)",
    env: { p: 6 },
    envTex: "p=6",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q09",
    difficulty: "core",
    expr: "2(x+3)^2",
    env: { x: 2 },
    envTex: "x=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s5-q10",
    difficulty: "core",
    expr: "3(2a-b)-2(a+3b)",
    env: { a: 5, b: 2 },
    envTex: "a=5, b=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q01",
    difficulty: "core",
    expr: "(x)/(2)+3",
    env: { x: 8 },
    envTex: "x=8",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q02",
    difficulty: "core",
    expr: "(a)/(3)-2",
    env: { a: 12 },
    envTex: "a=12",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q03",
    difficulty: "core",
    expr: "(2x+1)/(3)",
    env: { x: 4 },
    envTex: "x=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q04",
    difficulty: "core",
    expr: "(3y-2)/(4)",
    env: { y: 6 },
    envTex: "y=6",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q05",
    difficulty: "core",
    expr: "(x)/(2)+(y)/(3)",
    env: { x: 6, y: 9 },
    envTex: "x=6, y=9",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q06",
    difficulty: "core",
    expr: "(2a)/(5)+(b)/(2)",
    env: { a: 10, b: 6 },
    envTex: "a=10, b=6",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q07",
    difficulty: "core",
    expr: "0.5x+1.2",
    env: { x: 8 },
    envTex: "x=8",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q08",
    difficulty: "core",
    expr: "2.5a-0.75b",
    env: { a: 4, b: 8 },
    envTex: "a=4, b=8",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q09",
    difficulty: "core",
    expr: "1.5x^2-0.5x",
    env: { x: 2 },
    envTex: "x=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s6-q10",
    difficulty: "core",
    expr: "(a^2-b^2)/(a+b)",
    env: { a: 5, b: 3 },
    envTex: "a=5, b=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q01",
    difficulty: "core",
    expr: "x+y+z",
    env: { x: 2, y: 3, z: 4 },
    envTex: "x=2, y=3, z=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q02",
    difficulty: "core",
    expr: "2a+3b-c",
    env: { a: 3, b: 2, c: 4 },
    envTex: "a=3, b=2, c=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q03",
    difficulty: "core",
    expr: "4x-2y+3z",
    env: { x: 5, y: 3, z: 2 },
    envTex: "x=5, y=3, z=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q04",
    difficulty: "core",
    expr: "a^2+b^2+c^2",
    env: { a: 2, b: 3, c: 4 },
    envTex: "a=2, b=3, c=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q05",
    difficulty: "core",
    expr: "2p^2-3q+r",
    env: { p: 3, q: 4, r: 5 },
    envTex: "p=3, q=4, r=5",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q06",
    difficulty: "core",
    expr: "3x^2+2y^2-z",
    env: { x: 2, y: 3, z: 5 },
    envTex: "x=2, y=3, z=5",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q07",
    difficulty: "core",
    expr: "5a-2b+3c-4d",
    env: { a: 2, b: 3, c: 4, d: 1 },
    envTex: "a=2, b=3, c=4, d=1",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q08",
    difficulty: "core",
    expr: "x^2+2xy+y^2",
    env: { x: 3, y: 2 },
    envTex: "x=3, y=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q09",
    difficulty: "core",
    expr: "2a^2-3bc+4c^2",
    env: { a: 2, b: 3, c: 2 },
    envTex: "a=2, b=3, c=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s7-q10",
    difficulty: "core",
    expr: "3x^2-2y^2+4z^2-5",
    env: { x: 2, y: 3, z: 1 },
    envTex: "x=2, y=3, z=1",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q01",
    difficulty: "core",
    expr: "x^3",
    env: { x: 2 },
    envTex: "x=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q02",
    difficulty: "core",
    expr: "2a^3-3",
    env: { a: 2 },
    envTex: "a=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q03",
    difficulty: "core",
    expr: "x^2y",
    env: { x: 3, y: 2 },
    envTex: "x=3, y=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q04",
    difficulty: "core",
    expr: "3a^2b",
    env: { a: 2, b: 3 },
    envTex: "a=2, b=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q05",
    difficulty: "core",
    expr: "2x^3-y^2",
    env: { x: 2, y: 3 },
    envTex: "x=2, y=3",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q06",
    difficulty: "core",
    expr: "a^-1",
    env: { a: 2 },
    envTex: "a=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q07",
    difficulty: "core",
    expr: "2x^-2",
    env: { x: 2 },
    envTex: "x=2",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q08",
    difficulty: "core",
    expr: "3a^2b^-1",
    env: { a: 2, b: 4 },
    envTex: "a=2, b=4",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q09",
    difficulty: "core",
    expr: "(x^3+y^3)/(x+y)",
    env: { x: 2, y: 1 },
    envTex: "x=2, y=1",
  }),
);
C2.push(
  algEvalQuestion({
    id: "bank-u6-eval-s8-q10",
    difficulty: "core",
    expr: "(a^2b^3)/(ab)",
    env: { a: 2, b: 3 },
    envTex: "a=2, b=3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q01",
    difficulty: "challenge",
    expr: "2x^2-3x+5",
    env: { x: -3 },
    envTex: "x=-3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q02",
    difficulty: "challenge",
    expr: "3a^2-2ab+b^2",
    env: { a: 2, b: -3 },
    envTex: "a=2, b=-3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q03",
    difficulty: "challenge",
    expr: "2(x-3)^2-4x",
    env: { x: -2 },
    envTex: "x=-2",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q04",
    difficulty: "challenge",
    expr: "(a+b)^2-(a-b)^2",
    env: { a: 5, b: 3 },
    envTex: "a=5, b=3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q05",
    difficulty: "challenge",
    expr: "(2x^2+3x-5)/(x-1)",
    env: { x: 2 },
    envTex: "x=2",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q06",
    difficulty: "challenge",
    expr: "3(2a-b)^2-2(a+b)",
    env: { a: 3, b: 2 },
    envTex: "a=3, b=2",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q07",
    difficulty: "challenge",
    expr: "(x^2-y^2)/(x-y)",
    env: { x: 7, y: 3 },
    envTex: "x=7, y=3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q08",
    difficulty: "challenge",
    expr: "(2a^2b-3ab^2)/(ab)",
    env: { a: 4, b: 2 },
    envTex: "a=4, b=2",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q09",
    difficulty: "challenge",
    expr: "2x^2y-3xy^2+4y^3",
    env: { x: 2, y: -1 },
    envTex: "x=2, y=-1",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s10-q10",
    difficulty: "challenge",
    expr: "(a^3+b^3)/(a+b)",
    env: { a: 2, b: 3 },
    envTex: "a=2, b=3",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q01",
    difficulty: "challenge",
    expr: "l*w",
    env: { l: 8, w: 5 },
    envTex: "",
    stem: "Use the formula $A=lw$ to find $A$ when $l=8$ and $w=5$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q02",
    difficulty: "challenge",
    expr: "2*(l+w)",
    env: { l: 9, w: 4 },
    envTex: "",
    stem: "Use the formula $P=2(l+w)$ to find $P$ when $l=9$ and $w=4$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q03",
    difficulty: "challenge",
    expr: "b*h/2",
    env: { b: 12, h: 7 },
    envTex: "",
    stem: "Use the formula $A=\\frac{1}{2}bh$ to find $A$ when $b=12$ and $h=7$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q04",
    difficulty: "challenge",
    expr: "l*w*h",
    env: { l: 4, w: 3, h: 5 },
    envTex: "",
    stem: "Use the formula $V=lwh$ to find $V$ when $l=4$, $w=3$ and $h=5$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q05",
    difficulty: "challenge",
    expr: "u*t",
    env: { u: 15, t: 4 },
    envTex: "",
    stem: "Use the formula $s=ut$ to find $s$ when $u=15$ and $t=4$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q06",
    difficulty: "challenge",
    expr: "v*t+a*t^2/2",
    env: { v: 5, a: 2, t: 3 },
    envTex: "",
    stem: "Use the formula $d=vt+\\frac{1}{2}at^{2}$ to find $d$ when $v=5$, $a=2$ and $t=3$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q07",
    difficulty: "challenge",
    expr: "2*(22/7)*r",
    env: { r: 7 },
    envTex: "",
    stem: "Use the formula $C=2\\pi r$ to find $C$ when $r=7$, using $\\pi=\\frac{22}{7}$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q08",
    difficulty: "challenge",
    expr: "(157/50)*r^2",
    env: { r: 3 },
    envTex: "",
    stem: "Use the formula $A=\\pi r^{2}$ to find $A$ when $r=3$, using $\\pi=3.14$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q09",
    difficulty: "challenge",
    expr: "9*C/5+32",
    env: { C: 25 },
    envTex: "",
    stem: "Use the formula $F=\\frac{9}{5}C+32$ to find $F$ when $C=25$.",
  }),
);
C3.push(
  algEvalQuestion({
    id: "bank-u6-eval-s9-q10",
    difficulty: "challenge",
    expr: "P*R*T/100",
    env: { P: 5000, R: 8, T: 3 },
    envTex: "",
    stem: "Use the formula $I=\\frac{PRT}{100}$ to find $I$ when $P=5000$, $R=8$ and $T=3$.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q01",
    difficulty: "core",
    eq: "x+7=15",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q02",
    difficulty: "core",
    eq: "3a=24",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q03",
    difficulty: "core",
    eq: "2y-5=13",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q04",
    difficulty: "core",
    eq: "4m+3=27",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q05",
    difficulty: "core",
    eq: "5p-2=18",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eval-s11-q06",
    difficulty: "core",
    eq: "3(x+2)=21",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  quadEqQuestion({
    id: "bank-u6-eval-s11-q07",
    difficulty: "challenge",
    eq: "x^2=49",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  quadEqQuestion({
    id: "bank-u6-eval-s11-q08",
    difficulty: "challenge",
    eq: "2a^2+1=19",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  quadEqQuestion({
    id: "bank-u6-eval-s11-q09",
    difficulty: "challenge",
    eq: "2x^2-3x=5",
    stem: "Find the value of the unknown.",
  }),
);
C3.push(
  quadEqQuestion({
    id: "bank-u6-eval-s11-q10",
    difficulty: "challenge",
    eq: "a^2+9=34",
    stem: "Given $a^{2}+b=34$ and $b=9$, find the value of $a$.",
  }),
);
const lesson68Content = {
  sections: [
    {
      heading: "Substitution",
      figure: valuesTable("f(x)", [1, 2, 3], [3, 8, 15], {
        title: "Values of $x^2+2x$",
        caption: "Each row substitutes one value of $x$ into the expression.",
      }),
      body: "To evaluate an expression, replace each variable with its given value. Use brackets around negative values so that $-3^2$ and $(-3)^2$ are not confused.",
    },
    {
      heading: "Order of operations",
      body: "After substituting, apply BODMAS: Brackets, Orders (powers and roots), Division and Multiplication (left to right), Addition and Subtraction (left to right).",
    },
    {
      heading: "Formulae",
      body: "A formula is an equation relating variables. Substitute the known values into the formula and evaluate the right-hand side to find the unknown.",
    },
  ],
  keyFormulas: [
    {
      name: "BODMAS",
      statement:
        "Brackets, Orders, Division/Multiplication, Addition/Subtraction — evaluated in that order.",
    },
    {
      name: "Substitution",
      statement:
        "Replace each variable by its value, then simplify using the order of operations.",
    },
  ],
  workedExample: {
    problem: "Evaluate $2x^{2}-3x+5$ when $x=-3$.",
    solution:
      "Substitute: $2(-3)^{2}-3(-3)+5$. Powers first: $(-3)^{2}=9$. Then $2(9)-3(-3)+5=18+9+5=32$.",
    figure: valuesTable("E(x)", [-3, 0, 2], [32, 5, 7], {
      title: "Values of $2x^2-3x+5$",
      caption: "At $x=-3$ the value is $32$.",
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
      id: "bank-u6-eval-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $x^2+2x$ for different $x$. Find the value when $x=5$.",
      steps: [
        eqStep("Substitute $x=5$: $5^2+2(5)$.", "$25+10$", "M"),
        eqStep("Evaluate.", "$35$", "A"),
      ],
      finalAnswer: "$35$",
      commonErrors: [
        "Writing $5^2+2\\cdot5=25+2=27$ — the $2$ multiplies the whole $x$ term.",
      ],
    }),
    valuesTable("f(x)", [1, 2, 3, 5], [3, 8, 15, 35], {
      title: "Values of $x^2+2x$",
      caption: "Read the row for $x=5$ or compute it yourself.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eval-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $3x^2-4x+1$ for different $x$. Use it to check, then find the value when $x=-2$.",
      steps: [
        eqStep(
          "Substitute $x=-2$ with brackets: $3(-2)^2-4(-2)+1$.",
          "$12+8+1$",
          "M",
        ),
        eqStep("Evaluate.", "$21$", "A"),
      ],
      finalAnswer: "$21$",
      commonErrors: ["Computing $-2^2=-4$ instead of $(-2)^2=4$."],
    }),
    valuesTable("E(x)", [0, 1, -2], [1, 0, 21], {
      title: "Values of $3x^2-4x+1$",
      caption: "At $x=-2$ the value is $21$.",
    }),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eval-fig-q03",
      difficulty: "core",
      stem: "The table relates $x$ and $y$ through $y=2x+3$. Find the missing value of $y$ when $x=6$.",
      steps: [
        eqStep("Substitute $x=6$ into $y=2x+3$.", "$y=2(6)+3$", "M"),
        eqStep("Evaluate.", "$y=15$", "A"),
      ],
      finalAnswer: "$y=15$",
      commonErrors: ["Writing $y=2+6+3$ — the 2 multiplies $x$ only."],
    }),
    tableFigure(
      [
        {
          title: "Values of $y=2x+3$",
          columns: ["$x$", "$y$"],
          rows: [
            ["1", "5"],
            ["4", "11"],
            ["6", "?"],
          ],
        },
      ],
      "Each $y$ is twice $x$ plus 3.",
    ),
  ),
);

export const lesson68: Lesson = {
  id: "bank-u6-evaluating-expressions",
  code: "6-8",
  title: "Evaluating Algebraic Expressions",
  goal: "I CAN substitute values into algebraic expressions and formulae, including negative values, powers, fractions and decimals, applying the correct order of operations.",
  standards: ["HSA-SSE.A.1", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Substitution",
      definition:
        "Replacing a variable in an expression by a given numerical value.",
    },
    {
      term: "Order of operations",
      definition:
        "The agreed sequence (BODMAS) for evaluating an expression: brackets, orders, division and multiplication, then addition and subtraction.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-eval-basic",
      title: "Simple and multi-variable expressions",
      skill:
        "Substitute integer values into expressions with one, two or three variables.",
      lesson: lesson68Content,
      questions: C1,
    },
    {
      id: "bank-u6-eval-advanced",
      title: "Powers, brackets, fractions and decimals",
      skill:
        "Evaluate expressions containing indices, brackets, negative powers, fractions and decimals.",
      lesson: lesson68Content,
      questions: C2,
    },
    {
      id: "bank-u6-eval-formulae-missing",
      title: "Formulae and missing values",
      skill:
        "Substitute values into formulae and rearrange simple equations to find a missing variable.",
      lesson: lesson68Content,
      questions: C3,
    },
  ],
};

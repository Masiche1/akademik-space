import type { Lesson, Question } from "../../../types.ts";
import {
  quadGraph,
  quadIntercepts,
  tableFigure,
  withFigure,
} from "../figures.ts";
import { factQuestion, openQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q01",
    difficulty: "foundation",
    expr: "6x+12",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q02",
    difficulty: "foundation",
    expr: "8a+16",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q03",
    difficulty: "foundation",
    expr: "10y-15",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q04",
    difficulty: "foundation",
    expr: "14m+21",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q05",
    difficulty: "foundation",
    expr: "18p-24",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q06",
    difficulty: "foundation",
    expr: "20x+30",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q07",
    difficulty: "foundation",
    expr: "12a-36",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q08",
    difficulty: "foundation",
    expr: "25y+40",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q09",
    difficulty: "foundation",
    expr: "16m-28",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s1-q10",
    difficulty: "foundation",
    expr: "27p+45",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q01",
    difficulty: "foundation",
    expr: "3x+6x^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q02",
    difficulty: "foundation",
    expr: "5a^2+10a",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q03",
    difficulty: "foundation",
    expr: "7y^2-14y",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q04",
    difficulty: "foundation",
    expr: "4m^3+8m^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q05",
    difficulty: "foundation",
    expr: "6p^2-18p",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q06",
    difficulty: "foundation",
    expr: "9x^3+12x^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q07",
    difficulty: "foundation",
    expr: "10a^3-15a^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q08",
    difficulty: "foundation",
    expr: "12y^2+20y",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q09",
    difficulty: "foundation",
    expr: "15m^3-25m^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s2-q10",
    difficulty: "foundation",
    expr: "18p^2+30p",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q01",
    difficulty: "foundation",
    expr: "12x+18",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q02",
    difficulty: "foundation",
    expr: "15a^2+25a",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q03",
    difficulty: "foundation",
    expr: "21y^3-28y^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q04",
    difficulty: "foundation",
    expr: "16m^2+24m",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q05",
    difficulty: "foundation",
    expr: "18p^3-30p^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q06",
    difficulty: "foundation",
    expr: "24x^2+36x",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q07",
    difficulty: "foundation",
    expr: "35a^3-49a^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q08",
    difficulty: "foundation",
    expr: "42y^2+56y",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q09",
    difficulty: "foundation",
    expr: "32m^3-48m^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s3-q10",
    difficulty: "foundation",
    expr: "45p^2+60p",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q01",
    difficulty: "foundation",
    expr: "-3x-12",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q02",
    difficulty: "foundation",
    expr: "-5a+15",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q03",
    difficulty: "foundation",
    expr: "-4y^2-8y",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q04",
    difficulty: "foundation",
    expr: "-6m^2+18m",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q05",
    difficulty: "foundation",
    expr: "-7p^2-21p",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q06",
    difficulty: "foundation",
    expr: "-8x^2+24x",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q07",
    difficulty: "foundation",
    expr: "-10a^3-15a^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q08",
    difficulty: "foundation",
    expr: "-12y^2+36y",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q09",
    difficulty: "foundation",
    expr: "-15m^3+25m^2",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s4-q10",
    difficulty: "foundation",
    expr: "-18p^2-30p",
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q01",
    difficulty: "core",
    expr: "ax+ay+bx+by",
    answerTex: "(a+b)(x+y)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "x(a+b)+y(a+b)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(a+b)(x+y)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q02",
    difficulty: "core",
    expr: "3x+3y+ax+ay",
    answerTex: "(x+y)(a+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "3(x+y)+a(x+y)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x+y)(a+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q03",
    difficulty: "core",
    expr: "2am+2an+bm+bn",
    answerTex: "(a+b)(2m+n)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "2m(a+b)+n(a+b)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(a+b)(2m+n)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q04",
    difficulty: "core",
    expr: "xy+3x+2y+6",
    answerTex: "(x+2)(y+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "x(y+3)+2(y+3)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x+2)(y+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q05",
    difficulty: "core",
    expr: "ab-2a+3b-6",
    answerTex: "(a+3)(b-2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "a(b-2)+3(b-2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(a+3)(b-2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q06",
    difficulty: "core",
    expr: "4x+4y+ax+ay",
    answerTex: "(x+y)(a+4)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "4(x+y)+a(x+y)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x+y)(a+4)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q07",
    difficulty: "core",
    expr: "mn+5m+2n+10",
    answerTex: "(m+2)(n+5)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "m(n+5)+2(n+5)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(m+2)(n+5)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q08",
    difficulty: "core",
    expr: "3ab+6a+2b+4",
    answerTex: "(3a+2)(b+2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "b(3a+2)+2(3a+2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(3a+2)(b+2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q09",
    difficulty: "core",
    expr: "xy-4x+3y-12",
    answerTex: "(x+3)(y-4)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "x(y-4)+3(y-4)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x+3)(y-4)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C1.push(
  factQuestion({
    id: "bank-u6-fact-s5-q10",
    difficulty: "core",
    expr: "2pq+6p+q+3",
    answerTex: "(2p+1)(q+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "p(2q+1)+3(2q+1)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(2p+1)(q+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q01",
    difficulty: "core",
    expr: "x^2+5x+6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q02",
    difficulty: "core",
    expr: "x^2+7x+12",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q03",
    difficulty: "core",
    expr: "x^2+8x+15",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q04",
    difficulty: "core",
    expr: "x^2+9x+20",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q05",
    difficulty: "core",
    expr: "x^2+6x+8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q06",
    difficulty: "core",
    expr: "x^2+10x+21",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q07",
    difficulty: "core",
    expr: "x^2+11x+30",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q08",
    difficulty: "core",
    expr: "x^2+12x+35",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q09",
    difficulty: "core",
    expr: "x^2+13x+40",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s6-q10",
    difficulty: "core",
    expr: "x^2+14x+48",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q01",
    difficulty: "core",
    expr: "x^2-5x+6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q02",
    difficulty: "core",
    expr: "x^2-7x+12",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q03",
    difficulty: "core",
    expr: "x^2-8x+15",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q04",
    difficulty: "core",
    expr: "x^2-9x+20",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q05",
    difficulty: "core",
    expr: "x^2-6x+8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q06",
    difficulty: "core",
    expr: "x^2-10x+21",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q07",
    difficulty: "core",
    expr: "x^2-11x+30",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q08",
    difficulty: "core",
    expr: "x^2-12x+35",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q09",
    difficulty: "core",
    expr: "x^2-13x+40",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s7-q10",
    difficulty: "core",
    expr: "x^2-14x+48",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q01",
    difficulty: "core",
    expr: "x^2+x-6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q02",
    difficulty: "core",
    expr: "x^2+2x-8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q03",
    difficulty: "core",
    expr: "x^2+3x-10",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q04",
    difficulty: "core",
    expr: "x^2+4x-12",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q05",
    difficulty: "core",
    expr: "x^2-x-12",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q06",
    difficulty: "core",
    expr: "x^2-2x-15",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q07",
    difficulty: "core",
    expr: "x^2-3x-18",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q08",
    difficulty: "core",
    expr: "x^2-4x-21",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q09",
    difficulty: "core",
    expr: "x^2+5x-24",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s8-q10",
    difficulty: "core",
    expr: "x^2-5x-24",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q01",
    difficulty: "core",
    expr: "2x^2+7x+3",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q02",
    difficulty: "core",
    expr: "2x^2+9x+10",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q03",
    difficulty: "core",
    expr: "3x^2+10x+8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q04",
    difficulty: "core",
    expr: "3x^2+11x+6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q05",
    difficulty: "core",
    expr: "4x^2+11x+6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q06",
    difficulty: "core",
    expr: "5x^2+13x+6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q07",
    difficulty: "core",
    expr: "2x^2-7x+3",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q08",
    difficulty: "core",
    expr: "3x^2-10x+8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q09",
    difficulty: "core",
    expr: "4x^2-12x+9",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s9-q10",
    difficulty: "core",
    expr: "6x^2+11x+3",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q01",
    difficulty: "core",
    expr: "-x^2+5x-6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q02",
    difficulty: "core",
    expr: "-x^2+7x-12",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q03",
    difficulty: "core",
    expr: "-2x^2-7x-3",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q04",
    difficulty: "core",
    expr: "-3x^2+10x-8",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q05",
    difficulty: "core",
    expr: "-4x^2-11x-6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q06",
    difficulty: "core",
    expr: "-5x^2+13x-6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q07",
    difficulty: "core",
    expr: "-2x^2+7x-3",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q08",
    difficulty: "core",
    expr: "-3x^2-11x-6",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q09",
    difficulty: "core",
    expr: "-4x^2+12x-9",
  }),
);
C2.push(
  factQuestion({
    id: "bank-u6-fact-s10-q10",
    difficulty: "core",
    expr: "-6x^2-11x-3",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q01",
    difficulty: "challenge",
    expr: "x^2-25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q02",
    difficulty: "challenge",
    expr: "a^2-49",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q03",
    difficulty: "challenge",
    expr: "y^2-64",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q04",
    difficulty: "challenge",
    expr: "4x^2-9",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q05",
    difficulty: "challenge",
    expr: "9a^2-16",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q06",
    difficulty: "challenge",
    expr: "25y^2-36",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q07",
    difficulty: "challenge",
    expr: "16m^2-81",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q08",
    difficulty: "challenge",
    expr: "49p^2-100",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q09",
    difficulty: "challenge",
    expr: "100x^2-121",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s11-q10",
    difficulty: "challenge",
    expr: "121a^2-144",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q01",
    difficulty: "challenge",
    expr: "x^2+6x+9",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q02",
    difficulty: "challenge",
    expr: "x^2-8x+16",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q03",
    difficulty: "challenge",
    expr: "a^2+10a+25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q04",
    difficulty: "challenge",
    expr: "y^2-12y+36",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q05",
    difficulty: "challenge",
    expr: "4x^2+12x+9",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q06",
    difficulty: "challenge",
    expr: "9a^2-24a+16",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q07",
    difficulty: "challenge",
    expr: "25y^2+30y+9",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q08",
    difficulty: "challenge",
    expr: "16m^2-40m+25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q09",
    difficulty: "challenge",
    expr: "36p^2+60p+25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s12-q10",
    difficulty: "challenge",
    expr: "49x^2-70x+25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q01",
    difficulty: "challenge",
    expr: "x^3+3x^2+2x+6",
    answerTex: "(x^2+2)(x+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "x^2(x+3)+2(x+3)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x^2+2)(x+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q02",
    difficulty: "challenge",
    expr: "2a^3+4a^2+3a+6",
    answerTex: "(2a^2+3)(a+2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "2a^2(a+2)+3(a+2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(2a^2+3)(a+2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q03",
    difficulty: "challenge",
    expr: "xy+2x+3y+6",
    answerTex: "(x+2)(y+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "x(y+3)+2(y+3)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(x+2)(y+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q04",
    difficulty: "challenge",
    expr: "3m^2+6m+5m+10",
    answerTex: "(3m+5)(m+2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "3m(m+2)+5(m+2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(3m+5)(m+2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q05",
    difficulty: "challenge",
    expr: "2x^2-8x+3x-12",
    answerTex: "(2x+3)(x-4)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "2x(x-4)+3(x-4)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(2x+3)(x-4)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q06",
    difficulty: "challenge",
    expr: "ab+ac+2b+2c",
    answerTex: "(a+2)(b+c)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "a(b+c)+2(b+c)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(a+2)(b+c)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q07",
    difficulty: "challenge",
    expr: "4p^2+8p-3p-6",
    answerTex: "(4p-3)(p+2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "4p(p+2)-3(p+2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(4p-3)(p+2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q08",
    difficulty: "challenge",
    expr: "6x^2+9x+4x+6",
    answerTex: "(3x+2)(2x+3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "2x(3x+2)+3(3x+2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(3x+2)(2x+3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q09",
    difficulty: "challenge",
    expr: "mn-3m+2n-6",
    answerTex: "(m+2)(n-3)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "m(n-3)+2(n-3)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(m+2)(n-3)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s13-q10",
    difficulty: "challenge",
    expr: "5a^2-10a+3a-6",
    answerTex: "(5a+3)(a-2)",
    steps: [
      {
        reasoning: "Group the terms into pairs and factorise each pair.",
        working: "5a(a-2)+3(a-2)",
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Take out the common bracket to complete the factorisation.",
        working: "(5a+3)(a-2)",
        markCode: "A",
        marks: 2,
      },
    ],
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q01",
    difficulty: "challenge",
    expr: "6x^2+18x",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q02",
    difficulty: "challenge",
    expr: "3x^2-27",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q03",
    difficulty: "challenge",
    expr: "2x^2+10x+12",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q04",
    difficulty: "challenge",
    expr: "4a^2-16a+16",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q05",
    difficulty: "challenge",
    expr: "5y^2-45",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q06",
    difficulty: "challenge",
    expr: "3m^2+15m+18",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q07",
    difficulty: "challenge",
    expr: "2p^2-8p+8",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q08",
    difficulty: "challenge",
    expr: "6x^2-24",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q09",
    difficulty: "challenge",
    expr: "4a^2+20a+24",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s14-q10",
    difficulty: "challenge",
    expr: "9y^2-30y+25",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q01",
    difficulty: "challenge",
    expr: "6x^2+17x+12",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q02",
    difficulty: "challenge",
    expr: "8x^2-14x+3",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q03",
    difficulty: "challenge",
    expr: "12x^2+11x-5",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q04",
    difficulty: "challenge",
    expr: "10x^2-13x+4",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q05",
    difficulty: "challenge",
    expr: "15x^2+2x-8",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q06",
    difficulty: "challenge",
    expr: "6a^2-19a+15",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q07",
    difficulty: "challenge",
    expr: "12y^2-7y-10",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q08",
    difficulty: "challenge",
    expr: "9m^2-24m+16",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q09",
    difficulty: "challenge",
    expr: "16p^2-25q^2",
  }),
);
C3.push(
  factQuestion({
    id: "bank-u6-fact-s15-q10",
    difficulty: "challenge",
    expr: "2x^3+8x^2+6x",
  }),
);
const lesson67Content = {
  sections: [
    {
      heading: "Common factors",
      body: "Take out the highest common factor of all terms first: coefficients and variables together, e.g. $6x^2+9x=3x(2x+3)$.",
    },
    {
      heading: "Quadratics",
      figure: quadGraph(1, -5, 6, {
        x: [-1, 7],
        y: [-8, 12],
        points: quadIntercepts([2, 3]),
        caption: "The roots of $x^2-5x+6=0$ are $x=2$ and $x=3$.",
      }),
      body: "For $x^2+bx+c$, find two numbers that multiply to $c$ and add to $b$. For $ax^2+bx+c$ with $a>1$, use the grid or trial method.",
    },
    {
      heading: "Special patterns",
      body: "$a^2-b^2=(a-b)(a+b)$ and $a^2\\pm2ab+b^2=(a\\pm b)^2$. For four terms, group into pairs with a common factor.",
    },
  ],
  keyFormulas: [
    {
      name: "HCF",
      statement:
        "Take out the highest common factor of coefficients and the lowest power of each variable.",
    },
    {
      name: "Quadratic",
      statement: "$x^2+bx+c=(x+p)(x+q)$ where $p+q=b$, $pq=c$.",
    },
    {
      name: "Special",
      statement: "$a^2-b^2=(a-b)(a+b)$; $\\; (a\\pm b)^2=a^2\\pm2ab+b^2$.",
    },
  ],
  workedExample: {
    problem: "Factorise $x^2-5x+6$.",
    solution:
      "Find two numbers multiplying to $6$ and adding to $-5$: $-2$ and $-3$. So $x^2-5x+6=(x-2)(x-3)$.",
    figure: quadGraph(1, -5, 6, {
      x: [-1, 7],
      y: [-8, 12],
      points: quadIntercepts([2, 3]),
      caption: "The $x$-intercepts $2$ and $3$ give the factors $(x-2)(x-3)$.",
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
      id: "bank-u6-fact-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $6x+12$ and of $6(x+2)$. Write $6x+12$ in factorised form.",
      steps: [
        eqStep(
          "Take out the highest common factor $6$.",
          "$6x+12=6(x+2)$",
          "M",
        ),
        eqStep("State the factorised form.", "$6(x+2)$", "A"),
      ],
      finalAnswer: "$6(x+2)$",
      commonErrors: ["Writing $2(3x+6)$ — the HCF is $6$, not $2$."],
    }),
    tableFigure(
      [
        {
          title: "Values of $6x+12$ and $6(x+2)$",
          columns: ["$x$", "$6x+12$", "$6(x+2)$"],
          rows: [
            ["1", "18", "18"],
            ["2", "24", "24"],
            ["3", "30", "30"],
          ],
        },
      ],
      "The columns agree, confirming $6x+12=6(x+2)$.",
    ),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-fact-fig-q02",
      difficulty: "core",
      stem: "The graph shows $y=x^2-7x+12$, which crosses the $x$-axis at $x=3$ and $x=4$. Write the quadratic in factorised form.",
      steps: [
        eqStep(
          "Roots $3$ and $4$ give factors $(x-3)$ and $(x-4)$.",
          "$(x-3)(x-4)$",
          "M",
        ),
        eqStep("Check: $(x-3)(x-4)=x^2-7x+12$.", "$x^2-7x+12=(x-3)(x-4)$", "A"),
      ],
      finalAnswer: "$(x-3)(x-4)$",
      commonErrors: [
        "Writing $(x+3)(x+4)$ — positive roots need negative signs in the factors.",
      ],
    }),
    quadGraph(1, -7, 12, {
      x: [-1, 9],
      y: [-8, 12],
      points: quadIntercepts([3, 4]),
      caption: "The $x$-intercepts are $x=3$ and $x=4$.",
    }),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-fact-fig-q03",
      difficulty: "challenge",
      stem: "The graph shows $y=x^2-25$, which crosses the $x$-axis at $x=-5$ and $x=5$. Write the quadratic in factorised form using the difference of two squares.",
      steps: [
        eqStep("$x^2-25=x^2-5^2=(x-5)(x+5)$.", "$(x-5)(x+5)$", "M"),
        eqStep("State the factorised form.", "$(x-5)(x+5)$", "A"),
      ],
      finalAnswer: "$(x-5)(x+5)$",
      commonErrors: [
        "Writing $(x-25)(x+1)$ — the difference of squares needs equal square roots.",
      ],
    }),
    quadGraph(1, 0, -25, {
      x: [-8, 8],
      y: [-30, 10],
      points: quadIntercepts([-5, 5]),
      caption: "The $x$-intercepts are $x=-5$ and $x=5$.",
    }),
  ),
);

export const lesson67: Lesson = {
  id: "bank-u6-factorising-expressions",
  code: "6-7",
  title: "Factorising Algebraic Expressions",
  goal: "I CAN factorise expressions fully \u2014 common factors, quadratics, difference of two squares, perfect squares, grouping and four-term expressions.",
  standards: ["HSA-SSE.A.2", "HSA-SSE.B.3"],
  vocabulary: [
    {
      term: "Factorisation",
      definition: "Writing an expression as a product of simpler factors.",
    },
    {
      term: "Common factor",
      definition: "A factor shared by every term; always take it out first.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-fact-c1",
      title: "Common factors and grouping",
      skill:
        "Take out the HCF and factorise four-term expressions by grouping.",
      lesson: lesson67Content,
      questions: C1,
    },
    {
      id: "bank-u6-fact-c2",
      title: "Factorising quadratics",
      skill:
        "Factorise $x^2+bx+c$ and $ax^2+bx+c$ including negative coefficients.",
      lesson: lesson67Content,
      questions: C2,
    },
    {
      id: "bank-u6-fact-c3",
      title: "Special factorisations",
      skill:
        "Apply difference of two squares and perfect-square identities, then mixed challenges.",
      lesson: lesson67Content,
      questions: C3,
    },
  ],
};

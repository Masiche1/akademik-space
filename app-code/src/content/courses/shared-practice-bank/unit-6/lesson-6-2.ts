import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { withFigure } from "../figures.ts";
import { eqQuestion, openQuestion, wordEqQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q01",
    difficulty: "foundation",
    eq: "2x+3=11",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q02",
    difficulty: "foundation",
    eq: "3a+4=19",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q03",
    difficulty: "foundation",
    eq: "4y+5=25",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q04",
    difficulty: "foundation",
    eq: "5m+2=32",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q05",
    difficulty: "foundation",
    eq: "6p+7=43",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q06",
    difficulty: "foundation",
    eq: "3x+8=29",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q07",
    difficulty: "foundation",
    eq: "7b+6=41",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q08",
    difficulty: "foundation",
    eq: "8n+9=57",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q09",
    difficulty: "foundation",
    eq: "9k+4=67",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s1-q10",
    difficulty: "foundation",
    eq: "12t+5=89",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q01",
    difficulty: "foundation",
    eq: "2x-3=9",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q02",
    difficulty: "foundation",
    eq: "3a-5=16",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q03",
    difficulty: "foundation",
    eq: "4y-7=21",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q04",
    difficulty: "foundation",
    eq: "5m-4=31",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q05",
    difficulty: "foundation",
    eq: "6p-8=28",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q06",
    difficulty: "foundation",
    eq: "7x-9=40",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q07",
    difficulty: "foundation",
    eq: "8b-6=58",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q08",
    difficulty: "foundation",
    eq: "9n-5=67",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q09",
    difficulty: "foundation",
    eq: "10k-12=48",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s2-q10",
    difficulty: "foundation",
    eq: "12t-7=89",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q01",
    difficulty: "foundation",
    eq: "(x)/(2)+3=8",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q02",
    difficulty: "foundation",
    eq: "(a)/(3)+4=10",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q03",
    difficulty: "foundation",
    eq: "(y)/(4)+5=9",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q04",
    difficulty: "foundation",
    eq: "(m)/(5)+2=8",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q05",
    difficulty: "foundation",
    eq: "(p)/(6)+7=12",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q06",
    difficulty: "foundation",
    eq: "(x)/(7)+3=11",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q07",
    difficulty: "foundation",
    eq: "(b)/(8)+6=10",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q08",
    difficulty: "foundation",
    eq: "(n)/(9)+4=13",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q09",
    difficulty: "foundation",
    eq: "(k)/(10)+5=12",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s3-q10",
    difficulty: "foundation",
    eq: "(t)/(12)+8=15",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q01",
    difficulty: "core",
    eq: "(x)/(2)-3=5",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q02",
    difficulty: "core",
    eq: "(a)/(3)-4=6",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q03",
    difficulty: "core",
    eq: "(y)/(4)-2=7",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q04",
    difficulty: "core",
    eq: "(m)/(5)-5=3",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q05",
    difficulty: "core",
    eq: "(p)/(6)-7=4",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q06",
    difficulty: "core",
    eq: "(x)/(8)-3=9",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q07",
    difficulty: "core",
    eq: "(b)/(9)-6=5",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q08",
    difficulty: "core",
    eq: "(n)/(10)-4=8",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q09",
    difficulty: "core",
    eq: "(k)/(12)-5=7",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq2-s4-q10",
    difficulty: "core",
    eq: "(t)/(15)-8=6",
  }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q01", difficulty: "core", eq: "-2x+5=13" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q02", difficulty: "core", eq: "-3a+4=19" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q03", difficulty: "core", eq: "-4y-3=17" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q04", difficulty: "core", eq: "-5m+7=-18" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q05", difficulty: "core", eq: "-6p-8=28" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q06", difficulty: "core", eq: "3x-7=-22" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q07", difficulty: "core", eq: "4b+9=-15" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q08", difficulty: "core", eq: "-7n+5=-30" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q09", difficulty: "core", eq: "8k-12=-44" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s5-q10", difficulty: "core", eq: "-9t-6=-51" }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q01",
    difficulty: "core",
    eq: "(x)/(2)+4=9",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q02",
    difficulty: "core",
    eq: "(a)/(3)-2=5",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q03",
    difficulty: "core",
    eq: "(y)/(4)+3=8",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q04",
    difficulty: "core",
    eq: "(m)/(5)-4=6",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q05",
    difficulty: "core",
    eq: "(2p)/(3)+5=11",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q06",
    difficulty: "core",
    eq: "(3x)/(4)-2=7",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q07",
    difficulty: "core",
    eq: "(5a)/(2)+3=13",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q08",
    difficulty: "core",
    eq: "(7y)/(3)-4=10",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q09",
    difficulty: "core",
    eq: "(2m)/(5)+6=14",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s6-q10",
    difficulty: "core",
    eq: "(3t)/(7)-5=4",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q01",
    difficulty: "core",
    eq: "2x+1.5=9.5",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q02",
    difficulty: "core",
    eq: "3a-2.5=12.5",
  }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s7-q03", difficulty: "core", eq: "0.5y+3=7" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s7-q04", difficulty: "core", eq: "1.5m-4=8" }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s7-q05", difficulty: "core", eq: "2.5p+5=20" }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q06",
    difficulty: "core",
    eq: "0.2x-1.5=2.5",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q07",
    difficulty: "core",
    eq: "1.2b+3.6=9.6",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q08",
    difficulty: "core",
    eq: "2.5n-7.5=10",
  }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq2-s7-q09", difficulty: "core", eq: "0.75k+2=8" }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s7-q10",
    difficulty: "core",
    eq: "1.25t-3.75=6.25",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q01",
    difficulty: "challenge",
    eq: "4x+7=31",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q02",
    difficulty: "challenge",
    eq: "6a-11=25",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q03",
    difficulty: "challenge",
    eq: "(y)/(3)+8=13",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q04",
    difficulty: "challenge",
    eq: "(m)/(4)-6=5",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q05",
    difficulty: "challenge",
    eq: "-5p+12=37",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q06",
    difficulty: "challenge",
    eq: "7x-15=-1",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q07",
    difficulty: "challenge",
    eq: "(3b)/(5)+4=16",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q08",
    difficulty: "challenge",
    eq: "-2n-9=15",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q09",
    difficulty: "challenge",
    eq: "0.4k+3.2=7.2",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq2-s8-q10",
    difficulty: "challenge",
    eq: "-(3t)/(4)+5=11",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q01",
    difficulty: "challenge",
    eq: "2(x+3)=18",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q02",
    difficulty: "challenge",
    eq: "3(a-4)=21",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q03",
    difficulty: "challenge",
    eq: "4(2y+1)=36",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q04",
    difficulty: "challenge",
    eq: "5(2m-3)=35",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q05",
    difficulty: "challenge",
    eq: "3(2p+5)=27",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q06",
    difficulty: "challenge",
    eq: "2(3x-4)+5=19",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q07",
    difficulty: "challenge",
    eq: "4(a+2)-3=25",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q08",
    difficulty: "challenge",
    eq: "3(2b-5)+4=25",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q09",
    difficulty: "challenge",
    eq: "2(3n+4)-5=21",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s9-q10",
    difficulty: "challenge",
    eq: "5(2t-3)+2=37",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q01",
    difficulty: "challenge",
    eq: "(x+3)/(2)=6",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q02",
    difficulty: "challenge",
    eq: "(a-4)/(3)=5",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q03",
    difficulty: "challenge",
    eq: "(2y+1)/(5)=3",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q04",
    difficulty: "challenge",
    eq: "(3m-2)/(4)=7",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q05",
    difficulty: "challenge",
    eq: "(2p+5)/(3)=9",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q06",
    difficulty: "challenge",
    eq: "(3(x-2))/(4)=6",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q07",
    difficulty: "challenge",
    eq: "(2(a+5))/(3)=8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q08",
    difficulty: "challenge",
    eq: "(5(y-1))/(2)=15",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q09",
    difficulty: "challenge",
    eq: "(3(2m+1))/(5)=9",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s10-q10",
    difficulty: "challenge",
    eq: "(4(2t-3))/(7)=8",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q01",
    difficulty: "core",
    story: "Three times a number, increased by 5, gives 26. Find the number.",
    eq: "3x+5=26",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q02",
    difficulty: "core",
    story: "Five times a number, decreased by 7, gives 38. Find the number.",
    eq: "5x-7=38",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q03",
    difficulty: "core",
    story: "Twice a number, increased by 9, gives 31. Find the number.",
    eq: "2x+9=31",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q04",
    difficulty: "core",
    story: "Four times a number, decreased by 12, gives 28. Find the number.",
    eq: "4x-12=28",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q05",
    difficulty: "core",
    story:
      "A number is divided by 3, then increased by 6. The result is 14. Find the number.",
    eq: "x/3+6=14",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q06",
    difficulty: "core",
    story:
      "A taxi charges a fixed fee of Ksh 100 plus Ksh 40 per kilometre. The total fare is Ksh 500. How many kilometres were travelled?",
    eq: "100+40x=500",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q07",
    difficulty: "core",
    story:
      "A mobile phone costs Ksh 2,000 as a deposit, followed by 6 equal monthly payments. The total cost is Ksh 11,000. What is each monthly payment?",
    eq: "2000+6x=11000",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q08",
    difficulty: "core",
    story:
      "A rectangle has a width of $x$ cm and a length of $2x+3$ cm. Its perimeter is 42 cm. Find its width and length.",
    eq: "2x+2(2x+3)=42",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q09",
    difficulty: "core",
    story:
      "A father is three times as old as his son. The sum of their ages is 48 years. Find their ages.",
    eq: "x+3x=48",
  }),
);
C3.push(
  wordEqQuestion({
    id: "bank-u6-eq2-s11-q10",
    difficulty: "core",
    story:
      "A school buys 5 identical calculators and pays Ksh 500 delivery charges. The total bill is Ksh 4,000. Find the cost of one calculator.",
    eq: "5x+500=4000",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q01",
    difficulty: "challenge",
    eq: "(3x-5)/(2)=11",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q02",
    difficulty: "challenge",
    eq: "(5a+3)/(4)=7",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q03",
    difficulty: "challenge",
    eq: "(2y-7)/(3)=-5",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q04",
    difficulty: "challenge",
    eq: "(4m+9)/(5)=3",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q05",
    difficulty: "challenge",
    eq: "-(3p-4)/(2)=8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q06",
    difficulty: "challenge",
    eq: "0.25(4x+8)=7",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q07",
    difficulty: "challenge",
    eq: "(2(3a-5))/(7)=4",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q08",
    difficulty: "challenge",
    eq: "(5(2y+1))/(3)=15",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q09",
    difficulty: "challenge",
    eq: "3-(2m+1)/(4)=0",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq2-s12-q10",
    difficulty: "challenge",
    eq: "(3(2t-5))/(4)+2=8",
  }),
);
const lesson62Content = {
  sections: [
    {
      heading: "Undoing two operations",
      body: "A two-step equation applies two operations to the variable, e.g. $3x+5=20$ multiplies by 3 then adds 5. Undo them in reverse order: subtract 5 first, then divide by 3.",
      figure: {
        kind: "graph",
        x: [-2, 8],
        y: [-5, 25],
        grid: true,
        axes: true,
        series: [
          { kind: "fn", fn: { name: "linear", a: 3, b: 5 }, label: "$y=3x+5$" },
          {
            kind: "fn",
            fn: { name: "linear", a: 0, b: 20 },
            label: "$y=20$",
            dashed: true,
          },
        ],
        points: [{ at: [5, 20], label: "$(5,20)$" }],
        caption:
          "Solving $3x+5=20$ is finding where the two graphs meet: $x=5$.",
      } satisfies DiagramSpecInput,
    },
    {
      heading: "Choosing the order",
      body: "Always undo the operation closest to the variable first \u2014 the one applied last. With $\\frac{x}{4}-7=9$, add 7 first, then multiply by 4.",
    },
    {
      heading: "Checking",
      body: "Substitute the answer back into the original equation to confirm both sides are equal.",
    },
  ],
  keyFormulas: [
    {
      name: "Order of undoing",
      statement:
        "Undo addition/subtraction first only when it is the outermost operation; otherwise work from the outside in.",
    },
    {
      name: "Balance rule",
      statement:
        "Whatever is done to one side of the equation must be done to the other.",
    },
  ],
  workedExample: {
    problem: "Solve $3x+5=20$.",
    solution:
      "Subtract 5 from both sides: $3x=15$. Divide both sides by 3: $x=5$. Check: $3(5)+5=20$.",
    figure: {
      kind: "graph",
      x: [-2, 8],
      y: [-5, 25],
      grid: true,
      axes: true,
      series: [
        { kind: "fn", fn: { name: "linear", a: 3, b: 5 }, label: "$y=3x+5$" },
        {
          kind: "fn",
          fn: { name: "linear", a: 0, b: 20 },
          label: "$y=20$",
          dashed: true,
        },
      ],
      points: [{ at: [5, 20], label: "$(5,20)$" }],
      caption: "The intersection $(5,20)$ gives the solution $x=5$.",
    } satisfies DiagramSpecInput,
  },
};

/** Graph of two lines $y=m_1x+c_1$ and $y=m_2x+c_2$ meeting at `pt`. */
const meet2 = (
  m1: number,
  c1: number,
  m2: number,
  c2: number,
  pt: [number, number],
  x: [number, number],
  y: [number, number],
  caption: string,
): DiagramSpecInput => ({
  kind: "graph",
  x,
  y,
  grid: true,
  axes: true,
  series: [
    { kind: "fn", fn: { name: "linear", a: m1, b: c1 }, label: "$L_1$" },
    { kind: "fn", fn: { name: "linear", a: m2, b: c2 }, label: "$L_2$" },
  ],
  points: [{ at: pt, label: `(${pt[0]},${pt[1]})` }],
  caption,
});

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
      id: "bank-u6-eq2-fig-q01",
      difficulty: "foundation",
      stem: "The graph shows the lines $y=2x+3$ and $y=11$. The solution of $2x+3=11$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        eqStep("Read the intersection point from the graph.", "$(4,11)$", "M"),
        eqStep("The $x$-coordinate is the solution.", "$x=4$", "A"),
      ],
      finalAnswer: "$x=4$",
      commonErrors: ["Reading the $y$-coordinate $11$ as the answer."],
    }),
    meet2(
      2,
      3,
      0,
      11,
      [4, 11],
      [-4, 10],
      [-5, 25],
      "The lines $y=2x+3$ and $y=11$ meet at $(4,11).",
    ),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eq2-fig-q02",
      difficulty: "core",
      stem: "The graph shows the lines $y=\\frac{x}{3}-2$ and $y=4$. The solution of $\\frac{x}{3}-2=4$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        eqStep("Read the intersection point from the graph.", "$(18,4)$", "M"),
        eqStep("The $x$-coordinate is the solution.", "$x=18$", "A"),
      ],
      finalAnswer: "$x=18$",
      commonErrors: [
        "Multiplying by 3 before adding 2 — undo $-2$ first: $\\frac{x}{3}=6$, then $x=18$.",
      ],
    }),
    meet2(
      1 / 3,
      -2,
      0,
      4,
      [18, 4],
      [-6, 30],
      [-6, 10],
      "The lines $y=\\frac{x}{3}-2$ and $y=4$ meet at $(18,4).",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eq2-fig-q03",
      difficulty: "core",
      stem: "The diagram shows a function machine: the input $x$ is doubled and then 5 is added, giving the output 17. Write and solve the equation.",
      steps: [
        eqStep("Translate the machine into an equation.", "$2x+5=17$", "M"),
        eqStep("Subtract 5, then divide by 2.", "$x=6$", "A"),
      ],
      finalAnswer: "$x=6$",
      commonErrors: ["Writing $2(x+5)=17$ — the 5 is added after doubling."],
    }),
    {
      kind: "geometry",
      view: { x: [-0.5, 11.5], y: [-1, 3] },
      grid: false,
      axes: false,
      elements: [
        {
          t: "polygon",
          points: [
            [0, 0],
            [1.6, 0],
            [1.6, 1.2],
            [0, 1.2],
          ],
          fill: "url(#g-blue)",
        },
        { t: "label", at: [0.8, 0.6], text: "Input: $x$", anchor: "middle" },
        { t: "segment", from: [1.7, 0.6], to: [2.9, 0.6], arrow: true },
        {
          t: "polygon",
          points: [
            [3, 0],
            [4.9, 0],
            [4.9, 1.2],
            [3, 1.2],
          ],
          fill: "url(#g-amber)",
        },
        { t: "label", at: [3.95, 0.6], text: "double", anchor: "middle" },
        { t: "segment", from: [5.0, 0.6], to: [6.2, 0.6], arrow: true },
        {
          t: "polygon",
          points: [
            [6.3, 0],
            [8.2, 0],
            [8.2, 1.2],
            [6.3, 1.2],
          ],
          fill: "url(#g-amber)",
        },
        { t: "label", at: [7.25, 0.6], text: "add $5$", anchor: "middle" },
        { t: "segment", from: [8.3, 0.6], to: [9.5, 0.6], arrow: true },
        {
          t: "polygon",
          points: [
            [9.6, 0],
            [11.2, 0],
            [11.2, 1.2],
            [9.6, 1.2],
          ],
          fill: "url(#g-green)",
        },
        { t: "label", at: [10.4, 0.6], text: "Output: $17$", anchor: "middle" },
      ],
      caption: "Find the input that produces the output 17.",
    } satisfies DiagramSpecInput,
  ),
);

export const lesson62: Lesson = {
  id: "bank-u6-two-step-equations",
  code: "6-2",
  title: "Solving Two-Step Equations",
  goal: "I CAN solve two-step linear equations by undoing addition/subtraction and multiplication/division in the correct order, including negatives, fractions, decimals and brackets.",
  standards: ["HSA-REI.B.3", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Inverse operations",
      definition:
        "The operations that undo each other: addition undoes subtraction, multiplication undoes division.",
    },
    {
      term: "Two-step equation",
      definition:
        "An equation that needs two inverse operations to isolate the variable.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-eq2-c1",
      title: "Two-step equations with +, \u2212, \u00d7, \u00f7",
      skill:
        "Apply two inverse operations in reverse order to isolate the variable.",
      lesson: lesson62Content,
      questions: C1,
    },
    {
      id: "bank-u6-eq2-c2",
      title: "Negative coefficients, fractions and decimals",
      skill:
        "Handle equations where the coefficient or constant is negative, fractional or decimal.",
      lesson: lesson62Content,
      questions: C2,
    },
    {
      id: "bank-u6-eq2-c3",
      title: "Brackets, word problems and challenge",
      skill:
        "Clear brackets or fractions first, translate word problems into equations, and solve multi-operation challenge equations.",
      lesson: lesson62Content,
      questions: C3,
    },
  ],
};

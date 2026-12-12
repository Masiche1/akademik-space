import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  addS,
  exprTex,
  fr,
  linX,
  mq,
  mulS,
  negS,
  polyOf,
  polyTex,
  polyX,
  pwS,
  qst,
  rootsOf,
  rootsAnswer,
  type Expr,
} from "../quadlib.ts";
import { labeledRectFigure, withFigure } from "../figures.ts";

const norm = (s: string): string => s.replace(/[{}]/g, "");

/** Render factored expr + expanded polynomial form. */
function forms(e: Expr): { fact: string; std: string | null } {
  const p = polyOf(e);
  const std = p ? polyTex(p) : null;
  return {
    fact: exprTex(e),
    std: std !== null && norm(std) === norm(exprTex(e)) ? null : std,
  };
}

function formQ(
  id: string,
  d: "foundation" | "core",
  stem: string,
  e: Expr,
  extra?: string,
): Question {
  const { fact, std } = forms(e);
  const steps: MarkStep[] = [
    qst(
      "Translate the situation into algebra.",
      "let the unknown be $x$; identify the quantities described",
      "M",
    ),
    qst("Form the required expression.", fact, "A"),
  ];
  if (std && std !== fact)
    steps.push(qst("Expand into standard form.", std, "M"));
  if (extra) steps.push(qst("Interpret the result.", extra, "R"));
  return mq({
    id,
    difficulty: d,
    stem,
    steps,
    finalAnswer: `$${fact}${std && std !== fact ? `=${std}` : ""}$`,
  });
}

function eqQ(
  id: string,
  d: "foundation" | "core" | "challenge",
  stem: string,
  e: Expr,
  rhs: string,
  solve?: { roots: ReturnType<typeof rootsOf>; note: string },
): Question {
  const { fact, std } = forms(e);
  const eqTex = `${fact}${rhs === "0" ? "=0" : `=${rhs}`}`;
  const steps: MarkStep[] = [
    qst("Translate the situation and form the equation.", eqTex, "M"),
  ];
  if (std && std !== fact)
    steps.push(
      qst(
        "Expand to standard form.",
        `${std}${rhs === "0" ? "=0" : `=${rhs}`}`,
        "A",
      ),
    );
  if (solve) {
    steps.push(qst("Solve the equation.", rootsAnswer(solve.roots), "M"));
    steps.push(qst(solve.note, rootsAnswer(solve.roots), "A"));
  }
  return mq({
    id,
    difficulty: d,
    stem,
    steps,
    finalAnswer: `$${eqTex}${std && std !== fact ? ` \\;\\Rightarrow\\; ${std}${rhs === "0" ? "=0" : `=${rhs}`}` : ""}${solve ? `;\\ ${rootsAnswer(solve.roots)}` : ""}$`,
  });
}

const X = linX(1, 0); // x
const lx = (p: number, q: number) => linX(p, q);

/* ---------- Set 1: basic algebraic modelling ---------- */
const set1: Question[] = [
  formQ(
    "bank-u5-f1-q01",
    "foundation",
    "A number is $x$. Form an expression for the product of the number and the number that is 5 greater than it.",
    mulS(X, lx(1, 5)),
  ),
  withFigure(
    formQ(
      "bank-u5-f1-q02",
      "foundation",
      "A rectangle has width $x$ cm and length 4 cm greater than its width. Form an expression for its area.",
      mulS(X, lx(1, 4)),
    ),
    labeledRectFigure({ width: "$x$", length: "$(x+4)$" }),
  ),
  formQ(
    "bank-u5-f1-q03",
    "foundation",
    "A square has side length $x+3$ cm. Form an expression for its area.",
    pwS(lx(1, 3), 2),
  ),
  formQ(
    "bank-u5-f1-q04",
    "core",
    "A rectangle has length $2x+1$ cm and width $x-2$ cm. Express its area as a quadratic expression.",
    mulS(lx(2, 1), lx(1, -2)),
  ),
  formQ(
    "bank-u5-f1-q05",
    "foundation",
    "The product of two consecutive integers is required. If the smaller is $x$, form the expression.",
    mulS(X, lx(1, 1)),
  ),
  formQ(
    "bank-u5-f1-q06",
    "foundation",
    "The product of two consecutive even integers is required. If the smaller is $x$, form the expression.",
    mulS(X, lx(1, 2)),
  ),
  formQ(
    "bank-u5-f1-q07",
    "foundation",
    "A number is increased by 7, and the result is multiplied by the original number. Form a quadratic expression.",
    mulS(X, lx(1, 7)),
  ),
  formQ(
    "bank-u5-f1-q08",
    "core",
    "The square of a number is decreased by three times the number. Form an expression.",
    addS(pwS(X, 2), negS(lx(3, 0))),
  ),
  formQ(
    "bank-u5-f1-q09",
    "core",
    "A rectangle has length twice its width increased by 3 cm. If its width is $x$, form its area expression.",
    mulS(X, lx(2, 3)),
  ),
  formQ(
    "bank-u5-f1-q10",
    "foundation",
    "The sum of a number and 4 is squared. Form the resulting quadratic expression.",
    pwS(lx(1, 4), 2),
  ),
  formQ(
    "bank-u5-f1-q11",
    "challenge",
    "The square of a number is subtracted from the square of the number that is 5 greater. Form and simplify the expression.",
    addS(pwS(lx(1, 5), 2), negS(pwS(X, 2))),
  ),
  formQ(
    "bank-u5-f1-q12",
    "core",
    "A rectangle has length $x+5$ and width $x-3$. Form an expression for its area.",
    mulS(lx(1, 5), lx(1, -3)),
  ),
];

/* ---------- Set 2: geometry – areas and dimensions ---------- */
const set2: Question[] = [
  eqQ(
    "bank-u5-g1-q01",
    "core",
    "A rectangle's length is 5 cm greater than its width and its area is $84\\text{ cm}^2$. Form an equation for its dimensions.",
    mulS(X, lx(1, 5)),
    "84",
  ),
  eqQ(
    "bank-u5-g1-q02",
    "core",
    "A square's side is increased by 4 cm; the new area is $100\\text{ cm}^2$. Form a quadratic equation.",
    pwS(lx(1, 4), 2),
    "100",
  ),
  eqQ(
    "bank-u5-g1-q03",
    "core",
    "A rectangular garden has length twice its width and area $98\\text{ m}^2$. Form an equation for its dimensions.",
    mulS(lx(2, 0), X),
    "98",
  ),
  eqQ(
    "bank-u5-g1-q04",
    "challenge",
    "A rectangle's length is 3 cm less than twice its width and its area is $65\\text{ cm}^2$. Form an equation.",
    mulS(lx(2, -3), X),
    "65",
  ),
  formQ(
    "bank-u5-g1-q05",
    "core",
    "A rectangular field has perimeter 50 m and width $x$ m. Form a quadratic expression for its area.",
    mulS(X, lx(-1, 25)),
    "length $=25-x$",
  ),
  eqQ(
    "bank-u5-g1-q06",
    "challenge",
    "A square's side is increased by 3 cm; the new area exceeds the original by $51\\text{ cm}^2$. Form an equation.",
    addS(pwS(lx(1, 3), 2), negS(pwS(X, 2))),
    "51",
  ),
  eqQ(
    "bank-u5-g1-q07",
    "core",
    "A rectangular picture measures $(x+6)$ cm by $(x-2)$ cm with area $40\\text{ cm}^2$. Form an equation.",
    mulS(lx(1, 6), lx(1, -2)),
    "40",
  ),
  eqQ(
    "bank-u5-g1-q08",
    "challenge",
    "A rectangle's length is 4 m greater than its width and its area is $96\\text{ m}^2$. Find the dimensions.",
    mulS(X, lx(1, 4)),
    "96",
    {
      roots: rootsOf(fr(1), fr(4), fr(-96)),
      note: "Take the positive root (dimensions must be positive).",
    },
  ),
  eqQ(
    "bank-u5-g1-q09",
    "challenge",
    "A swimming pool is 3 m longer than twice its width with area $90\\text{ m}^2$. Form the quadratic equation.",
    mulS(lx(2, 3), X),
    "90",
  ),
  formQ(
    "bank-u5-g1-q10",
    "core",
    "A square has perimeter $4x+12$ cm. Express its area as a quadratic in $x$.",
    pwS(lx(1, 3), 2),
    "side $=x+3$",
  ),
];

/* ---------- Set 3: perimeter and area relationships ---------- */
const set3: Question[] = [
  eqQ(
    "bank-u5-g2-q01",
    "core",
    "A rectangle's length is 7 cm greater than its width and its perimeter is 50 cm. Form an equation for its area in terms of its width.",
    mulS(X, lx(1, 7)),
    "144",
  ),
  formQ(
    "bank-u5-g2-q02",
    "foundation",
    "A rectangle has width $x$ m and length $18-x$ m. Form an expression for its area.",
    mulS(X, lx(-1, 18)),
  ),
  formQ(
    "bank-u5-g2-q03",
    "challenge",
    "A rectangular enclosure uses 40 m of fencing on three sides only (one side is against a wall); width is $x$. Form an expression for the area.",
    mulS(X, lx(-2, 40)),
    "length $=40-2x$",
  ),
  formQ(
    "bank-u5-g2-q04",
    "challenge",
    "A rectangle has perimeter 36 cm and length $x+2$ cm. Form an equation for its area.",
    mulS(lx(1, 2), lx(-1, 16)),
    "width $=16-x$",
  ),
  formQ(
    "bank-u5-g2-q05",
    "core",
    "A rectangle's length is 3 times its width and its perimeter is 48 cm. Form an equation for its area.",
    mulS(lx(3, 0), X),
    "width $=6$ m",
  ),
  formQ(
    "bank-u5-g2-q06",
    "challenge",
    "A square of side $x$ m has a border of width 2 m added around it. Form an expression for the total area including the border.",
    pwS(lx(1, 4), 2),
    "outer side $=x+4$",
  ),
  formQ(
    "bank-u5-g2-q07",
    "challenge",
    "A garden measures $x$ m by $x+8$ m; a path of uniform width 1 m is added around it. Form an expression for the total area.",
    mulS(lx(1, 2), lx(1, 10)),
    "outer dimensions $(x+2)\\times(x+10)$",
  ),
  eqQ(
    "bank-u5-g2-q08",
    "challenge",
    "A rectangular plot has area $120\\text{ m}^2$ and its length is 7 m greater than its width. Form and solve the quadratic equation.",
    mulS(X, lx(1, 7)),
    "120",
    {
      roots: rootsOf(fr(1), fr(7), fr(-120)),
      note: "Positive root gives width $=8$ m, length $=15$ m.",
    },
  ),
];

/* ---------- Set 4: consecutive integers and number problems ---------- */
const set4: Question[] = [
  eqQ(
    "bank-u5-n1-q01",
    "foundation",
    "The product of two consecutive positive integers is 72. Form a quadratic equation.",
    mulS(X, lx(1, 1)),
    "72",
  ),
  eqQ(
    "bank-u5-n1-q02",
    "foundation",
    "The product of two consecutive even integers is 168. Form a quadratic equation.",
    mulS(X, lx(1, 2)),
    "168",
  ),
  eqQ(
    "bank-u5-n1-q03",
    "foundation",
    "The product of two consecutive odd positive integers is 143. Form an equation.",
    mulS(X, lx(1, 2)),
    "143",
  ),
  eqQ(
    "bank-u5-n1-q04",
    "core",
    "The square of an integer is 12 more than five times the integer. Form a quadratic equation.",
    addS(pwS(X, 2), negS(lx(5, 0))),
    "12",
  ),
  eqQ(
    "bank-u5-n1-q05",
    "challenge",
    "The product of two consecutive integers is 20 less than the square of the larger integer. Form an equation.",
    addS(mulS(X, lx(1, 1)), negS(pwS(lx(1, 1), 2))),
    "-20",
  ),
  eqQ(
    "bank-u5-n1-q06",
    "challenge",
    "The sum of the squares of two consecutive integers is 85. Form an equation.",
    addS(pwS(X, 2), pwS(lx(1, 1), 2)),
    "85",
  ),
  eqQ(
    "bank-u5-n1-q07",
    "core",
    "The square of a positive integer is 56 greater than the integer. Form a quadratic equation.",
    addS(pwS(X, 2), negS(X)),
    "56",
  ),
  eqQ(
    "bank-u5-n1-q08",
    "core",
    "The product of two integers that differ by 4 is 96. Form a quadratic equation.",
    mulS(X, lx(1, 4)),
    "96",
  ),
  eqQ(
    "bank-u5-n1-q09",
    "core",
    "The square of a number exceeds twice the number by 35. Form a quadratic equation.",
    addS(pwS(X, 2), negS(lx(2, 0))),
    "35",
  ),
  formQ(
    "bank-u5-n1-q10",
    "foundation",
    "The sum of two consecutive positive even integers is 34. Form an expression for their product and calculate it.",
    mulS(X, lx(1, 2)),
    "integers $16$ and $18$",
  ),
];

/* ---------- Set 5: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u5-fig-q01",
      difficulty: "foundation",
      stem: "The diagram shows a rectangle of width $x$ cm and length $(x+5)$ cm. Form an expression for its area in terms of $x$.",
      steps: [
        qst("Area = length × width.", "$A=x(x+5)$", "A"),
        qst("Expand.", "$A=x^2+5x$", "M"),
      ],
      finalAnswer: "$A=x^2+5x$",
    }),
    labeledRectFigure({
      width: "$x$",
      length: "$(x+5)$",
      caption: "Rectangle of width $x$ and length $x+5$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u5-fig-q02",
      difficulty: "core",
      stem: "The diagram shows a square of side $(x+3)$ cm. Form an expression for its area and hence for the area of a border of width 1 cm added around it.",
      steps: [
        qst("Inner area = side².", "$A_{\\text{in}}=(x+3)^2$", "A"),
        qst(
          "Outer side is $(x+3)+2=x+5$; outer area $=(x+5)^2$.",
          "$A_{\\text{out}}=(x+5)^2$",
          "M",
        ),
        qst("Border area = outer − inner.", "$(x+5)^2-(x+3)^2=4x+16$", "A"),
      ],
      finalAnswer: "inner area $(x+3)^2$; border area $(x+5)^2-(x+3)^2=4x+16$",
    }),
    labeledRectFigure({
      width: "$(x+3)$",
      length: "$(x+3)$",
      caption: "A square of side $x+3$.",
    }),
  ),
];

const questions: Question[] = [
  ...set1,
  ...set2,
  ...set3,
  ...set4,
  ...figQuestions,
];

export const lesson51: Lesson = {
  id: "bank-u5-forming-expressions",
  code: "5-1",
  title: "Forming Quadratic Expressions from Situations",
  goal: "I CAN translate verbal descriptions into quadratic expressions and equations.",
  standards: ["HSA-SSE.A.1", "HSA-CED.A.1", "HSA-REI.B.4"],
  vocabulary: [
    {
      term: "Consecutive integers",
      definition:
        "Integers differing by 1, e.g. $x$ and $x+1$; consecutive even integers differ by 2.",
    },
    {
      term: "Optimisation",
      definition:
        "Finding maximum or minimum values, typically at the vertex of a quadratic model.",
    },
  ],
  concepts: [
    {
      id: "bank-u5-forming-expressions",
      title: "From words to quadratics",
      skill:
        "Identify the unknown, express related quantities in terms of it, and multiply or combine to form a quadratic expression or equation.",
      lesson: {
        sections: [
          {
            heading: "Modelling workflow",
            body: "Let $x$ be the unknown. Write every other quantity in terms of $x$. Area problems multiply length by width; number problems multiply or add the described quantities.",
          },
          {
            heading: "Common patterns",
            body: "Consecutive integers: $x, x+1$; consecutive evens/odds: $x, x+2$; perimeter problems give a linear relation to substitute; 'exceeds by' becomes an equation $f(x)=f(x)+d$.",
          },
          {
            heading: "Check reasonableness",
            body: "Reject negative or non-integer solutions when the context demands positive integers or physical dimensions.",
          },
        ],
        keyFormulas: [
          {
            name: "Area",
            statement:
              "$A=\\text{length}\\times\\text{width}$ — the product of two linear expressions in $x$ is quadratic.",
          },
          {
            name: "Consecutive integers",
            statement:
              "Product of consecutive integers: $x(x+1)$; of consecutive even integers: $x(x+2)$.",
          },
        ],
        workedExample: {
          problem:
            "A rectangle's length is 4 cm greater than its width $x$. Form an expression for its area.",
          solution: "Area $=x(x+4)=x^2+4x$.",
          figure: labeledRectFigure({
            width: "$x$",
            length: "$(x+4)$",
            caption: "Length exceeds width by 4 cm.",
          }),
        },
      },
      questions,
    },
  ],
};

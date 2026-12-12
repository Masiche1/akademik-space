import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  fr,
  ftex,
  mq,
  polyTex,
  qst,
  rootsOf,
  solveInequality,
  surdPairTex,
  type Frac,
  type IneqOp,
  type Poly2,
} from "../quadlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

/** Graph figure for $y=ax^2+bx+c$ with a window sized to the vertex. */
function quadFig(a: number, b: number, c: number) {
  const h = -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const f = (x: number) => a * x * x + b * x + c;
  const xLo = Math.floor(h) - 5;
  const xHi = Math.ceil(h) + 5;
  const ys = [k, f(xLo), f(xHi)];
  const pad = (Math.max(...ys) - Math.min(...ys)) * 0.15 + 1;
  return quadGraph(a, b, c, {
    x: [xLo, xHi],
    y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    caption: `The graph of $y=${polyTex({ a: fr(a), b: fr(b), c: fr(c) } as Poly2)}$.`,
  });
}

const p2 = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});
const OPT: Record<IneqOp, string> = {
  "<": "<",
  "<=": "\\le",
  ">": ">",
  ">=": "\\ge",
};

/* ---------- Set 10: simultaneous linear and quadratic inequalities ---------- */
type Simul = {
  id: string;
  quad: [number, number, number, IneqOp];
  qTex: string;
  qSol: string;
  linTex: string;
  linSol: string;
  final: string;
};

const set10: Simul[] = [
  {
    id: "bank-u4-ineq3-q01",
    quad: [1, -5, 6, "<"],
    qTex: "x^2-5x+6<0",
    qSol: "(x-2)(x-3)<0 \\Rightarrow 2<x<3",
    linTex: "x>0",
    linSol: "x>0",
    final: "2<x<3",
  },
  {
    id: "bank-u4-ineq3-q02",
    quad: [1, -4, -5, "<="],
    qTex: "x^2-4x-5\\le0",
    qSol: "(x-5)(x+1)\\le0 \\Rightarrow -1\\le x\\le5",
    linTex: "x\\ge0",
    linSol: "x\\ge0",
    final: "0\\le x\\le5",
  },
  {
    id: "bank-u4-ineq3-q03",
    quad: [1, -2, -8, ">"],
    qTex: "x^2-2x-8>0",
    qSol: "(x-4)(x+2)>0 \\Rightarrow x<-2 \\text{ or } x>4",
    linTex: "x<5",
    linSol: "x<5",
    final: "x<-2 \\text{ or } 4<x<5",
  },
  {
    id: "bank-u4-ineq3-q04",
    quad: [1, -6, 8, ">="],
    qTex: "x^2-6x+8\\ge0",
    qSol: "(x-2)(x-4)\\ge0 \\Rightarrow x\\le2 \\text{ or } x\\ge4",
    linTex: "x>1",
    linSol: "x>1",
    final: "1<x\\le2 \\text{ or } x\\ge4",
  },
  {
    id: "bank-u4-ineq3-q05",
    quad: [2, -8, 6, "<"],
    qTex: "2x^2-8x+6<0",
    qSol: "2(x-1)(x-3)<0 \\Rightarrow 1<x<3",
    linTex: "x\\ge2",
    linSol: "x\\ge2",
    final: "2\\le x<3",
  },
  {
    id: "bank-u4-ineq3-q06",
    quad: [1, 1, -12, "<="],
    qTex: "x^2+x-12\\le0",
    qSol: "(x+4)(x-3)\\le0 \\Rightarrow -4\\le x\\le3",
    linTex: "x<-1",
    linSol: "x<-1",
    final: "-4\\le x<-1",
  },
  {
    id: "bank-u4-ineq3-q07",
    quad: [-1, 5, -4, ">"],
    qTex: "-x^2+5x-4>0",
    qSol: "x^2-5x+4<0 \\Rightarrow (x-1)(x-4)<0 \\Rightarrow 1<x<4",
    linTex: "x>2",
    linSol: "x>2",
    final: "2<x<4",
  },
  {
    id: "bank-u4-ineq3-q08",
    quad: [1, 0, -9, "<"],
    qTex: "x^2-9<0",
    qSol: "(x-3)(x+3)<0 \\Rightarrow -3<x<3",
    linTex: "x\\ge-1",
    linSol: "x\\ge-1",
    final: "-1\\le x<3",
  },
  {
    id: "bank-u4-ineq3-q09",
    quad: [2, -3, -2, "<="],
    qTex: "2x^2-3x-2\\le0",
    qSol: "(2x+1)(x-2)\\le0 \\Rightarrow -\\frac12\\le x\\le2",
    linTex: "x<2",
    linSol: "x<2",
    final: "-\\frac12\\le x<2",
  },
  {
    id: "bank-u4-ineq3-q10",
    quad: [1, -4, 3, ">"],
    qTex: "x^2-4x+3>0",
    qSol: "(x-1)(x-3)>0 \\Rightarrow x<1 \\text{ or } x>3",
    linTex: "0\\le x\\le4",
    linSol: "0\\le x\\le4",
    final: "0\\le x<1 \\text{ or } 3<x\\le4",
  },
];

function simulQ(s: Simul): Question {
  const steps: MarkStep[] = [
    qst(
      "Solve the quadratic inequality: find critical values and the solution set.",
      s.qSol,
      "M",
    ),
    qst(
      "Write down the solution of the linear inequality.",
      `${s.linTex} \\Rightarrow ${s.linSol}`,
      "M",
    ),
    qst(
      "Intersect the two solution sets, keeping only values satisfying both conditions.",
      s.final,
      "R",
    ),
    qst("State the final answer in inequality notation.", s.final, "A"),
  ];
  return withFigure(
    mq({
      id: s.id,
      difficulty: "challenge",
      stem: `Find the values of $x$ satisfying both inequalities: $${s.qTex}$ and $${s.linTex}$.`,
      steps,
      finalAnswer: `$${s.final}$`,
      commonErrors: [
        "Solving each inequality correctly but failing to intersect the two solution sets.",
      ],
    }),
    quadFig(s.quad[0], s.quad[1], s.quad[2]),
  );
}

/* ---------- Set 11: examination-style questions ---------- */
const s11: Question[] = [
  mq({
    id: "bank-u4-ineq3-q11",
    difficulty: "core",
    stem: "Consider the inequality $x^2-7x+12<0$.",
    parts: [
      { label: "a", prompt: "Factorise the quadratic expression.", marks: 2 },
      { label: "b", prompt: "Find the critical values of $x$.", marks: 1 },
      {
        label: "c",
        prompt:
          "Solve the inequality, stating your answer in interval notation.",
        marks: 2,
      },
    ],
    steps: [
      qst(
        "Factorise by finding two numbers with product 12 and sum -7.",
        "x^2-7x+12=(x-3)(x-4)",
        "M",
        2,
        "a",
      ),
      qst("Set each factor to zero.", "x=3 \\text{ and } x=4", "M", 1, "b"),
      qst(
        "The upward parabola is negative between the roots.",
        "3<x<4",
        "M",
        1,
        "c",
      ),
      qst("Write in interval notation.", "(3,4)", "A", 1, "c"),
    ],
    finalAnswer: "$3<x<4$, \\; (3,4)$",
  }),
  mq({
    id: "bank-u4-ineq3-q12",
    difficulty: "challenge",
    stem: "Solve $2x^2-5x-3\\ge0$.",
    parts: [
      {
        label: "a",
        prompt: "Find the roots of the corresponding quadratic equation.",
        marks: 3,
      },
      { label: "b", prompt: "Sketch the quadratic graph.", marks: 1 },
      { label: "c", prompt: "Hence solve the inequality.", marks: 2 },
    ],
    steps: [
      qst(
        "Factorise: find numbers with product $2\\times(-3)=-6$ and sum $-5$.",
        "2x^2-5x-3=(2x+1)(x-3)",
        "M",
        2,
        "a",
      ),
      qst(
        "Solve $(2x+1)(x-3)=0$.",
        "x=-\\frac12 \\text{ or } x=3",
        "A",
        1,
        "a",
      ),
      qst(
        "Sketch: upward parabola crossing at $-\\frac12$ and $3$.",
        "\\text{parabola opens upwards with intercepts } -\\tfrac12,\\ 3",
        "M",
        1,
        "b",
      ),
      qst(
        "For $\\ge0$ take the regions where the graph is on or above the axis.",
        "x\\le-\\frac12 \\text{ or } x\\ge3",
        "M",
        1,
        "c",
      ),
      qst(
        "State the solution with endpoints included.",
        "(-\\infty,-\\frac12]\\cup[3,\\infty)",
        "A",
        1,
        "c",
      ),
    ],
    finalAnswer: "$x\\le-\\frac12 \\text{ or } x\\ge3$",
  }),
  mq({
    id: "bank-u4-ineq3-q13",
    difficulty: "core",
    stem: "The quadratic expression is $f(x)=x^2-4x+7$.",
    parts: [
      {
        label: "a",
        prompt: "Express $f(x)$ in completed-square form.",
        marks: 2,
      },
      {
        label: "b",
        prompt: "Determine the minimum value of $f(x)$.",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Hence explain why $f(x)>0$ for all real values of $x$.",
        marks: 2,
      },
    ],
    steps: [
      qst(
        "Complete the square: halve the $x$ coefficient and adjust the constant.",
        "f(x)=(x-2)^2+3",
        "A",
        2,
        "a",
      ),
      qst(
        "The squared term is never negative, so the minimum occurs at $x=2$.",
        "f_{\\min}=3",
        "A",
        2,
        "b",
      ),
      qst(
        "Since the minimum value is positive, the parabola never touches the axis.",
        "f(x)\\ge3>0 \\text{ for all } x",
        "R",
        2,
        "c",
      ),
    ],
    finalAnswer:
      "$f(x)=(x-2)^2+3$, \\; \\min f=3$, so $f(x)>0$ for all real $x$",
  }),
  mq({
    id: "bank-u4-ineq3-q14",
    difficulty: "challenge",
    stem: "Solve the simultaneous inequalities: $x^2-5x+4\\le0$ and $2x^2-7x+3>0$. Give your final answer in interval notation.",
    parts: [
      {
        label: "",
        prompt: "Solve both inequalities and find their intersection.",
        marks: 7,
      },
    ],
    steps: [
      qst(
        "Solve the first inequality.",
        "x^2-5x+4=(x-1)(x-4)\\le0 \\Rightarrow 1\\le x\\le4",
        "M",
        2,
      ),
      qst(
        "Solve the second inequality.",
        "2x^2-7x+3=(2x-1)(x-3)>0 \\Rightarrow x<\\frac12 \\text{ or } x>3",
        "M",
        3,
      ),
      qst(
        "Intersect the two sets.",
        "(1\\le x\\le4)\\cap(x<\\tfrac12 \\text{ or } x>3)=3<x\\le4",
        "R",
        2,
      ),
    ],
    finalAnswer: "$3<x\\le4$, \\; (3,4]$",
  }),
  mq({
    id: "bank-u4-ineq3-q15",
    difficulty: "challenge",
    stem: "A rectangular enclosure is constructed using 24 metres of fencing. Let its width be $x$ metres. The area is $A(x)=x(12-x)$.",
    parts: [
      { label: "a", prompt: "Expand the expression.", marks: 1 },
      { label: "b", prompt: "Find the maximum possible area.", marks: 2 },
      {
        label: "c",
        prompt:
          "Determine the values of $x$ for which the area is greater than $27\\text{ m}^2$.",
        marks: 3,
      },
      {
        label: "d",
        prompt: "Interpret your answer in the context of the enclosure.",
        marks: 2,
      },
    ],
    steps: [
      qst("Expand.", "A(x)=12x-x^2", "A", 1, "a"),
      qst(
        "Complete the square or use $x=-\\frac{b}{2a}$: vertex at $x=6$.",
        "A(6)=6(6)=36\\text{ m}^2",
        "A",
        2,
        "b",
      ),
      qst(
        "Set up the inequality.",
        "12x-x^2>27 \\Rightarrow x^2-12x+27<0",
        "M",
        1,
        "c",
      ),
      qst(
        "Factorise and solve.",
        "(x-3)(x-9)<0 \\Rightarrow 3<x<9",
        "A",
        2,
        "c",
      ),
      qst(
        "Interpret in context.",
        "The area exceeds $27\\text{ m}^2$ when the width is between $3$ m and $9$ m; the maximum occurs at width $6$ m (a square).",
        "R",
        2,
        "d",
      ),
    ],
    finalAnswer: "$A(x)=12x-x^2$; max area $36\\text{ m}^2$ at $x=6$; $3<x<9$",
  }),
  withFigure(
    mq({
      id: "bank-u4-ineq3-q16",
      difficulty: "challenge",
      stem: "A function is defined by $f(x)=2x^2-8x+6$.",
      parts: [
        {
          label: "a",
          prompt: "Find the coordinates of the turning point.",
          marks: 2,
        },
        { label: "b", prompt: "Find the $x$-intercepts.", marks: 2 },
        { label: "c", prompt: "Sketch the graph.", marks: 2 },
        { label: "d", prompt: "Solve $f(x)\\le0$.", marks: 2 },
      ],
      steps: [
        qst(
          "Vertex: $x=-\\frac{b}{2a}=\\frac{8}{4}=2$; $f(2)=8-16+6=-2$.",
          "(2,-2)",
          "A",
          2,
          "a",
        ),
        qst(
          "Solve $f(x)=0$: $2(x-1)(x-3)=0$.",
          "x=1 \\text{ and } x=3",
          "A",
          2,
          "b",
        ),
        qst(
          "Sketch: upward parabola through $(1,0)$ and $(3,0)$ with vertex $(2,-2)$.",
          "\\text{upward parabola, } x\\text{-intercepts }1,3,\\ \\text{vertex }(2,-2)",
          "M",
          2,
          "c",
        ),
        qst(
          "$f(x)\\le0$ where the graph is on or below the axis.",
          "1\\le x\\le3",
          "A",
          2,
          "d",
        ),
      ],
      finalAnswer: "Turning point $(2,-2)$; intercepts $x=1,3$; $1\\le x\\le3$",
    }),
    quadGraph(2, -8, 6, {
      x: [-1, 5],
      y: [-5, 10],
      points: quadIntercepts([1, 3]),
      caption:
        "The graph of $y=2x^2-8x+6$ lies on or below the axis for $1\\le x\\le3$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u4-ineq3-q25",
      difficulty: "core",
      stem: "Consider the inequality $x^2-8x+15\\le0$.",
      parts: [
        { label: "a", prompt: "Factorise the quadratic expression.", marks: 2 },
        { label: "b", prompt: "Find the critical values of $x$.", marks: 1 },
        {
          label: "c",
          prompt:
            "Solve the inequality, stating your answer in interval notation.",
          marks: 2,
        },
      ],
      steps: [
        qst(
          "Factorise by finding two numbers with product 15 and sum -8.",
          "x^2-8x+15=(x-3)(x-5)",
          "M",
          2,
          "a",
        ),
        qst("Set each factor to zero.", "x=3 \\text{ and } x=5", "M", 1, "b"),
        qst(
          "The upward parabola is below or on the axis between the roots.",
          "3\\le x\\le5",
          "M",
          1,
          "c",
        ),
        qst("Write in interval notation.", "[3,5]", "A", 1, "c"),
      ],
      finalAnswer: "$3\\le x\\le5$, \\; [3,5]$",
    }),
    quadGraph(1, -8, 15, {
      x: [-1, 9],
      y: [-8, 8],
      points: quadIntercepts([3, 5]),
      caption: "The curve is on or below the axis between $3$ and $5$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u4-ineq3-q26",
      difficulty: "challenge",
      stem: "A rectangular enclosure uses 30 metres of fencing. Let its width be $x$ metres, so its area is $A(x)=x(15-x)=15x-x^2$.",
      parts: [
        {
          label: "a",
          prompt: "Find the maximum possible area.",
          marks: 2,
        },
        {
          label: "b",
          prompt:
            "Determine the values of $x$ for which the area is greater than $56\\text{ m}^2$.",
          marks: 3,
        },
        {
          label: "c",
          prompt: "Interpret your answer in context.",
          marks: 2,
        },
      ],
      steps: [
        qst(
          "Vertex at $x=-\\frac{b}{2a}=\\frac{15}{2}$; $A(7.5)=7.5\\times7.5=56.25\\text{ m}^2$.",
          "A_{\\max}=56.25\\text{ m}^2",
          "A",
          2,
          "a",
        ),
        qst(
          "Set up the inequality.",
          "15x-x^2>56 \\Rightarrow x^2-15x+56<0",
          "M",
          1,
          "b",
        ),
        qst(
          "Factorise and solve.",
          "(x-7)(x-8)<0 \\Rightarrow 7<x<8",
          "A",
          2,
          "b",
        ),
        qst(
          "Interpret in context.",
          "The area exceeds $56\\text{ m}^2$ only when the width is between $7$ m and $8$ m; the maximum occurs at width $7.5$ m (a square).",
          "R",
          2,
          "c",
        ),
      ],
      finalAnswer:
        "$A_{\\max}=56.25\\text{ m}^2$; area $>56\\text{ m}^2$ for $7<x<8$",
    }),
    quadGraph(-1, 15, 0, {
      x: [0, 15],
      y: [-10, 65],
      points: quadIntercepts([0, 15]),
      caption: "The area $A(x)=15x-x^2$ peaks at $x=7.5$.",
    }),
  ),
];

/* ---------- Set 12: parameterised inequalities ---------- */
type Param = {
  id: string;
  tex: string;
  cond: string;
  condTex: string;
  answer: string;
  note: string;
};
const set12: Param[] = [
  {
    id: "bank-u4-ineq3-q17",
    tex: "x^2-2kx+9>0",
    cond: "for all real $x$",
    condTex: "\\Delta<0",
    answer: "-3<k<3",
    note: "Strictly positive for all $x$ requires no real roots: $\\Delta=b^2-4ac<0$.",
  },
  {
    id: "bank-u4-ineq3-q18",
    tex: "x^2+kx+4\\ge0",
    cond: "for all real $x$",
    condTex: "\\Delta\\le0",
    answer: "-4\\le k\\le4",
    note: "Non-negative for all $x$ allows a repeated root: $\\Delta\\le0$.",
  },
  {
    id: "bank-u4-ineq3-q19",
    tex: "x^2-6x+k<0",
    cond: "has real solutions",
    condTex: "\\Delta>0",
    answer: "k<9",
    note: "The parabola must dip below the axis, requiring two distinct real roots: $\\Delta>0$.",
  },
  {
    id: "bank-u4-ineq3-q20",
    tex: "2x^2+kx+8>0",
    cond: "for all real $x$",
    condTex: "\\Delta<0",
    answer: "-8<k<8",
    note: "$\\Delta=k^2-4(2)(8)=k^2-64<0$.",
  },
  {
    id: "bank-u4-ineq3-q21",
    tex: "x^2-4x+k\\le0",
    cond: "has at least one real solution",
    condTex: "\\Delta\\ge0",
    answer: "k\\le4",
    note: "Need the parabola to touch or cross the axis: $\\Delta\\ge0$.",
  },
  {
    id: "bank-u4-ineq3-q22",
    tex: "x^2+kx+9=0",
    cond: "has no real roots",
    condTex: "\\Delta<0",
    answer: "-3<k<3",
    note: "No real roots means $\\Delta=k^2-36<0$.",
  },
  {
    id: "bank-u4-ineq3-q23",
    tex: "3x^2-2kx+12>0",
    cond: "for all real $x$",
    condTex: "\\Delta<0",
    answer: "-6<k<6",
    note: "$\\Delta=4k^2-144<0 \\Rightarrow k^2<36$.",
  },
  {
    id: "bank-u4-ineq3-q24",
    tex: "x^2-2(k+1)x+k^2<0",
    cond: "has two distinct real roots",
    condTex: "\\Delta>0",
    answer: "k>-\\frac12",
    note: "$\\Delta=4(k+1)^2-4k^2=4(2k+1)>0 \\Rightarrow k>-\\frac12$.",
  },
];

function paramQ(r: Param): Question {
  return mq({
    id: r.id,
    difficulty: "challenge",
    stem: `Determine the values of $k$ for which $${r.tex}$ ${r.cond}.`,
    steps: [
      qst(
        `The condition ${r.cond} requires ${r.condTex} for the discriminant.`,
        `${r.note}`,
        "M",
      ),
      qst(
        "Substitute $a,b,c$ into $\\Delta=b^2-4ac$ and solve the resulting inequality in $k$.",
        r.answer,
        "A",
      ),
    ],
    finalAnswer: `$${r.answer}$`,
    commonErrors: [
      "Using $\\Delta\\le0$ instead of $\\Delta<0$ (or vice versa) — check whether equality is allowed by the condition.",
    ],
  });
}

const questions: Question[] = [
  ...set10.map(simulQ),
  ...s11,
  ...set12.map(paramQ),
];

export const lesson43: Lesson = {
  id: "bank-u4-inequalities-applied",
  code: "4-3",
  title:
    "Quadratic Inequalities: Simultaneous Conditions, Exam Questions and Parameters",
  goal: "I CAN intersect inequality solution sets, answer multi-part inequality questions, and determine parameter values using the discriminant.",
  standards: ["HSA-REI.B.3", "HSA-REI.D.11", "HSA-CED.A.3"],
  vocabulary: [
    {
      term: "Intersection of solution sets",
      definition:
        "The values satisfying every inequality at once; found by overlapping the intervals.",
    },
    {
      term: "Discriminant condition",
      definition:
        "$\\Delta=b^2-4ac$ controls the number of real roots: $\\Delta<0$ none, $=0$ repeated, $>0$ two distinct.",
    },
    {
      term: "Parameter",
      definition:
        "An unknown coefficient such as $k$ whose value is fixed by a condition on the quadratic.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-inequalities-applied",
      title: "Applied and parameterised inequalities",
      skill:
        "Combine linear and quadratic inequalities, interpret solutions in context, and use discriminant conditions to find parameters.",
      lesson: {
        sections: [
          {
            heading: "Simultaneous inequalities",
            body: "Solve each inequality separately, then keep only the overlap of the solution sets. Draw a number line to check the intersection.",
          },
          {
            heading: "Discriminant conditions",
            body: "For $ax^2+bx+c\\lesseqgtr0$ to hold for all $x$, the parabola must never cross the axis: $\\Delta<0$ (strict) or $\\Delta\\le0$ (weak). For real solutions of a strict inequality you need $\\Delta>0$.",
          },
          {
            heading: "Context",
            body: "When an applied question asks where a quantity exceeds a value, set up the inequality, solve it, then interpret the interval in words with units.",
          },
        ],
        keyFormulas: [
          {
            name: "Intersection",
            statement:
              "The final solution set is the overlap of all individual solution sets.",
          },
          {
            name: "Discriminant",
            statement:
              "$\\Delta=b^2-4ac$; sign determines whether real roots exist.",
          },
        ],
        workedExample: {
          problem: "Find $k$ such that $x^2-2kx+9>0$ for all real $x$.",
          solution:
            "Need $\\Delta=4k^2-36<0 \\Rightarrow k^2<9 \\Rightarrow -3<k<3$.",
          figure: quadGraph(1, 0, 9, {
            x: [-5, 5],
            y: [-2, 16],
            caption:
              "When $k=0$ the curve $y=x^2+9$ never touches the axis — the picture for the boundary case $\\Delta=0$.",
          }),
        },
      },
      questions,
    },
  ],
};

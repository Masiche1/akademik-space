import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  EN,
  EX,
  EY,
  addS,
  envTex,
  evalTrace,
  evalQuestion,
  exprTex,
  substitutedTex,
  fr,
  ftex,
  mq,
  mulS,
  polyX,
  polyXY,
  pwS,
  qst,
  type Env,
  type Expr,
  type Frac,
} from "../quadlib.ts";
import {
  quadExpr,
  solveFactorQuestion,
  type QuadSpec,
} from "../unit-2/quadratics.ts";
import { quadGraph, valuesTable, withFigure } from "../figures.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "definition",
    name: "Substitution",
    statement:
      "Replace each variable by its given value, using brackets for negative or fractional values, then evaluate.",
  },
  {
    kind: "property",
    name: "Negative squares",
    statement:
      "$(-3)^2=9$ but $-3^2=-9$; always bracket a substituted negative before squaring.",
  },
];

function ev(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  expr: Expr,
  env: Env,
  prompt?: string,
  fnName?: string,
): Question {
  const q = evalQuestion({ id, difficulty, expr, env, prompt, fnName });
  q.markscheme.principles = PRINCIPLES;
  return q;
}

const x = EX;
const n = EN;
const add = (...t: Expr[]) => addS(...t);
const mul = (...f: Expr[]) => mulS(...f);
const sq = (e: Expr) => pwS(e, 2);

/* ---------- Set 4: bracket expressions ---------- */
const set4: [string, "foundation" | "core" | "challenge", Expr][] = [
  ["bank-u3-eval2-q01", "foundation", mul(n(2), sq(add(x, n(3))))],
  ["bank-u3-eval2-q02", "foundation", add(mul(n(3), sq(add(x, n(-2)))), n(4))],
  ["bank-u3-eval2-q03", "core", add(mul(n(2), x, add(x, n(4))), n(-3))],
  ["bank-u3-eval2-q04", "core", mul(n(5), add(x, n(-1)), add(x, n(2)))],
  [
    "bank-u3-eval2-q05",
    "core",
    add(mul(n(3), sq(add(x, n(2)))), mul(n(-2), x)),
  ],
  ["bank-u3-eval2-q06", "core", add(mul(n(4), sq(add(x, n(-3)))), x)],
  [
    "bank-u3-eval2-q07",
    "challenge",
    add(mul(n(2), add(x, n(1)), add(x, n(-4))), n(5)),
  ],
  [
    "bank-u3-eval2-q08",
    "challenge",
    add(mul(n(3), sq(add(mul(n(2), x), n(-1)))), n(-4)),
  ],
  [
    "bank-u3-eval2-q09",
    "challenge",
    mul(n(2), add(x, n(-2)), add(mul(n(2), x), n(3))),
  ],
  [
    "bank-u3-eval2-q10",
    "challenge",
    add(mul(n(4), sq(add(x, n(3)))), mul(n(-3), add(x, n(-1)))),
  ],
];
const set4Env: Frac[] = [
  fr(2),
  fr(5),
  fr(3),
  fr(2),
  fr(-1),
  fr(1),
  fr(3),
  fr(2),
  fr(-1),
  fr(-2),
];

/* ---------- Set 5: same quantity in different forms ---------- */
const set5: [string, "foundation" | "core" | "challenge", Expr][] = [
  ["bank-u3-eval2-q11", "foundation", polyX(1, 6, 9)],
  ["bank-u3-eval2-q12", "foundation", sq(add(x, n(3)))],
  ["bank-u3-eval2-q13", "foundation", mul(add(x, n(-4)), add(x, n(2)))],
  ["bank-u3-eval2-q14", "foundation", polyX(1, 0, -16)],
  ["bank-u3-eval2-q15", "core", add(mul(n(2), sq(add(x, n(-3)))), n(-5))],
  ["bank-u3-eval2-q16", "core", polyX(2, -12, 13)],
  ["bank-u3-eval2-q17", "core", mul(n(3), add(x, n(2)), add(x, n(-2)))],
  ["bank-u3-eval2-q18", "core", add(mul(n(4), sq(add(x, n(-1)))), n(7))],
  ["bank-u3-eval2-q19", "core", polyX(1, -10, 25)],
  ["bank-u3-eval2-q20", "challenge", add(mul(n(5), sq(add(x, n(1)))), n(-2))],
];
const set5Env: Frac[] = [
  fr(2),
  fr(2),
  fr(5),
  fr(-3),
  fr(4),
  fr(3),
  fr(5),
  fr(-2),
  fr(6),
  fr(-3),
];

/* ---------- Set 6: quadratic functions ---------- */
type FnRow = {
  id: string;
  d: "foundation" | "core" | "challenge";
  name: string;
  expr: Expr;
  env: Frac;
};
const set6single: FnRow[] = [
  {
    id: "bank-u3-eval2-q21",
    d: "foundation",
    name: "f",
    expr: polyX(1, 3, -4),
    env: fr(2),
  },
  {
    id: "bank-u3-eval2-q22",
    d: "foundation",
    name: "f",
    expr: polyX(2, -5, 6),
    env: fr(-1),
  },
  {
    id: "bank-u3-eval2-q23",
    d: "core",
    name: "g",
    expr: polyX(3, 2, -1),
    env: fr(3),
  },
  {
    id: "bank-u3-eval2-q24",
    d: "core",
    name: "h",
    expr: polyX(1, -4, 7),
    env: fr(-2),
  },
  {
    id: "bank-u3-eval2-q25",
    d: "core",
    name: "f",
    expr: polyX(4, -3, 2),
    env: fr(1, 2),
  },
  {
    id: "bank-u3-eval2-q26",
    d: "challenge",
    name: "g",
    expr: polyX(2, 6, 5),
    env: fr(-3),
  },
];

/** Multi-value function question: parts a,b,... each evaluating fn at a value. */
function fnMulti(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  name: string,
  expr: Expr,
  exprDisplay: string,
  xs: Frac[],
  finalNote?: string,
): Question {
  const steps: MarkStep[] = [];
  const parts = xs.map((xv, i) => ({
    label: String.fromCharCode(97 + i),
    prompt: `Find $${name}(${ftex(xv)})$.`,
    marks: 2,
  }));
  const answers: string[] = [];
  xs.forEach((xv, i) => {
    const label = String.fromCharCode(97 + i);
    const { value, lines, substituted } = evalTrace(expr, { x: xv });
    steps.push(
      qst(
        `Substitute $x=${ftex(xv)}$ into ${exprDisplay}.`,
        substitutedTex(substituted),
        "M",
        1,
        label,
      ),
    );
    if (lines.length) {
      steps.push(
        qst(
          "Evaluate each part carefully.",
          lines.join(" \\;\\; "),
          "M",
          1,
          label,
        ),
      );
    } else {
      steps[steps.length - 1].marks = 2;
    }
    answers.push(`${name}(${ftex(xv)})=${ftex(value)}`);
  });
  const stem = `The function $${name}$ is defined by $${name}(x)=${exprDisplay}$. Find the requested values.`;
  const q = mq({
    id,
    difficulty,
    stem,
    parts,
    steps,
    finalAnswer: `$${answers.join(" \\quad ")}$`,
    principles: PRINCIPLES,
    examinerNote: finalNote,
  });
  return q;
}

const set6multi: Question[] = [
  fnMulti("bank-u3-eval2-q27", "core", "h", polyX(5, -2, -3), "5x^2-2x-3", [
    fr(0),
    fr(2),
  ]),
  fnMulti(
    "bank-u3-eval2-q28",
    "challenge",
    "f",
    polyX(1, -8, 12),
    "x^2-8x+12",
    [fr(1), fr(3), fr(5)],
  ),
  fnMulti(
    "bank-u3-eval2-q29",
    "challenge",
    "g",
    add(mul(n(2), sq(add(x, n(-3)))), n(4)),
    "2(x-3)^2+4",
    [fr(3), fr(5)],
  ),
  fnMulti(
    "bank-u3-eval2-q30",
    "challenge",
    "h",
    add(n(-1), mul(sq(add(x, n(2))), n(-1)), n(9)),
    "-(x+2)^2+9",
    [fr(-2), fr(0), fr(1)],
  ),
];

/* ---------- Set 7: two variables ---------- */
type XYRow = [
  id: string,
  d: "foundation" | "core" | "challenge",
  Expr,
  x: Frac,
  y: Frac,
  display: string,
];
const set7: XYRow[] = [
  [
    "bank-u3-eval2-q31",
    "foundation",
    polyXY({ x2: 1, xy: 2, y2: 1 }),
    fr(2),
    fr(3),
    "x^2+2xy+y^2",
  ],
  [
    "bank-u3-eval2-q32",
    "foundation",
    polyXY({ x2: 2, y: 3, c: -4 }),
    fr(3),
    fr(2),
    "2x^2+3y-4",
  ],
  [
    "bank-u3-eval2-q33",
    "core",
    polyXY({ x2: 1, y2: -1, xy: 5 }),
    fr(2),
    fr(-1),
    "x^2-y^2+5xy",
  ],
  [
    "bank-u3-eval2-q34",
    "core",
    polyXY({ x2: 3, xy: -2, y2: 1 }),
    fr(-2),
    fr(3),
    "3x^2-2xy+y^2",
  ],
  [
    "bank-u3-eval2-q35",
    "core",
    polyXY({ x2: 2, xy: 4, y2: -3 }),
    fr(1),
    fr(2),
    "2x^2+4xy-3y^2",
  ],
  [
    "bank-u3-eval2-q36",
    "core",
    polyXY({ x2: 1, xy: 3, y2: -2 }),
    fr(-1),
    fr(-2),
    "x^2+3xy-2y^2",
  ],
  [
    "bank-u3-eval2-q37",
    "challenge",
    polyXY({ x2: 4, y2: -1, xy: 2 }),
    fr(3),
    fr(2),
    "4x^2-y^2+2xy",
  ],
  [
    "bank-u3-eval2-q38",
    "challenge",
    polyXY({ x2: 5, xy: 2, y2: 1 }),
    fr(-2),
    fr(1),
    "5x^2+2xy+y^2",
  ],
  [
    "bank-u3-eval2-q39",
    "challenge",
    polyXY({ x2: 3, xy: -4, y2: 2 }),
    fr(1, 2),
    fr(2),
    "3x^2-4xy+2y^2",
  ],
  [
    "bank-u3-eval2-q40",
    "challenge",
    polyXY({ x2: 2, xy: 1, y2: -3 }),
    fr(-2),
    fr(-1),
    "2x^2+xy-3y^2",
  ],
];

/* ---------- Set 8: comparing values ---------- */
type CmpRow = {
  id: string;
  d: "foundation" | "core" | "challenge";
  name: string;
  expr: Expr;
  exprDisplay: string;
  xs: Frac[];
  ask: string;
  answer: string;
  note?: string;
};

function compareQ(r: CmpRow): Question {
  const steps: MarkStep[] = [];
  const vals: string[] = [];
  r.xs.forEach((xv, i) => {
    const label = String.fromCharCode(97 + i);
    const { value, lines, substituted } = evalTrace(r.expr, { x: xv });
    steps.push(
      qst(
        `Substitute $x=${ftex(xv)}$.`,
        substitutedTex(substituted),
        "M",
        1,
        label,
      ),
    );
    steps.push(qst("Evaluate.", lines.join(" \\;\\; "), "M", 1, label));
    vals.push(`${r.name}(${ftex(xv)})=${ftex(value)}`);
  });
  const last = String.fromCharCode(97 + r.xs.length);
  steps.push(qst(`Compare the values: ${r.ask}`, r.answer, "R", 1, last));
  return mq({
    id: r.id,
    difficulty: r.d,
    stem: `Given $${r.name}(x)=${r.exprDisplay}$, calculate the requested values and compare them.`,
    parts: [
      ...r.xs.map((xv, i) => ({
        label: String.fromCharCode(97 + i),
        prompt: `Find $${r.name}(${ftex(xv)})$.`,
        marks: 2,
      })),
      { label: last, prompt: r.ask, marks: 1 },
    ],
    steps,
    finalAnswer: `$${vals.join(" \\quad ")} \\;\\Rightarrow\\; ${r.answer}$`,
    principles: PRINCIPLES,
    examinerNote: r.note,
  });
}

const set8: CmpRow[] = [
  {
    id: "bank-u3-eval2-q41",
    d: "foundation",
    name: "f",
    expr: polyX(1, -4, 3),
    exprDisplay: "x^2-4x+3",
    xs: [fr(1), fr(2), fr(3)],
    ask: "Which value is smallest?",
    answer: "f(2)=-1\\ \\text{is smallest}",
  },
  {
    id: "bank-u3-eval2-q42",
    d: "foundation",
    name: "g",
    expr: polyX(2, 3, -5),
    exprDisplay: "2x^2+3x-5",
    xs: [fr(-2), fr(0), fr(2)],
    ask: "Which value is greatest?",
    answer: "g(2)=9\\ \\text{is greatest}",
  },
  {
    id: "bank-u3-eval2-q43",
    d: "core",
    name: "h",
    expr: polyX(1, -6, 8),
    exprDisplay: "x^2-6x+8",
    xs: [fr(1), fr(3), fr(5)],
    ask: "Identify any equal values.",
    answer: "h(1)=h(5)=3\\ \\text{are equal}",
  },
  {
    id: "bank-u3-eval2-q44",
    d: "core",
    name: "f",
    expr: polyX(3, -12, 7),
    exprDisplay: "3x^2-12x+7",
    xs: [fr(1), fr(3)],
    ask: "Compare $f(1)$ and $f(3)$. (last part: state the comparison)",
    answer: "f(1)=f(3)=-2",
    note: "The question asks for a comparison; the final part states it.",
  },
  {
    id: "bank-u3-eval2-q45",
    d: "core",
    name: "g",
    expr: polyX(1, 2, 4),
    exprDisplay: "x^2+2x+4",
    xs: [fr(-1), fr(1)],
    ask: "Compare $g(-1)$ and $g(1)$. (last part: state which is larger)",
    answer: "g(1)=7>g(-1)=3",
  },
  {
    id: "bank-u3-eval2-q46",
    d: "core",
    name: "h",
    expr: add(mul(n(2), sq(add(x, n(-4)))), n(1)),
    exprDisplay: "2(x-4)^2+1",
    xs: [fr(2), fr(6)],
    ask: "Compare $h(2)$ and $h(6)$. (last part: state the comparison)",
    answer: "h(2)=h(6)=9",
  },
  {
    id: "bank-u3-eval2-q47",
    d: "challenge",
    name: "f",
    expr: add(mul(sq(add(x, n(-2))), n(-1)), n(9)),
    exprDisplay: "-(x-2)^2+9",
    xs: [fr(0), fr(2), fr(4)],
    ask: "Find the greatest value among the three results.",
    answer: "f(2)=9\\ \\text{is greatest}",
  },
];

/* ---------- Set 9: finding unknown inputs ---------- */
function unknownQ(
  id: string,
  d: "foundation" | "core" | "challenge",
  fnDisplay: string,
  setupTex: string,
  equationTex: string,
  factorTexStr: string,
  rootsTexStr: string,
  reject?: string,
): Question {
  const steps: MarkStep[] = [
    qst(
      "Substitute the unknown into the function and set the result equal to the given value.",
      setupTex,
      "M",
    ),
    qst(
      "Rearrange into a quadratic equation in standard form.",
      equationTex,
      "M",
    ),
    qst("Factorise the quadratic.", factorTexStr, "M"),
    qst(
      "Apply the zero-product property and solve each linear factor.",
      rootsTexStr,
      "M",
    ),
    qst(
      reject
        ? "Reject any solution that is impossible in context and state the possible values."
        : "State the possible values of the unknown.",
      reject
        ? `${rootsTexStr.replace(/x=/g, "a=")}\\ ${reject}`
        : rootsTexStr.replace(/x=/g, "a="),
      "A",
    ),
  ];
  return mq({
    id,
    difficulty: d,
    stem: `Given $${fnDisplay}$, determine the possible values of the unknown input.`,
    steps,
    finalAnswer: `$${rootsTexStr.replace(/x=/g, "a=")}$`,
    principles: PRINCIPLES,
    commonErrors: [
      "Forgetting that a quadratic equation can have two solutions.",
      "Sign errors when moving all terms to one side.",
    ],
  });
}

const set9: Question[] = [
  unknownQ(
    "bank-u3-eval2-q49",
    "foundation",
    "x^2+3x+2",
    "x^2+3x+2=12\ (\text{with } x \text{ replaced by the unknown})",
    "a^2+3a-10=0",
    "a^2+3a-10=(a+5)(a-2)",
    "a=-5 \\text{ or } a=2",
  ),
  unknownQ(
    "bank-u3-eval2-q50",
    "core",
    "f(x)=x^2-4x+5",
    "f(a)=2 \\Rightarrow a^2-4a+5=2",
    "a^2-4a+3=0",
    "a^2-4a+3=(a-1)(a-3)",
    "a=1 \\text{ or } a=3",
  ),
  unknownQ(
    "bank-u3-eval2-q51",
    "core",
    "g(x)=2x^2+3x-2",
    "g(a)=0 \\Rightarrow 2a^2+3a-2=0",
    "2a^2+3a-2=0",
    "2a^2+3a-2=(2a-1)(a+2)",
    "a=\\frac12 \\text{ or } a=-2",
  ),
  unknownQ(
    "bank-u3-eval2-q52",
    "core",
    "h(x)=x^2-9",
    "h(a)=16 \\Rightarrow a^2-9=16",
    "a^2-25=0",
    "a^2-25=(a-5)(a+5)",
    "a=5 \\text{ or } a=-5",
  ),
  unknownQ(
    "bank-u3-eval2-q53",
    "core",
    "f(x)=x^2+2x-8",
    "f(a)=0 \\Rightarrow a^2+2a-8=0",
    "a^2+2a-8=0",
    "a^2+2a-8=(a+4)(a-2)",
    "a=-4 \\text{ or } a=2",
  ),
  unknownQ(
    "bank-u3-eval2-q54",
    "challenge",
    "g(x)=3x^2-12",
    "g(a)=15 \\Rightarrow 3a^2-12=15",
    "3a^2-27=0 \\Rightarrow a^2-9=0",
    "a^2-9=(a-3)(a+3)",
    "a=3 \\text{ or } a=-3",
  ),
  unknownQ(
    "bank-u3-eval2-q55",
    "challenge",
    "h(x)=(x-3)^2+2",
    "h(a)=11 \\Rightarrow (a-3)^2+2=11 \\Rightarrow (a-3)^2=9",
    "a^2-6a=0",
    "a^2-6a=a(a-6)",
    "a=0 \\text{ or } a=6",
  ),
  unknownQ(
    "bank-u3-eval2-q56",
    "challenge",
    "f(x)=2x^2-5x+3",
    "f(a)=0 \\Rightarrow 2a^2-5a+3=0",
    "2a^2-5a+3=0",
    "2a^2-5a+3=(2a-3)(a-1)",
    "a=\\frac32 \\text{ or } a=1",
  ),
];

/* ---------- q48: solve g(x)=9 for x (graphical-set style, kept here) ---------- */
const q48: Question = (() => {
  const spec: QuadSpec = {
    id: "bank-u3-eval2-q48",
    difficulty: "challenge",
    expr: "x^2-8x+7",
    a: 1,
    b: -8,
    c: 7,
    prompt:
      "Given $g(x)=x^2-8x+16$, find two different values of $x$ for which $g(x)=9$.",
    rearrange: "g(x)=9 \\Rightarrow x^2-8x+16=9 \\Rightarrow x^2-8x+7=0",
  };
  const q = solveFactorQuestion(spec);
  q.markscheme.principles = PRINCIPLES;
  return q;
})();

const questions: Question[] = [
  ...set4.map(([id, d, expr], i) => ev(id, d, expr, { x: set4Env[i] })),
  ...set5.map(([id, d, expr], i) => ev(id, d, expr, { x: set5Env[i] })),
  ...set6single.map((r) => {
    const q = evalQuestion({
      id: r.id,
      difficulty: r.d,
      expr: r.expr,
      env: { x: r.env },
      prompt: `The function $${r.name}$ is defined by $${r.name}(x)=${exprTex(r.expr)}$. Find $${r.name}(${ftex(r.env)}$.`,
      fnName: r.name,
    });
    q.markscheme.principles = PRINCIPLES;
    return q;
  }),
  ...set6multi,
  ...set7.map(([id, d, expr, xv, yv, display]) =>
    ev(
      id,
      d,
      expr,
      { x: xv, y: yv },
      `Evaluate $${display}$ for $x=${ftex(xv)}$ and $y=${ftex(yv)}$.`,
    ),
  ),
  ...set8.map(compareQ),
  q48,
  ...set9,
  withFigure(
    mq({
      id: "bank-u3-eval2-q57",
      difficulty: "core",
      stem: "The table shows values of $f(x)=2x^2-x-3$. Use the table to determine which value of $x$ gives the greatest value of $f(x)$.",
      steps: [
        qst(
          "Compare the tabulated values.",
          "f(-1)=0,\\ f(0)=-3,\\ f(2)=3",
          "M",
        ),
        qst(
          "State the greatest value and its input.",
          "f(2)=3\\ \\text{is greatest}",
          "A",
        ),
      ],
      finalAnswer: "$x=2$ gives $f(2)=3$, the greatest value",
    }),
    valuesTable("f(x)", [-1, 0, 2], [0, -3, 3], {
      title: "Values of $f(x)=2x^2-x-3$",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u3-eval2-q58",
      difficulty: "challenge",
      stem: "The graph shows $g(x)=2(x-3)^2+4$. Use the graph to find $g(3)$ and $g(5)$.",
      steps: [
        qst("Read $g(3)$ from the vertex of the parabola.", "g(3)=4", "M"),
        qst("Read $g(5)$ from the graph.", "g(5)=2(2)^2+4=12", "M"),
        qst("State both values.", "g(3)=4\\ \\text{and}\\ g(5)=12", "A"),
      ],
      finalAnswer: "$g(3)=4$,\\ $g(5)=12$",
    }),
    quadGraph(2, -12, 22, {
      x: [-1, 7],
      y: [-5, 35],
      points: [{ at: [3, 4], label: "$(3,4)$" }, { at: [5, 12] }],
      label: "$g(x)=2(x-3)^2+4$",
      caption:
        "The vertex $(3,4)$ is the minimum; read other values from the curve.",
    }),
  ),
];

export const lesson312: Lesson = {
  id: "bank-u3-evaluating-advanced",
  code: "3-2",
  title:
    "Evaluating Quadratic Expressions: Functions, Two Variables and Unknowns",
  goal: "I CAN evaluate bracketed and multi-variable quadratic expressions, use function notation, compare values, and find unknown inputs.",
  standards: ["HSA-SSE.A.2", "HSA-REI.A.1", "HSF-IF.A.1"],
  vocabulary: [
    {
      term: "Function notation",
      definition:
        "$f(x)$ names the output of function $f$ at input $x$; $f(2)$ means substitute $x=2$.",
    },
    {
      term: "Brackets",
      definition:
        "Grouping such as $(x+3)^2$ or $(x-1)(x+2)$ must be evaluated before multiplying by an outer coefficient.",
    },
    {
      term: "Unknown input",
      definition:
        "Finding $a$ such that $f(a)=k$ leads to a quadratic equation in $a$.",
    },
  ],
  concepts: [
    {
      id: "bank-u3-evaluating-advanced",
      title: "Advanced substitution",
      skill:
        "Evaluate expressions containing brackets, squared binomials and two variables; interpret $f(a)=k$ as an equation.",
      lesson: {
        sections: [
          {
            heading: "Brackets first",
            body: "In $2(x+3)^2$, substitute inside the bracket first: $2(2+3)^2=2(5)^2=50$. Never distribute the square over the sum.",
          },
          {
            heading: "Function notation",
            body: "$f(x)=x^2-4x+5$ and $f(a)=2$ means $a^2-4a+5=2$, a quadratic equation in $a$. Solve it to find the possible inputs.",
          },
          {
            heading: "Two variables",
            body: "Substitute both values at once and evaluate each term: for $x^2-y^2+5xy$ with $x=2,y=-1$: $4-1-10=-7$. Take care with $y^2$ and $xy$ signs.",
          },
        ],
        keyFormulas: [
          {
            name: "Substitution",
            statement:
              "Replace every variable by its value; bracket negatives and fractions.",
          },
          {
            name: "Function evaluation",
            statement:
              "$f(a)=k$ is an equation in $a$; rearrange to standard quadratic form before solving.",
          },
        ],
        workedExample: {
          problem: "Evaluate $3(x+2)^2-2x$ for $x=-1$.",
          solution: "$3(-1+2)^2-2(-1)=3(1)^2+2=3+2=5$.",
          figure: valuesTable("3(x+2)^2-2x", [-1], [5], {
            title: "Evaluating at $x=-1$",
          }),
        },
      },
      questions,
    },
  ],
};

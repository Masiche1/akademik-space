import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  applyTransform,
  factorisedTex,
  fr,
  ftex,
  ineqQuestion,
  mq,
  polyTex,
  qst,
  rootsOf,
  rootsAnswer,
  stdToVertexTex,
  toVertex,
  turningPointTex,
  vertexTex,
  PARENT,
  type Poly2,
  type Vertex,
  type VTransform,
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
    caption: `The graph of $y=${polyTex(p2(a, b, c))}$.`,
  });
}

const p2 = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});
const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" } as const;

/* ---------- Set 1: applying the three forms to graph interpretation ---------- */
function graphInterpQ(
  id: string,
  d: "core" | "challenge",
  a: number,
  b: number,
  c: number,
): Question {
  const p = p2(a, b, c);
  const v = toVertex(p.a, p.b, p.c);
  const rt = rootsOf(p.a, p.b, p.c);
  const fact = factorisedTex(p);
  const range = v.A.n > 0 ? `y \\ge ${ftex(v.k)}` : `y \\le ${ftex(v.k)}`;
  const nature = v.A.n > 0 ? "minimum" : "maximum";
  const steps: MarkStep[] = [
    qst(
      "The function is already in standard form; identify $a,b,c$.",
      `${polyTex(p)} \\Rightarrow a=${ftex(p.a)},\\ b=${ftex(p.b)},\\ c=${ftex(p.c)}`,
      "M",
    ),
    qst(
      fact
        ? "Factorise to read the roots."
        : "Attempt factorisation; report the root situation.",
      fact ? `${polyTex(p)}=${fact}` : rootsAnswer(rt),
      "M",
    ),
    qst(
      "Complete the square for the turning point.",
      `f(x)=${stdToVertexTex(p)}`,
      "M",
    ),
    qst(
      "Read off roots, intercept, turning point, axis and range.",
      `roots: ${rootsAnswer(rt)};\\ y\\text{-intercept}=(0,${ftex(p.c)});\\ \\text{vertex }(${ftex(v.h)},${ftex(v.k)})\\ \\text{(${nature})};\\ \\text{axis }x=${ftex(v.h)};\\ \\text{range }${range}`,
      "A",
    ),
  ];
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `For $f(x)=${polyTex(p)}$: give the factorised form (where possible), vertex form, roots, $y$-intercept, turning point, axis of symmetry and range.`,
      steps,
      finalAnswer: `$f(x)=${stdToVertexTex(p)};\\ \\text{vertex }(${ftex(v.h)},${ftex(v.k)});\\ \\text{range }${range}$`,
      examinerNote: fact
        ? `Factorised form: $f(x)=${fact}$.`
        : "No real linear factors.",
    }),
    quadFig(a, b, c),
  );
}

const set1: Question[] = [
  graphInterpQ("bank-u4-graph-q01", "core", 1, -6, 5),
  graphInterpQ("bank-u4-graph-q02", "core", 1, 4, -5),
  graphInterpQ("bank-u4-graph-q03", "core", 2, -8, 6),
  graphInterpQ("bank-u4-graph-q04", "core", -1, 6, -8),
  graphInterpQ("bank-u4-graph-q05", "core", 3, 12, 9),
  graphInterpQ("bank-u4-graph-q06", "challenge", 2, 4, -6),
  graphInterpQ("bank-u4-graph-q07", "challenge", -2, 8, -6),
  graphInterpQ("bank-u4-graph-q08", "challenge", 1, -2, 5),
];

/* ---------- Set 2: basic transformations of y=x^2 ---------- */
function tfQ(
  id: string,
  d: "foundation" | "core",
  desc: string,
  tr: VTransform,
  from: Vertex = PARENT,
  extra?: string,
): Question {
  const to = applyTransform(from, tr);
  const axis = `x=${ftex(to.h)}`;
  const steps: MarkStep[] = [
    qst(
      `Apply the transformation: ${desc}.`,
      `${turningPointTex(from)} \\;\\longrightarrow\\; ${turningPointTex(to)}`,
      "M",
    ),
    qst("Write the new function in vertex form.", `g(x)=${vertexTex(to)}`, "A"),
    qst(
      "State the turning point and axis of symmetry.",
      `\\text{turning point } ${turningPointTex(to)};\\ \\text{axis } ${axis}`,
      "A",
    ),
  ];
  if (extra)
    steps.push(
      qst("Describe how the graph differs from the parent.", extra, "R"),
    );
  return mq({
    id,
    difficulty: d,
    stem: `The graph of $y=x^2$ undergoes ${desc}. Write the new function, its turning point, axis of symmetry and describe the change.`,
    steps,
    finalAnswer: `$g(x)=${vertexTex(to)};\\ \\text{vertex } ${turningPointTex(to)};\\ ${axis}$`,
  });
}

const set2: Question[] = [
  tfQ(
    "bank-u4-trans-q01",
    "foundation",
    "a translation 3 units upwards",
    { t: "translate", dx: 0, dy: 3 },
    PARENT,
    "The parabola shifts up 3 units; shape unchanged.",
  ),
  tfQ(
    "bank-u4-trans-q02",
    "foundation",
    "a translation 5 units downwards",
    { t: "translate", dx: 0, dy: -5 },
    PARENT,
    "The parabola shifts down 5 units.",
  ),
  tfQ(
    "bank-u4-trans-q03",
    "foundation",
    "a translation 4 units to the right",
    { t: "translate", dx: 4, dy: 0 },
    PARENT,
    "The parabola shifts right 4 units.",
  ),
  tfQ(
    "bank-u4-trans-q04",
    "foundation",
    "a translation 6 units to the left",
    { t: "translate", dx: -6, dy: 0 },
    PARENT,
    "The parabola shifts left 6 units.",
  ),
  tfQ(
    "bank-u4-trans-q05",
    "core",
    "a translation 3 units right and 2 units upwards",
    { t: "translate", dx: 3, dy: 2 },
    PARENT,
    "The vertex moves to $(3,2)$; shape unchanged.",
  ),
  tfQ(
    "bank-u4-trans-q06",
    "core",
    "a translation 4 units left and 5 units downwards",
    { t: "translate", dx: -4, dy: -5 },
    PARENT,
    "The vertex moves to $(-4,-5)$.",
  ),
  tfQ(
    "bank-u4-trans-q07",
    "foundation",
    "a reflection in the $x$-axis",
    { t: "reflect", axis: "x" },
    PARENT,
    "The parabola opens downwards; $y$-values are negated.",
  ),
  tfQ(
    "bank-u4-trans-q08",
    "foundation",
    "a reflection in the $y$-axis",
    { t: "reflect", axis: "y" },
    PARENT,
    "The graph is unchanged since $y=x^2$ is symmetric about the $y$-axis.",
  ),
  tfQ(
    "bank-u4-trans-q09",
    "core",
    "a vertical stretch of scale factor 3",
    { t: "stretch", dir: "v", factor: 3 },
    PARENT,
    "Narrower parabola; coefficient of $x^2$ triples.",
  ),
  tfQ(
    "bank-u4-trans-q10",
    "core",
    "a vertical compression of scale factor \\frac12",
    { t: "stretch", dir: "v", factor: 0.5 },
    PARENT,
    "Wider parabola; coefficient of $x^2$ halves.",
  ),
  tfQ(
    "bank-u4-trans-q11",
    "core",
    "a horizontal stretch of scale factor 2",
    { t: "stretch", dir: "h", factor: 2 },
    PARENT,
    "Wider parabola; $x$ is halved inside the square.",
  ),
  tfQ(
    "bank-u4-trans-q12",
    "challenge",
    "a horizontal compression of scale factor \\frac12",
    { t: "stretch", dir: "h", factor: 0.5 },
    PARENT,
    "Narrower parabola; $x$ is doubled inside the square.",
  ),
];

/* ---------- Set 3: inequalities (reuse ineqQuestion + root classification) ---------- */
function ineqQ2(
  id: string,
  d: "foundation" | "core" | "challenge",
  a: number,
  b: number,
  c: number,
  op: Parameters<typeof ineqQuestion>[0]["op"],
): Question {
  const q = ineqQuestion({ id, difficulty: d, a, b, c, op });
  const rt = rootsOf(fr(a), fr(b), fr(c));
  const cls =
    rt.kind === "none"
      ? "no real roots"
      : rt.kind === "repeat"
        ? "one repeated root"
        : "two distinct roots";
  // insert classification step before the final answer step
  const steps = q.markscheme.steps;
  const last = steps[steps.length - 1];
  steps.splice(
    steps.length - 1,
    0,
    qst("Classify the roots of the boundary equation.", cls, "R"),
  );
  last.marks += 1;
  q.markscheme.examinerNote = `${cls[0].toUpperCase()}${cls.slice(1)}. ${q.markscheme.examinerNote ?? ""}`;
  return q;
}

const set3: Question[] = [
  ineqQ2("bank-u4-ineqapp-q01", "core", 1, -6, 8, "<"),
  ineqQ2("bank-u4-ineqapp-q02", "core", 1, -4, -5, ">="),
  ineqQ2("bank-u4-ineqapp-q03", "core", 2, -8, 6, "<="),
  ineqQ2("bank-u4-ineqapp-q04", "core", -1, 6, -5, ">"),
  ineqQ2("bank-u4-ineqapp-q05", "core", 1, 4, 7, ">"),
  ineqQ2("bank-u4-ineqapp-q06", "core", 3, -12, 9, ">="),
  ineqQ2("bank-u4-ineqapp-q07", "challenge", -2, 8, -6, "<="),
  ineqQ2("bank-u4-ineqapp-q08", "challenge", 1, -8, 16, "<="),
  ineqQ2("bank-u4-ineqapp-q09", "challenge", 2, -5, -3, ">"),
  ineqQ2("bank-u4-ineqapp-q10", "challenge", 1, -2, 5, "<"),
];

/* ---------- Set 4: modelling with quadratic functions ---------- */
function modelQ(
  id: string,
  d: "core" | "challenge",
  stem: string,
  parts: { label: string; prompt: string; marks: number }[],
  steps: MarkStep[],
  finalAnswer: string,
): Question {
  return mq({ id, difficulty: d, stem, parts, steps, finalAnswer });
}

const set4: Question[] = [
  modelQ(
    "bank-u4-model-q01",
    "challenge",
    "A rectangular garden has a perimeter of 40 m. Its width is $x$ metres.",
    [
      { label: "a", prompt: "Express its length in terms of $x$.", marks: 1 },
      { label: "b", prompt: "Construct a function for its area.", marks: 1 },
      { label: "c", prompt: "Write the function in standard form.", marks: 1 },
      { label: "d", prompt: "Convert it into vertex form.", marks: 2 },
      {
        label: "e",
        prompt: "Determine the dimensions that maximise the area.",
        marks: 1,
      },
      { label: "f", prompt: "Find the maximum area.", marks: 1 },
      {
        label: "g",
        prompt:
          "Determine the dimensions for which the area exceeds $96\\text{ m}^2$.",
        marks: 2,
      },
    ],
    [
      qst("Perimeter: $2(x+\\ell)=40$.", "\\ell=20-x", "A", 1, "a"),
      qst("Area = width × length.", "A(x)=x(20-x)", "A", 1, "b"),
      qst("Expand.", "A(x)=-x^2+20x", "A", 1, "c"),
      qst(
        "Complete the square: $h=10$, $k=-100+200=100$.",
        "A(x)=-(x-10)^2+100",
        "A",
        2,
        "d",
      ),
      qst(
        "Maximum at the vertex.",
        "x=10,\\ \\ell=10\\text{ m (a square)}",
        "A",
        1,
        "e",
      ),
      qst("Read $k$.", "A_{\\max}=100\\text{ m}^2", "A", 1, "f"),
      qst(
        "Solve $-x^2+20x>96$.",
        "x^2-20x+96<0 \\Rightarrow (x-8)(x-12)<0 \\Rightarrow 8<x<12",
        "M",
        1,
        "g",
      ),
      qst(
        "Interpret: width strictly between 8 m and 12 m.",
        "8<x<12\\text{ m}",
        "A",
        1,
        "g",
      ),
    ],
    "$A(x)=-x^2+20x=-(x-10)^2+100$; max $100\\text{ m}^2$ at $10\\times10$ m; $8<x<12$",
  ),
  modelQ(
    "bank-u4-model-q02",
    "challenge",
    "The height of a ball is modelled by $h(t)=-5t^2+20t+25$.",
    [
      { label: "a", prompt: "Express the function in vertex form.", marks: 2 },
      { label: "b", prompt: "Determine the maximum height.", marks: 1 },
      {
        label: "c",
        prompt: "Find the time at which maximum height occurs.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Express the function in factorised form.",
        marks: 2,
      },
      {
        label: "e",
        prompt: "Determine when the ball reaches the ground.",
        marks: 1,
      },
      {
        label: "f",
        prompt: "Find the time intervals when the ball is above 30 metres.",
        marks: 2,
      },
    ],
    [
      qst(
        "Complete the square: $h=\\frac{20}{10}=2$, $k=25-5(4)+40=45$.",
        "h(t)=-5(t-2)^2+45",
        "A",
        2,
        "a",
      ),
      qst("Read $k$.", "45\\text{ m}", "A", 1, "b"),
      qst("Read $h$.", "t=2\\text{ s}", "A", 1, "c"),
      qst(
        "Solve $h(t)=0$: $-5t^2+20t+25=0 \\Rightarrow t^2-4t-5=0$.",
        "(t-5)(t+1)=0 \\Rightarrow h(t)=-5(t-5)(t+1)",
        "M",
        1,
        "d",
      ),
      qst("State factorised form.", "h(t)=-5(t-5)(t+1)", "A", 1, "d"),
      qst(
        "Ground level: take the positive root.",
        "t=5\\text{ s}",
        "A",
        1,
        "e",
      ),
      qst(
        "Solve $h(t)>30$: $-5(t-2)^2+45>30 \\Rightarrow (t-2)^2<3$.",
        "2-\\sqrt3<t<2+\\sqrt3",
        "M",
        1,
        "f",
      ),
      qst(
        "State interval.",
        "t\\in(2-\\sqrt3,\\,2+\\sqrt3)\\text{ s}",
        "A",
        1,
        "f",
      ),
    ],
    "$h(t)=-5(t-2)^2+45=-5(t-5)(t+1)$; max $45$ m at $t=2$ s; lands at $t=5$ s; above 30 m for $2-\\sqrt3<t<2+\\sqrt3$",
  ),
  modelQ(
    "bank-u4-model-q03",
    "challenge",
    "A company's profit is modelled by $P(x)=-2x^2+40x-150$, where $x$ is products sold.",
    [
      { label: "a", prompt: "Express the function in vertex form.", marks: 2 },
      { label: "b", prompt: "Determine the maximum profit.", marks: 1 },
      {
        label: "c",
        prompt: "Find the number of products that maximises profit.",
        marks: 1,
      },
      {
        label: "d",
        prompt: "Express the function in factorised form.",
        marks: 2,
      },
      {
        label: "e",
        prompt: "Find the break-even production levels.",
        marks: 1,
      },
      {
        label: "f",
        prompt:
          "Determine the production levels at which the company makes a profit.",
        marks: 2,
      },
    ],
    [
      qst(
        "Complete the square: $P(x)=-2(x-10)^2+50$.",
        "check: $-2(100)+400-150=50$",
        "A",
        2,
        "a",
      ),
      qst("Read $k$.", "50", "A", 1, "b"),
      qst("Read $h$.", "x=10", "A", 1, "c"),
      qst(
        "Factorise: $-2x^2+40x-150=-2(x^2-20x+75)=-2(x-5)(x-15)$.",
        "P(x)=-2(x-5)(x-15)",
        "M",
        1,
        "d",
      ),
      qst("State factorised form.", "P(x)=-2(x-5)(x-15)", "A", 1, "d"),
      qst("Break-even: $P(x)=0$.", "x=5 \\text{ and } x=15", "A", 1, "e"),
      qst(
        "Profit where $P(x)>0$: downward parabola positive between roots.",
        "5<x<15",
        "M",
        1,
        "f",
      ),
      qst(
        "Interpret.",
        "Profit is positive for between 5 and 15 products.",
        "A",
        1,
        "f",
      ),
    ],
    "$P(x)=-2(x-10)^2+50=-2(x-5)(x-15)$; max 50 at $x=10$; break-even $x=5,15$; profit for $5<x<15$",
  ),
  modelQ(
    "bank-u4-model-q04",
    "challenge",
    "The revenue from selling a product at price $p$ is modelled by $R(p)=-4p^2+80p$.",
    [
      { label: "a", prompt: "Express the function in vertex form.", marks: 2 },
      {
        label: "b",
        prompt: "Find the price that maximises revenue.",
        marks: 1,
      },
      { label: "c", prompt: "Determine the maximum revenue.", marks: 1 },
      {
        label: "d",
        prompt: "Find the prices for which revenue exceeds 300.",
        marks: 2,
      },
      {
        label: "e",
        prompt: "Express the function in factorised form.",
        marks: 1,
      },
    ],
    [
      qst(
        "Complete the square: $R(p)=-4(p-10)^2+400$.",
        "check: $-4(100)+800=400$",
        "A",
        2,
        "a",
      ),
      qst("Read $h$.", "p=10", "A", 1, "b"),
      qst("Read $k$.", "400", "A", 1, "c"),
      qst(
        "Solve $R(p)>300$: $-4(p-10)^2+400>300 \\Rightarrow (p-10)^2<25$.",
        "5<p<15",
        "M",
        1,
        "d",
      ),
      qst("State interval.", "5<p<15", "A", 1, "d"),
      qst("Factorise: $-4p(p-20)$.", "R(p)=-4p(p-20)", "A", 1, "e"),
    ],
    "$R(p)=-4(p-10)^2+400=-4p(p-20)$; max 400 at $p=10$; revenue >300 for $5<p<15$",
  ),
  modelQ(
    "bank-u4-model-q05",
    "challenge",
    "A bridge arch is modelled by $y=-0.25x^2+4$, with $x,y$ in metres.",
    [
      { label: "a", prompt: "Identify the turning point.", marks: 1 },
      { label: "b", prompt: "Find the height of the arch at $x=2$.", marks: 1 },
      {
        label: "c",
        prompt: "Determine the width of the bridge at ground level.",
        marks: 2,
      },
      {
        label: "d",
        prompt: "Express the function in factorised form.",
        marks: 2,
      },
      {
        label: "e",
        prompt:
          "Determine the horizontal positions where the arch is at least 3 metres high.",
        marks: 2,
      },
    ],
    [
      qst("Vertex: $h=0$, $k=4$.", "(0,4)", "A", 1, "a"),
      qst("Evaluate at $x=2$.", "y=-0.25(4)+4=3\\text{ m}", "A", 1, "b"),
      qst("Ground level: $y=0 \\Rightarrow x^2=16$.", "x=\\pm4", "M", 1, "c"),
      qst("Width = distance between intercepts.", "8\\text{ m}", "A", 1, "c"),
      qst(
        "Factorise: $-0.25x^2+4=-0.25(x^2-16)$.",
        "y=-0.25(x-4)(x+4)",
        "A",
        2,
        "d",
      ),
      qst(
        "Solve $y\\ge3$: $-0.25x^2+4\\ge3 \\Rightarrow x^2\\le4$.",
        "-2\\le x\\le2",
        "M",
        1,
        "e",
      ),
      qst("State interval.", "$-2\\le x\\le2$", "A", 1, "e"),
    ],
    "$y=-0.25(x-4)(x+4)$; vertex $(0,4)$; width $8$ m; at least 3 m high for $-2\\le x\\le2$",
  ),
];

/* ---------- Set 5: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u4-graph-q09",
      difficulty: "core",
      stem: "The graph shows a parabola with $x$-intercepts at $x=2$ and $x=4$ and vertex $(3,1)$. Find the equation of the function, its maximum value, the equation of its axis of symmetry and its range.",
      steps: [
        qst(
          "Read the roots and vertex from the graph.",
          "roots $x=2,\\ 4$;\\ vertex $(3,1)$",
          "M",
        ),
        qst(
          "Write $f(x)=a(x-2)(x-4)$ and substitute the vertex.",
          "f(3)=a(1)(-1)=-a=1 \\Rightarrow a=-1",
          "M",
        ),
        qst(
          "State the function and read off the maximum, axis and range.",
          "f(x)=-(x-2)(x-4)=-x^2+6x-8;\\ \\max=1;\\ \\text{axis }x=3;\\ y\\le1",
          "A",
        ),
      ],
      finalAnswer: "$f(x)=-x^2+6x-8$; maximum $1$; axis $x=3$; range $y\\le1$",
    }),
    quadGraph(-1, 6, -8, {
      x: [-1, 7],
      y: [-8, 6],
      points: [...quadIntercepts([2, 4]), { at: [3, 1], label: "$(3,1)$" }],
      caption:
        "A downward parabola crossing the $x$-axis at $x=2$ and $x=4$ with vertex $(3,1)$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u4-ineqapp-q11",
      difficulty: "core",
      stem: "The graph shows $y=x^2-6x+5$ with its $x$-intercepts marked. Solve the inequality $x^2-6x+5<0$.",
      steps: [
        qst(
          "Identify the critical values from the intercepts.",
          "x=1 \\text{ and } x=5",
          "M",
        ),
        qst(
          "The parabola opens upwards, so it is below the $x$-axis between its roots.",
          "x^2-6x+5<0 \\text{ between the roots}",
          "R",
        ),
        qst("State the solution, excluding the endpoints.", "1<x<5", "A"),
      ],
      finalAnswer: "$1<x<5$",
      commonErrors: [
        "Choosing the region outside the roots — the parabola opens upwards, so it is negative between them.",
        "Including the endpoints for a strict inequality.",
      ],
    }),
    quadGraph(1, -6, 5, {
      x: [-1, 7],
      y: [-6, 10],
      points: quadIntercepts([1, 5]),
      caption:
        "The parabola $y=x^2-6x+5$ crosses the $x$-axis at $x=1$ and $x=5$.",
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

export const lesson47: Lesson = {
  id: "bank-u4-transform-applications",
  code: "4-7",
  title: "Quadratic Forms Applied: Graphs, Inequalities and Modelling",
  goal: "I CAN use all three forms to interpret graphs, solve inequalities, and model optimisation problems.",
  standards: ["HSA-SSE.B.3", "HSA-REI.B.3", "HSA-CED.A.1", "HSG-GPE.B.6"],
  vocabulary: [
    {
      term: "Range",
      definition:
        "For $a>0$: $y\\ge k$; for $a<0$: $y\\le k$, where $k$ is the vertex's $y$-coordinate.",
    },
    {
      term: "Axis of symmetry",
      definition: "The vertical line $x=h$ through the vertex.",
    },
    {
      term: "Break-even",
      definition:
        "The input values where the modelled quantity equals zero (profit or revenue is neither gained nor lost).",
    },
  ],
  concepts: [
    {
      id: "bank-u4-transform-applications",
      title: "Applying the three forms",
      skill:
        "Choose the most efficient form for each question: factorised for roots, vertex for extrema and range, standard for expansion and modelling.",
      lesson: {
        sections: [
          {
            heading: "Reading graphs",
            body: "From vertex form read the turning point, axis and range directly. Factorised form gives roots; standard form gives the $y$-intercept.",
          },
          {
            heading: "Modelling workflow",
            body: "Translate the situation into a quadratic, choose the form needed, solve the boundary equation, then interpret the interval in context with units.",
          },
          {
            heading: "Transformations",
            body: "$y=x^2$ shifted by $(h,k)$ becomes $(x-h)^2+k$; vertical stretch scales the leading coefficient; horizontal stretch divides it by the square of the factor.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex form",
            statement:
              "$f(x)=a(x-h)^2+k$ gives vertex $(h,k)$, axis $x=h$, range $y\\ge k$ or $y\\le k$.",
          },
          {
            name: "Range",
            statement:
              "$a>0 \\Rightarrow y\\ge k$; $a<0 \\Rightarrow y\\le k$.",
          },
        ],
        workedExample: {
          problem: "For $f(x)=-x^2+6x-8$, find the maximum value.",
          solution: "$f(x)=-(x-3)^2+1$, so the maximum is $1$ at $x=3$.",
          figure: quadGraph(-1, 6, -8, {
            x: [-1, 7],
            y: [-8, 6],
            points: [
              ...quadIntercepts([2, 4]),
              { at: [3, 1], label: "$(3,1)$" },
            ],
            caption:
              "The vertex $(3,1)$ is the maximum point of the downward parabola.",
          }),
        },
      },
      questions,
    },
  ],
};

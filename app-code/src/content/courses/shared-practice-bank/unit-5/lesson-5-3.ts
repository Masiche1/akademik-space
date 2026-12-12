import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  addS,
  EN,
  exprTex,
  fr,
  linX,
  mq,
  mulS,
  negS,
  polyOf,
  polyTex,
  pwS,
  qst,
  rootsAnswer,
  rootsOf,
  stdToVertexTex,
  toVertex,
  ftex,
  vertexTex,
  type Expr,
  type Poly2,
} from "../quadlib.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import {
  labeledRectFigure,
  quadGraph,
  quadIntercepts,
  shapeFigure,
  valuesTable,
  withFigure,
} from "../figures.ts";

/** Open-box diagram: outer sheet with corner squares of side `cut` marked. */
function boxFig(opts: {
  sheetL: string;
  sheetW: string;
  cut: string;
  innerL: string;
  innerW: string;
  caption?: string;
}): DiagramSpecInput {
  return shapeFigure({
    view: { x: [-1.5, 10.5], y: [-1.5, 7.5] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [9, 0],
          [9, 6],
          [0, 6],
        ],
        fill: "url(#g-blue)",
      },
      {
        t: "polygon",
        points: [
          [1.2, 1.2],
          [7.8, 1.2],
          [7.8, 4.8],
          [1.2, 4.8],
        ],
        dashed: true,
      },
      { t: "label", at: [4.5, -0.7], text: opts.sheetL, anchor: "middle" },
      {
        t: "label",
        at: [-0.7, 3],
        text: opts.sheetW,
        anchor: "middle",
      },
      { t: "label", at: [4.5, 0.55], text: opts.innerL, anchor: "middle" },
      {
        t: "label",
        at: [0.6, 3],
        text: opts.innerW,
        anchor: "middle",
      },
      { t: "label", at: [0.55, 5.35], text: opts.cut, anchor: "middle" },
      { t: "label", at: [8.45, 5.35], text: opts.cut, anchor: "middle" },
      { t: "label", at: [0.55, 0.65], text: opts.cut, anchor: "middle" },
      { t: "label", at: [8.45, 0.65], text: opts.cut, anchor: "middle" },
    ],
    ...(opts.caption !== undefined ? { caption: opts.caption } : {}),
  });
}

/** Garden with a uniform border/path: inner rectangle inside an outer one. */
function pathFig(opts: {
  innerW: string;
  innerL: string;
  outerW: string;
  outerL: string;
  caption?: string;
}): DiagramSpecInput {
  return shapeFigure({
    view: { x: [-1.5, 11.5], y: [-1.5, 8.5] },
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [10, 0],
          [10, 7],
          [0, 7],
        ],
        fill: "url(#g-blue)",
      },
      {
        t: "polygon",
        points: [
          [0.6, 0.6],
          [9.4, 0.6],
          [9.4, 6.4],
          [0.6, 6.4],
        ],
        dashed: true,
      },
      { t: "label", at: [5, -0.7], text: opts.outerL, anchor: "middle" },
      {
        t: "label",
        at: [-0.7, 3.5],
        text: opts.outerW,
        anchor: "middle",
      },
      { t: "label", at: [5, 1.05], text: opts.innerL, anchor: "middle" },
      {
        t: "label",
        at: [1.05, 3.5],
        text: opts.innerW,
        anchor: "middle",
      },
      {
        t: "label",
        at: [2.2, 6.7],
        text: "path",
        anchor: "middle",
      },
    ],
    ...(opts.caption !== undefined ? { caption: opts.caption } : {}),
  });
}

const P = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});
const X = linX(1, 0);
const lx = (p: number, q: number) => linX(p, q);
const norm = (s: string) => s.replace(/[{}]/g, "");
function forms(e: Expr): { fact: string; std: string | null } {
  const p = polyOf(e);
  const std = p ? polyTex(p) : null;
  const f = exprTex(e);
  return { fact: f, std: std !== null && norm(std) === norm(f) ? null : std };
}

/* expression-forming question */
function formQ(
  id: string,
  d: "foundation" | "core" | "challenge",
  stem: string,
  e: Expr,
  extra?: string,
): Question {
  const { fact, std } = forms(e);
  const steps: MarkStep[] = [
    qst(
      "Translate the situation into algebra.",
      "identify the unknown and the related quantities",
      "M",
    ),
    qst("Form the required expression.", fact, "A"),
  ];
  if (std) steps.push(qst("Expand.", std, "M"));
  if (extra) steps.push(qst("Interpret.", extra, "R"));
  return mq({
    id,
    difficulty: d,
    stem,
    steps,
    finalAnswer: `$${fact}${std ? `=${std}` : ""}$`,
  });
}

/* equation + solve question */
function solveQ(
  id: string,
  d: "foundation" | "core" | "challenge",
  stem: string,
  setup: [string, string, string?][],
  solvePoly: Poly2,
  interpret: string,
): Question {
  const rt = rootsOf(solvePoly.a, solvePoly.b, solvePoly.c);
  return mq({
    id,
    difficulty: d,
    stem,
    parts: [
      {
        label: "a",
        prompt: "Form and solve the equation; interpret the answer.",
        marks: setup.length + 2,
      },
    ],
    steps: [
      ...setup.map(([r, w, part]) => qst(r, w, "M", 1, part)),
      qst(
        "Solve the quadratic.",
        `${polyTex(solvePoly)}=0 \\Rightarrow ${rootsAnswer(rt)}`,
        "M",
      ),
      qst(interpret, rootsAnswer(rt), "A"),
    ],
    finalAnswer: `${rootsAnswer(rt)} — ${interpret.replace(/\.$/, "")}`,
  });
}

/* ---------- Set 9: composite shapes and areas ---------- */
const set9: Question[] = [
  formQ(
    "bank-u5-c1-q01",
    "challenge",
    "Cardboard $(x+8)$ cm by $(x+4)$ cm has four squares of side $x$ cut from its corners. Form an expression for the remaining area.",
    addS(mulS(lx(1, 8), lx(1, 4)), negS(mulS(EN(4), pwS(X, 2)))),
  ),
  formQ(
    "bank-u5-c1-q02",
    "core",
    "A square of side $x+5$ has a smaller square of side $x-1$ removed. Form an expression for the remaining area.",
    addS(pwS(lx(1, 5), 2), negS(pwS(lx(1, -1), 2))),
  ),
  formQ(
    "bank-u5-c1-q03",
    "challenge",
    "A garden $(x+10)$ m by $x$ m has a uniform path of width 2 m inside it. Form an expression for the remaining grass area.",
    mulS(lx(1, 6), lx(1, -4)),
    "inner dimensions $(x+6)\\times(x-4)$",
  ),
  formQ(
    "bank-u5-c1-q04",
    "challenge",
    "A 30 cm by 20 cm sheet has equal squares of side $x$ cut from corners, sides folded up into an open box. Form an expression for the volume.",
    mulS(mulS(lx(-2, 30), lx(-2, 20)), X),
    "volume is cubic",
  ),
  formQ(
    "bank-u5-c1-q05",
    "challenge",
    "An open box is made by cutting squares of side $x$ from the corners of a 24 cm by 16 cm sheet. Form the volume function.",
    mulS(mulS(lx(-2, 24), lx(-2, 16)), X),
  ),
  formQ(
    "bank-u5-c1-q06",
    "core",
    "A square field of side 20 m has a path of uniform width $x$ around the outside. Form an expression for the total area.",
    pwS(lx(1, 20), 2),
  ),
  formQ(
    "bank-u5-c1-q07",
    "challenge",
    "A pool $(x+4)$ m by $(x+8)$ m has a path of width 2 m around it. Form an expression for the path area.",
    addS(mulS(lx(1, 8), lx(1, 12)), negS(mulS(lx(1, 4), lx(1, 8)))),
  ),
  solveQ(
    "bank-u5-c1-q08",
    "challenge",
    "A rectangular garden has area $180\\text{ m}^2$ and its length is 3 m greater than twice its width. Find its dimensions.",
    [
      [
        "Width $x$, length $2x+3$: $x(2x+3)=180 \\Rightarrow 2x^2+3x-180=0$.",
        "",
      ],
      ["Solve.", ""],
    ],
    P(2, 3, -180),
    "width and length (positive root only)",
  ),
].map((q, i) =>
  withFigure(
    q,
    [
      boxFig({
        sheetL: "$(x+8)$",
        sheetW: "$(x+4)$",
        cut: "$x$",
        innerL: "$(x+8-2x)$",
        innerW: "$(x+4-2x)$",
        caption:
          "Squares of side $x$ are cut from each corner of an $(x+8)$ cm by $(x+4)$ cm sheet.",
      }),
      labeledRectFigure({
        width: "$(x+5)$",
        length: "$(x+5)$",
        caption:
          "A square of side $x+5$ with a smaller square of side $x-1$ removed inside.",
      }),
      pathFig({
        innerW: "$(x-4)$",
        innerL: "$(x+6)$",
        outerW: "$x$",
        outerL: "$(x+10)$",
        caption:
          "A uniform path of width $2$ m inside a garden $(x+10)$ m by $x$ m.",
      }),
      boxFig({
        sheetL: "$30$",
        sheetW: "$20$",
        cut: "$x$",
        innerL: "$(30-2x)$",
        innerW: "$(20-2x)$",
        caption:
          "Equal squares of side $x$ are cut from the corners and the sides folded up.",
      }),
      boxFig({
        sheetL: "$24$",
        sheetW: "$16$",
        cut: "$x$",
        innerL: "$(24-2x)$",
        innerW: "$(16-2x)$",
        caption:
          "Equal squares of side $x$ are cut from the corners of a $24$ cm by $16$ cm sheet.",
      }),
      labeledRectFigure({
        width: "$(20+2x)$",
        length: "$(20+2x)$",
        caption:
          "A uniform path of width $x$ runs around the outside of a $20$ m square field.",
      }),
      pathFig({
        innerW: "$(x+4)$",
        innerL: "$(x+8)$",
        outerW: "$(x+8)$",
        outerL: "$(x+12)$",
        caption:
          "A path of width $2$ m surrounds a pool $(x+4)$ m by $(x+8)$ m.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(2x+3)$",
        caption:
          "The length is $3$ m greater than twice the width; the area is $180\\text{ m}^2$.",
      }),
    ][i],
  ),
);

/* ---------- Set 10: number and algebra applications ---------- */
const set10: Question[] = [
  solveQ(
    "bank-u5-n2-q01",
    "challenge",
    "The sum of a positive number and its reciprocal is 5. Form a quadratic equation and solve it.",
    [["$x+\\frac1x=5 \\Rightarrow x^2-5x+1=0$.", ""]],
    P(1, -5, 1),
    "the positive number",
  ),
  solveQ(
    "bank-u5-n2-q02",
    "core",
    "The sum of a positive number and its square is 30. Find the number.",
    [
      [
        "$x+x^2=30 \\Rightarrow x^2+x-30=0 \\Rightarrow (x+6)(x-5)=0$.",
        "$x=5$",
      ],
    ],
    P(1, 1, -30),
    "the number is $5$",
  ),
  solveQ(
    "bank-u5-n2-q03",
    "core",
    "The square of a number increased by 4 equals 5 times the number. Find the number.",
    [["$x^2+4=5x \\Rightarrow x^2-5x+4=0 \\Rightarrow (x-1)(x-4)=0$.", ""]],
    P(1, -5, 4),
    "the number is $1$ or $4$",
  ),
  solveQ(
    "bank-u5-n2-q04",
    "foundation",
    "The product of a number and the number 7 greater than it is 60. Find the number.",
    [["$x(x+7)=60 \\Rightarrow x^2+7x-60=0 \\Rightarrow (x+12)(x-5)=0$.", ""]],
    P(1, 7, -60),
    "the number is $5$",
  ),
  withFigure(
    mq({
      id: "bank-u5-n2-q05",
      difficulty: "challenge",
      stem: "The difference between the squares of two consecutive integers is 31. Find the integers.",
      parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
      steps: [
        qst("Let integers be $x$ and $x+1$: $(x+1)^2-x^2=31$.", "", "M", 1),
        qst(
          "Expand: $2x+1=31$ — this telescopes to a linear equation.",
          "$2x=30 \\Rightarrow x=15$",
          "M",
          1,
        ),
        qst(
          "Interpret.",
          "integers $15$ and $16$; check $16^2-15^2=31$ ✓",
          "A",
          1,
        ),
      ],
      finalAnswer: "integers $15$ and $16$",
    }),
    valuesTable("$n^2$", [14, 15, 16], [196, 225, 256], {
      title: "Squares of consecutive integers",
      caption:
        "For consecutive integers $n$ and $n+1$, the difference of squares is $2n+1$.",
    }),
  ),
  solveQ(
    "bank-u5-n2-q06",
    "core",
    "The sum of the squares of two consecutive positive integers is 365. Find the integers.",
    [
      [
        "$x^2+(x+1)^2=365 \\Rightarrow 2x^2+2x-364=0 \\Rightarrow x^2+x-182=0$.",
        "",
      ],
    ],
    P(1, 1, -182),
    "integers $13$ and $14$",
  ),
  solveQ(
    "bank-u5-n2-q07",
    "core",
    "The square of a number equals 6 times the number plus 16. Find all possible values.",
    [["$x^2=6x+16 \\Rightarrow x^2-6x-16=0 \\Rightarrow (x-8)(x+2)=0$.", ""]],
    P(1, -6, -16),
    "the number is $8$ or $-2$",
  ),
  solveQ(
    "bank-u5-n2-q08",
    "core",
    "The product of two numbers differing by 5 is 84. Find the possible pairs of positive integers.",
    [["$x(x+5)=84 \\Rightarrow x^2+5x-84=0 \\Rightarrow (x+12)(x-7)=0$.", ""]],
    P(1, 5, -84),
    "the numbers are $7$ and $12$",
  ),
  solveQ(
    "bank-u5-n2-q09",
    "challenge",
    "The reciprocal of a number is 3 less than the number. Form and solve a quadratic equation.",
    [["$\\frac1x=x-3 \\Rightarrow x^2-3x-1=0$.", ""]],
    P(1, -3, -1),
    "the number is $\\frac{3\\pm\\sqrt{13}}{2}$",
  ),
  solveQ(
    "bank-u5-n2-q10",
    "foundation",
    "A number is multiplied by the number that is 2 less than it. The result is 48. Find the number.",
    [["$x(x-2)=48 \\Rightarrow x^2-2x-48=0 \\Rightarrow (x-8)(x+6)=0$.", ""]],
    P(1, -2, -48),
    "the number is $8$",
  ),
];

/* ---------- Set 11: maximum and minimum problems ---------- */
const set11: Question[] = [
  mq({
    id: "bank-u5-opt-q01",
    difficulty: "challenge",
    stem: "A farmer has 100 m of fencing for a rectangular field.",
    parts: [
      { label: "a", prompt: "Express length in terms of width $x$.", marks: 1 },
      { label: "b", prompt: "Form the area function.", marks: 1 },
      { label: "c", prompt: "Find dimensions maximising area.", marks: 1 },
      { label: "d", prompt: "Calculate the maximum area.", marks: 1 },
      {
        label: "e",
        prompt: "Find dimensions if the area is exactly $600\\text{ m}^2$.",
        marks: 2,
      },
    ],
    steps: [
      qst("Perimeter: $2(x+\\ell)=100$.", "$\\ell=50-x$", "A", 1, "a"),
      qst("Area.", "$A(x)=x(50-x)=-x^2+50x$", "A", 1, "b"),
      qst("Vertex at $x=25$.", "$25\\times25$ m (square)", "A", 1, "c"),
      qst("$A(25)=625$.", "$625\\text{ m}^2$", "A", 1, "d"),
      qst(
        "Solve $x(50-x)=600 \\Rightarrow x^2-50x+600=0 \\Rightarrow (x-20)(x-30)=0$.",
        "$x=20$ or $30$",
        "M",
        1,
        "e",
      ),
      qst("Dimensions.", "$20\\times30$ m", "A", 1, "e"),
    ],
    finalAnswer:
      "max $625\\text{ m}^2$ at $25\\times25$ m; area 600 m² for $20\\times30$ m",
  }),
  mq({
    id: "bank-u5-opt-q02",
    difficulty: "challenge",
    stem: "A business sells 100 items at Ksh 200 each. For every Ksh 10 price reduction it sells 10 more items.",
    parts: [
      {
        label: "a",
        prompt: "Let $x$ be the number of Ksh 10 reductions; express price.",
        marks: 1,
      },
      { label: "b", prompt: "Express items sold.", marks: 1 },
      { label: "c", prompt: "Construct the revenue function.", marks: 1 },
      { label: "d", prompt: "Find the price maximising revenue.", marks: 1 },
      { label: "e", prompt: "Calculate the maximum revenue.", marks: 1 },
    ],
    steps: [
      qst("Each reduction is Ksh $10x$.", "price $=200-10x$", "A", 1, "a"),
      qst("Each reduction adds 10 items.", "quantity $=100+10x$", "A", 1, "b"),
      qst(
        "$R(x)=(200-10x)(100+10x)=20000+1000x-100x^2$.",
        "$R(x)=-100x^2+1000x+20000$",
        "A",
        1,
        "c",
      ),
      qst(
        "Vertex at $x=\\frac{1000}{200}=5$; price $=200-50$.",
        "price Ksh $150$",
        "A",
        1,
        "d",
      ),
      qst(
        "$R(5)=-2500+5000+20000$.",
        "$R_{\\max}=22500$ shillings",
        "A",
        1,
        "e",
      ),
    ],
    finalAnswer: "price Ksh 150 maximises revenue; max revenue Ksh 22,500",
  }),
  mq({
    id: "bank-u5-opt-q03",
    difficulty: "challenge",
    stem: "An open box is made from a 30 cm by 20 cm sheet by cutting equal squares of side $x$ from its corners.",
    parts: [
      { label: "a", prompt: "Express the box dimensions.", marks: 1 },
      { label: "b", prompt: "Construct the volume function.", marks: 1 },
      { label: "c", prompt: "Expand and simplify.", marks: 1 },
      { label: "d", prompt: "State the physically possible domain.", marks: 1 },
      { label: "e", prompt: "Find the volume when $x=2$.", marks: 1 },
      {
        label: "f",
        prompt: "Explain why the volume is cubic, not quadratic.",
        marks: 1,
      },
    ],
    steps: [
      qst("Length $30-2x$, width $20-2x$, height $x$.", "", "A", 1, "a"),
      qst(
        "Volume = product of three dimensions.",
        "$V(x)=(30-2x)(20-2x)x$",
        "A",
        1,
        "b",
      ),
      qst(
        "Expand: $(600-100x+4x^2)x$.",
        "$V(x)=4x^3-100x^2+600x$",
        "M",
        1,
        "c",
      ),
      qst("Need all dimensions positive.", "$0<x<10$", "A", 1, "d"),
      qst("$V(2)=26\\times16\\times2$.", "$832\\text{ cm}^3$", "A", 1, "e"),
      qst(
        "Three variable factors.",
        "product of three linear terms gives degree 3",
        "R",
        1,
        "f",
      ),
    ],
    finalAnswer:
      "$V(x)=4x^3-100x^2+600x$; domain $0<x<10$; $V(2)=832\\text{ cm}^3$; cubic because volume is a product of three dimensions",
  }),
  mq({
    id: "bank-u5-opt-q04",
    difficulty: "core",
    stem: "A projectile is launched vertically from ground level at 35 m/s ($g=10$).",
    parts: [
      { label: "a", prompt: "Construct the height function.", marks: 1 },
      { label: "b", prompt: "Find the maximum height.", marks: 1 },
      { label: "c", prompt: "Determine when maximum height occurs.", marks: 1 },
      { label: "d", prompt: "Determine the total flight time.", marks: 1 },
      {
        label: "e",
        prompt: "Find the times when the projectile is at 50 m.",
        marks: 2,
      },
    ],
    steps: [
      qst("$h(t)=35t-5t^2$.", "", "A", 1, "a"),
      qst("Vertex at $t=3.5$: $h=35(3.5)-5(12.25)$.", "$61.25$ m", "M", 1, "b"),
      qst("Read $t$.", "$t=3.5$ s", "A", 1, "c"),
      qst("$h(t)=0 \\Rightarrow t=7$.", "total flight $7$ s", "A", 1, "d"),
      qst(
        "$35t-5t^2=50 \\Rightarrow t^2-7t+10=0 \\Rightarrow (t-2)(t-5)=0$.",
        "$t=2$ and $t=5$",
        "M",
        1,
        "e",
      ),
      qst("State.", "at 50 m at $t=2$ s and $t=5$ s", "A", 1, "e"),
    ],
    finalAnswer:
      "$h(t)=35t-5t^2$; max $61.25$ m at $t=3.5$ s; flight $7$ s; at 50 m at $t=2,5$ s",
  }),
  mq({
    id: "bank-u5-opt-q05",
    difficulty: "challenge",
    stem: "A company has revenue $R(x)=100x-2x^2$ and cost $C(x)=20x+100$.",
    parts: [
      { label: "a", prompt: "Form the profit function.", marks: 1 },
      {
        label: "b",
        prompt: "Find the break-even production levels.",
        marks: 2,
      },
      {
        label: "c",
        prompt: "Determine the production level maximising profit.",
        marks: 1,
      },
      { label: "d", prompt: "Calculate the maximum profit.", marks: 1 },
      {
        label: "e",
        prompt: "Find production levels where profit exceeds Ksh 500.",
        marks: 2,
      },
    ],
    steps: [
      qst("$P(x)=R-C$.", "$P(x)=-2x^2+80x-100$", "A", 1, "a"),
      qst(
        "Solve $P(x)=0$: $x^2-40x+50=0$.",
        rootsAnswer(rootsOf(fr(1), fr(-40), fr(50))),
        "M",
        1,
        "b",
      ),
      qst("State break-even.", "$x=20\\pm5\\sqrt{14}$", "A", 1, "b"),
      qst("Vertex at $x=\\frac{80}{4}=20$.", "$x=20$", "A", 1, "c"),
      qst("$P(20)=-800+1600-100$.", "$700$ shillings", "A", 1, "d"),
      qst(
        "Solve $P(x)>500$: $-2x^2+80x-600>0 \\Rightarrow x^2-40x+300<0 \\Rightarrow (x-10)(x-30)<0$.",
        "$10<x<30$",
        "M",
        1,
        "e",
      ),
      qst("State interval.", "$x\\in(10,30)$", "A", 1, "e"),
    ],
    finalAnswer:
      "$P(x)=-2x^2+80x-100$; break-even $x=20\\pm5\\sqrt{14}$; max 700 at $x=20$; profit>500 for $10<x<30$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      labeledRectFigure({
        width: "$x$",
        length: "$(50-x)$",
        caption:
          "$100$ m of fencing gives $2(x+\\ell)=100$, so $\\ell=50-x$ and $A=x(50-x)$.",
      }),
      quadGraph(-100, 1000, 20000, {
        x: [-2, 12],
        y: [14000, 23000],
        points: [{ at: [5, 22500], label: "$(5,22500)$" }],
        caption: "$R(x)=-100x^2+1000x+20000$ is maximised at $x=5$ reductions.",
      }),
      boxFig({
        sheetL: "$30$",
        sheetW: "$20$",
        cut: "$x$",
        innerL: "$(30-2x)$",
        innerW: "$(20-2x)$",
        caption:
          "Squares of side $x$ cut from the corners give box dimensions $(30-2x)\\times(20-2x)\\times x$.",
      }),
      quadGraph(-5, 35, 0, {
        x: [-1, 8],
        y: [-10, 70],
        points: [
          ...quadIntercepts([0, 7]),
          { at: [3.5, 61.25], label: "$(3.5,61.25)$" },
        ],
        caption: "$h(t)=35t-5t^2$ reaches its maximum $61.25$ m at $t=3.5$ s.",
      }),
      quadGraph(-2, 80, -100, {
        x: [-5, 45],
        y: [-400, 800],
        points: [
          { at: [20, 700], label: "$(20,700)$" },
          ...quadIntercepts([20 - 5 * Math.sqrt(14), 20 + 5 * Math.sqrt(14)]),
        ],
        caption:
          "$P(x)=-2x^2+80x-100$ peaks at $(20,700)$ and crosses zero at $x=20\\pm5\\sqrt{14}$.",
      }),
    ][i],
  ),
);

/* ---------- Set 12: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u5-gfig-q01",
      difficulty: "core",
      stem: "The diagram shows a 30 cm by 20 cm sheet of cardboard with squares of side $x$ cm cut from each corner; the sides are folded up to make an open box. Express the volume $V$ as a function of $x$ and state the possible values of $x$.",
      parts: [
        {
          label: "a",
          prompt: "Write the box dimensions in terms of $x$.",
          marks: 1,
        },
        { label: "b", prompt: "Form $V(x)$.", marks: 1 },
        { label: "c", prompt: "State the domain.", marks: 1 },
      ],
      steps: [
        qst(
          "Each cut removes $x$ from two opposite edges.",
          "length $30-2x$,\\ width $20-2x$,\\ height $x$",
          "A",
          1,
          "a",
        ),
        qst(
          "Multiply the three dimensions.",
          "$V(x)=(30-2x)(20-2x)x=4x^3-100x^2+600x$",
          "A",
          1,
          "b",
        ),
        qst("All dimensions must be positive.", "$0<x<10$", "A", 1, "c"),
      ],
      finalAnswer: "$V(x)=4x^3-100x^2+600x$ for $0<x<10$",
    }),
    boxFig({
      sheetL: "$30$",
      sheetW: "$20$",
      cut: "$x$",
      innerL: "$(30-2x)$",
      innerW: "$(20-2x)$",
      caption:
        "Squares of side $x$ are cut from each corner and the sides folded up.",
    }),
  ),
  withFigure(
    formQ(
      "bank-u5-gfig-q02",
      "core",
      "The diagram shows a garden $x$ m by $(x+8)$ m surrounded by a path of uniform width 1 m. Form an expression for the area of the path.",
      addS(mulS(lx(1, 2), lx(1, 10)), negS(mulS(X, lx(1, 8)))),
      "path area is $(x+2)(x+10)-x(x+8)=4x+20$",
    ),
    pathFig({
      innerW: "$x$",
      innerL: "$(x+8)$",
      outerW: "$(x+2)$",
      outerL: "$(x+10)$",
      caption:
        "The path of width $1$ m makes the outer rectangle $(x+2)$ m by $(x+10)$ m.",
    }),
  ),
];

const questions: Question[] = [...set9, ...set10, ...set11, ...figQuestions];

export const lesson53: Lesson = {
  id: "bank-u5-geometry-optimisation",
  code: "5-3",
  title: "Advanced Modelling: Geometry, Numbers and Optimisation",
  goal: "I CAN model composite areas, number relationships and optimisation problems with quadratic functions.",
  standards: ["HSA-CED.A.1", "HSA-REI.B.4", "HSG-MG.A.3"],
  vocabulary: [
    {
      term: "Composite shape",
      definition:
        "A shape formed by adding or removing simpler shapes; its area is a sum or difference of expressions.",
    },
    {
      term: "Open box",
      definition:
        "A box without a lid formed by folding up the sides of a sheet; its volume is cubic in the cut size $x$.",
    },
  ],
  concepts: [
    {
      id: "bank-u5-geometry-optimisation",
      title: "Modelling with quadratics",
      skill:
        "Form expressions for remaining areas after cuts or borders, solve number problems, and locate optima at the vertex of a quadratic model.",
      lesson: {
        sections: [
          {
            heading: "Composite areas",
            body: "Remaining area = outer area − removed pieces. Borders and paths change the outer dimensions before squaring.",
          },
          {
            heading: "Number problems",
            body: "Consecutive integers differ by 1 or 2; 'difference of squares' often telescopes to a linear equation; reciprocals produce quadratics after multiplying through.",
          },
          {
            heading: "Optimisation",
            body: "For $A(x)=ax^2+bx+c$ with $a<0$, the maximum is at $x=-\\frac{b}{2a}$; constraints (fencing, domain) must be checked.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex optimum",
            statement:
              "$x=-\\frac{b}{2a}$ gives the maximum (or minimum) of a quadratic model.",
          },
          {
            name: "Open box",
            statement:
              "$V(x)=(L-2x)(W-2x)x$ — a cubic, since volume involves three dimensions.",
          },
        ],
        workedExample: {
          problem: "Fence 100 m for a rectangular field. Maximise area.",
          solution: "$A(x)=x(50-x)$; max at $x=25$: $625\\text{ m}^2$.",
          figure: labeledRectFigure({
            width: "$x$",
            length: "$(50-x)$",
            caption: "$2(x+\\ell)=100$ gives $\\ell=50-x$, so $A=x(50-x)$.",
          }),
        },
      },
      questions,
    },
  ],
};

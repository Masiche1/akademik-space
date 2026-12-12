import type { Lesson, Question } from "../../../types.ts";
import {
  fr,
  ftex,
  mq,
  polyTex,
  qst,
  rootsAnswer,
  rootsOf,
  stdToVertexTex,
  toVertex,
  vertexTex,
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
      { t: "label", at: [-0.7, 3], text: opts.sheetW, anchor: "middle" },
      { t: "label", at: [4.5, 0.55], text: opts.innerL, anchor: "middle" },
      { t: "label", at: [0.6, 3], text: opts.innerW, anchor: "middle" },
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
      { t: "label", at: [-0.7, 3.5], text: opts.outerW, anchor: "middle" },
      { t: "label", at: [5, 1.05], text: opts.innerL, anchor: "middle" },
      { t: "label", at: [1.05, 3.5], text: opts.innerW, anchor: "middle" },
      { t: "label", at: [2.2, 6.7], text: "path", anchor: "middle" },
    ],
    ...(opts.caption !== undefined ? { caption: opts.caption } : {}),
  });
}

const P = (a: number, b: number, c: number): Poly2 => ({
  a: fr(a),
  b: fr(b),
  c: fr(c),
});
const R = rootsOf;

/* ---------- Set 12: multi-stage word problems ---------- */
const set12: Question[] = [
  mq({
    id: "bank-u5-ms-q01",
    difficulty: "core",
    stem: "A rectangle has perimeter 44 cm and area $120\\text{ cm}^2$.",
    parts: [
      {
        label: "a",
        prompt: "Define length and width using one variable.",
        marks: 1,
      },
      { label: "b", prompt: "Form a quadratic equation.", marks: 2 },
      { label: "c", prompt: "Solve for the dimensions.", marks: 2 },
      { label: "d", prompt: "Find the ratio of length to width.", marks: 1 },
    ],
    steps: [
      qst("Width $x$, length $22-x$.", "", "A", 1, "a"),
      qst("Area: $x(22-x)=120$.", "$x^2-22x+120=0$", "M", 1, "b"),
      qst("Factorise: $(x-10)(x-12)=0$.", "$x=10$ or $12$", "M", 1, "b"),
      qst("Dimensions.", "$10\\times12$ cm", "A", 2, "c"),
      qst("Ratio.", "$12:10=6:5$", "A", 1, "d"),
    ],
    finalAnswer: "$10\\times12$ cm; ratio $6:5$",
  }),
  mq({
    id: "bank-u5-ms-q02",
    difficulty: "foundation",
    stem: "The product of two consecutive positive integers is 156.",
    parts: [
      { label: "a", prompt: "Represent the integers algebraically.", marks: 1 },
      { label: "b", prompt: "Form a quadratic equation.", marks: 1 },
      { label: "c", prompt: "Solve the equation.", marks: 2 },
      { label: "d", prompt: "Verify the answer.", marks: 1 },
    ],
    steps: [
      qst("Integers $x$ and $x+1$.", "", "A", 1, "a"),
      qst("Equation.", "$x(x+1)=156 \\Rightarrow x^2+x-156=0$", "A", 1, "b"),
      qst("Factorise: $(x+13)(x-12)=0$.", "$x=12$ (reject $-13$)", "M", 1, "c"),
      qst("Integers.", "$12$ and $13$", "A", 1, "c"),
      qst("Check: $12\\times13=156$ ✓.", "verified", "A", 1, "d"),
    ],
    finalAnswer: "integers $12$ and $13$",
  }),
  mq({
    id: "bank-u5-ms-q03",
    difficulty: "challenge",
    stem: "An investment of Ksh 20,000 increases by a fixed percentage annually. After two years its value is Ksh 24,200.",
    parts: [
      {
        label: "a",
        prompt: "Let the annual growth rate be $r$; form an equation.",
        marks: 1,
      },
      { label: "b", prompt: "Solve for $r$.", marks: 2 },
      {
        label: "c",
        prompt:
          "Explain why the negative solution is inappropriate for positive growth.",
        marks: 1,
      },
    ],
    steps: [
      qst("$20000(1+r)^2=24200 \\Rightarrow (1+r)^2=1.21$.", "", "M", 1, "a"),
      qst("$1+r=\\pm1.1$.", "$r=0.1$ or $r=-2.1$", "M", 1, "b"),
      qst("State rate.", "annual growth $10\\%$", "A", 1, "b"),
      qst(
        "Interpret.",
        "$r=-2.1$ means the value becomes negative — impossible",
        "R",
        1,
        "c",
      ),
    ],
    finalAnswer: "$r=10\\%$ per year",
  }),
  mq({
    id: "bank-u5-ms-q04",
    difficulty: "core",
    stem: "A car travels 240 km. Its speed is increased by 20 km/h, reducing the journey time by 2 hours.",
    parts: [
      {
        label: "a",
        prompt: "Let original speed be $x$; express original and new times.",
        marks: 2,
      },
      { label: "b", prompt: "Form a quadratic equation.", marks: 1 },
      { label: "c", prompt: "Find the original speed.", marks: 2 },
    ],
    steps: [
      qst("Times: $\\frac{240}{x}$ and $\\frac{240}{x+20}$.", "", "A", 1, "a"),
      qst(
        "Difference equals 2 hours.",
        "$\\frac{240}{x}-\\frac{240}{x+20}=2$",
        "A",
        1,
        "a",
      ),
      qst(
        "Clear denominators: $4800=2x(x+20)$.",
        "$x^2+20x-2400=0$",
        "M",
        1,
        "b",
      ),
      qst("Solve: $(x+60)(x-40)=0$.", "$x=40$ km/h", "M", 1, "c"),
      qst(
        "State.",
        "original speed $40$ km/h (new speed 60 km/h)",
        "A",
        1,
        "c",
      ),
    ],
    finalAnswer: "original speed $40$ km/h",
  }),
  mq({
    id: "bank-u5-ms-q05",
    difficulty: "challenge",
    stem: "A rectangular garden is $x$ m by $(x+6)$ m. A path of uniform width 1 m is built around it; total area is $120\\text{ m}^2$.",
    parts: [
      {
        label: "a",
        prompt: "Form an expression for the external dimensions.",
        marks: 1,
      },
      { label: "b", prompt: "Construct a quadratic equation.", marks: 1 },
      { label: "c", prompt: "Find the original garden dimensions.", marks: 2 },
      { label: "d", prompt: "Calculate the area of the path.", marks: 1 },
    ],
    steps: [
      qst("External dimensions $(x+2)\\times(x+8)$.", "", "A", 1, "a"),
      qst("$(x+2)(x+8)=120 \\Rightarrow x^2+10x-104=0$.", "", "M", 1, "b"),
      qst("Solve.", rootsAnswer(R(fr(1), fr(10), fr(-104))), "M", 1, "c"),
      qst(
        "Positive root $x=\\frac{-10+\\sqrt{516}}{2}\\approx7.36$.",
        "garden $\\approx7.36\\times13.36$ m",
        "A",
        1,
        "c",
      ),
      qst(
        "Path area $=120-7.36\\times13.36$.",
        "$\\approx21.7\\text{ m}^2$",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "garden $\\approx7.36\\times13.36$ m; path $\\approx21.7\\text{ m}^2$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      labeledRectFigure({
        width: "$x$",
        length: "$(22-x)$",
        caption: "Perimeter $44$ cm gives $x+(22-x)=22$; area $x(22-x)=120$.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(x+1)$",
        caption: "Consecutive integers $x$ and $x+1$ with product $156$.",
      }),
      valuesTable(
        "20000(1+r)^2",
        [-0.5, -0.2, 0, 0.1, 0.2],
        [5000, 12800, 20000, 24200, 28800],
        {
          title: "Value of the investment after one year at rate $r$",
          caption:
            "Squaring for two years gives $20000(1+r)^2=24200$, so $(1+r)^2=1.21$.",
          xsLabel: "r",
        },
      ),
      valuesTable("\\frac{240}{x}", [30, 40, 50, 60], [8, 6, 4.8, 4], {
        title: "Journey time at different speeds",
        caption:
          "Increasing the speed from $x$ to $x+20$ must save exactly $2$ hours.",
        xsLabel: "speed x (km/h)",
      }),
      pathFig({
        innerW: "$x$",
        innerL: "$(x+6)$",
        outerW: "$(x+2)$",
        outerL: "$(x+8)$",
        caption:
          "A path of width $1$ m around the garden gives external area $(x+2)(x+8)=120$.",
      }),
    ][i],
  ),
);

/* ---------- Set 13: examination-style ---------- */
const set13: Question[] = [
  mq({
    id: "bank-u5-ex2-q01",
    difficulty: "core",
    stem: "A rectangular enclosure has perimeter 48 m and its length is 4 m greater than its width.",
    parts: [
      { label: "a", prompt: "Express length in terms of width $x$.", marks: 1 },
      {
        label: "b",
        prompt: "Construct a quadratic expression for the area.",
        marks: 2,
      },
      { label: "c", prompt: "Determine its dimensions.", marks: 2 },
      { label: "d", prompt: "Calculate its area.", marks: 1 },
    ],
    steps: [
      qst(
        "$\\ell=x+4$; perimeter gives $2(2x+4)=48$.",
        "$x=10$, $\\ell=14$",
        "A",
        1,
        "a",
      ),
      qst("$A=x(x+4)$.", "$A(x)=x^2+4x$", "M", 1, "b"),
      qst("With $x=10$: dimensions.", "$10\\times14$ m", "A", 2, "c"),
      qst("$A=140$.", "$140\\text{ m}^2$", "A", 1, "d"),
    ],
    finalAnswer: "$10\\times14$ m; area $140\\text{ m}^2$",
  }),
  mq({
    id: "bank-u5-ex2-q02",
    difficulty: "core",
    stem: "A company sells $x$ products per day at $(120-2x)$ shillings each.",
    parts: [
      { label: "a", prompt: "Construct a revenue function.", marks: 2 },
      { label: "b", prompt: "Express it in vertex form.", marks: 2 },
      { label: "c", prompt: "Find products maximising revenue.", marks: 1 },
      { label: "d", prompt: "Calculate the maximum revenue.", marks: 2 },
    ],
    steps: [
      qst("$R(x)=x(120-2x)$.", "", "A", 1, "a"),
      qst("Expand.", "$R(x)=-2x^2+120x$", "A", 1, "a"),
      qst("Complete the square: $R(x)=-2(x-30)^2+1800$.", "", "M", 2, "b"),
      qst("Read vertex.", "$x=30$ products", "A", 1, "c"),
      qst("Read $k$.", "$1800$ shillings", "A", 1, "d"),
      qst("Check: $R(30)=-1800+3600$.", "confirmed $1800$", "A", 1, "d"),
    ],
    finalAnswer: "$R(x)=-2(x-30)^2+1800$; max 1800 at $x=30$",
  }),
  mq({
    id: "bank-u5-ex2-q03",
    difficulty: "core",
    stem: "A ball is launched vertically upwards from a platform 10 m above ground at 25 m/s.",
    parts: [
      {
        label: "a",
        prompt: "Construct a quadratic function for its height.",
        marks: 2,
      },
      { label: "b", prompt: "Express it in vertex form.", marks: 2 },
      { label: "c", prompt: "Determine its maximum height.", marks: 2 },
      { label: "d", prompt: "Find when it hits the ground.", marks: 2 },
    ],
    steps: [
      qst("$h(t)=10+25t-5t^2$.", "", "A", 2, "a"),
      qst("Complete the square: $h(t)=-5(t-2.5)^2+41.25$.", "", "M", 2, "b"),
      qst("Read $k$.", "$41.25$ m", "A", 1, "c"),
      qst("Check: $10+62.5-31.25=41.25$ ✓.", "confirmed", "A", 1, "c"),
      qst(
        "Set $h(t)=0$: $t^2-5t-2=0$.",
        rootsAnswer(R(fr(1), fr(-5), fr(-2))),
        "M",
        1,
        "d",
      ),
      qst(
        "Positive root $t=\\frac{5+\\sqrt{33}}{2}\\approx5.37$.",
        "$t\\approx5.37$ s",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "$h(t)=-5(t-2.5)^2+41.25$; max $41.25$ m; hits ground at $t=\\frac{5+\\sqrt{33}}{2}\\approx5.37$ s",
  }),
  mq({
    id: "bank-u5-ex2-q04",
    difficulty: "challenge",
    stem: "A farmer has 60 m of fencing for a rectangular enclosure against a wall; only three sides need fencing.",
    parts: [
      {
        label: "a",
        prompt: "Express the length in terms of width $x$.",
        marks: 1,
      },
      { label: "b", prompt: "Construct the area function.", marks: 2 },
      { label: "c", prompt: "Express it in vertex form.", marks: 2 },
      { label: "d", prompt: "Find dimensions maximising area.", marks: 2 },
      { label: "e", prompt: "Calculate the maximum area.", marks: 1 },
    ],
    steps: [
      qst("Three sides fenced: $2x+\\ell=60$.", "$\\ell=60-2x$", "A", 1, "a"),
      qst("$A=x(60-2x)$.", "$A(x)=-2x^2+60x$", "A", 2, "b"),
      qst("Complete the square: $A(x)=-2(x-15)^2+450$.", "", "M", 2, "c"),
      qst("Read vertex.", "$x=15$, $\\ell=30$", "A", 2, "d"),
      qst("Read $k$.", "$450\\text{ m}^2$", "A", 1, "e"),
    ],
    finalAnswer:
      "$A(x)=-2(x-15)^2+450$; max $450\\text{ m}^2$ at $15\\times30$ m",
  }),
  mq({
    id: "bank-u5-ex2-q05",
    difficulty: "core",
    stem: "The product of two consecutive positive integers is 210.",
    parts: [
      { label: "a", prompt: "Define the integers in terms of $x$.", marks: 1 },
      { label: "b", prompt: "Form a quadratic equation.", marks: 2 },
      { label: "c", prompt: "Solve by factorisation.", marks: 3 },
      { label: "d", prompt: "State the two integers.", marks: 2 },
    ],
    steps: [
      qst("$x$ and $x+1$.", "", "A", 1, "a"),
      qst("$x(x+1)=210 \\Rightarrow x^2+x-210=0$.", "", "A", 2, "b"),
      qst(
        "Factorise: need $p,q$ with $pq=-210$, $p+q=1$ → $15,-14$.",
        "$(x+15)(x-14)=0$",
        "M",
        1,
        "c",
      ),
      qst("Roots.", "$x=14$ or $x=-15$", "A", 1, "c"),
      qst("Reject negative.", "$x=14$", "A", 1, "c"),
      qst("Integers.", "$14$ and $15$", "A", 2, "d"),
    ],
    finalAnswer: "integers $14$ and $15$",
  }),
  mq({
    id: "bank-u5-ex2-q06",
    difficulty: "challenge",
    stem: "A company sells a product at Ksh $(150-3x)$, where $x$ is products sold in hundreds; total production cost is $C(x)=20x+100$ thousand shillings.",
    parts: [
      { label: "a", prompt: "Form the revenue function.", marks: 2 },
      { label: "b", prompt: "Construct the profit function.", marks: 2 },
      { label: "c", prompt: "Express profit in vertex form.", marks: 2 },
      {
        label: "d",
        prompt: "Find the production level maximising profit.",
        marks: 2,
      },
      { label: "e", prompt: "Calculate the maximum profit.", marks: 2 },
    ],
    steps: [
      qst(
        "Revenue $=$ price $\\times$ quantity (in consistent units).",
        "$R(x)=(150-3x)x=150x-3x^2$",
        "A",
        2,
        "a",
      ),
      qst("$P=R-C$.", "$P(x)=-3x^2+130x-100$", "A", 2, "b"),
      qst(
        "Complete the square: $P(x)=-3(x-\\frac{65}{3})^2+\\frac{4225}{3}-100$.",
        "$P(x)=-3\\left(x-\\frac{65}{3}\\right)^2+\\frac{3925}{3}$",
        "M",
        2,
        "c",
      ),
      qst(
        "Read vertex $x$.",
        "$x=\\frac{65}{3}\\approx21.67$ (hundreds)",
        "A",
        1,
        "d",
      ),
      qst(
        "Read $k$.",
        "$P_{\\max}=\\frac{3925}{3}\\approx1308.3$ thousand shillings",
        "A",
        1,
        "d",
      ),
      qst("State.", "max profit $\\approx$ Ksh 1,308,333", "A", 1, "e"),
    ],
    finalAnswer:
      "$P(x)=-3\\left(x-\\frac{65}{3}\\right)^2+\\frac{3925}{3}$; max $\\approx1308.3$ thousand at $x\\approx21.67$ hundred",
  }),
  mq({
    id: "bank-u5-ex2-q07",
    difficulty: "challenge",
    stem: "An open box is made from a 32 cm by 24 cm sheet by removing squares of side $x$ from each corner and folding up.",
    parts: [
      { label: "a", prompt: "Express the box dimensions.", marks: 2 },
      { label: "b", prompt: "Form the volume function.", marks: 2 },
      { label: "c", prompt: "Expand the function.", marks: 2 },
      {
        label: "d",
        prompt: "State the physically possible values of $x$.",
        marks: 2,
      },
      { label: "e", prompt: "Find the volume when $x=3$.", marks: 2 },
    ],
    steps: [
      qst("Length $32-2x$, width $24-2x$, height $x$.", "", "A", 2, "a"),
      qst("Volume = product.", "$V(x)=(32-2x)(24-2x)x$", "A", 2, "b"),
      qst(
        "Expand: $(768-112x+4x^2)x$.",
        "$V(x)=4x^3-112x^2+768x$",
        "M",
        2,
        "c",
      ),
      qst("All dimensions positive.", "$0<x<12$", "A", 2, "d"),
      qst("$V(3)=26\\times18\\times3$.", "$1404\\text{ cm}^3$", "A", 2, "e"),
    ],
    finalAnswer:
      "$V(x)=4x^3-112x^2+768x$; domain $0<x<12$; $V(3)=1404\\text{ cm}^3$",
  }),
  mq({
    id: "bank-u5-ex2-q08",
    difficulty: "challenge",
    stem: "A rectangular garden has area $180\\text{ m}^2$ and its length is 3 m greater than its width. A path of width 1 m is then built around it.",
    parts: [
      { label: "a", prompt: "Define width and length.", marks: 1 },
      { label: "b", prompt: "Form a quadratic equation.", marks: 2 },
      { label: "c", prompt: "Solve for the dimensions.", marks: 3 },
      { label: "d", prompt: "Find the new external dimensions.", marks: 2 },
      {
        label: "e",
        prompt: "Calculate the total area including the path.",
        marks: 2,
      },
      {
        label: "f",
        prompt: "Determine the area occupied by the path.",
        marks: 2,
      },
    ],
    steps: [
      qst("Width $x$, length $x+3$.", "", "A", 1, "a"),
      qst("$x(x+3)=180 \\Rightarrow x^2+3x-180=0$.", "", "M", 2, "b"),
      qst("Solve: $(x+15)(x-12)=0$.", "$x=12$ (reject $-15$)", "M", 1, "c"),
      qst("Dimensions.", "$12\\times15$ m", "A", 2, "c"),
      qst(
        "Add 1 m path each side: $(12+2)\\times(15+2)$.",
        "$14\\times17$ m",
        "A",
        2,
        "d",
      ),
      qst("Total area.", "$14\\times17=238\\text{ m}^2$", "A", 2, "e"),
      qst("Path area $=238-180$.", "$58\\text{ m}^2$", "A", 2, "f"),
    ],
    finalAnswer:
      "$12\\times15$ m garden; external $14\\times17$ m; total $238\\text{ m}^2$; path $58\\text{ m}^2$",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      labeledRectFigure({
        width: "$x$",
        length: "$(x+4)$",
        caption:
          "Perimeter $48$ m: $2(x+x+4)=48$ gives $x=10$, so dimensions $10\\times14$ m.",
      }),
      quadGraph(-2, 120, 0, {
        x: [-5, 65],
        y: [-2000, 2000],
        points: [{ at: [30, 1800], label: "$(30,1800)$" }],
        caption: "$R(x)=-2x^2+120x=-2(x-30)^2+1800$ is maximised at $x=30$.",
      }),
      quadGraph(-5, 25, 10, {
        x: [-1, 7],
        y: [-10, 50],
        points: [
          { at: [0, 10], label: "$(0,10)$" },
          { at: [2.5, 41.25], label: "$(2.5,41.25)$" },
          ...quadIntercepts([(5 - Math.sqrt(33)) / 2, (5 + Math.sqrt(33)) / 2]),
        ],
        caption:
          "$h(t)=-5t^2+25t+10$ peaks at $(2.5,41.25)$ and reaches the ground at $t=\\frac{5+\\sqrt{33}}{2}$.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(60-2x)$",
        caption:
          "Only three sides are fenced (one side is a wall): $2x+\\ell=60$.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(x+1)$",
        caption: "Consecutive integers $x$ and $x+1$ with product $210$.",
      }),
      quadGraph(-3, 130, -100, {
        x: [-2, 47],
        y: [-500, 1500],
        points: [
          {
            at: [65 / 3, 3925 / 3],
            label: "$\\left(\\frac{65}{3},\\frac{3925}{3}\\right)$",
          },
        ],
        caption:
          "$P(x)=-3x^2+130x-100$ is maximised at $x=\\frac{65}{3}$ hundred units.",
      }),
      boxFig({
        sheetL: "$32$",
        sheetW: "$24$",
        cut: "$x$",
        innerL: "$(32-2x)$",
        innerW: "$(24-2x)$",
        caption:
          "Squares of side $x$ cut from the corners give $V=(32-2x)(24-2x)x$.",
      }),
      pathFig({
        innerW: "$x$",
        innerL: "$(x+3)$",
        outerW: "$(x+2)$",
        outerL: "$(x+5)$",
        caption:
          "A path of width $1$ m around the garden gives external area $(x+2)(x+5)$.",
      }),
    ][i],
  ),
);

/* ---------- Set 14: modelling with unknown parameters ---------- */
const set14: Question[] = [
  mq({
    id: "bank-u5-par-q01",
    difficulty: "core",
    stem: "A rectangle has dimensions $(x+a)$ and $(x+b)$. Its area is $x^2+9x+20$. Determine $a$ and $b$.",
    parts: [{ label: "a", prompt: "Compare coefficients.", marks: 3 }],
    steps: [
      qst("Expand: $(x+a)(x+b)=x^2+(a+b)x+ab$.", "", "M", 1),
      qst("Match: $a+b=9$, $ab=20$.", "", "M", 1),
      qst("Solve: roots of $t^2-9t+20=0$.", "$a,b=4,5$", "A", 1),
    ],
    finalAnswer: "$a=4,\\ b=5$ (or vice versa)",
  }),
  mq({
    id: "bank-u5-par-q02",
    difficulty: "core",
    stem: "A profit function $P(x)=ax^2+bx+c$ has roots 2 and 8 and a maximum value of 18. Determine $a,b,c$.",
    parts: [
      { label: "a", prompt: "Find $a$ from the maximum.", marks: 2 },
      { label: "b", prompt: "Find $b,c$.", marks: 3 },
    ],
    steps: [
      qst(
        "$P(x)=a(x-2)(x-8)$; vertex at $x=5$: $a(3)(-3)=-9a=18$.",
        "a=-2",
        "M",
        1,
        "a",
      ),
      qst("State.", "$a=-2$", "A", 1, "a"),
      qst("Expand $-2(x-2)(x-8)=-2x^2+20x-32$.", "b=20,\\ c=-32", "M", 2, "b"),
      qst("State.", "$b=20,\\ c=-32$", "A", 1, "b"),
    ],
    finalAnswer: "$P(x)=-2x^2+20x-32$",
  }),
  mq({
    id: "bank-u5-par-q03",
    difficulty: "challenge",
    stem: "A projectile's height is $h(t)=at^2+bt+c$. It starts at 5 m, reaches a maximum of 45 m after 2 s, and returns to 5 m after 4 s. Determine $a,b,c$.",
    parts: [{ label: "a", prompt: "Use the three conditions.", marks: 3 }],
    steps: [
      qst(
        "$h(0)=5 \\Rightarrow c=5$; $h(4)=5 \\Rightarrow 16a+4b=0 \\Rightarrow b=-4a$; vertex $t=2$: $-\\frac{b}{2a}=2 \\Rightarrow b=-4a$ (consistent).",
        "",
        "M",
        1,
      ),
      qst(
        "$h(2)=4a+2b+5=45 \\Rightarrow 4a+2b=40$; with $b=-4a$: $-4a=40$.",
        "$a=-10,\\ b=40$",
        "M",
        1,
      ),
      qst("State.", "$a=-10,\\ b=40,\\ c=5$", "A", 1),
    ],
    finalAnswer: "$h(t)=-10t^2+40t+5$",
  }),
  mq({
    id: "bank-u5-par-q04",
    difficulty: "challenge",
    stem: "A company has revenue $R(x)=ax-bx^2$. Its maximum revenue is 800 when 20 units are sold. Determine $a$ and $b$.",
    parts: [{ label: "a", prompt: "Use vertex conditions.", marks: 3 }],
    steps: [
      qst("Vertex at $x=\\frac{a}{2b}=20 \\Rightarrow a=40b$.", "", "M", 1),
      qst(
        "$R(20)=20a-400b=800$; substitute $a=40b$: $800b-400b=800$.",
        "$b=2,\\ a=80$",
        "M",
        1,
      ),
      qst("State.", "$R(x)=80x-2x^2$", "A", 1),
    ],
    finalAnswer: "$a=80,\\ b=2$; $R(x)=80x-2x^2$",
  }),
  mq({
    id: "bank-u5-par-q05",
    difficulty: "challenge",
    stem: "A rectangular field has fixed perimeter $P$ metres. Derive a general expression for its maximum possible area in terms of $P$.",
    parts: [{ label: "a", prompt: "Derive the expression.", marks: 3 }],
    steps: [
      qst(
        "Width $x$, length $\\frac{P}{2}-x$; area $A=x\\left(\\frac{P}{2}-x\\right)$.",
        "",
        "M",
        1,
      ),
      qst("$A(x)=-x^2+\\frac{P}{2}x$; vertex at $x=\\frac{P}{4}$.", "", "M", 1),
      qst("Maximum value.", "$A_{\\max}=\\frac{P^2}{16}$", "A", 1),
    ],
    finalAnswer: "$A_{\\max}=\\frac{P^2}{16}$ (square of side $\\frac{P}{4}$)",
  }),
  mq({
    id: "bank-u5-par-q06",
    difficulty: "challenge",
    stem: "A rectangle has area $96\\text{ cm}^2$ and its length is $k$ cm greater than its width. Express the dimensions in terms of $k$.",
    parts: [{ label: "a", prompt: "Solve for width and length.", marks: 3 }],
    steps: [
      qst("$x(x+k)=96 \\Rightarrow x^2+kx-96=0$.", "", "M", 1),
      qst("Quadratic formula.", "$x=\\frac{-k+\\sqrt{k^2+384}}{2}$", "M", 1),
      qst(
        "Dimensions (positive root).",
        "width $=\\frac{-k+\\sqrt{k^2+384}}{2}$, length $=\\frac{k+\\sqrt{k^2+384}}{2}$",
        "A",
        1,
      ),
    ],
    finalAnswer:
      "width $\\frac{\\sqrt{k^2+384}-k}{2}$, length $\\frac{\\sqrt{k^2+384}+k}{2}$",
  }),
  mq({
    id: "bank-u5-par-q07",
    difficulty: "challenge",
    stem: "A profit model is zero at 5 and 15 units sold, with maximum profit Ksh 200,000 (profit in thousands of shillings). Determine its equation.",
    parts: [{ label: "a", prompt: "Find the equation.", marks: 3 }],
    steps: [
      qst(
        "$P(x)=a(x-5)(x-15)$; vertex at $x=10$: $a(5)(-5)=-25a=200$.",
        "a=-8",
        "M",
        1,
      ),
      qst("State vertex form.", "$P(x)=-8(x-5)(x-15)$", "A", 1),
      qst("Expand.", "$P(x)=-8x^2+160x-600$ (thousand shillings)", "A", 1),
    ],
    finalAnswer: "$P(x)=-8(x-5)(x-15)=-8x^2+160x-600$ thousand shillings",
  }),
  mq({
    id: "bank-u5-par-q08",
    difficulty: "challenge",
    stem: "A rectangular enclosure has area $200\\text{ m}^2$ and its length is twice its width less 5 metres. Determine its dimensions.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      qst(
        "Width $x$, length $2x-5$: $x(2x-5)=200 \\Rightarrow 2x^2-5x-200=0$.",
        "",
        "M",
        1,
      ),
      qst("Solve.", rootsAnswer(R(fr(2), fr(-5), fr(-200))), "M", 1),
      qst(
        "Positive root $x=\\frac{5+\\sqrt{1625}}{4}=\\frac{5+5\\sqrt{65}}{4}\\approx11.4$.",
        "width $\\approx11.4$ m, length $\\approx17.8$ m",
        "A",
        1,
      ),
    ],
    finalAnswer:
      "width $\\frac{5+5\\sqrt{65}}{4}\\approx11.4$ m, length $\\approx17.8$ m",
  }),
  mq({
    id: "bank-u5-par-q09",
    difficulty: "core",
    stem: "The product of two positive numbers is 144 and their sum is 25. Find the numbers.",
    parts: [{ label: "a", prompt: "Form and solve.", marks: 3 }],
    steps: [
      qst(
        "Numbers $x$ and $25-x$: $x(25-x)=144 \\Rightarrow x^2-25x+144=0$.",
        "",
        "M",
        1,
      ),
      qst("Factorise: $(x-9)(x-16)=0$.", "$x=9$ or $16$", "M", 1),
      qst("Interpret.", "the numbers are $9$ and $16$", "A", 1),
    ],
    finalAnswer: "$9$ and $16$",
  }),
  mq({
    id: "bank-u5-par-q10",
    difficulty: "challenge",
    stem: "A ball is projected vertically upwards from a building; $h(t)=at^2+bt+c$. It starts at 20 m, reaches a maximum of 65 m after 3 s, and hits the ground later. Determine its height function and ground time.",
    parts: [
      { label: "a", prompt: "Find $a,b,c$.", marks: 2 },
      { label: "b", prompt: "Find the ground time.", marks: 2 },
    ],
    steps: [
      qst(
        "$h(0)=20 \\Rightarrow c=20$; vertex $t=3$: $b=-6a$; $h(3)=9a+3b+20=65 \\Rightarrow 3a+b=15$.",
        "$a=-5,\\ b=30$",
        "M",
        1,
        "a",
      ),
      qst("State function.", "$h(t)=-5t^2+30t+20$", "A", 1, "a"),
      qst(
        "Set $h(t)=0$: $t^2-6t-4=0$.",
        rootsAnswer(R(fr(1), fr(-6), fr(-4))),
        "M",
        1,
        "b",
      ),
      qst(
        "Positive root $t=3+\\sqrt{13}\\approx6.6$.",
        "$t=3+\\sqrt{13}$ s",
        "A",
        1,
        "b",
      ),
    ],
    finalAnswer:
      "$h(t)=-5t^2+30t+20$; hits ground at $t=3+\\sqrt{13}\\approx6.6$ s",
  }),
].map((q, i) =>
  withFigure(
    q,
    [
      labeledRectFigure({
        width: "$(x+a)$",
        length: "$(x+b)$",
        caption: "$(x+a)(x+b)=x^2+9x+20$; match coefficients.",
      }),
      quadGraph(-2, 20, -32, {
        x: [-2, 12],
        y: [-50, 30],
        points: [...quadIntercepts([2, 8]), { at: [5, 18], label: "$(5,18)$" }],
        caption:
          "$P(x)=-2x^2+20x-32$ has roots $2,8$ and maximum $18$ at $x=5$.",
      }),
      quadGraph(-10, 40, 5, {
        x: [-1, 5],
        y: [-10, 50],
        points: [
          { at: [0, 5], label: "$(0,5)$" },
          { at: [2, 45], label: "$(2,45)$" },
          { at: [4, 5], label: "$(4,5)$" },
        ],
        caption:
          "$h(t)=-10t^2+40t+5$ passes through $(0,5)$, peaks at $(2,45)$ and returns to $5$ at $t=4$.",
      }),
      quadGraph(-2, 80, 0, {
        x: [-2, 42],
        y: [-200, 900],
        points: [{ at: [20, 800], label: "$(20,800)$" }],
        caption: "$R(x)=-2x^2+80x$ has maximum revenue $800$ at $x=20$ units.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$\\frac{P}{2}-x$",
        caption:
          "Fixed perimeter $P$: $\\ell=\\frac{P}{2}-x$ and $A=x\\left(\\frac{P}{2}-x\\right)$.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(x+k)$",
        caption:
          "Area $96\\text{ cm}^2$ with length $k$ cm greater than width.",
      }),
      quadGraph(-8, 160, -600, {
        x: [-2, 22],
        y: [-800, 300],
        points: [
          ...quadIntercepts([5, 15]),
          { at: [10, 200], label: "$(10,200)$" },
        ],
        caption:
          "$P(x)=-8x^2+160x-600$ (thousand shillings) peaks at $(10,200)$.",
      }),
      labeledRectFigure({
        width: "$x$",
        length: "$(2x-5)$",
        caption:
          "Area $200\\text{ m}^2$ with length twice the width less $5$ m.",
      }),
      valuesTable("x(25-x)", [8, 9, 16, 17], [136, 144, 144, 136], {
        title: "Product of two numbers with sum 25",
        caption:
          "For numbers $x$ and $25-x$, the product is maximised when the numbers are equal.",
      }),
      quadGraph(-5, 30, 20, {
        x: [-1, 8],
        y: [-10, 70],
        points: [
          { at: [0, 20], label: "$(0,20)$" },
          { at: [3, 65], label: "$(3,65)$" },
          { at: [3 + Math.sqrt(13), 0] },
        ],
        caption:
          "$h(t)=-5t^2+30t+20$ peaks at $(3,65)$ and hits the ground at $t=3+\\sqrt{13}$.",
      }),
    ][i],
  ),
);

/* ---------- Figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u5-fq-q01",
      difficulty: "core",
      stem: "The diagram shows a rectangular garden $x$ m by $(x+5)$ m with a path of uniform width 1 m around it; the total area including the path is $66\\text{ m}^2$. Find the garden's dimensions and the area of the path.",
      parts: [
        { label: "a", prompt: "Form an equation for $x$.", marks: 2 },
        { label: "b", prompt: "Solve for $x$.", marks: 2 },
        { label: "c", prompt: "Find the path area.", marks: 1 },
      ],
      steps: [
        qst(
          "External dimensions $(x+2)\\times(x+7)$.",
          "$(x+2)(x+7)=66 \\Rightarrow x^2+9x-56=0$",
          "M",
          1,
          "a",
        ),
        qst("Factorise: $(x+14)(x-4)=0$.", "$x=4$ (reject $-14$)", "M", 1, "b"),
        qst("Dimensions.", "$4\\times9$ m", "A", 1, "b"),
        qst("Path area $=66-4\\times9$.", "$30\\text{ m}^2$", "A", 1, "c"),
      ],
      finalAnswer: "garden $4\\times9$ m; path $30\\text{ m}^2$",
    }),
    pathFig({
      innerW: "$x$",
      innerL: "$(x+5)$",
      outerW: "$(x+2)$",
      outerL: "$(x+7)$",
      caption:
        "The path of width $1$ m gives external dimensions $(x+2)$ m by $(x+7)$ m.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u5-fq-q02",
      difficulty: "core",
      stem: "The diagram shows a rectangular pen with one side against a wall, so only three sides need fencing. Exactly $80$ m of fencing is available. Find the dimensions that maximise the enclosed area and the maximum area.",
      parts: [
        {
          label: "a",
          prompt: "Express the length in terms of width $x$.",
          marks: 1,
        },
        { label: "b", prompt: "Form the area function.", marks: 1 },
        {
          label: "c",
          prompt: "Find the maximum area and dimensions.",
          marks: 2,
        },
      ],
      steps: [
        qst("Three sides fenced: $2x+\\ell=80$.", "$\\ell=80-2x$", "A", 1, "a"),
        qst("Area.", "$A(x)=x(80-2x)=-2x^2+80x$", "A", 1, "b"),
        qst(
          "Vertex at $x=\\frac{80}{4}=20$.",
          "$20\\times40$ m;\\ $A_{\\max}=800\\text{ m}^2$",
          "A",
          2,
          "c",
        ),
      ],
      finalAnswer: "$20\\times40$ m; maximum area $800\\text{ m}^2$",
    }),
    labeledRectFigure({
      width: "$x$",
      length: "$(80-2x)$",
      caption:
        "One side is a wall: $2x+\\ell=80$ gives $\\ell=80-2x$ and $A=x(80-2x)$.",
    }),
  ),
];

const questions: Question[] = [...set12, ...set13, ...set14, ...figQuestions];

export const lesson54: Lesson = {
  id: "bank-u5-exam-models",
  code: "5-4",
  title: "Multi-Stage Modelling and Examination Practice",
  goal: "I CAN solve multi-stage word problems, examination-style modelling questions and problems with unknown parameters.",
  standards: ["HSA-CED.A.1", "HSA-REI.B.4", "HSG-MG.A.3"],
  vocabulary: [
    {
      term: "Parameter",
      definition:
        "An unknown constant in a model determined from given conditions (e.g. $a,b,c$ in $ax^2+bx+c$).",
    },
    {
      term: "Multi-stage problem",
      definition:
        "A problem requiring several linked steps: form a model, solve, then use the result in a further calculation.",
    },
  ],
  concepts: [
    {
      id: "bank-u5-exam-models",
      title: "Exam-style modelling",
      skill:
        "Chain modelling steps, manage units, reject extraneous solutions, and determine parameters from vertex, root or point conditions.",
      lesson: {
        sections: [
          {
            heading: "Multi-stage problems",
            body: "Solve the first equation, then feed the answer into the next part (dimensions → path area; roots → factorised form).",
          },
          {
            heading: "Parameters",
            body: "Each condition gives one equation: a point gives $f(x_0)=y_0$, a vertex gives $h,k$, roots give factors; solve simultaneously.",
          },
          {
            heading: "Units",
            body: "Track units through the model (hundreds of items, thousands of shillings) and convert back for the final answer.",
          },
        ],
        keyFormulas: [
          {
            name: "Parameter determination",
            statement:
              "Vertex $(h,k)$ and point $(x_1,y_1)$: $a=\\frac{y_1-k}{(x_1-h)^2}$.",
          },
          {
            name: "Growth model",
            statement: "$P(1+r)^n=P_n$ gives a quadratic (or higher) in $r$.",
          },
        ],
        workedExample: {
          problem:
            "Profit is zero at 5 and 15 units with max 200 (thousand). Find $P(x)$.",
          solution:
            "$P(x)=a(x-5)(x-15)$; max at $x=10$: $-25a=200 \\Rightarrow a=-8$.",
          figure: quadGraph(-8, 160, -600, {
            x: [0, 20],
            y: [-100, 300],
            points: [
              ...quadIntercepts([5, 15]),
              { at: [10, 200], label: "$(10,200)$" },
            ],
            caption:
              "$P(x)=-8(x-5)(x-15)$ is maximised at $(10,200)$ thousand shillings.",
          }),
        },
      },
      questions,
    },
  ],
};

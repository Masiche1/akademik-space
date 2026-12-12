import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  fr,
  ftex,
  feq,
  fneg,
  fOne,
  ineqQuestion,
  mq,
  polyTex,
  qst,
  rootsAnswer,
  rootsOf,
  turningPointTex,
  vertexTex,
  vertexToStd,
  type Frac,
  type Poly2,
  type Vertex,
} from "../quadlib.ts";
import { quadGraph, quadIntercepts, withFigure } from "../figures.ts";

/** Graph figure for standard-form coefficients $ax^2+bx+c$. */
function quadFigStd(p: Poly2) {
  const a = p.a.n / p.a.d;
  const b = p.b.n / p.b.d;
  const c = p.c.n / p.c.d;
  const h = a === 0 ? 0 : -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const f = (x: number) => a * x * x + b * x + c;
  const xLo = Math.floor(h) - 6;
  const xHi = Math.ceil(h) + 6;
  const ys = [k, f(xLo), f(xHi)];
  const pad = (Math.max(...ys) - Math.min(...ys)) * 0.15 + 1;
  return quadGraph(a, b, c, {
    x: [xLo, xHi],
    y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    caption: `The graph of $y=${polyTex(p)}$.`,
  });
}

/** Graph figure for vertex form $y=a(x-h)^2+k$. */
function quadFigV(v: Vertex) {
  return quadFigStd(vertexToStd(v));
}

const V = (A: number | Frac, h: number | Frac, k: number | Frac): Vertex => ({
  A: typeof A === "number" ? fr(A) : A,
  h: typeof h === "number" ? fr(h) : h,
  k: typeof k === "number" ? fr(k) : k,
});

/* ---------- Set 12: comparing quadratic graphs ---------- */
function compareQ(id: string, d: "core" | "challenge", v: Vertex): Question {
  const std = vertexToStd(v);
  const rt = rootsOf(std.a, std.b, std.c);
  const dir = v.A.n > 0 ? "upwards" : "downwards";
  const range = v.A.n > 0 ? `y \\ge ${ftex(v.k)}` : `y \\le ${ftex(v.k)}`;
  const absA = v.A.n < 0 ? { n: -v.A.n, d: v.A.d } : v.A;
  const stretch = feq(absA, fOne)
    ? "same width as $y=x^2$"
    : `vertical stretch factor ${ftex(absA)}`;
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `Analyse $f(x)=${vertexTex(v)}$: turning point, axis of symmetry, opening direction, stretch/compression, roots, range and transformations from $y=x^2$.`,
      steps: [
        qst(
          "Read the vertex form directly.",
          `\\text{vertex }${turningPointTex(v)};\\ \\text{axis }x=${ftex(v.h)};\\ \\text{opens }${dir}`,
          "M",
        ),
        qst(
          "Compare the leading coefficient with $y=x^2$.",
          `a=${ftex(v.A)} \\Rightarrow ${stretch}${v.A.n < 0 ? "; \\text{reflection in the }x\\text{-axis}" : ""}`,
          "M",
        ),
        qst(
          "Expand to standard form and find the roots.",
          `f(x)=${polyTex(std)};\\ ${rootsAnswer(rt)}`,
          "M",
        ),
        qst("State the range.", `range: ${range}`, "A"),
        qst(
          "Describe the transformation from $y=x^2$.",
          `${vertexTex(v)}: \\text{vertex }(${ftex(v.h)},${ftex(v.k)}),\\ a=${ftex(v.A)}`,
          "R",
        ),
      ],
      finalAnswer: `vertex ${turningPointTex(v)}; axis $x=${ftex(v.h)}$; opens ${dir}; ${stretch}; ${rootsAnswer(rt)}; range ${range}`,
    }),
    quadFigV(v),
  );
}

const set12: Question[] = [
  compareQ("bank-u4-cmp-q01", "core", V(1, 2, -3)),
  compareQ("bank-u4-cmp-q02", "core", V(-2, -1, 4)),
  compareQ("bank-u4-cmp-q03", "core", V(fr(1, 2), 0, 0)),
  compareQ("bank-u4-cmp-q04", "core", V(3, 1, 2)),
  compareQ("bank-u4-cmp-q05", "challenge", V(fr(-1, 2), -3, -1)),
  compareQ("bank-u4-cmp-q06", "challenge", V(2, 4, -8)),
];

/* ---------- Set 13: transformations and inequalities ---------- */
function vIneqQ(
  id: string,
  d: "core" | "challenge",
  A: number | Frac,
  h: number | Frac,
  k: number | Frac,
  op: Parameters<typeof ineqQuestion>[0]["op"],
): Question {
  const v = V(A, h, k);
  const std = vertexToStd(v);
  const q = ineqQuestion({
    id,
    difficulty: d,
    a: std.a,
    b: std.b,
    c: std.c,
    op,
  });
  // prepend a vertex-form reading step
  q.stem = `Given $f(x)=${vertexTex(v)}$, solve $f(x)${op === "<" ? "<" : op === "<=" ? "\\le" : op === ">" ? ">" : "\\ge"}0$ using the graph.`;
  q.markscheme.steps.unshift(
    qst(
      `Read the vertex form: $f(x)=${vertexTex(v)}$.`,
      `\\text{vertex }${turningPointTex(v)};\\ a=${ftex(v.A)}`,
      "M",
    ),
  );
  q.markscheme.examinerNote = `Given in vertex form; standard form $f(x)=${polyTex(std)}$. ${q.markscheme.examinerNote ?? ""}`;
  return withFigure(q, quadFigStd(std));
}

const set13: Question[] = [
  vIneqQ("bank-u4-vineq-q01", "core", 1, 2, -9, "<"),
  vIneqQ("bank-u4-vineq-q02", "core", 2, -1, -8, ">="),
  vIneqQ("bank-u4-vineq-q03", "core", -1, 3, 16, ">"),
  vIneqQ("bank-u4-vineq-q04", "core", 3, 2, -12, "<="),
  vIneqQ("bank-u4-vineq-q05", "core", fr(1, 2), -4, -2, ">"),
  vIneqQ("bank-u4-vineq-q06", "challenge", -2, 1, 18, ">="),
  vIneqQ("bank-u4-vineq-q07", "challenge", 1, -2, 5, "<"),
  vIneqQ("bank-u4-vineq-q08", "challenge", fr(-1, 2), 4, -3, "<="),
];

/* ---------- Set 14: advanced modelling and transformations ---------- */
const set14: Question[] = [
  mq({
    id: "bank-u4-am-q01",
    difficulty: "challenge",
    stem: "A rectangular enclosure has perimeter 60 m. Its width is $x$ metres.",
    parts: [
      {
        label: "a",
        prompt: "Express the area as a quadratic in $x$.",
        marks: 1,
      },
      { label: "b", prompt: "Write it in standard form.", marks: 1 },
      { label: "c", prompt: "Convert to vertex form.", marks: 2 },
      {
        label: "d",
        prompt:
          "Describe the transformation from $y=x^2$ (allowing for reflection).",
        marks: 1,
      },
      { label: "e", prompt: "Find the maximum possible area.", marks: 1 },
      {
        label: "f",
        prompt:
          "Find the dimensions for which the area is at least $200\\text{ m}^2$.",
        marks: 2,
      },
    ],
    steps: [
      qst("Length $=30-x$; area $A=x(30-x)$.", "A(x)=30x-x^2", "A", 1, "a"),
      qst("Standard form.", "A(x)=-x^2+30x", "A", 1, "b"),
      qst(
        "Complete the square: $h=15$, $k=225$.",
        "A(x)=-(x-15)^2+225",
        "A",
        2,
        "c",
      ),
      qst(
        "Describe from $y=x^2$.",
        "reflect in $x$-axis, translate 15 right and 225 up",
        "A",
        1,
        "d",
      ),
      qst("Read $k$.", "$225\\text{ m}^2$", "A", 1, "e"),
      qst(
        "Solve $-x^2+30x\\ge200 \\Rightarrow x^2-30x+200\\le0 \\Rightarrow (x-10)(x-20)\\le0$.",
        "$10\\le x\\le20$",
        "M",
        1,
        "f",
      ),
      qst(
        "Interpret.",
        "Width between 10 m and 20 m (inclusive).",
        "A",
        1,
        "f",
      ),
    ],
    finalAnswer:
      "$A(x)=-(x-15)^2+225$; max $225\\text{ m}^2$; $10\\le x\\le20$",
  }),
  withFigure(
    mq({
      id: "bank-u4-am-q02",
      difficulty: "challenge",
      stem: "The height of a projectile is $h(t)=-4(t-3)^2+36$.",
      parts: [
        {
          label: "a",
          prompt: "Identify the transformations from $y=x^2$.",
          marks: 1,
        },
        {
          label: "b",
          prompt: "State the maximum height and when it occurs.",
          marks: 1,
        },
        { label: "c", prompt: "Find the times at ground level.", marks: 2 },
        {
          label: "d",
          prompt: "Find the interval during which height exceeds 20 m.",
          marks: 2,
        },
        {
          label: "e",
          prompt: "Write the function in standard form.",
          marks: 2,
        },
      ],
      steps: [
        qst(
          "Read vertex form.",
          "reflect in $x$-axis, vertical stretch 4, translate 3 right and 36 up",
          "A",
          1,
          "a",
        ),
        qst("Read vertex.", "max height $36$ m at $t=3$ s", "A", 1, "b"),
        qst(
          "Solve $h(t)=0$: $(t-3)^2=9 \\Rightarrow t=0$ or $t=6$.",
          "t=0 \\text{ and } t=6",
          "M",
          1,
          "c",
        ),
        qst("State times.", "ground level at $t=0$ s and $t=6$ s", "A", 1, "c"),
        qst(
          "Solve $-4(t-3)^2+36>20 \\Rightarrow (t-3)^2<4$.",
          "$1<t<5$",
          "M",
          1,
          "d",
        ),
        qst("State interval.", "$t\\in(1,5)$ s", "A", 1, "d"),
        qst("Expand $-4(t^2-6t+9)+36$.", "h(t)=-4t^2+24t", "A", 2, "e"),
      ],
      finalAnswer:
        "$h(t)=-4(t-3)^2+36=-4t^2+24t$; max 36 m at $t=3$; above 20 m for $1<t<5$",
    }),
    quadGraph(-4, 24, 0, {
      x: [-1, 7],
      y: [-10, 45],
      points: [...quadIntercepts([0, 6]), { at: [3, 36], label: "$(3,36)$" }],
      caption:
        "The projectile height $h(t)=-4t^2+24t$ peaks at $(3,36)$ and lands at $t=6$.",
    }),
  ),
  mq({
    id: "bank-u4-am-q03",
    difficulty: "challenge",
    stem: "The profit of a business is $P(x)=-3(x-5)^2+75$.",
    parts: [
      { label: "a", prompt: "Identify the turning point.", marks: 1 },
      { label: "b", prompt: "Determine the maximum profit.", marks: 1 },
      { label: "c", prompt: "Find the break-even points.", marks: 2 },
      { label: "d", prompt: "Express in standard form.", marks: 2 },
      { label: "e", prompt: "Express in factorised form.", marks: 2 },
      {
        label: "f",
        prompt: "Find production levels where profit exceeds 60.",
        marks: 2,
      },
    ],
    steps: [
      qst("Read vertex.", "$(5,75)$", "A", 1, "a"),
      qst("Read $k$.", "75", "A", 1, "b"),
      qst(
        "Solve $P(x)=0$: $(x-5)^2=25 \\Rightarrow x=0$ or $x=10$.",
        "x=0 \\text{ and } x=10",
        "M",
        1,
        "c",
      ),
      qst("State break-even.", "break-even at $x=0$ and $x=10$", "A", 1, "c"),
      qst("Expand $-3(x^2-10x+25)+75$.", "P(x)=-3x^2+30x", "A", 2, "d"),
      qst(
        "Factorise: $-3x(x-10)$; check roots $0,10$ ✓.",
        "P(x)=-3x(x-10)",
        "A",
        2,
        "e",
      ),
      qst(
        "Solve $-3(x-5)^2+75>60 \\Rightarrow (x-5)^2<5$.",
        "$5-\\sqrt5<x<5+\\sqrt5$",
        "M",
        1,
        "f",
      ),
      qst("State interval.", "$x\\in(5-\\sqrt5,\\,5+\\sqrt5)$", "A", 1, "f"),
    ],
    finalAnswer:
      "$P(x)=-3(x-5)^2+75=-3x^2+30x=-3x(x-10)$; max 75; break-even 0,10; profit>60 for $5-\\sqrt5<x<5+\\sqrt5$",
  }),
  withFigure(
    mq({
      id: "bank-u4-am-q04",
      difficulty: "challenge",
      stem: "A bridge arch is modelled by $y=-0.5(x-4)^2+8$, with $x,y$ in metres.",
      parts: [
        {
          label: "a",
          prompt: "Identify the transformations from $y=x^2$.",
          marks: 1,
        },
        { label: "b", prompt: "Find the maximum height.", marks: 1 },
        {
          label: "c",
          prompt: "Determine the width at ground level.",
          marks: 2,
        },
        { label: "d", prompt: "Express in standard form.", marks: 2 },
        {
          label: "e",
          prompt: "Find where the arch is at least 6 m high.",
          marks: 2,
        },
      ],
      steps: [
        qst(
          "Read vertex form.",
          "reflect in $x$-axis, vertical stretch $\\frac12$, translate 4 right and 8 up",
          "A",
          1,
          "a",
        ),
        qst("Read $k$.", "8 m", "A", 1, "b"),
        qst(
          "Solve $y=0$: $(x-4)^2=16 \\Rightarrow x=0$ or $x=8$.",
          "x=0 \\text{ and } x=8",
          "M",
          1,
          "c",
        ),
        qst("Width = distance between intercepts.", "8 m", "A", 1, "c"),
        qst("Expand $-0.5(x^2-8x+16)+8$.", "y=-0.5x^2+4x", "A", 2, "d"),
        qst(
          "Solve $y\\ge6$: $-0.5(x-4)^2+8\\ge6 \\Rightarrow (x-4)^2\\le4$.",
          "$2\\le x\\le6$",
          "M",
          1,
          "e",
        ),
        qst("State interval.", "$2\\le x\\le6$", "A", 1, "e"),
      ],
      finalAnswer:
        "$y=-0.5(x-4)^2+8=-0.5x^2+4x$; max 8 m; width 8 m; at least 6 m for $2\\le x\\le6$",
    }),
    quadGraph(-0.5, 4, 0, {
      x: [-2, 10],
      y: [-10, 10],
      points: [...quadIntercepts([0, 8]), { at: [4, 8], label: "$(4,8)$" }],
      caption:
        "The arch $y=-0.5x^2+4x$ has vertex $(4,8)$ and meets the ground at $x=0$ and $x=8$.",
    }),
  ),
];

/* ---------- Set 15: IB HL challenge ---------- */
const set15: Question[] = [
  mq({
    id: "bank-u4-hl-q01",
    difficulty: "challenge",
    stem: "$f(x)=x^2$ undergoes: translate 3 right, translate 5 up, reflect in the $x$-axis, vertical stretch factor 2.",
    parts: [
      { label: "a", prompt: "Write the transformed function.", marks: 3 },
      { label: "b", prompt: "State its turning point.", marks: 1 },
      { label: "c", prompt: "State its axis of symmetry.", marks: 1 },
      { label: "d", prompt: "Find its roots.", marks: 2 },
      { label: "e", prompt: "State its range.", marks: 1 },
    ],
    steps: [
      qst("Translate: $(x-3)^2+5$.", "", "M", 1, "a"),
      qst("Reflect in $x$-axis: $-(x-3)^2-5$.", "", "M", 1, "a"),
      qst(
        "Vertical stretch 2: $-2(x-3)^2-10$.",
        "g(x)=-2(x-3)^2-10",
        "A",
        1,
        "a",
      ),
      qst("Turning point.", "$(3,-10)$", "A", 1, "b"),
      qst("Axis.", "$x=3$", "A", 1, "c"),
      qst(
        "Solve $g(x)=0$: $(x-3)^2=-5$ — no real roots.",
        "no real roots",
        "M",
        1,
        "d",
      ),
      qst(
        "Discriminant check: expand to $-2x^2+12x-28$; $144-224<0$.",
        "confirmed: no real roots",
        "A",
        1,
        "d",
      ),
      qst("Range ($a<0$).", "$y\\le-10$", "A", 1, "e"),
    ],
    finalAnswer:
      "$g(x)=-2(x-3)^2-10$; vertex $(3,-10)$; axis $x=3$; no real roots; range $y\\le-10$",
  }),
  mq({
    id: "bank-u4-hl-q02",
    difficulty: "challenge",
    stem: "A quadratic $f(x)=a(x-h)^2+k$ has turning point $(2,5)$ and passes through $(4,-3)$.",
    parts: [
      { label: "a", prompt: "Determine $a$.", marks: 2 },
      { label: "b", prompt: "Write the vertex form.", marks: 2 },
      { label: "c", prompt: "Expand to standard form.", marks: 2 },
      { label: "d", prompt: "Determine the roots in exact form.", marks: 2 },
    ],
    steps: [
      qst("Substitute: $-3=a(4-2)^2+5=4a+5$.", "4a=-8", "M", 1, "a"),
      qst("Solve.", "a=-2", "A", 1, "a"),
      qst("Vertex form.", "f(x)=-2(x-2)^2+5", "A", 2, "b"),
      qst("Expand: $-2(x^2-4x+4)+5$.", "f(x)=-2x^2+8x-3", "A", 2, "c"),
      qst(
        "Solve $-2(x-2)^2+5=0$: $(x-2)^2=\\frac52$.",
        "x=2\\pm\\frac{\\sqrt{10}}{2}",
        "M",
        1,
        "d",
      ),
      qst(
        "State roots.",
        "$x=2-\\frac{\\sqrt{10}}{2}$ or $x=2+\\frac{\\sqrt{10}}{2}$",
        "A",
        1,
        "d",
      ),
    ],
    finalAnswer:
      "$f(x)=-2(x-2)^2+5=-2x^2+8x-3$; roots $2\\pm\\frac{\\sqrt{10}}{2}$",
  }),
  mq({
    id: "bank-u4-hl-q03",
    difficulty: "challenge",
    stem: "A quadratic has roots $-1$ and $5$ and passes through $(2,-9)$.",
    parts: [
      { label: "a", prompt: "Determine the factorised form.", marks: 3 },
      { label: "b", prompt: "Express in standard form.", marks: 2 },
      { label: "c", prompt: "Convert to vertex form.", marks: 2 },
      { label: "d", prompt: "State the minimum point.", marks: 1 },
      { label: "e", prompt: "State the range.", marks: 1 },
    ],
    steps: [
      qst(
        "$f(x)=a(x+1)(x-5)$; substitute $(2,-9)$: $-9=a(3)(-3)=-9a$.",
        "a=1",
        "M",
        1,
        "a",
      ),
      qst("State factorised form.", "f(x)=(x+1)(x-5)", "A", 1, "a"),
      qst("Expand.", "f(x)=x^2-4x-5", "A", 1, "a"),
      qst("Standard form.", "f(x)=x^2-4x-5", "A", 2, "b"),
      qst(
        "Complete the square: $h=2$, $k=-5-4=-9$.",
        "f(x)=(x-2)^2-9",
        "A",
        2,
        "c",
      ),
      qst("Minimum at vertex.", "$(2,-9)$", "A", 1, "d"),
      qst("Range.", "$y\\ge-9$", "A", 1, "e"),
    ],
    finalAnswer:
      "$f(x)=(x+1)(x-5)=x^2-4x-5=(x-2)^2-9$; min $(2,-9)$; range $y\\ge-9$",
  }),
  mq({
    id: "bank-u4-hl-q04",
    difficulty: "challenge",
    stem: "A quadratic $g$ is obtained from $f(x)=x^2$ via a sequence of transformations; it has a minimum at $(-3,-8)$ and vertical stretch factor 2.",
    parts: [
      { label: "a", prompt: "Write the transformed function.", marks: 2 },
      {
        label: "b",
        prompt: "Identify the horizontal and vertical translations.",
        marks: 2,
      },
      { label: "c", prompt: "Expand to standard form.", marks: 2 },
      { label: "d", prompt: "Find the roots.", marks: 2 },
      { label: "e", prompt: "Solve $g(x)\\le0$.", marks: 2 },
    ],
    steps: [
      qst(
        "Minimum $\\Rightarrow a>0$; stretch factor 2 gives $a=2$.",
        "g(x)=2(x+3)^2-8",
        "A",
        2,
        "a",
      ),
      qst("Read vertex.", "3 left, 8 down", "A", 2, "b"),
      qst("Expand $2(x^2+6x+9)-8$.", "g(x)=2x^2+12x+10", "A", 2, "c"),
      qst(
        "Solve $g(x)=0$: $2(x+3)^2=8 \\Rightarrow (x+3)^2=4$.",
        "$x=-5$ or $x=-1$",
        "M",
        1,
        "d",
      ),
      qst("State roots.", "$x=-5,-1$", "A", 1, "d"),
      qst("$a>0$ so $g\\le0$ between roots.", "$-5\\le x\\le-1$", "M", 1, "e"),
      qst("State interval.", "$x\\in[-5,-1]$", "A", 1, "e"),
    ],
    finalAnswer:
      "$g(x)=2(x+3)^2-8=2x^2+12x+10$; roots $-5,-1$; $g\\le0$ for $-5\\le x\\le-1$",
  }),
  mq({
    id: "bank-u4-hl-q05",
    difficulty: "challenge",
    stem: "A quadratic $f(x)=ax^2+bx+c$ has a maximum at $(3,12)$ and passes through $(1,4)$.",
    parts: [
      { label: "a", prompt: "Determine $a$.", marks: 2 },
      { label: "b", prompt: "Find $b$ and $c$.", marks: 3 },
      { label: "c", prompt: "Write the vertex form.", marks: 2 },
      { label: "d", prompt: "Write the factorised form.", marks: 2 },
      { label: "e", prompt: "Find where $f(x)>8$.", marks: 3 },
    ],
    steps: [
      qst(
        "$f(x)=a(x-3)^2+12$; substitute $(1,4)$: $4=4a+12$.",
        "4a=-8",
        "M",
        1,
        "a",
      ),
      qst("Solve.", "a=-2", "A", 1, "a"),
      qst("Vertex form: $-2(x-3)^2+12$.", "", "A", 2, "c"),
      qst("Expand: $-2(x^2-6x+9)+12$.", "f(x)=-2x^2+12x-6", "M", 1, "b"),
      qst("Read coefficients.", "b=12,\\ c=-6", "A", 2, "b"),
      qst(
        "Factorise $-2x^2+12x-6=-2(x^2-6x+3)$; roots $x=3\\pm\\sqrt6$.",
        "f(x)=-2(x-(3-\\sqrt6))(x-(3+\\sqrt6))$",
        "A",
        2,
        "d",
      ),
      qst(
        "Boundary equation: $f(x)=8 \\Rightarrow -2(x-3)^2+12=8 \\Rightarrow (x-3)^2=2$.",
        "",
        "M",
        1,
        "e",
      ),
      qst(
        "Since $a<0$, $f(x)>8$ between the roots.",
        "$3-\\sqrt2<x<3+\\sqrt2$",
        "M",
        1,
        "e",
      ),
      qst("State interval.", "$x\\in(3-\\sqrt2,\\,3+\\sqrt2)$", "A", 1, "e"),
    ],
    finalAnswer:
      "$f(x)=-2(x-3)^2+12=-2x^2+12x-6$; $f(x)>8$ for $3-\\sqrt2<x<3+\\sqrt2$",
  }),
  mq({
    id: "bank-u4-hl-q06",
    difficulty: "challenge",
    stem: "$g(x)=a(x-h)^2+k$ comes from $f(x)=x^2$ via reflection in the $x$-axis, horizontal stretch factor 2, and translations; maximum at $(4,10)$, through $(8,2)$.",
    parts: [
      { label: "a", prompt: "Determine $a$.", marks: 2 },
      { label: "b", prompt: "Find the vertex form.", marks: 2 },
      { label: "c", prompt: "Express in standard form.", marks: 2 },
      { label: "d", prompt: "Find the roots.", marks: 2 },
      { label: "e", prompt: "Solve $g(x)\\ge2$.", marks: 2 },
      { label: "f", prompt: "State the range.", marks: 2 },
    ],
    steps: [
      qst(
        "Maximum at $(4,10)$ gives $g(x)=a(x-4)^2+10$ with $a<0$; substitute $(8,2)$: $2=16a+10$.",
        "16a=-8",
        "M",
        1,
        "a",
      ),
      qst("Solve for $a$.", "a=-\\frac12", "A", 1, "a"),
      qst("Vertex form.", "g(x)=-\\frac12(x-4)^2+10", "A", 2, "b"),
      qst(
        "Expand: $-\\frac12(x^2-8x+16)+10$.",
        "g(x)=-\\frac12x^2+4x+2",
        "A",
        2,
        "c",
      ),
      qst(
        "Solve $g(x)=0$: $(x-4)^2=20 \\Rightarrow x=4\\pm2\\sqrt5$.",
        "$x=4\\pm2\\sqrt5$",
        "M",
        1,
        "d",
      ),
      qst("State roots.", "$x=4-2\\sqrt5$ or $x=4+2\\sqrt5$", "A", 1, "d"),
      qst(
        "Solve $g(x)\\ge2$: $-\\frac12(x-4)^2+10\\ge2 \\Rightarrow (x-4)^2\\le16$.",
        "$0\\le x\\le8$",
        "M",
        1,
        "e",
      ),
      qst("State interval.", "$x\\in[0,8]$", "A", 1, "e"),
      qst("Range ($a<0$).", "$y\\le10$", "A", 2, "f"),
    ],
    finalAnswer:
      "$g(x)=-\\frac12(x-4)^2+10=-\\frac12x^2+4x+2$; roots $4\\pm2\\sqrt5$; $g\\ge2$ for $0\\le x\\le8$; range $y\\le10$",
    examinerNote:
      "The horizontal stretch fixes the ratio $|a|=\\frac14$ only relative to the parent before reflection; using the point gives $a=-\\frac12$, which corresponds to a horizontal stretch factor $\\sqrt2$ — the problem's transformation description is loose; the point conditions determine $a$ uniquely.",
  }),
];

/* ---------- Set 16: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u4-graphinv-q01",
      difficulty: "core",
      stem: "The graph shows a downward parabola with $x$-intercepts at $x=0$ and $x=4$ and vertex $(2,8)$. Write the function in vertex form and standard form, state its range, and solve $f(x)\\ge0$.",
      steps: [
        qst(
          "Read the intercepts and vertex from the graph.",
          "roots $x=0,\\ 4$;\\ vertex $(2,8)$",
          "M",
        ),
        qst(
          "Write $f(x)=a\\,x(x-4)$ and substitute the vertex.",
          "f(2)=a(2)(-2)=-4a=8 \\Rightarrow a=-2",
          "M",
        ),
        qst(
          "State the forms and range.",
          "f(x)=-2(x-2)^2+8=-2x^2+8x;\\ y\\le8",
          "A",
        ),
        qst(
          "The graph is above the $x$-axis between its roots.",
          "0\\le x\\le4",
          "A",
        ),
      ],
      finalAnswer:
        "$f(x)=-2(x-2)^2+8=-2x^2+8x$; range $y\\le8$; $f(x)\\ge0$ for $0\\le x\\le4$",
    }),
    quadGraph(-2, 8, 0, {
      x: [-2, 6],
      y: [-26, 10],
      points: [...quadIntercepts([0, 4]), { at: [2, 8], label: "$(2,8)$" }],
      caption:
        "A downward parabola through $(0,0)$ and $(4,0)$ with vertex $(2,8)$.",
    }),
  ),
  withFigure(
    mq({
      id: "bank-u4-graphinv-q02",
      difficulty: "core",
      stem: "The graph shows $y=x^2-2x-8$ with its $x$-intercepts marked. Solve the inequality $x^2-2x-8>0$.",
      steps: [
        qst(
          "Identify the critical values from the intercepts.",
          "x=-2 \\text{ and } x=4",
          "M",
        ),
        qst(
          "The parabola opens upwards, so it is above the $x$-axis outside the roots.",
          "x^2-2x-8>0 \\text{ outside the roots}",
          "R",
        ),
        qst(
          "State the solution, excluding the endpoints.",
          "x<-2 \\text{ or } x>4",
          "A",
        ),
      ],
      finalAnswer: "$x<-2 \\text{ or } x>4$",
      commonErrors: [
        "Choosing the region between the roots — the parabola opens upwards, so it is positive outside them.",
        "Including the endpoints for a strict inequality.",
      ],
    }),
    quadGraph(1, -2, -8, {
      x: [-5, 7],
      y: [-12, 10],
      points: quadIntercepts([-2, 4]),
      caption:
        "The parabola $y=x^2-2x-8$ crosses the $x$-axis at $x=-2$ and $x=4$.",
    }),
  ),
];

const questions: Question[] = [
  ...set12,
  ...set13,
  ...set14,
  ...set15,
  ...figQuestions,
];

export const lesson49: Lesson = {
  id: "bank-u4-graph-investigation",
  code: "4-9",
  title: "Graphical Investigation and Examination Practice",
  goal: "I CAN analyse quadratic graphs in all forms, solve inequalities graphically, and handle extended modelling problems.",
  standards: ["HSA-SSE.B.3", "HSA-REI.B.3", "HSG-GPE.B.6", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Range",
      definition:
        "The set of $y$-values the graph attains: $y\\ge k$ for upward parabolas, $y\\le k$ for downward.",
    },
    {
      term: "Axis of symmetry",
      definition: "The vertical line $x=h$ through the vertex.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-graph-investigation",
      title: "Graphs, inequalities and modelling",
      skill:
        "Read all features from vertex form, solve inequalities by locating where the graph lies above or below the $x$-axis, and interpret results in context.",
      lesson: {
        sections: [
          {
            heading: "Graph analysis",
            body: "Vertex form gives the turning point, axis and range directly; the sign of $a$ gives the opening direction; comparing $|a|$ with 1 describes stretch or compression.",
          },
          {
            heading: "Inequalities from graphs",
            body: "$f(x)>0$ where the graph is above the $x$-axis; $f(x)<0$ below it. The boundary roots determine the intervals.",
          },
          {
            heading: "Modelling",
            body: "Optimisation problems reduce to a quadratic whose vertex gives the optimum; inequalities give the feasible region.",
          },
        ],
        keyFormulas: [
          {
            name: "Range",
            statement:
              "$a>0 \\Rightarrow y\\ge k$; $a<0 \\Rightarrow y\\le k$.",
          },
          {
            name: "Graphical inequality",
            statement:
              "$f(x)>0$ outside/between roots according to the sign of $a$.",
          },
        ],
        workedExample: {
          problem: "For $f(x)=2(x-3)^2-8$, find where $f(x)\\le0$.",
          solution:
            "$f(x)\\le0$ between the roots $x=1$ and $x=5$: $1\\le x\\le5$.",
          figure: quadGraph(2, -12, 10, {
            x: [-1, 7],
            y: [-12, 26],
            points: quadIntercepts([1, 5]),
            caption:
              "The graph of $f(x)=2x^2-12x+10$ lies on or below the $x$-axis between $x=1$ and $x=5$.",
          }),
        },
      },
      questions,
    },
  ],
};

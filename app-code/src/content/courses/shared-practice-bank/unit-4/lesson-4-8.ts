import type { Lesson, MarkStep, Question } from "../../../types.ts";
import {
  applyTransform,
  factorisedTex,
  fr,
  ftex,
  feq,
  fneg,
  fOne,
  fsub,
  fmul,
  mq,
  polyTex,
  qst,
  turningPointTex,
  vertexTex,
  vertexToStd,
  type Frac,
  type Vertex,
  type VTransform,
} from "../quadlib.ts";
import { quadGraph, withFigure } from "../figures.ts";

/** Graph figure for a vertex-form quadratic $y=a(x-h)^2+k$. */
function quadFigV(v: Vertex) {
  const p = vertexToStd(v);
  const a = p.a.n / p.a.d;
  const b = p.b.n / p.b.d;
  const c = p.c.n / p.c.d;
  const h = v.h.n / v.h.d;
  const k = v.k.n / v.k.d;
  const f = (x: number) => a * x * x + b * x + c;
  const xLo = Math.floor(h) - 6;
  const xHi = Math.ceil(h) + 6;
  const ys = [k, f(xLo), f(xHi)];
  const pad = (Math.max(...ys) - Math.min(...ys)) * 0.15 + 1;
  return quadGraph(a, b, c, {
    x: [xLo, xHi],
    y: [Math.min(...ys) - pad, Math.max(...ys) + pad],
    caption: `The graph of $y=${vertexTex(v)}$.`,
  });
}

const V = (A: number | Frac, h: number, k: number): Vertex => ({
  A: typeof A === "number" ? fr(A) : A,
  h: fr(h),
  k: fr(k),
});

/* ---------- chained transformations ---------- */
interface Step {
  label: string;
  tr: VTransform;
}
function chainQ(
  id: string,
  d: "core" | "challenge",
  intro: string,
  from: Vertex,
  steps: Step[],
  finalNote?: string,
): Question {
  let v = from;
  const ms: MarkStep[] = steps.map((s) => {
    const nv = applyTransform(v, s.tr);
    const step = qst(
      `Apply ${s.label}: the vertex moves from ${turningPointTex(v)} to ${turningPointTex(nv)}.`,
      `g(x)=${vertexTex(nv)}`,
      "M",
    );
    v = nv;
    return step;
  });
  ms.push(
    qst(
      "State the final function, turning point and axis of symmetry.",
      `g(x)=${vertexTex(v)};\\ \\text{vertex }${turningPointTex(v)};\\ \\text{axis }x=${ftex(v.h)}`,
      "A",
    ),
  );
  if (finalNote)
    ms.push(
      qst("Describe the overall transformation from $y=x^2$.", finalNote, "R"),
    );
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `Start with $f(x)=x^2$ (vertex ${turningPointTex(from)}${feq(from.A, fOne) ? "" : `, leading coefficient ${ftex(from.A)}`}). ${intro}`,
      steps: ms,
      finalAnswer: `$g(x)=${vertexTex(v)};\\ \\text{vertex }${turningPointTex(v)}$`,
    }),
    quadFigV(v),
  );
}
const tr = (label: string, t: VTransform): Step => ({ label, tr: t });

/* ---------- set 5: translations ---------- */
const set5: Question[] = [
  chainQ(
    "bank-u4-t5-q01",
    "foundation",
    "Translate 4 units right and 3 units upwards.",
    V(1, 0, 0),
    [tr("the translation", { t: "translate", dx: 4, dy: 3 })],
    "Horizontal translation 4 right, vertical translation 3 up.",
  ),
  chainQ(
    "bank-u4-t5-q02",
    "foundation",
    "Translate 5 units left and 2 units downwards.",
    V(1, 0, 0),
    [tr("the translation", { t: "translate", dx: -5, dy: -2 })],
    "Translation 5 left, 2 down.",
  ),
  chainQ(
    "bank-u4-t5-q03",
    "core",
    "The graph is $2x^2$, translated 3 units right and 6 units upwards.",
    V(2, 0, 0),
    [tr("the translation", { t: "translate", dx: 3, dy: 6 })],
  ),
  chainQ(
    "bank-u4-t5-q04",
    "core",
    "The graph is $-x^2$, translated 2 units left and 4 units upwards.",
    V(-1, 0, 0),
    [tr("the translation", { t: "translate", dx: -2, dy: 4 })],
    "Reflects across the $x$-axis as part of the parent; then translate 2 left, 4 up.",
  ),
  chainQ(
    "bank-u4-t5-q05",
    "core",
    "The graph is $3x^2$, translated 1 unit right and 5 units downwards.",
    V(3, 0, 0),
    [tr("the translation", { t: "translate", dx: 1, dy: -5 })],
  ),
  chainQ(
    "bank-u4-t5-q06",
    "core",
    "The graph is $\\frac12x^2$, translated 6 units left and 3 units upwards.",
    V(0.5, 0, 0),
    [tr("the translation", { t: "translate", dx: -6, dy: 3 })],
  ),
  chainQ(
    "bank-u4-t5-q07",
    "challenge",
    "The graph is $-2x^2$, translated 4 units right and 7 units downwards.",
    V(-2, 0, 0),
    [tr("the translation", { t: "translate", dx: 4, dy: -7 })],
  ),
  chainQ(
    "bank-u4-t5-q08",
    "challenge",
    "The graph is $4x^2$, translated 2 units left and 1 unit downwards.",
    V(4, 0, 0),
    [tr("the translation", { t: "translate", dx: -2, dy: -1 })],
  ),
  chainQ(
    "bank-u4-t5-q09",
    "core",
    "The function $f(x)=x^2+3$ is translated 5 units right.",
    V(1, 0, 3),
    [tr("the translation", { t: "translate", dx: 5, dy: 0 })],
  ),
  chainQ(
    "bank-u4-t5-q10",
    "challenge",
    "The function $f(x)=2x^2-4$ is translated 3 units left and 2 units upwards.",
    V(2, 0, -4),
    [tr("the translation", { t: "translate", dx: -3, dy: 2 })],
  ),
];

/* ---------- set 6: reflections ---------- */
const set6: Question[] = [
  chainQ(
    "bank-u4-rf-q01",
    "foundation",
    "Reflect the graph in the $x$-axis.",
    V(1, 0, 0),
    [tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" })],
    "Opens downwards; $y$-values negate.",
  ),
  chainQ(
    "bank-u4-rf-q02",
    "core",
    "The graph is $2x^2$; reflect it in the $x$-axis.",
    V(2, 0, 0),
    [tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" })],
    "Vertical stretch factor 2 combined with reflection in the $x$-axis.",
  ),
  chainQ(
    "bank-u4-rf-q03",
    "core",
    "The graph is $3x^2+4$ (vertex $(0,4)$); reflect it in the $x$-axis.",
    V(3, 0, 4),
    [tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" })],
  ),
  chainQ(
    "bank-u4-rf-q04",
    "challenge",
    "The graph is $(x-2)^2+3$; reflect it in the $x$-axis.",
    V(1, 2, 3),
    [tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" })],
  ),
  chainQ(
    "bank-u4-rf-q05",
    "foundation",
    "Reflect $y=x^2$ in the $y$-axis.",
    V(1, 0, 0),
    [tr("the reflection in the $y$-axis", { t: "reflect", axis: "y" })],
    "The graph is unchanged: $y=x^2$ is symmetric about the $y$-axis.",
  ),
  chainQ(
    "bank-u4-rf-q06",
    "core",
    "The graph is $(x-4)^2$; reflect it in the $y$-axis.",
    V(1, 4, 0),
    [tr("the reflection in the $y$-axis", { t: "reflect", axis: "y" })],
    "The vertex moves from $(4,0)$ to $(-4,0)$.",
  ),
  chainQ(
    "bank-u4-rf-q07",
    "challenge",
    "The graph is $2(x+3)^2-5$; reflect it in the $y$-axis.",
    V(2, -3, -5),
    [tr("the reflection in the $y$-axis", { t: "reflect", axis: "y" })],
  ),
  chainQ(
    "bank-u4-rf-q08",
    "challenge",
    "The graph is $-3(x-2)^2+7$; reflect it in the $x$-axis.",
    V(-3, 2, 7),
    [tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" })],
    "Two reflections effectively: the graph now opens upwards with factor 3.",
  ),
  chainQ(
    "bank-u4-rf-q09",
    "challenge",
    "The graph is $(x+2)^2-4$; reflect it in both coordinate axes.",
    V(1, -2, -4),
    [
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("then the reflection in the $y$-axis", { t: "reflect", axis: "y" }),
    ],
    "Equivalent to a reflection in the origin; vertex moves to $(2,4)$.",
  ),
  chainQ(
    "bank-u4-rf-q10",
    "challenge",
    "The graph is $2(x-3)^2+1$; reflect it in both coordinate axes.",
    V(2, 3, 1),
    [
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("then the reflection in the $y$-axis", { t: "reflect", axis: "y" }),
    ],
  ),
];

/* ---------- set 7: stretches and compressions ---------- */
const set7: Question[] = [
  chainQ(
    "bank-u4-sc-q01",
    "foundation",
    "Stretch $y=x^2$ vertically by factor 3.",
    V(1, 0, 0),
    [tr("the vertical stretch", { t: "stretch", dir: "v", factor: 3 })],
  ),
  chainQ(
    "bank-u4-sc-q02",
    "foundation",
    "Stretch $y=x^2$ vertically by factor 5.",
    V(1, 0, 0),
    [tr("the vertical stretch", { t: "stretch", dir: "v", factor: 5 })],
  ),
  chainQ(
    "bank-u4-sc-q03",
    "core",
    "Compress $y=x^2$ vertically by factor \\frac14.",
    V(1, 0, 0),
    [
      tr("the vertical compression", {
        t: "stretch",
        dir: "v",
        factor: fr(1, 4),
      }),
    ],
  ),
  chainQ(
    "bank-u4-sc-q04",
    "core",
    "The graph is $2x^2$; compress it vertically by factor \\frac12.",
    V(2, 0, 0),
    [
      tr("the vertical compression", {
        t: "stretch",
        dir: "v",
        factor: fr(1, 2),
      }),
    ],
  ),
  chainQ(
    "bank-u4-sc-q05",
    "core",
    "Stretch $y=x^2$ horizontally by factor 2.",
    V(1, 0, 0),
    [tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 2 })],
  ),
  chainQ(
    "bank-u4-sc-q06",
    "core",
    "Stretch $y=x^2$ horizontally by factor 3.",
    V(1, 0, 0),
    [tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 3 })],
  ),
  chainQ(
    "bank-u4-sc-q07",
    "core",
    "Compress $y=x^2$ horizontally by factor \\frac12.",
    V(1, 0, 0),
    [
      tr("the horizontal compression", {
        t: "stretch",
        dir: "h",
        factor: fr(1, 2),
      }),
    ],
  ),
  chainQ(
    "bank-u4-sc-q08",
    "core",
    "Compress $y=x^2$ horizontally by factor \\frac13.",
    V(1, 0, 0),
    [
      tr("the horizontal compression", {
        t: "stretch",
        dir: "h",
        factor: fr(1, 3),
      }),
    ],
  ),
  chainQ(
    "bank-u4-sc-q09",
    "challenge",
    "The graph is $2x^2$; stretch it horizontally by factor 2.",
    V(2, 0, 0),
    [tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 2 })],
  ),
  chainQ(
    "bank-u4-sc-q10",
    "challenge",
    "The graph is $3x^2$; compress it horizontally by factor \\frac12.",
    V(3, 0, 0),
    [
      tr("the horizontal compression", {
        t: "stretch",
        dir: "h",
        factor: fr(1, 2),
      }),
    ],
  ),
  chainQ(
    "bank-u4-sc-q11",
    "challenge",
    "The graph is $(x-2)^2+1$; stretch it vertically by factor 2.",
    V(1, 2, 1),
    [tr("the vertical stretch", { t: "stretch", dir: "v", factor: 2 })],
  ),
  chainQ(
    "bank-u4-sc-q12",
    "challenge",
    "The graph is $(x+3)^2-4$; stretch it horizontally by factor 2.",
    V(1, -3, -4),
    [tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 2 })],
  ),
];

/* ---------- set 8: combined transformations ---------- */
const set8: Question[] = [
  chainQ(
    "bank-u4-cmb-q01",
    "core",
    "Translate 3 units right, then 4 units upwards.",
    V(1, 0, 0),
    [
      tr("3 units right", { t: "translate", dx: 3, dy: 0 }),
      tr("4 units upwards", { t: "translate", dx: 0, dy: 4 }),
    ],
    "Equivalent to a single translation $(3,4)$.",
  ),
  chainQ(
    "bank-u4-cmb-q02",
    "challenge",
    "Reflect in the $x$-axis, then translate 2 units right and 5 units upwards.",
    V(1, 0, 0),
    [
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("the translation", { t: "translate", dx: 2, dy: 5 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q03",
    "challenge",
    "Stretch vertically by factor 3, then translate 4 units left and 2 units downwards.",
    V(1, 0, 0),
    [
      tr("the vertical stretch", { t: "stretch", dir: "v", factor: 3 }),
      tr("the translation", { t: "translate", dx: -4, dy: -2 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q04",
    "challenge",
    "Compress vertically by factor \\frac12, then translate 3 units right and 6 units upwards.",
    V(1, 0, 0),
    [
      tr("the vertical compression", {
        t: "stretch",
        dir: "v",
        factor: fr(1, 2),
      }),
      tr("the translation", { t: "translate", dx: 3, dy: 6 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q05",
    "challenge",
    "Stretch horizontally by factor 2, then translate 5 units left and 3 units upwards.",
    V(1, 0, 0),
    [
      tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 2 }),
      tr("the translation", { t: "translate", dx: -5, dy: 3 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q06",
    "challenge",
    "Reflect in the $x$-axis, stretch vertically by factor 2, then translate 1 unit right and 4 units downwards.",
    V(1, 0, 0),
    [
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("the vertical stretch", { t: "stretch", dir: "v", factor: 2 }),
      tr("the translation", { t: "translate", dx: 1, dy: -4 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q07",
    "core",
    "Reflect in the $y$-axis, then translate 3 units left and 2 units upwards.",
    V(1, 0, 0),
    [
      tr("the reflection in the $y$-axis", { t: "reflect", axis: "y" }),
      tr("the translation", { t: "translate", dx: -3, dy: 2 }),
    ],
    "The reflection in the $y$-axis has no visible effect on $y=x^2$ before the translation.",
  ),
  chainQ(
    "bank-u4-cmb-q08",
    "challenge",
    "Compress horizontally by factor \\frac12, reflect in the $x$-axis, then translate 2 units right and 5 units upwards.",
    V(1, 0, 0),
    [
      tr("the horizontal compression", {
        t: "stretch",
        dir: "h",
        factor: fr(1, 2),
      }),
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("the translation", { t: "translate", dx: 2, dy: 5 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q09",
    "challenge",
    "Stretch vertically by factor 4, reflect in the $x$-axis, then translate 3 units left and 7 units upwards.",
    V(1, 0, 0),
    [
      tr("the vertical stretch", { t: "stretch", dir: "v", factor: 4 }),
      tr("the reflection in the $x$-axis", { t: "reflect", axis: "x" }),
      tr("the translation", { t: "translate", dx: -3, dy: 7 }),
    ],
  ),
  chainQ(
    "bank-u4-cmb-q10",
    "challenge",
    "Stretch horizontally by factor 3, compress vertically by factor \\frac12, then translate 4 units right and 2 units downwards.",
    V(1, 0, 0),
    [
      tr("the horizontal stretch", { t: "stretch", dir: "h", factor: 3 }),
      tr("the vertical compression", {
        t: "stretch",
        dir: "v",
        factor: fr(1, 2),
      }),
      tr("the translation", { t: "translate", dx: 4, dy: -2 }),
    ],
  ),
];

/* ---------- set 9: identifying transformations from equations ---------- */
function identQ(
  id: string,
  d: "core" | "challenge",
  fDesc: string,
  g: Vertex,
  note: string,
): Question {
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `$f(x)=x^2$ is transformed into $g(x)=${vertexTex(g)}$. Identify the transformations, their order, the turning point, the vertical stretch/compression factor and whether a reflection occurred.`,
      steps: [
        qst(
          `Read the vertex form of $g$.`,
          `g(x)=${vertexTex(g)} \\Rightarrow h=${ftex(g.h)},\\ k=${ftex(g.k)},\\ a=${ftex(g.A)}`,
          "M",
        ),
        qst("Decompose into elementary transformations.", note, "M"),
        qst(
          "State the summary.",
          `\\text{turning point }${turningPointTex(g)};\\ \\text{vertical factor }|a|=${ftex(fabs(g.A))}${g.A.n < 0 ? "; \\text{reflection in the }x\\text{-axis}" : ""}`,
          "A",
        ),
      ],
      finalAnswer: `${vertexTex(g)}; vertex ${turningPointTex(g)}`,
      examinerNote: fDesc,
    }),
    quadFigV(g),
  );
}
function fabs(f: { n: number; d: number }) {
  return { n: Math.abs(f.n), d: f.d };
}

const set9: Question[] = [
  identQ(
    "bank-u4-id-q01",
    "core",
    "",
    V(1, 4, 3),
    "Translate 4 units right and 3 units upwards; no stretch or reflection.",
  ),
  identQ(
    "bank-u4-id-q02",
    "challenge",
    "",
    V(-2, -3, 5),
    "Vertical stretch factor 2, reflection in the $x$-axis (since $a=-2$), translation 3 left and 5 up.",
  ),
  identQ(
    "bank-u4-id-q03",
    "core",
    "f(x)=2x^2",
    V(2, 5, -4),
    "Translate 5 right and 4 down relative to $f(x)=2x^2$; no change in shape.",
  ),
  identQ(
    "bank-u4-id-q04",
    "core",
    "",
    V(0.5, -2, -6),
    "Vertical compression factor \\frac12, translation 2 left and 6 down.",
  ),
  identQ(
    "bank-u4-id-q05",
    "challenge",
    "f(x)=3x^2",
    V(-3, 1, 7),
    "Reflection in the $x$-axis combined with the existing factor 3, translation 1 right and 7 up.",
  ),
  identQ(
    "bank-u4-id-q06",
    "challenge",
    "",
    V(16, 3, 1),
    "$g(x)=4(2x-6)^2+1=16(x-3)^2+1$: rewrite $2x-6=2(x-3)$, so horizontal compression factor $\\frac12$ (or stretch of $x$ by $\\frac12$) plus vertical stretch factor 16 relative to $y=x^2$; translation 3 right, 1 up.",
  ),
  identQ(
    "bank-u4-id-q07",
    "challenge",
    "f(x)=2x^2",
    V(fr(-2, 9), -4, 5),
    "$g(x)=-2\\left(\\frac{x+4}{3}\\right)^2+5$: horizontal stretch factor 3, reflection in the $x$-axis, translation 4 left and 5 up.",
  ),
  identQ(
    "bank-u4-id-q08",
    "challenge",
    "",
    V(fr(-1, 3), 6, -2),
    "Vertical compression factor \\frac13, reflection in the $x$-axis, translation 6 right and 2 down.",
  ),
];

/* ---------- sets 10-11: determining parameters ---------- */
function texFrac(f: { n: number; d: number }): string {
  return f.d === 1 ? String(f.n) : `\\frac{${f.n}}{${f.d}}`;
}

function vertPtQ(
  id: string,
  d: "core" | "challenge",
  h: number,
  k: number,
  px: number,
  py: number,
  findA = false,
): Question {
  const A = fr(py - k, (px - h) * (px - h));
  const v: Vertex = { A, h: fr(h), k: fr(k) };
  const std = vertexToStd(v);
  const stdT = polyTex(std);
  const fact = factorisedTex(std);
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `A quadratic has turning point $(${h},${k})$ and passes through $(${px},${py})$. ${findA ? `Find $a$ in $f(x)=a(x-${h})^2+${k}$.` : "Find its equation."}`,
      steps: [
        qst(
          `Substitute the point into $f(x)=a(x-${h})^2+${k}$.`,
          `${py}=a(${px - h})^2+${k}`,
          "M",
        ),
        qst(
          "Solve for $a$.",
          `a=\\frac{${py}-${k}}{(${px - h})^2}=\\frac{${py - k}}{${(px - h) ** 2}}=${texFrac(A)}`,
          "M",
        ),
        qst("Write the function in vertex form.", `f(x)=${vertexTex(v)}`, "A"),
        qst(
          "Give the standard form" + (fact ? " and factorised form" : "") + ".",
          `f(x)=${stdT}${fact ? `;\\ f(x)=${fact}` : ""}`,
          "A",
        ),
      ],
      finalAnswer: `$f(x)=${vertexTex(v)}=${stdT}${fact ? `=${fact}` : ""}$`,
    }),
    quadFigV(v),
  );
}

const linT = (r: number): string => (r < 0 ? `(x+${-r})` : `(x-${r})`);

function rootsPtQ(
  id: string,
  d: "core" | "challenge",
  r1: number,
  r2: number,
  px: number,
  py: number,
  lead?: number,
): Question {
  const A = lead !== undefined ? fr(lead) : fr(py, (px - r1) * (px - r2));
  const hF = fr(r1 + r2, 2);
  const k = fmul(A, fmul(fsub(hF, fr(r1)), fsub(hF, fr(r2))));
  const v: Vertex = { A, h: hF, k };
  const leadT =
    A.d === 1 && A.n === 1
      ? ""
      : A.d === 1 && A.n === -1
        ? "-"
        : `${texFrac(A)}`;
  const fact = `${leadT}${linT(r1)}${linT(r2)}`;
  const stdT = polyTex(vertexToStd(v));
  return withFigure(
    mq({
      id,
      difficulty: d,
      stem: `A quadratic has roots $x=${r1}$ and $x=${r2}$ and passes through $(${px},${py})$. Determine its equation${lead !== undefined ? " and leading coefficient" : ""}.`,
      steps: [
        qst(
          `Write $f(x)=a${linT(r1)}${linT(r2)}$ and substitute the point.`,
          `${py}=a(${px - r1})(${px - r2}) \\Rightarrow a=${texFrac(A)}`,
          "M",
        ),
        qst("State the factorised form.", `f(x)=${fact}`, "A"),
        qst("Expand to standard form.", `f(x)=${stdT}`, "M"),
      ],
      finalAnswer: `$f(x)=${fact}=${stdT}$`,
    }),
    quadFigV(v),
  );
}

const set10: Question[] = [
  vertPtQ("bank-u4-p10-q01", "core", 3, 4, 5, 12, true),
  vertPtQ("bank-u4-p10-q02", "core", -2, 5, 0, 13),
  vertPtQ("bank-u4-p10-q03", "challenge", 4, -3, 2, 5),
  rootsPtQ("bank-u4-p10-q04", "core", 2, 6, 0, 12),
  rootsPtQ("bank-u4-p10-q05", "challenge", -3, 5, 1, -24),
  vertPtQ("bank-u4-p10-q06", "challenge", 2, 8, 4, 0),
  vertPtQ("bank-u4-p10-q07", "core", -1, -4, 1, 4),
  mq({
    id: "bank-u4-p10-q08",
    difficulty: "challenge",
    stem: "A quadratic $f(x)=ax^2+bx+c$ has $y$-intercept $6$ and roots $1$ and $3$. Determine $a,b,c$.",
    steps: [
      qst("Factorised form from roots: $f(x)=a(x-1)(x-3)$.", "", "M"),
      qst("Use $y$-intercept: $f(0)=a(-1)(-3)=3a=6$.", "a=2", "M"),
      qst("Expand $2(x-1)(x-3)$.", "f(x)=2x^2-8x+6", "A"),
      qst("Read coefficients.", "a=2,\\ b=-8,\\ c=6", "A"),
    ],
    finalAnswer: "$a=2,\\ b=-8,\\ c=6;\\ f(x)=2x^2-8x+6$",
  }),
  (() => {
    const q = vertPtQ("bank-u4-p10-q09", "challenge", 2, 3, 0, 11);
    q.stem += " Find its roots.";
    q.markscheme.steps.push(
      qst(
        "Solve $2x^2-8x+11=0$.",
        "discriminant $=64-88=-24<0$, so no real roots.",
        "A",
      ),
    );
    q.markscheme.finalAnswer += "; no real roots";
    return q;
  })(),
  mq({
    id: "bank-u4-p10-q10",
    difficulty: "challenge",
    stem: "A quadratic has turning point $(h,k)$ with $h=3$ and passes through $(1,8)$ and $(5,8)$. Find its equation.",
    steps: [
      qst(
        "The two points are symmetric about $x=3$, consistent with vertex $(3,k)$.",
        "h=3 \\checkmark",
        "M",
      ),
      qst("Substitute $(1,8)$: $8=a(1-3)^2+k=4a+k$.", "4a+k=8", "M"),
      qst(
        "One equation, two unknowns — a one-parameter family; the simplest choice with integer coefficients is $a=2,k=0$ but any $a$ works.",
        "f(x)=a(x-3)^2+8-4a\\ \\text{(family)}",
        "A",
      ),
    ],
    finalAnswer:
      "$f(x)=a(x-3)^2+8-4a$ for any $a\\ne0$ (e.g. $a=1$: $(x-3)^2+4$)",
    examinerNote:
      "The conditions determine a family of parabolas, not a unique function — a valid IB-style observation.",
  }),
];

const set11: Question[] = [
  mq({
    id: "bank-u4-p11-q01",
    difficulty: "core",
    stem: "Given $f(x)=ax^2+bx+6$ with roots $2$ and $3$, determine $a$ and $b$.",
    steps: [
      qst("$f(x)=a(x-2)(x-3)$; $y$-intercept: $a(-2)(-3)=6a=6$.", "a=1", "M"),
      qst("Expand: $f(x)=x^2-5x+6$.", "b=-5", "A"),
    ],
    finalAnswer: "$a=1,\\ b=-5;\\ f(x)=x^2-5x+6$",
  }),
  (() => {
    const std = `2x^2-4x-16`;
    return mq({
      id: "bank-u4-p11-q02",
      difficulty: "challenge",
      stem: "A quadratic $f(x)=ax^2+bx+c$ has roots $-2$ and $4$, and its turning point has $y$-coordinate $-18$. Determine the function.",
      steps: [
        qst(
          "Vertex lies midway: $h=\\frac{-2+4}{2}=1$; $f(x)=a(x+2)(x-4)=a(x-1)^2-9a$.",
          "",
          "M",
        ),
        qst("Vertex $y$-value: $-9a=-18$.", "a=2", "M"),
        qst("Write all forms.", `f(x)=2(x+2)(x-4)=${std}=2(x-1)^2-18`, "A"),
      ],
      finalAnswer: `$f(x)=2(x+2)(x-4)=2x^2-4x-16=2(x-1)^2-18$`,
    });
  })(),
  mq({
    id: "bank-u4-p11-q03",
    difficulty: "challenge",
    stem: "The function $f(x)=a(x-2)^2+k$ has roots $0$ and $4$. Determine $a$ in terms of $k$.",
    steps: [
      qst("Substitute $x=0$: $4a+k=0$.", "4a+k=0", "M"),
      qst("Solve for $a$.", "a=-\\frac{k}{4}", "A"),
    ],
    finalAnswer: "$a=-\\frac{k}{4}$ (equivalently $k=-4a$)",
  }),
  vertPtQ("bank-u4-p11-q04", "core", 2, -5, 4, 3),
  mq({
    id: "bank-u4-p11-q05",
    difficulty: "challenge",
    stem: "A quadratic has roots $r$ and $s$, $y$-intercept $12$, leading coefficient $2$, and $r+s=5$. Given one root is $2$, determine $rs$, $r$ and $s$.",
    steps: [
      qst("$s=5-2=3$.", "s=3", "M"),
      qst("$rs=2\\times3=6$; check $y$-intercept: $2rs=12$ ✓.", "rs=6", "A"),
    ],
    finalAnswer: "$r=2,\\ s=3,\\ rs=6$",
  }),
  (() => {
    // min (3,-4), y-int 5: a(0-3)^2-4=5 => 9a=9 => a=1
    return mq({
      id: "bank-u4-p11-q06",
      difficulty: "core",
      stem: "The graph of $f(x)=ax^2+bx+c$ has a minimum point at $(3,-4)$ and $y$-intercept $5$. Determine $a,b,c$.",
      steps: [
        qst(
          "Vertex form: $f(x)=a(x-3)^2-4$; use $f(0)=5$: $9a-4=5$.",
          "a=1",
          "M",
        ),
        qst("Expand $(x-3)^2-4$.", "f(x)=x^2-6x+5", "A"),
        qst("Read coefficients.", "a=1,\\ b=-6,\\ c=5", "A"),
      ],
      finalAnswer: "$a=1,\\ b=-6,\\ c=5;\\ f(x)=x^2-6x+5$",
    });
  })(),
  (() => {
    // roots -1,5, max 18: vertex x=2; a*(-1-2)(5-2)=-9a=18 => a=-2
    return mq({
      id: "bank-u4-p11-q07",
      difficulty: "challenge",
      stem: "A quadratic has roots $-1$ and $5$ and a maximum value of $18$. Determine its standard form.",
      steps: [
        qst("$f(x)=a(x+1)(x-5)$; maximum at $x=2$ (midpoint).", "", "M"),
        qst("Vertex value: $a(3)(-3)=-9a=18$.", "a=-2", "M"),
        qst("Expand $-2(x+1)(x-5)$.", "f(x)=-2x^2+8x+10", "A"),
      ],
      finalAnswer: "$f(x)=-2(x+1)(x-5)=-2x^2+8x+10=-2(x-2)^2+18$",
    });
  })(),
  (() => {
    return mq({
      id: "bank-u4-p11-q08",
      difficulty: "challenge",
      stem: "A quadratic $f(x)=a(x-h)^2+k$ has turning point $(2,-16)$ and roots $-2$ and $6$. Determine the equation in all three forms.",
      steps: [
        qst("Check consistency: midpoint of roots is $x=2=h$ ✓.", "", "M"),
        qst("Use root $x=6$: $a(6-2)^2-16=0 \\Rightarrow 16a=16$.", "a=1", "M"),
        qst(
          "All three forms.",
          `vertex: $(x-2)^2-16$;\\ standard: $x^2-4x-12$;\\ factorised: $(x-6)(x+2)$`,
          "A",
        ),
      ],
      finalAnswer: `$f(x)=(x-2)^2-16=x^2-4x-12=(x-6)(x+2)$`,
    });
  })(),
];

/* ---------- set 12: figure-based questions ---------- */
const figQuestions: Question[] = [
  withFigure(
    mq({
      id: "bank-u4-transfig-q01",
      difficulty: "core",
      stem: "The graph shows $y=x^2$ and its image $g$ (dashed) after a single transformation. The image has vertex $(2,-3)$ and the same shape as $y=x^2$. Write $g(x)$ in vertex form and standard form, and describe the transformation.",
      steps: [
        qst(
          "Read the vertex of the image from the graph.",
          "vertex $(2,-3)$; same shape $\\Rightarrow a=1$",
          "M",
        ),
        qst("Write the function and expand.", "g(x)=(x-2)^2-3=x^2-4x+1", "A"),
        qst(
          "Describe the transformation.",
          "Translation 2 units right and 3 units down.",
          "R",
        ),
      ],
      finalAnswer: "$g(x)=(x-2)^2-3=x^2-4x+1$; translation $(2,-3)$",
    }),
    {
      kind: "graph",
      x: [-4, 6],
      y: [-8, 8],
      grid: true,
      axes: true,
      series: [
        {
          kind: "fn",
          fn: { name: "quadratic", a: 1, b: 0, c: 0 },
          label: "$y=x^2$",
        },
        {
          kind: "fn",
          fn: { name: "quadratic", a: 1, b: -4, c: 1 },
          label: "$g$",
          dashed: true,
        },
      ],
      points: [{ at: [2, -3], label: "$(2,-3)$" }],
      caption:
        "$y=x^2$ (solid) and its image $g$ (dashed) with vertex $(2,-3)$.",
    },
  ),
  withFigure(
    mq({
      id: "bank-u4-transfig-q02",
      difficulty: "challenge",
      stem: "The graph shows $y=x^2$ and its image $g$ (dashed) after transformations. The image has vertex $(0,2)$ and passes through the marked point $(1,6)$. Find $g(x)$ and describe the transformations applied to $y=x^2$.",
      steps: [
        qst(
          "Write $g(x)=a(x-0)^2+2$ and substitute the marked point.",
          "6=a(1)^2+2 \\Rightarrow a=4",
          "M",
        ),
        qst("State the function.", "g(x)=4x^2+2", "A"),
        qst(
          "Describe the transformations from $y=x^2$.",
          "Vertical stretch scale factor 4, then translation 2 units upwards.",
          "R",
        ),
      ],
      finalAnswer:
        "$g(x)=4x^2+2$; vertical stretch SF $4$ and translation $(0,2)$",
    }),
    {
      kind: "graph",
      x: [-3, 3],
      y: [-4, 12],
      grid: true,
      axes: true,
      series: [
        {
          kind: "fn",
          fn: { name: "quadratic", a: 1, b: 0, c: 0 },
          label: "$y=x^2$",
        },
        {
          kind: "fn",
          fn: { name: "quadratic", a: 4, b: 0, c: 2 },
          label: "$g$",
          dashed: true,
        },
      ],
      points: [
        { at: [0, 2], label: "$(0,2)$" },
        { at: [1, 6], label: "$(1,6)$" },
      ],
      caption:
        "$y=x^2$ (solid) and its image $g$ (dashed) with vertex $(0,2)$ through $(1,6)$.",
    },
  ),
];

const questions: Question[] = [
  ...set5,
  ...set6,
  ...set7,
  ...set8,
  ...set9,
  ...set10,
  ...set11,
  ...figQuestions,
];

export const lesson48: Lesson = {
  id: "bank-u4-transformations",
  code: "4-8",
  title: "Transformations of Quadratic Functions",
  goal: "I CAN apply and identify translations, reflections, stretches and compressions, and determine parameters from graph conditions.",
  standards: ["HSA-SSE.B.3", "HSG-GPE.B.6", "HSA-REI.B.3"],
  vocabulary: [
    {
      term: "Translation",
      definition:
        "$y=f(x-h)+k$ shifts the graph $h$ units horizontally and $k$ units vertically.",
    },
    {
      term: "Vertical stretch",
      definition:
        "Multiply the output by $s$: vertex form coefficient becomes $sa$; the parabola narrows if $s>1$.",
    },
    {
      term: "Horizontal stretch",
      definition:
        "Replace $x$ by $x/s$: in vertex form $(x-h)^2$ becomes $(\\frac{x-h}{s})^2$, so $a$ divides by $s^2$.",
    },
  ],
  concepts: [
    {
      id: "bank-u4-transformations",
      title: "Transforming $y=x^2$",
      skill:
        "Track how each transformation changes the vertex $(h,k)$ and leading coefficient $a$, applying them in the stated order.",
      lesson: {
        sections: [
          {
            heading: "Vertex tracking",
            body: "Every transformation of $y=x^2$ keeps vertex form $a(x-h)^2+k$: translations move $(h,k)$; reflections negate $a$ (x-axis) or $h$ (y-axis); vertical stretches scale $a$; horizontal stretches scale $h$ and divide $a$ by the square of the factor.",
          },
          {
            heading: "Order matters",
            body: "Apply transformations in the order given. A horizontal stretch followed by a translation differs from the reverse order.",
          },
          {
            heading: "Finding parameters",
            body: "Given a turning point and a point, solve $a=\\frac{y_1-k}{(x_1-h)^2}$. Given roots and a point, $a=\\frac{y_1}{(x_1-r_1)(x_1-r_2)}$.",
          },
        ],
        keyFormulas: [
          {
            name: "Vertex form",
            statement:
              "$g(x)=a(x-h)^2+k$ encodes all transformations of $y=x^2$.",
          },
          {
            name: "Parameter formulas",
            statement:
              "$a=\\frac{y_1-k}{(x_1-h)^2}$ from vertex+point; $a=\\frac{y_1}{(x_1-r_1)(x_1-r_2)}$ from roots+point.",
          },
        ],
        workedExample: {
          problem:
            "Transform $y=x^2$ by a horizontal stretch factor 2 then a translation 1 right, 3 up.",
          solution:
            "Stretch: $\\frac14x^2$, vertex $(0,0)$. Translate: $\\frac14(x-1)^2+3$, vertex $(1,3)$.",
          figure: {
            kind: "graph",
            x: [-5, 7],
            y: [-4, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "quadratic", a: 1, b: 0, c: 0 },
                label: "$y=x^2$",
              },
              {
                kind: "fn",
                fn: { name: "quadratic", a: 0.25, b: -0.5, c: 3.25 },
                label: "$g$",
                dashed: true,
              },
            ],
            points: [{ at: [1, 3], label: "$(1,3)$" }],
            caption:
              "Horizontal stretch factor 2 then translation $(1,3)$ gives $g(x)=\\frac14(x-1)^2+3$.",
          },
        },
      },
      questions,
    },
  ],
};

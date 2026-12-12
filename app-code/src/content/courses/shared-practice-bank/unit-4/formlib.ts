import type { Difficulty, MarkStep, Question } from "../../../types.ts";
import { factorQuad, quadExpr } from "../unit-2/quadratics.ts";
import {
  EN,
  EX,
  addS,
  exprTex,
  fadd,
  feq,
  fmul,
  fneg,
  fOne,
  ftex,
  fr,
  fsub,
  fdiv,
  fIsInt,
  fZero,
  factorisedTex,
  linFactorTex,
  mq,
  polyOf,
  polyTex,
  qst,
  rootsOf,
  rootsAnswer,
  stdToVertexTex,
  surdRootsTex,
  vertexTex,
  vertexToStd,
  toVertex,
  type Expr,
  type Frac,
  type Poly2,
  type Vertex,
} from "../quadlib.ts";

const gcdN = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : gcdN(b, a % b);

function linOf(e: Expr): { p: Frac; q: Frac } | null {
  // monic or scaled linear p*x+q
  if (e.k !== "add" && e.k !== "mul" && e.k !== "v" && e.k !== "n") return null;
  const ts = e.k === "add" ? e.ts : [e];
  let p: Frac | null = null;
  let q: Frac | null = null;
  for (const t of ts) {
    if (t.k === "v" && t.name === "x") p = fadd(p ?? fZero, fOne);
    else if (
      t.k === "mul" &&
      t.fs.some((f) => f.k === "v" && f.name === "x") &&
      t.fs.filter((f) => f.k === "n").length === t.fs.length - 1
    ) {
      const coef = t.fs
        .filter((f) => f.k === "n")
        .reduce<Frac>(
          (a, f) => fmul(a, (f as Extract<Expr, { k: "n" }>).v),
          fOne,
        );
      p = fadd(p ?? fZero, coef);
    } else if (t.k === "n") q = fadd(q ?? fZero, t.v);
    else return null;
  }
  return p === null ? null : { p, q: q ?? fZero };
}

/** Signed term helpers: "+3x", "-x", "+6", null when zero. */
const xTerm = (r: Frac): string | null => {
  if (r.n === 0) return null;
  const mag = r.n > 0 ? r : fneg(r);
  const body = mag.n === 1 && mag.d === 1 ? "x" : `${ftex(mag)}x`;
  return `${r.n > 0 ? "+" : "-"}${body}`;
};
const cTerm = (r: Frac): string | null => {
  if (r.n === 0) return null;
  const mag = r.n > 0 ? r : fneg(r);
  return `${r.n > 0 ? "+" : "-"}${ftex(mag)}`;
};
const joinTerms = (first: string, rest: (string | null)[]): string => {
  let out = first;
  for (const t of rest) if (t) out += t;
  return out;
};

/** "Uncollected" expansion tex for common patterns, e.g. (x+2)(x+3) -> x^2+3x+2x+6. */
function expandDetail(e: Expr): string | null {
  const scalarOf = (fs: Expr[]): { k: Frac; core: Expr[] } => {
    const nums = fs.filter((f) => f.k === "n");
    const k = nums.reduce<Frac>(
      (a, f) => fmul(a, (f as Extract<Expr, { k: "n" }>).v),
      fOne,
    );
    return { k, core: fs.filter((f) => f.k !== "n") };
  };
  const coreDetail = (c: Expr): { body: string; scalar: Frac } | null => {
    // returns uncollected body for the non-scalar core plus its scalar
    let scalar = fOne;
    let node = c;
    if (node.k === "mul") {
      const { k, core } = scalarOf(node.fs);
      scalar = k;
      node = core.length === 1 ? core[0] : { k: "mul", fs: core };
    }
    if (node.k === "mul" && node.fs.length === 2) {
      const l1 = linOf(node.fs[0]);
      const l2 = linOf(node.fs[1]);
      if (l1 && l2 && feq(l1.p, fOne) && feq(l2.p, fOne)) {
        // (x+p)(x+q): x^2 + qx + px + pq
        return {
          body: joinTerms("x^2", [
            xTerm(l2.q),
            xTerm(l1.q),
            cTerm(fmul(l1.q, l2.q)),
          ]),
          scalar,
        };
      }
    }
    if (node.k === "pow" && node.n === 2) {
      const l = linOf(node.b);
      if (l && feq(l.p, fOne)) {
        // (x+p)^2: x^2 + 2px + p^2
        return {
          body: joinTerms("x^2", [
            xTerm(fmul(fr(2), l.q)),
            cTerm(fmul(l.q, l.q)),
          ]),
          scalar,
        };
      }
    }
    return null;
  };
  const wrapScalar = (body: string, k: Frac): string => {
    if (feq(k, fOne)) return body;
    if (feq(k, fneg(fOne))) return `-${body}`;
    return `${ftex(k)}(${body})`;
  };
  const termDetail = (t: Expr): string | null => {
    if (t.k === "n") return cTerm(t.v)?.replace(/^\+/, "") ?? "0";
    const d = coreDetail(t);
    return d ? wrapScalar(d.body, d.scalar) : null;
  };
  if (e.k === "add") {
    const parts = e.ts.map(termDetail);
    if (parts.every((p) => p !== null)) {
      let out = parts[0]!;
      for (let i = 1; i < parts.length; i++) {
        const p = parts[i]!;
        out += p.startsWith("-") ? p : `+${p}`;
      }
      return out;
    }
    return null;
  }
  const d = coreDetail(e);
  return d ? wrapScalar(d.body, d.scalar) : null;
}

/** Collect an expansion result into standard coefficients. */
export function polyStdTex(p: Poly2): string {
  return polyTex(p);
}

/** Expand-and-simplify question: factorised/bracket/vertex expression -> standard form. */
export function expandToStd(spec: {
  id: string;
  difficulty: Difficulty;
  expr: Expr;
  exprDisplay?: string;
  varName?: string;
}): Question {
  const p = polyOf(spec.expr);
  if (!p)
    throw new Error(`expandToStd: not a quadratic: ${exprTex(spec.expr)}`);
  const v = spec.varName ?? "x";
  const disp = spec.exprDisplay ?? exprTex(spec.expr);
  const detail = expandDetail(spec.expr);
  const steps: MarkStep[] = [];
  if (detail && detail !== polyTex(p)) {
    steps.push(
      qst(
        "Expand the brackets and multiply out, keeping the terms uncollected.",
        `${disp}=${detail}`,
        "M",
      ),
    );
    steps.push(
      qst(
        "Collect like terms and write in standard form $ax^2+bx+c$.",
        `${detail}=${polyTex(p).replaceAll("x", v)}`,
        "M",
      ),
    );
  } else {
    steps.push(
      qst(
        "Expand and simplify the expression.",
        `${disp}=${polyTex(p).replaceAll("x", v)}`,
        "M",
      ),
    );
  }
  steps.push(
    qst(
      "State the coefficients of $x^2$, $x$ and the constant term.",
      polyTex(p).replaceAll("x", v),
      "A",
    ),
  );
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: `Expand and simplify $${disp}$, giving your answer in the form $a${v}^2+b${v}+c$.`,
    steps,
    finalAnswer: `$${polyTex(p).replaceAll("x", v)}$`,
    principles: [
      {
        kind: "property",
        name: "Expansion",
        statement:
          "$(x+p)(x+q)=x^2+(p+q)x+pq$ and $(x+p)^2=x^2+2px+p^2$; collect like terms afterwards.",
      },
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Integer-coefficient helpers (doc4 coefficients are all integers)   */
/* ------------------------------------------------------------------ */

function linTexZ(p: number, q: number): string {
  const xs = p === 1 ? "x" : p === -1 ? "-x" : `${p}x`;
  if (q === 0) return xs;
  if (q > 0) return `${xs}+${q}`;
  return `${xs}${q}`;
}

function factorTexZ(a: number, b: number, c: number): string {
  if (a < 0) return `-${factorTexZ(-a, -b, -c)}`;
  const g = gcdN(gcdN(Math.abs(a), Math.abs(b)), Math.abs(c)) || 1;
  const A = a / g,
    B = b / g,
    C = c / g;
  if (C === 0) {
    const inner =
      A === 1
        ? `x${B >= 0 ? `+${B}` : `${B}`}`
        : `${A}x${B >= 0 ? `+${B}` : `${B}`}`;
    const base = `x(${inner})`;
    return g > 1 ? `${g}${base}` : base;
  }
  const f = factorQuad(A, B, C);
  if (!f) throw new Error(`No integer factorisation for ${a}x^2+${b}x+${c}`);
  const left = linTexZ(f.p, f.q);
  const right = linTexZ(f.r, f.s);
  const base =
    f.p === f.r && f.q === f.s ? `(${left})^2` : `(${left})(${right})`;
  return g > 1 ? `${g}${base}` : base;
}

/** Factorise standard form -> a(x-r1)(x-r2). */
export function factorToForm(spec: {
  id: string;
  difficulty: Difficulty;
  a: number;
  b: number;
  c: number;
  exprDisplay?: string;
}): Question {
  const { a, b, c } = spec;
  const disp = spec.exprDisplay ?? quadExpr(a, b, c);
  const fact = factorTexZ(a, b, c);
  const g = gcdN(gcdN(Math.abs(a), Math.abs(b)), Math.abs(c)) || 1;
  const steps: MarkStep[] = [];
  if (g > 1) {
    steps.push(
      qst(
        "Take out the highest common factor first.",
        `${disp}=${g}(${quadExpr(a / g, b / g, c / g)})`,
        "M",
      ),
    );
  }
  const [A, B, C] = [a / g, b / g, c / g];
  if (A === 1) {
    steps.push(
      qst(
        "Find two numbers with product $c$ and sum $b$.",
        `product=${C},\\ sum=${B}`,
        "M",
      ),
    );
  } else {
    steps.push(
      qst(
        "Split the middle term so the expression can be factorised by grouping.",
        `ac=${A * C},\\ b=${B}`,
        "M",
      ),
    );
  }
  steps.push(
    qst(
      "Write the expression as a product of linear factors.",
      `${disp}=${fact}`,
      "A",
    ),
  );
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: `Express $f(x)=${disp}$ in the form $f(x)=a(x-r_1)(x-r_2)$ (factorised form).`,
    steps,
    finalAnswer: `$f(x)=${fact}$`,
    commonErrors: [
      "Forgetting the leading coefficient $a$ when it is not 1.",
      "Sign errors when choosing the two numbers.",
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Vertex form conversions                                             */
/* ------------------------------------------------------------------ */

/** Standard form -> vertex form a(x-h)^2+k by completing the square. */
export function stdToVertexForm(spec: {
  id: string;
  difficulty: Difficulty;
  a: number | Frac;
  b: number | Frac;
  c: number | Frac;
  exprDisplay?: string;
  varName?: string;
}): Question {
  const av = typeof spec.a === "number" ? fr(spec.a) : spec.a;
  const bv = typeof spec.b === "number" ? fr(spec.b) : spec.b;
  const cv = typeof spec.c === "number" ? fr(spec.c) : spec.c;
  const v: Vertex = toVertex(av, bv, cv);
  const disp = spec.exprDisplay ?? polyTex({ a: av, b: bv, c: cv });
  const vname = spec.varName ?? "x";
  const vt = vertexTex(v, vname);
  const hS = ftex(v.h);
  const kS = ftex(v.k);
  const steps: MarkStep[] = [];
  if (!feq(av, fOne)) {
    steps.push(
      qst(
        "Factor the coefficient of $x^2$ out of the first two terms.",
        `${disp}=${ftex(av)}\\left(${vname}^2+${ftex(fdiv(bv, av))}${vname}\\right)+${ftex(cv)}`,
        "M",
      ),
    );
  }
  steps.push(
    qst(
      "Halve the coefficient of $x$ to find $h$, then compute $k=c-ah^2$.",
      `h=-\\frac{b}{2a}=${hS},\\quad k=c-ah^2=${kS}`,
      "M",
    ),
  );
  steps.push(qst("Write in vertex form $a(x-h)^2+k$.", `${disp}=${vt}`, "A"));
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: `Express $f(x)=${disp}$ in the form $f(x)=a(${vname}-h)^2+k$ by completing the square.`,
    steps,
    finalAnswer: `$f(x)=${vt}$`,
    commonErrors: [
      "Forgetting to multiply the bracket term back by $a$ when $a\\ne1$.",
      "Sign error in $h=-\\frac{b}{2a}$.",
    ],
  });
}

/** Vertex form a(x-h)^2+k -> standard form. */
export function vertexToStdForm(spec: {
  id: string;
  difficulty: Difficulty;
  v: Vertex;
  exprDisplay?: string;
  varName?: string;
}): Question {
  const vname = spec.varName ?? "x";
  const disp = spec.exprDisplay ?? vertexTex(spec.v, vname);
  const p = vertexToStd(spec.v);
  const pDisp = { ...p };
  // render poly with varName
  const polyStr = polyTex(pDisp).replaceAll("x", vname);
  const aS = feq(spec.v.A, fOne)
    ? ""
    : feq(spec.v.A, fneg(fOne))
      ? "-"
      : ftex(spec.v.A);
  const h = spec.v.h;
  const hAbs = h.n > 0 ? h : fneg(h);
  const cross = fmul(fr(2), h);
  const crossS =
    cross.n === 0
      ? ""
      : `${cross.n > 0 ? "+" : "-"}${ftex(cross.n > 0 ? cross : fneg(cross))}${vname}`;
  const h2 = fmul(h, h);
  const h2S = h2.n === 0 ? "" : `+${ftex(h2)}`;
  const steps: MarkStep[] = [];
  steps.push(
    qst(
      "Expand the squared bracket.",
      `(${vname}${h.n > 0 ? "-" : "+"}${ftex(hAbs)})^2=${vname}^2${crossS}${h2S}`,
      "M",
    ),
  );
  steps.push(
    qst(
      "Multiply by $a$ and add $k$, then collect like terms.",
      `${disp}=${polyStr}`,
      "M",
    ),
  );
  steps.push(qst("State the standard form.", polyStr, "A"));
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: `Expand $f(x)=${disp}$ into standard form $ax^2+bx+c$.`,
    steps,
    finalAnswer: `$f(x)=${polyStr}$`,
  });
}

/* ------------------------------------------------------------------ */
/* Constructing functions from conditions                              */
/* ------------------------------------------------------------------ */

export type FracIn = number | Frac;
const F = (x: FracIn): Frac => (typeof x === "number" ? fr(x) : x);

/** Vertex -> expanded standard coefficients. */
function vStd(v: Vertex): Poly2 {
  return vertexToStd(v);
}

function polyStdString(p: Poly2, vname = "x"): string {
  return polyTex(p).replaceAll("x", vname);
}

/** Roots r1,r2 and leading coefficient a (optionally fixed by a point). */
export function fromRoots(spec: {
  id: string;
  difficulty: Difficulty;
  r1: FracIn;
  r2: FracIn;
  /** Point (x0,y0) the parabola passes through; omit to use a given a. */
  a?: FracIn;
  point?: [FracIn, FracIn];
  ask?: "factorised" | "standard" | "vertex" | "all";
}): Question {
  const r1 = F(spec.r1),
    r2 = F(spec.r2);
  let a: Frac;
  const steps: MarkStep[] = [];
  const factBase = `(${linFactorTex(EX, r1)})(${linFactorTex(EX, r2)})`;
  if (spec.point) {
    const [x0, y0] = [F(spec.point[0]), F(spec.point[1])];
    const denom = fmul(fsub(x0, r1), fsub(x0, r2));
    a = fdiv(y0, denom);
    steps.push(
      qst(
        "Write the function in factorised form with unknown leading coefficient.",
        `f(x)=a${factBase}`,
        "M",
      ),
    );
    steps.push(
      qst(
        `Substitute the point $(${ftex(x0)},${ftex(y0)})$ to find $a$.`,
        `a\\cdot(${ftex(fsub(x0, r1))})(${ftex(fsub(x0, r2))})=${ftex(y0)} \\Rightarrow a=${ftex(a)}`,
        "M",
      ),
    );
  } else {
    a = F(spec.a ?? 1);
    steps.push(
      qst(
        "Write the function in factorised form using the given roots and leading coefficient.",
        `f(x)=${feq(a, fOne) ? "" : ftex(a)}${factBase}`,
        "M",
      ),
    );
  }
  const p = { a, b: fmul(fneg(a), fadd(r1, r2)), c: fmul(a, fmul(r1, r2)) };
  const factTex = `${feq(a, fOne) ? "" : feq(a, fneg(fOne)) ? "-" : ftex(a)}${factBase}`;
  const stdTex = polyStdString(p);
  const mid = fdiv(fadd(r1, r2), fr(2));
  const v: Vertex = {
    A: a,
    h: mid,
    k: fmul(a, fmul(fsub(mid, r1), fsub(mid, r2))),
  };
  const ask = spec.ask ?? "all";
  const answers: string[] = [];
  if (ask === "factorised" || ask === "all") {
    steps.push(qst("State the factorised form.", `f(x)=${factTex}`, "A"));
    answers.push(`factorised: $f(x)=${factTex}$`);
  }
  if (ask === "standard" || ask === "all") {
    steps.push(qst("Expand to standard form.", `f(x)=${stdTex}`, "A"));
    answers.push(`standard: $f(x)=${stdTex}$`);
  }
  if (ask === "vertex" || ask === "all") {
    steps.push(
      qst(
        "Convert to vertex form using $h=\\frac{r_1+r_2}{2}$.",
        `f(x)=${vertexTex(v)}`,
        "A",
      ),
    );
    answers.push(`vertex: $f(x)=${vertexTex(v)}$`);
  }
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: "Construct the quadratic function from the given conditions.",
    steps,
    finalAnswer: answers.join(" \\quad "),
  });
}

/** Vertex (h,k) and leading coefficient a (optionally fixed by a point). */
export function fromVertex(spec: {
  id: string;
  difficulty: Difficulty;
  h: FracIn;
  k: FracIn;
  a?: FracIn;
  point?: [FracIn, FracIn];
  ask?: "vertex" | "standard" | "roots" | "all";
}): Question {
  const h = F(spec.h),
    k = F(spec.k);
  let a: Frac;
  const steps: MarkStep[] = [];
  const vt0 = vertexTex({ A: fOne, h, k });
  if (spec.point) {
    const [x0, y0] = [F(spec.point[0]), F(spec.point[1])];
    const dx = fsub(x0, h);
    a = fdiv(fsub(y0, k), fmul(dx, dx));
    steps.push(
      qst(
        "Write the function in vertex form with unknown $a$.",
        `f(x)=a${vt0}`,
        "M",
      ),
    );
    steps.push(
      qst(
        `Substitute the point $(${ftex(x0)},${ftex(y0)})$ to find $a$.`,
        `a(${ftex(dx)})^2+k=${ftex(y0)} \\Rightarrow a=${ftex(a)}`,
        "M",
      ),
    );
  } else {
    a = F(spec.a ?? 1);
    steps.push(
      qst(
        "Write the function in vertex form.",
        `f(x)=${vertexTex({ A: a, h, k })}`,
        "M",
      ),
    );
  }
  const v: Vertex = { A: a, h, k };
  const p = vStd(v);
  const stdTex = polyStdString(p);
  const ask = spec.ask ?? "all";
  const answers: string[] = [];
  if (ask === "vertex" || ask === "all") {
    answers.push(`vertex: $f(x)=${vertexTex(v)}$`);
  }
  if (ask === "standard" || ask === "all") {
    steps.push(qst("Expand to standard form.", `f(x)=${stdTex}`, "A"));
    answers.push(`standard: $f(x)=${stdTex}$`);
  }
  if (ask === "roots" || ask === "all") {
    const rt = rootsOf(p.a, p.b, p.c);
    steps.push(qst("Solve $f(x)=0$ for the roots.", rootsAnswer(rt), "A"));
    answers.push(`roots: ${rootsAnswer(rt)}`);
  }
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: "Construct the quadratic function from the given conditions.",
    steps,
    finalAnswer: answers.join(" \\quad "),
  });
}

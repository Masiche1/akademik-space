import type { Difficulty, MarkStep, Question } from "../../types.ts";
import { mkQuestion, qstep } from "./unit-2/quadratics.ts";

/* ------------------------------------------------------------------ */
/* Exact rational arithmetic                                           */
/* ------------------------------------------------------------------ */

export type Frac = { n: number; d: number };

const igcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : igcd(b, a % b);

export function fr(n: number, d = 1): Frac {
  if (d === 0) throw new Error("zero denominator");
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = igcd(Math.abs(n), d) || 1;
  return { n: n / g, d: d / g };
}

export const fadd = (a: Frac, b: Frac): Frac =>
  fr(a.n * b.d + b.n * a.d, a.d * b.d);
export const fsub = (a: Frac, b: Frac): Frac =>
  fr(a.n * b.d - b.n * a.d, a.d * b.d);
export const fmul = (a: Frac, b: Frac): Frac => fr(a.n * b.n, a.d * b.d);
export const fdiv = (a: Frac, b: Frac): Frac => {
  if (b.n === 0) throw new Error("division by zero");
  return fr(a.n * b.d, a.d * b.n);
};
export const fneg = (a: Frac): Frac => ({ n: -a.n, d: a.d });
export const feq = (a: Frac, b: Frac): boolean => a.n === b.n && a.d === b.d;
export const fIsInt = (a: Frac): boolean => a.d === 1;
export const fZero = fr(0);
export const fOne = fr(1);

/** LaTeX for a fraction/integer, e.g. "3", "\\frac{1}{2}", "-\\frac{3}{4}". */
export function ftex(a: Frac): string {
  if (a.d === 1) return `${a.n}`;
  if (a.n < 0) return `-\\frac{${-a.n}}{${a.d}}`;
  return `\\frac{${a.n}}{${a.d}}`;
}

/** ftex wrapped for use inside products/powers: negatives and fractions get \left( \right). */
export function ftexP(a: Frac): string {
  const t = ftex(a);
  return a.n < 0 || a.d !== 1 ? `\\left(${t}\\right)` : t;
}

/* ------------------------------------------------------------------ */
/* Expression AST                                                      */
/* ------------------------------------------------------------------ */

export type Expr =
  | { k: "n"; v: Frac }
  | { k: "v"; name: "x" | "y" }
  | { k: "add"; ts: Expr[] }
  | { k: "mul"; fs: Expr[] }
  | { k: "neg"; e: Expr }
  | { k: "pow"; b: Expr; n: number };

export const EN = (v: number | Frac): Expr => ({
  k: "n",
  v: typeof v === "number" ? fr(v) : v,
});
export const EX: Expr = { k: "v", name: "x" };
export const EY: Expr = { k: "v", name: "y" };

function isZero(e: Expr): boolean {
  return e.k === "n" && e.v.n === 0;
}
function isOne(e: Expr): boolean {
  return e.k === "n" && e.v.n === 1 && e.v.d === 1;
}
function isNegOne(e: Expr): boolean {
  return e.k === "n" && e.v.n === -1 && e.v.d === 1;
}
function isNum(e: Expr): e is Extract<Expr, { k: "n" }> {
  return e.k === "n";
}
function isCompound(e: Expr): boolean {
  return e.k === "add" || e.k === "mul" || e.k === "pow" || e.k === "neg";
}

/** Simplifying constructors. */
export function addS(...ts: Expr[]): Expr {
  const flat = ts
    .flatMap((t) => (t.k === "add" ? t.ts : [t]))
    .filter((t) => !isZero(t));
  if (flat.length === 0) return EN(0);
  if (flat.length === 1) return flat[0];
  return { k: "add", ts: flat };
}
export function mulS(...fs: Expr[]): Expr {
  const flat = fs.flatMap((f) => (f.k === "mul" ? f.fs : [f]));
  if (flat.some(isZero)) return EN(0);
  const kept = flat.filter((f) => !isOne(f));
  if (kept.length === 0) return EN(1);
  if (kept.length === 1) return kept[0];
  // combine numeric constants
  const nums = kept.filter(isNum);
  const rest = kept.filter((f) => !isNum(f));
  if (nums.length > 1) {
    const prod = nums.reduce<Frac>(
      (acc, f) => fmul(acc, (f as Extract<Expr, { k: "n" }>).v),
      fOne,
    );
    return mulS(EN(prod), ...rest);
  }
  if (nums.length === 1 && rest.length === 0) return nums[0];
  return { k: "mul", fs: [...nums, ...rest] };
}
export function negS(e: Expr): Expr {
  if (isNum(e)) return EN(fneg(e.v));
  if (e.k === "neg") return e.e;
  return { k: "neg", e };
}
export function pwS(b: Expr, n: number): Expr {
  if (n === 1) return b;
  if (isNum(b)) return EN(powFrac(b.v, n));
  return { k: "pow", b, n };
}
export function powFrac(a: Frac, n: number): Frac {
  let r = fr(1);
  for (let i = 0; i < n; i++) r = fmul(r, a);
  return r;
}

/** Linear expression p*x + q (p,q fractions). */
export function linX(p: number | Frac, q: number | Frac = 0): Expr {
  const pv = typeof p === "number" ? fr(p) : p;
  const qv = typeof q === "number" ? fr(q) : q;
  const terms: Expr[] = [];
  if (pv.n !== 0) terms.push(mulS(EN(pv), EX));
  if (qv.n !== 0) terms.push(EN(qv));
  return addS(...terms);
}
/** Quadratic a*x^2 + b*x + c. */
export function polyX(
  a: number | Frac,
  b: number | Frac = 0,
  c: number | Frac = 0,
): Expr {
  const av = typeof a === "number" ? fr(a) : a;
  const bv = typeof b === "number" ? fr(b) : b;
  const cv = typeof c === "number" ? fr(c) : c;
  return addS(mulS(EN(av), pwS(EX, 2)), mulS(EN(bv), EX), EN(cv));
}
/** General bivariate quadratic ax^2+bxy+cy^2+dx+ey+f. */
export function polyXY(t: {
  x2?: number;
  xy?: number;
  y2?: number;
  x?: number;
  y?: number;
  c?: number;
}): Expr {
  const mk = (coef: number | undefined, e: Expr) =>
    coef ? mulS(EN(coef), e) : EN(0);
  return addS(
    mk(t.x2, pwS(EX, 2)),
    mk(t.xy, mulS(EX, EY)),
    mk(t.y2, pwS(EY, 2)),
    mk(t.x, EX),
    mk(t.y, EY),
    EN(t.c ?? 0),
  );
}

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

/** Split a term into sign + unsigned expression for "a - b" style rendering. */
function splitSign(e: Expr): { neg: boolean; e: Expr } {
  if (e.k === "neg") return { neg: true, e: e.e };
  if (isNum(e) && e.v.n < 0) return { neg: true, e: EN(fneg(e.v)) };
  if (e.k === "mul") {
    const first = e.fs[0];
    if (isNum(first) && first.v.n < 0) {
      return { neg: true, e: mulS(EN(fneg(first.v)), ...e.fs.slice(1)) };
    }
  }
  return { neg: false, e };
}

function exprTexInner(e: Expr, ctx: "top" | "inner" = "top"): string {
  switch (e.k) {
    case "n": {
      const t = ftex(e.v);
      if (ctx === "inner" && (e.v.n < 0 || e.v.d !== 1))
        return `\\left(${t}\\right)`;
      return t;
    }
    case "v":
      return e.name;
    case "neg":
      return `-${exprTexInner(e.e, "inner")}`;
    case "pow": {
      const base =
        isCompound(e.b) || (isNum(e.b) && (e.b.v.n < 0 || e.b.v.d !== 1))
          ? `\\left(${exprTexInner(e.b)}\\right)`
          : exprTexInner(e.b);
      return `${base}^{${e.n}}`;
    }
    case "mul": {
      const fs = [...e.fs];
      // pull a leading negative numeric coefficient out front: -2x not (-2)x
      let lead = "";
      const firstNum = fs.findIndex(isNum);
      if (firstNum >= 0 && fs[firstNum].v.n < 0) {
        lead = "-";
        fs[firstNum] = EN(fneg((fs[firstNum] as Extract<Expr, { k: "n" }>).v));
      }
      const kept = fs.filter((f) => !isOne(f));
      const parts = kept.map((f) => {
        if (
          f.k === "add" ||
          f.k === "neg" ||
          (f.k === "pow" && f.b.k === "add")
        )
          return `\\left(${exprTexInner(f)}\\right)`;
        if (isNum(f) && (f.v.n < 0 || f.v.d !== 1))
          return `\\left(${ftex(f.v)}\\right)`;
        return exprTexInner(f, "inner");
      });
      const body = parts.join("");
      return `${lead}${body}`;
    }
    case "add": {
      const [first, ...rest] = e.ts;
      let out = exprTexInner(first);
      for (const t of rest) {
        const s = splitSign(t);
        out += s.neg
          ? `-${exprTexInner(s.e, "inner")}`
          : `+${exprTexInner(t, "inner")}`;
      }
      return out;
    }
  }
}

/** LaTeX for an expression (vars x,y). */
export function exprTex(e: Expr): string {
  return exprTexInner(e);
}

/** LaTeX for a substituted expression: mul factors joined by \cdot so e.g. 3·3² is unambiguous. */
function subTexInner(e: Expr): string {
  switch (e.k) {
    case "n": {
      const t = ftex(e.v);
      return e.v.n < 0 || e.v.d !== 1 ? `\\left(${t}\\right)` : t;
    }
    case "v":
      return e.name;
    case "neg": {
      const inner = subTexInner(e.e);
      return `-${isCompound(e.e) ? `\\left(${inner}\\right)` : inner}`;
    }
    case "pow": {
      const base = isCompound(e.b)
        ? `\\left(${subTexInner(e.b)}\\right)`
        : subTexInner(e.b);
      return `${base}^{${e.n}}`;
    }
    case "mul":
      return e.fs.map(subTexInner).join("\\cdot ");
    case "add": {
      const [first, ...rest] = e.ts;
      let out = subTexInner(first);
      for (const t of rest) {
        const s = splitSign(t);
        out += s.neg ? `-${subTexInner(s.e)}` : `+${subTexInner(t)}`;
      }
      return out;
    }
  }
}
export function substitutedTex(e: Expr): string {
  return subTexInner(e);
}

/* ------------------------------------------------------------------ */
/* Evaluation with trace                                               */
/* ------------------------------------------------------------------ */

export type Env = { x?: Frac; y?: Frac };

/** Replace variables by numeric values, preserving tree structure for tracing. */
function substitute(e: Expr, env: Env): Expr {
  switch (e.k) {
    case "n":
      return e;
    case "v": {
      const val = env[e.name];
      if (!val) throw new Error(`missing value for ${e.name}`);
      return EN(val);
    }
    case "neg":
      return { k: "neg", e: substitute(e.e, env) };
    case "add":
      return { k: "add", ts: e.ts.map((t) => substitute(t, env)) };
    case "mul":
      return { k: "mul", fs: e.fs.map((f) => substitute(f, env)) };
    case "pow":
      return { k: "pow", b: substitute(e.b, env), n: e.n };
  }
}

/**
 * Evaluate an expression, returning the exact value plus a list of
 * working lines (LaTeX) showing each intermediate evaluation, post-order.
 */
export function evalTrace(
  e: Expr,
  env: Env,
): { value: Frac; lines: string[]; substituted: Expr } {
  const sub = substitute(e, env);
  const lines: string[] = [];
  const values = new Map<Expr, Frac>();

  const valOf = (x: Expr): Frac => {
    const v = values.get(x);
    if (v === undefined) throw new Error("evalTrace: value not computed");
    return v;
  };
  /** Number formatted for use inside a product/power: parens when negative or fractional. */
  const numTex = (v: Frac): string => {
    const t = ftex(v);
    return v.n < 0 || v.d !== 1 ? `\\left(${t}\\right)` : t;
  };
  const absTex = (v: Frac): string => ftex(v.n < 0 ? fneg(v) : v);

  // render a node for a working line using computed child values
  const renderFactor = (x: Expr): string => numTex(valOf(x));
  const renderTerm = (x: Expr, first: boolean): string => {
    const v = valOf(x);
    if (v.n < 0) return `-${absTex(v)}`;
    return `${first ? "" : "+"}${ftex(v)}`;
  };
  const render = (node: Expr): string => {
    switch (node.k) {
      case "n":
        return ftex(node.v);
      case "v":
        return node.name;
      case "neg":
        return `-${renderFactor(node.e)}`;
      case "pow":
        return `${numTex(valOf(node.b))}^{${node.n}}`;
      case "mul":
        return node.fs.map(renderFactor).join("\\cdot");
      case "add": {
        const [f, ...r] = node.ts;
        let s = renderTerm(f, true);
        for (const t of r) s += renderTerm(t, false);
        return s;
      }
    }
  };

  const walk = (node: Expr): Frac => {
    let v: Frac;
    switch (node.k) {
      case "n":
        v = node.v;
        break;
      case "v":
        throw new Error("unsubstituted var");
      case "neg":
        v = fneg(walk(node.e));
        break;
      case "add":
        v = node.ts.map(walk).reduce(fadd, fZero);
        break;
      case "mul":
        v = node.fs.map(walk).reduce(fmul, fOne);
        break;
      case "pow":
        v = powFrac(walk(node.b), node.n);
        break;
    }
    values.set(node, v);
    if (node.k === "add" || node.k === "mul" || node.k === "pow") {
      lines.push(`${render(node)}=${ftex(v)}`);
    }
    return v;
  };

  const value = walk(sub);
  if (sub.k === "neg" || sub.k === "n")
    lines.push(`${render(sub)}=${ftex(value)}`);
  return { value, lines, substituted: sub };
}

/* ------------------------------------------------------------------ */
/* Polynomial expansion (single variable x, degree <= 2)               */
/* ------------------------------------------------------------------ */

export type Poly2 = { a: Frac; b: Frac; c: Frac }; // a x^2 + b x + c

function polyAdd(p: Poly2, q: Poly2): Poly2 {
  return { a: fadd(p.a, q.a), b: fadd(p.b, q.b), c: fadd(p.c, q.c) };
}
function polyScale(p: Poly2, s: Frac): Poly2 {
  return { a: fmul(p.a, s), b: fmul(p.b, s), c: fmul(p.c, s) };
}
/** Multiply two degree<=2 polys; returns null if the product has degree > 2. */
function polyMul(p: Poly2, q: Poly2): Poly2 | null {
  const pc = [p.c, p.b, p.a];
  const qc = [q.c, q.b, q.a];
  const out: Frac[] = [fZero, fZero, fZero, fZero, fZero];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      out[i + j] = fadd(out[i + j], fmul(pc[i], qc[j]));
  if (out[3].n !== 0 || out[4].n !== 0) return null;
  return { a: out[2], b: out[1], c: out[0] };
}

/** Expand an expression in x to coefficients (degree <= 2). Returns null if unsupported. */
export function polyOf(e: Expr): Poly2 | null {
  switch (e.k) {
    case "n":
      return { a: fZero, b: fZero, c: e.v };
    case "v":
      return e.name === "x" ? { a: fZero, b: fOne, c: fZero } : null;
    case "neg": {
      const p = polyOf(e.e);
      return p ? polyScale(p, fr(-1)) : null;
    }
    case "add": {
      let r: Poly2 = { a: fZero, b: fZero, c: fZero };
      for (const t of e.ts) {
        const p = polyOf(t);
        if (!p) return null;
        r = polyAdd(r, p);
      }
      return r;
    }
    case "mul": {
      let acc: Poly2 = { a: fZero, b: fZero, c: fOne };
      for (const f of e.fs) {
        if (isNum(f)) {
          acc = polyScale(acc, f.v);
          continue;
        }
        const pf = polyOf(f);
        if (!pf) return null;
        const prod = polyMul(acc, pf);
        if (!prod) return null;
        acc = prod;
      }
      return acc;
    }
    case "pow": {
      if (e.n !== 2) return null;
      const bp = polyOf(e.b);
      if (!bp) return null;
      return polyMul(bp, bp);
    }
  }
}

/** LaTeX for a x^2+b x+c with nice sign handling. */
export function polyTex(p: Poly2): string {
  const terms: string[] = [];
  if (p.a.n !== 0) {
    if (feq(p.a, fOne)) terms.push("x^2");
    else if (feq(p.a, fneg(fOne))) terms.push("-x^2");
    else terms.push(`${ftex(p.a)}x^2`);
  }
  if (p.b.n !== 0) {
    if (feq(p.b, fOne)) terms.push("x");
    else if (feq(p.b, fneg(fOne))) terms.push("-x");
    else terms.push(`${ftex(p.b)}x`);
  }
  if (p.c.n !== 0 || terms.length === 0) terms.push(ftex(p.c));
  // join with signs
  let out = "";
  terms.forEach((t, i) => {
    if (i === 0) {
      out = t.startsWith("-") ? `-${t.slice(1)}` : t;
      return;
    }
    out += t.startsWith("-") ? `-${t.slice(1)}` : `+${t}`;
  });
  return out;
}

/* ------------------------------------------------------------------ */
/* Quadratic forms                                                     */
/* ------------------------------------------------------------------ */

export type Roots =
  | { kind: "none" } // D < 0
  | { kind: "repeat"; r: Frac } // D = 0
  | { kind: "rational"; r1: Frac; r2: Frac } // two rational roots
  | { kind: "surd"; u: Frac; v: Frac; w: Frac }; // u ± v√w, v>0

const isSquareInt = (n: number): number | null => {
  if (n < 0) return null;
  const r = Math.round(Math.sqrt(n));
  return r * r === n ? r : null;
};
const isSquareFrac = (f: Frac): Frac | null => {
  const sn = isSquareInt(Math.abs(f.n));
  const sd = isSquareInt(f.d);
  if (sn === null || sd === null) return null;
  const r = fr(sn, sd);
  return f.n < 0 ? null : r;
};

/** Roots of a x^2 + b x + c = 0 with exact arithmetic (a,b,c fractions). */
export function rootsOf(a: Frac, b: Frac, c: Frac): Roots {
  const D = fsub(fmul(b, b), fmul(fr(4), fmul(a, c)));
  if (D.n < 0) return { kind: "none" };
  const sq = isSquareFrac(D);
  const denom = fmul(fr(2), a);
  if (sq) {
    const r1 = fdiv(fadd(fneg(b), sq), denom);
    const r2 = fdiv(fsub(fneg(b), sq), denom);
    if (feq(r1, r2)) return { kind: "repeat", r: r1 };
    // order them
    const [lo, hi] = fcmp(r1, r2) <= 0 ? [r1, r2] : [r2, r1];
    return { kind: "rational", r1: lo, r2: hi };
  }
  // surd: write sqrt(D) = v*sqrt(w) with w squarefree
  const extract = (m: number): { coef: number; rad: number } => {
    let coef = 1,
      rad = Math.abs(m);
    for (let d = 2; d * d <= rad; d++) {
      while (rad % (d * d) === 0) {
        rad /= d * d;
        coef *= d;
      }
    }
    return { coef, rad };
  };
  const en = extract(D.n),
    ed = extract(D.d);
  // D = (en.coef/ed.coef)^2 * (en.rad/ed.rad); sqrt(D) = en.coef/(ed.coef*ed.rad) * sqrt(en.rad*ed.rad)
  const e2 = extract(en.rad * ed.rad);
  const sqrtDCoef = fr(en.coef * e2.coef, ed.coef * ed.rad);
  const u = fdiv(fneg(b), denom);
  const v = fdiv(sqrtDCoef, denom); // coefficient of sqrt(w) in each root
  return { kind: "surd", u, v, w: fr(e2.rad) };
}

function fcmp(a: Frac, b: Frac): number {
  return a.n * b.d - b.n * a.d;
}

/** LaTeX for a root (Frac or surd pair). */
export function rootTex(r: Frac): string {
  return ftex(r);
}

/** The two surd roots u−v√w and u+v√w as LaTeX strings (v may be negative; normalised). */
export function surdPairTex(
  rt: Extract<Roots, { kind: "surd" }>,
): [string, string] {
  const mag = rt.v.n < 0 ? fneg(rt.v) : rt.v;
  const rad = rt.w.n === 1 ? "" : `\\sqrt{${rt.w.n}}`;
  let term = mag.n === 1 && mag.d === 1 ? rad : `${ftex(mag)}${rad}`;
  if (term === "") term = "1";
  const mk = (sgn: "-" | "+"): string =>
    rt.u.n === 0
      ? `${sgn === "-" ? "-" : ""}${term}`
      : `${ftex(rt.u)}${sgn}${term}`;
  return [mk("-"), mk("+")];
}

export function surdRootsTex(rt: Extract<Roots, { kind: "surd" }>): string {
  const [r1, r2] = surdPairTex(rt);
  return `x=${r1} \\text{ or } x=${r2}`;
}

export function rootsAnswer(rt: Roots): string {
  switch (rt.kind) {
    case "none":
      return "\\text{no real roots}";
    case "repeat":
      return `x=${ftex(rt.r)}`;
    case "rational":
      return `x=${ftex(rt.r1)} \\text{ or } x=${ftex(rt.r2)}`;
    case "surd":
      return surdRootsTex(rt);
  }
}

/* ------------------------------------------------------------------ */
/* Vertex form  f(x) = A(x - h)^2 + k                                   */
/* ------------------------------------------------------------------ */

export type Vertex = { A: Frac; h: Frac; k: Frac };

/** Convert a x^2+b x+c to vertex form. */
export function toVertex(a: Frac, b: Frac, c: Frac): Vertex {
  const h = fdiv(fneg(b), fmul(fr(2), a));
  const k = fsub(c, fmul(a, fmul(h, h)));
  return { A: a, h, k };
}

/** Vertex form -> standard coefficients. */
export function vertexToStd(v: Vertex): Poly2 {
  // A(x-h)^2 + k = A x^2 - 2Ah x + (A h^2 + k)
  return {
    a: v.A,
    b: fmul(fr(-2), fmul(v.A, v.h)),
    c: fadd(fmul(v.A, fmul(v.h, v.h)), v.k),
  };
}

/** LaTeX for vertex form A(x-h)^2+k with clean signs. */
export function vertexTex(v: Vertex, varName = "x"): string {
  const aTex = feq(v.A, fOne)
    ? ""
    : feq(v.A, fneg(fOne))
      ? "-"
      : `${ftex(v.A)}`;
  const hTerm =
    v.h.n === 0
      ? varName
      : v.h.n > 0
        ? `(${varName}-${ftex(v.h)})`
        : `(${varName}+${ftex(fneg(v.h))})`;
  let out = `${aTex}${hTerm}^2`;
  if (v.k.n !== 0) out += v.k.n > 0 ? `+${ftex(v.k)}` : `-${ftex(fneg(v.k))}`;
  if (out.startsWith("-")) return `-${out.slice(1)}`;
  return out;
}

/* ------------------------------------------------------------------ */
/* Standard polynomial helpers                                         */
/* ------------------------------------------------------------------ */

export function stdToVertexTex(p: Poly2): string {
  return vertexTex(toVertex(p.a, p.b, p.c));
}

/** Roots -> factorised form a(x-r1)(x-r2) LaTeX (rational roots only). */
export function factorisedTex(p: Poly2): string | null {
  const rt = rootsOf(p.a, p.b, p.c);
  const aTex = feq(p.a, fOne)
    ? ""
    : feq(p.a, fneg(fOne))
      ? "-"
      : `${ftex(p.a)}`;
  if (rt.kind === "repeat")
    return `${aTex}\\left(${linFactorTex(EX, rt.r)}\\right)^2`;
  if (rt.kind !== "rational") return null;
  const f1 = linFactorTex(EX, rt.r1);
  const f2 = linFactorTex(EX, rt.r2);
  if (feq(rt.r1, rt.r2)) return `${aTex}\\left(${f1}\\right)^2`;
  return `${aTex}(${f1})(${f2})`;
}

/** (x - r) as LaTeX, e.g. "x-3", "x+2", "x-\\frac{1}{2}". */
export function linFactorTex(v: Expr, r: Frac): string {
  if (r.n === 0) return exprTex(v);
  const rt = ftex(r);
  return r.n > 0 ? `${exprTex(v)}-${rt}` : `${exprTex(v)}+${ftex(fneg(r))}`;
}

/* ------------------------------------------------------------------ */
/* Quadratic inequality solver                                         */
/* ------------------------------------------------------------------ */

export type IneqOp = "<" | "<=" | ">" | ">=";

export type IneqResult = {
  /** Solution set in x=... form, e.g. "x<2 \\text{ or } x>5" or "2\\le x\\le5". */
  solution: string;
  /** Interval-notation flavour. */
  interval: string;
  /** One-line nature description for the markscheme. */
  analysis: string;
  /** Critical values tex (roots), for the working. */
  critical: string;
  /** Whether equality is included. */
  includesRoots: boolean;
  /** True when there are no real roots (sign never changes). */
  noRealRoots: boolean;
};

/**
 * Solve a x^2 + b x + c  op  0.
 * Returns solution description; caller builds markscheme steps.
 */
export function solveInequality(
  a: Frac,
  b: Frac,
  c: Frac,
  op: IneqOp,
): IneqResult {
  const rt = rootsOf(a, b, c);
  const le = op === "<=" || op === ">=";
  const positive = op === ">" || op === ">=";
  const polyTexStr = polyTex({ a, b, c });

  if (rt.kind === "none") {
    // p(x) never zero; sign = sign of a
    const alwaysPos = a.n > 0;
    const satisfied = alwaysPos ? positive : !positive;
    return {
      solution: satisfied ? "x \\in \\mathbb{R}" : "\\text{no solution}",
      interval: satisfied ? "(-\\infty,\\infty)" : "\\varnothing",
      analysis: `The discriminant is negative, so the parabola never crosses the $x$-axis and lies entirely ${alwaysPos ? "above" : "below"} it; $${polyTexStr}$ is ${alwaysPos ? "always positive" : "always negative"}.`,
      critical: "\\text{none (no real roots)}",
      includesRoots: false,
      noRealRoots: true,
    };
  }

  if (rt.kind === "repeat") {
    const r = ftex(rt.r);
    const aPos = a.n > 0;
    // p = a(x-r)^2 : sign = sign(a) except zero at r
    let solution: string;
    if (op === ">=") solution = aPos ? "x \\in \\mathbb{R}" : `x=${r}`;
    else if (op === "<=") solution = aPos ? `x=${r}` : "x \\in \\mathbb{R}";
    else if (op === ">")
      solution = aPos ? `x \\ne ${r}` : "\\text{no solution}";
    else solution = aPos ? "\\text{no solution}" : `x \\ne ${r}`;
    const interval =
      op === ">=" && aPos
        ? "(-\\infty,\\infty)"
        : op === "<=" && !aPos
          ? "(-\\infty,\\infty)"
          : (op === ">" && aPos) || (op === "<" && !aPos)
            ? `(-\\infty,${r})\\cup(${r},\\infty)`
            : op === ">=" && !aPos
              ? `{${r}}`
              : op === "<=" && aPos
                ? `{${r}}`
                : "\\varnothing";
    return {
      solution,
      interval,
      analysis: `The quadratic has a repeated root $x=${r}$, so the parabola touches the $x$-axis without crossing it; $${polyTexStr}$ is ${aPos ? `positive for all $x \\ne ${r}$ and zero at $x=${r}$` : `negative for all $x \\ne ${r}$ and zero at $x=${r}$`}.`,
      critical: `x=${r}`,
      includesRoots: le,
      noRealRoots: false,
    };
  }

  // two distinct roots
  let r1t: string, r2t: string;
  if (rt.kind === "rational") {
    r1t = ftex(rt.r1);
    r2t = ftex(rt.r2);
  } else {
    [r1t, r2t] = surdPairTex(rt);
  }

  const aPos = a.n > 0;
  // upward parabola (a>0): negative between roots, positive outside; downward flips
  const betweenIsPos = !aPos;
  const outsideIsPos = aPos;
  const betweenSat = positive ? betweenIsPos : !betweenIsPos;
  const outsideSat = positive ? outsideIsPos : !outsideIsPos;

  let solution: string;
  if (betweenSat && outsideSat) {
    solution = "x \\in \\mathbb{R}";
  } else if (betweenSat) {
    solution = le ? `${r1t} \\le x \\le ${r2t}` : `${r1t} < x < ${r2t}`;
  } else if (outsideSat) {
    solution = le
      ? `x \\le ${r1t} \\text{ or } x \\ge ${r2t}`
      : `x < ${r1t} \\text{ or } x > ${r2t}`;
  } else {
    solution = "\\text{no solution}";
  }

  const interval = betweenSat
    ? le
      ? `[${r1t},${r2t}]`
      : `(${r1t},${r2t})`
    : outsideSat
      ? le
        ? `(-\\infty,${r1t}]\\cup[${r2t},\\infty)`
        : `(-\\infty,${r1t})\\cup(${r2t},\\infty)`
      : "\\varnothing";

  return {
    solution,
    interval,
    analysis: `The parabola ${aPos ? "opens upwards" : "opens downwards"} with roots $x=${r1t}$ and $x=${r2t}$, so $${polyTexStr}$ is ${aPos ? "negative between the roots and positive outside them" : "positive between the roots and negative outside them"}.`,
    critical: `x=${r1t} \\text{ and } x=${r2t}`,
    includesRoots: le,
    noRealRoots: false,
  };
}

/* ------------------------------------------------------------------ */
/* Transformations of y = x^2 (and general vertex form)               */
/* ------------------------------------------------------------------ */

export type VTransform =
  | { t: "translate"; dx: number; dy: number } // dx right, dy up
  | { t: "reflect"; axis: "x" | "y" }
  | { t: "stretch"; dir: "v" | "h"; factor: number | Frac };

export function applyTransform(v: Vertex, tr: VTransform): Vertex {
  switch (tr.t) {
    case "translate":
      return { A: v.A, h: fadd(v.h, fr(tr.dx)), k: fadd(v.k, fr(tr.dy)) };
    case "reflect":
      return tr.axis === "x"
        ? { A: fneg(v.A), h: v.h, k: fneg(v.k) }
        : { A: v.A, h: fneg(v.h), k: v.k };
    case "stretch": {
      const s = typeof tr.factor === "number" ? fr(tr.factor) : tr.factor;
      if (tr.dir === "v") return { A: fmul(v.A, s), h: v.h, k: v.k };
      // horizontal: y = A(x/s - h)^2 + k = (A/s^2)(x - s h)^2 + k
      return { A: fdiv(v.A, fmul(s, s)), h: fmul(s, v.h), k: v.k };
    }
  }
}

export const PARENT: Vertex = { A: fOne, h: fZero, k: fZero };

/** Turning point description. */
export function turningPointTex(v: Vertex): string {
  return `(${ftex(v.h)},\\ ${ftex(v.k)})`;
}

/* ------------------------------------------------------------------ */
/* Question builders                                                   */
/* ------------------------------------------------------------------ */

export type PartSpec = { label: string; prompt: string; marks: number };

const DEFAULT_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Substitution",
    statement:
      "Replace each variable by its given value, using brackets for negative or fractional values, then evaluate.",
  },
];

export function mq(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MarkStep[];
  finalAnswer: string;
  parts?: PartSpec[];
  principles?: Question["markscheme"]["principles"];
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  const fromParts = spec.parts?.reduce((s, p) => s + p.marks, 0) ?? 0;
  const fromSteps = spec.steps.reduce((s, st) => s + st.marks, 0);
  return {
    id: spec.id,
    difficulty: spec.difficulty,
    totalMarks: spec.parts ? fromParts : fromSteps,
    stem: spec.stem,
    ...(spec.parts ? { parts: spec.parts } : {}),
    response: { type: "open" },
    markscheme: {
      principles: spec.principles ?? DEFAULT_PRINCIPLES,
      steps: spec.steps,
      finalAnswer: spec.finalAnswer,
      commonErrors: spec.commonErrors ?? [
        "Substituting a negative value without brackets, e.g. writing $-3^2$ instead of $(-3)^2$.",
        "Sign errors when combining negative terms.",
      ],
      examinerNote: spec.examinerNote,
    },
  };
}

export { qstep };

const st = (
  reasoning: string,
  working: string | undefined,
  markCode: MarkStep["markCode"],
  marks = 1,
  part?: string,
): MarkStep => ({
  reasoning,
  working,
  marks,
  markCode,
  ...(part ? { part } : {}),
});
export { st as qst };

/* ------------------------------------------------------------------ */
/* Inequality question builder                                         */
/* ------------------------------------------------------------------ */

const OP_TEX: Record<IneqOp, string> = {
  "<": "<",
  "<=": "\\le",
  ">": ">",
  ">=": "\\ge",
};

export function ineqQuestion(spec: {
  id: string;
  difficulty: Difficulty;
  a: number | Frac;
  b: number | Frac;
  c: number | Frac;
  op: IneqOp;
  /** Optional rearrangement shown first, e.g. "x^2-3x>2x-8 \\Rightarrow x^2-5x+8>0". */
  rearrange?: string;
  /** "cpt" shows the completed-square form in the critical-values step. */
  method?: "auto" | "cpt";
  prompt?: string;
}): Question {
  const av = typeof spec.a === "number" ? fr(spec.a) : spec.a;
  const bv = typeof spec.b === "number" ? fr(spec.b) : spec.b;
  const cv = typeof spec.c === "number" ? fr(spec.c) : spec.c;
  const p: Poly2 = { a: av, b: bv, c: cv };
  const lhs = polyTex(p);
  const opT = OP_TEX[spec.op];
  const rt = rootsOf(av, bv, cv);
  const res = solveInequality(av, bv, cv, spec.op);

  const steps: MarkStep[] = [];
  if (spec.rearrange) {
    steps.push(
      st(
        "Rearrange so that a quadratic expression is compared with zero.",
        spec.rearrange,
        "M",
      ),
    );
  }
  steps.push(
    st(
      "Identify the quadratic expression and the inequality direction.",
      `${lhs}\\ ${opT}\\ 0`,
      "M",
    ),
  );

  if (rt.kind === "none") {
    const disc = fsub(fmul(bv, bv), fmul(fr(4), fmul(av, cv)));
    steps.push(
      st(
        "Find the critical values by solving the corresponding equation.",
        `\\Delta=b^2-4ac=${ftex(disc)}<0 \\Rightarrow \\text{no real roots}`,
        "M",
      ),
    );
  } else if (rt.kind === "repeat") {
    const fact = factorisedTex(p);
    steps.push(
      st(
        "Factorise the quadratic and note the repeated root.",
        fact
          ? `${lhs}=${fact} \\Rightarrow x=${ftex(rt.r)} \\text{ (repeated)}`
          : `${lhs}=0 \\Rightarrow x=${ftex(rt.r)}`,
        "M",
      ),
    );
  } else {
    const fact = spec.method === "cpt" ? stdToVertexTex(p) : factorisedTex(p);
    const crit =
      rt.kind === "rational"
        ? `x=${ftex(rt.r1)} \\text{ and } x=${ftex(rt.r2)}`
        : (() => {
            const [r1, r2] = surdPairTex(rt);
            return `x=${r1} \\text{ and } x=${r2}`;
          })();
    steps.push(
      st(
        spec.method === "cpt"
          ? "Complete the square, isolate the squared term and solve the boundary equations."
          : "Find the critical values by solving the corresponding equation $=0$.",
        fact
          ? `${lhs}=${fact} \\Rightarrow ${crit}`
          : `${lhs}=0 \\Rightarrow ${crit}`,
        "M",
      ),
    );
  }

  steps.push(st(res.analysis, res.critical, "R"));
  steps.push(
    st(
      res.includesRoots
        ? "State the solution, including the critical values where equality holds."
        : "State the solution, excluding the critical values.",
      `${res.solution}\\quad \\bigl(${res.interval}\\bigr)`,
      "A",
    ),
  );

  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.prompt ?? `Solve the inequality $${lhs}\\ ${opT}\\ 0$.`,
    steps,
    finalAnswer: `$${res.solution}$`,
    commonErrors: [
      "Reversing the inequality when dividing by a negative number.",
      "Forgetting that a downward-opening parabola is negative outside its roots.",
      "Including endpoints for strict inequalities or excluding them for weak ones.",
    ],
    examinerNote: `Interval notation: ${res.interval}.`,
  });
}

/* ------------------------------------------------------------------ */
/* Transformation question builders                                    */
/* ------------------------------------------------------------------ */

export function transformQuestion(spec: {
  id: string;
  difficulty: Difficulty;
  /** Description of the transformation, e.g. "a stretch of scale factor 2 parallel to the y-axis". */
  desc: string;
  tr: VTransform;
  /** Vertex of the parent/result as applicable. */
  from?: Vertex;
  prompt?: string;
}): Question {
  const from = spec.from ?? PARENT;
  const to = applyTransform(from, spec.tr);
  const steps: MarkStep[] = [
    st(
      `The parent function is $y=x^2$ with vertex $(0,0)$. Apply the transformation: ${spec.desc}.`,
      `${turningPointTex(from)} \\;\\longrightarrow\\; ${turningPointTex(to)}`,
      "M",
    ),
    st("Write the transformed function in vertex form.", vertexTex(to), "A"),
  ];
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem:
      spec.prompt ??
      `The graph of $y=x^2$ undergoes ${spec.desc}. Write the equation of the image.`,
    steps,
    finalAnswer: `$y=${vertexTex(to)}$`,
    principles: [
      {
        kind: "definition",
        name: "Transformation of $y=x^2$",
        statement:
          "Translations move the vertex; stretches scale the coefficient of $x^2$; reflections in the $x$-axis negate it.",
      },
    ],
  });
}

/** Environment description for substitution steps. */
export function envTex(env: Env): string {
  const parts: string[] = [];
  if (env.x !== undefined) parts.push(`x=${ftex(env.x)}`);
  if (env.y !== undefined) parts.push(`y=${ftex(env.y)}`);
  return parts.join(", ");
}

/* ------------------------------------------------------------------ */
/* Evaluation question generator                                       */
/* ------------------------------------------------------------------ */

export type EvalSpec = {
  id: string;
  difficulty: Difficulty;
  expr: Expr;
  /** Display LaTeX of the expression; defaults to the rendered AST. */
  exprTexStr?: string;
  env: Env;
  prompt?: string; // e.g. function name "f(2)" or plain
  fnName?: string; // e.g. "f" -> answer "f(2)=..."
  extraCommonErrors?: string[];
};

export function evalQuestion(spec: EvalSpec): Question {
  const { value, lines, substituted } = evalTrace(spec.expr, spec.env);
  const steps: MarkStep[] = [];
  steps.push(
    st(
      `Substitute ${envTex(spec.env)} into the expression.`,
      substitutedTex(substituted),
      "M",
    ),
  );
  if (lines.length > 0) {
    steps.push(
      st(
        "Evaluate each part carefully, simplifying powers and products before combining.",
        lines.join(" \\;\\; "),
        "M",
      ),
    );
  }
  const ans = spec.fnName
    ? `${spec.fnName}(${envTex(spec.env).replace(/^[a-z]=/, "")})=${ftex(value)}`
    : ftex(value);
  steps.push(st("State the exact value of the expression.", ans, "A"));
  const hasNeg =
    (spec.env.x?.n !== undefined && spec.env.x.n < 0) ||
    (spec.env.y?.n !== undefined && spec.env.y.n < 0);
  return mq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem:
      spec.prompt ??
      `Evaluate $${spec.exprTexStr ?? exprTex(spec.expr)}$ for ${envTex(spec.env)}.`,
    steps,
    finalAnswer: `$${ans}$`,
    commonErrors: [
      ...(hasNeg
        ? [
            "Squaring a negative number without brackets: $(-3)^2=9$, not $-3^2=-9$.",
          ]
        : []),
      "Arithmetic slips when a fractional substitution produces fractions inside brackets.",
      ...(spec.extraCommonErrors ?? []),
    ],
  });
}

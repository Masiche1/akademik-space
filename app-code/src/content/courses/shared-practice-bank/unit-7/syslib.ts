import {
  fr,
  fadd,
  fsub,
  fmul,
  fdiv,
  fneg,
  feq,
  ftex,
  ftexP,
  mq,
  type Frac,
} from "../quadlib.ts";
import {
  polyOfStr,
  polySub,
  monoVars,
  monoDeg,
  solveEquation,
  type Poly,
} from "../unit-6/alg6.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";

/* ================================================================== */
/* Linear systems: parsing and exact solving                           */
/* ================================================================== */

/** One linear equation in x and y: a*x + b*y = e. */
export type LinEq = { a: Frac; b: Frac; e: Frac };
export type Sys2 = { e1: LinEq; e2: LinEq };

const igcdN = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : igcdN(b, a % b);
const ilcm = (a: number, b: number): number =>
  (Math.abs(a) * Math.abs(b)) / (igcdN(a, b) || 1);

function coeffsOf(diff: Poly): { a: Frac; b: Frac; c: Frac } {
  let a = fr(0),
    b = fr(0),
    c = fr(0);
  for (const [k, coef] of diff) {
    if (k === "") {
      c = fadd(c, coef);
      continue;
    }
    const vs = monoVars(k);
    if (monoDeg(k) === 1 && vs.length === 1) {
      if (vs[0] === "x") a = fadd(a, coef);
      else if (vs[0] === "y") b = fadd(b, coef);
      else throw new Error(`linFromPoly: unexpected variable ${vs[0]}`);
    } else throw new Error(`linFromPoly: nonlinear term '${k}'`);
  }
  return { a, b, c };
}

/** Parse "ax+by=e" style text (brackets, fractions and decimals allowed). */
export function parseLin(src: string): LinEq {
  const parts = src.split("=");
  if (parts.length !== 2)
    throw new Error(`parseLin: expected one '=' in '${src}'`);
  const diff = polySub(polyOfStr(parts[0].trim()), polyOfStr(parts[1].trim()));
  const { a, b, c } = coeffsOf(diff);
  return { a, b, e: fneg(c) };
}

export function parseSys(srcs: string[]): Sys2 {
  if (srcs.length !== 2)
    throw new Error(`parseSys: expected 2 equations, got ${srcs.length}`);
  return { e1: parseLin(srcs[0]), e2: parseLin(srcs[1]) };
}

/* ---------------- solving ---------------- */

export type SysSol =
  | { kind: "unique"; x: Frac; y: Frac }
  | { kind: "none" }
  | { kind: "infinite" };

export function solveSys2(s: Sys2): SysSol {
  const { e1, e2 } = s;
  const D = fsub(fmul(e1.a, e2.b), fmul(e2.a, e1.b));
  if (D.n !== 0) {
    const x = fdiv(fsub(fmul(e1.e, e2.b), fmul(e2.e, e1.b)), D);
    const y = fdiv(fsub(fmul(e1.a, e2.e), fmul(e2.a, e1.e)), D);
    return { kind: "unique", x, y };
  }
  const dep =
    feq(fmul(e1.a, e2.b), fmul(e2.a, e1.b)) &&
    feq(fmul(e1.a, e2.e), fmul(e2.a, e1.e)) &&
    feq(fmul(e1.b, e2.e), fmul(e2.b, e1.e));
  return { kind: dep ? "infinite" : "none" };
}

/* ---------------- 3x3 systems ---------------- */

export type LinEq3 = { a: Frac; b: Frac; c: Frac; e: Frac };

export function parseLin3(src: string): LinEq3 {
  const parts = src.split("=");
  if (parts.length !== 2)
    throw new Error(`parseLin3: expected one '=' in '${src}'`);
  const diff = polySub(polyOfStr(parts[0].trim()), polyOfStr(parts[1].trim()));
  let a = fr(0),
    b = fr(0),
    c = fr(0),
    k = fr(0);
  for (const [key, coef] of diff) {
    if (key === "") {
      k = fadd(k, coef);
      continue;
    }
    const vs = monoVars(key);
    if (monoDeg(key) === 1 && vs.length === 1) {
      if (vs[0] === "x") a = fadd(a, coef);
      else if (vs[0] === "y") b = fadd(b, coef);
      else if (vs[0] === "z") c = fadd(c, coef);
      else throw new Error(`parseLin3: unexpected variable ${vs[0]}`);
    } else throw new Error(`parseLin3: nonlinear term '${key}'`);
  }
  return { a, b, c, e: fneg(k) };
}

export type Sys3Sol =
  | { kind: "unique"; v: [Frac, Frac, Frac] }
  | { kind: "none" }
  | { kind: "infinite" };

/** Gauss-Jordan elimination on a 3x4 augmented matrix. */
export function solveSys3(rows: LinEq3[]): {
  sol: Sys3Sol;
  rref: Frac[][];
} {
  const mat: Frac[][] = rows.map((r) => [r.a, r.b, r.c, r.e]);
  let r = 0;
  const pivots: number[] = [];
  for (let col = 0; col < 3 && r < 3; col++) {
    let piv = -1;
    for (let i = r; i < 3; i++)
      if (mat[i][col].n !== 0) {
        piv = i;
        break;
      }
    if (piv < 0) continue;
    [mat[r], mat[piv]] = [mat[piv], mat[r]];
    const pv = mat[r][col];
    mat[r] = mat[r].map((x) => fdiv(x, pv));
    for (let i = 0; i < 3; i++) {
      if (i === r || mat[i][col].n === 0) continue;
      const f = mat[i][col];
      mat[i] = mat[i].map((x, j) => fsub(x, fmul(f, mat[r][j])));
    }
    pivots.push(col);
    r++;
  }
  for (let i = 0; i < 3; i++) {
    if (mat[i][0].n === 0 && mat[i][1].n === 0 && mat[i][2].n === 0) {
      if (mat[i][3].n !== 0) return { sol: { kind: "none" }, rref: mat };
    }
  }
  if (pivots.length < 3) return { sol: { kind: "infinite" }, rref: mat };
  const v: Frac[] = [fr(0), fr(0), fr(0)];
  for (let i = 0; i < 3; i++) v[pivots[i]] = mat[i][3];
  return { sol: { kind: "unique", v: [v[0], v[1], v[2]] }, rref: mat };
}

/* ================================================================== */
/* LaTeX rendering                                                     */
/* ================================================================== */

const fv = (f: Frac): number => f.n / f.d;
const fabs = (f: Frac): Frac => (f.n < 0 ? fneg(f) : f);

/** Coefficient-times-variable body (always positive), e.g. "3x", "x", "\\frac{1}{2}y". */
function cvBody(c: Frac, v: string): string | null {
  if (c.n === 0) return null;
  const an = Math.abs(c.n);
  let coef: string;
  if (c.d === 1) coef = an === 1 ? "" : `${an}`;
  else coef = `\\frac{${an}}{${c.d}}`;
  return `${coef}${v}`;
}

/** Signed "ax+by" style left side (compact, no spaces). */
function signedTerms(terms: { c: Frac; v: string }[]): string {
  const parts: { neg: boolean; body: string }[] = [];
  for (const t of terms) {
    const body = cvBody(t.c, t.v);
    if (body !== null) parts.push({ neg: t.c.n < 0, body });
  }
  if (parts.length === 0) return "0";
  let out = parts[0].neg ? `-${parts[0].body}` : parts[0].body;
  for (let i = 1; i < parts.length; i++)
    out += parts[i].neg ? `-${parts[i].body}` : `+${parts[i].body}`;
  return out;
}

export function linLhsTex(a: Frac, b: Frac): string {
  return signedTerms([
    { c: a, v: "x" },
    { c: b, v: "y" },
  ]);
}

export function eqTex(l: LinEq): string {
  return `${linLhsTex(l.a, l.b)}=${ftex(l.e)}`;
}

export function sysTex(s: Sys2): string {
  return `\\begin{aligned}${eqTex(s.e1)}\\\\ ${eqTex(s.e2)}\\end{aligned}`;
}

/** Single-term equation "Ax=B"; handles sign and unit coefficients. */
function oneVarEqTex(c: Frac, v: string, rhs: Frac): string {
  if (c.n === 0) return `0=${ftex(rhs)}`;
  const an = Math.abs(c.n);
  const coef = c.d === 1 ? (an === 1 ? "" : `${an}`) : `\\frac{${an}}{${c.d}}`;
  const sign = c.n < 0 ? "-" : "";
  return `${sign}${coef}${v}=${ftex(rhs)}`;
}

/** Scale an equation so all coefficients are integers; returns the multiplier. */
function clearEq(l: LinEq): { l: LinEq; mult: Frac } {
  const L = ilcm(ilcm(l.a.d, l.b.d), l.e.d);
  if (L === 1) return { l, mult: fr(1) };
  const m = fr(L);
  return {
    l: { a: fmul(l.a, m), b: fmul(l.b, m), e: fmul(l.e, m) },
    mult: m,
  };
}

function linEq3Tex(l: LinEq3): string {
  return `${signedTerms([
    { c: l.a, v: "x" },
    { c: l.b, v: "y" },
    { c: l.c, v: "z" },
  ])}=${ftex(l.e)}`;
}

function bmatrixTex(rows: Frac[][]): string {
  return `\\begin{bmatrix}${rows
    .map((r) => r.map((x) => ftex(x)).join("&"))
    .join("\\\\")}\\end{bmatrix}`;
}

function colVecTex(vals: Frac[]): string {
  return `\\begin{bmatrix}${vals.map((v) => ftex(v)).join("\\\\")}\\end{bmatrix}`;
}

function symVecTex(names: string[]): string {
  return `\\begin{bmatrix}${names.join("\\\\")}\\end{bmatrix}`;
}

/* ================================================================== */
/* Solving-step builders                                              */
/* ================================================================== */

export const SYS_PRINCIPLES = {
  elim: [
    {
      kind: "method" as const,
      name: "Elimination method",
      statement:
        "Scale the equations so that one variable has matching coefficients, then add or subtract to eliminate it. Solve the resulting one-variable equation and back-substitute.",
    },
  ],
  sub: [
    {
      kind: "method" as const,
      name: "Substitution method",
      statement:
        "Make one variable the subject of one equation, substitute the expression into the other equation, solve for the remaining variable, then back-substitute.",
    },
  ],
  matrix: [
    {
      kind: "method" as const,
      name: "Matrix method",
      statement:
        "Write the system as $AX=B$; when $\\det A\\neq0$, the solution is $X=A^{-1}B$ with $A^{-1}=\\frac{1}{ad-bc}\\begin{bmatrix}d&-b\\\\-c&a\\end{bmatrix}$ for a $2\\times2$ matrix.",
    },
  ],
  cramer: [
    {
      kind: "method" as const,
      name: "Cramer's rule",
      statement:
        "For $AX=B$ with $D=\\det A\\neq0$: $x=\\dfrac{D_x}{D}$ and $y=\\dfrac{D_y}{D}$, where $D_x$ and $D_y$ are the determinants formed by replacing the $x$- and $y$-columns of $A$ by $B$.",
    },
  ],
  graph: [
    {
      kind: "method" as const,
      name: "Graphical method",
      statement:
        "Rewrite each equation as $y=mx+c$, plot both straight lines on the same axes, and read off the coordinates of their point of intersection — that point is the solution.",
    },
  ],
  nature: [
    {
      kind: "method" as const,
      name: "Consistency of a system",
      statement:
        "A $2\\times2$ system has a unique solution when $\\det A\\neq0$; no solution when the equations are inconsistent (parallel lines); infinitely many solutions when they are equivalent (coincident lines).",
    },
  ],
};

const pairTex = (x: Frac, y: Frac): string =>
  `(x,y)=\\left(${ftex(x)},${ftex(y)}\\right)`;

/* ---------------- elimination ---------------- */

function elimCoreSteps(s0: Sys2, sol: { x: Frac; y: Frac }): MarkStep[] {
  const c1 = clearEq(s0.e1),
    c2 = clearEq(s0.e2);
  const needClear =
    c1.mult.n !== 1 || c1.mult.d !== 1 || c2.mult.n !== 1 || c2.mult.d !== 1;
  const e1 = needClear ? c1.l : s0.e1;
  const e2 = needClear ? c2.l : s0.e2;
  const steps: MarkStep[] = [];
  if (needClear) {
    steps.push({
      reasoning:
        "Clear the fractions by multiplying each equation by the LCM of its denominators.",
      working: `${eqTex(c1.l)} \\quad ${eqTex(c2.l)}`,
      markCode: "M",
      marks: 1,
    });
  }
  const sumB = Math.abs(fv(e1.b)) + Math.abs(fv(e2.b));
  const sumA = Math.abs(fv(e1.a)) + Math.abs(fv(e2.a));
  const elimY = sumB <= sumA;
  const t1 = elimY ? e1.b : e1.a;
  const t2 = elimY ? e2.b : e2.a;
  const o1 = elimY ? e1.a : e1.b;
  const o2 = elimY ? e2.a : e2.b;
  const vElim = elimY ? "y" : "x";
  const vKeep = elimY ? "x" : "y";
  let m1: Frac, m2: Frac;
  if (t1.d === 1 && t2.d === 1) {
    const gg = igcdN(Math.abs(t1.n), Math.abs(t2.n)) || 1;
    m1 = fr(t2.n / gg);
    m2 = fr(t1.n / gg);
  } else {
    m1 = t2;
    m2 = t1;
  }
  const A = fsub(fmul(m1, o1), fmul(m2, o2));
  const E = fsub(fmul(m1, e1.e), fmul(m2, e2.e));
  const keepVal = elimY ? sol.x : sol.y;
  const elimVal = elimY ? sol.y : sol.x;
  const multTex = (m: Frac) => (feq(m, fr(1)) ? "" : `${ftex(m)}\\times`);
  steps.push({
    reasoning: `Eliminate $${vElim}$: multiply equation (1) by $${ftex(m1)}$ and equation (2) by $${ftex(m2)}$, then subtract.`,
    working: `${multTex(m1)}\\left(${eqTex(e1)}\\right)-${multTex(m2)}\\left(${eqTex(e2)}\\right)\\Rightarrow ${oneVarEqTex(A, vKeep, E)}`,
    markCode: "M",
    marks: 1,
  });
  steps.push({
    reasoning: `Solve the resulting equation for $${vKeep}$.`,
    working: `${oneVarEqTex(A, vKeep, E)} \\Rightarrow ${vKeep}=${ftex(keepVal)}`,
    markCode: "A",
    marks: 1,
  });
  // back-substitute into equation (1)
  const p = e1;
  const coeffKeep = elimY ? p.a : p.b;
  const coeffElim = elimY ? p.b : p.a;
  const constPart = fmul(coeffKeep, keepVal);
  const rhsForElim = fsub(p.e, constPart);
  const keepBody = (() => {
    const an = Math.abs(coeffKeep.n);
    if (coeffKeep.d === 1 && an === 1) return ftexP(keepVal);
    const coef = coeffKeep.d === 1 ? `${an}` : `\\frac{${an}}{${coeffKeep.d}}`;
    return `${coef}\\left(${ftexP(keepVal)}\\right)`;
  })();
  const elimBody = cvBody(coeffElim, vElim) ?? "0";
  steps.push({
    reasoning: `Substitute $${vKeep}=${ftex(keepVal)}$ into equation (1) and solve for $${vElim}$.`,
    working: `${coeffKeep.n < 0 ? "-" : ""}${keepBody}${coeffElim.n < 0 ? "-" : "+"}${elimBody}=${ftex(p.e)} \\Rightarrow ${vElim}=${ftex(elimVal)}`,
    markCode: "M",
    marks: 1,
  });
  steps.push({
    reasoning: "State the solution of the system.",
    working: pairTex(sol.x, sol.y),
    markCode: "A",
    marks: 1,
  });
  return steps;
}

/* ---------------- substitution ---------------- */

/** "c + k*v" rendered with the variable term first, e.g. "x+2", "3-2x". */
function linInVTex(c: Frac, k: Frac, v: string): string {
  const vBody = cvBody(k, v);
  const cBody = c.n === 0 ? null : ftex({ n: Math.abs(c.n), d: c.d });
  const parts: { neg: boolean; body: string }[] = [];
  if (vBody !== null) parts.push({ neg: k.n < 0, body: vBody });
  if (cBody !== null) parts.push({ neg: c.n < 0, body: cBody });
  if (parts.length === 0) return "0";
  let out = parts[0].neg ? `-${parts[0].body}` : parts[0].body;
  for (let i = 1; i < parts.length; i++)
    out += parts[i].neg ? `-${parts[i].body}` : `+${parts[i].body}`;
  return out;
}

function subCoreSteps(s0: Sys2, sol: { x: Frac; y: Frac }): MarkStep[] {
  const steps: MarkStep[] = [];
  const c1 = clearEq(s0.e1),
    c2 = clearEq(s0.e2);
  const needClear =
    c1.mult.n !== 1 || c1.mult.d !== 1 || c2.mult.n !== 1 || c2.mult.d !== 1;
  const S = needClear ? { e1: c1.l, e2: c2.l } : s0;
  if (needClear) {
    steps.push({
      reasoning:
        "Clear the fractions by multiplying each equation by the LCM of its denominators.",
      working: `${eqTex(c1.l)} \\quad ${eqTex(c2.l)}`,
      markCode: "M",
      marks: 1,
    });
  }
  const coeffOf = (l: LinEq, v: "x" | "y") => (v === "x" ? l.a : l.b);
  const other = (v: "x" | "y") => (v === "x" ? "y" : "x") as "x" | "y";
  const candidates = [
    { eq: 1 as const, v: "y" as const },
    { eq: 1 as const, v: "x" as const },
    { eq: 2 as const, v: "y" as const },
    { eq: 2 as const, v: "x" as const },
  ];
  let pivot = candidates[0];
  for (const p of candidates) {
    if (feq(fabs(coeffOf(p.eq === 1 ? S.e1 : S.e2, p.v)), fr(1))) {
      pivot = p;
      break;
    }
  }
  const pEq = pivot.eq === 1 ? S.e1 : S.e2;
  const oEq = pivot.eq === 1 ? S.e2 : S.e1;
  const V = pivot.v;
  const W = other(V);
  const coeffV = coeffOf(pEq, V);
  const coeffW = coeffOf(pEq, W);
  const cst = fdiv(pEq.e, coeffV);
  const k = fdiv(fneg(coeffW), coeffV);
  const exprTex = linInVTex(cst, k, W);
  steps.push({
    reasoning: `Make $${V}$ the subject of equation (${pivot.eq}).`,
    working: `${V}=${exprTex}`,
    markCode: "M",
    marks: 1,
  });
  const oCoeffV = coeffOf(oEq, V);
  const oCoeffW = coeffOf(oEq, W);
  // V = cst + k*W  =>  oCoeffV*(cst + k W) + oCoeffW*W = e  =>  A W = B
  const A = fadd(oCoeffW, fmul(oCoeffV, k));
  const B = fsub(oEq.e, fmul(oCoeffV, cst));
  // substituted display: oCoeffV*(expr) + oCoeffW*W = e
  const subTerms: { c: Frac; v: string; wrapped?: string }[] = [];
  void subTerms;
  const parts: { neg: boolean; body: string }[] = [];
  if (oCoeffV.n !== 0) {
    const an = Math.abs(oCoeffV.n);
    const coef =
      oCoeffV.d === 1
        ? an === 1
          ? ""
          : `${an}`
        : `\\frac{${an}}{${oCoeffV.d}}`;
    parts.push({
      neg: oCoeffV.n < 0,
      body: `${coef}\\left(${exprTex}\\right)`,
    });
  }
  const wb = cvBody(oCoeffW, W);
  if (wb !== null) parts.push({ neg: oCoeffW.n < 0, body: wb });
  let subLhs = "0";
  if (parts.length > 0) {
    subLhs = parts[0].neg ? `-${parts[0].body}` : parts[0].body;
    for (let i = 1; i < parts.length; i++)
      subLhs += parts[i].neg ? `-${parts[i].body}` : `+${parts[i].body}`;
  }
  const wVal = W === "x" ? sol.x : sol.y;
  const vVal = V === "x" ? sol.x : sol.y;
  steps.push({
    reasoning: `Substitute into equation (${pivot.eq === 1 ? 2 : 1}) and collect terms in $${W}$.`,
    working: `${subLhs}=${ftex(oEq.e)} \\Rightarrow ${oneVarEqTex(A, W, B)}`,
    markCode: "M",
    marks: 1,
  });
  steps.push({
    reasoning: `Solve for $${W}$.`,
    working: `${oneVarEqTex(A, W, B)} \\Rightarrow ${W}=${ftex(wVal)}`,
    markCode: "A",
    marks: 1,
  });
  steps.push({
    reasoning: `Substitute $${W}=${ftex(wVal)}$ back into the expression for $${V}$.`,
    working: `${V}=${exprTex.replaceAll(W, ftexP(wVal))} \\Rightarrow ${V}=${ftex(vVal)}`,
    markCode: "M",
    marks: 1,
  });
  steps.push({
    reasoning: "State the solution of the system.",
    working: pairTex(sol.x, sol.y),
    markCode: "A",
    marks: 1,
  });
  return steps;
}

/* ---------------- matrix (inverse) ---------------- */

function mat2(s: Sys2): { A: Frac[][]; B: Frac[] } {
  return {
    A: [
      [s.e1.a, s.e1.b],
      [s.e2.a, s.e2.b],
    ],
    B: [s.e1.e, s.e2.e],
  };
}

function det2(A: Frac[][]): Frac {
  return fsub(fmul(A[0][0], A[1][1]), fmul(A[1][0], A[0][1]));
}

function inv2Steps(s: Sys2, sol: { x: Frac; y: Frac }): MarkStep[] {
  const { A, B } = mat2(s);
  const D = det2(A);
  const inv: Frac[][] = [
    [fdiv(A[1][1], D), fdiv(fneg(A[0][1]), D)],
    [fdiv(fneg(A[1][0]), D), fdiv(A[0][0], D)],
  ];
  const x = fadd(fmul(inv[0][0], B[0]), fmul(inv[0][1], B[1]));
  const y = fadd(fmul(inv[1][0], B[0]), fmul(inv[1][1], B[1]));
  void sol;
  return [
    {
      reasoning: "Write the system in matrix form $AX=B$.",
      working: `A=${bmatrixTex(A)},\\qquad B=${colVecTex(B)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "Calculate the determinant of the coefficient matrix.",
      working: `\\det A=${ftex(A[0][0])}\\cdot${ftex(A[1][1])}-${ftex(A[1][0])}\\cdot${ftex(A[0][1])}=${ftex(D)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "Find the inverse matrix $A^{-1}$.",
      working: `A^{-1}=\\frac{1}{${ftex(D)}}${bmatrixTex([
        [A[1][1], fneg(A[0][1])],
        [fneg(A[1][0]), A[0][0]],
      ])}=${bmatrixTex(inv)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "Compute $X=A^{-1}B$.",
      working: `X=${bmatrixTex(inv)}${colVecTex(B)}=${colVecTex([x, y])}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "State the solution of the system.",
      working: pairTex(sol.x, sol.y),
      markCode: "A",
      marks: 1,
    },
  ];
}

function cramerSteps(s: Sys2, sol: { x: Frac; y: Frac }): MarkStep[] {
  const { A, B } = mat2(s);
  const D = det2(A);
  const Dx = fsub(fmul(B[0], A[1][1]), fmul(B[1], A[0][1]));
  const Dy = fsub(fmul(A[0][0], B[1]), fmul(A[1][0], B[0]));
  return [
    {
      reasoning: "Write the system as $AX=B$ and compute $D=\\det A$.",
      working: `D=${ftex(A[0][0])}\\cdot${ftex(A[1][1])}-${ftex(A[1][0])}\\cdot${ftex(A[0][1])}=${ftex(D)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning:
        "Form $D_x$ by replacing the $x$-column of $A$ with $B$, and $D_y$ by replacing the $y$-column.",
      working: `D_x=${ftex(Dx)},\\qquad D_y=${ftex(Dy)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "Apply Cramer's rule: $x=D_x/D$ and $y=D_y/D$.",
      working: `x=\\frac{${ftex(Dx)}}{${ftex(D)}}=${ftex(sol.x)},\\qquad y=\\frac{${ftex(Dy)}}{${ftex(D)}}=${ftex(sol.y)}`,
      markCode: "A",
      marks: 2,
    },
    {
      reasoning: "State the solution of the system.",
      working: pairTex(sol.x, sol.y),
      markCode: "A",
      marks: 1,
    },
  ];
}

/* ---------------- graphing ---------------- */

function slopeIntercept(l: LinEq): { m: Frac; c: Frac } {
  return { m: fdiv(fneg(l.a), l.b), c: fdiv(l.e, l.b) };
}

function mxCTex(m: Frac, c: Frac): string {
  const parts: { neg: boolean; body: string }[] = [];
  const mb = cvBody(m, "x");
  if (mb !== null) parts.push({ neg: m.n < 0, body: mb });
  if (c.n !== 0)
    parts.push({ neg: c.n < 0, body: ftex({ n: Math.abs(c.n), d: c.d }) });
  let out =
    parts.length === 0
      ? "0"
      : parts[0].neg
        ? `-${parts[0].body}`
        : parts[0].body;
  for (let i = 1; i < parts.length; i++)
    out += parts[i].neg ? `-${parts[i].body}` : `+${parts[i].body}`;
  return `y=${out}`;
}

function graphSteps(s: Sys2, sol: { x: Frac; y: Frac }): MarkStep[] {
  const g1 = slopeIntercept(s.e1),
    g2 = slopeIntercept(s.e2);
  return [
    {
      reasoning: "Rewrite each equation in the form $y=mx+c$.",
      working: `${mxCTex(g1.m, g1.c)} \\qquad ${mxCTex(g2.m, g2.c)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning:
        "Use the gradient and $y$-intercept (or a table of values) to plot both straight lines on the same axes with an appropriate scale.",
      working: `y\\text{-intercepts }(0,${ftex(g1.c)})\\text{ and }(0,${ftex(g2.c)});\\ \\text{gradients }${ftex(g1.m)}\\text{ and }${ftex(g2.m)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning:
        "The solution is the point where the two lines intersect; read off its coordinates.",
      working: `(x,y)=\\left(${ftex(sol.x)},${ftex(sol.y)}\\right)`,
      markCode: "R",
      marks: 1,
    },
    {
      reasoning:
        "Verify the point satisfies both equations and state the solution.",
      working: pairTex(sol.x, sol.y),
      markCode: "A",
      marks: 1,
    },
  ];
}

/* ---------------- nature of system ---------------- */

function natureSteps(s: Sys2): MarkStep[] {
  const { e1, e2 } = s;
  const sol = solveSys2(s);
  const D = fsub(fmul(e1.a, e2.b), fmul(e2.a, e1.b));
  const steps: MarkStep[] = [
    {
      reasoning:
        "Compute $\\det A=ad-bc$ of the coefficient matrix (equivalently, eliminate a variable).",
      working: `\\det A=${ftex(e1.a)}\\cdot${ftex(e2.b)}-${ftex(e2.a)}\\cdot${ftex(e1.b)}=${ftex(D)}`,
      markCode: "M",
      marks: 1,
    },
  ];
  if (sol.kind === "infinite") {
    const lam =
      e1.a.n !== 0
        ? fdiv(e2.a, e1.a)
        : e1.b.n !== 0
          ? fdiv(e2.b, e1.b)
          : fdiv(e2.e, e1.e);
    steps.push({
      reasoning:
        "The equations are equivalent: one is a scalar multiple of the other, so every point on the line is a solution.",
      working: `(${eqTex(e2)})=${ftex(lam)}\\times(${eqTex(e1)})`,
      markCode: "R",
      marks: 1,
    });
    steps.push({
      reasoning: "State the nature of the system.",
      working: "\\text{Infinitely many solutions (coincident lines)}",
      markCode: "A",
      marks: 1,
    });
  } else {
    const m1 = e2.b,
      m2 = e1.b;
    const E = fsub(fmul(m1, e1.e), fmul(m2, e2.e));
    steps.push({
      reasoning:
        "The left-hand sides are proportional but the constants are not, giving a contradiction such as $0=k$ with $k\\neq0$.",
      working: `0=${ftex(E)} \\;(E\\neq0)`,
      markCode: "R",
      marks: 1,
    });
    steps.push({
      reasoning: "State the nature of the system.",
      working: "\\text{No solution (parallel lines)}",
      markCode: "A",
      marks: 1,
    });
  }
  return steps;
}

/* ================================================================== */
/* Question factories                                                  */
/* ================================================================== */

function stemFor(s: Sys2): string {
  return `Solve the simultaneous equations $$${sysTex(s)}$$.`;
}

export function elimQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind !== "unique") return natureQuestion({ ...o });
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? stemFor(s),
    steps: elimCoreSteps(s, sol),
    finalAnswer: pairTex(sol.x, sol.y),
    principles: SYS_PRINCIPLES.elim,
    commonErrors: o.commonErrors ?? [
      "Multiplying only one equation when both must be scaled to match coefficients.",
      "Sign errors when subtracting the equations.",
      "Forgetting to back-substitute to find the second variable.",
    ],
  });
}

export function subQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind !== "unique") return natureQuestion({ ...o });
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? stemFor(s),
    steps: subCoreSteps(s, sol),
    finalAnswer: pairTex(sol.x, sol.y),
    principles: SYS_PRINCIPLES.sub,
    commonErrors: o.commonErrors ?? [
      "Substituting into the same equation instead of the other equation.",
      "Sign errors when making a variable the subject.",
      "Arithmetic slips with fractions in the substituted expression.",
    ],
  });
}

export function matrixQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  method?: "inverse" | "cramer";
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind !== "unique") return natureQuestion({ ...o });
  const method = o.method ?? "inverse";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Solve the simultaneous equations using matrices $$${sysTex(s)}$$.`,
    steps: method === "cramer" ? cramerSteps(s, sol) : inv2Steps(s, sol),
    finalAnswer: pairTex(sol.x, sol.y),
    principles:
      method === "cramer" ? SYS_PRINCIPLES.cramer : SYS_PRINCIPLES.matrix,
    commonErrors: o.commonErrors ?? [
      "Including the constants as an extra column inside $A$ instead of in $B$.",
      "Computing $BA^{-1}$ instead of $A^{-1}B$ — matrix multiplication is not commutative.",
      "Sign errors when interchanging the off-diagonal entries in the inverse.",
    ],
  });
}

export function graphQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind !== "unique") {
    const g1 = slopeIntercept(s.e1),
      g2 = slopeIntercept(s.e2);
    const parallel = feq(g1.m, g2.m);
    const coincident = parallel && feq(g1.c, g2.c);
    return mq({
      id: o.id,
      difficulty: o.difficulty,
      stem: o.stem ?? `Solve graphically $$${sysTex(s)}$$.`,
      steps: [
        {
          reasoning: "Rewrite each equation as $y=mx+c$.",
          working: `${mxCTex(g1.m, g1.c)} \\qquad ${mxCTex(g2.m, g2.c)}`,
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: parallel
            ? `The gradients are equal, so the lines are ${coincident ? "coincident" : "parallel and distinct"}.`
            : "The lines are not parallel.",
          working: `m_1=${ftex(g1.m)},\\ c_1=${ftex(g1.c)};\\ m_2=${ftex(g2.m)},\\ c_2=${ftex(g2.c)}`,
          markCode: "R",
          marks: 1,
        },
        {
          reasoning: "State the nature of the system.",
          working: coincident
            ? "\\text{Infinitely many solutions (coincident lines)}"
            : "\\text{No solution (parallel lines)}",
          markCode: "A",
          marks: 1,
        },
      ],
      finalAnswer: coincident ? "Infinitely many solutions" : "No solution",
      principles: SYS_PRINCIPLES.graph,
      commonErrors: o.commonErrors ?? [
        "Assuming every pair of lines intersects — parallel lines never meet.",
        "Mismeasuring the intersection on a poorly scaled graph.",
      ],
    });
  }
  const frac = sol.x.d !== 1 || sol.y.d !== 1;
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Solve the simultaneous equations graphically $$${sysTex(s)}$$. Show your table of values and state the coordinates of the intersection.`,
    steps: graphSteps(s, sol),
    finalAnswer: pairTex(sol.x, sol.y),
    principles: SYS_PRINCIPLES.graph,
    commonErrors: o.commonErrors ?? [
      "Using an inconsistent scale on the two axes.",
      "Reading the intersection imprecisely; state exact coordinates when they are integers.",
      "Forgetting that the solution must satisfy both equations.",
    ],
    examinerNote: frac
      ? "The intersection may not be an integer; graphical answers within plotting accuracy are accepted, exact values shown."
      : undefined,
  });
}

export function natureQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind === "unique") return elimQuestion(o);
  const label =
    sol.kind === "infinite" ? "Infinitely many solutions" : "No solution";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Determine the nature of the solution of the system $$${sysTex(s)}$$ (one solution, no solution or infinitely many solutions).`,
    steps: natureSteps(s),
    finalAnswer: label,
    principles: SYS_PRINCIPLES.nature,
    commonErrors: o.commonErrors ?? [
      "Assuming a zero determinant always means no solution — it can also mean infinitely many.",
      "Comparing only two of the three coefficient ratios when checking consistency.",
    ],
  });
}

/* ---------------- word problems / modelling ---------------- */

export function modelQuestion(o: {
  id: string;
  difficulty: Difficulty;
  story: string;
  varsTex: string;
  eqs: string[];
  method?: "elim" | "sub" | "matrix" | "graph";
  answerTex?: string;
  /** Build the final answer from the computed solution, e.g. (x,y) => `Pen = Ksh ${x}`. */
  formatAnswer?: (x: Frac, y: Frac) => string;
  verifyTex?: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const sol = solveSys2(s);
  if (sol.kind !== "unique")
    throw new Error(`modelQuestion ${o.id}: system has no unique solution`);
  const answerTex =
    o.answerTex ??
    (o.formatAnswer ? o.formatAnswer(sol.x, sol.y) : pairTex(sol.x, sol.y));
  const method = o.method ?? "elim";
  const solveSteps =
    method === "sub"
      ? subCoreSteps(s, sol)
      : method === "matrix"
        ? inv2Steps(s, sol)
        : method === "graph"
          ? graphSteps(s, sol)
          : elimCoreSteps(s, sol);
  const eqSteps: MarkStep[] = o.eqs.map((eq, i) => ({
    reasoning: `Translate the information into equation (${i + 1}).`,
    working: eqTex(parseLin(eq)),
    markCode: "M" as const,
    marks: 1,
  }));
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `${o.story}\n\nDefine variables, form a system of equations and solve it.`,
    steps: [
      {
        reasoning: "Identify the unknowns and define variables.",
        working: o.varsTex,
        markCode: "M",
        marks: 1,
      },
      ...eqSteps,
      ...solveSteps,
      {
        reasoning:
          "Interpret the solution in the context of the problem and verify it satisfies the original conditions.",
        working: o.verifyTex ?? answerTex,
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: answerTex,
    principles:
      method === "matrix"
        ? SYS_PRINCIPLES.matrix
        : method === "graph"
          ? SYS_PRINCIPLES.graph
          : method === "sub"
            ? SYS_PRINCIPLES.sub
            : SYS_PRINCIPLES.elim,
    commonErrors: o.commonErrors ?? [
      "Forming the equations incorrectly, e.g. adding quantities that should be multiplied.",
      "Solving correctly but failing to interpret the variables in context.",
      "Not checking that the answer satisfies both original conditions.",
    ],
  });
}

/* ---------------- 3x3 systems ---------------- */

export function sys3Question(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  if (o.eqs.length !== 3)
    throw new Error(`sys3Question ${o.id}: need 3 equations`);
  const rows = o.eqs.map(parseLin3);
  const { sol, rref } = solveSys3(rows);
  const A: Frac[][] = rows.map((r) => [r.a, r.b, r.c]);
  const B: Frac[] = rows.map((r) => r.e);
  const steps: MarkStep[] = [
    {
      reasoning: "Write the system in matrix form $AX=B$.",
      working: `A=${bmatrixTex(A)},\\qquad X=${symVecTex(["x", "y", "z"])},\\qquad B=${colVecTex(B)}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning:
        "Form the augmented matrix $[A\\mid B]$ and reduce it by row operations (Gaussian elimination).",
      working: bmatrixTex(rref),
      markCode: "M",
      marks: 2,
    },
  ];
  if (sol.kind === "unique") {
    const [x, y, z] = sol.v;
    steps.push({
      reasoning:
        "Back-substitute (or read off the reduced matrix) to find each variable.",
      working: `x=${ftex(x)},\\qquad y=${ftex(y)},\\qquad z=${ftex(z)}`,
      markCode: "A",
      marks: 1,
    });
    steps.push({
      reasoning: "State the solution of the system.",
      working: `(x,y,z)=\\left(${ftex(x)},${ftex(y)},${ftex(z)}\\right)`,
      markCode: "A",
      marks: 1,
    });
  } else {
    steps.push({
      reasoning: "Interpret the reduced matrix.",
      working:
        sol.kind === "none"
          ? "\\text{A row }0=\\text{(nonzero) gives no solution}"
          : "\\text{Free variables give infinitely many solutions}",
      markCode: "A",
      marks: 1,
    });
  }
  const sysDisplay = `\\begin{aligned}${rows.map(linEq3Tex).join("\\\\")}\\end{aligned}`;
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Solve the system of three linear equations $$${sysDisplay}$$ using matrices.`,
    steps,
    finalAnswer:
      sol.kind === "unique"
        ? `(x,y,z)=\\left(${ftex(sol.v[0])},${ftex(sol.v[1])},${ftex(sol.v[2])}\\right)`
        : sol.kind === "none"
          ? "No solution"
          : "Infinitely many solutions",
    principles: [
      {
        kind: "method",
        name: "Matrix method for $3\\times3$ systems",
        statement:
          "Write $AX=B$ and solve by Gaussian elimination on the augmented matrix $[A\\mid B]$; a unique solution exists when $\\det A\\neq0$.",
      },
    ],
    commonErrors: o.commonErrors ?? [
      "Row-operation errors when eliminating below each pivot.",
      "Misaligning the augmented column during back-substitution.",
      "Assuming every $3\\times3$ system has a unique solution.",
    ],
  });
}

/** Express a 2x2 system as AX=B only (matrix representation question). */
export function matrixFormQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eqs: string[];
  commonErrors?: string[];
}): Question {
  const s = parseSys(o.eqs);
  const { A, B } = mat2(s);
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `Express the system $$${sysTex(s)}$$ in the matrix form $AX=B$.`,
    steps: [
      {
        reasoning:
          "Place the coefficients of $x$ and $y$ in the coefficient matrix $A$.",
        working: `A=${bmatrixTex(A)}`,
        markCode: "M",
        marks: 1,
      },
      {
        reasoning:
          "Place the variables in the column vector $X$ and the constants in $B$.",
        working: `X=${symVecTex(["x", "y"])},\\qquad B=${colVecTex(B)}`,
        markCode: "M",
        marks: 1,
      },
      {
        reasoning: "Write the complete matrix equation.",
        working: `${bmatrixTex(A)}${symVecTex(["x", "y"])}=${colVecTex(B)}`,
        markCode: "A",
        marks: 1,
      },
    ],
    finalAnswer: `${bmatrixTex(A)}\\begin{bmatrix}x\\\\y\\end{bmatrix}=${colVecTex(B)}`,
    principles: SYS_PRINCIPLES.matrix,
    commonErrors: o.commonErrors ?? [
      "Including the constants as an extra column inside $A$ instead of in $B$.",
      "Reversing the order of the equations between $A$ and $B$.",
    ],
  });
}

/* ---------------- single-variable word problems ---------------- */

/** Word problem that reduces to one linear (or quadratic) equation. */
export function wordSingleQuestion(o: {
  id: string;
  difficulty: Difficulty;
  story: string;
  eq: string;
  answer?: string;
  unit?: string;
  commonErrors?: string[];
}): Question {
  const r = solveEquation(o.eq);
  const norm = (s?: string) => (s ?? "").replace(/\s+/g, "");
  const steps: MarkStep[] = [
    {
      reasoning: "Form an equation from the information.",
      working: `${r.lhsTex} = ${r.rhsTex}`,
      markCode: "M",
      marks: 1,
    },
  ];
  for (const s of r.steps) {
    if (norm(s.working) !== norm(steps[steps.length - 1].working))
      steps.push(s);
  }
  const answer =
    o.answer ?? `${r.varName}=${ftex(r.answer)}${o.unit ? ` ${o.unit}` : ""}`;
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.story}\n\nForm an equation and solve it.`,
    steps,
    finalAnswer: answer,
    commonErrors: o.commonErrors ?? [
      "Forming the equation the wrong way round, e.g. mixing rates and totals.",
      "Arithmetic slips when collecting like terms or clearing fractions.",
    ],
  });
}

/** Stem showing the original (unexpanded) equations, e.g. with brackets intact. */
export function rawSysStem(eqs: string[], verb: string): string {
  const body = eqs.map((e) => e.replace("=", "&=")).join("\\\\");
  return `${verb} $$\\begin{aligned}${body}\\end{aligned}$$`;
}

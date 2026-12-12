import {
  fr,
  fadd,
  fsub,
  fmul,
  fdiv,
  fneg,
  ftex,
  mq,
  rootsOf,
  rootsAnswer,
  type Frac,
} from "../quadlib.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";
import { factorQuad } from "../unit-2/quadratics.ts";

export { fr, ftex, ftexP, fadd, fsub, fmul, fdiv, fneg } from "../quadlib.ts";

/* ================================================================== */
/* Parser: plain-text algebra -> AST                                   */
/* ================================================================== */

type Tok =
  | { t: "num"; v: Frac }
  | { t: "var"; v: string }
  | { t: "op"; v: string }
  | { t: "lp" }
  | { t: "rp" }
  | { t: "lb" }
  | { t: "rb" }
  | { t: "eof" };

function decToFrac(s: string): Frac {
  if (!s.includes(".")) return fr(parseInt(s, 10));
  const [w, f = ""] = s.split(".");
  const den = 10 ** f.length;
  return fr(parseInt(w + f, 10), den);
}

function lex(src: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === " " || c === "\t") {
      i++;
      continue;
    }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      toks.push({ t: "num", v: decToFrac(src.slice(i, j)) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      toks.push({ t: "var", v: c });
      i++;
      continue;
    }
    if (c === "(") {
      toks.push({ t: "lp" });
      i++;
      continue;
    }
    if (c === ")") {
      toks.push({ t: "rp" });
      i++;
      continue;
    }
    if (c === "[") {
      toks.push({ t: "lb" });
      i++;
      continue;
    }
    if (c === "]") {
      toks.push({ t: "rb" });
      i++;
      continue;
    }
    if ("+-*/^".includes(c)) {
      toks.push({ t: "op", v: c });
      i++;
      continue;
    }
    throw new Error(`Bad character '${c}' in '${src}'`);
  }
  toks.push({ t: "eof" });
  return toks;
}

export type A =
  | { k: "n"; v: Frac }
  | { k: "v"; v: string }
  | { k: "a"; l: A; r: A }
  | { k: "s"; l: A; r: A }
  | { k: "m"; l: A; r: A }
  | { k: "d"; l: A; r: A }
  | { k: "p"; b: A; e: number };

class P {
  private i = 0;
  private toks: Tok[];
  constructor(toks: Tok[]) {
    this.toks = toks;
  }
  private peek(): Tok {
    return this.toks[this.i];
  }
  private next(): Tok {
    return this.toks[this.i++];
  }
  private isOp(v: string): boolean {
    const t = this.peek();
    return t.t === "op" && t.v === v;
  }
  private isAtomStart(): boolean {
    const t = this.peek().t;
    return t === "num" || t === "var" || t === "lp" || t === "lb";
  }

  parseExpr(): A {
    let l = this.parseTerm();
    for (;;) {
      if (this.isOp("+")) {
        this.next();
        l = { k: "a", l, r: this.parseTerm() };
      } else if (this.isOp("-")) {
        this.next();
        l = { k: "s", l, r: this.parseTerm() };
      } else return l;
    }
  }
  private parseTerm(): A {
    let l = this.parseUnary();
    for (;;) {
      if (this.isOp("*")) {
        this.next();
        l = { k: "m", l, r: this.parseUnary() };
        continue;
      }
      if (this.isOp("/")) {
        this.next();
        l = { k: "d", l, r: this.parseUnary() };
        continue;
      }
      if (this.isAtomStart()) {
        l = { k: "m", l, r: this.parseUnary() };
        continue;
      }
      return l;
    }
  }
  private parseUnary(): A {
    if (this.isOp("-")) {
      this.next();
      return { k: "s", l: { k: "n", v: fr(0) }, r: this.parseUnary() };
    }
    if (this.isOp("+")) {
      this.next();
      return this.parseUnary();
    }
    return this.parsePower();
  }
  private parsePower(): A {
    const b = this.parseAtom();
    if (this.isOp("^")) {
      this.next();
      let sign = 1;
      if (this.isOp("-")) {
        this.next();
        sign = -1;
      } else if (this.isOp("+")) {
        this.next();
      }
      const t = this.next();
      if (t.t !== "num" || t.v.d !== 1) throw new Error("Bad exponent");
      return { k: "p", b, e: sign * t.v.n };
    }
    return b;
  }
  private parseAtom(): A {
    const t = this.next();
    if (t.t === "num") return { k: "n", v: t.v };
    if (t.t === "var") return { k: "v", v: t.v };
    if (t.t === "lp") {
      const e = this.parseExpr();
      this.expect("rp");
      return e;
    }
    if (t.t === "lb") {
      const e = this.parseExpr();
      this.expect("rb");
      return e;
    }
    throw new Error(`Unexpected token ${JSON.stringify(t)}`);
  }
  private expect(kind: "rp" | "rb") {
    const t = this.next();
    if (t.t !== kind)
      throw new Error(`Expected ${kind}, got ${JSON.stringify(t)}`);
  }
}

export function parseExpr(src: string): A {
  const p = new P(lex(src));
  const e = p.parseExpr();
  return e;
}

/* ================================================================== */
/* Polynomials: Map<monomialKey, Frac>                                 */
/* ================================================================== */

export type Poly = Map<string, Frac>;

const MONO_RE = /^([a-zA-Z])([0-9]*)/;

function monoKey(parts: [string, number][]): string {
  const sorted = [...parts].sort((a, b) => a[0].localeCompare(b[0]));
  return sorted.map(([v, e]) => `${v}${e}`).join("");
}

function polyZero(): Poly {
  return new Map();
}

function polyConst(c: Frac): Poly {
  const m = new Map();
  if (c.n !== 0) m.set("", c);
  return m;
}

function polyVar(v: string, e = 1): Poly {
  const m = new Map();
  if (e > 0) m.set(monoKey([[v, e]]), fr(1));
  return m;
}

export function polyAdd(a: Poly, b: Poly): Poly {
  const r = new Map(a);
  for (const [k, c] of b) {
    const cur = r.get(k);
    const nv = cur ? fadd(cur, c) : c;
    if (nv.n === 0) r.delete(k);
    else r.set(k, nv);
  }
  return r;
}
export function polySub(a: Poly, b: Poly): Poly {
  return polyAdd(a, polyScale(b, fr(-1)));
}
export function polyScale(a: Poly, s: Frac): Poly {
  const r = new Map();
  for (const [k, c] of a) {
    const nc = fmul(c, s);
    if (nc.n !== 0) r.set(k, nc);
  }
  return r;
}
function monoMul(a: string, b: string): string {
  const pa = parseMono(a),
    pb = parseMono(b);
  const m = new Map(pa);
  for (const [v, e] of pb) m.set(v, (m.get(v) ?? 0) + e);
  return monoKey([...m.entries()] as [string, number][]);
}
/** a - b per-variable; returns null if any exponent goes negative. */
function monoSub(a: string, b: string): string | null {
  const ma = new Map(parseMono(a)),
    mb = new Map(parseMono(b));
  for (const [v, e] of mb) {
    const nv = (ma.get(v) ?? 0) - e;
    if (nv < 0) return null;
    if (nv === 0) ma.delete(v);
    else ma.set(v, nv);
  }
  return monoKey([...ma.entries()] as [string, number][]);
}
function parseMono(key: string): [string, number][] {
  if (key === "") return [];
  const out: [string, number][] = [];
  let i = 0;
  while (i < key.length) {
    const v = key[i];
    let j = i + 1,
      num = "";
    while (j < key.length && /[0-9]/.test(key[j])) {
      num += key[j];
      j++;
    }
    out.push([v, num === "" ? 1 : parseInt(num, 10)]);
    i = j;
  }
  return out;
}
export function monoVars(key: string): string[] {
  return parseMono(key).map((p) => p[0]);
}
export function monoDeg(key: string): number {
  return parseMono(key).reduce((s, [, e]) => s + e, 0);
}

export function polyMul(a: Poly, b: Poly): Poly {
  const r = new Map();
  for (const [ka, ca] of a)
    for (const [kb, cb] of b) {
      const k = monoMul(ka, kb);
      const c = fmul(ca, cb);
      const cur = r.get(k);
      const nv = cur ? fadd(cur, c) : c;
      if (nv.n === 0) r.delete(k);
      else r.set(k, nv);
    }
  return r;
}

/** Divide every coefficient by a constant polynomial (single "" term). */
export function polyDivConst(a: Poly, d: Frac): Poly {
  return polyScale(a, fdiv(fr(1), d));
}

export function polyOfAst(a: A): Poly {
  switch (a.k) {
    case "n":
      return polyConst(a.v);
    case "v":
      return polyVar(a.v);
    case "a":
      return polyAdd(polyOfAst(a.l), polyOfAst(a.r));
    case "s":
      return polySub(polyOfAst(a.l), polyOfAst(a.r));
    case "m":
      return polyMul(polyOfAst(a.l), polyOfAst(a.r));
    case "d": {
      const dn = polyOfAst(a.r);
      if (dn.size === 1) {
        const [dk, dc] = [...dn.entries()][0];
        const lp = polyOfAst(a.l);
        const r: Poly = new Map();
        for (const [k, c] of lp) {
          const nk = monoSub(k, dk);
          if (nk === null) throw new Error("Negative exponent in division");
          const nc = fdiv(c, dc);
          const cur = r.get(nk);
          const nv = cur ? fadd(cur, nc) : nc;
          if (nv.n === 0) r.delete(nk);
          else r.set(nk, nv);
        }
        return r;
      }
      throw new Error("Division only by monomials supported");
    }
    case "p": {
      if (a.e < 0) throw new Error("Negative exponents not polynomial");
      let r = polyConst(fr(1));
      const b = polyOfAst(a.b);
      for (let i = 0; i < a.e; i++) r = polyMul(r, b);
      return r;
    }
  }
}

export function polyOfStr(s: string): Poly {
  return polyOfAst(parseExpr(s));
}

export function polyVars(p: Poly): string[] {
  const s = new Set<string>();
  for (const k of p.keys()) for (const v of monoVars(k)) s.add(v);
  return [...s].sort();
}

export function polyIsZero(p: Poly): boolean {
  return p.size === 0;
}

/* ---------------- rendering ---------------- */

function coeffTex(c: Frac, loneFrac: boolean): string {
  if (fIsIntLocal(c)) return `${c.n}`;
  if (loneFrac) return `\\frac{${ftex(c)}}`;
  return `\\frac{${c.n}}{${c.d}}`;
}
function fIsIntLocal(c: Frac): boolean {
  return c.d === 1;
}

function monoTex(key: string): string {
  if (key === "") return "";
  return parseMono(key)
    .map(([v, e]) => (e === 1 ? v : `${v}^{${e}}`))
    .join("");
}

/** Render polynomial in descending degree order. */
export function polyTex(p: Poly): string {
  if (p.size === 0) return "0";
  const terms = [...p.entries()].sort((a, b) => {
    const da = monoDeg(a[0]),
      db = monoDeg(b[0]);
    if (da !== db) return db - da;
    return b[0].localeCompare(a[0]);
  });
  // single-term fraction: \frac{a x^2 + ...}{d} not needed; do \frac{coeff monomial}{d}
  if (terms.length === 1) {
    const [k, c] = terms[0];
    const mt = monoTex(k);
    if (c.d !== 1) {
      const inner = `${Math.abs(c.n) === 1 && mt ? "" : Math.abs(c.n)}${mt}`;
      const sign = c.n < 0 ? "-" : "";
      return `${sign}\\frac{${inner}}{${c.d}}`;
    }
    if (c.n === 1 && mt) return mt;
    if (c.n === -1 && mt) return `-${mt}`;
    return `${c.n}${mt}`;
  }
  const parts: { sign: string; body: string }[] = [];
  for (const [k, c] of terms) {
    const mt = monoTex(k);
    const an = Math.abs(c.n);
    let body: string;
    if (c.d !== 1) {
      // fractional coefficient: \frac{2x}{3}, \frac{x}{2}, \frac{5}{6}
      const num = an === 1 ? mt || "1" : `${an}${mt}`;
      body = `\\frac{${num}}{${c.d}}`;
    } else {
      body = an === 1 && mt ? mt : `${an}${mt}`;
    }
    parts.push({ sign: c.n < 0 ? "-" : "+", body });
  }
  let out = parts[0].sign === "-" ? `-${parts[0].body}` : parts[0].body;
  for (let i = 1; i < parts.length; i++)
    out += ` ${parts[i].sign} ${parts[i].body}`;
  return out;
}

/* ---------------- uncollected expansion ---------------- */

type Term = { c: Frac; m: string };

function termsOf(a: A): Term[] {
  switch (a.k) {
    case "n":
      return a.v.n === 0 ? [] : [{ c: a.v, m: "" }];
    case "v":
      return [{ c: fr(1), m: a.v }];
    case "a":
      return [...termsOf(a.l), ...termsOf(a.r)];
    case "s":
      return [
        ...termsOf(a.l),
        ...termsOf(a.r).map((t) => ({ c: fneg(t.c), m: t.m })),
      ];
    case "m": {
      const L = termsOf(a.l),
        R = termsOf(a.r);
      const out: Term[] = [];
      for (const t1 of L)
        for (const t2 of R)
          out.push({ c: fmul(t1.c, t2.c), m: monoMul(t1.m, t2.m) });
      return out;
    }
    case "d": {
      const dn = polyOfAst(a.r);
      if (dn.size !== 1) throw new Error("Division only by monomials");
      const [dk, dc] = [...dn.entries()][0];
      const out: Term[] = [];
      for (const t of termsOf(a.l)) {
        const nm = monoSub(t.m, dk);
        if (nm === null) throw new Error("Negative exponent in division");
        out.push({ c: fdiv(t.c, dc), m: nm });
      }
      return out;
    }
    case "p": {
      if (a.e < 0) throw new Error("neg exp");
      let acc: Term[] = [{ c: fr(1), m: "" }];
      const b = termsOf(a.b);
      for (let i = 0; i < a.e; i++) {
        const next: Term[] = [];
        for (const t1 of acc)
          for (const t2 of b)
            next.push({ c: fmul(t1.c, t2.c), m: monoMul(t1.m, t2.m) });
        acc = next;
      }
      return acc;
    }
  }
}

export function termTex(t: Term): string {
  const mt = monoTex(t.m);
  const c = t.c;
  if (c.d !== 1) {
    const an = Math.abs(c.n);
    const num = an === 1 ? mt || "1" : `${an}${mt}`;
    return `\\frac{${num}}{${c.d}}`;
  }
  const an = Math.abs(c.n);
  if (an === 1 && mt) return mt;
  return `${an}${mt}`;
}

/** Uncollected expansion rendered as a sum (like terms NOT combined). */
export function expandTex(a: A): string {
  const ts = termsOf(a).filter((t) => t.c.n !== 0);
  if (ts.length === 0) return "0";
  let out =
    ts[0].c.n < 0
      ? `-${termTex({ ...ts[0], c: fneg(ts[0].c) })}`
      : termTex(ts[0]);
  for (let i = 1; i < ts.length; i++) {
    const t = ts[i];
    out +=
      t.c.n < 0 ? ` - ${termTex({ ...t, c: fneg(t.c) })}` : ` + ${termTex(t)}`;
  }
  return out;
}

/* ================================================================== */
/* Numeric evaluation with trace                                       */
/* ================================================================== */

export type Env = Record<string, Frac>;

export function evalAst(a: A, env: Env): Frac {
  switch (a.k) {
    case "n":
      return a.v;
    case "v": {
      const e = env[a.v];
      if (!e) throw new Error(`No value for ${a.v}`);
      return e;
    }
    case "a":
      return fadd(evalAst(a.l, env), evalAst(a.r, env));
    case "s":
      return fsub(evalAst(a.l, env), evalAst(a.r, env));
    case "m":
      return fmul(evalAst(a.l, env), evalAst(a.r, env));
    case "d": {
      const dv = evalAst(a.r, env);
      if (dv.n === 0) throw new Error("Division by zero");
      return fdiv(evalAst(a.l, env), dv);
    }
    case "p": {
      const b = evalAst(a.b, env);
      const e = a.e;
      if (e >= 0) {
        let r = fr(1);
        for (let i = 0; i < e; i++) r = fmul(r, b);
        return r;
      }
      let r = fr(1);
      for (let i = 0; i < -e; i++) r = fmul(r, b);
      return fdiv(fr(1), r);
    }
  }
}

/** Render AST with variables replaced by env values (negatives parenthesised). */
export function substTex(a: A, env: Env): string {
  const num = (v: Frac): string => {
    if (v.d === 1) return `${v.n}`;
    return `\\frac{${v.n}}{${v.d}}`;
  };
  const atom = (x: A): string => {
    switch (x.k) {
      case "n":
        return num(x.v);
      case "v": {
        const e = env[x.v];
        if (!e) return x.v;
        if (e.n < 0) return `\\left(${num(e)}\\right)`;
        return num(e);
      }
      default:
        return `\\left(${render(x)}\\right)`;
    }
  };
  const render = (x: A): string => {
    switch (x.k) {
      case "n":
        return num(x.v);
      case "v":
        return atom(x);
      case "a":
        return `${side(x.l, true)}+${side(x.r, false)}`;
      case "s":
        return `${side(x.l, true)}-${side(x.r, false)}`;
      case "m": {
        const L = mulSide(x.l),
          R = mulSide(x.r);
        const numish = (s: string) =>
          /^-?\d/.test(s) || s.startsWith("\\frac") || s.startsWith("\\left(-");
        return numish(L) && numish(R) ? `${L} \\cdot ${R}` : `${L}${R}`;
      }
      case "d":
        return `\\frac{${side(x.l, true)}}{${side(x.r, true)}}`;
      case "p":
        return `${mulSide(x.b)}^{${x.e}}`;
    }
  };
  const side = (x: A, left: boolean): string => {
    if (x.k === "a" || x.k === "s") return `\\left(${render(x)}\\right)`;
    if (x.k === "d") return `\\left(${render(x)}\\right)`;
    return render(x);
  };
  const mulSide = (x: A): string => {
    if (x.k === "a" || x.k === "s" || x.k === "d")
      return `\\left(${render(x)}\\right)`;
    if (x.k === "n" || x.k === "v") return render(x);
    return render(x);
  };
  return render(a);
}

function astSize(a: A): number {
  switch (a.k) {
    case "n":
    case "v":
      return 1;
    default:
      return (
        1 +
        astSize((a as any).l ?? (a as any).b) +
        astSize((a as any).r ?? (a as any).b)
      );
  }
}

function collectNodes(a: A, out: A[] = []): A[] {
  out.push(a);
  switch (a.k) {
    case "a":
    case "s":
    case "m":
    case "d":
      collectNodes(a.l, out);
      collectNodes(a.r, out);
      break;
    case "p":
      collectNodes(a.b, out);
      break;
  }
  return out;
}

/** Evaluation working steps: substitution, key sub-results, answer. */
export function evalSteps(
  src: string,
  env: Env,
  answer: Frac,
): {
  reasoning: string;
  working: string;
  markCode: MarkStep["markCode"];
  marks: number;
}[] {
  const ast = parseExpr(src);
  const steps: {
    reasoning: string;
    working: string;
    markCode: MarkStep["markCode"];
    marks: number;
  }[] = [];
  steps.push({
    reasoning: "Replace each variable with its given value.",
    working: substTex(ast, env),
    markCode: "M",
    marks: 1,
  });
  // pick interesting subtrees: powers first, then largest proper subtrees
  const nodes = collectNodes(ast).filter((n) => n !== ast);
  const pows = nodes.filter((n) => n.k === "p");
  const others = nodes
    .filter((n) => n.k !== "p" && astSize(n) >= 4)
    .sort((a, b) => astSize(b) - astSize(a));
  const picks = [...pows, ...others].slice(0, 3);
  for (const n of picks) {
    let v: Frac;
    try {
      v = evalAst(n, env);
    } catch {
      continue;
    }
    steps.push({
      reasoning: "Apply the order of operations (BODMAS).",
      working: `${substTex(n, env)}=${v.d === 1 ? v.n : `\\frac{${v.n}}{${v.d}}`}`,
      markCode: "M",
      marks: 1,
    });
  }
  steps.push({
    reasoning: "State the final value.",
    working:
      answer.d === 1 ? `${answer.n}` : `\\frac{${answer.n}}{${answer.d}}`,
    markCode: "A",
    marks: 1,
  });
  return steps;
}

/* ================================================================== */
/* Linear equation solver                                               */
/* ================================================================== */

export type EqResult = {
  varName: string;
  answer: Frac;
  lhsTex: string;
  rhsTex: string;
  /** Simplified lhs = A v (+B moved) i.e. collected form "A v = D" */
  collectTex: string;
  steps: MarkStep[];
};

function linPolyTex(p: Poly, v: string): string {
  // render A*v + B as "A v = D" pieces
  let a: Frac = fr(0),
    b: Frac = fr(0);
  for (const [k, c] of p) {
    if (k === `${v}1`) a = c;
    else if (k === "") b = c;
    else throw new Error(`Nonlinear term ${k}`);
  }
  return `${coefVarTex(a, v)} = ${constTex(fneg(b))}`;
}

function coefVarTex(a: Frac, v: string): string {
  if (a.d !== 1) return `\\frac{${a.n}}{${a.d}}${v}`;
  if (a.n === 1) return v;
  if (a.n === -1) return `-${v}`;
  return `${a.n}${v}`;
}
function constTex(c: Frac): string {
  if (c.d === 1) return `${c.n}`;
  if (c.n < 0) return `-\\frac{${-c.n}}{${c.d}}`;
  return `\\frac{${c.n}}{${c.d}}`;
}
function absConstTex(c: Frac): string {
  return constTex({ n: Math.abs(c.n), d: c.d });
}

function lcmDenoms(coeffs: Frac[]): number {
  let l = 1;
  for (const c of coeffs) {
    const d = c.d;
    l = (l * d) / gcdN(l, d);
  }
  return l;
}
function gcdN(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

function dedupeSteps(steps: MarkStep[]): MarkStep[] {
  const out: MarkStep[] = [];
  steps.forEach((s, i) => {
    const w = (s.working ?? "").replace(/\s+/g, "");
    const prev = out.length
      ? (out[out.length - 1].working ?? "").replace(/\s+/g, "")
      : "";
    if (i < steps.length - 1 && w !== "" && w === prev) return;
    out.push(s);
  });
  return out;
}

export function solveEquation(src: string): EqResult {
  const eqIdx = src.indexOf("=");
  if (eqIdx < 0) throw new Error("No '=' in equation");
  const lhsStr = src.slice(0, eqIdx).trim();
  const rhsStr = src.slice(eqIdx + 1).trim();
  const lp = polyOfStr(lhsStr),
    rp = polyOfStr(rhsStr);
  const diff = polySub(lp, rp);
  const vars = polyVars(diff);
  if (vars.length !== 1) throw new Error(`Expected one variable, got ${vars}`);
  const v = vars[0];
  let A = fr(0),
    B = fr(0);
  for (const [k, c] of diff) {
    if (k === `${v}1`) A = c;
    else if (k === "") B = c;
    else throw new Error(`Nonlinear term ${k} in ${src}`);
  }
  if (A.n === 0) throw new Error("No variable term");
  const answer = fdiv(fneg(B), A);
  const answerTex = constTex(answer);

  const norm = (s: string) => s.replace(/\s+/g, "");
  const lhsS = polyTex(lp),
    rhsS = polyTex(rp);
  const hasBrackets = /[()\[\]]/.test(lhsStr + rhsStr);
  const needSimplify =
    hasBrackets || norm(lhsS) !== norm(lhsStr) || norm(rhsS) !== norm(rhsStr);

  const steps: MarkStep[] = [];
  if (needSimplify) {
    steps.push({
      reasoning: hasBrackets
        ? "Expand brackets and collect like terms on each side."
        : "Write each side of the equation in simplified form.",
      working: `${lhsS}=${rhsS}`,
      markCode: "M",
      marks: 1,
    });
  }

  // Effective (possibly denominator-cleared) polys for the solve steps.
  const allCoeffs = [...lp.values(), ...rp.values()];
  const l = lcmDenoms(allCoeffs);
  let eLp = lp,
    eRp = rp,
    eDiff = diff,
    eA = A,
    eB = B;
  if (l > 1) {
    eLp = polyScale(lp, fr(l));
    eRp = polyScale(rp, fr(l));
    eDiff = polySub(eLp, eRp);
    eA = fr(0);
    eB = fr(0);
    for (const [k, c] of eDiff) {
      if (k === `${v}1`) eA = c;
      else if (k === "") eB = c;
    }
    steps.push({
      reasoning: `Clear fractions by multiplying every term by ${l}.`,
      working: `${polyTex(eLp)}=${polyTex(eRp)}`,
      markCode: "M",
      marks: 1,
    });
  }

  // Pattern: effective left side is A*v + K, right side constant c.
  const lpIsLinConst = (() => {
    let a = fr(0),
      k = fr(0),
      ok = true;
    for (const [key, c] of eLp) {
      if (key === `${v}1`) a = c;
      else if (key === "") k = c;
      else ok = false;
    }
    const rpConst = eRp.size === 0 || (eRp.size === 1 && eRp.has(""));
    return ok && rpConst && a.n !== 0
      ? { a, k, c: eRp.get("") ?? fr(0) }
      : null;
  })();

  if (lpIsLinConst) {
    // Pure one/two-step form: show inverse operations explicitly.
    const { a, k, c } = lpIsLinConst;
    const D = fsub(c, k); // value of A v
    if (k.n !== 0) {
      steps.push({
        reasoning:
          k.n > 0
            ? `Subtract ${absConstTex(k)} from both sides.`
            : `Add ${absConstTex(fneg(k))} to both sides.`,
        working:
          a.n === 1
            ? `${v} = ${constTex(c)} ${k.n > 0 ? "-" : "+"} ${absConstTex(k)}`
            : `${coefVarTex(a, v)} = ${constTex(D)}`,
        markCode: "M",
        marks: 1,
      });
    }
    if (a.n !== 1 && a.n !== -1) {
      if (a.d !== 1) {
        steps.push({
          reasoning: `Multiply both sides by ${a.d}.`,
          working: `${v} = ${constTex(D)} \\times ${a.d}`,
          markCode: "M",
          marks: 1,
        });
      } else {
        steps.push({
          reasoning: `Divide both sides by ${a.n < 0 ? "-" : ""}${Math.abs(a.n)}.`,
          working:
            a.n > 0
              ? `${v} = ${constTex(D)} \\div ${a.n}`
              : `${v} = ${constTex(D)} \\div \\left(${constTex(a)}\\right)`,
          markCode: "M",
          marks: 1,
        });
      }
    }
    steps.push({
      reasoning: "State the value of the unknown.",
      working: `${v}=${answerTex}`,
      markCode: "A",
      marks: 1,
    });
    return {
      varName: v,
      answer,
      lhsTex: lhsS,
      rhsTex: rhsS,
      collectTex: `${coefVarTex(eA, v)} = ${constTex(fneg(eB))}`,
      steps: dedupeSteps(steps),
    };
  }

  // Generic path: collect then isolate.
  const D = fneg(eB); // eA v = D
  const eAns = fdiv(D, eA);
  if (eA.n === 1 || eA.n === -1) {
    // standard form A v + B = 0, then read off the root
    const std = `${coefVarTex(eA, v)}${eB.n === 0 ? "" : eB.n > 0 ? ` + ${absConstTex(eB)}` : ` - ${absConstTex(eB)}`} = 0`;
    steps.push({
      reasoning: "Collect like terms so the equation is in standard form.",
      working: std,
      markCode: "M",
      marks: 1,
    });
  } else {
    steps.push({
      reasoning:
        "Collect the variable terms on one side and the constants on the other.",
      working: `${coefVarTex(eA, v)} = ${constTex(D)}`,
      markCode: "M",
      marks: 1,
    });
    if (eA.d !== 1) {
      steps.push({
        reasoning: `Multiply both sides by ${eA.d}.`,
        working: `${v} = ${constTex(D)} \\times ${eA.d}`,
        markCode: "M",
        marks: 1,
      });
    } else {
      steps.push({
        reasoning: `Divide both sides by ${eA.n < 0 ? "-" : ""}${Math.abs(eA.n)}.`,
        working:
          eA.n > 0
            ? `${v} = ${constTex(D)} \\div ${eA.n}`
            : `${v} = ${constTex(D)} \\div \\left(${constTex(eA)}\\right)`,
        markCode: "M",
        marks: 1,
      });
    }
  }
  steps.push({
    reasoning: "State the value of the unknown.",
    working: `${v}=${answerTex}`,
    markCode: "A",
    marks: 1,
  });
  return {
    varName: v,
    answer,
    lhsTex: lhsS,
    rhsTex: rhsS,
    collectTex: `${coefVarTex(eA, v)} = ${constTex(D)}`,
    steps: dedupeSteps(steps),
  };
}

/* ================================================================== */
/* Factorisation                                                         */
/* ================================================================== */

type LinFactor = { p: Poly; mult: number };

function gcdInts(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

/** Normalise a linear factor: primitive integer coeffs, positive leading coeff.
 *  Returns the factor and a sign s so that s * factor equals the input up to
 *  the content removed (callers fold s into the scalar). */
function normaliseLin(p: Poly): { p: Poly; s: 1 | -1 } {
  // scale to integers
  let l = 1;
  for (const c of p.values()) l = lcmDenoms2(l, c.d);
  let ip = polyScale(p, fr(l));
  // gcd of all coeffs
  let g = 0;
  for (const c of ip.values()) g = gcdInts(g, c.n);
  if (g > 1) ip = polyDivConst(ip, fr(g));
  // canonical sign: coefficient of the leading (highest-degree, then
  // alphabetically first variable) term must be positive.
  const deg1 = [...ip.keys()].filter((k) => monoDeg(k) === 1).sort();
  const leadKey = deg1[0] ?? "";
  const lead = ip.get(leadKey);
  let s: 1 | -1 = 1;
  if (lead && lead.n < 0) {
    ip = polyScale(ip, fr(-1));
    s = -1;
  }
  return { p: ip, s };
}
function lcmDenoms2(l: number, d: number): number {
  return (l * d) / gcdN(l, d);
}

function linKey(p: Poly): string {
  return [...p.entries()]
    .sort()
    .map(([k, c]) => `${k}:${c.n}/${c.d}`)
    .join("|");
}

function divisors(n: number): number[] {
  n = Math.abs(n);
  const out: number[] = [];
  for (let i = 1; i <= Math.sqrt(n); i++)
    if (n % i === 0) {
      out.push(i);
      if (i * i !== n) out.push(n / i);
    }
  return out.sort((a, b) => a - b);
}

/**
 * Factor a univariate polynomial (single variable) into content + linear
 * factors. Returns null if it cannot be fully factorised over integers.
 */
export function factorUnivar(p: Poly): {
  scalar: Frac;
  varPow: number;
  varName: string;
  factors: LinFactor[];
} | null {
  const vars = polyVars(p);
  if (vars.length !== 1) return null;
  const v = vars[0];
  // min exponent of v
  let minE = Infinity;
  for (const k of p.keys()) {
    const parts = parseMono(k);
    const e = parts.find(([vv]) => vv === v)?.[1] ?? 0;
    minE = Math.min(minE, e);
  }
  if (!isFinite(minE)) minE = 0;
  // extract var^minE into a fresh map
  let rest: Poly = new Map();
  for (const [k, c] of p) {
    const parts = parseMono(k);
    const e = parts.find(([vv]) => vv === v)?.[1] ?? 0;
    const ne = e - minE;
    const nk = ne === 0 ? "" : monoKey([[v, ne]]);
    const cur = rest.get(nk);
    const nv = cur ? fadd(cur, c) : c;
    if (nv.n === 0) rest.delete(nk);
    else rest.set(nk, nv);
  }
  // scale to integers
  let l = 1;
  for (const c of rest.values()) l = lcmDenoms2(l, c.d);
  rest = polyScale(rest, fr(l));
  // numeric content gcd
  let g = 0;
  for (const c of rest.values()) g = gcdInts(g, c.n);
  const scalar = fdiv(fr(g, l), fr(1)); // g/l ... careful sign handled later
  if (g !== 0) rest = polyDivConst(rest, fr(g));
  // now rest has integer coeffs, gcd 1
  // collect coefficients of v^0, v^1, v^2
  const coeffs = new Map<number, number>();
  for (const [k, c] of rest) {
    const parts = parseMono(k);
    const e = parts.find(([vv]) => vv === v)?.[1] ?? 0;
    coeffs.set(e, c.n);
  }
  const maxE = Math.max(...coeffs.keys());
  if (maxE === 0) {
    // constant only: scalar absorbs
    return {
      scalar: fmul(scalar, [...rest.values()][0] ?? fr(0)),
      varPow: minE,
      varName: v,
      factors: [],
    };
  }
  if (maxE === 1) {
    const b = coeffs.get(0) ?? 0,
      a = coeffs.get(1) ?? 0;
    const f = normaliseLin(
      polyAdd(polyConst(fr(b)), polyScale(polyVar(v), fr(a))),
    );
    return {
      scalar: fmul(scalar, fr(f.s)),
      varPow: minE,
      varName: v,
      factors: [{ p: f.p, mult: 1 }],
    };
  }
  if (maxE === 2) {
    let c2 = coeffs.get(2) ?? 0,
      c1 = coeffs.get(1) ?? 0,
      c0 = coeffs.get(0) ?? 0;
    let sgn = 1;
    if (c2 < 0) {
      c2 = -c2;
      c1 = -c1;
      c0 = -c0;
      sgn = -1;
    }
    const f = factorQuad(c2, c1, c0);
    if (!f) {
      // irreducible over the integers: keep the (primitive) quadratic as one factor
      const rp: Poly = new Map();
      for (const [e, c] of coeffs) {
        const k = e === 0 ? "" : `${v}${e}`;
        rp.set(k, fr(c));
      }
      return {
        scalar,
        varPow: minE,
        varName: v,
        factors: [{ p: rp, mult: 1 }],
      };
    }
    const sc0 = fmul(scalar, fr(sgn));
    const mk = (p: number, q: number) =>
      normaliseLin(polyAdd(polyConst(fr(q)), polyScale(polyVar(v), fr(p))));
    const L1 = mk(f.p, f.q),
      L2 = mk(f.r, f.s);
    const sc = fmul(sc0, fr(L1.s * L2.s));
    if (linKey(L1.p) === linKey(L2.p))
      return {
        scalar: sc,
        varPow: minE,
        varName: v,
        factors: [{ p: L1.p, mult: 2 }],
      };
    return {
      scalar: sc,
      varPow: minE,
      varName: v,
      factors: [
        { p: L1.p, mult: 1 },
        { p: L2.p, mult: 1 },
      ],
    };
  }
  return null;
}

/** Bivariate homogeneous quadratic factorisation (small integer search). */
export function factorBivar(
  p: Poly,
): { scalar: Frac; factors: LinFactor[] } | null {
  const vars = polyVars(p);
  if (vars.length !== 2) return null;
  const [u, w] = vars;
  // coeffs for u^2, uw, w^2, plus linear/const check
  let A = fr(0),
    B = fr(0),
    C = fr(0);
  let hasOther = false;
  for (const [k, c] of p) {
    const parts = parseMono(k).sort((a, b) => a[0].localeCompare(b[0]));
    const key = parts.map(([v, e]) => `${v}${e}`).join("");
    if (key === `${u}2`) A = c;
    else if (key === `${w}2`) C = c;
    else if (key === `${u}1${w}1`) B = c;
    else hasOther = true;
  }
  if (hasOther || (A.n === 0 && C.n === 0)) return null;
  // scale to ints
  let l = 1;
  for (const c of [A, B, C]) l = lcmDenoms2(l, c.d);
  const toI = (x: Frac) => {
    const y = fmul(x, fr(l));
    return y.d === 1 ? y.n : null;
  };
  const a = toI(A),
    b = toI(B),
    c = toI(C);
  if (a === null || b === null || c === null) return null;
  // search a1*c1=a, b1*d1=c, a1*d1 + b1*c1 = b  (factors (a1 u + b1 w)(c1 u + d1 w))
  for (const a1 of divisors(a))
    for (const a1s of [a1, -a1]) {
      if (a % a1s !== 0) continue;
      const c1 = a / a1s;
      for (const b1 of divisors(c))
        for (const b1s of [b1, -b1]) {
          if (c % b1s !== 0) continue;
          const d1 = c / b1s;
          if (a1s * d1 + b1s * c1 === b) {
            const f1 = normaliseLin(
              polyAdd(
                polyScale(polyVar(u), fr(a1s)),
                polyScale(polyVar(w), fr(b1s)),
              ),
            );
            const f2 = normaliseLin(
              polyAdd(
                polyScale(polyVar(u), fr(c1)),
                polyScale(polyVar(w), fr(d1)),
              ),
            );
            const scalar = fr(f1.s * f2.s, l);
            if (linKey(f1.p) === linKey(f2.p))
              return {
                scalar: fr(f1.s * f1.s, l),
                factors: [{ p: f1.p, mult: 2 }],
              };
            return {
              scalar,
              factors: [
                { p: f1.p, mult: 1 },
                { p: f2.p, mult: 1 },
              ],
            };
          }
        }
    }
  return null;
}

/** Generic factorisation entry: handles content, univariate and bivariate. */
export function factorPoly(p: Poly): {
  scalar: Frac;
  varPow: Map<string, number>;
  factors: { p: Poly; mult: number }[];
} | null {
  const vars = polyVars(p);
  if (vars.length === 0)
    return {
      scalar: [...p.values()][0] ?? fr(0),
      varPow: new Map(),
      factors: [],
    };
  if (vars.length === 1) {
    const r = factorUnivar(p);
    if (!r) return null;
    return {
      scalar: r.scalar,
      varPow: r.varPow > 0 ? new Map([[r.varName, r.varPow]]) : new Map(),
      factors: r.factors,
    };
  }
  if (vars.length >= 2) {
    // extract common monomial factor: min exponent per variable + numeric content
    const minE = new Map<string, number>();
    for (const v of vars) minE.set(v, Infinity);
    for (const k of p.keys()) {
      const pm = new Map(parseMono(k));
      for (const v of vars) {
        const e = pm.get(v) ?? 0;
        const cur = minE.get(v);
        if (cur === undefined || e < cur) minE.set(v, e);
      }
    }
    let l = 1;
    for (const c of p.values()) l = lcmDenoms2(l, c.d);
    const ip = polyScale(p, fr(l));
    let g = 0;
    for (const c of ip.values()) g = gcdInts(g, c.n);
    const content = fr(g, l);
    const extracted =
      l !== 1 || Math.abs(g) !== 1 || [...minE.values()].some((e) => e > 0);
    if (extracted) {
      const rest = polyDivMono(p, minE, content);
      const inner = factorPoly(rest);
      if (!inner) return null;
      const varPow = new Map<string, number>();
      for (const [v, e] of minE) if (e > 0) varPow.set(v, e);
      for (const [v, e] of inner.varPow)
        varPow.set(v, (varPow.get(v) ?? 0) + e);
      return {
        scalar: fmul(content, inner.scalar),
        varPow,
        factors: inner.factors,
      };
    }
    const degs = [...p.keys()].map(monoDeg);
    const maxD = Math.max(...degs);
    if (maxD <= 1) {
      // linear in any number of variables: single primitive factor + content
      const f = normaliseLin(p);
      let l2 = 1;
      for (const c of p.values()) l2 = lcmDenoms2(l2, c.d);
      const ip0 = polyScale(p, fr(l2));
      let g2 = 0;
      for (const c of ip0.values()) g2 = gcdInts(g2, c.n);
      const scalar = fr(g2 * f.s, l2);
      return { scalar, varPow: new Map(), factors: [{ p: f.p, mult: 1 }] };
    }
    if (vars.length === 2 && maxD === 2) {
      const r = factorBivar(p);
      if (r) return { scalar: r.scalar, varPow: new Map(), factors: r.factors };
    }
    // substitution u = product of the two variables (e.g. x^2 y^2 - 9 = (xy)^2 - 9)
    if (vars.length === 2) {
      const pv = tryProductVar(p, vars);
      if (pv) return pv;
    }
    return null;
  }
  return null;
}

/** If p is a polynomial in the product v1*v2 only, factor via univariate substitution. */
function tryProductVar(
  p: Poly,
  vars: string[],
): {
  scalar: Frac;
  varPow: Map<string, number>;
  factors: { p: Poly; mult: number }[];
} | null {
  const [u, w] = vars;
  // every monomial must have equal exponents of u and w
  for (const k of p.keys()) {
    const pm = new Map(parseMono(k));
    if ((pm.get(u) ?? 0) !== (pm.get(w) ?? 0)) return null;
  }
  // build univariate poly in fake variable "z" standing for u*w
  const pz: Poly = new Map();
  for (const [k, c] of p) {
    const pm = new Map(parseMono(k));
    const e = pm.get(u) ?? 0;
    const zk = e === 0 ? "" : `z${e}`;
    const cur = pz.get(zk);
    const nv = cur ? fadd(cur, c) : c;
    if (nv.n === 0) pz.delete(zk);
    else pz.set(zk, nv);
  }
  const r = factorUnivar(pz);
  if (!r) return null;
  // translate z^e -> (u w)^e in every factor poly and in varPow
  const trans = (q: Poly): Poly => {
    const out: Poly = new Map();
    for (const [k, c] of q) {
      if (k === "") {
        out.set("", c);
        continue;
      }
      const pm = new Map(parseMono(k));
      const ze = pm.get("z") ?? 0;
      const nk =
        ze === 0
          ? ""
          : monoKey([
              [u, ze],
              [w, ze],
            ]);
      const cur = out.get(nk);
      const nv = cur ? fadd(cur, c) : c;
      if (nv.n === 0) out.delete(nk);
      else out.set(nk, nv);
    }
    return out;
  };
  const varPow = new Map<string, number>();
  if (r.varPow > 0) {
    varPow.set(u, r.varPow);
    varPow.set(w, r.varPow);
  }
  return {
    scalar: r.scalar,
    varPow,
    factors: r.factors.map((f) => ({ p: trans(f.p), mult: f.mult })),
  };
}

/** Divide a polynomial by a monomial (per-variable exponents) and a scalar. */
function polyDivMono(p: Poly, varPow: Map<string, number>, s: Frac): Poly {
  const out: Poly = new Map();
  for (const [k, c] of p) {
    const np: [string, number][] = [];
    for (const [v, e] of parseMono(k)) {
      const ne = e - (varPow.get(v) ?? 0);
      if (ne > 0) np.push([v, ne]);
    }
    const nk = monoKey(np);
    const nc = fdiv(c, s);
    const cur = out.get(nk);
    const nv = cur ? fadd(cur, nc) : nc;
    if (nv.n === 0) out.delete(nk);
    else out.set(nk, nv);
  }
  return out;
}

/* ---------------- algebraic fraction simplification ---------------- */

export type FracResult = {
  answerTex: string;
  restrictionsTex: string[];
  steps: MarkStep[];
  /** Simplified numerator/denominator as polynomials (used by equation questions). */
  numPoly?: Poly;
  denPoly?: Poly;
};

function factorKey(p: Poly): string {
  return linKey(normaliseLin(p).p);
}

function linFactorTex(p: Poly): string {
  // render linear/bivariate factor nicely
  const vars = polyVars(p);
  const terms = [...p.entries()].sort(
    (a, b) => monoDeg(b[0]) - monoDeg(a[0]) || a[0].localeCompare(b[0]),
  );
  if (terms.length === 1) {
    const [k, c] = terms[0];
    return `${c.n === 1 ? "" : c.n === -1 ? "-" : c.n}${monoTex(k)}`;
  }
  let out = "";
  terms.forEach(([k, c], i) => {
    const mt = monoTex(k);
    const an = Math.abs(c.n);
    const body = mt ? (an === 1 ? mt : `${an}${mt}`) : `${an}`;
    if (i === 0) out = c.n < 0 ? `-${body}` : body;
    else out += c.n < 0 ? `-${body}` : `+${body}`;
  });
  return out;
}

function factorProductTex(
  factors: { p: Poly; mult: number }[],
  scalar: Frac,
  varPow: Map<string, number>,
): string {
  const parts: string[] = [];
  if (scalar.n === -1 && scalar.d === 1) parts.push("-");
  else if (scalar.n !== 1 || scalar.d !== 1) parts.push(ftex(scalar));
  for (const [v, e] of varPow)
    if (e > 0) parts.push(e === 1 ? v : `${v}^{${e}}`);
  for (const f of factors) {
    const ft = linFactorTex(f.p);
    parts.push(f.mult === 1 ? `(${ft})` : `(${ft})^{${f.mult}}`);
  }
  if (parts.length === 0) return "1";
  return parts.join("");
}

/**
 * Simplify num/den expression strings of the form "A/B" (single fraction)
 * or a product/quotient chain "A/B * C/D" etc. built from parsed polys.
 */
export function simplifyFractionChain(spec: string): FracResult {
  // spec like "(x^2+5x+6)/(x^2-9)" or chain with * and /
  // Tokenise manually on * and / at top level is hard post-parse; instead
  // require caller to pass array of {num,den} fraction strings.
  throw new Error("use simplifyFractions");
}

type FactorSide = {
  scalar: Frac;
  varPow: Map<string, number>;
  factors: LinFactor[];
};

function emptySide(): FactorSide {
  return { scalar: fr(1), varPow: new Map(), factors: [] };
}
function mergeSide(
  dst: FactorSide,
  src: { scalar: Frac; varPow: Map<string, number>; factors: LinFactor[] },
) {
  dst.scalar = fmul(dst.scalar, src.scalar);
  for (const [v, e] of src.varPow)
    dst.varPow.set(v, (dst.varPow.get(v) ?? 0) + e);
  for (const f of src.factors) {
    const ex = dst.factors.find((g) => factorKey(g.p) === factorKey(f.p));
    if (ex) ex.mult += f.mult;
    else dst.factors.push({ p: f.p, mult: f.mult });
  }
}

/** Values of the variables that make a denominator-side factorisation zero. */
function denSideRestrictions(side: FactorSide): string[] {
  const restrictions: string[] = [];
  const rootSet = new Set<string>();
  const factorSet = new Set<string>();
  const vars = new Set<string>();
  for (const f of side.factors) for (const v of polyVars(f.p)) vars.add(v);
  for (const v of side.varPow.keys()) vars.add(v);
  if (vars.size === 1) {
    const dv = [...vars][0];
    for (const f of side.factors) {
      let aC = fr(0),
        bC = fr(0),
        ok = true;
      for (const [k, c] of f.p) {
        const parts = parseMono(k);
        const e = parts.find(([vv]) => vv === dv)?.[1] ?? 0;
        if (e === 1 && parts.length === 1) aC = c;
        else if (e === 0) bC = c;
        else {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      if (aC.n !== 0) {
        const r = fdiv(fneg(bC), aC);
        rootSet.add(`${dv}=${r.d === 1 ? r.n : `\\frac{${r.n}}{${r.d}}`}`);
      }
    }
    for (const [v, e] of side.varPow)
      if (e > 0 && v === dv) rootSet.add(`${dv}=0`);
  } else {
    for (const f of side.factors) factorSet.add(`${linFactorTex(f.p)}\\neq0`);
    for (const [v, e] of side.varPow) if (e > 0) factorSet.add(`${v}\\neq0`);
  }
  for (const r of rootSet) restrictions.push(r.replace("=", "\\neq"));
  for (const r of factorSet) restrictions.push(r);
  return restrictions;
}

export function simplifyFractions(
  fracs: { num: string; den: string }[],
  ops: ("*" | "/")[],
): FracResult {
  // Factor each fraction separately, then combine factor lists. This keeps
  // every polynomial degree <= 2 and handles products/quotients of fractions.
  const numSide = emptySide(),
    denSide = emptySide();
  type FactSide = {
    scalar: Frac;
    varPow: Map<string, number>;
    factors: { p: Poly; mult: number }[];
  };
  const effN: FactSide[] = [],
    effD: FactSide[] = [];
  fracs.forEach((f, i) => {
    const n = polyOfStr(f.num),
      d = polyOfStr(f.den);
    const op = i === 0 ? "*" : ops[i - 1];
    let nf = factorPoly(n),
      df = factorPoly(d);
    if (!nf || !df) throw new Error(`Cannot factor ${f.num} / ${f.den}`);
    if (op === "/") {
      const t = nf;
      nf = df;
      df = t;
    }
    effN.push({
      scalar: nf.scalar,
      varPow: new Map(nf.varPow),
      factors: nf.factors.map((x) => ({ ...x })),
    });
    effD.push({
      scalar: df.scalar,
      varPow: new Map(df.varPow),
      factors: df.factors.map((x) => ({ ...x })),
    });
    mergeSide(numSide, nf);
    mergeSide(denSide, df);
  });

  // cancel common factors
  const numFactors = numSide.factors.map((f) => ({ ...f }));
  const denFactors = denSide.factors.map((f) => ({ ...f }));
  const cancelled: { p: Poly; mult: number }[] = [];
  for (const dn of denFactors) {
    const dk = factorKey(dn.p);
    const ni = numFactors.findIndex((f) => factorKey(f.p) === dk && f.mult > 0);
    if (ni >= 0) {
      const take = Math.min(dn.mult, numFactors[ni].mult);
      numFactors[ni].mult -= take;
      dn.mult -= take;
      if (take > 0) cancelled.push({ p: dn.p, mult: take });
    }
  }
  const nLive = numFactors.filter((f) => f.mult > 0);
  const dLive = denFactors.filter((f) => f.mult > 0);

  const scalar = fdiv(numSide.scalar, denSide.scalar);
  const nVP = new Map(numSide.varPow),
    dVP = new Map(denSide.varPow);
  for (const [v, e] of [...nVP]) {
    const de = dVP.get(v) ?? 0;
    const t = Math.min(e, de);
    if (t > 0) {
      nVP.set(v, e - t);
      dVP.set(v, de - t);
    }
  }
  for (const [v, e] of [...nVP]) if (e <= 0) nVP.delete(v);
  for (const [v, e] of [...dVP]) if (e <= 0) dVP.delete(v);

  // restrictions come from every polynomial that lands in the denominator
  // (use the original, pre-cancellation denominator side)
  const restrictions = denSideRestrictions(denSide);

  // a fractional scalar is cleaner with its denominator moved to the denominator
  const numScalar = scalar.d === 1 ? scalar : fr(scalar.n);
  const denScalar = scalar.d === 1 ? fr(1) : fr(scalar.d);
  let numTex = factorProductTex(nLive, numScalar, nVP);
  let denTex = factorProductTex(dLive, denScalar, dVP);
  if (/^\(.*\)$/.test(numTex) && !numTex.slice(1, -1).includes("("))
    numTex = numTex.slice(1, -1);
  if (/^\(.*\)$/.test(denTex) && !denTex.slice(1, -1).includes("("))
    denTex = denTex.slice(1, -1);
  const answerTex =
    dLive.length === 0 && dVP.size === 0
      ? numTex
      : `\\frac{${numTex}}{${denTex}}`;

  // ---- detailed markscheme steps ----
  const rawFracTex = (num: string, den: string) =>
    `\\frac{${astTex(parseExpr(num))}}{${astTex(parseExpr(den))}}`;
  const opSym = (o: string) => (o === "/" ? " \\div " : " \\times ");
  const origChain = fracs
    .map(
      (f, i) => (i === 0 ? "" : opSym(ops[i - 1])) + rawFracTex(f.num, f.den),
    )
    .join("");
  const effChain = fracs
    .map((f, i) => {
      const sw = i > 0 && ops[i - 1] === "/";
      return rawFracTex(sw ? f.den : f.num, sw ? f.num : f.den);
    })
    .join(" \\times ");
  const factChain = effN
    .map((nf, i) => {
      const fn = factorProductTex(nf.factors, nf.scalar, nf.varPow);
      const fd = factorProductTex(
        effD[i].factors,
        effD[i].scalar,
        effD[i].varPow,
      );
      return fd === "1" ? fn : `\\frac{${fn}}{${fd}}`;
    })
    .join(" \\times ");

  const steps: MarkStep[] = [];
  if (ops.includes("/")) {
    steps.push({
      reasoning: "Rewrite each division as multiplication by the reciprocal.",
      working: `${origChain}=${effChain}`,
      markCode: "M",
      marks: 1,
    });
  }
  steps.push({
    reasoning:
      fracs.length > 1
        ? "Factorise every numerator and denominator completely."
        : "Factorise the numerator and denominator completely.",
    working: factChain,
    markCode: "M",
    marks: 1,
  });
  if (cancelled.length > 0) {
    const cancTex = cancelled
      .map((c) => `(${linFactorTex(c.p)})`)
      .join("\\cdot");
    steps.push({
      reasoning: "Cancel the common factors.",
      working: cancTex,
      markCode: "M",
      marks: 1,
    });
  }
  steps.push({
    reasoning: "Multiply the remaining factors.",
    working: answerTex,
    markCode: "M",
    marks: 1,
  });
  const restrStep = restrictions.length
    ? ` \\quad ${restrictions.join(",\\;")}`
    : "";
  steps.push({
    reasoning: "State the result and the restrictions on the variables.",
    working: `${answerTex}${restrStep}`,
    markCode: "A",
    marks: 2,
  });
  const numPoly = sideToPoly({ scalar, varPow: nVP, factors: nLive });
  const denPoly = sideToPoly({ scalar: fr(1), varPow: dVP, factors: dLive });
  return {
    answerTex,
    restrictionsTex: restrictions,
    steps,
    numPoly,
    denPoly,
  };
}

/* ---------------- add / subtract algebraic fractions ---------------- */

/** Rebuild a polynomial from a factorised side (scalar * vars * factors). */
function sideToPoly(side: FactorSide): Poly {
  let r = polyConst(side.scalar);
  for (const [v, e] of side.varPow) {
    let vp = polyConst(fr(1));
    for (let i = 0; i < e; i++) vp = polyMul(vp, polyVar(v));
    r = polyMul(r, vp);
  }
  for (const f of side.factors)
    for (let i = 0; i < f.mult; i++) r = polyMul(r, f.p);
  return r;
}

function polyToFactorSide(p: Poly): FactorSide | null {
  const f = factorPoly(p);
  if (!f) return null;
  return {
    scalar: f.scalar,
    varPow: new Map(f.varPow),
    factors: f.factors.map((x) => ({ p: x.p, mult: x.mult })),
  };
}

/** Smallest positive integer that is a multiple of every |scalar.n|. */
function scalarLcm(fracs: Frac[]): Frac {
  let l = 1;
  for (const s of fracs) {
    const a = Math.abs(s.n);
    if (a > 1) l = (l / gcdN(l, a)) * a;
  }
  return fr(l);
}

/** Coefficient map (exponent -> coeff) for a univariate poly; null if multivariate. */
function uniCoeffs(p: Poly, v: string): Map<number, Frac> | null {
  const m = new Map<number, Frac>();
  for (const [k, c] of p) {
    const parts = parseMono(k);
    let e = 0;
    for (const [vv, ee] of parts) {
      if (vv !== v) return null;
      e += ee;
    }
    const cur = m.get(e);
    const nv = cur ? fadd(cur, c) : c;
    if (nv.n === 0) m.delete(e);
    else m.set(e, nv);
  }
  return m;
}

function uniDegree(m: Map<number, Frac>): number {
  let d = -Infinity;
  for (const e of m.keys()) if (e > d) d = e;
  return d;
}

/** Exact division of univariate polys over Frac; null if not exact. */
function uniPolyDiv(num: Poly, div: Poly): Poly | null {
  const nv = polyVars(num),
    dv = polyVars(div);
  if (dv.length === 0) {
    const dc = [...div.values()][0];
    if (!dc || dc.n === 0) return null;
    return polyDivConst(num, dc);
  }
  if (dv.length !== 1 || nv.length > 1 || nv[0] !== dv[0]) return null;
  const v = dv[0];
  const N = uniCoeffs(num, v),
    D = uniCoeffs(div, v);
  if (!N || !D || D.size === 0) return null;
  const rem = new Map(N);
  const quo = new Map<number, Frac>();
  const dDeg = uniDegree(D),
    dLead = D.get(dDeg)!;
  while (rem.size > 0 && uniDegree(rem) >= dDeg) {
    const e = uniDegree(rem) - dDeg;
    const c = fdiv(rem.get(uniDegree(rem))!, dLead);
    quo.set(e, c);
    for (const [de, dc] of D) {
      const ne = de + e;
      const cur = rem.get(ne);
      const nv2 = cur ? fsub(cur, fmul(c, dc)) : fneg(fmul(c, dc));
      if (nv2.n === 0) rem.delete(ne);
      else rem.set(ne, nv2);
    }
  }
  if (rem.size > 0) return null;
  const out: Poly = new Map();
  for (const [e, c] of quo) {
    const k = e === 0 ? "" : monoKey([[v, e]]);
    out.set(k, c);
  }
  return out;
}

/** Divide a univariate poly by v once; null if some term lacks v. */
function polyDivVarOnce(num: Poly, v: string): Poly | null {
  const out: Poly = new Map();
  for (const [k, c] of num) {
    const parts = parseMono(k);
    const ent = parts.find(([vv]) => vv === v);
    if (!ent || ent[1] === 0) return null;
    const np = parts
      .map(([vv, ee]): [string, number] => [vv, vv === v ? ee - 1 : ee])
      .filter(([, ee]) => ee > 0);
    const nk = monoKey(np);
    const cur = out.get(nk);
    const nv = cur ? fadd(cur, c) : c;
    if (nv.n === 0) out.delete(nk);
    else out.set(nk, nv);
  }
  return out;
}

/** Cancel denominator factors out of a numerator poly where possible. */
function cancelNumAgainstDen(
  num: Poly,
  den: FactorSide,
): { num: Poly; den: FactorSide; cancelled: string[] } {
  let n = num;
  const vp = new Map(den.varPow);
  const fac = den.factors.map((f) => ({ p: f.p, mult: f.mult }));
  const cancelled: string[] = [];
  for (const [v, e0] of [...vp]) {
    let e = e0,
      taken = 0;
    while (e > 0) {
      const q = polyDivVarOnce(n, v);
      if (!q) break;
      n = q;
      e--;
      taken++;
    }
    if (taken > 0) cancelled.push(taken === 1 ? v : `${v}^{${taken}}`);
    if (e === 0) vp.delete(v);
    else vp.set(v, e);
  }
  for (const f of fac) {
    while (f.mult > 0) {
      const q = uniPolyDiv(n, f.p);
      if (!q) break;
      n = q;
      f.mult--;
      cancelled.push(`(${linFactorTex(f.p)})`);
    }
  }
  return {
    num: n,
    den: {
      scalar: den.scalar,
      varPow: vp,
      factors: fac.filter((f) => f.mult > 0),
    },
    cancelled,
  };
}

/**
 * Add or subtract algebraic fractions over a lowest common denominator,
 * with detailed markscheme steps (factor denominators -> LCD -> combine ->
 * cancel -> restrictions).
 */
export function combineFractions(
  fracs: { num: string; den: string }[],
  ops: ("+" | "-")[],
): FracResult {
  const nPolys = fracs.map((f) => polyOfStr(f.num));
  const dSides = fracs.map((f) => {
    const s = polyToFactorSide(polyOfStr(f.den));
    if (!s) throw new Error(`Cannot factorise denominator: ${f.den}`);
    return s;
  });

  // lowest common denominator as a factorised side
  const lcdScalar = scalarLcm(dSides.map((s) => s.scalar));
  const lcdVP = new Map<string, number>();
  const lcdFac = new Map<string, { p: Poly; mult: number }>();
  for (const ds of dSides) {
    for (const [v, e] of ds.varPow)
      lcdVP.set(v, Math.max(lcdVP.get(v) ?? 0, e));
    for (const f of ds.factors) {
      const k = factorKey(f.p);
      const cur = lcdFac.get(k);
      if (cur) cur.mult = Math.max(cur.mult, f.mult);
      else lcdFac.set(k, { p: f.p, mult: f.mult });
    }
  }
  const lcd: FactorSide = {
    scalar: lcdScalar,
    varPow: lcdVP,
    factors: [...lcdFac.values()],
  };
  const lcdTex = factorProductTex(lcd.factors, lcd.scalar, lcdVP);

  // multiplier for each fraction = LCD / its denominator
  const terms: Poly[] = [];
  const termTexs: string[] = [];
  fracs.forEach((f, i) => {
    const ds = dSides[i];
    const mSide: FactorSide = {
      scalar: fdiv(lcdScalar, ds.scalar),
      varPow: new Map(),
      factors: [],
    };
    for (const [v, e] of lcdVP) {
      const d = e - (ds.varPow.get(v) ?? 0);
      if (d > 0) mSide.varPow.set(v, d);
    }
    for (const lf of lcd.factors) {
      const have =
        ds.factors.find((g) => factorKey(g.p) === factorKey(lf.p))?.mult ?? 0;
      if (lf.mult - have > 0)
        mSide.factors.push({ p: lf.p, mult: lf.mult - have });
    }
    const t = polyMul(nPolys[i], sideToPoly(mSide));
    terms.push(t);
    termTexs.push(polyTex(t));
  });

  // combine numerators
  let N: Poly = new Map();
  terms.forEach((t, i) => {
    if (i === 0) N = t;
    else N = ops[i - 1] === "+" ? polyAdd(N, t) : polySub(N, t);
  });

  // cancel common factors between numerator and LCD
  let nRes = N;
  let denRes: FactorSide = {
    scalar: lcd.scalar,
    varPow: new Map(lcd.varPow),
    factors: lcd.factors.map((f) => ({ p: f.p, mult: f.mult })),
  };
  const cancelled: string[] = [];
  if (!polyIsZero(N)) {
    const c = cancelNumAgainstDen(N, denRes);
    nRes = c.num;
    denRes = c.den;
    cancelled.push(...c.cancelled);
  }

  // reduce the denominator scalar against the numerator content
  const ds = denRes.scalar;
  if (!polyIsZero(nRes) && (ds.n !== 1 || ds.d !== 1)) {
    const allInt = [...nRes.values()].every((c) => c.d === 1);
    if (allInt) {
      let g = 0;
      for (const c of nRes.values()) g = gcdN(g, Math.abs(c.n));
      const sg = gcdN(g, Math.abs(ds.n));
      if (sg > 1) {
        nRes = polyScale(nRes, fr(1, sg));
        denRes = { ...denRes, scalar: fdiv(ds, fr(sg)) };
      }
    } else {
      const inv = fdiv(fr(1), ds);
      let ok = nRes.size > 0;
      for (const c of nRes.values())
        if (fmul(c, inv).d !== 1) {
          ok = false;
          break;
        }
      if (ok) {
        nRes = polyScale(nRes, inv);
        denRes = { ...denRes, scalar: fr(1) };
      }
    }
  }

  // ---- render result ----
  const restrictions = denSideRestrictions(lcd);
  const numTex = polyTex(nRes);
  const denEmpty =
    denRes.factors.length === 0 &&
    denRes.varPow.size === 0 &&
    denRes.scalar.n === 1 &&
    denRes.scalar.d === 1;
  const answerTex = polyIsZero(nRes)
    ? "0"
    : denEmpty
      ? numTex
      : `\\frac{${numTex}}{${factorProductTex(denRes.factors, denRes.scalar, denRes.varPow)}}`;

  // ---- detailed steps ----
  const opTex = (o?: string) => (o === "-" ? " - " : " + ");
  const origChain = fracs
    .map(
      (f, i) =>
        (i === 0 ? "" : opTex(ops[i - 1])) +
        `\\frac{${astTex(parseExpr(f.num))}}{${astTex(parseExpr(f.den))}}`,
    )
    .join("");
  const factChain = fracs
    .map(
      (f, i) =>
        (i === 0 ? "" : opTex(ops[i - 1])) +
        `\\frac{${astTex(parseExpr(f.num))}}{${factorProductTex(dSides[i].factors, dSides[i].scalar, dSides[i].varPow)}}`,
    )
    .join("");
  const overLcd = termTexs
    .map((t, i) => `\\frac{${t}}{${lcdTex}}`)
    .map((t, i) => (i === 0 ? t : opTex(ops[i - 1]) + t))
    .join("");
  const hasSub = ops.includes("-");
  const restrStep = restrictions.length
    ? ` \\quad ${restrictions.join(",\\;")}`
    : "";

  const steps: MarkStep[] = [
    {
      reasoning: "Factorise each denominator.",
      working: `${origChain}=${factChain}`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning:
        "The lowest common denominator uses the highest power of each factor.",
      working: lcdTex,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: hasSub
        ? "Rewrite each fraction over the common denominator. The minus sign applies to the whole numerator of the fraction being subtracted."
        : "Rewrite each fraction over the common denominator.",
      working: overLcd,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: hasSub
        ? "Subtract the entire second numerator and combine the numerators."
        : "Add the numerators over the common denominator.",
      working: `\\frac{${polyTex(N)}}{${lcdTex}}`,
      markCode: "M",
      marks: 1,
    },
  ];
  if (cancelled.length > 0) {
    steps.push({
      reasoning: "Factorise the numerator and cancel common factors.",
      working: cancelled.join(" \\cdot "),
      markCode: "M",
      marks: 1,
    });
  }
  steps.push({
    reasoning: "Write the simplified result and state the restrictions.",
    working: `${answerTex}${restrStep}`,
    markCode: "A",
    marks: 2,
  });

  return {
    answerTex,
    restrictionsTex: restrictions,
    steps,
    numPoly: nRes,
    denPoly: sideToPoly(denRes),
  };
}

/* ---------------- factorisation question helper ---------------- */

export function factorResultTex(p: Poly): string | null {
  const f = factorPoly(p);
  if (!f) return null;
  // include scalar sign and varPow
  return factorProductTex(f.factors, f.scalar, f.varPow);
}

/* ================================================================== */
/* Symbolic renderer + question factories                              */
/* ================================================================== */

/* ---------- symbolic LaTeX renderer (no evaluation) ---------- */

function astPrec(k: A["k"]): number {
  return k === "a" || k === "s" ? 1 : k === "m" || k === "d" ? 2 : 3;
}
function astSide(a: A, parent: number): string {
  const t = astTex(a);
  return astPrec(a.k) <= parent ? `\\left(${t}\\right)` : t;
}
function astMul(l: A, r: A): string {
  const lt = astTex(l),
    rt = astTex(r);
  const lw = astPrec(l.k) <= 1 ? `\\left(${lt}\\right)` : lt;
  const rw = astPrec(r.k) <= 1 ? `\\left(${rt}\\right)` : rt;
  if (l.k === "n" && r.k === "n") return `${lt} \\cdot ${rt}`;
  if (l.k === "n") return `${lt}${rw}`;
  if (r.k === "n") return `${lw} \\cdot ${rt}`;
  return `${lw}${rw}`;
}
export function astTex(a: A): string {
  switch (a.k) {
    case "n":
      return a.v.d === 1 ? `${a.v.n}` : `\\frac{${a.v.n}}{${a.v.d}}`;
    case "v":
      return a.v;
    case "a":
      return `${astTex(a.l)} + ${astSide(a.r, 1)}`;
    case "s":
      return `${astTex(a.l)} - ${astSide(a.r, 1)}`;
    case "m":
      return astMul(a.l, a.r);
    case "d":
      return `\\frac{${astTex(a.l)}}{${astTex(a.r)}}`;
    case "p": {
      const b =
        a.b.k === "n" || a.b.k === "v"
          ? astTex(a.b)
          : `\\left(${astTex(a.b)}\\right)`;
      return `${b}^{${a.e}}`;
    }
  }
}

/* ---------- question factories ---------- */

export function eqQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eq: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const r = solveEquation(o.eq);
  const ans = `${r.varName}=${ftex(r.answer)}`;
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Solve for $${r.varName}$: $${r.lhsTex} = ${r.rhsTex}$.`,
    steps: r.steps,
    finalAnswer: ans,
    commonErrors: o.commonErrors ?? [
      "Moving a term across the equals sign without changing its sign.",
      "Dividing by the coefficient before dealing with brackets or fractions.",
    ],
  });
}

export function simpQuestion(o: {
  id: string;
  difficulty: Difficulty;
  expr: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const ast = parseExpr(o.expr);
  const res = polyTex(polyOfAst(ast));
  const disp = astTex(ast);
  const hasBr = /[()\[\]]/.test(o.expr);
  const steps: MarkStep[] = hasBr
    ? [
        {
          reasoning: "Expand the brackets.",
          working: `${disp}=${expandTex(ast)}`,
          markCode: "M",
          marks: 1,
        },
        {
          reasoning: "Collect like terms.",
          working: res,
          markCode: "A",
          marks: 1,
        },
      ]
    : [
        {
          reasoning: "Collect like terms and simplify.",
          working: `${disp}=${res}`,
          markCode: "A",
          marks: 2,
        },
      ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Simplify fully: $${disp}$.`,
    steps,
    finalAnswer: res,
    commonErrors: o.commonErrors ?? [
      "Adding coefficients of terms that contain different variables.",
      "Sign errors when removing brackets, e.g. writing $-(a-b)$ as $-a-b$.",
    ],
  });
}

export function expandQuestion(o: {
  id: string;
  difficulty: Difficulty;
  expr: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  return simpQuestion({
    ...o,
    stem:
      o.stem ?? `Expand and simplify fully: $${astTex(parseExpr(o.expr))}$.`,
    commonErrors: o.commonErrors ?? [
      "Missing a term when multiplying brackets, e.g. expanding $(a+b)(c+d)$ incompletely.",
      "Sign errors distributing a negative coefficient.",
    ],
  });
}

export function algEvalQuestion(o: {
  id: string;
  difficulty: Difficulty;
  expr: string;
  env: Record<string, number | Frac>;
  envTex: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const envF: Env = {};
  for (const [k, v] of Object.entries(o.env))
    envF[k] = typeof v === "number" ? fr(v) : v;
  const ast = parseExpr(o.expr);
  const answer = evalAst(ast, envF);
  const disp = astTex(ast);
  const steps = evalSteps(o.expr, envF, answer);
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Evaluate $${disp}$ when $${o.envTex}$.`,
    steps,
    finalAnswer: ftex(answer),
    commonErrors: o.commonErrors ?? [
      "Substituting a negative value without brackets, e.g. writing $-3^2$ instead of $(-3)^2$.",
      "Applying BODMAS in the wrong order, especially powers before multiplication.",
    ],
  });
}

export function fracQuestion(o: {
  id: string;
  difficulty: Difficulty;
  fracs: { num: string; den: string }[];
  ops: ("*" | "/")[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const r = simplifyFractions(o.fracs, o.ops);
  const fracTex = (f: { num: string; den: string }) =>
    `\\frac{${astTex(parseExpr(f.num))}}{${astTex(parseExpr(f.den))}}`;
  const chainTex =
    o.fracs.length === 1
      ? fracTex(o.fracs[0])
      : o.fracs
          .map(
            (f, i) =>
              (i === 0 ? "" : o.ops[i - 1] === "*" ? " \\times " : " \\div ") +
              fracTex(f),
          )
          .join("");
  const stem = o.stem ?? `Simplify fully: $${chainTex}$.`;
  const restr = r.restrictionsTex.length
    ? ` \\quad ${r.restrictionsTex.join(",\\;")}`
    : "";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem,
    steps: r.steps,
    finalAnswer: `${r.answerTex}${restr}`,
    commonErrors: o.commonErrors ?? [
      "Cancelling terms added or subtracted instead of factorising first.",
      "Forgetting to state the values of the variable that make the denominator zero.",
    ],
  });
}

/** Fraction chain question supporting +, -, *, /. */
export function fracOpQuestion(o: {
  id: string;
  difficulty: Difficulty;
  fracs: { num: string; den: string }[];
  ops: ("*" | "/" | "+" | "-")[];
  stem?: string;
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  const isAddSub = o.ops.some((x) => x === "+" || x === "-");
  const r = isAddSub
    ? combineFractions(o.fracs, o.ops as ("+" | "-")[])
    : simplifyFractions(o.fracs, o.ops as ("*" | "/")[]);
  const sym = (x: string) =>
    x === "*" ? " \\times " : x === "/" ? " \\div " : x === "+" ? " + " : " - ";
  const chainTex = o.fracs
    .map(
      (f, i) =>
        (i === 0 ? "" : sym(o.ops[i - 1])) +
        `\\frac{${astTex(parseExpr(f.num))}}{${astTex(parseExpr(f.den))}}`,
    )
    .join("");
  const stem = o.stem ?? `Simplify fully: $${chainTex}$.`;
  const restr = r.restrictionsTex.length
    ? ` \\quad ${r.restrictionsTex.join(",\\;")}`
    : "";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem,
    steps: r.steps,
    finalAnswer: `${r.answerTex}${restr}`,
    commonErrors: o.commonErrors ?? [
      "Cancelling terms added or subtracted instead of factorising first.",
      "Forgetting that the minus sign applies to the whole numerator being subtracted.",
      "Forgetting to state the values of the variable that make a denominator zero.",
    ],
    examinerNote: o.examinerNote,
  });
}

/** Equation whose left side is a fraction chain, e.g. (2/x) ÷ (4/x) = 3. */
export function fracEqQuestion(o: {
  id: string;
  difficulty: Difficulty;
  fracs: { num: string; den: string }[];
  ops: ("*" | "/" | "+" | "-")[];
  rhs: string;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const isAddSub = o.ops.some((x) => x === "+" || x === "-");
  const r = isAddSub
    ? combineFractions(o.fracs, o.ops as ("+" | "-")[])
    : simplifyFractions(o.fracs, o.ops as ("*" | "/")[]);
  const N = r.numPoly;
  const D = r.denPoly;
  if (!N || !D) throw new Error("fracEq: missing polys");
  const R = polyOfStr(o.rhs);
  const diff = polySub(N, polyMul(R, D));
  const vars = polyVars(diff);
  if (vars.length > 1) throw new Error("fracEq: expected one variable");
  const v = vars[0] ?? "x";
  // coefficient by degree
  const coeffOf = (e: number): Frac => {
    for (const [k, c] of diff) {
      const parts = parseMono(k);
      const ee = parts.find(([vv]) => vv === v)?.[1] ?? 0;
      const others = parts.filter(([vv]) => vv !== v);
      if (ee === e && others.length === 0) return c;
    }
    return fr(0);
  };
  let maxDeg = 0;
  for (const k of diff.keys()) {
    const parts = parseMono(k);
    const ee = parts.find(([vv]) => vv === v)?.[1] ?? 0;
    if (ee > maxDeg) maxDeg = ee;
  }
  const lhsChainTex = o.fracs
    .map(
      (f, i) =>
        (i === 0 ? "" : o.ops[i - 1] === "/" ? " \\div " : " \\times ") +
        `\\frac{${astTex(parseExpr(f.num))}}{${astTex(parseExpr(f.den))}}`,
    )
    .join("");
  const dTex = polyTex(D);
  const simpTex = dTex === "1" ? polyTex(N) : `\\frac{${polyTex(N)}}{${dTex}}`;
  const restr = r.restrictionsTex.length
    ? ` \\quad ${r.restrictionsTex.join(",\\;")}`
    : "";
  const steps: MarkStep[] = [
    {
      reasoning: "Simplify the left-hand side.",
      working: `${lhsChainTex}=${simpTex}`,
      markCode: "M",
      marks: 1,
    },
  ];
  let answerStr: string;
  let appendRestr = true;
  if (polyIsZero(diff)) {
    const excl = r.restrictionsTex
      .map((s) => s.replace("\\neq", "="))
      .join(",\\;");
    answerStr = excl
      ? `\\text{all values of } ${v} \\text{ except } ${excl}`
      : `\\text{all values of } ${v}`;
    appendRestr = false;
    steps.push({
      reasoning: "The equation reduces to an identity.",
      working: answerStr,
      markCode: "A",
      marks: 2,
    });
  } else if (vars.length === 0 || maxDeg === 0) {
    answerStr = "\\text{no solution}";
    steps.push({
      reasoning: "The equation reduces to a false statement.",
      working: answerStr,
      markCode: "A",
      marks: 2,
    });
  } else {
    const a2 = coeffOf(2),
      a1 = coeffOf(1),
      a0 = coeffOf(0);
    steps.push({
      reasoning:
        "Multiply out and collect terms to form a polynomial equation.",
      working: `${polyTex(diff)}=0`,
      markCode: "M",
      marks: 1,
    });
    if (maxDeg === 1) {
      const root = fdiv(fneg(a0), a1);
      answerStr = `${v}=${ftex(root)}`;
    } else if (maxDeg === 2) {
      const rt = rootsOf(a2, a1, a0);
      switch (rt.kind) {
        case "none":
          answerStr = "\\text{no real solutions}";
          break;
        case "repeat":
          answerStr = `${v}=${ftex(rt.r)}`;
          break;
        case "rational":
          answerStr = `${v}=${ftex(rt.r1)} \\text{ or } ${v}=${ftex(rt.r2)}`;
          break;
        case "surd":
          answerStr = rootsAnswer(rt).replace(/x=/g, `${v}=`);
          break;
      }
    } else {
      throw new Error(`fracEq: degree ${maxDeg} unsupported`);
    }
    steps.push({
      reasoning:
        "Solve the equation, excluding values that make a denominator zero.",
      working: `${answerStr}${restr}`,
      markCode: "A",
      marks: 2,
    });
  }
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Solve for $${v}$: $${lhsChainTex} = ${astTex(parseExpr(o.rhs))}$.`,
    steps,
    finalAnswer:
      answerStr === "\\text{no solution}" ||
      answerStr === "\\text{no real solutions}" ||
      !appendRestr
        ? answerStr
        : `${answerStr}${restr}`,
    commonErrors: o.commonErrors ?? [
      "Cancelling factors that contain the variable without noting the excluded values.",
      "Forgetting that a simplified constant equal to the right side gives no solution.",
    ],
  });
}

/** Open-response question with a hand-written markscheme (reasoning items). */
export function openQuestion(o: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MarkStep[];
  finalAnswer: string;
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem,
    steps: o.steps,
    finalAnswer: o.finalAnswer,
    commonErrors: o.commonErrors,
    examinerNote: o.examinerNote,
  });
}

export function factQuestion(o: {
  id: string;
  difficulty: Difficulty;
  expr: string;
  answerTex?: string;
  steps?: MarkStep[];
  stem?: string;
  commonErrors?: string[];
}): Question {
  const ast = parseExpr(o.expr);
  const disp = astTex(ast);
  const res = o.answerTex ?? factorResultTex(polyOfAst(ast));
  if (!res) throw new Error(`Cannot factorise: ${o.expr}`);
  const steps =
    o.steps ??
    (() => {
      const f = factorPoly(polyOfAst(ast));
      if (!f)
        return [
          {
            reasoning: "Factorise completely.",
            working: res,
            markCode: "A" as const,
            marks: 2,
          },
        ];
      const hasContent =
        f.scalar.n !== 1 ||
        f.scalar.d !== 1 ||
        [...f.varPow.values()].some((e) => e > 0);
      const restTex = factorProductTex(f.factors, fr(1), f.varPow);
      const s1work = hasContent
        ? `${disp}=${contentPrefix(f)}${restTex}`
        : disp;
      return [
        {
          reasoning: hasContent
            ? "Take out the highest common factor, then factorise."
            : "Factorise into linear factors.",
          working: s1work,
          markCode: "M" as const,
          marks: 1,
        },
        {
          reasoning: "State the complete factorisation.",
          working: res,
          markCode: "A" as const,
          marks: 1,
        },
      ];
    })();
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Factorise fully: $${disp}$.`,
    steps,
    finalAnswer: res,
    commonErrors: o.commonErrors ?? [
      "Missing a factor, e.g. stopping at a common factor when a quadratic still factorises.",
      "Sign errors when factorising, e.g. writing $(x-3)(x+2)$ for $x^2-x-6$.",
    ],
  });
}

function contentPrefix(f: {
  scalar: Frac;
  varPow: Map<string, number>;
  factors: { p: Poly; mult: number }[];
}): string {
  const parts: string[] = [];
  if (f.scalar.n === -1 && f.scalar.d === 1) parts.push("-");
  else if (f.scalar.n !== 1 || f.scalar.d !== 1) parts.push(ftex(f.scalar));
  for (const [v, e] of f.varPow)
    if (e > 0) parts.push(e === 1 ? v : `${v}^{${e}}`);
  return parts.join("");
}

/* ---------- quadratic / word-problem equation helpers ---------- */

/** Solve a univariate equation up to degree 2 (used for "find the missing value" sets). */
export function quadEqQuestion(o: {
  id: string;
  difficulty: Difficulty;
  eq: string;
  stem?: string;
}): Question {
  const eqIdx = o.eq.indexOf("=");
  const lp = polyOfStr(o.eq.slice(0, eqIdx).trim());
  const rp = polyOfStr(o.eq.slice(eqIdx + 1).trim());
  const diff = polySub(lp, rp);
  const vars = polyVars(diff);
  if (vars.length !== 1)
    throw new Error(`quadEq: expected one variable in ${o.eq}`);
  const v = vars[0];
  let a = fr(0),
    b = fr(0),
    c = fr(0);
  for (const [k, coef] of diff) {
    if (k === `${v}2`) a = coef;
    else if (k === `${v}1`) b = coef;
    else if (k === "") c = coef;
    else throw new Error(`quadEq: unexpected term ${k} in ${o.eq}`);
  }
  if (a.n === 0) throw new Error(`quadEq: not quadratic: ${o.eq}`);
  const rt = rootsOf(a, b, c);
  const ans = (() => {
    switch (rt.kind) {
      case "none":
        return "no real solutions";
      case "repeat":
        return `${v}=${ftex(rt.r)}`;
      case "rational":
        return `${v}=${ftex(rt.r1)} \\text{ or } ${v}=${ftex(rt.r2)}`;
      case "surd":
        return rootsAnswer(rt).replace(/x=/g, `${v}=`);
    }
  })();
  const steps: MarkStep[] = [
    {
      reasoning: "Collect terms to write the equation in standard form.",
      working: `${polyTex(diff)}=0`,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: "Solve the quadratic equation.",
      working: ans,
      markCode: "A",
      marks: 2,
    },
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Solve for $${v}$: $${polyTex(lp)} = ${polyTex(rp)}$.`,
    steps,
    finalAnswer: ans,
    commonErrors: [
      "Sign errors when moving all terms to one side.",
      "For $x^2=k$ type equations, forgetting the negative solution.",
    ],
  });
}

/** Word problem: narrative stem + "form an equation and solve" steps. */
export function wordEqQuestion(o: {
  id: string;
  difficulty: Difficulty;
  story: string;
  eq: string;
}): Question {
  const r = solveEquation(o.eq);
  const form: MarkStep = {
    reasoning: "Form an equation from the information.",
    working: `${r.lhsTex} = ${r.rhsTex}`,
    markCode: "M",
    marks: 1,
  };
  const norm = (s?: string) => (s ?? "").replace(/\s+/g, "");
  const steps: MarkStep[] = [form];
  for (const s of r.steps) {
    if (norm(s.working) !== norm(steps[steps.length - 1].working))
      steps.push(s);
  }
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.story} Form an equation and solve.`,
    steps,
    finalAnswer: `${r.varName}=${ftex(r.answer)}`,
    commonErrors: [
      "Writing the equation the wrong way round, e.g. dividing where the story says multiply.",
      "Arithmetic slips when applying inverse operations.",
    ],
  });
}

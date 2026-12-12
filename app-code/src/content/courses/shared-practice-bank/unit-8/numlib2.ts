import {
  fr,
  fadd,
  fsub,
  fmul,
  fdiv,
  ftex,
  mq,
  qstep,
  type Frac,
} from "../quadlib.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";
import { ilcm, pf, resTex, decParts, dtex } from "./numlib.ts";

/* ================================================================== */
/* 9. Missing values in fraction equations                              */
/* ================================================================== */

export type EqSide = { n: number | "?"; d: number | "?" };

export function missingQ(o: {
  id: string;
  difficulty: Difficulty;
  a: EqSide;
  b: EqSide;
  op: "+" | "-" | "*" | "/";
  c: Frac;
  stem?: string;
}): Question {
  const steps: MarkStep[] = [];
  const sideTex = (s: EqSide) =>
    s.n === "?" || s.d === "?"
      ? `\\frac{${s.n === "?" ? "?" : s.n}}{${s.d === "?" ? "?" : s.d}}`
      : ftex(fr(s.n as number, s.d as number));
  const known = (s: EqSide): Frac | null =>
    s.n === "?" || s.d === "?" ? null : fr(s.n as number, s.d as number);

  const aKnown = known(o.a);
  const bKnown = known(o.b);
  let missingSide: "a" | "b";
  let fixed: Frac;
  if (aKnown === null && bKnown !== null) {
    missingSide = "a";
    fixed = bKnown;
  } else if (bKnown === null && aKnown !== null) {
    missingSide = "b";
    fixed = aKnown;
  } else throw new Error("missingQ: need exactly one unknown side");
  const u = missingSide === "a" ? o.a : o.b;
  const unknownIsNum = u.n === "?";

  // value the unknown fraction must have
  let need: Frac;
  if (o.op === "+" || o.op === "-") {
    if (missingSide === "a") {
      need = o.op === "+" ? fsub(o.c, fixed) : fadd(o.c, fixed);
    } else {
      need = o.op === "+" ? fsub(o.c, fixed) : fsub(fixed, o.c);
    }
  } else if (o.op === "*") {
    need = fdiv(o.c, fixed);
  } else {
    if (missingSide === "a") need = fmul(o.c, fixed);
    else need = fdiv(fixed, o.c);
  }

  let answer: number;
  if (unknownIsNum) {
    // ?/u.d = need  =>  ? = need * u.d
    answer = (need.n * (u.d as number)) / need.d;
    steps.push(
      qstep(
        `Isolate the unknown fraction: it must equal ${ftex(need)}.`,
        undefined,
        "M",
      ),
      qstep(
        `The unknown numerator is ${ftex(need)} × ${u.d}.`,
        `?=${need.n}\\times${u.d}\\div${need.d}=${answer}`,
        "M",
      ),
    );
  } else {
    const nU = u.n as number;
    const den = fdiv(fr(nU), need);
    answer = den.d === 1 ? den.n : Math.round(den.n / den.d);
    steps.push(
      qstep(
        `Isolate the unknown fraction: it must equal ${ftex(need)}.`,
        undefined,
        "M",
      ),
      qstep(
        `If ${nU}/? = ${ftex(need)}, then ? = ${nU} ÷ ${ftex(need)}.`,
        `?=\\frac{${nU}}{${ftex(need)}}=${ftex(den)}`,
        "M",
      ),
    );
  }
  steps.push(qstep("Check by substituting back.", `?=${answer}`, "A"));
  const opSym =
    o.op === "+"
      ? "+"
      : o.op === "-"
        ? "-"
        : o.op === "*"
          ? "\\times"
          : "\\div";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Find the missing number: $${sideTex(o.a)} ${opSym} ${sideTex(o.b)}=${ftex(o.c)}$.`,
    steps,
    finalAnswer: `${answer}`,
  });
}

/* ================================================================== */
/* 10. Equivalent-fraction checks                                       */
/* ================================================================== */

export function equivCheckQ(o: {
  id: string;
  difficulty: Difficulty;
  pairs?: { a: Frac; b: Frac }[];
  mode: "truefalse" | "choose";
  target?: Frac;
  options?: { label: string; v: Frac }[];
  stem?: string;
}): Question {
  const steps: MarkStep[] = [];
  const eq = (x: Frac, y: Frac) => x.n * y.d === y.n * x.d;
  if (o.mode === "truefalse") {
    const results = (o.pairs ?? []).map((p) => eq(p.a, p.b));
    (o.pairs ?? []).forEach((p, i) => {
      steps.push(
        qstep(
          `Compare ${ftex(p.a)} and ${ftex(p.b)} by cross-multiplying.`,
          `${p.a.n}\\times${p.b.d}=${p.a.n * p.b.d}\\quad\\text{vs}\\quad ${p.b.n}\\times${p.a.d}=${p.b.n * p.a.d}`,
          "M",
        ),
        qstep(
          results[i] ? "The products are equal." : "The products differ.",
          results[i] ? "True" : "False",
          "A",
        ),
      );
    });
    const pairTex = (o.pairs ?? [])
      .map(
        (p, i) =>
          `(${String.fromCharCode(97 + i)}) $${ftex(p.a)}=${ftex(p.b)}$`,
      )
      .join("\\quad ");
    return mq({
      id: o.id,
      difficulty: o.difficulty,
      stem: o.stem ?? `Write True or False for each: ${pairTex}.`,
      steps,
      finalAnswer: results.map((r) => (r ? "True" : "False")).join("; "),
    });
  }
  const t = o.target!;
  const hits = (o.options ?? [])
    .filter((op) => eq(t, op.v))
    .map((op) => op.label);
  (o.options ?? []).forEach((op) => {
    steps.push(
      qstep(
        `Test option ${op.label}: is ${ftex(op.v)} equal to ${ftex(t)}?`,
        `${op.v.n}\\times${t.d}=${op.v.n * t.d}\\quad\\text{vs}\\quad ${t.n}\\times${op.v.d}=${t.n * op.v.d}`,
        "M",
      ),
    );
  });
  steps.push(qstep("Select all equivalent fractions.", hits.join(", "), "A"));
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Choose all fractions equivalent to $${ftex(t)}$: ${(o.options ?? []).map((x) => `${x.label}. $${ftex(x.v)}$`).join("  ")}.`,
    steps,
    finalAnswer: hits.join(", "),
  });
}

/* ================================================================== */
/* 11. BODMAS: order-of-operations evaluator                            */
/* ================================================================== */

type NExpr =
  | { k: "f"; v: Frac; tex: string }
  | { k: "op"; op: "+" | "-" | "*" | "/"; l: NExpr; r: NExpr; tex: string };

const tokenize = (s: string): string[] => {
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "\\") {
      if (s.startsWith("\\frac", i)) {
        const m = s.slice(i).match(/^\\frac\{(-?\d+)\}\{(-?\d+)\}/);
        if (!m) throw new Error("bad frac at " + i + ": " + s.slice(i, i + 30));
        out.push(`F${m[1]}/${m[2]}`);
        i += m[0].length;
        continue;
      }
      if (s.startsWith("\\times", i)) {
        out.push("*");
        i += 6;
        continue;
      }
      if (s.startsWith("\\div", i)) {
        out.push("/");
        i += 4;
        continue;
      }
      if (s.startsWith("\\left", i)) {
        i += 5;
        continue;
      }
      if (s.startsWith("\\right", i)) {
        i += 6;
        continue;
      }
      throw new Error("bad latex at " + i + ": " + s.slice(i, i + 20));
    }
    if (/[0-9]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      if (s.startsWith("\\frac", j)) {
        const m = s.slice(j).match(/^\\frac\{(-?\d+)\}\{(-?\d+)\}/);
        if (m) {
          out.push(`M${s.slice(i, j)}|${m[1]}/${m[2]}`);
          i = j + m[0].length;
          continue;
        }
      }
      out.push(s.slice(i, j));
      i = j;
      continue;
    }
    if ("+-*/()[]".includes(c)) {
      out.push(c);
      i++;
      continue;
    }
    if (c === "{") {
      out.push("(");
      i++;
      continue;
    }
    if (c === "}") {
      out.push(")");
      i++;
      continue;
    }
    throw new Error("bad char '" + c + "' in " + s);
  }
  return out;
};

export function parseBodmas(src: string): NExpr {
  const toks = tokenize(src);
  let pos = 0;
  const peek = () => toks[pos];
  const next = () => toks[pos++];

  const parseExpr = (): NExpr => {
    let l = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = next() as "+" | "-";
      const r = parseTerm();
      l = {
        k: "op",
        op,
        l,
        r,
        tex: `(${l.tex}${op === "+" ? "+" : "-"}${r.tex})`,
      };
    }
    return l;
  };
  const parseTerm = (): NExpr => {
    let l = parseFactor();
    while (peek() === "*" || peek() === "/") {
      const op = next() as "*" | "/";
      const r = parseFactor();
      l = {
        k: "op",
        op,
        l,
        r,
        tex: `(${l.tex}${op === "*" ? "\\times" : "\\div"}${r.tex})`,
      };
    }
    return l;
  };
  const parseFactor = (): NExpr => {
    const t = next();
    if (t === undefined) throw new Error("unexpected end");
    if (t === "(" || t === "[") {
      const e = parseExpr();
      const close = next();
      if (close !== ")" && close !== "]") throw new Error("unclosed bracket");
      return e;
    }
    if (t.startsWith("F")) {
      const [a, b] = t.slice(1).split("/").map(Number);
      const v = fr(a, b);
      return { k: "f", v, tex: ftex(v) };
    }
    if (t.startsWith("M")) {
      const [w, nd] = t.slice(1).split("|");
      const [a, b] = nd.split("/").map(Number);
      const v = fr(Number(w) * b + a, b);
      return { k: "f", v, tex: `${w}\\frac{${a}}{${b}}` };
    }
    if (/^[0-9.]+$/.test(t)) {
      const v = pf(t);
      return { k: "f", v, tex: t };
    }
    throw new Error("unexpected token " + t);
  };
  const e = parseExpr();
  if (pos !== toks.length)
    throw new Error("trailing tokens: " + toks.slice(pos).join(" "));
  return e;
}

function evalBodmas(
  e: NExpr,
  fmt: (f: Frac) => string = ftex,
  decMode = false,
): { v: Frac; steps: MarkStep[] } {
  if (e.k === "f") return { v: e.v, steps: [] };
  const L = evalBodmas(e.l, fmt, decMode);
  const R = evalBodmas(e.r, fmt, decMode);
  const steps = [...L.steps, ...R.steps];
  const op = e.op;
  let r: Frac;
  if (op === "+" || op === "-") {
    const Ld = ilcm(L.v.d, R.v.d);
    const aL = fr(L.v.n * (Ld / L.v.d), Ld);
    const bL = fr(R.v.n * (Ld / R.v.d), Ld);
    r = op === "+" ? fadd(aL, bL) : fsub(aL, bL);
    if (decMode) {
      steps.push(
        qstep(
          `Evaluate ${fmt(L.v)} ${op === "+" ? "+" : "-"} ${fmt(R.v)}, lining up the decimal points.`,
          `${fmt(L.v)}${op === "+" ? "+" : "-"}${fmt(R.v)}=${fmt(r)}`,
          "M",
        ),
      );
    } else {
      steps.push(
        qstep(
          `Evaluate ${ftex(L.v)} ${op === "+" ? "+" : "-"} ${ftex(R.v)} using denominator ${Ld}.`,
          `\\frac{${aL.n}${op === "+" ? "+" : "-"}${Math.abs(bL.n)}}{${Ld}}`,
          "M",
        ),
      );
      if (r.d !== Ld) steps.push(qstep("Simplify.", ftex(r), "M"));
    }
  } else if (op === "*") {
    r = fmul(L.v, R.v);
    if (decMode) {
      steps.push(
        qstep(
          `Multiply ${fmt(L.v)} by ${fmt(R.v)}.`,
          `${fmt(L.v)}\\times${fmt(R.v)}=${fmt(r)}`,
          "M",
        ),
      );
    } else {
      steps.push(
        qstep(
          `Multiply ${ftex(L.v)} ${op === "*" ? "\\times" : "\\div"} ${ftex(R.v)}.`,
          `\\frac{${L.v.n}\\times${R.v.n}}{${L.v.d}\\times${R.v.d}}`,
          "M",
        ),
      );
      if (r.n !== L.v.n * R.v.n || r.d !== L.v.d * R.v.d)
        steps.push(qstep("Simplify.", ftex(r), "M"));
    }
  } else {
    r = fdiv(L.v, R.v);
    if (decMode) {
      steps.push(
        qstep(
          `Divide ${fmt(L.v)} by ${fmt(R.v)}.`,
          `${fmt(L.v)}\\div${fmt(R.v)}=${fmt(r)}`,
          "M",
        ),
      );
    } else {
      steps.push(
        qstep(
          `Divide ${ftex(L.v)} by ${ftex(R.v)} (multiply by the reciprocal).`,
          `\\frac{${L.v.n}\\times${R.v.d}}{${L.v.d}\\times${R.v.n}}`,
          "M",
        ),
      );
      if (r.n !== L.v.n * R.v.d || r.d !== L.v.d * R.v.n)
        steps.push(qstep("Simplify.", ftex(r), "M"));
    }
  }
  return { v: r, steps };
}

export function bodmasQ(o: {
  id: string;
  difficulty: Difficulty;
  /** expression in LaTeX-lite: \frac{a}{b}, \times, \div, +, -, (, ), [, ] */
  expr: string;
  toMixed?: boolean;
  /** format operands/results as decimals (for decimal expressions) */
  dec?: boolean;
  stem?: string;
}): Question {
  const ast = parseBodmas(o.expr);
  const fmt = o.dec ? (f: Frac) => dtrim(f.n, f.d) : ftex;
  const { v, steps } = evalBodmas(ast, fmt, !!o.dec);
  steps.push(
    qstep(
      "Write the final answer.",
      o.dec ? dtrim(v.n, v.d) : resTex(v, !!o.toMixed),
      "A",
    ),
  );
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Evaluate $${o.expr}$, giving your answer in its simplest form.`,
    steps,
    finalAnswer: o.dec ? dtrim(v.n, v.d) : resTex(v, !!o.toMixed),
    commonErrors: [
      "Working left to right instead of multiplying/dividing before adding/subtracting.",
      "Ignoring brackets.",
    ],
  });
}

/* ================================================================== */
/* 11. Decimal arithmetic chains                                         */
/* ================================================================== */

/** Decimal string for n/d with trailing zeros trimmed (keeps \overline). */
export function dtrim(n: number, d: number): string {
  const p = decParts(n, d);
  let pre = p.pre;
  if (!p.rep) pre = pre.replace(/0+$/, "");
  let s = p.int;
  if (pre || p.rep) s += "." + pre;
  if (p.rep) s += `\\overline{${p.rep}}`;
  return s;
}

const dp = (s: string): number => {
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
};

/** Pad a decimal literal to p places: "2.5" -> "2.50". */
const padDec = (s: string, p: number): string => {
  const neg = s.startsWith("-");
  const t = neg ? s.slice(1) : s;
  const i = t.indexOf(".");
  if (i < 0) return s + (p > 0 ? "." + "0".repeat(p) : "");
  const have = t.length - i - 1;
  return s + "0".repeat(Math.max(0, p - have));
};

/** Exact decimal string of Frac v fixed to p places (terminates). */
const decFixed = (v: Frac, p: number): string => {
  const scaled = v.n * 10 ** p;
  const neg = scaled < 0;
  const a = Math.abs(scaled);
  const dd = v.d;
  if (a % dd !== 0) return dtrim(v.n, v.d);
  const ip = Math.floor(a / dd);
  const fp = a % dd;
  let frac = String(fp).padStart(p, "0");
  if (p === 0) frac = "";
  const body = frac ? `${ip}.${frac}` : String(ip);
  return (neg ? "-" : "") + body;
};

export function decChainQ(o: {
  id: string;
  difficulty: Difficulty;
  /** decimal literals, e.g. ["2.5","3.45","0.125"] */
  terms: string[];
  /** ops between terms; length = terms.length - 1 */
  ops: ("+" | "-" | "*" | "/")[];
  stem?: string;
}): Question {
  const vals = o.terms.map((t) => pf(t));
  const ops = [...o.ops];
  const steps: MarkStep[] = [];

  // Split into additive tiers: terms joined by + or - at top level;
  // each tier is a run of * / ops evaluated first (BODMAS).
  type Node = { v: Frac; tex: string; opBefore?: "+" | "-" | "*" | "/" };
  // Split into additive tiers: terms joined by + or - at top level.
  // tier = consecutive run of * / ops
  const tiers: { nodes: Node[] }[] = [];
  let cur: Node[] = [{ v: vals[0], tex: o.terms[0] }];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "*" || ops[i] === "/") {
      cur.push({ v: vals[i + 1], tex: o.terms[i + 1] });
      // mark op by storing on the right node
      cur[cur.length - 1].opBefore = ops[i] as "*" | "/";
    } else {
      tiers.push({ nodes: cur });
      cur = [{ v: vals[i + 1], tex: o.terms[i + 1], opBefore: ops[i] }];
    }
  }
  tiers.push({ nodes: cur });

  // evaluate each tier's */ chain
  const tierVals: Frac[] = [];
  const tierTex: string[] = [];
  for (const t of tiers) {
    let acc = t.nodes[0];
    for (let i = 1; i < t.nodes.length; i++) {
      const r = t.nodes[i];
      const op = r.opBefore as "*" | "/";
      const res = op === "*" ? fmul(acc.v, r.v) : fdiv(acc.v, r.v);
      if (op === "*") {
        const pa = dp(acc.tex), pb = dp(r.tex);
        const ai = acc.v.n * 10 ** pa;
        const bi = r.v.n * 10 ** pb;
        const prod = ai * bi;
        const places = pa + pb;
        const resStr = decFixed(res, places);
        steps.push(
          qstep(
            `Multiply ${acc.tex} by ${r.tex}: multiply the integers, then place the decimal point ${places} digit${places === 1 ? "" : "s"} from the right.`,
            `${acc.tex}\\times${r.tex}=${ai}\\times${bi}=${prod}\\Rightarrow${resStr}`,
            "M",
          ),
        );
      } else {
        // a / b with decimals: a = ai/10^pa, b = bi/10^pb
        const pa = dp(acc.tex), pb = dp(r.tex);
        const ai = acc.v.n * 10 ** pa;
        const bi = r.v.n * 10 ** pb;
        const resc = dtrim(res.n, res.d);
        if (bi === 1 && pb >= 1 && pb <= 3) {
          steps.push(
            qstep(
              `Dividing by 0.${"0".repeat(pb - 1)}1 is the same as multiplying by ${10 ** pb}.`,
              `${acc.tex}\\div${r.tex}=${acc.tex}\\times${10 ** pb}`,
              "M",
            ),
            qstep("Evaluate.", resc, "M"),
          );
        } else {
          steps.push(
            qstep(
              `Write both as fractions over powers of 10, then divide.`,
              `\\frac{${ai}}{${10 ** pa}}\\div\\frac{${bi}}{${10 ** pb}}=\\frac{${ai}\\times${10 ** pb}}{${bi}\\times${10 ** pa}}`,
              "M",
            ),
            qstep("Simplify and write as a decimal.", resc, "M"),
          );
        }
      }
      acc = { v: res, tex: dtrim(res.n, res.d) };
    }
    tierVals.push(acc.v);
    tierTex.push(acc.tex);
  }

  // additive pass
  let accV = tierVals[0];
  let accTex = tierTex[0];
  for (let i = 1; i < tierVals.length; i++) {
    const op = tiers[i].nodes[0].opBefore as "+" | "-";
    const res = op === "+" ? fadd(accV, tierVals[i]) : fsub(accV, tierVals[i]);
    const p = Math.max(dp(accTex), dp(tierTex[i]));
    const pa = padDec(accTex, p);
    const pb2 = padDec(tierTex[i], p);
    const resStr = decFixed(res, p);
    steps.push(
      qstep(
        `Line up the decimal points (same number of decimal places, ${p}) and ${op === "+" ? "add" : "subtract"}.`,
        `${pa}${op === "+" ? "+" : "-"}${pb2}=${resStr}`,
        "M",
      ),
    );
    accV = res;
    accTex = dtrim(res.n, res.d);
  }

  steps.push(qstep("Write the final answer.", dtrim(accV.n, accV.d), "A"));
  const exprTex = o.terms
    .map((t, i) => (i === 0 ? t : (o.ops[i - 1] === "*" ? "\\times" : o.ops[i - 1] === "/" ? "\\div" : o.ops[i - 1]) + t))
    .join("");
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Evaluate $${exprTex}$, giving your answer as a decimal.`,
    steps,
    finalAnswer: dtrim(accV.n, accV.d),
    commonErrors: [
      "Adding or subtracting digits without lining up the decimal points.",
      "For multiplication, miscounting the total number of decimal places.",
    ],
  });
}

/* ================================================================== */
/* 12. Fraction op decimal (answer as decimal)                          */
/* ================================================================== */

export type FDOperand =
  | { kind: "frac"; n: number; d: number; w?: number }
  | { kind: "dec"; s: string };

const fdVal = (x: FDOperand): Frac =>
  x.kind === "dec"
    ? pf(x.s)
    : x.w !== undefined
      ? fr(x.w * x.d + x.n, x.d)
      : fr(x.n, x.d);

const fdTex = (x: FDOperand): string =>
  x.kind === "dec"
    ? x.s
    : x.w !== undefined
      ? `${x.w}\\frac{${x.n}}{${x.d}}`
      : ftex(fr(x.n, x.d));

const fdAsFracTex = (x: FDOperand): string => ftex(fdVal(x));

export function fracDecQ(o: {
  id: string;
  difficulty: Difficulty;
  a: FDOperand;
  b: FDOperand;
  op: "*" | "/";
  stem?: string;
}): Question {
  const av = fdVal(o.a);
  const bv = fdVal(o.b);
  const res = o.op === "*" ? fmul(av, bv) : fdiv(av, bv);
  const steps: MarkStep[] = [];
  const aDec = o.a.kind === "dec";
  const bDec = o.b.kind === "dec";
  if (aDec || bDec) {
    const decOp = (aDec ? o.a : o.b) as { kind: "dec"; s: string };
    const sRaw = decOp.s;
    const neg = sRaw.startsWith("-");
    const t = neg ? sRaw.slice(1) : sRaw;
    const dot = t.indexOf(".");
    const ip = dot < 0 ? t : t.slice(0, dot);
    const fp = dot < 0 ? "" : t.slice(dot + 1);
    const places = fp.length;
    const digits = (ip + fp).replace(/^0+(?=\d)/, "") || "0";
    const N = Number(digits) * (neg ? -1 : 1);
    const den = 10 ** places;
    const simplified = ftex(fr(N, den));
    steps.push(
      qstep(
        `Write the decimal ${sRaw} as a fraction: ${places} decimal place${places === 1 ? "" : "s"} means divide by ${den}.`,
        `${sRaw}=\\frac{${N}}{${den}}${simplified !== `\\frac{${N}}{${den}}` ? `=${simplified}` : ""}`,
        "M",
      ),
    );
  }
  const sym = o.op === "*" ? "\\times" : "\\div";
  if (o.op === "*") {
    steps.push(
      qstep(
        `Multiply the fractions.`,
        `${fdAsFracTex(o.a)}\\times${fdAsFracTex(o.b)}=\\frac{${av.n}\\times${bv.n}}{${av.d}\\times${bv.d}}`,
        "M",
      ),
    );
  } else {
    steps.push(
      qstep(
        `Divide by multiplying by the reciprocal of ${fdAsFracTex(o.b)}.`,
        `${fdAsFracTex(o.a)}\\div${fdAsFracTex(o.b)}=${fdAsFracTex(o.a)}\\times\\frac{${bv.d}}{${bv.n}}`,
        "M",
      ),
    );
  }
  const rawN = o.op === "*" ? av.n * bv.n : av.n * bv.d;
  const rawD = o.op === "*" ? av.d * bv.d : av.d * bv.n;
  if (res.n !== rawN || res.d !== rawD)
    steps.push(qstep("Simplify the fraction.", ftex(res), "M"));
  steps.push(
    qstep(
      "Convert the fraction to a decimal.",
      `${ftex(res)}=${dtrim(res.n, res.d)}`,
      "A",
    ),
  );
  const ans = dtrim(res.n, res.d);
  const exprTex = `${fdTex(o.a)}${sym}${fdTex(o.b)}`;
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ?? `Evaluate $${exprTex}$, giving your answer as a decimal.`,
    steps,
    finalAnswer: ans,
    commonErrors: [
      "For division, multiplying by the fraction instead of its reciprocal.",
      "Converting the decimal to a fraction with the wrong power of 10.",
    ],
  });
}

/* ================================================================== */
/* 13. Generic question for hand-worked items                           */
/* ================================================================== */

export function manualQ(o: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: {
    reasoning: string;
    working?: string;
    code?: "M" | "A" | "B" | "R";
  }[];
  finalAnswer: string;
  totalMarks?: number;
  commonErrors?: string[];
}): Question {
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem,
    steps: o.steps.map((s) => ({
      reasoning: s.reasoning,
      working: s.working,
      marks: 1,
      markCode: s.code ?? "M",
    })),
    finalAnswer: o.finalAnswer,
    commonErrors: o.commonErrors,
  });
}

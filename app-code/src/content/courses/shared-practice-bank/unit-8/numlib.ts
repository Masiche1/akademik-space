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
  fIsInt,
  mq,
  qstep,
  type Frac,
} from "../quadlib.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";

/* ================================================================== */
/* Numeric fraction / decimal helpers                                  */
/* ================================================================== */

const igcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : igcd(b, a % b);
export const ilcm = (a: number, b: number): number =>
  (Math.abs(a) * Math.abs(b)) / (igcd(a, b) || 1);

/** LaTeX for a possibly-mixed rational: w n/d, improper n/d, or integer. */
export function mtex(w: number, n: number, d: number): string {
  const f = fr(n, d);
  if (w === 0) return ftex(f);
  const sign = f.n < 0 ? "-" : "";
  const an = Math.abs(f.n);
  if (f.d === 1) return `${sign}${w + an}`;
  return `${sign}${w}\\frac{${an}}{${f.d}}`;
}

/** Parse "a/b" or decimal string to Frac. */
export function pf(s: string): Frac {
  s = s.trim();
  if (s.includes("/")) {
    const [a, b] = s.split("/");
    return fr(Number(a), Number(b));
  }
  if (s.includes(".")) {
    const neg = s.startsWith("-");
    const t = neg ? s.slice(1) : s;
    const [i, f = ""] = t.split(".");
    const den = 10 ** f.length;
    return fr((neg ? -1 : 1) * (Number(i) * den + Number(f || 0)), den);
  }
  return fr(Number(s));
}

/** Exact decimal expansion of n/d: returns {pre, rep} where value =
 *  intPart.pre rep rep rep ... ; rep "" means terminating. */
export function decParts(
  n: number,
  d: number,
): {
  int: string;
  pre: string;
  rep: string;
} {
  const f = fr(n, d);
  const neg = f.n < 0;
  let num = Math.abs(f.n);
  const int = Math.floor(num / f.d);
  num -= int * f.d;
  const digs: number[] = [];
  const seen = new Map<number, number>();
  let pre = "",
    rep = "";
  for (let i = 0; i < 80; i++) {
    if (num === 0) break;
    if (seen.has(num)) {
      const start = seen.get(num)!;
      pre = digs.slice(0, start).join("");
      rep = digs.slice(start).join("");
      return { int: (neg ? "-" : "") + String(int), pre, rep };
    }
    seen.set(num, digs.length);
    num *= 10;
    const q = Math.floor(num / f.d);
    digs.push(q);
    num -= q * f.d;
  }
  pre = digs.join("");
  return { int: (neg ? "-" : "") + String(int), pre, rep };
}

/** LaTeX decimal for n/d, e.g. "0.125", "0.\\overline{3}", "2.1\\overline{6}". */
export function dtex(n: number, d: number): string {
  const p = decParts(n, d);
  let s = p.int;
  if (p.pre || p.rep) s += "." + p.pre;
  if (p.rep) s += `\\overline{${p.rep}}`;
  return s;
}

/** Percentage LaTeX for fraction n/d, e.g. "62.5\\%", "33.\\overline{3}\\%". */
export function ptex(n: number, d: number): string {
  return dtex(n * 100, d) + "\\%";
}

/** Format a Frac result as mixed number when |n|>d and toMixed, else ftex. */
export function resTex(r: Frac, toMixed: boolean): string {
  if (!toMixed || Math.abs(r.n) <= r.d) return ftex(r);
  const w = Math.trunc(r.n / r.d);
  const rem = r.n - w * r.d;
  return mtex(w, rem, r.d);
}

/* ================================================================== */
/* 1. Simplify a fraction                                                */
/* ================================================================== */

export function simpQ(o: {
  id: string;
  difficulty: Difficulty;
  num: number;
  den: number;
  toMixed?: boolean;
  stem?: string;
}): Question {
  const g = igcd(Math.abs(o.num), Math.abs(o.den)) || 1;
  const already = g === 1;
  const r = fr(o.num, o.den);
  const steps: MarkStep[] = [
    qstep(
      already
        ? `Find the highest common factor of ${Math.abs(o.num)} and ${o.den}.`
        : `Find the highest common factor of ${Math.abs(o.num)} and ${o.den}.`,
      `HCF(${Math.abs(o.num)},${o.den})=${g}`,
      "M",
    ),
  ];
  if (!already) {
    steps.push(
      qstep(
        `Divide the numerator and denominator by ${g}.`,
        `\\frac{${o.num / g}}{${o.den / g}}`,
        "M",
      ),
    );
  } else {
    steps.push(
      qstep(
        "The HCF is 1, so the fraction is already in its simplest form.",
        `\\frac{${o.num}}{${o.den}}`,
        "A",
      ),
    );
  }
  steps.push(
    qstep(
      o.toMixed && Math.abs(r.n) > r.d
        ? "Convert the improper fraction to a mixed number."
        : "Write the fraction in its simplest form.",
      resTex(r, !!o.toMixed),
      "A",
    ),
  );
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Simplify $${ftex(fr(o.num, o.den))}$.`,
    steps,
    finalAnswer: resTex(r, !!o.toMixed),
    commonErrors: [
      "Dividing only the numerator or only the denominator by the HCF.",
      "Subtracting the HCF instead of dividing by it.",
    ],
  });
}

/* ================================================================== */
/* 2. Fraction chains: + - × ÷ on numeric fractions                     */
/* ================================================================== */

export type NFrac = { w?: number; n: number; d: number };

const toImp = (f: NFrac): Frac =>
  fr((f.w ?? 0) * f.d + (f.n < 0 && f.w ? -Math.abs(f.n) : f.n), f.d);

/** LaTeX of an input frac spec (mixed-aware). */
function inTex(f: NFrac): string {
  return mtex(f.w ?? 0, f.n, f.d);
}

/** Pairwise operation with full working. Returns steps + result. */
function opSteps(
  acc: Frac,
  b: Frac,
  op: "+" | "-" | "*" | "/",
  label: string,
): { steps: MarkStep[]; r: Frac } {
  const steps: MarkStep[] = [];
  if (op === "+" || op === "-") {
    const L = ilcm(acc.d, b.d);
    const aL = fr(acc.n * (L / acc.d), L);
    const bL = fr(b.n * (L / b.d), L);
    steps.push(
      qstep(
        `Use the lowest common denominator ${L}.`,
        `\\text{LCD}(${acc.d},${b.d})=${L}`,
        "M",
      ),
      qstep(
        `Rewrite each fraction over ${L}.`,
        `${ftex(acc)}=${ftex(aL)},\\quad ${ftex(b)}=${ftex(bL)}`,
        "M",
      ),
    );
    const r = op === "+" ? fadd(aL, bL) : fsub(aL, bL);
    steps.push(
      qstep(
        `Combine the numerators over the common denominator.`,
        `\\frac{${aL.n}${op === "+" ? "+" : "-"}${Math.abs(bL.n)}}{${L}}`,
        "M",
      ),
    );
    if (r.d !== L || igcd(Math.abs(r.n), r.d) !== 1 || r.n === 0) {
      steps.push(qstep(`Simplify ${ftex(fr(r.n, L))}.`, ftex(r), "A"));
    }
    return { steps, r };
  }
  if (op === "*") {
    const r = fmul(acc, b);
    steps.push(
      qstep(
        "Multiply the numerators and the denominators.",
        `\\frac{${acc.n}\\times${b.n}}{${acc.d}\\times${b.d}}=\\frac{${acc.n * b.n}}{${acc.d * b.d}}`,
        "M",
      ),
    );
    if (r.n !== acc.n * b.n || r.d !== acc.d * b.d) {
      steps.push(qstep(`Simplify the product.`, ftex(r), "A"));
    } else {
      steps.push(
        qstep(`The product is already in simplest form.`, ftex(r), "A"),
      );
    }
    return { steps, r };
  }
  // division
  const inv = fr(b.d, b.n);
  const r = fmul(acc, inv);
  steps.push(
    qstep(
      "Change division to multiplication by the reciprocal of the second fraction.",
      `${ftex(acc)}\\times\\frac{${b.d}}{${b.n}}`,
      "M",
    ),
    qstep(
      "Multiply the numerators and the denominators.",
      `\\frac{${acc.n}\\times${b.d}}{${acc.d}\\times${b.n}}`,
      "M",
    ),
  );
  if (r.n !== acc.n * b.d || r.d !== acc.d * b.n) {
    steps.push(qstep(`Simplify the result.`, ftex(r), "A"));
  } else {
    steps.push(qstep(`The result is already in simplest form.`, ftex(r), "A"));
  }
  void label;
  return { steps, r };
}

export function fracChainQ(o: {
  id: string;
  difficulty: Difficulty;
  fracs: NFrac[];
  ops: ("+" | "-" | "*" | "/")[];
  toMixed?: boolean;
  stem?: string;
  commonErrors?: string[];
}): Question {
  const steps: MarkStep[] = [];
  const hasMixed = o.fracs.some((f) => (f.w ?? 0) !== 0);
  let acc = toImp(o.fracs[0]);
  if (hasMixed) {
    const conv = o.fracs
      .map((f, i) =>
        (f.w ?? 0) !== 0 ? `${inTex(f)}=${ftex(toImp(f))}` : null,
      )
      .filter(Boolean)
      .join(";\\quad ");
    steps.push(
      qstep(
        "Convert any mixed numbers to improper fractions first.",
        conv,
        "M",
      ),
    );
  }
  o.fracs.slice(1).forEach((f, i) => {
    const b = toImp(f);
    const op = o.ops[i];
    const sym =
      op === "+" ? "+" : op === "-" ? "-" : op === "*" ? "\\times" : "\\div";
    const sub = opSteps(acc, b, op, `${sym}`);
    steps.push(
      qstep(
        `${i === 0 ? "Now work out" : "Then"} ${ftex(acc)} ${sym} ${ftex(b)}.`,
        undefined,
        "M",
      ),
      ...sub.steps,
    );
    acc = sub.r;
  });
  const ans = resTex(acc, !!o.toMixed);
  if (o.fracs.length === 1) {
    steps.push(
      qstep("Write the fraction in its simplest form.", ftex(acc), "A"),
    );
  }
  const chainTex = o.fracs
    .map(
      (f, i) =>
        (i === 0
          ? ""
          : ` ${o.ops[i - 1] === "*" ? "\\times" : o.ops[i - 1] === "/" ? "\\div" : o.ops[i - 1]} `) +
        inTex(f),
    )
    .join("");
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Work out $${chainTex}$. Give your answer in its simplest form.`,
    steps,
    finalAnswer: ans,
    commonErrors: o.commonErrors ?? [
      "Adding or subtracting denominators as well as numerators.",
      "Forgetting to convert mixed numbers to improper fractions before operating.",
      "Multiplying before adding when brackets are present.",
    ],
  });
}

/* ================================================================== */
/* 3. Conversions                                                       */
/* ================================================================== */

export function toDecQ(o: {
  id: string;
  difficulty: Difficulty;
  num: number;
  den: number;
  stem?: string;
}): Question {
  const f = fr(o.num, o.den);
  const p = decParts(f.n, f.d);
  const recurring = p.rep !== "";
  const steps: MarkStep[] = [];
  if (!recurring) {
    // terminating: d = 2^a * 5^b -> k = max(a,b) decimal places
    let dd = f.d,
      a2 = 0,
      b5 = 0;
    while (dd % 2 === 0) {
      dd /= 2;
      a2++;
    }
    while (dd % 5 === 0) {
      dd /= 5;
      b5++;
    }
    const k = Math.max(a2, b5);
    const mult = 10 ** k / f.d;
    const scaled = f.n * mult;
    const s = String(Math.abs(scaled)).padStart(k + 1, "0");
    const intPart = s.slice(0, s.length - k) || "0";
    const fracPart = s.slice(s.length - k).replace(/0+$/, "");
    const decStr =
      (f.n < 0 ? "-" : "") + intPart + (fracPart ? "." + fracPart : "");
    steps.push(
      qstep(
        `Scale to a denominator of ${10 ** k} (only factors 2 and 5, so the decimal terminates).`,
        `${ftex(f)}=\\frac{${scaled}}{${10 ** k}}`,
        "M",
      ),
      qstep(
        `Place the decimal point ${k} digit${k === 1 ? "" : "s"} from the right.`,
        decStr,
        "A",
      ),
    );
    return mq({
      id: o.id,
      difficulty: o.difficulty,
      stem: o.stem ?? `Convert $${ftex(f)}$ to a decimal.`,
      steps,
      finalAnswer: decStr,
    });
  }
  steps.push(
    qstep(
      "Divide the numerator by the denominator using long division; the remainder repeats so the decimal is recurring.",
      `${ftex(f)}`,
      "M",
    ),
    qstep(
      "Write the decimal with the repeating digits under a bar.",
      dtex(f.n, f.d),
      "A",
    ),
  );
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert $${ftex(f)}$ to a decimal.`,
    steps,
    finalAnswer: dtex(f.n, f.d),
  });
}

export function toPctQ(o: {
  id: string;
  difficulty: Difficulty;
  num: number;
  den: number;
  stem?: string;
}): Question {
  const f = fr(o.num, o.den);
  const pct = fr(f.n * 100, f.d);
  const steps: MarkStep[] = [
    qstep(
      "Convert the fraction to a percentage by multiplying by 100.",
      `\\frac{${f.n}\\times100}{${f.d}}=\\frac{${f.n * 100}}{${f.d}}`,
      "M",
    ),
    qstep("Evaluate the percentage.", ptex(f.n, f.d), "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert $${ftex(f)}$ to a percentage.`,
    steps,
    finalAnswer: ptex(f.n, f.d),
  });
}

export function pctToFracQ(o: {
  id: string;
  difficulty: Difficulty;
  /** percent as fraction value, e.g. {n:45,d:1} or {n:1375,d:10} for 137.5% */
  pct: Frac;
  stem?: string;
}): Question {
  const hundred = fr(o.pct.n, o.pct.d * 100);
  const steps: MarkStep[] = [
    qstep(
      "Write the percentage over 100.",
      `${ftex(o.pct)}\\%=\\frac{${o.pct.n}}{${o.pct.d * 100}}`,
      "M",
    ),
    qstep("Simplify the fraction.", ftex(hundred), "A"),
  ];
  const pctTex = o.pct.d === 1 ? `${o.pct.n}\\%` : ftex(o.pct) + "\\%";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert ${pctTex} to a fraction in its simplest form.`,
    steps,
    finalAnswer: ftex(hundred),
  });
}

export function decToFracQ(o: {
  id: string;
  difficulty: Difficulty;
  /** integer part digits before the decimal point (default "0") */
  int?: string;
  /** non-repeating digits after the decimal point */
  frac: string;
  /** repeating digits (optional); if present the decimal is recurring */
  rep?: string;
  stem?: string;
}): Question {
  const steps: MarkStep[] = [];
  let ans: Frac;
  const intPart = o.int ?? "0";
  const decTexStr =
    `${intPart === "0" ? "0" : intPart}.` +
    o.frac +
    (o.rep ? `\\overline{${o.rep}}` : "");
  if (!o.rep) {
    const k = o.frac.length;
    const digits = (intPart + o.frac).replace(/^0+(?=\d)/, "");
    const scaled = Number(digits);
    ans = fr(scaled, 10 ** k);
    steps.push(
      qstep(
        `There are ${k} digit${k === 1 ? "" : "s"} after the decimal point, so write the number over ${10 ** k}.`,
        `${decTexStr}=\\frac{${scaled}}{${10 ** k}}`,
        "M",
      ),
      qstep("Simplify the fraction.", ftex(ans), "A"),
    );
  } else {
    // x = I + 0.P rep rep ... ; A=P digits, B=rep digits, a=len(P), b=len(rep)
    const a = o.frac.length;
    const b = o.rep.length;
    const A = o.frac === "" ? 0 : Number(o.frac);
    const B = Number(o.rep);
    const m = 10 ** b;
    const num = A * (m - 1) + B;
    const den = 10 ** a * (m - 1);
    const scaledInt = Number(intPart) * den;
    ans = fr(scaledInt + num, den);
    steps.push(
      qstep(
        "Let $x$ be the decimal. Multiply by $10^" +
          (a + b) +
          "$ so the recurring block aligns.",
        `x=${decTexStr}`,
        "M",
      ),
      qstep(
        "Subtract the two equations to eliminate the recurring tail.",
        `x=\\frac{${scaledInt + num}}{${den}}`,
        "M",
      ),
      qstep("Simplify the fraction.", ftex(ans), "A"),
    );
  }
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ?? `Express $${decTexStr}$ as a fraction in its simplest form.`,
    steps,
    finalAnswer: ftex(ans),
  });
}

export function decToPctQ(o: {
  id: string;
  difficulty: Difficulty;
  dec: Frac;
  stem?: string;
}): Question {
  const pct = fmul(o.dec, fr(100));
  const steps: MarkStep[] = [
    qstep(
      "Multiply the decimal by 100 to get a percentage.",
      `${dtex(o.dec.n, o.dec.d)}\\times100=${dtex(pct.n, pct.d)}`,
      "M",
    ),
    qstep("Write the percentage.", `${dtex(pct.n, pct.d)}\\%`, "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert $${dtex(o.dec.n, o.dec.d)}$ to a percentage.`,
    steps,
    finalAnswer: `${dtex(pct.n, pct.d)}\\%`,
  });
}

export function pctToDecQ(o: {
  id: string;
  difficulty: Difficulty;
  pct: Frac;
  stem?: string;
}): Question {
  const dec = fdiv(o.pct, fr(100));
  const steps: MarkStep[] = [
    qstep("Divide the percentage by 100.", `${ftex(o.pct)}\\div100`, "M"),
    qstep("Write the decimal.", dtex(dec.n, dec.d), "A"),
  ];
  const pctTexStr = o.pct.d === 1 ? `${o.pct.n}\\%` : ftex(o.pct) + "\\%";
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert ${pctTexStr} to a decimal.`,
    steps,
    finalAnswer: dtex(dec.n, dec.d),
  });
}

/* ================================================================== */
/* 4. Proper / improper / mixed                                         */
/* ================================================================== */

export function toImproperQ(o: {
  id: string;
  difficulty: Difficulty;
  w: number;
  n: number;
  d: number;
  stem?: string;
}): Question {
  const num = o.w * o.d + o.n;
  const steps: MarkStep[] = [
    qstep(
      "Multiply the whole number by the denominator and add the numerator.",
      `${o.w}\\times${o.d}+${o.n}=${num}`,
      "M",
    ),
    qstep("Write the improper fraction.", `\\frac{${num}}{${o.d}}`, "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert $${mtex(o.w, o.n, o.d)}$ to an improper fraction.`,
    steps,
    finalAnswer: `\\frac{${num}}{${o.d}}`,
  });
}

export function toMixedQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  d: number;
  stem?: string;
}): Question {
  const f = fr(o.n, o.d);
  const w = Math.trunc(f.n / f.d);
  const rem = f.n - w * f.d;
  const steps: MarkStep[] = [
    qstep(
      "Divide the numerator by the denominator to find the whole number part.",
      `${f.n}\\div${f.d}=${w}\\text{ remainder }${Math.abs(rem)}`,
      "M",
    ),
    qstep(
      "Write the remainder over the denominator as the fractional part.",
      mtex(w, rem, f.d),
      "A",
    ),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Convert $${ftex(f)}$ to a mixed number.`,
    steps,
    finalAnswer: mtex(w, rem, f.d),
  });
}

/* ================================================================== */
/* 5. Equivalent fractions                                              */
/* ================================================================== */

export function missNumQ(o: {
  id: string;
  difficulty: Difficulty;
  n1: number;
  d1: number;
  d2: number;
  stem?: string;
}): Question {
  const scale = o.d2 / o.d1;
  const n2 = o.n1 * scale;
  const steps: MarkStep[] = [
    qstep(
      `Find the factor that multiplies the denominator ${o.d1} to give ${o.d2}.`,
      `\\frac{${o.d2}}{${o.d1}}=${scale}`,
      "M",
    ),
    qstep(
      "Multiply the numerator by the same factor.",
      `${o.n1}\\times${scale}=${n2}`,
      "M",
    ),
    qstep("Write the equivalent fraction.", `\\frac{${n2}}{${o.d2}}`, "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Find the missing numerator: $\\frac{${o.n1}}{${o.d1}}=\\frac{?}{${o.d2}}$.`,
    steps,
    finalAnswer: `${n2}`,
  });
}

export function missDenQ(o: {
  id: string;
  difficulty: Difficulty;
  n1: number;
  d1: number;
  n2: number;
  stem?: string;
}): Question {
  const scale = o.n2 / o.n1;
  const d2 = o.d1 * scale;
  const steps: MarkStep[] = [
    qstep(
      `Find the factor that multiplies the numerator ${o.n1} to give ${o.n2}.`,
      `\\frac{${o.n2}}{${o.n1}}=${scale}`,
      "M",
    ),
    qstep(
      "Multiply the denominator by the same factor.",
      `${o.d1}\\times${scale}=${d2}`,
      "M",
    ),
    qstep("Write the equivalent fraction.", `\\frac{${o.n2}}{${d2}}`, "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Find the missing denominator: $\\frac{${o.n1}}{${o.d1}}=\\frac{${o.n2}}{?}$.`,
    steps,
    finalAnswer: `${d2}`,
  });
}

export function genEquivQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  d: number;
  count?: number;
  stem?: string;
}): Question {
  const k = o.count ?? 2;
  const steps: MarkStep[] = [
    qstep(
      "Multiply both the numerator and denominator by the same whole number to get an equivalent fraction.",
      `\\frac{${o.n}}{${o.d}}=\\frac{${o.n}\\times2}{${o.d}\\times2}=\\frac{${2 * o.n}}{${2 * o.d}}`,
      "M",
    ),
  ];
  const answers: string[] = [];
  for (let i = 2; i <= k + 1; i++) {
    answers.push(`\\frac{${o.n * i}}{${o.d * i}}`);
    if (i > 2)
      steps.push(
        qstep(
          `Repeat with factor ${i}.`,
          `\\frac{${o.n * i}}{${o.d * i}}`,
          "M",
        ),
      );
  }
  steps.push(
    qstep(`Write ${k} equivalent fractions.`, answers.join(";\\quad "), "A"),
  );
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ?? `Write ${k} fractions equivalent to $${ftex(fr(o.n, o.d))}$.`,
    steps,
    finalAnswer: answers.join(";\\quad "),
  });
}

/* ================================================================== */
/* 6. Comparing and ordering                                            */
/* ================================================================== */

export function compareQ(o: {
  id: string;
  difficulty: Difficulty;
  a: Frac;
  b: Frac;
  aTex?: string;
  bTex?: string;
  stem?: string;
}): Question {
  const L = ilcm(o.a.d, o.b.d);
  const aL = fr(o.a.n * (L / o.a.d), L);
  const bL = fr(o.b.n * (L / o.b.d), L);
  const cmp = aL.n === bL.n ? "=" : aL.n > bL.n ? ">" : "<";
  const winner =
    cmp === "="
      ? "The fractions are equal."
      : cmp === ">"
        ? `The first fraction is greater.`
        : `The second fraction is greater.`;
  const steps: MarkStep[] = [
    qstep(
      "Rewrite both fractions with a common denominator.",
      `\\text{LCD}(${o.a.d},${o.b.d})=${L};\\quad ${ftex(o.a)}=${ftex(aL)},\\ ${ftex(o.b)}=${ftex(bL)}`,
      "M",
    ),
    qstep(
      `Compare the numerators ${aL.n} and ${bL.n}.`,
      `${aL.n} ${cmp} ${bL.n}`,
      "A",
    ),
  ];
  const aT = o.aTex ?? ftex(o.a);
  const bT = o.bTex ?? ftex(o.b);
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Insert $>,<,$ or $=$: $${aT}\\ \\square\\ ${bT}$.`,
    steps,
    finalAnswer: `${aT}\\ ${cmp}\\ ${bT}`,
    examinerNote: winner,
  });
}

export function whichGreaterQ(o: {
  id: string;
  difficulty: Difficulty;
  a: Frac;
  b: Frac;
  aDesc: string;
  bDesc: string;
  question?: string;
}): Question {
  const L = ilcm(o.a.d, o.b.d);
  const aL = fr(o.a.n * (L / o.a.d), L);
  const bL = fr(o.b.n * (L / o.b.d), L);
  const cmp = aL.n === bL.n ? 0 : aL.n > bL.n ? 1 : -1;
  const winner = cmp === 0 ? "equal" : cmp > 0 ? o.aDesc : o.bDesc;
  const steps: MarkStep[] = [
    qstep(
      "Convert both quantities to a common form (common denominator or decimal).",
      `${ftex(o.a)}=\\frac{${aL.n}}{${L}},\\quad ${ftex(o.b)}=\\frac{${bL.n}}{${L}}`,
      "M",
    ),
    qstep(
      `Compare ${aL.n} and ${bL.n} over ${L}.`,
      cmp === 0 ? "equal" : cmp > 0 ? `${aL.n}>${bL.n}` : `${aL.n}<${bL.n}`,
      "A",
    ),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.question ??
      `${o.aDesc} is $${ftex(o.a)}$ and ${o.bDesc} is $${ftex(o.b)}$. Which is greater?`,
    steps,
    finalAnswer: winner,
  });
}

export function orderQ(o: {
  id: string;
  difficulty: Difficulty;
  items: { tex: string; v: Frac }[];
  dir: "asc" | "desc";
  stem?: string;
}): Question {
  const L = o.items.reduce((l, it) => ilcm(l, it.v.d), 1);
  const keyed = o.items.map((it) => ({
    tex: it.tex,
    num: it.v.n * (L / it.v.d),
  }));
  keyed.sort((x, y) => (o.dir === "asc" ? x.num - y.num : y.num - x.num));
  const steps: MarkStep[] = [
    qstep(
      "Rewrite every fraction with the common denominator " + L + ".",
      keyed.map((k) => `${k.tex}=\\frac{${k.num}}{${L}}`).join(";\\quad "),
      "M",
    ),
    qstep(
      `Arrange the numerators in ${o.dir === "asc" ? "ascending" : "descending"} order.`,
      keyed.map((k) => k.num).join(", "),
      "A",
    ),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `Arrange in ${o.dir === "asc" ? "ascending" : "descending"} order: ${o.items.map((i) => `$${i.tex}$`).join(", ")}.`,
    steps,
    finalAnswer: keyed.map((k) => k.tex).join(" < "),
  });
}

/* ================================================================== */
/* 7. Reciprocals                                                       */
/* ================================================================== */

export function recipQ(o: {
  id: string;
  difficulty: Difficulty;
  /** value spec: {n,d} fraction, or {w,n,d} mixed, or {whole:k} */
  w?: number;
  n: number;
  d: number;
  stem?: string;
}): Question {
  const steps: MarkStep[] = [];
  let imp: Frac;
  if (o.w !== undefined && o.w !== 0) {
    imp = fr(o.w * o.d + o.n, o.d);
    steps.push(
      qstep(
        "Write the mixed number as an improper fraction first.",
        `${mtex(o.w, o.n, o.d)}=\\frac{${o.w * o.d + o.n}}{${o.d}}`,
        "M",
      ),
    );
  } else {
    imp = fr(o.n, o.d);
  }
  const r = fdiv(fr(1), imp);
  steps.push(
    qstep(
      "The reciprocal swaps the numerator and denominator.",
      `\\frac{${imp.d}}{${imp.n}}`,
      "M",
    ),
    qstep("Write the reciprocal.", ftex(r), "A"),
  );
  const inTexStr =
    o.w !== undefined && o.w !== 0
      ? mtex(o.w, o.n, o.d)
      : o.d === 1
        ? `${o.n}`
        : ftex(imp);
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Write down the reciprocal of $${inTexStr}$.`,
    steps,
    finalAnswer: ftex(r),
  });
}

/* ================================================================== */
/* 8. Fractions of quantities                                           */
/* ================================================================== */

export function fracOfQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  d: number;
  qty: number;
  unit?: string;
  stem?: string;
}): Question {
  const f = fr(o.n, o.d);
  const r = fmul(f, fr(o.qty));
  const steps: MarkStep[] = [
    qstep(
      "Multiply the quantity by the fraction.",
      `${o.qty}${o.unit ? " " + o.unit : ""}\\times${ftex(f)}=${ftex(r)}`,
      "M",
    ),
    qstep("Write the answer.", `${ftex(r)}${o.unit ? " " + o.unit : ""}`, "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem ?? `Find ${ftex(f)} of ${o.qty}${o.unit ? " " + o.unit : ""}.`,
    steps,
    finalAnswer: `${ftex(r)}${o.unit ? " " + o.unit : ""}`,
  });
}

export function origQtyQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  d: number;
  result: number;
  unit?: string;
  stem?: string;
}): Question {
  const f = fr(o.n, o.d);
  const whole = fdiv(fr(o.result), f);
  const steps: MarkStep[] = [
    qstep(
      `If ${ftex(f)} of a quantity is ${o.result}, divide ${o.result} by ${ftex(f)}.`,
      `${o.result}\\div${ftex(f)}=${o.result}\\times${ftex(fdiv(fr(1), f))}`,
      "M",
    ),
    qstep("Evaluate.", ftex(whole), "A"),
  ];
  return mq({
    id: o.id,
    difficulty: o.difficulty,
    stem:
      o.stem ??
      `${ftex(f)} of a quantity is ${o.result}${o.unit ? " " + o.unit : ""}. Find the quantity.`,
    steps,
    finalAnswer: `${ftex(whole)}${o.unit ? " " + o.unit : ""}`,
  });
}

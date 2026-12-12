import {
  fr,
  fadd,
  fsub,
  fmul,
  fdiv,
  fneg,
  feq,
  ftex,
  mq,
  type Frac,
} from "../quadlib.ts";
import type {
  Difficulty,
  MarkStep,
  MarkPrinciple,
  Question,
} from "../../../types.ts";

/* ------------------------------------------------------------------ */
/* Basics                                                              */
/* ------------------------------------------------------------------ */

export { fr, fadd, fsub, fmul, fdiv, fneg, feq, ftex };
export type { Frac };

const PROB_PRINCIPLES: MarkPrinciple[] = [
  {
    kind: "definition",
    name: "Probability of an event",
    statement:
      "For equally likely outcomes, $P(E)=\\dfrac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}$.",
  },
  {
    kind: "law",
    name: "Addition and multiplication laws",
    statement:
      "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$; for independent events $P(A\\cap B)=P(A)P(B)$; in general $P(A\\cap B)=P(A)P(B\\mid A)$.",
  },
];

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
export { st as pst };

/** Probability question wrapper: open response with a probability markscheme. */
export function pq(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MarkStep[];
  finalAnswer: string;
  parts?: { label: string; prompt: string; marks: number }[];
  principles?: MarkPrinciple[];
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  return mq({
    ...spec,
    principles: spec.principles ?? PROB_PRINCIPLES,
    commonErrors: spec.commonErrors ?? [
      "Counting ordered outcomes where the experiment is unordered (or vice versa).",
      "Forgetting to subtract the overlap $P(A\\cap B)$ in $P(A\\cup B)$.",
      "Mixing up conditional probability $P(A\\mid B)$ with $P(A\\cap B)$.",
    ],
  });
}

/** Render a probability: exact fraction, or decimal to 4 s.f. when `dec` is set. */
export function ptex(p: Frac, dec = false): string {
  if (dec) return dec4(p);
  return ftex(p);
}

/** Decimal of a Frac to 4 significant figures. */
export function dec4(p: Frac): string {
  const v = p.n / p.d;
  if (v === 0) return "0";
  const av = Math.abs(v);
  const digits = av >= 100 ? 1 : av >= 10 ? 2 : av >= 1 ? 3 : av >= 0.1 ? 4 : 5;
  let s = v.toPrecision(digits + 1);
  // trim to requested sig figs
  s = Number(v.toPrecision(digits)).toString();
  return s;
}

/* ------------------------------------------------------------------ */
/* Counting helpers                                                    */
/* ------------------------------------------------------------------ */

export const nCr = (n: number, r: number): number => {
  if (r < 0 || r > n) return 0;
  r = Math.min(r, n - r);
  let num = 1,
    den = 1;
  for (let i = 1; i <= r; i++) {
    num *= n - r + i;
    den *= i;
  }
  return num / den;
};
export const nPr = (n: number, r: number): number => {
  if (r < 0 || r > n) return 0;
  let v = 1;
  for (let i = 0; i < r; i++) v *= n - i;
  return v;
};
export const factorial = (n: number): number => {
  let v = 1;
  for (let i = 2; i <= n; i++) v *= i;
  return v;
};

/* ------------------------------------------------------------------ */
/* Distribution functions (double precision; IB uses GDC)             */
/* ------------------------------------------------------------------ */

const LN2PI = Math.log(2 * Math.PI);

/** Standard normal pdf. */
export const phi = (z: number): number => Math.exp(-0.5 * z * z - 0.5 * LN2PI);

/** erf via Abramowitz–Stegun 7.1.26 (|err| < 1.5e-7). */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

/** P(Z <= z) for Z ~ N(0,1). */
export function normCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/** P(a <= Z <= b). */
export function normBetween(a: number, b: number): number {
  return normCdf(b) - normCdf(a);
}

/** Inverse standard normal CDF by bisection (accurate to ~1e-9). */
export function normInv(p: number): number {
  let lo = -10,
    hi = 10;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (normCdf(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** z-score of x in N(mu, sigma^2). */
export const zScore = (x: number, mu: number, sigma: number): number =>
  (x - mu) / sigma;

/** Binomial pmf P(X=k). */
export function binomPmf(n: number, p: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return nCr(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

/** Binomial cdf P(X <= k). */
export function binomCdf(n: number, p: number, k: number): number {
  if (k < 0) return 0;
  if (k >= n) return 1;
  let s = 0;
  for (let i = 0; i <= k; i++) s += binomPmf(n, p, i);
  return s;
}

/** P(X >= k) = 1 - P(X <= k-1). */
export function binomSf(n: number, p: number, k: number): number {
  return 1 - binomCdf(n, p, k - 1);
}

/** Geometric pmf P(X=k), k = 1,2,... */
export const geomPmf = (p: number, k: number): number =>
  k >= 1 ? Math.pow(1 - p, k - 1) * p : 0;

/** Geometric cdf P(X <= k). */
export const geomCdf = (p: number, k: number): number =>
  k >= 1 ? 1 - Math.pow(1 - p, k) : 0;

/** Geometric sf P(X > k). */
export const geomSf = (p: number, k: number): number => Math.pow(1 - p, k);

/** Poisson pmf P(X=k). */
export function poisPmf(lambda: number, k: number): number {
  if (k < 0) return 0;
  return (Math.exp(-lambda) * Math.pow(lambda, k)) / factorial(k);
}

/** Poisson cdf P(X <= k). */
export function poisCdf(lambda: number, k: number): number {
  if (k < 0) return 0;
  let s = 0;
  for (let i = 0; i <= k; i++) s += poisPmf(lambda, i);
  return s;
}

/** Poisson sf P(X >= k). */
export const poisSf = (lambda: number, k: number): number =>
  1 - poisCdf(lambda, k - 1);

/* ------------------------------------------------------------------ */
/* Generic answer-line builders                                        */
/* ------------------------------------------------------------------ */

/** One computed answer line within a markscheme. */
export type AnsLine = {
  /** part label for structured questions */
  part?: string;
  /** reasoning shown to the examiner */
  reasoning: string;
  /** working (raw LaTeX, no $ delimiters) */
  working?: string;
  /** the final answer fragment for this line */
  answer?: string;
  marks?: number;
  markCode?: MarkStep["markCode"];
};

/**
 * Build a question from answer lines. Consecutive lines with the same part
 * are grouped; each line becomes one markscheme step.
 */
export function ansQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  lines: AnsLine[];
  finalAnswer: string;
  parts?: { label: string; prompt: string; marks: number }[];
  principles?: MarkPrinciple[];
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  const steps = spec.lines.map((l) =>
    st(
      l.reasoning,
      l.working ?? l.answer,
      l.markCode ?? "A",
      l.marks ?? 1,
      l.part,
    ),
  );
  return pq({ ...spec, steps });
}

/** Counting-question helper: each part is "favourable out of total". */
export function countPartsQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  /** total number of equally likely outcomes */
  total: number | string;
  totalTex?: string;
  parts: {
    label?: string;
    prompt: string;
    fav: number;
    favTex?: string;
    /** extra reasoning for the favourable count */
    favReason?: string;
  }[];
  finalAnswer: string;
  commonErrors?: string[];
}): Question {
  const tot = typeof spec.total === "number" ? `${spec.total}` : spec.total;
  const totTex = spec.totalTex ?? tot;
  const labels = "abcdefghijklmnopqrstuvwxyz";
  const multi = spec.parts.length > 1;

  if (!multi) {
    const p = spec.parts[0];
    const favTex = p.favTex ?? `${p.fav}`;
    return pq({
      id: spec.id,
      difficulty: spec.difficulty,
      stem: spec.stem,
      steps: [
        st(
          `Total number of equally likely outcomes is ${tot}.`,
          `N=${totTex}`,
          "M",
        ),
        st(
          p.favReason ?? `Number of favourable outcomes is ${p.fav}.`,
          `k=${favTex}`,
          "M",
        ),
        st(
          `Therefore $P(E)=\\frac{k}{N}$.`,
          `P(E)=\\frac{${favTex}}{${totTex}}`,
          "A",
        ),
      ],
      finalAnswer: spec.finalAnswer,
      commonErrors: spec.commonErrors,
    });
  }

  const steps: MarkStep[] = [];
  const parts: { label: string; prompt: string; marks: number }[] = [];
  spec.parts.forEach((p, i) => {
    const label = p.label ?? labels[i];
    parts.push({ label, prompt: p.prompt, marks: 2 });
    steps.push(
      st(
        `Count the favourable outcomes for part (${label}).`,
        `k=${p.favTex ?? p.fav},\\quad N=${totTex}`,
        "M",
        1,
        label,
      ),
      st(
        `Hence $P(E)=\\frac{k}{N}$.`,
        `P(E)=\\frac{${p.favTex ?? p.fav}}{${totTex}}`,
        "A",
        1,
        label,
      ),
    );
  });
  return pq({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.stem,
    steps,
    finalAnswer: spec.finalAnswer,
    parts,
    commonErrors: spec.commonErrors,
  });
}

import type { Difficulty, MarkStep, Question } from "../../../types.ts";

export type QuadSpec = {
  id: string;
  difficulty: Difficulty;
  /** Display equation/expression in LaTeX (no surrounding $$). */
  expr: string;
  a: number;
  b: number;
  c: number;
  /** Optional rearrangement working shown before factorising (raw LaTeX). */
  rearrange?: string;
  prompt?: string;
  marks?: number;
};

/** LaTeX for ax^2+bx+c with variable x. */
export function quadExpr(a: number, b: number, c: number): string {
  let s = a === 1 ? "x^2" : a === -1 ? "-x^2" : `${a}x^2`;
  if (b !== 0) s += b > 0 ? `+${b}x` : `${b}x`;
  if (c !== 0) s += c > 0 ? `+${c}` : `${c}`;
  return s;
}

type Rational = { n: number; d: number };

const gcd = (a: number, b: number): number =>
  b === 0 ? Math.abs(a) : gcd(b, a % b);

function divisors(n: number): number[] {
  const out: number[] = [];
  for (let i = 1; i * i <= n; i++)
    if (n % i === 0) {
      out.push(i);
      if (i * i !== n) out.push(n / i);
    }
  return out.sort((x, y) => y - x);
}

function qCandidates(c: number): number[] {
  const out: number[] = [];
  for (const d of divisors(Math.abs(c))) out.push(d, -d);
  return out;
}

function simplify(num: number, den: number): Rational {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(Math.abs(num), den) || 1;
  return { n: num / g, d: den / g };
}

function ratTex(r: Rational): string {
  const s = simplify(r.n, r.d);
  if (s.d === 1) return `${s.n}`;
  return `\\frac{${s.n}}{${s.d}}`;
}

function linTex(p: number, q: number): string {
  const x = p === 1 ? "x" : p === -1 ? "-x" : `${p}x`;
  if (q === 0) return x;
  if (q > 0) return `${x}+${q}`;
  return `${x}${q}`;
}

export function factorQuad(a: number, b: number, c: number) {
  for (const p of divisors(a)) {
    const r = a / p;
    for (const q of qCandidates(c)) {
      const s = c / q;
      if (p * s + q * r === b) return { p, q, r, s };
    }
  }
  return null;
}

function content(a: number, b: number, c: number): number {
  return gcd(gcd(Math.abs(a), Math.abs(b)), Math.abs(c)) || 1;
}

function primitive(a: number, b: number, c: number): [number, number, number] {
  const g = content(a, b, c);
  return [a / g, b / g, c / g];
}

function factorTex(a: number, b: number, c: number): string {
  const g = content(a, b, c);
  const [A, B, C] = primitive(a, b, c);
  if (C === 0) {
    if (B === 0) throw new Error(`Degenerate quadratic ${a}x^2`);
    const inner =
      A === 1
        ? `x${B >= 0 ? `+${B}` : `${B}`}`
        : `${A}x${B >= 0 ? `+${B}` : `${B}`}`;
    const base = `x(${inner})`;
    return g > 1 ? `${g}${base}` : base;
  }
  const f = factorQuad(A, B, C);
  if (!f) throw new Error(`No integer factorisation for ${a}x^2+${b}x+${c}`);
  const left = linTex(f.p, f.q);
  const right = linTex(f.r, f.s);
  const base =
    f.p === f.r && f.q === f.s ? `(${left})^2` : `(${left})(${right})`;
  return g > 1 ? `${g}${base}` : base;
}

function rationalRootsFromFactors(a: number, b: number, c: number): Rational[] {
  const [A, B, C] = primitive(a, b, c);
  if (C === 0) {
    const r: Rational[] = [{ n: 0, d: 1 }, simplify(-B, A)];
    return r[0].n === r[1].n && r[0].d === r[1].d ? [r[0]] : r;
  }
  const f = factorQuad(A, B, C);
  if (!f) throw new Error(`No integer factorisation for ${a}x^2+${b}x+${c}`);
  const roots = [simplify(-f.q, f.p), simplify(-f.s, f.r)];
  return roots[0].n === roots[1].n && roots[0].d === roots[1].d
    ? [roots[0]]
    : roots;
}

function rootsTex(roots: Rational[]): string {
  if (roots.length === 1) return `x=${ratTex(roots[0])}`;
  return `x=${ratTex(roots[0])} \\text{ or } x=${ratTex(roots[1])}`;
}

function isSquare(n: number): number | null {
  if (n < 0) return null;
  const r = Math.round(Math.sqrt(n));
  return r * r === n ? r : null;
}

function sqrtTex(n: number): { tex: string; coef: number; rad: number } {
  if (n === 0) return { tex: "0", coef: 0, rad: 0 };
  const sign = n < 0 ? -1 : 1;
  const m = Math.abs(n);
  let coef = 1;
  let rad = m;
  for (let d = 2; d * d <= rad; d++) {
    while (rad % (d * d) === 0) {
      rad /= d * d;
      coef *= d;
    }
  }
  const inner =
    sign < 0
      ? `i\\sqrt{${rad}}`
      : coef === 1
        ? `\\sqrt{${rad}}`
        : `${coef}\\sqrt{${rad}}`;
  return { tex: inner, coef: sign * coef, rad };
}

/** Roots of ax^2+bx+c=0 via the quadratic formula, exact LaTeX. */
export function formulaRootsTex(
  a: number,
  b: number,
  c: number,
): { answer: string; disc: number; nature: string } {
  const D = b * b - 4 * a * c;
  const nature =
    D > 0
      ? "two distinct real roots"
      : D === 0
        ? "one repeated real root"
        : "no real roots";
  const root = isSquare(D);
  if (root !== null && D >= 0) {
    const roots = [simplify(-b + root, 2 * a), simplify(-b - root, 2 * a)];
    const uniq =
      roots[0].n === roots[1].n && roots[0].d === roots[1].d
        ? [roots[0]]
        : roots;
    return { answer: rootsTex(uniq), disc: D, nature };
  }
  const s = sqrtTex(D);
  const den = 2 * a;
  const g = gcd(gcd(Math.abs(b), Math.abs(s.coef)), Math.abs(den)) || 1;
  const A = -b / g;
  const B = s.coef / g;
  const R = s.rad;
  const Dn = den / g;
  let surd =
    R === 1
      ? `${B === 1 ? "" : B}`
      : B === 1
        ? `\\sqrt{${R}}`
        : `${B}\\sqrt{${R}}`;
  if (B === 0) surd = "0";
  const numTex = A === 0 ? `\\pm ${surd}` : `${A} \\pm ${surd}`;
  const answer = Dn === 1 ? `x=${numTex}` : `x=\\frac{${numTex}}{${Dn}}`;
  return { answer: answer.replace(/\s+/g, " "), disc: D, nature };
}

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "formula",
    name: "Zero-product property",
    statement:
      "If $AB=0$ then $A=0$ or $B=0$; solve quadratics by factorising into linear factors.",
  },
  {
    kind: "formula",
    name: "Quadratic standard form",
    statement: "$ax^2+bx+c=0$ with $a\\neq 0$; rearrange before solving.",
  },
  {
    kind: "definition",
    name: "Factor completely",
    statement:
      "Continue until no factor can be factorised further over the integers.",
  },
];

export function mkQuestion(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MarkStep[];
  finalAnswer: string;
  principles?: Question["markscheme"]["principles"];
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  const totalMarks = spec.steps.reduce((s, st) => s + st.marks, 0);
  return {
    id: spec.id,
    difficulty: spec.difficulty,
    totalMarks,
    stem: spec.stem,
    response: { type: "open" },
    markscheme: {
      principles: spec.principles ?? PRINCIPLES,
      steps: spec.steps,
      finalAnswer: spec.finalAnswer,
      commonErrors: spec.commonErrors ?? [
        "Forgetting to rearrange the equation so that one side is zero before factorising.",
        "Dropping the negative root when applying the zero-product property.",
        "Sign errors when identifying $a$, $b$ and $c$ for the quadratic formula.",
      ],
      examinerNote: spec.examinerNote,
    },
  };
}

const step = (
  reasoning: string,
  working: string | undefined,
  markCode: MarkStep["markCode"],
  marks = 1,
): MarkStep => ({
  reasoning,
  working,
  marks,
  markCode,
});

export { step as qstep };

export type MarkCode = MarkStep["markCode"];

/** Factorise ax^2+bx+c (expression, not equation). */
export function factoriseQuestion(spec: QuadSpec): Question {
  const factors = factorTex(spec.a, spec.b, spec.c);
  const g = content(spec.a, spec.b, spec.c);
  const [A, B, C] = primitive(spec.a, spec.b, spec.c);
  const steps: MarkStep[] = [];
  if (g > 1) {
    steps.push(
      step(
        "Take out the highest common factor before factorising.",
        `${spec.expr}=${g}(${quadExpr(A, B, C)})`,
        "M",
      ),
    );
  }
  if (A === 1) {
    steps.push(
      step(
        "Find two numbers with product $c$ and sum $b$.",
        `product=${C},\\ sum=${B}`,
        "M",
      ),
    );
  } else {
    steps.push(
      step(
        "Split the middle term so the expression can be factorised by grouping.",
        `ac=${A * C},\\ b=${B}`,
        "M",
      ),
    );
  }
  steps.push(
    step(
      "Write the expression as a product of two linear factors.",
      `${spec.expr}=${factors}`,
      "A",
    ),
  );
  steps.push(
    step(
      "Expand the factors to check they reproduce the original expression.",
      `${factors}=${spec.expr}`,
      "R",
    ),
  );
  return mkQuestion({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.prompt ?? `Factorise completely: $$${spec.expr}$$.`,
    steps,
    finalAnswer: `$${factors}$`,
  });
}

/** Solve ax^2+bx+c=0 by factorisation. */
export function solveFactorQuestion(spec: QuadSpec): Question {
  const factors = factorTex(spec.a, spec.b, spec.c);
  const roots = rootsTex(rationalRootsFromFactors(spec.a, spec.b, spec.c));
  const steps: MarkStep[] = [];
  const g = content(spec.a, spec.b, spec.c);
  const [A, B, C] = primitive(spec.a, spec.b, spec.c);
  if (spec.rearrange)
    steps.push(
      step(
        "Rearrange so that one side of the equation is zero.",
        spec.rearrange,
        "M",
      ),
    );
  if (g > 1)
    steps.push(
      step(
        "Take out the highest common factor; it does not change the roots.",
        `${spec.expr}=${g}(${quadExpr(A, B, C)})`,
        "M",
      ),
    );
  steps.push(
    step(
      "Factorise the quadratic expression completely.",
      `${spec.expr}=${factors}`,
      "M",
    ),
  );
  steps.push(
    step(
      "Apply the zero-product property to each linear factor.",
      `${factors}=0`,
      "M",
    ),
  );
  steps.push(
    step(
      "Solve each linear equation and collect both solutions.",
      `${spec.expr}:\\ ${roots}`,
      "A",
    ),
  );
  return mkQuestion({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.prompt ?? `Solve by factorisation: $$${spec.expr}=0$$.`,
    steps,
    finalAnswer: `$${roots}$`,
    examinerNote:
      "Check each solution in the original equation; reject any root that is impossible in context.",
  });
}

/** Solve ax^2+bx+c=0 by completing the square. */
export function completeSquareQuestion(spec: QuadSpec): Question {
  const { answer } = formulaRootsTex(spec.a, spec.b, spec.c);
  const a = spec.a,
    b = spec.b,
    c = spec.c;
  const steps: MarkStep[] = [];
  const B = simplify(b, a);
  const C = simplify(c, a);
  const half = simplify(b, 2 * a);
  const halfTex = ratTex(half);
  const addTex = ratTex(simplify(b * b, 4 * a * a));
  const rightTex = ratTex(simplify(b * b - 4 * a * c, 4 * a * a));
  const monic = `x^2+${ratTex(B)}x+${ratTex(C)}=0`;
  if (a !== 1) {
    steps.push(
      step(
        "Divide every term by the coefficient of $x^2$ so the coefficient is 1.",
        `${spec.expr}=0\\ \\Rightarrow\\ ${monic}`,
        "M",
      ),
    );
  }
  const negC = ratTex({ n: -C.n, d: C.d });
  steps.push(
    step(
      "Move the constant term to the right and add the square of half the $x$ coefficient to both sides.",
      `x^2+${ratTex(B)}x=${negC}\\ x^2+${ratTex(B)}x+${addTex}=${negC}+${addTex}`,
      "M",
    ),
  );
  steps.push(
    step(
      "Write the left side as a perfect square.",
      `(x+${halfTex})^2=${rightTex}`,
      "M",
    ),
  );
  steps.push(
    step(
      "Take the positive and negative square roots, then solve for $x$.",
      `(x+${halfTex})^2=${rightTex}\\ x+${halfTex}=\\pm\\sqrt{${rightTex}}`,
      "M",
    ),
  );
  steps.push(
    step("State the exact solutions.", `${spec.expr}:\\ ${answer}`, "A"),
  );
  return mkQuestion({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.prompt ?? `Solve by completing the square: $$${spec.expr}=0$$.`,
    steps,
    finalAnswer: `$${answer}$`,
  });
}

/** Solve ax^2+bx+c=0 using the quadratic formula. */
export function formulaQuestion(spec: QuadSpec): Question {
  const { answer, disc } = formulaRootsTex(spec.a, spec.b, spec.c);
  const steps: MarkStep[] = [];
  if (spec.rearrange)
    steps.push(
      step("Rearrange into standard form $ax^2+bx+c=0$.", spec.rearrange, "M"),
    );
  steps.push(
    step(
      "Identify $a$, $b$ and $c$, keeping their signs.",
      `a=${spec.a},\\ b=${spec.b},\\ c=${spec.c}`,
      "M",
    ),
  );
  steps.push(
    step(
      "Calculate the discriminant $b^2-4ac$.",
      `${spec.b}^2-4(${spec.a})(${spec.c})=${disc}`,
      "M",
    ),
  );
  steps.push(
    step(
      "Substitute into $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ and simplify.",
      `${spec.expr}:\\ ${answer}`,
      "A",
    ),
  );
  return mkQuestion({
    id: spec.id,
    difficulty: spec.difficulty,
    stem:
      spec.prompt ?? `Solve using the quadratic formula: $$${spec.expr}=0$$.`,
    steps,
    finalAnswer: `$${answer}$`,
  });
}

/** Discriminant/nature-of-roots question. */
export function discriminantQuestion(spec: QuadSpec): Question {
  const { disc, nature } = formulaRootsTex(spec.a, spec.b, spec.c);
  const steps: MarkStep[] = [
    step(
      "Identify $a$, $b$ and $c$.",
      `a=${spec.a},\\ b=${spec.b},\\ c=${spec.c}`,
      "M",
    ),
    step(
      "Calculate the discriminant $\\Delta=b^2-4ac$.",
      `\\Delta=${spec.b}^2-4(${spec.a})(${spec.c})=${disc}`,
      "M",
    ),
    step(
      "State the nature of the roots from the sign of $\\Delta$.",
      `\\Delta=${disc}>0,\\ ${nature}`,
      "A",
    ),
  ];
  return mkQuestion({
    id: spec.id,
    difficulty: spec.difficulty,
    stem:
      spec.prompt ??
      `For $$${spec.expr}=0$$, find the discriminant and state the nature of the roots.`,
    steps,
    finalAnswer: `$\\Delta=${disc}\\ \\Rightarrow\\ ${nature}$`,
    principles: [
      {
        kind: "formula",
        name: "Discriminant",
        statement:
          "$\\Delta=b^2-4ac$: $\\Delta>0$ two distinct real roots, $\\Delta=0$ one repeated root, $\\Delta<0$ no real roots.",
      },
    ],
  });
}

import type { Lesson, Unit, Question, VocabTerm } from "../../../types.ts";
import { lesson as u10IdxLaws } from "./lesson-u10-idx-laws.ts";
import { lesson as u10IdxFrac } from "./lesson-u10-idx-frac.ts";
import { lesson as u10IdxEq } from "./lesson-u10-idx-eq.ts";
import { lesson as u10IdxAdv } from "./lesson-u10-idx-adv.ts";
import { lesson as u10LogBasics } from "./lesson-u10-log-basics.ts";
import { lesson as u10LogExpand } from "./lesson-u10-log-expand.ts";
import { lesson as u10LogEq } from "./lesson-u10-log-eq.ts";
import { lesson as u10LogAdv } from "./lesson-u10-log-adv.ts";

/**
 * Unit-10 lesson files are generated "drill" sets: a flat object of practice
 * questions rather than a full Lesson. This adapter wraps each drill in a
 * Lesson with a single concept so it can live in the course tree.
 */
type Drill = {
  id: string;
  unitId: string;
  title: string;
  description: string;
  questions: Question[];
};

type Meta = {
  code: string;
  goal: string;
  standards: string[];
  vocab: VocabTerm[];
  body: string;
};

const wrap = (d: Drill, meta: Meta): Lesson => ({
  id: `bank-${d.id}`,
  code: meta.code,
  title: d.title,
  goal: meta.goal,
  standards: meta.standards,
  vocabulary: meta.vocab,
  concepts: [
    {
      id: `bank-${d.id}-practice`,
      title: d.title,
      skill: d.description,
      lesson: {
        sections: [{ heading: d.title, body: meta.body }],
      },
      questions: d.questions,
    },
  ],
});

export const unit10: Unit = {
  id: "bank-u10",
  code: "10",
  title: "IB Mathematics: Indices, Logarithms & Functions",
  description:
    "Reusable practice sets covering the laws of indices, fractional and negative indices, index equations, logarithms and their laws, logarithmic equations, and function concepts — shared across relevant grades, levels and pathways.",
  lessons: [
    wrap(u10IdxLaws, {
      code: "10-1",
      goal: "I CAN apply the laws of indices to simplify products, quotients and powers with numerical and algebraic bases, including zero, negative and fractional indices.",
      standards: ["IB.AA.1.9", "IB.AA.1.10", "IB.AI.1.9"],
      vocab: [
        {
          term: "Index (exponent)",
          definition:
            "The power to which a base is raised; $a^n$ means $a$ multiplied by itself $n$ times.",
        },
        {
          term: "Negative index",
          definition:
            "A negative power denotes a reciprocal: $a^{-n}=\\frac{1}{a^n}$ for $a\\neq 0$.",
        },
        {
          term: "Fractional index",
          definition:
            "$a^{p/q}$ is the $q$-th root of $a^p$: $a^{1/q}=\\sqrt[q]{a}$ and $a^{p/q}=\\sqrt[q]{a^p}$.",
        },
      ],
      body: "Indices extend the idea of repeated multiplication. This drill covers the product, quotient and power laws, the zero and negative index rules, fractional (root) indices, and simplifying multi-step expressions with numerical and algebraic bases.",
    }),
    wrap(u10IdxFrac, {
      code: "10-2",
      goal: "I CAN evaluate fractional indices and simplify complex expressions involving powers, roots and negative indices.",
      standards: ["IB.AA.1.9", "IB.AA.1.10"],
      vocab: [
        {
          term: "Principal root",
          definition:
            "The positive real root of a number, e.g. $\\sqrt{16}=4$ (not $-4$).",
        },
      ],
      body: "This drill practises evaluating fractional powers of perfect powers and simplifying nested or compound index expressions until all indices are positive.",
    }),
    wrap(u10IdxEq, {
      code: "10-3",
      goal: "I CAN solve equations in which the unknown appears in an index, including equations reducible to quadratics by substitution.",
      standards: ["IB.AA.1.11", "IB.AA.2.9", "IB.AI.1.11"],
      vocab: [
        {
          term: "Substitution (u-substitution)",
          definition:
            "Replacing a repeated exponential expression such as $b^x$ with a single variable $u$ to reveal a quadratic equation.",
        },
      ],
      body: "When both sides of an equation share a base, equate the indices. This drill covers linear index equations, equations requiring a common prime base, geometric sums of powers, and quadratics hidden inside exponential expressions.",
    }),
    wrap(u10IdxAdv, {
      code: "10-4",
      goal: "I CAN manipulate given exponential relationships and solve advanced index problems including proofs and reciprocal pairs.",
      standards: ["IB.AA.1.11", "IB.AA.2.9", "IB.AA.2.10"],
      vocab: [
        {
          term: "Reciprocal pair",
          definition:
            "Expressions like $b^x+b^{-x}$ which can be combined by squaring to eliminate the negative index.",
        },
      ],
      body: "Advanced index problems: expressing powers in terms of a given value, using reciprocal pairs and squaring, proving divisibility and identities, and solving equations with unlike bases via logarithms.",
    }),
    wrap(u10LogBasics, {
      code: "10-5",
      goal: "I CAN convert between exponential and logarithmic forms, evaluate logarithms exactly, and apply the basic laws of logarithms.",
      standards: ["IB.AA.1.12", "IB.AA.1.13", "IB.AI.1.12"],
      vocab: [
        {
          term: "Logarithm",
          definition:
            "$\\log_b a=c$ means $b^c=a$; the logarithm is the index to which the base must be raised.",
        },
        {
          term: "Common logarithm",
          definition:
            "A logarithm to base 10, written $\\log x$ or $\\log_{10}x$.",
        },
        {
          term: "Natural logarithm",
          definition:
            "A logarithm to base $e$, written $\\ln x$; $e$ is Euler's number.",
        },
      ],
      body: "Logarithms are the inverse operation of exponentiation. This drill covers converting between exponential and logarithmic form, evaluating logarithms exactly using index laws, and applying the product, quotient and power laws of logarithms.",
    }),
    wrap(u10LogExpand, {
      code: "10-6",
      goal: "I CAN expand logarithms of products, quotients and powers, and condense sums and differences of logarithms into a single logarithm.",
      standards: ["IB.AA.1.13", "IB.AA.1.14"],
      vocab: [
        {
          term: "Condensing",
          definition:
            "Rewriting a sum or difference of logarithms as a single logarithm using the laws in reverse.",
        },
      ],
      body: "This drill practises expanding $\\log_b(MN)$, $\\log_b(M/N)$ and $\\log_b(M^k)$ into separate logarithmic terms, and condensing expressions such as $a\\log_b x+c\\log_b y$ back into one logarithm.",
    }),
    wrap(u10LogEq, {
      code: "10-7",
      goal: "I CAN solve equations containing logarithms, including product and quotient forms that reduce to quadratics, and exponential equations.",
      standards: ["IB.AA.1.14", "IB.AA.2.11", "IB.AI.1.14"],
      vocab: [
        {
          term: "Domain of a logarithmic equation",
          definition:
            "Every logarithm argument must be strictly positive; solutions violating this are rejected.",
        },
      ],
      body: "Solving logarithmic equations: simple forms converted to exponential equations, sums and differences combined with the product and quotient laws to produce linear or quadratic equations, and exponential equations solved using index or logarithm laws.",
    }),
    wrap(u10LogAdv, {
      code: "10-8",
      goal: "I CAN use the change-of-base formula, solve advanced logarithmic equations with unlike bases or nested logarithms, and apply logarithms to modelling and inequalities.",
      standards: ["IB.AA.1.14", "IB.AA.2.12", "IB.AA.3.11"],
      vocab: [
        {
          term: "Change of base",
          definition:
            "$\\log_a b=\\frac{\\log_c b}{\\log_c a}$ for any valid base $c$; also $\\log_a b=\\frac{\\ln b}{\\ln a}$.",
        },
      ],
      body: "Advanced logarithm work: change of base for evaluation, equations with different bases or nested logarithms, substitution techniques such as $t=\\log_b x$, logarithmic modelling of growth and decay, logarithmic inequalities, and IB-style proofs of the logarithm laws.",
    }),
  ],
};

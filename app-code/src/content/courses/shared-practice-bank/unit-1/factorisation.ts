import type { Difficulty, MarkStep, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";

export type DosStep = {
  reasoning: string;
  working: string;
  markCode: MarkStep["markCode"];
  marks?: number;
};

export type DosSpec = {
  id: string;
  difficulty: Difficulty;
  /** Full question stem. Defaults to a factorisation prompt for `expression`. */
  prompt?: string;
  expression?: string;
  /** Final answer in LaTeX, without surrounding $ delimiters. */
  answer: string;
  steps: DosStep[];
  principles?: Question["markscheme"]["principles"];
  commonErrors?: string[];
  examinerNote?: string;
  /** Optional diagram illustrating the question. */
  figure?: DiagramSpecInput;
};

export const TAKE_GCF =
  "Take out the highest common factor before looking for a difference of squares.";
export const RECOGNISE_SQUARES =
  "Identify both terms as perfect squares separated by subtraction.";
export const APPLY_DOS =
  "Apply $a^2-b^2=(a-b)(a+b)$ so the two factors have opposite signs.";
export const CHECK_FACTORISATION =
  "Expand the factors or substitute a convenient value to verify the result.";
export const FACTOR_VARIABLES =
  "Include every variable and numerical factor in the perfect-square roots.";

export const st = (
  reasoning: string,
  working: string,
  markCode: DosStep["markCode"],
  marks = 1,
): DosStep => ({
  reasoning,
  working,
  markCode,
  marks,
});

const DEFAULT_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "property",
    name: "Factor out the HCF first",
    statement:
      "Remove the greatest common factor before applying a special factorisation pattern.",
  },
  {
    kind: "formula",
    name: "Difference of squares",
    statement: "$a^2-b^2=(a-b)(a+b)$.",
  },
  {
    kind: "definition",
    name: "Factor completely",
    statement:
      "Continue until no factor can be factorised further over the integers.",
  },
];

export function dosQuestion(spec: DosSpec): Question {
  const totalMarks = spec.steps.reduce(
    (sum, step) => sum + (step.marks ?? 1),
    0,
  );
  const stem = spec.prompt ?? `Factorise completely: $$${spec.expression}$$.`;
  return {
    id: spec.id,
    difficulty: spec.difficulty,
    totalMarks,
    stem,
    ...(spec.figure !== undefined ? { figure: spec.figure } : {}),
    response: { type: "open" },
    markscheme: {
      principles: spec.principles ?? DEFAULT_PRINCIPLES,
      steps: spec.steps.map((step) => ({
        reasoning: step.reasoning,
        working: step.working,
        marks: step.marks ?? 1,
        markCode: step.markCode,
      })),
      finalAnswer: `$${spec.answer}$`,
      commonErrors: spec.commonErrors ?? [
        "Stopping after removing the common factor without factorising the difference of squares.",
        "Using two factors with the same sign, which produces a middle term.",
        "Forgetting to include the common factor in the final answer.",
      ],
      examinerNote: spec.examinerNote,
    },
  };
}

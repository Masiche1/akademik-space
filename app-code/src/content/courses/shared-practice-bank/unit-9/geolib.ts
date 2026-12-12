import type { Difficulty, MarkStep, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { mq } from "../quadlib.ts";

/**
 * Geometry/measure question builder. Produces open-response questions with a
 * formula principle and a hand-checked markscheme, matching the shared bank's
 * conventions (same shape as openQuestion in unit-6/alg6.ts but with a
 * geometry formula as the mark principle).
 */
export function geoQ(o: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  /** Formula statement for the mark principle, LaTeX allowed. */
  formula: string;
  formulaName?: string;
  steps: MarkStep[];
  finalAnswer: string;
  commonErrors?: string[];
  examinerNote?: string;
  figure?: DiagramSpecInput;
}): Question {
  const q = mq({
    id: o.id,
    difficulty: o.difficulty,
    stem: o.stem,
    steps: o.steps,
    finalAnswer: o.finalAnswer,
    principles: [
      {
        kind: "formula",
        name: o.formulaName ?? "Mensuration formula",
        statement: o.formula,
      },
    ],
    commonErrors: o.commonErrors ?? [
      "Using the wrong formula, e.g. forgetting the factor of $\\tfrac12$ for a triangle or trapezium.",
      "Confusing perimeter with area, or a slant side with the perpendicular height.",
    ],
    examinerNote: o.examinerNote,
  });
  return o.figure ? { ...q, figure: o.figure } : q;
}

/** Standard two-step markscheme: substitute into the formula, then state the answer. */
export function calcSteps(
  formulaWork: string,
  answerWork: string,
  reasoning = "Substitute the given measurements into the formula.",
  answerReasoning = "Evaluate and state the result with its units.",
): MarkStep[] {
  return [
    {
      reasoning,
      working: formulaWork,
      markCode: "M",
      marks: 1,
    },
    {
      reasoning: answerReasoning,
      working: answerWork,
      markCode: "A",
      marks: 1,
    },
  ];
}

/** Mark step shorthand for multi-step geometry markschemes. */
export function gstep(
  reasoning: string,
  working: string | undefined,
  markCode: MarkStep["markCode"],
  marks = 1,
): MarkStep {
  return { reasoning, working, marks, markCode };
}

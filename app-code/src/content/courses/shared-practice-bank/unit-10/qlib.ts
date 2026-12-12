import { mq } from "../quadlib.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";

/**
 * Hand-composed question factory for the IB units. The generator scripts
 * compute answers and write markscheme steps in Python; this helper emits
 * them as bank Questions.
 */
export function manualQ(o: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: {
    reasoning: string;
    working?: string;
    code?: "M" | "A" | "B" | "R";
    marks?: number;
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
      marks: s.marks ?? 1,
      markCode: s.code ?? "M",
    })),
    finalAnswer: o.finalAnswer,
    commonErrors: o.commonErrors,
  });
}

import type {
  Difficulty,
  MarkPrinciple,
  MarkStep,
  McqChoice,
  Question,
} from "../../../types.ts";

export type MixStep = {
  reasoning: string;
  working?: string;
  marks?: number;
  markCode?: MarkStep["markCode"];
  part?: string;
};

const st = (s: MixStep): MarkStep => ({
  reasoning: s.reasoning,
  working: s.working,
  marks: s.marks ?? 1,
  markCode: s.markCode ?? "A",
  ...(s.part ? { part: s.part } : {}),
});

const DEFAULT_PRINCIPLES: MarkPrinciple[] = [
  {
    kind: "definition",
    name: "Read the question carefully",
    statement:
      "Identify exactly what is being asked before computing; check units, conditions and restrictions.",
  },
];

const base = (spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MarkStep[];
  finalAnswer: string;
  totalMarks?: number;
  commonErrors?: string[];
  examinerNote?: string;
  principles?: MarkPrinciple[];
}): Omit<Question, "response"> => ({
  id: spec.id,
  difficulty: spec.difficulty,
  totalMarks: spec.totalMarks ?? spec.steps.reduce((s, x) => s + x.marks, 0),
  stem: spec.stem,
  markscheme: {
    principles: spec.principles ?? DEFAULT_PRINCIPLES,
    steps: spec.steps,
    finalAnswer: spec.finalAnswer,
    commonErrors: spec.commonErrors,
    examinerNote: spec.examinerNote,
  },
});

/** Multiple-choice question. `choices` are display texts (LaTeX allowed). */
export function mcqQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  choices: string[];
  correct: number;
  steps?: MixStep[];
  finalAnswer?: string;
  commonErrors?: string[];
  examinerNote?: string;
}): Question {
  const letters = "abcd";
  const choices: McqChoice[] = spec.choices.map((text, i) => ({
    id: letters[i] ?? `${i}`,
    text,
  }));
  const steps = (spec.steps ?? []).map(st);
  if (steps.length === 0) {
    steps.push(
      st({
        reasoning: `Correct choice: ${spec.choices[spec.correct]}.`,
        markCode: "A",
      }),
    );
  }
  return {
    ...base({
      id: spec.id,
      difficulty: spec.difficulty,
      stem: spec.stem,
      steps,
      finalAnswer: spec.finalAnswer ?? spec.choices[spec.correct],
      commonErrors: spec.commonErrors,
      examinerNote: spec.examinerNote,
    }),
    response: {
      type: "mcq",
      choices,
      correctChoiceId: letters[spec.correct] ?? `${spec.correct}`,
    },
  };
}

/** True/False question (rendered as a two-choice MCQ). */
export function tfQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  answer: boolean;
  steps?: MixStep[];
  finalAnswer?: string;
  commonErrors?: string[];
}): Question {
  return mcqQ({
    ...spec,
    choices: ["True", "False"],
    correct: spec.answer ? 0 : 1,
    finalAnswer: spec.answer ? "True" : "False",
  });
}

/** Open-response question (worked answer / explanation / matching). */
export function openQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  steps: MixStep[];
  finalAnswer: string;
  parts?: { label: string; prompt: string; marks: number }[];
  commonErrors?: string[];
  examinerNote?: string;
  principles?: MarkPrinciple[];
}): Question {
  const steps = spec.steps.map(st);
  const fromParts = spec.parts?.reduce((s, p) => s + p.marks, 0) ?? 0;
  if (spec.parts && fromParts !== steps.reduce((s, x) => s + x.marks, 0)) {
    // part sums are validated by the checker; keep totalMarks from parts
  }
  return {
    ...base({
      id: spec.id,
      difficulty: spec.difficulty,
      stem: spec.stem,
      steps,
      finalAnswer: spec.finalAnswer,
      totalMarks: spec.parts ? fromParts : undefined,
      commonErrors: spec.commonErrors,
      examinerNote: spec.examinerNote,
      principles: spec.principles,
    }),
    ...(spec.parts ? { parts: spec.parts } : {}),
    response: { type: "open" },
  };
}

/** Numeric-entry question (one or more numeric answers). */
export function numQ(spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  answers: {
    label?: string;
    prompt?: string;
    answer: number;
    tolerance?: number;
    unit?: string;
  }[];
  unordered?: boolean;
  steps: MixStep[];
  finalAnswer: string;
  parts?: { label: string; prompt: string; marks: number }[];
  commonErrors?: string[];
}): Question {
  const steps = spec.steps.map(st);
  const single = spec.answers.length === 1 && !spec.parts;
  return {
    ...base({
      id: spec.id,
      difficulty: spec.difficulty,
      stem: spec.stem,
      steps,
      finalAnswer: spec.finalAnswer,
      totalMarks: spec.parts
        ? spec.parts.reduce((s, p) => s + p.marks, 0)
        : steps.reduce((s, x) => s + x.marks, 0),
      commonErrors: spec.commonErrors,
    }),
    ...(spec.parts ? { parts: spec.parts } : {}),
    response: {
      type: "numeric",
      parts: spec.answers.map((a) => ({
        label: a.label ?? "",
        answer: a.answer,
        ...(a.tolerance !== undefined ? { tolerance: a.tolerance } : {}),
        ...(a.unit ? { unit: a.unit } : {}),
      })),
      ...(spec.unordered ? { unordered: true } : {}),
    },
  };
}

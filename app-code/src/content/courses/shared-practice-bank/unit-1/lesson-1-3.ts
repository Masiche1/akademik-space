import type { Lesson } from "../../../types.ts";
import { lShapeFigure } from "../figures.ts";
import { advancedQuestions } from "./questions-advanced.ts";

export const lesson113: Lesson = {
  id: "bank-u1-dos-advanced",
  code: "1-3",
  title: "Advanced Difference of Squares",
  goal: "I CAN combine perfect square trinomials, substitution, repeated differences of squares and context-based reasoning in multi-step factorisation questions.",
  standards: ["HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Perfect square trinomial",
      definition:
        "A trinomial in the form $a^2+2ab+b^2=(a+b)^2$ or $a^2-2ab+b^2=(a-b)^2$.",
    },
    {
      term: "Substitution",
      definition:
        "Replacing a repeated expression such as $x^2$ with a temporary variable to reveal a familiar factorisation pattern.",
    },
    {
      term: "Examination-style question",
      definition:
        "A question that combines several algebraic ideas or asks for reasoning, not just a final factorised expression.",
    },
  ],
  concepts: [
    {
      id: "bank-dos-advanced",
      title: "Advanced and examination factorisation",
      skill:
        "Combine perfect square trinomials, substitution, repeated differences of squares and context-based reasoning in multi-step factorisation questions.",
      lesson: {
        sections: [
          {
            heading: "More than one step",
            body: "Examination questions may hide a difference of squares inside a perfect square trinomial, a quadratic in $x^2$, or an expression with several variables. Simplify or regroup first, then apply the identity.",
          },
          {
            heading: "Teaching tip",
            body: "Pay particular attention to repeated differences of squares and questions that combine them with other factorisation techniques. Check that every factor is complete before finishing.",
          },
        ],
        keyFormulas: [
          {
            name: "Perfect square trinomial",
            statement: "$a^2+2ab+b^2=(a+b)^2$ and $a^2-2ab+b^2=(a-b)^2$",
          },
          { name: "Difference of squares", statement: "$a^2-b^2=(a-b)(a+b)$" },
        ],
        workedExample: {
          problem: "Factorise $x^2+6x+9-16$.",
          solution:
            "Group the first three terms: $(x+3)^2-16$. This is a difference of squares: $(x+3)^2-4^2=(x+3-4)(x+3+4)=(x-1)(x+7)$.",
          figure: lShapeFigure({
            side: "$(x+3)$",
            cut: "$4$",
            cutUnits: 4,
            caption:
              "Area model: a square of side $x+3$ with a $4\\times4$ corner removed, giving $(x+3)^2-4^2$.",
          }),
        },
      },
      questions: advancedQuestions,
    },
  ],
};

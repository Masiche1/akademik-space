import type { Lesson } from "../../../types.ts";
import { lShapeFigure } from "../figures.ts";
import { coreQuestions } from "./questions-core.ts";

export const lesson111: Lesson = {
  id: "bank-u1-dos-core",
  code: "1-1",
  title: "Difference of Squares Identity",
  goal: "I CAN recognise and factorise expressions of the form $a^2-b^2$, including numerical coefficients, variables and repeated differences of squares.",
  standards: ["HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Difference of squares",
      definition:
        "An expression of the form $a^2-b^2$, which factorises as $(a-b)(a+b)$.",
    },
    {
      term: "Perfect square",
      definition:
        "A term that can be written as the square of another expression, such as $x^2$, $9x^2$ or $16y^4$.",
    },
    {
      term: "Conjugate factors",
      definition:
        "A pair of binomial factors with opposite signs, such as $(x-5)$ and $(x+5)$.",
    },
    {
      term: "Factor completely",
      definition:
        "Write an expression as a product in which no factor can be factorised further over the integers.",
    },
  ],
  concepts: [
    {
      id: "bank-dos-core",
      title: "Difference of squares identity",
      skill:
        "Recognise and factorise expressions of the form $a^2-b^2$, including numerical coefficients, variables and repeated differences of squares.",
      lesson: {
        sections: [
          {
            heading: "Key concept",
            body: "A difference of two squares occurs when one perfect square is subtracted from another perfect square. Both terms must be perfect squares and the operation must be subtraction, not addition. The two resulting factors have opposite signs.",
          },
          {
            heading: "Example",
            body: "$$x^2-25=x^2-5^2=(x-5)(x+5)$$",
          },
          {
            heading: "Repeated differences",
            body: "Some expressions need the identity more than once. For example, $x^4-16=(x^2-4)(x^2+4)=(x-2)(x+2)(x^2+4)$. Always check whether each new factor is itself a difference of squares.",
          },
        ],
        keyFormulas: [
          { name: "Difference of squares", statement: "$a^2-b^2=(a-b)(a+b)$" },
          {
            name: "Squares of coefficients",
            statement: "$4x^2=(2x)^2$ and $16y^4=(4y^2)^2$",
          },
        ],
        workedExample: {
          problem: "Factorise $x^2-25$.",
          solution:
            "Write each term as a square: $x^2-25=x^2-5^2$. Apply the difference of squares identity: $(x-5)(x+5)$. Check by expanding: $(x-5)(x+5)=x^2-25$.",
          figure: lShapeFigure({
            side: "$x$",
            cut: "$5$",
            cutUnits: 5,
            caption:
              "Area model: the L-shape is a square of side $x$ with a $5\\times5$ corner removed, so its area is $x^2-5^2$.",
          }),
        },
      },
      questions: coreQuestions,
    },
  ],
};

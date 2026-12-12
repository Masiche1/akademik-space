import type { Lesson } from "../../../types.ts";
import { lShapeFigure } from "../figures.ts";
import { commonFactorQuestions } from "./questions-common-factor.ts";

export const lesson112: Lesson = {
  id: "bank-u1-dos-hcf",
  code: "1-2",
  title: "Common Factor then Difference of Squares",
  goal: "I CAN remove a highest common factor first, then factorise the remaining difference of two squares completely.",
  standards: ["HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Highest common factor (HCF)",
      definition:
        "The greatest numerical and variable factor shared by every term; it should be removed before applying special factorisation patterns.",
    },
    {
      term: "Difference of squares",
      definition:
        "An expression of the form $a^2-b^2$, which factorises as $(a-b)(a+b)$.",
    },
    {
      term: "Factor completely",
      definition:
        "Write an expression as a product in which no factor can be factorised further over the integers.",
    },
  ],
  concepts: [
    {
      id: "bank-dos-common-factor",
      title: "Common factor then difference of squares",
      skill:
        "Remove a highest common factor first, then factorise the remaining difference of two squares completely.",
      lesson: {
        sections: [
          {
            heading: "Examination technique",
            body: "Always check for a highest common factor (HCF) before applying difference of squares. Then check whether either resulting factor can be factorised further.",
          },
          {
            heading: "Worked example 1",
            body: "Factorise $3x^2-48$ completely: take out 3, then factor $x^2-16$ as $(x-4)(x+4)$.",
          },
          {
            heading: "Worked example 2",
            body: "Factorise $5x^2-125$ completely: take out 5, then factor $x^2-25$ as $(x-5)(x+5)$.",
          },
        ],
        keyFormulas: [
          {
            name: "HCF first",
            statement: "$ka^2-kb^2=k(a^2-b^2)=k(a-b)(a+b)$",
          },
          { name: "Difference of squares", statement: "$a^2-b^2=(a-b)(a+b)$" },
        ],
        workedExample: {
          problem: "Factorise $3x^2-48$ completely.",
          solution:
            "Take out the common factor 3: $3(x^2-16)$. Identify the difference of two squares: $x^2-16=x^2-4^2$. Apply the identity: $3(x-4)(x+4)$.",
          figure: lShapeFigure({
            side: "$x$",
            cut: "$4$",
            cutUnits: 4,
            caption:
              "The L-shape has area $x^2-4^2$; the factor $3$ in $3x^2-48=3(x^2-16)$ is the HCF taken out first.",
          }),
        },
      },
      questions: commonFactorQuestions,
    },
  ],
};

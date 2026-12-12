import type { Question } from "../../../types.ts";
import {
  APPLY_DOS,
  CHECK_FACTORISATION,
  RECOGNISE_SQUARES,
  TAKE_GCF,
  dosQuestion,
  st,
} from "./factorisation.ts";
import { lShapeFigure } from "../figures.ts";

const ADVANCED_PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "property",
    name: "Factor out the HCF first",
    statement:
      "Remove the greatest common factor before applying a special factorisation pattern.",
  },
  {
    kind: "formula",
    name: "Perfect square trinomial",
    statement: "$a^2+2ab+b^2=(a+b)^2$ and $a^2-2ab+b^2=(a-b)^2$.",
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

const hcfDos = (
  id: string,
  expression: string,
  hcf: string,
  inner: string,
  a: string,
  b: string,
  answer: string,
  marks = 3,
) =>
  dosQuestion({
    id,
    difficulty: "challenge",
    expression,
    answer,
    steps: [
      st(TAKE_GCF, `${expression}=${hcf}(${inner})`, "M"),
      st(RECOGNISE_SQUARES, `${inner}=(${a})^2-(${b})^2`, "M"),
      st(APPLY_DOS, `${expression}=${answer}`, "A"),
      ...(marks >= 4
        ? [st(CHECK_FACTORISATION, `${answer}=${expression}`, "R")]
        : []),
    ],
  });

const directDos = (
  id: string,
  expression: string,
  a: string,
  b: string,
  answer: string,
  marks = 3,
) =>
  dosQuestion({
    id,
    difficulty: "challenge",
    expression,
    answer,
    steps: [
      st(RECOGNISE_SQUARES, `${expression}=(${a})^2-(${b})^2`, "M"),
      st(APPLY_DOS, `${expression}=${answer}`, "A"),
      ...(marks >= 3
        ? [st(CHECK_FACTORISATION, `${answer}=${expression}`, "R")]
        : []),
    ],
  });

export const advancedQuestions: Question[] = [
  hcfDos(
    "bank-dos-adv-q01",
    "3x^4-48x^2",
    "3x^2",
    "x^2-16",
    "x",
    "4",
    "3x^2(x-4)(x+4)",
    4,
  ),
  hcfDos(
    "bank-dos-adv-q02",
    "4x^4-100x^2",
    "4x^2",
    "x^2-25",
    "x",
    "5",
    "4x^2(x-5)(x+5)",
    4,
  ),
  hcfDos(
    "bank-dos-adv-q03",
    "5a^4-125a^2",
    "5a^2",
    "a^2-25",
    "a",
    "5",
    "5a^2(a-5)(a+5)",
    4,
  ),
  dosQuestion({
    id: "bank-dos-adv-q04",
    difficulty: "challenge",
    expression: "6x^4-150",
    answer: "6(x^2-5)(x^2+5)",
    steps: [
      st(TAKE_GCF, "6x^4-150=6(x^4-25)", "M"),
      st(RECOGNISE_SQUARES, "x^4-25=(x^2)^2-5^2", "M"),
      st(APPLY_DOS, "6x^4-150=6(x^2-5)(x^2+5)", "A"),
      st(CHECK_FACTORISATION, "6(x^2-5)(x^2+5)=6x^4-150", "R"),
    ],
    commonErrors: [
      "Trying to factor $x^2-5$ or $x^2+5$ into integer linear factors; neither is a difference of two squares.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q05",
    difficulty: "challenge",
    expression: "8y^4-128",
    answer: "8(y-2)(y+2)(y^2+4)",
    steps: [
      st(TAKE_GCF, "8y^4-128=8(y^4-16)", "M"),
      st(RECOGNISE_SQUARES, "y^4-16=(y^2)^2-4^2", "M"),
      st(APPLY_DOS, "8y^4-128=8(y^2-4)(y^2+4)", "M"),
      st(
        "Factor the remaining difference of squares.",
        "8y^4-128=8(y-2)(y+2)(y^2+4)",
        "A",
      ),
    ],
  }),
  hcfDos(
    "bank-dos-adv-q06",
    "12x^4-192x^2",
    "12x^2",
    "x^2-16",
    "x",
    "4",
    "12x^2(x-4)(x+4)",
    4,
  ),
  hcfDos(
    "bank-dos-adv-q07",
    "3x^3-27x",
    "3x",
    "x^2-9",
    "x",
    "3",
    "3x(x-3)(x+3)",
    4,
  ),
  hcfDos(
    "bank-dos-adv-q08",
    "5a^3-80a",
    "5a",
    "a^2-16",
    "a",
    "4",
    "5a(a-4)(a+4)",
    4,
  ),
  hcfDos(
    "bank-dos-adv-q09",
    "4x^2y^2-64y^2",
    "4y^2",
    "x^2-16",
    "x",
    "4",
    "4y^2(x-4)(x+4)",
    4,
  ),
  dosQuestion({
    id: "bank-dos-adv-q10",
    difficulty: "challenge",
    expression: "9a^4-225b^4",
    answer: "9(a^2-5b^2)(a^2+5b^2)",
    steps: [
      st(TAKE_GCF, "9a^4-225b^4=9(a^4-25b^4)", "M"),
      st(RECOGNISE_SQUARES, "a^4-25b^4=(a^2)^2-(5b^2)^2", "M"),
      st(APPLY_DOS, "9a^4-225b^4=9(a^2-5b^2)(a^2+5b^2)", "A"),
      st(CHECK_FACTORISATION, "9(a^2-5b^2)(a^2+5b^2)=9a^4-225b^4", "R"),
    ],
    commonErrors: [
      "Writing $a^4-25b^4$ as a repeated difference of squares; $a^2-5b^2$ is not a difference of two squares over the integers.",
    ],
  }),

  hcfDos(
    "bank-dos-adv-q11",
    "2x^2-32",
    "2",
    "x^2-16",
    "x",
    "4",
    "2(x-4)(x+4)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q12",
    "7x^2-112",
    "7",
    "x^2-16",
    "x",
    "4",
    "7(x-4)(x+4)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q13",
    "12x^2-300",
    "12",
    "x^2-25",
    "x",
    "5",
    "12(x-5)(x+5)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q14",
    "14a^2-224b^2",
    "14",
    "a^2-16b^2",
    "a",
    "4b",
    "14(a-4b)(a+4b)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q15",
    "18x^4-450x^2",
    "18x^2",
    "x^2-25",
    "x",
    "5",
    "18x^2(x-5)(x+5)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q16",
    "25x^2-100",
    "25",
    "x^2-4",
    "x",
    "2",
    "25(x-2)(x+2)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q17",
    "6a^2-54b^2",
    "6",
    "a^2-9b^2",
    "a",
    "3b",
    "6(a-3b)(a+3b)",
    3,
  ),
  dosQuestion({
    id: "bank-dos-adv-q18",
    difficulty: "challenge",
    expression: "10x^4-250y^4",
    answer: "10(x^2-5y^2)(x^2+5y^2)",
    steps: [
      st(TAKE_GCF, "10x^4-250y^4=10(x^4-25y^4)", "M"),
      st(RECOGNISE_SQUARES, "x^4-25y^4=(x^2)^2-(5y^2)^2", "M"),
      st(APPLY_DOS, "10x^4-250y^4=10(x^2-5y^2)(x^2+5y^2)", "A"),
    ],
  }),
  hcfDos(
    "bank-dos-adv-q19",
    "15m^2-135n^2",
    "15",
    "m^2-9n^2",
    "m",
    "3n",
    "15(m-3n)(m+3n)",
    3,
  ),
  hcfDos(
    "bank-dos-adv-q20",
    "24x^4-384x^2",
    "24x^2",
    "x^2-16",
    "x",
    "4",
    "24x^2(x-4)(x+4)",
    3,
  ),

  dosQuestion({
    id: "bank-dos-adv-q21",
    difficulty: "challenge",
    expression: "x^2+6x+9-16",
    answer: "(x-1)(x+7)",
    principles: ADVANCED_PRINCIPLES,
    steps: [
      st(
        "Group the first three terms as a perfect square trinomial.",
        "x^2+6x+9-16=(x+3)^2-16",
        "M",
      ),
      st(RECOGNISE_SQUARES, "(x+3)^2-16=(x+3)^2-4^2", "M"),
      st(APPLY_DOS, "x^2+6x+9-16=(x+3-4)(x+3+4)", "M"),
      st("Simplify the two linear factors.", "x^2+6x+9-16=(x-1)(x+7)", "A"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q22",
    difficulty: "challenge",
    expression: "x^2-10x+25-49",
    answer: "(x-12)(x+2)",
    principles: ADVANCED_PRINCIPLES,
    steps: [
      st(
        "Group the first three terms as a perfect square trinomial.",
        "x^2-10x+25-49=(x-5)^2-49",
        "M",
      ),
      st(RECOGNISE_SQUARES, "(x-5)^2-49=(x-5)^2-7^2", "M"),
      st(APPLY_DOS, "x^2-10x+25-49=(x-5-7)(x-5+7)", "M"),
      st("Simplify the two linear factors.", "x^2-10x+25-49=(x-12)(x+2)", "A"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q23",
    difficulty: "challenge",
    expression: "4x^2+12x+9-25",
    answer: "4(x-1)(x+4)",
    principles: ADVANCED_PRINCIPLES,
    steps: [
      st(
        "Group the first three terms as a perfect square trinomial.",
        "4x^2+12x+9-25=(2x+3)^2-25",
        "M",
      ),
      st(RECOGNISE_SQUARES, "(2x+3)^2-25=(2x+3)^2-5^2", "M"),
      st(APPLY_DOS, "4x^2+12x+9-25=(2x+3-5)(2x+3+5)", "M"),
      st(
        "Take out the remaining common factor from each binomial.",
        "4x^2+12x+9-25=4(x-1)(x+4)",
        "A",
      ),
    ],
    commonErrors: [
      "Stopping at $(2x-2)(2x+8)$; each binomial still has a common factor of 2.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q24",
    difficulty: "challenge",
    expression: "9a^2-24a+16-49",
    answer: "3(3a-11)(a+1)",
    principles: ADVANCED_PRINCIPLES,
    steps: [
      st(
        "Group the first three terms as a perfect square trinomial.",
        "9a^2-24a+16-49=(3a-4)^2-49",
        "M",
      ),
      st(RECOGNISE_SQUARES, "(3a-4)^2-49=(3a-4)^2-7^2", "M"),
      st(APPLY_DOS, "9a^2-24a+16-49=(3a-4-7)(3a-4+7)", "M"),
      st(
        "Factor the common factor out of $3a+3$.",
        "9a^2-24a+16-49=3(3a-11)(a+1)",
        "A",
      ),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q25",
    difficulty: "challenge",
    expression: "x^4-5x^2+4",
    answer: "(x-1)(x+1)(x-2)(x+2)",
    steps: [
      st(
        "Treat the expression as a quadratic in $x^2$ and find two numbers with product 4 and sum -5.",
        "x^4-5x^2+4=(x^2-1)(x^2-4)",
        "M",
      ),
      st(APPLY_DOS, "x^2-1=(x-1)(x+1)", "M"),
      st(APPLY_DOS, "x^2-4=(x-2)(x+2)", "A"),
    ],
    commonErrors: [
      "Factoring as $(x^2-1)(x^2-4)$ only; both factors are still differences of squares.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q26",
    difficulty: "challenge",
    expression: "x^4-13x^2+36",
    answer: "(x-2)(x+2)(x-3)(x+3)",
    steps: [
      st(
        "Treat the expression as a quadratic in $x^2$ and find two numbers with product 36 and sum -13.",
        "x^4-13x^2+36=(x^2-4)(x^2-9)",
        "M",
      ),
      st(APPLY_DOS, "x^2-4=(x-2)(x+2)", "M"),
      st(APPLY_DOS, "x^2-9=(x-3)(x+3)", "A"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q27",
    difficulty: "challenge",
    expression: "a^4-10a^2+9",
    answer: "(a-1)(a+1)(a-3)(a+3)",
    steps: [
      st(
        "Treat the expression as a quadratic in $a^2$ and find two numbers with product 9 and sum -10.",
        "a^4-10a^2+9=(a^2-1)(a^2-9)",
        "M",
      ),
      st(APPLY_DOS, "a^2-1=(a-1)(a+1)", "M"),
      st(APPLY_DOS, "a^2-9=(a-3)(a+3)", "A"),
    ],
  }),
  directDos("bank-dos-adv-q28", "4x^4-25", "2x^2", "5", "(2x^2-5)(2x^2+5)", 3),
  dosQuestion({
    id: "bank-dos-adv-q29",
    difficulty: "challenge",
    expression: "81x^4-16y^4",
    answer: "(3x-2y)(3x+2y)(9x^2+4y^2)",
    steps: [
      st(RECOGNISE_SQUARES, "81x^4-16y^4=(9x^2)^2-(4y^2)^2", "M"),
      st(APPLY_DOS, "81x^4-16y^4=(9x^2-4y^2)(9x^2+4y^2)", "M"),
      st(
        "Apply the difference of squares once more to $9x^2-4y^2$.",
        "81x^4-16y^4=(3x-2y)(3x+2y)(9x^2+4y^2)",
        "A",
      ),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q30",
    difficulty: "challenge",
    expression: "x^8-256",
    answer: "(x-2)(x+2)(x^2+4)(x^4+16)",
    steps: [
      st(RECOGNISE_SQUARES, "x^8-256=(x^4)^2-16^2", "M"),
      st(APPLY_DOS, "x^8-256=(x^4-16)(x^4+16)", "M"),
      st(
        "Factor $x^4-16$ as a difference of squares twice.",
        "x^8-256=(x-2)(x+2)(x^2+4)(x^4+16)",
        "A",
      ),
    ],
    commonErrors: [
      "Stopping at $(x^4-16)(x^4+16)$; $x^4-16$ is still factorisable.",
    ],
  }),

  dosQuestion({
    id: "bank-dos-adv-q31",
    difficulty: "challenge",
    prompt: "Given that $x^2-y^2=45$ and $x-y=5$, find $x+y$.",
    answer: "9",
    steps: [
      st(
        "Factor the left-hand side as a difference of squares.",
        "x^2-y^2=(x-y)(x+y)",
        "M",
      ),
      st("Substitute the given values.", "45=5(x+y)", "M"),
      st("Divide both sides by 5.", "x+y=9", "A"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q32",
    difficulty: "challenge",
    prompt: "Factorise $4x^2-12x+9-64$.",
    answer: "(2x-11)(2x+5)",
    principles: ADVANCED_PRINCIPLES,
    steps: [
      st(
        "Group the first three terms as a perfect square trinomial.",
        "4x^2-12x+9-64=(2x-3)^2-64",
        "M",
      ),
      st(RECOGNISE_SQUARES, "(2x-3)^2-64=(2x-3)^2-8^2", "M"),
      st(APPLY_DOS, "4x^2-12x+9-64=(2x-3-8)(2x-3+8)", "M"),
      st(
        "Simplify the two linear factors.",
        "4x^2-12x+9-64=(2x-11)(2x+5)",
        "A",
      ),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q33",
    difficulty: "challenge",
    prompt: "Find the value of $k$ if $x^2-k^2=(x-7)(x+7)$.",
    answer: "k=\\pm 7",
    steps: [
      st(
        "Expand the product on the right-hand side.",
        "(x-7)(x+7)=x^2-49",
        "M",
      ),
      st("Compare the coefficients of the two expressions.", "k^2=49", "M"),
      st("Take the positive and negative square roots.", "k=\\pm 7", "A"),
    ],
    commonErrors: [
      "Giving only $k=7$; the equation $k^2=49$ has two solutions unless $k$ is stated to be positive.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q34",
    difficulty: "challenge",
    prompt:
      "Show that $100a^2-49b^2$ can be expressed as the product of two linear factors.",
    answer: "(10a-7b)(10a+7b)",
    steps: [
      st(RECOGNISE_SQUARES, "100a^2-49b^2=(10a)^2-(7b)^2", "M"),
      st(APPLY_DOS, "100a^2-49b^2=(10a-7b)(10a+7b)", "A"),
      st(CHECK_FACTORISATION, "(10a-7b)(10a+7b)=100a^2-49b^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-adv-q35",
    difficulty: "challenge",
    prompt:
      "The area of a square with side $x$ is reduced by the area of a smaller square with side 5. Express the difference in area as two factors.",
    answer: "(x-5)(x+5)",
    figure: lShapeFigure({
      side: "$x$",
      cut: "$5$",
      cutUnits: 5,
      caption:
        "The shaded L-shape is the square of side $x$ with the $5\\times5$ corner removed.",
    }),
    steps: [
      st("Write the difference of the two areas.", "x^2-5^2=x^2-25", "M"),
      st(RECOGNISE_SQUARES, "x^2-25=x^2-5^2", "M"),
      st(APPLY_DOS, "x^2-25=(x-5)(x+5)", "A"),
    ],
    examinerNote:
      "For a valid geometric interpretation, assume $x>5$ so both factors are positive lengths.",
  }),
  dosQuestion({
    id: "bank-dos-adv-q36",
    difficulty: "challenge",
    prompt:
      "The figure shows a square of side $(x+4)$ with a $3\\times3$ square removed from one corner. The area of the shaded region is $(x+4)^2-9$. Factorise this expression completely.",
    answer: "(x+1)(x+7)",
    figure: lShapeFigure({
      side: "$(x+4)$",
      cut: "$3$",
      cutUnits: 3,
      caption:
        "The L-shape has area $(x+4)^2-3^2$: a square of side $x+4$ minus a $3\\times3$ corner.",
    }),
    steps: [
      st(RECOGNISE_SQUARES, "(x+4)^2-9=(x+4)^2-3^2", "M"),
      st(APPLY_DOS, "(x+4)^2-9=(x+4-3)(x+4+3)", "M"),
      st("Simplify each linear factor.", "(x+4)^2-9=(x+1)(x+7)", "A"),
      st(CHECK_FACTORISATION, "(x+1)(x+7)=x^2+8x+7=(x+4)^2-9", "R"),
    ],
    commonErrors: [
      "Expanding to $x^2+8x+16-9$ and then failing to spot the difference of squares; the vertex form $(x+4)^2-3^2$ factorises immediately.",
    ],
  }),
];

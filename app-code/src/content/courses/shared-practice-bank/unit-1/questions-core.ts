import type { Question } from "../../../types.ts";
import {
  APPLY_DOS,
  CHECK_FACTORISATION,
  FACTOR_VARIABLES,
  RECOGNISE_SQUARES,
  TAKE_GCF,
  dosQuestion,
  st,
} from "./factorisation.ts";
import { lShapeFigure, quadGraph, quadIntercepts } from "../figures.ts";

const direct = (
  id: string,
  expression: string,
  a: string,
  b: string,
  answer: string,
  difficulty: "foundation" | "core" | "challenge" = "foundation",
) =>
  dosQuestion({
    id,
    difficulty,
    expression,
    answer,
    steps: [
      st(RECOGNISE_SQUARES, `${expression}=(${a})^2-(${b})^2`, "M"),
      st(APPLY_DOS, `${expression}=${answer}`, "A"),
    ],
  });

const coefficient = (
  id: string,
  expression: string,
  a: string,
  b: string,
  answer: string,
) =>
  dosQuestion({
    id,
    difficulty: "core",
    expression,
    answer,
    steps: [
      st(RECOGNISE_SQUARES, `${expression}=(${a})^2-(${b})^2`, "M"),
      st(APPLY_DOS, `${expression}=${answer}`, "A"),
    ],
  });

export const coreQuestions: Question[] = [
  direct("bank-dos-core-q01", "x^2-4", "x", "2", "(x-2)(x+2)"),
  direct("bank-dos-core-q02", "x^2-9", "x", "3", "(x-3)(x+3)"),
  direct("bank-dos-core-q03", "x^2-16", "x", "4", "(x-4)(x+4)"),
  direct("bank-dos-core-q04", "x^2-25", "x", "5", "(x-5)(x+5)"),
  direct("bank-dos-core-q05", "x^2-36", "x", "6", "(x-6)(x+6)"),
  direct("bank-dos-core-q06", "a^2-49", "a", "7", "(a-7)(a+7)"),
  direct("bank-dos-core-q07", "y^2-64", "y", "8", "(y-8)(y+8)"),
  direct("bank-dos-core-q08", "m^2-100", "m", "10", "(m-10)(m+10)"),
  direct("bank-dos-core-q09", "p^2-121", "p", "11", "(p-11)(p+11)"),
  direct("bank-dos-core-q10", "b^2-144", "b", "12", "(b-12)(b+12)"),

  coefficient("bank-dos-core-q11", "4x^2-9", "2x", "3", "(2x-3)(2x+3)"),
  coefficient("bank-dos-core-q12", "9x^2-16", "3x", "4", "(3x-4)(3x+4)"),
  coefficient("bank-dos-core-q13", "25x^2-49", "5x", "7", "(5x-7)(5x+7)"),
  coefficient("bank-dos-core-q14", "16a^2-81", "4a", "9", "(4a-9)(4a+9)"),
  coefficient("bank-dos-core-q15", "36y^2-25", "6y", "5", "(6y-5)(6y+5)"),
  coefficient("bank-dos-core-q16", "49m^2-100", "7m", "10", "(7m-10)(7m+10)"),
  coefficient(
    "bank-dos-core-q17",
    "100p^2-121",
    "10p",
    "11",
    "(10p-11)(10p+11)",
  ),
  coefficient("bank-dos-core-q18", "64x^2-1", "8x", "1", "(8x-1)(8x+1)"),
  dosQuestion({
    id: "bank-dos-core-q19",
    difficulty: "core",
    expression: "81a^2-144",
    answer: "9(3a-4)(3a+4)",
    steps: [
      st(RECOGNISE_SQUARES, "81a^2-144=(9a)^2-12^2", "M"),
      st(APPLY_DOS, "81a^2-144=(9a-12)(9a+12)", "M"),
      st(
        "Remove the remaining common factor from each binomial.",
        "(9a-12)(9a+12)=9(3a-4)(3a+4)",
        "A",
      ),
    ],
    commonErrors: [
      "Stopping at $(9a-12)(9a+12)$, although each factor still has a common factor of 3.",
    ],
  }),
  coefficient(
    "bank-dos-core-q20",
    "121y^2-169",
    "11y",
    "13",
    "(11y-13)(11y+13)",
  ),

  dosQuestion({
    id: "bank-dos-core-q21",
    difficulty: "challenge",
    expression: "x^2-y^2",
    answer: "(x-y)(x+y)",
    steps: [
      st(RECOGNISE_SQUARES, "x^2-y^2=(x)^2-(y)^2", "M"),
      st(APPLY_DOS, "x^2-y^2=(x-y)(x+y)", "A"),
      st(CHECK_FACTORISATION, "(x-y)(x+y)=x^2-y^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q22",
    difficulty: "challenge",
    expression: "a^2-4b^2",
    answer: "(a-2b)(a+2b)",
    steps: [
      st(RECOGNISE_SQUARES, "a^2-4b^2=a^2-(2b)^2", "M"),
      st(APPLY_DOS, "a^2-4b^2=(a-2b)(a+2b)", "A"),
      st(CHECK_FACTORISATION, "(a-2b)(a+2b)=a^2-4b^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q23",
    difficulty: "challenge",
    expression: "9x^2-25y^2",
    answer: "(3x-5y)(3x+5y)",
    steps: [
      st(RECOGNISE_SQUARES, "9x^2-25y^2=(3x)^2-(5y)^2", "M"),
      st(APPLY_DOS, "9x^2-25y^2=(3x-5y)(3x+5y)", "A"),
      st(CHECK_FACTORISATION, "(3x-5y)(3x+5y)=9x^2-25y^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q24",
    difficulty: "challenge",
    expression: "16a^2-49b^2",
    answer: "(4a-7b)(4a+7b)",
    steps: [
      st(RECOGNISE_SQUARES, "16a^2-49b^2=(4a)^2-(7b)^2", "M"),
      st(APPLY_DOS, "16a^2-49b^2=(4a-7b)(4a+7b)", "A"),
      st(CHECK_FACTORISATION, "(4a-7b)(4a+7b)=16a^2-49b^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q25",
    difficulty: "challenge",
    expression: "25m^2-36n^2",
    answer: "(5m-6n)(5m+6n)",
    steps: [
      st(RECOGNISE_SQUARES, "25m^2-36n^2=(5m)^2-(6n)^2", "M"),
      st(APPLY_DOS, "25m^2-36n^2=(5m-6n)(5m+6n)", "A"),
      st(CHECK_FACTORISATION, "(5m-6n)(5m+6n)=25m^2-36n^2", "R"),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q26",
    difficulty: "challenge",
    expression: "x^4-16",
    answer: "(x-2)(x+2)(x^2+4)",
    steps: [
      st(RECOGNISE_SQUARES, "x^4-16=(x^2)^2-4^2", "M"),
      st(APPLY_DOS, "x^4-16=(x^2-4)(x^2+4)", "M"),
      st(
        "Factor the remaining difference of squares and check that $x^2+4$ has no integer linear factors.",
        "x^4-16=(x-2)(x+2)(x^2+4)",
        "A",
      ),
    ],
    commonErrors: [
      "Stopping at $(x^2-4)(x^2+4)$ instead of factorising $x^2-4$ completely.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q27",
    difficulty: "challenge",
    expression: "a^4-81",
    answer: "(a-3)(a+3)(a^2+9)",
    steps: [
      st(RECOGNISE_SQUARES, "a^4-81=(a^2)^2-9^2", "M"),
      st(APPLY_DOS, "a^4-81=(a^2-9)(a^2+9)", "M"),
      st(
        "Factor the remaining difference of squares and check that $a^2+9$ has no integer linear factors.",
        "a^4-81=(a-3)(a+3)(a^2+9)",
        "A",
      ),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q28",
    difficulty: "challenge",
    expression: "16x^4-81y^4",
    answer: "(2x-3y)(2x+3y)(4x^2+9y^2)",
    steps: [
      st(RECOGNISE_SQUARES, "16x^4-81y^4=(4x^2)^2-(9y^2)^2", "M"),
      st(APPLY_DOS, "16x^4-81y^4=(4x^2-9y^2)(4x^2+9y^2)", "M"),
      st(
        "Apply the difference of squares once more to $4x^2-9y^2$.",
        "16x^4-81y^4=(2x-3y)(2x+3y)(4x^2+9y^2)",
        "A",
      ),
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q29",
    difficulty: "challenge",
    expression: "x^6-64",
    answer: "(x-2)(x+2)(x^2+2x+4)(x^2-2x+4)",
    steps: [
      st(RECOGNISE_SQUARES, "x^6-64=(x^3)^2-8^2", "M"),
      st(APPLY_DOS, "x^6-64=(x^3-8)(x^3+8)", "M"),
      st(
        "Factor the sum and difference of cubes.",
        "x^6-64=(x-2)(x^2+2x+4)(x+2)(x^2-2x+4)",
        "A",
      ),
    ],
    principles: [
      {
        kind: "formula",
        name: "Difference of squares",
        statement: "$a^2-b^2=(a-b)(a+b)$.",
      },
      {
        kind: "formula",
        name: "Sum and difference of cubes",
        statement:
          "$a^3+b^3=(a+b)(a^2-ab+b^2)$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$.",
      },
      {
        kind: "definition",
        name: "Factor completely",
        statement:
          "Continue until no factor can be factorised further over the integers.",
      },
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q30",
    difficulty: "challenge",
    expression: "49a^4-121b^4",
    answer: "(7a^2-11b^2)(7a^2+11b^2)",
    steps: [
      st(RECOGNISE_SQUARES, "49a^4-121b^4=(7a^2)^2-(11b^2)^2", "M"),
      st(APPLY_DOS, "49a^4-121b^4=(7a^2-11b^2)(7a^2+11b^2)", "A"),
      st(CHECK_FACTORISATION, "(7a^2-11b^2)(7a^2+11b^2)=49a^4-121b^4", "R"),
    ],
  }),

  dosQuestion({
    id: "bank-dos-core-q31",
    difficulty: "core",
    prompt:
      "The graph shows $y=x^2-k$ for a constant $k$, with the $x$-intercepts marked. Find $k$ and write $x^2-k$ as a product of two linear factors.",
    answer: "k=36,\\ (x-6)(x+6)",
    figure: quadGraph(1, 0, -36, {
      x: [-8, 8],
      y: [-10, 14],
      points: quadIntercepts([-6, 6]),
      caption: "The marked points are the $x$-intercepts of $y=x^2-k$.",
    }),
    steps: [
      st(
        "Read the $x$-intercepts from the graph: the curve crosses at $x=-6$ and $x=6$.",
        "x=-6\\ \\text{and}\\ x=6",
        "M",
      ),
      st(
        "The intercepts are the roots, so $k=6^2=36$ and $x^2-36=x^2-6^2$.",
        "k=36",
        "M",
      ),
      st(APPLY_DOS, "x^2-36=(x-6)(x+6)", "A"),
    ],
    commonErrors: [
      "Reading the intercepts as $\\pm 36$ instead of $\\pm 6$; the intercepts give the roots, and $k$ is the square of a root.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q32",
    difficulty: "challenge",
    prompt:
      "The graph shows $y=9x^2-k$ for a constant $k$, with the $x$-intercepts marked. Find $k$ and write $9x^2-k$ as a product of two linear factors.",
    answer: "k=144,\\ 9(x-4)(x+4)",
    figure: quadGraph(9, 0, -144, {
      x: [-6, 6],
      y: [-160, 200],
      points: quadIntercepts([-4, 4]),
      caption: "The marked points are the $x$-intercepts of $y=9x^2-k$.",
    }),
    steps: [
      st(
        "Read the $x$-intercepts from the graph: $x=-4$ and $x=4$.",
        "x=\\pm4",
        "M",
      ),
      st(
        "Substitute an intercept into $9x^2-k=0$: $9(4)^2-k=0$.",
        "9\\times16-k=0 \\Rightarrow k=144",
        "M",
      ),
      st(TAKE_GCF, "9x^2-144=9(x^2-16)", "M"),
      st(APPLY_DOS, "9x^2-144=9(x-4)(x+4)", "A"),
    ],
    commonErrors: [
      "Forgetting the factor of 9 outside the brackets; $9x^2-144=9(x-4)(x+4)$, not $(x-4)(x+4)$.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q33",
    difficulty: "foundation",
    prompt:
      "The figure shows a square of side $x$ with a $7\\times7$ square removed from one corner. The area of the shaded region is $x^2-49$. Write $x^2-49$ as a product of two linear factors.",
    answer: "(x-7)(x+7)",
    figure: lShapeFigure({
      side: "$x$",
      cut: "$7$",
      cutUnits: 5,
      caption:
        "The L-shaped region has area $x^2-7^2$: a square of side $x$ minus a $7\\times7$ corner.",
    }),
    steps: [
      st(RECOGNISE_SQUARES, "x^2-49=x^2-7^2", "M"),
      st(APPLY_DOS, "x^2-49=(x-7)(x+7)", "A"),
      st(CHECK_FACTORISATION, "(x-7)(x+7)=x^2-49", "R"),
    ],
    commonErrors: [
      "Reading the cut-out side as 49 instead of 7; the removed square has side 7, so the second term is $7^2$.",
    ],
  }),
  dosQuestion({
    id: "bank-dos-core-q34",
    difficulty: "challenge",
    prompt:
      "The graph shows $y=k-x^2$ for a constant $k$, with the $x$-intercepts marked. Find $k$ and write $k-x^2$ as a product of two linear factors.",
    answer: "k=25,\\ (5-x)(5+x)",
    figure: quadGraph(-1, 0, 25, {
      x: [-8, 8],
      y: [-10, 30],
      points: quadIntercepts([-5, 5]),
      label: "$y=k-x^2$",
      caption:
        "The marked points are the $x$-intercepts of the downward parabola $y=k-x^2$.",
    }),
    steps: [
      st(
        "Read the $x$-intercepts from the graph: $x=-5$ and $x=5$.",
        "x=\\pm5",
        "M",
      ),
      st("Substitute an intercept into $k-x^2=0$: $k-25=0$.", "k=25", "M"),
      st(RECOGNISE_SQUARES, "k-x^2=25-x^2=5^2-x^2", "M"),
      st(APPLY_DOS, "25-x^2=(5-x)(5+x)", "A"),
    ],
    commonErrors: [
      "Writing the factors as $(x-5)(x+5)$; for $k-x^2$ the factors are $(5-x)(5+x)$, which still expand to $25-x^2$.",
    ],
  }),
];

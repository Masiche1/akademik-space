import type { Lesson } from "../../../types.ts";
import { lesson44Explainer } from "./explainer-4-4.ts";
import { quadrilateralFigure } from "./figures.ts";

export const lesson44: Lesson = {
  id: "ciem-u4-lesson-4-4",
  code: "4-4",
  title: "Angles in Quadrilaterals",
  goal: "I CAN find missing angles in quadrilaterals using the angle sum of $360^\\circ$ and the angle properties of parallelograms, rectangles, rhombuses, kites and trapeziums.",
  standards: ["0580 4.3"],
  vocabulary: [
    {
      term: "Quadrilateral",
      definition:
        "A four-sided polygon; its interior angles sum to $360^\\circ$.",
    },
    {
      term: "Parallelogram",
      definition:
        "A quadrilateral with two pairs of parallel sides; opposite angles are equal and consecutive angles are supplementary.",
    },
    {
      term: "Consecutive angles",
      definition: "Angles that share a side in a polygon.",
    },
    {
      term: "Trapezium",
      definition: "A quadrilateral with one pair of parallel sides.",
    },
  ],
  concepts: [
    {
      id: "ciem-u4-quad-angles",
      title: "Angle properties of quadrilaterals",
      skill:
        "Apply the $360^\\circ$ quadrilateral sum and the special angle rules of parallelograms, rectangles, rhombuses, kites and trapeziums.",
      lesson: {
        sections: [
          {
            heading: "The quadrilateral sum",
            body: "Any quadrilateral splits into two triangles, so its interior angles sum to $2\\times180^\\circ=360^\\circ$. Given three angles, the fourth is $360^\\circ$ minus their sum.",
            figure: quadrilateralFigure(
              "generic",
              { a: "a", b: "b", c: "c", d: "d" },
              {
                caption:
                  "A quadrilateral splits into two triangles: $a+b+c+d=360^\\circ$.",
              },
            ),
          },
          {
            heading: "Parallelograms and friends",
            body: "- **Parallelogram**: opposite angles equal; consecutive angles supplementary.\n- **Rectangle**: all angles $90^\\circ$.\n- **Rhombus**: opposite angles equal (like a parallelogram).\n- **Kite**: one pair of equal opposite angles; the angles between the unequal sides are equal.",
            figure: quadrilateralFigure(
              "parallelogram",
              { a: "x", b: "y", c: "x", d: "y" },
              {
                caption:
                  "Parallelogram: opposite angles equal ($x=x$); consecutive supplementary ($x+y=180^\\circ$).",
              },
            ),
          },
          {
            heading: "Trapeziums",
            body: "A trapezium has one pair of parallel sides. Angles on the same leg (between the parallels and a non-parallel side) are supplementary — the same co-interior rule as parallel lines.",
            figure: quadrilateralFigure(
              "trapezium",
              { a: "p", d: "q" },
              {
                caption:
                  "Angles $p$ and $q$ on the same leg are co-interior: $p+q=180^\\circ$.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Quadrilateral sum", statement: "$a+b+c+d=360^\\circ$" },
          { name: "Parallelogram opposite", statement: "$=$ (equal)" },
          { name: "Parallelogram consecutive", statement: "$a+b=180^\\circ$" },
        ],
        workedExample: {
          problem:
            "In parallelogram $ABCD$, angle $A$ is $72^\\circ$. Find the size of angle $B$.",
          solution:
            "Consecutive angles of a parallelogram are supplementary: $\\angle B=180^\\circ-72^\\circ=108^\\circ$.",
          figure: quadrilateralFigure("parallelogram", { a: "72°", b: "?" }),
        },
      },
      questions: [
        {
          id: "ciem-u4-angle-properties-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Three angles of a quadrilateral measure $80^\\circ$, $95^\\circ$ and $105^\\circ$. What is the size of the fourth angle?",
          figure: quadrilateralFigure("generic", {
            a: "80°",
            b: "95°",
            c: "105°",
            d: "?",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$70^\\circ$" },
              { id: "b", text: "$90^\\circ$" },
              { id: "c", text: "$100^\\circ$" },
              { id: "d", text: "$80^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Quadrilateral angle sum",
                statement:
                  "Interior angles of a quadrilateral sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the three known angles from $360^\\circ$.",
                working: "360-(80+95+105)=80^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** $80^\\circ$",
            commonErrors: [
              "Adding the three angles and forgetting to subtract from $360^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-quad-angles-q24",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The angles of a quadrilateral are in the ratio $1:2:3:4$. What is the size of the largest angle?",
          figure: quadrilateralFigure("generic", {
            a: "x",
            b: "2x",
            c: "3x",
            d: "4x",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90^\\circ$" },
              { id: "b", text: "$120^\\circ$" },
              { id: "c", text: "$144^\\circ$" },
              { id: "d", text: "$160^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Quadrilateral angle sum",
                statement:
                  "Interior angles of a quadrilateral sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let the angles be $x,2x,3x,4x$; then $10x=360$ so $x=36$ and the largest is $4x=144^\\circ$.",
                working: "4\\times36=144^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $144^\\circ$",
            commonErrors: ["Answering $36^\\circ$ (the smallest angle)."],
          },
        },
        {
          id: "ciem-u4-quad-angles-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "In trapezium $ABCD$, $AB$ is parallel to $DC$ and angle $A$ is $115^\\circ$. Find the size of angle $D$.",
          figure: quadrilateralFigure("trapezium", { a: "115°", d: "?" }),
          response: {
            type: "numeric",
            parts: [{ label: "Angle D", answer: 65, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Trapezium angles",
                statement:
                  "Angles on the same leg of a trapezium (between the parallels) are supplementary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify $A$ and $D$ as co-interior angles between the parallels $AB$ and $DC$.",
                working: "A+D=180^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $D$.",
                working: "D=180-115=65^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$65^\\circ$",
            commonErrors: [
              "Using the quadrilateral sum with missing angles instead of the parallel-lines rule.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In a parallelogram $ABCD$, angle $A$ is $72^\\circ$. Find the size of angle $B$.",
          figure: quadrilateralFigure("parallelogram", { a: "72°", b: "?" }),
          response: {
            type: "numeric",
            parts: [{ label: "Angle B", answer: 108, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallelogram angles",
                statement:
                  "Consecutive angles of a parallelogram are supplementary; opposite angles are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Identify $A$ and $B$ as consecutive angles.",
                working: "\\angle A + \\angle B = 180^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute.",
                working: "72^\\circ + \\angle B = 180^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "\\angle B = 108^\\circ",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "$108^\\circ$",
            commonErrors: [
              "Answering $72^\\circ$ (that's angle $D$, the opposite angle).",
            ],
          },
        },
        {
          id: "ciem-u4-quad-angles-q26",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In parallelogram $PQRS$, angle $P$ is $3x$ and angle $Q$ is $(x+40)$ degrees. Find the value of $x$.",
          figure: quadrilateralFigure("parallelogram", {
            a: "3x",
            b: "(x+40)°",
          }),
          response: { type: "numeric", parts: [{ label: "x", answer: 35 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallelogram angles",
                statement:
                  "Consecutive angles of a parallelogram are supplementary.",
              },
            ],
            steps: [
              {
                reasoning: "Write $P+Q=180^\\circ$.",
                working: "3x+(x+40)=180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "4x=140 \\Rightarrow x=35",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=35$ (so angle $P=105^\\circ$, angle $Q=75^\\circ$)",
            commonErrors: [
              "Using $3x=x+40$ (opposite-angle equality) — $P$ and $Q$ are consecutive, not opposite.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "In parallelogram $PQRS$, angle $P$ is $65^\\circ$. Find the size of angle $R$.",
          figure: quadrilateralFigure("parallelogram", { a: "65°", c: "?" }),
          response: {
            type: "numeric",
            parts: [{ label: "Angle R", answer: 65, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallelogram angles",
                statement: "Opposite angles of a parallelogram are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Identify $P$ and $R$ as opposite angles.",
                working: "\\angle R = \\angle P",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value.",
                working: "\\angle R = 65^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$65^\\circ$",
            commonErrors: [
              "Using the supplementary rule for consecutive angles and getting $115^\\circ$ (that would be angle $Q$ or $S$).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciem-u4-quad-angles-notes",
      title: "Angles in quadrilaterals — revision notes",
      summary:
        "The $360^\\circ$ quadrilateral sum and properties of special quadrilaterals.",
      sections: [
        {
          heading: "Quadrilateral sum",
          body: "Interior angles of any quadrilateral sum to $360^\\circ$ (it splits into two triangles).\n\n**Worked example.** Three angles $80^\\circ$, $95^\\circ$, $105^\\circ$: fourth $=360-280=80^\\circ$.",
        },
        {
          heading: "Special quadrilaterals",
          body: "- Parallelogram: opposite angles equal, consecutive supplementary\n- Rectangle: all $90^\\circ$\n- Rhombus: opposite angles equal\n- Kite: one pair of equal opposite angles\n- Trapezium: leg angles supplementary (parallel sides)",
        },
        {
          heading: "Exam technique",
          body: "- Check the quadrilateral type before choosing a rule — 'opposite' vs 'consecutive' decides equal vs supplementary.\n- For ratio questions use $x,2x,3x,4x$ summing to $360^\\circ$.\n- Trapezium questions often hide a parallel-lines rule: angles on the same leg sum to $180^\\circ$.",
        },
      ],
    },
  ],
  explainer: lesson44Explainer,
};

import type { Lesson } from "../../../types.ts";
import { lesson41Explainer } from "./explainer-4-1.ts";

export const lesson41: Lesson = {
  id: "ciem-u4-lesson-4-1",
  code: "4-1",
  title: "Angles on a Straight Line and at a Point",
  goal: "I CAN find missing angles using the rules for angles on a straight line and around a point, including vertically opposite and supplementary angles.",
  standards: ["0580 4.1"],
  vocabulary: [
    {
      term: "Vertically opposite angles",
      definition:
        "The two equal angles formed when two straight lines intersect.",
    },
    {
      term: "Supplementary angles",
      definition: "Two angles that add to $180^\\circ$.",
    },
    {
      term: "Adjacent angles",
      definition: "Angles that share a common vertex and arm.",
    },
  ],
  concepts: [
    {
      id: "ciem-u4-angles-line-point",
      title: "Angle rules at a point and on a line",
      skill:
        "Apply the $360^\\circ$ and $180^\\circ$ angle sums, vertically opposite equality and supplementary pairs.",
      lesson: {
        sections: [
          {
            heading: "Angles on a straight line",
            body: "Angles on a straight line sum to $180^\\circ$. Two angles that share a vertex and lie side by side on a line are **adjacent**, and adjacent angles on a line are **supplementary** — they add to $180^\\circ$.",
            figure: {
              kind: "geometry",
              view: { x: [-7, 7], y: [-1.5, 5] },
              elements: [
                {
                  t: "line",
                  through: [
                    [-6, 0],
                    [6, 0],
                  ],
                },
                { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
                { t: "segment", from: [0, 0], to: [-2, 3.46] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-4, 0],
                  to: [-2, 3.46],
                  label: "a",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-2, 3.46],
                  to: [4, 0],
                  label: "b",
                },
              ],
              caption: "Adjacent angles on a straight line: $a+b=180^\\circ$.",
            },
          },
          {
            heading: "Angles around a point",
            body: "Angles around a point sum to $360^\\circ$. If a point is surrounded by angles $a$, $b$, $c$, … then $a+b+c+\\dots=360^\\circ$.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-5, 6] },
              elements: [
                { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
                { t: "segment", from: [0, 0], to: [4, 0] },
                { t: "segment", from: [0, 0], to: [-2, 3.46] },
                { t: "segment", from: [0, 0], to: [-2, -3.46] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [4, 0],
                  to: [-2, 3.46],
                  label: "a",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-2, 3.46],
                  to: [-2, -3.46],
                  label: "b",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-2, -3.46],
                  to: [4, 0],
                  label: "c",
                },
              ],
              caption: "Angles around a point: $a+b+c=360^\\circ$.",
            },
          },
          {
            heading: "Intersecting lines",
            body: "When two straight lines cross they make four angles. **Vertically opposite angles are equal**, and each angle is supplementary to its two neighbours (the adjacent angles).",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-5, 5] },
              elements: [
                {
                  t: "line",
                  through: [
                    [-4, -3],
                    [4, 3],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [-4, 3],
                    [4, -3],
                  ],
                },
                { t: "point", at: [0, 0], label: "O", labelOffset: [0.8, 0.8] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [4, 3],
                  to: [-4, 3],
                  label: "x",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-4, -3],
                  to: [4, -3],
                  label: "x",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [-4, 3],
                  to: [-4, -3],
                  label: "y",
                },
              ],
              caption:
                "Vertically opposite angles are equal; adjacent angles are supplementary.",
            },
          },
        ],
        keyFormulas: [
          { name: "Angles at a point", statement: "$360^\\circ$" },
          { name: "Angles on a line", statement: "$180^\\circ$" },
          { name: "Vertically opposite", statement: "$=$ (equal)" },
          { name: "Supplementary", statement: "$a+b=180^\\circ$" },
        ],
        workedExample: {
          problem:
            "Two lines intersect. One angle is $4x$ and the adjacent angle on the same line is $2x+30$. Find $x$ and the size of the vertically opposite angle to the $4x$ angle.",
          solution:
            "Adjacent angles on a line are supplementary: $4x+(2x+30)=180$, so $6x=150$ and $x=25$. The vertically opposite angle equals $4x=4\\times25=100^\\circ$.",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-5, 5] },
            elements: [
              {
                t: "line",
                through: [
                  [-4, -3],
                  [4, 3],
                ],
              },
              {
                t: "line",
                through: [
                  [-4, 3],
                  [4, -3],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.8, 0.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 3],
                to: [-4, 3],
                label: "4x",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 3],
                to: [4, -3],
                label: "2x+30",
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "ciem-u4-angle-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two angles on a straight line are $x$ and $2x$. Find $x$.",
          figure: {
            kind: "geometry",
            view: { x: [-7, 7], y: [-1.5, 5] },
            elements: [
              {
                t: "line",
                through: [
                  [-6, 0],
                  [6, 0],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
              { t: "segment", from: [0, 0], to: [-2, 3.46] },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, 0],
                to: [-2, 3.46],
                label: "x",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-2, 3.46],
                to: [4, 0],
                label: "2x",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90^\\circ$" },
              { id: "b", text: "$120^\\circ$" },
              { id: "c", text: "$30^\\circ$" },
              { id: "d", text: "$60^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Angles on a line",
                statement: "Angles on a straight line sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Angles on a line sum to $180^\\circ$, so $3x=180$ and $x=60$.",
                working: "x=60",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $x=60^\\circ$",
            commonErrors: [
              "Using $360^\\circ$ (angles at a point) instead of $180^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two straight lines intersect. One of the angles formed is $47^\\circ$. What is the size of the vertically opposite angle?",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-4, 4] },
            elements: [
              {
                t: "line",
                through: [
                  [-4, -3],
                  [4, 3],
                ],
              },
              {
                t: "line",
                through: [
                  [-4, 3],
                  [4, -3],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.8, 0.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 3],
                to: [-4, 3],
                label: "47°",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, -3],
                to: [4, -3],
                label: "?",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$94^\\circ$" },
              { id: "b", text: "$133^\\circ$" },
              { id: "c", text: "$47^\\circ$" },
              { id: "d", text: "$43^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertically opposite angles",
                statement:
                  "Vertically opposite angles formed by intersecting lines are equal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vertically opposite angles are equal, so the angle is also $47^\\circ$.",
                working: "47^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $47^\\circ$",
            commonErrors: [
              "Subtracting from $180^\\circ$ to get the adjacent angle instead.",
            ],
          },
        },
        {
          id: "ciem-u4-line-point-q17",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two straight lines intersect. One of the angles formed is $65^\\circ$. What is the size of an adjacent angle?",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-4, 4] },
            elements: [
              {
                t: "line",
                through: [
                  [-4, -3],
                  [4, 3],
                ],
              },
              {
                t: "line",
                through: [
                  [-4, 3],
                  [4, -3],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.8, 0.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 3],
                to: [-4, 3],
                label: "65°",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, 3],
                to: [-4, -3],
                label: "?",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$65^\\circ$" },
              { id: "b", text: "$115^\\circ$" },
              { id: "c", text: "$25^\\circ$" },
              { id: "d", text: "$295^\\circ$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Supplementary angles",
                statement:
                  "Adjacent angles on a straight line sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The adjacent angle is supplementary: $180^\\circ-65^\\circ=115^\\circ$.",
                working: "180-65=115^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $115^\\circ$",
            commonErrors: [
              "Answering $65^\\circ$ — that is the vertically opposite angle, not the adjacent one.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Three angles around a point measure $120^\\circ$, $135^\\circ$ and $x^\\circ$. Find $x$.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-5, 5] },
            elements: [
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -1] },
              { t: "segment", from: [0, 0], to: [4, 0] },
              { t: "segment", from: [0, 0], to: [-2, 3.46] },
              { t: "segment", from: [0, 0], to: [-1.04, -3.86] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [-2, 3.46],
                label: "120°",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-2, 3.46],
                to: [-1.04, -3.86],
                label: "135°",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-1.04, -3.86],
                to: [4, 0],
                label: "x",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 105, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Angles at a point",
                statement: "Angles around a point sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set up the equation using the angles-at-a-point rule.",
                working: "120+135+x=360",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "x=360-255=105^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$105^\\circ$",
            commonErrors: [
              "Using $180^\\circ$ (angles on a line) instead of $360^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-line-point-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three angles around a point measure $x$, $2x$ and $3x$ degrees. Find $x$.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-5, 5] },
            elements: [
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -1] },
              { t: "segment", from: [0, 0], to: [4, 0] },
              { t: "segment", from: [0, 0], to: [2, 3.46] },
              { t: "segment", from: [0, 0], to: [-3.94, -0.69] },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [2, 3.46],
                label: "x",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [2, 3.46],
                to: [-3.94, -0.69],
                label: "2x",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-3.94, -0.69],
                to: [4, 0],
                label: "3x",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "x", answer: 60, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Angles at a point",
                statement: "Angles around a point sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Write the angles as $x+2x+3x=360$.",
                working: "6x=360",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "x=60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=60^\\circ$",
            commonErrors: [
              "Using $180^\\circ$ as the total instead of $360^\\circ$.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Angles $A$ and $B$ are supplementary. Angle $B$ is three times the size of angle $A$. Find the size of angle $B$.",
          figure: {
            kind: "geometry",
            view: { x: [-7, 7], y: [-1.5, 5] },
            elements: [
              {
                t: "line",
                through: [
                  [-6, 0],
                  [6, 0],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
              { t: "segment", from: [0, 0], to: [-2.83, 2.83] },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, 0],
                to: [-2.83, 2.83],
                label: "A",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-2.83, 2.83],
                to: [4, 0],
                label: "B",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Angle B", answer: 135, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Supplementary angles",
                statement: "Supplementary angles add to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Write $B=3A$ and use $A+B=180^\\circ$.",
                working: "A+3A=180",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $A$.",
                working: "4A=180 \\Rightarrow A=45^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $B=3A$.",
                working: "B=3\\times45^\\circ=135^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$135^\\circ$",
            commonErrors: [
              "Answering $45^\\circ$ (angle $A$) instead of angle $B$.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Two angles on a straight line are in the ratio $2:3$. What is the size of the larger angle?",
          figure: {
            kind: "geometry",
            view: { x: [-7, 7], y: [-1.5, 5] },
            elements: [
              {
                t: "line",
                through: [
                  [-6, 0],
                  [6, 0],
                ],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.9] },
              { t: "segment", from: [0, 0], to: [-1.24, 3.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, 0],
                to: [-1.24, 3.8],
                label: "2x",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-1.24, 3.8],
                to: [4, 0],
                label: "3x",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$120^\\circ$" },
              { id: "b", text: "$72^\\circ$" },
              { id: "c", text: "$108^\\circ$" },
              { id: "d", text: "$90^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Angles on a line",
                statement: "Angles on a straight line sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Let the angles be $2x$ and $3x$; then $5x=180$ so $x=36$ and the larger is $3x=108^\\circ$.",
                working: "3\\times36=108^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** $108^\\circ$",
            commonErrors: ["Answering $72^\\circ$, the smaller angle."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciem-u4-angles-line-point-notes",
      title: "Angles on a line and at a point — revision notes",
      summary:
        "The $180^\\circ$ and $360^\\circ$ angle sums, vertically opposite and supplementary angles.",
      sections: [
        {
          heading: "The two totals",
          body: "- On a straight line: $180^\\circ$\n- Around a point: $360^\\circ$\n\n**Worked example.** Three angles at a point are $90^\\circ$, $x$ and $2x$: $90+x+2x=360$, so $3x=270$ and $x=90^\\circ$.",
        },
        {
          heading: "Intersecting lines",
          body: "- Vertically opposite angles: equal\n- Adjacent angles on the same line: supplementary ($180^\\circ$)\n\n**Worked example.** One angle is $110^\\circ$: vertically opposite $=110^\\circ$, adjacent $=70^\\circ$.",
        },
        {
          heading: "Exam technique",
          body: "- Count the angles at the point first — 'around a point' means $360^\\circ$, never $180^\\circ$.\n- 'Adjacent' means sharing an arm on the same straight line; 'vertically opposite' means across the intersection.\n- For ratio questions, write the angles as $x$, $2x$, … and solve.",
        },
      ],
    },
  ],
  explainer: lesson41Explainer,
};

import type { Lesson } from "../../../types.ts";

export const exam41: Lesson = {
  id: "cilm-u4-exam1",
  code: "4-X1",
  title: "Exam Practice 1: Graphs and Algebra Applications",
  goal: "I CAN answer graphs and algebra applications exam-style questions under timed conditions.",
  standards: ["0862: Graphs and Algebra Applications"],

  vocabulary: [
    {
      term: "Place value",
      definition: "The value of a digit depends on its position in the number.",
    },
    {
      term: "Perimeter",
      definition: "The total distance around the edge of a shape.",
    },
    {
      term: "Mean",
      definition: "The average: sum of values divided by how many there are.",
    },
  ],
  concepts: [
    {
      id: "cilm-u4-exam1-concept",
      title: "Graphs and Algebra Applications — exam practice",
      skill:
        "Apply graphs and algebra applications techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on graphs and algebra applications. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "graph",
              x: [-1, 7],
              y: [-2, 12],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [5, 10],
                  ],
                  label: "$y=2x$",
                },
                {
                  kind: "points",
                  points: [
                    [0, 5],
                    [5, 10],
                  ],
                  label: "$y=x+5$",
                },
              ],
              points: [{ at: [5, 10], label: "$(5,10)$" }],
              caption:
                "The two lines meet at the solution of the simultaneous equations.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u4-x1-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows the lines $y=2x$ and $y=x+5$. Use the graph to write down the coordinates of their point of intersection.",
          figure: {
            kind: "graph",
            x: [-1, 7],
            y: [-2, 12],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 10],
                ],
                label: "$y=2x$",
              },
              {
                kind: "points",
                points: [
                  [0, 5],
                  [5, 10],
                ],
                label: "$y=x+5$",
              },
            ],
            points: [{ at: [5, 10], label: "$(5,10)$" }],
          },
          response: {
            type: "numeric",
            parts: [
              { label: "x", answer: 5 },
              { label: "y", answer: 10 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Graphical solution",
                statement: "The intersection point solves both equations.",
              },
            ],
            steps: [
              {
                reasoning: "The lines cross at (5, 10).",
                working: "(5,10)",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "x = 5 and y = 10.",
                working: "x=5, y=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(5, 10)",
          },
        },
        {
          id: "cilm-u4-x1-q18",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The number line shows the solution set of an inequality. Which inequality has this solution?",
          figure: {
            kind: "geometry",
            view: { x: [-2, 8], y: [-2, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-1, 0],
                  [7, 0],
                ],
              },
              { t: "circle", center: [3, 0], r: 0.18 },
              { t: "label", at: [3, -0.7], text: "3", anchor: "middle" },
              {
                t: "curve",
                points: [
                  [2.6, 0],
                  [0.5, 0],
                  [-0.5, 0],
                ],
                arrow: true,
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x<3$" },
              { id: "b", text: "$x\\le 3$" },
              { id: "c", text: "$x>3$" },
              { id: "d", text: "$x\\ge 3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Number line",
                statement:
                  "Open circle means strict; arrow left means less than.",
              },
            ],
            steps: [
              {
                reasoning: "Open circle at 3 shaded left gives x < 3.",
                working: "x<3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) x < 3",
          },
        },
        {
          id: "cilm-u4-x1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A train travels 300 km at an average speed of 60 km/h. Work out the time taken, in hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$t=d/s$",
              },
            ],
            steps: [
              {
                reasoning: "Time = distance / speed.",
                working: "300/60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 hours",
          },
        },
        {
          id: "cilm-u4-x1-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair 6-sided dice is rolled once. Work out the probability of rolling a number greater than 2. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.6666666666666666,
                tolerance: 0.0001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "$P=\\frac{\\text{favourable}}{\\text{total}}$",
              },
            ],
            steps: [
              {
                reasoning: "Count outcomes $>2$: 4 of 6.",
                working: "4/6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/6",
          },
        },
        {
          id: "cilm-u4-x1-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "The following numbers are the scores in a game: 2, 7, 10, 12, 17, 18, 20.\n\n(a) Work out the mean score.\n(b) Work out the range.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 12.285714285714286 },
              { label: "(b)", answer: 18 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Averages",
                statement:
                  "Mean = sum/count; range = max - min; median = middle value.",
              },
            ],
            steps: [
              {
                reasoning: "Add all values and divide by the count.",
                working: "86/7",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Subtract the smallest from the largest.",
                working: "20-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 12.29 (b) 18",
          },
        },
        {
          id: "cilm-u4-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve $2x + 3 = 11$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Inverse operations",
                statement: "Subtract 3, then divide by 2.",
              },
            ],
            steps: [
              {
                reasoning: "2x = 8, so x = 4.",
                working: "x=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 4",
          },
        },
        {
          id: "cilm-u4-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $y = x + 1$ and $y = 2x - 3$ simultaneously. Work out the value of $x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simultaneous equations",
                statement: "Set the y expressions equal.",
              },
            ],
            steps: [
              {
                reasoning: "x + 1 = 2x - 3, so x = 4.",
                working: "x=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 4",
          },
        },
        {
          id: "cilm-u4-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $x + y = 12$ and $x - y = 4$ by adding the equations. Work out the value of $x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Elimination",
                statement: "Adding eliminates y: 2x = 16.",
              },
            ],
            steps: [
              {
                reasoning: "2x = 16, so x = 8.",
                working: "2x=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 8",
          },
        },
        {
          id: "cilm-u4-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve the inequality $2x > 10$. Give the boundary value of $x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Boundary", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Inequalities",
                statement: "Divide both sides by 2; boundary is x = 5.",
              },
            ],
            steps: [
              {
                reasoning: "x > 5; boundary = 5.",
                working: "x>5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x > 5",
          },
        },
        {
          id: "cilm-u4-x1-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Make $x$ the subject of $y = 4x - 8$, then find $x$ when $y = 20$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Changing the subject",
                statement: "x = (y + 8)/4.",
              },
            ],
            steps: [
              {
                reasoning: "x = (20 + 8)/4 = 28/4 = 7.",
                working: "28/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 7",
          },
        },
        {
          id: "cilm-u4-x1-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $5x - 3 = 2x + 9$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Unknown on both sides",
                statement: "Collect x terms: 3x = 12.",
              },
            ],
            steps: [
              {
                reasoning: "3x = 12, so x = 4.",
                working: "3x=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 4",
          },
        },
        {
          id: "cilm-u4-x1-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A rectangle has perimeter $30$ cm and its length is twice its width. Work out the width in cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 5, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perimeter",
                statement: "2(l + w) = 30 with l = 2w gives 6w = 30.",
              },
            ],
            steps: [
              {
                reasoning: "6w = 30, so w = 5.",
                working: "6w=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 cm",
          },
        },
        {
          id: "cilm-u4-x1-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Solve (a) $y = 2x$ and $y = x + 5$ for $x$. (b) Solve $x + y = 14$ and $x - y = 2$ for $x$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a)", answer: 5 },
              { label: "(b)", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Simultaneous equations",
                statement: "Substitution or elimination.",
              },
            ],
            steps: [
              {
                reasoning: "(a) 2x = x + 5, so x = 5.",
                working: "x=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "(b) 2x = 16, so x = 8.",
                working: "2x=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) x = 5 (b) x = 8",
          },
        },
        {
          id: "cilm-u4-x1-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve $4(x - 2) = 20$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Brackets",
                statement: "Expand or divide first: x - 2 = 5.",
              },
            ],
            steps: [
              {
                reasoning: "x - 2 = 5, so x = 7.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 7",
          },
        },
        {
          id: "cilm-u4-x1-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve the inequality $3x \\le 18$. Give the boundary value of $x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Boundary", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Inequalities",
                statement: "Divide by positive 3 — no sign flip.",
              },
            ],
            steps: [
              {
                reasoning: "x \\le 6; boundary = 6.",
                working: "x\\le6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x \\le 6",
          },
        },
        {
          id: "cilm-u4-x1-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The formula $v = u + at$ gives final velocity. Work out $v$ when $u = 5$, $a = 3$ and $t = 4$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 17 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Substitution",
                statement: "v = 5 + 3 x 4.",
              },
            ],
            steps: [
              {
                reasoning: "5 + 12 = 17.",
                working: "5+12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "v = 17",
          },
        },
        {
          id: "cilm-u4-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The formula $C = 2\\pi r$ gives the circumference of a circle. Work out $r$ when $C = 31.4$ (use $\\pi = 3.14$).",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 5, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Changing the subject",
                statement: "r = C / (2 pi) = 31.4 / 6.28.",
              },
            ],
            steps: [
              {
                reasoning: "r = 31.4 / (2 x 3.14) = 31.4 / 6.28 = 5.",
                working: "31.4/6.28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "r = 5 cm",
          },
        },
        {
          id: "cilm-u4-x1-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "(a) Solve $2x + y = 10$ and $x + y = 7$ for $x$ and $y$. (b) Solve the inequality $x - 4 > 9$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) x", answer: 3 },
              { label: "(a) y", answer: 4 },
              { label: "(b) boundary", answer: 13 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equations and inequalities",
                statement:
                  "Subtract equations to eliminate y; add 4 to both sides.",
              },
            ],
            steps: [
              {
                reasoning: "(a) Subtracting gives x = 3, then y = 4.",
                working: "x=3,y=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "(b) x > 13; boundary = 13.",
                working: "x>13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) x = 3, y = 4 (b) x > 13",
          },
        },
      ],
    },
  ],
};

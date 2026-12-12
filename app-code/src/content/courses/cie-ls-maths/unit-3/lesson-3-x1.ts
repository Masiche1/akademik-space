import type { Lesson } from "../../../types.ts";

export const exam31: Lesson = {
  id: "cilm-u3-exam1",
  code: "3-X1",
  title: "Exam Practice 1: Algebra Foundations",
  goal: "I CAN answer algebra foundations exam-style questions under timed conditions.",
  standards: ["0862: Algebra Foundations"],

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
      id: "cilm-u3-exam1-concept",
      title: "Algebra Foundations — exam practice",
      skill: "Apply algebra foundations techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on algebra foundations. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Checkpoint checklist",
                  columns: ["Step", "What to do"],
                  rows: [
                    ["1", "Read the expression or equation carefully"],
                    ["2", "Apply BIDMAS / inverse operations"],
                    ["3", "Show each step of your working"],
                    ["4", "Substitute back to check"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u3-x1-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows the first four terms of a sequence. What is the nth term?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Sequence",
                columns: ["$n$", "1", "2", "3", "4"],
                rows: [["Term", "$5$", "$8$", "$11$", "$14$"]],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3n+2$" },
              { id: "b", text: "$3n+5$" },
              { id: "c", text: "$2n+3$" },
              { id: "d", text: "$3n-1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "nth term",
                statement: "Common difference $3$; find $c$ from $n=1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$3(1)+c=5$ gives $c=2$; nth term $=3n+2$. Check $n=4$: $3(4)+2=14$ ✓.",
                working: "3n+2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $3n+2$",
          },
        },
        {
          id: "cilm-u3-x1-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows the steps to solve $2x+6=20$. What is the value of $x$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Solving $2x+6=20$",
                columns: ["Step", "Equation"],
                rows: [
                  ["Subtract 6", "$2x=14$"],
                  ["Divide by 2", "$x=?$"],
                ],
              },
            ],
          },
          response: { type: "numeric", parts: [{ label: "x", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Solving equations",
                statement: "Inverse operations: $x=14\\div2=7$.",
              },
            ],
            steps: [
              {
                reasoning: "$x=14\\div2=7$; check: $2(7)+6=20$ ✓.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=7$",
          },
        },
        {
          id: "cilm-u3-x1-q1",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A car travels at a steady 50 km/h for 4 hours. Work out the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 200 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$d=st$",
              },
            ],
            steps: [
              {
                reasoning: "Distance = speed x time.",
                working: "50\\times4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 km",
          },
        },
        {
          id: "cilm-u3-x1-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A bag contains 9 counters: 8 are red and 1 are blue. One counter is picked at random. Work out the probability that it is blue. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.1111111111111111,
                tolerance: 0.0001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement:
                  "$P(\\text{event})=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$",
              },
            ],
            steps: [
              {
                reasoning: "Probability = favourable / total, then simplify.",
                working: "1/9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1/9",
          },
        },
        {
          id: "cilm-u3-x1-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 6, 7, 14, 15, 18, 22, 25. Work out the median score.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement:
                  "Median = middle value of ordered data (average of two middle values if even count).",
              },
            ],
            steps: [
              {
                reasoning: "Take the middle value.",
                working: "6,7,14,15,18,22,25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "cilm-u3-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Simplify $5x + 3x$. Give your answer as a number times $x$.",
          response: {
            type: "numeric",
            parts: [{ label: "Coefficient", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Like terms",
                statement: "Add coefficients of identical terms.",
              },
            ],
            steps: [
              {
                reasoning: "5 + 3 = 8, so 8x.",
                working: "5+3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8x",
          },
        },
        {
          id: "cilm-u3-x1-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "Evaluate $3x + 4$ when $x = 5$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 19 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Substitution",
                statement: "Replace x with 5 and evaluate.",
              },
            ],
            steps: [
              {
                reasoning: "3 x 5 + 4 = 15 + 4.",
                working: "15+4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19",
          },
        },
        {
          id: "cilm-u3-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $x + 11 = 19$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Inverse operations",
                statement: "Subtract 11 from both sides.",
              },
            ],
            steps: [
              {
                reasoning: "19 - 11.",
                working: "19-11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 8",
          },
        },
        {
          id: "cilm-u3-x1-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve $4x - 6 = 14$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Two-step equations",
                statement: "Add 6, then divide by 4.",
              },
            ],
            steps: [
              {
                reasoning: "4x = 20, so x = 5.",
                working: "4x=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 5",
          },
        },
        {
          id: "cilm-u3-x1-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What comes next in the sequence: $3, 7, 11, 15, \\ldots$?",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 19 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Common difference",
                statement: "Add the common difference 4.",
              },
            ],
            steps: [
              {
                reasoning: "15 + 4.",
                working: "15+4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19",
          },
        },
        {
          id: "cilm-u3-x1-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The nth term of a sequence is $4n - 1$. Find the 9th term.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 35 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "Substitute n = 9.",
              },
            ],
            steps: [
              {
                reasoning: "4 x 9 - 1 = 36 - 1.",
                working: "36-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "35",
          },
        },
        {
          id: "cilm-u3-x1-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Solve $3x + 5 = 2x + 12$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Unknown on both sides",
                statement: "Collect x terms on one side.",
              },
            ],
            steps: [
              {
                reasoning: "x = 12 - 5 = 7.",
                working: "x=7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x = 7",
          },
        },
        {
          id: "cilm-u3-x1-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Evaluate $x^2 + 2x$ when $x = 3$.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Substitution",
                statement: "Square first, then multiply, then add.",
              },
            ],
            steps: [
              {
                reasoning: "9 + 6 = 15.",
                working: "9+6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15",
          },
        },
        {
          id: "cilm-u3-x1-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A number plus 8 equals 21. Work out the number.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 13 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Word problems",
                statement: "x + 8 = 21.",
              },
            ],
            steps: [
              {
                reasoning: "21 - 8.",
                working: "21-8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "13",
          },
        },
        {
          id: "cilm-u3-x1-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The sum of three consecutive integers is $51$. Work out the smallest integer.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 16 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Consecutive integers",
                statement: "x + (x+1) + (x+2) = 51.",
              },
            ],
            steps: [
              {
                reasoning: "3x + 3 = 51, so x = 16.",
                working: "3x=48",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16",
          },
        },
        {
          id: "cilm-u3-x1-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Expand and simplify $2(x + 4) + 3x$. Work out the constant term in the simplified expression.",
          response: {
            type: "numeric",
            parts: [{ label: "Constant term", answer: 8 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Expanding",
                statement: "2x + 8 + 3x = 5x + 8.",
              },
            ],
            steps: [
              {
                reasoning: "The constant term is 8.",
                working: "5x+8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5x + 8",
          },
        },
        {
          id: "cilm-u3-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A sequence has nth term $5n - 2$. Work out which term has value $43$ (give the position $n$).",
          response: {
            type: "numeric",
            parts: [{ label: "Position", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "nth term",
                statement: "Solve 5n - 2 = 43.",
              },
            ],
            steps: [
              {
                reasoning: "5n = 45, so n = 9.",
                working: "5n=45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9th term",
          },
        },
        {
          id: "cilm-u3-x1-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "(a) Solve $2x + 7 = 3x - 1$. (b) Write the nth term of the sequence $9, 14, 19, 24$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) x", answer: 8 },
              { label: "(b) constant", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Equations and sequences",
                statement:
                  "Collect terms; nth term = difference x n + adjustment.",
              },
            ],
            steps: [
              {
                reasoning: "3x - 2x = 7 + 1, so x = 8.",
                working: "x=8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Difference 5; 5n + c with 5 + c = 9 gives c = 4, so nth term = 5n + 4.",
                working: "5n+4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) x = 8 (b) 5n + 4",
          },
        },
      ],
    },
  ],
};

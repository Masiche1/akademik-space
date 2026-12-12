import type { Lesson } from "../../../types.ts";

export const lesson34: Lesson = {
  id: "m6-u3-lesson-3-4",
  code: "3-4",
  title: "Inequalities",
  goal: "I CAN write and solve one-variable inequalities.",
  standards: ["6.EE.B.8"],
  vocabulary: [
    { term: "Inequality", definition: "Math sentence with < > ≤ ≥." },
    { term: "Less than", definition: "<" },
    { term: "Greater than", definition: ">" },
    { term: "At most", definition: "≤" },
    { term: "At least", definition: "≥" },
    { term: "Solution", definition: "All values that work." },
    { term: "Graph", definition: "Number line." },
    { term: "Check", definition: "Verify." },
  ],
  concepts: [
    {
      id: "m6-u3-inequalities",
      title: "Inequalities",
      skill: "Write, solve and graph one-variable inequalities.",
      lesson: {
        sections: [
          {
            heading: "Not equal",
            body: "**Inequalities** use <, >, ≤, ≥ instead of =. Solutions are **ranges** of values, graphed on a **number line**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Inequality symbols",
                  columns: ["Symbol", "Means", "Example"],
                  rows: [
                    ["$<$", "less than", "$x<5$"],
                    ["$>$", "greater than", "$x>2$"],
                    ["$\\leq$", "at most (or equal)", "$x\\leq7$"],
                    ["$\\geq$", "at least (or equal)", "$x\\geq1$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Solving",
            body: "Solve like equations, but **flip the sign** when multiplying/dividing by a negative: $-2x > 6$ -> $x < -3$.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 3], y: [-1.5, 1.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [-5.5, 0], to: [2.5, 0], arrow: true },
                { t: "segment", from: [-5.5, 0], to: [-3, 0] },
                { t: "circle", center: [-3, 0], r: 0.15 },
                { t: "label", at: [-3, -0.7], text: "-3", offset: [0, 0] },
                {
                  t: "label",
                  at: [-4.5, 0.7],
                  text: "open circle: $-3$ not included",
                  offset: [0, 0],
                },
                {
                  t: "label",
                  at: [-4.5, -0.8],
                  text: "shade left: $x<-3$",
                  offset: [0, 0],
                },
              ],
              caption:
                "Graph of $x<-3$: shade left of an **open** circle at $-3$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Inequality",
            statement: "Solve like equation; flip sign if x negative.",
          },
        ],
        workedExample: {
          problem: "Solve x + 3 < 10 and graph.",
          solution: "x < 7; graph: open circle at 7, shade left.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11], y: [-1.5, 1.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-0.5, 0], to: [10.5, 0], arrow: true },
              { t: "segment", from: [-0.5, 0], to: [7, 0] },
              { t: "circle", center: [7, 0], r: 0.15 },
              { t: "label", at: [7, -0.7], text: "7", offset: [0, 0] },
              { t: "label", at: [4, 0.8], text: "$x<7$", offset: [0, 0] },
            ],
            caption: "Open circle at $7$ (not included), shaded to the left.",
          },
        },
      },
      questions: [
        {
          id: "m6-u3-inequalities-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Solve: x + 5 > 12",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "x > 7",
              },
              {
                id: "b",
                text: "x < 7",
              },
              {
                id: "c",
                text: "x > 17",
              },
              {
                id: "d",
                text: "x = 7",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Subtract 5: x > 7.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract 5: x > 7.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x > 7",
            commonErrors: ["Wrong inequality."],
          },
        },
        {
          id: "m6-u3-inequalities-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve: -2x < 8 (remember to flip!)",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "x < -4",
              },
              {
                id: "b",
                text: "x > -4",
              },
              {
                id: "c",
                text: "x < 4",
              },
              {
                id: "d",
                text: "x > 4",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Divide by -2, flip: x > -4.",
              },
            ],
            steps: [
              {
                reasoning: "Divide by -2, flip: x > -4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "x > -4",
            commonErrors: ["Didn't flip."],
          },
        },
        {
          id: "m6-u3-inequalities-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Solve these inequalities: x - 3 ≥ 5; 2x < 10; -x > 4. Graph each solution.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Inequalities",
                statement: "x≥8, x<5, x<-4.",
              },
            ],
            steps: [
              {
                reasoning: "Solves all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**x-3≥5->x≥8; 2x<10->x<5; -x>4->x<-4.**",
            commonErrors: ["Wrong solutions.", "Missing inequalities."],
          },
        },
        {
          id: "m6-u3-inequalities-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When solving inequalities, you flip the sign when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "adding",
              },
              {
                id: "b",
                text: "multiplying/dividing by negative",
              },
              {
                id: "c",
                text: "subtracting",
              },
              {
                id: "d",
                text: "never",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "x negative multiplier.",
              },
            ],
            steps: [
              {
                reasoning: "x negative multiplier.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "multiplying/dividing by negative",
            commonErrors: ["Wrong rule."],
          },
        },
        {
          id: "m6-u3-inequalities-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Solve an inequality and explain how you graphed the solution on a number line.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Inequalities",
                statement: "Solved + graphed.",
              },
            ],
            steps: [
              {
                reasoning: "Solves inequality.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains graph.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'x+2>7 -> x>5; open circle at 5, shade right.'**",
            commonErrors: ["Cannot solve.", "No graph explanation."],
          },
        },
        {
          id: "m6-u3-inequalities-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Inequality" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "<",
              },
              {
                id: "b",
                text: "Math sentence with < > ≤ ≥.",
              },
              {
                id: "c",
                text: ">",
              },
              {
                id: "d",
                text: "≤",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Inequality" means Math sentence with < > ≤ ≥.',
              },
            ],
            steps: [
              {
                reasoning: '"Inequality" means Math sentence with < > ≤ ≥.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Inequality** = Math sentence with < > ≤ ≥.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u3-inequalities-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Less than" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: ">",
              },
              {
                id: "b",
                text: "≤",
              },
              {
                id: "c",
                text: "≥",
              },
              {
                id: "d",
                text: "<",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Less than" means <',
              },
            ],
            steps: [
              {
                reasoning: '"Less than" means <',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Less than** = <",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u3-inequalities-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Greater than" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "≤",
              },
              {
                id: "b",
                text: ">",
              },
              {
                id: "c",
                text: "≥",
              },
              {
                id: "d",
                text: "All values that work.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Greater than" means >',
              },
            ],
            steps: [
              {
                reasoning: '"Greater than" means >',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Greater than** = >",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u3-inequalities-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows the graph of an inequality. Which inequality does it represent?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1.5, 1.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-0.5, 0], to: [7.5, 0], arrow: true },
              { t: "segment", from: [-0.5, 0], to: [4, 0] },
              { t: "circle", center: [4, 0], r: 0.15 },
              { t: "label", at: [4, -0.7], text: "4", offset: [0, 0] },
            ],
            caption: "Shaded to the left of an open circle at $4$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x<4$" },
              { id: "b", text: "$x>4$" },
              { id: "c", text: "$x\\leq4$" },
              { id: "d", text: "$x\\geq4$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Graphing inequalities",
                statement:
                  "Shade left means less than; an open circle means the boundary is not included, so strict $<$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The graph shades all values left of $4$ and uses an open circle, so $4$ itself is excluded: $x<4$.",
                working: "$x<4$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $x<4$",
            commonErrors: [
              "Choosing $x\\leq4$ — the open circle excludes $4$.",
            ],
          },
        },
      ],
    },
  ],
};

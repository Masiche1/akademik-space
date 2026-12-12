import type { Lesson } from "../../../types.ts";

export const lesson71: Lesson = {
  id: "m6-u7-lesson-7-1",
  code: "7-1",
  title: "Algebra Review",
  goal: "I CAN use all algebra skills.",
  standards: ["6.EE.A.2", "6.EE.B.7", "6.EE.B.8"],
  vocabulary: [
    { term: "Expression", definition: "Math phrase." },
    { term: "Equation", definition: "Math sentence." },
    { term: "Inequality", definition: "Range." },
    { term: "Variable", definition: "Unknown." },
    { term: "Solve", definition: "Find value." },
    { term: "Evaluate", definition: "Find value." },
    { term: "Inverse", definition: "Opposite op." },
    { term: "Graph", definition: "Number line." },
  ],
  concepts: [
    {
      id: "m6-u7-algebra-review",
      title: "Algebra review",
      skill: "Combine expressions, equations and inequalities.",
      lesson: {
        sections: [
          {
            heading: "All algebra skills",
            body: "Write/evaluate **expressions**, solve **equations**, solve **inequalities**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Algebra skills at a glance",
                  columns: ["Skill", "Key idea", "Example"],
                  rows: [
                    ["Expressions", "combine like terms", "$3x+2x=5x$"],
                    [
                      "Equations",
                      "inverse operations both sides",
                      "$x+4=9 \\Rightarrow x=5$",
                    ],
                    ["Inequalities", "graph on number line", "$x>4$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Put it together",
            body: "Use all algebra skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Algebra",
            statement: "Expressions + equations + inequalities = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all algebra skills.",
          solution: "All skills = complete understanding.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Algebra toolkit",
                columns: ["Task", "Method", "Result"],
                rows: [
                  ["Evaluate $2x+1$ at $x=3$", "substitute", "$7$"],
                  ["Solve $x-5=2$", "add $5$ both sides", "$x=7$"],
                  ["Solve $x \\le 6$", "shade left of $6$", "number line"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m6-u7-algebra-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Algebra skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only expressions",
              },
              {
                id: "b",
                text: "expressions, equations, inequalities",
              },
              {
                id: "c",
                text: "only equations",
              },
              {
                id: "d",
                text: "only inequalities",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All skills.",
              },
            ],
            steps: [
              {
                reasoning: "All skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "expressions, equations, inequalities",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m6-u7-algebra-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Write an expression, evaluate it, solve an equation, and solve an inequality.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All algebra", "All four skills."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All algebra", "All four skills."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all four.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Expr: 2x+3; Eval: x=4->11; Eq: 3x+5=20->x=5; Ineq: x+2>7->x>5.'**",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Algebra is important because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it's math",
              },
              {
                id: "b",
                text: "it describes relationships and solves problems",
              },
              {
                id: "c",
                text: "it's required",
              },
              {
                id: "d",
                text: "it's easy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Describes relationships/solves.",
              },
            ],
            steps: [
              {
                reasoning: "Describes relationships/solves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "it describes relationships and solves problems",
            commonErrors: ["Thinks it's just math."],
          },
        },
        {
          id: "m6-u7-algebra-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Expression" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Math sentence.",
              },
              {
                id: "b",
                text: "Math phrase.",
              },
              {
                id: "c",
                text: "Range.",
              },
              {
                id: "d",
                text: "Unknown.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Expression" means Math phrase.',
              },
            ],
            steps: [
              {
                reasoning: '"Expression" means Math phrase.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Expression** = Math phrase.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Equation" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Range.",
              },
              {
                id: "b",
                text: "Unknown.",
              },
              {
                id: "c",
                text: "Find value.",
              },
              {
                id: "d",
                text: "Math sentence.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Equation" means Math sentence.',
              },
            ],
            steps: [
              {
                reasoning: '"Equation" means Math sentence.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Equation** = Math sentence.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Inequality" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Unknown.",
              },
              {
                id: "b",
                text: "Range.",
              },
              {
                id: "c",
                text: "Find value.",
              },
              {
                id: "d",
                text: "Opposite op.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Inequality" means Range.',
              },
            ],
            steps: [
              {
                reasoning: '"Inequality" means Range.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Inequality** = Range.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Variable" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Find value.",
              },
              {
                id: "b",
                text: "Opposite op.",
              },
              {
                id: "c",
                text: "Number line.",
              },
              {
                id: "d",
                text: "Unknown.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Variable" means Unknown.',
              },
            ],
            steps: [
              {
                reasoning: '"Variable" means Unknown.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Variable** = Unknown.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Solve" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Opposite op.",
              },
              {
                id: "b",
                text: "Find value.",
              },
              {
                id: "c",
                text: "Number line.",
              },
              {
                id: "d",
                text: "Math phrase.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Solve" means Find value.',
              },
            ],
            steps: [
              {
                reasoning: '"Solve" means Find value.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Solve** = Find value.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-algebra-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The number line shows the solution set of an inequality. What is the smallest whole-number value that satisfies the inequality?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11], y: [-1, 3] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [10, 0], arrow: true },
              { t: "circle", center: [4, 0], r: 0.18 },
              { t: "segment", from: [4.3, 0], to: [10, 0], arrow: true },
              { t: "label", at: [0, -0.6], text: "0", offset: [0, 0] },
              { t: "label", at: [4, -0.6], text: "4", offset: [0, 0] },
              { t: "label", at: [10, -0.6], text: "10", offset: [0, 0] },
            ],
            caption:
              "An open circle at $4$ with shading to the right means $x>4$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Smallest whole number", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Reading a number-line graph",
                statement:
                  "Open circle at $4$, shaded right $\\Rightarrow x>4$; whole numbers satisfying it start at $5$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Since $4$ is excluded and values greater than $4$ are included, the smallest whole number is $5$.",
                working: "$5$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Answering $4$ — the open circle excludes it."],
          },
        },
      ],
    },
  ],
};

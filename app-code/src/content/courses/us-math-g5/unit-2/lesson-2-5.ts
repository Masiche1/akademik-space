import type { Lesson } from "../../../types.ts";

export const lesson25: Lesson = {
  id: "m5-u2-lesson-2-5",
  code: "2-5",
  title: "Fractions Review",
  goal: "I CAN use all fraction addition/subtraction skills.",
  standards: ["5.NF.A.1"],
  vocabulary: [
    { term: "Fraction", definition: "Part of whole." },
    { term: "Common denominator", definition: "Same bottom." },
    { term: "Equivalent", definition: "Same amount." },
    { term: "Mixed number", definition: "Whole + fraction." },
    { term: "Add", definition: "Combine." },
    { term: "Subtract", definition: "Take away." },
    { term: "Regroup", definition: "Borrow." },
    { term: "Simplify", definition: "Make smaller." },
  ],
  concepts: [
    {
      id: "m5-u2-fraction-review",
      title: "Fractions review",
      skill: "Combine adding/subtracting fractions and mixed numbers.",
      lesson: {
        sections: [
          {
            heading: "All fraction skills",
            body: "Add/subtract **like and unlike** fractions using **common denominators**, and work with **mixed numbers** using **regrouping**.",
            figure: {
              kind: "geometry",
              view: { x: [-0.8, 10.5], y: [-0.8, 4.6] },
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [4.5, 0],
                    [4.5, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [6, 0],
                    [6, 1],
                    [0, 1],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [1.5, 0], to: [1.5, 1], dashed: true },
                { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
                { t: "segment", from: [4.5, 0], to: [4.5, 1], dashed: true },
                {
                  t: "label",
                  at: [6.4, 0.5],
                  text: "$\\frac{3}{4}$",
                  anchor: "start",
                },
                {
                  t: "region",
                  points: [
                    [0, 1.9],
                    [3, 1.9],
                    [3, 2.9],
                    [0, 2.9],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [0, 1.9],
                    [6, 1.9],
                    [6, 2.9],
                    [0, 2.9],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
                {
                  t: "label",
                  at: [6.4, 2.4],
                  text: "$\\frac{1}{2}$",
                  anchor: "start",
                },
              ],
              caption:
                "Unlike denominators: rewrite both bars with the same number of parts first.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all fraction skills for complex problems.",
          },
        ],
        keyFormulas: [
          {
            name: "Fractions",
            statement: "Common denominator + regrouping = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all fraction skills.",
          solution: "All skills = complete fraction understanding.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [4.5, 0],
                  [4.5, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [6, 0],
                  [6, 1],
                  [0, 1],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 0], to: [0.5, 1], dashed: true },
              { t: "segment", from: [1, 0], to: [1, 1], dashed: true },
              { t: "segment", from: [1.5, 0], to: [1.5, 1], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
              { t: "segment", from: [2.5, 0], to: [2.5, 1], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              { t: "segment", from: [3.5, 0], to: [3.5, 1], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
              { t: "segment", from: [4.5, 0], to: [4.5, 1], dashed: true },
              { t: "segment", from: [5, 0], to: [5, 1], dashed: true },
              { t: "segment", from: [5.5, 0], to: [5.5, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{3}{4}=\\frac{9}{12}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [3, 1.9],
                  [3, 2.9],
                  [0, 2.9],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 1.9],
                  [6, 1.9],
                  [6, 2.9],
                  [0, 2.9],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 1.9], to: [0.5, 2.9], dashed: true },
              { t: "segment", from: [1, 1.9], to: [1, 2.9], dashed: true },
              { t: "segment", from: [1.5, 1.9], to: [1.5, 2.9], dashed: true },
              { t: "segment", from: [2, 1.9], to: [2, 2.9], dashed: true },
              { t: "segment", from: [2.5, 1.9], to: [2.5, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [3.5, 1.9], to: [3.5, 2.9], dashed: true },
              { t: "segment", from: [4, 1.9], to: [4, 2.9], dashed: true },
              { t: "segment", from: [4.5, 1.9], to: [4.5, 2.9], dashed: true },
              { t: "segment", from: [5, 1.9], to: [5, 2.9], dashed: true },
              { t: "segment", from: [5.5, 1.9], to: [5.5, 2.9], dashed: true },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{1}{2}=\\frac{6}{12}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 3.8],
                  [6, 3.8],
                  [6, 4.8],
                  [0, 4.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 3.8],
                  [6, 3.8],
                  [6, 4.8],
                  [0, 4.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 3.8], to: [0.5, 4.8], dashed: true },
              { t: "segment", from: [1, 3.8], to: [1, 4.8], dashed: true },
              { t: "segment", from: [1.5, 3.8], to: [1.5, 4.8], dashed: true },
              { t: "segment", from: [2, 3.8], to: [2, 4.8], dashed: true },
              { t: "segment", from: [2.5, 3.8], to: [2.5, 4.8], dashed: true },
              { t: "segment", from: [3, 3.8], to: [3, 4.8], dashed: true },
              { t: "segment", from: [3.5, 3.8], to: [3.5, 4.8], dashed: true },
              { t: "segment", from: [4, 3.8], to: [4, 4.8], dashed: true },
              { t: "segment", from: [4.5, 3.8], to: [4.5, 4.8], dashed: true },
              { t: "segment", from: [5, 3.8], to: [5, 4.8], dashed: true },
              { t: "segment", from: [5.5, 3.8], to: [5.5, 4.8], dashed: true },
              {
                t: "label",
                at: [6.4, 4.3],
                text: "$=\\frac{15}{12}=1\\frac{3}{12}$",
                anchor: "start",
              },
            ],
            caption:
              "Every fraction skill: common denominators, then add or subtract — regroup mixed numbers when needed.",
          },
        },
      },
      questions: [
        {
          id: "m5-u2-fraction-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fraction skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only adding",
              },
              {
                id: "b",
                text: "add, subtract, mixed numbers",
              },
              {
                id: "c",
                text: "only subtracting",
              },
              {
                id: "d",
                text: "only mixed",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All fraction skills.",
              },
            ],
            steps: [
              {
                reasoning: "All fraction skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "add, subtract, mixed numbers",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m5-u2-fraction-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Add two fractions with unlike denominators and subtract two mixed numbers.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All fractions", "All operations."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All fractions", "All operations."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all operations.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: ["**e.g., '2/3+1/4=11/12; 3 1/2-1 3/4=1 3/4'**"],
          },
        },
        {
          id: "m5-u2-fraction-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The key to fraction addition/subtraction is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "common denominator",
              },
              {
                id: "b",
                text: "numerator",
              },
              {
                id: "c",
                text: "simplifying",
              },
              {
                id: "d",
                text: "rounding",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Common denominator.",
              },
            ],
            steps: [
              {
                reasoning: "Common denominator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "common denominator",
            commonErrors: ["Wrong key."],
          },
        },
        {
          id: "m5-u2-fraction-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Same bottom.",
              },
              {
                id: "b",
                text: "Part of whole.",
              },
              {
                id: "c",
                text: "Same amount.",
              },
              {
                id: "d",
                text: "Whole + fraction.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fraction" means Part of whole.',
              },
            ],
            steps: [
              {
                reasoning: '"Fraction" means Part of whole.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fraction** = Part of whole.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Common denominator" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Same amount.",
              },
              {
                id: "b",
                text: "Whole + fraction.",
              },
              {
                id: "c",
                text: "Combine.",
              },
              {
                id: "d",
                text: "Same bottom.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Common denominator" means Same bottom.',
              },
            ],
            steps: [
              {
                reasoning: '"Common denominator" means Same bottom.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Common denominator** = Same bottom.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Equivalent" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Whole + fraction.",
              },
              {
                id: "b",
                text: "Same amount.",
              },
              {
                id: "c",
                text: "Combine.",
              },
              {
                id: "d",
                text: "Take away.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Equivalent" means Same amount.',
              },
            ],
            steps: [
              {
                reasoning: '"Equivalent" means Same amount.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Equivalent** = Same amount.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mixed number" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Combine.",
              },
              {
                id: "b",
                text: "Take away.",
              },
              {
                id: "c",
                text: "Borrow.",
              },
              {
                id: "d",
                text: "Whole + fraction.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mixed number" means Whole + fraction.',
              },
            ],
            steps: [
              {
                reasoning: '"Mixed number" means Whole + fraction.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mixed number** = Whole + fraction.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Add" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Take away.",
              },
              {
                id: "b",
                text: "Combine.",
              },
              {
                id: "c",
                text: "Borrow.",
              },
              {
                id: "d",
                text: "Make smaller.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Add" means Combine.',
              },
            ],
            steps: [
              {
                reasoning: '"Add" means Combine.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Add** = Combine.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bars show $\\frac{3}{4}$ and $\\frac{1}{2}$ rewritten as twelfths. What is $\\frac{3}{4}+\\frac{1}{2}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 4.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [4.5, 0],
                  [4.5, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [6, 0],
                  [6, 1],
                  [0, 1],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 0], to: [0.5, 1], dashed: true },
              { t: "segment", from: [1, 0], to: [1, 1], dashed: true },
              { t: "segment", from: [1.5, 0], to: [1.5, 1], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
              { t: "segment", from: [2.5, 0], to: [2.5, 1], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              { t: "segment", from: [3.5, 0], to: [3.5, 1], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
              { t: "segment", from: [4.5, 0], to: [4.5, 1], dashed: true },
              { t: "segment", from: [5, 0], to: [5, 1], dashed: true },
              { t: "segment", from: [5.5, 0], to: [5.5, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{9}{12}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [3, 1.9],
                  [3, 2.9],
                  [0, 2.9],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 1.9],
                  [6, 1.9],
                  [6, 2.9],
                  [0, 2.9],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 1.9], to: [0.5, 2.9], dashed: true },
              { t: "segment", from: [1, 1.9], to: [1, 2.9], dashed: true },
              { t: "segment", from: [1.5, 1.9], to: [1.5, 2.9], dashed: true },
              { t: "segment", from: [2, 1.9], to: [2, 2.9], dashed: true },
              { t: "segment", from: [2.5, 1.9], to: [2.5, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [3.5, 1.9], to: [3.5, 2.9], dashed: true },
              { t: "segment", from: [4, 1.9], to: [4, 2.9], dashed: true },
              { t: "segment", from: [4.5, 1.9], to: [4.5, 2.9], dashed: true },
              { t: "segment", from: [5, 1.9], to: [5, 2.9], dashed: true },
              { t: "segment", from: [5.5, 1.9], to: [5.5, 2.9], dashed: true },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{6}{12}$",
                anchor: "start",
              },
            ],
            caption: "$9+6=15$ twelfths — more than one whole bar.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1\\frac{1}{4}$" },
              { id: "b", text: "$\\frac{4}{6}$" },
              { id: "c", text: "$\\frac{7}{8}$" },
              { id: "d", text: "$1\\frac{1}{2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add unlike fractions",
                statement:
                  "Common denominator 12: $\\frac{9}{12}+\\frac{6}{12}=\\frac{15}{12}=1\\frac{3}{12}=1\\frac{1}{4}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{15}{12}$ is one whole plus $\\frac{3}{12}=\\frac{1}{4}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $1\\frac{1}{4}$",
            commonErrors: [
              "Writing $\\frac{15}{12}$ instead of regrouping to a mixed number.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-review-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows $5\\frac{1}{4}-2\\frac{1}{2}$. What is the difference?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 15.549999999999997], y: [-0.9, 4.1] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [0.85, 0],
                  [0.85, 0.85],
                  [0, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1, 0],
                  [1.85, 0],
                  [1.85, 0.85],
                  [1, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2, 0],
                  [2.85, 0],
                  [2.85, 0.85],
                  [2, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [3.85, 0],
                  [3.85, 0.85],
                  [3, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [4, 0],
                  [4.85, 0],
                  [4.85, 0.85],
                  [4, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "region",
                points: [
                  [5.35, 0],
                  [6.25, 0],
                  [6.25, 0.85],
                  [5.35, 0.85],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5.35, 0],
                  [8.95, 0],
                  [8.95, 0.85],
                  [5.35, 0.85],
                ],
                fill: "none",
              },
              { t: "segment", from: [6.25, 0], to: [6.25, 0.85], dashed: true },
              {
                t: "segment",
                from: [7.1499999999999995, 0],
                to: [7.1499999999999995, 0.85],
                dashed: true,
              },
              { t: "segment", from: [8.05, 0], to: [8.05, 0.85], dashed: true },
              {
                t: "label",
                at: [9.299999999999999, 0.425],
                text: "$5\\frac{1}{4}$",
                anchor: "start",
              },
              {
                t: "polygon",
                points: [
                  [0, 1.7],
                  [0.85, 1.7],
                  [0.85, 2.55],
                  [0, 2.55],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1, 1.7],
                  [1.85, 1.7],
                  [1.85, 2.55],
                  [1, 2.55],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "region",
                points: [
                  [2.35, 1.7],
                  [4.15, 1.7],
                  [4.15, 2.55],
                  [2.35, 2.55],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2.35, 1.7],
                  [5.95, 1.7],
                  [5.95, 2.55],
                  [2.35, 2.55],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [4.15, 1.7],
                to: [4.15, 2.55],
                dashed: true,
              },
              {
                t: "label",
                at: [6.3, 2.125],
                text: "$2\\frac{1}{2}$",
                anchor: "start",
              },
            ],
            caption:
              "Borrow a whole so the top fraction is bigger than the bottom.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\frac{3}{4}$" },
              { id: "b", text: "$3\\frac{1}{4}$" },
              { id: "c", text: "$2\\frac{1}{4}$" },
              { id: "d", text: "$3\\frac{3}{4}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Subtract mixed numbers",
                statement:
                  "In fourths: $5\\frac{1}{4}-2\\frac{2}{4}$; borrow: $4\\frac{5}{4}-2\\frac{2}{4}=2\\frac{3}{4}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wholes $5-2-1=2$ after borrowing; fractions $\\frac{5}{4}-\\frac{2}{4}=\\frac{3}{4}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $2\\frac{3}{4}$",
            commonErrors: [
              "Forgetting to borrow before subtracting the fractions.",
            ],
          },
        },
      ],
    },
  ],
};

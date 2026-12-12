import type { Lesson } from "../../../types.ts";

export const lesson35: Lesson = {
  id: "m5-u3-lesson-3-5",
  code: "3-5",
  title: "Fraction Mult/Div Review",
  goal: "I CAN use all fraction multiplication and division skills.",
  standards: ["5.NF.B.4", "5.NF.B.7"],
  vocabulary: [
    { term: "Multiply", definition: "Numerators x numerators." },
    { term: "Divide", definition: "Multiply by reciprocal." },
    { term: "Fraction", definition: "Part of whole." },
    { term: "Mixed number", definition: "Whole + fraction." },
    { term: "Convert", definition: "Change form." },
    { term: "Simplify", definition: "Reduce." },
    { term: "Product", definition: "Multiplication answer." },
    { term: "Quotient", definition: "Division answer." },
  ],
  concepts: [
    {
      id: "m5-u3-fraction-mult-div-review",
      title: "Fraction mult/div review",
      skill: "Combine fraction multiplication and division.",
      lesson: {
        sections: [
          {
            heading: "All fraction ops",
            body: "**Multiply** fractions (num x num, denom x denom), **divide** by multiplying by **reciprocal**, work with **mixed numbers** by converting.",
            figure: {
              kind: "geometry",
              view: { x: [-2.4, 6.5], y: [-1.6, 5.2] },
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [3, 0],
                    [3, 2],
                    [0, 2],
                  ],
                  fill: "url(#g-blue)",
                  label: "\\times",
                  labelAt: [1.5, 1],
                },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [5, 0],
                    [5, 4],
                    [0, 4],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [1, 0], to: [1, 4], dashed: true },
                { t: "segment", from: [2, 0], to: [2, 4], dashed: true },
                { t: "segment", from: [3, 0], to: [3, 4], dashed: true },
                { t: "segment", from: [4, 0], to: [4, 4], dashed: true },
                { t: "segment", from: [0, 1], to: [5, 1], dashed: true },
                { t: "segment", from: [0, 2], to: [5, 2], dashed: true },
                { t: "segment", from: [0, 3], to: [5, 3], dashed: true },
                {
                  t: "label",
                  at: [2.5, -0.5],
                  text: "$\\frac{3}{5}$ of the width",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-0.9, 2],
                  text: "$\\frac{2}{4}$",
                  anchor: "middle",
                },
              ],
              caption:
                "Review: multiply numerators and denominators; divide by the reciprocal.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all fraction multiplication/division skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Fraction ops",
            statement: "Multiply + divide + mixed = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all fraction mult/div skills.",
          solution: "All skills = complete understanding.",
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
                  [1.5, 1.9],
                  [1.5, 2.9],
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
              { t: "segment", from: [1.5, 1.9], to: [1.5, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [4.5, 1.9], to: [4.5, 2.9], dashed: true },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{1}{4}$",
                anchor: "start",
              },
            ],
            caption:
              "All fraction multiplication and division skills together.",
          },
        },
      },
      questions: [
        {
          id: "m5-u3-fraction-mult-div-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fraction mult/div skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only multiply",
              },
              {
                id: "b",
                text: "multiply, divide, mixed numbers",
              },
              {
                id: "c",
                text: "only divide",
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
            finalAnswer: "multiply, divide, mixed numbers",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Multiply two fractions, divide two fractions, and multiply a mixed number by a fraction.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All frac ops", "All three operations."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All frac ops", "All three operations."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., '2/3 x 3/4 = 1/2; 1/2 ÷ 1/4 = 2; 1 1/2 x 2/3 = 1'**",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The reciprocal of $\\frac{3}{4}$ is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3/4",
              },
              {
                id: "b",
                text: "4/3",
              },
              {
                id: "c",
                text: "-3/4",
              },
              {
                id: "d",
                text: "1/4",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Flip numerator/denominator.",
              },
            ],
            steps: [
              {
                reasoning: "Flip numerator/denominator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/3",
            commonErrors: ["Wrong reciprocal."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Multiply" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Multiply by reciprocal.",
              },
              {
                id: "b",
                text: "Numerators x numerators.",
              },
              {
                id: "c",
                text: "Part of whole.",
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
                statement: '"Multiply" means Numerators x numerators.',
              },
            ],
            steps: [
              {
                reasoning: '"Multiply" means Numerators x numerators.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Multiply** = Numerators x numerators.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Divide" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Part of whole.",
              },
              {
                id: "b",
                text: "Whole + fraction.",
              },
              {
                id: "c",
                text: "Change form.",
              },
              {
                id: "d",
                text: "Multiply by reciprocal.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Divide" means Multiply by reciprocal.',
              },
            ],
            steps: [
              {
                reasoning: '"Divide" means Multiply by reciprocal.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Divide** = Multiply by reciprocal.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Whole + fraction.",
              },
              {
                id: "b",
                text: "Part of whole.",
              },
              {
                id: "c",
                text: "Change form.",
              },
              {
                id: "d",
                text: "Reduce.",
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
          id: "m5-u3-fraction-mult-div-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mixed number" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Change form.",
              },
              {
                id: "b",
                text: "Reduce.",
              },
              {
                id: "c",
                text: "Multiplication answer.",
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
          id: "m5-u3-fraction-mult-div-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Convert" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reduce.",
              },
              {
                id: "b",
                text: "Change form.",
              },
              {
                id: "c",
                text: "Multiplication answer.",
              },
              {
                id: "d",
                text: "Division answer.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Convert" means Change form.',
              },
            ],
            steps: [
              {
                reasoning: '"Convert" means Change form.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Convert** = Change form.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The grid shows $\\frac{1}{3}\\times\\frac{3}{5}$. What is the product in simplest form?",
          figure: {
            kind: "geometry",
            view: { x: [-2.4, 4.5], y: [-1.6, 6.2] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [1, 0],
                  [1, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
                label: "\\times",
                labelAt: [0.5, 1.5],
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [3, 0],
                  [3, 5],
                  [0, 5],
                ],
                fill: "none",
              },
              { t: "segment", from: [1, 0], to: [1, 5], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 5], dashed: true },
              { t: "segment", from: [0, 1], to: [3, 1], dashed: true },
              { t: "segment", from: [0, 2], to: [3, 2], dashed: true },
              { t: "segment", from: [0, 3], to: [3, 3], dashed: true },
              { t: "segment", from: [0, 4], to: [3, 4], dashed: true },
              {
                t: "label",
                at: [1.5, -0.5],
                text: "$\\frac{1}{3}$ of the width",
                anchor: "middle",
              },
              {
                t: "label",
                at: [-0.9, 2.5],
                text: "$\\frac{3}{5}$",
                anchor: "middle",
              },
            ],
            caption: "1 of 3 columns and 3 of 5 rows overlap.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{5}$" },
              { id: "b", text: "$\\frac{3}{8}$" },
              { id: "c", text: "$\\frac{1}{15}$" },
              { id: "d", text: "$\\frac{3}{5}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Multiply fractions",
                statement:
                  "$\\frac{1}{3}\\times\\frac{3}{5}=\\frac{3}{15}=\\frac{1}{5}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{3}{15}$ simplifies to $\\frac{1}{5}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{1}{5}$",
            commonErrors: [
              "Adding numerators and denominators instead of multiplying.",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-review-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bars show $\\frac{4}{5}$ split into tenths and $\\frac{1}{5}$ as two tenths. How many $\\frac{1}{5}$ pieces fit in $\\frac{4}{5}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 4.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [4.8, 0],
                  [4.8, 1],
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
              { t: "segment", from: [0.6, 0], to: [0.6, 1], dashed: true },
              { t: "segment", from: [1.2, 0], to: [1.2, 1], dashed: true },
              { t: "segment", from: [1.8, 0], to: [1.8, 1], dashed: true },
              { t: "segment", from: [2.4, 0], to: [2.4, 1], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              { t: "segment", from: [3.6, 0], to: [3.6, 1], dashed: true },
              { t: "segment", from: [4.2, 0], to: [4.2, 1], dashed: true },
              { t: "segment", from: [4.8, 0], to: [4.8, 1], dashed: true },
              { t: "segment", from: [5.4, 0], to: [5.4, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{4}{5}=\\frac{8}{10}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [1.2, 1.9],
                  [1.2, 2.9],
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
              { t: "segment", from: [0.6, 1.9], to: [0.6, 2.9], dashed: true },
              { t: "segment", from: [1.2, 1.9], to: [1.2, 2.9], dashed: true },
              { t: "segment", from: [1.8, 1.9], to: [1.8, 2.9], dashed: true },
              { t: "segment", from: [2.4, 1.9], to: [2.4, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [3.6, 1.9], to: [3.6, 2.9], dashed: true },
              { t: "segment", from: [4.2, 1.9], to: [4.2, 2.9], dashed: true },
              { t: "segment", from: [4.8, 1.9], to: [4.8, 2.9], dashed: true },
              { t: "segment", from: [5.4, 1.9], to: [5.4, 2.9], dashed: true },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{1}{5}=\\frac{2}{10}$",
                anchor: "start",
              },
            ],
            caption: "$\\frac{4}{5}\\div\\frac{1}{5}=4$ — four fifth-pieces.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "2" },
              { id: "c", text: "5" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Divide fractions",
                statement:
                  "$\\frac{4}{5}\\div\\frac{1}{5}=\\frac{4}{5}\\times5=4$.",
              },
            ],
            steps: [
              {
                reasoning: "Four pieces of $\\frac{1}{5}$ make $\\frac{4}{5}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 4",
            commonErrors: ["Counting tenths (8) instead of fifths (4)."],
          },
        },
      ],
    },
  ],
};

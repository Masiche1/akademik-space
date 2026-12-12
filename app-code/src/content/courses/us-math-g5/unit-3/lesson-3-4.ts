import type { Lesson } from "../../../types.ts";

export const lesson34: Lesson = {
  id: "m5-u3-lesson-3-4",
  code: "3-4",
  title: "Fraction Mult/Div Practice",
  goal: "I CAN practice multiplying and dividing fractions.",
  standards: ["5.NF.B.4", "5.NF.B.7"],
  vocabulary: [
    { term: "Multiply", definition: "Numerators x numerators." },
    { term: "Divide", definition: "Multiply by reciprocal." },
    { term: "Fraction", definition: "Part of whole." },
    { term: "Mixed number", definition: "Whole + fraction." },
    { term: "Product", definition: "Answer." },
    { term: "Quotient", definition: "Division answer." },
    { term: "Simplify", definition: "Reduce." },
    { term: "Convert", definition: "Change form." },
  ],
  concepts: [
    {
      id: "m5-u3-fraction-mult-div-practice",
      title: "Fraction Mult/Div Practice",
      skill: "Multiply and divide fractions with practice problems.",
      lesson: {
        sections: [
          {
            heading: "Multiply",
            body: "Num x num, denom x denom.",
            figure: {
              kind: "geometry",
              view: { x: [-2.4, 5.5], y: [-1.6, 6.2] },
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
                    [4, 0],
                    [4, 5],
                    [0, 5],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [1, 0], to: [1, 5], dashed: true },
                { t: "segment", from: [2, 0], to: [2, 5], dashed: true },
                { t: "segment", from: [3, 0], to: [3, 5], dashed: true },
                { t: "segment", from: [0, 1], to: [4, 1], dashed: true },
                { t: "segment", from: [0, 2], to: [4, 2], dashed: true },
                { t: "segment", from: [0, 3], to: [4, 3], dashed: true },
                { t: "segment", from: [0, 4], to: [4, 4], dashed: true },
                {
                  t: "label",
                  at: [2, -0.5],
                  text: "$\\frac{3}{4}$ of the width",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-0.9, 2.5],
                  text: "$\\frac{2}{5}$",
                  anchor: "middle",
                },
              ],
              caption:
                "Practice both operations: multiply parts, divide by the reciprocal.",
            },
          },
          {
            heading: "Divide",
            body: "Multiply by reciprocal.",
          },
          {
            heading: "Mixed",
            body: "Convert to improper first.",
          },
        ],
        keyFormulas: [
          { name: "Multiply", statement: "a/b x c/d = ac/bd" },
          { name: "Divide", statement: "a/b ÷ c/d = a/b x d/c" },
        ],
        workedExample: {
          problem: "Calculate 3/4 x 2/5 and 5/6 ÷ 1/3.",
          solution:
            "3/4 x 2/5 = 6/20 = 3/10; 5/6 ÷ 1/3 = 5/6 x 3 = 15/6 = 5/2 = 2 1/2.",
          figure: {
            kind: "geometry",
            view: { x: [-2.4, 5.5], y: [-1.6, 6.2] },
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
                  [4, 0],
                  [4, 5],
                  [0, 5],
                ],
                fill: "none",
              },
              { t: "segment", from: [1, 0], to: [1, 5], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 5], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 5], dashed: true },
              { t: "segment", from: [0, 1], to: [4, 1], dashed: true },
              { t: "segment", from: [0, 2], to: [4, 2], dashed: true },
              { t: "segment", from: [0, 3], to: [4, 3], dashed: true },
              { t: "segment", from: [0, 4], to: [4, 4], dashed: true },
              {
                t: "label",
                at: [2, -0.5],
                text: "$\\frac{3}{4}$ of the width",
                anchor: "middle",
              },
              {
                t: "label",
                at: [-0.9, 2.5],
                text: "$\\frac{2}{5}$",
                anchor: "middle",
              },
            ],
            caption:
              "$\\frac{3}{4}\\times\\frac{2}{5}=\\frac{6}{20}=\\frac{3}{10}$; $\\frac{5}{6}\\div\\frac{1}{3}=\\frac{5}{6}\\times3=\\frac{5}{2}=2\\frac{1}{2}$.",
          },
        },
      },
      questions: [
        {
          id: "m5-u3-fraction-mult-div-practice-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 3/4 x 2/5?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3/10",
              },
              {
                id: "b",
                text: "6/20",
              },
              {
                id: "c",
                text: "5/9",
              },
              {
                id: "d",
                text: "6/9",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3/4 x 2/5 = 6/20 = 3/10.",
              },
            ],
            steps: [
              {
                reasoning: "3/4 x 2/5 = 6/20 = 3/10.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3/10",
            commonErrors: ["Not simplified."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is 5/6 ÷ 1/3?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "5/2",
              },
              {
                id: "b",
                text: "5/18",
              },
              {
                id: "c",
                text: "1/3",
              },
              {
                id: "d",
                text: "15/6",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "5/6 x 3 = 15/6 = 5/2.",
              },
            ],
            steps: [
              {
                reasoning: "5/6 x 3 = 15/6 = 5/2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5/2",
            commonErrors: ["Wrong quotient."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Multiply 2/3 x 3/4 and divide 7/8 ÷ 1/4. Simplify.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Frac ops",
                statement: "1/2 and 7/2.",
              },
            ],
            steps: [
              {
                reasoning: "Multiplies and divides.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**2/3 x 3/4 = 6/12 = 1/2; 7/8 ÷ 1/4 = 7/8 x 4 = 28/8 = 7/2 = 3 1/2**",
            commonErrors: ["Wrong answers.", "Not simplified."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To divide fractions, multiply by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the same fraction",
              },
              {
                id: "b",
                text: "the reciprocal",
              },
              {
                id: "c",
                text: "1",
              },
              {
                id: "d",
                text: "the numerator",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Multiply by reciprocal.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by reciprocal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the reciprocal",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate 2 1/2 x 3/4 and 4 1/3 ÷ 2/3. Convert to improper fractions first.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Frac ops",
                statement: "15/8 and 13/2.",
              },
            ],
            steps: [
              {
                reasoning: "Converts correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculates correctly.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**2 1/2 = 5/2; 5/2 x 3/4 = 15/8 = 1 7/8; 4 1/3 = 13/3; 13/3 ÷ 2/3 = 13/3 x 3/2 = 39/6 = 13/2 = 6 1/2**",
            commonErrors: ["Wrong answers.", "No conversion."],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-q6",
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
          id: "m5-u3-fraction-mult-div-practice-q7",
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
                text: "Answer.",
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
          id: "m5-u3-fraction-mult-div-practice-q8",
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
                text: "Answer.",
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
          id: "m5-u3-fraction-mult-div-practice-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The grid shows $\\frac{2}{3}\\times\\frac{3}{4}$. What is the product in simplest form?",
          figure: {
            kind: "geometry",
            view: { x: [-2.4, 4.5], y: [-1.6, 5.2] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
                label: "\\times",
                labelAt: [1, 1.5],
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [3, 0],
                  [3, 4],
                  [0, 4],
                ],
                fill: "none",
              },
              { t: "segment", from: [1, 0], to: [1, 4], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 4], dashed: true },
              { t: "segment", from: [0, 1], to: [3, 1], dashed: true },
              { t: "segment", from: [0, 2], to: [3, 2], dashed: true },
              { t: "segment", from: [0, 3], to: [3, 3], dashed: true },
              {
                t: "label",
                at: [1.5, -0.5],
                text: "$\\frac{2}{3}$ of the width",
                anchor: "middle",
              },
              {
                t: "label",
                at: [-0.9, 2],
                text: "$\\frac{3}{4}$",
                anchor: "middle",
              },
            ],
            caption: "2 of 3 columns and 3 of 4 rows overlap.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{2}$" },
              { id: "b", text: "$\\frac{6}{12}$" },
              { id: "c", text: "$\\frac{2}{7}$" },
              { id: "d", text: "$\\frac{3}{8}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Multiply and simplify",
                statement:
                  "$\\frac{2}{3}\\times\\frac{3}{4}=\\frac{6}{12}=\\frac{1}{2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{6}{12}$ reduces to $\\frac{1}{2}$ — simplest form.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{1}{2}$",
            commonErrors: [
              "Stopping at $\\frac{6}{12}$ when simplest form is asked.",
            ],
          },
        },
        {
          id: "m5-u3-fraction-mult-div-practice-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bars show $\\frac{3}{4}$ split into eighths and one $\\frac{1}{8}$ bar. What is $\\frac{3}{4}\\div\\frac{1}{8}$?",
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
              { t: "segment", from: [0.75, 0], to: [0.75, 1], dashed: true },
              { t: "segment", from: [1.5, 0], to: [1.5, 1], dashed: true },
              { t: "segment", from: [2.25, 0], to: [2.25, 1], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              { t: "segment", from: [3.75, 0], to: [3.75, 1], dashed: true },
              { t: "segment", from: [4.5, 0], to: [4.5, 1], dashed: true },
              { t: "segment", from: [5.25, 0], to: [5.25, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{3}{4}=\\frac{6}{8}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [0.75, 1.9],
                  [0.75, 2.9],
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
              {
                t: "segment",
                from: [0.75, 1.9],
                to: [0.75, 2.9],
                dashed: true,
              },
              { t: "segment", from: [1.5, 1.9], to: [1.5, 2.9], dashed: true },
              {
                t: "segment",
                from: [2.25, 1.9],
                to: [2.25, 2.9],
                dashed: true,
              },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              {
                t: "segment",
                from: [3.75, 1.9],
                to: [3.75, 2.9],
                dashed: true,
              },
              { t: "segment", from: [4.5, 1.9], to: [4.5, 2.9], dashed: true },
              {
                t: "segment",
                from: [5.25, 1.9],
                to: [5.25, 2.9],
                dashed: true,
              },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{1}{8}$",
                anchor: "start",
              },
            ],
            caption:
              "Dividing by $\\frac{1}{8}$ means counting how many eighths fit.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "8" },
              { id: "c", text: "3" },
              { id: "d", text: "12" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Divide by unit fraction",
                statement:
                  "$\\frac{3}{4}\\div\\frac{1}{8}=\\frac{3}{4}\\times8=6$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Six eighths in $\\frac{3}{4}$, so 6 pieces of $\\frac{1}{8}$ fit.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 6",
            commonErrors: [
              "Multiplying $\\frac{3}{4}\\times\\frac{1}{8}$ instead of by the reciprocal.",
            ],
          },
        },
      ],
    },
  ],
};

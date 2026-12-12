import type { Lesson } from "../../../types.ts";

export const lesson83: Lesson = {
  id: "m5-u8-lesson-8-3",
  code: "8-3",
  title: "Review: Fractions and Decimals",
  goal: "I CAN use all fraction and decimal skills.",
  standards: ["5.NF.A.1", "5.NF.B.4", "5.NF.B.7", "5.NBT.B.7"],
  vocabulary: [
    { term: "Fraction", definition: "Part of whole." },
    { term: "Decimal", definition: "Base-ten fraction." },
    { term: "Add", definition: "Combine." },
    { term: "Subtract", definition: "Take away." },
    { term: "Multiply", definition: "Repeated addition." },
    { term: "Divide", definition: "Split." },
    { term: "Mixed number", definition: "Whole + fraction." },
    { term: "Simplify", definition: "Reduce." },
  ],
  concepts: [
    {
      id: "m5-u8-review-fractions-decimals",
      title: "Fractions and decimals review",
      skill: "Combine all fraction and decimal operations.",
      lesson: {
        sections: [
          {
            heading: "All fraction/decimal skills",
            body: "Add/subtract/multiply/divide **fractions** (including **mixed numbers**) and **decimals**.",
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
                {
                  t: "segment",
                  from: [0.5, 1.9],
                  to: [0.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [1, 1.9], to: [1, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [1.5, 1.9],
                  to: [1.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [2, 1.9], to: [2, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [2.5, 1.9],
                  to: [2.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [3.5, 1.9],
                  to: [3.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [4, 1.9], to: [4, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [4.5, 1.9],
                  to: [4.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [5, 1.9], to: [5, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [5.5, 1.9],
                  to: [5.5, 2.9],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [6.4, 2.4],
                  text: "$\\frac{1}{2}=\\frac{6}{12}$",
                  anchor: "start",
                },
              ],
              caption: "Fractions and decimals review — every skill together.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all fraction and decimal skills together.",
          },
        ],
        keyFormulas: [
          {
            name: "Fractions/decimals",
            statement: "All operations = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all fraction and decimal skills.",
          solution: "All skills = complete understanding.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Mixed operations",
                columns: ["Problem", "Answer"],
                rows: [
                  ["$\\frac{1}{2}+\\frac{1}{4}$", "$\\frac{3}{4}$"],
                  ["$\\frac{2}{3}\\times\\frac{3}{4}$", "$\\frac{1}{2}$"],
                  ["$0.5+0.25$", "$0.75$"],
                  ["$2.4\\times5$", "$12$"],
                ],
              },
            ],
            caption:
              "Fractions and decimals are two names for parts of a whole.",
          },
        },
      },
      questions: [
        {
          id: "m5-u8-review-fractions-decimals-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fraction/decimal skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only fractions",
              },
              {
                id: "b",
                text: "all operations on fractions and decimals",
              },
              {
                id: "c",
                text: "only decimals",
              },
              {
                id: "d",
                text: "only adding",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All operations.",
              },
            ],
            steps: [
              {
                reasoning: "All operations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "all operations on fractions and decimals",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Add two fractions, multiply two fractions, divide two fractions, and add two decimals.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All frac/dec", "All operations."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All frac/dec", "All operations."]],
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
            commonErrors: [
              "**e.g., '2/3+1/4=11/12; 2/3x3/4=1/2; 1/2÷1/4=2; 3.4+2.7=6.1'**",
            ],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Fractions and decimals are connected because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "they're different",
              },
              {
                id: "b",
                text: "decimals are base-ten fractions",
              },
              {
                id: "c",
                text: "decimals are bigger",
              },
              {
                id: "d",
                text: "fractions are decimals",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Decimals are base-ten fractions.",
              },
            ],
            steps: [
              {
                reasoning: "Decimals are base-ten fractions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "decimals are base-ten fractions",
            commonErrors: ["Thinks they're unrelated."],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Base-ten fraction.",
              },
              {
                id: "b",
                text: "Part of whole.",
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
          id: "m5-u8-review-fractions-decimals-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Decimal" mean?',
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
                text: "Repeated addition.",
              },
              {
                id: "d",
                text: "Base-ten fraction.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Decimal" means Base-ten fraction.',
              },
            ],
            steps: [
              {
                reasoning: '"Decimal" means Base-ten fraction.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Decimal** = Base-ten fraction.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-q6",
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
                text: "Repeated addition.",
              },
              {
                id: "d",
                text: "Split.",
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
          id: "m5-u8-review-fractions-decimals-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Subtract" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Repeated addition.",
              },
              {
                id: "b",
                text: "Split.",
              },
              {
                id: "c",
                text: "Whole + fraction.",
              },
              {
                id: "d",
                text: "Take away.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Subtract" means Take away.',
              },
            ],
            steps: [
              {
                reasoning: '"Subtract" means Take away.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Subtract** = Take away.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Multiply" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Split.",
              },
              {
                id: "b",
                text: "Repeated addition.",
              },
              {
                id: "c",
                text: "Whole + fraction.",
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
                statement: '"Multiply" means Repeated addition.',
              },
            ],
            steps: [
              {
                reasoning: '"Multiply" means Repeated addition.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Multiply** = Repeated addition.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bars show $\\frac{2}{3}$ and $\\frac{1}{6}$ rewritten as sixths. What is $\\frac{2}{3}+\\frac{1}{6}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 4.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 1],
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
              { t: "segment", from: [1, 0], to: [1, 1], dashed: true },
              { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
              { t: "segment", from: [5, 0], to: [5, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{2}{3}=\\frac{4}{6}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [1, 1.9],
                  [1, 2.9],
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
              { t: "segment", from: [1, 1.9], to: [1, 2.9], dashed: true },
              { t: "segment", from: [2, 1.9], to: [2, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [4, 1.9], to: [4, 2.9], dashed: true },
              { t: "segment", from: [5, 1.9], to: [5, 2.9], dashed: true },
              {
                t: "label",
                at: [6.4, 2.4],
                text: "$\\frac{1}{6}$",
                anchor: "start",
              },
            ],
            caption: "$4+1=5$ sixths.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{5}{6}$" },
              { id: "b", text: "$\\frac{3}{9}$" },
              { id: "c", text: "$\\frac{1}{2}$" },
              { id: "d", text: "$\\frac{7}{6}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add fractions",
                statement:
                  "Common denominator 6: $\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$.",
              },
            ],
            steps: [{ reasoning: "$\\frac{5}{6}$.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** $\\frac{5}{6}$",
            commonErrors: [
              "Adding numerators and denominators: $\\frac{2+1}{3+6}$.",
            ],
          },
        },
        {
          id: "m5-u8-review-fractions-decimals-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows decimal addition by aligning points. What is $7.89+4.56$?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Add decimals",
                columns: ["Number", "Tenths", "Hundredths"],
                rows: [
                  ["7.89", "8", "9"],
                  ["+4.56", "5", "6"],
                  ["?", "?", "?"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Sum", answer: 12.45 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Add decimals",
                statement:
                  "$7.89+4.56=12.45$ — $9+6=15$ carry 1, $8+5+1=14$ carry 1, $7+4+1=12$.",
              },
            ],
            steps: [
              { reasoning: "$7.89+4.56=12.45$.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "12.45",
            commonErrors: [
              "Forgetting carries or misplacing the decimal point.",
            ],
          },
        },
      ],
    },
  ],
};

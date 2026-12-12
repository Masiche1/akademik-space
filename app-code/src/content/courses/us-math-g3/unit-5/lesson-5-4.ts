import type { Lesson } from "../../../types.ts";

export const lesson54: Lesson = {
  id: "m3-u5-lesson-5-4",
  code: "5-4",
  title: "Equivalent Fractions",
  goal: "I CAN find fractions that name the same amount.",
  standards: ["3.NF.A.3"],
  vocabulary: [
    { term: "Equivalent", definition: "Same amount, different form." },
    { term: "Numerator", definition: "Top number." },
    { term: "Denominator", definition: "Bottom number." },
    { term: "Multiply", definition: "Both by same number." },
    { term: "Divide", definition: "Both by same number." },
    { term: "Simplify", definition: "Make smaller." },
    { term: "Compare", definition: "See which is more." },
    { term: "Visual", definition: "Picture of fraction." },
  ],
  concepts: [
    {
      id: "m3-u5-equivalent-fractions",
      title: "Equivalent fractions",
      skill: "Find fractions that name the same amount.",
      lesson: {
        sections: [
          {
            heading: "Same amount",
            body: "**Equivalent fractions** name the same amount: $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$. You can **multiply** or **divide** both numerator and denominator by the same number.",
            figure: {
              kind: "geometry",
              view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 1],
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
                { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
                { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
                {
                  t: "label",
                  at: [6.4, 0.5],
                  text: "$\\frac{1}{3}$",
                  anchor: "start",
                },
                {
                  t: "region",
                  points: [
                    [0, 1.9],
                    [2, 1.9],
                    [2, 2.9],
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
                  text: "$\\frac{2}{6}$",
                  anchor: "start",
                },
                {
                  t: "region",
                  points: [
                    [0, 3.8],
                    [2, 3.8],
                    [2, 4.8],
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
                {
                  t: "segment",
                  from: [0.6666666666666666, 3.8],
                  to: [0.6666666666666666, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [1.3333333333333333, 3.8],
                  to: [1.3333333333333333, 4.8],
                  dashed: true,
                },
                { t: "segment", from: [2, 3.8], to: [2, 4.8], dashed: true },
                {
                  t: "segment",
                  from: [2.6666666666666665, 3.8],
                  to: [2.6666666666666665, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [3.3333333333333335, 3.8],
                  to: [3.3333333333333335, 4.8],
                  dashed: true,
                },
                { t: "segment", from: [4, 3.8], to: [4, 4.8], dashed: true },
                {
                  t: "segment",
                  from: [4.666666666666667, 3.8],
                  to: [4.666666666666667, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [5.333333333333333, 3.8],
                  to: [5.333333333333333, 4.8],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [6.4, 4.3],
                  text: "$\\frac{3}{9}$",
                  anchor: "start",
                },
              ],
              caption: "All three bars show the same shaded amount.",
            },
          },
          {
            heading: "Simplify",
            body: "To **simplify**, divide both numbers by a common factor: $\\frac{4}{8} = \\frac{1}{2}$ (divide by 4).",
          },
        ],
        keyFormulas: [
          { name: "Equivalent", statement: "a/b = (a x c)/(b x c)." },
          { name: "Simplify", statement: "Divide both by common factor." },
        ],
        workedExample: {
          problem: "Find a fraction equivalent to $\\frac{1}{3}$.",
          solution:
            "$\\frac{1}{3} = \\frac{2}{6} = \\frac{3}{9}$ (multiply both by 2 or 3).",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, 1],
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
              { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{1}{3}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [2, 1.9],
                  [2, 2.9],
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
                text: "$\\frac{2}{6}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 3.8],
                  [2, 3.8],
                  [2, 4.8],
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
              {
                t: "segment",
                from: [0.6666666666666666, 3.8],
                to: [0.6666666666666666, 4.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.3333333333333333, 3.8],
                to: [1.3333333333333333, 4.8],
                dashed: true,
              },
              { t: "segment", from: [2, 3.8], to: [2, 4.8], dashed: true },
              {
                t: "segment",
                from: [2.6666666666666665, 3.8],
                to: [2.6666666666666665, 4.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.3333333333333335, 3.8],
                to: [3.3333333333333335, 4.8],
                dashed: true,
              },
              { t: "segment", from: [4, 3.8], to: [4, 4.8], dashed: true },
              {
                t: "segment",
                from: [4.666666666666667, 3.8],
                to: [4.666666666666667, 4.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [5.333333333333333, 3.8],
                to: [5.333333333333333, 4.8],
                dashed: true,
              },
              {
                t: "label",
                at: [6.4, 4.3],
                text: "$\\frac{3}{9}$",
                anchor: "start",
              },
            ],
            caption:
              "$\\frac{1}{3} = \\frac{2}{6} = \\frac{3}{9}$ — multiply top and bottom by the same number.",
          },
        },
      },
      questions: [
        {
          id: "m3-u5-equivalent-fractions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is equivalent to $\\frac{1}{2}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1/3",
              },
              {
                id: "b",
                text: "2/4",
              },
              {
                id: "c",
                text: "2/3",
              },
              {
                id: "d",
                text: "3/4",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1/2 = 2/4.",
              },
            ],
            steps: [
              {
                reasoning: "1/2 = 2/4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/4",
            commonErrors: ["Wrong equivalent."],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{4}{8}$ simplifies to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2/4",
              },
              {
                id: "b",
                text: "1/2",
              },
              {
                id: "c",
                text: "3/6",
              },
              {
                id: "d",
                text: "4/8",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "4/8 = 1/2 (divide by 4).",
              },
            ],
            steps: [
              {
                reasoning: "4/8 = 1/2 (divide by 4).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1/2",
            commonErrors: ["Not fully simplified."],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which fraction is equivalent to $\\frac{2}{3}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4/6",
              },
              {
                id: "b",
                text: "3/4",
              },
              {
                id: "c",
                text: "2/4",
              },
              {
                id: "d",
                text: "6/2",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "2/3 = 4/6 (multiply by 2).",
              },
            ],
            steps: [
              {
                reasoning: "2/3 = 4/6 (multiply by 2).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/6",
            commonErrors: ["Wrong equivalent."],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{6}{9}$ simplifies to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2/3",
              },
              {
                id: "b",
                text: "3/2",
              },
              {
                id: "c",
                text: "6/3",
              },
              {
                id: "d",
                text: "9/6",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "6/9 = 2/3 (divide by 3).",
              },
            ],
            steps: [
              {
                reasoning: "6/9 = 2/3 (divide by 3).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/3",
            commonErrors: ["Wrong simplified."],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find two fractions equivalent to $\\frac{1}{4}$. Explain how you found them.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equivalent",
                statement: "1/4 = 2/8 = 3/12.",
              },
            ],
            steps: [
              {
                reasoning: "Finds two equivalents.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Explains method.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**2/8 and 3/12; multiply both by 2 and 3**",
            commonErrors: ["Wrong equivalents.", "No explanation."],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Equivalent" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Top number.",
              },
              {
                id: "b",
                text: "Same amount, different form.",
              },
              {
                id: "c",
                text: "Bottom number.",
              },
              {
                id: "d",
                text: "Both by same number.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Equivalent" means Same amount, different form.',
              },
            ],
            steps: [
              {
                reasoning: '"Equivalent" means Same amount, different form.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Equivalent** = Same amount, different form.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Numerator" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bottom number.",
              },
              {
                id: "b",
                text: "Both by same number.",
              },
              {
                id: "c",
                text: "Make smaller.",
              },
              {
                id: "d",
                text: "Top number.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Numerator" means Top number.',
              },
            ],
            steps: [
              {
                reasoning: '"Numerator" means Top number.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Numerator** = Top number.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Denominator" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Both by same number.",
              },
              {
                id: "b",
                text: "Bottom number.",
              },
              {
                id: "c",
                text: "Make smaller.",
              },
              {
                id: "d",
                text: "See which is more.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Denominator" means Bottom number.',
              },
            ],
            steps: [
              {
                reasoning: '"Denominator" means Bottom number.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Denominator** = Bottom number.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-qf1",
          difficulty: "core",
          totalMarks: 1,
          stem: "The two bars show the same shaded amount. Which statement is true?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 4.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [3, 0],
                  [3, 1],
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
                text: "A: $\\frac{2}{4}$",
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
                text: "B: $\\frac{4}{8}$",
                anchor: "start",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are equivalent fractions" },
              { id: "b", text: "A is greater than B" },
              { id: "c", text: "B is greater than A" },
              { id: "d", text: "They cannot be compared" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalent fractions",
                statement:
                  "Fractions that name the same amount are equivalent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both bars shade half the whole: $\\frac{2}{4} = \\frac{4}{8} = \\frac{1}{2}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** They are equivalent fractions",
            commonErrors: [
              "Comparing denominators instead of the shaded amounts.",
            ],
          },
        },
        {
          id: "m3-u5-equivalent-fractions-qf2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The bar shows $\\frac{3}{5}$ shaded. Which fraction with denominator 10 is equivalent?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 2.7] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [3.6, 0],
                  [3.6, 1],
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
              { t: "segment", from: [1.2, 0], to: [1.2, 1], dashed: true },
              { t: "segment", from: [2.4, 0], to: [2.4, 1], dashed: true },
              { t: "segment", from: [3.6, 0], to: [3.6, 1], dashed: true },
              { t: "segment", from: [4.8, 0], to: [4.8, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{3}{5}$",
                anchor: "start",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{5}{10}$" },
              { id: "b", text: "$\\frac{6}{10}$" },
              { id: "c", text: "$\\frac{7}{10}$" },
              { id: "d", text: "$\\frac{8}{10}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equivalent fractions",
                statement:
                  "Multiply numerator and denominator by the same number: $\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{3}{5} = \\frac{6}{10}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{6}{10}$",
            commonErrors: ["Adding 2 to both numbers instead of multiplying."],
          },
        },
      ],
    },
  ],
};

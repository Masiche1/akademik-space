import type { Lesson } from "../../../types.ts";

export const lesson51: Lesson = {
  id: "m4-u5-lesson-5-1",
  code: "5-1",
  title: "Equivalent Fractions",
  goal: "I CAN find and use equivalent fractions.",
  standards: ["4.NF.A.1"],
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
      id: "m4-u5-equivalent-fractions",
      title: "Equivalent fractions",
      skill: "Find fractions that name the same amount.",
      lesson: {
        sections: [
          {
            heading: "Same amount",
            body: "**Equivalent fractions** name the same amount: $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$. Multiply or divide both numerator and denominator by the same number.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-3.5, 1.8] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [2, 0],
                    [2, 1],
                    [0, 1],
                  ],
                },
                { t: "segment", from: [1, 0], to: [1, 1] },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [-0.5, 0.5], text: "$\\frac{1}{2}$" },
                {
                  t: "polygon",
                  points: [
                    [0, -1.5],
                    [4, -1.5],
                    [4, -0.5],
                    [0, -0.5],
                  ],
                },
                { t: "segment", from: [1, -1.5], to: [1, -0.5] },
                { t: "segment", from: [2, -1.5], to: [2, -0.5] },
                { t: "segment", from: [3, -1.5], to: [3, -0.5] },
                {
                  t: "polygon",
                  points: [
                    [0, -1.5],
                    [2, -1.5],
                    [2, -0.5],
                    [0, -0.5],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [-0.5, -1], text: "$\\frac{2}{4}$" },
                {
                  t: "polygon",
                  points: [
                    [0, -3],
                    [6, -3],
                    [6, -2],
                    [0, -2],
                  ],
                },
                ...[1, 2, 3, 4, 5].map((i) => ({
                  t: "segment" as const,
                  from: [i, -3] as [number, number],
                  to: [i, -2] as [number, number],
                })),
                {
                  t: "polygon",
                  points: [
                    [0, -3],
                    [3, -3],
                    [3, -2],
                    [0, -2],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [-0.5, -2.5], text: "$\\frac{3}{6}$" },
              ],
              caption:
                "The shaded amount is the same in all three bars: $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$.",
            },
          },
          {
            heading: "Simplify",
            body: "To **simplify**, divide both numbers by a common factor: $\\frac{6}{9} = \\frac{2}{3}$ (divide by 3).",
          },
        ],
        keyFormulas: [
          { name: "Equivalent", statement: "a/b = (a x c)/(b x c)." },
          { name: "Simplify", statement: "Divide both by common factor." },
        ],
        workedExample: {
          problem: "Find a fraction equivalent to $\\frac{2}{5}$.",
          solution:
            "$\\frac{2}{5} = \\frac{4}{10} = \\frac{6}{15}$ (multiply by 2 or 3).",
          figure: {
            kind: "geometry",
            view: { x: [-1, 11], y: [-2, 2] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 1],
                  [0, 1],
                ],
              },
              ...[1, 2, 3, 4].map((i) => ({
                t: "segment" as const,
                from: [i, 0] as [number, number],
                to: [i, 1] as [number, number],
              })),
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [-0.5, 0.5], text: "$\\frac{2}{5}$" },
              {
                t: "polygon",
                points: [
                  [0, -1],
                  [10, -1],
                  [10, 0],
                  [0, 0],
                ],
              },
              ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ({
                t: "segment" as const,
                from: [i, -1] as [number, number],
                to: [i, 0] as [number, number],
              })),
              {
                t: "polygon",
                points: [
                  [0, -1],
                  [4, -1],
                  [4, 0],
                  [0, 0],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [-0.5, -0.5], text: "$\\frac{4}{10}$" },
            ],
            caption:
              "Doubling both parts: $\\frac{2}{5} = \\frac{4}{10}$ — same shaded amount.",
          },
        },
      },
      questions: [
        {
          id: "m4-u5-equivalent-fractions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is equivalent to $\\frac{1}{3}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2/6",
              },
              {
                id: "b",
                text: "2/4",
              },
              {
                id: "c",
                text: "3/2",
              },
              {
                id: "d",
                text: "1/4",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1/3 = 2/6.",
              },
            ],
            steps: [
              {
                reasoning: "1/3 = 2/6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/6",
            commonErrors: ["Wrong equivalent."],
          },
        },
        {
          id: "m4-u5-equivalent-fractions-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "$\\frac{8}{12}$ simplifies to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4/6",
              },
              {
                id: "b",
                text: "2/3",
              },
              {
                id: "c",
                text: "8/6",
              },
              {
                id: "d",
                text: "12/8",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8/12 = 2/3 (divide by 4).",
              },
            ],
            steps: [
              {
                reasoning: "8/12 = 2/3 (divide by 4).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/3",
            commonErrors: ["Not fully simplified."],
          },
        },
        {
          id: "m4-u5-equivalent-fractions-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find two fractions equivalent to $\\frac{3}{4}$. Explain how you found them.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equivalent",
                statement: "3/4 = 6/8 = 9/12.",
              },
            ],
            steps: [
              {
                reasoning: "Finds two equivalents.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains method.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**6/8 and 9/12; multiply both by 2 and 3**",
            commonErrors: ["Wrong equivalents.", "No explanation."],
          },
        },
        {
          id: "m4-u5-equivalent-fractions-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is NOT equivalent to $\\frac{1}{2}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2/4",
              },
              {
                id: "b",
                text: "3/6",
              },
              {
                id: "c",
                text: "4/8",
              },
              {
                id: "d",
                text: "3/5",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "3/5 is not equivalent to 1/2.",
              },
            ],
            steps: [
              {
                reasoning: "3/5 is not equivalent to 1/2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3/5",
            commonErrors: ["Thinks all are equivalent."],
          },
        },
        {
          id: "m4-u5-equivalent-fractions-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare $\\frac{3}{4}$ and $\\frac{6}{8}$. Are they equivalent? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equivalent",
                statement: "3/4 = 6/8 = equivalent.",
              },
            ],
            steps: [
              {
                reasoning: "Compares fractions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains equivalence.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**3/4 = 6/8; they are equivalent (6/8 simplifies to 3/4)**",
            commonErrors: ["Wrong comparison.", "No explanation."],
          },
        },
        {
          id: "m4-u5-equivalent-fractions-q6",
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
          id: "m4-u5-equivalent-fractions-q7",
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
          id: "m4-u5-equivalent-fractions-q8",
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
          id: "m4-u5-equivalent-fractions-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows two fraction bars that name the same amount. What fraction is written under the second bar?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 9], y: [-2.5, 2] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 1],
                  [0, 1],
                ],
              },
              ...[1, 2, 3].map((i) => ({
                t: "segment" as const,
                from: [i, 0] as [number, number],
                to: [i, 1] as [number, number],
              })),
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2, 0],
                  [2, 1],
                  [0, 1],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [-0.5, 0.5], text: "$\\frac{1}{4}$" },
              {
                t: "polygon",
                points: [
                  [0, -1.5],
                  [8, -1.5],
                  [8, -0.5],
                  [0, -0.5],
                ],
              },
              ...[1, 2, 3, 4, 5, 6, 7].map((i) => ({
                t: "segment" as const,
                from: [i, -1.5] as [number, number],
                to: [i, -0.5] as [number, number],
              })),
              {
                t: "polygon",
                points: [
                  [0, -1.5],
                  [2, -1.5],
                  [2, -0.5],
                  [0, -0.5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [-0.5, -1], text: "$\\frac{?}{8}$" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{8}$" },
              { id: "b", text: "$\\frac{2}{8}$" },
              { id: "c", text: "$\\frac{4}{8}$" },
              { id: "d", text: "$\\frac{8}{2}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Equivalent fractions",
                statement:
                  "Equivalent fractions shade the same amount; multiply numerator and denominator by the same number.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The second bar has $8$ equal parts with $2$ shaded, so it shows $\\frac{2}{8}$, which equals $\\frac{1}{4}$ (divide both by $2$).",
                working: "2/8 = 1/4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2}{8}$",
            commonErrors: [
              "Counting the unshaded parts ($6$) instead of the shaded ones.",
            ],
          },
        },
      ],
    },
  ],
};

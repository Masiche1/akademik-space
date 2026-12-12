import type { Lesson } from "../../../types.ts";

export const lesson24: Lesson = {
  id: "m5-u2-lesson-2-4",
  code: "2-4",
  title: "Equivalent Fractions",
  goal: "I CAN find and use equivalent fractions.",
  standards: ["5.NF.A.1"],
  vocabulary: [
    { term: "Equivalent", definition: "Same amount." },
    { term: "Numerator", definition: "Top." },
    { term: "Denominator", definition: "Bottom." },
    { term: "Multiply", definition: "Top and bottom x same." },
    { term: "Divide", definition: "Top and bottom ÷ same." },
    { term: "Simplest", definition: "Reduced form." },
    { term: "Fraction", definition: "Part of whole." },
    { term: "Compare", definition: "More or less." },
  ],
  concepts: [
    {
      id: "m5-u2-fraction-equivalents",
      title: "Equivalent fractions",
      skill: "Find and use equivalent fractions to compare and simplify.",
      lesson: {
        sections: [
          {
            heading: "Same amount",
            body: "**Equivalent fractions** look different but are the **same amount**: $\\frac{1}{2} = \\frac{2}{4} = \\frac{4}{8}$.",
            figure: {
              kind: "geometry",
              view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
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
                { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
                {
                  t: "label",
                  at: [6.4, 0.5],
                  text: "$\\frac{1}{2}$",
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
                  from: [1.5, 1.9],
                  to: [1.5, 2.9],
                  dashed: true,
                },
                { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
                {
                  t: "segment",
                  from: [4.5, 1.9],
                  to: [4.5, 2.9],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [6.4, 2.4],
                  text: "$\\frac{2}{4}$",
                  anchor: "start",
                },
                {
                  t: "region",
                  points: [
                    [0, 3.8],
                    [3, 3.8],
                    [3, 4.8],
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
                  from: [0.75, 3.8],
                  to: [0.75, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [1.5, 3.8],
                  to: [1.5, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [2.25, 3.8],
                  to: [2.25, 4.8],
                  dashed: true,
                },
                { t: "segment", from: [3, 3.8], to: [3, 4.8], dashed: true },
                {
                  t: "segment",
                  from: [3.75, 3.8],
                  to: [3.75, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [4.5, 3.8],
                  to: [4.5, 4.8],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [5.25, 3.8],
                  to: [5.25, 4.8],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [6.4, 4.3],
                  text: "$\\frac{4}{8}$",
                  anchor: "start",
                },
              ],
              caption:
                "Equivalent fractions shade the same amount of the same-length bar.",
            },
          },
          {
            heading: "Making equivalents",
            body: "Multiply or divide **numerator and denominator** by the same number: $\\frac{1}{3} \\times \\frac{3}{3} = \\frac{3}{9}$.",
          },
        ],
        keyFormulas: [
          { name: "Equivalent", statement: "a/b = (a x n)/(b x n)." },
        ],
        workedExample: {
          problem: "Find three fractions equivalent to $\\frac{2}{5}$.",
          solution:
            "$\\frac{2}{5} = \\frac{4}{10} = \\frac{6}{15} = \\frac{8}{20}$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 8.4] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [2.4, 0],
                  [2.4, 1],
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
                text: "$\\frac{2}{5}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [2.4, 1.9],
                  [2.4, 2.9],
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
                text: "$\\frac{4}{10}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 3.8],
                  [2.4, 3.8],
                  [2.4, 4.8],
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
              { t: "segment", from: [0.4, 3.8], to: [0.4, 4.8], dashed: true },
              { t: "segment", from: [0.8, 3.8], to: [0.8, 4.8], dashed: true },
              { t: "segment", from: [1.2, 3.8], to: [1.2, 4.8], dashed: true },
              { t: "segment", from: [1.6, 3.8], to: [1.6, 4.8], dashed: true },
              { t: "segment", from: [2, 3.8], to: [2, 4.8], dashed: true },
              { t: "segment", from: [2.4, 3.8], to: [2.4, 4.8], dashed: true },
              { t: "segment", from: [2.8, 3.8], to: [2.8, 4.8], dashed: true },
              { t: "segment", from: [3.2, 3.8], to: [3.2, 4.8], dashed: true },
              { t: "segment", from: [3.6, 3.8], to: [3.6, 4.8], dashed: true },
              { t: "segment", from: [4, 3.8], to: [4, 4.8], dashed: true },
              { t: "segment", from: [4.4, 3.8], to: [4.4, 4.8], dashed: true },
              { t: "segment", from: [4.8, 3.8], to: [4.8, 4.8], dashed: true },
              { t: "segment", from: [5.2, 3.8], to: [5.2, 4.8], dashed: true },
              { t: "segment", from: [5.6, 3.8], to: [5.6, 4.8], dashed: true },
              {
                t: "label",
                at: [6.4, 4.3],
                text: "$\\frac{6}{15}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 5.699999999999999],
                  [2.4, 5.699999999999999],
                  [2.4, 6.699999999999999],
                  [0, 6.699999999999999],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 5.699999999999999],
                  [6, 5.699999999999999],
                  [6, 6.699999999999999],
                  [0, 6.699999999999999],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [0.3, 5.699999999999999],
                to: [0.3, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [0.6, 5.699999999999999],
                to: [0.6, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [0.9, 5.699999999999999],
                to: [0.9, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.2, 5.699999999999999],
                to: [1.2, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.5, 5.699999999999999],
                to: [1.5, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.8, 5.699999999999999],
                to: [1.8, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [2.1, 5.699999999999999],
                to: [2.1, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [2.4, 5.699999999999999],
                to: [2.4, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [2.7, 5.699999999999999],
                to: [2.7, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [3, 5.699999999999999],
                to: [3, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.3, 5.699999999999999],
                to: [3.3, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.6, 5.699999999999999],
                to: [3.6, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.9, 5.699999999999999],
                to: [3.9, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [4.2, 5.699999999999999],
                to: [4.2, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [4.5, 5.699999999999999],
                to: [4.5, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [4.8, 5.699999999999999],
                to: [4.8, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [5.1, 5.699999999999999],
                to: [5.1, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [5.4, 5.699999999999999],
                to: [5.4, 6.699999999999999],
                dashed: true,
              },
              {
                t: "segment",
                from: [5.7, 5.699999999999999],
                to: [5.7, 6.699999999999999],
                dashed: true,
              },
              {
                t: "label",
                at: [6.4, 6.199999999999999],
                text: "$\\frac{8}{20}$",
                anchor: "start",
              },
            ],
            caption:
              "$\\frac{2}{5}=\\frac{4}{10}=\\frac{6}{15}=\\frac{8}{20}$ — multiply top and bottom by the same number.",
          },
        },
      },
      questions: [
        {
          id: "m5-u2-fraction-equivalents-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is equivalent to $\\frac{1}{2}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2/3",
              },
              {
                id: "b",
                text: "3/6",
              },
              {
                id: "c",
                text: "2/4",
              },
              {
                id: "d",
                text: "1/4",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "2/4 = 1/2 (divide by 2).",
              },
            ],
            steps: [
              {
                reasoning: "2/4 = 1/2 (divide by 2).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2/4",
            commonErrors: ["Not equivalent."],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "To make equivalent fractions, you multiply...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "numerator only",
              },
              {
                id: "b",
                text: "both numerator and denominator by same number",
              },
              {
                id: "c",
                text: "denominator only",
              },
              {
                id: "d",
                text: "add numbers",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Multiply both by same.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply both by same.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "both numerator and denominator by same number",
            commonErrors: ["Wrong method."],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Find two fractions equivalent to $\\frac{3}{4}$ and one equivalent to $\\frac{2}{3}$.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equivalent",
                statement: "3/4 equivalents and 2/3 equivalent.",
              },
            ],
            steps: [
              {
                reasoning: "Finds equivalents.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**3/4 = 6/8 = 9/12; 2/3 = 4/6**",
            commonErrors: ["Wrong equivalents.", "Missing fractions."],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The simplest form of $\\frac{6}{8}$ is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "3/4",
              },
              {
                id: "b",
                text: "2/3",
              },
              {
                id: "c",
                text: "6/8",
              },
              {
                id: "d",
                text: "1/2",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "6/8 = 3/4 (divide by 2).",
              },
            ],
            steps: [
              {
                reasoning: "6/8 = 3/4 (divide by 2).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3/4",
            commonErrors: ["Not simplified."],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare $\\frac{2}{3}$ and $\\frac{3}{5}$ using equivalent fractions.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Equivalent",
                statement: "2/3 > 3/5.",
              },
            ],
            steps: [
              {
                reasoning: "Finds equivalents.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Compares correctly.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**2/3 = 10/15; 3/5 = 9/15; 10/15 > 9/15, so 2/3 > 3/5**",
            commonErrors: ["Wrong comparison.", "No equivalents."],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Equivalent" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Top.",
              },
              {
                id: "b",
                text: "Same amount.",
              },
              {
                id: "c",
                text: "Bottom.",
              },
              {
                id: "d",
                text: "Top and bottom x same.",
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
          id: "m5-u2-fraction-equivalents-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Numerator" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Bottom.",
              },
              {
                id: "b",
                text: "Top and bottom x same.",
              },
              {
                id: "c",
                text: "Top and bottom ÷ same.",
              },
              {
                id: "d",
                text: "Top.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Numerator" means Top.',
              },
            ],
            steps: [
              {
                reasoning: '"Numerator" means Top.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Numerator** = Top.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Denominator" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Top and bottom x same.",
              },
              {
                id: "b",
                text: "Bottom.",
              },
              {
                id: "c",
                text: "Top and bottom ÷ same.",
              },
              {
                id: "d",
                text: "Reduced form.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Denominator" means Bottom.',
              },
            ],
            steps: [
              {
                reasoning: '"Denominator" means Bottom.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Denominator** = Bottom.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bars all show the same shaded amount. Which fraction is equivalent to $\\frac{1}{2}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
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
              { t: "segment", from: [3, 0], to: [3, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{1}{2}$",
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
              { t: "segment", from: [1.5, 1.9], to: [1.5, 2.9], dashed: true },
              { t: "segment", from: [3, 1.9], to: [3, 2.9], dashed: true },
              { t: "segment", from: [4.5, 1.9], to: [4.5, 2.9], dashed: true },
              { t: "label", at: [6.4, 2.4], text: "?", anchor: "start" },
              {
                t: "region",
                points: [
                  [0, 3.8],
                  [3, 3.8],
                  [3, 4.8],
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
              { t: "segment", from: [1, 3.8], to: [1, 4.8], dashed: true },
              { t: "segment", from: [2, 3.8], to: [2, 4.8], dashed: true },
              { t: "segment", from: [3, 3.8], to: [3, 4.8], dashed: true },
              { t: "segment", from: [4, 3.8], to: [4, 4.8], dashed: true },
              { t: "segment", from: [5, 3.8], to: [5, 4.8], dashed: true },
              { t: "label", at: [6.4, 4.3], text: "?", anchor: "start" },
            ],
            caption:
              "Each bar is the same length with the same fraction shaded.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{4}$" },
              { id: "b", text: "$\\frac{1}{3}$" },
              { id: "c", text: "$\\frac{3}{5}$" },
              { id: "d", text: "$\\frac{2}{3}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Equivalent fractions",
                statement:
                  "Same shaded amount: $\\frac{1}{2}=\\frac{2}{4}=\\frac{3}{6}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The middle bar has 4 parts with 2 shaded: $\\frac{2}{4}=\\frac{1}{2}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{2}{4}$",
            commonErrors: [
              "Picking a fraction that looks similar but shades a different amount.",
            ],
          },
        },
        {
          id: "m5-u2-fraction-equivalents-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bars show fractions equivalent to $\\frac{2}{3}$. Which fraction is NOT equivalent to $\\frac{2}{3}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 10.5], y: [-0.8, 6.499999999999999] },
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
              { t: "segment", from: [2, 0], to: [2, 1], dashed: true },
              { t: "segment", from: [4, 0], to: [4, 1], dashed: true },
              {
                t: "label",
                at: [6.4, 0.5],
                text: "$\\frac{2}{3}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 1.9],
                  [4, 1.9],
                  [4, 2.9],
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
                text: "$\\frac{4}{6}$",
                anchor: "start",
              },
              {
                t: "region",
                points: [
                  [0, 3.8],
                  [4, 3.8],
                  [4, 4.8],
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
                text: "$\\frac{6}{9}$",
                anchor: "start",
              },
            ],
            caption: "All three bars shade two thirds of their length.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{4}{6}$" },
              { id: "b", text: "$\\frac{6}{9}$" },
              { id: "c", text: "$\\frac{3}{5}$" },
              { id: "d", text: "$\\frac{8}{12}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Check equivalence",
                statement:
                  "Equivalent fractions shade the same amount: $\\frac{2}{3}=\\frac{4}{6}=\\frac{6}{9}=\\frac{8}{12}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{3}{5}$ shades three fifths, not two thirds — it is not equivalent.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $\\frac{3}{5}$",
            commonErrors: [
              "Assuming any fraction with a 3 in it matches $\\frac{2}{3}$.",
            ],
          },
        },
      ],
    },
  ],
};

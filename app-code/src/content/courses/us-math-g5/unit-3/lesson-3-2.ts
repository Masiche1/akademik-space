import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "m5-u3-lesson-3-2",
  code: "3-2",
  title: "Whole Numbers x Fractions",
  goal: "I CAN multiply whole numbers by fractions and fractions by fractions.",
  standards: ["5.NF.B.4"],
  vocabulary: [
    { term: "Whole number", definition: "Integer." },
    { term: "Fraction", definition: "Part of whole." },
    { term: "Multiply", definition: "Repeated addition." },
    { term: "Product", definition: "Answer." },
    { term: "Scale", definition: "Fraction of whole." },
    { term: "Area", definition: "Space." },
    { term: "Length", definition: "Distance." },
    { term: "Model", definition: "Visual representation." },
  ],
  concepts: [
    {
      id: "m5-u3-multiply-whole-fraction",
      title: "Whole numbers times fractions",
      skill: "Multiply whole numbers by fractions to find parts of quantities.",
      lesson: {
        sections: [
          {
            heading: "Part of a quantity",
            body: "Multiplying a whole number by a fraction gives a **part** of that quantity: $4 \\times \\frac{1}{2} = 2$ (half of 4).",
            figure: {
              kind: "geometry",
              view: { x: [-0.9, 8.9], y: [-1.4, 2.6] },
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [0.6, 0],
                    [0.6, 0.8],
                    [0, 0.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [1.2, 0],
                    [1.2, 0.8],
                    [0, 0.8],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [0.6, 0], to: [0.6, 0.8], dashed: true },
                {
                  t: "region",
                  points: [
                    [1.5, 0],
                    [2.1, 0],
                    [2.1, 0.8],
                    [1.5, 0.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [1.5, 0],
                    [2.7, 0],
                    [2.7, 0.8],
                    [1.5, 0.8],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [2.1, 0], to: [2.1, 0.8], dashed: true },
                {
                  t: "region",
                  points: [
                    [3, 0],
                    [3.6, 0],
                    [3.6, 0.8],
                    [3, 0.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [3, 0],
                    [4.2, 0],
                    [4.2, 0.8],
                    [3, 0.8],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [3.6, 0], to: [3.6, 0.8], dashed: true },
                {
                  t: "region",
                  points: [
                    [4.5, 0],
                    [5.1, 0],
                    [5.1, 0.8],
                    [4.5, 0.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [4.5, 0],
                    [5.7, 0],
                    [5.7, 0.8],
                    [4.5, 0.8],
                  ],
                  fill: "none",
                },
                { t: "segment", from: [5.1, 0], to: [5.1, 0.8], dashed: true },
              ],
              caption: "$4\\times\\frac{1}{2}$: four halves make 2 wholes.",
            },
          },
          {
            heading: "Fraction of fraction",
            body: "Multiplying two fractions gives a **fraction of a fraction**: $\\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$ (half of a third).",
          },
        ],
        keyFormulas: [
          {
            name: "Multiply",
            statement:
              "Whole x fraction = part; fraction x fraction = fraction of fraction.",
          },
        ],
        workedExample: {
          problem: "What is $6 \\times \\frac{2}{3}$?",
          solution: "$6 \\times \\frac{2}{3} = \\frac{12}{3} = 4$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.9, 11.899999999999999], y: [-1.4, 2.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [0.7999999999999999, 0],
                  [0.7999999999999999, 0.8],
                  [0, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [1.2, 0],
                  [1.2, 0.8],
                  [0, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [0.39999999999999997, 0],
                to: [0.39999999999999997, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [0.7999999999999999, 0],
                to: [0.7999999999999999, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [1.5, 0],
                  [2.3, 0],
                  [2.3, 0.8],
                  [1.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1.5, 0],
                  [2.7, 0],
                  [2.7, 0.8],
                  [1.5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [1.9, 0], to: [1.9, 0.8], dashed: true },
              { t: "segment", from: [2.3, 0], to: [2.3, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [3, 0],
                  [3.8, 0],
                  [3.8, 0.8],
                  [3, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [4.2, 0],
                  [4.2, 0.8],
                  [3, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [3.4, 0], to: [3.4, 0.8], dashed: true },
              { t: "segment", from: [3.8, 0], to: [3.8, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [4.5, 0],
                  [5.3, 0],
                  [5.3, 0.8],
                  [4.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [4.5, 0],
                  [5.7, 0],
                  [5.7, 0.8],
                  [4.5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [4.9, 0], to: [4.9, 0.8], dashed: true },
              { t: "segment", from: [5.3, 0], to: [5.3, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [6, 0],
                  [6.8, 0],
                  [6.8, 0.8],
                  [6, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [6, 0],
                  [7.2, 0],
                  [7.2, 0.8],
                  [6, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [6.4, 0], to: [6.4, 0.8], dashed: true },
              { t: "segment", from: [6.8, 0], to: [6.8, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [7.5, 0],
                  [8.3, 0],
                  [8.3, 0.8],
                  [7.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [7.5, 0],
                  [8.7, 0],
                  [8.7, 0.8],
                  [7.5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [7.9, 0], to: [7.9, 0.8], dashed: true },
              { t: "segment", from: [8.3, 0], to: [8.3, 0.8], dashed: true },
            ],
            caption:
              "$6\\times\\frac{2}{3}=\\frac{12}{3}=4$ — six groups of two thirds.",
          },
        },
      },
      questions: [
        {
          id: "m5-u3-multiply-whole-fraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is $8 \\times \\frac{1}{2}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "4",
              },
              {
                id: "b",
                text: "8",
              },
              {
                id: "c",
                text: "16",
              },
              {
                id: "d",
                text: "2",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "8 x 1/2 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "8 x 1/2 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Wrong product."],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is $10 \\times \\frac{3}{5}$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "6",
              },
              {
                id: "b",
                text: "5",
              },
              {
                id: "c",
                text: "30",
              },
              {
                id: "d",
                text: "3",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "10 x 3/5 = 30/5 = 6.",
              },
            ],
            steps: [
              {
                reasoning: "10 x 3/5 = 30/5 = 6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Wrong product."],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Calculate $12 \\times \\frac{3}{4}$ and $15 \\times \\frac{2}{5}$. Show work.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Multiply",
                statement: "9 and 6.",
              },
            ],
            steps: [
              {
                reasoning: "Multiplies both.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**12 x 3/4 = 36/4 = 9; 15 x 2/5 = 30/5 = 6**",
            commonErrors: ["Wrong products.", "No work."],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\frac{1}{2} \\times \\frac{1}{4}$ means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "half of a half",
              },
              {
                id: "b",
                text: "one half plus one fourth",
              },
              {
                id: "c",
                text: "two halves",
              },
              {
                id: "d",
                text: "one fourth",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fraction of a fraction.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction of a fraction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "half of a half",
            commonErrors: ["Wrong interpretation."],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A recipe needs $\\frac{3}{4}$ cup of flour per batch. How much flour for 8 batches?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Multiply",
                statement: "8 x 3/4 = 6 cups.",
              },
            ],
            steps: [
              {
                reasoning: "Multiplies correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interprets answer.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**8 x 3/4 = 24/4 = 6 cups**",
            commonErrors: ["Wrong amount.", "No interpretation."],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Whole number" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Part of whole.",
              },
              {
                id: "b",
                text: "Integer.",
              },
              {
                id: "c",
                text: "Repeated addition.",
              },
              {
                id: "d",
                text: "Answer.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Whole number" means Integer.',
              },
            ],
            steps: [
              {
                reasoning: '"Whole number" means Integer.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Whole number** = Integer.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Repeated addition.",
              },
              {
                id: "b",
                text: "Answer.",
              },
              {
                id: "c",
                text: "Fraction of whole.",
              },
              {
                id: "d",
                text: "Part of whole.",
              },
            ],
            correctChoiceId: "d",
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
          id: "m5-u3-multiply-whole-fraction-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Multiply" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Answer.",
              },
              {
                id: "b",
                text: "Repeated addition.",
              },
              {
                id: "c",
                text: "Fraction of whole.",
              },
              {
                id: "d",
                text: "Space.",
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
          id: "m5-u3-multiply-whole-fraction-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Each of the 8 bars shows $\\frac{1}{2}$ shaded. What is $8\\times\\frac{1}{2}$?",
          figure: {
            kind: "geometry",
            view: { x: [-0.9, 12.95], y: [-1.4, 2.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [0.5, 0],
                  [0.5, 0.8],
                  [0, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [1, 0],
                  [1, 0.8],
                  [0, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.5, 0], to: [0.5, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [1.25, 0],
                  [1.75, 0],
                  [1.75, 0.8],
                  [1.25, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1.25, 0],
                  [2.25, 0],
                  [2.25, 0.8],
                  [1.25, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [1.75, 0], to: [1.75, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [2.5, 0],
                  [3, 0],
                  [3, 0.8],
                  [2.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2.5, 0],
                  [3.5, 0],
                  [3.5, 0.8],
                  [2.5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [3, 0], to: [3, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [3.75, 0],
                  [4.25, 0],
                  [4.25, 0.8],
                  [3.75, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3.75, 0],
                  [4.75, 0],
                  [4.75, 0.8],
                  [3.75, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [4.25, 0], to: [4.25, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [5, 0],
                  [5.5, 0],
                  [5.5, 0.8],
                  [5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5, 0],
                  [6, 0],
                  [6, 0.8],
                  [5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [5.5, 0], to: [5.5, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [6.25, 0],
                  [6.75, 0],
                  [6.75, 0.8],
                  [6.25, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [6.25, 0],
                  [7.25, 0],
                  [7.25, 0.8],
                  [6.25, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [6.75, 0], to: [6.75, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [7.5, 0],
                  [8, 0],
                  [8, 0.8],
                  [7.5, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [7.5, 0],
                  [8.5, 0],
                  [8.5, 0.8],
                  [7.5, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [8, 0], to: [8, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [8.75, 0],
                  [9.25, 0],
                  [9.25, 0.8],
                  [8.75, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [8.75, 0],
                  [9.75, 0],
                  [9.75, 0.8],
                  [8.75, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [9.25, 0], to: [9.25, 0.8], dashed: true },
            ],
            caption: "Eight groups of one half.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Whole times fraction",
                statement: "$8\\times\\frac{1}{2}$ is half of 8.",
              },
            ],
            steps: [
              {
                reasoning: "$8\\times\\frac{1}{2}=\\frac{8}{2}=4$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Multiplying $8\\times2$ then forgetting to halve, or adding instead.",
            ],
          },
        },
        {
          id: "m5-u3-multiply-whole-fraction-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bars show $10\\times\\frac{3}{5}$. What is the product?",
          figure: {
            kind: "geometry",
            view: { x: [-0.9, 14.68], y: [-1.4, 2.6] },
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [0.57, 0],
                  [0.57, 0.8],
                  [0, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [0.95, 0],
                  [0.95, 0.8],
                  [0, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [0.19, 0], to: [0.19, 0.8], dashed: true },
              { t: "segment", from: [0.38, 0], to: [0.38, 0.8], dashed: true },
              { t: "segment", from: [0.57, 0], to: [0.57, 0.8], dashed: true },
              { t: "segment", from: [0.76, 0], to: [0.76, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [1.17, 0],
                  [1.7399999999999998, 0],
                  [1.7399999999999998, 0.8],
                  [1.17, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [1.17, 0],
                  [2.12, 0],
                  [2.12, 0.8],
                  [1.17, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [1.3599999999999999, 0],
                to: [1.3599999999999999, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.5499999999999998, 0],
                to: [1.5499999999999998, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [1.7399999999999998, 0],
                to: [1.7399999999999998, 0.8],
                dashed: true,
              },
              { t: "segment", from: [1.93, 0], to: [1.93, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [2.34, 0],
                  [2.9099999999999997, 0],
                  [2.9099999999999997, 0.8],
                  [2.34, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [2.34, 0],
                  [3.29, 0],
                  [3.29, 0.8],
                  [2.34, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [2.53, 0], to: [2.53, 0.8], dashed: true },
              {
                t: "segment",
                from: [2.7199999999999998, 0],
                to: [2.7199999999999998, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [2.9099999999999997, 0],
                to: [2.9099999999999997, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.0999999999999996, 0],
                to: [3.0999999999999996, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [3.51, 0],
                  [4.08, 0],
                  [4.08, 0.8],
                  [3.51, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [3.51, 0],
                  [4.46, 0],
                  [4.46, 0.8],
                  [3.51, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [3.6999999999999997, 0],
                to: [3.6999999999999997, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [3.8899999999999997, 0],
                to: [3.8899999999999997, 0.8],
                dashed: true,
              },
              { t: "segment", from: [4.08, 0], to: [4.08, 0.8], dashed: true },
              { t: "segment", from: [4.27, 0], to: [4.27, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [4.68, 0],
                  [5.25, 0],
                  [5.25, 0.8],
                  [4.68, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [4.68, 0],
                  [5.63, 0],
                  [5.63, 0.8],
                  [4.68, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [4.87, 0], to: [4.87, 0.8], dashed: true },
              { t: "segment", from: [5.06, 0], to: [5.06, 0.8], dashed: true },
              { t: "segment", from: [5.25, 0], to: [5.25, 0.8], dashed: true },
              {
                t: "segment",
                from: [5.4399999999999995, 0],
                to: [5.4399999999999995, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [5.85, 0],
                  [6.42, 0],
                  [6.42, 0.8],
                  [5.85, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [5.85, 0],
                  [6.8, 0],
                  [6.8, 0.8],
                  [5.85, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [6.04, 0], to: [6.04, 0.8], dashed: true },
              {
                t: "segment",
                from: [6.2299999999999995, 0],
                to: [6.2299999999999995, 0.8],
                dashed: true,
              },
              { t: "segment", from: [6.42, 0], to: [6.42, 0.8], dashed: true },
              {
                t: "segment",
                from: [6.609999999999999, 0],
                to: [6.609999999999999, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [7.02, 0],
                  [7.59, 0],
                  [7.59, 0.8],
                  [7.02, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [7.02, 0],
                  [7.97, 0],
                  [7.97, 0.8],
                  [7.02, 0.8],
                ],
                fill: "none",
              },
              { t: "segment", from: [7.21, 0], to: [7.21, 0.8], dashed: true },
              {
                t: "segment",
                from: [7.3999999999999995, 0],
                to: [7.3999999999999995, 0.8],
                dashed: true,
              },
              { t: "segment", from: [7.59, 0], to: [7.59, 0.8], dashed: true },
              {
                t: "segment",
                from: [7.779999999999999, 0],
                to: [7.779999999999999, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [8.19, 0],
                  [8.76, 0],
                  [8.76, 0.8],
                  [8.19, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [8.19, 0],
                  [9.139999999999999, 0],
                  [9.139999999999999, 0.8],
                  [8.19, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [8.379999999999999, 0],
                to: [8.379999999999999, 0.8],
                dashed: true,
              },
              { t: "segment", from: [8.57, 0], to: [8.57, 0.8], dashed: true },
              { t: "segment", from: [8.76, 0], to: [8.76, 0.8], dashed: true },
              { t: "segment", from: [8.95, 0], to: [8.95, 0.8], dashed: true },
              {
                t: "region",
                points: [
                  [9.36, 0],
                  [9.93, 0],
                  [9.93, 0.8],
                  [9.36, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [9.36, 0],
                  [10.309999999999999, 0],
                  [10.309999999999999, 0.8],
                  [9.36, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [9.549999999999999, 0],
                to: [9.549999999999999, 0.8],
                dashed: true,
              },
              { t: "segment", from: [9.74, 0], to: [9.74, 0.8], dashed: true },
              { t: "segment", from: [9.93, 0], to: [9.93, 0.8], dashed: true },
              {
                t: "segment",
                from: [10.12, 0],
                to: [10.12, 0.8],
                dashed: true,
              },
              {
                t: "region",
                points: [
                  [10.53, 0],
                  [11.1, 0],
                  [11.1, 0.8],
                  [10.53, 0.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "polygon",
                points: [
                  [10.53, 0],
                  [11.479999999999999, 0],
                  [11.479999999999999, 0.8],
                  [10.53, 0.8],
                ],
                fill: "none",
              },
              {
                t: "segment",
                from: [10.719999999999999, 0],
                to: [10.719999999999999, 0.8],
                dashed: true,
              },
              {
                t: "segment",
                from: [10.91, 0],
                to: [10.91, 0.8],
                dashed: true,
              },
              { t: "segment", from: [11.1, 0], to: [11.1, 0.8], dashed: true },
              {
                t: "segment",
                from: [11.29, 0],
                to: [11.29, 0.8],
                dashed: true,
              },
            ],
            caption: "Ten groups of three fifths.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "5" },
              { id: "c", text: "10" },
              { id: "d", text: "8" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Whole times fraction",
                statement: "$10\\times\\frac{3}{5}=\\frac{30}{5}=6$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{10}{5}=2$ wholes per group pattern: $10\\times\\frac{3}{5}=6$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 6",
            commonErrors: [
              "Multiplying $10\\times3$ and stopping at 30 without dividing by 5.",
            ],
          },
        },
      ],
    },
  ],
};

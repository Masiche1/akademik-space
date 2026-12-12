import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "m3-u6-lesson-6-3",
  code: "6-3",
  title: "Mass",
  goal: "I CAN measure mass in grams and kilograms.",
  standards: ["3.MD.B.4"],
  vocabulary: [
    { term: "Mass", definition: "How much matter." },
    { term: "Gram", definition: "Small unit." },
    { term: "Kilogram", definition: "1000 grams." },
    { term: "Heavy", definition: "More mass." },
    { term: "Light", definition: "Less mass." },
    { term: "Scale", definition: "Measures mass." },
    { term: "Balance", definition: "Compares mass." },
    { term: "Convert", definition: "Change units." },
  ],
  concepts: [
    {
      id: "m3-u6-mass",
      title: "Mass",
      skill: "Measure mass using grams and kilograms.",
      lesson: {
        sections: [
          {
            heading: "What is mass?",
            body: "**Mass** measures how much **matter** is in an object. We use **grams** (g) for light objects and **kilograms** (kg) for heavy ones: **1000 g = 1 kg**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Kilograms to grams",
                  columns: ["Kilograms", "Grams"],
                  rows: [
                    ["1 kg", "1000 g"],
                    ["2 kg", "2000 g"],
                    ["3 kg", "3000 g"],
                    ["4 kg", "4000 g"],
                    ["5 kg", "5000 g"],
                  ],
                },
              ],
              caption: "1 kg = 1000 g — multiply kilograms by 1000.",
            },
          },
          {
            heading: "Choosing units",
            body: "A **pencil** might be 10 g; a **backpack** might be 3 kg; a **person** might be 50 kg. Use the unit that makes sense.",
          },
        ],
        keyFormulas: [
          { name: "Mass", statement: "g for light, kg for heavy." },
          { name: "Convert", statement: "1000 g = 1 kg." },
        ],
        workedExample: {
          problem: "A bag of apples has a mass of 2 kg. How many grams?",
          solution: "$2 \\times 1000 = 2000$ g.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Converting mass",
                columns: ["Mass", "In grams"],
                rows: [
                  ["2 kg", "$2 \\times 1000 = 2000$ g"],
                  ["5 kg", "$5 \\times 1000 = 5000$ g"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m3-u6-mass-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "1000 grams equals...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1 gram",
              },
              {
                id: "b",
                text: "1 kilogram",
              },
              {
                id: "c",
                text: "100 grams",
              },
              {
                id: "d",
                text: "10 kilograms",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1000 g = 1 kg.",
              },
            ],
            steps: [
              {
                reasoning: "1000 g = 1 kg.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 kg",
            commonErrors: ["Wrong conversion."],
          },
        },
        {
          id: "m3-u6-mass-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which unit for a backpack?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "grams",
              },
              {
                id: "b",
                text: "kilograms",
              },
              {
                id: "c",
                text: "milligrams",
              },
              {
                id: "d",
                text: "liters",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Heavy objects use kg.",
              },
            ],
            steps: [
              {
                reasoning: "Heavy objects use kg.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "kilograms",
            commonErrors: ["Wrong unit."],
          },
        },
        {
          id: "m3-u6-mass-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A bag of apples has a mass of 3 kg. How many grams? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 3000,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "3 x 1000 = 3000 g.",
              },
            ],
            steps: [
              {
                reasoning: "3000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3000",
            commonErrors: ["Wrong conversion."],
          },
        },
        {
          id: "m3-u6-mass-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pencil has a mass of 15 g. About how many pencils equal 1 kg?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "67",
              },
              {
                id: "b",
                text: "15",
              },
              {
                id: "c",
                text: "100",
              },
              {
                id: "d",
                text: "150",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "1000 / 15 ≈ 67 pencils.",
              },
            ],
            steps: [
              {
                reasoning: "1000 / 15 ≈ 67 pencils.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "67",
            commonErrors: ["Wrong estimate."],
          },
        },
        {
          id: "m3-u6-mass-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare the mass of a pencil (10 g) and a book (500 g). Which is heavier and by how much?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mass",
                statement: "Compare + subtract.",
              },
            ],
            steps: [
              {
                reasoning: "Compares masses.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Finds difference.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**Book is heavier by 490 g (500 - 10 = 490)**",
            commonErrors: ["Wrong comparison.", "Wrong difference."],
          },
        },
        {
          id: "m3-u6-mass-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mass" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Small unit.",
              },
              {
                id: "b",
                text: "How much matter.",
              },
              {
                id: "c",
                text: "1000 grams.",
              },
              {
                id: "d",
                text: "More mass.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mass" means How much matter.',
              },
            ],
            steps: [
              {
                reasoning: '"Mass" means How much matter.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mass** = How much matter.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-mass-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Gram" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1000 grams.",
              },
              {
                id: "b",
                text: "More mass.",
              },
              {
                id: "c",
                text: "Less mass.",
              },
              {
                id: "d",
                text: "Small unit.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Gram" means Small unit.',
              },
            ],
            steps: [
              {
                reasoning: '"Gram" means Small unit.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Gram** = Small unit.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-mass-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Kilogram" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "More mass.",
              },
              {
                id: "b",
                text: "1000 grams.",
              },
              {
                id: "c",
                text: "Less mass.",
              },
              {
                id: "d",
                text: "Measures mass.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Kilogram" means 1000 grams.',
              },
            ],
            steps: [
              {
                reasoning: '"Kilogram" means 1000 grams.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Kilogram** = 1000 grams.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u6-mass-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows kilogram-to-gram conversions. How many grams are in 3 kg?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Mass conversion",
                columns: ["Kilograms", "Grams"],
                rows: [
                  ["1 kg", "1000 g"],
                  ["2 kg", "2000 g"],
                  ["3 kg", "?"],
                  ["4 kg", "4000 g"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Grams", answer: 3000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metric conversion",
                statement: "1 kg = 1000 g, so multiply by 1000.",
              },
            ],
            steps: [
              {
                reasoning: "$3 \\times 1000 = 3000$ g.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "3000 g",
            commonErrors: ["Writing 300 g or 30 g — the conversion is ×1000."],
          },
        },
        {
          id: "m3-u6-mass-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The picture shows a pumpkin with a mass of 4 kg. What is its mass in grams?",
          figure: {
            kind: "labeled",
            view: { width: 220, height: 170 },
            shapes: [
              {
                t: "ellipse",
                cx: 110,
                cy: 95,
                rx: 80,
                ry: 60,
                fill: "url(#g-amber)",
                stroke: "#9a3412",
                strokeWidth: 3,
              },
              {
                t: "rect",
                x: 100,
                y: 25,
                w: 20,
                h: 18,
                rx: 4,
                fill: "#14532d",
                stroke: "#14532d",
              },
            ],
            labels: [{ text: "4 kg", at: [110, 100], anchor: "middle" }],
            caption: "Convert kilograms to grams.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Grams", answer: 4000 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metric conversion",
                statement: "1 kg = 1000 g.",
              },
            ],
            steps: [
              {
                reasoning: "$4 \\times 1000 = 4000$ g.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "4000 g",
            commonErrors: ["Multiplying by 100 instead of 1000."],
          },
        },
      ],
    },
  ],
};

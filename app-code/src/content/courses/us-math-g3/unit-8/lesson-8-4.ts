import type { Lesson } from "../../../types.ts";

export const lesson84: Lesson = {
  id: "m3-u8-lesson-8-4",
  code: "8-4",
  title: "Area vs Perimeter",
  goal: "I CAN distinguish between area and perimeter.",
  standards: ["3.MD.C.5", "3.MD.C.6", "3.MD.D.8"],
  vocabulary: [
    { term: "Area", definition: "Space inside." },
    { term: "Perimeter", definition: "Distance around." },
    { term: "Square units", definition: "Area measure." },
    { term: "Units", definition: "Perimeter measure." },
    { term: "Count", definition: "For area." },
    { term: "Add", definition: "For perimeter." },
    { term: "Inside", definition: "Area." },
    { term: "Outside", definition: "Perimeter." },
  ],
  concepts: [
    {
      id: "m3-u8-area-perimeter",
      title: "Area vs perimeter",
      skill: "Distinguish between area (inside) and perimeter (around).",
      lesson: {
        sections: [
          {
            heading: "Area vs perimeter",
            body: "**Area** measures the **space inside** a shape (in square units); **perimeter** measures the **distance around** it (in linear units).",
            figure: {
              kind: "geometry",
              view: { x: [-1.6, 5.6], y: [-1.4, 4.4] },
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [4, 0],
                    [4, 3],
                    [0, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [2, -0.55], text: "4", anchor: "middle" },
                { t: "label", at: [-0.55, 1.5], text: "3", anchor: "middle" },
              ],
              caption:
                "Area = $4 \\times 3 = 12$ square units; Perimeter = $4+3+4+3 = 14$ units.",
            },
          },
          {
            heading: "Don't confuse",
            body: "Area uses **multiplication** (rows x columns); perimeter uses **addition** (sum of sides).",
          },
        ],
        keyFormulas: [
          { name: "Area", statement: "Inside space; square units." },
          { name: "Perimeter", statement: "Around distance; linear units." },
        ],
        workedExample: {
          problem:
            "A rectangle is 4 units by 3 units. What is its area and perimeter?",
          solution:
            "Area: $4 \\times 3 = 12$ square units. Perimeter: $4+3+4+3 = 14$ units.",
          figure: {
            kind: "geometry",
            view: { x: [-1.6, 5.6], y: [-1.4, 4.4] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [4, 0],
                  [4, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [2, -0.55], text: "4", anchor: "middle" },
              { t: "label", at: [-0.55, 1.5], text: "3", anchor: "middle" },
            ],
            caption:
              "Area counts the inside squares; perimeter measures the boundary.",
          },
        },
      },
      questions: [
        {
          id: "m3-u8-area-perimeter-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Area measures...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "distance around",
              },
              {
                id: "b",
                text: "space inside",
              },
              {
                id: "c",
                text: "a side",
              },
              {
                id: "d",
                text: "an angle",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Area = inside.",
              },
            ],
            steps: [
              {
                reasoning: "Area = inside.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "space inside",
            commonErrors: ["Confuses with perimeter."],
          },
        },
        {
          id: "m3-u8-area-perimeter-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Perimeter measures...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "space inside",
              },
              {
                id: "b",
                text: "distance around",
              },
              {
                id: "c",
                text: "area",
              },
              {
                id: "d",
                text: "volume",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Perimeter = around.",
              },
            ],
            steps: [
              {
                reasoning: "Perimeter = around.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "distance around",
            commonErrors: ["Confuses with area."],
          },
        },
        {
          id: "m3-u8-area-perimeter-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A rectangle is 4 units by 3 units. What is its area? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 12,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "4 x 3 = 12 square units.",
              },
            ],
            steps: [
              {
                reasoning: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
            commonErrors: ["Wrong area."],
          },
        },
        {
          id: "m3-u8-area-perimeter-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "A rectangle is 4 units by 3 units. What is its perimeter? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 14,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "4+3+4+3 = 14 units.",
              },
            ],
            steps: [
              {
                reasoning: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14",
            commonErrors: ["Wrong perimeter."],
          },
        },
        {
          id: "m3-u8-area-perimeter-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For a 5x3 rectangle, find both area and perimeter. Explain the difference.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Area vs perimeter",
                statement: "Area=inside, perimeter=around.",
              },
            ],
            steps: [
              {
                reasoning: "Finds area.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Finds perimeter.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**15 sq units and 16 units**",
            commonErrors: ["Wrong answers.", "Confuses concepts."],
          },
        },
        {
          id: "m3-u8-area-perimeter-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Area" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Distance around.",
              },
              {
                id: "b",
                text: "Space inside.",
              },
              {
                id: "c",
                text: "Area measure.",
              },
              {
                id: "d",
                text: "Perimeter measure.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Area" means Space inside.',
              },
            ],
            steps: [
              {
                reasoning: '"Area" means Space inside.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Area** = Space inside.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u8-area-perimeter-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Perimeter" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Area measure.",
              },
              {
                id: "b",
                text: "Perimeter measure.",
              },
              {
                id: "c",
                text: "For area.",
              },
              {
                id: "d",
                text: "Distance around.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Perimeter" means Distance around.',
              },
            ],
            steps: [
              {
                reasoning: '"Perimeter" means Distance around.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Perimeter** = Distance around.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u8-area-perimeter-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Square units" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Perimeter measure.",
              },
              {
                id: "b",
                text: "Area measure.",
              },
              {
                id: "c",
                text: "For area.",
              },
              {
                id: "d",
                text: "For perimeter.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Square units" means Area measure.',
              },
            ],
            steps: [
              {
                reasoning: '"Square units" means Area measure.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Square units** = Area measure.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u8-area-perimeter-qf1",
          difficulty: "core",
          totalMarks: 1,
          stem: "The table shows two rectangles. Both have the same perimeter. Which has the larger area?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Two rectangles",
                columns: ["Rectangle", "Length", "Width", "Perimeter"],
                rows: [
                  ["A", "6", "4", "20"],
                  ["B", "7", "3", "20"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rectangle A" },
              { id: "b", text: "Rectangle B" },
              { id: "c", text: "They are equal" },
              { id: "d", text: "Cannot tell" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Area vs perimeter",
                statement:
                  "Area = $l \\times w$; perimeter = $2(l+w)$. Equal perimeters can hide different areas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A: $6 \\times 4 = 24$; B: $7 \\times 3 = 21$. A is larger.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Rectangle A",
            commonErrors: ["Assuming equal perimeter means equal area."],
          },
        },
        {
          id: "m3-u8-area-perimeter-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The rectangle is 5 units by 3 units. Which statement is true?",
          figure: {
            kind: "geometry",
            view: { x: [-1.6, 6.6], y: [-1.4, 4.4] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 3],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [2.5, -0.55], text: "5", anchor: "middle" },
              { t: "label", at: [-0.55, 1.5], text: "3", anchor: "middle" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Area = 8, perimeter = 16" },
              { id: "b", text: "Area = 15, perimeter = 16" },
              { id: "c", text: "Area = 15, perimeter = 8" },
              { id: "d", text: "Area = 16, perimeter = 15" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area and perimeter",
                statement:
                  "Area = $5 \\times 3 = 15$; perimeter = $2 \\times (5+3) = 16$.",
              },
            ],
            steps: [
              {
                reasoning: "Area 15 square units, perimeter 16 units.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Area = 15, perimeter = 16",
            commonErrors: [
              "Swapping area and perimeter or adding instead of multiplying for area.",
            ],
          },
        },
      ],
    },
  ],
};

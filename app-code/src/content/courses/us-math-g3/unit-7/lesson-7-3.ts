import type { Lesson } from "../../../types.ts";

export const lesson73: Lesson = {
  id: "m3-u7-lesson-7-3",
  code: "7-3",
  title: "Interpreting Graphs",
  goal: "I CAN read and answer questions about bar graphs.",
  standards: ["3.MD.B.3", "3.MD.B.4"],
  vocabulary: [
    { term: "Interpret", definition: "Read what graph shows." },
    { term: "Most", definition: "Highest bar." },
    { term: "Least", definition: "Lowest bar." },
    { term: "Compare", definition: "Difference between bars." },
    { term: "Total", definition: "Add all bars." },
    { term: "Scale", definition: "Numbers on side." },
    { term: "Question", definition: "What we ask." },
    { term: "Answer", definition: "What we find." },
  ],
  concepts: [
    {
      id: "m3-u7-interpret-graphs",
      title: "Interpreting graphs",
      skill: "Read bar graphs and answer questions about the data.",
      lesson: {
        sections: [
          {
            heading: "Reading a graph",
            body: "To **interpret** a bar graph, look at the **title**, **labels**, and **scale**. The **tallest** bar shows the **most**; the **shortest** shows the **least**.",
            figure: {
              kind: "geometry",
              view: { x: [-1.2, 8.200000000000001], y: [-1.6, 9.6] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 8.5] },
                { t: "segment", from: [0, 0], to: [8, 0] },
                { t: "segment", from: [-0.08, 2], to: [0.08, 2] },
                { t: "label", at: [-0.25, 2], text: "2", anchor: "end" },
                { t: "segment", from: [-0.08, 4], to: [0.08, 4] },
                { t: "label", at: [-0.25, 4], text: "4", anchor: "end" },
                { t: "segment", from: [-0.08, 6], to: [0.08, 6] },
                { t: "label", at: [-0.25, 6], text: "6", anchor: "end" },
                { t: "segment", from: [-0.08, 8], to: [0.08, 8] },
                { t: "label", at: [-0.25, 8], text: "8", anchor: "end" },
                { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
                {
                  t: "polygon",
                  points: [
                    [1.4, 0],
                    [2.5, 0],
                    [2.5, 8],
                    [1.4, 8],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.95, 8.35], text: "8", anchor: "middle" },
                {
                  t: "label",
                  at: [1.95, -0.55],
                  text: "Apples",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [3.4, 0],
                    [4.5, 0],
                    [4.5, 5],
                    [3.4, 5],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [3.95, 5.35], text: "5", anchor: "middle" },
                {
                  t: "label",
                  at: [3.95, -0.55],
                  text: "Bananas",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [5.4, 0],
                    [6.5, 0],
                    [6.5, 3],
                    [5.4, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [5.95, 3.35], text: "3", anchor: "middle" },
                {
                  t: "label",
                  at: [5.95, -0.55],
                  text: "Grapes",
                  anchor: "middle",
                },
              ],
              caption: "Read each bar, then compare or combine the values.",
            },
          },
          {
            heading: "Answering questions",
            body: "To compare: subtract the smaller from the larger. To find total: add all bars. 'How many more cats than dogs?' = cats bar - dogs bar.",
          },
        ],
        keyFormulas: [
          { name: "Most", statement: "Tallest bar." },
          { name: "Least", statement: "Shortest bar." },
          { name: "Compare", statement: "Subtract bar heights." },
        ],
        workedExample: {
          problem:
            "Graph: apples 8, bananas 5, grapes 3. How many more like apples than grapes?",
          solution: "$8 - 3 = 5$ more like apples.",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 8.200000000000001], y: [-1.6, 9.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8.5] },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "segment", from: [-0.08, 2], to: [0.08, 2] },
              { t: "label", at: [-0.25, 2], text: "2", anchor: "end" },
              { t: "segment", from: [-0.08, 4], to: [0.08, 4] },
              { t: "label", at: [-0.25, 4], text: "4", anchor: "end" },
              { t: "segment", from: [-0.08, 6], to: [0.08, 6] },
              { t: "label", at: [-0.25, 6], text: "6", anchor: "end" },
              { t: "segment", from: [-0.08, 8], to: [0.08, 8] },
              { t: "label", at: [-0.25, 8], text: "8", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 8],
                  [1.4, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 8.35], text: "8", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Apples",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 5],
                  [3.4, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 5.35], text: "5", anchor: "middle" },
              {
                t: "label",
                at: [3.95, -0.55],
                text: "Bananas",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 3],
                  [5.4, 3],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 3.35], text: "3", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Grapes",
                anchor: "middle",
              },
            ],
            caption: "Apples beat grapes by $8 - 3 = 5$.",
          },
        },
      },
      questions: [
        {
          id: "m3-u7-interpret-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A graph shows cats 12, dogs 9, fish 4. Which is most popular?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Dogs",
              },
              {
                id: "b",
                text: "Fish",
              },
              {
                id: "c",
                text: "Cats",
              },
              {
                id: "d",
                text: "Equal",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Cats have tallest bar.",
              },
            ],
            steps: [
              {
                reasoning: "Cats have tallest bar.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cats",
            commonErrors: ["Picks smallest."],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Graph: red 7, blue 5, green 9. How many more chose green than blue?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "2",
              },
              {
                id: "b",
                text: "4",
              },
              {
                id: "c",
                text: "14",
              },
              {
                id: "d",
                text: "16",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "9 - 5 = 4.",
              },
            ],
            steps: [
              {
                reasoning: "9 - 5 = 4.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Wrong subtraction."],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Graph: spring 10, summer 14, fall 8, winter 6. How many more chose summer than winter? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 8,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "14 - 6 = 8.",
              },
            ],
            steps: [
              {
                reasoning: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8",
            commonErrors: ["Wrong difference."],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Graph: math 15, science 12, art 8. What is the total? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 35,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "15 + 12 + 8 = 35.",
              },
            ],
            steps: [
              {
                reasoning: "35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "35",
            commonErrors: ["Wrong total."],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Create a bar graph from data and answer: which is most/least popular? How many more is most than least?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interpret",
                statement: "Most + least + difference.",
              },
            ],
            steps: [
              {
                reasoning: "Answers most + least.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Finds difference.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**Most: X; Least: Y; Difference: Z**",
            commonErrors: ["Wrong answers.", "Missing parts."],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Interpret" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Highest bar.",
              },
              {
                id: "b",
                text: "Read what graph shows.",
              },
              {
                id: "c",
                text: "Lowest bar.",
              },
              {
                id: "d",
                text: "Difference between bars.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Interpret" means Read what graph shows.',
              },
            ],
            steps: [
              {
                reasoning: '"Interpret" means Read what graph shows.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Interpret** = Read what graph shows.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Most" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Lowest bar.",
              },
              {
                id: "b",
                text: "Difference between bars.",
              },
              {
                id: "c",
                text: "Add all bars.",
              },
              {
                id: "d",
                text: "Highest bar.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Most" means Highest bar.',
              },
            ],
            steps: [
              {
                reasoning: '"Most" means Highest bar.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Most** = Highest bar.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-interpret-graphs-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Least" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Difference between bars.",
              },
              {
                id: "b",
                text: "Lowest bar.",
              },
              {
                id: "c",
                text: "Add all bars.",
              },
              {
                id: "d",
                text: "Numbers on side.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Least" means Lowest bar.',
              },
            ],
            steps: [
              {
                reasoning: '"Least" means Lowest bar.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Least** = Lowest bar.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-interpret-graphs-qf1",
          difficulty: "core",
          totalMarks: 2,
          stem: "The bar graph shows fruit sold. How many more apples were sold than grapes?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 10.200000000000001], y: [-1.6, 13.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 12.5] },
              { t: "segment", from: [0, 0], to: [10, 0] },
              { t: "segment", from: [-0.08, 3], to: [0.08, 3] },
              { t: "label", at: [-0.25, 3], text: "3", anchor: "end" },
              { t: "segment", from: [-0.08, 6], to: [0.08, 6] },
              { t: "label", at: [-0.25, 6], text: "6", anchor: "end" },
              { t: "segment", from: [-0.08, 9], to: [0.08, 9] },
              { t: "label", at: [-0.25, 9], text: "9", anchor: "end" },
              { t: "segment", from: [-0.08, 12], to: [0.08, 12] },
              { t: "label", at: [-0.25, 12], text: "12", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 12],
                  [1.4, 12],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 12.35], text: "12", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Apples",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 9],
                  [3.4, 9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 9.35], text: "9", anchor: "middle" },
              {
                t: "label",
                at: [3.95, -0.55],
                text: "Bananas",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 7],
                  [5.4, 7],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 7.35], text: "7", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Grapes",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 10],
                  [7.4, 10],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 10.35], text: "10", anchor: "middle" },
              {
                t: "label",
                at: [7.95, -0.55],
                text: "Oranges",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Difference", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interpreting a bar graph",
                statement:
                  "'How many more' means subtract the smaller bar from the larger.",
              },
            ],
            steps: [
              {
                reasoning: "Apples = 12, Grapes = 7.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$12 - 7 = 5$ more apples.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Subtracting in the wrong order or comparing apples with oranges.",
            ],
          },
        },
        {
          id: "m3-u7-interpret-graphs-qf2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bar graph shows favourite seasons. How many students were surveyed altogether?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 10.200000000000001], y: [-1.6, 11.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 10.5] },
              { t: "segment", from: [0, 0], to: [10, 0] },
              { t: "segment", from: [-0.08, 2], to: [0.08, 2] },
              { t: "label", at: [-0.25, 2], text: "2", anchor: "end" },
              { t: "segment", from: [-0.08, 4], to: [0.08, 4] },
              { t: "label", at: [-0.25, 4], text: "4", anchor: "end" },
              { t: "segment", from: [-0.08, 6], to: [0.08, 6] },
              { t: "label", at: [-0.25, 6], text: "6", anchor: "end" },
              { t: "segment", from: [-0.08, 8], to: [0.08, 8] },
              { t: "label", at: [-0.25, 8], text: "8", anchor: "end" },
              { t: "segment", from: [-0.08, 10], to: [0.08, 10] },
              { t: "label", at: [-0.25, 10], text: "10", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 6],
                  [1.4, 6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 6.35], text: "6", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Spring",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 10],
                  [3.4, 10],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 10.35], text: "10", anchor: "middle" },
              {
                t: "label",
                at: [3.95, -0.55],
                text: "Summer",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 8],
                  [5.4, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 8.35], text: "8", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Autumn",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 5],
                  [7.4, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 5.35], text: "5", anchor: "middle" },
              {
                t: "label",
                at: [7.95, -0.55],
                text: "Winter",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total", answer: 29 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Total from a bar graph",
                statement: "Add all four bar heights: $6 + 10 + 8 + 5$.",
              },
            ],
            steps: [
              {
                reasoning: "$6 + 10 + 8 + 5 = 29$ students.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "29",
            commonErrors: ["Reading only the tallest bar (10) as the total."],
          },
        },
      ],
    },
  ],
};

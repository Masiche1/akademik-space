import type { Lesson } from "../../../types.ts";

export const lesson72: Lesson = {
  id: "m3-u7-lesson-7-2",
  code: "7-2",
  title: "Making Bar Graphs",
  goal: "I CAN make a bar graph from data.",
  standards: ["3.MD.B.3"],
  vocabulary: [
    { term: "Bar graph", definition: "Graph using bars." },
    { term: "Bar", definition: "Shows count." },
    { term: "Scale", definition: "Numbers on side." },
    { term: "Axis", definition: "The lines of graph." },
    { term: "Label", definition: "Names categories." },
    { term: "Title", definition: "What graph shows." },
    { term: "Height", definition: "Bar length." },
    { term: "Equal", definition: "Same scale." },
  ],
  concepts: [
    {
      id: "m3-u7-bar-graphs",
      title: "Making bar graphs",
      skill: "Create a bar graph from collected data.",
      lesson: {
        sections: [
          {
            heading: "Parts of a bar graph",
            body: "A **bar graph** has a **title**, **labels** (categories), a **scale** (numbers), and **bars** where each bar's **height** shows the count.",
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
              caption:
                "Bar graph of favorite fruit — title, labels, scale and bars.",
            },
          },
          {
            heading: "How to make one",
            body: "Draw axes, label categories, choose a **scale** (e.g., 1 square = 1 count), and draw bars to the right **height** for each category.",
          },
        ],
        keyFormulas: [
          { name: "Bar graph", statement: "Title + labels + scale + bars." },
          { name: "Bar height", statement: "Height = count." },
        ],
        workedExample: {
          problem:
            "Data: apples 8, bananas 5, grapes 3. Describe how to make a bar graph.",
          solution:
            "Title: 'Favorite Fruit'. Labels: apples, bananas, grapes. Scale: 1 square = 1. Bars: 8, 5, 3 high.",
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
            caption:
              "Each bar height shows the count; read it against the scale.",
          },
        },
      },
      questions: [
        {
          id: "m3-u7-bar-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The height of a bar shows...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the category name",
              },
              {
                id: "b",
                text: "the number or amount",
              },
              {
                id: "c",
                text: "the color",
              },
              {
                id: "d",
                text: "the date",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Height = count.",
              },
            ],
            steps: [
              {
                reasoning: "Height = count.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the number",
            commonErrors: ["Confuses with label."],
          },
        },
        {
          id: "m3-u7-bar-graphs-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The 'scale' on a bar graph is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the title",
              },
              {
                id: "b",
                text: "the numbers on the side",
              },
              {
                id: "c",
                text: "the bars",
              },
              {
                id: "d",
                text: "the labels",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Scale = numbers on axis.",
              },
            ],
            steps: [
              {
                reasoning: "Scale = numbers on axis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the numbers",
            commonErrors: ["Confuses with title."],
          },
        },
        {
          id: "m3-u7-bar-graphs-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data: cats 12, dogs 9, fish 4. If scale is 1 square = 2 animals, how tall is the cats bar? (Write just the number of squares)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "12 / 2 = 6 squares.",
              },
            ],
            steps: [
              {
                reasoning: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Wrong height."],
          },
        },
        {
          id: "m3-u7-bar-graphs-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data: red 7, blue 5, green 9. How many total votes? (Write just the number)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 21,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "reasoning",
                statement: "7 + 5 + 9 = 21.",
              },
            ],
            steps: [
              {
                reasoning: "21",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "21",
            commonErrors: ["Wrong total."],
          },
        },
        {
          id: "m3-u7-bar-graphs-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Draw a bar graph for data: math 15, science 12, art 8. Label all parts.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Bar graph",
                statement: "Draw + label.",
              },
            ],
            steps: [
              {
                reasoning: "Draws bars correctly.",
                marks: 1,
                markCode: "M1",
              },
              {
                reasoning: "Labels all parts.",
                marks: 1,
                markCode: "M1",
              },
            ],
            finalAnswer: "**Bars: 15, 12, 8 with title, labels, scale**",
            commonErrors: ["Wrong bars.", "Missing labels."],
          },
        },
        {
          id: "m3-u7-bar-graphs-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Bar graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Shows count.",
              },
              {
                id: "b",
                text: "Graph using bars.",
              },
              {
                id: "c",
                text: "Numbers on side.",
              },
              {
                id: "d",
                text: "The lines of graph.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Bar graph" means Graph using bars.',
              },
            ],
            steps: [
              {
                reasoning: '"Bar graph" means Graph using bars.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Bar graph** = Graph using bars.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-bar-graphs-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Bar" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Numbers on side.",
              },
              {
                id: "b",
                text: "The lines of graph.",
              },
              {
                id: "c",
                text: "Names categories.",
              },
              {
                id: "d",
                text: "Shows count.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Bar" means Shows count.',
              },
            ],
            steps: [
              {
                reasoning: '"Bar" means Shows count.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Bar** = Shows count.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-bar-graphs-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Scale" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The lines of graph.",
              },
              {
                id: "b",
                text: "Numbers on side.",
              },
              {
                id: "c",
                text: "Names categories.",
              },
              {
                id: "d",
                text: "What graph shows.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Scale" means Numbers on side.',
              },
            ],
            steps: [
              {
                reasoning: '"Scale" means Numbers on side.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Scale** = Numbers on side.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-bar-graphs-qf1",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bar graph shows pets chosen by students. How many students chose a dog?",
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
                  [2.5, 9],
                  [1.4, 9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 9.35], text: "9", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Dog", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 7],
                  [3.4, 7],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 7.35], text: "7", anchor: "middle" },
              { t: "label", at: [3.95, -0.55], text: "Cat", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 4],
                  [5.4, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 4.35], text: "4", anchor: "middle" },
              { t: "label", at: [5.95, -0.55], text: "Fish", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 6],
                  [7.4, 6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 6.35], text: "6", anchor: "middle" },
              { t: "label", at: [7.95, -0.55], text: "Bird", anchor: "middle" },
            ],
          },
          response: { type: "numeric", parts: [{ label: "Dogs", answer: 9 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a bar graph",
                statement:
                  "Find the 'Dog' bar and read its height against the scale.",
              },
            ],
            steps: [
              { reasoning: "The Dog bar reaches 9.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "9",
            commonErrors: ["Reading the wrong bar or misreading the scale."],
          },
        },
        {
          id: "m3-u7-bar-graphs-qf2",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The bar graph shows books read. Which category has exactly twice as many books as 'Poetry'?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 10.200000000000001], y: [-1.6, 9.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 8.5] },
              { t: "segment", from: [0, 0], to: [10, 0] },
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
                  [2.5, 4],
                  [1.4, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 4.35], text: "4", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Poetry",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 8],
                  [3.4, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 8.35], text: "8", anchor: "middle" },
              {
                t: "label",
                at: [3.95, -0.55],
                text: "Mystery",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 6],
                  [5.4, 6],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 6.35], text: "6", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Comic",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 7],
                  [7.4, 7],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 7.35], text: "7", anchor: "middle" },
              {
                t: "label",
                at: [7.95, -0.55],
                text: "Science",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mystery" },
              { id: "b", text: "Comic" },
              { id: "c", text: "Science" },
              { id: "d", text: "None" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparing bar heights",
                statement: "Twice 4 is 8; find the bar of height 8.",
              },
            ],
            steps: [
              {
                reasoning: "Mystery has 8 books = $2 \\times 4$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Mystery",
            commonErrors: ["Comparing differences instead of doubling."],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";

export const lesson75: Lesson = {
  id: "m3-u7-lesson-7-5",
  code: "7-5",
  title: "Data Review",
  goal: "I CAN collect, graph and interpret data.",
  standards: ["3.MD.B.3", "3.MD.B.4"],
  vocabulary: [
    { term: "Data", definition: "Collected information." },
    { term: "Survey", definition: "Ask questions." },
    { term: "Table", definition: "Organized data." },
    { term: "Bar graph", definition: "Graph using bars." },
    { term: "Interpret", definition: "Read graph." },
    { term: "Most", definition: "Highest bar." },
    { term: "Least", definition: "Lowest bar." },
    { term: "Total", definition: "Add all." },
  ],
  concepts: [
    {
      id: "m3-u7-data-review",
      title: "Data review",
      skill: "Combine collecting, graphing and interpreting data.",
      lesson: {
        sections: [
          {
            heading: "All data skills",
            body: "Collect data through **surveys**, organize in **tables**, make **bar graphs**, and **interpret** them to answer questions.",
            figure: {
              kind: "geometry",
              view: { x: [-1.2, 8.200000000000001], y: [-1.6, 11.6] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 10.5] },
                { t: "segment", from: [0, 0], to: [8, 0] },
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
                    [2.5, 7],
                    [1.4, 7],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.95, 7.35], text: "7", anchor: "middle" },
                {
                  t: "label",
                  at: [1.95, -0.55],
                  text: "Red",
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
                  text: "Blue",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [5.4, 0],
                    [6.5, 0],
                    [6.5, 9],
                    [5.4, 9],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [5.95, 9.35], text: "9", anchor: "middle" },
                {
                  t: "label",
                  at: [5.95, -0.55],
                  text: "Green",
                  anchor: "middle",
                },
              ],
              caption: "Collect data → table → graph → interpret.",
            },
          },
          {
            heading: "Put it together",
            body: "Do a complete data investigation.",
          },
        ],
        keyFormulas: [
          {
            name: "Data",
            statement: "Collect + table + graph + interpret = all skills.",
          },
        ],
        workedExample: {
          problem:
            "Do a complete data investigation: survey, table, graph, interpret.",
          solution: "All data skills = complete understanding.",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 8.200000000000001], y: [-1.6, 11.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 10.5] },
              { t: "segment", from: [0, 0], to: [8, 0] },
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
                  [2.5, 7],
                  [1.4, 7],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 7.35], text: "7", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Red", anchor: "middle" },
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
              { t: "label", at: [3.95, -0.55], text: "Blue", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 9],
                  [5.4, 9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 9.35], text: "9", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Green",
                anchor: "middle",
              },
            ],
            caption: "Green is most popular; total is 21.",
          },
        },
      },
      questions: [
        {
          id: "m3-u7-data-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only surveys",
              },
              {
                id: "b",
                text: "collect, table, graph, interpret",
              },
              {
                id: "c",
                text: "only graphs",
              },
              {
                id: "d",
                text: "only tables",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All data skills.",
              },
            ],
            steps: [
              {
                reasoning: "All data skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**all skills**",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m3-u7-data-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Survey classmates about favorite fruit, make a table, draw a bar graph, and answer two questions about the data.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [
                  ["skill", "All data", "Survey + table + graph + interpret."],
                ],
              },
            ],
            steps: [
              {
                reasoning: [
                  ["skill", "All data", "Survey + table + graph + interpret."],
                ],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all four.",
                marks: 1,
                markCode: "M1",
              },
            ],
            commonErrors: ["**Complete data investigation**"],
          },
        },
        {
          id: "m3-u7-data-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The tallest bar on a graph shows...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the least",
              },
              {
                id: "b",
                text: "the most",
              },
              {
                id: "c",
                text: "the total",
              },
              {
                id: "d",
                text: "nothing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Tallest = most.",
              },
            ],
            steps: [
              {
                reasoning: "Tallest = most.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the most",
            commonErrors: ["Picks wrong bar."],
          },
        },
        {
          id: "m3-u7-data-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Data" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Ask questions.",
              },
              {
                id: "b",
                text: "Collected information.",
              },
              {
                id: "c",
                text: "Organized data.",
              },
              {
                id: "d",
                text: "Graph using bars.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Data" means Collected information.',
              },
            ],
            steps: [
              {
                reasoning: '"Data" means Collected information.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Data** = Collected information.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-data-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Survey" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Organized data.",
              },
              {
                id: "b",
                text: "Graph using bars.",
              },
              {
                id: "c",
                text: "Read graph.",
              },
              {
                id: "d",
                text: "Ask questions.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Survey" means Ask questions.',
              },
            ],
            steps: [
              {
                reasoning: '"Survey" means Ask questions.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Survey** = Ask questions.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-data-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Table" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Graph using bars.",
              },
              {
                id: "b",
                text: "Organized data.",
              },
              {
                id: "c",
                text: "Read graph.",
              },
              {
                id: "d",
                text: "Highest bar.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Table" means Organized data.',
              },
            ],
            steps: [
              {
                reasoning: '"Table" means Organized data.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Table** = Organized data.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-data-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Bar graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Read graph.",
              },
              {
                id: "b",
                text: "Highest bar.",
              },
              {
                id: "c",
                text: "Lowest bar.",
              },
              {
                id: "d",
                text: "Graph using bars.",
              },
            ],
            correctChoiceId: "d",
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
          id: "m3-u7-data-review-q8",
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
                text: "Read graph.",
              },
              {
                id: "c",
                text: "Lowest bar.",
              },
              {
                id: "d",
                text: "Add all.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Interpret" means Read graph.',
              },
            ],
            steps: [
              {
                reasoning: '"Interpret" means Read graph.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Interpret** = Read graph.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m3-u7-data-review-qf1",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bar graph shows items sold. Which item sold the most?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 10.200000000000001], y: [-1.6, 26.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 25.5] },
              { t: "segment", from: [0, 0], to: [10, 0] },
              { t: "segment", from: [-0.08, 5], to: [0.08, 5] },
              { t: "label", at: [-0.25, 5], text: "5", anchor: "end" },
              { t: "segment", from: [-0.08, 10], to: [0.08, 10] },
              { t: "label", at: [-0.25, 10], text: "10", anchor: "end" },
              { t: "segment", from: [-0.08, 15], to: [0.08, 15] },
              { t: "label", at: [-0.25, 15], text: "15", anchor: "end" },
              { t: "segment", from: [-0.08, 20], to: [0.08, 20] },
              { t: "label", at: [-0.25, 20], text: "20", anchor: "end" },
              { t: "segment", from: [-0.08, 25], to: [0.08, 25] },
              { t: "label", at: [-0.25, 25], text: "25", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 15],
                  [1.4, 15],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 15.35], text: "15", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Pencils",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 22],
                  [3.4, 22],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 22.35], text: "22", anchor: "middle" },
              { t: "label", at: [3.95, -0.55], text: "Pens", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 18],
                  [5.4, 18],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 18.35], text: "18", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Rulers",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 12],
                  [7.4, 12],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 12.35], text: "12", anchor: "middle" },
              {
                t: "label",
                at: [7.95, -0.55],
                text: "Erasers",
                anchor: "middle",
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pencils" },
              { id: "b", text: "Pens" },
              { id: "c", text: "Rulers" },
              { id: "d", text: "Erasers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a bar graph",
                statement:
                  "The tallest bar shows the greatest value: Pens at 22.",
              },
            ],
            steps: [
              {
                reasoning: "Pens has the tallest bar (22).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Pens",
            commonErrors: [
              "Picking the longest label instead of the tallest bar.",
            ],
          },
        },
        {
          id: "m3-u7-data-review-qf2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The table shows data collected in a survey. What is the total number of responses?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Survey results",
                columns: ["Choice", "Responses"],
                rows: [
                  ["Yes", "14"],
                  ["No", "9"],
                  ["Not sure", "5"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total", answer: 28 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Total from a table",
                statement: "Add all categories: $14 + 9 + 5$.",
              },
            ],
            steps: [
              {
                reasoning: "$14 + 9 + 5 = 28$ responses.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "28",
            commonErrors: ["Adding only two rows."],
          },
        },
      ],
    },
  ],
};

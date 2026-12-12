import type { Lesson } from "../../../types.ts";

export const lesson73: Lesson = {
  id: "m5-u7-lesson-7-3",
  code: "7-3",
  title: "Data Interpretation",
  goal: "I CAN interpret data from graphs and tables.",
  standards: ["5.MD.B.2"],
  vocabulary: [
    { term: "Data", definition: "Information." },
    { term: "Graph", definition: "Visual display." },
    { term: "Table", definition: "Organized data." },
    { term: "Interpret", definition: "Read meaning." },
    { term: "Compare", definition: "See differences." },
    { term: "Analyze", definition: "Study carefully." },
    { term: "Conclusion", definition: "What it shows." },
    { term: "Evidence", definition: "Supporting data." },
  ],
  concepts: [
    {
      id: "m5-u7-data-interpretation",
      title: "Data interpretation",
      skill:
        "Interpret data from line plots, graphs and tables to draw conclusions.",
      lesson: {
        sections: [
          {
            heading: "Read the data",
            body: "**Interpret** means figuring out what the data **means** — not just reading numbers, but understanding **patterns**, **comparisons**, and **conclusions**.",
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
                    [2.5, 12],
                    [1.4, 12],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.95, 12.35], text: "12", anchor: "middle" },
                {
                  t: "label",
                  at: [1.95, -0.55],
                  text: "Jan",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [3.4, 0],
                    [4.5, 0],
                    [4.5, 15],
                    [3.4, 15],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [3.95, 15.35], text: "15", anchor: "middle" },
                {
                  t: "label",
                  at: [3.95, -0.55],
                  text: "Feb",
                  anchor: "middle",
                },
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
                  text: "Mar",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [7.4, 0],
                    [8.5, 0],
                    [8.5, 21],
                    [7.4, 21],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [7.95, 21.35], text: "21", anchor: "middle" },
                {
                  t: "label",
                  at: [7.95, -0.55],
                  text: "Apr",
                  anchor: "middle",
                },
              ],
              caption:
                "Interpreting data: read values, find patterns, draw conclusions.",
            },
          },
          {
            heading: "Example",
            body: "A line plot shows most students scored 7/10 on a quiz; a few scored 10/10. Conclusion: most students did well but some need help.",
          },
        ],
        keyFormulas: [
          { name: "Interpret", statement: "Data -> patterns -> conclusions." },
        ],
        workedExample: {
          problem:
            "A graph shows sales increasing each month. What can you conclude?",
          solution: "Sales are **growing** — the business is improving.",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 10.200000000000001], y: [-1.6, 36.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 35.5] },
              { t: "segment", from: [0, 0], to: [10, 0] },
              { t: "segment", from: [-0.08, 7], to: [0.08, 7] },
              { t: "label", at: [-0.25, 7], text: "7", anchor: "end" },
              { t: "segment", from: [-0.08, 14], to: [0.08, 14] },
              { t: "label", at: [-0.25, 14], text: "14", anchor: "end" },
              { t: "segment", from: [-0.08, 21], to: [0.08, 21] },
              { t: "label", at: [-0.25, 21], text: "21", anchor: "end" },
              { t: "segment", from: [-0.08, 28], to: [0.08, 28] },
              { t: "label", at: [-0.25, 28], text: "28", anchor: "end" },
              { t: "segment", from: [-0.08, 35], to: [0.08, 35] },
              { t: "label", at: [-0.25, 35], text: "35", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 20],
                  [1.4, 20],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 20.35], text: "20", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Q1", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 25],
                  [3.4, 25],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 25.35], text: "25", anchor: "middle" },
              { t: "label", at: [3.95, -0.55], text: "Q2", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 30],
                  [5.4, 30],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 30.35], text: "30", anchor: "middle" },
              { t: "label", at: [5.95, -0.55], text: "Q3", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 35],
                  [7.4, 35],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 35.35], text: "35", anchor: "middle" },
              { t: "label", at: [7.95, -0.55], text: "Q4", anchor: "middle" },
            ],
            caption: "Sales grow every quarter — the business is improving.",
          },
        },
      },
      questions: [
        {
          id: "m5-u7-data-interpretation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Interpreting data' means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "reading numbers",
              },
              {
                id: "b",
                text: "understanding what the data means",
              },
              {
                id: "c",
                text: "counting",
              },
              {
                id: "d",
                text: "drawing",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Understand meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Understand meaning.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "understanding what the data means",
            commonErrors: ["Just reads numbers."],
          },
        },
        {
          id: "m5-u7-data-interpretation-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'conclusion' from data is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a guess",
              },
              {
                id: "b",
                text: "what the data shows",
              },
              {
                id: "c",
                text: "a question",
              },
              {
                id: "d",
                text: "an opinion",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Conclusion = what data shows.",
              },
            ],
            steps: [
              {
                reasoning: "Conclusion = what data shows.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "what the data shows",
            commonErrors: ["Guesses instead."],
          },
        },
        {
          id: "m5-u7-data-interpretation-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Look at a line plot or graph. State one conclusion and cite the data that supports it.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interpret",
                statement: "Conclusion + data.",
              },
            ],
            steps: [
              {
                reasoning: "States conclusion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cites data.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Most students scored 8/10 (mode); few scored below 5 (outliers).'**",
            commonErrors: ["No conclusion.", "No data."],
          },
        },
        {
          id: "m5-u7-data-interpretation-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When interpreting data, you should...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "ignore patterns",
              },
              {
                id: "b",
                text: "look for trends and comparisons",
              },
              {
                id: "c",
                text: "only read one point",
              },
              {
                id: "d",
                text: "guess",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Look for trends/comparisons.",
              },
            ],
            steps: [
              {
                reasoning: "Look for trends/comparisons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "look for trends and comparisons",
            commonErrors: ["Ignores patterns."],
          },
        },
        {
          id: "m5-u7-data-interpretation-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare two data sets. Which shows more variation? Explain using specific values.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interpret",
                statement: "Comparison + variation.",
              },
            ],
            steps: [
              {
                reasoning: "Compares data sets.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains variation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Set A: 5,6,7,8,9 (low variation); Set B: 1,5,9,3,7 (high variation).'**",
            commonErrors: ["Cannot compare.", "No variation explanation."],
          },
        },
        {
          id: "m5-u7-data-interpretation-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Data" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Visual display.",
              },
              {
                id: "b",
                text: "Information.",
              },
              {
                id: "c",
                text: "Organized data.",
              },
              {
                id: "d",
                text: "Read meaning.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Data" means Information.',
              },
            ],
            steps: [
              {
                reasoning: '"Data" means Information.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Data** = Information.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-data-interpretation-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Organized data.",
              },
              {
                id: "b",
                text: "Read meaning.",
              },
              {
                id: "c",
                text: "See differences.",
              },
              {
                id: "d",
                text: "Visual display.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Graph" means Visual display.',
              },
            ],
            steps: [
              {
                reasoning: '"Graph" means Visual display.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Graph** = Visual display.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-data-interpretation-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Table" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Read meaning.",
              },
              {
                id: "b",
                text: "Organized data.",
              },
              {
                id: "c",
                text: "See differences.",
              },
              {
                id: "d",
                text: "Study carefully.",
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
          id: "m5-u7-data-interpretation-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bar graph shows quiz scores for five students: 6, 8, 7, 9, 10. Which score is highest?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 12.200000000000001], y: [-1.6, 11.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 10.5] },
              { t: "segment", from: [0, 0], to: [12, 0] },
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
              { t: "label", at: [1.95, -0.55], text: "A", anchor: "middle" },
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
              { t: "label", at: [3.95, -0.55], text: "B", anchor: "middle" },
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
              { t: "label", at: [5.95, -0.55], text: "C", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 9],
                  [7.4, 9],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 9.35], text: "9", anchor: "middle" },
              { t: "label", at: [7.95, -0.55], text: "D", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [9.4, 0],
                  [10.5, 0],
                  [10.5, 10],
                  [9.4, 10],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [9.950000000000001, 10.35],
                text: "10",
                anchor: "middle",
              },
              {
                t: "label",
                at: [9.950000000000001, -0.55],
                text: "E",
                anchor: "middle",
              },
            ],
            caption: "The tallest bar is the highest value.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "8" },
              { id: "c", text: "9" },
              { id: "d", text: "10" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Read a bar graph",
                statement: "Find the tallest bar and read its value label.",
              },
            ],
            steps: [
              {
                reasoning: "Student E's bar reaches 10 — the highest score.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 10",
            commonErrors: [
              "Reading the last category label instead of the tallest bar.",
            ],
          },
        },
        {
          id: "m5-u7-data-interpretation-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The bar graph shows monthly sales: 12, 15, 18, 21. What is the total sales for the four months?",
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
                  [2.5, 12],
                  [1.4, 12],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 12.35], text: "12", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Jan", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 15],
                  [3.4, 15],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 15.35], text: "15", anchor: "middle" },
              { t: "label", at: [3.95, -0.55], text: "Feb", anchor: "middle" },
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
              { t: "label", at: [5.95, -0.55], text: "Mar", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [7.4, 0],
                  [8.5, 0],
                  [8.5, 21],
                  [7.4, 21],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [7.95, 21.35], text: "21", anchor: "middle" },
              { t: "label", at: [7.95, -0.55], text: "Apr", anchor: "middle" },
            ],
            caption: "Add all bar values for a total.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total", answer: 66 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Total from a graph",
                statement: "$12+15+18+21=66$.",
              },
            ],
            steps: [
              {
                reasoning: "$12+15=27$, $+18=45$, $+21=66$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "66",
            commonErrors: [
              "Reporting the highest month (21) instead of the total.",
            ],
          },
        },
      ],
    },
  ],
};

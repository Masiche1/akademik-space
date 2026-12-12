import type { Lesson } from "../../../types.ts";

export const lesson74: Lesson = {
  id: "m5-u7-lesson-7-4",
  code: "7-4",
  title: "Graph Reading",
  goal: "I CAN read and interpret various types of graphs.",
  standards: ["5.MD.B.2"],
  vocabulary: [
    { term: "Graph", definition: "Visual display of data." },
    { term: "Bar graph", definition: "Compare categories." },
    { term: "Line graph", definition: "Show change over time." },
    { term: "Picture graph", definition: "Use pictures for data." },
    { term: "Axis", definition: "Number line on graph." },
    { term: "Scale", definition: "What numbers mean." },
    { term: "Trend", definition: "Pattern over time." },
    { term: "Interpret", definition: "Read meaning." },
  ],
  concepts: [
    {
      id: "m5-u7-graph-reading",
      title: "Graph Reading",
      skill: "Read and interpret bar graphs, line graphs and picture graphs.",
      lesson: {
        sections: [
          {
            heading: "Graphs",
            body: "Bar = compare; Line = change; Picture = visual.",
            figure: {
              kind: "geometry",
              view: { x: [-1.2, 8.200000000000001], y: [-1.6, 13.6] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 12.5] },
                { t: "segment", from: [0, 0], to: [8, 0] },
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
                  text: "Oranges",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [5.4, 0],
                    [6.5, 0],
                    [6.5, 12],
                    [5.4, 12],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [5.95, 12.35], text: "12", anchor: "middle" },
                {
                  t: "label",
                  at: [5.95, -0.55],
                  text: "Bananas",
                  anchor: "middle",
                },
              ],
              caption: "Bar graphs compare categories — the tallest bar wins.",
            },
          },
          {
            heading: "Interpreting",
            body: "Read values -> find patterns -> draw conclusions.",
          },
        ],
        keyFormulas: [
          { name: "Graphs", statement: "Bar + line + picture = all types" },
        ],
        workedExample: {
          problem:
            "A bar graph shows 5 categories with heights 3, 7, 4, 9, 6. Which is highest? Total?",
          solution: "Category 4 is highest (9). Total = 3+7+4+9+6 = 29.",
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
                  [2.5, 3],
                  [1.4, 3],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 3.35], text: "3", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "A", anchor: "middle" },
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
              { t: "label", at: [3.95, -0.55], text: "B", anchor: "middle" },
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
                  [10.5, 6],
                  [9.4, 6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [9.950000000000001, 6.35],
                text: "6",
                anchor: "middle",
              },
              {
                t: "label",
                at: [9.950000000000001, -0.55],
                text: "E",
                anchor: "middle",
              },
            ],
            caption: "Category D is highest (9); total $=3+7+4+9+6=29$.",
          },
        },
      },
      questions: [
        {
          id: "m5-u7-graph-reading-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A bar graph is best for...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "showing change over time",
              },
              {
                id: "b",
                text: "comparing categories",
              },
              {
                id: "c",
                text: "showing fractions",
              },
              {
                id: "d",
                text: "plotting points",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Bar graph compares categories.",
              },
            ],
            steps: [
              {
                reasoning: "Bar graph compares categories.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "comparing categories",
            commonErrors: ["Wrong graph type."],
          },
        },
        {
          id: "m5-u7-graph-reading-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A line graph is best for...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "comparing categories",
              },
              {
                id: "b",
                text: "showing change over time",
              },
              {
                id: "c",
                text: "showing pictures",
              },
              {
                id: "d",
                text: "counting objects",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Line graph shows change.",
              },
            ],
            steps: [
              {
                reasoning: "Line graph shows change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "showing change over time",
            commonErrors: ["Wrong graph type."],
          },
        },
        {
          id: "m5-u7-graph-reading-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe what a bar graph and a line graph would each show for monthly rainfall data.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Graphs",
                statement: "Bar: compare months; Line: show trend.",
              },
            ],
            steps: [
              {
                reasoning: "Describes bar graph.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes line graph.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Bar graph: compare rainfall each month. Line graph: show rainfall trend over the year.**",
            commonErrors: ["Cannot describe.", "Confuses graph types."],
          },
        },
        {
          id: "m5-u7-graph-reading-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The axis on a graph is...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the title",
              },
              {
                id: "b",
                text: "the number line",
              },
              {
                id: "c",
                text: "the legend",
              },
              {
                id: "d",
                text: "the color",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Axis = number line.",
              },
            ],
            steps: [
              {
                reasoning: "Axis = number line.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "the number line",
            commonErrors: ["Wrong part."],
          },
        },
        {
          id: "m5-u7-graph-reading-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Create a simple bar graph for data: apples=8, oranges=5, bananas=12. Which fruit is most popular?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Graphs",
                statement: "Bananas most popular.",
              },
            ],
            steps: [
              {
                reasoning: "Creates graph.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identifies most popular.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Bananas (12) are most popular; apples (8) second; oranges (5) least.**",
            commonErrors: ["Cannot create.", "Wrong answer."],
          },
        },
        {
          id: "m5-u7-graph-reading-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Compare categories.",
              },
              {
                id: "b",
                text: "Visual display of data.",
              },
              {
                id: "c",
                text: "Show change over time.",
              },
              {
                id: "d",
                text: "Use pictures for data.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Graph" means Visual display of data.',
              },
            ],
            steps: [
              {
                reasoning: '"Graph" means Visual display of data.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Graph** = Visual display of data.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-graph-reading-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Bar graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Show change over time.",
              },
              {
                id: "b",
                text: "Use pictures for data.",
              },
              {
                id: "c",
                text: "Number line on graph.",
              },
              {
                id: "d",
                text: "Compare categories.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Bar graph" means Compare categories.',
              },
            ],
            steps: [
              {
                reasoning: '"Bar graph" means Compare categories.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Bar graph** = Compare categories.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-graph-reading-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Line graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Use pictures for data.",
              },
              {
                id: "b",
                text: "Show change over time.",
              },
              {
                id: "c",
                text: "Number line on graph.",
              },
              {
                id: "d",
                text: "What numbers mean.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Line graph" means Show change over time.',
              },
            ],
            steps: [
              {
                reasoning: '"Line graph" means Show change over time.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Line graph** = Show change over time.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-graph-reading-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bar graph shows rainfall in cm: Jan 4, Feb 7, Mar 2, Apr 9. Which month had the most rain?",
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
                  [2.5, 4],
                  [1.4, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 4.35], text: "4", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Jan", anchor: "middle" },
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
              { t: "label", at: [3.95, -0.55], text: "Feb", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 2],
                  [5.4, 2],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 2.35], text: "2", anchor: "middle" },
              { t: "label", at: [5.95, -0.55], text: "Mar", anchor: "middle" },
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
              { t: "label", at: [7.95, -0.55], text: "Apr", anchor: "middle" },
            ],
            caption: "Compare bar heights.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "January" },
              { id: "b", text: "February" },
              { id: "c", text: "March" },
              { id: "d", text: "April" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare bars",
                statement: "April's bar reaches 9 — taller than all others.",
              },
            ],
            steps: [
              {
                reasoning: "April had the most rain: 9 cm.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** April",
            commonErrors: [
              "Choosing February because 7 'looks big' without checking April's 9.",
            ],
          },
        },
        {
          id: "m5-u7-graph-reading-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Using the same rainfall graph (4, 7, 2, 9 cm), what is the total rainfall for the four months?",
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
                  [2.5, 4],
                  [1.4, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 4.35], text: "4", anchor: "middle" },
              { t: "label", at: [1.95, -0.55], text: "Jan", anchor: "middle" },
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
              { t: "label", at: [3.95, -0.55], text: "Feb", anchor: "middle" },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 2],
                  [5.4, 2],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 2.35], text: "2", anchor: "middle" },
              { t: "label", at: [5.95, -0.55], text: "Mar", anchor: "middle" },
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
              { t: "label", at: [7.95, -0.55], text: "Apr", anchor: "middle" },
            ],
            caption: "Add every bar.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Total", answer: 22, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Sum the data",
                statement: "$4+7+2+9=22$ cm.",
              },
            ],
            steps: [
              {
                reasoning: "$4+7=11$, $+2=13$, $+9=22$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "22 cm",
            commonErrors: [
              "Adding only three months or reporting the maximum.",
            ],
          },
        },
      ],
    },
  ],
};

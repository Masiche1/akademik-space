import type { Lesson } from "../../../types.ts";

export const lesson85: Lesson = {
  id: "m5-u8-lesson-8-5",
  code: "8-5",
  title: "Review: Data Analysis",
  goal: "I CAN use all data analysis skills.",
  standards: ["5.MD.B.2", "5.G.A.1", "5.G.A.2"],
  vocabulary: [
    { term: "Line plot", definition: "Data on line." },
    { term: "Coordinate graph", definition: "Grid for data." },
    { term: "Interpret", definition: "Read meaning." },
    { term: "Trend", definition: "Pattern." },
    { term: "Frequency", definition: "How many times." },
    { term: "Compare", definition: "See differences." },
    { term: "Conclusion", definition: "What it shows." },
    { term: "Evidence", definition: "Supporting data." },
  ],
  concepts: [
    {
      id: "m5-u8-review-data",
      title: "Data analysis review",
      skill: "Combine line plots, coordinate graphs and interpretation.",
      lesson: {
        sections: [
          {
            heading: "All data skills",
            body: "Create **line plots** with fractions, plot on **coordinate graphs**, and **interpret** data.",
            figure: {
              kind: "geometry",
              view: { x: [-1.2, 8.200000000000001], y: [-1.6, 21.6] },
              elements: [
                { t: "segment", from: [0, 0], to: [0, 20.5] },
                { t: "segment", from: [0, 0], to: [8, 0] },
                { t: "segment", from: [-0.08, 4], to: [0.08, 4] },
                { t: "label", at: [-0.25, 4], text: "4", anchor: "end" },
                { t: "segment", from: [-0.08, 8], to: [0.08, 8] },
                { t: "label", at: [-0.25, 8], text: "8", anchor: "end" },
                { t: "segment", from: [-0.08, 12], to: [0.08, 12] },
                { t: "label", at: [-0.25, 12], text: "12", anchor: "end" },
                { t: "segment", from: [-0.08, 16], to: [0.08, 16] },
                { t: "label", at: [-0.25, 16], text: "16", anchor: "end" },
                { t: "segment", from: [-0.08, 20], to: [0.08, 20] },
                { t: "label", at: [-0.25, 20], text: "20", anchor: "end" },
                { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
                {
                  t: "polygon",
                  points: [
                    [1.4, 0],
                    [2.5, 0],
                    [2.5, 14],
                    [1.4, 14],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.95, 14.35], text: "14", anchor: "middle" },
                {
                  t: "label",
                  at: [1.95, -0.55],
                  text: "Class A",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [3.4, 0],
                    [4.5, 0],
                    [4.5, 18],
                    [3.4, 18],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [3.95, 18.35], text: "18", anchor: "middle" },
                {
                  t: "label",
                  at: [3.95, -0.55],
                  text: "Class B",
                  anchor: "middle",
                },
                {
                  t: "polygon",
                  points: [
                    [5.4, 0],
                    [6.5, 0],
                    [6.5, 16],
                    [5.4, 16],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [5.95, 16.35], text: "16", anchor: "middle" },
                {
                  t: "label",
                  at: [5.95, -0.55],
                  text: "Class C",
                  anchor: "middle",
                },
              ],
              caption:
                "Data analysis review: line plots, coordinate graphs, interpretation.",
            },
          },
          {
            heading: "Put it together",
            body: "Use all data skills for analysis.",
          },
        ],
        keyFormulas: [
          {
            name: "Data",
            statement: "Line plots + graphs + interpret = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all data skills.",
          solution: "All skills = complete understanding.",
          figure: {
            kind: "geometry",
            view: { x: [-0.9, 1.9], y: [-1.8, 2.6] },
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [1, 0],
                ],
              },
              { t: "segment", from: [0, -0.16], to: [0, 0.16] },
              { t: "segment", from: [0.25, -0.16], to: [0.25, 0.16] },
              { t: "segment", from: [0.5, -0.16], to: [0.5, 0.16] },
              { t: "segment", from: [0.75, -0.16], to: [0.75, 0.16] },
              { t: "segment", from: [1, -0.16], to: [1, 0.16] },
              { t: "label", at: [0, -0.62], text: "0", anchor: "middle" },
              {
                t: "label",
                at: [0.25, -0.62],
                text: "\\frac{1}{4}",
                anchor: "middle",
              },
              {
                t: "label",
                at: [0.5, -0.62],
                text: "\\frac{1}{2}",
                anchor: "middle",
              },
              {
                t: "label",
                at: [0.75, -0.62],
                text: "\\frac{3}{4}",
                anchor: "middle",
              },
              { t: "label", at: [1, -0.62], text: "1", anchor: "middle" },
              { t: "segment", from: [0.25, 0.28], to: [0.25, 0.52] },
              { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
              { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
              {
                t: "segment",
                from: [0.5, 1.12],
                to: [0.5, 1.3599999999999999],
              },
              { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
            ],
            caption: "All data skills: create plots, graph points, interpret.",
          },
        },
      },
      questions: [
        {
          id: "m5-u8-review-data-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only line plots",
              },
              {
                id: "b",
                text: "line plots, graphs, interpret",
              },
              {
                id: "c",
                text: "only graphs",
              },
              {
                id: "d",
                text: "only interpret",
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
            finalAnswer: "line plots, graphs, interpret",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m5-u8-review-data-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Create a line plot, plot points on a coordinate graph, and interpret what the data shows.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All data", "All three skills."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All data", "All three skills."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Line plot with marks; graph points; trend: increasing.'**",
            ],
          },
        },
        {
          id: "m5-u8-review-data-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Data analysis helps us...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "nothing",
              },
              {
                id: "b",
                text: "understand patterns and make decisions",
              },
              {
                id: "c",
                text: "only math",
              },
              {
                id: "d",
                text: "only school",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Understand patterns/decisions.",
              },
            ],
            steps: [
              {
                reasoning: "Understand patterns/decisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "understand patterns and make decisions",
            commonErrors: ["Thinks it's useless."],
          },
        },
        {
          id: "m5-u8-review-data-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Line plot" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Grid for data.",
              },
              {
                id: "b",
                text: "Data on line.",
              },
              {
                id: "c",
                text: "Read meaning.",
              },
              {
                id: "d",
                text: "Pattern.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Line plot" means Data on line.',
              },
            ],
            steps: [
              {
                reasoning: '"Line plot" means Data on line.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Line plot** = Data on line.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-data-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Coordinate graph" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Read meaning.",
              },
              {
                id: "b",
                text: "Pattern.",
              },
              {
                id: "c",
                text: "How many times.",
              },
              {
                id: "d",
                text: "Grid for data.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Coordinate graph" means Grid for data.',
              },
            ],
            steps: [
              {
                reasoning: '"Coordinate graph" means Grid for data.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Coordinate graph** = Grid for data.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-data-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Interpret" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Pattern.",
              },
              {
                id: "b",
                text: "Read meaning.",
              },
              {
                id: "c",
                text: "How many times.",
              },
              {
                id: "d",
                text: "See differences.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Interpret" means Read meaning.',
              },
            ],
            steps: [
              {
                reasoning: '"Interpret" means Read meaning.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Interpret** = Read meaning.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-data-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Trend" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How many times.",
              },
              {
                id: "b",
                text: "See differences.",
              },
              {
                id: "c",
                text: "What it shows.",
              },
              {
                id: "d",
                text: "Pattern.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Trend" means Pattern.',
              },
            ],
            steps: [
              {
                reasoning: '"Trend" means Pattern.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Trend** = Pattern.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-data-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Frequency" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "See differences.",
              },
              {
                id: "b",
                text: "How many times.",
              },
              {
                id: "c",
                text: "What it shows.",
              },
              {
                id: "d",
                text: "Supporting data.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Frequency" means How many times.',
              },
            ],
            steps: [
              {
                reasoning: '"Frequency" means How many times.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Frequency** = How many times.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u8-review-data-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bar graph shows scores for three classes: A=14, B=18, C=16. Which class scored highest?",
          figure: {
            kind: "geometry",
            view: { x: [-1.2, 8.200000000000001], y: [-1.6, 21.6] },
            elements: [
              { t: "segment", from: [0, 0], to: [0, 20.5] },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "segment", from: [-0.08, 4], to: [0.08, 4] },
              { t: "label", at: [-0.25, 4], text: "4", anchor: "end" },
              { t: "segment", from: [-0.08, 8], to: [0.08, 8] },
              { t: "label", at: [-0.25, 8], text: "8", anchor: "end" },
              { t: "segment", from: [-0.08, 12], to: [0.08, 12] },
              { t: "label", at: [-0.25, 12], text: "12", anchor: "end" },
              { t: "segment", from: [-0.08, 16], to: [0.08, 16] },
              { t: "label", at: [-0.25, 16], text: "16", anchor: "end" },
              { t: "segment", from: [-0.08, 20], to: [0.08, 20] },
              { t: "label", at: [-0.25, 20], text: "20", anchor: "end" },
              { t: "label", at: [-0.25, 0], text: "0", anchor: "end" },
              {
                t: "polygon",
                points: [
                  [1.4, 0],
                  [2.5, 0],
                  [2.5, 14],
                  [1.4, 14],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.95, 14.35], text: "14", anchor: "middle" },
              {
                t: "label",
                at: [1.95, -0.55],
                text: "Class A",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [3.4, 0],
                  [4.5, 0],
                  [4.5, 18],
                  [3.4, 18],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [3.95, 18.35], text: "18", anchor: "middle" },
              {
                t: "label",
                at: [3.95, -0.55],
                text: "Class B",
                anchor: "middle",
              },
              {
                t: "polygon",
                points: [
                  [5.4, 0],
                  [6.5, 0],
                  [6.5, 16],
                  [5.4, 16],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [5.95, 16.35], text: "16", anchor: "middle" },
              {
                t: "label",
                at: [5.95, -0.55],
                text: "Class C",
                anchor: "middle",
              },
            ],
            caption: "Tallest bar = highest score.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Class A" },
              { id: "b", text: "Class B" },
              { id: "c", text: "Class C" },
              { id: "d", text: "All equal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Compare bars",
                statement: "Class B's bar reaches 18 — the highest.",
              },
            ],
            steps: [
              {
                reasoning: "Class B scored highest with 18.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Class B",
            commonErrors: ["Picking Class A because it is listed first."],
          },
        },
        {
          id: "m5-u8-review-data-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The line plot shows data at $\\frac{1}{4}$ once, $\\frac{1}{2}$ three times and $\\frac{3}{4}$ once. How many data points are there?",
          figure: {
            kind: "geometry",
            view: { x: [-0.9, 1.9], y: [-1.8, 2.6] },
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [1, 0],
                ],
              },
              { t: "segment", from: [0, -0.16], to: [0, 0.16] },
              { t: "segment", from: [0.25, -0.16], to: [0.25, 0.16] },
              { t: "segment", from: [0.5, -0.16], to: [0.5, 0.16] },
              { t: "segment", from: [0.75, -0.16], to: [0.75, 0.16] },
              { t: "segment", from: [1, -0.16], to: [1, 0.16] },
              { t: "label", at: [0, -0.62], text: "0", anchor: "middle" },
              {
                t: "label",
                at: [0.25, -0.62],
                text: "\\frac{1}{4}",
                anchor: "middle",
              },
              {
                t: "label",
                at: [0.5, -0.62],
                text: "\\frac{1}{2}",
                anchor: "middle",
              },
              {
                t: "label",
                at: [0.75, -0.62],
                text: "\\frac{3}{4}",
                anchor: "middle",
              },
              { t: "label", at: [1, -0.62], text: "1", anchor: "middle" },
              { t: "segment", from: [0.25, 0.28], to: [0.25, 0.52] },
              { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
              { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
              {
                t: "segment",
                from: [0.5, 1.12],
                to: [0.5, 1.3599999999999999],
              },
              { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
            ],
            caption: "Count every mark.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Data points", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count marks",
                statement: "$1+3+1=5$ data points.",
              },
            ],
            steps: [
              { reasoning: "$1+3+1=5$ marks total.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "5",
            commonErrors: ["Counting 3 distinct fractions instead of 5 marks."],
          },
        },
      ],
    },
  ],
};

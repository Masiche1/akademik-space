import type { Lesson } from "../../../types.ts";

export const lesson75: Lesson = {
  id: "m5-u7-lesson-7-5",
  code: "7-5",
  title: "Data Analysis Review",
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
      id: "m5-u7-data-review",
      title: "Data analysis review",
      skill: "Combine line plots, coordinate graphs and interpretation.",
      lesson: {
        sections: [
          {
            heading: "All data skills",
            body: "Create **line plots** with fractions, plot on **coordinate graphs**, and **interpret** data to draw conclusions.",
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
                { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
                { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
                {
                  t: "segment",
                  from: [0.5, 1.12],
                  to: [0.5, 1.3599999999999999],
                },
                { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
              ],
              caption:
                "Data review: line plots with fractions, coordinate graphs, interpretation.",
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
          solution: "All skills = complete data understanding.",
          figure: {
            kind: "geometry",
            grid: true,
            axes: true,
            view: { x: [-1.9, 3.9], y: [-1.9, 30.9] },
            elements: [
              {
                t: "point",
                at: [1, 10],
                label: "(1, 10)",
                labelOffset: [0.4, 0.4],
              },
              {
                t: "point",
                at: [2, 20],
                label: "(2, 20)",
                labelOffset: [0.4, 0.4],
              },
              {
                t: "point",
                at: [3, 30],
                label: "(3, 30)",
                labelOffset: [0.4, 0.4],
              },
            ],
            caption: "All data skills: plot points, spot the trend, conclude.",
          },
        },
      },
      questions: [
        {
          id: "m5-u7-data-review-q1",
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
          id: "m5-u7-data-review-q2",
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
              "**e.g., 'Line plot with marks; graph points (1,2),(2,4),(3,6); trend: increasing.'**",
            ],
          },
        },
        {
          id: "m5-u7-data-review-q3",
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
          id: "m5-u7-data-review-q4",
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
          id: "m5-u7-data-review-q5",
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
          id: "m5-u7-data-review-q6",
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
          id: "m5-u7-data-review-q7",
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
          id: "m5-u7-data-review-q8",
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
          id: "m5-u7-data-review-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The line plot shows $\\frac{1}{2}$ three times and $\\frac{3}{4}$ once. How many data points are shown?",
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
              { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
              { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
              {
                t: "segment",
                from: [0.5, 1.12],
                to: [0.5, 1.3599999999999999],
              },
              { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
            ],
            caption: "Count all the marks.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Data points", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count marks",
                statement:
                  "3 marks at $\\frac{1}{2}$ plus 1 at $\\frac{3}{4}$ = 4.",
              },
            ],
            steps: [
              { reasoning: "$3+1=4$ data points.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "4",
            commonErrors: ["Counting 2 distinct values instead of 4 marks."],
          },
        },
        {
          id: "m5-u7-data-review-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The graph plots (1, 10), (2, 20) and (3, 30). What does the trend show?",
          figure: {
            kind: "geometry",
            grid: true,
            axes: true,
            view: { x: [-1.9, 3.9], y: [-1.9, 30.9] },
            elements: [
              {
                t: "point",
                at: [1, 10],
                label: "(1, 10)",
                labelOffset: [0.4, 0.4],
              },
              {
                t: "point",
                at: [2, 20],
                label: "(2, 20)",
                labelOffset: [0.4, 0.4],
              },
              {
                t: "point",
                at: [3, 30],
                label: "(3, 30)",
                labelOffset: [0.4, 0.4],
              },
            ],
            caption: "Each step right adds 10 — steady increase.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The values are increasing" },
              { id: "b", text: "The values are decreasing" },
              { id: "c", text: "The values are constant" },
              { id: "d", text: "There is no trend" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Interpret a trend",
                statement: "y rises by 10 for each +1 in x — increasing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The points climb steadily upward: increasing trend.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The values are increasing",
            commonErrors: [
              "Describing only the x-values and missing the y-trend.",
            ],
          },
        },
      ],
    },
  ],
};

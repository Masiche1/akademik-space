import type { Lesson } from "../../../types.ts";

export const lesson85: Lesson = {
  id: "m4-u8-lesson-8-5",
  code: "8-5",
  title: "Review: Data and Geometry",
  goal: "I CAN use all data and geometry skills.",
  standards: ["4.MD.B.4", "4.G.A.1", "4.G.A.2"],
  vocabulary: [
    { term: "Line plot", definition: "Data on number line." },
    { term: "Angle", definition: "Two rays from point." },
    { term: "Acute", definition: "Less than 90." },
    { term: "Obtuse", definition: "More than 90." },
    { term: "Parallel", definition: "Never meet." },
    { term: "Perpendicular", definition: "Meet at 90°." },
    { term: "2D", definition: "Flat shape." },
    { term: "3D", definition: "Solid shape." },
  ],
  concepts: [
    {
      id: "m4-u8-review-data-geometry",
      title: "Data and geometry review",
      skill: "Combine line plots, angles, lines and shape classification.",
      lesson: {
        sections: [
          {
            heading: "All data/geometry",
            body: "Create **line plots**, identify **angles**, **lines**, and classify **2D/3D shapes**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Data and geometry review",
                  columns: ["Topic", "Key idea"],
                  rows: [
                    ["Line plot", "Count X marks per value"],
                    ["Angles", "Acute $<90°$, right $=90°$, obtuse $>90°$"],
                    ["Lines", "Parallel / perpendicular / intersecting"],
                    ["Shapes", "2D flat vs 3D solid"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Put it together",
            body: "Use all data and geometry skills together.",
          },
        ],
        keyFormulas: [
          {
            name: "Data/geometry",
            statement: "Line plot + angles + lines + shapes = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all data and geometry skills.",
          solution: "All skills = complete understanding.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "ray", from: [0, 0], through: [3.5, 0] },
              { t: "ray", from: [0, 0], through: [0, 3] },
              { t: "rightAngle", at: [0, 0], from: [3.5, 0], to: [0, 3] },
              { t: "label", at: [1.7, 1.7], text: "$90°$" },
            ],
            caption:
              "A $90°$ angle is a right angle — the lines are perpendicular.",
          },
        },
      },
      questions: [
        {
          id: "m4-u8-review-data-geometry-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data/geometry skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only line plots",
              },
              {
                id: "b",
                text: "line plots, angles, lines, shapes",
              },
              {
                id: "c",
                text: "only angles",
              },
              {
                id: "d",
                text: "only shapes",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All data/geometry skills.",
              },
            ],
            steps: [
              {
                reasoning: "All data/geometry skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "line plots, angles, lines, shapes",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Create a line plot, identify an angle type, identify line types, and classify shapes.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All data/geo", "All four skills."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All data/geo", "All four skills."]],
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: [
              {
                reasoning: "Does all four.",
                marks: 1,
                markCode: "M",
              },
            ],
            commonErrors: [
              "**e.g., 'Line plot with marks; 45°=acute; parallel lines; cube=3D'**",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Geometry is important because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it's shapes",
              },
              {
                id: "b",
                text: "it describes and measures the world",
              },
              {
                id: "c",
                text: "it's math only",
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
                statement: "Geometry describes/measures the world.",
              },
            ],
            steps: [
              {
                reasoning: "Geometry describes/measures the world.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "it describes and measures the world",
            commonErrors: ["Thinks geometry is useless."],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Line plot" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Two rays from point.",
              },
              {
                id: "b",
                text: "Data on number line.",
              },
              {
                id: "c",
                text: "Less than 90.",
              },
              {
                id: "d",
                text: "More than 90.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Line plot" means Data on number line.',
              },
            ],
            steps: [
              {
                reasoning: '"Line plot" means Data on number line.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Line plot** = Data on number line.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Angle" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Less than 90.",
              },
              {
                id: "b",
                text: "More than 90.",
              },
              {
                id: "c",
                text: "Never meet.",
              },
              {
                id: "d",
                text: "Two rays from point.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Angle" means Two rays from point.',
              },
            ],
            steps: [
              {
                reasoning: '"Angle" means Two rays from point.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Angle** = Two rays from point.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Acute" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "More than 90.",
              },
              {
                id: "b",
                text: "Less than 90.",
              },
              {
                id: "c",
                text: "Never meet.",
              },
              {
                id: "d",
                text: "Meet at 90°.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Acute" means Less than 90.',
              },
            ],
            steps: [
              {
                reasoning: '"Acute" means Less than 90.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Acute** = Less than 90.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Obtuse" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Never meet.",
              },
              {
                id: "b",
                text: "Meet at 90°.",
              },
              {
                id: "c",
                text: "Flat shape.",
              },
              {
                id: "d",
                text: "More than 90.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Obtuse" means More than 90.',
              },
            ],
            steps: [
              {
                reasoning: '"Obtuse" means More than 90.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Obtuse** = More than 90.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Parallel" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Meet at 90°.",
              },
              {
                id: "b",
                text: "Never meet.",
              },
              {
                id: "c",
                text: "Flat shape.",
              },
              {
                id: "d",
                text: "Solid shape.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Parallel" means Never meet.',
              },
            ],
            steps: [
              {
                reasoning: '"Parallel" means Never meet.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Parallel** = Never meet.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u8-review-data-geometry-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The line plot shows favourite fruits. Which fruit is the most popular?",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 3.5], y: [-1.5, 2.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [3, 0],
                ],
              },
              ...[0, 1, 2, 3].map((x, i) => ({
                t: "point" as const,
                at: [x, 0] as [number, number],
                label: ["apple", "pear", "plum", "fig"][i],
                labelOffset: [0, -0.8] as [number, number],
              })),
              { t: "label", at: [0, 0.6], text: "X" },
              { t: "label", at: [0, 1.1], text: "X" },
              { t: "label", at: [1, 0.6], text: "X" },
              { t: "label", at: [2, 0.6], text: "X" },
              { t: "label", at: [3, 0.6], text: "X" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pear" },
              { id: "b", text: "plum" },
              { id: "c", text: "apple" },
              { id: "d", text: "fig" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Read a line plot",
                statement:
                  "The most popular value has the most X marks above it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Apple has $2$ X marks; pear, plum and fig each have $1$. The tallest stack is apple.",
                working: "apple: 2 marks",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "apple",
            commonErrors: [
              "Picking the rightmost value instead of the tallest stack.",
            ],
          },
        },
      ],
    },
  ],
};

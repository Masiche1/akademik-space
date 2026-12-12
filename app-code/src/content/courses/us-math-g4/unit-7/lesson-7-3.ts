import type { Lesson } from "../../../types.ts";

export const lesson73: Lesson = {
  id: "m4-u7-lesson-7-3",
  code: "7-3",
  title: "Lines and Angles",
  goal: "I CAN identify parallel, perpendicular and intersecting lines.",
  standards: ["4.G.A.1", "4.G.A.2"],
  vocabulary: [
    { term: "Line", definition: "Straight path." },
    { term: "Parallel", definition: "Never meet." },
    { term: "Perpendicular", definition: "Meet at 90°." },
    { term: "Intersect", definition: "Cross each other." },
    { term: "Right angle", definition: "90 degrees." },
    { term: "Angle", definition: "Two rays from point." },
    { term: "Point", definition: "Exact location." },
    { term: "Ray", definition: "Half of a line." },
  ],
  concepts: [
    {
      id: "m4-u7-lines",
      title: "Lines and angles",
      skill:
        "Identify parallel, perpendicular and intersecting lines and angles.",
      lesson: {
        sections: [
          {
            heading: "Types of lines",
            body: "**Parallel** lines never meet; **perpendicular** lines meet at **90°**; **intersecting** lines cross but not at 90°.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 12], y: [-2.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [-1, 4],
                    [11, 4],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [-1, 3],
                    [11, 3],
                  ],
                },
                {
                  t: "parallels",
                  on: [
                    [0, 4],
                    [4, 4],
                  ],
                  arrows: 1,
                },
                {
                  t: "parallels",
                  on: [
                    [0, 3],
                    [4, 3],
                  ],
                  arrows: 1,
                },
                { t: "label", at: [5.5, 4.6], text: "parallel" },
                {
                  t: "line",
                  through: [
                    [-1, 1],
                    [11, 1],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [5, -1.5],
                    [5, 2.5],
                  ],
                },
                { t: "rightAngle", at: [5, 1], from: [8, 1], to: [5, 2.5] },
                { t: "label", at: [8, 1.6], text: "perpendicular" },
                {
                  t: "line",
                  through: [
                    [1, -2],
                    [11, 0.5],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [3, -2],
                    [9, 0.5],
                  ],
                },
                { t: "label", at: [6, -1.5], text: "intersecting" },
              ],
              caption:
                "Arrow marks show the parallel pair; the square marker shows the 90° crossing.",
            },
          },
          {
            heading: "Angles",
            body: "When lines intersect, they form **angles**. Perpendicular lines form **right angles** (90°).",
            figure: {
              kind: "geometry",
              view: { x: [-1, 6], y: [-1, 6] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [-1, 2],
                    [7, 2],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [3, -1],
                    [3, 5],
                  ],
                },
                { t: "rightAngle", at: [3, 2], from: [6, 2], to: [3, 5] },
                {
                  t: "angle",
                  at: [3, 2],
                  from: [0, 2],
                  to: [3, 5],
                  label: "$90°$",
                },
              ],
              caption:
                "Perpendicular lines make four right angles ($90°$ each) where they cross.",
            },
          },
        ],
        keyFormulas: [
          { name: "Parallel", statement: "Never meet." },
          { name: "Perpendicular", statement: "Meet at 90°." },
          { name: "Intersecting", statement: "Cross but not 90°." },
        ],
        workedExample: {
          problem: "Two lines cross at 90°. What type are they?",
          solution: "**Perpendicular** — they meet at right angles.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-1, 2],
                  [7, 2],
                ],
              },
              {
                t: "line",
                through: [
                  [3, -1],
                  [3, 5],
                ],
              },
              { t: "rightAngle", at: [3, 2], from: [6, 2], to: [3, 5] },
            ],
            caption:
              "The square marker shows the $90°$ angle: the lines are perpendicular.",
          },
        },
      },
      questions: [
        {
          id: "m4-u7-lines-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Parallel lines...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "meet at 90°",
              },
              {
                id: "b",
                text: "never meet",
              },
              {
                id: "c",
                text: "cross",
              },
              {
                id: "d",
                text: "are curved",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Parallel = never meet.",
              },
            ],
            steps: [
              {
                reasoning: "Parallel = never meet.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "never meet",
            commonErrors: ["Thinks they meet."],
          },
        },
        {
          id: "m4-u7-lines-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Perpendicular lines meet at...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "45°",
              },
              {
                id: "b",
                text: "90°",
              },
              {
                id: "c",
                text: "180°",
              },
              {
                id: "d",
                text: "60°",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Perpendicular = 90°.",
              },
            ],
            steps: [
              {
                reasoning: "Perpendicular = 90°.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90°",
            commonErrors: ["Wrong angle."],
          },
        },
        {
          id: "m4-u7-lines-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Identify whether these are parallel, perpendicular, or intersecting: railroad tracks, a cross, and an X shape.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Lines",
                statement: "Parallel, perpendicular, intersecting.",
              },
            ],
            steps: [
              {
                reasoning: "Identifies all three.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Railroad tracks=parallel; cross=perpendicular; X=intersecting**",
            commonErrors: ["Wrong identifications.", "Missing types."],
          },
        },
        {
          id: "m4-u7-lines-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Intersecting lines...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "never meet",
              },
              {
                id: "b",
                text: "meet at 90°",
              },
              {
                id: "c",
                text: "cross but not necessarily at 90°",
              },
              {
                id: "d",
                text: "are parallel",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Intersecting = cross, not necessarily 90°.",
              },
            ],
            steps: [
              {
                reasoning: "Intersecting = cross, not necessarily 90°.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "cross but not necessarily at 90°",
            commonErrors: ["Confuses with perpendicular."],
          },
        },
        {
          id: "m4-u7-lines-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Give an example of parallel lines and perpendicular lines in real life. Explain the difference.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Lines",
                statement: "Parallel + perpendicular examples.",
              },
            ],
            steps: [
              {
                reasoning: "Gives parallel example.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gives perpendicular example + difference.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**Parallel: train tracks (never meet); Perpendicular: floor meets wall (90°)**",
            commonErrors: ["Cannot give examples.", "Wrong types."],
          },
        },
        {
          id: "m4-u7-lines-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Line" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Never meet.",
              },
              {
                id: "b",
                text: "Straight path.",
              },
              {
                id: "c",
                text: "Meet at 90°.",
              },
              {
                id: "d",
                text: "Cross each other.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Line" means Straight path.',
              },
            ],
            steps: [
              {
                reasoning: '"Line" means Straight path.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Line** = Straight path.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u7-lines-q7",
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
                text: "Cross each other.",
              },
              {
                id: "c",
                text: "90 degrees.",
              },
              {
                id: "d",
                text: "Never meet.",
              },
            ],
            correctChoiceId: "d",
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
          id: "m4-u7-lines-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Perpendicular" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Cross each other.",
              },
              {
                id: "b",
                text: "Meet at 90°.",
              },
              {
                id: "c",
                text: "90 degrees.",
              },
              {
                id: "d",
                text: "Two rays from point.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Perpendicular" means Meet at 90°.',
              },
            ],
            steps: [
              {
                reasoning: '"Perpendicular" means Meet at 90°.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Perpendicular** = Meet at 90°.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m4-u7-lines-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows two lines with matching arrow marks. What type of lines are they?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-1, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-1, 4],
                  [7, 4],
                ],
              },
              {
                t: "line",
                through: [
                  [-1, 2],
                  [7, 2],
                ],
              },
              {
                t: "parallels",
                on: [
                  [1, 4],
                  [5, 4],
                ],
                arrows: 2,
              },
              {
                t: "parallels",
                on: [
                  [1, 2],
                  [5, 2],
                ],
                arrows: 2,
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Intersecting" },
              { id: "b", text: "Perpendicular" },
              { id: "c", text: "Parallel" },
              { id: "d", text: "Curved" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Identify line relationship",
                statement:
                  "Matching arrow marks mean the lines never meet: they are parallel.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The two lines have the same double-arrow marks and never cross, so they are parallel.",
                working: "same arrows → parallel",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Parallel",
            commonErrors: [
              "Seeing two horizontal lines and calling them perpendicular.",
            ],
          },
        },
      ],
    },
  ],
};

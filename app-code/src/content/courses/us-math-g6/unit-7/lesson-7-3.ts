import type { Lesson } from "../../../types.ts";

export const lesson73: Lesson = {
  id: "m6-u7-lesson-7-3",
  code: "7-3",
  title: "Statistics/Probability Review",
  goal: "I CAN use all statistics and probability skills.",
  standards: ["6.SP.A.1", "6.SP.A.3", "6.SP.A.4"],
  vocabulary: [
    { term: "Data", definition: "Information." },
    { term: "Display", definition: "Visual." },
    { term: "Mean", definition: "Average." },
    { term: "Median", definition: "Middle." },
    { term: "Mode", definition: "Most frequent." },
    { term: "Spread", definition: "Variability." },
    { term: "Range", definition: "Max-min." },
    { term: "Probability", definition: "Likelihood." },
  ],
  concepts: [
    {
      id: "m6-u7-statistics-probability-review",
      title: "Statistics/probability review",
      skill: "Combine data displays, measures and probability.",
      lesson: {
        sections: [
          {
            heading: "All statistics skills",
            body: "Create **displays**, find **center/spread**, and **probability**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Statistics skills at a glance",
                  columns: ["Skill", "Key idea", "Formula / method"],
                  rows: [
                    [
                      "Displays",
                      "see the shape of data",
                      "dot plot, histogram, box plot",
                    ],
                    [
                      "Center",
                      "typical value",
                      "$\\bar{x}=\\frac{\\Sigma x}{n}$; median; mode",
                    ],
                    [
                      "Spread",
                      "variability",
                      "range $=$ max $-$ min; IQR $=$ Q3 $-$ Q1",
                    ],
                    [
                      "Probability",
                      "likelihood",
                      "$P=\\frac{\\text{favourable}}{\\text{total}}$",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Put it together",
            body: "Use all statistics skills.",
          },
        ],
        keyFormulas: [
          {
            name: "Statistics",
            statement: "Displays + center + spread + probability = all skills.",
          },
        ],
        workedExample: {
          problem: "Use all statistics skills.",
          solution: "All skills = complete understanding.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Statistics toolkit",
                columns: ["Task", "Method", "Example"],
                rows: [
                  ["Mean of $4,7,7,9,10$", "$\\frac{37}{5}$", "$7.4$"],
                  ["Range of $3,5,5,7,9$", "max $-$ min", "$9-3=6$"],
                  ["P(rolling a 3)", "$\\frac{1}{6}$", "$\\approx16.7\\%$"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m6-u7-statistics-probability-review-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "Statistics skills include...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only displays",
              },
              {
                id: "b",
                text: "displays, center, spread, probability",
              },
              {
                id: "c",
                text: "only center",
              },
              {
                id: "d",
                text: "only probability",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "All skills.",
              },
            ],
            steps: [
              {
                reasoning: "All skills.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "displays, center, spread, probability",
            commonErrors: ["Lists one skill."],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Create a display, find mean/median/mode, find range/IQR, and calculate a probability.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: [["skill", "All statistics", "All four skills."]],
              },
            ],
            steps: [
              {
                reasoning: [["skill", "All statistics", "All four skills."]],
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
              "**e.g., 'Dot plot; Mean=7; Median=7; Mode=5; Range=10; P=1/4.'**",
            ],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Statistics helps us...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "only memorize",
              },
              {
                id: "b",
                text: "understand and interpret data",
              },
              {
                id: "c",
                text: "only test",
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
                statement: "Understand/interpret data.",
              },
            ],
            steps: [
              {
                reasoning: "Understand/interpret data.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "understand and interpret data",
            commonErrors: ["Thinks it's useless."],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q4",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Data" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Visual.",
              },
              {
                id: "b",
                text: "Information.",
              },
              {
                id: "c",
                text: "Average.",
              },
              {
                id: "d",
                text: "Middle.",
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
          id: "m6-u7-statistics-probability-review-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Display" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Average.",
              },
              {
                id: "b",
                text: "Middle.",
              },
              {
                id: "c",
                text: "Most frequent.",
              },
              {
                id: "d",
                text: "Visual.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Display" means Visual.',
              },
            ],
            steps: [
              {
                reasoning: '"Display" means Visual.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Display** = Visual.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mean" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Middle.",
              },
              {
                id: "b",
                text: "Average.",
              },
              {
                id: "c",
                text: "Most frequent.",
              },
              {
                id: "d",
                text: "Variability.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mean" means Average.',
              },
            ],
            steps: [
              {
                reasoning: '"Mean" means Average.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mean** = Average.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Median" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Most frequent.",
              },
              {
                id: "b",
                text: "Variability.",
              },
              {
                id: "c",
                text: "Max-min.",
              },
              {
                id: "d",
                text: "Middle.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Median" means Middle.',
              },
            ],
            steps: [
              {
                reasoning: '"Median" means Middle.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Median** = Middle.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mode" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Variability.",
              },
              {
                id: "b",
                text: "Most frequent.",
              },
              {
                id: "c",
                text: "Max-min.",
              },
              {
                id: "d",
                text: "Likelihood.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mode" means Most frequent.',
              },
            ],
            steps: [
              {
                reasoning: '"Mode" means Most frequent.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mode** = Most frequent.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m6-u7-statistics-probability-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The dot plot shows the scores of 7 students on a quiz. What is the median score?",
          figure: {
            kind: "geometry",
            view: { x: [0, 10.5], y: [-1, 1.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [1, 0], to: [10, 0], arrow: true },
              { t: "circle", center: [1, 0.4], r: 0.16 },
              { t: "circle", center: [3, 0.4], r: 0.16 },
              { t: "circle", center: [3, 0.95], r: 0.16 },
              { t: "circle", center: [4, 0.4], r: 0.16 },
              { t: "circle", center: [6, 0.4], r: 0.16 },
              { t: "circle", center: [6, 0.95], r: 0.16 },
              { t: "circle", center: [9, 0.4], r: 0.16 },
              { t: "label", at: [1, -0.5], text: "1", offset: [0, 0] },
              { t: "label", at: [3, -0.5], text: "3", offset: [0, 0] },
              { t: "label", at: [4, -0.5], text: "4", offset: [0, 0] },
              { t: "label", at: [6, -0.5], text: "6", offset: [0, 0] },
              { t: "label", at: [9, -0.5], text: "9", offset: [0, 0] },
            ],
            caption: "Scores: $1, 3, 3, 4, 6, 6, 9$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Median", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Median",
                statement:
                  "With $7$ values, the median is the $4$th value when sorted.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sorted scores $1,3,3,4,6,6,9$ have middle value $4$.",
                working: "median $=4$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: [
              "Averaging the middle two values as if there were an even count.",
            ],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";

export const lesson55: Lesson = {
  id: "m6-u5-lesson-5-5",
  code: "5-5",
  title: "Statistics Review",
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
      id: "m6-u5-statistics-review",
      title: "Statistics review",
      skill:
        "Combine data displays, measures of center/spread and probability.",
      lesson: {
        sections: [
          {
            heading: "All statistics skills",
            body: "Create **displays**, find **center** (mean/median/mode), **spread** (range/IQR), and **probability**.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Statistics skills at a glance",
                  columns: ["Skill", "What it tells you", "Key formula"],
                  rows: [
                    [
                      "Display",
                      "Shape of the data",
                      "Dot plot, histogram, box plot",
                    ],
                    [
                      "Center",
                      "Typical value",
                      "$\\bar{x}=\\frac{\\Sigma x}{n}$; median; mode",
                    ],
                    [
                      "Spread",
                      "How spread out",
                      "Range $=$ max $-$ min; IQR $=$ Q3 $-$ Q1",
                    ],
                    [
                      "Probability",
                      "Chance of an event",
                      "$P=\\frac{\\text{favourable}}{\\text{total}}$",
                    ],
                  ],
                },
              ],
            },
          },
          {
            heading: "Put it together",
            body: "Use all statistics skills to analyze data.",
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
                title: "Full analysis of $2,4,5,5,8,9$",
                columns: ["Measure", "Value", "How found"],
                rows: [
                  ["Mean", "$5.5$", "$\\frac{33}{6}$"],
                  ["Median", "$5$", "middle two average"],
                  ["Mode", "$5$", "most frequent"],
                  ["Range", "$7$", "$9-2$"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "m6-u5-statistics-review-q1",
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
          id: "m6-u5-statistics-review-q2",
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
              "**e.g., 'Dot plot; Mean=7, Median=7, Mode=5; Range=10, IQR=5; P=1/4.'**",
            ],
          },
        },
        {
          id: "m6-u5-statistics-review-q3",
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
          id: "m6-u5-statistics-review-q4",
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
          id: "m6-u5-statistics-review-q5",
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
          id: "m6-u5-statistics-review-q6",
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
          id: "m6-u5-statistics-review-q7",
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
          id: "m6-u5-statistics-review-q8",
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
          id: "m6-u5-statistics-review-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The dot plot shows the number of siblings for 6 students. What is the median number of siblings?",
          figure: {
            kind: "geometry",
            view: { x: [1.5, 10.5], y: [-1, 1.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [2, 0], to: [10, 0], arrow: true },
              { t: "circle", center: [2, 0.4], r: 0.16 },
              { t: "circle", center: [4, 0.4], r: 0.16 },
              { t: "circle", center: [5, 0.4], r: 0.16 },
              { t: "circle", center: [5, 0.95], r: 0.16 },
              { t: "circle", center: [8, 0.4], r: 0.16 },
              { t: "circle", center: [9, 0.4], r: 0.16 },
              { t: "label", at: [2, -0.5], text: "2", offset: [0, 0] },
              { t: "label", at: [4, -0.5], text: "4", offset: [0, 0] },
              { t: "label", at: [5, -0.5], text: "5", offset: [0, 0] },
              { t: "label", at: [8, -0.5], text: "8", offset: [0, 0] },
              { t: "label", at: [9, -0.5], text: "9", offset: [0, 0] },
            ],
            caption: "Siblings: $2, 4, 5, 5, 8, 9$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Median", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Median",
                statement: "For an even count, average the two middle values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sorted data $2,4,5,5,8,9$ has middle values $5$ and $5$, so the median is $\\frac{5+5}{2}=5$.",
                working: "median $=5$",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: [
              "Reporting only one of the middle values, or computing the mean instead.",
            ],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";

export const lesson71: Lesson = {
  id: "m5-u7-lesson-7-1",
  code: "7-1",
  title: "Line Plots with Fractions",
  goal: "I CAN create and interpret line plots with fractions.",
  standards: ["5.MD.B.2"],
  vocabulary: [
    { term: "Line plot", definition: "Data on number line." },
    { term: "Fraction", definition: "Part of whole." },
    { term: "Mark", definition: "X or dot." },
    { term: "Frequency", definition: "How many times." },
    { term: "Scale", definition: "What each mark means." },
    { term: "Interpret", definition: "Read the plot." },
    { term: "Data", definition: "Information." },
    { term: "Measure", definition: "Value being plotted." },
  ],
  concepts: [
    {
      id: "m5-u7-line-plots-fractions",
      title: "Line plots with fractions",
      skill: "Create and interpret line plots using fractions on the scale.",
      lesson: {
        sections: [
          {
            heading: "Fraction scale",
            body: "Line plots can use **fraction** scales: 0, 1/4, 1/2, 3/4, 1. Each **mark** represents one data point at that fraction.",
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
                { t: "segment", from: [0.25, 0.7], to: [0.25, 0.94] },
                { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
                { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
                {
                  t: "segment",
                  from: [0.5, 1.12],
                  to: [0.5, 1.3599999999999999],
                },
                { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
              ],
              caption: "Each stacked mark is one data point at that fraction.",
            },
          },
          {
            heading: "Interpreting",
            body: "Count marks at each fraction to find **frequency** or most/least common value.",
          },
        ],
        keyFormulas: [
          {
            name: "Line plot",
            statement: "Number line + marks at fractions = data.",
          },
        ],
        workedExample: {
          problem:
            "A line plot shows marks at 1/4, 1/2, 1/2, 3/4. What's the most common value?",
          solution: "**1/2** — it has 2 marks (most frequent).",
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
              { t: "segment", from: [0.25, 0.7], to: [0.25, 0.94] },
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
              "$\\frac{1}{2}$ has the most marks (3), so it is the most common value.",
          },
        },
      },
      questions: [
        {
          id: "m5-u7-line-plots-fractions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A line plot with fractions uses...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "whole numbers only",
              },
              {
                id: "b",
                text: "fraction scales",
              },
              {
                id: "c",
                text: "no scale",
              },
              {
                id: "d",
                text: "letters",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Fraction scales.",
              },
            ],
            steps: [
              {
                reasoning: "Fraction scales.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "fraction scales",
            commonErrors: ["Wrong scale."],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Each mark on a line plot represents...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "one data point",
              },
              {
                id: "b",
                text: "ten data points",
              },
              {
                id: "c",
                text: "a fraction",
              },
              {
                id: "d",
                text: "a whole",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Each mark = one data point.",
              },
            ],
            steps: [
              {
                reasoning: "Each mark = one data point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "one data point",
            commonErrors: ["Wrong meaning."],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Create a line plot for data: 1/4, 1/2, 1/2, 3/4, 1/2, 1/4. Describe what it shows.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Line plot",
                statement: "Marks at correct fractions.",
              },
            ],
            steps: [
              {
                reasoning: "Creates plot.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Describes data.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**Marks: 1/4 x2, 1/2 x3, 3/4 x1; most common is 1/2.**",
            commonErrors: ["Wrong positions.", "Cannot describe."],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Frequency' on a line plot means...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the scale",
              },
              {
                id: "b",
                text: "how many times a value appears",
              },
              {
                id: "c",
                text: "the marks",
              },
              {
                id: "d",
                text: "the data",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: "Frequency = count.",
              },
            ],
            steps: [
              {
                reasoning: "Frequency = count.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "how many times a value appears",
            commonErrors: ["Wrong meaning."],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q5",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Interpret a line plot: which value is most common? Least common? Total data points?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Line plot",
                statement: "Most/least/total.",
              },
            ],
            steps: [
              {
                reasoning: "Finds most common.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Finds least + total.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**e.g., 'Most: 1/2 (3 marks); Least: 3/4 (1 mark); Total: 6.'**",
            commonErrors: ["Cannot interpret.", "Missing parts."],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Line plot" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Part of whole.",
              },
              {
                id: "b",
                text: "Data on number line.",
              },
              {
                id: "c",
                text: "X or dot.",
              },
              {
                id: "d",
                text: "How many times.",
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
          id: "m5-u7-line-plots-fractions-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Fraction" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "X or dot.",
              },
              {
                id: "b",
                text: "How many times.",
              },
              {
                id: "c",
                text: "What each mark means.",
              },
              {
                id: "d",
                text: "Part of whole.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Fraction" means Part of whole.',
              },
            ],
            steps: [
              {
                reasoning: '"Fraction" means Part of whole.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Fraction** = Part of whole.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: 'What does the word "Mark" mean?',
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "How many times.",
              },
              {
                id: "b",
                text: "X or dot.",
              },
              {
                id: "c",
                text: "What each mark means.",
              },
              {
                id: "d",
                text: "Read the plot.",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Solve",
                statement: '"Mark" means X or dot.',
              },
            ],
            steps: [
              {
                reasoning: '"Mark" means X or dot.',
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Mark** = X or dot.",
            commonErrors: [
              "Picks a definition that sounds related but belongs to a different word.",
            ],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-qf1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The line plot shows marks at $\\frac{1}{4}$, $\\frac{1}{2}$, $\\frac{1}{2}$ and $\\frac{3}{4}$. Which value is most common?",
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
              { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
            ],
            caption: "Count the marks at each fraction.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{4}$" },
              { id: "b", text: "$\\frac{1}{2}$" },
              { id: "c", text: "$\\frac{3}{4}$" },
              { id: "d", text: "They are all equal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frequency",
                statement:
                  "The value with the most marks has the highest frequency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{1}{2}$ has 2 marks — more than $\\frac{1}{4}$ or $\\frac{3}{4}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{1}{2}$",
            commonErrors: [
              "Picking the largest fraction instead of the most frequent.",
            ],
          },
        },
        {
          id: "m5-u7-line-plots-fractions-qf2",
          difficulty: "core",
          totalMarks: 1,
          stem: "The line plot shows the data $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{2}, \\frac{3}{4}, \\frac{1}{2}, \\frac{1}{4}$. How many data points are there?",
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
              { t: "segment", from: [0.25, 0.7], to: [0.25, 0.94] },
              { t: "segment", from: [0.5, 0.28], to: [0.5, 0.52] },
              { t: "segment", from: [0.5, 0.7], to: [0.5, 0.94] },
              {
                t: "segment",
                from: [0.5, 1.12],
                to: [0.5, 1.3599999999999999],
              },
              { t: "segment", from: [0.75, 0.28], to: [0.75, 0.52] },
            ],
            caption: "Count every mark, including stacked ones.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Data points", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Count marks",
                statement:
                  "2 marks at $\\frac{1}{4}$, 3 at $\\frac{1}{2}$, 1 at $\\frac{3}{4}$: $2+3+1=6$.",
              },
            ],
            steps: [
              {
                reasoning: "Total marks $=6$ data points.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Counting only the distinct values (3) instead of all marks.",
            ],
          },
        },
      ],
    },
  ],
};

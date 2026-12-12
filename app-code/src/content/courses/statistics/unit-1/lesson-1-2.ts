import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "stats-u1-lesson-1-2",
  code: "1-2",
  title: "Measures of Center and Spread",
  goal: "I CAN calculate and compare mean, median, IQR and standard deviation.",
  standards: ["S-ID.A.2", "S-ID.A.3"],
  vocabulary: [
    { term: "Mean", definition: "Sum / count." },
    { term: "Median", definition: "Middle value." },
    { term: "IQR", definition: "Q3 - Q1." },
    { term: "Standard deviation", definition: "Typical distance from mean." },
    { term: "Five-number summary", definition: "Min, Q1, med, Q3, max." },
  ],
  concepts: [
    {
      id: "stats-u1-measures-center-spread",
      title: "Center and spread",
      skill: "Calculate and interpret measures of center and spread.",
      lesson: {
        sections: [
          {
            heading: "Measures of center",
            body: "Mean = sum/count (affected by outliers). Median = middle value when sorted (resistant to outliers). For skewed data, median is usually the better measure of center.",
            figure: {
              kind: "geometry",
              view: { x: [0, 10], y: [-1, 3] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [1, 1], to: [9, 1] },
                { t: "segment", from: [1, 0.7], to: [1, 1.3] },
                { t: "segment", from: [9, 0.7], to: [9, 1.3] },
                { t: "point", at: [2, 1], label: "2", labelOffset: [0, -0.5] },
                { t: "point", at: [4, 1], label: "4", labelOffset: [0, -0.5] },
                { t: "point", at: [5, 1], label: "5", labelOffset: [0, -0.5] },
                { t: "point", at: [5, 1], label: "5", labelOffset: [0, 0.6] },
                { t: "point", at: [6, 1], label: "6", labelOffset: [0, -0.5] },
                { t: "point", at: [9, 1], label: "9", labelOffset: [0, -0.5] },
                {
                  t: "label",
                  at: [5, 2.2],
                  text: "median = 5 (middle)",
                  offset: [0, 0],
                },
              ],
              caption:
                "Sorted data 2, 4, 5, 5, 6, 9 on a number line; the median sits in the middle.",
            },
          },
          {
            heading: "Measures of spread",
            body: "Range = max - min (sensitive to outliers). IQR = Q3 - Q1 (middle 50%, resistant). Standard deviation measures typical distance from mean — larger SD = more spread. Comparing datasets: look at both center and spread.",
          },
        ],
        keyFormulas: [
          { name: "Mean", statement: "Sum/count." },
          { name: "Median", statement: "Middle." },
          { name: "IQR", statement: "Q3 - Q1." },
          { name: "SD", statement: "Typical distance." },
        ],
        workedExample: {
          problem: "Data: 2, 4, 5, 5, 6, 9. Find median and IQR.",
          solution:
            "Sorted: 2,4,5,5,6,9. Median = (5+5)/2 = 5. Q1 = 4, Q3 = 6, IQR = 2.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Five-number summary",
                columns: ["Statistic", "Value"],
                rows: [
                  ["Min", "2"],
                  ["Q1", "4"],
                  ["Median", "5"],
                  ["Q3", "6"],
                  ["Max", "9"],
                  ["IQR = Q3 - Q1", "$6 - 4 = 2$"],
                ],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "stats-u1-measures-center-spread-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The median is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "sum/count",
              },
              {
                id: "b",
                text: "the middle value when sorted",
              },
              {
                id: "c",
                text: "the most frequent",
              },
              {
                id: "d",
                text: "max - min",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "Middle value when sorted.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The median is the middle value when data is sorted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** the middle value when sorted",
            commonErrors: ["Confusing with mean."],
          },
        },
        {
          id: "stats-u1-measures-center-spread-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "IQR stands for ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "interquartile range",
              },
              {
                id: "b",
                text: "internal rate",
              },
              {
                id: "c",
                text: "individual range",
              },
              {
                id: "d",
                text: "inverse ratio",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "IQR",
                statement: "Q3 - Q1, middle 50%.",
              },
            ],
            steps: [
              {
                reasoning: "IQR = interquartile range = Q3 - Q1.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** interquartile range",
            commonErrors: ["Not knowing the acronym."],
          },
        },
        {
          id: "stats-u1-measures-center-spread-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data: 1, 3, 5, 7, 9. What is the median?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Median",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "Middle of 5 sorted values.",
              },
            ],
            steps: [
              {
                reasoning: "Median = 5 (middle value).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Averaging all values."],
          },
        },
        {
          id: "stats-u1-measures-center-spread-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Two datasets have the same mean but different standard deviations. What does that tell you about their spread?",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SD",
                statement: "Typical distance from mean.",
              },
              {
                kind: "skill",
                name: "Compare",
                statement: "Higher SD = more spread.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same mean = same average center. Higher SD means data points are typically farther from the mean — more spread out. Lower SD means clustered tighter around the mean.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correctly interprets SD difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Higher SD = more spread, same center.**",
            commonErrors: ["Thinking SD affects the mean."],
          },
        },
        {
          id: "stats-u1-measures-center-spread-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The box plot shows the five-number summary for a data set. What is the median?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 13], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 2], to: [12, 2] },
              { t: "segment", from: [3, 2], to: [9, 2] },
              { t: "segment", from: [6, 1.7], to: [6, 2.3] },
              { t: "segment", from: [0, 1.7], to: [0, 2.3] },
              { t: "segment", from: [12, 1.7], to: [12, 2.3] },
              { t: "segment", from: [3, 1.7], to: [3, 2.3] },
              { t: "segment", from: [9, 1.7], to: [9, 2.3] },
              { t: "label", at: [0, 2.8], text: "0", offset: [0, 0] },
              { t: "label", at: [3, 2.8], text: "3", offset: [0, 0] },
              { t: "label", at: [6, 2.8], text: "6", offset: [0, 0] },
              { t: "label", at: [9, 2.8], text: "9", offset: [0, 0] },
              { t: "label", at: [12, 2.8], text: "12", offset: [0, 0] },
              {
                t: "label",
                at: [6, 0.5],
                text: "min=0, Q1=3, med=6, Q3=9, max=12",
                offset: [0, 0],
              },
            ],
            caption: "Box plot of the data set.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Median", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Box plot",
                statement: "The line inside the box marks the median.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In a box plot the median is the vertical line inside the box, halfway between Q1 = 3 and Q3 = 9, at the value 6.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$",
            commonErrors: ["Reading the mean of the endpoints instead."],
          },
        },
        {
          id: "stats-u1-measures-center-spread-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The table gives summary statistics for two classes' quiz scores. Which class has scores more spread out?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Quiz score summaries",
                columns: ["Statistic", "Class A", "Class B"],
                rows: [
                  ["Mean", "75", "75"],
                  ["Median", "76", "74"],
                  ["IQR", "6", "14"],
                  ["Range", "20", "40"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Class A" },
              { id: "b", text: "Class B" },
              { id: "c", text: "They are equal" },
              { id: "d", text: "Cannot tell" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spread",
                statement: "Larger IQR and range mean more spread.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Class B has a larger IQR (14 vs 6) and larger range (40 vs 20) with the same mean, so its scores are more spread out.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Class B",
            commonErrors: ["Comparing means instead of spread measures."],
          },
        },
      ],
    },
  ],
};

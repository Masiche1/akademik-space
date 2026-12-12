import type { Lesson } from "../../../types.ts";

export const lesson11: Lesson = {
  id: "apst-u1-lesson-1-1",
  code: "1-1",
  title: "Descriptive Statistics and Graphs",
  goal: "I CAN compute and interpret measures of center, spread, and shape.",
  standards: ["STAT-1"],
  vocabulary: [
    {
      term: "Mean",
      definition: "The arithmetic average: $\\bar{x} = \\frac{\\sum x}{n}$.",
    },
    {
      term: "Median",
      definition:
        "The middle value when data are ordered — resistant to outliers.",
    },
    { term: "Mode", definition: "The most frequent value." },
    {
      term: "Standard deviation",
      definition:
        "$s = \\sqrt{\\frac{\\sum(x - \\bar{x})^2}{n-1}}$ — typical distance from the mean.",
    },
    {
      term: "Five-number summary",
      definition: "Minimum, Q1, median, Q3, maximum — basis of boxplots.",
    },
  ],
  concepts: [
    {
      id: "apst-u1-descriptive-stats",
      title: "Describing distributions",
      skill:
        "Compute center, spread, and shape measures and choose appropriate graphs.",
      lesson: {
        sections: [
          {
            heading: "Center and spread",
            body: "The **mean** is the balancing point but is sensitive to outliers; the **median** is the middle value and resistant. **Standard deviation** measures typical deviation from the mean. A distribution's **shape** — symmetric, skewed left/right, unimodal/bimodal — determines which statistics best describe it.",
            figure: {
              kind: "geometry",
              view: { x: [0, 10], y: [-0.5, 2] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "line",
                  through: [
                    [0, 0],
                    [10, 0],
                  ],
                },
                { t: "point", at: [2, 0.5], label: "", labelOffset: [0, 0] },
                { t: "point", at: [4, 0.5], label: "", labelOffset: [0, 0] },
                { t: "point", at: [4, 1.4], label: "", labelOffset: [0, 0] },
                { t: "point", at: [7, 0.5], label: "", labelOffset: [0, 0] },
                { t: "point", at: [9, 0.5], label: "", labelOffset: [0, 0] },
                {
                  t: "label",
                  at: [4, 1.9],
                  text: "value $4$ appears twice",
                  offset: [0, 0],
                },
                {
                  t: "label",
                  at: [5.2, -0.35],
                  text: "mean $=5.2$",
                  offset: [0, 0],
                },
                {
                  t: "label",
                  at: [4, -0.35],
                  text: "median $=4$",
                  offset: [0, 0],
                },
              ],
              caption:
                "Dot plot of $2, 4, 4, 7, 9$: the mean ($5.2$) sits right of the median ($4$) because the high value $9$ pulls it.",
            },
          },
          {
            heading: "Choosing displays",
            body: "Histograms show shape of quantitative data; boxplots compare groups and expose outliers via the $1.5 \\times IQR$ rule; scatterplots show association between two variables. Always note center, spread, shape, and outliers (SOCS) when describing data.",
            figure: {
              kind: "geometry",
              view: { x: [0, 24], y: [-0.5, 2] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "line",
                  through: [
                    [0, 0],
                    [24, 0],
                  ],
                },
                { t: "segment", from: [6, 0.9], to: [12, 0.9] },
                { t: "segment", from: [3, 0.9], to: [6, 0.9] },
                { t: "segment", from: [12, 0.9], to: [15, 0.9] },
                { t: "segment", from: [3, 0.7], to: [3, 1.1] },
                { t: "segment", from: [15, 0.7], to: [15, 1.1] },
                {
                  t: "polygon",
                  points: [
                    [6, 0.7],
                    [12, 0.7],
                    [12, 1.1],
                    [6, 1.1],
                  ],
                },
                { t: "segment", from: [8, 0.7], to: [8, 1.1] },
                {
                  t: "point",
                  at: [23, 0.9],
                  label: "outlier",
                  labelOffset: [0, 0.6],
                },
                { t: "label", at: [3, -0.4], text: "min", offset: [0, 0] },
                { t: "label", at: [6, -0.4], text: "Q1", offset: [0, 0] },
                { t: "label", at: [8, -0.4], text: "med", offset: [0, 0] },
                { t: "label", at: [12, -0.4], text: "Q3", offset: [0, 0] },
                { t: "label", at: [15, -0.4], text: "max", offset: [0, 0] },
              ],
              caption:
                "Boxplot of a dataset: the box spans Q1–Q3 ($6$ to $12$), the median splits it, whiskers reach min/max, and $23$ lies beyond the upper fence $Q_3 + 1.5\\,IQR = 12 + 9 = 21$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Mean", statement: "$\\bar{x} = \\frac{\\sum x_i}{n}$" },
          {
            name: "Standard deviation",
            statement: "$s = \\sqrt{\\frac{\\sum(x_i - \\bar{x})^2}{n-1}}$",
          },
          {
            name: "Outlier rule",
            statement: "Outside $[Q_1 - 1.5\\,IQR,\\; Q_3 + 1.5\\,IQR]$",
          },
        ],
        workedExample: {
          problem: "Data: $2, 4, 4, 7, 9$. Find mean and median.",
          solution:
            "Mean $= \\frac{2+4+4+7+9}{5} = \\frac{26}{5} = 5.2$. Ordered data's middle value is $4$ — median $= 4$.",
          figure: {
            kind: "geometry",
            view: { x: [0, 10], y: [-0.5, 2] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [10, 0],
                ],
              },
              { t: "point", at: [2, 0.5] },
              { t: "point", at: [4, 0.5] },
              { t: "point", at: [4, 1.4] },
              { t: "point", at: [7, 0.5] },
              { t: "point", at: [9, 0.5] },
              {
                t: "label",
                at: [5.2, -0.35],
                text: "mean $5.2$",
                offset: [0, 0],
              },
              {
                t: "label",
                at: [4, -0.35],
                text: "median $4$",
                offset: [0, 0],
              },
            ],
          },
        },
      },
      questions: [
        {
          id: "apst-u1-descriptive-stats-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which measure of center is resistant to outliers?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Mean",
              },
              {
                id: "b",
                text: "Median",
              },
              {
                id: "c",
                text: "Mode",
              },
              {
                id: "d",
                text: "Range",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Resistance",
                statement:
                  "Median depends only on position, not extreme values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The median ignores how extreme outliers are; the mean is pulled toward them.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Median",
            commonErrors: [
              "Thinking all averages respond equally to outliers.",
            ],
          },
        },
        {
          id: "apst-u1-descriptive-stats-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Data: $3, 5, 5, 8, 12$. What is the median?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$5$",
              },
              {
                id: "b",
                text: "$5.5$",
              },
              {
                id: "c",
                text: "$6.6$",
              },
              {
                id: "d",
                text: "$8$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement: "Middle value of ordered data.",
              },
            ],
            steps: [
              {
                reasoning: "Ordered: $3,5,5,8,12$ — the third value is $5$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Averaging the two middle values when $n$ is odd."],
          },
        },
        {
          id: "apst-u1-descriptive-stats-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "For data $4, 6, 8, 10$, compute the mean. Enter the value.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Mean",
                answer: 7,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mean formula",
                statement: "$\\bar{x} = \\frac{4+6+8+10}{4}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\bar{x} = \\frac{28}{4} = 7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= 7$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: [
              "Dividing by $n-1$ (that's for standard deviation).",
            ],
          },
        },
        {
          id: "apst-u1-descriptive-stats-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A dataset has Q1 $= 10$, median $= 14$, Q3 $= 22$. (a) Compute the IQR. (b) State the outlier boundaries. (c) Is $35$ an outlier? Explain.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "IQR",
                statement: "$IQR = Q_3 - Q_1$.",
              },
              {
                kind: "theorem",
                name: "Outlier rule",
                statement: "$1.5 \\times IQR$ fences.",
              },
            ],
            steps: [
              {
                reasoning: "(a) $IQR = 22 - 10 = 12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) Fences: $10 - 18 = -8$ and $22 + 18 = 40$; acceptable range $[-8, 40]$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) $35 < 40$, so $35$ is NOT an outlier — it lies inside the upper fence.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$IQR=12$, fences $-8$ to $40$, $35$ not an outlier",
            commonErrors: ["Comparing $35$ to Q3 instead of the upper fence."],
          },
        },
        {
          id: "apst-u1-descriptive-stats-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The boxplot shows a dataset with min $3$, Q1 $= 6$, median $= 8$, Q3 $= 12$, max $= 15$, and a point at $19$. According to the $1.5 \\times IQR$ rule, what is the upper outlier fence?",
          figure: {
            kind: "geometry",
            view: { x: [0, 24], y: [-0.5, 2] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [24, 0],
                ],
              },
              { t: "segment", from: [3, 0.9], to: [6, 0.9] },
              { t: "segment", from: [12, 0.9], to: [15, 0.9] },
              { t: "segment", from: [3, 0.7], to: [3, 1.1] },
              { t: "segment", from: [15, 0.7], to: [15, 1.1] },
              {
                t: "polygon",
                points: [
                  [6, 0.7],
                  [12, 0.7],
                  [12, 1.1],
                  [6, 1.1],
                ],
              },
              { t: "segment", from: [8, 0.7], to: [8, 1.1] },
              {
                t: "point",
                at: [19, 0.9],
                label: "$19$",
                labelOffset: [0, 0.6],
              },
              { t: "label", at: [6, -0.4], text: "Q1$=6$", offset: [0, 0] },
              { t: "label", at: [12, -0.4], text: "Q3$=12$", offset: [0, 0] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "Upper fence", answer: 21 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Outlier fences",
                statement:
                  "$IQR = Q_3 - Q_1 = 6$; upper fence $= Q_3 + 1.5\\,IQR = 12 + 9 = 21$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the figure $IQR = 12 - 6 = 6$, so the upper fence is $12 + 1.5(6) = 21$.",
                working: "12 + 9 = 21",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Upper fence $= 21$ (the point at $19$ is inside it, so it is not an outlier).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$21$",
            commonErrors: [
              "Using $Q_1 - 1.5\\,IQR$ (the lower fence) or forgetting the $1.5$ factor.",
            ],
          },
        },
        {
          id: "apst-u1-descriptive-stats-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The scatterplot shows hours studied vs. test score for 8 students, with one unusual point circled at $(1, 95)$. Which statement best describes this point?",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [40, 100],
            series: [
              {
                kind: "points",
                points: [
                  [2, 55],
                  [3, 62],
                  [4, 68],
                  [5, 70],
                  [6, 75],
                  [7, 80],
                  [8, 85],
                  [9, 90],
                ],
                label: "students",
              },
            ],
            points: [
              { at: [1, 95], label: "$(1,95)$", labelOffset: [0.5, 0.7] },
              { at: [5, 55], label: "trend", labelOffset: [0, -0.8] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It lies on the overall trend" },
              {
                id: "b",
                text: "It is an outlier — very high score for very little study",
              },
              { id: "c", text: "It proves studying causes high scores" },
              { id: "d", text: "It should be deleted from the dataset" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Outlier in scatterplot",
                statement: "A point far from the pattern of the rest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$(1, 95)$ is far above the rising trend — an outlier worth investigating, though not automatically deleted.",
                working: "outlier",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Outlier",
            commonErrors: [
              "Deleting the point without justification, or claiming it proves causation.",
            ],
          },
        },
      ],
    },
  ],
};

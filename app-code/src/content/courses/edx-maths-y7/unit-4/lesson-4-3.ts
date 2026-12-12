import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "edm7-u4-lesson-4-3",
  code: "4-3",
  title: "Statistics and Probability",
  goal: "I CAN calculate averages and range, represent data and find simple probabilities.",
  standards: ["Edexcel KS3 Maths — Statistics and Probability"],
  vocabulary: [
    {
      term: "Mean",
      definition:
        "The average found by summing all values and dividing by count.",
    },
    { term: "Median", definition: "The middle value when data is ordered." },
    { term: "Mode", definition: "The most frequent value." },
    {
      term: "Probability",
      definition:
        "The likelihood of an event — $\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$.",
    },
  ],
  concepts: [
    {
      id: "edm7-u4-averages",
      title: "Averages and Range",
      skill: "Calculate mean, median, mode and range of data sets.",
      lesson: {
        sections: [
          {
            heading: "Three averages",
            body: "**Mean** = sum ÷ count — uses all data, affected by outliers. **Median** = middle value when ordered — unaffected by outliers. **Mode** = most frequent — can have multiple or none.\n\n**Range** = highest − lowest — measures spread. Data: $4, 7, 7, 9, 12$ → mean $= 39 \\div 5 = 7.8$, median $= 7$, mode $= 7$, range $= 12 - 4 = 8$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 13], y: [-1.5, 2.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [0, 0],
                    [13, 0],
                  ],
                },
                ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => ({
                  t: "label" as const,
                  at: [n, 0],
                  text: `${n}`,
                  offset: [0, -0.6] as [number, number],
                })),
                { t: "point", at: [4, 0.9], label: "4", labelOffset: [0, 0.5] },
                { t: "point", at: [7, 0.9], label: "7", labelOffset: [0, 0.5] },
                { t: "point", at: [7, 1.4], label: "7", labelOffset: [0, 0.5] },
                { t: "point", at: [9, 0.9], label: "9", labelOffset: [0, 0.5] },
                {
                  t: "point",
                  at: [12, 0.9],
                  label: "12",
                  labelOffset: [0, 0.5],
                },
                {
                  t: "label",
                  at: [6.5, 2.1],
                  text: "dot plot of $4, 7, 7, 9, 12$",
                  anchor: "middle",
                },
              ],
              caption:
                "The dot plot shows each value's position; stacked dots count repeats like $7, 7$.",
            },
          },
          {
            heading: "Choosing the right average",
            body: "Mean best for symmetric data without outliers; median for skewed data or outliers; mode for categorical data. Salary data often uses median — one millionaire would distort the mean.\n\n**Comparing datasets**: compare averages AND range — two classes might have same mean but different spreads.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Two classes' test scores",
                  columns: ["Class", "Mean", "Median", "Range"],
                  rows: [
                    ["A", "$8$", "$8$", "$4$"],
                    ["B", "$8$", "$8$", "$8$"],
                  ],
                },
              ],
              caption:
                "Same average, different spread — compare range as well as the mean.",
            },
          },
        ],
        keyFormulas: [
          { name: "Mean", statement: "$\\frac{\\text{sum}}{\\text{count}}$." },
          { name: "Range", statement: "Highest − lowest." },
        ],
        workedExample: {
          problem: "Find mean, median, mode, range of $3, 5, 5, 7, 10$.",
          solution:
            "Mean $= 30 \\div 5 = 6$; median $= 5$; mode $= 5$; range $= 10 - 3 = 7$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 12], y: [-1.5, 2.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [12, 0],
                ],
              },
              ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => ({
                t: "label" as const,
                at: [n, 0],
                text: `${n}`,
                offset: [0, -0.6] as [number, number],
              })),
              { t: "point", at: [3, 0.9], label: "3", labelOffset: [0, 0.5] },
              { t: "point", at: [5, 0.9], label: "5", labelOffset: [0, 0.5] },
              { t: "point", at: [5, 1.4], label: "5", labelOffset: [0, 0.5] },
              { t: "point", at: [7, 0.9], label: "7", labelOffset: [0, 0.5] },
              { t: "point", at: [10, 0.9], label: "10", labelOffset: [0, 0.5] },
            ],
            caption: "Ordered values $3, 5, 5, 7, 10$ on the number line.",
          },
        },
      },
      questions: [
        {
          id: "edm7-u4-averages-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is the mean of $4, 6, 8, 10$?",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement:
                  "Sum ÷ count: $(4+6+8+10) \\div 4 = 28 \\div 4 = 7$.",
              },
            ],
            steps: [
              {
                reasoning: "$28 \\div 4 = 7$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Answering 28 — forgetting to divide."],
          },
        },
        {
          id: "edm7-u4-averages-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the median of $12, 3, 7, 9, 15$.",
          response: {
            type: "numeric",
            parts: [{ label: "Median", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Median",
                statement: "Order first: $3, 7, 9, 12, 15$ — middle is 9.",
              },
            ],
            steps: [
              {
                reasoning: "Order: $3, 7, 9, 12, 15$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Middle (3rd of 5) = 9.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Median = 9.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$9$",
            commonErrors: ["Using unordered middle — 7."],
          },
        },
        {
          id: "edm7-u4-averages-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Data: $5, 8, 8, 12, 100$. Explain why the median might be better than the mean here.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Outliers",
                statement:
                  "Extreme values distort the mean; median is resistant.",
              },
            ],
            steps: [
              {
                reasoning: "Mean: $133 \\div 5 = 26.6$ — pulled up by 100.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Median: 8 — represents typical value better.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "100 is an outlier skewing the mean.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Median more representative here.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Median better — the outlier 100 inflates the mean to 26.6 while median stays 8.",
            commonErrors: ["No calculation.", "Not identifying outlier."],
          },
        },
        {
          id: "edm7-u4-averages-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Two classes take the same test.",
          parts: [
            {
              label: "a",
              prompt: "Class A scores: $6, 7, 8, 9, 10$. Find mean and range.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Class B scores: $4, 8, 8, 8, 12$. Find mean and range.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Compare the classes' performance.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Comparing datasets",
                statement: "Compare both average and spread.",
              },
            ],
            steps: [
              {
                reasoning: "A: mean $= 40 \\div 5 = 8$; range $= 10 - 6 = 4$.",
                marks: 2,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Correct mean.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "B: mean $= 40 \\div 5 = 8$; range $= 12 - 4 = 8$.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct mean.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Same mean, different range — A more consistent.",
                marks: 2,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) mean 8, range 4 (b) mean 8, range 8 (c) same average, A more consistent",
            commonErrors: ["Only comparing means.", "Forgetting range."],
          },
        },
        {
          id: "edm7-u4-averages-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The dot plot shows the number of goals a football team scored in each of 8 matches. How many matches did the team score exactly 2 goals?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1.5, 2.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [0, 0],
                  [5, 0],
                ],
              },
              ...[0, 1, 2, 3, 4, 5].map((n) => ({
                t: "label" as const,
                at: [n, 0],
                text: `${n}`,
                offset: [0, -0.6] as [number, number],
              })),
              { t: "point", at: [0, 0.9], label: "1" },
              { t: "point", at: [1, 0.9], label: "2" },
              { t: "point", at: [1, 1.4], label: "2" },
              { t: "point", at: [2, 0.9], label: "3" },
              { t: "point", at: [2, 1.4], label: "3" },
              { t: "point", at: [2, 1.9], label: "3" },
              { t: "point", at: [3, 0.9], label: "4" },
              { t: "point", at: [4, 0.9], label: "5" },
            ],
            caption: "One dot per match; stacked dots count repeated scores.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$3$" },
              { id: "d", text: "$8$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dot plot",
                statement:
                  "Each dot represents one data value, stacked above its position on the scale.",
              },
            ],
            steps: [
              {
                reasoning: "There are 3 dots stacked above 2 on the dot plot.",
                working: "3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $3$ matches",
            commonErrors: [
              "Counting all dots (8) instead of the dots above 2.",
            ],
          },
        },
        {
          id: "edm7-u4-averages-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the number of books read by five students in the holidays. What is the range of the data?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Books read",
                columns: ["Student", "Aisha", "Ben", "Chen", "Dana", "Eli"],
                rows: [["Books read", "$4$", "$8$", "$9$", "$6$", "$13$"]],
              },
            ],
            caption: "One value per student.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Range", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Range",
                statement: "Range = highest − lowest.",
              },
            ],
            steps: [
              {
                reasoning: "Highest = 13 (Eli), lowest = 4 (Aisha).",
                working: "13 - 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = $9$.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$ books",
            commonErrors: [
              "Finding the mean instead of the range.",
              "Subtracting in the wrong order is fine here, but forgetting to subtract at all is not.",
            ],
          },
        },
      ],
    },
    {
      id: "edm7-u4-probability",
      title: "Simple Probability",
      skill:
        "Calculate probabilities of single events and understand probability scale.",
      lesson: {
        sections: [
          {
            heading: "Probability basics",
            body: "Probability measures likelihood on a scale $0$ to $1$ (or $0\\%$ to $100\\%$): $0$ = impossible, $1$ = certain, $0.5$ = equally likely. **Formula**: $P(\\text{event}) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$.\n\nA fair die: $P(6) = \\frac{1}{6}$, $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$. A bag with 3 red, 2 blue: $P(\\text{red}) = \\frac{3}{5}$. Always assume equally likely outcomes unless stated.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Contents of a bag",
                  columns: ["Colour", "Number of balls"],
                  rows: [
                    ["Red", "$3$"],
                    ["Blue", "$2$"],
                    ["Total", "$5$"],
                  ],
                },
              ],
              caption:
                "$P(\\text{red}) = \\frac{3}{5}$ — favourable over total outcomes.",
            },
          },
          {
            heading: "Probability rules",
            body: "**Complement rule**: $P(\\text{not } A) = 1 - P(A)$. If $P(\\text{rain}) = 0.3$, $P(\\text{no rain}) = 0.7$. **Mutually exclusive**: can't happen together — $P(A \\text{ or } B) = P(A) + P(B)$.\n\n**Experimental vs theoretical**: theoretical uses logic ($\\frac{1}{6}$ for die); experimental uses trials — relative frequency approaches theoretical with more trials.",
          },
        ],
        keyFormulas: [
          {
            name: "Probability",
            statement:
              "$P = \\frac{\\text{favourable}}{\\text{total}}$ — between 0 and 1.",
          },
          { name: "Complement", statement: "$P(\\text{not } A) = 1 - P(A)$." },
        ],
        workedExample: {
          problem:
            "A spinner has 8 equal sections: 3 red, 5 blue. Find P(red) and P(not red).",
          solution:
            "$P(\\text{red}) = \\frac{3}{8}$; $P(\\text{not red}) = 1 - \\frac{3}{8} = \\frac{5}{8}$.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 3, fill: "url(#g-violet)" },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
              { t: "segment", from: [0, 0], to: [3, 0] },
              ...[45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return {
                  t: "segment" as const,
                  from: [0, 0] as [number, number],
                  to: [3 * Math.cos(rad), 3 * Math.sin(rad)] as [
                    number,
                    number,
                  ],
                };
              }),
              { t: "label", at: [2.15, 0.9], text: "R", anchor: "middle" },
              { t: "label", at: [1.05, 2.15], text: "R", anchor: "middle" },
              { t: "label", at: [-0.2, 2.35], text: "R", anchor: "middle" },
              { t: "label", at: [-1.9, 1.3], text: "B", anchor: "middle" },
              { t: "label", at: [-2.35, -0.5], text: "B", anchor: "middle" },
              { t: "label", at: [-1.2, -2.05], text: "B", anchor: "middle" },
              { t: "label", at: [0.9, -2.15], text: "B", anchor: "middle" },
              { t: "label", at: [2.3, -1.2], text: "B", anchor: "middle" },
            ],
            caption:
              "8 equal sections: 3 labelled R (red), 5 labelled B (blue).",
          },
        },
      },
      questions: [
        {
          id: "edm7-u4-probability-q1",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A fair coin is flipped. What is P(heads)?",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement:
                  "$P = \\frac{\\text{favourable}}{\\text{total}} = \\frac{1}{2} = 0.5$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{1}{2} = 0.5$.",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.5$ (or $\\frac{1}{2}$ or $50\\%$)",
            commonErrors: ["Answering 2 — inverting."],
          },
        },
        {
          id: "edm7-u4-probability-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A bag has 4 red, 3 blue, 3 green balls. Find P(blue).",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement: "$P = \\frac{3}{10} = 0.3$.",
              },
            ],
            steps: [
              {
                reasoning: "Total balls = $4 + 3 + 3 = 10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P(\\text{blue}) = \\frac{3}{10}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$= 0.3$ or $30\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{3}{10} = 0.3$",
            commonErrors: ["Using 3 as total instead of 10."],
          },
        },
        {
          id: "edm7-u4-probability-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "P(rain tomorrow) = 0.4. Find P(no rain).",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Complement rule",
                statement: "$P(\\text{not } A) = 1 - P(A)$.",
              },
            ],
            steps: [
              {
                reasoning: "$P(\\text{no rain}) = 1 - 0.4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= 0.6$.", marks: 1, markCode: "M" },
              {
                reasoning: "Check: $0.4 + 0.6 = 1$ ✓.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.6$",
            commonErrors: ["Answering 0.4 — not finding complement."],
          },
        },
        {
          id: "edm7-u4-probability-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A fair die is rolled once.",
          parts: [
            { label: "a", prompt: "Find P(rolling a 6).", marks: 2 },
            { label: "b", prompt: "Find P(rolling an even number).", marks: 3 },
            {
              label: "c",
              prompt: "Find P(rolling a number greater than 4).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement:
                  "$P = \\frac{\\text{favourable}}{6}$ for a fair die.",
              },
            ],
            steps: [
              {
                reasoning: "(a) $P(6) = \\frac{1}{6}$.",
                marks: 2,
                markCode: "B",
                part: "a",
              },
              {
                reasoning: "(b) Even: 2,4,6 → $\\frac{3}{6} = \\frac{1}{2}$.",
                marks: 2,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Correct simplification.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "(c) >4: 5,6 → $\\frac{2}{6} = \\frac{1}{3}$.",
                marks: 2,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Correct simplification.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "(a) $\\frac{1}{6}$ (b) $\\frac{1}{2}$ (c) $\\frac{1}{3}$",
            commonErrors: ["Including wrong outcomes.", "Not simplifying."],
          },
        },
        {
          id: "edm7-u4-probability-q5",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The spinner shown has 6 equal sections. What is the probability that the spinner lands on blue?",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-4, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 3, fill: "url(#g-violet)" },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
              { t: "segment", from: [0, 0], to: [3, 0] },
              ...[60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return {
                  t: "segment" as const,
                  from: [0, 0] as [number, number],
                  to: [3 * Math.cos(rad), 3 * Math.sin(rad)] as [
                    number,
                    number,
                  ],
                };
              }),
              { t: "label", at: [1.56, 0.9], text: "R", anchor: "middle" },
              { t: "label", at: [0, 1.8], text: "B", anchor: "middle" },
              { t: "label", at: [-1.56, 0.9], text: "B", anchor: "middle" },
              { t: "label", at: [-1.56, -0.9], text: "B", anchor: "middle" },
              { t: "label", at: [0, -1.8], text: "B", anchor: "middle" },
              { t: "label", at: [1.56, -0.9], text: "R", anchor: "middle" },
            ],
            caption:
              "6 equal sections: 2 labelled R (red), 4 labelled B (blue).",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{6}$" },
              { id: "b", text: "$\\frac{1}{3}$" },
              { id: "c", text: "$\\frac{2}{3}$" },
              { id: "d", text: "$\\frac{1}{2}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement:
                  "$P = \\frac{\\text{favourable}}{\\text{total}} = \\frac{4}{6} = \\frac{2}{3}$.",
              },
            ],
            steps: [
              {
                reasoning: "There are 4 blue sections out of 6 equal sections.",
                working: "\\frac{4}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify: $\\frac{4}{6} = \\frac{2}{3}$.",
                working: "\\frac{2}{3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\frac{2}{3}$",
            commonErrors: [
              "Using 2 red sections as favourable to give $\\frac{1}{3}$.",
            ],
          },
        },
        {
          id: "edm7-u4-probability-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A biased coin is tossed 50 times. The table shows the results. What is the experimental probability of tossing heads?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Coin toss results",
                columns: ["Outcome", "Frequency"],
                rows: [
                  ["Heads", "$22$"],
                  ["Tails", "$28$"],
                  ["Total", "$50$"],
                ],
              },
            ],
            caption: "Experimental probability = relative frequency.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.44 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Experimental probability",
                statement:
                  "$P(\\text{heads}) = \\frac{\\text{heads}}{\\text{total tosses}} = \\frac{22}{50} = 0.44$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the frequency of heads by the total number of tosses.",
                working: "\\frac{22}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\frac{22}{50} = 0.44$ (or $44\\%$).",
                working: "0.44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.44$",
            commonErrors: [
              "Answering $\\frac{22}{28}$ — using tails instead of the total.",
            ],
          },
        },
      ],
    },
  ],
};

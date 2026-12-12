import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "mypm3-u3-lesson-3-3",
  code: "3-3",
  title: "Statistics and Probability Extended",
  goal: "I CAN interpret scatter graphs with lines of best fit, calculate probabilities of combined events using tree diagrams, and distinguish between mutually exclusive and independent events.",
  standards: [
    "MYP Maths: Statistics and probability",
    "Criterion C: Communicating",
    "Criterion B: Investigating patterns",
  ],
  vocabulary: [
    {
      term: "Scatter graph",
      definition:
        "A graph plotting pairs of values to show whether two variables are related.",
    },
    {
      term: "Line of best fit",
      definition:
        "A straight line drawn through the points of a scatter graph to show the trend.",
    },
    {
      term: "Correlation",
      definition:
        "The relationship between two variables: positive (both increase), negative (one increases as the other decreases), or none.",
    },
    {
      term: "Tree diagram",
      definition:
        "A diagram showing all possible outcomes of two or more events, with probabilities on each branch.",
    },
    {
      term: "Mutually exclusive",
      definition:
        "Events that cannot happen at the same time, e.g. rolling a 1 and a 6 on one die.",
    },
    {
      term: "Independent events",
      definition:
        "Events where the outcome of one does not affect the other, e.g. rolling a die and flipping a coin.",
    },
  ],
  concepts: [
    {
      id: "mypm3-u3-scatter-graphs",
      title: "Scatter graphs and lines of best fit",
      skill:
        "Interpret scatter graphs, describe correlation, draw lines of best fit and use them to estimate values.",
      lesson: {
        sections: [
          {
            heading: "Reading a scatter graph",
            body: "A **scatter graph** plots pairs of values $(x,y)$. If the points roughly follow an upward trend, the correlation is **positive**; downward is **negative**; no clear pattern means **no correlation**. Correlation does not prove causation.",
            figure: {
              kind: "graph",
              x: [0, 9],
              y: [0, 10],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2],
                    [2, 3],
                    [3, 5],
                    [4, 4],
                    [5, 7],
                    [6, 6],
                    [7, 9],
                    [8, 8],
                  ],
                  label: "data",
                },
              ],
              caption:
                "Points rise from lower left to upper right: positive correlation.",
            },
          },
          {
            heading: "Line of best fit",
            body: "Draw a straight line through the middle of the points, balancing points above and below. It should follow the trend, not just join the first and last points. Use it to **estimate** values: read across from $x$ to the line, then down to $y$.",
            figure: {
              kind: "graph",
              x: [0, 9],
              y: [0, 10],
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2],
                    [2, 3],
                    [3, 5],
                    [4, 4],
                    [5, 7],
                    [6, 6],
                    [7, 9],
                    [8, 8],
                  ],
                  label: "data",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: 1, b: 1 },
                  label: "line of best fit",
                },
              ],
              caption:
                "The line of best fit balances points above and below it.",
            },
          },
          {
            heading: "Reliability of estimates",
            body: "Estimates are most reliable **within the range of the data** (interpolation). Extrapolating beyond the data range is less reliable because the trend may not continue. Points far from the line are **outliers** and may indicate errors or unusual cases.",
            figure: {
              kind: "table",
              panels: [
                {
                  columns: ["Estimate", "Where", "Reliability"],
                  rows: [
                    ["Interpolation", "Inside data range", "More reliable"],
                    ["Extrapolation", "Outside data range", "Less reliable"],
                    [
                      "Near an outlier",
                      "Far from line of best fit",
                      "Check for error",
                    ],
                  ],
                },
              ],
              caption:
                "Interpolation stays inside the data; extrapolation goes beyond it.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Correlation types",
            statement:
              "Positive: $y$ increases as $x$ increases; Negative: $y$ decreases as $x$ increases; None: no pattern",
          },
          {
            name: "Interpolation vs extrapolation",
            statement:
              "Interpolation: estimating within the data range; Extrapolation: estimating outside it",
          },
        ],
        workedExample: {
          problem:
            "A scatter graph shows hours studied ($x$) vs test score ($y$) for 10 students. The line of best fit passes through $(2, 45)$ and $(8, 85)$. Estimate the score for a student who studied 5 hours.",
          solution:
            "The line has gradient $\\frac{85-45}{8-2}=\\frac{40}{6}=6.67$ and equation $y=6.67x+31.7$. For $x=5$: $y=6.67(5)+31.7=64.9\\approx65$.",
          figure: {
            kind: "graph",
            x: [0, 10],
            y: [20, 100],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 6.67, b: 31.67 },
                label: "line of best fit",
              },
              {
                kind: "points",
                points: [
                  [2, 45],
                  [8, 85],
                ],
                label: "data",
              },
            ],
            points: [{ at: [5, 64.9], label: "estimate" }],
            caption:
              "Read across from $x=5$ to the line, then down to $y\\approx65$.",
          },
        },
      },
      questions: [
        {
          id: "mypm3-u3-scatter-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A scatter graph shows temperature ($x$) and hot drink sales ($y$). The points go from upper left to lower right. What type of correlation is this?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Negative correlation" },
              { id: "b", text: "Perfect correlation" },
              { id: "c", text: "No correlation" },
              { id: "d", text: "Positive correlation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative correlation",
                statement: "As $x$ increases, $y$ decreases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Upper left to lower right means as temperature increases, sales decrease.",
                working: "\\text{negative correlation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Negative correlation",
            commonErrors: ["Confusing positive and negative correlation."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A scatter graph shows the relationship between car age ($x$) and value ($y$). The line of best fit passes through $(0, 20000)$ and $(10, 5000)$. Estimate the value of a 4-year-old car.",
          response: {
            type: "numeric",
            parts: [{ label: "Value", answer: 14000, unit: "currency units" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Line of best fit",
                statement:
                  "Use the line to estimate values within the data range.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the gradient: $\\frac{5000-20000}{10-0}=\\frac{-15000}{10}=-1500$.",
                working: "m=-1500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equation: $y=-1500x+20000$. For $x=4$: $y=-1500(4)+20000=14000$.",
                working: "y=14000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14000$",
            commonErrors: [
              "Using the wrong two points.",
              "Forgetting that the intercept is 20000, not 0.",
            ],
            examinerNote: "M1 for gradient/equation, A1 for 14000.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A scatter graph shows ice cream sales ($x$) and sunglasses sales ($y$) for 12 months. The correlation is positive. Explain why this does not necessarily mean ice cream sales cause sunglasses sales, and suggest a third variable that could explain both.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correlation vs causation",
                statement:
                  "Correlation does not prove one variable causes another; a third variable may explain both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "State that correlation only shows association, not causation.",
                working: "\\text{correlation}\\ne\\text{causation}",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Suggest a third variable.",
                working: "temperature / season",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Explain how it affects both.",
                working:
                  "hot weather increases both ice cream and sunglasses sales",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "Correlation does not prove causation; temperature/season could explain both increases",
            commonErrors: [
              "Assuming positive correlation means one causes the other.",
            ],
            examinerNote:
              "R1 for correlation-causation distinction, R1 for third variable, R1 for explanation.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A researcher records the number of hours of exercise per week ($x$) and resting heart rate ($y$) for 8 people. The data is plotted on a scatter graph with a line of best fit.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the likely correlation between exercise hours and resting heart rate, giving a reason.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "The line of best fit passes through $(2, 72)$ and $(8, 60)$. Find its equation.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Use the equation to estimate the resting heart rate for someone who exercises 5 hours per week.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why this estimate might be less reliable if the person exercises 15 hours per week.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "(c) Heart rate", answer: 66, unit: "bpm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative correlation",
                statement:
                  "As exercise increases, resting heart rate decreases.",
              },
              {
                kind: "principle",
                name: "Interpolation vs extrapolation",
                statement:
                  "Extrapolation beyond the data range is less reliable.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "More exercise is associated with lower resting heart rate.",
                working: "\\text{negative correlation}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "a",
                reasoning: "Give the reason.",
                working:
                  "exercise strengthens the heart, lowering resting rate",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Gradient: $\\frac{60-72}{8-2}=\\frac{-12}{6}=-2$.",
                working: "m=-2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Using point $(2,72)$: $y-72=-2(x-2)$, so $y=-2x+76$.",
                working: "y=-2x+76",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=5$.",
                working: "y=-2(5)+76=66",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the estimate.",
                working: "66\\text{ bpm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "15 hours is outside the data range (2-8 hours), so this is extrapolation.",
                working: "extrapolation",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "The trend may not continue; there may be a minimum heart rate or other factors.",
                working: "\\text{less reliable}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) negative correlation; exercise lowers resting heart rate (b) $y=-2x+76$ (c) 66 bpm (d) 15 hours is extrapolation beyond the data range",
            commonErrors: [
              "In (b), using the wrong gradient formula.",
              "In (d), not recognising extrapolation.",
            ],
            examinerNote:
              "R1 R1 for (a), M1 A1 for (b), M1 A1 for (c), R1 R1 for (d).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a positive correlation on a scatter graph mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The variables are unrelated" },
              { id: "b", text: "One variable causes the other" },
              {
                id: "c",
                text: "As one variable increases, the other tends to decrease",
              },
              {
                id: "d",
                text: "As one variable increases, the other tends to increase",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Positive correlation",
                statement: "Both variables increase together.",
              },
            ],
            steps: [
              {
                reasoning: "Positive correlation means values rise together.",
                working: "increase together",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Variables increase together",
            commonErrors: ["Confusing correlation with causation."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What should a line of best fit do on a scatter graph?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Balance the points on both sides along its length",
              },
              { id: "b", text: "Pass through as many points as possible" },
              { id: "c", text: "Avoid all outliers" },
              { id: "d", text: "Join the first and last points only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Line of best fit",
                statement:
                  "It summarises the trend with points balanced above and below.",
              },
            ],
            steps: [
              {
                reasoning: "A good line balances the scatter of points.",
                working: "balanced trend",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Balance the points on both sides",
            commonErrors: ["Forcing the line through every point."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which estimate is generally more reliable from a line of best fit: interpolation or extrapolation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither is reliable" },
              { id: "b", text: "Extrapolation, because it extends the trend" },
              {
                id: "c",
                text: "Interpolation, because it lies within the data range",
              },
              { id: "d", text: "Both are equally reliable" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Interpolation and extrapolation",
                statement:
                  "Interpolation within the range is safer than extending beyond it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Estimates inside the observed range rely on nearby data.",
                working: "within range",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Interpolation",
            commonErrors: ["Treating extrapolation as equally safe."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is an outlier on a scatter graph?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The highest value on the graph" },
              { id: "b", text: "The origin" },
              { id: "c", text: "A point lying close to the line of best fit" },
              { id: "d", text: "A point far from the general pattern" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Outlier",
                statement: "A point that does not follow the general pattern.",
              },
            ],
            steps: [
              {
                reasoning: "Outliers stand away from the trend.",
                working: "far from pattern",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A point far from the general pattern",
            commonErrors: ["Calling any high value an outlier."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If ice-cream sales and sunglasses sales both rise in summer, what is the best conclusion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The correlation proves causation" },
              {
                id: "b",
                text: "Both are linked to a third variable such as temperature",
              },
              { id: "c", text: "Ice-cream sales cause sunglasses sales" },
              { id: "d", text: "There is no relationship" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correlation and causation",
                statement:
                  "Correlation does not prove one variable causes another.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A shared cause such as hot weather explains both increases.",
                working: "third variable",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Both linked to temperature",
            commonErrors: ["Inferring causation from correlation."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A line of best fit passes through $(2,10)$ and $(6,18)$. Use it to estimate $y$ when $x=4$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y$ estimate", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Line of best fit",
                statement:
                  "Use the straight-line trend between plotted points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient $=\\frac{18-10}{6-2}=2$; line is $y=2x+6$.",
                working: "y=2(4)+6=14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Read estimate at $x=4$.",
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14$",
            commonErrors: ["Using only one point without finding the line."],
            examinerNote: "M1 for line/equation, A1 for 14.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A line of best fit has equation $y=x+5$. Estimate $y$ when $x=7$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y$ estimate", answer: 12 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Line of best fit",
                statement: "Substitute the $x$ value into the line equation.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $x=7$.",
                working: "y=7+5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12$",
            commonErrors: ["Adding 5 to x incorrectly as x+5x."],
            examinerNote: "M1 for substitution, A1 for 12.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A line of best fit passes through $(1,4)$ and $(5,12)$. Estimate $y$ when $x=6$, noting it is an extrapolation.",
          response: {
            type: "numeric",
            parts: [{ label: "$y$ estimate", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Line of best fit",
                statement: "Extend the equation beyond the data cautiously.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient $=\\frac{12-4}{5-1}=2$; equation $y=2x+2$.",
                working: "y=2(6)+2=14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State estimate with caution because $x=6$ is outside the data.",
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14$",
            commonErrors: ["Ignoring that the estimate is an extrapolation."],
            examinerNote: "M1 for equation, A1 for 14 with caution.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A line of best fit passes through $(2,20)$ and $(8,8)$. Find its equation and estimate $y$ when $x=5$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y$ estimate", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Line of best fit",
                statement: "Find gradient and intercept from two points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient $=\\frac{8-20}{8-2}=-2$; using $(2,20)$ gives $y=-2x+24$.",
                working: "y=-2(5)+24=14",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate at $x=5$.",
                working: "14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$14$",
            commonErrors: [
              "Using positive gradient because points are not ordered by y.",
            ],
            examinerNote: "M1 for equation, A1 for 14.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what negative correlation means and give one real-world example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative correlation",
                statement:
                  "As one variable increases, the other tends to decrease.",
              },
            ],
            steps: [
              {
                reasoning: "State the definition clearly.",
                working: "opposite directions",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Give a suitable example, e.g. car speed and travel time for a fixed distance.",
                working: "faster speed, less time",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Link example to the definition.",
                working: "one rises while other falls",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Negative correlation: one variable increases as the other decreases; example: speed vs time.",
            commonErrors: ["Giving an example with positive correlation."],
            examinerNote: "R1 for definition, R1 for example, A1 for link.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A scatter graph shows strong positive correlation between hours of revision and test score. Explain why you cannot conclude revision causes higher scores.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correlation and causation",
                statement:
                  "Correlation does not prove causation; other variables may be involved.",
              },
            ],
            steps: [
              {
                reasoning: "Identify that correlation shows association only.",
                working: "association not proof",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Suggest a third variable, e.g. prior ability or motivation.",
                working: "ability/motivation",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Conclude causation cannot be claimed from the graph alone.",
                working: "needs further evidence",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Correlation is not proof; other factors may explain the link.",
            commonErrors: ["Treating correlation as direct cause."],
            examinerNote:
              "R1 for association, R1 for third variable, A1 for conclusion.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why extrapolation beyond the data range can be unreliable, and describe how an outlier might affect a line of best fit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extrapolation",
                statement: "Trends may not continue outside observed data.",
              },
              {
                kind: "principle",
                name: "Line of best fit",
                statement: "It balances overall points, not every point.",
              },
            ],
            steps: [
              {
                reasoning: "Explain trend may change outside the range.",
                working: "trend may not continue",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Explain outlier is far from pattern and has limited influence if line balances all points.",
                working: "limited influence",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Conclude estimates should be treated cautiously.",
                working: "use with caution",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Extrapolation is risky because trends may change; outliers have limited effect if the line balances points.",
            commonErrors: ["Saying outliers always ruin the line."],
            examinerNote:
              "R1 for extrapolation, R1 for outlier effect, A1 for caution.",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q17",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The scatter graph shows the data. What type of correlation does it show?",
          figure: {
            kind: "graph",
            x: [0, 9],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [1, 9],
                  [2, 8],
                  [3, 7],
                  [4, 5],
                  [5, 4],
                  [6, 3],
                  [7, 2],
                  [8, 1],
                ],
                label: "data",
              },
            ],
            caption: "Read the direction of the trend.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive correlation" },
              { id: "b", text: "Negative correlation" },
              { id: "c", text: "No correlation" },
              { id: "d", text: "Perfect positive correlation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correlation",
                statement:
                  "Points falling from upper left to lower right show negative correlation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "As $x$ increases, $y$ decreases — a downward trend.",
                working: "negative",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Negative correlation",
            commonErrors: [
              "Choosing positive because the points are close together.",
              "Confusing correlation with causation.",
            ],
            examinerNote: "B1 for choice (b).",
          },
        },
        {
          id: "mypm3-u3-scatter-graphs-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The scatter graph shows data with the line of best fit $y=2x+3$. Use the graph to estimate the value of $y$ when $x=6$.",
          figure: {
            kind: "graph",
            x: [0, 8],
            y: [0, 16],
            series: [
              {
                kind: "points",
                points: [
                  [1, 5],
                  [2, 7],
                  [3, 9],
                  [4, 11],
                  [5, 13],
                ],
                label: "data",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 3 },
                label: "line of best fit",
              },
            ],
            caption: "Read across from $x=6$ to the line, then down.",
          },
          response: { type: "numeric", parts: [{ label: "y", answer: 15 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Line of best fit",
                statement:
                  "Substitute the $x$ value into the line's equation to estimate $y$.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $x=6$ into $y=2x+3$.",
                working: "y=2(6)+3=15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the estimate.",
                working: "y=15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=15$",
            commonErrors: [
              "Reading the graph imprecisely and giving a non-integer.",
              "Using $y=2x$ and forgetting the $+3$.",
            ],
            examinerNote:
              "M1 for substitution, A1 for 15 (accept 14-16 from graph).",
          },
        },
      ],
    },
    {
      id: "mypm3-u3-probability",
      title: "Tree diagrams and combined events",
      skill:
        "Use tree diagrams to find probabilities of combined events, and distinguish between mutually exclusive and independent events.",
      lesson: {
        sections: [
          {
            heading: "Tree diagrams",
            body: "A **tree diagram** shows all outcomes of two or more events. Multiply along branches to find the probability of a combined outcome, and add the probabilities of the outcomes you want.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 6], y: [-4, 4] },
              elements: [
                { t: "point", at: [0, 0] },
                { t: "segment", from: [0, 0], to: [2, 1.8] },
                { t: "segment", from: [0, 0], to: [2, -1.8] },
                { t: "segment", from: [2, 1.8], to: [4.5, 2.6] },
                { t: "segment", from: [2, 1.8], to: [4.5, 1.0] },
                { t: "segment", from: [2, -1.8], to: [4.5, -1.0] },
                { t: "segment", from: [2, -1.8], to: [4.5, -2.6] },
                {
                  t: "label",
                  at: [1, 0.9],
                  text: "1/2",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1, -0.9],
                  text: "1/2",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1.1, 2.2],
                  text: "H",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1.1, -2.2],
                  text: "T",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [3.3, 3.1],
                  text: "HH",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [3.3, 1.9],
                  text: "HT",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [3.3, -1.1],
                  text: "TH",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [3.3, -3.1],
                  text: "TT",
                  anchor: "middle",
                },
              ],
              caption:
                "Two coin flips: multiply along branches (each final outcome has probability $\\frac{1}{4}$).",
            },
          },
          {
            heading: "Mutually exclusive events",
            body: "Events that **cannot** happen together: $P(A\\text{ or }B)=P(A)+P(B)$. Example: rolling a 1 or a 6 on a fair die: $P=\\frac{1}{6}+\\frac{1}{6}=\\frac{1}{3}$.",
          },
          {
            heading: "Independent events",
            body: "Events where one does not affect the other: $P(A\\text{ and }B)=P(A)\\times P(B)$. Example: flipping two coins: $P(\\text{two heads})=\\frac{1}{2}\\times\\frac{1}{2}=\\frac{1}{4}$.",
          },
          {
            heading: "Tree diagram example",
            body: "Flip a coin then roll a die. First branches: H ($\\frac{1}{2}$), T ($\\frac{1}{2}$). Second branches from each: 1-6 each with probability $\\frac{1}{6}$. $P(H\\text{ and }6)=\\frac{1}{2}\\times\\frac{1}{6}=\\frac{1}{12}$.",
            figure: {
              kind: "table",
              panels: [
                {
                  columns: ["First flip", "Die result", "Probability"],
                  rows: [
                    [
                      "H ($\\frac{1}{2}$)",
                      "6 ($\\frac{1}{6}$)",
                      "$\\frac{1}{12}$",
                    ],
                    [
                      "H ($\\frac{1}{2}$)",
                      "1-5 ($\\frac{5}{6}$)",
                      "$\\frac{5}{12}$",
                    ],
                    ["T ($\\frac{1}{2}$)", "any ($1$)", "$\\frac{1}{2}$"],
                  ],
                },
              ],
              caption:
                "Multiply along the branches: $\\frac{1}{2}\\times\\frac{1}{6}=\\frac{1}{12}$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Mutually exclusive",
            statement: "$P(A\\text{ or }B)=P(A)+P(B)$",
          },
          {
            name: "Independent events",
            statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$",
          },
          {
            name: "Tree diagram rule",
            statement: "Multiply along branches, add across outcomes",
          },
        ],
        workedExample: {
          problem:
            "A bag has 3 red and 2 blue counters. Two counters are drawn without replacement. Find the probability both are red.",
          solution:
            "First draw: $P(R)=\\frac{3}{5}$. Second draw: $P(R)=\\frac{2}{4}=\\frac{1}{2}$. Combined: $\\frac{3}{5}\\times\\frac{1}{2}=\\frac{3}{10}$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-4, 4] },
            elements: [
              { t: "point", at: [0, 0] },
              { t: "segment", from: [0, 0], to: [2, 2] },
              { t: "segment", from: [0, 0], to: [2, -2] },
              { t: "segment", from: [2, 2], to: [4.5, 2.8] },
              { t: "segment", from: [2, 2], to: [4.5, 1.2] },
              { t: "segment", from: [2, -2], to: [4.5, -1.2] },
              { t: "segment", from: [2, -2], to: [4.5, -2.8] },
              {
                t: "label",
                at: [1, 1.1],
                text: "R 3/5",
                anchor: "middle",
              },
              {
                t: "label",
                at: [1, -1.1],
                text: "B 2/5",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 3.2],
                text: "RR",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 1.8],
                text: "RB",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -0.8],
                text: "BR",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -3.2],
                text: "BB",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 2.5],
                text: "2/4",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 1.5],
                text: "2/4",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -0.5],
                text: "3/4",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -1.5],
                text: "1/4",
                anchor: "middle",
              },
            ],
            caption:
              "Draw without replacement: second-draw probabilities change.",
          },
        },
      },
      questions: [
        {
          id: "mypm3-u3-probability-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair die is rolled. What is the probability of rolling a 2 or a 5?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{3}$" },
              { id: "b", text: "$\\frac{1}{6}$" },
              { id: "c", text: "$\\frac{1}{2}$" },
              { id: "d", text: "$\\frac{1}{3}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mutually exclusive events",
                statement: "$P(A\\text{ or }B)=P(A)+P(B)$",
              },
            ],
            steps: [
              {
                reasoning: "Add the probabilities of rolling 2 and rolling 5.",
                working:
                  "P=\\frac{1}{6}+\\frac{1}{6}=\\frac{2}{6}=\\frac{1}{3}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\frac{1}{3}$",
            commonErrors: ["Multiplying instead of adding."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-probability-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two fair coins are flipped. What is the probability of getting two heads?",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.25, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply the probabilities of heads on each coin.",
                working: "P=\\frac{1}{2}\\times\\frac{1}{2}=\\frac{1}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State as decimal or fraction.",
                working: "0.25\\text{ or }\\frac{1}{4}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{1}{4}$ (or $0.25$)",
            commonErrors: ["Adding instead of multiplying."],
            examinerNote: "M1 for multiplication, A1 for 0.25 or 1/4.",
          },
        },
        {
          id: "mypm3-u3-probability-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A bag contains 4 red and 6 blue marbles. Two marbles are drawn **without replacement**. Find the probability that both are red.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.1333, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$",
              },
              {
                kind: "principle",
                name: "Without replacement",
                statement: "The second probability uses the reduced total.",
              },
            ],
            steps: [
              {
                reasoning: "First draw: $P(R)=\\frac{4}{10}=\\frac{2}{5}$.",
                working: "P(R_1)=\\frac{4}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second draw: 3 red remain out of 9 total.",
                working: "P(R_2)=\\frac{3}{9}=\\frac{1}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working:
                  "P=\\frac{2}{5}\\times\\frac{1}{3}=\\frac{2}{15}\\approx0.133",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{2}{15}$ (or $0.133$)",
            commonErrors: [
              "Using $\\frac{4}{10}$ for both draws (with replacement).",
              "Forgetting to reduce the total for the second draw.",
            ],
            examinerNote:
              "M1 for first probability, M1 for second, A1 for product.",
          },
        },
        {
          id: "mypm3-u3-probability-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A spinner has 4 equal sections labelled 1, 2, 3, 4. A fair die is also available.",
          parts: [
            {
              label: "a",
              prompt: "Find the probability of spinning a 2.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Find the probability of spinning an even number.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "The spinner is spun twice. Find the probability of getting the same number both times.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A die is rolled and the spinner is spun. Find the probability of rolling a 6 and spinning a 4.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain why the events in part (d) are independent.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$",
              },
              {
                kind: "principle",
                name: "Independence",
                statement:
                  "Events are independent if the outcome of one does not affect the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "One favourable outcome out of four equal sections.",
                working: "P(2)=\\frac{1}{4}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Even numbers are 2 and 4: two favourable outcomes.",
                working: "P(\\text{even})=\\frac{2}{4}=\\frac{1}{2}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "For each number, probability of matching is $\\frac{1}{4}$; sum over all four.",
                working:
                  "4\\times\\left(\\frac{1}{4}\\times\\frac{1}{4}\\right)=\\frac{4}{16}=\\frac{1}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the probability.",
                working: "\\frac{1}{4}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Multiply the probabilities: $P(6)=\\frac{1}{6}$, $P(4)=\\frac{1}{4}$.",
                working: "\\frac{1}{6}\\times\\frac{1}{4}=\\frac{1}{24}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the probability.",
                working: "\\frac{1}{24}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The die roll does not affect the spinner and vice versa.",
                working: "\\text{no influence between outcomes}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning: "Conclude they are independent.",
                working: "\\text{independent events}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\frac{1}{4}$ (b) $\\frac{1}{2}$ (c) $\\frac{1}{4}$ (d) $\\frac{1}{24}$ (e) the die and spinner do not affect each other",
            commonErrors: [
              "In (c), computing $\\frac{1}{4}+\\frac{1}{4}$ instead of summing all match probabilities.",
              "In (d), adding probabilities instead of multiplying.",
            ],
            examinerNote:
              "B1 B1 for (a),(b); M1 A1 for (c),(d); R1 R1 for (e).",
          },
        },
        {
          id: "mypm3-u3-probability-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A fair die is rolled. What is the probability of an even number?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{2}{3}$" },
              { id: "b", text: "$\\frac{1}{3}$" },
              { id: "c", text: "$\\frac{1}{6}$" },
              { id: "d", text: "$\\frac{1}{2}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement:
                  "$P(\\text{event})=\\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Even numbers are 2, 4, 6: three out of six.",
                working: "\\frac{3}{6}=\\frac{1}{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $\\frac{1}{2}$",
            commonErrors: ["Counting only one even number."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypm3-u3-probability-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Events $A$ and $B$ are mutually exclusive. Which formula gives $P(A \\text{ or } B)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P(A)+P(B)$" },
              { id: "b", text: "$P(A)\\times P(B)$" },
              { id: "c", text: "$P(A)-P(B)$" },
              { id: "d", text: "$1-P(A)P(B)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mutually exclusive events",
                statement: "They cannot happen together, so probabilities add.",
              },
            ],
            steps: [
              {
                reasoning: "Mutually exclusive events cannot overlap.",
                working: "P(A)+P(B)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $P(A)+P(B)$",
            commonErrors: [
              "Multiplying probabilities of mutually exclusive events.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-probability-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Events $A$ and $B$ are independent. Which formula gives $P(A \\text{ and } B)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P(A)+P(B)$" },
              { id: "b", text: "$\\frac{P(A)}{P(B)}$" },
              { id: "c", text: "$P(A)-P(B)$" },
              { id: "d", text: "$P(A)\\times P(B)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Independence means one outcome does not affect the other.",
                working: "P(A)\\times P(B)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $P(A)\\times P(B)$",
            commonErrors: ["Adding instead of multiplying."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-probability-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a tree diagram for two events, how do you find the probability of one combined outcome?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Subtract the smaller probability" },
              { id: "b", text: "Add all branch probabilities" },
              { id: "c", text: "Multiply along the branches" },
              { id: "d", text: "Average the branch probabilities" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tree diagrams",
                statement:
                  "Multiply probabilities along branches for combined outcomes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each path is a product of conditional probabilities.",
                working: "multiply along branches",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Multiply along the branches",
            commonErrors: ["Adding branch probabilities for a single outcome."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypm3-u3-probability-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A ball is drawn from a bag and not replaced. Why does the second draw have different probabilities?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The first draw always gives red" },
              { id: "b", text: "Probability does not change" },
              { id: "c", text: "The total number of balls has changed" },
              { id: "d", text: "The bag becomes biased" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Without replacement",
                statement:
                  "Removing an item changes both favourable and total outcomes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The denominator decreases by one after the first draw.",
                working: "total changes",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The total number of balls has changed",
            commonErrors: ["Using the same probabilities for both draws."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypm3-u3-probability-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two fair coins are tossed. Find the probability of at least one head.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.75 }],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Complementary events",
                statement: "$P(\\text{at least one})=1-P(\\text{none})$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P(\\text{no heads})=\\frac{1}{2}\\times\\frac{1}{2}=\\frac{1}{4}$.",
                working: "1-\\frac{1}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.75$",
            commonErrors: ["Adding $\\frac{1}{2}+\\frac{1}{2}=1$."],
            examinerNote: "M1 for complement, A1 for 0.75.",
          },
        },
        {
          id: "mypm3-u3-probability-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A fair die is rolled. Find the probability of rolling a number greater than 4.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.3333, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Probability",
                statement: "$P=\\frac{\\text{favourable}}{\\text{total}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Favourable outcomes are 5 and 6.",
                working: "\\frac{2}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify to decimal.",
                working: "0.3333",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{1}{3}\\approx0.333$",
            commonErrors: ["Including 4 as greater than 4."],
            examinerNote: "M1 for fraction, A1 for decimal.",
          },
        },
        {
          id: "mypm3-u3-probability-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A bag contains 3 red and 2 blue balls. Two balls are drawn without replacement. Find the probability both are red.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Without replacement",
                statement: "Probabilities change after each draw.",
              },
            ],
            steps: [
              {
                reasoning: "$P(R_1)=\\frac{3}{5}$ and $P(R_2)=\\frac{2}{4}$.",
                working: "\\frac{3}{5}\\times\\frac{2}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply and simplify.",
                working: "\\frac{3}{10}=0.15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.15$",
            commonErrors: ["Using $\\frac{3}{5}$ for both draws."],
            examinerNote: "M1 for conditional probabilities, A1 for 0.15.",
          },
        },
        {
          id: "mypm3-u3-probability-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A spinner numbered 1 to 4 is spun and a fair coin is tossed. Find the probability of spinning a number greater than 2 and getting heads.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$P(\\text{spin}>2)=\\frac{2}{4}=\\frac{1}{2}$ and $P(\\text{head})=\\frac{1}{2}$.",
                working: "\\frac{1}{2}\\times\\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply.",
                working: "0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.25$",
            commonErrors: ["Adding probabilities instead of multiplying."],
            examinerNote: "M1 for product setup, A1 for 0.25.",
          },
        },
        {
          id: "mypm3-u3-probability-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A bag contains 3 red and 1 blue ball. Two balls are drawn with replacement. Find the probability both are red.",
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.5625 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "With replacement",
                statement: "Probabilities stay the same for each draw.",
              },
            ],
            steps: [
              {
                reasoning: "$P(R)=\\frac{3}{4}$ each time.",
                working: "\\left(\\frac{3}{4}\\right)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{9}{16}=0.5625",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5625$",
            commonErrors: ["Reducing the denominator for the second draw."],
            examinerNote: "M1 for square, A1 for 0.5625.",
          },
        },
        {
          id: "mypm3-u3-probability-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between mutually exclusive events and independent events, giving one example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mutually exclusive events",
                statement: "Cannot happen together.",
              },
              {
                kind: "definition",
                name: "Independent events",
                statement: "Outcome of one does not affect the other.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Define mutually exclusive events and give example, e.g. rolling a 1 or 6 on one die.",
                working: "cannot co-occur",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "Define independent events and give example, e.g. tossing a coin and rolling a die.",
                working: "no influence",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Contrast the two concepts clearly.",
                working: "different conditions",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mutually exclusive cannot happen together; independent events do not affect each other.",
            commonErrors: ["Using the same example for both concepts."],
            examinerNote:
              "R1 for mutually exclusive, R1 for independent, A1 for contrast.",
          },
        },
        {
          id: "mypm3-u3-probability-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A bag contains 2 red and 3 blue balls. Two balls are drawn without replacement. Find the probability both are blue and explain how a tree diagram helps.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Without replacement",
                statement: "Probabilities change after each draw.",
              },
              {
                kind: "principle",
                name: "Tree diagrams",
                statement: "Multiply along branches and add required outcomes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First blue: $\\frac{3}{5}$; second blue: $\\frac{2}{4}$.",
                working: "\\frac{3}{5}\\times\\frac{2}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply: $\\frac{6}{20}=0.3$.",
                working: "0.3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Explain tree diagram shows first and second draw branches clearly.",
                working: "branches track outcomes",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$0.3$; tree diagram tracks changing probabilities.",
            commonErrors: ["Using $\\frac{3}{5}$ for both draws."],
            examinerNote:
              "M1 for conditional probabilities, A1 for 0.3, R1 for explanation.",
          },
        },
        {
          id: "mypm3-u3-probability-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The tree diagram shows a counter drawn from a bag, followed by a coin flip. What is the probability of drawing a blue counter and then tails?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-4, 4] },
            elements: [
              { t: "point", at: [0, 0] },
              { t: "segment", from: [0, 0], to: [2, 1.8] },
              { t: "segment", from: [0, 0], to: [2, -1.8] },
              { t: "segment", from: [2, 1.8], to: [4.5, 2.6] },
              { t: "segment", from: [2, 1.8], to: [4.5, 1.0] },
              { t: "segment", from: [2, -1.8], to: [4.5, -1.0] },
              { t: "segment", from: [2, -1.8], to: [4.5, -2.6] },
              {
                t: "label",
                at: [1, 1.1],
                text: "R 2/5",
                anchor: "middle",
              },
              {
                t: "label",
                at: [1, -1.1],
                text: "B 3/5",
                anchor: "middle",
              },
              {
                t: "label",
                at: [1.1, 2.2],
                text: "H",
                anchor: "middle",
              },
              {
                t: "label",
                at: [1.1, -2.2],
                text: "T",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 3.1],
                text: "R,H",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, 1.9],
                text: "R,T",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -1.1],
                text: "B,H",
                anchor: "middle",
              },
              {
                t: "label",
                at: [3.3, -3.1],
                text: "B,T",
                anchor: "middle",
              },
            ],
            caption:
              "Each second branch (coin flip) has probability $\\frac{1}{2}$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{3}{10}$" },
              { id: "b", text: "$\\frac{1}{5}$" },
              { id: "c", text: "$\\frac{3}{5}$" },
              { id: "d", text: "$\\frac{1}{2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Independent events",
                statement: "$P(A\\text{ and }B)=P(A)\\times P(B)$",
              },
              {
                kind: "principle",
                name: "Tree diagram rule",
                statement: "Multiply along branches.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Follow the B then T branches: $\\frac{3}{5}\\times\\frac{1}{2}$.",
                working: "\\frac{3}{5}\\times\\frac{1}{2}=\\frac{3}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching probability.",
                working: "\\frac{3}{10}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac{3}{10}$",
            commonErrors: [
              "Adding $\\frac{3}{5}+\\frac{1}{2}$ instead of multiplying.",
              "Using $P(R)=\\frac{2}{5}$ instead of $P(B)=\\frac{3}{5}$.",
            ],
            examinerNote: "M1 for product, A1 for (a).",
          },
        },
        {
          id: "mypm3-u3-probability-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table shows the probabilities of the three sections of a spinner. What is the probability of spinning red or green? (The events are mutually exclusive.)",
          figure: {
            kind: "table",
            panels: [
              {
                columns: ["Section", "Probability"],
                rows: [
                  ["Red", "$0.35$"],
                  ["Blue", "$0.40$"],
                  ["Green", "$0.25$"],
                ],
              },
            ],
            caption: "Mutually exclusive: add the probabilities.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Probability", answer: 0.6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mutually exclusive events",
                statement: "$P(A\\text{ or }B)=P(A)+P(B)$",
              },
            ],
            steps: [
              {
                reasoning: "Add the probabilities of red and green.",
                working: "0.35+0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.6$",
            commonErrors: [
              "Multiplying $0.35\\times0.25$ instead of adding.",
              "Including blue: $0.35+0.40+0.25=1$.",
            ],
            examinerNote: "M1 for sum, A1 for 0.6.",
          },
        },
      ],
    },
  ],
};

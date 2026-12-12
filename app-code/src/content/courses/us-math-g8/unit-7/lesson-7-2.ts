import type { Lesson } from "../../../types.ts";

export const lesson72: Lesson = {
  id: "m8-u7-lesson-7-2",
  code: "7-2",
  title: "Scatter Plots and Bivariate Data",
  goal: "I CAN create and interpret scatter plots, identify correlations, and draw lines of best fit.",
  standards: ["8.SP.A.1", "8.SP.A.2", "8.SP.A.3", "8.SP.A.4"],
  vocabulary: [
    {
      term: "Scatter plot",
      definition:
        "A graph showing relationship between two variables as points.",
    },
    {
      term: "Bivariate data",
      definition: "Data with two variables measured for each observation.",
    },
    {
      term: "Correlation",
      definition:
        "The relationship between two variables: positive, negative, or none.",
    },
    {
      term: "Line of best fit",
      definition: "A line that best represents the trend in scatter plot data.",
    },
    {
      term: "Outlier",
      definition: "A data point that doesn't follow the general pattern.",
    },
    {
      term: "Association",
      definition: "The relationship between two variables in a scatter plot.",
    },
  ],
  concepts: [
    {
      id: "m8-u7-scatter-plots",
      title: "Creating and interpreting scatter plots",
      skill:
        "Create scatter plots and identify patterns, correlations, and outliers.",
      lesson: {
        sections: [
          {
            heading: "Positive correlation",
            body: "When one variable increases, the other tends to increase. Example: study time vs test scores. Points slope upward from left to right.",
          },
          {
            heading: "Negative correlation",
            body: "When one variable increases, the other tends to decrease. Example: temperature vs heating bill. Points slope downward from left to right.",
          },
          {
            heading: "No correlation",
            body: "No clear pattern. Points are scattered randomly. Example: shoe size vs test scores (usually).",
          },
        ],
        keyFormulas: [
          { name: "Positive", statement: "Both variables increase together" },
          { name: "Negative", statement: "One increases, other decreases" },
          { name: "None", statement: "No clear pattern" },
        ],
        workedExample: {
          problem: "Interpret a scatter plot showing height vs weight.",
          solution: "Positive correlation: taller people tend to weigh more.",
          figure: {
            kind: "graph",
            x: [55, 75],
            y: [100, 165],
            series: [
              {
                kind: "points",
                label: "Height vs weight",
                points: [
                  [58, 108],
                  [60, 115],
                  [62, 120],
                  [64, 128],
                  [66, 135],
                  [68, 142],
                  [70, 150],
                ],
              },
            ],
            caption: "Points rise from left to right: positive correlation.",
          },
        },
      },
      questions: [
        {
          id: "m8-u7-scatter-plots-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A scatter plot shows points sloping upward from left to right. What type of correlation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive" },
              { id: "b", text: "Negative" },
              { id: "c", text: "None" },
              { id: "d", text: "Cannot determine" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Positive correlation",
                statement: "Both variables increase.",
              },
            ],
            steps: [
              {
                reasoning: "Upward slope = positive correlation.",
                evidence: "positive",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Positive",
            commonErrors: ["Confusing positive with negative."],
          },
        },
        {
          id: "m8-u7-scatter-plots-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which scenario likely shows negative correlation?",
          parts: [
            { label: "a", prompt: "Study time vs test scores", marks: 1 },
            { label: "b", prompt: "Temperature vs heating bill", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative correlation",
                statement: "One increases, other decreases.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Positive correlation (more study → higher scores).",
                evidence: "positive",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Negative correlation (warmer → lower heating bill).",
                evidence: "negative",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) Positive (b) Negative",
            commonErrors: ["Not understanding correlation direction."],
          },
        },
        {
          id: "m8-u7-scatter-plots-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "For each scenario, identify the correlation type.",
          parts: [
            { label: "a", prompt: "Hours of sleep vs energy level", marks: 1 },
            { label: "b", prompt: "Car age vs resale value", marks: 1 },
            { label: "c", prompt: "Shoe size vs test scores", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation types",
                statement: "Positive, negative, none.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Positive (more sleep → more energy).",
                evidence: "positive",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Negative (older car → lower value).",
                evidence: "negative",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "None (no logical relationship).",
                evidence: "none",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) Positive (b) Negative (c) None",
            commonErrors: ["Finding correlation where none exists."],
          },
        },
        {
          id: "m8-u7-scatter-plots-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Identify correlation type for each scenario.",
          parts: [
            { label: "a", prompt: "Exercise time vs fitness level", marks: 2 },
            { label: "b", prompt: "Age vs maximum heart rate", marks: 2 },
            { label: "c", prompt: "Height vs shoe size", marks: 2 },
            {
              label: "d",
              prompt: "Coffee consumption vs test scores",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation types",
                statement: "Positive, negative, none.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Positive (more exercise → better fitness).",
                evidence: "positive",
                marks: 2,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Negative (older → lower max heart rate).",
                evidence: "negative",
                marks: 2,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Positive (taller → larger feet).",
                evidence: "positive",
                marks: 2,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Likely none or weak positive (no strong causal link).",
                evidence: "none/weak",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) Positive (b) Negative (c) Positive (d) None/weak",
            commonErrors: ["Assuming correlation implies causation."],
          },
        },
        {
          id: "m8-u7-scatter-plots-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The scatter plot shows the relationship between two variables. What type of correlation does it show?",
          figure: {
            kind: "graph",
            x: [0, 6],
            y: [0, 10],
            series: [
              {
                kind: "points",
                label: "Data",
                points: [
                  [1, 9],
                  [2, 7],
                  [3, 5],
                  [4, 3],
                  [5, 1],
                ],
              },
            ],
            caption: "Points fall from left to right.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Positive" },
              { id: "b", text: "Negative" },
              { id: "c", text: "None" },
              { id: "d", text: "Cannot determine" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative correlation",
                statement: "One variable increases while the other decreases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "As $x$ increases, $y$ decreases — the points slope downward.",
                evidence: "negative",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Negative",
            commonErrors: ["Reading the direction backwards."],
          },
        },
        {
          id: "m8-u7-scatter-plots-q6",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The scatter plot shows five data points that follow a clear upward trend, except for one point. Which point is the outlier?",
          figure: {
            kind: "graph",
            x: [0, 7],
            y: [0, 15],
            series: [
              {
                kind: "points",
                label: "Data",
                points: [
                  [1, 2],
                  [2, 4],
                  [3, 6],
                  [4, 8],
                  [5, 13],
                ],
              },
            ],
            caption: "Four points follow $y = 2x$; one does not.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(1, 2)$" },
              { id: "b", text: "$(2, 4)$" },
              { id: "c", text: "$(4, 8)$" },
              { id: "d", text: "$(5, 13)$" },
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
                reasoning:
                  "The trend suggests $y = 2x$, so at $x = 5$ expect $y = 10$; $(5, 13)$ is far above the pattern.",
                evidence: "(5,13)",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "State the outlier.",
                evidence: "(5,13)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $(5, 13)$",
            commonErrors: ["Choosing a point on the trend instead of off it."],
          },
        },
      ],
    },
    {
      id: "m8-u7-lines-best-fit",
      title: "Lines of best fit",
      skill: "Draw and interpret lines of best fit for scatter plot data.",
      lesson: {
        sections: [
          {
            heading: "Drawing best fit line",
            body: "The line of best fit should pass through or near most points, with roughly equal numbers of points above and below. It represents the overall trend.",
          },
          {
            heading: "Interpreting slope and intercept",
            body: "Slope = rate of change in the relationship. Intercept = predicted value when x = 0. For study time vs scores: slope might be 5 (5 points per hour), intercept 60 (baseline score).",
          },
          {
            heading: "Using for predictions",
            body: "The line allows predictions: for x = 4 hours study, predicted score = 5(4) + 60 = 80. Predictions are estimates, not guarantees.",
          },
        ],
        keyFormulas: [
          { name: "Best fit", statement: "Represents overall trend" },
          { name: "Slope", statement: "Rate of change" },
          { name: "Prediction", statement: "Use equation to estimate" },
        ],
        workedExample: {
          problem: "A line of best fit is $y = 2x + 10$. Predict y when x = 5.",
          solution: "$y = 2(5) + 10 = 20$.",
          figure: {
            kind: "graph",
            x: [0, 8],
            y: [0, 30],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 10 },
                label: "$y=2x+10$",
              },
              {
                kind: "points",
                label: "Data",
                points: [
                  [1, 12],
                  [2, 14],
                  [3, 15],
                  [4, 17],
                  [5, 19],
                  [6, 22],
                ],
              },
            ],
            caption: "The line passes near all the data points.",
          },
        },
      },
      questions: [
        {
          id: "m8-u7-lines-best-fit-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What should a line of best fit do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pass through all points" },
              { id: "b", text: "Pass through or near most points" },
              { id: "c", text: "Be horizontal" },
              { id: "d", text: "Connect first and last points" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Best fit",
                statement: "Represents trend.",
              },
            ],
            steps: [
              {
                reasoning: "Best fit passes through or near most points.",
                evidence: "most points",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Pass through or near most points",
            commonErrors: ["Thinking it must pass through all points."],
          },
        },
        {
          id: "m8-u7-lines-best-fit-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A line of best fit is $y = 3x + 12$. What does the slope represent?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slope",
                statement: "Rate of change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Slope $3$ = y increases by 3 for each 1 increase in x.",
                evidence: "3",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Intercept $12$ = predicted y when x = 0.",
                evidence: "12",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Slope = rate of change; intercept = baseline value",
            commonErrors: ["Not interpreting slope correctly."],
          },
        },
        {
          id: "m8-u7-lines-best-fit-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Use the line of best fit $y = 2x + 8$ to answer questions.",
          parts: [
            { label: "a", prompt: "Predict y when x = 4", marks: 1 },
            { label: "b", prompt: "What is the intercept?", marks: 1 },
            { label: "c", prompt: "What does slope represent?", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Using best fit",
                statement: "Apply equation for predictions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$y = 2(4) + 8 = 16$.",
                evidence: "16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Intercept = $8$.",
                evidence: "8",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Slope $2$ = y increases by 2 per unit x.",
                evidence: "2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) $16$ (b) $8$ (c) Rate of change = $2$",
            commonErrors: ["In (a), arithmetic error."],
          },
        },
        {
          id: "m8-u7-lines-best-fit-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Solve each problem using the line of best fit $y = 4x + 6$.",
          parts: [
            { label: "a", prompt: "Predict y when x = 5", marks: 2 },
            { label: "b", prompt: "What is the y-intercept?", marks: 2 },
            { label: "c", prompt: "What is the slope?", marks: 2 },
            { label: "d", prompt: "If x = 0, what is y?", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) y", answer: 26 },
              { label: "(b) Intercept", answer: 6 },
              { label: "(c) Slope", answer: 4 },
              { label: "(d) y", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Using best fit",
                statement: "Apply equation for predictions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$y = 4(5) + 6 = 26$.",
                working: "26",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Intercept = $6$.",
                working: "6",
                marks: 2,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Slope = $4$.",
                working: "4",
                marks: 2,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$y = 4(0) + 6 = 6$.",
                working: "6",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $26$ (b) $6$ (c) $4$ (d) $6$",
            commonErrors: ["In (d), same as intercept."],
          },
        },
        {
          id: "m8-u7-lines-best-fit-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows a scatter plot with its line of best fit. Use the line to predict the value of $y$ when $x = 4$.",
          figure: {
            kind: "graph",
            x: [0, 8],
            y: [0, 30],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 10 },
                label: "$y=2x+10$",
              },
              {
                kind: "points",
                label: "Data",
                points: [
                  [1, 12],
                  [2, 14],
                  [3, 16],
                  [5, 20],
                  [6, 22],
                  [7, 24],
                ],
              },
            ],
            caption: "Line of best fit: $y = 2x + 10$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$y$", answer: 18 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Using best fit",
                statement: "Substitute into the line equation.",
              },
            ],
            steps: [
              {
                reasoning: "$y = 2(4) + 10 = 18$.",
                working: "2(4) + 10 = 18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the prediction.",
                working: "18",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y = 18$",
            commonErrors: ["Using a nearby data point instead of the line."],
          },
        },
        {
          id: "m8-u7-lines-best-fit-q6",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows hours of study ($x$) versus test score ($y$) with line of best fit $y = 5x + 60$. According to the graph, what does the slope represent?",
          figure: {
            kind: "graph",
            x: [0, 8],
            y: [40, 110],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 5, b: 60 },
                label: "$y=5x+60$",
              },
              {
                kind: "points",
                label: "Scores",
                points: [
                  [1, 66],
                  [2, 70],
                  [3, 74],
                  [4, 78],
                  [5, 84],
                  [6, 90],
                ],
              },
            ],
            caption: "Score rises by about $5$ points per hour of study.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The score increase per hour of study" },
              { id: "b", text: "The score when study time is zero" },
              { id: "c", text: "The total number of hours studied" },
              { id: "d", text: "The highest possible score" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slope",
                statement: "Rate of change in the relationship.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Slope $5$ means the predicted score increases by $5$ points for each additional hour of study; the intercept $60$ is the predicted score at $x = 0$.",
                evidence: "score increase per hour",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Distinguish slope from intercept.",
                evidence: "rate",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "State interpretation.",
                evidence: "score increase per hour",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The score increase per hour of study",
            commonErrors: ["Confusing slope with the y-intercept."],
          },
        },
      ],
    },
    {
      id: "m8-u7-scatter-applications",
      title: "Scatter plot applications",
      skill:
        "Apply scatter plot analysis to real-world data and make predictions.",
      lesson: {
        sections: [
          {
            heading: "Real-world examples",
            body: "Scatter plots are used in science (height vs weight), economics (price vs demand), sports (practice time vs performance), and everyday life (hours studied vs grades).",
          },
          {
            heading: "Correlation vs causation",
            body: "Correlation does NOT imply causation. Ice cream sales and drowning deaths both increase in summer (correlation) but neither causes the other; temperature is the confounding variable.",
          },
          {
            heading: "Making predictions",
            body: "Use the line of best fit to predict values within the range of data (interpolation). Extrapolation (predicting outside range) is less reliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Correlation ≠ causation",
            statement: "Relationship doesn't mean cause",
          },
          { name: "Interpolation", statement: "Predict within data range" },
          {
            name: "Extrapolation",
            statement: "Predict outside data range (risky)",
          },
        ],
        workedExample: {
          problem:
            "A scatter plot shows positive correlation between study time and grades. Does this prove studying causes higher grades?",
          solution:
            "No — correlation doesn't prove causation; other factors may be involved.",
          figure: {
            kind: "graph",
            x: [0, 40],
            y: [0, 100],
            series: [
              {
                kind: "points",
                label: "Ice cream sales",
                points: [
                  [10, 20],
                  [20, 45],
                  [30, 70],
                  [40, 90],
                ],
              },
              {
                kind: "points",
                label: "Drowning incidents",
                points: [
                  [10, 5],
                  [20, 15],
                  [30, 25],
                  [40, 35],
                ],
              },
            ],
            caption:
              "Both rise with temperature — correlated, but neither causes the other.",
          },
        },
      },
      questions: [
        {
          id: "m8-u7-scatter-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Does correlation imply causation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yes" },
              { id: "b", text: "No" },
              { id: "c", text: "Sometimes" },
              { id: "d", text: "Only for positive correlation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation vs causation",
                statement: "Relationship ≠ cause.",
              },
            ],
            steps: [
              {
                reasoning: "Correlation does not imply causation.",
                evidence: "no",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** No",
            commonErrors: ["Confusing correlation with causation."],
          },
        },
        {
          id: "m8-u7-scatter-applications-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A scatter plot shows positive correlation between ice cream sales and drowning deaths. What explains this?",
          parts: [
            { label: "a", prompt: "Ice cream causes drowning", marks: 1 },
            {
              label: "b",
              prompt: "Temperature is a confounding variable",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Confounding variable",
                statement: "Hidden factor affecting both.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "No causal relationship.",
                evidence: "no",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Hot weather increases both ice cream sales and swimming (drowning risk).",
                evidence: "temperature",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) No (b) Temperature is confounding variable",
            commonErrors: ["Assuming correlation = causation."],
          },
        },
        {
          id: "m8-u7-scatter-applications-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "For each pair, determine if correlation is likely causal or not.",
          parts: [
            { label: "a", prompt: "Smoking and lung cancer", marks: 1 },
            { label: "b", prompt: "Shoe size and test scores", marks: 1 },
            { label: "c", prompt: "Exercise and fitness", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Causation",
                statement: "One variable causes the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Likely causal (established medical evidence).",
                evidence: "causal",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Not causal (no logical link).",
                evidence: "not causal",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Likely causal (exercise improves fitness).",
                evidence: "causal",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) Causal (b) Not causal (c) Causal",
            commonErrors: ["Assuming all correlations are causal."],
          },
        },
        {
          id: "m8-u7-scatter-applications-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Analyze each scenario.",
          parts: [
            {
              label: "a",
              prompt:
                "A study finds positive correlation between homework time and grades. Is this causal?",
              marks: 2,
            },
            { label: "b", prompt: "What is interpolation?", marks: 2 },
            { label: "c", prompt: "Why is extrapolation risky?", marks: 2 },
            {
              label: "d",
              prompt: "Give an example of a confounding variable.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation vs causation",
                statement: "Relationship ≠ cause.",
              },
              {
                kind: "definition",
                name: "Interpolation/Extrapolation",
                statement: "Predict within/outside range.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Possibly causal, but other factors (ability, motivation) may contribute.",
                evidence: "possibly",
                marks: 2,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Predicting values within the range of observed data.",
                evidence: "within range",
                marks: 2,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Predicting outside data range is unreliable; trend may not continue.",
                evidence: "unreliable",
                marks: 2,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Example: temperature affecting both ice cream sales and drowning.",
                evidence: "temperature",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) Possibly causal (b) Predict within range (c) Trend may not continue (d) Temperature example",
            commonErrors: ["Assuming correlation proves causation."],
          },
        },
        {
          id: "m8-u7-scatter-applications-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table compares three variable pairs. According to the table, which pair shows a correlation that is NOT causal?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Variable pairs",
                columns: ["Pair", "Correlated?", "Causal?"],
                rows: [
                  ["Ice cream sales / drowning", "Yes", "No (confounded)"],
                  ["Exercise time / fitness", "Yes", "Yes"],
                  ["Shoe size / test scores", "No", "No"],
                ],
              },
            ],
            caption: "Correlation does not always mean causation.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ice cream sales / drowning" },
              { id: "b", text: "Exercise time / fitness" },
              { id: "c", text: "Shoe size / test scores" },
              { id: "d", text: "None of them" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Correlation vs causation",
                statement: "A correlation may be explained by a confounding variable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only the first row is correlated but not causal; temperature confounds it.",
                evidence: "ice cream / drowning",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "State the pair.",
                evidence: "ice cream / drowning",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Ice cream sales / drowning",
            commonErrors: ["Picking a pair with no correlation at all."],
          },
        },
        {
          id: "m8-u7-scatter-applications-q6",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows data for $x$ from $10$ to $50$ with line of best fit $y = 1.5x + 20$. Enter the predicted value of $y$ when $x = 30$, and state whether this prediction is interpolation or extrapolation.",
          figure: {
            kind: "graph",
            x: [0, 60],
            y: [0, 110],
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 1.5, b: 20 },
                label: "$y=1.5x+20$",
              },
              {
                kind: "points",
                label: "Data",
                points: [
                  [10, 35],
                  [20, 50],
                  [40, 80],
                  [50, 95],
                ],
              },
            ],
            caption: "Data range is $x = 10$ to $50$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Predicted $y$", answer: 65 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interpolation",
                statement: "Predicting within the observed data range.",
              },
            ],
            steps: [
              {
                reasoning: "$y = 1.5(30) + 20 = 45 + 20 = 65$.",
                working: "1.5(30) + 20 = 65",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x = 30$ lies inside the data range $10$ to $50$, so this is interpolation.",
                working: "10 < 30 < 50",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "State the prediction.",
                working: "65",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y = 65$; interpolation",
            commonErrors: ["Calling it extrapolation because $30$ is not a data point."],
          },
        },
      ],
    },
  ],
};

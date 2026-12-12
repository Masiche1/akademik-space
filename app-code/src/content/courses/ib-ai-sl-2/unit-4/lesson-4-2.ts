import type { Lesson } from "../../../types.ts";

export const lesson42: Lesson = {
  id: "aisl-u4-lesson-4-2",
  code: "4-2",
  title: "Bivariate Data",
  goal: "I CAN calculate and interpret Pearson's and Spearman's correlation coefficients and use regression lines to make predictions.",
  standards: ["SL 4.4", "SL 4.10"],
  vocabulary: [
    {
      term: "Scatter diagram",
      definition:
        "A graph of paired data $(x, y)$ used to see whether a relationship exists.",
    },
    {
      term: "Pearson's product-moment correlation coefficient",
      definition:
        "A value $r$ with $-1\\le r\\le 1$ measuring the strength and direction of a linear relationship.",
    },
    {
      term: "Regression line of $y$ on $x$",
      definition:
        "The line $y=ax+b$ that minimizes the sum of squared vertical distances; used to predict $y$ from $x$.",
    },
    {
      term: "Interpolation",
      definition:
        "Predicting within the range of the data; generally reliable if the correlation is strong.",
    },
    {
      term: "Extrapolation",
      definition:
        "Predicting outside the range of the data; unreliable because the trend may not continue.",
    },
    {
      term: "Spearman's rank correlation coefficient",
      definition:
        "The value $r_s$ obtained by applying Pearson's formula to the ranks; it measures how well a relationship is monotonic.",
    },
    {
      term: "Monotonic",
      definition:
        "A relationship in which $y$ always increases (or always decreases) as $x$ increases, not necessarily at a constant rate.",
    },
  ],
  concepts: [
    {
      id: "aisl-u4-pearson-regression",
      title: "Pearson's r, regression, interpolation and extrapolation",
      skill:
        "Use a GDC to find $r$ and the regression line, interpret both in context, and judge the reliability of predictions.",
      lesson: {
        sections: [
          {
            heading: "Correlation",
            body: "Pearson's $r$ measures **linear** correlation. Values near $+1$ indicate strong positive linear correlation, near $-1$ strong negative, and near $0$ little or no linear correlation. Rough guide: $|r|\\ge0.9$ very strong, $0.7\\le|r|<0.9$ strong, $0.5\\le|r|<0.7$ moderate. Correlation does not imply causation. Always look at the scatter diagram: a curved pattern can give a deceptively high or low $r$.",
            figure: {
              kind: "graph",
              x: [0, 7],
              y: [0, 9],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2],
                    [2, 3],
                    [3, 3.5],
                    [4, 5],
                    [5, 6],
                    [6, 7],
                  ],
                  label: "scatter",
                },
                {
                  kind: "fn",
                  fn: { name: "linear", a: 1, b: 1, c: 0 },
                  dashed: true,
                  label: "regression line",
                },
              ],
              caption:
                "Points close to a straight line give $r$ near $\\pm 1$; spread gives $r$ near $0$.",
            },
          },
          {
            heading: "Regression and prediction",
            body: "Enter the data into your GDC to obtain $r$ and the line $y=ax+b$ of $y$ on $x$. The gradient $a$ is the predicted change in $y$ for each one-unit increase in $x$; the intercept $b$ is the predicted $y$ when $x=0$ (meaningful only if $x=0$ is sensible). Use the line to predict $y$ only; to predict $x$ you need the regression of $x$ on $y$. Interpolation (inside the data range) is reliable when $|r|$ is high; extrapolation is not.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Interpreting $s = 1.02h - 3.5$",
                  columns: ["Part", "Value", "Meaning"],
                  rows: [
                    [
                      "Gradient $a$",
                      "$1.02$",
                      "Span increases $1.02$ cm per $1$ cm of height",
                    ],
                    [
                      "Intercept $b$",
                      "$-3.5$",
                      "Predicted span at $h=0$ — not meaningful in context",
                    ],
                    [
                      "Correlation $r$",
                      "$0.95$",
                      "Very strong positive linear correlation",
                    ],
                  ],
                },
              ],
              caption:
                "Interpret each part of the regression output in context.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Regression line of $y$ on $x$",
            statement: "$y=ax+b$ (from the GDC)",
          },
          { name: "Range of $r$", statement: "$-1\\le r\\le 1$" },
        ],
        workedExample: {
          problem:
            "For data on height $h$ (cm) and arm span $s$ (cm) the GDC gives $s=1.02h-3.5$ with $r=0.95$. Predict the span of a person 170 cm tall and comment.",
          solution:
            "$s=1.02(170)-3.5=169.9$ cm. Since 170 cm lies within the data range and $r=0.95$ indicates very strong positive correlation, the prediction is reliable.",
          figure: {
            kind: "graph",
            x: [130, 190],
            y: [130, 190],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [140, 140],
                  [150, 149],
                  [160, 159],
                  [170, 169],
                  [180, 180],
                ],
                label: "data",
              },
              {
                kind: "fn",
                fn: { name: "linear", a: 1.02, b: -3.5, c: 0 },
                dashed: true,
                label: "$s = 1.02h - 3.5$",
              },
            ],
            points: [{ at: [170, 169.9], label: "prediction" }],
            caption:
              "The regression line passes through the data cloud; $h = 170$ is inside the data range.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-pearson-regression-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A study of cities finds that for the variables 'average winter temperature' and 'heating cost', Pearson's $r=-0.92$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "There is a strong negative linear correlation.",
              },
              { id: "b", text: "There is a weak negative linear correlation." },
              {
                id: "c",
                text: "There is a strong positive linear correlation.",
              },
              {
                id: "d",
                text: "Lower temperatures do not affect heating cost.",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Meaning of $r$",
                statement:
                  "The sign of $r$ gives the direction and $|r|$ the strength of linear correlation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=-0.92$ is negative and close to $-1$, so the linear correlation is strong and negative.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Ignoring the sign of $r$.",
              "Thinking a negative $r$ means a weak relationship.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Seven students recorded their weekly revision time $x$ (hours) and test score $y$ (%).\n\n| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |\n|---|---|---|---|---|---|---|---|\n| $y$ | 48 | 52 | 55 | 61 | 64 | 70 | 81 |\n\nUse your GDC to find (a) Pearson's $r$ to 3 significant figures, and (b) the score predicted by the regression line of $y$ on $x$ for a student who revises for 5.5 hours. Give the prediction to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 0.978, tolerance: 0.0006 },
              { label: "(b) Predicted score", answer: 69.3, tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regression line",
                statement:
                  "The line of $y$ on $x$ is found by the GDC as $y=ax+b$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Enter the data into the statistics lists and perform linear regression.",
                working: "r=0.978,\\quad y=5.14x+41.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $r$.",
                working: "r=0.978",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=5.5$ into the regression equation.",
                working: "y=5.1429(5.5)+41",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "y=69.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=0.978$ (b) 69.3%",
            commonErrors: [
              "Entering $x$ and $y$ lists the wrong way round, which changes the line (though not $r$).",
            ],
            examinerNote:
              "Accept $69.2$ to $69.3$ if rounded coefficients from the GDC are used (FT).",
          },
        },
        {
          id: "aisl-u4-pearson-regression-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A scientist counts bacteria $y$ (thousands) in a culture at hourly times $x$.\n\n| $x$ (hours) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n|---|---|---|---|---|---|---|---|---|\n| $y$ | 5 | 6 | 9 | 15 | 28 | 55 | 95 | 160 |\n\n**(a)** Use your GDC to find $r$ to 3 significant figures.\n\n**(b)** Find the regression line of $y$ on $x$ and use it to predict $y$ when $x=9$, to 3 significant figures.\n\n**(c)** Explain why the prediction is unlikely to be reliable even though $r$ is fairly high.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 0.886, tolerance: 0.0006 },
              {
                label: "(b) Prediction at $x=9$ (thousands)",
                answer: 137,
                tolerance: 0.6,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Linear model",
                statement:
                  "$r$ only measures the strength of a linear relationship; a curved scatter indicates a non-linear model.",
              },
              {
                kind: "principle",
                name: "Extrapolation",
                statement: "Predictions outside the data range are unreliable.",
              },
            ],
            steps: [
              {
                reasoning: "Use GDC linear regression.",
                working: "r=0.886,\\quad y=20.0x-43.4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=9$ into the regression line.",
                working: "y=20.0119(9)-43.4286",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "y\\approx137",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The scatter is curved (exponential growth), so a straight line is a poor model; also $x=9$ lies outside the range of the data (extrapolation).",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $r=0.886$ (b) approximately 137 thousand (c) the data is curved and $x=9$ is extrapolation",
            commonErrors: [
              "Treating a high $r$ as proof that a linear model is appropriate.",
            ],
            examinerNote: "Accept 136 to 137 if rounded coefficients are used.",
          },
        },
        {
          id: "aisl-u4-pearson-regression-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A cafe owner records the midday temperature $x$ (degrees Celsius) and the number of cold drinks $y$ sold on seven days.\n\n| $x$ | 14 | 17 | 19 | 22 | 25 | 28 | 30 |\n|---|---|---|---|---|---|---|---|\n| $y$ | 31 | 38 | 42 | 50 | 57 | 63 | 70 |",
          parts: [
            {
              label: "a",
              prompt:
                "Use your GDC to find Pearson's $r$, to 3 significant figures, and describe the correlation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the equation of the regression line of $y$ on $x$, with coefficients to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Interpret the gradient of the line in context.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Estimate the number of drinks sold when the temperature is 20 degrees Celsius.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Estimate the sales when the temperature is 40 degrees Celsius, and comment on the reliability of this estimate.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 0.999, tolerance: 0.0006 },
              { label: "(b) Gradient", answer: 2.39, tolerance: 0.005 },
              { label: "(b) Intercept", answer: -2.83, tolerance: 0.005 },
              { label: "(d) Drinks at 20 degrees", answer: 45, tolerance: 0.2 },
              {
                label: "(e) Drinks at 40 degrees",
                answer: 92.9,
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regression line",
                statement:
                  "The line of $y$ on $x$ is $y=ax+b$ with $a$ and $b$ from the GDC.",
              },
              {
                kind: "principle",
                name: "Interpolation and extrapolation",
                statement:
                  "Predictions within the data range are reliable if $|r|$ is high; outside it they are not.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Enter the data and run linear regression.",
                working: "r=0.999",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Interpret: $r$ is very close to $+1$.",
                working: "\\text{very strong positive linear correlation}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning: "Gradient from the GDC.",
                working: "a=2.39",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Intercept from the GDC.",
                working: "y=2.39x-2.83",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The gradient is the change in $y$ per unit change in $x$.",
                working: "\\text{each }1^\\circ\\text{C rise}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "In context, about 2.39 more cold drinks are sold for each 1 degree increase in temperature.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Substitute $x=20$.",
                working: "y=2.39(20)-2.83",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate (about 45 drinks).",
                working: "y\\approx45.0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Substitute $x=40$.",
                working: "y=2.39(40)-2.83\\approx92.9",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "40 degrees is outside the data range (14 to 30), so this is extrapolation and is unreliable: sales may level off or customers may stay away in extreme heat.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $r=0.999$, very strong positive correlation (b) $y=2.39x-2.83$ (c) about 2.39 more drinks per extra degree (d) about 45 drinks (e) about 93 drinks, unreliable as extrapolation",
            commonErrors: [
              "Saying the gradient is the number of drinks sold at 1 degree.",
              "Not commenting that 40 is outside the data range.",
            ],
            examinerNote:
              "Accept 44.9 to 45.0 in (d) and 92.8 to 92.9 in (e) from rounded coefficients.",
          },
        },
        {
          id: "aisl-u4-pearson-regression-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For a set of paired data, Pearson's correlation coefficient is $r=0.35$. Which statement best describes the relationship?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "There is a strong negative linear correlation",
              },
              { id: "b", text: "There is a weak positive linear correlation" },
              {
                id: "c",
                text: "There is no relationship between the variables",
              },
              {
                id: "d",
                text: "There is a strong positive linear correlation",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Meaning of $r$",
                statement:
                  "$|r|\\ge0.7$ is strong, $0.5\\le|r|<0.7$ moderate, and smaller values are weak.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=0.35$ is positive but small in magnitude, so the linear correlation is weak and positive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Treating any positive $r$ as 'strong'."],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Ice cream sales and the number of people who drown have a correlation of $r=0.91$. What is the correct conclusion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Eating ice cream causes drowning" },
              { id: "b", text: "The variables are independent" },
              {
                id: "c",
                text: "There is a strong positive association, but correlation does not prove causation",
              },
              { id: "d", text: "Drowning causes ice cream sales" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correlation and causation",
                statement:
                  "Correlation does not imply causation; a third variable (here, hot weather) may explain both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=0.91$ shows a strong positive linear association between the two variables.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Correlation alone cannot establish that one variable causes the other.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Inferring causation directly from a high correlation coefficient.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Four scatter diagrams are described. Which is most likely to give a Pearson's $r$ close to 0?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Points rising steadily from bottom left to top right",
              },
              { id: "b", text: "Points scattered randomly with no pattern" },
              {
                id: "c",
                text: "Points falling steadily from top left to bottom right",
              },
              {
                id: "d",
                text: "Points lying exactly on a horizontal line with no variation in $y$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pearson's $r$",
                statement:
                  "$r$ near 0 indicates little or no linear correlation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Random scatter with no pattern has no linear association, so $r$ is close to 0.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: [
              "Choosing (d): with no variation in $y$, $r$ is undefined rather than 0.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A coach records the number of training sessions $x$ per week and the number of goals $y$ scored in a match for six players.\n\n| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| $y$ | 2 | 5 | 4 | 8 | 7 | 10 |\n\nUse your GDC to find Pearson's $r$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$r$", answer: 0.922, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pearson's $r$",
                statement:
                  "Found by linear regression on the GDC; $-1\\le r\\le 1$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Enter the data into two lists and run linear regression (Pearson).",
                working: "r=0.9223\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State to 3 significant figures.",
                working: "r=0.922",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r=0.922$",
            commonErrors: [
              "Entering the lists in the wrong order does not change $r$, but swapping which variable is $x$ changes the regression line.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q9",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A coach records the number of training sessions $x$ per week and the number of goals $y$ scored in a match for six players.\n\n| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| $y$ | 2 | 5 | 4 | 8 | 7 | 10 |\n\nThe GDC gives the regression line of $y$ on $x$ as $y=1.43x+1.00$ (to 3 significant figures).\n\n**(a)** Write down the gradient of the regression line, to 3 significant figures.\n\n**(b)** Predict the number of goals scored by a player who trains 7 times per week.",
          parts: [
            { label: "a", prompt: "Gradient of the line.", marks: 2 },
            { label: "b", prompt: "Predicted goals at $x=7$.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Gradient", answer: 1.43, tolerance: 0.005 },
              { label: "(b) Predicted goals", answer: 11, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Regression line",
                statement:
                  "In $y=ax+b$, $a$ is the predicted change in $y$ per unit increase in $x$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Read the coefficient of $x$ from the GDC regression output.",
                working: "a=1.4286\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State to 3 significant figures.",
                working: "a=1.43",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Substitute $x=7$ into the unrounded equation $y=\\frac{10}{7}x+1$.",
                working: "y=\\frac{10}{7}(7)+1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "y=11",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1.43 (b) 11 goals",
            commonErrors: [
              "Using the rounded gradient 1.43 to get 11.01 instead of the exact 11.",
              "Interpreting the gradient as the number of goals at one session rather than the change per session.",
            ],
            examinerNote: "Accept 11.0 to 11.1 from rounded coefficients (FT).",
          },
        },
        {
          id: "aisl-u4-pearson-regression-q10",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A biologist records the number of hours $x$ since a culture was started and the number of cells $y$ (thousands) present.\n\n| $x$ | 1 | 2 | 3 | 4 | 5 |\n|---|---|---|---|---|---|\n| $y$ | 9 | 8 | 5 | 3 | 1 |\n\nUse your GDC to find (a) Pearson's $r$ to 3 significant figures, and (b) the value of $y$ predicted by the regression line of $y$ on $x$ when $x=6$.",
          parts: [
            { label: "a", prompt: "$r$ to 3 s.f.", marks: 2 },
            { label: "b", prompt: "Predicted $y$ at $x=6$.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: -0.992, tolerance: 0.0006 },
              {
                label: "(b) Predicted $y$ at $x=6$ (thousands)",
                answer: -1.1,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sign of $r$",
                statement:
                  "A negative $r$ indicates negative linear correlation.",
              },
              {
                kind: "principle",
                name: "Extrapolation",
                statement: "Predictions outside the data range are unreliable.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Run linear regression on the GDC.",
                working: "r=-0.9922\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State to 3 significant figures.",
                working: "r=-0.992",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The regression line is $y=-2.1x+11.5$; substitute $x=6$.",
                working: "y=-2.1(6)+11.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "y=-1.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $r=-0.992$ (b) $-1.1$ thousand",
            commonErrors: [
              "Dropping the negative sign of $r$.",
              "Not noticing that the prediction is negative and $x=6$ is outside the data range.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The regression line $y=2.1x+15$ is used to predict exam scores $y$ from revision hours $x$, where the data covered $x$ values from 2 to 10. A student revised for 30 hours. Why is the prediction for this student unreliable?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "30 is too far from the mean of $x$" },
              {
                id: "b",
                text: "The intercept 15 makes all predictions unreliable",
              },
              {
                id: "c",
                text: "The regression line cannot be used for individuals",
              },
              {
                id: "d",
                text: "The prediction is extrapolation outside the range of the data, so the trend may not continue",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extrapolation",
                statement:
                  "Predicting outside the range of the observed data is unreliable because the relationship may not continue.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x=30$ lies far outside the observed range 2 to 10, so this is extrapolation.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning:
                  "The linear trend may not hold that far beyond the data, so the prediction is unreliable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Saying the prediction is 'wrong' rather than 'unreliable'; extrapolated values can still be computed.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For data on daily temperature $x$ ($^\\circ$C) and hot drinks sold $y$, the regression line is $y=-3.2x+58$. Which interpretation of the gradient is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "At $0^\\circ$C, 58 drinks are sold" },
              { id: "b", text: "The maximum number of drinks sold is 58" },
              {
                id: "c",
                text: "For each $1^\\circ$C increase in temperature, about 3.2 more drinks are sold",
              },
              {
                id: "d",
                text: "For each $1^\\circ$C increase in temperature, about 3.2 fewer drinks are sold",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interpretation of gradient",
                statement:
                  "The gradient is the predicted change in $y$ per unit increase in $x$; a negative gradient means $y$ decreases as $x$ increases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The gradient $-3.2$ means each 1 degree rise in temperature is associated with about 3.2 fewer drinks sold.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Confusing the intercept (58) with the gradient, or ignoring the negative sign.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A coach records the number of training sessions $x$ per week and the number of goals $y$ scored in a match for six players.\n\n| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|---|\n| $y$ | 2 | 5 | 4 | 8 | 7 | 10 |\n\n**(a)** Use your GDC to find Pearson's $r$, to 3 significant figures, and describe the correlation.\n\n**(b)** Write down the equation of the regression line of $y$ on $x$, with coefficients to 3 significant figures.\n\n**(c)** Predict the number of goals for a player who trains 5 times per week, and comment on the reliability of this prediction.",
          parts: [
            {
              label: "a",
              prompt: "Find $r$ and describe the correlation.",
              marks: 2,
            },
            { label: "b", prompt: "Regression line of $y$ on $x$.", marks: 2 },
            { label: "c", prompt: "Predict at $x=5$ and comment.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Regression line",
                statement:
                  "The line of $y$ on $x$ is $y=ax+b$ from the GDC; gradient $a$ and intercept $b$ are interpreted in context.",
              },
              {
                kind: "principle",
                name: "Interpolation",
                statement:
                  "Predictions within the data range are reliable when $|r|$ is high.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Run linear regression on the GDC.",
                working: "r=0.9223\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$r$ is close to 1, indicating very strong positive linear correlation.",
                working: "r=0.922",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Read the coefficients from the GDC output.",
                working: "y=1.43x+1.00",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the equation with coefficients to 3 s.f.",
                working: "y=1.43x+1.00",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=5$.",
                working: "y=1.4286(5)+1=8.14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate and comment: about 8 goals; $x=5$ lies inside the data range (1 to 6) and $r=0.922$ is very strong, so the prediction is reliable (interpolation).",
                working: "y\\approx8.14",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $r=0.922$, very strong positive correlation (b) $y=1.43x+1.00$ (c) about 8 goals, reliable as interpolation",
            commonErrors: [
              "Describing $r$ without reference to strength and direction.",
              "Not commenting on whether $x=5$ is inside the data range.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A personal trainer records hours of weekly exercise $x$ and the number of press-ups $y$ completed by five clients.\n\n| $x$ | 2 | 4 | 6 | 8 | 10 |\n|---|---|---|---|---|---|\n| $y$ | 3 | 5 | 7 | 8 | 12 |\n\n**(a)** Use your GDC to find Pearson's $r$, to 3 significant figures, and describe the correlation.\n\n**(b)** Write down the equation of the regression line of $y$ on $x$, with coefficients to 3 significant figures.\n\n**(c)** Interpret the gradient in context.\n\n**(d)** Predict the number of press-ups for a client who exercises 12 hours per week, and comment on the reliability of this estimate.",
          parts: [
            {
              label: "a",
              prompt: "Find $r$ and describe the correlation.",
              marks: 2,
            },
            { label: "b", prompt: "Regression line of $y$ on $x$.", marks: 2 },
            { label: "c", prompt: "Interpret the gradient.", marks: 2 },
            { label: "d", prompt: "Predict at $x=12$ and comment.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $r$", answer: 0.979, tolerance: 0.0006 },
              { label: "(b) Gradient", answer: 1.05, tolerance: 0.005 },
              { label: "(b) Intercept", answer: 0.7, tolerance: 0.005 },
              {
                label: "(d) Predicted press-ups",
                answer: 13.3,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interpretation of regression coefficients",
                statement:
                  "The gradient is the predicted change in $y$ per unit increase in $x$; predictions outside the data range are extrapolation.",
              },
              {
                kind: "formula",
                name: "Regression line",
                statement: "The line of $y$ on $x$ is $y=ax+b$ from the GDC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Run linear regression on the GDC.",
                working: "r=0.9791\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$r$ is very close to 1: very strong positive linear correlation.",
                working: "r=0.979",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Read the coefficients from the GDC output.",
                working: "y=1.05x+0.7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State gradient and intercept to 3 s.f.",
                working: "a=1.05,\\quad b=0.70",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The gradient is the change in $y$ per unit change in $x$.",
                working: "\\text{per extra hour of exercise}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Each additional hour of weekly exercise is associated with about 1.05 more press-ups.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "Substitute $x=12$.",
                working: "y=1.05(12)+0.7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Evaluate and comment: about 13 press-ups; $x=12$ is outside the data range (2 to 10), so this is extrapolation and may be unreliable.",
                working: "y=13.3",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $r=0.979$, very strong positive correlation (b) $y=1.05x+0.70$ (c) about 1.05 more press-ups per extra hour (d) about 13 press-ups, unreliable as extrapolation",
            commonErrors: [
              "Interpreting the intercept 0.7 as '0.7 press-ups at zero hours' without noting it may not be meaningful.",
              "Not commenting that $x=12$ is outside the data range.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Pearson's correlation coefficient $r$ always satisfies:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$r$ can take any real value" },
              { id: "b", text: "$-1\\le r\\le 1$" },
              { id: "c", text: "$0\\le r\\le 1$" },
              { id: "d", text: "$-100\\le r\\le 100$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of $r$",
                statement:
                  "$-1\\le r\\le 1$; the sign gives direction and the size gives strength.",
              },
            ],
            steps: [
              {
                reasoning: "Pearson's $r$ is bounded between $-1$ and $+1$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $-1\\le r\\le 1$",
            commonErrors: [
              "Thinking $r$ is a percentage or can exceed 1 in magnitude.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q16",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The regression line predicting plant height $y$ (cm) from weeks of growth $x$ is $y=3x-7$, stated as valid for $1\\le x\\le 8$. Find (a) the predicted height at $x=5$, and (b) the value of the regression line at $x=0$.",
          parts: [
            { label: "a", prompt: "Predicted height at $x=5$.", marks: 2 },
            { label: "b", prompt: "Predicted height at $x=0$.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Height at $x=5$", answer: 8 },
              { label: "(b) Height at $x=0$", answer: -7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Regression prediction",
                statement:
                  "Substitute the $x$ value into $y=ax+b$; the intercept need not be meaningful outside context.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $x=5$ into the equation.",
                working: "y=3(5)-7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "y=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $x=0$; the result is the intercept.",
                working: "y=-7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8 cm (b) -7",
            commonErrors: [
              "Not noticing that $x=0$ is outside the valid range, so the negative height is not physically meaningful.",
            ],
            examinerNote:
              "The negative intercept illustrates why $x=0$ may not be sensible in context.",
          },
        },
        {
          id: "aisl-u4-pearson-regression-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Paired data follows a strong curved (non-linear) pattern, but Pearson's $r$ is still fairly high. What is the best conclusion?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$r$ only measures linear association; the scatter diagram should be checked before using a linear model",
              },
              { id: "b", text: "$r$ is always near 0 for curved data" },
              {
                id: "c",
                text: "The regression line will give perfect predictions",
              },
              {
                id: "d",
                text: "The high $r$ proves a linear model is appropriate",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Limitations of $r$",
                statement:
                  "Pearson's $r$ measures only linear association; curved patterns can produce misleading values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A high $r$ does not rule out curvature; the scatter diagram must be inspected before trusting a linear model.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Treating a high $r$ as proof that the data are linear.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q18",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "The scatter diagram shows paired data with Pearson's $r = -0.87$. Which statement best interprets this value?",
          figure: {
            kind: "graph",
            x: [0, 7],
            y: [0, 9],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 8],
                  [2, 7],
                  [3, 6],
                  [4, 4.5],
                  [5, 3.5],
                  [6, 2],
                ],
                label: "data",
              },
            ],
            caption: "As $x$ increases, $y$ tends to decrease.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Strong negative linear correlation" },
              { id: "b", text: "Strong positive linear correlation" },
              { id: "c", text: "No linear correlation" },
              { id: "d", text: "Perfect negative correlation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interpreting $r$",
                statement:
                  "Sign gives direction; magnitude gives strength. $|r| = 0.87$ is strong but not perfect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The negative sign and the downward scatter indicate negative correlation; $|r| = 0.87$ is strong.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Strong negative linear correlation",
            commonErrors: [
              "Choosing (d) — $r = -1$ would be needed for perfect correlation.",
            ],
          },
        },
        {
          id: "aisl-u4-pearson-regression-q19",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows the regression line $y = 2x + 5$ fitted to data with $x$ ranging from $1$ to $9$. Use the line to predict $y$ when $x = 10$, and comment on the reliability of this prediction.",
          figure: {
            kind: "graph",
            x: [0, 11],
            y: [0, 30],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 2, b: 5, c: 0 },
                label: "$y = 2x + 5$",
              },
            ],
            points: [
              { at: [1, 7], label: "" },
              { at: [5, 15], label: "" },
              { at: [9, 23], label: "data ends" },
              { at: [10, 25], label: "prediction?" },
            ],
            caption:
              "$x = 10$ lies just beyond the data range $1 \\le x \\le 9$ — an extrapolation.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Predicted $y$", answer: 25 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interpolation vs extrapolation",
                statement:
                  "Predictions inside the data range are more reliable than those outside it.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $x = 10$ into the regression line.",
                working: "y = 2(10) + 5 = 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Note that $x = 10$ is outside the data range, so this is extrapolation and less reliable.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "State the prediction with the caveat.",
                working: "$y \\approx 25$ (extrapolated — treat with caution)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y = 25$ — an extrapolation, so less reliable",
            commonErrors: [
              "Claiming the prediction is fully reliable without noting the extrapolation.",
            ],
          },
        },
      ],
    },
    {
      id: "aisl-u4-spearman",
      title: "Spearman's rank correlation",
      skill:
        "Rank paired data, calculate $r_s$, and decide when Spearman's coefficient is more appropriate than Pearson's.",
      lesson: {
        sections: [
          {
            heading: "Ranking and the coefficient",
            body: "Spearman's $r_s$ is Pearson's coefficient applied to the **ranks** of the data. Rank each variable (1 for the smallest or largest, consistently), and tied values share the mean of the ranks they occupy. For no ties, $r_s=1-\\dfrac{6\\sum d^2}{n(n^2-1)}$ where $d$ is the difference between the two ranks of each pair. Your GDC can find $r_s$ by entering the ranks and calculating the Pearson coefficient.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Rank differences for 4 pairs",
                  columns: [
                    "Pair",
                    "Rank of $x$",
                    "Rank of $y$",
                    "$d$",
                    "$d^2$",
                  ],
                  rows: [
                    ["1", "$1$", "$1$", "$0$", "$0$"],
                    ["2", "$2$", "$3$", "$-1$", "$1$"],
                    ["3", "$3$", "$2$", "$1$", "$1$"],
                    ["4", "$4$", "$4$", "$0$", "$0$"],
                    ["Total", "", "", "", "$\\sum d^2 = 2$"],
                  ],
                },
              ],
              caption:
                "Square each rank difference, sum them, then apply the formula.",
            },
          },
          {
            heading: "When to use it",
            body: "Use Spearman's coefficient when the relationship is **monotonic but not linear**, when the data are ordinal (already ranks), or when outliers distort Pearson's $r$. A value $r_s=1$ means a perfect increasing monotonic relationship, and $r_s=-1$ a perfect decreasing one. Interpret it the same way as $r$: sign for direction, size for strength.",
            figure: {
              kind: "graph",
              x: [0, 6],
              y: [0, 18],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 1],
                    [2, 2],
                    [3, 4],
                    [4, 8],
                    [5, 16],
                  ],
                  label: "monotonic, curved",
                },
              ],
              caption:
                "A curved but steadily increasing pattern: Pearson's $r$ understates the relationship; Spearman's $r_s$ captures it.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Spearman's coefficient (no ties)",
            statement: "$r_s=1-\\dfrac{6\\sum d^2}{n(n^2-1)}$",
          },
        ],
        workedExample: {
          problem:
            "Two judges rank 5 dancers. The sum of squared rank differences is $\\sum d^2=4$. Find $r_s$.",
          solution:
            "$r_s=1-\\dfrac{6(4)}{5(24)}=1-0.2=0.8$, a strong positive agreement.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Applying the formula",
                columns: ["Quantity", "Value"],
                rows: [
                  ["$n$", "$5$"],
                  ["$\\sum d^2$", "$4$"],
                  ["$n(n^2-1)$", "$5 \\times 24 = 120$"],
                  [
                    "$\\dfrac{6\\sum d^2}{n(n^2-1)}$",
                    "$\\dfrac{24}{120} = 0.2$",
                  ],
                  ["$r_s$", "$1 - 0.2 = 0.8$"],
                ],
              },
            ],
            caption:
              "Substitute $n$ and $\\sum d^2$ into $r_s = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$.",
          },
        },
      },
      questions: [
        {
          id: "aisl-u4-spearman-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For a set of paired data, Spearman's coefficient is $r_s=1$. What does this show?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One variable causes the other." },
              { id: "b", text: "The two variables have no relationship." },
              {
                id: "c",
                text: "As one variable increases, the other always increases.",
              },
              { id: "d", text: "The points lie exactly on a straight line." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1$ means a perfect increasing monotonic relationship.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r_s=1$ means the ranks agree exactly, so the relationship is perfectly increasing (monotonic), but not necessarily linear or causal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Assuming $r_s=1$ requires a straight line."],
          },
        },
        {
          id: "aisl-u4-spearman-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Two critics rank six films. The sum of the squared differences between their ranks is $\\sum d^2=10$. Find Spearman's rank correlation coefficient $r_s$, giving your answer to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0.714, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement: "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=6$ and $\\sum d^2=10$.",
                working: "r_s=1-\\frac{6(10)}{6(36-1)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the fraction.",
                working: "1-\\frac{60}{210}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s=0.714",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r_s=0.714$",
            commonErrors: [
              "Using $n^2$ instead of $n(n^2-1)$ in the denominator.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Eight students sat a mathematics test and a physics test.\n\n| Student | A | B | C | D | E | F | G | H |\n|---|---|---|---|---|---|---|---|---|\n| Maths | 72 | 65 | 88 | 54 | 91 | 60 | 78 | 69 |\n| Physics | 68 | 70 | 85 | 50 | 80 | 62 | 75 | 58 |\n\nRank each set of marks (1 for the lowest mark), then find Spearman's rank correlation coefficient, to 3 significant figures. Interpret your answer.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0.857, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                reasoning: "Rank each test from the lowest mark.",
                working:
                  "\\text{Maths: }5,3,7,1,8,2,6,4;\\quad\\text{Physics: }4,5,8,1,7,3,6,2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Differences are $1,-2,-1,0,1,-1,0,2$, so the squares sum to 12.",
                working: "\\sum d^2=1+4+1+0+1+1+0+4=12",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute with $n=8$.",
                working: "r_s=1-\\frac{6(12)}{8(63)}=0.857",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "A value close to 1 shows a strong positive association: students who do well in maths tend to do well in physics.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$r_s=0.857$; strong positive monotonic association",
            commonErrors: [
              "Ranking one list from highest and the other from lowest.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A biologist records the number of bacteria $y$ (thousands) in a culture each hour for 8 hours.\n\n| $x$ (hours) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n|---|---|---|---|---|---|---|---|---|\n| $y$ | 2 | 3 | 5 | 9 | 17 | 31 | 60 | 115 |",
          parts: [
            {
              label: "a",
              prompt:
                "Use your GDC to find Pearson's $r$ to 3 significant figures.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Rank the values of $y$, and hence find Spearman's coefficient $r_s$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why $r_s$ is greater than $r$ for this data.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State which coefficient better describes the relationship, justifying your answer.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pearson's $r$", answer: 0.86, tolerance: 0.0006 },
              { label: "(b) $r_s$", answer: 1, tolerance: 0.0006 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pearson's $r$",
                statement: "Measures linear association only.",
              },
              {
                kind: "property",
                name: "Spearman's $r_s$",
                statement:
                  "Measures monotonic association, so it equals 1 whenever one variable always increases with the other.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use linear regression on the GDC.",
                working: "r=0.860",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State to 3 s.f.",
                working: "r=0.860",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Since $y$ increases at every step, its ranks are $1,2,\\ldots,8$, identical to the ranks of $x$.",
                working: "\\text{ranks }1,2,3,4,5,6,7,8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Every rank difference is 0.",
                working: "\\sum d^2=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute.",
                working: "r_s=1-\\frac{6(0)}{8(63)}=1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The relationship is perfectly increasing (monotonic), so $r_s=1$.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "But the growth is exponential, not a straight line, so the linear coefficient $r$ is lower.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Spearman's coefficient better describes a non-linear but monotonic relationship.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "It shows that $y$ always increases with $x$; a linear model should not be used for prediction here.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $r=0.860$ (b) $r_s=1$ (c) perfect monotonic but curved (d) Spearman's, because the relationship is monotonic and not linear",
            commonErrors: ["Believing $r_s=1$ means the data are linear."],
          },
        },
        {
          id: "aisl-u4-spearman-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Spearman's rank correlation coefficient is preferred over Pearson's $r$ in which situation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "When the sample size is very large" },
              {
                id: "b",
                text: "When the data are exact measurements on an interval scale",
              },
              { id: "c", text: "When there are no ties in the data" },
              {
                id: "d",
                text: "When the relationship is monotonic but not linear, or the data are ordinal",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spearman's coefficient",
                statement:
                  "Use $r_s$ for monotonic (not necessarily linear) relationships or ordinal data.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Spearman's coefficient measures monotonic association and works on ranks, so it suits non-linear or ordinal data.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Thinking Spearman's is always better; for linear interval data Pearson's is standard.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "For two judges' rankings of the same items, Spearman's coefficient is $r_s=-0.85$. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The rankings show a strong negative monotonic association",
              },
              {
                id: "b",
                text: "The rankings show a strong positive linear association",
              },
              {
                id: "c",
                text: "The rankings show a weak negative monotonic association",
              },
              { id: "d", text: "The rankings are identical" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Interpretation of $r_s$",
                statement:
                  "The sign gives direction and $|r_s|$ gives strength of monotonic association, just like $r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r_s=-0.85$ is negative and close to $-1$, so the monotonic association is strong and negative.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)**",
            commonErrors: [
              "Ignoring the sign or expecting $r_s$ to measure linearity.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "When ranking a set of values from lowest to highest for Spearman's test, the lowest value is given rank:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The largest rank" },
              { id: "b", text: "0" },
              { id: "c", text: "It depends on the value of $n$" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ranking",
                statement:
                  "Ranks are ordinal positions; the convention is consistent (e.g. rank 1 for the lowest value).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ranking from lowest to highest assigns rank 1 to the smallest value.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 1",
            commonErrors: [
              "Ranking one variable from lowest and the other from highest, which reverses the sign of $r_s$.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Two judges rank 7 contestants. The sum of the squared differences between their ranks is $\\sum d^2=14$. Find Spearman's rank correlation coefficient $r_s$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0.75, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=7$ and $\\sum d^2=14$.",
                working: "r_s=1-\\frac{6(14)}{7(49-1)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "1-\\frac{84}{336}=1-0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s=0.75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r_s=0.75$",
            commonErrors: [
              "Using $n^2$ instead of $n(n^2-1)$ in the denominator.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "Five students sat a history test and a geography test.\n\n| Student | A | B | C | D | E |\n|---|---|---|---|---|---|\n| History | 50 | 62 | 55 | 70 | 58 |\n| Geography | 48 | 60 | 66 | 52 | 64 |\n\nRank each set of marks from lowest (rank 1) to highest, and hence find Spearman's rank correlation coefficient $r_s$.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                reasoning: "Rank each test from the lowest mark.",
                working:
                  "\\text{History: }1,4,2,5,3;\\quad\\text{Geography: }1,3,5,2,4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rank differences are $0,1,-3,3,-1$, so the squares sum to 20.",
                working: "\\sum d^2=0+1+9+9+1=20",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute with $n=5$.",
                working: "r_s=1-\\frac{6(20)}{5(25-1)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s=1-\\frac{120}{120}=0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$r_s=0$; no monotonic association between the two tests",
            commonErrors: [
              "Ranking one test from highest to lowest, which would flip the sign.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "For $n=10$ pairs of ranked data, the sum of the squared rank differences is $\\sum d^2=24$. Find Spearman's rank correlation coefficient $r_s$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0.855, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=10$ and $\\sum d^2=24$.",
                working: "r_s=1-\\frac{6(24)}{10(100-1)}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the fraction.",
                working: "1-\\frac{144}{990}=1-0.14545\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s=0.855",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r_s=0.855$",
            commonErrors: [
              "Using $n^2-1=99$ alone in the denominator instead of $n(n^2-1)=990$.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A biologist records bacteria counts that grow exponentially over time. Pearson's $r$ is only 0.86, but Spearman's $r_s$ is 1. Which coefficient better describes the relationship, and why?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Neither, because $r_s=1$ is impossible for real data",
              },
              {
                id: "b",
                text: "Spearman's $r_s$, because the relationship is perfectly monotonic though not linear",
              },
              {
                id: "c",
                text: "Pearson's $r$, because it is always the correct measure",
              },
              {
                id: "d",
                text: "Pearson's $r$, because $r_s$ cannot exceed 0.9",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spearman vs Pearson",
                statement:
                  "$r_s=1$ means a perfect monotonic relationship; it does not require linearity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The data always increase with time (perfectly monotonic) but the growth is curved, so $r_s=1$ while $r<1$.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Believing $r_s=1$ requires a straight line."],
          },
        },
        {
          id: "aisl-u4-spearman-q12",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In a Spearman's test, two values are tied for 3rd and 4th place. How should their ranks be assigned?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ranks 3 and 4 are assigned arbitrarily" },
              { id: "b", text: "Both are assigned rank 3" },
              { id: "c", text: "Both are assigned the mean rank 3.5" },
              {
                id: "d",
                text: "The tie is broken by the order they appear in the list",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tied ranks",
                statement:
                  "Tied values share the mean of the ranks they would have occupied.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tied values share the average of the tied positions, so ranks 3 and 4 become 3.5 each.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Both are assigned the mean rank 3.5",
            commonErrors: [
              "Assigning the tied ranks arbitrarily, which introduces false differences.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Two judges rank six films from best (rank 1) to worst (rank 6).\n\n| Film | A | B | C | D | E | F |\n|---|---|---|---|---|---|---|\n| Judge 1 | 1 | 2 | 3 | 4 | 5 | 6 |\n| Judge 2 | 2 | 1 | 4 | 3 | 6 | 5 |\n\n**(a)** Find $\\sum d^2$, the sum of the squared differences between the two sets of ranks.\n\n**(b)** Hence find Spearman's rank correlation coefficient $r_s$, to 3 significant figures.\n\n**(c)** Interpret your answer.",
          parts: [
            { label: "a", prompt: "Find $\\sum d^2$.", marks: 2 },
            { label: "b", prompt: "Find $r_s$ to 3 s.f.", marks: 2 },
            { label: "c", prompt: "Interpret the coefficient.", marks: 2 },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "(b) $r_s$", answer: 0.829, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rank differences are $-1,1,-1,1,-1,1$, so the squares sum to 6.",
                working: "\\sum d^2=1+1+1+1+1+1=6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the sum.",
                working: "\\sum d^2=6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $n=6$ and $\\sum d^2=6$.",
                working: "r_s=1-\\frac{6(6)}{6(36-1)}=1-\\frac{36}{210}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 s.f.",
                working: "r_s=0.829",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$r_s$ is positive and fairly close to 1, indicating fairly strong agreement between the two judges' rankings.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "Films ranked highly by one judge tend to be ranked highly by the other (positive monotonic association).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\sum d^2=6$ (b) $r_s=0.829$ (c) fairly strong positive agreement between the judges",
            commonErrors: [
              "Counting each rank difference once but forgetting to square it, or squaring the sum instead of summing squares.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A swimming coach (Coach A) ranks 8 swimmers from fastest (rank 1) to slowest (rank 8). A second coach (Coach B) gives the rankings shown.\n\n| Swimmer | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n|---|---|---|---|---|---|---|---|---|\n| Coach A | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n| Coach B | 1 | 3 | 2 | 5 | 4 | 7 | 6 | 8 |\n\n**(a)** Find $\\sum d^2$.\n\n**(b)** Find Spearman's rank correlation coefficient $r_s$, to 3 significant figures.\n\n**(c)** Interpret your answer.\n\n**(d)** State one situation in which Spearman's coefficient would be preferred to Pearson's.",
          parts: [
            { label: "a", prompt: "Find $\\sum d^2$.", marks: 2 },
            { label: "b", prompt: "Find $r_s$ to 3 s.f.", marks: 2 },
            { label: "c", prompt: "Interpret the coefficient.", marks: 2 },
            {
              label: "d",
              prompt: "State when Spearman's is preferred.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "(b) $r_s$", answer: 0.905, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
              {
                kind: "property",
                name: "When to use $r_s$",
                statement:
                  "Prefer Spearman's for monotonic but non-linear relationships or ordinal data.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rank differences are $0,-1,1,-1,1,-1,1,0$, so the squares sum to 8.",
                working: "\\sum d^2=0+1+1+1+1+1+1+0=8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the sum.",
                working: "\\sum d^2=8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $n=8$ and $\\sum d^2=8$.",
                working: "r_s=1-\\frac{6(8)}{8(64-1)}=1-\\frac{48}{504}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate to 3 s.f.",
                working: "r_s=0.905",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$r_s$ is close to 1: strong positive agreement, so the two coaches rank the swimmers similarly.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning:
                  "A swimmer ranked fast by one coach tends to be ranked fast by the other.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Spearman's is preferred when the relationship is monotonic but not linear, or when the data are ordinal (already ranks).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\sum d^2=8$ (b) $r_s=0.905$ (c) strong positive agreement between coaches (d) e.g. monotonic but curved data or ordinal data",
            commonErrors: [
              "Using $n(n^2-1)=8\\times64$ instead of $8\\times63$.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Spearman's rank correlation coefficient measures:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The difference between two means" },
              { id: "b", text: "Only the strength of a linear relationship" },
              { id: "c", text: "The causal link between two variables" },
              {
                id: "d",
                text: "How well a monotonic relationship fits, whether or not it is linear",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spearman's coefficient",
                statement:
                  "It measures monotonic association; a perfect value of $\\pm1$ requires only that ranks agree, not that points lie on a line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Spearman's works on ranks, so it detects monotonic (always increasing or decreasing) relationships, linear or not.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)**",
            commonErrors: [
              "Thinking Spearman's measures only linear correlation like Pearson's.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "For $n=6$ pairs of ranked data, the sum of the squared rank differences is $\\sum d^2=40$. Find Spearman's rank correlation coefficient $r_s$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: -0.143, tolerance: 0.0006 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement:
                  "$r_s=1-\\frac{6\\sum d^2}{n(n^2-1)}$ when there are no ties.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n=6$ and $\\sum d^2=40$.",
                working: "r_s=1-\\frac{6(40)}{6(36-1)}=1-\\frac{240}{210}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "1-1.142857\\ldots",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s=-0.143",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r_s=-0.143$",
            commonErrors: [
              "Reporting a positive value; $\\sum d^2=40$ is large enough to make $r_s$ negative.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For a data set that is perfectly monotonic but curved (for example $y=x^2$ for positive $x$), what are the values of Pearson's $r$ and Spearman's $r_s$ likely to be?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$r=1$ and $r_s=1$" },
              { id: "b", text: "$r=-1$ and $r_s=-1$" },
              { id: "c", text: "$r<1$ (but positive) and $r_s=1$" },
              { id: "d", text: "$r=0$ and $r_s=0$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pearson's $r$",
                statement:
                  "Measures linear association only, so a curve gives $r<1$.",
              },
              {
                kind: "property",
                name: "Spearman's $r_s$",
                statement:
                  "$r_s=1$ for any perfectly increasing monotonic relationship, curved or not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A curve is not a straight line so $r<1$ (though still positive), while the ranks are perfectly ordered so $r_s=1$.",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: [
              "Assuming $r_s=1$ implies the data lie on a straight line.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows the ranks given to 5 items by two judges. Find Spearman's $r_s$ for this data.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Rankings by two judges",
                columns: [
                  "Item",
                  "Judge 1 rank",
                  "Judge 2 rank",
                  "$d$",
                  "$d^2$",
                ],
                rows: [
                  ["A", "$1$", "$1$", "$0$", "$0$"],
                  ["B", "$2$", "$2$", "$0$", "$0$"],
                  ["C", "$3$", "$5$", "$-2$", "$4$"],
                  ["D", "$4$", "$3$", "$1$", "$1$"],
                  ["E", "$5$", "$4$", "$1$", "$1$"],
                  ["Total", "", "", "", "$\\sum d^2 = 6$"],
                ],
              },
            ],
            caption: "There are no ties, so the shortcut formula applies.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "$r_s$", answer: 0.7, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Spearman's coefficient",
                statement: "$r_s = 1 - \\dfrac{6\\sum d^2}{n(n^2-1)}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify $n = 5$ and $\\sum d^2 = 6$ from the table.",
                working: "n = 5,\\ \\sum d^2 = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the formula.",
                working:
                  "r_s = 1 - \\frac{6 \\times 6}{5 \\times 24} = 1 - \\frac{36}{120}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "r_s = 1 - 0.3 = 0.7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the answer.",
                working: "$r_s = 0.7$ — strong positive agreement",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$r_s = 0.7$",
            commonErrors: [
              "Forgetting to square the rank differences before summing.",
              "Using $n^2$ instead of $n(n^2-1)$ in the denominator.",
            ],
          },
        },
        {
          id: "aisl-u4-spearman-q19",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A study records customers' ratings of a restaurant as 'poor', 'fair', 'good' or 'excellent', alongside the number of times they visited. Which coefficient is more appropriate, and why?",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Data types in the study",
                columns: ["Variable", "Type"],
                rows: [
                  ["Rating", "Ordinal (ordered categories)"],
                  ["Visits", "Numerical (counted)"],
                ],
              },
            ],
            caption: "One variable is ordinal — ranks, not raw values.",
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Spearman's $r_s$, because the rating data are ordinal",
              },
              { id: "b", text: "Pearson's $r$, because visits are numerical" },
              {
                id: "c",
                text: "Neither, because ordinal data cannot be correlated",
              },
              {
                id: "d",
                text: "Pearson's $r$, because it is always preferred",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "When to use Spearman's",
                statement:
                  "Use $r_s$ for ordinal data, monotonic non-linear relationships, or when outliers distort $r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ratings are ordered categories, not interval measurements, so ranks (Spearman) are appropriate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the matching choice.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Spearman's $r_s$ — the rating data are ordinal",
            commonErrors: [
              "Choosing Pearson's just because one variable is numerical.",
            ],
          },
        },
      ],
    },
  ],
};

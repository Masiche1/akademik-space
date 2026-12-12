import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson63: Lesson = {
  id: "edialphys-u6-lesson-6-3",
  code: "6-3",
  title: "Processing Data and Evaluating Results",
  goal: "I CAN process data, identify trends and evaluate the reliability of a practical result.",
  standards: ["WPH16 Practical Skills in Physics II"],
  vocabulary: [
    {
      term: "Independent variable",
      definition: "The variable deliberately changed by the investigator.",
    },
    {
      term: "Dependent variable",
      definition: "The variable measured or observed as a result.",
    },
    {
      term: "Control variable",
      definition: "A variable kept constant so the test is fair.",
    },
    {
      term: "Reliability",
      definition: "Consistency of repeated measurements or results.",
    },
    {
      term: "Validity",
      definition: "Whether the method measures what it claims to measure.",
    },
    {
      term: "Anomalous result",
      definition: "A result that does not fit the pattern of the others.",
    },
    {
      term: "Uncertainty",
      definition: "Estimated range of doubt in a measurement.",
    },
    {
      term: "Physics core practical",
      definition:
        "A specified practical technique required by the Pearson Edexcel Physics specification.",
    },
  ],
  concepts: [
    {
      id: "edialphys-u6-l3c1-processing",
      title: "Processing and presenting data",
      skill: "Plot, describe and interpret practical data.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of distance-time, velocity-time, current-voltage and oscillation data must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Variable", "Role", "Data example"],
              [
                ["Independent", "Plotted on x-axis", "Time / voltage / length"],
                ["Dependent", "Plotted on y-axis", "Distance / current / period"],
                ["Control", "Kept constant", "Mass, temperature, amplitude"],
              ],
              {
                caption:
                  "For processed data, the independent variable goes on the x-axis and the measured quantity on the y-axis.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in distance-time, velocity-time, current-voltage and oscillation data. Discuss systematic error, random error and how each affects validity and reliability.",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Consistency", "Repeat readings and average"],
                  ["Precision", "Small spread / tight scatter"],
                  ["Calibration", "Check zero and instrument scale"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Axes show intended variables"],
                  ["Right range", "Data spans useful interval"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "A valid graph plots the right quantities with sensible axes; a reliable one is backed by repeated readings.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 1.1],
                    [2, 2.0],
                    [3, 3.1],
                    [4, 3.9],
                    [5, 5.2],
                    [6, 8.9],
                  ],
                  color: "#dc2626",
                  label: "distance vs time",
                },
              ],
              caption:
                "Distance–time data: the point at $t = 6\\ \\text{s}$ lies off the trend — investigate before excluding; a refined method (e.g. light gate) narrows the uncertainty interval.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "distance-time, velocity-time, current-voltage and oscillation data: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in distance-time, velocity-time, current-voltage and oscillation data reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 1.9],
                  [4, 4.1],
                  [6, 5.9],
                  [8, 8.2],
                  [10, 10.1],
                ],
                color: "#2563eb",
                label: "processed data",
              },
            ],
            caption:
              "Processed distance–time data after averaging repeats — a straight line through the origin indicates constant speed.",
          }),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l3c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which graph is most appropriate for showing how distance-time, velocity-time, current-voltage and oscillation data changes with time?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A pie chart",
              },
              {
                id: "b",
                text: "A bar chart of categories",
              },
              {
                id: "c",
                text: "A pictogram",
              },
              {
                id: "d",
                text: "A line graph",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Graph choice",
                statement: "Continuous variables use line graphs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Time against a continuous variable uses a line graph.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Time against a continuous variable uses a line graph.",
            commonErrors: ["Choosing a chart for categorical data."],
          },
        },
        {
          id: "edialphys-u6-l3c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "The mean of $4.2, 4.5, 4.4, 4.3$ and $4.6$ is required to 2 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 4.4,
                tolerance: 0.05,
                unit: "",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mean",
                statement: "Mean = sum / count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum $=4.2+4.5+4.4+4.3+4.6=22.0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 5: $22.0/5=4.40$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $=4.4$ to 2 s.f.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.4",
            commonErrors: ["Rounding before adding."],
          },
        },
        {
          id: "edialphys-u6-l3c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to process and present data from distance-time, velocity-time, current-voltage and oscillation data, including axes, units and how to identify a trend.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Data presentation",
                statement: "Axes, units, trend.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Independent variable on x-axis, dependent on y-axis.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Both axes labelled with units.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Trend described using data.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Anomalies/errors considered.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Correct axes/units and trend interpretation",
            commonErrors: ["Plotting without units."],
          },
        },
        {
          id: "edialphys-u6-l3c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Data for distance-time, velocity-time, current-voltage and oscillation data are shown in a table described in words. (a) State how the data should be plotted. (b) Describe the trend shown. (c) Explain how the data support a conclusion about distance-time, velocity-time, current-voltage and oscillation data.",
          parts: [
            {
              label: "a",
              prompt: "Plotting",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Trend",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Conclusion",
              marks: 4,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Data analysis",
                statement: "Plot, trend, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "Correct graph type and axes.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Units and labels included.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Scale appropriate.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Trend described quantitatively.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning:
                  "Trend linked to distance-time, velocity-time, current-voltage and oscillation data.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Direction/magnitude stated.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Conclusion supported by data.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning: "Evidence referenced.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Limitations considered.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Final judgement.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer: "Correct plotting; trend; supported conclusion",
            commonErrors: ["Conclusion not linked to evidence."],
          },
        },
      ],
    },
    {
      id: "edialphys-u6-l3c2-evaluation",
      title: "Evaluation and uncertainty",
      skill: "Assess uncertainty, limitations and improvements.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of physics measurement uncertainty and graph gradients must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Variable", "Role", "Uncertainty example"],
              [
                ["Independent", "What is changed", "Length / time interval"],
                ["Dependent", "What is measured", "Gradient of graph"],
                ["Control", "Kept constant", "Graph scale, best-fit method"],
              ],
              {
                caption:
                  "Gradient = rise/run; the gradient's uncertainty combines the uncertainties of the chosen points.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in physics measurement uncertainty and graph gradients. Discuss systematic error, random error and how each affects validity and reliability.",
            figure: compareTables(
              {
                title: "Gradient reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Large triangle", "Use widely separated points"],
                  ["Best-fit line", "Averages scatter of points"],
                  ["Uncertainty bars", "Show reading uncertainty"],
                ],
              },
              {
                title: "Validity check",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Gradient equals expected quantity"],
                  ["Linear region", "Only where relationship holds"],
                  ["Units", "Gradient units match quantity"],
                ],
              },
              {
                caption:
                  "A larger gradient triangle reduces percentage uncertainty; validity requires the gradient to represent the intended physical quantity.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 1.1],
                    [2, 2.0],
                    [3, 3.1],
                    [4, 3.9],
                    [5, 5.2],
                    [6, 8.9],
                  ],
                  color: "#dc2626",
                  label: "distance vs time",
                },
              ],
              caption:
                "Distance–time data: the point at $t = 6\\ \\text{s}$ lies off the trend — investigate before excluding; a refined method (e.g. light gate) narrows the uncertainty interval.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "physics measurement uncertainty and graph gradients: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in physics measurement uncertainty and graph gradients reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Step", "Action", "Effect on gradient"],
            [
              ["1", "Plot with best-fit line", "Averages scatter"],
              ["2", "Use large graph paper", "Reduces reading error"],
              ["3", "Include uncertainty bars", "Shows data reliability"],
              ["4", "Calculate gradient from extremes", "Larger span → smaller % error"],
            ],
            {
              caption:
                "Gradient = rise/run; using widely separated points reduces percentage uncertainty.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l3c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the best definition of validity in physics measurement uncertainty and graph gradients?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Consistency of repeats",
              },
              {
                id: "b",
                text: "Taking many readings",
              },
              {
                id: "c",
                text: "Measuring what the investigation claims to measure",
              },
              {
                id: "d",
                text: "Using the most expensive apparatus",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Validity",
                statement: "Measuring the intended quantity.",
              },
            ],
            steps: [
              {
                reasoning: "Validity means measuring what is claimed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Validity means measuring what is claimed.",
            commonErrors: ["Confusing validity with reliability."],
          },
        },
        {
          id: "edialphys-u6-l3c2-q2",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A sample's count rate falls from $800$ to $200$ counts s$^{-1}$ in $12$ min. Calculate the half-life.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 6,
                tolerance: 0.1,
                unit: "min",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Evaluation",
                statement: "half-life = time for activity to halve",
              },
            ],
            steps: [
              {
                reasoning: "$800\\to400$ is one half-life.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$400\\to200$ is a second half-life.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Two half-lives take $12$ min, so one half-life $=6.0$ min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=6.0$ min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Half-life = 6.0 min",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6.0 min",
            commonErrors: ["Using the full 12 min as one half-life."],
          },
        },
        {
          id: "edialphys-u6-l3c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the method used for physics measurement uncertainty and graph gradients, identifying one strength and one limitation.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Strengths and limitations.",
              },
            ],
            steps: [
              {
                reasoning: "Strength identified.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Strength justified.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Limitation identified.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Limitation justified/suggested improvement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Balanced evaluation",
            commonErrors: ["Listing strengths only."],
          },
        },
        {
          id: "edialphys-u6-l3c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student concludes that physics measurement uncertainty and graph gradients gives a reliable result. (a) State two reasons supporting reliability. (b) Identify one limitation of the method. (c) Suggest how the investigation could be improved and justify the improvement.",
          parts: [
            {
              label: "a",
              prompt: "Reliability",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Limitation",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Improvement",
              marks: 4,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Reliability, limitations, improvement.",
              },
            ],
            steps: [
              {
                reasoning: "Reliability point 1.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Reliability point 2.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning:
                  "Link to physics measurement uncertainty and graph gradients.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Limitation identified.",
                marks: 1,
                markCode: "B",
                part: "b",
              },
              {
                reasoning: "Limitation explained.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Effect on result considered.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Improvement suggested.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Improvement justified.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Expected effect stated.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Conclusion.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer: "Reliability, limitation and justified improvement",
            commonErrors: ["Suggesting improvements without justification."],
          },
        },
        {
          id: "edialphys-u6-l3c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The graph shows a velocity–time plot for a cyclist. The best-fit line passes through (0 s, 0 m/s) and (10.0 s, 8.0 m/s); one point at 5.0 s lies 1.2 m/s above the line. (a) Calculate the acceleration from the gradient. (b) State what the intercept tells you. (c) Suggest why the 5.0 s point is high and one quantitative improvement.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 1.5],
                  [4, 3.4],
                  [5, 5.2],
                  [6, 4.9],
                  [8, 6.5],
                  [10, 8.0],
                ],
                color: "#2563eb",
                label: "velocity (m/s) vs time (s)",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 4],
                  [10, 8],
                ],
                color: "#dc2626",
                label: "best-fit line",
              },
            ],
            caption:
              "Velocity–time data: gradient $= 8.0/10.0 = 0.80\\ \\text{m/s}^2$; the $t = 5\\ \\text{s}$ point sits $1.2\\ \\text{m/s}$ above the line.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Graph gradient",
                statement: "Gradient = rise/run = acceleration for velocity–time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$a = \\text{gradient} = \\dfrac{8.0 - 0}{10.0 - 0} = 0.80\\ \\text{m/s}^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Intercept $= 0$ m/s — the cyclist started from rest.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The 5.0 s point is high — possible misread speed or uneven pedalling; check before excluding.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Quantitative improvement: repeat the run 3+ times and average, or use a light gate to narrow the timing uncertainty.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$a = 0.80\\ \\text{m/s}^2$; intercept = 0 (from rest); repeat runs / light gate to improve",
            commonErrors: [
              "Using a single point instead of the gradient.",
              "Deleting the point without checking.",
            ],
          },
        },
      ],
    },
  ],
};

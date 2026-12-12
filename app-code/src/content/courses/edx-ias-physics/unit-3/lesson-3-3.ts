import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "ediasphys-u3-lesson-3-3",
  code: "3-3",
  title: "Processing Data and Evaluating Results",
  goal: "I CAN process data, identify trends and evaluate the reliability of a practical result.",
  standards: ["WPH13 Practical Skills in Physics I"],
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
      id: "ediasphys-u3-l3c1-processing",
      title: "Processing and presenting data",
      skill: "Plot, describe and interpret practical data.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of distance-time, velocity-time, current-voltage and oscillation data must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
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
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in distance-time, velocity-time, current-voltage and oscillation data. Identify whether an error is systematic or random and suggest one improvement.",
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
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
                "Distance–time data: the point at $t = 6\\ \\text{s}$ lies off the trend — investigate before excluding.",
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
          id: "ediasphys-u3-l3c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which graph is most appropriate for showing how distance-time, velocity-time, current-voltage and oscillation data changes with time?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A line graph",
              },
              {
                id: "b",
                text: "A pie chart",
              },
              {
                id: "c",
                text: "A pictogram",
              },
              {
                id: "d",
                text: "A bar chart of categories",
              },
            ],
            correctChoiceId: "a",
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
              "**(a)** Time against a continuous variable uses a line graph.",
            commonErrors: ["Choosing a chart for categorical data."],
          },
        },
        {
          id: "ediasphys-u3-l3c1-q2",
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
          id: "ediasphys-u3-l3c1-q3",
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
          id: "ediasphys-u3-l3c1-q4",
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
      id: "ediasphys-u3-l3c2-evaluation",
      title: "Evaluation and uncertainty",
      skill: "Assess uncertainty, limitations and improvements.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of physics measurement uncertainty and graph gradients must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in physics measurement uncertainty and graph gradients. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
                "Distance–time data: the point at $t = 6\\ \\text{s}$ lies off the trend — investigate before excluding.",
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
          id: "ediasphys-u3-l3c2-q1",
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
                text: "Using the most expensive apparatus",
              },
              {
                id: "c",
                text: "Measuring what the investigation claims to measure",
              },
              {
                id: "d",
                text: "Taking many readings",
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
          id: "ediasphys-u3-l3c2-q2",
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
          id: "ediasphys-u3-l3c2-q3",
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
          id: "ediasphys-u3-l3c2-q4",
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
          id: "ediasphys-u3-l3c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The graph shows a distance–time plot for a trolley. The best-fit line passes through (0 s, 0 m) and (8.0 s, 24.0 m); the reading at 4.0 s lies 0.6 m above the line. (a) Calculate the speed from the gradient. (b) State what the intercept tells you. (c) Suggest why the 4.0 s point is above the line and one way to improve reliability.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 30],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 6.1],
                  [4, 12.6],
                  [6, 18.1],
                  [8, 24.0],
                ],
                color: "#2563eb",
                label: "distance (m) vs time (s)",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 6],
                  [4, 12],
                  [6, 18],
                  [8, 24],
                ],
                color: "#dc2626",
                label: "best-fit line",
              },
            ],
            caption:
              "Distance–time data: gradient $= 24.0/8.0 = 3.0\\ \\text{m/s}$; the $t = 4\\ \\text{s}$ point sits $0.6\\ \\text{m}$ above the line.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Graph gradient",
                statement: "Gradient = rise/run = speed for distance–time.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v = \\text{gradient} = \\dfrac{24.0 - 0}{8.0 - 0} = 3.0\\ \\text{m/s}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Intercept $= 0$ m — the trolley started from the origin (no initial displacement).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The 4.0 s point is high — possible misread or uneven surface/timing error.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Improve reliability: repeat the run and average, or check the ticker/timer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$v = 3.0\\ \\text{m/s}$; intercept = 0 (starts at origin); repeat runs to improve reliability",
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

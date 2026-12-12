import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  motionGraph,
  processFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "edialphys-u3-lesson-3-3",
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
      id: "edialphys-u3-l3c1-processing",
      title: "Processing and presenting data",
      skill: "Plot, describe and interpret practical data.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "Role", "Example in a current–voltage investigation"],
              [
                ["Independent", "Deliberately changed", "Potential difference across the component"],
                ["Dependent", "Measured as the result", "Current through the component"],
                ["Control", "Kept constant for fairness", "Same component, same temperature"],
              ],
              {
                caption:
                  "Only the independent variable should affect the dependent variable — controls make the test fair.",
              },
            ),
            body: "Investigations of distance-time, velocity-time, current-voltage and oscillation data must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Consistency of repeated results"],
                  ["Improved by", "Repeats, averaging, calibration checks"],
                  ["Threatened by", "Random error, timing scatter"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Method measures the intended quantity"],
                  ["Improved by", "Correct wavelength filter, suitable apparatus"],
                  ["Threatened by", "Systematic error, wrong method"],
                ],
              },
              {
                caption:
                  "Systematic error hurts validity; random error hurts reliability.",
              },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in distance-time, velocity-time, current-voltage and oscillation data. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                {
                  title: "Identify",
                  subtitle: "Flag results that break the pattern",
                  icon: "ruler",
                },
                {
                  title: "Investigate",
                  subtitle: "Check apparatus, technique, calculations",
                  icon: "compass",
                },
                {
                  title: "Decide",
                  subtitle: "Exclude only with justification",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Anomalies are not deleted automatically — investigate first.",
              },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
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
          figure: motionGraph({
            xLabel: "t",
            yLabel: "s",
            x: [0, 10],
            y: [0, 30],
            points: [
              [0, 0],
              [2, 6],
              [4, 12],
              [6, 18],
              [8, 24],
              [10, 30],
            ],
            caption:
              "Distance against time — a straight line through the origin shows constant speed; scatter shows random error.",
          }),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialphys-u3-l3c1-q1",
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
          id: "edialphys-u3-l3c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "The mean of $4.2, 4.5, 4.4, 4.3$ and $4.6$ is required to 2 significant figures.",
          figure: acctTable(
            ["Reading", "Value"],
            [
              ["1", "4.2"],
              ["2", "4.5"],
              ["3", "4.4"],
              ["4", "4.3"],
              ["5", "4.6"],
            ],
            {
              caption: "Mean = sum ÷ number of readings.",
            },
          ),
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
          id: "edialphys-u3-l3c1-q3",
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
          id: "edialphys-u3-l3c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Data for distance-time, velocity-time, current-voltage and oscillation data are shown in a table described in words. (a) State how the data should be plotted. (b) Describe the trend shown. (c) Explain how the data support a conclusion about distance-time, velocity-time, current-voltage and oscillation data.",
          figure: acctTable(
            ["t / s", "d / m"],
            [
              ["0", "0"],
              ["2", "4"],
              ["4", "8"],
              ["6", "13"],
              ["8", "17"],
              ["10", "21"],
            ],
            {
              caption:
                "Plot $d$ (y-axis) against $t$ (x-axis) with units on both axes.",
            },
          ),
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
      id: "edialphys-u3-l3c2-evaluation",
      title: "Evaluation and uncertainty",
      skill: "Assess uncertainty, limitations and improvements.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "Role", "Example in a gradient investigation"],
              [
                ["Independent", "Deliberately changed", "Input variable plotted on the x-axis"],
                ["Dependent", "Measured as the result", "Output variable plotted on the y-axis"],
                ["Control", "Kept constant for fairness", "Same apparatus, same conditions"],
              ],
              {
                caption:
                  "Only the independent variable should affect the dependent variable — controls make the test fair.",
              },
            ),
            body: "Investigations of physics measurement uncertainty and graph gradients must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Consistency of repeated results"],
                  ["Improved by", "Repeats, averaging, calibration checks"],
                  ["Threatened by", "Random error, scatter about the line"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Method measures the intended quantity"],
                  ["Improved by", "Correct wavelength filter, suitable apparatus"],
                  ["Threatened by", "Systematic error, wrong method"],
                ],
              },
              {
                caption:
                  "Systematic error hurts validity; random error hurts reliability.",
              },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in physics measurement uncertainty and graph gradients. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                {
                  title: "Identify",
                  subtitle: "Flag results that break the pattern",
                  icon: "ruler",
                },
                {
                  title: "Investigate",
                  subtitle: "Check apparatus, technique, calculations",
                  icon: "compass",
                },
                {
                  title: "Decide",
                  subtitle: "Exclude only with justification",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Anomalies are not deleted automatically — investigate first.",
              },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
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
          figure: acctTable(
            ["Step", "Action", "Why it helps"],
            [
              ["1", "Identify variables", "Makes the test fair"],
              ["2", "Keep controls constant", "Isolates the independent variable"],
              ["3", "Repeat readings", "Reduces random error"],
              ["4", "Calculate uncertainty", "Quantifies reliability"],
              ["5", "Suggest improvements", "Raises validity/reliability"],
            ],
            {
              caption:
                "A reliable measurement is repeatable; a valid one measures the intended quantity.",
            },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialphys-u3-l3c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the best definition of validity in physics measurement uncertainty and graph gradients?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Measuring what the investigation claims to measure",
              },
              {
                id: "b",
                text: "Consistency of repeats",
              },
              {
                id: "c",
                text: "Taking many readings",
              },
              {
                id: "d",
                text: "Using the most expensive apparatus",
              },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Validity means measuring what is claimed.",
            commonErrors: ["Confusing validity with reliability."],
          },
        },
        {
          id: "edialphys-u3-l3c2-q2",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A sample's count rate falls from $800$ to $200$ counts s$^{-1}$ in $12$ min. Calculate the half-life.",
          figure: acctTable(
            ["Time / min", "Count rate / counts s⁻¹"],
            [
              ["0", "800"],
              ["6", "400"],
              ["12", "200"],
            ],
            {
              caption:
                "Half-life = time for the count rate to fall to half its value.",
            },
          ),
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
          id: "edialphys-u3-l3c2-q3",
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
          id: "edialphys-u3-l3c2-q4",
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
          id: "edialphys-u3-l3c2-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows a distance–time graph for a cyclist travelling at constant speed. Calculate the speed of the cyclist.",
          figure: motionGraph({
            xLabel: "t / s",
            yLabel: "s / m",
            x: [0, 10],
            y: [0, 32],
            points: [
              [0, 0],
              [2, 6],
              [4, 12],
              [6, 18],
              [8, 24],
              [10, 30],
            ],
            marks: [
              { at: [0, 0], label: "start" },
              { at: [10, 30], label: "end" },
            ],
            caption:
              "Speed = gradient of the distance–time graph = $\\frac{\\Delta s}{\\Delta t}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Speed", answer: 3, tolerance: 0.05, unit: "m s⁻¹" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gradient",
                statement: "Speed = gradient of s–t graph.",
              },
            ],
            steps: [
              {
                reasoning: "Read the change in distance and time from the graph.",
                working: "\\Delta s = 30\\ \\text{m},\\quad \\Delta t = 10\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed = gradient = $\\Delta s / \\Delta t$.",
                working: "v = \\frac{30}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed of the cyclist.",
                working: "v = 3.0\\ \\text{m s}^{-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.0 m s⁻¹",
            commonErrors: [
              "Inverting the gradient (using $\\Delta t / \\Delta s$).",
            ],
          },
        },
      ],
    },
  ],
};

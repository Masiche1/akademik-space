import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "ediasphys-u3-lesson-3-1",
  code: "3-1",
  title: "Designing and Controlling Investigations",
  goal: "I CAN identify variables, controls, reliability and validity in a practical investigation.",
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
      id: "ediasphys-u3-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
            figure: acctTable(
              ["Variable", "Role", "Example"],
              [
                ["Independent", "Deliberately changed", "Mass of falling object"],
                ["Dependent", "Measured result", "Time of fall / current"],
                ["Control", "Kept constant", "Height, temperature, wire diameter"],
              ],
              {
                caption:
                  "A fair test changes only the independent variable; everything else is controlled.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Identify whether an error is systematic or random and suggest one improvement.",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Consistency", "Repeat readings and average"],
                  ["Precision", "Small spread between repeats"],
                  ["Calibration", "Check zero and instrument scale"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Method measures what it claims"],
                  ["Right conditions", "Correct filter, range, units"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Reliability = consistent results; validity = measuring the intended quantity.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
            figure: graphFigure({
              x: [0, 5],
              y: [7, 14],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 8.1],
                    [2, 8.4],
                    [3, 8.0],
                    [4, 12.9],
                  ],
                  color: "#dc2626",
                  label: "repeat readings",
                },
              ],
              caption:
                "Repeat readings 8.1, 8.4, 8.0, 12.9 — the last point is anomalous and should be investigated, not silently deleted.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "free-fall, viscosity, Young modulus and electrical-circuit investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in free-fall, viscosity, Young modulus and electrical-circuit investigations reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Step", "Action", "Why it helps"],
            [
              ["1", "Identify variables and controls", "Ensures a fair test"],
              ["2", "Repeat readings 3+ times", "Reduces random error"],
              ["3", "Calculate mean and uncertainty", "Quantifies doubt"],
              ["4", "Check for anomalies", "Flags procedural mistakes"],
              ["5", "Suggest one improvement", "Raises validity/reliability"],
            ],
            {
              caption:
                "Checklist for a reliable core-practical measurement.",
            },
          ),
        },
      },
      questions: [
        {
          id: "ediasphys-u3-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of free-fall, viscosity, Young modulus and electrical-circuit investigations, which variable is the dependent variable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The variable measured as the result",
              },
              {
                id: "b",
                text: "The variable deliberately changed",
              },
              {
                id: "c",
                text: "A variable kept constant",
              },
              {
                id: "d",
                text: "The instrument used",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variables",
                statement: "Dependent variable = measured result.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The dependent variable is the result being measured.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** The dependent variable is the result being measured.",
            commonErrors: ["Choosing the independent variable."],
          },
        },
        {
          id: "ediasphys-u3-l1c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Three repeat readings of a length are 12.4 cm, 12.5 cm and 12.3 cm. Calculate the mean to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 12.4,
                tolerance: 0.01,
                unit: "cm",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mean",
                statement: "Mean = sum / number of readings.",
              },
            ],
            steps: [
              {
                reasoning: "Add the readings: $12.4+12.5+12.3=37.2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 3: $37.2/3=12.4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean = 12.4 cm.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12.4 cm",
            commonErrors: ["Dividing by the wrong number of readings."],
          },
        },
        {
          id: "ediasphys-u3-l1c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why control variables are needed in a free-fall, viscosity, Young modulus and electrical-circuit investigations investigation and give two examples of controls.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement:
                  "Only the independent variable should affect the dependent variable.",
              },
            ],
            steps: [
              {
                reasoning: "Control variables keep conditions constant.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Without them the result may be affected by another factor.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Example control 1 appropriate to free-fall, viscosity, Young modulus and electrical-circuit investigations.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Example control 2 appropriate to free-fall, viscosity, Young modulus and electrical-circuit investigations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Controls make the test fair; two valid controls",
            commonErrors: ["Listing variables without explaining why."],
          },
        },
        {
          id: "ediasphys-u3-l1c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student investigates free-fall, viscosity, Young modulus and electrical-circuit investigations. (a) Identify the independent, dependent and two control variables. (b) Explain why repeating the measurement improves reliability. (c) Suggest one improvement to the method and justify it.",
          parts: [
            {
              label: "a",
              prompt: "Variables",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Reliability",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Improvement",
              marks: 3,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Experimental design",
                statement: "Variables, repeats and validity.",
              },
            ],
            steps: [
              {
                reasoning: "Independent and dependent variables identified.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Two valid control variables.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning:
                  "Variables linked to free-fall, viscosity, Young modulus and electrical-circuit investigations.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Repeats reduce random error.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Averaging improves precision.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Anomalies can be identified.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Reliability defined and applied.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Valid improvement suggested.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Improvement linked to validity/reliability.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Justification given.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
            ],
            finalAnswer:
              "Variables identified; repeats improve reliability; justified improvement",
            commonErrors: ["Changing more than one variable."],
          },
        },
      ],
    },
    {
      id: "ediasphys-u3-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
            figure: acctTable(
              ["Variable", "Role", "Example"],
              [
                ["Independent", "Deliberately changed", "Mass of falling object"],
                ["Dependent", "Measured result", "Time of fall / current"],
                ["Control", "Kept constant", "Height, temperature, wire diameter"],
              ],
              {
                caption:
                  "A fair test changes only the independent variable; everything else is controlled.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Identify whether an error is systematic or random and suggest one improvement.",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Consistency", "Repeat readings and average"],
                  ["Precision", "Small spread between repeats"],
                  ["Calibration", "Check zero and instrument scale"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Method measures what it claims"],
                  ["Right conditions", "Correct filter, range, units"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Reliability = consistent results; validity = measuring the intended quantity.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
            figure: graphFigure({
              x: [0, 5],
              y: [7, 14],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 8.1],
                    [2, 8.4],
                    [3, 8.0],
                    [4, 12.9],
                  ],
                  color: "#dc2626",
                  label: "repeat readings",
                },
              ],
              caption:
                "Repeat readings 8.1, 8.4, 8.0, 12.9 — the last point is anomalous and should be investigated, not silently deleted.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "free-fall, viscosity, Young modulus and electrical-circuit investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in free-fall, viscosity, Young modulus and electrical-circuit investigations reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Step", "Action", "Why it helps"],
            [
              ["1", "Identify variables and controls", "Ensures a fair test"],
              ["2", "Repeat readings 3+ times", "Reduces random error"],
              ["3", "Calculate mean and uncertainty", "Quantifies doubt"],
              ["4", "Check for anomalies", "Flags procedural mistakes"],
              ["5", "Suggest one improvement", "Raises validity/reliability"],
            ],
            {
              caption:
                "Checklist for a reliable core-practical measurement.",
            },
          ),
        },
      },
      questions: [
        {
          id: "ediasphys-u3-l1c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which action most improves the reliability of a free-fall, viscosity, Young modulus and electrical-circuit investigations measurement?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Using a bigger apparatus",
              },
              {
                id: "b",
                text: "Guessing the result",
              },
              {
                id: "c",
                text: "Taking one reading carefully",
              },
              {
                id: "d",
                text: "Repeating and averaging readings",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliability",
                statement: "Consistency through repeats.",
              },
            ],
            steps: [
              {
                reasoning: "Repeats and averaging improve reliability.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Repeats and averaging improve reliability.",
            commonErrors: ["Assuming one careful reading is enough."],
          },
        },
        {
          id: "ediasphys-u3-l1c2-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A measurement is $4.00 \\pm 0.20$ cm. Calculate the percentage uncertainty.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 5,
                tolerance: 0.1,
                unit: "%",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage uncertainty",
                statement: "$\\%\\text{ uncertainty}=(\\Delta x/x)\\times100$.",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\%\\text{unc}=(0.20/4.00)\\times100$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=0.05\\times100=5.0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage uncertainty = 5.0%.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.0%",
            commonErrors: ["Using the absolute uncertainty as a percentage."],
          },
        },
        {
          id: "ediasphys-u3-l1c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between random and systematic error in a free-fall, viscosity, Young modulus and electrical-circuit investigations investigation, giving one example of each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Errors",
                statement: "Random = scatter; systematic = consistent offset.",
              },
            ],
            steps: [
              {
                reasoning: "Random error causes scatter around the mean.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Example: reaction time or reading inconsistencies.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Systematic error shifts all results the same way.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Example: zero error or calibration fault.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Random=scatter; systematic=consistent offset",
            commonErrors: ["Saying repeats remove systematic error."],
          },
        },
        {
          id: "ediasphys-u3-l1c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Results for free-fall, viscosity, Young modulus and electrical-circuit investigations are 8.1, 8.4, 8.0 and 12.9. (a) Identify the anomalous result and justify your choice. (b) Calculate the mean after removing it. (c) Explain how the anomaly affects reliability and validity.",
          parts: [
            {
              label: "a",
              prompt: "Anomaly",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Mean",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Effect",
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
                name: "Data evaluation",
                statement: "Anomalies, mean and validity.",
              },
            ],
            steps: [
              {
                reasoning: "12.9 identified as anomalous.",
                marks: 1,
                markCode: "B",
                part: "a",
              },
              {
                reasoning: "It is far from the cluster 8.0-8.4.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Justification based on pattern.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Mean of 8.1, 8.4, 8.0 = $24.5/3$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "$=8.17$ (3 s.f.).",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Mean $\\approx 8.17$.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Anomaly reduces reliability if included.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning: "It may indicate a procedural mistake.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Removing it can improve validity if justified.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Conclusion stated.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer:
              "Anomaly identified; mean $\\approx8.17$; effect explained",
            commonErrors: ["Deleting anomalies without justification."],
          },
        },
        {
          id: "ediasphys-u3-l1c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The graph shows five repeat measurements of a length (cm). (a) Identify the anomalous reading and explain your choice. (b) Calculate the mean of the remaining readings to 3 s.f. (c) State how excluding the anomaly affects reliability.",
          figure: graphFigure({
            x: [0, 6],
            y: [8, 18],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 10.2],
                  [2, 10.0],
                  [3, 10.1],
                  [4, 9.9],
                  [5, 15.8],
                ],
                color: "#2563eb",
                label: "repeat 1–5",
              },
            ],
            caption:
              "Five repeat length measurements (cm): 10.2, 10.0, 10.1, 9.9, 15.8.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Data evaluation",
                statement: "Anomalies lie outside the pattern of repeats.",
              },
            ],
            steps: [
              {
                reasoning:
                  "15.8 cm is anomalous — far above the cluster 9.9–10.2 cm.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Mean of remaining: $(10.2 + 10.0 + 10.1 + 9.9)/4 = 40.2/4$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= 10.05 \\approx 10.1\\ \\text{cm}$ (3 s.f.).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Excluding a justified anomaly improves reliability (smaller spread) — but it should first be checked, not deleted automatically.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Anomaly = 15.8 cm; mean $\\approx 10.1\\ \\text{cm}$",
            commonErrors: [
              "Including the anomaly in the mean.",
              "Deleting it without checking.",
            ],
          },
        },
      ],
    },
  ],
};

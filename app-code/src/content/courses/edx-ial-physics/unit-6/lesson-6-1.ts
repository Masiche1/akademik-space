import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson61: Lesson = {
  id: "edialphys-u6-lesson-6-1",
  code: "6-1",
  title: "Designing and Controlling Investigations",
  goal: "I CAN identify variables, controls, reliability and validity in a practical investigation.",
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
      id: "edialphys-u6-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Variable", "Role", "Example"],
              [
                ["Independent", "Deliberately changed", "Drop height / wire diameter"],
                ["Dependent", "Measured result", "Time of fall / current"],
                ["Control", "Kept constant", "Ball type, temperature, zero error"],
              ],
              {
                caption:
                  "A fair test changes only the independent variable; controls are justified because they would otherwise affect the result.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Discuss systematic error, random error and how each affects validity and reliability.",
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
                  ["Right quantity", "Method measures intended value"],
                  ["Right conditions", "Correct filter, range, units"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Reliability = consistent results; validity = measuring the intended quantity. Systematic error hurts validity; random error hurts reliability.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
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
                "Repeat readings 8.1, 8.4, 8.0, 12.9 — the last point is anomalous; investigate apparatus and technique before excluding, and quantify the improvement (e.g. more repeats → narrower uncertainty interval).",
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
              ["1", "Identify variables and controls", "Ensures a fair, valid test"],
              ["2", "Repeat readings 3+ times", "Reduces random error"],
              ["3", "Calculate mean and % uncertainty", "Quantifies doubt"],
              ["4", "Check for anomalies", "Flags procedural mistakes"],
              ["5", "Justify each control", "Predicts effect if changed"],
            ],
            {
              caption:
                "Checklist for a reliable IAL core-practical measurement.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of free-fall, viscosity, Young modulus and electrical-circuit investigations, which variable is the dependent variable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A variable kept constant",
              },
              {
                id: "b",
                text: "The variable measured as the result",
              },
              {
                id: "c",
                text: "The instrument used",
              },
              {
                id: "d",
                text: "The variable deliberately changed",
              },
            ],
            correctChoiceId: "b",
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
              "**(b)** The dependent variable is the result being measured.",
            commonErrors: ["Choosing the independent variable."],
          },
        },
        {
          id: "edialphys-u6-l1c1-q2",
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
          id: "edialphys-u6-l1c1-q3",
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
          id: "edialphys-u6-l1c1-q4",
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
      id: "edialphys-u6-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Variable", "Role", "Example"],
              [
                ["Independent", "Deliberately changed", "Drop height / wire diameter"],
                ["Dependent", "Measured result", "Time of fall / current"],
                ["Control", "Kept constant", "Ball type, temperature, zero error"],
              ],
              {
                caption:
                  "A fair test changes only the independent variable; controls are justified because they would otherwise affect the result.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Discuss systematic error, random error and how each affects validity and reliability.",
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
                  ["Right quantity", "Method measures intended value"],
                  ["Right conditions", "Correct filter, range, units"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Reliability = consistent results; validity = measuring the intended quantity. Systematic error hurts validity; random error hurts reliability.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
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
                "Repeat readings 8.1, 8.4, 8.0, 12.9 — the last point is anomalous; investigate apparatus and technique before excluding, and quantify the improvement (e.g. more repeats → narrower uncertainty interval).",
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
              ["1", "Identify variables and controls", "Ensures a fair, valid test"],
              ["2", "Repeat readings 3+ times", "Reduces random error"],
              ["3", "Calculate mean and % uncertainty", "Quantifies doubt"],
              ["4", "Check for anomalies", "Flags procedural mistakes"],
              ["5", "Justify each control", "Predicts effect if changed"],
            ],
            {
              caption:
                "Checklist for a reliable IAL core-practical measurement.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l1c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which action most improves the reliability of a free-fall, viscosity, Young modulus and electrical-circuit investigations measurement?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Guessing the result",
              },
              {
                id: "b",
                text: "Taking one reading carefully",
              },
              {
                id: "c",
                text: "Repeating and averaging readings",
              },
              {
                id: "d",
                text: "Using a bigger apparatus",
              },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Repeats and averaging improve reliability.",
            commonErrors: ["Assuming one careful reading is enough."],
          },
        },
        {
          id: "edialphys-u6-l1c2-q2",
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
          id: "edialphys-u6-l1c2-q3",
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
          id: "edialphys-u6-l1c2-q4",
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
          id: "edialphys-u6-l1c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The graph shows five repeat measurements of a resistance (Ω) with a stated uncertainty of $\\pm 0.05\\ \\Omega$ per reading: 4.02, 3.98, 4.05, 4.01, 6.40. (a) Identify the anomalous reading. (b) Calculate the mean of the remaining readings to 3 s.f. (c) State the percentage uncertainty of the mean if all four concordant readings are averaged.",
          figure: graphFigure({
            x: [0, 6],
            y: [3.5, 7],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [1, 4.02],
                  [2, 3.98],
                  [3, 4.05],
                  [4, 4.01],
                  [5, 6.40],
                ],
                color: "#2563eb",
                label: "repeat resistance / Ω",
              },
            ],
            caption:
              "Five repeat resistance readings (Ω): 4.02, 3.98, 4.05, 4.01, 6.40 — uncertainty $\\pm 0.05\\ \\Omega$ each.",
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
                  "6.40 Ω is anomalous — far above the concordant cluster 3.98–4.05 Ω.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Mean of concordant: $(4.02 + 3.98 + 4.05 + 4.01)/4 = 16.06/4$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= 4.015 \\approx 4.02\\ \\Omega$ (3 s.f.).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Averaging 4 readings: uncertainty of mean $= 0.05/\\sqrt{4} = 0.025\\ \\Omega$ → $\\%\\text{unc} = (0.025/4.02) \\times 100 \\approx 0.6\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Anomaly = 6.40 Ω; mean $\\approx 4.02\\ \\Omega$; $\\approx 0.6\\%$ uncertainty",
            commonErrors: [
              "Including the anomaly in the mean.",
              "Dividing uncertainty by 4 instead of $\\sqrt{4}$.",
            ],
          },
        },
      ],
    },
  ],
};

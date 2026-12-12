import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson33: Lesson = {
  id: "ediaschem-u3-lesson-3-3",
  code: "3-3",
  title: "Processing Data and Evaluating Results",
  goal: "I CAN process data, identify trends and evaluate the reliability of a practical result.",
  standards: ["WCH13 Practical Skills in Chemistry I"],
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
      term: "Chemistry core practical",
      definition:
        "A specified practical technique required by the Pearson Edexcel Chemistry specification.",
    },
  ],
  concepts: [
    {
      id: "ediaschem-u3-l3c1-processing",
      title: "Processing and presenting data",
      skill: "Plot, describe and interpret practical data.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of titration volumes, temperature changes and gas volumes must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
            figure: acctTable(
              ["Variable", "Role", "Titration example"],
              [
                ["Independent", "Deliberately changed", "Volume of acid added"],
                ["Dependent", "Measured result", "Volume at endpoint / temperature"],
                ["Control", "Kept constant", "Concentration, indicator, temperature"],
              ],
              {
                caption:
                  "In a titration the titre volume is the dependent variable; concentration, indicator and temperature are controlled.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in titration volumes, temperature changes and gas volumes. Identify whether an error is systematic or random and suggest one improvement.",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Consistency", "Repeat titres and average"],
                  ["Precision", "Small spread between repeats"],
                  ["Calibration", "Check burette zero and balance"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Titrates the intended reaction"],
                  ["Right conditions", "Correct indicator, concentration"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Concordant titres (within 0.1 cm³) show reliability; a valid method measures the intended quantity.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
            figure: graphFigure({
              x: [0, 5],
              y: [0, 40],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 24.8],
                    [2, 25.1],
                    [3, 24.9],
                    [4, 31.2],
                  ],
                  color: "#dc2626",
                  label: "titre volumes (cm³)",
                },
              ],
              caption:
                "Titre volumes 24.8, 25.1, 24.9, 31.2 cm³ — the last titre is anomalous; check for air bubbles or misreading before excluding.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "titration volumes, temperature changes and gas volumes: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in titration volumes, temperature changes and gas volumes reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Practical", "Repeat strategy", "Acceptable spread"],
            [
              ["Acid–base titration", "Titrate until concordant (±0.10 cm³)", "±0.10 cm³"],
              ["Temperature change", "3 repeats, average ΔT", "±0.5 °C"],
              ["Gas volume", "3 repeats at same temperature", "±1 cm³"],
            ],
            {
              caption:
                "Concordant repeats — titres within 0.10 cm³ — are averaged for the final result.",
            },
          ),
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l3c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which graph is most appropriate for showing how titration volumes, temperature changes and gas volumes changes with time?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A line graph",
              },
              {
                id: "b",
                text: "A bar chart of categories",
              },
              {
                id: "c",
                text: "A pie chart",
              },
              {
                id: "d",
                text: "A pictogram",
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
          id: "ediaschem-u3-l3c1-q2",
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
          id: "ediaschem-u3-l3c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to process and present data from titration volumes, temperature changes and gas volumes, including axes, units and how to identify a trend.",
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
          id: "ediaschem-u3-l3c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Data for titration volumes, temperature changes and gas volumes are shown in a table described in words. (a) State how the data should be plotted. (b) Describe the trend shown. (c) Explain how the data support a conclusion about titration volumes, temperature changes and gas volumes.",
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
                  "Trend linked to titration volumes, temperature changes and gas volumes.",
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
      id: "ediaschem-u3-l3c2-evaluation",
      title: "Evaluation and uncertainty",
      skill: "Assess uncertainty, limitations and improvements.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of chemical measurement uncertainty and yield calculations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
            figure: acctTable(
              ["Variable", "Role", "Yield example"],
              [
                ["Independent", "Deliberately changed", "Mass of reactant used"],
                ["Dependent", "Measured result", "Mass of product / percentage yield"],
                ["Control", "Kept constant", "Temperature, purity, method"],
              ],
              {
                caption:
                  "Percentage yield = (actual/theoretical) × 100 — losses come from incomplete reaction or product handling.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in chemical measurement uncertainty and yield calculations. Identify whether an error is systematic or random and suggest one improvement.",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Consistency", "Repeat mass/yield measurements"],
                  ["Precision", "Small spread between repeats"],
                  ["Calibration", "Check balance zero and masses"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "How achieved"],
                rows: [
                  ["Right quantity", "Yield compared to theoretical"],
                  ["Right conditions", "Dry product, pure reactants"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "A yield below 100% is expected; systematic losses (e.g. product left in filter) reduce validity.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
            figure: graphFigure({
              x: [0, 5],
              y: [0, 40],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 24.8],
                    [2, 25.1],
                    [3, 24.9],
                    [4, 31.2],
                  ],
                  color: "#dc2626",
                  label: "titre volumes (cm³)",
                },
              ],
              caption:
                "Titre volumes 24.8, 25.1, 24.9, 31.2 cm³ — the last titre is anomalous; check for air bubbles or misreading before excluding.",
            }),
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "chemical measurement uncertainty and yield calculations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in chemical measurement uncertainty and yield calculations reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Step", "Action", "Effect on yield uncertainty"],
            [
              ["1", "Weigh product after drying", "Removes water mass error"],
              ["2", "Use balance to 0.01 g", "Limits mass uncertainty"],
              ["3", "Repeat and average", "Reduces random error"],
              ["4", "Compare with theoretical yield", "Checks for systematic loss"],
            ],
            {
              caption:
                "Percentage yield $= \\dfrac{\\text{actual}}{\\text{theoretical}} \\times 100\\%$ — losses lower the yield below 100%.",
            },
          ),
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l3c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the best definition of validity in chemical measurement uncertainty and yield calculations?",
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
                text: "Using the most expensive apparatus",
              },
              {
                id: "d",
                text: "Taking many readings",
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
          id: "ediaschem-u3-l3c2-q2",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A hydrated salt loses $0.36$ g of water from $2.0$ g of sample. Calculate the percentage of water.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 18,
                tolerance: 0.1,
                unit: "%",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Evaluation",
                statement: "percentage = part / whole × 100%",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\%=(0.36/2.0)\\times100$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=0.18\\times100$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=18.0$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=18.0$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage water = 18.0%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18.0%",
            commonErrors: ["Using the mass of anhydrous salt as the whole."],
          },
        },
        {
          id: "ediaschem-u3-l3c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the method used for chemical measurement uncertainty and yield calculations, identifying one strength and one limitation.",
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
          id: "ediaschem-u3-l3c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student concludes that chemical measurement uncertainty and yield calculations gives a reliable result. (a) State two reasons supporting reliability. (b) Identify one limitation of the method. (c) Suggest how the investigation could be improved and justify the improvement.",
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
                  "Link to chemical measurement uncertainty and yield calculations.",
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
          id: "ediaschem-u3-l3c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table shows four titre volumes (cm³) for the same titration: 25.05, 24.95, 25.10, 28.40. (a) Identify the anomalous titre and explain why it should be checked. (b) Calculate the mean of the concordant titres to 3 s.f. (c) State the percentage uncertainty if the burette reading is $\\pm 0.05\\ \\text{cm}^3$.",
          figure: acctTable(
            ["Titre", "Volume / cm³"],
            [
              ["1", "25.05"],
              ["2", "24.95"],
              ["3", "25.10"],
              ["4", "28.40"],
            ],
            {
              title: "Acid–base titration — repeat titres",
              caption:
                "Burette readings to 0.05 cm³; concordant titres agree within 0.10 cm³.",
            },
          ),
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
                  "28.40 cm³ is anomalous — far above the concordant cluster 24.95–25.10 cm³.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Mean of concordant: $(25.05 + 24.95 + 25.10)/3 = 75.10/3$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= 25.033 \\approx 25.0\\ \\text{cm}^3$ (3 s.f.).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\%\\text{unc} = (0.05/25.0) \\times 100 \\approx 0.2\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Anomaly = 28.40 cm³; mean $\\approx 25.0\\ \\text{cm}^3$; $\\approx 0.2\\%$ uncertainty",
            commonErrors: [
              "Including the anomalous titre in the mean.",
              "Deleting it without checking for air bubbles/misreading.",
            ],
          },
        },
      ],
    },
  ],
};

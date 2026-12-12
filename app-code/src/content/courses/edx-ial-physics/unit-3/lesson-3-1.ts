import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "edialphys-u3-lesson-3-1",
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
      id: "edialphys-u3-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "Role", "Example in a free-fall investigation"],
              [
                ["Independent", "Deliberately changed", "Height of drop / mass of object"],
                ["Dependent", "Measured as the result", "Time of fall"],
                ["Control", "Kept constant for fairness", "Same sphere, same release method"],
              ],
              {
                caption:
                  "Only the independent variable should affect the dependent variable — controls make the test fair.",
              },
            ),
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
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
                  ["Threatened by", "Random error, poor technique"],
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
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Discuss systematic error, random error and how each affects validity and reliability.",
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
              "free-fall, viscosity, Young modulus and electrical-circuit investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in free-fall, viscosity, Young modulus and electrical-circuit investigations reliable.",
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
          id: "edialphys-u3-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of free-fall, viscosity, Young modulus and electrical-circuit investigations, which variable is the dependent variable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The variable deliberately changed",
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
                text: "A variable kept constant",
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
          id: "edialphys-u3-l1c1-q2",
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
          id: "edialphys-u3-l1c1-q3",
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
          id: "edialphys-u3-l1c1-q4",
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
      id: "edialphys-u3-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "Role", "Example in an Ohm's law investigation"],
              [
                ["Independent", "Deliberately changed", "Potential difference across the resistor"],
                ["Dependent", "Measured as the result", "Current through the resistor"],
                ["Control", "Kept constant for fairness", "Same resistor, same temperature"],
              ],
              {
                caption:
                  "Only the independent variable should affect the dependent variable — controls make the test fair.",
              },
            ),
            body: "Investigations of free-fall, viscosity, Young modulus and electrical-circuit investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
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
                  ["Threatened by", "Random error, poor technique"],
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
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in free-fall, viscosity, Young modulus and electrical-circuit investigations. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                {
                  title: "Spot",
                  subtitle: "Find the reading that breaks the trend",
                  icon: "triangle",
                },
                {
                  title: "Check",
                  subtitle: "Repeat the measurement to confirm",
                  icon: "repeat",
                },
                {
                  title: "Act",
                  subtitle: "Keep or exclude with justification",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Anomalous results should be investigated before they are excluded.",
              },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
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
          figure: acctTable(
            ["Reliability feature", "Action", "Reason"],
            [
              ["Repeatability", "Take 3–5 readings", "Random errors cancel in the mean"],
              ["Precision", "Use the finest resolution available", "Smaller uncertainty interval"],
              ["Consistency", "Keep controls constant", "Only the independent variable changes"],
              ["Check", "Compare with a classmate's result", "Reveals systematic offsets"],
            ],
            {
              caption:
                "Reliability is judged by how closely repeats agree.",
            },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialphys-u3-l1c2-q1",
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
                text: "Repeating and averaging readings",
              },
              {
                id: "c",
                text: "Guessing the result",
              },
              {
                id: "d",
                text: "Taking one reading carefully",
              },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Repeats and averaging improve reliability.",
            commonErrors: ["Assuming one careful reading is enough."],
          },
        },
        {
          id: "edialphys-u3-l1c2-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A measurement is $4.00 \\pm 0.20$ cm. Calculate the percentage uncertainty.",
          figure: acctTable(
            ["Measurement", "Value"],
            [["Length", "$4.00 \\pm 0.20\\ \\text{cm}$"]],
            {
              caption:
                "$\\%\\text{ uncertainty} = \\frac{\\Delta x}{x} \\times 100\\%$",
            },
          ),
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
          id: "edialphys-u3-l1c2-q3",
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
          id: "edialphys-u3-l1c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Results for free-fall, viscosity, Young modulus and electrical-circuit investigations are 8.1, 8.4, 8.0 and 12.9. (a) Identify the anomalous result and justify your choice. (b) Calculate the mean after removing it. (c) Explain how the anomaly affects reliability and validity.",
          figure: acctTable(
            ["Reading", "Result"],
            [
              ["1", "8.1"],
              ["2", "8.4"],
              ["3", "8.0"],
              ["4", "12.9"],
            ],
            {
              caption:
                "The anomaly breaks the cluster of the other three readings.",
            },
          ),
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
          id: "edialphys-u3-l1c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows five repeat measurements of the current through a resistor. (a) Calculate the mean current. (b) Calculate the percentage uncertainty in the mean.",
          figure: acctTable(
            ["Reading", "Current / A"],
            [
              ["1", "0.42"],
              ["2", "0.46"],
              ["3", "0.44"],
              ["4", "0.48"],
              ["5", "0.40"],
            ],
            {
              caption:
                "Uncertainty = half the range; $\\%\\text{ uncertainty} = \\frac{\\Delta I}{\\bar{I}} \\times 100\\%$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mean current", answer: 0.44, tolerance: 0.005, unit: "A" },
              { label: "(b) Percentage uncertainty", answer: 9.1, tolerance: 0.2, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Uncertainty",
                statement:
                  "Mean = average; uncertainty = half the range.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Add the five readings and divide by 5.",
                working:
                  "\\bar{I} = \\frac{0.42 + 0.46 + 0.44 + 0.48 + 0.40}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mean current.",
                working: "\\bar{I} = 0.44\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Largest = 0.48 A, smallest = 0.40 A; uncertainty = half the range.",
                working: "\\Delta I = \\frac{0.48 - 0.40}{2} = 0.04\\ \\text{A}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Percentage uncertainty in the mean.",
                working:
                  "\\%\\text{unc} = \\frac{0.04}{0.44} \\times 100\\% = 9.1\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.44 A (b) 9.1%",
            commonErrors: [
              "Using the full range instead of half the range.",
            ],
          },
        },
      ],
    },
  ],
};

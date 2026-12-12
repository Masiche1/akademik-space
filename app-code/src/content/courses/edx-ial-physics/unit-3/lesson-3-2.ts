import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "edialphys-u3-lesson-3-2",
  code: "3-2",
  title: "Apparatus, Measurement and Techniques",
  goal: "I CAN select apparatus, estimate uncertainty and describe core practical techniques.",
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
      id: "edialphys-u3-l2c1-apparatus",
      title: "Apparatus and measurement",
      skill: "Choose instruments and estimate uncertainty.",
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
            body: "Investigations of vernier calipers, stopwatches, voltmeters, ammeters and data loggers must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Consistency of repeated readings"],
                  ["Improved by", "Repeats, averaging, calibration checks"],
                  ["Threatened by", "Random error, parallax"],
                ],
              },
              {
                title: "Validity",
                columns: ["Aspect", "Detail"],
                rows: [
                  ["Meaning", "Method measures the intended quantity"],
                  ["Improved by", "Correct technique, suitable range instrument"],
                  ["Threatened by", "Systematic error, wrong method"],
                ],
              },
              {
                caption:
                  "Systematic error hurts validity; random error hurts reliability.",
              },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in vernier calipers, stopwatches, voltmeters, ammeters and data loggers. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                {
                  title: "Identify",
                  subtitle: "Flag readings that break the pattern",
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
              "vernier calipers, stopwatches, voltmeters, ammeters and data loggers: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in vernier calipers, stopwatches, voltmeters, ammeters and data loggers reliable.",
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
          id: "edialphys-u3-l2c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the resolution of a metre rule graduated in millimetres?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1 cm",
              },
              {
                id: "b",
                text: "1 mm",
              },
              {
                id: "c",
                text: "1 m",
              },
              {
                id: "d",
                text: "0.1 mm",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resolution",
                statement: "Smallest readable division.",
              },
            ],
            steps: [
              {
                reasoning: "A mm-graduated rule has 1 mm resolution.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A mm-graduated rule has 1 mm resolution.",
            commonErrors: ["Confusing resolution with range."],
          },
        },
        {
          id: "edialphys-u3-l2c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Convert $2500$ mm to metres.",
          figure: acctTable(
            ["Given", "Conversion"],
            [["$2500\\ \\text{mm}$", "$2500 \\times 10^{-3}\\ \\text{m}$"]],
            {
              caption: "milli = $10^{-3}$, so multiply by $0.001$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 2.5,
                tolerance: 0.01,
                unit: "m",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Unit conversion",
                statement: "$1\\text{ mm}=0.001\\text{ m}$.",
              },
            ],
            steps: [
              {
                reasoning: "$1\\text{ mm}=0.001\\text{ m}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$2500\\times0.001=2.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=2.5\\text{ m}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.5 m",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "edialphys-u3-l2c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two sources of uncertainty when using vernier calipers, stopwatches, voltmeters, ammeters and data loggers apparatus and how to reduce each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Uncertainty",
                statement: "Resolution and technique affect uncertainty.",
              },
            ],
            steps: [
              {
                reasoning: "Source 1: instrument resolution/zero error.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Reduce by calibration/zeroing.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Source 2: parallax or technique.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Reduce by consistent technique/repeats.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Resolution/zero error and parallax/technique; reductions",
            commonErrors: ["Listing uncertainties without reductions."],
          },
        },
        {
          id: "edialphys-u3-l2c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "For vernier calipers, stopwatches, voltmeters, ammeters and data loggers, a student records a volume as $25.0 \\pm 0.5$ cm$^3$. (a) State the resolution of the apparatus used. (b) Calculate the percentage uncertainty. (c) Suggest two improvements to reduce the uncertainty.",
          figure: acctTable(
            ["Measurement", "Value"],
            [["Volume", "$25.0 \\pm 0.5\\ \\text{cm}^3$"]],
            {
              caption:
                "$\\%\\text{ uncertainty} = \\frac{\\Delta x}{x} \\times 100\\%$",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Resolution",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Percentage uncertainty",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Improvements",
              marks: 4,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement:
                  "Resolution and $\\%\\text{unc}=(\\Delta x/x)\\times100$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resolution $\\approx 1$ cm$^3$ (or consistent with $\\pm0.5$).",
                marks: 1,
                markCode: "B",
                part: "a",
              },
              {
                reasoning: "Uncertainty stated as half the smallest division.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Use $\\%\\text{unc}=(0.5/25.0)\\times100$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "$=0.02\\times100$.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "$=2.0$%.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Percentage uncertainty = 2.0%.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Improvement 1: use a more precise instrument.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning:
                  "Improvement 2: repeat and average/consistent reading.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Both linked to reduced uncertainty.",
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
            finalAnswer: "Resolution stated; $2.0$%; two improvements",
            commonErrors: ["Using full range instead of half for uncertainty."],
          },
        },
      ],
    },
    {
      id: "edialphys-u3-l2c2-techniques",
      title: "Core practical techniques",
      skill: "Apply the required practical method safely and accurately.",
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
            body: "Investigations of measuring acceleration of free fall or investigating Ohm's law must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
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
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in measuring acceleration of free fall or investigating Ohm's law. Discuss systematic error, random error and how each affects validity and reliability.",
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
              "measuring acceleration of free fall or investigating Ohm's law: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in measuring acceleration of free fall or investigating Ohm's law reliable.",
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
          id: "edialphys-u3-l2c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique is most appropriate for measuring acceleration of free fall or investigating Ohm's law?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "ignore units",
              },
              {
                id: "b",
                text: "use a single reading",
              },
              {
                id: "c",
                text: "plot a graph and determine the gradient from the line of best fit",
              },
              {
                id: "d",
                text: "join anomalous points",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Technique",
                statement:
                  "Correct method for measuring acceleration of free fall or investigating Ohm's law.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The appropriate technique is plot a graph and determine the gradient from the line of best fit.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The appropriate technique is plot a graph and determine the gradient from the line of best fit.",
            commonErrors: ["Choosing an unrelated technique."],
          },
        },
        {
          id: "edialphys-u3-l2c2-q2",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ball falls from rest through $1.8$ m in $0.60$ s. Use $s=ut+\\frac12at^2$ to estimate $g$.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Distance fallen, $s$", "$1.8\\ \\text{m}$"],
              ["Time of fall, $t$", "$0.60\\ \\text{s}$"],
              ["Initial velocity, $u$", "$0\\ \\text{m/s}$"],
            ],
            {
              caption:
                "For free fall from rest, $s = \\frac{1}{2}gt^2$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 10,
                tolerance: 0.1,
                unit: "m s⁻²",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calculation",
                statement: "for free fall $s=\\frac12gt^2$ when $u=0$",
              },
            ],
            steps: [
              {
                reasoning: "Since $u=0$, $s=\\frac12gt^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange: $g=2s/t^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$g=2(1.8)/(0.60)^2=3.6/0.36=10.0$ m s$^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10.0 m s⁻²",
            commonErrors: ["Using $s=ut+\\frac12at^2$ without setting $u=0$."],
          },
        },
        {
          id: "edialphys-u3-l2c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the procedure for measuring acceleration of free fall or investigating Ohm's law, including the key measurement and one safety consideration.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Procedure",
                statement: "Ordered steps, measurement and safety.",
              },
            ],
            steps: [
              {
                reasoning: "First step of the procedure.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Key measurement identified.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Second step/recording.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Safety consideration appropriate to measuring acceleration of free fall or investigating Ohm's law.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Coherent procedure with measurement and safety",
            commonErrors: ["Missing the measured quantity."],
          },
        },
        {
          id: "edialphys-u3-l2c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student carries out measuring acceleration of free fall or investigating Ohm's law. (a) State the independent, dependent and control variables. (b) Describe how the key measurement is made. (c) Evaluate the reliability of the method and suggest one improvement.",
          parts: [
            {
              label: "a",
              prompt: "Variables",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Measurement",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Evaluation",
              marks: 4,
            },
          ],
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Practical evaluation",
                statement: "Variables, measurement and reliability.",
              },
            ],
            steps: [
              {
                reasoning: "Independent variable identified.",
                marks: 1,
                markCode: "M",
                part: "a",
              },
              {
                reasoning: "Dependent variable identified.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Control variable identified.",
                marks: 1,
                markCode: "A",
                part: "a",
              },
              {
                reasoning: "Apparatus/technique for measurement described.",
                marks: 1,
                markCode: "M",
                part: "b",
              },
              {
                reasoning: "Units and repeats mentioned.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Measurement linked to result.",
                marks: 1,
                markCode: "A",
                part: "b",
              },
              {
                reasoning: "Reliability assessed.",
                marks: 1,
                markCode: "B",
                part: "c",
              },
              {
                reasoning: "Systematic/random error considered.",
                marks: 1,
                markCode: "A",
                part: "c",
              },
              {
                reasoning: "Valid improvement suggested.",
                marks: 1,
                markCode: "M",
                part: "c",
              },
              {
                reasoning: "Conclusion.",
                marks: 1,
                markCode: "R",
                part: "c",
              },
            ],
            finalAnswer: "Variables, measurement and evaluation",
            commonErrors: [
              "Describing apparatus without linking to the result.",
            ],
          },
        },
        {
          id: "edialphys-u3-l2c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows five repeat measurements of the time for a ball to fall $1.8$ m. (a) Calculate the mean time of fall. (b) Calculate the uncertainty in the mean time.",
          figure: acctTable(
            ["Reading", "Time / s"],
            [
              ["1", "0.58"],
              ["2", "0.62"],
              ["3", "0.60"],
              ["4", "0.61"],
              ["5", "0.59"],
            ],
            {
              caption:
                "Uncertainty = half the range (max − min) ÷ 2.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mean time", answer: 0.6, tolerance: 0.005, unit: "s" },
              { label: "(b) Uncertainty", answer: 0.02, tolerance: 0.005, unit: "s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Uncertainty",
                statement:
                  "Mean = average of repeats; uncertainty = half the range.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Add the five readings and divide by 5.",
                working:
                  "\\bar{t} = \\frac{0.58 + 0.62 + 0.60 + 0.61 + 0.59}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mean time of fall.",
                working: "\\bar{t} = 0.60\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Largest = 0.62 s, smallest = 0.58 s; uncertainty = half the range.",
                working: "\\Delta t = \\frac{0.62 - 0.58}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Uncertainty in the mean time.",
                working: "\\Delta t = 0.02\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.60 s (b) ±0.02 s",
            commonErrors: [
              "Using the full range instead of half the range.",
            ],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
} from "../figures.ts";

export const lesson62: Lesson = {
  id: "edialphys-u6-lesson-6-2",
  code: "6-2",
  title: "Apparatus, Measurement and Techniques",
  goal: "I CAN select apparatus, estimate uncertainty and describe core practical techniques.",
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
      id: "edialphys-u6-l2c1-apparatus",
      title: "Apparatus and measurement",
      skill: "Choose instruments and estimate uncertainty.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of vernier calipers, stopwatches, voltmeters, ammeters and data loggers must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Instrument", "Resolution", "Measures"],
              [
                ["Metre rule", "1 mm", "Length"],
                ["Vernier calipers", "0.1 mm", "Small lengths"],
                ["Micrometer", "0.01 mm", "Wire diameter"],
                ["Stopwatch", "0.01 s", "Time intervals"],
                ["Voltmeter/ammeter", "Range dependent", "V and I"],
              ],
              {
                caption:
                  "Choose the instrument whose resolution suits the measurement — controls like parallax and zero error still apply.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in vernier calipers, stopwatches, voltmeters, ammeters and data loggers. Discuss systematic error, random error and how each affects validity and reliability.",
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
                  ["Right quantity", "Instrument measures intended value"],
                  ["Right range", "Reading within instrument range"],
                  ["Fair test", "Only independent variable changes"],
                ],
              },
              {
                caption:
                  "Systematic error (e.g. zero error) shifts all readings the same way and hurts validity; random error scatters readings and hurts reliability.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
            figure: graphFigure({
              x: [0, 5],
              y: [1, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2.1],
                    [2, 2.0],
                    [3, 2.2],
                    [4, 5.6],
                  ],
                  color: "#dc2626",
                  label: "stopwatch repeats (s)",
                },
              ],
              caption:
                "Repeat timing readings 2.1, 2.0, 2.2, 5.6 s — the last is anomalous; check release technique before excluding, and quantify the improvement (e.g. more repeats narrow the uncertainty interval).",
            }),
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
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Instrument", "Resolution", "Improve reliability by"],
            [
              ["Metre rule", "1 mm", "Repeat at different points"],
              ["Vernier calipers", "0.1 mm", "Check zero error first"],
              ["Micrometer", "0.01 mm", "Avoid parallax"],
              ["Stopwatch", "0.01 s", "Repeat and average times"],
              ["Voltmeter/ammeter", "Range dependent", "Use suitable range, repeat"],
            ],
            {
              caption:
                "Matching instrument resolution to the measurement and repeating readings improves reliability.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l2c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the resolution of a metre rule graduated in millimetres?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "0.1 mm",
              },
              {
                id: "b",
                text: "1 mm",
              },
              {
                id: "c",
                text: "1 cm",
              },
              {
                id: "d",
                text: "1 m",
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
          id: "edialphys-u6-l2c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Convert $2500$ mm to metres.",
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
          id: "edialphys-u6-l2c1-q3",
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
          id: "edialphys-u6-l2c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "For vernier calipers, stopwatches, voltmeters, ammeters and data loggers, a student records a volume as $25.0 \\pm 0.5$ cm$^3$. (a) State the resolution of the apparatus used. (b) Calculate the percentage uncertainty. (c) Suggest two improvements to reduce the uncertainty.",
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
      id: "edialphys-u6-l2c2-techniques",
      title: "Core practical techniques",
      skill: "Apply the required practical method safely and accurately.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            body: "Investigations of measuring acceleration of free fall or investigating Ohm's law must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
            figure: acctTable(
              ["Variable", "Free-fall / g", "Ohm's law / V–I"],
              [
                ["Independent", "Drop height", "Voltage across resistor"],
                ["Dependent", "Time of fall", "Current"],
                ["Controls", "Same ball, release method", "Temperature, contacts, meter range"],
              ],
              {
                caption:
                  "Variables and controls for the free-fall and Ohm's-law core practicals.",
              },
            ),
          },
          {
            heading: "Reliability and validity",
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in measuring acceleration of free fall or investigating Ohm's law. Discuss systematic error, random error and how each affects validity and reliability.",
            figure: compareTables(
              {
                title: "Free-fall / g",
                columns: ["Check", "How done"],
                rows: [
                  ["Repeat", "3+ drops from same height"],
                  ["Systematic", "Check timer zero, release method"],
                  ["Random", "Reaction time on stopwatch"],
                ],
              },
              {
                title: "Ohm's law / V–I",
                columns: ["Check", "How done"],
                rows: [
                  ["Repeat", "3+ readings per voltage"],
                  ["Systematic", "Zero error on meters, contacts"],
                  ["Random", "Contact resistance variation"],
                ],
              },
              {
                caption:
                  "Both practicals need repeats plus checks for systematic (zero/calibration) and random (timing/contact) errors.",
              },
            ),
          },
          {
            heading: "Anomalies and improvements",
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
            figure: graphFigure({
              x: [0, 5],
              y: [1, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [1, 2.1],
                    [2, 2.0],
                    [3, 2.2],
                    [4, 5.6],
                  ],
                  color: "#dc2626",
                  label: "stopwatch repeats (s)",
                },
              ],
              caption:
                "Repeat timing readings 2.1, 2.0, 2.2, 5.6 s — the last is anomalous; check release technique before excluding, and quantify the improvement (e.g. more repeats narrow the uncertainty interval).",
            }),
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
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
          figure: acctTable(
            ["Step", "Free-fall / g", "Ohm's law / V–I"],
            [
              ["Independent variable", "Drop height", "Voltage across resistor"],
              ["Dependent variable", "Time of fall", "Current"],
              ["Controls", "Same ball, release method", "Temperature, contacts, range"],
              ["Repeats", "3+ drops, average", "3+ readings per voltage"],
            ],
            {
              caption:
                "Variables and controls for free-fall and Ohm's-law core practicals.",
            },
          ),
        },
      },
      questions: [
        {
          id: "edialphys-u6-l2c2-q1",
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
                text: "join anomalous points",
              },
              {
                id: "c",
                text: "use a single reading",
              },
              {
                id: "d",
                text: "plot a graph and determine the gradient from the line of best fit",
              },
            ],
            correctChoiceId: "d",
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
              "**(d)** The appropriate technique is plot a graph and determine the gradient from the line of best fit.",
            commonErrors: ["Choosing an unrelated technique."],
          },
        },
        {
          id: "edialphys-u6-l2c2-q2",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ball falls from rest through $1.8$ m in $0.60$ s. Use $s=ut+\\frac12at^2$ to estimate $g$.",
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
          id: "edialphys-u6-l2c2-q3",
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
          id: "edialphys-u6-l2c2-q4",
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
          id: "edialphys-u6-l2c2-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table shows four repeat voltage readings (V) across a resistor, each with uncertainty $\\pm 0.02\\ \\text{V}$: 3.02, 2.98, 6.45, 3.01. (a) Identify the anomalous reading. (b) Calculate the mean of the remaining readings to 3 s.f. (c) State the percentage uncertainty of the mean of the three concordant readings.",
          figure: acctTable(
            ["Repeat", "Voltage / V"],
            [
              ["1", "3.02"],
              ["2", "2.98"],
              ["3", "6.45"],
              ["4", "3.01"],
            ],
            {
              title: "Voltmeter repeat readings",
              caption: "Voltmeter uncertainty $\\pm 0.02\\ \\text{V}$ per reading.",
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
                  "6.45 V is anomalous — far above the concordant cluster 2.98–3.02 V.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Mean of concordant: $(3.02 + 2.98 + 3.01)/3 = 9.01/3$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $= 3.0033 \\approx 3.00\\ \\text{V}$ (3 s.f.).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Uncertainty of mean $= 0.02/\\sqrt{3} \\approx 0.0115\\ \\text{V}$ → $\\%\\text{unc} \\approx 0.4\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Anomaly = 6.45 V; mean $\\approx 3.00\\ \\text{V}$; $\\approx 0.4\\%$ uncertainty",
            commonErrors: [
              "Including the anomaly in the mean.",
              "Dividing by 3 instead of $\\sqrt{3}$.",
            ],
          },
        },
      ],
    },
  ],
};

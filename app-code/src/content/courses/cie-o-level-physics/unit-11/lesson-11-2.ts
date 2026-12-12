import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lessonp112: Lesson = {
  id: "olphys-u11-lesson-11-2",
  code: "11-2",
  title: "Measurement and Uncertainty",
  goal: "I CAN describe measurement, uncertainty and significant figures.",
  standards: ["5054 11.2"],
  vocabulary: [
    {
      term: "Measurement",
      definition: "Assigning number to quantity using instrument.",
    },
    { term: "Uncertainty", definition: "Range within which true value lies." },
    { term: "Precision", definition: "How close repeated measurements are." },
    { term: "Accuracy", definition: "How close to true value." },
    { term: "Resolution", definition: "Smallest division on instrument." },
    {
      term: "Significant figures",
      definition: "Digits carrying meaningful information.",
    },
    {
      term: "Zero error",
      definition: "Instrument reading when input is zero.",
    },
    {
      term: "Repeated readings",
      definition: "Multiple measurements to check consistency.",
    },
  ],
  concepts: [
    {
      id: "olphys-u11-measurement",
      title: "Measurement and uncertainty",
      skill:
        "Describe measurement quality, uncertainty and significant figures.",
      lesson: {
        sections: [
          {
            heading: "Measurement quality",
            figure: compareTables(
              {
                title: "Accurate but not precise",
                columns: ["Reading", "Value"],
                rows: [
                  ["1", "10.2"],
                  ["2", "10.5"],
                  ["3", "9.8"],
                ],
                strongRows: [],
              },
              {
                title: "Precise but not accurate",
                columns: ["Reading", "Value"],
                rows: [
                  ["1", "12.1"],
                  ["2", "12.0"],
                  ["3", "12.1"],
                ],
                strongRows: [],
              },
              {
                caption:
                  "Accuracy = close to true value; precision = repeated readings close together.",
              },
            ),
            body: "- **Accuracy**: close to true value (calibration)\n- **Precision**: repeated readings close together\n- **Resolution**: smallest readable division\n- Uncertainty: ± half smallest division",
          },
          {
            heading: "Uncertainty calculation",
            figure: acctTable(
              ["Method", "Formula", "Example"],
              [
                [
                  "Instrument reading",
                  "± half smallest division",
                  "ruler mm → ±0.5 mm",
                ],
                [
                  "Repeated readings",
                  "± half the range",
                  "max 10.4, min 10.0 → ±0.2",
                ],
              ],
              {
                title: "Estimating uncertainty",
                caption:
                  "Reading uncertainty = half the smallest scale division. For repeated readings: uncertainty = half range.",
              },
            ),
            body: "Reading uncertainty = half the smallest scale division.\n\nExample: ruler mm divisions → ±0.5 mm uncertainty.\n\nFor repeated readings: uncertainty = half range.",
          },
          {
            heading: "Significant figures",
            figure: acctTable(
              ["Rule", "Example"],
              [
                ["Leading zeros don't count", "0.050 → 2 s.f."],
                ["Trailing zeros after decimal count", "2.50 → 3 s.f."],
                [
                  "Answer matches least precise input",
                  "2.5 × 4.25 → 10.6 (3 s.f.)",
                ],
              ],
              {
                title: "Reporting results",
                caption:
                  "Report to sensible precision — not more digits than justified. Calculations: answer to same sig figs as least precise input.",
              },
            ),
            body: "Report to sensible precision — not more digits than justified.\n\nRules: leading zeros don't count; trailing zeros after decimal do.\n\nCalculations: answer to same sig figs as least precise input.",
          },
        ],
        keyFormulas: [
          {
            name: "Uncertainty",
            statement:
              "$\\text{uncertainty} = \\pm \\dfrac{\\text{smallest division}}{2}$",
          },
        ],
        workedExample: {
          problem: "Ruler has mm divisions. Length reads 12.3 cm. Uncertainty?",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "1 mm = 0.1 cm"],
              ["uncertainty", "± 0.05 cm"],
            ],
            {
              title: "Uncertainty from scale",
              caption: "± half of the 0.1 cm smallest division.",
            },
          ),
          solution: "±0.05 cm (half of 0.1 cm smallest division).",
        },
      },
      questions: [
        {
          id: "olphys-u11-measurement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is precision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Number of digits" },
              { id: "b", text: "Close to true value" },
              { id: "c", text: "Repeated readings close together" },
              { id: "d", text: "Smallest division" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Precision",
                statement: "Repeatability.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{repeatability}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Repeated readings close together",
            commonErrors: ["Confusing with accuracy."],
          },
        },
        {
          id: "olphys-u11-measurement-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A thermometer has 1°C divisions. What is the uncertainty in a reading?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "± half smallest division.",
              },
            ],
            steps: [
              { reasoning: "±0.5°C.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.5°C (half of 1°C smallest division).",
            commonErrors: ["Using full division."],
          },
        },
        {
          id: "olphys-u11-measurement-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Five readings: 2.4, 2.5, 2.4, 2.6, 2.5 cm. Calculate mean and uncertainty (half range).",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Length (cm)", "2.4", "2.5", "2.4", "2.6", "2.5"]],
            {
              title: "Repeated length readings",
              caption:
                "Mean $= \\frac{\\text{sum}}{5}$; uncertainty $= \\frac{\\text{max}-\\text{min}}{2}$.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Mean; ± half range.",
              },
            ],
            steps: [
              {
                reasoning: "Mean = 12.4/5 = 2.48 ≈ 2.5 cm.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Range = 2.6−2.4 = 0.2.", marks: 1, markCode: "M" },
              { reasoning: "Uncertainty = ±0.1 cm.", marks: 1, markCode: "A" },
              { reasoning: "Report 2.5 ± 0.1 cm.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2.5 ± 0.1 cm",
            commonErrors: ["Wrong uncertainty method."],
          },
        },
        {
          id: "olphys-u11-measurement-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe measurement, uncertainty and precision.",
          parts: [
            { label: "a", prompt: "Accuracy vs precision.", marks: 3 },
            { label: "b", prompt: "Uncertainty calculation.", marks: 3 },
            { label: "c", prompt: "Significant figures.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Measurement",
                statement: "Accuracy/precision differ; uncertainty; sig figs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Accuracy=true value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Precision=repeatability.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Half smallest division.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Or half range repeated.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Meaningful digits.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Match input precision.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) accuracy vs precision (b) uncertainty methods (c) sig figs",
            commonErrors: ["Swapping accuracy/precision."],
          },
        },
        {
          id: "olphys-u11-measurement-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Accuracy means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "many digits are shown" },
              { id: "b", text: "the smallest division is small" },
              { id: "c", text: "the reading is close to the true value" },
              { id: "d", text: "repeated readings are close together" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accuracy",
                statement: "Closeness to true value.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{true value}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** the reading is close to the true value",
            commonErrors: ["Confusing with precision."],
          },
        },
        {
          id: "olphys-u11-measurement-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The resolution of an instrument is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the range of the scale" },
              { id: "b", text: "the smallest division that can be read" },
              { id: "c", text: "how close readings are to true value" },
              { id: "d", text: "the number of repeats" },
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
                reasoning: "Recall.",
                working: "\\text{smallest division}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** the smallest division that can be read",
            commonErrors: ["Resolution ≠ accuracy."],
          },
        },
        {
          id: "olphys-u11-measurement-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A zero error means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the instrument cannot read zero" },
              { id: "b", text: "the scale starts at zero" },
              { id: "c", text: "the reading is always zero" },
              {
                id: "d",
                text: "the instrument does not read zero when there is no input",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Zero error",
                statement: "Non-zero reading at zero input.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zero error}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** the instrument does not read zero when there is no input",
            commonErrors: ["A systematic offset."],
          },
        },
        {
          id: "olphys-u11-measurement-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many significant figures are in 0.050?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "1" },
              { id: "c", text: "2" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Significant figures",
                statement:
                  "Leading zeros don't count; trailing after decimal do → 2 sf.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "0.050 \\to 2\\ \\text{sf}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 2",
            commonErrors: [
              "Counting the leading zero after the decimal point.",
            ],
          },
        },
        {
          id: "olphys-u11-measurement-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which set of readings is most precise?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1.9, 3.1, 2.4, 2.6, 2.0" },
              { id: "b", text: "2.1, 2.9, 2.4, 2.7, 2.2" },
              { id: "c", text: "2.51, 2.52, 2.50, 2.51, 2.52" },
              { id: "d", text: "2.0, 3.0, 2.5, 2.8, 2.2" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Precision",
                statement: "Tightly clustered readings = high precision.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{clustered}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 2.51, 2.52, 2.50, 2.51, 2.52",
            commonErrors: ["Precision = spread, not closeness to true value."],
          },
        },
        {
          id: "olphys-u11-measurement-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A balance reads to the nearest 0.01 g. What is the uncertainty in a mass reading?",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "0.01 g"],
              ["uncertainty", "± 0.005 g"],
            ],
            {
              title: "Reading uncertainty",
              caption: "Uncertainty $= \\pm \\frac{0.01}{2} = \\pm 0.005$ g.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.005, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "± half smallest division.",
              },
            ],
            steps: [
              {
                reasoning: "Uncertainty = half smallest division.",
                working: "\\pm \\frac{0.01}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.005",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.005 g",
            commonErrors: ["Using the full 0.01 g."],
          },
        },
        {
          id: "olphys-u11-measurement-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A stopwatch has a smallest division of 0.1 s. Calculate the uncertainty in a time reading.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "0.1 s"],
              ["uncertainty", "± 0.05 s"],
            ],
            {
              title: "Reading uncertainty",
              caption: "Uncertainty $= \\pm \\frac{0.1}{2} = \\pm 0.05$ s.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.05, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "± half smallest division.",
              },
            ],
            steps: [
              {
                reasoning: "Uncertainty = half division.",
                working: "\\pm 0.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.05",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.05 s",
            commonErrors: ["Not halving."],
          },
        },
        {
          id: "olphys-u11-measurement-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Five length readings are 5.0, 5.2, 4.9, 5.1, 5.0 cm. Calculate the mean.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Length (cm)", "5.0", "5.2", "4.9", "5.1", "5.0"]],
            {
              title: "Repeated readings",
              caption: "Mean $= \\frac{\\text{sum}}{5}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "mean", answer: 5.04, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum of readings / count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum = 25.2 cm.",
                working: "5.0 + 5.2 + 4.9 + 5.1 + 5.0 = 25.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 5.",
                working: "25.2 \\div 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 5.04",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5.04 cm",
            commonErrors: ["Arithmetic slip."],
          },
        },
        {
          id: "olphys-u11-measurement-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Round 12.345 to three significant figures.",
          figure: acctTable(
            ["Digits", "12.345"],
            [
              ["1st s.f.", "1"],
              ["2nd s.f.", "2"],
              ["3rd s.f.", "3"],
              ["next digit", "4 → round down"],
              ["answer", "12.3"],
            ],
            {
              title: "Significant figures",
              caption:
                "Keep three s.f.; the next digit (4) is less than 5, so round down.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "value", answer: 12.3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Significant figures",
                statement: "Round to required sf.",
              },
            ],
            steps: [
              {
                reasoning: "Third significant figure is 3; next digit 4 < 5.",
                working: "12.3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "12.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12.3",
            commonErrors: ["Rounding to 12.35 instead."],
          },
        },
        {
          id: "olphys-u11-measurement-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between accuracy and precision, giving an example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Accuracy vs precision",
                statement: "Accuracy = true; precision = repeatable.",
              },
            ],
            steps: [
              {
                reasoning: "Accuracy: closeness to true value.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Precision: closeness of repeated readings to each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Example: tightly clustered but all wrong = precise not accurate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Accuracy is closeness to the true value; precision is how close repeated readings are to each other — e.g., readings of 2.51, 2.52, 2.50 are precise but could still be inaccurate.",
            commonErrors: ["Treating them as the same."],
          },
        },
        {
          id: "olphys-u11-measurement-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "State the rules for significant figures and explain why they matter when reporting results.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Significant figures",
                statement: "Report to justified precision only.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Leading zeros do not count; trailing zeros after a decimal do.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers should match the least precise input.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Overstating precision implies false confidence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct sf reflect the actual uncertainty.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Leading zeros don't count, trailing zeros after decimals do, and results should carry no more sf than the least precise measurement — overstating precision misrepresents the uncertainty.",
            commonErrors: ["Giving digits beyond instrument resolution."],
          },
        },
        {
          id: "olphys-u11-measurement-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe measurement quality, uncertainty and significant figures.",
          parts: [
            {
              label: "a",
              prompt: "Distinguish accuracy from precision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe how uncertainty is estimated.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the role of significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Measurement",
                statement: "Accuracy/precision; uncertainty; sig figs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Accuracy = close to true value; precision = repeats close.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Resolution = smallest division; uncertainty = ± half division.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "For repeats, uncertainty = half the range.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Report value ± uncertainty.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Sig figs: meaningful digits matching input precision.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude: honest reporting of measurement quality.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) accuracy vs precision; uncertainty = ± half smallest division (b) repeats → half range, report ± (c) sig figs match input precision",
            commonErrors: ["Swapping accuracy and precision."],
          },
        },
      ],
    },
    {
      id: "olphys-u11-practical-skills",
      title: "Practical skills and data analysis",
      skill: "Describe practical techniques, graphing and data analysis.",
      lesson: {
        sections: [
          {
            heading: "Practical techniques",
            figure: processFigure(
              [
                {
                  title: "Plan",
                  subtitle: "variables, controls, repeats",
                  icon: "book-open",
                },
                {
                  title: "Measure",
                  subtitle: "careful readings with units",
                  icon: "ruler",
                },
                {
                  title: "Process",
                  subtitle: "means and uncertainties",
                  icon: "calculator",
                },
                {
                  title: "Evaluate",
                  subtitle: "errors and improvements",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "A fair-test practical: plan variables, measure carefully, process data, then evaluate.",
              },
            ),
            body: "- Plan experiment: variables, controls, repeats\n- Measure carefully, record units\n- Process data: means, uncertainties\n- Evaluate: errors, improvements",
          },
          {
            heading: "Graphing",
            figure: graphFigure({
              x: [0, 7],
              y: [0, 15],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [1, 2.4],
                    [2, 3.9],
                    [3, 6.1],
                    [4, 8.2],
                    [5, 9.8],
                    [6, 12.2],
                  ],
                  color: "#2563eb",
                  label: "data",
                },
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [6, 12],
                  ],
                  color: "#dc2626",
                  label: "line of best fit",
                },
              ],
              points: [
                { at: [1, 2.4], label: "scatter" },
                { at: [5, 9.8], label: "scatter" },
              ],
              caption:
                "Label axes with units, plot points accurately, draw a line of best fit — its gradient gives a physical quantity.",
            }),
            body: "- Choose appropriate scale\n- Label axes with units\n- Plot points accurately\n- Line of best fit (not connect dots)\n- Gradient = physical quantity",
          },
          {
            heading: "Data analysis",
            figure: acctTable(
              ["Step", "What to do"],
              [
                ["Pattern", "identify the trend in the data"],
                ["Gradient/area", "calculate from the graph"],
                ["Compare", "check against theory"],
                ["Anomalies", "spot and explain outliers"],
              ],
              {
                title: "Analysing results",
                caption:
                  "Identify pattern/trend, calculate gradient/area, compare with theory, consider anomalies.",
              },
            ),
            body: "- Identify pattern/trend\n- Calculate gradient/area\n- Compare with theory\n- Consider anomalies",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why repeat measurements in experiments?",
          figure: acctTable(
            ["Benefit", "Reason"],
            [
              ["Check precision", "readings should agree closely"],
              ["Find anomalies", "spot and discard outliers"],
              ["Mean value", "average reduces random error"],
              ["Uncertainty", "half the range of repeats"],
            ],
            {
              title: "Repeating measurements",
              caption:
                "To check precision, identify anomalies, and calculate mean/uncertainty.",
            },
          ),
          solution:
            "To check precision, identify anomalies, and calculate mean/uncertainty.",
        },
      },
      questions: [
        {
          id: "olphys-u11-practical-skills-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why are repeated readings taken?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To confuse" },
              { id: "b", text: "To increase uncertainty" },
              { id: "c", text: "To waste time" },
              { id: "d", text: "To check precision and find anomalies" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Repeats improve reliability.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{precision/anomalies}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** To check precision and find anomalies",
            commonErrors: ["Single reading insufficient."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What should be labelled on graph axes?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphing",
                statement: "Quantity and units.",
              },
            ],
            steps: [
              { reasoning: "Quantity+units.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The quantity being measured and its units (e.g., 'Time (s)').",
            commonErrors: ["Only quantity no units."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to draw a line of best fit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphing",
                statement: "Balance points, ignore anomalies.",
              },
            ],
            steps: [
              {
                reasoning: "Balance points above/below.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Don't connect dots.", marks: 1, markCode: "M" },
              { reasoning: "Ignore anomalies.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Draw a straight line balancing points above and below, passing through error bars if present — not connecting individual dots.",
            commonErrors: ["Joining dots."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe practical skills in physics experiments.",
          parts: [
            { label: "a", prompt: "Planning experiments.", marks: 3 },
            { label: "b", prompt: "Graphing data.", marks: 3 },
            { label: "c", prompt: "Evaluating results.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Plan/graph/evaluate cycle.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Variables/controls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Repeats planned.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Axes labelled.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Best fit line.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Identify errors.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Suggest improvements.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) plan variables (b) graph properly (c) evaluate errors",
            commonErrors: ["In (c) no improvements suggested."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The independent variable is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the variable kept constant" },
              { id: "b", text: "the variable measured" },
              { id: "c", text: "the variable deliberately changed" },
              { id: "d", text: "the result" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Variables",
                statement: "IV is deliberately changed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{IV changed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** the variable deliberately changed",
            commonErrors: ["DV is the measured one."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Control variables are kept constant in order to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "ensure a fair test so only the IV affects the result",
              },
              { id: "b", text: "save time" },
              { id: "c", text: "increase the uncertainty" },
              { id: "d", text: "change the DV" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement: "Only IV varies → valid comparison.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fair test}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** ensure a fair test so only the IV affects the result",
            commonErrors: ["Controls isolate the IV effect."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "When plotting a graph of experimental data you should...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "join every dot with straight lines" },
              { id: "b", text: "draw a line of best fit" },
              { id: "c", text: "use no axes labels" },
              { id: "d", text: "only plot the mean" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphing",
                statement: "Line of best fit shows trend, not noise.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{best fit}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** draw a line of best fit",
            commonErrors: ["Joining dots exaggerates scatter."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The gradient of a graph often represents...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a physical quantity" },
              { id: "b", text: "the number of data points" },
              { id: "c", text: "the uncertainty" },
              { id: "d", text: "the colour of the line" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphing",
                statement: "Gradient = physical quantity (e.g., 1/R, density).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradient} = \\text{quantity}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** a physical quantity",
            commonErrors: ["Gradient has physical meaning."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "An anomalous result should be...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "plotted twice as large" },
              { id: "b", text: "deleted immediately" },
              {
                id: "c",
                text: "checked and repeated; excluded only if justified",
              },
              { id: "d", text: "ignored without comment" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Anomalies",
                statement: "Investigate before excluding.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{anomaly}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** checked and repeated; excluded only if justified",
            commonErrors: ["Never silently delete data."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A straight line on a graph passes through the points (2, 4) and (6, 12). Calculate the gradient.",
          figure: graphFigure({
            x: [0, 7],
            y: [0, 14],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 4],
                  [6, 12],
                ],
                color: "#dc2626",
                label: "line",
              },
            ],
            points: [
              { at: [2, 4], label: "(2, 4)" },
              { at: [6, 12], label: "(6, 12)" },
            ],
            caption:
              "Gradient $= \\frac{\\Delta y}{\\Delta x} = \\frac{12 - 4}{6 - 2}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "gradient", answer: 2.0 }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Gradient", statement: "g = Δy/Δx." },
            ],
            steps: [
              {
                reasoning: "Gradient = rise/run.",
                working: "\\frac{12 - 4}{6 - 2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
            commonErrors: ["Reversing rise and run."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Five period readings are 1.9, 2.0, 2.1, 1.9, 2.0 s. Calculate the mean period.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Period (s)", "1.9", "2.0", "2.1", "1.9", "2.0"]],
            {
              title: "Period readings",
              caption: "Mean $= \\frac{\\text{sum}}{5}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "mean", answer: 1.98, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum/count.",
              },
            ],
            steps: [
              {
                reasoning: "Sum = 9.9 s.",
                working: "1.9 + 2.0 + 2.1 + 1.9 + 2.0 = 9.9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 5.",
                working: "9.9 \\div 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 1.98",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.98 s",
            commonErrors: ["Rounding too early."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A measurement is 20.0 cm with an uncertainty of ±0.5 cm. Calculate the percentage uncertainty.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["measurement", "20.0 cm"],
              ["uncertainty", "±0.5 cm"],
              ["% uncertainty", "$\\frac{0.5}{20.0} \\times 100$"],
            ],
            {
              title: "Percentage uncertainty",
              caption:
                "$\\% \\text{uncertainty} = \\frac{\\text{absolute uncertainty}}{\\text{value}} \\times 100$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "percentage", answer: 2.5, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage uncertainty",
                statement: "= uncertainty / value × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "% uncertainty = uncertainty/value x 100.",
                working: "\\frac{0.5}{20.0} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 2.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.5 %",
            commonErrors: ["Using the wrong denominator."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A graph line passes through (0, 3) and (5, 8). Calculate the gradient.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 3],
                  [5, 8],
                ],
                color: "#dc2626",
                label: "line",
              },
            ],
            points: [
              { at: [0, 3], label: "(0, 3)" },
              { at: [5, 8], label: "(5, 8)" },
            ],
            caption:
              "Gradient $= \\frac{\\Delta y}{\\Delta x} = \\frac{8 - 3}{5 - 0}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "gradient", answer: 1.0 }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Gradient", statement: "g = Δy/Δx." },
            ],
            steps: [
              {
                reasoning: "Gradient = rise/run.",
                working: "\\frac{8 - 3}{5 - 0}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer.", working: "= 1", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
            commonErrors: ["Including origin incorrectly."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q14",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe how you would plan a fair test investigation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement: "IV/DV/CV identified; only IV varies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify and state the independent and dependent variables.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "List control variables to keep constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Plan repeats and a sensible range of IV values.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ensure only the IV changes during the test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Identify the IV and DV, list control variables, plan repeats over a suitable range, and change only the IV to keep the test fair.",
            commonErrors: ["Missing control variables."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a line of best fit is drawn instead of joining individual data points.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphing",
                statement: "Best fit shows trend through scatter.",
              },
            ],
            steps: [
              {
                reasoning: "Data points scatter due to random error.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Joining dots implies exact fit through every point.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Best-fit line shows the underlying trend and can pass through error bars.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Anomalies can be excluded from the fit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Joining dots treats every point as exact despite random scatter; a line of best fit shows the true trend and can ignore justified anomalies.",
            commonErrors: [
              "Saying joining dots is always wrong — it shows no trend.",
            ],
          },
        },
        {
          id: "olphys-u11-practical-skills-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe practical skills needed in a physics investigation.",
          parts: [
            {
              label: "a",
              prompt: "Describe planning and measurement.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe correct graphing technique.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe how results are evaluated.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical skills",
                statement: "Plan → measure → graph → evaluate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Plan: variables, controls, repeats.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Measure carefully with correct instruments and units.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Graph: labelled axes, sensible scales, line of best fit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Gradient/area give physical quantities.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate: identify errors, anomalies, suggest improvements.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude whether results support the hypothesis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) plan variables/controls/repeats, measure with correct instruments (b) labelled axes, best fit, gradient = quantity (c) evaluate errors and improvements",
            commonErrors: ["No evaluation or improvement suggested."],
          },
        },
        {
          id: "olphys-u11-practical-skills-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In a fair test a student measures the period of a pendulum for lengths 0.20, 0.40, 0.60 and 0.80 m, getting periods 0.90, 1.28, 1.55 and 1.80 s. (a) Calculate the percentage uncertainty if each period has an uncertainty of ±0.02 s for the 1.80 s reading. (b) Explain why repeats are taken at each length.",
          figure: graphFigure({
            x: [0, 0.9],
            y: [0, 2],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0.2, 0.9],
                  [0.4, 1.28],
                  [0.6, 1.55],
                  [0.8, 1.8],
                ],
                color: "#2563eb",
                label: "period vs length",
              },
            ],
            points: [{ at: [0.8, 1.8], label: "±0.02 s" }],
            caption: "Data for a pendulum timing investigation.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage uncertainty",
                statement:
                  "$\\% = \\frac{\\text{absolute uncertainty}}{\\text{value}} \\times 100$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "% uncertainty = (0.02/1.80) × 100 = 1.1%.",
                working: "\\frac{0.02}{1.80} \\times 100",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Repeats check precision, reveal anomalies and allow a mean and uncertainty (half range) to be calculated.",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) 1.1% (b) repeats improve precision, identify anomalies, give mean ± uncertainty",
            commonErrors: [
              "Dividing uncertainty by the wrong value.",
              "Saying repeats improve accuracy rather than precision/reliability.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u11-uncertainty-notes",
      title: "Measurement and practical skills — revision notes",
      summary:
        "Uncertainty, precision, significant figures, practical techniques.",
      sections: [
        {
          heading: "Key facts",
          body: "Accuracy=true, precision=repeats. Uncertainty=±half division. Sig figs match input. Graphs: label axes, best fit.",
        },
        {
          heading: "Exam technique",
          body: "- Always include units.\n- Repeat measurements.\n- Evaluate errors and improvements.",
        },
      ],
    },
  ],
};

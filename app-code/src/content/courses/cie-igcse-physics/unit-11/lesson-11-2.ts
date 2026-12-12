import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  labeledFigure,
  processFigure,
} from "../figures.ts";

/** Best-fit line through scattered data — used for graphing sections/questions. */
const bestFitFig = graphFigure({
  x: [0, 10],
  y: [0, 12],
  grid: true,
  axes: true,
  series: [
    {
      kind: "points",
      points: [
        [0.5, 1.2],
        [1.8, 2.6],
        [3.1, 3.4],
        [4.4, 5.1],
        [5.7, 6.3],
        [7.2, 7.8],
        [8.6, 9.0],
        [9.4, 11.6],
      ],
      color: "#2563eb",
      label: "readings",
    },
    {
      kind: "fn",
      fn: { name: "linear", a: 1.05, b: 0.4, c: 0 },
      color: "#dc2626",
      label: "line of best fit",
    },
  ],
  points: [{ at: [9.4, 11.6], label: "anomaly — check before excluding" }],
  caption:
    "Plot points accurately; the line of best fit balances points above and below — it does not join the dots.",
});

/** Ruler showing a 12.3 cm reading on a 0.1 cm scale. */
const rulerReadingFig = labeledFigure({
  width: 460,
  height: 170,
  shapes: [
    {
      t: "rect",
      x: 30,
      y: 60,
      w: 400,
      h: 34,
      rx: 4,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    ...Array.from({ length: 41 }, (_, i) => ({
      t: "line" as const,
      x1: 50 + i * 9,
      y1: 60,
      x2: 50 + i * 9,
      y2: i % 10 === 0 ? 82 : i % 5 === 0 ? 76 : 70,
      stroke: "#334155",
      strokeWidth: i % 10 === 0 ? 2.5 : 1.5,
    })),
    {
      t: "line",
      x1: 50 + 37 * 9,
      y1: 30,
      x2: 50 + 37 * 9,
      y2: 96,
      stroke: "#dc2626",
      strokeWidth: 2.5,
    },
  ],
  labels: [
    { text: "reading = 12.3 cm", at: [363, 20], target: [50 + 37 * 9, 60] },
    { text: "smallest division = 0.1 cm", at: [60, 115], target: [80, 95] },
    { text: "uncertainty = ±0.05 cm", at: [400, 130], target: [360, 100] },
  ],
  caption: "Uncertainty is half the smallest division: ±0.05 cm here.",
});

export const lessonp112: Lesson = {
  id: "ciep-u11-lesson-11-2",
  code: "11-2",
  title: "Measurement and Uncertainty",
  goal: "I CAN describe measurement, uncertainty and significant figures.",
  standards: ["0655 11.2"],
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
      id: "ciep-u11-measurement",
      title: "Measurement and uncertainty",
      skill:
        "Describe measurement quality, uncertainty and significant figures.",
      lesson: {
        sections: [
          {
            heading: "Measurement quality",
            figure: compareTables(
              {
                title: "Accuracy",
                columns: ["Aspect", "Meaning"],
                rows: [
                  ["Definition", "Close to the true value"],
                  ["Improved by", "Calibration against a standard"],
                  ["Marred by", "Systematic error"],
                ],
              },
              {
                title: "Precision",
                columns: ["Aspect", "Meaning"],
                rows: [
                  ["Definition", "Repeated readings close together"],
                  ["Improved by", "Finer resolution + repeats"],
                  ["Marred by", "Random error"],
                ],
              },
              {
                caption:
                  "Accuracy is closeness to truth; precision is repeatability — a measurement can be precise but inaccurate.",
              },
            ),
            body: "- **Accuracy**: close to true value (calibration)\n- **Precision**: repeated readings close together\n- **Resolution**: smallest readable division\n- Uncertainty: ± half smallest division",
          },
          {
            heading: "Uncertainty calculation",
            figure: acctTable(
              ["Method", "Uncertainty"],
              [
                ["Single reading", "± half the smallest division"],
                ["Repeated readings", "± half the range (max − min)"],
                ["Example: ruler with mm divisions", "± 0.5 mm"],
                ["Example: 5 repeats, range 0.2 cm", "± 0.1 cm"],
              ],
              { caption: "Two standard ways to estimate uncertainty." },
            ),
            body: "Reading uncertainty = half the smallest scale division.\n\nExample: ruler mm divisions → ±0.5 mm uncertainty.\n\nFor repeated readings: uncertainty = half range.",
          },
          {
            heading: "Significant figures",
            figure: acctTable(
              ["Number", "Significant figures", "Why"],
              [
                ["0.0502", "3", "leading zeros do not count"],
                ["4.50", "3", "trailing zero after decimal counts"],
                [
                  "600",
                  "1 (ambiguous)",
                  "no decimal point — could be 1, 2 or 3",
                ],
                ["0.004", "1", "leading zeros do not count"],
              ],
              {
                caption:
                  "Report results to justified precision, not calculator precision.",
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
          figure: rulerReadingFig,
          solution: "±0.05 cm (half of 0.1 cm smallest division).",
        },
      },
      questions: [
        {
          id: "ciep-u11-measurement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is precision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Smallest division" },
              { id: "b", text: "Repeated readings close together" },
              { id: "c", text: "Number of digits" },
              { id: "d", text: "Close to true value" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Repeated readings close together",
            commonErrors: ["Confusing with accuracy."],
          },
        },
        {
          id: "ciep-u11-measurement-q2",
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
          id: "ciep-u11-measurement-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Five readings: 2.4, 2.5, 2.4, 2.6, 2.5 cm. Calculate mean and uncertainty (half range).",
          figure: acctTable(
            ["Trial", "1", "2", "3", "4", "5"],
            [["Length / cm", "2.4", "2.5", "2.4", "2.6", "2.5"]],
            {
              title: "Repeated length readings",
              caption: "Use all five readings for the mean.",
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
          id: "ciep-u11-measurement-q4",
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
          id: "ciep-u11-measurement-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A measurement is accurate when it is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In many digits" },
              { id: "b", text: "Repeatable" },
              { id: "c", text: "Recorded quickly" },
              { id: "d", text: "Close to the true value" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accuracy",
                statement: "Close to true value.",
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
            finalAnswer: "**(d)** Close to the true value",
            commonErrors: ["Confusing accuracy with precision."],
          },
        },
        {
          id: "ciep-u11-measurement-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A scale has divisions of 0.2 cm. What is the uncertainty in a reading?",
          response: {
            type: "numeric",
            parts: [{ label: "Uncertainty", answer: 0.1, unit: "cm" }],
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
                reasoning: "Half of 0.2 cm.",
                working: "\\pm 0.1\\ \\text{cm}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "±0.1 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.1 cm",
            commonErrors: ["Using full 0.2 cm."],
          },
        },
        {
          id: "ciep-u11-measurement-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the basic rule for significant figures in a calculated answer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Significant figures",
                statement: "Match least precise input.",
              },
            ],
            steps: [
              {
                reasoning: "Answer to same s.f. as least precise input.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Don't add false precision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A calculated answer should be given to the same number of significant figures as the least precisely known value used in the calculation.",
            commonErrors: ["Keeping all digits from the calculator."],
          },
        },
        {
          id: "ciep-u11-measurement-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Repeated readings are very close together but all far from the true value. The measurements are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Precise but not accurate" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Both accurate and precise" },
              { id: "d", text: "Accurate but not precise" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Precision vs accuracy",
                statement: "Repeatability ≠ trueness.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{precise, inaccurate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Precise but not accurate",
            commonErrors: ["Suggests systematic error present."],
          },
        },
        {
          id: "ciep-u11-measurement-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mean of the readings 3.1, 3.2, 3.1 and 3.3 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 3.175, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "12.7 ÷ 4.",
                working: "\\frac{12.7}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 3.175 cm (3.2 cm to 2 s.f.).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.175 cm (≈ 3.2 cm to 2 s.f.)",
            commonErrors: ["Rounding incorrectly."],
          },
        },
        {
          id: "ciep-u11-measurement-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between accuracy and precision, giving an example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accuracy/precision",
                statement:
                  "Accuracy = closeness to true value; precision = closeness of repeats.",
              },
            ],
            steps: [
              { reasoning: "Accuracy defined.", marks: 1, markCode: "M" },
              { reasoning: "Precision defined.", marks: 1, markCode: "M" },
              { reasoning: "Example of accurate.", marks: 1, markCode: "M" },
              {
                reasoning: "Example of precise but maybe inaccurate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Accuracy means readings are close to the true value (e.g. calibrated balance giving correct mass); precision means repeated readings are close together (e.g. five readings all within 0.1 cm) — precise readings can still be inaccurate if a systematic error exists.",
            commonErrors: ["Using the terms interchangeably."],
          },
        },
        {
          id: "ciep-u11-measurement-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many significant figures are in the number 0.0502?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2" },
              { id: "b", text: "5" },
              { id: "c", text: "3" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Significant figures",
                statement: "Leading zeros don't count; 5,0,2 count.",
              },
            ],
            steps: [
              {
                reasoning: "Count 5, 0, 2.",
                working: "5,0,2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 3",
            commonErrors: ["Counting leading zeros."],
          },
        },
        {
          id: "ciep-u11-measurement-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A thermometer has divisions of 0.5 °C. What is the uncertainty in a temperature reading?",
          response: {
            type: "numeric",
            parts: [{ label: "Uncertainty", answer: 0.25, unit: "°C" }],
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
                reasoning: "Half of 0.5 °C.",
                working: "\\pm 0.25\\ \\text{°C}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "±0.25 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.25 °C",
            commonErrors: ["Giving ±0.5 °C."],
          },
        },
        {
          id: "ciep-u11-measurement-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which instrument gives the most precise measurement of a small length?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Micrometer screw gauge" },
              { id: "b", text: "Thermometer" },
              { id: "c", text: "Metre rule" },
              { id: "d", text: "Measuring tape" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Instruments",
                statement: "Micrometer: smallest division.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{micrometer}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Micrometer screw gauge",
            commonErrors: [
              "Vernier calipers also good but micrometer has finer resolution.",
            ],
          },
        },
        {
          id: "ciep-u11-measurement-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Five time readings are 10.2, 10.4, 10.3, 10.5 and 10.3 s. Calculate the mean and the uncertainty (half the range). Give both answers.",
          response: {
            type: "numeric",
            parts: [
              { label: "Mean", answer: 10.34, unit: "s" },
              { label: "Uncertainty", answer: 0.15, unit: "s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and uncertainty",
                statement: "Mean = Σx/n; uncertainty = half range.",
              },
            ],
            steps: [
              {
                reasoning: "Mean = 51.7/5 = 10.34 s.",
                working: "\\frac{51.7}{5} = 10.34",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = 10.5 − 10.2 = 0.3 s; half = 0.15 s.",
                working: "\\frac{10.5 - 10.2}{2} = 0.15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Report 10.34 ± 0.15 s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10.34 ± 0.15 s",
            commonErrors: ["Using full range not half."],
          },
        },
        {
          id: "ciep-u11-measurement-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A zero error is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The reading shown when the input is zero" },
              { id: "b", text: "The mean of repeats" },
              { id: "c", text: "An outlier" },
              { id: "d", text: "The smallest division" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Zero error",
                statement: "Reading at zero input.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zero input reading}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The reading shown when the input is zero",
            commonErrors: ["Confusing with uncertainty."],
          },
        },
        {
          id: "ciep-u11-measurement-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe measurement quality, uncertainty and significant figures.",
          parts: [
            {
              label: "a",
              prompt: "Distinguish accuracy from precision.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe two ways to estimate uncertainty.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why significant figures matter in reporting results.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Measurement",
                statement: "Accuracy/precision; uncertainty methods; s.f.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Accuracy = true value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Precision = repeatability.",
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
                reasoning: "Half range for repeats.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Avoid false precision.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Match least precise input.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) accuracy vs precision (b) half division/half range (c) s.f. = justified precision",
            commonErrors: ["In (c) not linking to input precision."],
          },
        },
      ],
    },
    {
      id: "ciep-u11-practical-skills",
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
                  subtitle: "identify variables, controls, repeats",
                },
                {
                  title: "Measure",
                  subtitle: "record values with units carefully",
                },
                { title: "Process", subtitle: "means, uncertainties, graphs" },
                {
                  title: "Evaluate",
                  subtitle: "errors, anomalies, improvements",
                },
              ],
              {
                layout: "cycle",
                caption: "The investigation cycle every practical follows.",
              },
            ),
            body: "- Plan experiment: variables, controls, repeats\n- Measure carefully, record units\n- Process data: means, uncertainties\n- Evaluate: errors, improvements",
          },
          {
            heading: "Graphing",
            figure: bestFitFig,
            body: "- Choose appropriate scale\n- Label axes with units\n- Plot points accurately\n- Line of best fit (not connect dots)\n- Gradient = physical quantity",
          },
          {
            heading: "Data analysis",
            figure: processFigure(
              [
                {
                  title: "Identify pattern",
                  subtitle: "what trend do the points show?",
                },
                {
                  title: "Gradient / area",
                  subtitle: "calculate the physical quantity",
                },
                {
                  title: "Compare with theory",
                  subtitle: "does it match the expected relationship?",
                },
                {
                  title: "Consider anomalies",
                  subtitle: "check outliers before excluding them",
                },
              ],
              {
                layout: "row",
                caption: "Turning plotted points into a physics conclusion.",
              },
            ),
            body: "- Identify pattern/trend\n- Calculate gradient/area\n- Compare with theory\n- Consider anomalies",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why repeat measurements in experiments?",
          figure: processFigure(
            [
              {
                title: "Repeat readings",
                subtitle: "same method, several trials",
              },
              { title: "Check precision", subtitle: "do the readings agree?" },
              {
                title: "Find anomalies",
                subtitle: "flag and re-check outliers",
              },
              {
                title: "Mean ± uncertainty",
                subtitle: "report the result properly",
              },
            ],
            {
              layout: "row",
              caption: "Repeats turn raw readings into a reliable result.",
            },
          ),
          solution:
            "To check precision, identify anomalies, and calculate mean/uncertainty.",
        },
      },
      questions: [
        {
          id: "ciep-u11-practical-skills-q1",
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
          id: "ciep-u11-practical-skills-q2",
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
          id: "ciep-u11-practical-skills-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to draw a line of best fit.",
          figure: bestFitFig,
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
          id: "ciep-u11-practical-skills-q4",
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
          id: "ciep-u11-practical-skills-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A line of best fit on a graph should...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pass through the origin always" },
              { id: "b", text: "Join every plotted point" },
              { id: "c", text: "Be curved" },
              {
                id: "d",
                text: "Show the overall trend, balancing points above and below",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Line of best fit",
                statement: "Balance points, ignore anomalies.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{trend}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Show the overall trend, balancing points above and below",
            commonErrors: ["Joining dots is wrong."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mean of the data values 4, 6, 8 and 10.",
          response: { type: "numeric", parts: [{ label: "Mean", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "28 ÷ 4.",
                working: "\\frac{28}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 7.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
            commonErrors: ["Summing incorrectly."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define the dependent variable in an experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dependent variable",
                statement: "The variable measured/observed.",
              },
            ],
            steps: [
              {
                reasoning: "It is the outcome measured.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Depends on the independent variable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The dependent variable is the quantity that is measured or observed as the result of the experiment; it depends on the independent variable.",
            commonErrors: ["Confusing with independent variable."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance–time graph, the gradient represents...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Speed" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Graphs",
                statement: "Gradient = physical quantity.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{speed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Speed",
            commonErrors: ["Gradient of d–t = speed, not acceleration."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Five measurements are 2.0, 2.2, 1.9, 2.1 and 2.0 cm. Calculate the mean.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 2.04, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "10.2 ÷ 5.",
                working: "\\frac{10.2}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.04 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2.04 cm",
            commonErrors: ["Arithmetic slip in sum."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to ensure that an experiment is a fair test.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement: "Only independent variable changed.",
              },
            ],
            steps: [
              {
                reasoning: "Change only the independent variable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Keep all other variables constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use same method/apparatus each trial.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Repeat and average.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A fair test changes only the independent variable while keeping all other variables constant, using the same method and apparatus, with repeat measurements averaged.",
            commonErrors: ["Not identifying control variables."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A plotted point lies far from the line of best fit. The correct action is to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Check and possibly repeat the measurement" },
              { id: "b", text: "Ignore it completely" },
              { id: "c", text: "Force the line through it" },
              { id: "d", text: "Delete the axis" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Anomalies",
                statement: "Check anomalies before discarding.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{check/repeat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Check and possibly repeat the measurement",
            commonErrors: ["Silently deleting data."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mean of 0.2, 0.4, 0.3 and 0.3 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 0.3, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean",
                statement: "$\\bar{x} = \\frac{\\sum x}{n}$",
              },
            ],
            steps: [
              {
                reasoning: "1.2 ÷ 4.",
                working: "\\frac{1.2}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.3 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.3 cm",
            commonErrors: ["Sum error."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Error bars on a graph show...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The gradient" },
              { id: "b", text: "The range of possible values / uncertainty" },
              { id: "c", text: "The units" },
              { id: "d", text: "The mean only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Error bars",
                statement: "Show uncertainty range.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{uncertainty}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The range of possible values / uncertainty",
            commonErrors: ["Confusing with line of best fit."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Mass readings are 50.1, 50.3 and 49.9 g. Calculate the mean and the uncertainty (half the range). Give both answers.",
          figure: acctTable(
            ["Reading", "1", "2", "3"],
            [["Mass / g", "50.1", "50.3", "49.9"]],
            {
              title: "Balance readings",
              caption: "Three repeat mass measurements.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Mean", answer: 50.1, unit: "g" },
              { label: "Uncertainty", answer: 0.2, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and uncertainty",
                statement: "Mean = Σx/n; uncertainty = half range.",
              },
            ],
            steps: [
              {
                reasoning: "Mean = 150.3/3 = 50.1 g.",
                working: "\\frac{150.3}{3} = 50.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = 50.3 − 49.9 = 0.4; half = 0.2 g.",
                working: "\\frac{50.3 - 49.9}{2} = 0.2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Report 50.1 ± 0.2 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50.1 ± 0.2 g",
            commonErrors: ["Using full range as uncertainty."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A good evaluation of an experiment should include...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "More graphs" },
              { id: "b", text: "Errors identified and improvements suggested" },
              { id: "c", text: "Only the result" },
              { id: "d", text: "A longer conclusion" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Evaluation",
                statement: "Errors + improvements.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{errors/improvements}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Errors identified and improvements suggested",
            commonErrors: ["Evaluation isn't just restating results."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the practical skills needed in a physics experiment.",
          parts: [
            { label: "a", prompt: "Describe planning a fair test.", marks: 3 },
            {
              label: "b",
              prompt: "Describe how to present data on a graph.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe how to evaluate the results.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical skills",
                statement: "Plan → present → evaluate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Identify variables; controls; repeats.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fair test conditions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Axes labelled with units; sensible scale.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Best-fit line, not dots joined.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Identify errors/anomalies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Suggest realistic improvements.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) plan fair test (b) labelled axes, best fit (c) errors+improvements",
            commonErrors: ["In (b) joining dots or missing units."],
          },
        },
        {
          id: "ciep-u11-practical-skills-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows distance travelled against time for a moving object; points A and B are marked. (a) State what the gradient of a distance–time graph represents. (b) Use points A and B to calculate the object's speed. (c) Explain why a line of best fit is drawn instead of joining the dots.",
          figure: graphFigure({
            x: [0, 9],
            y: [0, 18],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 4],
                  [4, 8],
                  [6, 13],
                  [8, 16],
                ],
                color: "#2563eb",
                label: "distance–time data",
              },
            ],
            points: [
              { at: [2, 4], label: "A (2 s, 4 m)" },
              { at: [8, 16], label: "B (8 s, 16 m)" },
            ],
            caption: "Distance–time graph: gradient = speed.",
          }),
          parts: [
            { label: "a", prompt: "What the gradient represents.", marks: 1 },
            {
              label: "b",
              prompt: "Calculate the speed from A and B.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Why a best-fit line, not joined dots.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Distance–time graphs",
                statement: "Gradient = speed = Δd/Δt.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gradient represents the speed (velocity) of the object.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "speed = Δd/Δt = (16 − 4)/(8 − 2).",
                working: "\\frac{16 - 4}{8 - 2} = \\frac{12}{6} = 2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Joining dots implies every point is exact; a best-fit line shows the overall trend and ignores scatter/anomalies.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) speed (b) 2 m/s (c) best-fit shows the trend and ignores scatter",
            commonErrors: [
              "Using distance ÷ time with mismatched points, or joining the dots.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u11-uncertainty-notes",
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

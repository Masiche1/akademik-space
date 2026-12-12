import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson61: Lesson = {
  id: "edialbio-u6-lesson-6-1",
  code: "6-1",
  title: "Designing and Controlling Investigations",
  goal: "I CAN identify variables, controls, reliability and validity in a practical investigation.",
  standards: ["WBI16 Practical Skills in Biology II"],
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
      term: "Biology core practical",
      definition:
        "A specified practical technique required by the Pearson Edexcel Biology specification.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u6-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "In this investigation", "Why it matters"],
              [
                ["Independent", "Concentration of sucrose solution", "Deliberately changed to test osmosis"],
                ["Dependent", "Percentage change in mass of tubing", "Measured result of water movement"],
                ["Control 1", "Volume of sucrose solution", "Same water potential gradient"],
                ["Control 2", "Time left in solution / temperature", "Rate of osmosis depends on both"],
              ],
              { title: "Variables in an osmosis investigation", caption: "Fair-test variable identification" },
            ),
            body: "Investigations of osmosis in dialysis tubing and enzyme-rate investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Question", "Are results consistent?"],
                  ["Improved by", "Repeats, averaging, calibration"],
                  ["Error type", "Random error reduced"],
                ],
              },
              {
                title: "Validity",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Question", "Does it measure what it claims?"],
                  ["Improved by", "Correct method, wavelength filter, controls"],
                  ["Error type", "Systematic error avoided"],
                ],
              },
              { caption: "Reliability vs validity" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in osmosis in dialysis tubing and enzyme-rate investigations. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                { title: "Identify", subtitle: "result far from pattern", icon: "x-circle" },
                { title: "Investigate", subtitle: "check apparatus & technique", icon: "microscope" },
                { title: "Decide", subtitle: "exclude only if justified", icon: "check-circle" },
                { title: "Improve", subtitle: "more repeats / refined method", icon: "repeat" },
              ],
              { layout: "row", caption: "Handling anomalous results" },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "osmosis in dialysis tubing and enzyme-rate investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in osmosis in dialysis tubing and enzyme-rate investigations reliable.",
          figure: acctTable(
            ["Step", "Action", "Effect on reliability"],
            [
              ["1", "Repeat measurement 3+ times", "Random error averaged out"],
              ["2", "Calculate mean and uncertainty", "Precision quantified"],
              ["3", "Check calibration of balance", "Removes systematic error"],
            ],
            { title: "Making a measurement reliable", caption: "Reliability checklist" },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u6-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of osmosis in dialysis tubing and enzyme-rate investigations, which variable is the dependent variable?",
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
                text: "The instrument used",
              },
              {
                id: "d",
                text: "A variable kept constant",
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
          id: "edialbio-u6-l1c1-q2",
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
          id: "edialbio-u6-l1c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why control variables are needed in a osmosis in dialysis tubing and enzyme-rate investigations investigation and give two examples of controls.",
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
                  "Example control 1 appropriate to osmosis in dialysis tubing and enzyme-rate investigations.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Example control 2 appropriate to osmosis in dialysis tubing and enzyme-rate investigations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Controls make the test fair; two valid controls",
            commonErrors: ["Listing variables without explaining why."],
          },
        },
        {
          id: "edialbio-u6-l1c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student investigates osmosis in dialysis tubing and enzyme-rate investigations. (a) Identify the independent, dependent and two control variables. (b) Explain why repeating the measurement improves reliability. (c) Suggest one improvement to the method and justify it.",
          figure: acctTable(
            ["Variable", "Candidate answers"],
            [
              ["Independent", "Sucrose concentration / pH / temperature"],
              ["Dependent", "% change in mass / rate of reaction"],
              ["Controls", "Volume, time, temperature, apparatus"],
            ],
            { title: "Variables to identify in the investigation", caption: "Practical skills data" },
          ),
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
                  "Variables linked to osmosis in dialysis tubing and enzyme-rate investigations.",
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
      id: "edialbio-u6-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable type", "In this investigation", "Example control"],
              [
                ["Independent", "pH of enzyme solution", "Changed between trials"],
                ["Dependent", "Rate of reaction (cm$^3$ gas / min)", "Measured each trial"],
                ["Control 1", "Substrate concentration", "Held constant"],
                ["Control 2", "Enzyme volume and temperature", "Held constant"],
              ],
              { title: "Variables in an enzyme-rate investigation", caption: "Fair-test variable identification" },
            ),
            body: "Investigations of osmosis in dialysis tubing and enzyme-rate investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Systematic error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "All results shifted same way"],
                  ["Cause", "Zero error, calibration fault"],
                  ["Fix", "Calibration, zeroing, corrected method"],
                  ["Affects", "Accuracy / validity"],
                ],
              },
              {
                title: "Random error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "Results scatter around mean"],
                  ["Cause", "Reaction time, reading inconsistencies"],
                  ["Fix", "Repeats, averaging"],
                  ["Affects", "Precision / reliability"],
                ],
              },
              { caption: "Systematic vs random error" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in osmosis in dialysis tubing and enzyme-rate investigations. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: graphFigure({
              x: [0, 4],
              y: [0, 14],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 8.1], [1, 8.4], [2, 8.0], [3, 12.9],
                  ],
                  color: "#dc2626",
                  label: "repeat readings",
                },
              ],
              points: [
                { at: [3, 12.9], label: "anomalous result" },
              ],
              caption: "One anomalous reading stands out from the cluster",
            }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "osmosis in dialysis tubing and enzyme-rate investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in osmosis in dialysis tubing and enzyme-rate investigations reliable.",
          figure: processFigure(
            [
              { title: "Repeat", subtitle: "3+ trials", icon: "repeat" },
              { title: "Average", subtitle: "mean ± uncertainty", icon: "calculator" },
              { title: "Check", subtitle: "calibration & technique", icon: "microscope" },
            ],
            { layout: "row", caption: "Steps to a reliable measurement" },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u6-l1c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which action most improves the reliability of a osmosis in dialysis tubing and enzyme-rate investigations measurement?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Repeating and averaging readings",
              },
              {
                id: "b",
                text: "Using a bigger apparatus",
              },
              {
                id: "c",
                text: "Taking one reading carefully",
              },
              {
                id: "d",
                text: "Guessing the result",
              },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Repeats and averaging improve reliability.",
            commonErrors: ["Assuming one careful reading is enough."],
          },
        },
        {
          id: "edialbio-u6-l1c2-q2",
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
          id: "edialbio-u6-l1c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between random and systematic error in a osmosis in dialysis tubing and enzyme-rate investigations investigation, giving one example of each.",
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
          id: "edialbio-u6-l1c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Results for osmosis in dialysis tubing and enzyme-rate investigations are 8.1, 8.4, 8.0 and 12.9. (a) Identify the anomalous result and justify your choice. (b) Calculate the mean after removing it. (c) Explain how the anomaly affects reliability and validity.",
          figure: acctTable(
            ["Trial", "1", "2", "3", "4"],
            [
              ["Reading", "8.1", "8.4", "8.0", "12.9"],
            ],
            { title: "Repeat readings (units)", caption: "Raw data for evaluation" },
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
          id: "edialbio-u6-l1c2-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows four repeat measurements from an osmosis or enzyme-rate investigation, each with its uncertainty. (a) Calculate the mean of all four readings to 3 significant figures. (b) Identify the reading with the smallest percentage uncertainty and justify your choice with a calculation.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4"],
            [
              ["Value", "9.8", "10.1", "9.9", "10.4"],
              ["Uncertainty", "0.2", "0.1", "0.3", "0.4"],
            ],
            { title: "Measurements with uncertainties", caption: "Data for mean and percentage-uncertainty evaluation" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Uncertainty",
                statement: "Mean = sum / count; percentage uncertainty compares uncertainty with value.",
              },
            ],
            steps: [
              {
                reasoning: "Add the four readings and divide by four.",
                working: "\\frac{9.8+10.1+9.9+10.4}{4}=10.05",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate percentage uncertainty for each reading.",
                working: "\\frac{0.2}{9.8}\\times100\\approx2.0\\%;\\ \\frac{0.1}{10.1}\\times100\\approx1.0\\%;\\ \\frac{0.3}{9.9}\\times100\\approx3.0\\%;\\ \\frac{0.4}{10.4}\\times100\\approx3.8\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reading 2 has the smallest percentage uncertainty.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "A smaller uncertainty relative to the measured value indicates greater precision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean = 10.1 (3 s.f.); reading 2 is most precise ($\\approx 1.0\\%$ uncertainty)",
            commonErrors: ["Comparing absolute uncertainties instead of percentage uncertainties."],
          },
        },
      ],
    },
  ],
};

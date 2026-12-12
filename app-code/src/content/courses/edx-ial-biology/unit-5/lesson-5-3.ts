import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson53: Lesson = {
  id: "edialbio-u5-lesson-5-3",
  code: "5-3",
  title: "Processing Data and Evaluating Results",
  goal: "I CAN process data, identify trends and evaluate the reliability of a practical result.",
  standards: ["WBI13 Practical Skills in Biology I"],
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
      id: "edialbio-u5-l3c1-processing",
      title: "Processing and presenting data",
      skill: "Plot, describe and interpret practical data.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable", "In a rates/data investigation", "Example"],
              [
                ["Independent", "Substrate concentration or quadrat position", "Changed between trials"],
                ["Dependent", "Gas volume per minute or organisms m$^{-2}$", "Measured result"],
                ["Control 1", "Temperature and pH", "Affects enzyme rate"],
                ["Control 2", "Sample size / time / quadrat area", "Makes samples comparable"],
              ],
              { title: "Variables for processing practical data", caption: "Fair-test variable identification" },
            ),
            body: "Investigations of rates of reaction and population density data must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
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
                  ["Improved by", "Correct method, controls, suitable graph"],
                  ["Error type", "Systematic error avoided"],
                ],
              },
              { caption: "Reliability vs validity in data handling" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in rates of reaction and population density data. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                { title: "Flag", subtitle: "point breaks the trend", icon: "x-circle" },
                { title: "Check", subtitle: "raw data and calculation", icon: "microscope" },
                { title: "Verify", subtitle: "repeat or justify exclusion", icon: "repeat" },
                { title: "Report", subtitle: "trend with uncertainty", icon: "check-circle" },
              ],
              { layout: "row", caption: "Handling anomalous data points" },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "rates of reaction and population density data: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in rates of reaction and population density data reliable.",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 20],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0], [1, 4], [2, 8], [4, 13], [8, 18],
                ],
                color: "#2563eb",
                label: "rate versus substrate concentration",
              },
            ],
            points: [
              { at: [4, 13], label: "plateau begins" },
            ],
            caption: "Rate data showing a saturating trend",
          }),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u5-l3c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which graph is most appropriate for showing how rates of reaction and population density data changes with time?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A pie chart",
              },
              {
                id: "b",
                text: "A pictogram",
              },
              {
                id: "c",
                text: "A bar chart of categories",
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
          id: "edialbio-u5-l3c1-q2",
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
          id: "edialbio-u5-l3c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to process and present data from rates of reaction and population density data, including axes, units and how to identify a trend.",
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
          id: "edialbio-u5-l3c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "The table shows gas-volume data for an enzyme-rate investigation. (a) State how the data should be plotted. (b) Describe the trend shown. (c) Explain how the data support a conclusion about rates of reaction.",
          figure: acctTable(
            ["Substrate concentration (mol dm$^{-3}$)", "Gas volume after 5 min (cm$^3$)", "Rate (cm$^3$ min$^{-1}$)"],
            [
              ["0.2", "4.0", "0.80"],
              ["0.4", "7.5", "1.50"],
              ["0.8", "12.0", "2.40"],
              ["1.6", "16.0", "3.20"],
            ],
            { title: "Enzyme-rate data", caption: "Data for graphing and trend analysis" },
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
                  "Trend linked to rates of reaction and population density data.",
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
      id: "edialbio-u5-l3c2-evaluation",
      title: "Evaluation and uncertainty",
      skill: "Assess uncertainty, limitations and improvements.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable", "In population-density sampling", "Example"],
              [
                ["Independent", "Quadrat size or number of quadrats", "Changed sampling effort"],
                ["Dependent", "Organisms counted per m$^2$", "Measured population density"],
                ["Control 1", "Quadrat placement", "Random positions reduce bias"],
                ["Control 2", "Time of day / weather", "Affects organism activity"],
              ],
              { title: "Variables in population sampling", caption: "Fair-test sampling design" },
            ),
            body: "Investigations of biological measurement uncertainty and sampling must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Systematic error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "All estimates shifted same way"],
                  ["Cause", "Biased quadrat placement / calibration fault"],
                  ["Fix", "Random sampling, calibration, corrected method"],
                  ["Affects", "Accuracy / validity"],
                ],
              },
              {
                title: "Random error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Pattern", "Estimates scatter around mean"],
                  ["Cause", "Counting inconsistency / patchiness"],
                  ["Fix", "More quadrats, repeats, averaging"],
                  ["Affects", "Precision / reliability"],
                ],
              },
              { caption: "Systematic vs random error in sampling" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in biological measurement uncertainty and sampling. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: graphFigure({
              x: [0, 5],
              y: [0, 120],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 82], [1, 86], [2, 84], [3, 118], [4, 85],
                  ],
                  color: "#dc2626",
                  label: "quadrat estimates",
                },
              ],
              points: [
                { at: [3, 118], label: "anomalous estimate" },
              ],
              caption: "One estimate breaks the sampling pattern",
            }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "biological measurement uncertainty and sampling: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in biological measurement uncertainty and sampling reliable.",
          figure: processFigure(
            [
              { title: "Sample", subtitle: "random quadrats", icon: "map" },
              { title: "Calculate", subtitle: "mean ± uncertainty", icon: "calculator" },
              { title: "Compare", subtitle: "percentage uncertainty", icon: "ruler" },
              { title: "Evaluate", subtitle: "validity and improvements", icon: "check-circle" },
            ],
            { layout: "row", caption: "Evaluating a population-density estimate" },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u5-l3c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the best definition of validity in biological measurement uncertainty and sampling?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Taking many readings",
              },
              {
                id: "b",
                text: "Measuring what the investigation claims to measure",
              },
              {
                id: "c",
                text: "Consistency of repeats",
              },
              {
                id: "d",
                text: "Using the most expensive apparatus",
              },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Validity means measuring what is claimed.",
            commonErrors: ["Confusing validity with reliability."],
          },
        },
        {
          id: "edialbio-u5-l3c2-q2",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Two students estimate the same population density as 72 and 80 organisms m$^{-2}$. Calculate the percentage difference.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 10.5,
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
                statement: "percentage difference = |a-b| / mean × 100%",
              },
            ],
            steps: [
              {
                reasoning: "Difference $=|72-80|=8$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean $=(72+80)/2=76$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\%\\text{diff}=(8/76)\\times100=10.5$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$=10.5$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage difference = 10.5%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10.5%",
            commonErrors: ["Dividing by one value instead of the mean."],
          },
        },
        {
          id: "edialbio-u5-l3c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Evaluate the method used for biological measurement uncertainty and sampling, identifying one strength and one limitation.",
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
          id: "edialbio-u5-l3c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student concludes that biological measurement uncertainty and sampling gives a reliable result. (a) State two reasons supporting reliability. (b) Identify one limitation of the method. (c) Suggest how the investigation could be improved and justify the improvement.",
          figure: acctTable(
            ["Quadrat", "1", "2", "3", "4", "5"],
            [
              ["Organisms m$^{-2}$", "78", "82", "80", "84", "79"],
              ["Counting uncertainty", "±3", "±3", "±3", "±3", "±3"],
            ],
            { title: "Population-density estimates", caption: "Sampling data for reliability evaluation" },
          ),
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
                  "Link to biological measurement uncertainty and sampling.",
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
          id: "edialbio-u5-l3c2-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows five quadrat estimates of population density, each with a counting uncertainty. (a) Calculate the mean density to 1 decimal place. (b) Identify the quadrat with the smallest percentage uncertainty and justify your choice with a calculation.",
          figure: acctTable(
            ["Quadrat", "1", "2", "3", "4", "5"],
            [
              ["Organisms m$^{-2}$", "76", "81", "79", "84", "78"],
              ["Uncertainty (organisms m$^{-2}$)", "±2", "±4", "±3", "±2", "±5"],
            ],
            { title: "Population-density estimates", caption: "Data for mean and percentage-uncertainty evaluation" },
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
                reasoning: "Add the five density estimates and divide by five.",
                working: "\\frac{76+81+79+84+78}{5}=79.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate percentage uncertainty for each quadrat.",
                working: "\\frac{2}{76}\\times100\\approx2.6\\%;\\ \\frac{4}{81}\\times100\\approx4.9\\%;\\ \\frac{3}{79}\\times100\\approx3.8\\%;\\ \\frac{2}{84}\\times100\\approx2.4\\%;\\ \\frac{5}{78}\\times100\\approx6.4\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Quadrat 4 has the smallest percentage uncertainty.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "A smaller uncertainty relative to the measured value indicates greater precision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean = 79.6 organisms m$^{-2}$; quadrat 4 is most precise ($\\approx 2.4\\%$ uncertainty)",
            commonErrors: ["Comparing absolute uncertainties instead of percentage uncertainties."],
          },
        },
      ],
    },
  ],
};

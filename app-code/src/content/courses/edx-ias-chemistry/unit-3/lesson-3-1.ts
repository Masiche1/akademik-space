import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  xyFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "ediaschem-u3-lesson-3-1",
  code: "3-1",
  title: "Designing and Controlling Investigations",
  goal: "I CAN identify variables, controls, reliability and validity in a practical investigation.",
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
      id: "ediaschem-u3-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: processFigure(
              [
                { title: "Independent", subtitle: "deliberately changed", icon: "flask" },
                { title: "Dependent", subtitle: "measured result", icon: "thermometer" },
                { title: "Controls", subtitle: "kept constant", icon: "ruler" },
              ],
              {
                caption: "A fair test changes only the independent variable and measures the dependent variable.",
              },
            ),
            body: "Investigations of titration, calorimetry and rates-of-reaction investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Reliability",
                columns: ["Question", "Check"],
                rows: [
                  ["Are repeats consistent?", "Small spread / concordant titres"],
                  ["Is the method precise?", "Repeat and average readings"],
                ],
              },
              {
                title: "Validity",
                columns: ["Question", "Check"],
                rows: [
                  ["Does it measure the intended quantity?", "Correct apparatus and wavelength/filter"],
                  ["Is the method suitable?", "Controls match the investigation"],
                ],
              },
              { caption: "Reliability concerns consistency; validity concerns measuring the right quantity." },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in titration, calorimetry and rates-of-reaction investigations. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: acctTable(
              ["Run", "Titre / cm³", "Comment"],
              [
                ["1", "24.80", "normal"],
                ["2", "24.85", "normal"],
                ["3", "24.82", "normal"],
                ["4", "31.20", "anomalous — check technique"],
              ],
              {
                title: "Repeat measurements",
                strongRows: [3],
                caption: "The fourth value does not fit the cluster and should be investigated, not deleted automatically.",
              },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "titration, calorimetry and rates-of-reaction investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in titration, calorimetry and rates-of-reaction investigations reliable.",
          figure: acctTable(
            ["Variable type", "Example", "Role"],
            [
              ["Independent", "volume of titrant", "deliberately changed"],
              ["Dependent", "final burette reading", "measured result"],
              ["Control", "temperature", "kept constant"],
            ],
            { title: "Planning a reliable measurement", caption: "Identify variables before taking readings." },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of titration, calorimetry and rates-of-reaction investigations, which variable is the dependent variable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The variable measured as the result",
              },
              {
                id: "b",
                text: "The instrument used",
              },
              {
                id: "c",
                text: "A variable kept constant",
              },
              {
                id: "d",
                text: "The variable deliberately changed",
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
          id: "ediaschem-u3-l1c1-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Three repeat readings of a length are 12.4 cm, 12.5 cm and 12.3 cm. Calculate the mean to 3 significant figures.",
          figure: acctTable(
            ["Reading", "Length / cm"],
            [
              ["1", "12.4"],
              ["2", "12.5"],
              ["3", "12.3"],
              ["Mean", "?"],
            ],
            { title: "Repeat length measurements", caption: "Use all three concordant readings." },
          ),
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
          id: "ediaschem-u3-l1c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why control variables are needed in a titration, calorimetry and rates-of-reaction investigations investigation and give two examples of controls.",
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
                  "Example control 1 appropriate to titration, calorimetry and rates-of-reaction investigations.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Example control 2 appropriate to titration, calorimetry and rates-of-reaction investigations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Controls make the test fair; two valid controls",
            commonErrors: ["Listing variables without explaining why."],
          },
        },
        {
          id: "ediaschem-u3-l1c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student investigates titration, calorimetry and rates-of-reaction investigations. (a) Identify the independent, dependent and two control variables. (b) Explain why repeating the measurement improves reliability. (c) Suggest one improvement to the method and justify it.",
          figure: processFigure(
            [
              { title: "Change", subtitle: "independent variable", icon: "flask" },
              { title: "Measure", subtitle: "dependent variable", icon: "thermometer" },
              { title: "Control", subtitle: "temperature and volume", icon: "ruler" },
              { title: "Repeat", subtitle: "improve reliability", icon: "repeat" },
            ],
            { caption: "The investigation should change one variable, measure the result and keep controls constant." },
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
                  "Variables linked to titration, calorimetry and rates-of-reaction investigations.",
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
      id: "ediaschem-u3-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: processFigure(
              [
                { title: "Plan", subtitle: "identify variables", icon: "book-open" },
                { title: "Control", subtitle: "keep conditions constant", icon: "thermometer" },
                { title: "Measure", subtitle: "record dependent variable", icon: "ruler" },
                { title: "Evaluate", subtitle: "repeat and check uncertainty", icon: "check-circle" },
              ],
              { layout: "cycle", loop: true, caption: "Reliable investigations are planned as a controlled cycle." },
            ),
            body: "Investigations of titration, calorimetry and rates-of-reaction investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Random error",
                columns: ["Feature", "Example"],
                rows: [
                  ["Effect", "scatter around the mean"],
                  ["Cause", "reaction time / reading judgement"],
                  ["Treatment", "repeat and average"],
                ],
              },
              {
                title: "Systematic error",
                columns: ["Feature", "Example"],
                rows: [
                  ["Effect", "all results shifted the same way"],
                  ["Cause", "zero error / wrong calibration"],
                  ["Treatment", "calibrate or correct the method"],
                ],
              },
              { caption: "Random errors are reduced by repeats; systematic errors require a method correction." },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in titration, calorimetry and rates-of-reaction investigations. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: xyFigure({
              view: { x: [0, 5], y: [7.5, 13.5] },
              grid: true,
              elements: [
                { t: "point", at: [1, 8.1], label: "8.1" },
                { t: "point", at: [2, 8.4], label: "8.4" },
                { t: "point", at: [3, 8.0], label: "8.0" },
                { t: "point", at: [4, 12.9], label: "12.9" },
                { t: "label", at: [2.5, 7.8], text: "reading number" },
                { t: "label", at: [0.2, 10.8], text: "result" },
              ],
              caption: "The isolated point is anomalous; investigate before deciding whether to exclude it.",
            }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "titration, calorimetry and rates-of-reaction investigations: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in titration, calorimetry and rates-of-reaction investigations reliable.",
          figure: acctTable(
            ["Check", "Action", "Effect"],
            [
              ["Repeatability", "take concordant readings", "reduces random error"],
              ["Calibration", "check zero and scale", "reduces systematic error"],
              ["Anomaly", "investigate outlier", "protects validity"],
            ],
            { title: "Reliability checks", caption: "Combine repeats, calibration and anomaly checks." },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l1c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which action most improves the reliability of a titration, calorimetry and rates-of-reaction investigations measurement?",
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
          id: "ediaschem-u3-l1c2-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A measurement is $4.00 \\pm 0.20$ cm. Calculate the percentage uncertainty.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Measurement", "$4.00$ cm"],
              ["Absolute uncertainty", "$\\pm0.20$ cm"],
              ["Percentage uncertainty", "?"],
            ],
            { title: "Uncertainty data", caption: "Percentage uncertainty = absolute uncertainty ÷ measurement × 100." },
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
          id: "ediaschem-u3-l1c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between random and systematic error in a titration, calorimetry and rates-of-reaction investigations investigation, giving one example of each.",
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
          id: "ediaschem-u3-l1c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Results for titration, calorimetry and rates-of-reaction investigations are 8.1, 8.4, 8.0 and 12.9. (a) Identify the anomalous result and justify your choice. (b) Calculate the mean after removing it. (c) Explain how the anomaly affects reliability and validity.",
          figure: acctTable(
            ["Reading", "Result"],
            [
              ["1", "8.1"],
              ["2", "8.4"],
              ["3", "8.0"],
              ["4", "12.9"],
            ],
            { title: "Repeat results", caption: "Three values cluster near 8.1; one value is far outside the cluster." },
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
          id: "ediaschem-u3-l1c2-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The scatter graph shows six repeat measurements of a titre. Study the figure, identify the anomalous result, calculate the mean of the remaining readings and state one action the student should take before excluding it.",
          figure: xyFigure({
            view: { x: [0, 7], y: [7.5, 13.5] },
            grid: true,
            elements: [
              { t: "point", at: [1, 8.0], label: "8.0" },
              { t: "point", at: [2, 8.2], label: "8.2" },
              { t: "point", at: [3, 8.1], label: "8.1" },
              { t: "point", at: [4, 8.3], label: "8.3" },
              { t: "point", at: [5, 8.1], label: "8.1" },
              { t: "point", at: [6, 12.8], label: "12.8" },
              { t: "label", at: [3.5, 7.8], text: "reading number" },
              { t: "label", at: [0.2, 10.8], text: "titre / cm³" },
            ],
            caption: "Five readings cluster near 8.1 cm³; one reading is far outside the cluster.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Data evaluation",
                statement: "Identify anomalies from the pattern before calculating a mean.",
              },
            ],
            steps: [
              {
                reasoning: "$12.8$ cm³ is anomalous because it is far outside the cluster $8.0$–$8.3$ cm³.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean of the five concordant readings.",
                working: "\\bar{x}=\\frac{8.0+8.2+8.1+8.3+8.1}{5}=8.14",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Check apparatus, technique or calculation before deciding whether the $12.8$ cm³ reading may be excluded.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Anomaly = 12.8 cm³; mean = 8.14 cm³; check before excluding",
            commonErrors: [
              "Including the anomalous reading in the mean.",
              "Deleting the anomaly without checking the method.",
            ],
          },
        },
      ],
    },
  ],
};

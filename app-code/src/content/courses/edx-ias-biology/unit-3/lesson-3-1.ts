import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "ediasbio-u3-lesson-3-1",
  code: "3-1",
  title: "Designing and Controlling Investigations",
  goal: "I CAN identify variables, controls, reliability and validity in a practical investigation.",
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
      id: "ediasbio-u3-l1c1-variables",
      title: "Variables and fair testing",
      skill: "Identify independent, dependent and control variables.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(["Variable", "Osmosis in dialysis tubing", "Enzyme-rate investigation"], [["Independent", "External sucrose concentration", "Temperature or substrate concentration"], ["Dependent", "Percentage mass change of tubing", "Rate of reaction"], ["Controls", "Volume of solution, tubing length, time", "pH, enzyme volume, substrate volume, temperature (if not IV)"]], { title: "Variables in the core practicals", caption: "Identify what is changed, what is measured and what is kept constant" }),
            body: "Investigations of osmosis in dialysis tubing and enzyme-rate investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(["Measure", "Improves reliability", "Improves validity"], [["Repeats and averaging", "Yes", "—"], ["Calibrating the balance", "Yes", "Yes"], ["Correct wavelength/filter", "—", "Yes"], ["Blanks and controls", "—", "Yes"], ["Identifying systematic error", "—", "Yes"]], { title: "Improving reliability and validity", caption: "Reliability = consistency; validity = measuring what you intend" }),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in osmosis in dialysis tubing and enzyme-rate investigations. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure([{ title: "Identify the anomaly", subtitle: "Result that does not fit the pattern", icon: "x-circle" }, { title: "Investigate cause", subtitle: "Check apparatus, technique, calculations", icon: "ruler" }, { title: "Decide", subtitle: "Exclude only if justified", icon: "check-circle" }, { title: "Report", subtitle: "State effect on mean", icon: "book-open" }], { caption: "Handling anomalous results" }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
          figure: acctTable(["Measurement", "Instrument", "Uncertainty"], [["Mass", "Top-pan balance", "± 0.01 g"], ["Length", "Ruler", "± 0.1 cm"], ["Volume", "Measuring cylinder", "± 0.5 cm³"], ["Temperature", "Thermometer", "± 0.5 °C"]], { title: "Estimating uncertainty", caption: "Uncertainty is half the smallest division, or stated precision" }),
          problem:
            "Describe how you would make a measurement in osmosis in dialysis tubing and enzyme-rate investigations reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediasbio-u3-l1c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an investigation of osmosis in dialysis tubing and enzyme-rate investigations, which variable is the dependent variable?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The instrument used",
              },
              {
                id: "b",
                text: "The variable measured as the result",
              },
              {
                id: "c",
                text: "The variable deliberately changed",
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
          id: "ediasbio-u3-l1c1-q2",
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
          id: "ediasbio-u3-l1c1-q3",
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
          id: "ediasbio-u3-l1c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student investigates osmosis in dialysis tubing and enzyme-rate investigations. (a) Identify the independent, dependent and two control variables. (b) Explain why repeating the measurement improves reliability. (c) Suggest one improvement to the method and justify it.",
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
      id: "ediasbio-u3-l1c2-reliability",
      title: "Reliability, validity and anomalies",
      skill: "Evaluate repeatability, validity and anomalous results.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(["Variable", "Enzyme-rate investigation", "Why it matters"], [["Independent", "Temperature / substrate concentration / pH", "The factor being tested"], ["Dependent", "Rate — e.g. volume of gas per minute or colour change", "What is measured"], ["Controls", "Enzyme and substrate volumes, pH buffer", "Only the IV should affect the rate"]], { title: "Variables in an enzyme-rate investigation", caption: "A fair test changes one variable at a time" }),
            body: "Investigations of osmosis in dialysis tubing and enzyme-rate investigations must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(["Trial", "Mass change (%)", "Note"], [["1", "+4.1", "Acceptable"], ["2", "+4.3", "Acceptable"], ["3", "+9.8", "Anomalous — investigate"], ["4", "+4.2", "Acceptable"], ["Mean (excl. anomaly)", "+4.2", "Report with uncertainty"]], { title: "Repeat osmosis results", caption: "Trial 3 does not fit the pattern — check before excluding" }),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in osmosis in dialysis tubing and enzyme-rate investigations. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: acctTable(["Error type", "Example", "Effect on results"], [["Systematic", "Balance not zeroed", "All readings shifted the same way"], ["Random", "Timing readings by hand", "Results scatter about the mean"], ["Gross", "Spillage or misreading meniscus", "Single anomalous value"]], { title: "Types of experimental error", caption: "Identify whether an error is systematic or random" }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
          figure: acctTable(["Reading", "Value (%)", "Check"], [["1", "8.1", ""], ["2", "8.3", ""], ["3", "2.4", "Anomalous — check"], ["4", "8.2", ""], ["Mean (excl.)", "8.2", "(8.1+8.3+8.2)/3"]], { title: "Mean and anomalous result", caption: "Exclude only after checking; state the effect on the mean" }),
          problem:
            "Describe how you would make a measurement in osmosis in dialysis tubing and enzyme-rate investigations reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediasbio-u3-l1c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which action most improves the reliability of a osmosis in dialysis tubing and enzyme-rate investigations measurement?",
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
                text: "Taking one reading carefully",
              },
              {
                id: "d",
                text: "Guessing the result",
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
          id: "ediasbio-u3-l1c2-q2",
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
          id: "ediasbio-u3-l1c2-q3",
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
          id: "ediasbio-u3-l1c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Results for osmosis in dialysis tubing and enzyme-rate investigations are 8.1, 8.4, 8.0 and 12.9. (a) Identify the anomalous result and justify your choice. (b) Calculate the mean after removing it. (c) Explain how the anomaly affects reliability and validity.",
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
          figure: acctTable(["Trial", "Osmosis rate (arbitrary units)"], [["1", "8.1"], ["2", "8.4"], ["3", "8.0"], ["4", "12.9"]], { title: "Raw repeat data", caption: "Result 4 is the anomalous result" }),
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
          id: "ediasbio-u3-l1c2-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the final mass of a dialysis-tubing bag initially containing 1.0 mol dm⁻³ sucrose, placed in different external sucrose concentrations. Calculate the percentage mass change of the bag in 0.4 mol dm⁻³ sucrose.",
          figure: acctTable(["External sucrose / mol dm⁻³", "Final mass of bag / g"], [["0.0", "5.70"], ["0.4", "5.25"], ["1.0", "5.00"], ["1.5", "4.70"]], { title: "Osmosis in dialysis tubing", caption: "Initial mass of the bag = 5.00 g; internal sucrose = 1.0 mol dm⁻³" }),
          response: { type: "numeric", parts: [{ label: "Answer", answer: 5.0, tolerance: 0.1, unit: "%" }] },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Percentage change",
                statement: "% change = (final − initial) / initial × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Mass gain = $5.25 - 5.00 = 0.25$ g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage change = $0.25 / 5.00 \times 100 = 5.0$%.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer = +5.0% (mass increased — water entered the bag).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "+5.0%",
            commonErrors: ["Using final mass instead of initial mass as denominator."],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson62: Lesson = {
  id: "edialbio-u6-lesson-6-2",
  code: "6-2",
  title: "Apparatus, Measurement and Techniques",
  goal: "I CAN select apparatus, estimate uncertainty and describe core practical techniques.",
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
      id: "edialbio-u6-l2c1-apparatus",
      title: "Apparatus and measurement",
      skill: "Choose instruments and estimate uncertainty.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Apparatus", "Measures", "Typical uncertainty"],
              [
                ["Micrometer / eyepiece graticule", "Cell dimensions in microscopy", "±0.01 mm"],
                ["Colorimeter", "Absorbance of pigment solution", "±0.01 AU"],
                ["Gas syringe", "Volume of gas evolved", "±0.5 cm$^3$"],
                ["Balance", "Mass change", "±0.01 g"],
              ],
              { title: "Choosing apparatus for measurements", caption: "Instrument selection" },
            ),
            body: "Investigations of light microscopy, colorimetry and gas-volume measurement must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(
              ["Check", "Action", "Error reduced"],
              [
                ["Zero the balance", "With empty container", "Zero error (systematic)"],
                ["Calibrate colorimeter", "Blank with reference solution", "Absorbance offset"],
                ["Read at eye level", "Avoid parallax on syringe", "Parallax error (random)"],
                ["Repeat readings", "Average 3 trials", "Random scatter"],
              ],
              { title: "Reliability and validity checks", caption: "Instrumentation QC" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in light microscopy, colorimetry and gas-volume measurement. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                { title: "Flag", subtitle: "reading outside expected range", icon: "x-circle" },
                { title: "Check", subtitle: "apparatus, technique, calculation", icon: "microscope" },
                { title: "Resolve", subtitle: "repeat or correct method", icon: "repeat" },
                { title: "Report", subtitle: "with justification", icon: "check-circle" },
              ],
              { layout: "row", caption: "Handling anomalous measurements" },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "light microscopy, colorimetry and gas-volume measurement: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in light microscopy, colorimetry and gas-volume measurement reliable.",
          figure: acctTable(
            ["Measurement", "Value ± uncertainty", "Percentage uncertainty"],
            [
              ["Volume (cm$^3$)", "25.0 ± 0.5", "2.0%"],
              ["Mass (g)", "4.00 ± 0.05", "1.25%"],
              ["Absorbance", "0.60 ± 0.01", "1.7%"],
            ],
            { title: "Uncertainty in typical measurements", caption: "% uncertainty = Δx/x × 100" },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u6-l2c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the resolution of a metre rule graduated in millimetres?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1 mm",
              },
              {
                id: "b",
                text: "1 m",
              },
              {
                id: "c",
                text: "1 cm",
              },
              {
                id: "d",
                text: "0.1 mm",
              },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** A mm-graduated rule has 1 mm resolution.",
            commonErrors: ["Confusing resolution with range."],
          },
        },
        {
          id: "edialbio-u6-l2c1-q2",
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
          id: "edialbio-u6-l2c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two sources of uncertainty when using light microscopy, colorimetry and gas-volume measurement apparatus and how to reduce each.",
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
          id: "edialbio-u6-l2c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "For light microscopy, colorimetry and gas-volume measurement, a student records a volume as $25.0 \\pm 0.5$ cm$^3$. (a) State the resolution of the apparatus used. (b) Calculate the percentage uncertainty. (c) Suggest two improvements to reduce the uncertainty.",
          figure: acctTable(
            ["Trial", "Volume reading (cm$^3$)", "Uncertainty (cm$^3$)"],
            [
              ["1", "$24.7$", "$\\pm 0.5$"],
              ["2", "$25.2$", "$\\pm 0.5$"],
              ["3", "$25.0$", "$\\pm 0.5$"],
              ["4", "$24.9$", "$\\pm 0.5$"],
            ],
            { title: "Gas-syringe volume readings", caption: "Repeated measurements for uncertainty evaluation" },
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
      id: "edialbio-u6-l2c2-techniques",
      title: "Core practical techniques",
      skill: "Apply the required practical method safely and accurately.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(
              ["Variable", "In an enzyme-rate / osmosis practical", "Control?"],
              [
                ["Independent", "Substrate concentration / sucrose concentration", "Changed each trial"],
                ["Dependent", "Gas volume per minute / % mass change", "Measured"],
                ["Control", "Temperature, pH, volume, time", "Kept constant"],
              ],
              { title: "Variables for the core practical", caption: "Fair-test design" },
            ),
            body: "Investigations of measuring the rate of an enzyme reaction or osmosis must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAL you should also justify why each control matters and predict how changing it would affect the result.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Gas-volume method",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Apparatus", "Gas syringe / inverted measuring cylinder"],
                  ["Measures", "Volume of gas evolved over time"],
                  ["Rate", "Volume ÷ time"],
                  ["Safety", "Hot water bath — burn risk"],
                ],
              },
              {
                title: "Colorimetry method",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Apparatus", "Colorimeter with wavelength filter"],
                  ["Measures", "Absorbance of product formed"],
                  ["Rate", "Change in absorbance over time"],
                  ["Safety", "Handle reagents; avoid splashes"],
                ],
              },
              { caption: "Two approaches to measuring reaction rate" },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in measuring the rate of an enzyme reaction or osmosis. Discuss systematic error, random error and how each affects validity and reliability.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure(
              [
                { title: "Spot outlier", subtitle: "value breaks the trend", icon: "x-circle" },
                { title: "Trace cause", subtitle: "technique or apparatus fault", icon: "microscope" },
                { title: "Re-test", subtitle: "repeat the measurement", icon: "repeat" },
                { title: "Keep or exclude", subtitle: "document the decision", icon: "check-circle" },
              ],
              { layout: "row", caption: "Evaluating anomalous data" },
            ),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest quantitative improvements such as narrower uncertainty intervals, more repeats or a refined method.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "measuring the rate of an enzyme reaction or osmosis: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in measuring the rate of an enzyme reaction or osmosis reliable.",
          figure: processFigure(
            [
              { title: "Set up", subtitle: "controls fixed, timer ready", icon: "ruler" },
              { title: "Measure", subtitle: "dependent variable at intervals", icon: "clock" },
              { title: "Repeat", subtitle: "3 trials for reliability", icon: "repeat" },
              { title: "Calculate", subtitle: "rate = change ÷ time", icon: "calculator" },
            ],
            { layout: "row", caption: "Reliable measurement of reaction rate" },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "edialbio-u6-l2c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique is most appropriate for measuring the rate of an enzyme reaction or osmosis?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "record only one reading",
              },
              {
                id: "b",
                text: "measure the dependent variable at regular time intervals",
              },
              {
                id: "c",
                text: "change several variables at once",
              },
              {
                id: "d",
                text: "use an uncalibrated balance",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Technique",
                statement:
                  "Correct method for measuring the rate of an enzyme reaction or osmosis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The appropriate technique is measure the dependent variable at regular time intervals.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** The appropriate technique is measure the dependent variable at regular time intervals.",
            commonErrors: ["Choosing an unrelated technique."],
          },
        },
        {
          id: "edialbio-u6-l2c2-q2",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A root hair cell is $0.080$ mm long and its image in a micrograph is $8.0$ mm. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 100,
                tolerance: 0.1,
                unit: "×",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calculation",
                statement: "magnification = image size / actual size",
              },
            ],
            steps: [
              {
                reasoning: "Use $M=\\text{image size}/\\text{actual size}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Convert to the same units: $8.0\\text{ mm}/0.080\\text{ mm}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$M=100$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100",
            commonErrors: ["Not converting units before dividing."],
          },
        },
        {
          id: "edialbio-u6-l2c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the procedure for measuring the rate of an enzyme reaction or osmosis, including the key measurement and one safety consideration.",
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
                  "Safety consideration appropriate to measuring the rate of an enzyme reaction or osmosis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Coherent procedure with measurement and safety",
            commonErrors: ["Missing the measured quantity."],
          },
        },
        {
          id: "edialbio-u6-l2c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student carries out measuring the rate of an enzyme reaction or osmosis. (a) State the independent, dependent and control variables. (b) Describe how the key measurement is made. (c) Evaluate the reliability of the method and suggest one improvement.",
          figure: acctTable(
            ["Variable", "Candidate answers for this practical"],
            [
              ["Independent", "Substrate concentration or sucrose concentration"],
              ["Dependent", "Gas volume per minute or percentage mass change"],
              ["Controls", "Temperature, pH, solution volume and time"],
            ],
            { title: "Variables in the rate measurement", caption: "Fair-test design for enzyme/osmosis practicals" },
          ),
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
          id: "edialbio-u6-l2c2-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows four repeat absorbance readings from a colorimetry investigation, each with its uncertainty. (a) Calculate the mean absorbance to 2 significant figures. (b) Identify the reading with the smallest percentage uncertainty and justify your choice with a calculation.",
          figure: acctTable(
            ["Reading", "Absorbance", "Uncertainty"],
            [
              ["1", "$0.62$", "$\\pm 0.01$"],
              ["2", "$0.64$", "$\\pm 0.02$"],
              ["3", "$0.63$", "$\\pm 0.03$"],
              ["4", "$0.66$", "$\\pm 0.04$"],
            ],
            { title: "Colorimeter absorbance readings", caption: "Data for mean and percentage-uncertainty evaluation" },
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
                reasoning: "Add the four absorbance readings and divide by four.",
                working: "\\frac{0.62+0.64+0.63+0.66}{4}=0.6375",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate percentage uncertainty for each reading.",
                working: "\\frac{0.01}{0.62}\\times100\\approx1.6\\%;\\ \\frac{0.02}{0.64}\\times100\\approx3.1\\%;\\ \\frac{0.03}{0.63}\\times100\\approx4.8\\%;\\ \\frac{0.04}{0.66}\\times100\\approx6.1\\%",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reading 1 has the smallest percentage uncertainty.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "A smaller uncertainty relative to the measured value indicates greater precision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mean = 0.64 absorbance units; reading 1 is most precise ($\\approx 1.6\\%$ uncertainty)",
            commonErrors: ["Comparing absolute uncertainties instead of percentage uncertainties."],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  gasCollectionFigure,
  processFigure,
  titrationApparatusFigure,
  xyFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "ediaschem-u3-lesson-3-2",
  code: "3-2",
  title: "Apparatus, Measurement and Techniques",
  goal: "I CAN select apparatus, estimate uncertainty and describe core practical techniques.",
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
      id: "ediaschem-u3-l2c1-apparatus",
      title: "Apparatus and measurement",
      skill: "Choose instruments and estimate uncertainty.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: processFigure(
              [
                { title: "Identify", subtitle: "independent variable", icon: "ruler" },
                { title: "Control", subtitle: "temperature and volume", icon: "thermometer" },
                { title: "Measure", subtitle: "dependent variable", icon: "flask" },
                { title: "Repeat", subtitle: "check reliability", icon: "repeat" },
              ],
              { caption: "Apparatus choice follows the variables and the quantity being measured." },
            ),
            body: "Investigations of burettes, pipettes, thermometers, gas syringes and balances must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(
              ["Apparatus", "Resolution", "Typical uncertainty"],
              [
                ["Burette", "0.05 cm³", "±0.05 cm³"],
                ["Pipette", "0.01 cm³", "±0.02 cm³"],
                ["Thermometer", "0.1 °C", "±0.5 °C"],
                ["Balance", "0.01 g", "±0.01 g"],
              ],
              {
                title: "Instrument precision",
                caption: "Finer resolution usually reduces the uncertainty in a measurement.",
              },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in burettes, pipettes, thermometers, gas syringes and balances. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: xyFigure({
              view: { x: [0, 5], y: [23, 27] },
              grid: true,
              elements: [
                { t: "point", at: [1, 25.0], label: "25.0" },
                { t: "point", at: [2, 25.1], label: "25.1" },
                { t: "point", at: [3, 24.9], label: "24.9" },
                { t: "point", at: [4, 31.4], label: "31.4" },
                { t: "label", at: [2.5, 23.6], text: "reading number" },
                { t: "label", at: [0.2, 25.8], text: "volume / cm³" },
              ],
              caption: "A single displaced reading should be checked before it is excluded.",
            }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "burettes, pipettes, thermometers, gas syringes and balances: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in burettes, pipettes, thermometers, gas syringes and balances reliable.",
          figure: compareTables(
            {
              title: "Poor practice",
              columns: ["Action", "Problem"],
              rows: [
                ["One careful reading", "random error not checked"],
                ["Parallax view", "systematic offset possible"],
                ["Ignore zero error", "all results shifted"],
              ],
            },
            {
              title: "Reliable practice",
              columns: ["Action", "Benefit"],
              rows: [
                ["Repeat and average", "reduces random error"],
                ["Eye level at meniscus", "reduces parallax"],
                ["Check zero/calibration", "removes systematic error"],
              ],
            },
            { caption: "Reliable measurement combines precise technique with repeated readings." },
          ),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l2c1-q1",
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
                text: "1 m",
              },
              {
                id: "c",
                text: "1 mm",
              },
              {
                id: "d",
                text: "1 cm",
              },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** A mm-graduated rule has 1 mm resolution.",
            commonErrors: ["Confusing resolution with range."],
          },
        },
        {
          id: "ediaschem-u3-l2c1-q2",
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
          id: "ediaschem-u3-l2c1-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two sources of uncertainty when using burettes, pipettes, thermometers, gas syringes and balances apparatus and how to reduce each.",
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
          id: "ediaschem-u3-l2c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "For burettes, pipettes, thermometers, gas syringes and balances, a student records a volume as $25.0 \\pm 0.5$ cm$^3$. (a) State the resolution of the apparatus used. (b) Calculate the percentage uncertainty. (c) Suggest two improvements to reduce the uncertainty.",
          figure: acctTable(
            ["Measurement", "Value"],
            [
              ["Volume", "$25.0$ cm³"],
              ["Uncertainty", "$\\pm0.5$ cm³"],
              ["Percentage uncertainty", "?"],
            ],
            { title: "Volume measurement", caption: "The uncertainty is half the smallest division on the scale." },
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
      id: "ediaschem-u3-l2c2-techniques",
      title: "Core practical techniques",
      skill: "Apply the required practical method safely and accurately.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: processFigure(
              [
                { title: "Rinse", subtitle: "pipette and burette", icon: "droplets" },
                { title: "Measure", subtitle: "fixed analyte volume", icon: "flask" },
                { title: "Titrate", subtitle: "record titre", icon: "thermometer" },
                { title: "Repeat", subtitle: "concordant titres", icon: "repeat" },
              ],
              { caption: "A titration is controlled by fixed volumes, indicator and temperature." },
            ),
            body: "Investigations of carrying out a titration or measuring a rate of reaction must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: compareTables(
              {
                title: "Concordant titres",
                columns: ["Feature", "Example"],
                rows: [
                  ["Spread", "within 0.10 cm³"],
                  ["Reliability", "high — average them"],
                  ["Validity", "method measures endpoint correctly"],
                ],
              },
              {
                title: "Discordant titres",
                columns: ["Feature", "Example"],
                rows: [
                  ["Spread", "outside 0.10 cm³"],
                  ["Reliability", "low — investigate"],
                  ["Validity", "check indicator and technique"],
                ],
              },
              { caption: "Concordant titres are consistent; discordant titres need checking before averaging." },
            ),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in carrying out a titration or measuring a rate of reaction. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: gasCollectionFigure({
              caption: "For rate investigations, gas volume can be measured as it is collected over water.",
            }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
          },
        ],
        keyFormulas: [
          {
            name: "Key principle",
            statement:
              "carrying out a titration or measuring a rate of reaction: identify variables, control conditions, repeat measurements and evaluate uncertainty.",
          },
        ],
        workedExample: {
          problem:
            "Describe how you would make a measurement in carrying out a titration or measuring a rate of reaction reliable.",
          figure: titrationApparatusFigure({
            caption: "Read the burette at eye level and record titres to the nearest 0.05 cm³.",
          }),
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediaschem-u3-l2c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique is most appropriate for carrying out a titration or measuring a rate of reaction?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "use a beaker for the titre",
              },
              {
                id: "b",
                text: "add indicator after the endpoint",
              },
              {
                id: "c",
                text: "record the titre to the nearest 0.05 cm³",
              },
              {
                id: "d",
                text: "ignore the meniscus",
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
                  "Correct method for carrying out a titration or measuring a rate of reaction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The appropriate technique is record the titre to the nearest 0.05 cm³.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The appropriate technique is record the titre to the nearest 0.05 cm³.",
            commonErrors: ["Choosing an unrelated technique."],
          },
        },
        {
          id: "ediaschem-u3-l2c2-q2",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "$25.0$ cm³ of $0.100$ mol dm$^{-3}$ NaOH neutralises $20.0$ cm³ of an acid. Calculate the acid concentration assuming a 1:1 reaction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.125,
                tolerance: 0.001,
                unit: "mol dm⁻³",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Calculation",
                statement: "moles acid = moles alkali for a 1:1 reaction",
              },
            ],
            steps: [
              {
                reasoning: "Moles NaOH $=0.0250\\times0.100=0.00250$ mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles acid $=0.00250$ mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Acid concentration $=0.00250/0.0200=0.125$ mol dm$^{-3}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.125 mol dm⁻³",
            commonErrors: ["Not converting cm³ to dm³."],
          },
        },
        {
          id: "ediaschem-u3-l2c2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the procedure for carrying out a titration or measuring a rate of reaction, including the key measurement and one safety consideration.",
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
                  "Safety consideration appropriate to carrying out a titration or measuring a rate of reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Coherent procedure with measurement and safety",
            commonErrors: ["Missing the measured quantity."],
          },
        },
        {
          id: "ediaschem-u3-l2c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student carries out carrying out a titration or measuring a rate of reaction. (a) State the independent, dependent and control variables. (b) Describe how the key measurement is made. (c) Evaluate the reliability of the method and suggest one improvement.",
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
      ],
    },
  ],
};

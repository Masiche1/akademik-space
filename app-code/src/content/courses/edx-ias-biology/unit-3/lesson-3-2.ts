import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  processFigure,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "ediasbio-u3-lesson-3-2",
  code: "3-2",
  title: "Apparatus, Measurement and Techniques",
  goal: "I CAN select apparatus, estimate uncertainty and describe core practical techniques.",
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
      id: "ediasbio-u3-l2c1-apparatus",
      title: "Apparatus and measurement",
      skill: "Choose instruments and estimate uncertainty.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(["Variable", "Light microscopy / colorimetry / gas-volume", "Example"], [["Independent", "The factor being tested — e.g. magnification, wavelength, temperature", "Wavelength of colourimeter"], ["Dependent", "What is measured — e.g. cell count, absorbance, gas volume", "Volume of gas collected"], ["Controls", "Kept constant — e.g. stain, cell density, pressure", "Same slide preparation"]], { title: "Variables in the practical techniques", caption: "Fair testing applies to every core practical" }),
            body: "Investigations of light microscopy, colorimetry and gas-volume measurement must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(["Measure", "Effect"], [["Repeating measurements and averaging", "Improves reliability"], ["Calibrating instruments", "Improves both reliability and validity"], ["Using the correct wavelength/filter", "Improves validity"], ["Checking zero error", "Removes systematic error"], ["Blanks and controls", "Improves validity"]], { title: "Reliability and validity in measurement", caption: "Reliability = consistency; validity = measuring the intended quantity" }),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in light microscopy, colorimetry and gas-volume measurement. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: processFigure([{ title: "Spot the anomaly", subtitle: "Value outside the expected range", icon: "x-circle" }, { title: "Check apparatus", subtitle: "Zero error, calibration, meniscus", icon: "ruler" }, { title: "Check technique", subtitle: "Timing, mixing, reading", icon: "flask-conical" }, { title: "Check calculations", subtitle: "Units, conversion, significant figures", icon: "calculator" }], { caption: "Investigating anomalous results" }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
          figure: acctTable(["Instrument", "Smallest division", "Uncertainty (±)"], [["Ruler", "1 mm", "0.5 mm"], ["Balance", "0.01 g", "0.005 g"], ["Gas syringe", "1 cm³", "0.5 cm³"], ["Thermometer", "1 °C", "0.5 °C"], ["Colorimeter", "0.01 absorbance", "0.005 absorbance"]], { title: "Instrument precision", caption: "Uncertainty ≈ half the smallest division" }),
          problem:
            "Describe how you would make a measurement in light microscopy, colorimetry and gas-volume measurement reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediasbio-u3-l2c1-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the resolution of a metre rule graduated in millimetres?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1 m",
              },
              {
                id: "b",
                text: "0.1 mm",
              },
              {
                id: "c",
                text: "1 cm",
              },
              {
                id: "d",
                text: "1 mm",
              },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** A mm-graduated rule has 1 mm resolution.",
            commonErrors: ["Confusing resolution with range."],
          },
        },
        {
          id: "ediasbio-u3-l2c1-q2",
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
          id: "ediasbio-u3-l2c1-q3",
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
          id: "ediasbio-u3-l2c1-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "For light microscopy, colorimetry and gas-volume measurement, a student records a volume as $25.0 \\pm 0.5$ cm$^3$. (a) State the resolution of the apparatus used. (b) Calculate the percentage uncertainty. (c) Suggest two improvements to reduce the uncertainty.",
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
      id: "ediasbio-u3-l2c2-techniques",
      title: "Core practical techniques",
      skill: "Apply the required practical method safely and accurately.",
      lesson: {
        sections: [
          {
            heading: "Variables and fair testing",
            figure: acctTable(["Technique", "Apparatus", "What it measures"], [["Light microscopy", "Light microscope + slide", "Cell structure and count"], ["Colorimetry", "Colorimeter + cuvette", "Concentration via absorbance"], ["Gas-volume measurement", "Gas syringe / eudiometer", "Volume of gas produced over time"]], { title: "Core practical techniques", caption: "Choose apparatus that measures the intended variable" }),
            body: "Investigations of measuring the rate of an enzyme reaction or osmosis must identify the independent variable (what is changed), dependent variable (what is measured) and control variables (what is kept constant). At IAS you should be able to state the controls needed for a standard core practical.",
          },
          {
            heading: "Reliability and validity",
            figure: acctTable(["Reading", "Gas volume / cm³", "Note"], [["1", "24.0", ""], ["2", "24.2", ""], ["3", "41.5", "Anomalous — check"], ["4", "24.1", ""], ["Mean (excl.)", "24.1", "Report with uncertainty"]], { title: "Repeat gas-volume readings", caption: "One result does not fit — investigate before excluding" }),
            body: "Reliability is improved by repeats, averaging and checking calibration. Validity means the method actually measures the intended quantity — for example, using the correct wavelength filter in measuring the rate of an enzyme reaction or osmosis. Identify whether an error is systematic or random and suggest one improvement.",
          },
          {
            heading: "Anomalies and improvements",
            figure: acctTable(["Error source", "Example in these techniques", "Effect"], [["Systematic", "Colorimeter not zeroed with blank", "All absorbances shifted"], ["Random", "Reading gas volume at slightly different times", "Scatter in results"], ["Gross", "Leak in gas syringe", "One very low reading"]], { title: "Sources of error", caption: "Identify whether an error is systematic or random" }),
            body: "Anomalous results should be identified, not deleted automatically. Check apparatus, technique and calculations before deciding whether to exclude them. Suggest one practical improvement that would make the result more reliable.",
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
          figure: acctTable(["Quantity", "Measurement", "Uncertainty", "% uncertainty"], [["Length", "25.4 mm", "± 0.5 mm", "about 2%"], ["Mass", "3.62 g", "± 0.005 g", "about 0.14%"], ["Volume", "50 cm³", "± 0.5 cm³", "about 1%"]], { title: "Percentage uncertainty", caption: "Largest % uncertainty dominates the result" }),
          problem:
            "Describe how you would make a measurement in measuring the rate of an enzyme reaction or osmosis reliable.",
          solution:
            "Identify the variables, keep controls constant, repeat readings, calculate uncertainty and suggest improvements.",
        },
      },
      questions: [
        {
          id: "ediasbio-u3-l2c2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which technique is most appropriate for measuring the rate of an enzyme reaction or osmosis?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "use an uncalibrated balance",
              },
              {
                id: "b",
                text: "measure the dependent variable at regular time intervals",
              },
              {
                id: "c",
                text: "record only one reading",
              },
              {
                id: "d",
                text: "change several variables at once",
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
          id: "ediasbio-u3-l2c2-q2",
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
          id: "ediasbio-u3-l2c2-q3",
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
          id: "ediasbio-u3-l2c2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student carries out measuring the rate of an enzyme reaction or osmosis. (a) State the independent, dependent and control variables. (b) Describe how the key measurement is made. (c) Evaluate the reliability of the method and suggest one improvement.",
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
          figure: acctTable(["Trial", "Absorbance"], [["1", "0.42"], ["2", "0.44"], ["3", "0.90"], ["4", "0.43"]], { title: "Colorimeter repeat data", caption: "Trial 3 is anomalous" }),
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
          id: "ediasbio-u3-l2c2-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows gas-syringe readings taken every 30 s in an enzyme-rate investigation. The initial volume was 0.0 cm³. Calculate the mean rate of gas production over the first 90 s, excluding any anomalous reading.",
          figure: acctTable(["Time / s", "Gas volume / cm³"], [["0", "0.0"], ["30", "6.1"], ["60", "12.0"], ["90", "18.4"], ["120", "36.9"]], { title: "Gas produced vs time", caption: "Reading at 120 s is anomalous — far above the trend" }),
          response: { type: "numeric", parts: [{ label: "Answer", answer: 0.2, tolerance: 0.02, unit: "cm³ s⁻¹" }] },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Rate calculation",
                statement: "Rate = volume change / time.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the anomaly at 120 s ($36.9$ cm³ breaks the trend) and exclude it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rate over 90 s = $18.4 / 90 = 0.204$ cm³ s⁻¹.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mean rate = $0.20$ cm³ s⁻¹ (accept $0.204$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "About 0.20 cm³ s⁻¹",
            commonErrors: ["Including the anomalous 120 s reading."],
          },
        },
      ],
    },
  ],
};

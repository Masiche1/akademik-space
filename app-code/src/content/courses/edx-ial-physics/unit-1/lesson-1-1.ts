import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson11: Lesson = {
  id: "edialphys-u1-lesson-1-1",
  code: "1-1",
  title: "Measurements and Uncertainties",
  goal: "I CAN use SI units, convert units and estimate uncertainties in measurements.",
  standards: ["P1 Measurements and their errors", "SI units"],
  vocabulary: [
    {
      term: "SI base units",
      definition:
        "Metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).",
    },
    {
      term: "Uncertainty",
      definition:
        "Estimated range of doubt in a measurement; half the range of repeats.",
    },
    {
      term: "Absolute / percentage uncertainty",
      definition: "± value / (± value / measured value × 100%).",
    },
    {
      term: "Resolution",
      definition: "Smallest division readable on an instrument.",
    },
  ],
  concepts: [
    {
      id: "edialphys-u1-si",
      title: "SI units and prefixes",
      skill:
        "Use SI units and convert between prefixes for physics quantities.",
      lesson: {
        sections: [
          {
            heading: "SI units",
            figure: acctTable(
              ["Quantity", "Symbol", "Unit in base units"],
              [
                ["Force", "$N$", "$\\text{kg m s}^{-2}$"],
                ["Energy / work", "$J$", "$\\text{kg m}^2\\text{ s}^{-2}$"],
                ["Power", "$W$", "$\\text{kg m}^2\\text{ s}^{-3}$"],
                ["Pressure", "$Pa$", "$\\text{kg m}^{-1}\\text{ s}^{-2}$"],
                ["Charge", "$C$", "$A\\text{ s}$"],
                ["Potential difference", "$V$", "$\\text{kg m}^2\\text{ s}^{-3}\\text{ A}^{-1}$"],
                ["Resistance", "$\\Omega$", "$\\text{kg m}^2\\text{ s}^{-3}\\text{ A}^{-2}$"],
                ["Frequency", "$Hz$", "$\\text{s}^{-1}$"],
              ],
              {
                caption:
                  "Derived units are combinations of the seven base units — use correct units; 1 km/h is not an SI unit.",
              },
            ),
            body: "Base: m, kg, s, A, K, mol, cd. Derived: newton (kg m s⁻²), joule (kg m² s⁻²), watt (J/s), pascal (N/m²), volt (J/C), coulomb (A s), ohm (V/A), hertz (s⁻¹), farad (C/V). Use correct units — 1 km/h is not an SI unit.",
          },
          {
            heading: "Prefixes",
            figure: acctTable(
              ["Prefix", "Symbol", "Power of 10"],
              [
                ["pico", "p", "$10^{-12}$"],
                ["nano", "n", "$10^{-9}$"],
                ["micro", "$\\mu$", "$10^{-6}$"],
                ["milli", "m", "$10^{-3}$"],
                ["centi", "c", "$10^{-2}$"],
                ["deci", "d", "$10^{-1}$"],
                ["kilo", "k", "$10^{3}$"],
                ["mega", "M", "$10^{6}$"],
                ["giga", "G", "$10^{9}$"],
              ],
              {
                caption:
                  "Convert by multiplying powers of 10. E.g. 5 cm = 0.05 m; 2.5 GHz = $2.5\\times10^{9}$ Hz.",
              },
            ),
            body: "pico 10⁻¹², nano 10⁻⁹, micro 10⁻⁶, milli 10⁻³, centi 10⁻², deci 10⁻¹, kilo 10³, mega 10⁶, giga 10⁹. Convert by multiplying powers of 10. E.g. 5 cm = 0.05 m; 2.5 GHz = 2.5×10⁹ Hz.",
          },
          {
            heading: "Estimating quantities",
            figure: acctTable(
              ["Quantity", "Typical order-of-magnitude estimate"],
              [
                ["Mass of a person", "$\\approx 70\\ \\text{kg}$"],
                ["Speed of sound in air", "$\\approx 330\\ \\text{m/s}$"],
                ["Speed of light", "$\\approx 3\\times10^{8}\\ \\text{m/s}$"],
                ["Room temperature", "$\\approx 300\\ \\text{K}$"],
              ],
              {
                caption:
                  "Order-of-magnitude estimates sanity-check calculations.",
              },
            ),
            body: "Order-of-magnitude estimates for everyday quantities (mass of a person ~70 kg, speed of sound ~330 m/s). Used for sanity-checking calculations.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "1 N = 1 kg m s⁻²" },
          { name: "Key formula", statement: "1 J = 1 N m = 1 kg m² s⁻²" },
        ],
        workedExample: {
          problem: "Convert 0.025 km to metres.",
          figure: acctTable(
            ["Step", "Working", "Result"],
            [
              ["Convert", "$0.025\\ \\text{km} \\times 1000\\ \\text{m/km}$", "$25\\ \\text{m}$"],
            ],
            {
              caption:
                "Prefix conversion multiplies by a power of 10 — km to m is $\\times 10^{3}$.",
            },
          ),
          solution: "0.025 km × 1000 = 25 m.",
        },
      },
      questions: [
        {
          id: "edialphys-si-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Watt" },
              { id: "b", text: "Pascal" },
              { id: "c", text: "Newton" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Newton", statement: "kg m s⁻²." },
            ],
            steps: [
              {
                reasoning: "Force = mass × acceleration.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Newton",
          },
        },
        {
          id: "edialphys-si-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Convert 2500 mm to metres.",
          figure: acctTable(
            ["Given", "Conversion"],
            [["$2500\\ \\text{mm}$", "$2500 \\times 10^{-3}\\ \\text{m}$"]],
            {
              caption: "milli = $10^{-3}$, so multiply by $0.001$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 2.5, tolerance: 0.01, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Prefix",
                statement: "milli = 10⁻³.",
              },
            ],
            steps: [
              { reasoning: "1 mm = 0.001 m.", marks: 1, markCode: "M" },
              { reasoning: "2500 × 0.001 = 2.5 m.", marks: 1, markCode: "M" },
              { reasoning: "Correct conversion.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2.5 m",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "edialphys-si-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student measures a length as 4.56 ± 0.02 cm. Calculate the percentage uncertainty.",
          figure: acctTable(
            ["Measurement", "Value"],
            [["Length", "$4.56 \\pm 0.02\\ \\text{cm}$"]],
            {
              caption:
                "$\\%\\text{ uncertainty} = \\frac{\\text{absolute uncertainty}}{\\text{measured value}} \\times 100\\%$",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 0.44, tolerance: 0.01, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Percentage uncertainty",
                statement: "(±/value)×100%.",
              },
            ],
            steps: [
              { reasoning: "%unc = (0.02/4.56)×100.", marks: 1, markCode: "M" },
              { reasoning: "= 0.4386…%.", marks: 1, markCode: "M" },
              { reasoning: "≈ 0.44%.", marks: 1, markCode: "A" },
              { reasoning: "State method.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.44%",
            commonErrors: ["Using absolute not relative uncertainty."],
          },
        },
        {
          id: "edialphys-si-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Explain the SI system and why standard units are important in physics.",
          parts: [
            { label: "a", prompt: "Name the seven SI base units.", marks: 4 },
            {
              label: "b",
              prompt: "Give two derived units and their definitions.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the advantage of a standard system.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SI",
                statement: "Universal measurement standard.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "m, kg, s, A, K, mol, cd (all seven).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct list.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Include kelvin and candela.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Complete answer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Newton = kg m s⁻².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Joule = kg m² s⁻².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Or watt, pascal, volt etc.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Standard units allow comparison and communication worldwide.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Avoids confusion from local units (feet, pounds).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Essential for scientific collaboration and equations.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "m,kg,s,A,K,mol,cd; derived units from these",
            commonErrors: ["Missing base units."],
          },
        },
      ],
    },
    {
      id: "edialphys-u1-errors",
      title: "Uncertainties and errors",
      skill: "Distinguish random/systematic errors and combine uncertainties.",
      lesson: {
        sections: [
          {
            heading: "Types of error",
            figure: compareTables(
              {
                title: "Random error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Cause", "Unpredictable factors (reaction time, air currents)"],
                  ["Effect", "Scatter of readings around the mean"],
                  ["Reduced by", "Repeats / averaging"],
                ],
              },
              {
                title: "Systematic error",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Cause", "Consistent offset (zero error, calibration, parallax)"],
                  ["Effect", "All readings shifted the same way"],
                  ["Reduced by", "Correction / calibration — not repeats"],
                ],
              },
              {
                caption:
                  "Accuracy = closeness to the true value; precision = closeness of repeats to each other.",
              },
            ),
            body: "Random errors: scatter due to unpredictable factors — reduced by repeats, show as scatter on graph. Systematic errors: consistent offset — e.g. zero error, wrong calibration, parallax; cannot be reduced by repeats. Accuracy = closeness to true value; precision = closeness of repeats to each other.",
          },
          {
            heading: "Uncertainty estimation",
            figure: acctTable(
              ["Situation", "Uncertainty estimate"],
              [
                ["Repeated measurements", "$\\Delta x = \\frac{\\text{max} - \\text{min}}{2}$"],
                ["Single measurement", "$\\pm\\ \\text{half the smallest division}$"],
                ["Percentage uncertainty", "$\\frac{\\Delta x}{x} \\times 100\\%$"],
                ["Combined result", "% uncertainties add"],
              ],
              {
                caption:
                  "The result's uncertainty is roughly the sum of the % uncertainties of the inputs.",
              },
            ),
            body: "For repeats: uncertainty = half the range (max−min)/2. For single measurement: ± half the smallest division. Percentage uncertainty = (absolute uncertainty/value)×100%. Rule: result's uncertainty ≈ sum of % uncertainties of inputs.",
          },
          {
            heading: "Reducing errors",
            figure: processFigure(
              [
                {
                  title: "Identify",
                  subtitle: "Find zero errors, calibration, parallax",
                  icon: "ruler",
                },
                {
                  title: "Correct",
                  subtitle: "Apply zero correction / recalibrate",
                  icon: "repeat",
                },
                {
                  title: "Verify",
                  subtitle: "Repeat and check consistency",
                  icon: "check-circle",
                },
              ],
              {
                caption:
                  "Zero error: subtract correction. Calibration: use standard masses. Parallax: line up pointers/eye directly. Repeats: average and use uncertainty range.",
              },
            ),
            body: "Zero error: subtract correction. Calibration: use standard masses. Parallax: line up pointers/eye directly. Repeats: average and use uncertainty range.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "Uncertainty = (max − min)/2" },
          { name: "Key formula", statement: "%unc = (Δx/x)×100%" },
        ],
        workedExample: {
          problem:
            "Three readings of length: 12.4, 12.5, 12.3 cm. Find uncertainty and mean.",
          figure: acctTable(
            ["Reading", "Length / cm"],
            [
              ["1", "12.4"],
              ["2", "12.5"],
              ["3", "12.3"],
            ],
            {
              caption:
                "Uncertainty = half the range; mean = average of repeats.",
            },
          ),
          solution:
            "Mean = 12.4 cm. Range = 12.5−12.3 = 0.2 → uncertainty = ±0.1 cm.",
        },
      },
      questions: [
        {
          id: "edialphys-err-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the difference between accuracy and precision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neither matters" },
              { id: "b", text: "They mean the same" },
              {
                id: "c",
                text: "Accuracy = repeatability; precision = true value",
              },
              {
                id: "d",
                text: "Accuracy = close to true value; precision = repeatability",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accuracy/precision",
                statement: "True value vs consistency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Accuracy: closeness to true; precision: closeness of repeats.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Accuracy=true, precision=repeatability",
          },
        },
        {
          id: "edialphys-err-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Readings: 5.21, 5.19, 5.20 cm. Find mean and uncertainty.",
          figure: acctTable(
            ["Reading", "Length / cm"],
            [
              ["1", "5.21"],
              ["2", "5.19"],
              ["3", "5.20"],
            ],
            {
              caption:
                "Mean = sum ÷ number of readings; uncertainty = (max − min) ÷ 2.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "method", name: "Uncertainty", statement: "Half range." },
            ],
            steps: [
              {
                reasoning: "Mean = (5.21+5.19+5.20)/3 = 5.20 cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = 5.21−5.19 = 0.02 → uncertainty = ±0.01 cm.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Result: 5.20 ± 0.01 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5.20 ± 0.01 cm",
            commonErrors: ["Using full range not half."],
          },
        },
        {
          id: "edialphys-err-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish random and systematic errors with one example each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Error types",
                statement: "Random: unpredictable; systematic: consistent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Random: scatter around mean, e.g. reaction time, air currents.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Reduced by repeats/averaging.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Systematic: consistent offset, e.g. zero error on balance, parallax.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Cannot be reduced by repeats; must correct/calibrate.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "Random=scatter (reduce by repeats); systematic=offset (correct it)",
            commonErrors: ["Saying repeats fix systematic errors."],
          },
        },
        {
          id: "edialphys-err-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A student measures the density of a metal block. Explain sources of uncertainty and how to minimise them.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify uncertainties in measuring mass, length, width, height.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Explain parallax error and how to avoid it.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why density calculation has larger % uncertainty than mass alone.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Uncertainty",
                statement: "Each measurement contributes % uncertainty.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Mass: balance resolution/zero error.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Dimensions: ruler resolution ±0.5 mm or vernier.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Random: reading inconsistencies.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Systematic: zero error, instrument calibration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Parallax: eye not perpendicular to scale → wrong reading.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Avoid: line up pointers, view scale at eye level.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use vernier calipers for precision.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Density = m/(l×w×h) — %unc adds for volume (3 dimensions).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Volume uncertainty accumulates → larger than mass alone.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclusion: density less precise.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Resolution + parallax + random; density less precise",
            commonErrors: ["Ignoring zero errors."],
          },
        },
        {
          id: "edialphys-err-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows five repeated measurements of the period of a simple pendulum. (a) Calculate the mean period. (b) Calculate the uncertainty in the mean.",
          figure: acctTable(
            ["Reading", "Period / s"],
            [
              ["1", "1.98"],
              ["2", "2.02"],
              ["3", "1.96"],
              ["4", "2.00"],
              ["5", "2.04"],
            ],
            {
              caption:
                "Uncertainty = half the range (max − min) ÷ 2.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Mean period", answer: 2.0, tolerance: 0.005, unit: "s" },
              { label: "(b) Uncertainty", answer: 0.04, tolerance: 0.005, unit: "s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Uncertainty",
                statement:
                  "Mean = average; uncertainty = half the range.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Add the five readings and divide by 5.",
                working:
                  "\\bar{T} = \\frac{1.98 + 2.02 + 1.96 + 2.00 + 2.04}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mean period.",
                working: "\\bar{T} = 2.00\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Largest = 2.04 s, smallest = 1.96 s; uncertainty = half the range.",
                working: "\\Delta T = \\frac{2.04 - 1.96}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Uncertainty in the mean.",
                working: "\\Delta T = 0.04\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.00 s (b) ±0.04 s",
            commonErrors: [
              "Using the full range instead of half the range.",
            ],
          },
        },
      ],
    },
  ],
};

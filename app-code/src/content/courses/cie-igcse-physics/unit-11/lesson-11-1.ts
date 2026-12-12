import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  measuringCylinderFigure,
  processFigure,
  thermometerFigure,
} from "../figures.ts";

/** Millimetre ruler with smallest division marked — used for uncertainty questions. */
const rulerFig = labeledFigure({
  width: 440,
  height: 150,
  shapes: [
    {
      t: "rect",
      x: 40,
      y: 55,
      w: 360,
      h: 34,
      rx: 4,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    ...Array.from({ length: 19 }, (_, i) => ({
      t: "line" as const,
      x1: 60 + i * 18,
      y1: 55,
      x2: 60 + i * 18,
      y2: i % 5 === 0 ? 78 : 68,
      stroke: "#334155",
      strokeWidth: i % 5 === 0 ? 2.5 : 1.5,
    })),
  ],
  labels: [
    { text: "smallest division = 1 mm", at: [60, 40], target: [60, 55] },
    {
      text: "uncertainty = ± 0.5 mm (half the division)",
      at: [400, 100],
      target: [330, 90],
    },
  ],
  caption: "Reading uncertainty = ± half the smallest scale division.",
});

/** Parallax: correct eye-level reading vs angled (mis)reading. */
const parallaxFig = labeledFigure({
  width: 460,
  height: 240,
  shapes: [
    {
      t: "rect",
      x: 40,
      y: 170,
      w: 380,
      h: 34,
      rx: 4,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    {
      t: "line",
      x1: 230,
      y1: 30,
      x2: 230,
      y2: 168,
      stroke: "#16a34a",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 120,
      y1: 20,
      x2: 230,
      y2: 168,
      stroke: "#dc2626",
      strokeWidth: 3,
    },
    { t: "circle", cx: 230, cy: 30, r: 7, fill: "#16a34a" },
    { t: "circle", cx: 120, cy: 20, r: 7, fill: "#dc2626" },
  ],
  labels: [
    {
      text: "eye at eye level — correct reading",
      at: [300, 30],
      target: [238, 40],
    },
    {
      text: "eye above scale — parallax error",
      at: [60, 20],
      target: [126, 24],
    },
    { text: "scale", at: [230, 215], target: [230, 205], anchor: "middle" },
  ],
  caption:
    "Always read a scale with your eye directly above the mark to avoid parallax.",
});

/** Prefix conversion arrow diagram (km → m). */
const convertFig = labeledFigure({
  width: 460,
  height: 160,
  shapes: [
    {
      t: "rect",
      x: 30,
      y: 55,
      w: 110,
      h: 50,
      rx: 8,
      fill: "url(#g-blue)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "rect",
      x: 320,
      y: 55,
      w: 110,
      h: 50,
      rx: 8,
      fill: "url(#g-green)",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "line",
      x1: 150,
      y1: 80,
      x2: 300,
      y2: 80,
      stroke: "#334155",
      strokeWidth: 3,
    },
    { t: "path", d: "M 300 80 L 286 72 L 286 88 Z", fill: "#334155" },
  ],
  labels: [
    { text: "2.5 km", at: [85, 135], target: [85, 108], anchor: "middle" },
    { text: "× 1000", at: [225, 60], target: [225, 80], anchor: "middle" },
    { text: "2500 m", at: [375, 135], target: [375, 108], anchor: "middle" },
  ],
  caption: "kilo means × 1000 — multiply when converting to a smaller unit.",
});

export const lessonp111: Lesson = {
  id: "ciep-u11-lesson-11-1",
  code: "11-1",
  title: "Measurement and Practical Physics",
  goal: "I CAN use SI units, measuring instruments and describe basic practical experiments.",
  standards: ["0655 11.1", "0655 11.2"],
  vocabulary: [
    {
      term: "SI units",
      definition: "International System base units: m, kg, s, A, K, mol, cd.",
    },
    {
      term: "Prefix",
      definition: "kilo (10³), centi (10⁻²), milli (10⁻³), micro (10⁻⁶).",
    },
    {
      term: "Vernier calipers",
      definition: "Measuring instrument for length to 0.01 mm.",
    },
    {
      term: "Micrometer",
      definition: "Measures small lengths/thickness to 0.01 mm.",
    },
    {
      term: "Uncertainty",
      definition:
        "Range within which true value lies (± half smallest division).",
    },
    {
      term: "Density experiment",
      definition: "Measure mass and volume to calculate ρ = m/V.",
    },
    {
      term: "Rate experiment",
      definition:
        "Measure quantity change over time (e.g. speed, reaction rate).",
    },
    {
      term: "Repeat readings",
      definition: "Multiple trials improve reliability and allow averaging.",
    },
  ],
  concepts: [
    {
      id: "ciep-u11-units-measurement",
      title: "SI units and measurement",
      skill: "Use SI units, prefixes and measuring instruments correctly.",
      lesson: {
        sections: [
          {
            heading: "SI base units",
            figure: acctTable(
              ["Quantity", "Unit", "Symbol"],
              [
                ["Length", "metre", "m"],
                ["Mass", "kilogram", "kg"],
                ["Time", "second", "s"],
                ["Current", "ampere", "A"],
                ["Temperature", "kelvin", "K"],
                ["Amount", "mole", "mol"],
                ["Luminous intensity", "candela", "cd"],
              ],
              { caption: "The seven SI base units used throughout physics." },
            ),
            body: "| Quantity | Unit | Symbol |\n|---|---|---|\n| Length | metre | m |\n| Mass | kilogram | kg |\n| Time | second | s |\n| Current | ampere | A |\n| Temperature | kelvin | K |\n| Amount | mole | mol |",
          },
          {
            heading: "Prefixes",
            figure: acctTable(
              ["Prefix", "Meaning", "Example"],
              [
                ["kilo (k)", "× 1000", "1 km = 1000 m"],
                ["centi (c)", "÷ 100", "1 cm = 0.01 m"],
                ["milli (m)", "÷ 1000", "1 mm = 0.001 m"],
                ["micro (μ)", "÷ 1 000 000", "1 μm = 10⁻⁶ m"],
              ],
              {
                caption: "Prefixes scale SI units up or down by powers of ten.",
              },
            ),
            body: "kilo = ×1000, centi = ÷100, milli = ÷1000, micro = ÷1,000,000. E.g. 1 km = 1000 m; 1 mm = 0.001 m.",
          },
          {
            heading: "Instruments",
            figure: acctTable(
              ["Instrument", "Typical precision", "Used for"],
              [
                ["Ruler / metre rule", "1 mm", "lengths"],
                ["Vernier calipers", "0.01 mm", "small lengths, diameters"],
                ["Micrometer screw gauge", "0.01 mm", "thin wires, thickness"],
                ["Balance", "0.01 g", "mass"],
                ["Stopwatch", "0.01 s", "time intervals"],
              ],
              {
                caption:
                  "Choose the instrument with the finest suitable resolution.",
              },
            ),
            body: "Ruler: mm precision. Vernier calipers: 0.01 mm. Micrometer screw gauge: 0.01 mm. Balance: mass to 0.01 g. Stopwatch: 0.01 s.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Convert 2.5 km to metres.",
          figure: convertFig,
          solution: "2.5 km × 1000 = 2500 m.",
        },
      },
      questions: [
        {
          id: "ciep-u11-units-measurement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gram" },
              { id: "b", text: "Kilogram" },
              { id: "c", text: "Pound" },
              { id: "d", text: "Newton" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SI mass",
                statement: "Kilogram (kg).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{kg}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Kilogram",
            commonErrors: ["Gram is not the SI base unit."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 450 cm to metres.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "centi = ÷100.",
              },
            ],
            steps: [
              {
                reasoning: "450 ÷ 100.",
                working: "450 \\div 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4.5 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.5 m",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why repeat readings improve reliability in an experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reliability",
                statement: "Repeats average out random errors.",
              },
            ],
            steps: [
              {
                reasoning: "Random errors vary each trial.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Averaging reduces their effect.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identifies anomalous results.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Repeat readings average out random errors, identify anomalies and give a more reliable mean value.",
            commonErrors: ["Saying 'more accurate' — it's more reliable."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to measure the density of a regular solid.",
          parts: [
            { label: "a", prompt: "State the formula.", marks: 2 },
            { label: "b", prompt: "Describe measuring mass.", marks: 3 },
            { label: "c", prompt: "Describe measuring volume.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "ρ = m/V; regular solid: measure dimensions.",
              },
            ],
            steps: [
              { part: "a", reasoning: "ρ = m/V.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Use balance.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Record mass in kg/g.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Measure length, width, height.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "V = l×w×h.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Convert to m³.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) ρ=m/V (b) balance→mass (c) dimensions→V=lwh→m³",
            commonErrors: [
              "In (c) using irregular method — regular solid uses dimensions.",
            ],
          },
        },
        {
          id: "ciep-u11-units-measurement-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI base unit of time?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Day" },
              { id: "b", text: "Hour" },
              { id: "c", text: "Minute" },
              { id: "d", text: "Second" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SI units",
                statement: "Time = second (s).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Second",
            commonErrors: ["Minute/hour are not base units."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 3.2 km to metres.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 3200, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "kilo = ×1000.",
              },
            ],
            steps: [
              {
                reasoning: "3.2 × 1000.",
                working: "3.2 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3200 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3200 m",
            commonErrors: ["Multiplying by 100 instead of 1000."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What precision can a vernier caliper typically measure to?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vernier calipers",
                statement: "Reads to 0.01 mm.",
              },
            ],
            steps: [
              { reasoning: "0.01 mm.", marks: 1, markCode: "M" },
              {
                reasoning: "More precise than a ruler.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A vernier caliper can measure lengths to 0.01 mm, more precisely than a simple ruler.",
            commonErrors: [
              "Saying 0.1 mm — that's the micrometer's typical reading too but calipers read 0.01 mm.",
            ],
          },
        },
        {
          id: "ciep-u11-units-measurement-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The prefix 'milli' means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\times 10^{-3}$" },
              { id: "b", text: "$\\times 100$" },
              { id: "c", text: "$\\times 10^{-6}$" },
              { id: "d", text: "$\\times 1000$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "milli = 10⁻³.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "10^{-3}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\times 10^{-3}$",
            commonErrors: ["Confusing milli with micro."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 75 mm to metres.",
          response: {
            type: "numeric",
            parts: [{ label: "Length", answer: 0.075, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "milli = ÷1000.",
              },
            ],
            steps: [
              {
                reasoning: "75 ÷ 1000.",
                working: "75 \\div 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.075 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.075 m",
            commonErrors: ["Multiplying by 1000 instead of dividing."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to measure the volume of an irregular solid using the displacement method.",
          figure: measuringCylinderFigure({
            caption:
              "Volume of an irregular solid = final water level − initial level.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Displacement",
                statement: "V = V₂ − V₁ from water rise.",
              },
            ],
            steps: [
              {
                reasoning: "Partially fill measuring cylinder with water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Record initial volume V₁.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Submerge object fully, record V₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "V = V₂ − V₁.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Fill a measuring cylinder partially with water, record the initial volume, fully submerge the irregular solid, record the new volume — the volume of the solid is the difference.",
            commonErrors: ["Using a ruler on an irregular shape."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The uncertainty of a reading is estimated as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The range of repeats" },
              { id: "b", text: "Half the smallest division" },
              { id: "c", text: "Double the reading" },
              { id: "d", text: "The full smallest division" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Uncertainty",
                statement: "± half smallest division.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\pm \\frac{d}{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Half the smallest division",
            commonErrors: ["Using the full division."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 2.5 g to kilograms.",
          response: {
            type: "numeric",
            parts: [{ label: "Mass", answer: 0.0025, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "1 kg = 1000 g.",
              },
            ],
            steps: [
              {
                reasoning: "2.5 ÷ 1000.",
                working: "2.5 \\div 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.0025 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.0025 kg",
            commonErrors: ["Multiplying by 1000."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which instrument is most appropriate for measuring the thickness of a thin wire?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stopwatch" },
              { id: "b", text: "Metre rule" },
              { id: "c", text: "Micrometer screw gauge" },
              { id: "d", text: "Measuring jug" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Instruments",
                statement: "Micrometer for small thickness.",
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
            finalAnswer: "**(c)** Micrometer screw gauge",
            commonErrors: ["A ruler lacks precision for thin wires."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Express 6.4 g in kilograms and in milligrams. Give both answers.",
          response: {
            type: "numeric",
            parts: [
              { label: "kg", answer: 0.0064 },
              { label: "mg", answer: 6400 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "kg = ×10⁻³ g; mg = ×10³ g.",
              },
            ],
            steps: [
              {
                reasoning: "6.4 g ÷ 1000 = 0.0064 kg.",
                working: "6.4 \\div 1000 = 0.0064",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "6.4 g × 1000 = 6400 mg.",
                working: "6.4 \\times 1000 = 6400",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.0064 kg and 6400 mg",
            commonErrors: ["Swapping the two conversions."],
          },
        },
        {
          id: "ciep-u11-units-measurement-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Taking repeat readings in an experiment mainly improves...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Instrument resolution" },
              { id: "b", text: "Speed" },
              { id: "c", text: "Accuracy always" },
              { id: "d", text: "Reliability" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reliability",
                statement: "Repeats give consistent, trustworthy results.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{reliability}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Reliability",
            commonErrors: [
              "Repeats reduce random error but can't fix systematic error.",
            ],
          },
        },
        {
          id: "ciep-u11-units-measurement-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe measurement of physical quantities in physics practicals.",
          parts: [
            {
              label: "a",
              prompt: "State the SI base units for length, mass and time.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe two instruments for measuring small lengths.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why repeat readings are taken.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Measurement",
                statement: "SI units; instruments; repeats.",
              },
            ],
            steps: [
              { part: "a", reasoning: "m, kg, s.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "All three correct.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Vernier calipers / micrometer named.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Precision stated (0.01 mm).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Check precision/consistency.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Identify anomalies, calculate mean.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) m, kg, s (b) vernier/micrometer 0.01 mm (c) reliability, anomalies, mean",
            commonErrors: ["In (a) giving gram instead of kilogram."],
          },
        },
      ],
    },
    {
      id: "ciep-u11-errors",
      title: "Errors and uncertainties",
      skill: "Describe random and systematic errors and how to reduce them.",
      lesson: {
        sections: [
          {
            heading: "Types of error",
            figure: acctTable(
              ["Type", "Cause", "Effect on readings", "How reduced"],
              [
                [
                  "Random",
                  "Unpredictable variation (reaction time, parallax)",
                  "Scatter above and below true value",
                  "Repeat readings and average",
                ],
                [
                  "Systematic",
                  "Consistent fault (zero error, miscalibration)",
                  "All readings shifted the same way",
                  "Calibrate or zero the instrument",
                ],
                [
                  "Anomalous",
                  "A mistake or equipment fault",
                  "One result does not fit the pattern",
                  "Repeat the measurement; check if it persists",
                ],
              ],
              {
                caption:
                  "Three ways measurements can go wrong — each needs a different fix.",
              },
            ),
            body: "| Type | Cause | Effect | Fix |\n|---|---|---|---|\n| Random | unpredictable | scatter | repeat, average |\n| Systematic | consistent fault | all readings off | calibrate, zero |\n| Anomalous | mistake | outlier | ignore if justified |",
          },
          {
            heading: "Uncertainty",
            figure: thermometerFigure({
              celsius: 25,
              caption:
                "Uncertainty = ± half the smallest division of the instrument.",
            }),
            body: "± half the smallest division of instrument. E.g. ruler mm → ±0.5 mm. Report as value ± uncertainty.",
          },
          {
            heading: "Improving accuracy",
            figure: processFigure(
              [
                {
                  title: "Use a precise instrument",
                  subtitle: "smaller divisions → smaller uncertainty",
                },
                {
                  title: "Calibrate / zero check",
                  subtitle: "removes systematic offset",
                },
                {
                  title: "Control variables",
                  subtitle: "fair-test conditions",
                },
                {
                  title: "Repeat & average",
                  subtitle: "reduces random scatter",
                },
                {
                  title: "Read at eye level",
                  subtitle: "avoids parallax error",
                },
              ],
              {
                layout: "cycle",
                caption:
                  "Steps that together make a measurement more accurate and reliable.",
              },
            ),
            body: "Use more precise instruments, repeat readings, control variables, eliminate parallax (eye level).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "A ruler reads to mm. What is the uncertainty?",
          figure: rulerFig,
          solution: "±0.5 mm (half of 1 mm smallest division).",
        },
      },
      questions: [
        {
          id: "ciep-u11-errors-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a systematic error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Parallax error" },
              { id: "b", text: "Random scatter" },
              { id: "c", text: "Reading mistake" },
              { id: "d", text: "Consistent offset from true value" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systematic error",
                statement: "Consistent offset.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{consistent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Consistent offset from true value",
            commonErrors: ["Confusing with random."],
          },
        },
        {
          id: "ciep-u11-errors-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How is uncertainty estimated from an instrument?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Uncertainty",
                statement: "± half smallest division.",
              },
            ],
            steps: [
              { reasoning: "Find smallest division.", marks: 1, markCode: "M" },
              { reasoning: "Halve it.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Uncertainty = ± half the smallest division on the instrument scale.",
            commonErrors: ["Using full division not half."],
          },
        },
        {
          id: "ciep-u11-errors-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between random and systematic errors.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Errors",
                statement:
                  "Random: unpredictable scatter; systematic: consistent offset.",
              },
            ],
            steps: [
              { reasoning: "Random definition.", marks: 1, markCode: "M" },
              { reasoning: "Random effect.", marks: 1, markCode: "M" },
              {
                reasoning: "Systematic definition/effect.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude difference.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Random errors are unpredictable scatter reduced by averaging; systematic errors are consistent offsets from a fault, affecting all readings equally.",
            commonErrors: ["Not explaining how each is fixed."],
          },
        },
        {
          id: "ciep-u11-errors-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to reduce errors in a density experiment.",
          parts: [
            { label: "a", prompt: "Identify two sources of error.", marks: 3 },
            { label: "b", prompt: "State how to reduce each.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why repeat readings help.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Experimental errors",
                statement:
                  "Parallax, instrument precision, random errors — reduce via technique/repeats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Parallax/reading error.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Instrument precision.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Random variation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Eye level/repeat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Use vernier/micrometer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Average readings.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Averages random errors.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Identifies anomalies.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) parallax/precision/random (b) eye level/vernier/average (c) averaging+anomalies",
            commonErrors: ["In (b) not matching fix to error."],
          },
        },
        {
          id: "ciep-u11-errors-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A random error causes readings to...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Scatter unpredictably above and below the true value",
              },
              { id: "b", text: "All shift by the same amount" },
              { id: "c", text: "Be perfectly consistent" },
              { id: "d", text: "Always read zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Random error",
                statement: "Unpredictable scatter.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{scatter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Scatter unpredictably above and below the true value",
            commonErrors: ["Confusing with systematic error."],
          },
        },
        {
          id: "ciep-u11-errors-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ruler has markings every 1 mm. What is the uncertainty in a length measurement?",
          figure: rulerFig,
          response: {
            type: "numeric",
            parts: [{ label: "Uncertainty", answer: 0.5, unit: "mm" }],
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
                reasoning: "Half of 1 mm.",
                working: "\\pm 0.5\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "±0.5 mm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.5 mm",
            commonErrors: ["Giving ±1 mm — that's the full division."],
          },
        },
        {
          id: "ciep-u11-errors-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is an anomalous result?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anomaly",
                statement: "Result not fitting the pattern.",
              },
            ],
            steps: [
              {
                reasoning: "Doesn't fit trend/pattern.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Usually a mistake or fault — repeat to check.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An anomalous result is one that does not fit the pattern of the other readings, usually caused by a mistake or equipment fault; it should be checked by repeating the measurement.",
            commonErrors: ["Ignoring anomalies without checking."],
          },
        },
        {
          id: "ciep-u11-errors-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Parallax error is caused by...",
          figure: parallaxFig,
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The eye not being perpendicular to the scale" },
              { id: "b", text: "A faulty instrument" },
              { id: "c", text: "Too few repeats" },
              { id: "d", text: "Wrong units" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Parallax",
                statement: "Viewing angle causes misreading.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{viewing angle}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The eye not being perpendicular to the scale",
            commonErrors: ["Parallax is a human error, not instrument fault."],
          },
        },
        {
          id: "ciep-u11-errors-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A stopwatch reads to the nearest 0.01 s. What is the uncertainty in a timing measurement?",
          response: {
            type: "numeric",
            parts: [{ label: "Uncertainty", answer: 0.005, unit: "s" }],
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
                reasoning: "Half of 0.01 s.",
                working: "\\pm 0.005\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "±0.005 s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.005 s",
            commonErrors: ["Giving ±0.01 s."],
          },
        },
        {
          id: "ciep-u11-errors-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a systematic error differs from a random error and how each can be reduced.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Errors",
                statement: "Systematic: consistent offset; random: scatter.",
              },
            ],
            steps: [
              {
                reasoning: "Systematic = consistent shift in all readings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Random = unpredictable scatter.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Systematic fixed by calibration/zeroing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Random reduced by repeats/averaging.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A systematic error shifts every reading by the same amount and is reduced by calibrating or zeroing the instrument; a random error causes unpredictable scatter and is reduced by repeating readings and averaging.",
            commonErrors: ["Saying repeats fix systematic errors."],
          },
        },
        {
          id: "ciep-u11-errors-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A zero error on a measuring instrument is corrected by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Zeroing or calibrating the instrument before use",
              },
              { id: "b", text: "Ignoring the first reading" },
              { id: "c", text: "Taking more repeats" },
              { id: "d", text: "Using a bigger scale" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Zero error",
                statement: "Check instrument reads zero before use.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zero/calibrate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Zeroing or calibrating the instrument before use",
            commonErrors: ["Repeats don't fix a zero error."],
          },
        },
        {
          id: "ciep-u11-errors-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Four length readings are 1.2, 1.4, 1.3 and 1.5 cm. Calculate the mean.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 1.35, unit: "cm" }],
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
                reasoning: "(1.2+1.4+1.3+1.5)/4.",
                working: "\\frac{5.4}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.35 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.35 cm",
            commonErrors: ["Adding wrong total."],
          },
        },
        {
          id: "ciep-u11-errors-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Calibrating an instrument against a standard mainly improves...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Resolution" },
              { id: "b", text: "Accuracy" },
              { id: "c", text: "Precision" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Calibration",
                statement: "Makes readings close to true value.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{accuracy}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Accuracy",
            commonErrors: ["Confusing calibration with precision."],
          },
        },
        {
          id: "ciep-u11-errors-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A vernier caliper has a smallest division of 0.01 mm. What is the uncertainty in a measurement?",
          response: {
            type: "numeric",
            parts: [{ label: "Uncertainty", answer: 0.005, unit: "mm" }],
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
                reasoning: "Half of 0.01 mm.",
                working: "\\pm 0.005\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "±0.005 mm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "±0.005 mm",
            commonErrors: ["Giving ±0.01 mm."],
          },
        },
        {
          id: "ciep-u11-errors-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Taking repeat readings and averaging mainly reduces...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Systematic errors" },
              { id: "b", text: "Parallax" },
              { id: "c", text: "Random errors" },
              { id: "d", text: "Zero error" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement: "Averaging cancels random scatter.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{random}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Random errors",
            commonErrors: ["Systematic errors are not reduced by averaging."],
          },
        },
        {
          id: "ciep-u11-errors-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe errors and uncertainties in practical measurements.",
          parts: [
            {
              label: "a",
              prompt: "Describe the three types of error.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how uncertainty is estimated.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe how to improve the accuracy of an experiment.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement:
                  "Random/systematic/anomalous; ±half division; calibration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Random scatter; systematic consistent; anomalous outlier.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each with cause/fix.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "± half smallest division.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Or half range for repeats.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Better instruments/calibration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Control variables, repeat readings.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) random/systematic/anomalous (b) ±half division or half range (c) calibration, repeats, controls",
            commonErrors: ["In (b) using full division."],
          },
        },
        {
          id: "ciep-u11-errors-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student measures a length five times with a ruler graduated in 0.1 cm. The readings are shown in the table. (a) Identify the anomalous reading. (b) Calculate the mean of the remaining readings. (c) State the uncertainty, as half the range of the valid readings. (d) Write the final result as mean ± uncertainty.",
          figure: acctTable(
            ["Trial", "1", "2", "3", "4", "5"],
            [["Length / cm", "4.2", "4.3", "4.2", "4.4", "9.1"]],
            {
              title: "Length measurements",
              caption: "Ruler smallest division = 0.1 cm.",
            },
          ),
          parts: [
            { label: "a", prompt: "Identify the anomalous reading.", marks: 1 },
            { label: "b", prompt: "Mean of the valid readings.", marks: 1 },
            { label: "c", prompt: "Uncertainty = half the range.", marks: 1 },
            { label: "d", prompt: "Report mean ± uncertainty.", marks: 1 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Data analysis",
                statement:
                  "Anomalies are excluded after checking; uncertainty = half range of repeats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "9.1 cm does not fit the cluster near 4.2–4.4 cm — it is anomalous.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "Mean of 4.2, 4.3, 4.2, 4.4.",
                working:
                  "\\frac{4.2 + 4.3 + 4.2 + 4.4}{4} = \\frac{17.1}{4} = 4.275 \\approx 4.3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Range = 4.4 − 4.2 = 0.2 cm; half = 0.1 cm.",
                working: "\\frac{4.4 - 4.2}{2} = 0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Report as 4.3 ± 0.1 cm.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 9.1 cm (b) 4.275 ≈ 4.3 cm (c) ±0.1 cm (d) 4.3 ± 0.1 cm",
            commonErrors: ["Including the anomaly in the mean."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u11-measurement-notes",
      title: "Measurement and practical physics — revision notes",
      summary:
        "SI units, prefixes, instruments, random vs systematic errors, uncertainty.",
      sections: [
        {
          heading: "Key facts",
          body: "SI: m, kg, s, A, K, mol, cd. Prefixes: k=10³, c=10⁻², m=10⁻³, μ=10⁻⁶. Uncertainty = ±half smallest division. Random=scatter, systematic=consistent offset.",
        },
        {
          heading: "Exam technique",
          body: "- Density: ρ=m/V; regular solid → measure dimensions.\n- Repeats improve reliability not accuracy.",
        },
      ],
    },
  ],
};

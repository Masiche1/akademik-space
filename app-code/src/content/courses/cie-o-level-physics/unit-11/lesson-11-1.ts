import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure, labeledFigure } from "../figures.ts";

export const lessonp111: Lesson = {
  id: "olphys-u11-lesson-11-1",
  code: "11-1",
  title: "Measurement and Practical Physics",
  goal: "I CAN use SI units, measuring instruments and describe basic practical experiments.",
  standards: ["5054 11.1", "5054 11.2"],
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
      id: "olphys-u11-units-measurement",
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
              ],
              {
                title: "SI base units",
                caption:
                  "The seven SI base units — all other units are derived from these.",
              },
            ),
            body: "| Quantity | Unit | Symbol |\n|---|---|---|\n| Length | metre | m |\n| Mass | kilogram | kg |\n| Time | second | s |\n| Current | ampere | A |\n| Temperature | kelvin | K |\n| Amount | mole | mol |",
          },
          {
            heading: "Prefixes",
            figure: graphFigure({
              x: [-7, 4],
              y: [0, 7],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [-6, 0],
                    [-3, 3],
                    [0, 3],
                    [3, 6],
                  ],
                  color: "#2563eb",
                  label: "factor (10^n)",
                },
              ],
              points: [
                { at: [3, 6], label: "kilo ×10³" },
                { at: [-2, 2], label: "centi ×10⁻²" },
                { at: [-3, 0], label: "milli ×10⁻³" },
              ],
              caption:
                "kilo = ×1000, centi = ÷100, milli = ÷1000, micro = ÷1,000,000. E.g. 1 km = 1000 m; 1 mm = 0.001 m.",
            }),
            body: "kilo = ×1000, centi = ÷100, milli = ÷1000, micro = ÷1,000,000. E.g. 1 km = 1000 m; 1 mm = 0.001 m.",
          },
          {
            heading: "Instruments",
            figure: acctTable(
              ["Instrument", "Quantity", "Precision"],
              [
                ["Metre rule", "length", "1 mm"],
                ["Vernier calipers", "length/diameter", "0.01 mm"],
                ["Micrometer screw gauge", "small lengths", "0.01 mm"],
                ["Top-pan balance", "mass", "0.01 g"],
                ["Stopwatch", "time", "0.01 s"],
              ],
              {
                title: "Choosing instruments",
                caption:
                  "Ruler: mm precision. Vernier calipers: 0.01 mm. Micrometer screw gauge: 0.01 mm. Balance: mass to 0.01 g. Stopwatch: 0.01 s.",
              },
            ),
            body: "Ruler: mm precision. Vernier calipers: 0.01 mm. Micrometer screw gauge: 0.01 mm. Balance: mass to 0.01 g. Stopwatch: 0.01 s.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Convert 2.5 km to metres.",
          figure: graphFigure({
            x: [0, 3],
            y: [0, 3500],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1000],
                  [2, 2000],
                  [2.5, 2500],
                ],
                color: "#2563eb",
                label: "metres",
              },
            ],
            points: [{ at: [2.5, 2500], label: "2.5 km" }],
            caption: "kilometres → metres: multiply by 1000.",
          }),
          solution: "2.5 km × 1000 = 2500 m.",
        },
      },
      questions: [
        {
          id: "olphys-u11-units-measurement-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gram" },
              { id: "b", text: "Pound" },
              { id: "c", text: "Kilogram" },
              { id: "d", text: "Newton" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Kilogram",
            commonErrors: ["Gram is not the SI base unit."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 450 cm to metres.",
          figure: graphFigure({
            x: [0, 500],
            y: [0, 5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [100, 1],
                  [450, 4.5],
                ],
                color: "#2563eb",
                label: "m = cm/100",
              },
            ],
            points: [{ at: [450, 4.5], label: "450 cm" }],
            caption:
              "centi- means $\\times 0.01$: $450\\text{ cm} = 4.5\\text{ m}$.",
          }),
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
          id: "olphys-u11-units-measurement-q3",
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
          id: "olphys-u11-units-measurement-q4",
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
          id: "olphys-u11-units-measurement-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of length is the...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "centimetre" },
              { id: "b", text: "millimetre" },
              { id: "c", text: "kilometre" },
              { id: "d", text: "metre" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SI units",
                statement: "Length base unit = metre (m).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** metre",
            commonErrors: ["cm/km/mm are prefixed units, not base."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The prefix centi- means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "× 0.001" },
              { id: "b", text: "× 1,000,000" },
              { id: "c", text: "× 0.01" },
              { id: "d", text: "× 1000" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "centi = ×0.01 (1 cm = 0.01 m).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{centi} = 10^{-2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** × 0.01",
            commonErrors: ["Confusing centi with milli."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which instrument is most suitable for measuring the diameter of a thin wire?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metre rule" },
              { id: "b", text: "tape measure" },
              { id: "c", text: "vernier on a ruler" },
              { id: "d", text: "micrometer screw gauge" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Instruments",
                statement: "Micrometer: 0.01 mm resolution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "0.01\\ \\text{mm}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** micrometer screw gauge",
            commonErrors: ["Ruler resolution too coarse for thin wire."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "1 km is equal to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10,000 m" },
              { id: "b", text: "1000 m" },
              { id: "c", text: "0.001 m" },
              { id: "d", text: "100 m" },
            ],
            correctChoiceId: "b",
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
                reasoning: "Recall.",
                working: "1\\ \\text{km} = 1000\\ \\text{m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 1000 m",
            commonErrors: ["Kilo means thousand."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "SI base units are defined using...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "whichever unit is convenient" },
              {
                id: "b",
                text: "universal physical constants and phenomena so they are reproducible everywhere",
              },
              { id: "c", text: "the size of a person's hand" },
              { id: "d", text: "ancient Egyptian measures" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SI system",
                statement:
                  "Base units defined by constants → universal reproducibility.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constants}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** universal physical constants and phenomena so they are reproducible everywhere",
            commonErrors: ["SI avoids arbitrary physical artefacts."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 3.2 km to metres.",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 4500],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1000],
                  [2, 2000],
                  [3, 3000],
                  [3.2, 3200],
                ],
                color: "#2563eb",
                label: "metres",
              },
            ],
            points: [{ at: [3.2, 3200], label: "3.2 km" }],
            caption: "kilometres → metres: multiply by 1000.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "length", answer: 3200, unit: "m" }],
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
                reasoning: "kilo = ×1000.",
                working: "3.2 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 3200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3200 m",
            commonErrors: ["Misplacing decimal point."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 250 cm to metres.",
          figure: graphFigure({
            x: [0, 300],
            y: [0, 3.5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [100, 1],
                  [200, 2],
                  [250, 2.5],
                ],
                color: "#2563eb",
                label: "m = cm/100",
              },
            ],
            points: [{ at: [250, 2.5], label: "250 cm" }],
            caption:
              "centi- means $\\times 0.01$: $250\\text{ cm} = 2.5\\text{ m}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "length", answer: 2.5, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "centi = ×0.01.",
              },
            ],
            steps: [
              {
                reasoning: "centi = ÷100.",
                working: "250 \\div 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 2.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.5 m",
            commonErrors: ["Multiplying by 100."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Convert 0.075 m to millimetres.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["m → mm", "× 1000"],
              ["0.075 × 1000", "75 mm"],
            ],
            {
              title: "Prefix conversion",
              caption:
                "milli- means $\\times 10^{-3}$, so metres → millimetres multiplies by 1000.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "length", answer: 75, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "milli = ×0.001.",
              },
            ],
            steps: [
              {
                reasoning: "milli = ×1000.",
                working: "0.075 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "75 mm",
            commonErrors: ["Dividing by 1000 instead."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 4.5 kg to grams.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["kg → g", "× 1000"],
              ["4.5 × 1000", "4500 g"],
            ],
            {
              title: "Prefix conversion",
              caption:
                "kilo- means $\\times 10^{3}$: $1\\text{ kg} = 1000\\text{ g}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 4500, unit: "g" }],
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
                reasoning: "kilo = ×1000.",
                working: "4.5 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 4500",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4500 g",
            commonErrors: ["Decimal place error."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "List the seven SI base units with their symbols.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SI units",
                statement: "m, kg, s, A, K, mol, cd.",
              },
            ],
            steps: [
              {
                reasoning: "Length m, mass kg, time s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Current A, temperature K, amount mol, luminous intensity cd.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All seven stated correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).",
            commonErrors: ["Using gram instead of kilogram."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a micrometer screw gauge is more suitable than a metre rule for measuring the diameter of a wire.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Instruments",
                statement: "Finer resolution → smaller uncertainty.",
              },
            ],
            steps: [
              {
                reasoning: "Micrometer resolution 0.01 mm vs ruler ~1 mm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Smaller smallest division → smaller uncertainty (±half division).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wire diameter is small — needs fine measurement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore micrometer gives more precise result.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The micrometer reads to 0.01 mm versus about 1 mm for a ruler, so its uncertainty is much smaller — essential for a thin wire.",
            commonErrors: ["Comparing instruments without resolution."],
          },
        },
        {
          id: "olphys-u11-units-measurement-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe how to choose and use instruments to measure length, mass and time in a practical.",
          parts: [
            {
              label: "a",
              prompt: "Choose instruments for length and mass.",
              marks: 2,
            },
            { label: "b", prompt: "Describe timing measurement.", marks: 2 },
            {
              label: "c",
              prompt: "Explain unit handling in calculations.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical skills",
                statement: "Right instrument → repeat → SI units.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Length: ruler/vernier/micrometer depending on size and precision needed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mass: balance reading to 0.01 g or better.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Time: stopwatch with 0.01 s resolution, start/stop consistently.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Record units and repeat readings for reliability.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Convert all to SI base units before calculating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State final answer with correct unit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) choose by resolution: micrometer for small lengths, balance for mass (b) stopwatch for time, repeat readings (c) convert to SI units",
            commonErrors: ["Not mentioning repeats or units."],
          },
        },
      ],
    },
    {
      id: "olphys-u11-errors",
      title: "Errors and uncertainties",
      skill: "Describe random and systematic errors and how to reduce them.",
      lesson: {
        sections: [
          {
            heading: "Types of error",
            figure: acctTable(
              ["Type", "Cause", "Effect", "Fix"],
              [
                ["Random", "unpredictable", "scatter", "repeat, average"],
                [
                  "Systematic",
                  "consistent fault",
                  "all readings off",
                  "calibrate, zero",
                ],
                ["Anomalous", "mistake", "outlier", "ignore if justified"],
              ],
              {
                title: "Types of experimental error",
                caption:
                  "Random errors scatter readings; systematic errors shift every reading the same way.",
              },
            ),
            body: "| Type | Cause | Effect | Fix |\n|---|---|---|---|\n| Random | unpredictable | scatter | repeat, average |\n| Systematic | consistent fault | all readings off | calibrate, zero |\n| Anomalous | mistake | outlier | ignore if justified |",
          },
          {
            heading: "Uncertainty",
            figure: labeledFigure({
              width: 440,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 80,
                  w: 320,
                  h: 40,
                  rx: 4,
                  fill: "#f1f5f9",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                ...[
                  60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300,
                  320, 340, 360, 380,
                ].map((x) => ({
                  t: "line" as const,
                  x1: x,
                  y1: 80,
                  x2: x,
                  y2: x % 20 === 0 ? 72 : 76,
                  stroke: "#334155",
                  strokeWidth: 1,
                })),
                {
                  t: "line",
                  x1: 175,
                  y1: 40,
                  x2: 175,
                  y2: 120,
                  stroke: "#dc2626",
                  strokeWidth: 2,
                },
              ],
              labels: [
                {
                  text: "smallest division = 1 mm",
                  at: [90, 60],
                  anchor: "middle",
                },
                {
                  text: "uncertainty = ±0.5 mm",
                  at: [260, 40],
                  target: [230, 45],
                },
              ],
              caption:
                "± half the smallest division of instrument. E.g. ruler mm → ±0.5 mm. Report as value ± uncertainty.",
            }),
            body: "± half the smallest division of instrument. E.g. ruler mm → ±0.5 mm. Report as value ± uncertainty.",
          },
          {
            heading: "Improving accuracy",
            figure: acctTable(
              ["Problem", "Improvement"],
              [
                ["Random scatter", "repeat readings and average"],
                ["Coarse instrument", "use more precise instrument"],
                ["Parallax", "read scale at eye level"],
                ["Systematic offset", "calibrate / check zero error"],
              ],
              {
                title: "Better measurements",
                caption:
                  "Use more precise instruments, repeat readings, control variables, eliminate parallax (eye level).",
              },
            ),
            body: "Use more precise instruments, repeat readings, control variables, eliminate parallax (eye level).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "A ruler reads to mm. What is the uncertainty?",
          figure: labeledFigure({
            width: 440,
            height: 120,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 60,
                w: 280,
                h: 30,
                rx: 4,
                fill: "#f1f5f9",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              ...[
                80, 95, 110, 125, 140, 155, 170, 185, 200, 215, 230, 245, 260,
                275, 290, 305, 320, 335, 350, 365,
              ].map((x) => ({
                t: "line" as const,
                x1: x,
                y1: 60,
                x2: x,
                y2: x % 15 === 0 ? 54 : 57,
                stroke: "#334155",
                strokeWidth: 1,
              })),
            ],
            labels: [
              { text: "1 mm divisions", at: [100, 45], anchor: "middle" },
              { text: "±0.5 mm", at: [340, 95], target: [330, 75] },
            ],
            caption: "Half of the 1 mm smallest division gives ±0.5 mm.",
          }),
          solution: "±0.5 mm (half of 1 mm smallest division).",
        },
      },
      questions: [
        {
          id: "olphys-u11-errors-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a systematic error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Consistent offset from true value" },
              { id: "b", text: "Reading mistake" },
              { id: "c", text: "Parallax error" },
              { id: "d", text: "Random scatter" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Consistent offset from true value",
            commonErrors: ["Confusing with random."],
          },
        },
        {
          id: "olphys-u11-errors-q2",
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
          id: "olphys-u11-errors-q3",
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
          id: "olphys-u11-errors-q4",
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
          id: "olphys-u11-errors-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An example of a random error is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a zero error on the balance" },
              { id: "b", text: "reading the scale from an angle" },
              { id: "c", text: "a miscalibrated thermometer" },
              { id: "d", text: "reaction time when starting a stopwatch" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Random error",
                statement: "Unpredictable scatter, e.g. reaction time.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{reaction time}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** reaction time when starting a stopwatch",
            commonErrors: ["Zero error and miscalibration are systematic."],
          },
        },
        {
          id: "olphys-u11-errors-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The best way to reduce a systematic error is to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "repeat the reading many times" },
              { id: "b", text: "ignore the outlier" },
              {
                id: "c",
                text: "recalibrate the instrument or check for zero error",
              },
              { id: "d", text: "use a bigger sample" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Systematic error",
                statement: "Fixed by calibration/zero check, not averaging.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{calibrate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** recalibrate the instrument or check for zero error",
            commonErrors: ["Repeating does not fix a consistent offset."],
          },
        },
        {
          id: "olphys-u11-errors-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Parallax error occurs when...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "the scale is read from an angle instead of directly above",
              },
              { id: "b", text: "the reading is repeated" },
              { id: "c", text: "the unit is wrong" },
              { id: "d", text: "the instrument is too precise" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallax",
                statement: "Apparent position shift when viewed off-axis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{eye level}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** the scale is read from an angle instead of directly above",
            commonErrors: ["Fixed by reading at eye level."],
          },
        },
        {
          id: "olphys-u11-errors-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A zero error is present when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the reading fluctuates randomly" },
              { id: "b", text: "the instrument reads non-zero with no input" },
              { id: "c", text: "the instrument reads zero with no input" },
              { id: "d", text: "the scale is too small" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Zero error",
                statement: "Non-zero reading at zero input.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{zero error}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** the instrument reads non-zero with no input",
            commonErrors: ["Zero error = offset at zero."],
          },
        },
        {
          id: "olphys-u11-errors-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Averaging repeated readings mainly reduces...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero errors" },
              { id: "b", text: "random errors" },
              { id: "c", text: "calibration errors" },
              { id: "d", text: "systematic errors" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Random errors",
                statement: "Repeats average out unpredictable scatter.",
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
            finalAnswer: "**(b)** random errors",
            commonErrors: ["Systematic errors are unaffected by averaging."],
          },
        },
        {
          id: "olphys-u11-errors-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ruler graduated in mm gives a length reading of 12.4 cm. State the uncertainty of the reading in cm.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "1 mm = 0.1 cm"],
              ["uncertainty", "± half division = ±0.05 cm"],
            ],
            {
              title: "Reading uncertainty",
              caption:
                "Uncertainty $= \\pm \\frac{\\text{smallest division}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.05, unit: "cm" }],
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
                reasoning: "Smallest division = 0.1 cm.",
                working: "1\\ \\text{mm} = 0.1\\ \\text{cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Uncertainty = half division.",
                working: "\\pm 0.05",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.05 cm",
            commonErrors: ["Quoting ±0.1 cm instead of half."],
          },
        },
        {
          id: "olphys-u11-errors-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A stopwatch has divisions of 0.01 s. What is the uncertainty in a timing reading?",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "0.01 s"],
              ["uncertainty", "± 0.005 s"],
            ],
            {
              title: "Reading uncertainty",
              caption: "Uncertainty $= \\pm \\frac{0.01}{2} = \\pm 0.005$ s.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.005, unit: "s" }],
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
                reasoning: "Uncertainty = half smallest division.",
                working: "\\pm \\frac{0.01}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.005",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.005 s",
            commonErrors: ["Using the full division."],
          },
        },
        {
          id: "olphys-u11-errors-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A thermometer has smallest divisions of 0.5 °C. Calculate the uncertainty in a temperature reading.",
          figure: acctTable(
            ["Step", "Value"],
            [
              ["smallest division", "0.5 °C"],
              ["uncertainty", "± 0.25 °C"],
            ],
            {
              title: "Reading uncertainty",
              caption: "Uncertainty $= \\pm \\frac{0.5}{2} = \\pm 0.25$ °C.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 0.25, unit: "°C" }],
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
                reasoning: "Uncertainty = 0.5/2.",
                working: "\\pm 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "±0.25 °C",
            commonErrors: ["Not halving the division."],
          },
        },
        {
          id: "olphys-u11-errors-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Five mass readings are 10.1, 10.3, 10.2, 10.0 and 10.4 g. Calculate the mean and the uncertainty (half the range).",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Mass (g)", "10.1", "10.3", "10.2", "10.0", "10.4"]],
            {
              title: "Repeated mass readings",
              caption:
                "Mean $= \\frac{\\text{sum}}{5}$; uncertainty $= \\frac{\\text{max}-\\text{min}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "mean", answer: 10.2, unit: "g" },
              { label: "uncertainty", answer: 0.2, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Mean and half-range for repeats.",
              },
            ],
            steps: [
              {
                reasoning: "Mean = sum/5 = 51.0/5.",
                working: "\\text{mean} = 10.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = 10.4 - 10.0 = 0.4; half = 0.2.",
                working: "\\pm 0.2",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Report 10.2 ± 0.2 g.", marks: 1, markCode: "M" },
              { reasoning: "Correct format.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10.2 ± 0.2 g",
            commonErrors: ["Using range not half-range."],
          },
        },
        {
          id: "olphys-u11-errors-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe two ways to reduce random errors in an experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Random errors",
                statement: "Repeats, averaging, precision reduce scatter.",
              },
            ],
            steps: [
              {
                reasoning: "Take repeated readings and average them.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identify and exclude justified anomalies.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use more precise instruments / careful technique.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Repeat readings and average them to cancel random scatter; use precise instruments and careful technique to reduce the spread.",
            commonErrors: [
              "Suggesting calibration — that fixes systematic errors.",
            ],
          },
        },
        {
          id: "olphys-u11-errors-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "A student measures a length five times: 20.1, 20.3, 20.2, 20.4, 20.0 cm. The true length is about 19.7 cm. Identify the type of error and explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Systematic error",
                statement: "Consistent offset from true value.",
              },
            ],
            steps: [
              {
                reasoning: "All readings are consistently above true value.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This is a systematic error (e.g., zero error).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Repeating/averaging will not fix it — recalibrate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Systematic error — every reading is ~0.5 cm too high, likely a zero error; averaging won't help, the instrument must be recalibrated.",
            commonErrors: ["Calling it random because values vary slightly."],
          },
        },
        {
          id: "olphys-u11-errors-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe how to reduce errors in a density experiment.",
          parts: [
            { label: "a", prompt: "Identify two sources of error.", marks: 2 },
            { label: "b", prompt: "State how to reduce each.", marks: 2 },
            {
              label: "c",
              prompt: "Explain why repeat readings and unit care matter.",
              marks: 2,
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
                reasoning:
                  "Identify sources: parallax, air bubbles, instrument precision, random variation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Give a second valid source.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Reduce: read at eye level, ensure no bubbles, use vernier/micrometer, repeat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Check for zero errors and calibrate balance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Repeat readings and average to reduce random error.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Convert units carefully (cm³ to m³) and state final density with uncertainty.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) parallax/bubbles/precision/random (b) eye level, no bubbles, better instruments, repeats, zero check (c) correct unit conversion, report with uncertainty",
            commonErrors: ["Not linking each fix to an error source."],
          },
        },
        {
          id: "olphys-u11-errors-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student measures the diameter of a wire five times with a micrometer: 0.52, 0.50, 0.53, 0.51, 0.54 mm. (a) Calculate the mean diameter. (b) Calculate the uncertainty as half the range. (c) State the final result with its uncertainty.",
          figure: acctTable(
            ["Reading", "1", "2", "3", "4", "5"],
            [["Diameter (mm)", "0.52", "0.50", "0.53", "0.51", "0.54"]],
            {
              title: "Micrometer readings",
              caption:
                "Mean $= \\frac{\\text{sum}}{5}$; uncertainty $= \\frac{\\text{max}-\\text{min}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "mean diameter", answer: 0.52, unit: "mm" },
              { label: "uncertainty", answer: 0.02, unit: "mm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum of readings / number of readings.",
              },
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Uncertainty = half the range for repeats.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sum = 0.52 + 0.50 + 0.53 + 0.51 + 0.54 = 2.60; mean = 2.60/5 = 0.52 mm.",
                working: "\\frac{0.52 + 0.50 + 0.53 + 0.51 + 0.54}{5} = 0.52",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Range = 0.54 − 0.50 = 0.04 mm; uncertainty = 0.04/2 = 0.02 mm.",
                working: "\\frac{0.54 - 0.50}{2} = 0.02",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Report as 0.52 ± 0.02 mm.",
                working: "0.52 \\pm 0.02 \\text{ mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.52 mm (b) ±0.02 mm (c) 0.52 ± 0.02 mm",
            commonErrors: [
              "Quoting the full range instead of half the range.",
              "Rounding the mean to fewer significant figures than the data.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u11-measurement-notes",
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

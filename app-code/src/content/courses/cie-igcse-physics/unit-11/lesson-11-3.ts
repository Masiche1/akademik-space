import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  ivGraph,
  labeledFigure,
  measuringCylinderFigure,
  processFigure,
  seriesCircuit,
} from "../figures.ts";

/** Specific-heat apparatus: beaker of water on a heater with thermometer. */
const heaterFig = labeledFigure({
  width: 460,
  height: 290,
  shapes: [
    {
      t: "rect",
      x: 170,
      y: 90,
      w: 120,
      h: 150,
      fill: "#eff6ff",
      stroke: "#334155",
      strokeWidth: 3,
    },
    { t: "rect", x: 178, y: 160, w: 104, h: 72, fill: "#bfdbfe", opacity: 0.8 },
    {
      t: "rect",
      x: 190,
      y: 246,
      w: 80,
      h: 16,
      rx: 4,
      fill: "#cbd5e1",
      stroke: "#334155",
      strokeWidth: 2,
    },
    {
      t: "path",
      d: "M 230 240 q -10 -14 0 -26 q 10 -12 0 -24",
      stroke: "#dc2626",
      strokeWidth: 2.5,
      fill: "none",
    },
    {
      t: "path",
      d: "M 196 240 q -8 -12 0 -22 q 8 -10 0 -18",
      stroke: "#dc2626",
      strokeWidth: 2,
      fill: "none",
      opacity: 0.7,
    },
    {
      t: "rect",
      x: 225,
      y: 55,
      w: 10,
      h: 145,
      rx: 5,
      fill: "#ffffff",
      stroke: "#334155",
      strokeWidth: 2,
    },
    { t: "rect", x: 228, y: 110, w: 4, h: 80, fill: "#dc2626" },
  ],
  labels: [
    { text: "heater supplies energy Q", at: [330, 258], target: [272, 254] },
    { text: "known mass m of water", at: [80, 200], target: [180, 196] },
    {
      text: "thermometer — record temperature rise ΔT",
      at: [80, 80],
      target: [232, 80],
    },
    {
      text: "c = Q / (m ΔT)",
      at: [230, 280],
      target: [230, 276],
      anchor: "middle",
    },
  ],
  caption:
    "Specific heat capacity practical: heat a known mass and record the temperature rise.",
});

/** Zero-error correction: instrument reads 0.2 cm when the true length is zero. */
const zeroErrorFig = labeledFigure({
  width: 460,
  height: 170,
  shapes: [
    {
      t: "rect",
      x: 40,
      y: 60,
      w: 380,
      h: 30,
      rx: 4,
      fill: "#f8fafc",
      stroke: "#334155",
      strokeWidth: 2.5,
    },
    {
      t: "line",
      x1: 60,
      y1: 48,
      x2: 60,
      y2: 98,
      stroke: "#16a34a",
      strokeWidth: 3,
    },
    {
      t: "line",
      x1: 80,
      y1: 48,
      x2: 80,
      y2: 98,
      stroke: "#dc2626",
      strokeWidth: 3,
    },
  ],
  labels: [
    { text: "true zero", at: [60, 36], target: [60, 50] },
    {
      text: "instrument reads 0.2 cm at zero",
      at: [220, 30],
      target: [80, 50],
    },
    {
      text: "subtract the zero error from every reading",
      at: [230, 130],
      target: [230, 95],
      anchor: "middle",
    },
  ],
  caption:
    "A positive zero error shifts all readings high — correct by subtracting it.",
});

/** Scatter of results with one point off the trend — anomaly handling. */
const anomalyGraphFig = graphFigure({
  x: [0, 10],
  y: [0, 10],
  grid: true,
  axes: true,
  series: [
    {
      kind: "points",
      points: [
        [0, 0.2],
        [2, 2.1],
        [4, 3.9],
        [6, 6.2],
        [8, 8.1],
        [10, 9.8],
      ],
      color: "#2563eb",
      label: "results",
    },
  ],
  points: [{ at: [6, 6.2], label: "anomaly — repeat before excluding" }],
  caption:
    "A point that does not fit the trend is anomalous — check and repeat rather than deleting it.",
});

export const lessonp113: Lesson = {
  id: "ciep-u11-lesson-11-3",
  code: "11-3",
  title: "Required Practicals",
  goal: "I CAN describe standard physics practical investigations and their analysis.",
  standards: ["0655 11.3"],
  vocabulary: [
    {
      term: "Practical investigation",
      definition: "Structured experiment testing a hypothesis.",
    },
    {
      term: "Independent variable",
      definition: "Variable deliberately changed.",
    },
    { term: "Dependent variable", definition: "Variable measured." },
    { term: "Control variable", definition: "Variables kept constant." },
    { term: "Anomaly", definition: "Result not fitting pattern." },
    {
      term: "Systematic error",
      definition: "Consistent error shifting all results.",
    },
    { term: "Random error", definition: "Unpredictable scatter in results." },
    { term: "Fair test", definition: "Only independent variable changed." },
  ],
  concepts: [
    {
      id: "ciep-u11-practicals",
      title: "Core practical investigations",
      skill: "Describe standard physics practicals and analysis methods.",
      lesson: {
        sections: [
          {
            heading: "Ohm's law investigation",
            figure: ivGraph({
              caption:
                "I–V for an ohmic conductor: straight line through the origin; gradient = 1/R.",
            }),
            body: "Vary voltage, measure current through resistor.\n\nGraph I vs V → straight line through origin → R = V/I constant.\n\nVariables: V independent, I dependent, R/temp controlled.",
          },
          {
            heading: "Density investigation",
            figure: graphFigure({
              x: [0, 100],
              y: [0, 280],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 2.7, b: 0, c: 0 },
                  color: "#2563eb",
                  label: "m = ρV",
                },
              ],
              points: [{ at: [50, 135], label: "gradient = density" }],
              caption:
                "Mass vs volume for one material: the gradient equals the density ρ.",
            }),
            body: "Measure mass and volume of objects.\n\nρ = m/V. Graph m vs V → gradient = density.\n\nUse displacement method for irregular solids.",
          },
          {
            heading: "Specific heat investigation",
            figure: heaterFig,
            body: "Heat known mass, measure temp rise vs energy input.\n\nc = Q/(mΔT). Compare materials' heating rates.",
          },
        ],
        keyFormulas: [
          { name: "Density", statement: "$\\rho = \\dfrac{m}{V}$" },
          { name: "Specific heat", statement: "$c = \\dfrac{Q}{m\\Delta T}$" },
        ],
        workedExample: {
          problem:
            "In Ohm's law practical, why does graph pass through origin?",
          figure: ivGraph({
            caption:
              "At V = 0 the current must be zero — the line passes through the origin.",
          }),
          solution: "Zero voltage → zero current (no EMF, no current).",
        },
      },
      questions: [
        {
          id: "ciep-u11-practicals-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an Ohm's law practical, what is plotted on axes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P vs V" },
              { id: "b", text: "I vs V" },
              { id: "c", text: "V vs I" },
              { id: "d", text: "R vs T" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "I vs V gives gradient 1/R.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\text{ vs } V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** I vs V",
            commonErrors: ["Either order acceptable if consistent."],
          },
        },
        {
          id: "ciep-u11-practicals-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How is volume of irregular solid measured?",
          figure: measuringCylinderFigure({
            caption:
              "Volume of an irregular solid = final level − initial level.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Displacement method.",
              },
            ],
            steps: [
              { reasoning: "Water displacement.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "By water displacement — measure volume of water before and after submerging object.",
            commonErrors: ["Using ruler for irregular."],
          },
        },
        {
          id: "ciep-u11-practicals-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In density practical, what does gradient of m vs V graph represent?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density",
                statement: "Gradient = ρ = m/V.",
              },
            ],
            steps: [
              { reasoning: "m/V = density.", marks: 1, markCode: "M" },
              { reasoning: "Gradient gives ρ.", marks: 1, markCode: "M" },
              { reasoning: "Correct interpretation.", marks: 1, markCode: "A" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "Density (ρ) — since m = ρV, gradient of mass vs volume equals density.",
            commonErrors: ["Thinking gradient=volume."],
          },
        },
        {
          id: "ciep-u11-practicals-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe a practical investigation and its analysis.",
          parts: [
            {
              label: "a",
              prompt: "Choose and describe one practical.",
              marks: 3,
            },
            { label: "b", prompt: "Identify variables.", marks: 3 },
            { label: "c", prompt: "Describe data analysis.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practical",
                statement: "Investigation design+analysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Valid practical chosen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Method described.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Independent/dependent identified.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Controls stated.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Graph/calculation described.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Result interpreted.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) valid practical (b) variables (c) analysis method",
            commonErrors: ["In (b) missing control variables."],
          },
        },
        {
          id: "ciep-u11-practicals-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an Ohm's law investigation, a graph of current against voltage for an ohmic conductor is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A straight line through the origin" },
              { id: "b", text: "Horizontal" },
              { id: "c", text: "A curve" },
              { id: "d", text: "Vertical" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ohm's law",
                statement: "I ∝ V → straight line through origin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{straight line}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A straight line through the origin",
            commonErrors: [
              "Not all conductors obey Ohm's law — metal at constant temp does.",
            ],
          },
        },
        {
          id: "ciep-u11-practicals-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In an Ohm's law experiment, a resistor has $V = 6.0\\ \\text{V}$ and $I = 0.50\\ \\text{A}$. Calculate its resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "Resistance", answer: 12, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ohm's law",
                statement: "$R = \\frac{V}{I}$",
              },
            ],
            steps: [
              {
                reasoning: "$R = \\frac{6.0}{0.50}$.",
                working: "R = \\frac{6.0}{0.50}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 12 Ω.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "12 Ω",
            commonErrors: ["Inverting to get 0.083 Ω."],
          },
        },
        {
          id: "ciep-u11-practicals-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula used to calculate specific heat capacity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$c = \\frac{Q}{m\\Delta T}$",
              },
            ],
            steps: [
              {
                reasoning: "Energy ÷ (mass × temp change).",
                working: "c = \\frac{Q}{m\\Delta T}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Units J/kg/°C or J/kg/K.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$c = \\dfrac{Q}{m\\Delta T}$ — energy supplied divided by mass times temperature rise.",
            commonErrors: ["Missing the mass or temperature change term."],
          },
        },
        {
          id: "ciep-u11-practicals-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a density practical, a graph of mass against volume has a gradient equal to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Density" },
              { id: "b", text: "Pressure" },
              { id: "c", text: "Volume" },
              { id: "d", text: "Weight" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Density graph",
                statement: "Gradient of m vs V = ρ.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\rho",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Density",
            commonErrors: ["Gradient is density, not volume."],
          },
        },
        {
          id: "ciep-u11-practicals-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object has mass 200 g and volume 50 cm³. Calculate its density.",
          response: {
            type: "numeric",
            parts: [{ label: "Density", answer: 4, unit: "g/cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = \\frac{m}{V}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\rho = \\frac{200}{50}$.",
                working: "\\rho = \\frac{200}{50}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 g/cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 g/cm³",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "ciep-u11-practicals-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the procedure for investigating Ohm's law with a variable resistor.",
          figure: seriesCircuit({
            caption:
              "Ohm's law circuit: battery, variable resistor, ammeter and voltmeter across the resistor.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Ohm's law practical",
                statement: "Vary V, measure I, keep R and T constant.",
              },
            ],
            steps: [
              {
                reasoning: "Circuit: supply, ammeter, voltmeter, resistor.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vary voltage with variable resistor/potentiometer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Record pairs of V and I; repeat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Plot I vs V — straight line through origin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Connect a resistor in series with an ammeter and a voltmeter across it and a variable power supply; vary the voltage, record current for each voltage (repeating readings), and plot current against voltage to obtain a straight line through the origin.",
            commonErrors: ["Not controlling temperature of resistor."],
          },
        },
        {
          id: "ciep-u11-practicals-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a specific heat capacity experiment, specific heat capacity $c$ equals...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{V}{I}$" },
              { id: "b", text: "$\\frac{m}{V}$" },
              { id: "c", text: "$\\frac{Q}{m\\Delta T}$" },
              { id: "d", text: "$m\\Delta T$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$c = Q/(m\\Delta T)$",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\frac{Q}{m\\Delta T}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $\\frac{Q}{m\\Delta T}$",
            commonErrors: ["Confusing with density formula."],
          },
        },
        {
          id: "ciep-u11-practicals-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A heater supplies 1200 J of energy to 0.5 kg of water, raising its temperature by 40 K. Calculate the specific heat capacity of water.",
          response: {
            type: "numeric",
            parts: [{ label: "Specific heat", answer: 60, unit: "J/kg/K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Specific heat",
                statement: "$c = \\frac{Q}{m\\Delta T}$",
              },
            ],
            steps: [
              {
                reasoning: "$c = \\frac{1200}{0.5 \\times 40}$.",
                working: "c = \\frac{1200}{20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 60 J/kg/K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60 J/kg/K",
            commonErrors: ["Multiplying instead of dividing correctly."],
          },
        },
        {
          id: "ciep-u11-practicals-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "In an Ohm's law practical, which variable should be kept constant?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Current" },
              { id: "b", text: "Voltage" },
              { id: "c", text: "Temperature of the resistor" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement: "Control temperature so R stays constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{temperature}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Temperature of the resistor",
            commonErrors: [
              "Voltage is the independent variable — it's varied.",
            ],
          },
        },
        {
          id: "ciep-u11-practicals-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two objects are tested for density. Object A: mass 180 g, volume 60 cm³. Object B: mass 350 g, volume 100 cm³. Calculate the density of each and state which is denser. Give both densities.",
          response: {
            type: "numeric",
            parts: [
              { label: "A", answer: 3, unit: "g/cm^3" },
              { label: "B", answer: 3.5, unit: "g/cm^3" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = \\frac{m}{V}$",
              },
            ],
            steps: [
              {
                reasoning: "A: 180/60 = 3 g/cm³.",
                working: "\\frac{180}{60} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "B: 350/100 = 3.5 g/cm³.",
                working: "\\frac{350}{100} = 3.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "B denser (3.5 > 3.0).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A = 3 g/cm³, B = 3.5 g/cm³; B is denser",
            commonErrors: ["Comparing masses instead of densities."],
          },
        },
        {
          id: "ciep-u11-practicals-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "An I–V graph passing through the origin for a metal filament at constant temperature shows...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Resistance increases with voltage" },
              { id: "b", text: "The filament melts" },
              { id: "c", text: "No current flows" },
              {
                id: "d",
                text: "Constant resistance — the conductor obeys Ohm's law",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ohm's law",
                statement: "Linear I–V → constant R.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant } R",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Constant resistance — the conductor obeys Ohm's law",
            commonErrors: ["Curved I–V would indicate non-ohmic behaviour."],
          },
        },
        {
          id: "ciep-u11-practicals-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe standard practical investigations and their analysis.",
          parts: [
            {
              label: "a",
              prompt: "Describe the Ohm's law investigation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the density investigation.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe the specific heat capacity investigation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Practicals",
                statement: "Ohm, density, specific heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Vary V, measure I; I–V graph straight line.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Variables: V independent, I dependent.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Measure m and V of objects.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "ρ = m/V or gradient of m–V graph.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Heat known mass, measure ΔT vs energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$c = Q/(m\\Delta T)$; compare materials.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) I vs V straight line (b) ρ=m/V (c) c=Q/mΔT",
            commonErrors: [
              "In (a) plotting V vs I instead of stating gradient relation.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u11-error-analysis",
      title: "Errors and evaluation",
      skill: "Identify error types and evaluate experimental validity.",
      lesson: {
        sections: [
          {
            heading: "Error types",
            figure: acctTable(
              ["Error type", "Effect", "Fix"],
              [
                [
                  "Systematic",
                  "Consistent shift in all readings",
                  "Calibrate / correct zero error",
                ],
                [
                  "Random",
                  "Unpredictable scatter around the mean",
                  "More repeats",
                ],
                [
                  "Human",
                  "Parallax, reaction time",
                  "Better technique / training",
                ],
                ["Instrument", "Resolution limits", "Use a finer instrument"],
              ],
              { caption: "Each error type shifts results in a different way." },
            ),
            body: "- **Systematic**: consistent shift (zero error, calibration)\n- **Random**: unpredictable scatter\n- **Human**: parallax, reaction time\n- **Instrument**: resolution limits",
          },
          {
            heading: "Evaluation",
            figure: processFigure(
              [
                {
                  title: "Reliability",
                  subtitle: "do repeat measurements agree?",
                },
                {
                  title: "Validity",
                  subtitle: "did we measure the intended quantity?",
                },
                {
                  title: "Accuracy",
                  subtitle: "are results close to the true value?",
                },
                {
                  title: "Improve",
                  subtitle: "more repeats, better instruments, controls",
                },
              ],
              {
                layout: "row",
                caption:
                  "Evaluate an experiment on three axes before trusting its result.",
              },
            ),
            body: "Assess: reliability (repeats agree?), validity (measured what intended?), accuracy (close to true?).\n\nImprove: more repeats, better instruments, control variables.",
          },
          {
            heading: "Anomalies",
            figure: anomalyGraphFig,
            body: "Results not fitting trend — repeat measurement; if persists, investigate cause (equipment fault, misreading).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "All readings 0.2 cm too high — what error?",
          figure: zeroErrorFig,
          solution: "Systematic error — likely zero error on instrument.",
        },
      },
      questions: [
        {
          id: "ciep-u11-error-analysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a systematic error?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No error" },
              { id: "b", text: "Random scatter" },
              { id: "c", text: "Consistent shift in all readings" },
              { id: "d", text: "Human mistake" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Systematic",
                statement: "Consistent shift.",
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
            finalAnswer: "**(c)** Consistent shift in all readings",
            commonErrors: ["Confusing with random."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can systematic errors be reduced?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement: "Calibration/zero check.",
              },
            ],
            steps: [
              { reasoning: "Calibrate/zero check.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Calibrate instruments, check for zero error, use standard references.",
            commonErrors: ["Repeating won't fix systematic."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between random and systematic errors with examples.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Errors",
                statement: "Random=scatter; systematic=shift.",
              },
            ],
            steps: [
              { reasoning: "Random: unpredictable.", marks: 1, markCode: "M" },
              { reasoning: "Systematic: consistent.", marks: 1, markCode: "M" },
              { reasoning: "Examples given.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Random errors scatter unpredictably (reaction time); systematic errors shift all readings consistently (zero error, miscalibration).",
            commonErrors: ["Not giving examples."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Evaluate an experiment's reliability and validity.",
          parts: [
            { label: "a", prompt: "Define reliability.", marks: 3 },
            { label: "b", prompt: "Define validity.", marks: 3 },
            { label: "c", prompt: "Suggest improvements.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Reliability=repeats; validity=measures intended.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Repeatability.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Consistent results.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Measuring intended.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Fair test.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "More repeats.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Better instruments.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) repeatable results (b) measures intended (c) improvements",
            commonErrors: ["Swapping reliability/validity."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A reliable experiment is one where...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repeat measurements give consistent results" },
              { id: "b", text: "The apparatus is expensive" },
              { id: "c", text: "The result is correct" },
              { id: "d", text: "No errors exist" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliability",
                statement: "Repeatable/consistent results.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{repeatable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Repeat measurements give consistent results",
            commonErrors: ["Reliable ≠ necessarily accurate."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mean of the readings 2.31, 2.29 and 2.30 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 2.3, unit: "cm" }],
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
                reasoning: "6.90 ÷ 3.",
                working: "\\frac{6.90}{3}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.30 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2.30 cm",
            commonErrors: ["Sum error."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give one example of a random error in a practical.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Random error",
                statement: "Unpredictable variation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Example: reaction time, parallax variation, uneven heating.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Unpredictable in direction/magnitude.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Any valid example, e.g. human reaction time when starting/stopping a stopwatch, or slight variations in reading a scale — unpredictable scatter in results.",
            commonErrors: [
              "Giving a systematic error example like zero error.",
            ],
          },
        },
        {
          id: "ciep-u11-error-analysis-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An anomaly is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A systematic error" },
              {
                id: "b",
                text: "A result that does not fit the pattern of the others",
              },
              { id: "c", text: "The smallest reading" },
              { id: "d", text: "The mean value" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anomaly",
                statement: "Outlier not fitting trend.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{outlier}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A result that does not fit the pattern of the others",
            commonErrors: ["An anomaly isn't necessarily a named error type."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ruler has a zero error of +0.2 cm (it reads 0.2 cm when the true length is zero). A measured length reads 4.7 cm. What is the true length?",
          figure: zeroErrorFig,
          response: {
            type: "numeric",
            parts: [{ label: "True length", answer: 4.5, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Zero error",
                statement: "Subtract zero error from reading.",
              },
            ],
            steps: [
              {
                reasoning: "4.7 − 0.2.",
                working: "4.7 - 0.2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4.5 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4.5 cm",
            commonErrors: ["Adding 0.2 instead of subtracting."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between reliability and validity in an experiment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reliability/validity",
                statement:
                  "Reliable = repeatable; valid = measures what intended.",
              },
            ],
            steps: [
              {
                reasoning: "Reliability = consistent repeat results.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Validity = measures the intended quantity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fair test needed for validity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distinguish the two clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reliability means repeated measurements give consistent results; validity means the experiment actually measures what it is intended to measure — requiring a fair test with controlled variables.",
            commonErrors: ["Swapping the two terms."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Parallax error is an example of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A systematic error" },
              { id: "b", text: "An instrument resolution limit" },
              { id: "c", text: "A human error" },
              { id: "d", text: "A random scatter only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Parallax",
                statement: "Human viewing error.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{human}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** A human error",
            commonErrors: [
              "Parallax comes from viewing angle — human, not instrument.",
            ],
          },
        },
        {
          id: "ciep-u11-error-analysis-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mean of five readings: 10.1, 10.3, 10.2, 10.4 and 10.2 cm.",
          response: {
            type: "numeric",
            parts: [{ label: "Mean", answer: 10.24, unit: "cm" }],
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
                reasoning: "51.2 ÷ 5.",
                working: "\\frac{51.2}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10.24 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10.24 cm",
            commonErrors: ["Sum or division error."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "To improve the precision of a measurement, a student should...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change the units" },
              {
                id: "b",
                text: "Take more repeat readings and use a more precise instrument",
              },
              { id: "c", text: "Ignore anomalies" },
              { id: "d", text: "Use a smaller sample" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Precision",
                statement: "Repeats + finer resolution.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{repeats/instrument}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Take more repeat readings and use a more precise instrument",
            commonErrors: ["Changing units doesn't improve precision."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Readings of a length are 5.0, 5.2, 4.9, 5.1 and 5.0 cm. Calculate the mean and uncertainty (half the range). Give both answers.",
          figure: acctTable(
            ["Trial", "1", "2", "3", "4", "5"],
            [["Length / cm", "5.0", "5.2", "4.9", "5.1", "5.0"]],
            {
              title: "Five length readings",
              caption: "Mean = 5.04 cm; uncertainty = half range.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Mean", answer: 5.04, unit: "cm" },
              { label: "Uncertainty", answer: 0.15, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mean and uncertainty",
                statement: "Mean = Σx/n; uncertainty = half range.",
              },
            ],
            steps: [
              {
                reasoning: "Mean = 25.2/5 = 5.04 cm.",
                working: "\\frac{25.2}{5} = 5.04",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Range = 5.2 − 4.9 = 0.3; half = 0.15 cm.",
                working: "\\frac{5.2 - 4.9}{2} = 0.15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Report 5.04 ± 0.15 cm.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5.04 ± 0.15 cm",
            commonErrors: ["Using full range."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A fair test requires that...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Results are predicted first" },
              { id: "b", text: "All variables are changed" },
              { id: "c", text: "No measurements are taken" },
              { id: "d", text: "Only the independent variable is changed" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fair test",
                statement: "Only IV changed; controls constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{only IV}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Only the independent variable is changed",
            commonErrors: ["Changing multiple variables invalidates the test."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Evaluate an experimental investigation for errors and validity.",
          parts: [
            {
              label: "a",
              prompt: "Identify the main types of error with examples.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe how to handle anomalous results.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Evaluate reliability and validity and suggest improvements.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaluation",
                statement: "Error types; anomalies; reliability/validity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Systematic: zero/calibration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Random: scatter/reaction time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Human: parallax.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Check if fits trend.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat measurement to verify.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Exclude only if justified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Reliability=repeats; validity=intended measure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Suggest improvements (repeats, instruments, controls).",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) systematic/random/human errors (b) check+repeat anomalies (c) evaluate reliability/validity+improve",
            commonErrors: ["In (b) deleting anomalies without checking."],
          },
        },
        {
          id: "ciep-u11-error-analysis-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows current $I$ against voltage $V$ for a metal resistor. Four points lie close to a straight line through the origin; point P does not fit the trend. (a) Identify the anomalous result and explain what the student should do about it. (b) Calculate the resistance of the resistor from the graph.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 6],
            grid: true,
            axes: true,
            series: [
              {
                kind: "fn",
                fn: { name: "linear", a: 0.5, b: 0, c: 0 },
                color: "#2563eb",
                label: "expected trend",
              },
            ],
            points: [
              { at: [2, 1.0], label: "" },
              { at: [4, 2.1], label: "" },
              { at: [6, 0.6], label: "P — anomaly" },
              { at: [8, 4.1], label: "" },
              { at: [10, 4.9], label: "" },
            ],
            caption:
              "I–V graph: four points follow I = 0.5V; point P is anomalous.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Identify the anomaly and say how to handle it.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the resistance from the graph.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Anomaly + Ohm's law",
                statement:
                  "Anomalies should be repeated before exclusion; R = V/I = 1/gradient.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Point P (V = 6 V, I ≈ 0.6 A) does not fit the straight-line trend.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Repeat the measurement at V = 6 V; exclude it only if the repeat also fails.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "R = 1/gradient = 1/0.5.",
                working: "\\frac{1}{0.5} = 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) P is anomalous — repeat before excluding (b) R = 2 Ω",
            commonErrors: [
              "Deleting the anomaly without repeating, or using 0.5 Ω (gradient instead of 1/gradient).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u11-practical-notes",
      title: "Practical skills and errors — revision notes",
      summary: "Practical investigations, error types, evaluation.",
      sections: [
        {
          heading: "Key facts",
          body: "Variables: independent/dependent/control. Systematic=shift, random=scatter. Reliability=repeats, validity=intended measure.",
        },
        {
          heading: "Exam technique",
          body: "- Fair test: only IV changes.\n- Graph gradient often = physical quantity.\n- Always evaluate errors.",
        },
      ],
    },
  ],
};

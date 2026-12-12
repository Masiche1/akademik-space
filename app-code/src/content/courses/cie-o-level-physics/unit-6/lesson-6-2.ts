import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  labeledFigure,
  line,
  parallelCircuit,
  seriesCircuit,
} from "../figures.ts";

export const lessonp62: Lesson = {
  id: "olphys-u6-lesson-6-2",
  code: "6-2",
  title: "Electric Circuits",
  goal: "I CAN analyse series and parallel circuits and apply circuit laws.",
  standards: ["5054 6.2"],
  vocabulary: [
    {
      term: "Series circuit",
      definition: "Components in single path — same current.",
    },
    {
      term: "Parallel circuit",
      definition: "Components on separate branches — same voltage.",
    },
    {
      term: "Potential difference (V)",
      definition: "Voltage — energy per charge (volt).",
    },
    { term: "Current (I)", definition: "Charge flow rate (ampere = C/s)." },
    {
      term: "Resistance (R)",
      definition: "Opposition to current: R = V/I (ohm).",
    },
    {
      term: "Ohm's law",
      definition: "V = IR for ohmic conductor at constant temp.",
    },
    { term: "Fuse", definition: "Safety device melting at excess current." },
    {
      term: "Circuit breaker",
      definition: "Switches off at excess current — resettable.",
    },
  ],
  concepts: [
    {
      id: "olphys-u6-series-parallel",
      title: "Series and parallel circuits",
      skill: "Analyse circuit configurations and apply circuit laws.",
      lesson: {
        sections: [
          {
            heading: "Series circuit",
            figure: seriesCircuit({
              top: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
              ],
              caption: "Series circuit rules.",
            }),
            body: "Single path — current same everywhere.\n\n- **Current**: same through all components\n- **Voltage**: shared — total V = sum of component Vs\n- **Resistance**: total = sum of resistances",
          },
          {
            heading: "Parallel circuit",
            figure: parallelCircuit({
              branches: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
              ],
              caption: "Parallel circuit rules.",
            }),
            body: "Separate branches — voltage same across each.\n\n- **Voltage**: same across all branches\n- **Current**: total = sum of branch currents\n- **Resistance**: total less than smallest branch",
          },
          {
            heading: "Household wiring",
            figure: parallelCircuit({
              branches: [
                { type: "lamp", label: "lamp" },
                { type: "resistor", label: "heater" },
              ],
              cells: 1,
              caption: "Household appliances are wired in parallel.",
            }),
            body: "Appliances in parallel — each gets full mains voltage, independent switching.\n\nFuses/breakers in series protect against overload.",
          },
        ],
        keyFormulas: [
          { name: "Ohm's law", statement: "$V = IR$" },
          { name: "Series R", statement: "$R_{total} = R_1 + R_2 + \\dots$" },
          {
            name: "Parallel 1/R",
            statement:
              "$\\dfrac{1}{R_{total}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dots$",
          },
        ],
        workedExample: {
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "10 Ω" },
              { type: "resistor", label: "10 Ω" },
            ],
            caption: "Parallel resistance.",
          }),
          problem: "Two 10 Ω resistors in parallel. Total resistance?",
          solution: "1/R = 1/10 + 1/10 = 2/10 → R = 5 Ω.",
        },
      },
      questions: [
        {
          id: "olphys-u6-series-parallel-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a series circuit, what is the same through all components?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Voltage" },
              { id: "b", text: "Resistance" },
              { id: "c", text: "Power" },
              { id: "d", text: "Current" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Series", statement: "Same current." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\text{ same}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Current",
            commonErrors: ["Series: same I, shared V."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the same across parallel branches?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Parallel",
                statement: "Same voltage.",
              },
            ],
            steps: [
              { reasoning: "Voltage same.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Potential difference (voltage) — same across all branches.",
            commonErrors: ["Confusing with series."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two 20 Ω resistors in series. Total resistance and current if V=12V?",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "20 Ω" },
              { type: "resistor", label: "20 Ω" },
            ],
            caption: "Series resistors across 12 V.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Series", statement: "R=R₁+R₂; I=V/R." },
            ],
            steps: [
              { reasoning: "R = 20+20 = 40 Ω.", marks: 1, markCode: "M" },
              { reasoning: "I = 12/40 = 0.3 A.", marks: 1, markCode: "M" },
              { reasoning: "Correct values.", marks: 1, markCode: "A" },
              { reasoning: "Units Ω, A.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "R = 40 Ω, I = 0.3 A",
            commonErrors: ["Using parallel formula for series."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare series and parallel circuits.",
          parts: [
            { label: "a", prompt: "Current behaviour.", marks: 3 },
            { label: "b", prompt: "Voltage behaviour.", marks: 3 },
            { label: "c", prompt: "Resistance calculation.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Circuits",
                statement:
                  "Series: same I; parallel: same V; R formulas differ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Series: same I.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Parallel: splits.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Series: shared V.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Parallel: same V.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Series: sum.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Parallel: reciprocal.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) series same I (b) parallel same V (c) series sum/parallel reciprocal",
            commonErrors: ["Swapping I and V rules."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a parallel circuit, what is the same across all branches?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Resistance" },
              { id: "b", text: "Power" },
              { id: "c", text: "Voltage" },
              { id: "d", text: "Current" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Parallel",
                statement: "Same voltage across branches.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V \\text{ same}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Voltage",
            commonErrors: ["Parallel: same V, current splits."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three resistors of 4 Ω, 6 Ω and 12 Ω are connected in series. Calculate the total resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "total resistance", answer: 22, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Series R",
                statement: "R_total = R1 + R2 + R3.",
              },
            ],
            steps: [
              {
                reasoning: "R = 4 + 6 + 12.",
                working: "R = 4 + 6 + 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 22 Ω.",
                working: "R = 22 \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "22 Ω",
            commonErrors: ["Using the reciprocal formula for series."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two identical resistors are connected in parallel. The total resistance is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "four times the resistance of one" },
              { id: "b", text: "twice the resistance of one" },
              { id: "c", text: "half the resistance of one" },
              { id: "d", text: "the same as one resistor" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel",
                statement: "Two equal R in parallel → R/2.",
              },
            ],
            steps: [
              {
                reasoning: "1/R = 1/R + 1/R → R_total = R/2.",
                working: "R_{\\text{total}} = \\frac{R}{2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Half the resistance of one",
            commonErrors: ["Doubling instead of halving."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "If one bulb in a series circuit blows ( filament breaks ), what happens to the other bulbs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They all go out" },
              { id: "b", text: "They continue to glow normally" },
              { id: "c", text: "They glow brighter" },
              { id: "d", text: "Only the nearest one goes out" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Series",
                statement: "One break → open circuit → all stop.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{series break stops all}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** They all go out",
            commonErrors: ["Thinking like parallel where others stay lit."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "State why fuses and circuit breakers are connected in series with the appliances they protect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Safety",
                statement:
                  "Protection device must carry full current and break the circuit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In series the device carries the full circuit current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If it melts/switches, it opens the whole circuit protecting appliances.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "In series the fuse carries the full current and can break the entire circuit when it melts.",
            commonErrors: [
              "Saying protection works in parallel — it would not see full current.",
            ],
          },
        },
        {
          id: "olphys-u6-series-parallel-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 12 Ω resistor and a 4 Ω resistor are connected in parallel across a 12 V supply. (a) Calculate the total resistance. (b) Calculate the total current drawn from the supply.",
          response: {
            type: "numeric",
            parts: [
              { label: "total resistance", answer: 3, unit: "Ω" },
              { label: "total current", answer: 4, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel + Ohm",
                statement: "1/R = 1/R1 + 1/R2; I = V/R.",
              },
            ],
            steps: [
              {
                reasoning: "1/R = 1/12 + 1/4 = 1/3 → R = 3 Ω.",
                working:
                  "\\frac{1}{R} = \\frac{1}{12} + \\frac{1}{4} = \\frac{1}{3};\\ R = 3 \\Omega",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I = V/R = 12/3.",
                working: "I = \\frac{12}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I = 4 A.",
                working: "I = 4 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "R = 3 Ω, I = 4 A",
            commonErrors: ["Adding 12 + 4 for parallel resistance."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Three identical 6 Ω bulbs are connected in parallel across a 12 V supply. (a) Calculate the current through each bulb. (b) Calculate the total current from the supply.",
          response: {
            type: "numeric",
            parts: [
              { label: "current per bulb", answer: 2, unit: "A" },
              { label: "total current", answer: 6, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel",
                statement:
                  "Same V across branches; I_total = sum of branch currents.",
              },
            ],
            steps: [
              {
                reasoning: "Each bulb: I = V/R = 12/6 = 2 A.",
                working: "I_{\\text{bulb}} = \\frac{12}{6} = 2 \\text{ A}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total current = 2 + 2 + 2.",
                working: "I_{\\text{total}} = 3 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 6 A.",
                working: "I_{\\text{total}} = 6 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 A per bulb, 6 A total",
            commonErrors: [
              "Dividing voltage between bulbs — parallel keeps V same.",
            ],
          },
        },
        {
          id: "olphys-u6-series-parallel-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two identical bulbs are connected in series across a 12 V supply and a voltmeter reads 6 V across each bulb. Explain these readings.",
          figure: seriesCircuit({
            top: [
              { type: "lamp", label: "6 V" },
              { type: "lamp", label: "6 V" },
            ],
            caption: "Two bulbs in series across 12 V.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Explain why each bulb has only 6 V.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the bulbs are equally bright.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Series",
                statement:
                  "Voltage shared equally between identical resistances; same current.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "In series the supply voltage is shared between components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Identical bulbs share equally → 6 V each.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Same current flows through both bulbs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Equal resistance and current → equal power → equal brightness.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) voltage shared equally → 6 V each (b) same current and resistance → equal brightness",
            commonErrors: [
              "Saying each bulb should get 12 V — that is parallel.",
            ],
          },
        },
        {
          id: "olphys-u6-series-parallel-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Two 10 Ω resistors are connected in parallel. The total resistance is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 Ω" },
              { id: "b", text: "5 Ω" },
              { id: "c", text: "100 Ω" },
              { id: "d", text: "10 Ω" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel",
                statement: "Two equal R → R/2.",
              },
            ],
            steps: [
              {
                reasoning: "R/2 = 10/2.",
                working: "R_{\\text{total}} = \\frac{10}{2} = 5 \\Omega",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 5 Ω",
            commonErrors: ["Adding resistances — that gives 20 Ω for series."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 2 Ω resistor and a 6 Ω resistor are connected in parallel. Calculate the total resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "total resistance", answer: 1.5, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel R",
                statement: "1/R = 1/R1 + 1/R2.",
              },
            ],
            steps: [
              {
                reasoning: "1/R = 1/2 + 1/6 = 2/3 → R = 3/2.",
                working:
                  "\\frac{1}{R} = \\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3};\\ R = 1.5 \\Omega",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "R = 1.5 Ω.",
                working: "R = 1.5 \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.5 Ω",
            commonErrors: ["Adding 2 + 6 = 8 Ω — wrong rule for parallel."],
          },
        },
        {
          id: "olphys-u6-series-parallel-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A torch has two bulbs connected in series. Explain why the bulbs glow less brightly when a third identical bulb is added in series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Series",
                statement:
                  "More series resistance → less current → less power per bulb.",
              },
            ],
            steps: [
              {
                reasoning: "Adding a bulb increases total series resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With the same battery voltage, current decreases (I = V/R).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Lower current means each bulb dissipates less power (P = I²R) → dimmer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Extra series resistance reduces the current, so each bulb gets less power and glows dimmer.",
            commonErrors: [
              "Saying voltage increases — voltage stays the same.",
            ],
          },
        },
        {
          id: "olphys-u6-series-parallel-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Household appliances are wired in parallel mainly because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "each appliance gets the full mains voltage and works independently",
              },
              { id: "b", text: "it prevents all fuses from blowing" },
              { id: "c", text: "it uses less cable" },
              { id: "d", text: "it makes the current smaller" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Household wiring",
                statement: "Parallel: full voltage, independent operation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{full } V, \\text{ independent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Each appliance gets the full mains voltage and works independently",
            commonErrors: ["Saying it saves energy — it saves functionality."],
          },
        },
      ],
    },
    {
      id: "olphys-u6-electric-power",
      title: "Electrical power and safety",
      skill: "Calculate electrical power and describe safety features.",
      lesson: {
        sections: [
          {
            heading: "Power formulas",
            figure: labeledFigure({
              width: 430,
              height: 210,
              shapes: [
                {
                  t: "rect",
                  x: 80,
                  y: 85,
                  w: 160,
                  h: 50,
                  rx: 8,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                line(70, 110, 360, 110, "#dc2626", 3),
              ],
              labels: [
                { text: "230 V, 5 A", at: [160, 45], anchor: "middle" },
                { text: "P=VI", at: [380, 110], target: [250, 110] },
              ],
              caption: "P = VI = 230 × 5 = 1150 W.",
            }),
            body: "**P = IV = I²R = V²/R**\n\n- P in watts (W), I in amps, V in volts\n- Energy = P × t (joules or kWh)",
          },
          {
            heading: "Safety devices",
            figure: seriesCircuit({
              top: [
                { type: "fuse", label: "fuse" },
                { type: "resistor", label: "appliance" },
              ],
              caption: "Fuse protects against excessive current.",
            }),
            body: "- **Fuse**: thin wire melts at excess current — one-time use\n- **Circuit breaker**: switches off, resettable\n- **Earth wire**: safety path for fault current\n- **Double insulation**: no earth needed (plastic casing)",
          },
          {
            heading: "Mains supply",
            figure: parallelCircuit({
              branches: [
                { type: "resistor", label: "socket" },
                { type: "lamp", label: "light" },
              ],
              caption: "Mains appliances share 230 V.",
            }),
            body: "UK mains: 230 V, 50 Hz. Three wires: live (brown), neutral (blue), earth (green/yellow).\n\nLive at 230 V relative to neutral/earth.",
          },
        ],
        keyFormulas: [
          { name: "Power", statement: "$P = IV = I^2R = \\dfrac{V^2}{R}$" },
        ],
        workedExample: {
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["P", "1150 W"],
              ["t", "2 h"],
              ["E", "2.3 kWh"],
            ],
            { caption: "Energy used." },
          ),
          problem: "A 230 V appliance draws 5 A. Power and energy in 2 hours?",
          solution:
            "P = IV = 230×5 = 1150 W. Energy = 1.15 kW × 2 h = 2.3 kWh.",
        },
      },
      questions: [
        {
          id: "olphys-u6-electric-power-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for electrical power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P = IV" },
              { id: "b", text: "P = V/I" },
              { id: "c", text: "P = I/R" },
              { id: "d", text: "P = V²I" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = IV." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = IV",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** P = IV",
            commonErrors: ["Inverting to V/I."],
          },
        },
        {
          id: "olphys-u6-electric-power-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a fuse do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fuse",
                statement: "Melts at excess current.",
              },
            ],
            steps: [
              { reasoning: "Melts/protects.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A fuse melts when current exceeds safe level, breaking the circuit to prevent damage/fire.",
            commonErrors: ["Saying 'slows current' — melts."],
          },
        },
        {
          id: "olphys-u6-electric-power-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 100 W bulb runs for 5 hours. Energy used in kWh?",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Power", "100 W"],
              ["Time", "5 h"],
              ["Energy", "0.5 kWh"],
            ],
            { title: "Energy use", caption: "E = Pt." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement: "E = Pt = 0.1 kW × 5 h.",
              },
            ],
            steps: [
              { reasoning: "Convert 100W to 0.1 kW.", marks: 1, markCode: "M" },
              { reasoning: "E = 0.1 × 5 = 0.5 kWh.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit kWh.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "0.5 kWh",
            commonErrors: ["Not converting W to kW."],
          },
        },
        {
          id: "olphys-u6-electric-power-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain electrical power and safety features.",
          parts: [
            { label: "a", prompt: "Power formulas.", marks: 3 },
            { label: "b", prompt: "Explain fuse function.", marks: 3 },
            { label: "c", prompt: "Describe mains wiring colours.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Power/safety",
                statement: "P=IV; fuse melts; live/neutral/earth.",
              },
            ],
            steps: [
              { part: "a", reasoning: "P=IV basic.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "P=I²R=V²/R.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Melts at excess I.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Breaks circuit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Prevents fire.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Live brown 230V.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Neutral blue.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Earth green/yellow.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) P=IV=I²R=V²/R (b) fuse melts (c) live/neutral/earth",
            commonErrors: ["In (c) wrong colours."],
          },
        },
        {
          id: "olphys-u6-electric-power-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The unit of electrical energy used on electricity bills is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the joule" },
              { id: "b", text: "the watt" },
              { id: "c", text: "the ampere-hour only" },
              { id: "d", text: "the kilowatt-hour" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy unit",
                statement: "kWh used for billing.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{kWh}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The kilowatt-hour",
            commonErrors: ["Confusing power (watt) with energy (kWh)."],
          },
        },
        {
          id: "olphys-u6-electric-power-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 12 V battery delivers a current of 3 A. Calculate the power output.",
          response: {
            type: "numeric",
            parts: [{ label: "power", answer: 36, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = IV." },
            ],
            steps: [
              {
                reasoning: "P = 12 × 3.",
                working: "P = 12 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 36 W.",
                working: "P = 36 \\text{ W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "36 W",
            commonErrors: ["Dividing V by I instead of multiplying."],
          },
        },
        {
          id: "olphys-u6-electric-power-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A current of 2 A flows through a 4 Ω resistor. Calculate the power dissipated in the resistor. ($P = I^2R$)",
          response: {
            type: "numeric",
            parts: [{ label: "power", answer: 16, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = I²R." },
            ],
            steps: [
              {
                reasoning: "P = 2² × 4 = 4 × 4.",
                working: "P = 2^2 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 16 W.",
                working: "P = 16 \\text{ W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 W",
            commonErrors: ["Using P = IR instead of I²R."],
          },
        },
        {
          id: "olphys-u6-electric-power-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The mains supply voltage in the UK is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "110 V" },
              { id: "b", text: "400 V only" },
              { id: "c", text: "12 V" },
              { id: "d", text: "230 V" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "fact", name: "Mains", statement: "230 V, 50 Hz." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "230 \\text{ V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 230 V",
            commonErrors: ["Confusing with battery voltages like 12 V."],
          },
        },
        {
          id: "olphys-u6-electric-power-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the function of the earth wire in a mains plug.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Earth wire",
                statement: "Safety path carrying fault current to earth.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Provides a low-resistance path to earth for fault current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Blows the fuse/breaker and prevents live parts becoming dangerous.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The earth wire provides a safety path to earth for fault current, causing the fuse to blow if a live wire touches the casing.",
            commonErrors: [
              "Saying earth wire carries normal current — it only carries fault current.",
            ],
          },
        },
        {
          id: "olphys-u6-electric-power-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 2.0 kW electric kettle is used for 15 minutes. Calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [{ label: "energy", answer: 0.5, unit: "kWh" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement: "E = Pt with P in kW and t in hours.",
              },
            ],
            steps: [
              {
                reasoning: "Convert time: 15 min = 0.25 h.",
                working: "t = \\frac{15}{60} = 0.25 \\text{ h}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "E = 2.0 × 0.25.",
                working: "E = 2.0 \\times 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 0.5 kWh.",
                working: "E = 0.5 \\text{ kWh}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.5 kWh",
            commonErrors: ["Using 15 hours instead of converting to 0.25 h."],
          },
        },
        {
          id: "olphys-u6-electric-power-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 60 W bulb is connected to the 230 V mains. (a) Calculate the current through the bulb. (b) Calculate the resistance of the bulb filament.",
          response: {
            type: "numeric",
            parts: [
              { label: "current", answer: 0.26, tolerance: 0.01, unit: "A" },
              { label: "resistance", answer: 882, tolerance: 5, unit: "Ω" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P=IV; R=V²/P",
                statement: "I = P/V; R = V²/P.",
              },
            ],
            steps: [
              {
                reasoning: "I = P/V = 60/230.",
                working: "I = \\frac{60}{230}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I = 0.26 A; R = V²/P = 230²/60 = 882 Ω.",
                working:
                  "I = 0.26 \\text{ A};\\ R = \\frac{230^2}{60} = 882 \\Omega",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "I = 0.26 A, R = 882 Ω",
            commonErrors: ["Using R = V/I with the wrong pairing."],
          },
        },
        {
          id: "olphys-u6-electric-power-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a fuse wire melts during an electrical fault.",
          figure: seriesCircuit({
            top: [
              { type: "fuse", label: "fuse" },
              { type: "resistor", label: "fault" },
            ],
            caption: "Fuse melts during a fault.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Describe what happens to the current during a fault.",
              marks: 2,
            },
            { label: "b", prompt: "Explain why the fuse melts.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fuse",
                statement: "Excess current → I²R heating → wire melts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A fault (e.g. live touching earth) causes a large current.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Current exceeds the fuse's rated value.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Power dissipated P = I²R becomes very large in the thin wire.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Heating melts the wire, breaking the circuit safely.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fault causes excessive current (b) I²R heating melts the wire, breaking the circuit",
            commonErrors: [
              "Saying the fuse 'detects' the fault — it responds to current.",
            ],
          },
        },
        {
          id: "olphys-u6-electric-power-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The energy used by an appliance depends on...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "its power rating only" },
              { id: "b", text: "its power rating and the time it is used" },
              { id: "c", text: "the mains frequency only" },
              { id: "d", text: "the colour of its casing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement: "E = Pt — power × time.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E = Pt",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Its power rating and the time it is used",
            commonErrors: [
              "Thinking a higher-power appliance always uses more energy — time matters.",
            ],
          },
        },
        {
          id: "olphys-u6-electric-power-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe how to calculate the energy used by an appliance and the unit in which it is billed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement: "E = Pt; billed in kWh.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply power (kW) by time (hours).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result in kWh is the billed unit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Energy = power × time (kW × h = kWh), which is the unit used on electricity bills.",
            commonErrors: ["Using watts with hours without converting to kW."],
          },
        },
        {
          id: "olphys-u6-electric-power-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why double-insulated appliances do not need an earth wire.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Double insulation",
                statement:
                  "Two layers of insulation prevent live parts being touched.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Appliance has insulating casing / double insulation around live parts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "User cannot touch any live conductor even if insulation fails once.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No exposed metal casing to become live, so earth wire unnecessary.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Double insulation prevents any live part being touched, so there is no danger of electric shock and no earth wire is needed.",
            commonErrors: [
              "Saying earth wire is 'inside' the appliance — it is in the plug/cable.",
            ],
          },
        },
        {
          id: "olphys-u6-electric-power-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In UK mains wiring, the live wire is coloured...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "brown" },
              { id: "b", text: "red and black striped" },
              { id: "c", text: "blue" },
              { id: "d", text: "green and yellow" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "fact",
                name: "Wire colours",
                statement:
                  "Live = brown, neutral = blue, earth = green/yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{live} = \\text{brown}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Brown",
            commonErrors: ["Confusing with older red live or blue neutral."],
          },
        },
        {
          id: "cieolp-u6-electric-power-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two resistors in parallel across a 30 V supply. (a) Calculate the total resistance. (b) Calculate the current in each branch. (c) Calculate the total current. (d) Calculate the power dissipated in the 10 Ω resistor.",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "10 Ω" },
              { type: "resistor", label: "15 Ω" },
            ],
            caption: "Parallel resistors across 30 V.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel circuit",
                statement:
                  "$\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}$; $I=V/R$; $P=I^2R$.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate total resistance.",
                working:
                  "\\frac{1}{R} = \\frac{1}{10}+\\frac{1}{15} = \\frac{5}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State R and branch currents.",
                working:
                  "R = 6\\ \\Omega;\\ I_{10} = 3\\ \\text{A},\\ I_{15} = 2\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add branch currents.",
                working: "I = 3+2 = 5\\ \\text{A}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate power in 10 Ω resistor.",
                working: "P = I^2R = 3^2 \\times 10 = 90\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6$ Ω (b) $3$ A and $2$ A (c) $5$ A (d) $90$ W",
            commonErrors: [
              "Using total current for the branch power calculation.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u6-series-parallel-notes",
      title: "Circuits, power and safety — revision notes",
      summary: "Series/parallel, Ohm's law, P=IV, fuses.",
      sections: [
        {
          heading: "Key facts",
          body: "Series: same I. Parallel: same V. Ohm: V=IR. P=IV=I²R=V²/R. Fuse melts; breaker switches.",
        },
        {
          heading: "Exam technique",
          body: "- Household wiring is parallel.\n- Series R adds; parallel R uses reciprocal.\n- Earth wire safety only.",
        },
      ],
    },
  ],
};

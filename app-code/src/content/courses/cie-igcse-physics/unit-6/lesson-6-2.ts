import type { Lesson } from "../../../types.ts";
import { graphFigure, parallelCircuit, seriesCircuit } from "../figures.ts";

export const lessonp62: Lesson = {
  id: "ciep-u6-lesson-6-2",
  code: "6-2",
  title: "Electric Circuits",
  goal: "I CAN analyse series and parallel circuits and apply circuit laws.",
  standards: ["0655 6.2"],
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
      id: "ciep-u6-series-parallel",
      title: "Series and parallel circuits",
      skill: "Analyse circuit configurations and apply circuit laws.",
      lesson: {
        sections: [
          {
            heading: "Series circuit",
            figure: seriesCircuit({
              top: [
                { type: "resistor", label: "R₁" },
                { type: "lamp" },
                { type: "variable-resistor" },
              ],
              caption:
                "Series circuit: a single path, so the same current flows through every component.",
            }),
            body: "Single path — current same everywhere.\n\n- **Current**: same through all components\n- **Voltage**: shared — total V = sum of component Vs\n- **Resistance**: total = sum of resistances",
          },
          {
            heading: "Parallel circuit",
            figure: parallelCircuit({
              branches: [
                { type: "resistor", label: "R₁" },
                { type: "lamp" },
                { type: "resistor", label: "R₃" },
              ],
              caption:
                "Parallel circuit: each branch has the same voltage across it.",
            }),
            body: "Separate branches — voltage same across each.\n\n- **Voltage**: same across all branches\n- **Current**: total = sum of branch currents\n- **Resistance**: total less than smallest branch",
          },
          {
            heading: "Household wiring",
            figure: parallelCircuit({
              branches: [
                { type: "lamp", label: "kettle" },
                { type: "resistor", label: "fridge" },
                { type: "resistor", label: "TV" },
              ],
              caption:
                "Each appliance is on its own branch across the live–neutral supply; the fuse sits in series with the whole circuit.",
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
          problem: "Two 10 Ω resistors in parallel. Total resistance?",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "10 Ω" },
              { type: "resistor", label: "10 Ω" },
            ],
            caption:
              "$1/R = 1/10 + 1/10$ — two equal branches give half the resistance.",
          }),
          solution: "1/R = 1/10 + 1/10 = 2/10 → R = 5 Ω.",
        },
      },
      questions: [
        {
          id: "ciep-u6-series-parallel-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a series circuit, what is the same through all components?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Power" },
              { id: "b", text: "Voltage" },
              { id: "c", text: "Resistance" },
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
          id: "ciep-u6-series-parallel-q2",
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
          id: "ciep-u6-series-parallel-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two 20 Ω resistors in series. Total resistance and current if V=12V?",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "20 Ω" },
              { type: "resistor", label: "20 Ω" },
            ],
            caption: "Two series resistors: $R_{total} = 20 + 20$ Ω.",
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
          id: "ciep-u6-series-parallel-q4",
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
          id: "ciep-u6-series-parallel-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a parallel circuit, the same quantity appears across every branch:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Resistance" },
              { id: "b", text: "Current" },
              { id: "c", text: "Power" },
              { id: "d", text: "Voltage" },
            ],
            correctChoiceId: "d",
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
                reasoning: "Recall parallel-circuit rules.",
                working: "\\text{same V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Voltage",
            commonErrors: ["Confusing parallel voltage with series current."],
          },
        },
        {
          id: "ciep-u6-series-parallel-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Three resistors of 4 Ω, 6 Ω and 10 Ω are in series. Calculate the total resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "Total resistance", answer: 20, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Series resistance",
                statement: "$R_{total}=R_1+R_2+R_3$",
              },
            ],
            steps: [
              {
                reasoning: "Add the three resistances.",
                working: "4+6+10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the total.",
                working: "20\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20$ Ω",
            commonErrors: [
              "Using the reciprocal formula for parallel resistors.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If one component in a series circuit breaks, what happens to the others?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only the nearest component stops" },
              { id: "b", text: "They keep working" },
              { id: "c", text: "Voltage doubles" },
              { id: "d", text: "They all stop because the path is broken" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Series circuit",
                statement: "Single path; one break stops all.",
              },
            ],
            steps: [
              {
                reasoning: "Recall series-path dependence.",
                working: "\\text{single path}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** They all stop because the path is broken",
            commonErrors: [
              "Applying parallel independence to a series circuit.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two identical 8 Ω resistors are connected in parallel. Calculate the total resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "Total resistance", answer: 4, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel resistance",
                statement: "$1/R = 1/R_1+1/R_2$",
              },
            ],
            steps: [
              {
                reasoning: "For equal resistors, $R_{total}=R/2$.",
                working: "8/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the resistance.",
                working: "4\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ Ω",
            commonErrors: ["Adding the resistances to obtain 16 Ω."],
          },
        },
        {
          id: "ciep-u6-series-parallel-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a series circuit, the supply voltage is shared:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only across the largest resistor" },
              { id: "b", text: "Randomly" },
              { id: "c", text: "In proportion to resistance" },
              { id: "d", text: "Equally regardless of resistance" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Series voltage",
                statement: "Voltage divides according to resistance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall voltage division in series.",
                working: "V \\propto R",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** In proportion to resistance",
            commonErrors: ["Assuming voltage always divides equally."],
          },
        },
        {
          id: "ciep-u6-series-parallel-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are fuses placed in series with appliances?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To reduce resistance" },
              { id: "b", text: "To make appliances brighter" },
              {
                id: "c",
                text: "So the same current passes through the fuse and appliance",
              },
              { id: "d", text: "To increase the voltage" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Fuse",
                statement: "Series placement ensures same current.",
              },
            ],
            steps: [
              {
                reasoning: "Recall why protection is in series.",
                working: "\\text{same current path}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** So the same current passes through the fuse and appliance",
            commonErrors: [
              "Thinking a fuse in parallel would protect the appliance.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 12 V supply is connected across two series resistors of 20 Ω and 40 Ω. Calculate the current in the circuit.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "20 Ω" },
              { type: "resistor", label: "40 Ω" },
            ],
            caption:
              "Series: $R_{total} = 20 + 40 = 60$ Ω before applying $I = V/R$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Current", answer: 0.2, unit: "A" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ohm's law",
                statement: "$I = V/R_{total}$",
              },
            ],
            steps: [
              {
                reasoning: "Find total series resistance.",
                working: "R = 20+40 = 60\\ \\Omega",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $I = V/R$.",
                working: "I = 12/60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the current.",
                working: "I = 0.2\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.2$ A",
            commonErrors: ["Using only one resistor in Ohm's law."],
          },
        },
        {
          id: "ciep-u6-series-parallel-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Three equal resistors in parallel have a total resistance that is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nine times one resistor" },
              { id: "b", text: "Three times one resistor" },
              { id: "c", text: "One third of one resistor" },
              { id: "d", text: "Equal to one resistor" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel resistance",
                statement: "Total is less than the smallest branch resistance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall parallel resistance behaviour.",
                working: "R_{total} = R/3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** One third of one resistor",
            commonErrors: [
              "Treating parallel resistors like series resistors.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 24 V supply is across two series resistors of 30 Ω and 90 Ω. Calculate the voltage across the 30 Ω resistor.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "30 Ω" },
              { type: "resistor", label: "90 Ω" },
            ],
            caption:
              "Voltage divides in proportion to resistance: larger $R$ takes the larger share.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Voltage", answer: 6, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Voltage division",
                statement: "$V_1 = V_{total}R_1/R_{total}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total resistance is 120 Ω, so fraction is $30/120$.",
                working: "V_1 = 24 \\times 30/120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the voltage.",
                working: "V_1 = 6\\ \\text{V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ V",
            commonErrors: [
              "Sharing the voltage equally instead of by resistance.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The total resistance of a parallel circuit is always:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Less than the smallest branch resistance" },
              { id: "b", text: "Greater than the largest branch resistance" },
              { id: "c", text: "Equal to the sum of branch resistances" },
              { id: "d", text: "Independent of branch resistance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel resistance",
                statement: "Total is less than smallest branch.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the parallel resistance property.",
                working: "R_{total} < R_{min}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Less than the smallest branch resistance",
            commonErrors: [
              "Applying series-resistance thinking to parallel circuits.",
            ],
          },
        },
        {
          id: "ciep-u6-series-parallel-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two parallel branches have resistances 6 Ω and 12 Ω. Calculate the total resistance.",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "6 Ω" },
              { type: "resistor", label: "12 Ω" },
            ],
            caption: "$1/R = 1/6 + 1/12$ for the two parallel branches.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Total resistance", answer: 4, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel resistance",
                statement: "$1/R = 1/R_1+1/R_2$",
              },
            ],
            steps: [
              {
                reasoning: "Write the reciprocal sum.",
                working: "1/R = 1/6 + 1/12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify to $1/R = 3/12 = 1/4$.",
                working: "1/6+1/12 = 3/12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the resistance.",
                working: "R = 4\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ Ω",
            commonErrors: ["Adding 6 and 12 to obtain 18 Ω."],
          },
        },
        {
          id: "ciep-u6-series-parallel-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Analyse a circuit containing both series and parallel sections.",
          parts: [
            {
              label: "a",
              prompt: "State the current rule for a series section.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the voltage rule for a parallel section.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why household appliances use parallel wiring.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Circuits",
                statement:
                  "Series same current; parallel same voltage; homes use parallel for independence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Current is the same through all series components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Voltage is shared in proportion to resistance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Voltage is the same across each parallel branch.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Current divides between the branches.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Each appliance receives the full mains voltage.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "One appliance can be switched off without affecting others.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) same current, shared voltage (b) same voltage, shared current (c) full voltage and independent operation",
            commonErrors: ["Applying series rules to parallel branches."],
          },
        },
      ],
    },
    {
      id: "ciep-u6-electric-power",
      title: "Electrical power and safety",
      skill: "Calculate electrical power and describe safety features.",
      lesson: {
        sections: [
          {
            heading: "Power formulas",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 60],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [6, 30],
                    [12, 60],
                  ],
                  color: "#2563eb",
                  label: "$P = IV$ at constant $I$",
                },
              ],
              caption:
                "At constant current, power is proportional to voltage: $P = IV$.",
            }),
            body: "**P = IV = I²R = V²/R**\n\n- P in watts (W), I in amps, V in volts\n- Energy = P × t (joules or kWh)",
          },
          {
            heading: "Safety devices",
            figure: seriesCircuit({
              top: [
                { type: "lamp" },
                { type: "fuse" },
                { type: "resistor", label: "appliance" },
              ],
              caption:
                "The fuse is in series so it carries the same current as the appliance — it melts on overload.",
            }),
            body: "- **Fuse**: thin wire melts at excess current — one-time use\n- **Circuit breaker**: switches off, resettable\n- **Earth wire**: safety path for fault current\n- **Double insulation**: no earth needed (plastic casing)",
          },
          {
            heading: "Mains supply",
            body: "UK mains: 230 V, 50 Hz. Three wires: live (brown), neutral (blue), earth (green/yellow).\n\nLive at 230 V relative to neutral/earth.",
          },
        ],
        keyFormulas: [
          { name: "Power", statement: "$P = IV = I^2R = \\dfrac{V^2}{R}$" },
        ],
        workedExample: {
          problem: "A 230 V appliance draws 5 A. Power and energy in 2 hours?",
          figure: graphFigure({
            x: [0, 3],
            y: [0, 2.6],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 1.15],
                  [2, 2.3],
                ],
                color: "#2563eb",
                label: "energy (kWh) vs time (h)",
              },
            ],
            caption:
              "$E = Pt = 1.15\ \\text{kW} \\times t$ — a straight line of gradient 1.15 kW.",
          }),
          solution:
            "P = IV = 230×5 = 1150 W. Energy = 1.15 kW × 2 h = 2.3 kWh.",
        },
      },
      questions: [
        {
          id: "ciep-u6-electric-power-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for electrical power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "P = I/R" },
              { id: "b", text: "P = IV" },
              { id: "c", text: "P = V/I" },
              { id: "d", text: "P = V²I" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** P = IV",
            commonErrors: ["Inverting to V/I."],
          },
        },
        {
          id: "ciep-u6-electric-power-q2",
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
          id: "ciep-u6-electric-power-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 100 W bulb runs for 5 hours. Energy used in kWh?",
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
          id: "ciep-u6-electric-power-q4",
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
          id: "ciep-u6-electric-power-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which formula gives electrical power directly from voltage and current?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = IV$" },
              { id: "b", text: "$P = V/I$" },
              { id: "c", text: "$P = V + I$" },
              { id: "d", text: "$P = I/V$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$P = IV$" },
            ],
            steps: [
              {
                reasoning: "Recall the basic power equation.",
                working: "P = IV",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $P = IV$",
            commonErrors: ["Dividing voltage by current."],
          },
        },
        {
          id: "ciep-u6-electric-power-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 60 W bulb operates at 230 V. Calculate the current it draws.",
          response: {
            type: "numeric",
            parts: [
              { label: "Current", answer: 0.261, tolerance: 0.001, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$I = P/V$" },
            ],
            steps: [
              {
                reasoning: "Rearrange $P=IV$ to $I=P/V$.",
                working: "I = 60/230",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the current.",
                working: "I = 0.261\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.261$ A",
            commonErrors: ["Multiplying power by voltage instead of dividing."],
          },
        },
        {
          id: "ciep-u6-electric-power-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the purpose of the earth wire in a mains plug?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To provide a safety path for fault current" },
              { id: "b", text: "To reduce energy use" },
              { id: "c", text: "To carry normal current" },
              { id: "d", text: "To increase the voltage" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Earth wire",
                statement: "Safety path for fault current.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the earth wire function.",
                working: "\\text{safety path}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To provide a safety path for fault current",
            commonErrors: [
              "Thinking the earth wire carries normal operating current.",
            ],
          },
        },
        {
          id: "ciep-u6-electric-power-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 2 kW heater runs for 3 hours. Calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 6, unit: "kWh" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement: "$E = Pt$ with power in kW",
              },
            ],
            steps: [
              {
                reasoning: "Use $E = Pt$.",
                working: "E = 2 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the energy.",
                working: "E = 6\\ \\text{kWh}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ kWh",
            commonErrors: [
              "Using watts directly and obtaining 6 Wh instead of kWh.",
            ],
          },
        },
        {
          id: "ciep-u6-electric-power-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Compared with a fuse, a circuit breaker is useful because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only works for AC" },
              { id: "b", text: "Always melts" },
              { id: "c", text: "Cannot be reset" },
              { id: "d", text: "Can be reset after it trips" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Circuit breaker",
                statement: "Switches off and can be reset.",
              },
            ],
            steps: [
              {
                reasoning: "Recall breaker versus fuse behaviour.",
                working: "\\text{resettable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Can be reset after it trips",
            commonErrors: ["Thinking a breaker melts like a fuse."],
          },
        },
        {
          id: "ciep-u6-electric-power-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The UK mains supply voltage is approximately:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$120$ V" },
              { id: "b", text: "$12$ V" },
              { id: "c", text: "$230$ V" },
              { id: "d", text: "$400$ V" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Mains supply",
                statement: "230 V, 50 Hz.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the UK mains voltage.",
                working: "230\\ \\text{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $230$ V",
            commonErrors: ["Confusing mains voltage with a battery voltage."],
          },
        },
        {
          id: "ciep-u6-electric-power-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A resistor of 40 Ω carries a current of 3 A. Calculate the power dissipated using $P = I^2R$.",
          response: {
            type: "numeric",
            parts: [{ label: "Power", answer: 360, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$P = I^2R$" },
            ],
            steps: [
              {
                reasoning: "Square the current and multiply by resistance.",
                working: "P = 3^2 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $3^2$.",
                working: "9 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the power.",
                working: "P = 360\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$360$ W",
            commonErrors: [
              "Using $P=IR$ and omitting the extra current factor.",
            ],
          },
        },
        {
          id: "ciep-u6-electric-power-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "The neutral wire in a mains plug is coloured:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Brown" },
              { id: "b", text: "Blue" },
              { id: "c", text: "Red" },
              { id: "d", text: "Green and yellow" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Mains colours",
                statement: "Live brown, neutral blue, earth green/yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the UK wiring colours.",
                working: "\\text{neutral blue}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Blue",
            commonErrors: ["Confusing neutral with earth colour."],
          },
        },
        {
          id: "ciep-u6-electric-power-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 100 W lamp runs for 8 hours. Calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy", answer: 0.8, unit: "kWh" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Energy", statement: "$E = Pt$" },
            ],
            steps: [
              {
                reasoning: "Convert 100 W to 0.1 kW.",
                working: "0.1\\ \\text{kW}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $E = 0.1 \\times 8$.",
                working: "E = 0.8\\ \\text{kWh}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.8$ kWh",
            commonErrors: ["Forgetting to convert watts to kilowatts."],
          },
        },
        {
          id: "ciep-u6-electric-power-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which formula is equivalent to $P = I^2R$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = Q/t$" },
              { id: "b", text: "$P = IR$" },
              { id: "c", text: "$P = V^2/R$" },
              { id: "d", text: "$P = V/I$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "$P = I^2R = V^2/R$",
              },
            ],
            steps: [
              {
                reasoning: "Use $V=IR$ to rewrite power.",
                working: "P = I^2R = V^2/R",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $P = V^2/R$",
            commonErrors: ["Forgetting Ohm's law is needed to convert forms."],
          },
        },
        {
          id: "ciep-u6-electric-power-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 230 V appliance has resistance 46 Ω. Calculate its power using $P = V^2/R$.",
          response: {
            type: "numeric",
            parts: [{ label: "Power", answer: 1150, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$P = V^2/R$" },
            ],
            steps: [
              {
                reasoning: "Square the voltage and divide by resistance.",
                working: "P = 230^2/46",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $230^2$.",
                working: "52900/46",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the power.",
                working: "P = 1150\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1150$ W",
            commonErrors: ["Dividing voltage by resistance without squaring."],
          },
        },
        {
          id: "ciep-u6-electric-power-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Explain electrical power and the safety features of a mains circuit.",
          parts: [
            {
              label: "a",
              prompt: "State the three equivalent power formulas.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how a fuse protects a circuit.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe the roles of live, neutral and earth wires.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Power and safety",
                statement:
                  "$P=IV=I^2R=V^2/R$; fuse melts; live/neutral/earth roles.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$P = IV$ is the basic form.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$P = I^2R = V^2/R$ using Ohm's law.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The fuse melts when current exceeds its rating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "This breaks the circuit and prevents damage or fire.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Live carries voltage, neutral completes the circuit.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Earth provides a safety path for fault current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $P=IV=I^2R=V^2/R$ (b) fuse melts on excess current (c) live/neutral carry current, earth safety",
            commonErrors: [
              "Saying the earth wire carries the normal circuit current.",
            ],
          },
        },
        {
          id: "ciep-u6-electric-power-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a 230 V mains circuit with a fuse in series feeding a kettle (element resistance 44 Ω) and, in parallel with the kettle, a lamp of resistance 920 Ω. (a) Calculate the current through the kettle. (b) Calculate the current through the lamp. (c) Calculate the total current drawn from the mains and hence the power supplied. (d) A 13 A fuse protects the circuit — is it adequate?",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "kettle 44 Ω" },
              { type: "resistor", label: "lamp 920 Ω" },
            ],
            caption:
              "Parallel branches across 230 V; total current is the sum of branch currents.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circuit rules",
                statement:
                  "Parallel branches share voltage; $I = V/R$ per branch; total current adds.",
              },
            ],
            steps: [
              {
                reasoning: "$I_{kettle} = 230/44 = 5.23$ A.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$I_{lamp} = 230/920 = 0.25$ A.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total current $= 5.48$ A; power $= 230 \\times 5.48 \approx 1260$ W.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "5.48 A < 13 A, so the fuse rating is adequate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $5.23$ A (b) $0.25$ A (c) $\approx 5.48$ A, $\approx 1.26$ kW (d) yes, below 13 A",
            commonErrors: [
              "Adding resistances as if in series; forgetting to add branch currents.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u6-series-parallel-notes",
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

import type { Lesson } from "../../../types.ts";
import {
  barMagnetFigure,
  electromagnetFigure,
  generatorFigure,
  ivGraph,
  parallelCircuit,
  seriesCircuit,
  transformerFigure,
} from "../figures.ts";

export const lessonp61: Lesson = {
  id: "olphys-u6-lesson-6-1",
  code: "6-1",
  title: "Electricity and Circuits",
  goal: "I CAN describe circuits, Ohm's law and electrical quantities.",
  standards: ["5054 6.1", "5054 6.2"],
  vocabulary: [
    { term: "Current", definition: "Flow of charge (A); I = Q/t." },
    {
      term: "Voltage",
      definition: "Energy per unit charge (V); pushes current.",
    },
    { term: "Resistance", definition: "Opposition to current (Ω); R = V/I." },
    { term: "Ohm's law", definition: "V = IR for ohmic conductors." },
    {
      term: "Series circuit",
      definition: "One path; same current everywhere.",
    },
    {
      term: "Parallel circuit",
      definition: "Multiple paths; same voltage across branches.",
    },
    { term: "Charge", definition: "Q = It (coulombs)." },
    { term: "Power", definition: "P = VI = I²R = V²/R (W)." },
  ],
  concepts: [
    {
      id: "olphys-u6-circuits",
      title: "Circuits and Ohm's law",
      skill:
        "Calculate current, voltage, resistance, charge and power; distinguish series/parallel.",
      lesson: {
        sections: [
          {
            heading: "Key equations",
            figure: ivGraph({
              resistance: 6,
              caption: "V = IR for an ohmic resistor.",
            }),
            body: "**V = IR** (Ohm's law)\n**I = Q/t**\n**P = VI**\n\nSeries: same I, V splits. Parallel: same V, I splits.",
          },
          {
            heading: "Series vs parallel",
            figure: seriesCircuit({
              top: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
              ],
              caption: "Series: same current everywhere.",
            }),
            body: "| | Series | Parallel |\n|---|---|---|\n| Current | same everywhere | splits |\n| Voltage | splits | same everywhere |\n| Resistance | adds (R1+R2) | 1/R = 1/R1+1/R2 |\n| If one breaks | all stop | others work |",
          },
          {
            heading: "Domestic circuits",
            figure: parallelCircuit({
              branches: [
                { type: "lamp", label: "lamp" },
                { type: "resistor", label: "heater" },
                { type: "resistor", label: "TV" },
              ],
              caption: "Parallel: same voltage across branches.",
            }),
            body: "Appliances in parallel (each gets 230V, independent). Fuses/circuit breakers protect against overload.",
          },
        ],
        keyFormulas: [
          { name: "Ohm's law", statement: "$V = IR$" },
          { name: "Charge", statement: "$Q = It$" },
          { name: "Power", statement: "$P = VI$" },
        ],
        workedExample: {
          figure: ivGraph({ resistance: 6, caption: "Ohm's law graph." }),
          problem:
            "A 12 V battery drives 2 A through a resistor. Find resistance.",
          solution: "R = V/I = 12/2 = 6 Ω.",
        },
      },
      questions: [
        {
          id: "olphys-u6-circuits-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Ohm's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V = I/R" },
              { id: "b", text: "V = IR" },
              { id: "c", text: "R = V/I" },
              { id: "d", text: "I = V/R" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Ohm's law", statement: "V = IR." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V = IR",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** V = IR",
            commonErrors: ["All are rearrangements — the law is V=IR."],
          },
        },
        {
          id: "olphys-u6-circuits-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 6 V battery drives 0.5 A. Calculate resistance.",
          figure: seriesCircuit({
            top: [{ type: "resistor", label: "6 V, 0.5 A" }],
            caption: "Simple circuit for R=V/I.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "R = V/I",
                statement: "R = 6/0.5 = 12 Ω.",
              },
            ],
            steps: [
              {
                reasoning: "Apply.",
                working: "R = \\frac{6}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "12 \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 Ω",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u6-circuits-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two 4 Ω resistors are in series. Calculate total resistance and explain current.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "4 Ω" },
              { type: "resistor", label: "4 Ω" },
            ],
            caption: "Series resistors.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Series",
                statement: "R adds; same current.",
              },
            ],
            steps: [
              { reasoning: "R_total = 4+4 = 8 Ω.", marks: 1, markCode: "M" },
              {
                reasoning: "Same current through both.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Voltage splits equally.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8 Ω; same current flows through both resistors.",
            commonErrors: ["Using parallel formula for series."],
          },
        },
        {
          id: "olphys-u6-circuits-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare series and parallel circuits.",
          parts: [
            { label: "a", prompt: "Compare current distribution.", marks: 3 },
            { label: "b", prompt: "Compare voltage distribution.", marks: 3 },
            {
              label: "c",
              prompt:
                "State one practical advantage of parallel for home wiring.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Circuits",
                statement:
                  "Series: same I, V splits. Parallel: same V, I splits.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Series: same current.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Parallel: current splits.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Series: voltage splits.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Parallel: same voltage.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Each appliance independent/full voltage.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "One failure doesn't affect others.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) series same I, parallel splits (b) series V splits, parallel same V (c) independent/full voltage",
            commonErrors: ["Swapping current/voltage rules."],
          },
        },
        {
          id: "olphys-u6-circuits-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a series circuit, the current...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "is zero in the middle" },
              { id: "b", text: "depends on the component order" },
              { id: "c", text: "splits between components" },
              { id: "d", text: "is the same through every component" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Series",
                statement: "Single path → same current everywhere.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{series: same } I",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Is the same through every component",
            commonErrors: [
              "Confusing series with parallel where current splits.",
            ],
          },
        },
        {
          id: "olphys-u6-circuits-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resistor has a potential difference of 12 V across it and a current of 0.4 A flows through it. Calculate its resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "resistance", answer: 30, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ohm's law", statement: "R = V/I." },
            ],
            steps: [
              {
                reasoning: "R = 12 / 0.4.",
                working: "R = \\frac{12}{0.4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 30 Ω.",
                working: "R = 30 \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 Ω",
            commonErrors: ["Using R = IV."],
          },
        },
        {
          id: "olphys-u6-circuits-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an ohmic conductor at constant resistance, if the voltage across it doubles, the current...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "doubles" },
              { id: "b", text: "stays the same" },
              { id: "c", text: "becomes zero" },
              { id: "d", text: "halves" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Ohm's law",
                statement: "I = V/R — I proportional to V at constant R.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "I \\propto V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Doubles",
            commonErrors: ["Thinking current is fixed — it depends on V."],
          },
        },
        {
          id: "olphys-u6-circuits-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a parallel circuit, the voltage...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "is zero in one branch" },
              { id: "b", text: "splits between branches" },
              { id: "c", text: "depends on branch resistance only" },
              { id: "d", text: "is the same across each branch" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel",
                statement: "Same voltage across all branches.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{parallel: same } V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Is the same across each branch",
            commonErrors: ["Confusing with series where voltage splits."],
          },
        },
        {
          id: "olphys-u6-circuits-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two advantages of connecting the appliances in a house in parallel rather than in series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel",
                statement:
                  "Each appliance gets full voltage and works independently.",
              },
            ],
            steps: [
              {
                reasoning: "Each appliance receives the full mains voltage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "If one appliance breaks, the others still work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Each appliance gets the full 230 V and operates independently — one failure does not affect the others.",
            commonErrors: ["Only giving one advantage when two are required."],
          },
        },
        {
          id: "olphys-u6-circuits-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 6 Ω resistor and a 3 Ω resistor are connected in series across an 18 V battery. (a) Calculate the total resistance. (b) Calculate the current in the circuit.",
          response: {
            type: "numeric",
            parts: [
              { label: "total resistance", answer: 9, unit: "Ω" },
              { label: "current", answer: 2, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Series + Ohm",
                statement: "R_total = R1 + R2; I = V/R.",
              },
            ],
            steps: [
              {
                reasoning: "R_total = 6 + 3 = 9 Ω.",
                working: "R_{\\text{total}} = 6 + 3 = 9 \\Omega",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I = V/R = 18/9.",
                working: "I = \\frac{18}{9}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I = 2 A.",
                working: "I = 2 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "R = 9 Ω, I = 2 A",
            commonErrors: ["Using the parallel formula for series resistors."],
          },
        },
        {
          id: "olphys-u6-circuits-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two resistors of 6 Ω and 3 Ω are connected in parallel. Calculate the total resistance of the combination.",
          response: {
            type: "numeric",
            parts: [{ label: "total resistance", answer: 2, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel resistance",
                statement: "1/R = 1/R1 + 1/R2.",
              },
            ],
            steps: [
              {
                reasoning: "1/R = 1/6 + 1/3 = 0.167 + 0.333 = 0.5.",
                working: "\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{3} = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "R = 1/0.5.",
                working: "R = \\frac{1}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "R = 2 Ω — less than either resistor.",
                working: "R = 2 \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 Ω",
            commonErrors: [
              "Adding resistances for parallel — that is the series rule.",
            ],
          },
        },
        {
          id: "olphys-u6-circuits-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are fuses or circuit breakers fitted in electrical circuits?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To increase the current flowing" },
              { id: "b", text: "To make the bulbs brighter" },
              { id: "c", text: "To reduce the voltage of the supply" },
              {
                id: "d",
                text: "To protect the circuit by breaking it when current is too large",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Safety",
                statement: "Fuse/circuit breaker cuts current on overload.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{break on excess current}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** To protect the circuit by breaking it when current is too large",
            commonErrors: ["Thinking fuses increase current."],
          },
        },
        {
          id: "olphys-u6-circuits-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A 3.0 kW electric heater is connected to the 230 V mains. Calculate the current it draws.",
          response: {
            type: "numeric",
            parts: [
              { label: "current", answer: 13.0, tolerance: 0.1, unit: "A" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "P = VI → I = P/V.",
              },
            ],
            steps: [
              {
                reasoning: "I = P/V = 3000 / 230.",
                working: "I = \\frac{3000}{230}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "I ≈ 13.0 A.",
                working: "I = 13.0 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "13.0 A",
            commonErrors: ["Forgetting to convert kW to W."],
          },
        },
        {
          id: "olphys-u6-circuits-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the appliances in a house are connected in parallel rather than in series.",
          parts: [
            {
              label: "a",
              prompt: "Explain the voltage each appliance receives.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain what happens if one appliance breaks.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Parallel",
                statement: "Full voltage on each branch; branches independent.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "In parallel each appliance gets the full 230 V.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "In series the voltage would split and appliances wouldn't work properly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "In parallel, if one appliance breaks its branch is open.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Other branches still have a complete path so keep working.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) each appliance gets full 230 V (b) other appliances keep working if one breaks",
            commonErrors: [
              "Saying series would give each appliance the same voltage — it splits.",
            ],
          },
        },
        {
          id: "olphys-u6-circuits-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write down the equation linking electrical power, voltage and current, and state the unit of power.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "P = VI; unit watt (W).",
              },
            ],
            steps: [
              { reasoning: "P = VI.", marks: 1, markCode: "M" },
              { reasoning: "Unit is the watt (W).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "P = VI; power is measured in watts (W).",
            commonErrors: ["Giving P = V/I instead."],
          },
        },
        {
          id: "olphys-u6-circuits-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 13 A fuse is chosen for a circuit mainly because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "it increases the voltage supply" },
              { id: "b", text: "it reduces resistance in the wires" },
              { id: "c", text: "it makes the current flow faster" },
              {
                id: "d",
                text: "it melts and breaks the circuit if current exceeds 13 A",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Fuse",
                statement: "Melts when current exceeds rating.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fuse melts at rated current}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** It melts and breaks the circuit if current exceeds 13 A",
            commonErrors: [
              "Thinking the fuse rating is the normal current — it is the maximum safe current.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u6-magnetism",
      title: "Magnetism and electromagnetism",
      skill:
        "Describe magnetic fields, electromagnets and electromagnetic induction.",
      lesson: {
        sections: [
          {
            heading: "Magnets and fields",
            figure: barMagnetFigure({
              caption: "Field lines leave N and enter S.",
            }),
            body: "Magnetic field: region around magnet where force acts. Field lines: N→S outside magnet. Earth's magnetic field similar. Compass needle aligns with field.",
          },
          {
            heading: "Electromagnets",
            figure: electromagnetFigure({
              caption: "Current in a coil magnetises an iron core.",
            }),
            body: "Coil of wire + current → magnetic field. Strength increases with more turns, higher current, iron core. Uses: cranes, relays, motors, generators.",
          },
          {
            heading: "Electromagnetic induction",
            figure: generatorFigure({
              caption: "Changing flux linkage induces an e.m.f.",
            }),
            body: "Changing magnetic field → induces voltage/current in conductor. Generator: coil rotates in field → AC current. Transformer: changes voltage via induction (V_p/V_s = N_p/N_s).",
          },
        ],
        keyFormulas: [
          {
            name: "Transformer",
            statement: "$\\dfrac{V_p}{V_s} = \\dfrac{N_p}{N_s}$",
          },
        ],
        workedExample: {
          figure: transformerFigure({
            caption: "Step-down transformer example.",
          }),
          problem:
            "A transformer has 1000 primary turns and 100 secondary turns. If input is 230 V, output?",
          solution: "V_s = 230 × (100/1000) = 23 V — step-down transformer.",
        },
      },
      questions: [
        {
          id: "olphys-u6-magnetism-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does an electromagnet consist of?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Permanent magnet only" },
              { id: "b", text: "Battery alone" },
              { id: "c", text: "Iron filings" },
              { id: "d", text: "Coil of wire carrying current" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electromagnet",
                statement: "Current-carrying coil.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{coil + current}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Coil of wire carrying current",
            commonErrors: ["Permanent magnet — electromagnets are temporary."],
          },
        },
        {
          id: "olphys-u6-magnetism-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways to increase electromagnet strength.",
          figure: electromagnetFigure({
            caption: "Ways to strengthen an electromagnet.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "More turns, higher current, iron core.",
              },
            ],
            steps: [
              { reasoning: "More turns or current.", marks: 1, markCode: "M" },
              { reasoning: "Iron core.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increase number of turns, increase current, or add an iron core.",
            commonErrors: ["Thicker wire alone — need turns/current/core."],
          },
        },
        {
          id: "olphys-u6-magnetism-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a generator produces electricity.",
          figure: generatorFigure({
            caption: "Electromagnetic induction in a generator.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Generator",
                statement: "Coil rotates in magnetic field → induced current.",
              },
            ],
            steps: [
              {
                reasoning: "Coil rotates in magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Changing flux induces voltage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Current flows — AC as direction alternates.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A coil rotating in a magnetic field experiences changing magnetic flux, inducing a voltage and current — alternating as rotation reverses the flux direction.",
            commonErrors: [
              "Saying 'magnet creates electricity' — it's induction.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetism-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe electromagnetic induction and its applications.",
          parts: [
            {
              label: "a",
              prompt: "Define electromagnetic induction.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how a generator uses it.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State how a transformer changes voltage.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "Changing flux → induced voltage; used in generators/transformers.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Changing magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Induces voltage in conductor.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Coil rotates → changing flux.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Induces AC current.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Vp/Vs = Np/Ns.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More turns → higher voltage.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) changing flux→voltage (b) rotating coil→AC (c) turns ratio",
            commonErrors: ["In (c) reversing ratio — Vp/Vs = Np/Ns."],
          },
        },
        {
          id: "olphys-u6-magnetism-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Outside a bar magnet, magnetic field lines run from...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "north pole to south pole" },
              { id: "b", text: "south pole to north pole" },
              { id: "c", text: "centre to surface" },
              { id: "d", text: "equator to equator" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Field lines",
                statement: "N → S outside magnet.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "N \\rightarrow S \\text{ outside}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** North pole to south pole",
            commonErrors: ["Reversing — inside the magnet lines run S to N."],
          },
        },
        {
          id: "olphys-u6-magnetism-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A compass needle aligns itself with...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the Earth's magnetic field" },
              { id: "b", text: "gravity" },
              { id: "c", text: "the electric field" },
              { id: "d", text: "the direction of current only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Compass",
                statement: "Needle aligns with local magnetic field.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Earth's magnetic field}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The Earth's magnetic field",
            commonErrors: ["Confusing magnetic and electric fields."],
          },
        },
        {
          id: "olphys-u6-magnetism-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define an electromagnet and give one use.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electromagnet",
                statement:
                  "Temporary magnet: current-carrying coil, often with iron core.",
              },
            ],
            steps: [
              {
                reasoning: "Coil of wire carrying current (temporary magnet).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use: crane/relay/motor/generator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An electromagnet is a coil of wire carrying current (often with an iron core); used in cranes, relays and motors.",
            commonErrors: [
              "Describing a permanent magnet — electromagnets lose magnetism when current stops.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetism-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A transformer has 200 turns on its primary coil and 50 turns on its secondary coil. The input voltage is 240 V. Calculate the output voltage. ($V_p/V_s = N_p/N_s$)",
          response: {
            type: "numeric",
            parts: [{ label: "output voltage", answer: 60, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Vp/Vs = Np/Ns.",
              },
            ],
            steps: [
              {
                reasoning: "Vs = Vp × Ns/Np = 240 × 50/200.",
                working: "V_s = 240 \\times \\frac{50}{200}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vs = 60 V — step-down.",
                working: "V_s = 60 \\text{ V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 V",
            commonErrors: ["Inverting the turns ratio."],
          },
        },
        {
          id: "olphys-u6-magnetism-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A step-up transformer has 100 turns on the primary coil and 500 turns on the secondary coil. The input voltage is 12 V. (a) Calculate the output voltage. (b) State why it is called a step-up transformer.",
          response: {
            type: "numeric",
            parts: [{ label: "output voltage", answer: 60, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement:
                  "Vp/Vs = Np/Ns; more secondary turns → higher voltage.",
              },
            ],
            steps: [
              {
                reasoning: "Vs = 12 × 500/100.",
                working: "V_s = 12 \\times \\frac{500}{100}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vs = 60 V.",
                working: "V_s = 60 \\text{ V}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Output voltage higher than input because Ns > Np — step-up.",
                working: "V_s > V_p \\Rightarrow \\text{step-up}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "60 V; secondary has more turns so voltage is stepped up",
            commonErrors: ["Using Np/Ns in place of Ns/Np."],
          },
        },
        {
          id: "olphys-u6-magnetism-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a simple a.c. generator produces electricity.",
          parts: [
            {
              label: "a",
              prompt: "Describe the movement of the coil.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how a current is induced.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Generator",
                statement:
                  "Coil rotates in magnetic field → changing flux → induced AC.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A coil spins between magnet poles in a magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rotation is driven mechanically (e.g. turbine).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Rotation changes the magnetic flux through the coil.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Changing flux induces a voltage; direction alternates → AC.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) coil rotates in magnetic field (b) changing flux induces alternating current",
            commonErrors: [
              "Saying the magnet 'pushes' charge — it is electromagnetic induction.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetism-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which change would increase the voltage induced in a generator coil?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Removing the magnetic field" },
              { id: "b", text: "Using fewer turns on the coil" },
              { id: "c", text: "Slowing the rotation of the coil" },
              { id: "d", text: "Spinning the coil faster" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Faster change of flux → larger induced emf.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{faster rotation} \\Rightarrow \\text{greater emf}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Spinning the coil faster",
            commonErrors: ["Slowing rotation decreases induced voltage."],
          },
        },
        {
          id: "olphys-u6-magnetism-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the difference between alternating current (a.c.) and direct current (d.c.).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "AC/DC",
                statement:
                  "AC reverses direction periodically; DC flows one direction.",
              },
            ],
            steps: [
              {
                reasoning: "AC direction reverses repeatedly (e.g. 50 Hz).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "DC flows in one direction only (e.g. battery).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A.c. reverses direction periodically while d.c. flows in one direction only.",
            commonErrors: [
              "Saying a.c. has no direction — it has a reversing direction.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetism-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A transformer steps a 230 V supply down to 12 V. If the primary coil has 1150 turns, calculate the number of turns on the secondary coil. ($V_p/V_s = N_p/N_s$)",
          response: {
            type: "numeric",
            parts: [{ label: "secondary turns", answer: 60, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Np/Ns = Vp/Vs.",
              },
            ],
            steps: [
              {
                reasoning: "Ns = Np × Vs/Vp = 1150 × 12/230.",
                working: "N_s = 1150 \\times \\frac{12}{230}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ns = 60 turns.",
                working: "N_s = 60 \\text{ turns}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 turns",
            commonErrors: ["Multiplying by Vp/Vs instead of Vs/Vp."],
          },
        },
        {
          id: "olphys-u6-magnetism-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why transformers cannot operate with direct current (d.c.).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "Transformer needs changing magnetic flux — d.c. gives steady flux.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A voltage is only induced when magnetic flux changes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With d.c. the current and flux in the primary are steady.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No change of flux → no induced emf in secondary.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hence transformers only work with a.c.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "D.c. produces a steady magnetic flux so nothing is induced in the secondary — transformers need a.c.",
            commonErrors: [
              "Saying transformers 'burn out' with d.c. — the reason is no changing flux.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetism-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The strength of an electromagnet can be increased by...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "increasing the number of turns on the coil" },
              { id: "b", text: "using a plastic core" },
              { id: "c", text: "decreasing the current" },
              { id: "d", text: "removing the iron core" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "Stronger with more turns, more current, iron core.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{more turns} \\Rightarrow \\text{stronger}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Increasing the number of turns on the coil",
            commonErrors: ["Choosing options that weaken the field."],
          },
        },
        {
          id: "olphys-u6-magnetism-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a step-down transformer, the secondary voltage is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "higher than the primary voltage" },
              { id: "b", text: "zero" },
              { id: "c", text: "equal to the primary voltage" },
              { id: "d", text: "lower than the primary voltage" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Transformer",
                statement: "Step-down: Vs < Vp (fewer secondary turns).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V_s < V_p \\text{ for step-down}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Lower than the primary voltage",
            commonErrors: ["Confusing step-up with step-down."],
          },
        },
        {
          id: "cieolp-u6-magnetism-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two resistors in parallel across a 24 V supply. (a) Calculate the total resistance. (b) Calculate the current in each branch. (c) Calculate the total current. (d) Explain why the voltage is the same across each branch.",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "12 Ω" },
              { type: "resistor", label: "6 Ω" },
            ],
            caption: "Parallel resistors across 24 V.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel circuit",
                statement:
                  "$\\frac{1}{R}=\\frac{1}{R_1}+\\frac{1}{R_2}$; $I=V/R$; same V across branches.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate total resistance.",
                working:
                  "\\frac{1}{R} = \\frac{1}{12}+\\frac{1}{6} = \\frac{3}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State total resistance and branch currents.",
                working:
                  "R = 4\\ \\Omega;\\ I_1 = 2\\ \\text{A},\\ I_2 = 4\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add branch currents for total current.",
                working: "I = 2+4 = 6\\ \\text{A}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Explain parallel branches share the same potential difference.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $4$ Ω (b) $2$ A and $4$ A (c) $6$ A (d) same voltage",
            commonErrors: ["Adding resistances for a parallel circuit."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u6-electricity-magnetism-notes",
      title: "Electricity and magnetism — revision notes",
      summary:
        "V=IR, Q=It, P=VI, series/parallel, electromagnets, induction, transformers.",
      sections: [
        {
          heading: "Key facts",
          body: "V=IR, I=Q/t, P=VI. Series: same I; parallel: same V. Electromagnet: coil+current, stronger with turns/current/iron. Induction: changing flux→voltage. Transformer: Vp/Vs=Np/Ns.",
        },
        {
          heading: "Exam technique",
          body: "- Series adds resistance, parallel divides.\n- Transformer is step-up (more secondary turns) or step-down.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  barMagnetFigure,
  electromagnetFigure,
  generatorFigure,
  ivGraph,
  motorEffectFigure,
  parallelCircuit,
  seriesCircuit,
  transformerFigure,
} from "../figures.ts";

export const lessonp61: Lesson = {
  id: "ciep-u6-lesson-6-1",
  code: "6-1",
  title: "Electricity and Circuits",
  goal: "I CAN describe circuits, Ohm's law and electrical quantities.",
  standards: ["0655 6.1", "0655 6.2"],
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
      id: "ciep-u6-circuits",
      title: "Circuits and Ohm's law",
      skill:
        "Calculate current, voltage, resistance, charge and power; distinguish series/parallel.",
      lesson: {
        sections: [
          {
            heading: "Key equations",
            body: "**V = IR** (Ohm's law)\n**I = Q/t**\n**P = VI**\n\nSeries: same I, V splits. Parallel: same V, I splits.",
          },
          {
            heading: "Series vs parallel",
            figure: seriesCircuit({
              top: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
              ],
              caption:
                "Series: one path — same current through every component.",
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
              caption:
                "Home appliances are wired in parallel across the mains.",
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
          problem:
            "A 12 V battery drives 2 A through a resistor. Find resistance.",
          figure: ivGraph({
            resistance: 6,
            caption:
              "Ohmic resistor: $V = IR$ gives a straight line through the origin; gradient = $R$.",
          }),
          solution: "R = V/I = 12/2 = 6 Ω.",
        },
      },
      questions: [
        {
          id: "ciep-u6-circuits-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Ohm's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "R = V/I" },
              { id: "b", text: "I = V/R" },
              { id: "c", text: "V = IR" },
              { id: "d", text: "V = I/R" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** V = IR",
            commonErrors: ["All are rearrangements — the law is V=IR."],
          },
        },
        {
          id: "ciep-u6-circuits-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 6 V battery drives 0.5 A. Calculate resistance.",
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
          id: "ciep-u6-circuits-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two 4 Ω resistors are in series. Calculate total resistance and explain current.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "4 Ω" },
              { type: "resistor", label: "4 Ω" },
            ],
            caption: "Series resistors: the same current passes through each.",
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
          id: "ciep-u6-circuits-q4",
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
          id: "ciep-u6-circuits-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The relationship between charge, current and time is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$t = IQ$" },
              { id: "b", text: "$I = Qt$" },
              { id: "c", text: "$Q = It$" },
              { id: "d", text: "$Q = I/t$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Charge", statement: "$Q = It$" },
            ],
            steps: [
              {
                reasoning: "Recall the charge equation.",
                working: "Q = It",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $Q = It$",
            commonErrors: ["Dividing current by time instead of multiplying."],
          },
        },
        {
          id: "ciep-u6-circuits-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A charge of 30 C flows for 6 s. Calculate the current in amperes.",
          response: {
            type: "numeric",
            parts: [{ label: "Current", answer: 5, unit: "A" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Current", statement: "$I = Q/t$" },
            ],
            steps: [
              {
                reasoning: "Use $I = Q/t$.",
                working: "I = 30/6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the current.",
                working: "I = 5\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$ A",
            commonErrors: ["Multiplying charge by time instead of dividing."],
          },
        },
        {
          id: "ciep-u6-circuits-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a series circuit, which quantity is the same through every component?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Current" },
              { id: "b", text: "Voltage" },
              { id: "c", text: "Resistance" },
              { id: "d", text: "Power" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Series circuit",
                statement: "Same current everywhere.",
              },
            ],
            steps: [
              {
                reasoning: "Recall series-circuit behaviour.",
                working: "\\text{same current}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Current",
            commonErrors: [
              "Thinking voltage is shared equally rather than current being constant.",
            ],
          },
        },
        {
          id: "ciep-u6-circuits-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resistor has voltage 24 V across it and current 3 A. Calculate its resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "Resistance", answer: 8, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Ohm's law", statement: "$R = V/I$" },
            ],
            steps: [
              {
                reasoning: "Use $R = V/I$.",
                working: "R = 24/3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the resistance.",
                working: "R = 8\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$ Ω",
            commonErrors: ["Multiplying voltage by current."],
          },
        },
        {
          id: "ciep-u6-circuits-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a parallel circuit, which quantity is the same across each branch?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Voltage" },
              { id: "b", text: "Charge" },
              { id: "c", text: "Current" },
              { id: "d", text: "Resistance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Parallel circuit",
                statement: "Same voltage across branches.",
              },
            ],
            steps: [
              {
                reasoning: "Recall parallel-circuit behaviour.",
                working: "\\text{same voltage}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Voltage",
            commonErrors: ["Thinking current is the same in every branch."],
          },
        },
        {
          id: "ciep-u6-circuits-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Electrical power is calculated using:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = V/I$" },
              { id: "b", text: "$P = IR$" },
              { id: "c", text: "$P = IV$" },
              { id: "d", text: "$P = Q/t$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$P = IV$" },
            ],
            steps: [
              {
                reasoning: "Recall the power equation.",
                working: "P = IV",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $P = IV$",
            commonErrors: ["Confusing power with current $I=Q/t$."],
          },
        },
        {
          id: "ciep-u6-circuits-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A device has voltage 12 V and current 2.5 A. Calculate its power.",
          response: {
            type: "numeric",
            parts: [{ label: "Power", answer: 30, unit: "W" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "$P = IV$" },
            ],
            steps: [
              {
                reasoning: "Use $P = IV$.",
                working: "P = 12 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the power.",
                working: "P = 30\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30$ W",
            commonErrors: [
              "Dividing voltage by current instead of multiplying.",
            ],
          },
        },
        {
          id: "ciep-u6-circuits-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A current of 2 A flows for 10 s. The charge transferred is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$200$ C" },
              { id: "b", text: "$12$ C" },
              { id: "c", text: "$5$ C" },
              { id: "d", text: "$20$ C" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Charge", statement: "$Q = It$" },
            ],
            steps: [
              {
                reasoning: "Multiply current by time.",
                working: "Q = 2 \\times 10 = 20\\ \\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $20$ C",
            commonErrors: ["Dividing current by time."],
          },
        },
        {
          id: "ciep-u6-circuits-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Resistors of 6 Ω, 9 Ω and 15 Ω are connected in series. Calculate the total resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "Total resistance", answer: 30, unit: "Ω" }],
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
                reasoning: "Add the resistances.",
                working: "6+9+15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the total resistance.",
                working: "30\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30$ Ω",
            commonErrors: ["Using the parallel reciprocal formula."],
          },
        },
        {
          id: "ciep-u6-circuits-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Domestic appliances are connected in parallel mainly so that:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Each receives the full mains voltage and operates independently",
              },
              { id: "b", text: "One fuse protects all appliances" },
              { id: "c", text: "The total resistance is maximised" },
              { id: "d", text: "They share the same current" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Domestic wiring",
                statement: "Parallel gives full voltage and independence.",
              },
            ],
            steps: [
              {
                reasoning: "Recall why homes use parallel circuits.",
                working: "\\text{full voltage, independent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Each receives the full mains voltage and operates independently",
            commonErrors: ["Thinking series wiring would be more convenient."],
          },
        },
        {
          id: "ciep-u6-circuits-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two 12 Ω resistors are connected in parallel. Calculate the total resistance.",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "12 Ω" },
              { type: "resistor", label: "12 Ω" },
            ],
            caption: "Two equal parallel branches split the current equally.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Total resistance", answer: 6, unit: "Ω" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel resistance",
                statement: "$1/R = 1/R_1 + 1/R_2$",
              },
            ],
            steps: [
              {
                reasoning: "Write the reciprocal sum.",
                working: "1/R = 1/12 + 1/12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the sum.",
                working: "1/R = 2/12 = 1/6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the resistance.",
                working: "R = 6\\ \\Omega",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ Ω",
            commonErrors: ["Adding the resistances to obtain 24 Ω."],
          },
        },
        {
          id: "ciep-u6-circuits-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare series and parallel circuits for current, voltage and resistance.",
          parts: [
            {
              label: "a",
              prompt: "Describe current in each arrangement.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe voltage in each arrangement.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State why parallel wiring is used in homes.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Circuits",
                statement:
                  "Series: same I, shared V; parallel: shared I, same V.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Series current is the same through all components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Parallel current splits between branches.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Series voltage is shared between components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Parallel voltage is the same across each branch.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Each appliance gets the full mains voltage.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Appliances operate independently if one fails.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) series same current, parallel splits (b) series shared voltage, parallel same voltage (c) full voltage and independence",
            commonErrors: ["Swapping the current and voltage rules."],
          },
        },
      ],
    },
    {
      id: "ciep-u6-magnetism",
      title: "Magnetism and electromagnetism",
      skill:
        "Describe magnetic fields, electromagnets and electromagnetic induction.",
      lesson: {
        sections: [
          {
            heading: "Magnets and fields",
            figure: barMagnetFigure({
              caption:
                "Field lines leave the N pole and enter the S pole outside the magnet.",
            }),
            body: "Magnetic field: region around magnet where force acts. Field lines: N→S outside magnet. Earth's magnetic field similar. Compass needle aligns with field.",
          },
          {
            heading: "Electromagnets",
            figure: electromagnetFigure({
              caption: "Current in the coil magnetises the soft iron core.",
            }),
            body: "Coil of wire + current → magnetic field. Strength increases with more turns, higher current, iron core. Uses: cranes, relays, motors, generators.",
          },
          {
            heading: "Electromagnetic induction",
            figure: transformerFigure({
              caption:
                "Mutual induction between primary and secondary coils on a laminated iron core.",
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
          problem:
            "A transformer has 1000 primary turns and 100 secondary turns. If input is 230 V, output?",
          figure: transformerFigure({
            caption: "Step-down transformer: $N_s < N_p$ so $V_s < V_p$.",
          }),
          solution: "V_s = 230 × (100/1000) = 23 V — step-down transformer.",
        },
      },
      questions: [
        {
          id: "ciep-u6-magnetism-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does an electromagnet consist of?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Battery alone" },
              { id: "b", text: "Permanent magnet only" },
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
          id: "ciep-u6-magnetism-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways to increase electromagnet strength.",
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
          id: "ciep-u6-magnetism-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a generator produces electricity.",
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
          id: "ciep-u6-magnetism-q4",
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
          id: "ciep-u6-magnetism-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Outside a magnet, magnetic field lines are directed:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In circles around the magnet" },
              { id: "b", text: "From north to south" },
              { id: "c", text: "Toward the centre only" },
              { id: "d", text: "From south to north" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Field lines",
                statement: "Outside a magnet they run N to S.",
              },
            ],
            steps: [
              {
                reasoning: "Recall field-line direction.",
                working: "N \\to S",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** From north to south",
            commonErrors: ["Reversing the direction outside the magnet."],
          },
        },
        {
          id: "ciep-u6-magnetism-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A transformer has 500 primary turns and 100 secondary turns. The primary voltage is 240 V. Calculate the secondary voltage.",
          response: {
            type: "numeric",
            parts: [{ label: "Secondary voltage", answer: 48, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$V_s = V_p N_s/N_p$",
              },
            ],
            steps: [
              {
                reasoning: "Use the turns ratio.",
                working: "V_s = 240 \\times 100/500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the ratio.",
                working: "100/500 = 0.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the voltage.",
                working: "V_s = 48\\ \\text{V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48$ V",
            commonErrors: ["Multiplying by $N_p/N_s$ instead of $N_s/N_p$."],
          },
        },
        {
          id: "ciep-u6-magnetism-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which change increases the strength of an electromagnet most directly?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing the current" },
              { id: "b", text: "Using fewer turns" },
              { id: "c", text: "Removing the iron core" },
              { id: "d", text: "Using a thicker insulating sleeve only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement:
                  "Strength increases with current, turns and iron core.",
              },
            ],
            steps: [
              {
                reasoning: "Recall factors affecting electromagnet strength.",
                working: "\\text{more current/turns/core}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Increasing the current",
            commonErrors: ["Thinking fewer turns would strengthen the field."],
          },
        },
        {
          id: "ciep-u6-magnetism-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An electromagnet's coil turns are doubled while current and core stay the same. By what factor does the magnetic effect approximately change?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "Field strength increases with number of turns.",
              },
            ],
            steps: [
              {
                reasoning: "Doubling turns doubles the magnetic effect.",
                working: "2 \\times \\text{original}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$",
            commonErrors: [
              "Assuming the effect is unchanged because current is constant.",
            ],
          },
        },
        {
          id: "ciep-u6-magnetism-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which hand rule is used for the motor effect?",
          figure: motorEffectFigure({
            caption:
              "Current in a magnetic field experiences a force — direction found by Fleming's left-hand rule.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fleming's left-hand rule" },
              { id: "b", text: "The right-hand grip rule only" },
              { id: "c", text: "Fleming's right-hand rule" },
              { id: "d", text: "No hand rule" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Motor effect",
                statement: "Fleming's left-hand rule gives force direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall motor versus generator rules.",
                working: "\\text{left-hand for motor}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Fleming's left-hand rule",
            commonErrors: ["Confusing motor and generator hand rules."],
          },
        },
        {
          id: "ciep-u6-magnetism-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Like magnetic poles:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repel" },
              { id: "b", text: "Attract" },
              { id: "c", text: "Neutralise" },
              { id: "d", text: "Rotate only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetic poles",
                statement: "Like poles repel.",
              },
            ],
            steps: [
              {
                reasoning: "Recall pole interaction.",
                working: "\\text{like repel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Repel",
            commonErrors: ["Confusing like and unlike poles."],
          },
        },
        {
          id: "ciep-u6-magnetism-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A transformer has 1000 primary turns and 250 secondary turns. The input voltage is 240 V. Calculate the output voltage.",
          response: {
            type: "numeric",
            parts: [{ label: "Output voltage", answer: 60, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$V_s = V_p N_s/N_p$",
              },
            ],
            steps: [
              {
                reasoning: "Use the turns ratio.",
                working: "V_s = 240 \\times 250/1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the ratio.",
                working: "250/1000 = 0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the output voltage.",
                working: "V_s = 60\\ \\text{V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60$ V",
            commonErrors: ["Using $N_p/N_s$ and obtaining 960 V."],
          },
        },
        {
          id: "ciep-u6-magnetism-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "An EMF is induced in a coil when:",
          figure: generatorFigure({
            caption:
              "A coil rotating in a magnetic field has changing flux linkage, so an EMF is induced.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The coil carries no current" },
              { id: "b", text: "The magnetic field is constant" },
              { id: "c", text: "The magnetic flux through the coil changes" },
              { id: "d", text: "The magnet is stationary inside the coil" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux induces EMF.",
              },
            ],
            steps: [
              {
                reasoning: "Recall Faraday's induction condition.",
                working: "\\Delta \\Phi \\to EMF",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The magnetic flux through the coil changes",
            commonErrors: ["Thinking a steady magnetic field induces current."],
          },
        },
        {
          id: "ciep-u6-magnetism-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An ideal transformer has input 240 V and output 12 V. The output current is 5 A. Calculate the input current.",
          response: {
            type: "numeric",
            parts: [{ label: "Input current", answer: 0.25, unit: "A" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power conservation",
                statement: "$V_pI_p = V_sI_s$",
              },
            ],
            steps: [
              {
                reasoning: "Equate input and output power.",
                working: "240 I_p = 12 \\times 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate output power.",
                working: "12 \\times 5 = 60\\ \\text{W}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find input current.",
                working: "I_p = 60/240 = 0.25\\ \\text{A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.25$ A",
            commonErrors: ["Assuming current is unchanged by the transformer."],
          },
        },
        {
          id: "ciep-u6-magnetism-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A step-down transformer has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "More secondary turns than primary turns" },
              { id: "b", text: "Equal turns on both coils" },
              { id: "c", text: "No secondary coil" },
              { id: "d", text: "Fewer secondary turns than primary turns" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Step-down transformer",
                statement: "$N_s < N_p$ gives lower voltage.",
              },
            ],
            steps: [
              {
                reasoning: "Recall step-down turn ratio.",
                working: "N_s < N_p",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Fewer secondary turns than primary turns",
            commonErrors: ["Confusing step-up and step-down transformers."],
          },
        },
        {
          id: "ciep-u6-magnetism-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A transformer steps 240 V up to 480 V. The primary coil has 500 turns. Calculate the secondary turns needed.",
          response: {
            type: "numeric",
            parts: [{ label: "Secondary turns", answer: 1000, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "$V_p/V_s = N_p/N_s$",
              },
            ],
            steps: [
              {
                reasoning: "Use $N_s/N_p = V_s/V_p$.",
                working: "N_s/500 = 480/240",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the voltage ratio.",
                working: "480/240 = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate secondary turns.",
                working: "N_s = 2 \\times 500 = 1000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1000$ turns",
            commonErrors: [
              "Using the inverse voltage ratio and getting 250 turns.",
            ],
          },
        },
        {
          id: "ciep-u6-magnetism-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe electromagnets, the motor effect and transformers.",
          parts: [
            {
              label: "a",
              prompt: "Explain how an electromagnet is made stronger.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State what Fleming's left-hand rule predicts.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the transformer voltage-turns relationship.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electromagnetism",
                statement:
                  "Current coil magnet; left-hand motor rule; V proportional to turns.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Increase current or number of coil turns.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "An iron core also increases strength.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "First finger field, seCond finger current.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Thumb gives the direction of force/motion.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Voltage is proportional to number of turns.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$V_p/V_s = N_p/N_s$ for an ideal transformer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) more current/turns or iron core (b) thumb gives force direction (c) $V_p/V_s=N_p/N_s$",
            commonErrors: ["Using the right-hand rule for the motor effect."],
          },
        },
        {
          id: "ciep-u6-magnetism-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a transformer with 200 primary turns and 800 secondary turns connected to a 230 V a.c. supply. Using the figure and $V_p/V_s = N_p/N_s$: (a) State whether this is a step-up or step-down transformer. (b) Calculate the output voltage. (c) The output supplies a 92 V lamp — is the lamp operating at the correct voltage?",
          figure: transformerFigure({
            caption: "Step-up transformer: $N_s = 4N_p$, so $V_s = 4V_p$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer ratio",
                statement:
                  "$V_p/V_s = N_p/N_s$; power conserved so $V_pI_p = V_sI_s$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Secondary has more turns than primary → step-up transformer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $V_s = V_p N_s/N_p = 230 \\times 800/200$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Output voltage $= 920$ V.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "920 V > 92 V, so the lamp is not operating at the correct voltage (it would be damaged).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) step-up (b) $V_s = 920$ V (c) no — output is ten times the lamp rating",
            commonErrors: [
              "Inverting the ratio to give 57.5 V; forgetting to compare with the lamp rating.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u6-electricity-magnetism-notes",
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

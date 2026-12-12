import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  coulombFigure,
  graphFigure,
  processFigure,
  seriesCircuit,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "edialphys-u1-lesson-1-3",
  code: "1-3",
  title: "Electricity — Current, Voltage and Resistance",
  goal: "I CAN describe current, voltage, resistance and apply Ohm's law and circuit rules.",
  standards: ["P1 Particles and radiation", "Electricity"],
  vocabulary: [
    {
      term: "Current (I)",
      definition: "Rate of flow of charge, in amperes (A = C/s).",
    },
    {
      term: "Voltage / p.d. (V)",
      definition: "Energy per unit charge; volts (J/C).",
    },
    {
      term: "Resistance (R)",
      definition: "Opposition to current; ohms (V/A).",
    },
    {
      term: "Ohm's law",
      definition: "V = IR for ohmic conductors at constant temperature.",
    },
  ],
  concepts: [
    {
      id: "edialphys-u1-ohm",
      title: "Ohm's law and circuits",
      skill: "Apply Ohm's law, series/parallel rules and calculate power.",
      lesson: {
        sections: [
          {
            heading: "Basic quantities",
            figure: acctTable(
              ["Quantity", "Definition", "Unit"],
              [
                ["Current $I$", "Charge per unit time, $I = Q/t$", "$\\text{A} = \\text{C/s}$"],
                ["Voltage $V$", "Energy per unit charge, $V = W/Q$", "$\\text{V} = \\text{J/C}$"],
                ["Resistance $R$", "Opposition to current, $R = V/I$", "$\\Omega = \\text{V/A}$"],
                ["Power $P$", "$P = VI = I^2R = V^2/R$", "$\\text{W} = \\text{J/s}$"],
              ],
              {
                caption:
                  "Ohm's law $V = IR$ holds for ohmic conductors at constant temperature.",
              },
            ),
            body: "Current I = Q/t (charge/time). Voltage V = W/Q (energy/charge). Resistance R = V/I. Ohm's law: V = IR for ohmic conductors (constant R). Power P = VI = I²R = V²/R.",
          },
          {
            heading: "Series and parallel",
            figure: compareTables(
              {
                title: "Series",
                columns: ["Feature", "Rule"],
                rows: [
                  ["Current", "Same through every component"],
                  ["Voltage", "Adds across components"],
                  ["Resistance", "$R_{\\text{total}} = R_1 + R_2 + \\cdots$"],
                  ["One break", "Stops the whole circuit"],
                ],
              },
              {
                title: "Parallel",
                columns: ["Feature", "Rule"],
                rows: [
                  ["Voltage", "Same across each branch"],
                  ["Current", "Adds across branches"],
                  ["Resistance", "$\\frac{1}{R_{\\text{total}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots$"],
                  ["One break", "Only that branch stops"],
                ],
              },
              {
                caption:
                  "Household circuits use parallel so appliances get full voltage independently.",
              },
            ),
            body: "Series: same current, voltages add, R_total = R₁+R₂+… Parallel: same voltage, currents add, 1/R_total = 1/R₁+1/R₂+… Household circuits use parallel so appliances get full voltage independently.",
          },
          {
            heading: "Non-ohmic conductors",
            figure: acctTable(
              ["Component", "Behaviour"],
              [
                ["Filament bulb", "$R$ increases with temperature — I–V curve bends"],
                ["Diode", "Conducts in one direction only"],
                ["Thermistor", "$R$ decreases as temperature rises"],
                ["LDR", "$R$ decreases as light intensity rises"],
              ],
              {
                caption:
                  "Thermistors and LDRs are used in temperature and light sensors/switches.",
              },
            ),
            body: "Filament bulb: R increases with T (I-V curve bends). Diode: conducts one direction only. Thermistor: R decreases with T. LDR: R decreases with light. Used in sensors/switches.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "V = IR" },
          { name: "Key formula", statement: "P = VI = I²R" },
          { name: "Series", statement: "R=ΣR; Parallel: 1/R=Σ(1/R)" },
        ],
        workedExample: {
          problem:
            "A 12 V battery drives 2 A through a resistor. Find R and P.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$V$", "$12\\ \\text{V}$"],
              ["$I$", "$2\\ \\text{A}$"],
            ],
            {
              caption: "$R = \\frac{V}{I}$ and $P = VI$",
            },
          ),
          solution: "R = V/I = 12/2 = 6 Ω. P = VI = 12×2 = 24 W.",
        },
      },
      questions: [
        {
          id: "edialphys-ohm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Ohm's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V = I/R" },
              { id: "b", text: "R = VI" },
              { id: "c", text: "V = IR" },
              { id: "d", text: "I = VR" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Ohm's law", statement: "V = IR." },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** V = IR",
          },
        },
        {
          id: "edialphys-ohm-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two 6 Ω resistors are in series across 12 V. Find total resistance and current.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "6 Ω" },
              { type: "resistor", label: "6 Ω" },
            ],
            cells: 1,
            ammeter: true,
            caption: "12 V supply — same current through both resistors.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Series circuit",
                statement: "R adds; I same.",
              },
            ],
            steps: [
              { reasoning: "R_total = 6+6 = 12 Ω.", marks: 1, markCode: "M" },
              { reasoning: "I = V/R = 12/12 = 1 A.", marks: 1, markCode: "M" },
              { reasoning: "Answers.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "R = 12 Ω, I = 1 A",
            commonErrors: ["Using parallel formula."],
          },
        },
        {
          id: "edialphys-ohm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a filament bulb's resistance increases as it heats up.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Non-ohmic",
                statement: "R increases with T in metals.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metal ions vibrate more as T rises → impede electron flow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Resistance increases with temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Current doesn't rise proportionally with V → non-ohmic.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "I-V curve bends toward voltage axis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Lattice vibrations increase → R rises",
            commonErrors: ["Saying bulb is ohmic."],
          },
        },
        {
          id: "edialphys-ohm-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare series and parallel circuits.",
          figure: compareTables(
            {
              title: "Series",
              columns: ["Aspect", "Rule"],
              rows: [
                ["Current", "Same everywhere"],
                ["Voltage", "Shares add to supply"],
                ["Resistance", "$R_{\\text{tot}} = \\Sigma R$"],
              ],
            },
            {
              title: "Parallel",
              columns: ["Aspect", "Rule"],
              rows: [
                ["Voltage", "Same across each branch"],
                ["Current", "Branch currents add"],
                ["Resistance", "$\\frac{1}{R_{\\text{tot}}} = \\Sigma \\frac{1}{R}$"],
              ],
            },
            {
              caption: "Use the table to structure your comparison.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Current and voltage distribution.",
              marks: 4,
            },
            { label: "b", prompt: "Total resistance formulas.", marks: 3 },
            {
              label: "c",
              prompt: "Why household circuits use parallel.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Series vs parallel",
                statement: "Current same vs voltage same.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Series: same current through all; voltages add.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Parallel: same voltage across all; currents add.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Series: one break stops all; parallel: independent branches.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State comparison.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Series: R_total = R₁+R₂+…",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Parallel: 1/R_total = 1/R₁+1/R₂+…",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Parallel total < smallest individual R.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Each appliance gets full mains voltage independently.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "One appliance off/break doesn't affect others.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Total current drawn is sum → can trip fuse.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Series: I same; parallel: V same, used in homes",
            commonErrors: ["Wrong resistance formula."],
          },
        },
      ],
    },
    {
      id: "edialphys-u1-static",
      title: "Static electricity",
      skill: "Explain charging by friction/induction and electrostatic forces.",
      lesson: {
        sections: [
          {
            heading: "Charging",
            figure: processFigure(
              [
                {
                  title: "Friction",
                  subtitle: "Rub insulators — electrons transfer",
                  icon: "repeat",
                },
                {
                  title: "Conduction",
                  subtitle: "Charge moves by direct contact",
                  icon: "arrow-right",
                },
                {
                  title: "Induction",
                  subtitle: "Charge redistributes without contact; earth removes it",
                  icon: "zap",
                },
              ],
              {
                caption:
                  "Only insulators retain charge by friction; conductors are charged by conduction or induction.",
              },
            ),
            body: "Friction: electrons transfer between materials (e.g. polythene rubbed with wool → negative). Conduction: charge moves by contact. Induction: charged object repels/attracts electrons in conductor without contact; earth wire removes charge.",
          },
          {
            heading: "Coulomb's law",
            figure: coulombFigure({
              caption:
                "$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$ — inverse-square law; like charges repel, unlike attract.",
            }),
            body: "F = kq₁q₂/r² where k = 9×10⁹ N m² C⁻². Like charges repel, unlike attract. Force ∝ 1/r² — decreases rapidly with distance.",
          },
          {
            heading: "Applications",
            figure: acctTable(
              ["Application", "How static electricity is used"],
              [
                ["Photocopiers", "Charged drum attracts toner particles"],
                ["Paint spraying", "Charged paint droplets are attracted to the object"],
                ["Electrostatic precipitators", "Charged plates remove soot from smoke"],
                ["Lightning", "Charge separation in clouds drives a discharge"],
              ],
              {
                caption:
                  "Sparks can ignite flammable vapours — earthing is important.",
              },
            ),
            body: "Photocopiers, paint spraying (electrostatic), lightning, electrostatic precipitators remove soot. Sparks can ignite flammable vapours — earthing important.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "F = (1/4πε₀) × q₁q₂/r²" },
        ],
        workedExample: {
          problem:
            "Two charges +3 μC and −3 μC are 0.1 m apart. Describe the force direction.",
          figure: coulombFigure({
            q1: "$+3\\ \\mu\\text{C}$",
            q2: "$-3\\ \\mu\\text{C}$",
            separation: "$r = 0.1\\ \\text{m}$",
            caption:
              "Unlike charges attract — field lines run from $+$ to $-$.",
          }),
          solution:
            "Unlike charges attract — force is attractive, pulling them together.",
        },
      },
      questions: [
        {
          id: "edialphys-static-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Like charges:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Neutralise" },
              { id: "b", text: "Attract" },
              { id: "c", text: "Cancel" },
              { id: "d", text: "Repel" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coulomb",
                statement: "Like repel, unlike attract.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Repel",
          },
        },
        {
          id: "edialphys-static-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain charging by induction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Induction",
                statement:
                  "Charge redistributes in conductor near charged object.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Charged object near conductor repels/attracts electrons → charge separation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Earth wire removes induced charge from far side.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Remove earth then charged object → conductor retains induced charge.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Charge redistribution + earthing → induced charge",
            commonErrors: ["Confusing with friction."],
          },
        },
        {
          id: "edialphys-static-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "State Coulomb's law and describe how force varies with distance.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [1, 9],
                  [1.5, 4],
                  [2, 2.25],
                  [3, 1],
                  [4, 0.5625],
                  [5, 0.36],
                ],
                color: "#2563eb",
              },
            ],
            caption:
              "$F \\propto \\frac{1}{r^2}$ — doubling $r$ quarters $F$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coulomb's law",
                statement: "F ∝ q₁q₂/r².",
              },
            ],
            steps: [
              {
                reasoning: "F = kq₁q₂/r² (k = 9×10⁹).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Force proportional to product of charges.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inverse square law — doubles distance → quarter force.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Like repel, unlike attract.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "F ∝ q₁q₂/r²; inverse square",
            commonErrors: ["Linear not inverse-square."],
          },
        },
        {
          id: "edialphys-static-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe methods of charging a conductor and compare them.",
          figure: acctTable(
            ["Method", "Contact?", "Result"],
            [
              ["Friction", "Rubbing (insulators)", "Both objects oppositely charged"],
              ["Conduction", "Yes — direct contact", "Charge shared, same sign"],
              ["Induction", "No — earthing used", "Net induced charge remains"],
            ],
            {
              caption: "Use the table to structure your comparison.",
            },
          ),
          parts: [
            { label: "a", prompt: "Charging by friction.", marks: 3 },
            { label: "b", prompt: "Charging by conduction.", marks: 3 },
            { label: "c", prompt: "Charging by induction.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Charging methods",
                statement: "Friction/conduction/induction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rub two insulators → electrons transfer → both charged oppositely.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Only insulators retain charge.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Example: polythene + wool.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Touch charged object to conductor → charge shares.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both end same sign charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Requires contact.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Charged object near (not touching) conductor redistributes charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Earth connection removes induced charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Remove earth then object → net induced charge remains.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "No contact needed — used in photocopiers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Friction: insulators; conduction: contact share; induction: no contact",
            commonErrors: ["Confusing induction and conduction."],
          },
        },
        {
          id: "edialphys-static-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two point charges. (a) Calculate the magnitude of the force between them when they are $0.05\\ \\text{m}$ apart. (b) Calculate the force when the separation is doubled to $0.10\\ \\text{m}$.",
          figure: coulombFigure({
            q1: "$+4\\ \\mu\\text{C}$",
            q2: "$+2\\ \\mu\\text{C}$",
            separation: "$r = 0.05\\ \\text{m}$",
            caption:
              "$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$, $\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^{9}\\ \\text{N m}^2\\text{C}^{-2}$",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Force at 0.05 m", answer: 28.8, tolerance: 0.1, unit: "N" },
              { label: "(b) Force at 0.10 m", answer: 7.2, tolerance: 0.1, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Coulomb's law",
                statement:
                  "$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$ — inverse square in $r$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Substitute $q_1 = 4 \\times 10^{-6}$ C, $q_2 = 2 \\times 10^{-6}$ C, $r = 0.05$ m.",
                working:
                  "F = \\frac{(9 \\times 10^{9})(4 \\times 10^{-6})(2 \\times 10^{-6})}{(0.05)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Force magnitude at 0.05 m.",
                working: "F = \\frac{9 \\times 10^{9} \\times 8 \\times 10^{-12}}{2.5 \\times 10^{-3}} = 28.8\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Doubling $r$ divides $F$ by $2^2 = 4$ (inverse-square law).",
                working: "F' = \\frac{28.8}{4} = 7.2\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force at 0.10 m separation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 28.8 N (b) 7.2 N",
            commonErrors: [
              "Dividing by 2 instead of 4 when doubling the separation.",
            ],
          },
        },
      ],
    },
  ],
};

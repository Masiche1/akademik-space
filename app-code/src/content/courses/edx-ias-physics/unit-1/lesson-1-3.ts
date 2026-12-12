import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  labeledFigure,
  parallelCircuit,
  processFigure,
  seriesCircuit,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "ediasphys-u1-lesson-1-3",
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
      id: "ediasphys-u1-ohm",
      title: "Ohm's law and circuits",
      skill: "Apply Ohm's law, series/parallel rules and calculate power.",
      lesson: {
        sections: [
          {
            heading: "Basic quantities",
            body: "Current I = Q/t (charge/time). Voltage V = W/Q (energy/charge). Resistance R = V/I. Ohm's law: V = IR for ohmic conductors (constant R). Power P = VI = I²R = V²/R.",
            figure: seriesCircuit({
              cells: 1,
              ammeter: true,
              top: [{ type: "resistor", label: "R" }],
              caption:
                "A simple circuit: cell drives current $I$ through $R$; ammeter measures $I$, $V = IR$.",
            }),
          },
          {
            heading: "Series and parallel",
            body: "Series: same current, voltages add, R_total = R₁+R₂+… Parallel: same voltage, currents add, 1/R_total = 1/R₁+1/R₂+… Household circuits use parallel so appliances get full voltage independently.",
            figure: parallelCircuit({
              cells: 1,
              branches: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
                { type: "lamp", label: "L" },
              ],
              caption:
                "Parallel circuit — each branch has the same voltage $V$; currents add.",
            }),
          },
          {
            heading: "Non-ohmic conductors",
            body: "Filament bulb: R increases with T (I-V curve bends). Diode: conducts one direction only. Thermistor: R decreases with T. LDR: R decreases with light. Used in sensors/switches.",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 6],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 1.8],
                    [4, 3],
                    [6, 3.6],
                    [8, 3.9],
                    [10, 4.1],
                  ],
                  color: "#dc2626",
                  label: "filament bulb (bends — R rises)",
                },
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 0.5],
                    [4, 1],
                    [6, 1.5],
                    [8, 2],
                    [10, 2.5],
                  ],
                  color: "#2563eb",
                  label: "ohmic (straight)",
                },
              ],
              caption:
                "I–V characteristics: the ohmic conductor is linear; the filament bulb's resistance grows as it heats.",
            }),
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
          solution: "R = V/I = 12/2 = 6 Ω. P = VI = 12×2 = 24 W.",
          figure: seriesCircuit({
            cells: 1,
            ammeter: true,
            top: [{ type: "resistor", label: "R = 6 Ω" }],
            caption:
              "$V = 12\\ \\text{V}$, $I = 2\\ \\text{A}$ → $R = V/I = 6\\ \\Omega$, $P = VI = 24\\ \\text{W}$.",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-ohm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Ohm's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "V = IR" },
              { id: "b", text: "R = VI" },
              { id: "c", text: "I = VR" },
              { id: "d", text: "V = I/R" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Ohm's law", statement: "V = IR." },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** V = IR",
          },
        },
        {
          id: "ediasphys-ohm-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two 6 Ω resistors are in series across 12 V. Find total resistance and current.",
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
          id: "ediasphys-ohm-q3",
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
          id: "ediasphys-ohm-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare series and parallel circuits.",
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
      id: "ediasphys-u1-static",
      title: "Static electricity",
      skill: "Explain charging by friction/induction and electrostatic forces.",
      lesson: {
        sections: [
          {
            heading: "Charging",
            body: "Friction: electrons transfer between materials (e.g. polythene rubbed with wool → negative). Conduction: charge moves by contact. Induction: charged object repels/attracts electrons in conductor without contact; earth wire removes charge.",
            figure: processFigure(
              [
                {
                  title: "Friction",
                  subtitle: "Electrons transfer between rubbed insulators",
                  icon: "zap",
                },
                {
                  title: "Conduction",
                  subtitle: "Charge moves by direct contact",
                  icon: "repeat",
                },
                {
                  title: "Induction",
                  subtitle: "Charge redistributes — no contact needed",
                  icon: "arrow-right",
                },
              ],
              {
                caption:
                  "Three ways to charge a body: friction, conduction and induction.",
              },
            ),
          },
          {
            heading: "Coulomb's law",
            body: "F = kq₁q₂/r² where k = 9×10⁹ N m² C⁻². Like charges repel, unlike attract. Force ∝ 1/r² — decreases rapidly with distance.",
            figure: labeledFigure({
              width: 340,
              height: 220,
              shapes: [
                {
                  t: "circle",
                  cx: 90,
                  cy: 110,
                  r: 30,
                  fill: "url(#g-rose)",
                  opacity: 0.7,
                },
                {
                  t: "circle",
                  cx: 250,
                  cy: 110,
                  r: 30,
                  fill: "url(#g-cyan)",
                  opacity: 0.7,
                },
                {
                  t: "path",
                  d: "M 95 70 L 140 55 L 150 75 Z",
                  fill: "#dc2626",
                },
                {
                  t: "path",
                  d: "M 245 70 L 200 55 L 190 75 Z",
                  fill: "#2563eb",
                },
                {
                  t: "line",
                  x1: 120,
                  y1: 110,
                  x2: 220,
                  y2: 110,
                  stroke: "#64748b",
                  strokeWidth: 1.5,
                  dashed: true,
                },
              ],
              labels: [
                { text: "$+q_1$", at: [90, 110], anchor: "middle" },
                { text: "$-q_2$", at: [250, 110], anchor: "middle" },
                { text: "r", at: [170, 128], anchor: "middle" },
                {
                  text: "attractive force $F$",
                  at: [170, 40],
                  anchor: "middle",
                },
              ],
              caption:
                "Coulomb's law: $F = \\dfrac{kq_1q_2}{r^2}$ — unlike charges attract, like charges repel; force falls as $1/r^2$.",
            }),
          },
          {
            heading: "Applications",
            body: "Photocopiers, paint spraying (electrostatic), lightning, electrostatic precipitators remove soot. Sparks can ignite flammable vapours — earthing important.",
            figure: acctTable(
              ["Application", "How electrostatics is used"],
              [
                ["Photocopier", "Toner particles charged, attracted to image"],
                ["Electrostatic paint spray", "Charged paint droplets attracted to object"],
                ["Precipitator", "Soot particles charged, collected on plates"],
                ["Lightning", "Charge build-up discharges between cloud and ground"],
              ],
              {
                caption:
                  "Electrostatic applications rely on attraction between unlike charges.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "F = (1/4πε₀) × q₁q₂/r²" },
        ],
        workedExample: {
          problem:
            "Two charges +3 μC and −3 μC are 0.1 m apart. Describe the force direction.",
          solution:
            "Unlike charges attract — force is attractive, pulling them together.",
          figure: labeledFigure({
            width: 340,
            height: 200,
            shapes: [
              {
                t: "circle",
                cx: 100,
                cy: 100,
                r: 28,
                fill: "url(#g-rose)",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 240,
                cy: 100,
                r: 28,
                fill: "url(#g-cyan)",
                opacity: 0.7,
              },
              {
                t: "path",
                d: "M 106 62 L 150 46 L 160 66 Z",
                fill: "#dc2626",
              },
              {
                t: "path",
                d: "M 234 62 L 190 46 L 180 66 Z",
                fill: "#2563eb",
              },
            ],
            labels: [
              { text: "$+3\\ \\mu\\text{C}$", at: [100, 100], anchor: "middle" },
              { text: "$-3\\ \\mu\\text{C}$", at: [240, 100], anchor: "middle" },
              { text: "$0.1\\ \\text{m}$", at: [170, 122], anchor: "middle" },
            ],
            caption:
              "$q_1 = +3\\ \\mu\\text{C}$, $q_2 = -3\\ \\mu\\text{C}$, $r = 0.1\\ \\text{m}$ — unlike charges attract.",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-static-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Like charges:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Attract" },
              { id: "b", text: "Cancel" },
              { id: "c", text: "Repel" },
              { id: "d", text: "Neutralise" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Repel",
          },
        },
        {
          id: "ediasphys-static-q2",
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
          id: "ediasphys-static-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "State Coulomb's law and describe how force varies with distance.",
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
          id: "ediasphys-static-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe methods of charging a conductor and compare them.",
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
          id: "ediasphys-static-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two point charges $q_1 = +4.0\\ \\mu\\text{C}$ and $q_2 = -2.0\\ \\mu\\text{C}$ separated by $r = 0.050\\ \\text{m}$ (use $k = 9.0 \\times 10^9\\ \\text{N m}^2\\text{C}^{-2}$). (a) State the direction of the force on each charge. (b) Calculate the magnitude of the force.",
          figure: labeledFigure({
            width: 340,
            height: 200,
            shapes: [
              {
                t: "circle",
                cx: 100,
                cy: 100,
                r: 28,
                fill: "url(#g-rose)",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 240,
                cy: 100,
                r: 28,
                fill: "url(#g-cyan)",
                opacity: 0.7,
              },
              {
                t: "path",
                d: "M 106 62 L 150 46 L 160 66 Z",
                fill: "#dc2626",
              },
              {
                t: "path",
                d: "M 234 62 L 190 46 L 180 66 Z",
                fill: "#2563eb",
              },
              {
                t: "line",
                x1: 128,
                y1: 100,
                x2: 212,
                y2: 100,
                stroke: "#64748b",
                strokeWidth: 1.5,
                dashed: true,
              },
            ],
            labels: [
              { text: "$q_1 = +4.0\\ \\mu\\text{C}$", at: [100, 100], anchor: "middle" },
              { text: "$q_2 = -2.0\\ \\mu\\text{C}$", at: [240, 100], anchor: "middle" },
              { text: "$r = 0.050\\ \\text{m}$", at: [170, 122], anchor: "middle" },
            ],
            caption:
              "Two point charges $4.0\\ \\mu\\text{C}$ and $-2.0\\ \\mu\\text{C}$, $0.050\\ \\text{m}$ apart.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coulomb's law",
                statement: "$F = kq_1q_2/r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Unlike charges ($+$ and $-$) attract — force on each charge is toward the other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$F = \\dfrac{(9.0\\times10^9)(4.0\\times10^{-6})(2.0\\times10^{-6})}{(0.050)^2}$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = \\dfrac{9.0\\times10^9 \\times 8.0\\times10^{-12}}{2.5\\times10^{-3}} = \\dfrac{7.2\\times10^{-2}}{2.5\\times10^{-3}}$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 28.8\\ \\text{N} \\approx 29\\ \\text{N}$ — attractive.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Attractive; $F \\approx 29\\ \\text{N}$",
            commonErrors: [
              "Using $r$ in cm instead of m.",
              "Saying charges repel.",
            ],
          },
        },
      ],
    },
  ],
};

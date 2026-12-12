import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  geo,
  parallelCircuit,
  seriesCircuit,
} from "../figures.ts";

export const lesson32: Lesson = {
  id: "app1-u3-lesson-3-2",
  code: "3-2",
  title: "Electrostatics and Circuits",
  goal: "I CAN apply Coulomb's law and analyze DC circuits.",
  standards: ["ELC-1"],
  vocabulary: [
    {
      term: "Charge",
      definition: "Fundamental property; $+/-$; measured in coulombs (C).",
    },
    {
      term: "Coulomb's law",
      definition:
        "$F = k\\frac{|q_1 q_2|}{r^2}$ — inverse-square electrostatic force.",
    },
    {
      term: "Electric field",
      definition:
        "$\\vec{E} = \\frac{F}{q}$ — force per unit charge; $E = k\\frac{q}{r^2}$ for point charge.",
    },
    {
      term: "Current",
      definition:
        "$I = \\frac{Q}{t} = \\frac{\\Delta q}{\\Delta t}$ — charge flow rate (amperes).",
    },
    {
      term: "Ohm's law",
      definition: "$V = IR$ — voltage = current $\\times$ resistance.",
    },
    {
      term: "Series circuit",
      definition: "Same current through all; voltages add.",
    },
    {
      term: "Parallel circuit",
      definition: "Same voltage across all; currents add.",
    },
  ],
  concepts: [
    {
      id: "app1-u3-electrostatics-circuits",
      title: "Electrostatics and circuits",
      skill: "Compute electrostatic forces and analyze circuit behavior.",
      lesson: {
        sections: [
          {
            heading: "Electrostatics",
            figure: geo({
              view: { x: [-5, 5], y: [-3, 3] },
              elements: [
                {
                  t: "circle",
                  center: [-2, 0],
                  r: 0.5,
                  fill: "#fecaca",
                  label: "$+q_1$",
                },
                {
                  t: "circle",
                  center: [2, 0],
                  r: 0.5,
                  fill: "#fecaca",
                  label: "$+q_2$",
                },
                { t: "segment", from: [-2, -1.4], to: [2, -1.4] },
                { t: "segment", from: [-2, -1.7], to: [-2, -1.1] },
                { t: "segment", from: [2, -1.7], to: [2, -1.1] },
                { t: "label", at: [0, -2.2], text: "separation $r$" },
                {
                  t: "segment",
                  from: [-2, 0.9],
                  to: [-3.6, 1.6],
                  arrow: true,
                },
                { t: "label", at: [-4.0, 1.9], text: "$F$" },
                {
                  t: "segment",
                  from: [2, 0.9],
                  to: [3.6, 1.6],
                  arrow: true,
                },
                { t: "label", at: [4.0, 1.9], text: "$F$" },
              ],
              caption:
                "Coulomb's law $F = k\\frac{|q_1 q_2|}{r^2}$ — the force acts along the line joining the charges.",
            }),
            body: "Coulomb's law $F = k\\frac{|q_1q_2|}{r^2}$ gives force between point charges — like charges repel, opposites attract, force drops with $r^2$. Electric field $E = \\frac{F}{q_{test}}$ describes force per charge at each point — field lines point away from positive charges.",
          },
          {
            heading: "Circuits",
            figure: seriesCircuit({
              top: [
                { type: "resistor", label: "R₁" },
                { type: "resistor", label: "R₂" },
              ],
              caption:
                "Series: one path — the same current $I$ flows through every component while voltages add.",
            }),
            body: "Current $I = \\frac{Q}{t}$ flows when there's a potential difference. **Ohm's law** $V = IR$ relates voltage, current, resistance. **Series**: same $I$ everywhere, $R_{total} = R_1 + R_2 + \\cdots$, voltages split. **Parallel**: same $V$ across branches, $\\frac{1}{R_{total}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots$, currents split. Power $P = VI = I^2R = \\frac{V^2}{R}$.",
          },
        ],
        keyFormulas: [
          { name: "Coulomb's law", statement: "$F = k\\frac{|q_1 q_2|}{r^2}$" },
          { name: "Ohm's law", statement: "$V = IR$" },
          { name: "Series R", statement: "$R_{tot} = R_1 + R_2 + \\cdots$" },
          {
            name: "Parallel R",
            statement: "$\\frac{1}{R_{tot}} = \\sum \\frac{1}{R_i}$",
          },
        ],
        workedExample: {
          problem:
            "Two $6$ $\\Omega$ resistors in parallel across $12$ V. Total resistance and current?",
          figure: parallelCircuit({
            branches: [
              { type: "resistor", label: "6 Ω" },
              { type: "resistor", label: "6 Ω" },
            ],
            caption:
              "$\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{6}$ — two equal branches give half the resistance.",
          }),
          solution:
            "$\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}$, so $R = 3$ $\\Omega$. $I = \\frac{V}{R} = \\frac{12}{3} = 4$ A.",
        },
      },
      questions: [
        {
          id: "app1-u3-electrostatics-circuits-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Like charges ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "attract",
              },
              {
                id: "b",
                text: "repel",
              },
              {
                id: "c",
                text: "neutralize",
              },
              {
                id: "d",
                text: "create current",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Coulomb",
                statement: "Like charges repel; opposites attract.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Same-sign charges exert repulsive forces on each other.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Repel",
            commonErrors: ["Reversing the charge interaction rule."],
          },
        },
        {
          id: "app1-u3-electrostatics-circuits-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two $4$ $\\Omega$ resistors in series have total resistance ___.",
          figure: seriesCircuit({
            top: [
              { type: "resistor", label: "4 Ω" },
              { type: "resistor", label: "4 Ω" },
            ],
            caption: "Series resistances add: $R_{tot} = R_1 + R_2$.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$2$ $\\Omega$",
              },
              {
                id: "b",
                text: "$4$ $\\Omega$",
              },
              {
                id: "c",
                text: "$8$ $\\Omega$",
              },
              {
                id: "d",
                text: "$16$ $\\Omega$",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Series",
                statement: "$R_{tot} = R_1 + R_2$.",
              },
            ],
            steps: [
              {
                reasoning: "$4 + 4 = 8$ $\\Omega$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$8$ $\\Omega$",
            commonErrors: ["Using parallel formula for series resistors."],
          },
        },
        {
          id: "app1-u3-electrostatics-circuits-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $12$ V battery connects to a $3$ $\\Omega$ resistor. Find the current. Enter amperes.",
          figure: seriesCircuit({
            top: [{ type: "resistor", label: "3 Ω" }],
            caption: "$V = 12$ V supply across $R = 3$ Ω — apply $I = V/R$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "$I$",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Ohm's law",
                statement: "$I = V/R = 12/3$.",
              },
            ],
            steps: [
              {
                reasoning: "$I = 4$ A.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$I = 4$ A.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$4$ A",
            commonErrors: ["Inverting the formula to $V \\times R$."],
          },
        },
        {
          id: "app1-u3-electrostatics-circuits-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Compare series and parallel circuits for total resistance, current distribution, and what happens if one component fails.",
          figure: acctTable(
            ["Property", "Series", "Parallel"],
            [
              [
                "Total resistance",
                "$R_1 + R_2$ (adds)",
                "$1/R = \\sum 1/R_i$ (smaller)",
              ],
              ["Current", "Same through all", "Splits across branches"],
              [
                "Voltage",
                "Splits across components",
                "Same across all branches",
              ],
              [
                "One component fails",
                "Whole circuit stops",
                "Other branches keep working",
              ],
            ],
            {
              caption:
                "Series vs parallel: what is shared and what adds up.",
            },
          ),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Series",
                statement:
                  "Same current; resistances add; one break kills all.",
              },
              {
                kind: "concept",
                name: "Parallel",
                statement:
                  "Same voltage; conductances add; independent branches.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Series: same current through all, $R_{tot} = \\sum R$ (larger than any single), voltages add, one open break stops everything.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Parallel: same voltage across all, $\\frac{1}{R_{tot}} = \\sum \\frac{1}{R}$ (smaller than smallest), currents add by branch, other branches keep working if one fails.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Parallel is why homes use it — independent circuits and lower total resistance.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Series = same I/R adds/break kills; parallel = same V/G adds/independent",
            commonErrors: ["Swapping series and parallel properties."],
          },
        },
        {
          id: "app1-u3-electrostatics-circuits-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows two point charges $q_1$ and $q_2$ separated by $r = 0.20$ m. (a) Calculate the magnitude of the electrostatic force between them. Take $k = 9.0 \\times 10^{9}$ N·m²/C². (b) State the direction of the force acting on $q_2$, with a reason. (c) The charges are moved to twice the separation — state the new force as a fraction of the original force.",
          figure: geo({
            view: { x: [-5, 5], y: [-3, 3] },
            elements: [
              {
                t: "circle",
                center: [-2, 0],
                r: 0.55,
                fill: "#fecaca",
              },
              {
                t: "label",
                at: [-2, 1.1],
                text: "$q_1 = +5.0\\ \\mu$C",
              },
              {
                t: "circle",
                center: [2, 0],
                r: 0.55,
                fill: "#dbeafe",
              },
              {
                t: "label",
                at: [2, 1.1],
                text: "$q_2 = -2.0\\ \\mu$C",
              },
              { t: "segment", from: [-2, -1.4], to: [2, -1.4] },
              { t: "segment", from: [-2, -1.7], to: [-2, -1.1] },
              { t: "segment", from: [2, -1.7], to: [2, -1.1] },
              { t: "label", at: [0, -2.2], text: "$r = 0.20$ m" },
              {
                t: "segment",
                from: [1.7, 1.0],
                to: [0.9, 1.45],
                arrow: true,
              },
              { t: "label", at: [0.5, 1.7], text: "$F$ on $q_2$" },
            ],
            caption:
              "Opposite charges attract — apply $F = k\\frac{|q_1 q_2|}{r^2}$ with the values shown.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Coulomb's law",
                statement: "$F = k\\frac{|q_1 q_2|}{r^2}$ — inverse-square in $r$.",
              },
              {
                kind: "concept",
                name: "Charge interaction",
                statement:
                  "Opposite signs attract; the force on each charge points along the line joining them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Substitute the charge magnitudes and separation from the figure.",
                working:
                  "F = 9.0 \\times 10^{9} \\times \\frac{(5.0 \\times 10^{-6})(2.0 \\times 10^{-6})}{(0.20)^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 2.25$ N.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(b) Attractive — the charges have opposite signs, so the force on $q_2$ points toward $q_1$ (to the left).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "(c) $F \\propto \\frac{1}{r^2}$, so doubling $r$ quarters the force: $2.25/4 \\approx 0.56$ N — one quarter of the original.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $2.25$ N (b) attractive, toward $q_1$ (c) $\\frac{1}{4}$ of original ($\\approx 0.56$ N)",
            commonErrors: [
              "Using $q_1 q_2$ with signs instead of magnitudes; forgetting the $r^2$ dependence in part (c).",
            ],
          },
        },
      ],
    },
  ],
};

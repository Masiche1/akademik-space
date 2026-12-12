import type { Lesson } from "../../../types.ts";
import { apPFluxLoop, geo, labeledFigure } from "../figures.ts";

export const lesson33: Lesson = {
  id: "app1-u3-lesson-3-3",
  code: "3-3",
  title: "Magnetism and Electromagnetic Induction",
  goal: "I CAN apply magnetic force laws and Faraday's law of induction.",
  standards: ["MAG-1"],
  vocabulary: [
    {
      term: "Magnetic field",
      definition:
        "$\\vec{B}$ — region where magnetic forces act; measured in tesla (T).",
    },
    {
      term: "Magnetic force on charge",
      definition: "$F = qvB\\sin\\theta$ — perpendicular to both $v$ and $B$.",
    },
    {
      term: "Right-hand rule",
      definition:
        "Point fingers along $v$, curl to $B$ — thumb shows force on positive charge.",
    },
    {
      term: "Magnetic flux",
      definition: "$\\Phi_B = BA\\cos\\theta$ — field through a loop.",
    },
    {
      term: "Faraday's law",
      definition:
        "Induced EMF $= -\\frac{d\\Phi_B}{dt}$ — changing flux induces voltage.",
    },
    {
      term: "Lenz's law",
      definition: "Induced current opposes the change producing it.",
    },
  ],
  concepts: [
    {
      id: "app1-u3-electromagnetism-induction",
      title: "Magnetism and induction",
      skill: "Apply magnetic force rules and induction principles.",
      lesson: {
        sections: [
          {
            heading: "Magnetic forces",
            figure: geo({
              view: { x: [-5, 5], y: [-4, 4] },
              elements: [
                // ⊗ crosses — B field points into the page
                { t: "segment", from: [-2.3, -2.3], to: [-1.3, -1.3] },
                { t: "segment", from: [-2.3, -1.3], to: [-1.3, -2.3] },
                { t: "segment", from: [-0.3, -2.3], to: [0.7, -1.3] },
                { t: "segment", from: [-0.3, -1.3], to: [0.7, -2.3] },
                { t: "segment", from: [1.7, -2.3], to: [2.7, -1.3] },
                { t: "segment", from: [1.7, -1.3], to: [2.7, -2.3] },
                { t: "segment", from: [-2.3, 1.7], to: [-1.3, 2.7] },
                { t: "segment", from: [-2.3, 2.7], to: [-1.3, 1.7] },
                { t: "segment", from: [-0.3, 1.7], to: [0.7, 2.7] },
                { t: "segment", from: [-0.3, 2.7], to: [0.7, 1.7] },
                { t: "segment", from: [1.7, 1.7], to: [2.7, 2.7] },
                { t: "segment", from: [1.7, 2.7], to: [2.7, 1.7] },
                {
                  t: "label",
                  at: [3.6, 3.3],
                  text: "$B$ into page ($\\otimes$)",
                },
                {
                  t: "circle",
                  center: [0, 0],
                  r: 3,
                  dashed: true,
                  label: "path",
                },
                { t: "point", at: [3, 0] },
                { t: "label", at: [3.5, 0.7], text: "$+q$" },
                { t: "segment", from: [3, 0], to: [3, 2.3], arrow: true },
                { t: "label", at: [3.6, 2.4], text: "$v$" },
                { t: "segment", from: [3, 0], to: [1.7, 0], arrow: true },
                { t: "label", at: [2.2, -0.55], text: "$F = qvB$" },
                {
                  t: "label",
                  at: [0, -3.7],
                  text: "uniform $B$ → circular motion, $r = \\frac{mv}{qB}$",
                },
              ],
              caption:
                "A charge moving perpendicular to $B$ feels $F = qvB\\sin\\theta$ toward the centre of its circular path.",
            }),
            body: "Moving charges experience $F = qvB\\sin\\theta$ perpendicular to velocity and field — causes circular motion in uniform $B$. The right-hand rule gives force direction for positive charges (flip for negative). Magnetic fields don't do work — they only redirect motion.",
          },
          {
            heading: "Electromagnetic induction",
            figure: apPFluxLoop({
              caption:
                "Changing flux $\\Phi_B = BA\\cos\\theta$ induces an EMF $\\mathcal{E} = -d\\Phi_B/dt$ through the loop.",
            }),
            body: "**Faraday's law**: a changing magnetic flux through a loop induces EMF $= -\\frac{d\\Phi}{dt}$. Change flux by moving the magnet, changing area, or rotating the loop. **Lenz's law** (the minus sign): induced current flows to OPPOSE the flux change — conservation of energy demands it. This powers generators and transformers.",
          },
        ],
        keyFormulas: [
          { name: "Magnetic force", statement: "$F = qvB\\sin\\theta$" },
          { name: "Flux", statement: "$\\Phi_B = BA\\cos\\theta$" },
          {
            name: "Faraday",
            statement: "$\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$",
          },
        ],
        workedExample: {
          problem:
            "Magnet pushed into a coil induces current. Which direction and why?",
          figure: labeledFigure({
            width: 440,
            height: 250,
            shapes: [
              // bar magnet — N pole faces the coil
              {
                t: "rect",
                x: 50,
                y: 85,
                w: 75,
                h: 60,
                rx: 6,
                fill: "#bfdbfe",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 125,
                y: 85,
                w: 75,
                h: 60,
                rx: 6,
                fill: "#fecaca",
                stroke: "#334155",
                strokeWidth: 2,
              },
              // coil turns seen edge-on
              ...[0, 1, 2].map((i) => ({
                t: "ellipse" as const,
                cx: 290 + i * 38,
                cy: 115,
                rx: 15,
                ry: 45,
                fill: "none",
                stroke: "#b45309",
                strokeWidth: 3,
              })),
              // motion arrow — magnet approaches coil
              {
                t: "path",
                d: "M 215 60 L 262 60",
                stroke: "#16a34a",
                strokeWidth: 3,
                fill: "none",
              },
              {
                t: "path",
                d: "M 262 60 L 250 52 L 250 68 Z",
                fill: "#16a34a",
              },
            ],
            labels: [
              { text: "N", at: [87, 75], target: [87, 84] },
              { text: "S", at: [162, 75], target: [162, 84] },
              { text: "coil", at: [340, 185], target: [340, 162] },
              {
                text: "flux into coil increasing",
                at: [220, 205],
                anchor: "middle",
              },
              {
                text: "induced field opposes the increase (Lenz)",
                at: [115, 205],
                anchor: "middle",
              },
            ],
            caption:
              "Lenz's law: the induced current creates a field opposing the flux change — here, pointing out of the coil's near face.",
          }),
          solution:
            "Increasing flux into the coil induces a current whose field OPPOSES the increase (Lenz) — field points out of the coil's near face, so current flows counterclockwise viewed from the magnet side.",
        },
      },
      questions: [
        {
          id: "app1-u3-electromagnetism-induction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Magnetic force on a moving charge is always ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "parallel to velocity",
              },
              {
                id: "b",
                text: "perpendicular to velocity and field",
              },
              {
                id: "c",
                text: "zero",
              },
              {
                id: "d",
                text: "toward the magnet",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "$F = qvB\\sin\\theta$",
                statement:
                  "Force is perpendicular to the plane of $v$ and $B$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The cross product $q\\vec{v} \\times \\vec{B}$ gives force perpendicular to both.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Perpendicular to both",
            commonErrors: [
              "Thinking magnetic force is along the field or velocity.",
            ],
          },
        },
        {
          id: "app1-u3-electromagnetism-induction-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "EMF is induced in a loop when ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "flux is constant",
              },
              {
                id: "b",
                text: "flux changes",
              },
              {
                id: "c",
                text: "current flows",
              },
              {
                id: "d",
                text: "charge is stationary",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Faraday",
                statement:
                  "$\\mathcal{E} = -d\\Phi/dt$ — only CHANGING flux induces EMF.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant flux gives zero EMF; changing flux (moving magnet, rotating loop) induces voltage.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Flux changes",
            commonErrors: ["Thinking any flux through a loop induces current."],
          },
        },
        {
          id: "app1-u3-electromagnetism-induction-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A loop with $B = 0.5$ T and area $0.04$ m² faces the field straight on ($\\cos\\theta = 1$). Find the flux. Enter Wb.",
          figure: apPFluxLoop({
            theta: "0^\\circ",
            caption:
              "$\\Phi_B = BA\\cos\\theta$ with $B = 0.5$ T, $A = 0.04$ m$^2$, $\\cos\\theta = 1$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "$\\Phi$",
                answer: 0.02,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "$\\Phi = BA\\cos\\theta$",
                statement: "$",
              },
            ],
            steps: [
              {
                reasoning: "$\\Phi = 0.5 \\times 0.04 \\times 1 = 0.02$ Wb.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Phi = 0.02$ Wb.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.02$ Wb",
            commonErrors: ["Forgetting $\\cos\\theta$ or using wrong units."],
          },
        },
        {
          id: "app1-u3-electromagnetism-induction-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "State Lenz's law and explain why it must be true using energy conservation.",
          figure: apPFluxLoop({
            caption:
              "Lenz's law: the induced current opposes the change $\\Delta\\Phi_B$ that creates it — the minus sign in Faraday's law.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Lenz's law",
                statement:
                  "Induced current opposes the flux change creating it.",
              },
              {
                kind: "concept",
                name: "Energy conservation",
                statement: "If it aided the change, infinite energy loop.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Lenz's law: induced EMF/current opposes the change in magnetic flux — the minus sign in Faraday's law.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If induced current REINFORCED the flux change, it would create more flux, inducing more current — an infinite energy-generating loop violating conservation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Opposing the change means mechanical work is required to sustain induction — energy in = electrical energy out.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Induced current opposes flux change; required by energy conservation",
            commonErrors: ["Stating Lenz's law without the energy argument."],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { geo, graphFigure, leverFigure, springFigure } from "../figures.ts";

export const lesson23: Lesson = {
  id: "app1-u2-lesson-2-3",
  code: "2-3",
  title: "Rotational Motion and Simple Harmonic Motion",
  goal: "I CAN apply rotational dynamics and SHM equations.",
  standards: ["ROT-1"],
  vocabulary: [
    {
      term: "Torque",
      definition: "$\\tau = rF\\sin\\theta$ — rotational analog of force.",
    },
    {
      term: "Moment of inertia",
      definition: "$I$ — rotational mass; depends on mass distribution.",
    },
    {
      term: "Rotational 2nd law",
      definition: "$\\tau_{net} = I\\alpha$ — analog of $F = ma$.",
    },
    {
      term: "Angular momentum",
      definition: "$L = I\\omega$ — conserved when no external torque.",
    },
    {
      term: "SHM",
      definition:
        "Motion where restoring force $\\propto -x$ — e.g., mass on spring, pendulum.",
    },
    {
      term: "SHM period",
      definition:
        "$T = 2\\pi\\sqrt{\\frac{m}{k}}$ for spring; $T = 2\\pi\\sqrt{\\frac{L}{g}}$ for pendulum.",
    },
  ],
  concepts: [
    {
      id: "app1-u2-rotation-shm",
      title: "Rotation and SHM",
      skill: "Apply rotational analogs of Newton's laws and SHM equations.",
      lesson: {
        sections: [
          {
            heading: "Rotational motion",
            figure: leverFigure({
              caption:
                "Torque $\\tau = rF\\sin\\theta$ is the rotational analogue of force; $\\tau = I\\alpha$ mirrors $F = ma$.",
            }),
            body: "Torque $\\tau = rF\\sin\\theta$ causes angular acceleration $\\alpha$ via $\\tau = I\\alpha$, where $I$ (moment of inertia) plays the role of mass. **Angular momentum** $L = I\\omega$ is conserved when net external torque is zero — spinning skaters speed up pulling arms in ($I$ decreases, $\\omega$ increases).",
          },
          {
            heading: "Simple harmonic motion",
            figure: graphFigure({
              x: [0, 4],
              y: [-6, 6],
              series: [
                {
                  kind: "points",
                  points: Array.from({ length: 41 }, (_, i) => {
                    const t = (4 * i) / 40;
                    return [t, 5 * Math.sin(Math.PI * t)] as [number, number];
                  }),
                  color: "#2563eb",
                  label: "$x(t)$",
                },
              ],
              points: [
                { at: [0.5, 5], label: "$A$" },
                { at: [2, 0], label: "$T$" },
              ],
              caption:
                "SHM displacement is sinusoidal: amplitude $A$, period $T = 2\\pi\\sqrt{m/k}$ for a spring.",
            }),
            body: "When restoring force is proportional to displacement ($F = -kx$), motion oscillates sinusoidally. For a spring: $T = 2\\pi\\sqrt{m/k}$, $f = \\frac{1}{2\\pi}\\sqrt{k/m}$. For a pendulum (small angles): $T = 2\\pi\\sqrt{L/g}$ — independent of mass. Frequency and period are inversely related.",
          },
        ],
        keyFormulas: [
          { name: "Torque", statement: "$\\tau = rF\\sin\\theta$" },
          { name: "Rotational law", statement: "$\\tau = I\\alpha$" },
          {
            name: "Spring period",
            statement: "$T = 2\\pi\\sqrt{\\frac{m}{k}}$",
          },
          {
            name: "Pendulum period",
            statement: "$T = 2\\pi\\sqrt{\\frac{L}{g}}$",
          },
        ],
        workedExample: {
          problem: "Spring with $k = 100$ N/m, mass $1$ kg. Period?",
          figure: springFigure({
            caption:
              "$T = 2\\pi\\sqrt{\\frac{m}{k}}$ — heavier mass or softer spring means longer period.",
          }),
          solution:
            "$T = 2\\pi\\sqrt{\\frac{1}{100}} = 2\\pi \\times 0.1 = 0.2\\pi \\approx 0.63$ s.",
        },
      },
      questions: [
        {
          id: "app1-u2-rotation-shm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Torque depends on ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "force only",
              },
              {
                id: "b",
                text: "force, distance from pivot, and angle",
              },
              {
                id: "c",
                text: "mass only",
              },
              {
                id: "d",
                text: "time",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Torque",
                statement: "$\\tau = rF\\sin\\theta$ — lever arm matters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Torque needs force applied at distance from pivot at the right angle.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(b)",
            commonErrors: ["Thinking force alone determines rotation."],
          },
        },
        {
          id: "app1-u2-rotation-shm-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A pendulum's period depends on ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "mass",
              },
              {
                id: "b",
                text: "length and gravity",
              },
              {
                id: "c",
                text: "amplitude",
              },
              {
                id: "d",
                text: "all of these",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pendulum period",
                statement:
                  "$T = 2\\pi\\sqrt{L/g}$ — mass and small amplitude don't matter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Period depends only on length $L$ and gravitational field $g$ for small swings.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Length and gravity",
            commonErrors: ["Thinking heavier pendulums swing slower."],
          },
        },
        {
          id: "app1-u2-rotation-shm-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $0.25$ kg mass on a spring with $k = 25$ N/m oscillates. Find the period. Enter seconds (use $\\pi \\approx 3.14$).",
          figure: springFigure({
            caption: "$T = 2\\pi\\sqrt{m/k}$ with $m = 0.25$ kg, $k = 25$ N/m.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "$T$",
                answer: 0.628,
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Spring period",
                statement: "$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{0.01}$.",
              },
            ],
            steps: [
              {
                reasoning: "$T = 2 \\times 3.14 \\times 0.1 = 0.628$ s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T \\approx 0.63$ s.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$0.628$ s",
            commonErrors: ["Inverting $m/k$ or forgetting the square root."],
          },
        },
        {
          id: "app1-u2-rotation-shm-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain angular momentum conservation using the example of a spinning skater pulling in their arms.",
          figure: geo({
            view: { x: [-5, 5], y: [-2.5, 3] },
            elements: [
              {
                t: "circle",
                center: [-2.5, 0.5],
                r: 0.5,
                fill: "url(#g-blue)",
                label: "skater",
              },
              {
                t: "segment",
                from: [-4.1, 0.5],
                to: [-0.9, 0.5],
              },
              {
                t: "label",
                at: [-2.5, -0.7],
                text: "arms out: $I$ large, $\\omega$ small",
              },
              {
                t: "circle",
                center: [2.5, 0.5],
                r: 0.5,
                fill: "url(#g-blue)",
                label: "skater",
              },
              {
                t: "segment",
                from: [2.1, 0.5],
                to: [2.9, 0.5],
              },
              {
                t: "label",
                at: [2.5, -0.7],
                text: "arms in: $I$ small, $\\omega$ large",
              },
              {
                t: "label",
                at: [0, 2.4],
                text: "$L = I\\omega$ conserved (no external torque)",
              },
            ],
            caption:
              "Angular momentum conservation: pulling arms in decreases $I$, so $\\omega$ must increase.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Angular momentum",
                statement: "$L = I\\omega$ conserved when no external torque.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With no external torque, $L = I\\omega$ stays constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Pulling arms in decreases moment of inertia $I$ (mass closer to axis).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "To keep $L$ constant, $\\omega$ must increase — the skater spins faster.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "$L$ conserved; $I \\downarrow \\Rightarrow \\omega \\uparrow$",
            commonErrors: [
              "Thinking the skater gains energy from nowhere — rotational KE increases because they do work pulling arms in.",
            ],
          },
        },
        {
          id: "app1-u2-rotation-shm-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A mass oscillates on a spring as shown on the displacement–time graph. (a) State the amplitude and the period of the oscillation. (b) Calculate the frequency. (c) The oscillating mass is $0.5$ kg — calculate the spring constant using $T = 2\\pi\\sqrt{m/k}$.",
          figure: graphFigure({
            x: [0, 4],
            y: [-6, 6],
            series: [
              {
                kind: "points",
                points: Array.from({ length: 41 }, (_, i) => {
                  const t = (4 * i) / 40;
                  return [t, 5 * Math.sin(Math.PI * t)] as [number, number];
                }),
                color: "#2563eb",
                label: "$x(t)$",
              },
            ],
            points: [
              { at: [0.5, 5], label: "$A = 5$ cm" },
              { at: [2, 0], label: "$T = 2$ s" },
            ],
            caption:
              "SHM displacement $x = A\\sin(\\omega t)$ with $A = 5$ cm and $T = 2$ s.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Spring SHM",
                statement: "$T = 2\\pi\\sqrt{\\frac{m}{k}}$,\\quad $f = \\frac{1}{T}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Read from graph: maximum displacement $A = 5$ cm; time for one full cycle $T = 2$ s.",
                working: "A = 5\\ \\text{cm};\\quad T = 2\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "(b) $f = 1/T = 1/2 = 0.5$ Hz.",
                working: "f = \\frac{1}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) Rearrange $T = 2\\pi\\sqrt{m/k}$ to $k = m(2\\pi/T)^2$.",
                working: "k = 0.5 \\times \\left(\\frac{2\\pi}{2}\\right)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$k \\approx 4.93$ N/m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $A = 5$ cm, $T = 2$ s (b) $f = 0.5$ Hz (c) $k \\approx 4.93$ N/m",
            commonErrors: [
              "Reading the period as the full graph width ($4$ s spans two cycles); dropping $\\pi^2$ when rearranging.",
            ],
          },
        },
      ],
    },
  ],
};

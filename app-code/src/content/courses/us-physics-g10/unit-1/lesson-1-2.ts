import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure, processFigure } from "../figures.ts";

export const lesson12: Lesson = {
  id: "phys10-u1-lesson-1-2",
  code: "1-2",
  title: "Energy and Conservation",
  goal: "I CAN analyze energy transfer and apply conservation of energy.",
  standards: ["HS-PS3-1", "HS-PS3-2", "HS-PS3-4"],
  vocabulary: [
    {
      term: "Kinetic energy",
      definition: "Energy of motion: $KE = \\frac{1}{2}mv^2$.",
    },
    { term: "Potential energy", definition: "Stored energy: $PE = mgh$." },
    { term: "Conservation", definition: "Total energy stays constant." },
    { term: "Work", definition: "Energy transferred by force." },
    { term: "Power", definition: "Rate of energy transfer: $P = W/t$." },
  ],
  concepts: [
    {
      id: "phys10-u1-energy",
      title: "Energy and conservation",
      skill: "Apply conservation of mechanical energy.",
      lesson: {
        sections: [
          {
            heading: "Forms of energy",
            figure: acctTable(
              ["Form", "Formula", "Depends on"],
              [
                ["Kinetic energy", "$KE = \\frac{1}{2}mv^2$", "mass and speed"],
                ["Gravitational PE", "$PE = mgh$", "mass, height, $g$"],
                ["Thermal", "—", "temperature/internal motion"],
                ["Chemical", "—", "stored in bonds/fuel"],
              ],
              { caption: "The main forms of energy and what sets their amount." },
            ),
            body: "Kinetic energy is energy of motion: $KE = \\frac{1}{2}mv^2$. Gravitational potential energy is stored by position: $PE = mgh$. Energy transforms between forms but total is conserved (ignoring friction).",
          },
          {
            heading: "Conservation of energy",
            figure: processFigure(
              [
                {
                  title: "Top of hill",
                  subtitle: "PE maximum, KE minimum",
                  icon: "leaf",
                },
                {
                  title: "Falls",
                  subtitle: "PE converts to KE",
                  icon: "arrow-right",
                },
                {
                  title: "Bottom",
                  subtitle: "KE maximum",
                  icon: "flask",
                },
                {
                  title: "With friction",
                  subtitle: "Some energy becomes thermal",
                  icon: "repeat",
                },
              ],
              { caption: "Energy changes form but the total stays constant." },
            ),
            body: "In a frictionless system, $KE_i + PE_i = KE_f + PE_f$. A ball rolling down a hill converts potential to kinetic. With friction, some energy becomes thermal energy — total still conserved.",
          },
        ],
        keyFormulas: [
          { name: "Kinetic", statement: "$\\frac{1}{2}mv^2$" },
          { name: "Potential", statement: "$mgh$" },
          { name: "Conservation", statement: "$KE_i + PE_i = KE_f + PE_f$" },
        ],
        workedExample: {
          problem:
            "A 2 kg ball falls from 5 m. Find its speed just before hitting the ground (g = 10 m/s²).",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 110],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 100],
                ],
                color: "#16a34a",
                label: "KE (J)",
              },
              {
                kind: "points",
                points: [
                  [0, 100],
                  [5, 0],
                ],
                color: "#dc2626",
                label: "PE (J)",
              },
            ],
            points: [
              { at: [0, 100], label: "start: PE = 100 J" },
              { at: [5, 100], label: "end: KE = 100 J" },
            ],
            caption:
              "Energy vs height fallen: PE lost equals KE gained ($mgh = \\tfrac{1}{2}mv^2$).",
          }),
          solution:
            "$mgh = \\frac{1}{2}mv^2$ → $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 5} = 10$ m/s.",
        },
      },
      questions: [
        {
          id: "phys10-u1-energy-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Kinetic energy depends on ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "mass and height only",
              },
              {
                id: "b",
                text: "mass and speed",
              },
              {
                id: "c",
                text: "height and speed",
              },
              {
                id: "d",
                text: "volume only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kinetic energy",
                statement: "$\\frac{1}{2}mv^2$ — mass and speed.",
              },
            ],
            steps: [
              {
                reasoning: "KE depends on mass and speed squared.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** mass and speed",
            commonErrors: ["Thinking height matters for KE."],
          },
        },
        {
          id: "phys10-u1-energy-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ball at the top of a hill has maximum ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "kinetic energy",
              },
              {
                id: "b",
                text: "potential energy",
              },
              {
                id: "c",
                text: "thermal energy",
              },
              {
                id: "d",
                text: "zero energy",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Potential energy",
                statement: "$PE = mgh$ — maximum at height.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At the top, height is maximum so PE is maximum; KE is minimum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** potential energy",
            commonErrors: ["Confusing KE and PE."],
          },
        },
        {
          id: "phys10-u1-energy-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 3 kg object moves at 4 m/s. What is its kinetic energy? ($KE = \\frac{1}{2}mv^2$)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "KE",
                answer: 24,
                unit: "J",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic",
                statement: "$\\frac{1}{2} \\times 3 \\times 16 = 24$ J.",
              },
            ],
            steps: [
              {
                reasoning: "$KE = 0.5 \\times 3 \\times 4^2 = 24$ J.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$24$ J",
            commonErrors: ["Forgetting to square velocity."],
          },
        },
        {
          id: "phys10-u1-energy-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A roller coaster car loses 200 J of potential energy going down a hill. If friction is negligible, how much kinetic energy does it gain? Explain using conservation of energy.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conservation",
                statement: "Energy transforms, total constant.",
              },
              {
                kind: "skill",
                name: "Transform",
                statement: "PE → KE.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It gains 200 J of kinetic energy — the lost PE converts to KE. Total energy stays constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct value with conservation reasoning.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**200 J (PE converts to KE).**",
            commonErrors: ["Saying energy is destroyed."],
          },
        },
        {
          id: "phys10-u1-energy-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the kinetic energy and gravitational potential energy of a $0.50\\ \\text{kg}$ ball as it falls from rest through a vertical distance of $8.0\\ \\text{m}$. Use the graph to find the ball's speed at the bottom ($g = 10\\ \\text{m/s}^2$).",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 45],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [8, 40],
                ],
                color: "#16a34a",
                label: "KE (J)",
              },
              {
                kind: "points",
                points: [
                  [0, 40],
                  [8, 0],
                ],
                color: "#dc2626",
                label: "PE (J)",
              },
            ],
            points: [
              { at: [8, 40], label: "KE = 40 J" },
            ],
            caption:
              "KE and PE versus distance fallen for a $0.50$ kg ball — read the final KE from the graph.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Speed at bottom",
                answer: 12.6,
                unit: "m/s",
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation of mechanical energy",
                statement:
                  "With no friction, the PE lost becomes KE gained: $mgh = \\frac{1}{2}mv^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the final kinetic energy from the graph at $8.0\\ \\text{m}$ fallen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KE at the bottom is $40\\ \\text{J}$ (equal to $mgh = 0.50 \\times 10 \\times 8.0$).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Set $\\frac{1}{2}mv^2 = 40$ and solve for $v$: $v^2 = \\frac{2 \\times 40}{0.50} = 160$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = \\sqrt{160} = 12.6\\ \\text{m/s}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$12.6\\ \\text{m/s}$",
            commonErrors: [
              "Using $v = \\sqrt{2gh}$ incorrectly or forgetting the $\\frac{1}{2}$ in KE.",
              "Reporting $\\sqrt{160}$ without evaluating.",
            ],
          },
        },
      ],
    },
  ],
};

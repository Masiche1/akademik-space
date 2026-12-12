import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  geo,
  processFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "physsl-u2-lesson-2-2",
  code: "2-2",
  title: "Potential Energy and Conservation of Energy",
  goal: "I CAN calculate gravitational potential energy, apply conservation of mechanical energy, and determine the efficiency of energy transfers.",
  standards: ["Paper 1", "Paper 2", "Topic A.3"],
  vocabulary: [
    {
      term: "Gravitational potential energy",
      definition:
        "Energy stored by a mass at height, $E_p = mgh$, measured in joules; zero level is arbitrary.",
    },
    {
      term: "Elastic potential energy",
      definition:
        "Energy stored in a stretched or compressed spring or elastic, $E_p = \\frac{1}{2}kx^2$.",
    },
    {
      term: "Conservation of energy",
      definition:
        "Energy cannot be created or destroyed; total energy of an isolated system remains constant.",
    },
    {
      term: "Conservation of mechanical energy",
      definition:
        "When only conservative forces do work, $E_p + E_k$ stays constant.",
    },
    {
      term: "Non-conservative forces",
      definition:
        "Forces such as friction that transfer mechanical energy into heat and sound.",
    },
    {
      term: "Efficiency",
      definition:
        "$\\eta = \\frac{\\text{useful energy output}}{\\text{total energy input}}$, often expressed as a percentage.",
    },
  ],
  concepts: [
    {
      id: "physsl-u2-gpe",
      title: "Gravitational potential energy",
      skill:
        "Calculate $E_p = mgh$ and determine speeds using energy conservation.",
      lesson: {
        sections: [
          {
            heading: "Gravitational potential energy",
            figure: geo({
              view: { x: [-2, 6], y: [-1, 7] },
              elements: [
                { t: "line", through: [[-1.5, 0], [5.5, 0]] },
                { t: "point", at: [1, 5], label: "mass $m$ at height $h$" },
                {
                  t: "circle",
                  center: [1, 5],
                  r: 0.5,
                  fill: "url(#g-blue)",
                },
                {
                  t: "segment",
                  from: [1, 5],
                  to: [1, 0.3],
                  dashed: true,
                },
                { t: "label", at: [1.7, 2.6], text: "$h$" },
                { t: "point", at: [4.5, 0], label: "zero level (arbitrary)" },
                { t: "label", at: [2.5, -0.9], text: "$E_p = mgh$ — joules" },
              ],
              caption:
                "Raising a mass through height $h$ stores gravitational potential energy $E_p = mgh$.",
            }),
            body: "A mass $m$ raised through a height $h$ gains **gravitational potential energy** $E_p = mgh$, measured in joules. The zero of potential energy can be chosen anywhere convenient — usually the ground or the starting level — because only changes in $E_p$ matter.",
          },
          {
            heading: "Falling and energy conservation",
            figure: processFigure(
              [
                {
                  title: "Top of fall",
                  subtitle: "$E_p = mgh$, $E_k = 0$",
                  icon: "arrow-right",
                },
                {
                  title: "Mid-fall",
                  subtitle: "$E_p + E_k$ constant",
                  icon: "repeat",
                },
                {
                  title: "Ground",
                  subtitle: "$E_p = 0$, $E_k = mgh$, $v = \\sqrt{2gh}$",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Free fall converts GPE to KE with no losses: $mgh = \\frac{1}{2}mv^2$.",
              },
            ),
            body: "When an object falls freely, its loss of potential energy becomes kinetic energy: $mgh = \\frac{1}{2}mv^2$, so $v = \\sqrt{2gh}$ regardless of mass. For vertical motion under gravity with no resistance, $E_p + E_k$ is constant at every point of the fall.",
          },
          {
            heading: "Lifting at constant speed",
            figure: geo({
              view: { x: [-2, 7], y: [-1, 7] },
              elements: [
                { t: "line", through: [[-1.5, 0], [6.5, 0]] },
                { t: "line", through: [[3.5, 0], [3.5, 6.5]] },
                { t: "label", at: [3.5, 6.9], text: "crane / hoist" },
                {
                  t: "segment",
                  from: [3.5, 6.2],
                  to: [1.5, 3.5],
                  arrow: true,
                },
                { t: "label", at: [2.0, 4.6], text: "rope" },
                {
                  t: "circle",
                  center: [1.5, 3.0],
                  r: 0.5,
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.5, 2.2], text: "mass $m$" },
                {
                  t: "segment",
                  from: [1.5, 3.5],
                  to: [1.5, 5.8],
                  arrow: true,
                },
                { t: "label", at: [0.4, 4.8], text: "$v$ = const" },
                { t: "label", at: [5.0, -0.9], text: "$W = mgh$" },
              ],
              caption:
                "Lifting at constant speed: work done $W = mgh$ becomes stored GPE.",
            }),
            body: "When a crane or person lifts a mass at constant speed, the work done equals the gain in potential energy, $W = mgh$. If released, the same energy converts back to kinetic energy, giving the impact speed $v = \\sqrt{2gh}$.",
          },
        ],
        keyFormulas: [
          { name: "GPE", statement: "E_p = mgh" },
          { name: "KE", statement: "E_k = \\frac{1}{2}mv^2" },
          { name: "Free-fall speed", statement: "v = \\sqrt{2gh}" },
        ],
        workedExample: {
          problem:
            "A $2.0$ kg mass is dropped from rest $5.0$ m above the ground. Find its speed on reaching the ground. Take $g = 9.81$ N/kg.",
          solution:
            "Loss of GPE = gain of KE: $mgh = \\frac{1}{2}mv^2$, so $v = \\sqrt{2gh} = \\sqrt{2 \\times 9.81 \\times 5.0} = \\sqrt{98.1} = 9.90$ m/s.",
        },
      },
      questions: [
        {
          id: "physsl-u2-gpe-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Gravitational potential energy $E_p = mgh$ is measured relative to what?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sea level only" },
              { id: "b", text: "The top of the object" },
              { id: "c", text: "The centre of the Earth" },
              { id: "d", text: "An arbitrarily chosen zero level" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "GPE",
                statement:
                  "E_p = mgh; the zero level is arbitrary because only changes matter.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only differences in potential energy are physically meaningful.",
                working: "\\Delta E_p = mg\\Delta h",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** An arbitrarily chosen zero level",
            commonErrors: [
              "Thinking GPE is absolute rather than relative to a chosen level.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-gpe-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.0$ kg mass is raised through a height of $5.0$ m. How much gravitational potential energy does it gain? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$19.6$ J" },
              { id: "b", text: "$98.1$ J" },
              { id: "c", text: "$490.5$ J" },
              { id: "d", text: "$4.90$ J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh" },
            ],
            steps: [
              {
                reasoning: "Substitute $m$, $g$ and $h$.",
                working: "E_p = 2.0 \\times 9.81 \\times 5.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E_p = 98.1\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $98.1$ J",
            commonErrors: [
              "Using $h$ in cm without converting; dividing by $g$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-gpe-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A $3.0$ kg mass falls freely from rest through a vertical distance of $8.0$ m. What is its kinetic energy just before it hits the ground? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$118$ J" },
              { id: "b", text: "$235$ J" },
              { id: "c", text: "$78.5$ J" },
              { id: "d", text: "$24$ J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "principle",
                name: "Conservation of energy",
                statement: "Loss of GPE = gain of KE.",
              },
            ],
            steps: [
              {
                reasoning: "KE gained equals GPE lost: $E_k = mgh$.",
                working: "E_k = 3.0 \\times 9.81 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E_k = 235\\ \\text{J}\\ (235.4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $235$ J",
            commonErrors: [
              "Computing $\\frac{1}{2}mv^2$ with $v=gt$ using the wrong time; halving the correct answer.",
            ],
            examinerNote: "M1 A1. FT if a speed is found first.",
          },
        },
        {
          id: "physsl-u2-gpe-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A crane lifts a crate of mass $25$ kg vertically from the ground to a shelf $30$ m high at constant speed. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the increase in gravitational potential energy of the crate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the work done by the crane.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State the kinetic energy of the crate at the top of the lift.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The crate is released from the shelf. Calculate its speed just before reaching the ground.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "principle",
                name: "Constant speed",
                statement:
                  "Constant speed means no change in kinetic energy, so work done = mgh.",
              },
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} for a fall from rest.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE gained $= mgh$.",
                working: "E_p = 25 \\times 9.81 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_p = 7360\\ \\text{J}\\ (7357.5)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "At constant speed work done equals the GPE gained.",
                working: "W = 7357.5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "W = 7360\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Constant speed means zero acceleration and unchanged speed; it started from rest effectively with no KE gain during the lift.",
                working: "E_k = 0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the value.",
                working: "E_k = 0\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "GPE converts to KE: $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 30}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "v = 24.3\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $7.36 \\times 10^3$ J (b) $7.36 \\times 10^3$ J (c) $0$ J (d) $24.3$ m/s",
            commonErrors: [
              "Adding KE during the lift when speed is constant; forgetting mass cancels only when using $v=\\sqrt{2gh}$.",
            ],
            examinerNote:
              "In (c) accept 'zero' with correct reasoning. FT from (a) not needed in (d) since mass cancels.",
          },
        },
        {
          id: "physsl-u2-gpe-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The gravitational potential energy $E_p = mgh$ of a mass depends on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the mass, the height and $g$" },
              { id: "b", text: "the temperature of the surroundings" },
              { id: "c", text: "the speed of the mass" },
              { id: "d", text: "the path taken to reach the height" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_p = mgh",
                statement:
                  "E_p = mgh; it is a state function, independent of path.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only $m$, $g$ and the vertical height $h$ appear in the formula.",
                working: "E_p = mgh",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** the mass, the height and $g$",
            commonErrors: [
              "Thinking the path taken affects stored potential energy.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-gpe-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $4.0$ kg mass is raised through a height of $6.0$ m. What is the gain in gravitational potential energy? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$24$ J" },
              { id: "b", text: "$39$ J" },
              { id: "c", text: "$470$ J" },
              { id: "d", text: "$235$ J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh" },
            ],
            steps: [
              {
                reasoning: "Substitute mass, $g$ and height.",
                working: "E_p = 4.0 \\times 9.81 \\times 6.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E_p = 235\\ \\text{J}\\ (235.4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $235$ J",
            commonErrors: [
              "Forgetting to multiply by $g$; halving the answer.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-gpe-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A body of mass $m$ falls freely from rest through a vertical height $h$. Its kinetic energy just before reaching the bottom is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$mgh$" },
              { id: "b", text: "$\\frac{1}{2}mgh$" },
              { id: "c", text: "$gh$" },
              { id: "d", text: "$2mgh$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation of energy",
                statement: "Loss of GPE = gain of KE, so E_k = mgh.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All the lost potential energy converts to kinetic energy.",
                working: "E_k = \\Delta E_p = mgh",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $mgh$",
            commonErrors: ["Halving the energy or using $gh$ without mass."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-gpe-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two spheres of different masses are dropped from rest at the same height and fall freely to the ground. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lighter sphere reaches the ground first" },
              {
                id: "b",
                text: "They reach the ground with speeds proportional to their masses",
              },
              {
                id: "c",
                text: "They reach the ground with the same speed, $\\sqrt{2gh}$",
              },
              {
                id: "d",
                text: "The heavier sphere reaches the ground first and with greater speed",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh}; mass cancels in free fall.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $mgh = \\frac{1}{2}mv^2$, mass cancels giving $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2gh}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed depends only on height fallen, not mass.",
                working: "v \\text{ independent of } m",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(c)** They reach the ground with the same speed, $\\sqrt{2gh}$",
            commonErrors: [
              "Believing heavier objects fall faster in a vacuum.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-gpe-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Lifting a $5.0$ kg mass vertically through a height $h$ requires $490$ J of work done against gravity. What is $h$? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10$ m" },
              { id: "b", text: "$5.0$ m" },
              { id: "c", text: "$100$ m" },
              { id: "d", text: "$20$ m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mgh",
                statement: "W = mgh, so h = \\frac{W}{mg}.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $W = mgh$ for $h$.",
                working: "h = \\frac{490}{5.0 \\times 9.81}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "h = 9.98\\ \\text{m} \\approx 10\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $10$ m",
            commonErrors: [
              "Dividing by mass only, forgetting $g$; inverting the formula.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-gpe-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Calculate the gravitational potential energy gained by a $5.0$ kg mass raised through $6.0$ m. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gain in GPE in joules.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "Gain in GPE in J",
                answer: 294,
                unit: "J",
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into $E_p = mgh$.",
                working: "E_p = 5.0 \\times 9.81 \\times 6.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_p = 294\\ \\text{J}\\ (294.3)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$294$ J",
            commonErrors: ["Forgetting to multiply by $g$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-gpe-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A crane lifts a crate of mass $60$ kg vertically through $25$ m at constant speed. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the increase in gravitational potential energy of the crate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the work done by the crane.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Gain in GPE in J",
                answer: 14700,
                unit: "J",
                tolerance: 20,
              },
              {
                label: "(b) Work done in J",
                answer: 14700,
                unit: "J",
                tolerance: 20,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "principle",
                name: "Constant speed",
                statement: "At constant speed work done equals the GPE gained.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gain in GPE $= mgh$.",
                working: "E_p = 60 \\times 9.81 \\times 25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "E_p = 14\\,715\\ \\text{J}\\ (1.47 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Work done equals the GPE gained at constant speed.",
                working: "W = 14\\,715\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "W = 14\\,700\\ \\text{J}\\ (1.47 \\times 10^4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.47 \\times 10^4$ J (b) $1.47 \\times 10^4$ J",
            commonErrors: ["Adding kinetic energy for a constant-speed lift."],
            examinerNote: "FT from (a) in (b). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u2-gpe-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg mass is dropped from rest from a height of $20$ m. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the speed of the mass just before it hits the ground.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the mass just before impact.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Speed in m/s",
                answer: 19.8,
                unit: "m/s",
                tolerance: 0.1,
              },
              {
                label: "(b) Kinetic energy in J",
                answer: 392,
                unit: "J",
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} for a fall from rest.",
              },
              {
                kind: "formula",
                name: "E_k = mgh",
                statement: "E_k = mgh equals the GPE lost.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Energy conservation: $mgh = \\frac{1}{2}mv^2$, so $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = \\sqrt{392.4} = 19.8\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "KE gained equals GPE lost: $E_k = mgh$.",
                working: "E_k = 2.0 \\times 9.81 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_k = 392\\ \\text{J}\\ (392.4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $19.8$ m/s (b) $392$ J",
            commonErrors: [
              "Using $v = gt$ with an assumed time; forgetting mass cancels in (a) but not in (b).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-gpe-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A ball of mass $0.50$ kg is projected vertically upwards and reaches a maximum height of $12$ m above its launch point. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gain in gravitational potential energy of the ball at its highest point.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the kinetic energy of the ball at launch.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the launch speed of the ball.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Gain in GPE in J",
                answer: 58.9,
                unit: "J",
                tolerance: 0.5,
              },
              {
                label: "(b) Launch KE in J",
                answer: 58.9,
                unit: "J",
                tolerance: 0.5,
              },
              {
                label: "(c) Launch speed in m/s",
                answer: 15.3,
                unit: "m/s",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "principle",
                name: "Conservation of energy",
                statement: "Launch KE converts fully to GPE at maximum height.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE gained $= mgh$.",
                working: "E_p = 0.50 \\times 9.81 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_p = 58.9\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "At maximum height the ball is momentarily at rest; all launch KE became GPE.",
                working: "E_k = 58.9\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "E_k = 58.9\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "From $\\frac{1}{2}mv^2 = mgh$, $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 12}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 15.3\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $58.9$ J (b) $58.9$ J (c) $15.3$ m/s",
            commonErrors: [
              "Using $v = gt$ for a decelerating rise; forgetting KE at the top is zero.",
            ],
            examinerNote: "FT from (b) in (c).",
          },
        },
        {
          id: "physsl-u2-gpe-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "A $10$ kg mass is raised from a height of $2.0$ m to a height of $9.0$ m above the ground. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the change in gravitational potential energy of the mass.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the minimum work needed to raise the mass.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Change in GPE in J",
                answer: 687,
                unit: "J",
                tolerance: 1,
              },
              {
                label: "(b) Minimum work in J",
                answer: 687,
                unit: "J",
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_p = mgh",
                statement:
                  "\\Delta E_p = mg\\Delta h with \\Delta h = 9.0 - 2.0 = 7.0\\ \\text{m}.",
              },
              {
                kind: "principle",
                name: "Work–energy",
                statement: "Minimum work equals the change in GPE.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Change in GPE $= mg\\Delta h$ using the height difference $7.0$ m.",
                working: "\\Delta E_p = 10 \\times 9.81 \\times 7.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\Delta E_p = 687\\ \\text{J}\\ (686.7)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Minimum work equals the GPE gained.",
                working: "W = 687\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "W = 687\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $687$ J (b) $687$ J",
            commonErrors: [
              "Using the final height $9.0$ m instead of the change $7.0$ m.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-gpe-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A stone of mass $0.50$ kg is dropped from rest from the top of a cliff $45$ m above the sea. Air resistance is negligible. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the speed of the stone just before it hits the sea.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the stone just before impact.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the speed of the stone after it has fallen $20$ m.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the gravitational potential energy of the stone when it is $25$ m above the sea.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} for a fall from rest.",
              },
              {
                kind: "formula",
                name: "E_p = mgh",
                statement: "E_p = mgh relative to the sea.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Speed at impact $v = \\sqrt{2gh}$ with $h = 45$ m.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 45}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 29.7\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "KE equals GPE lost: $E_k = mgh$.",
                working: "E_k = 0.50 \\times 9.81 \\times 45",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_k = 221\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "After falling $20$ m, speed $v = \\sqrt{2gh}$ with $h = 20$ m.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 19.8\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "GPE at $25$ m above the sea $= mgh$ with $h = 25$ m.",
                working: "E_p = 0.50 \\times 9.81 \\times 25",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "E_p = 123\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $29.7$ m/s (b) $221$ J (c) $19.8$ m/s (d) $123$ J",
            commonErrors: [
              "Using the wrong height in (c) and (d); forgetting to take the square root.",
            ],
            examinerNote: "Independent parts; FT not required.",
          },
        },
        {
          id: "physsl-u2-gpe-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A $2.0$ kg block is released from rest at the top of a frictionless ramp of vertical height $8.0$ m. It then slides along a horizontal floor with coefficient of kinetic friction $\\mu = 0.20$ before stopping. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the speed of the block at the bottom of the ramp.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the block at the bottom of the ramp.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the friction force acting on the block on the floor.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the distance the block slides along the floor before stopping.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "State the total mechanical energy lost by the block.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} on a frictionless descent.",
              },
              {
                kind: "formula",
                name: "F = μmg",
                statement: "F_{\\text{fric}} = \\mu mg.",
              },
              {
                kind: "formula",
                name: "W = Fs",
                statement: "KE lost = work done against friction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Energy conservation on the ramp: $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 8.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 12.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "KE equals the GPE lost: $E_k = mgh$.",
                working: "E_k = 2.0 \\times 9.81 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_k = 157\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Friction $F = \\mu N = \\mu mg$.",
                working: "F = 0.20 \\times 2.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 3.92\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Work against friction equals KE lost: $s = \\frac{E_k}{F}$.",
                working: "s = \\frac{156.96}{3.924}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "s = 40.0\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "All mechanical energy is converted to heat and sound by friction.",
                working: "E_{\\text{lost}} = 157\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "State the value.",
                working: "E_{\\text{lost}} = 157\\ \\text{J}\\ (156.96)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $12.5$ m/s (b) $157$ J (c) $3.92$ N (d) $40.0$ m (e) $157$ J",
            commonErrors: [
              "Forgetting the normal force equals $mg$ on a horizontal floor; treating $\\mu$ as a force.",
            ],
            examinerNote:
              "FT from (b) and (c) in (d). Accept $s = h/\\mu = 40$ m.",
          },
        },
      ],
    },
    {
      id: "physsl-u2-energy",
      title: "Conservation of mechanical energy and efficiency",
      skill:
        "Apply $E_p + E_k = \\text{constant}$ along frictionless paths and calculate efficiency of energy transfers.",
      lesson: {
        sections: [
          {
            heading: "Conservation of mechanical energy",
            body: "When only conservative forces (gravity, spring forces) do work, the sum $E_p + E_k$ is constant:\n\n$$mgh + \\frac{1}{2}mv^2 = \\text{constant}$$\n\nSo for a body starting from rest at height $h$, the speed at any lower point follows from the loss of GPE. For a ramp or loop, write the equation between the start point and the point of interest.",
          },
          {
            heading: "When energy is not conserved",
            body: "**Friction** and air resistance are non-conservative: they convert mechanical energy into heat and sound, so $E_p + E_k$ decreases. The 'lost' mechanical energy equals the work done against friction, $F_{\\text{fric}} \\times s$.",
          },
          {
            heading: "Efficiency",
            body: "For any energy transfer, $\\eta = \\frac{\\text{useful output energy (or power)}}{\\text{total input energy (or power)}}$. For example, if a motor uses $500$ J of electrical energy to raise a mass gaining $400$ J of GPE, $\\eta = 80\\%$.",
          },
        ],
        keyFormulas: [
          {
            name: "Mechanical energy",
            statement: "E_p + E_k = \\text{constant}\\ (\\text{no friction})",
          },
          {
            name: "Energy lost to friction",
            statement: "E_{\\text{lost}} = F_{\\text{fric}} \\times s",
          },
          {
            name: "Efficiency",
            statement:
              "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
          },
        ],
        workedExample: {
          problem:
            "A motor uses $500$ J of electrical energy to lift a mass that gains $400$ J of gravitational potential energy. Calculate the efficiency.",
          solution: "$\\eta = \\frac{400}{500} = 0.80 = 80\\%$.",
        },
      },
      questions: [
        {
          id: "physsl-u2-energy-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The sum of kinetic and gravitational potential energy stays constant when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The body moves at constant speed" },
              { id: "b", text: "Only gravity acts on the body" },
              { id: "c", text: "No non-conservative forces do work" },
              { id: "d", text: "The body is stationary" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation of mechanical energy",
                statement:
                  "E_p + E_k constant when only conservative forces act.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Friction or air resistance would transfer energy to heat.",
                working: "W_{\\text{non-conservative}} = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** No non-conservative forces do work",
            commonErrors: [
              "Thinking constant speed is required — energy can convert between forms while speed changes.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-energy-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A ball falls from rest through a vertical height of $10$ m. What is its speed just before hitting the ground? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4.95$ m/s" },
              { id: "b", text: "$14.0$ m/s" },
              { id: "c", text: "$98.1$ m/s" },
              { id: "d", text: "$9.81$ m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh}",
              },
            ],
            steps: [
              {
                reasoning: "Energy conservation gives $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\sqrt{196.2} = 14.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $14.0$ m/s",
            commonErrors: [
              "Using $v = gt$ with the fall time; halving the answer by forgetting the 2.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "An engine does $2000$ J of work, of which $1500$ J is useful output energy. What is the efficiency of the engine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$25\\%$" },
              { id: "b", text: "$75\\%$" },
              { id: "c", text: "$133\\%$" },
              { id: "d", text: "$30\\%$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute useful and total energy.",
                working: "\\eta = \\frac{1500}{2000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate as a percentage.",
                working: "\\eta = 0.75 = 75\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $75\\%$",
            commonErrors: [
              "Inverting the ratio (133%); reporting 0.75 without converting to a percentage.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $2.0$ kg block is released from rest at the top of a frictionless ramp of vertical height $3.0$ m. It then slides along a rough horizontal floor with coefficient of kinetic friction $\\mu = 0.25$ before stopping. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the speed of the block at the bottom of the ramp.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the block at the bottom of the ramp.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the friction force on the horizontal floor.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the distance the block slides along the floor before stopping.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} on a frictionless descent.",
              },
              {
                kind: "formula",
                name: "F = μN",
                statement: "F = \\mu N with N = mg.",
              },
              {
                kind: "formula",
                name: "W = Fs",
                statement: "Work done against friction = KE lost.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Energy conservation on the frictionless ramp: $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 7.67\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "KE equals the GPE lost: $E_k = mgh$.",
                working: "E_k = 2.0 \\times 9.81 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_k = 58.9\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Friction $F = \\mu N = \\mu mg$.",
                working: "F = 0.25 \\times 2.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 4.91\\ \\text{N}\\ (4.905)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Work against friction equals KE: $s = E_k / F$.",
                working: "s = \\frac{58.86}{4.905}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "s = 12.0\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $7.67$ m/s (b) $58.9$ J (c) $4.91$ N (d) $12.0$ m",
            commonErrors: [
              "Trying to use $v^2=u^2+2as$ along the floor without finding the friction first; forgetting friction acts opposite to motion.",
            ],
            examinerNote:
              "FT from (b) and (c) in (d). Accept $s = h/\\mu = 12$ m via energy method.",
          },
        },
        {
          id: "physsl-u2-energy-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The mechanical energy of a body is the sum of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "its potential energy and its chemical energy" },
              { id: "b", text: "its kinetic energy and its heat energy" },
              { id: "c", text: "its work done and its power" },
              {
                id: "d",
                text: "its kinetic energy and its gravitational potential energy",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mechanical energy",
                statement: "Mechanical energy = E_k + E_p.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mechanical energy comprises kinetic and potential energy only.",
                working: "E_{\\text{mech}} = E_k + E_p",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** its kinetic energy and its gravitational potential energy",
            commonErrors: [
              "Including heat or sound energy in mechanical energy.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-energy-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An electric heater uses $450$ J of electrical energy to produce $360$ J of heat energy. What is its efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$80\\%$" },
              { id: "b", text: "$20\\%$" },
              { id: "c", text: "$125\\%$" },
              { id: "d", text: "$44\\%$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute useful output and input energies.",
                working: "\\eta = \\frac{360}{450}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate as a percentage.",
                working: "\\eta = 0.80 = 80\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $80\\%$",
            commonErrors: [
              "Inverting the ratio; reporting 0.80 without a percent sign.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "When friction acts on a moving body, the mechanical energy of the body:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "stays the same because energy is conserved" },
              {
                id: "b",
                text: "decreases as it is converted into heat and sound",
              },
              { id: "c", text: "increases because friction adds energy" },
              { id: "d", text: "becomes zero immediately" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Non-conservative forces",
                statement:
                  "Friction transfers mechanical energy to heat and sound.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Friction is non-conservative; total energy is conserved but mechanical energy falls.",
                working:
                  "E_{\\text{mech}} \\downarrow;\\ E_{\\text{heat}} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** decreases as it is converted into heat and sound",
            commonErrors: [
              "Claiming energy is destroyed rather than transferred to other forms.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-energy-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A ball is dropped from rest through a vertical height of $4.0$ m. What is its speed just before hitting the ground? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$39$ m/s" },
              { id: "b", text: "$17.7$ m/s" },
              { id: "c", text: "$8.9$ m/s" },
              { id: "d", text: "$4.4$ m/s" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh}",
              },
            ],
            steps: [
              {
                reasoning: "Energy conservation gives $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\sqrt{78.48} = 8.86\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $8.9$ m/s",
            commonErrors: [
              "Using $v = gt$ without the fall time; forgetting the square root.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A block of mass $m$ slides from rest down a frictionless slope of vertical height $h$. Its kinetic energy at the bottom of the slope is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{2}mgh$" },
              { id: "b", text: "$\\frac{1}{4}mgh$" },
              { id: "c", text: "$2mgh$" },
              { id: "d", text: "$mgh$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation of mechanical energy",
                statement: "Loss of GPE = gain of KE on a frictionless path.",
              },
            ],
            steps: [
              {
                reasoning:
                  "All the lost potential energy becomes kinetic energy.",
                working: "E_k = mgh",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the result.",
                working: "E_k = mgh",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $mgh$",
            commonErrors: [
              "Introducing an extra factor of $\\frac{1}{2}$ or $2$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A motor uses $800$ J of electrical energy to produce $600$ J of useful mechanical energy. Calculate the efficiency of the motor.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the efficiency as a percentage.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Efficiency in %", answer: 75, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute useful and input energies.",
                working: "\\eta = \\frac{600}{800}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate and convert to a percentage.",
                working: "\\eta = 0.75 = 75\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$75\\%$",
            commonErrors: ["Inverting the ratio."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-energy-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A car of mass $1200$ kg accelerates uniformly from $10$ m/s to $20$ m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gain in kinetic energy of the car.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the average power delivered to the car if the acceleration takes $20$ s.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Gain in KE in J", answer: 180000, unit: "J" },
              { label: "(b) Average power in W", answer: 9000, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "\\Delta E_k = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gain in KE $= \\frac{1}{2}m(v^2 - u^2)$.",
                working:
                  "\\Delta E_k = \\frac{1}{2} \\times 1200 \\times (20^2 - 10^2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "\\Delta E_k = 600 \\times 300 = 1.80 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Assuming all work becomes KE, $P = \\frac{\\Delta E_k}{t}$.",
                working: "P = \\frac{1.80 \\times 10^5}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 9000\\ \\text{W} = 9.0\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.80 \\times 10^5$ J (b) $9.0$ kW",
            commonErrors: [
              "Using $v - u$ instead of $v^2 - u^2$; forgetting to halve in the KE formula.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-energy-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $1.5$ kg block slides $6.0$ m along a horizontal floor. The coefficient of kinetic friction between block and floor is $\\mu = 0.30$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the friction force acting on the block.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the work done against friction over the $6.0$ m.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Friction force in N",
                answer: 4.41,
                unit: "N",
                tolerance: 0.05,
              },
              {
                label: "(b) Work done against friction in J",
                answer: 26.5,
                unit: "J",
                tolerance: 0.2,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = μN",
                statement:
                  "F_{\\text{fric}} = \\mu N with N = mg on a horizontal floor.",
              },
              { kind: "formula", name: "W = Fs", statement: "W = Fs." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Friction $F = \\mu N = \\mu mg$.",
                working: "F = 0.30 \\times 1.5 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 4.41\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Work done against friction $W = Fs$.",
                working: "W = 4.4145 \\times 6.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = 26.5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4.41$ N (b) $26.5$ J",
            commonErrors: [
              "Using $N = mg$ incorrectly on an incline — here the floor is horizontal so $N = mg$.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-energy-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A ball of mass $0.20$ kg rolls from rest down a frictionless hill of vertical height $1.2$ m to the bottom.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gravitational potential energy of the ball at the top of the hill.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the speed of the ball at the bottom of the hill.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the kinetic energy of the ball at the bottom of the hill.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) GPE at top in J",
                answer: 2.35,
                unit: "J",
                tolerance: 0.05,
              },
              {
                label: "(b) Speed at bottom in m/s",
                answer: 4.85,
                unit: "m/s",
                tolerance: 0.05,
              },
              {
                label: "(c) KE at bottom in J",
                answer: 2.35,
                unit: "J",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "formula",
                name: "v = √(2gh)",
                statement: "v = \\sqrt{2gh} for a frictionless descent.",
              },
              {
                kind: "principle",
                name: "Conservation of mechanical energy",
                statement: "GPE lost = KE gained.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE at top $= mgh$.",
                working: "E_p = 0.20 \\times 9.81 \\times 1.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_p = 2.35\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy conservation: $v = \\sqrt{2gh}$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 1.2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 4.85\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "KE at bottom equals the GPE lost.",
                working: "E_k = 2.35\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the value.",
                working: "E_k = 2.35\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.35$ J (b) $4.85$ m/s (c) $2.35$ J",
            commonErrors: [
              "Forgetting to take the square root in (b); using the slope length instead of vertical height.",
            ],
            examinerNote: "FT from (a) in (c).",
          },
        },
        {
          id: "physsl-u2-energy-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "An inclined plane is used to raise a load. The useful work done on the load is $200$ J and the total work done by the person pushing is $250$ J.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the efficiency of the inclined plane.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the energy wasted as heat and sound.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Efficiency in %", answer: 80, unit: "%" },
              { label: "(b) Energy wasted in J", answer: 50, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}.",
              },
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "Wasted energy = input - useful output.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Efficiency $\\eta = \\frac{200}{250}$.",
                working: "\\eta = \\frac{200}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate as a percentage.",
                working: "\\eta = 0.80 = 80\\%",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Wasted energy = total input - useful output.",
                working: "W_{\\text{wasted}} = 250 - 200",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W_{\\text{wasted}} = 50\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $80\\%$ (b) $50$ J",
            commonErrors: [
              "Inverting the efficiency ratio; subtracting in the wrong order.",
            ],
            examinerNote: "FT from (a) not needed in (b).",
          },
        },
        {
          id: "physsl-u2-energy-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A skier of mass $60$ kg slides down a slope, dropping a vertical height of $30$ m. Friction does $4000$ J of work on the skier during the descent. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gravitational potential energy lost by the skier.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the skier at the bottom of the slope.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the speed of the skier at the bottom of the slope.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the efficiency of the descent (useful KE gained as a percentage of GPE lost).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "principle",
                name: "Energy with friction",
                statement: "KE gained = GPE lost - work done against friction.",
              },
              {
                kind: "formula",
                name: "v = √(2E_k/m)",
                statement: "E_k = \\frac{1}{2}mv^2.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE lost $= mgh$.",
                working: "E_p = 60 \\times 9.81 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "E_p = 17\\,658\\ \\text{J}\\ (1.77 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "KE gained = GPE lost - work done against friction.",
                working: "E_k = 17658 - 4000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working:
                  "E_k = 13\\,658\\ \\text{J}\\ (1.37 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "From $E_k = \\frac{1}{2}mv^2$, $v = \\sqrt{\\frac{2E_k}{m}}$.",
                working: "v = \\sqrt{\\frac{2 \\times 13658}{60}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 21.3\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Efficiency $= \\frac{E_k}{E_p} \\times 100\\%$.",
                working: "\\eta = \\frac{13658}{17658} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\eta = 77.3\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.77 \\times 10^4$ J (b) $1.37 \\times 10^4$ J (c) $21.3$ m/s (d) $77.3\\%$",
            commonErrors: [
              "Adding the friction work instead of subtracting; forgetting that KE at the bottom includes only the remaining energy.",
            ],
            examinerNote: "FT from (b) in (c) and (d).",
          },
        },
        {
          id: "physsl-u2-energy-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Water of mass $500$ kg falls through a vertical height of $12$ m in a hydroelectric plant. The turbine and generator have an overall efficiency of $80\\%$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gravitational potential energy lost by the water.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the useful electrical energy produced.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the useful electrical power output if the water falls in $20$ s.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the rate at which gravitational potential energy is supplied to the turbine (input power).",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Verify that the efficiency of the plant is $80\\%$ using your answers to (c) and (d).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE lost $= mgh$.",
                working: "E_p = 500 \\times 9.81 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "E_p = 58\\,860\\ \\text{J}\\ (5.89 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Useful electrical energy $= \\eta \\times E_p$.",
                working: "E = 0.80 \\times 58860",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working:
                  "E = 47\\,088\\ \\text{J}\\ (4.71 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Useful power $= \\frac{\\text{useful energy}}{t}$.",
                working: "P = \\frac{47088}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P = 2354\\ \\text{W} \\approx 2.35\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Input power $= \\frac{\\text{GPE lost}}{t}$.",
                working: "P_{\\text{in}} = \\frac{58860}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working:
                  "P_{\\text{in}} = 2943\\ \\text{W} \\approx 2.94\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Efficiency $= \\frac{2354}{2943} = 0.80$.",
                working: "\\eta = \\frac{2354}{2943}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Confirm the percentage.",
                working: "\\eta = 0.800 = 80\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $5.89 \\times 10^4$ J (b) $4.71 \\times 10^4$ J (c) $2.35$ kW (d) $2.94$ kW (e) $80\\%$ — confirmed",
            commonErrors: [
              "Using useful energy as input in (d); forgetting that input power uses GPE lost per second.",
            ],
            examinerNote: "FT from (b)–(d) in (e).",
          },
        },
      ],
    },
  ],
};

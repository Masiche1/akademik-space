import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "m10-u2-lesson-2-3",
  code: "2-3",
  title: "Right Triangle Trigonometry",
  goal: "I CAN use sine, cosine and tangent ratios to solve right triangles.",
  standards: ["G-SRT.6", "G-SRT.7", "G-SRT.8"],
  vocabulary: [
    {
      term: "Sine",
      definition:
        "$\\sin \\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$.",
    },
    {
      term: "Cosine",
      definition:
        "$\\cos \\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$.",
    },
    {
      term: "Tangent",
      definition:
        "$\\tan \\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$.",
    },
    { term: "SOH-CAH-TOA", definition: "Mnemonic for the three ratios." },
    {
      term: "Inverse trig",
      definition:
        "$\\sin^{-1}, \\cos^{-1}, \\tan^{-1}$ find an angle from a ratio.",
    },
  ],
  concepts: [
    {
      id: "m10-u2-right-triangle-trig",
      title: "Trig ratios",
      skill:
        "Identify opposite/adjacent relative to the reference angle and solve for sides or angles.",
      lesson: {
        sections: [
          {
            heading: "The three ratios",
            body: "Relative to a chosen acute angle $\\theta$: **opposite** is across from it, **adjacent** is next to it (not the hypotenuse), and **hypotenuse** is always the longest side. SOH-CAH-TOA gives sine, cosine, tangent respectively. The ratios depend only on the angle, not the triangle's size.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 6.5], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [4, 0],
                    [4, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "rightAngle", at: [4, 0], from: [0, 0], to: [4, 3] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [4, 0],
                  to: [4, 3],
                  radius: 0.9,
                  label: "$\\theta$",
                },
                {
                  t: "label",
                  at: [2, -0.7],
                  text: "adjacent",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [5, 1.5],
                  text: "opposite",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1.5, 2.1],
                  text: "hypotenuse",
                  anchor: "middle",
                },
              ],
              caption: "Sides are named relative to $\\theta$.",
            },
          },
          {
            heading: "Solving triangles",
            body: "With two sides known, pick the ratio connecting them: opposite+adjacent → tangent; opposite+hypotenuse → sine; adjacent+hypotenuse → cosine. With a side and an angle, use **inverse** trig ($\\tan^{-1}$ etc.) to find missing angles, or multiply by the hypotenuse to find sides.",
          },
        ],
        keyFormulas: [
          {
            name: "SOH-CAH-TOA",
            statement:
              "$\\sin = \\frac{opp}{hyp}$, $\\cos = \\frac{adj}{hyp}$, $\\tan = \\frac{opp}{adj}$",
          },
          {
            name: "Find angle",
            statement: "$\\theta = \\tan^{-1}\\left(\\frac{opp}{adj}\\right)$",
          },
        ],
        workedExample: {
          problem:
            "A right triangle has opposite side $5$, adjacent side $12$, hypotenuse $13$ relative to angle $\\theta$. Find $\\sin\\theta$, $\\cos\\theta$ and $\\theta$.",
          solution:
            "$\\sin\\theta = \\frac{5}{13} \\approx 0.385$, $\\cos\\theta = \\frac{12}{13} \\approx 0.923$, $\\tan\\theta = \\frac{5}{12} \\approx 0.417$. $\\theta = \\tan^{-1}(0.417) \\approx 22.6^\\circ$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 15], y: [-1.5, 14] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [12, 0],
                  [12, 5],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [12, 0], from: [0, 0], to: [12, 5] },
              {
                t: "angle",
                at: [0, 0],
                from: [12, 0],
                to: [12, 5],
                radius: 1.1,
                label: "$\\theta$",
              },
              {
                t: "label",
                at: [6, -0.9],
                text: "$12$ (adjacent)",
                anchor: "middle",
              },
              {
                t: "label",
                at: [13.2, 2.5],
                text: "$5$ (opposite)",
                anchor: "middle",
              },
              {
                t: "label",
                at: [4.6, 3.4],
                text: "$13$ (hypotenuse)",
                anchor: "middle",
              },
            ],
            caption:
              "$\\sin\\theta = \\frac{5}{13}$, $\\cos\\theta = \\frac{12}{13}$, $\\tan\\theta = \\frac{5}{12}$.",
          },
        },
      },
      questions: [
        {
          id: "m10-u2-right-triangle-trig-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a right triangle, $\\sin\\theta$ equals ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{\\text{adjacent}}{\\text{hypotenuse}}$",
              },
              {
                id: "b",
                text: "$\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
              },
              {
                id: "c",
                text: "$\\frac{\\text{opposite}}{\\text{adjacent}}$",
              },
              {
                id: "d",
                text: "$\\frac{\\text{hypotenuse}}{\\text{opposite}}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sine",
                statement: "SOH: opposite over hypotenuse.",
              },
            ],
            steps: [
              {
                reasoning: "Sine = opposite/hypotenuse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** $\\frac{\\text{opposite}}{\\text{hypotenuse}}$",
            commonErrors: ["Mixing up sine and cosine."],
          },
        },
        {
          id: "m10-u2-right-triangle-trig-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A right triangle has angle $\\theta$ with opposite $8$ and hypotenuse $17$. What is $\\sin\\theta$?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{8}{17}$",
              },
              {
                id: "b",
                text: "$\\frac{15}{17}$",
              },
              {
                id: "c",
                text: "$\\frac{8}{15}$",
              },
              {
                id: "d",
                text: "$\\frac{17}{8}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sine",
                statement: "$\\sin\\theta = \\frac{opp}{hyp} = \\frac{8}{17}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Opposite $8$, hypotenuse $17$: ratio $\\frac{8}{17}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct ratio.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{8}{17}$",
            commonErrors: [
              "Using the adjacent side $15$ instead of hypotenuse.",
            ],
          },
        },
        {
          id: "m10-u2-right-triangle-trig-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "From a point $20$ m from a building, the angle of elevation to the roof is $35^\\circ$. How tall is the building? Use $\\tan 35^\\circ \\approx 0.700$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Height",
                answer: 14,
                unit: "m",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "model",
                name: "Tangent",
                statement: "$\\tan\\theta = \\frac{opp}{adj} = \\frac{h}{20}$.",
              },
            ],
            steps: [
              {
                reasoning: "$h = 20 \\times 0.700 = 14$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct height.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$14$ m",
            commonErrors: ["Dividing by $\\tan$ instead of multiplying."],
          },
        },
        {
          id: "m10-u2-right-triangle-trig-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ramp rises $1.5$ m over a horizontal run of $8$ m. Find the angle of inclination to the nearest degree and the length of the ramp.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "model",
                name: "Right triangle",
                statement:
                  "Rise = opposite, run = adjacent, ramp = hypotenuse.",
              },
              {
                kind: "method",
                name: "Trig + Pythagorean",
                statement:
                  "$\\tan\\theta = \\frac{1.5}{8}$; $L = \\sqrt{1.5^2 + 8^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\theta = \\tan^{-1}(1.5/8) = \\tan^{-1}(0.1875) \\approx 10.6^\\circ \\approx 11^\\circ$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$L = \\sqrt{2.25 + 64} = \\sqrt{66.25} \\approx 8.14$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Angle $\\approx 11^\\circ$, ramp $\\approx 8.14$ m.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\approx 11^\\circ$; $\\approx 8.14$ m",
            commonErrors: ["Using sine with the run as hypotenuse."],
          },
        },
        {
          id: "m10-u2-right-triangle-trig-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the right triangle shown, angle $\\theta$ has opposite side $8$ and hypotenuse $17$. What is $\\sin\\theta$?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 19], y: [-1.5, 10] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [15, 0],
                  [15, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [15, 0], from: [0, 0], to: [15, 8] },
              {
                t: "angle",
                at: [0, 0],
                from: [15, 0],
                to: [15, 8],
                radius: 1.1,
                label: "$\\theta$",
              },
              {
                t: "label",
                at: [7.5, -0.9],
                text: "adjacent",
                anchor: "middle",
              },
              { t: "label", at: [16.2, 4], text: "$8$", anchor: "middle" },
              { t: "label", at: [6, 5.4], text: "$17$", anchor: "middle" },
            ],
            caption: "Opposite $= 8$, hypotenuse $= 17$ relative to $\\theta$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{8}{17}$" },
              { id: "b", text: "$\\frac{15}{17}$" },
              { id: "c", text: "$\\frac{8}{15}$" },
              { id: "d", text: "$\\frac{17}{8}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sine",
                statement:
                  "$\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the diagram, opposite $= 8$ and hypotenuse $= 17$, so $\\sin\\theta = \\frac{8}{17}$.",
                working: "\\sin\\theta = 8/17",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $\\frac{8}{17}$",
            commonErrors: [
              "Using the adjacent side $15$ instead of the hypotenuse.",
            ],
          },
        },
      ],
    },
  ],
};

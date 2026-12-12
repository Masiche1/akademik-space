import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "m10-u3-lesson-3-2",
  code: "3-2",
  title: "Arc Length and Sector Area",
  goal: "I CAN compute arc length and sector area using proportions of a circle.",
  standards: ["G-C.5", "G-GMD.1"],
  vocabulary: [
    {
      term: "Arc length",
      definition:
        "The distance along a circle's edge: $s = r\\theta$ with $\\theta$ in radians, or $s = 2\\pi r \\cdot \\frac{\\theta}{360}$ in degrees.",
    },
    {
      term: "Sector",
      definition: "A 'pie slice' of a circle bounded by two radii and an arc.",
    },
    {
      term: "Sector area",
      definition:
        "The fraction $\\frac{\\theta}{360}$ of the full circle area $\\pi r^2$.",
    },
    {
      term: "Radian",
      definition:
        "Angle measure where the arc length equals the radius; $180^\\circ = \\pi$ radians.",
    },
    {
      term: "Proportion method",
      definition:
        "Arc/sector quantities are the same fraction of the whole as the central angle is of $360^\\circ$.",
    },
  ],
  concepts: [
    {
      id: "m10-u3-arc-length-sector-area",
      title: "Arc length and sectors",
      skill:
        "Apply the fraction $\\frac{\\theta}{360}$ to circumference and area.",
      lesson: {
        sections: [
          {
            heading: "Arc length",
            body: "The full circumference is $2\\pi r$. An arc spanning $\\theta$ degrees is the fraction $\\frac{\\theta}{360}$ of that: $s = 2\\pi r \\cdot \\frac{\\theta}{360} = \\frac{\\pi r \\theta}{180}$. In radians it simplifies beautifully to $s = r\\theta$.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 4.5], y: [-1.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "circle", center: [0, 0], r: 3 },
                { t: "segment", from: [0, 0], to: [3, 0] },
                { t: "segment", from: [0, 0], to: [1.5, 2.6] },
                { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, 0.3] },
                { t: "point", at: [3, 0], label: "A" },
                { t: "point", at: [1.5, 2.6], label: "B" },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [3, 0],
                  to: [1.5, 2.6],
                  radius: 0.8,
                  label: "$\\theta$",
                },
                { t: "label", at: [2.3, 1.9], text: "$s$", anchor: "middle" },
              ],
              caption:
                "Arc length $s$ is the fraction $\\frac{\\theta}{360}$ of $2\\pi r$.",
            },
          },
          {
            heading: "Sector area",
            body: "The full area is $\\pi r^2$, so a sector's area is $A = \\pi r^2 \\cdot \\frac{\\theta}{360}$. Equivalently $A = \\frac{1}{2}rs$ — half the radius times the arc length, just like a triangle's $\\frac{1}{2}bh$.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 4.5], y: [-1.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "circle", center: [0, 0], r: 3 },
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [3, 0],
                    [1.5, 2.6],
                  ],
                  fill: "url(#g-blue)",
                  label: "$A$",
                  labelAt: [1.4, 0.9],
                },
                { t: "segment", from: [0, 0], to: [3, 0] },
                { t: "segment", from: [0, 0], to: [1.5, 2.6] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [3, 0],
                  to: [1.5, 2.6],
                  radius: 0.8,
                  label: "$\\theta$",
                },
              ],
              caption:
                "Sector area $= \\frac{1}{2}rs$, the 'triangle' analogue.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Arc length (deg)",
            statement: "$s = 2\\pi r \\cdot \\frac{\\theta}{360}$",
          },
          { name: "Arc length (rad)", statement: "$s = r\\theta$" },
          {
            name: "Sector area",
            statement:
              "$A = \\pi r^2 \\cdot \\frac{\\theta}{360} = \\frac{1}{2}rs$",
          },
        ],
        workedExample: {
          problem:
            "A circle has radius $6$ cm. Find the arc length and sector area for a $60^\\circ$ central angle.",
          solution:
            "Arc: $s = 2\\pi(6) \\cdot \\frac{60}{360} = 12\\pi \\cdot \\frac{1}{6} = 2\\pi$ cm. Sector: $A = \\pi(36) \\cdot \\frac{1}{6} = 6\\pi$ cm².",
          figure: {
            kind: "geometry",
            view: { x: [-2, 7], y: [-2, 7] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 6 },
              {
                t: "region",
                points: [
                  [0, 0],
                  [6, 0],
                  [3, 5.2],
                ],
                fill: "url(#g-blue)",
                label: "$A$",
                labelAt: [2.6, 1.6],
              },
              { t: "segment", from: [0, 0], to: [6, 0] },
              { t: "segment", from: [0, 0], to: [3, 5.2] },
              {
                t: "angle",
                at: [0, 0],
                from: [6, 0],
                to: [3, 5.2],
                radius: 1.1,
                label: "$60^\\circ$",
              },
              { t: "label", at: [4.6, 3.4], text: "$s$", anchor: "middle" },
              {
                t: "label",
                at: [-0.8, -0.9],
                text: "$r = 6$",
                anchor: "middle",
              },
            ],
            caption: "A $60^\\circ$ sector is $\\frac{1}{6}$ of the circle.",
          },
        },
      },
      questions: [
        {
          id: "m10-u3-arc-length-sector-area-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A semicircle ($\\theta = 180^\\circ$) of radius $r$ has arc length ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\pi r$",
              },
              {
                id: "b",
                text: "$2\\pi r$",
              },
              {
                id: "c",
                text: "$\\frac{\\pi r}{2}$",
              },
              {
                id: "d",
                text: "$4\\pi r$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$s = 2\\pi r \\cdot \\frac{180}{360} = \\pi r$.",
              },
            ],
            steps: [
              {
                reasoning: "Half the circumference $2\\pi r$ is $\\pi r$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $\\pi r$",
            commonErrors: ["Using the full circumference."],
          },
        },
        {
          id: "m10-u3-arc-length-sector-area-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A circle of radius $9$ has a sector with central angle $80^\\circ$. What fraction of the circle's area is the sector?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\frac{80}{180}$",
              },
              {
                id: "b",
                text: "$\\frac{80}{360}$",
              },
              {
                id: "c",
                text: "$\\frac{1}{80}$",
              },
              {
                id: "d",
                text: "$\\frac{80}{2\\pi}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector proportion",
                statement: "Sector area fraction = $\\frac{\\theta}{360}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{80}{360} = \\frac{2}{9}$ of the area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct fraction.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\frac{80}{360}$",
            commonErrors: ["Dividing by $180$ instead of $360$."],
          },
        },
        {
          id: "m10-u3-arc-length-sector-area-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A circle has radius $4$. What is the arc length of a $90^\\circ$ arc? Give an exact answer in terms of $\\pi$.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement:
                  "$s = 2\\pi(4) \\cdot \\frac{90}{360} = 8\\pi \\cdot \\frac{1}{4} = 2\\pi$.",
              },
            ],
            steps: [
              {
                reasoning: "$s = 2\\pi$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct exact value.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$2\\pi$",
            commonErrors: [
              "Reporting a decimal approximation instead of exact.",
            ],
          },
        },
        {
          id: "m10-u3-arc-length-sector-area-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A pizza has radius $15$ cm. One slice has a central angle of $40^\\circ$. Find the slice's crust length (arc) and area, then find how many such slices make a whole pizza.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc + sector",
                statement:
                  "$s = 2\\pi r \\cdot \\frac{\\theta}{360}$; $A = \\pi r^2 \\cdot \\frac{\\theta}{360}$.",
              },
              {
                kind: "method",
                name: "Count",
                statement: "$360 / 40 = 9$ slices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Arc: $s = 2\\pi(15) \\cdot \\frac{40}{360} = 30\\pi \\cdot \\frac{1}{9} = \\frac{10\\pi}{3} \\approx 10.47$ cm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Area: $A = \\pi(225) \\cdot \\frac{1}{9} = 25\\pi \\approx 78.5$ cm².",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$360/40 = 9$ slices per pizza.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Arc $\\approx 10.47$ cm; area $\\approx 78.5$ cm²; $9$ slices",
            commonErrors: ["Using $\\theta$ in radians without converting."],
          },
        },
        {
          id: "m10-u3-arc-length-sector-area-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the sector shown, the radius is $5$ cm and the central angle is $120^\\circ$. What is the sector's area?",
          figure: {
            kind: "geometry",
            view: { x: [-4, 6], y: [-3, 6] },
            grid: false,
            axes: false,
            elements: [
              { t: "circle", center: [0, 0], r: 5 },
              {
                t: "region",
                points: [
                  [0, 0],
                  [5, 0],
                  [-2.5, 4.33],
                ],
                fill: "url(#g-blue)",
                label: "$A$",
                labelAt: [1.6, 1.2],
              },
              { t: "segment", from: [0, 0], to: [5, 0] },
              { t: "segment", from: [0, 0], to: [-2.5, 4.33] },
              {
                t: "angle",
                at: [0, 0],
                from: [5, 0],
                to: [-2.5, 4.33],
                radius: 1.1,
                label: "$120^\\circ$",
              },
              {
                t: "label",
                at: [0.2, -1.1],
                text: "$r = 5$",
                anchor: "middle",
              },
            ],
            caption: "Find the sector area $A$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{25\\pi}{3}$ cm²" },
              { id: "b", text: "$\\frac{25\\pi}{6}$ cm²" },
              { id: "c", text: "$\\frac{125\\pi}{3}$ cm²" },
              { id: "d", text: "$25\\pi$ cm²" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sector area",
                statement: "$A = \\pi r^2 \\cdot \\frac{\\theta}{360}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$A = \\pi(25) \\cdot \\frac{120}{360} = 25\\pi \\cdot \\frac{1}{3} = \\frac{25\\pi}{3}$ cm².",
                working: "A = 25\\pi/3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct choice.",
                working: "a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac{25\\pi}{3}$ cm²",
            commonErrors: [
              "Using $\\frac{120}{180}$ or forgetting to square the radius.",
            ],
          },
        },
      ],
    },
  ],
};

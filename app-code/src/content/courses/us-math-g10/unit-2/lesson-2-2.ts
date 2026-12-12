import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "m10-u2-lesson-2-2",
  code: "2-2",
  title: "The Pythagorean Theorem",
  goal: "I CAN use the Pythagorean theorem to find missing sides and distances.",
  standards: ["G-SRT.4", "G-SRT.8", "8.G.B.7"],
  vocabulary: [
    {
      term: "Pythagorean theorem",
      definition:
        "$a^2 + b^2 = c^2$ for right triangles, where $c$ is the hypotenuse.",
    },
    {
      term: "Hypotenuse",
      definition: "The side opposite the right angle; always the longest side.",
    },
    {
      term: "Leg",
      definition: "Either of the two sides forming the right angle.",
    },
    {
      term: "Converse",
      definition:
        "If $a^2 + b^2 = c^2$ then the triangle is right — used to test for right angles.",
    },
    {
      term: "Distance formula",
      definition:
        "$d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$ — the Pythagorean theorem on a coordinate grid.",
    },
  ],
  concepts: [
    {
      id: "m10-u2-pythagorean-theorem",
      title: "Pythagorean theorem",
      skill:
        "Find a missing side and apply the theorem in coordinate and real contexts.",
      lesson: {
        sections: [
          {
            heading: "Finding sides",
            body: "In a right triangle, $a^2 + b^2 = c^2$. Missing hypotenuse: $c = \\sqrt{a^2 + b^2}$. Missing leg: $a = \\sqrt{c^2 - b^2}$ — note the **minus** sign when solving for a leg. The $3$-$4$-$5$ and $5$-$12$-$13$ triples are worth memorizing.",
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
                { t: "label", at: [2, -0.7], text: "$a$", anchor: "middle" },
                { t: "label", at: [4.8, 1.5], text: "$b$", anchor: "middle" },
                { t: "label", at: [1.7, 2.2], text: "$c$", anchor: "middle" },
              ],
              caption: "$a^2 + b^2 = c^2$ — $c$ is always the hypotenuse.",
            },
          },
          {
            heading: "Distance on the plane",
            body: "The distance between $(x_1, y_1)$ and $(x_2, y_2)$ is the hypotenuse of a right triangle with legs $|x_2 - x_1|$ and $|y_2 - y_1|$ — the distance formula is the Pythagorean theorem in disguise.",
            figure: {
              kind: "geometry",
              view: { x: [0, 9], y: [0, 12] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "segment",
                  from: [1, 2],
                  to: [7, 10],
                  label: "$d$",
                  labelOffset: [-0.6, 0.5],
                },
                { t: "segment", from: [1, 2], to: [7, 2], dashed: true },
                { t: "segment", from: [7, 2], to: [7, 10], dashed: true },
                { t: "rightAngle", at: [7, 2], from: [1, 2], to: [7, 10] },
                {
                  t: "point",
                  at: [1, 2],
                  label: "$(1,2)$",
                  labelOffset: [-0.4, -0.6],
                },
                {
                  t: "point",
                  at: [7, 10],
                  label: "$(7,10)$",
                  labelOffset: [0.4, 0.4],
                },
                {
                  t: "label",
                  at: [4, 1.6],
                  text: "$\\Delta x = 6$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [7.8, 6],
                  text: "$\\Delta y = 8$",
                  anchor: "middle",
                },
              ],
              caption:
                "$d = \\sqrt{6^2 + 8^2} = 10$ — the distance formula is Pythagoras.",
            },
          },
        ],
        keyFormulas: [
          { name: "Pythagorean theorem", statement: "$a^2 + b^2 = c^2$" },
          { name: "Leg", statement: "$a = \\sqrt{c^2 - b^2}$" },
          {
            name: "Distance",
            statement: "$d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$",
          },
        ],
        workedExample: {
          problem:
            "A right triangle has legs $9$ and $12$. Find the hypotenuse.",
          solution:
            "$c = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$ — a $3$-$4$-$5$ triple scaled by $3$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 14], y: [-1.5, 11] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [9, 0],
                  [9, 12],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [9, 0], from: [0, 0], to: [9, 12] },
              { t: "label", at: [4.5, -0.9], text: "$9$", anchor: "middle" },
              { t: "label", at: [10.1, 6], text: "$12$", anchor: "middle" },
              { t: "label", at: [3.4, 7.6], text: "$c = ?$", anchor: "middle" },
            ],
            caption: "$c = \\sqrt{9^2 + 12^2} = 15$.",
          },
        },
      },
      questions: [
        {
          id: "m10-u2-pythagorean-theorem-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A right triangle has legs $6$ and $8$. The hypotenuse is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$10$",
              },
              {
                id: "b",
                text: "$14$",
              },
              {
                id: "c",
                text: "$48$",
              },
              {
                id: "d",
                text: "$\\sqrt{28}$",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean",
                statement: "$c = \\sqrt{36 + 64} = \\sqrt{100} = 10$.",
              },
            ],
            steps: [
              {
                reasoning: "$6$-$8$-$10$ is a scaled $3$-$4$-$5$ triple.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $10$",
            commonErrors: ["Adding the legs instead of using squares."],
          },
        },
        {
          id: "m10-u2-pythagorean-theorem-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "The hypotenuse of a right triangle is $13$ and one leg is $5$. What is the other leg?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$8$",
              },
              {
                id: "b",
                text: "$12$",
              },
              {
                id: "c",
                text: "$18$",
              },
              {
                id: "d",
                text: "$\\sqrt{194}$",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Missing leg",
                statement: "$a = \\sqrt{169 - 25} = \\sqrt{144} = 12$.",
              },
            ],
            steps: [
              {
                reasoning: "$5$-$12$-$13$ triple: other leg $= 12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct leg.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $12$",
            commonErrors: ["Adding $169 + 25$ instead of subtracting."],
          },
        },
        {
          id: "m10-u2-pythagorean-theorem-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the distance between $(1, 2)$ and $(7, 10)$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Distance",
                answer: 10,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "$d = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\Delta x = 6$, $\\Delta y = 8$; $d = \\sqrt{36+64} = 10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct distance.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$10$",
            commonErrors: ["Forgetting to square the differences."],
          },
        },
        {
          id: "m10-u2-pythagorean-theorem-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A rectangular TV screen is $48$ inches wide and $27$ inches tall (measured corner to corner the diagonal is the advertised size). Find the diagonal length and determine whether a triangle with sides $8, 15, 17$ is a right triangle using the converse.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean",
                statement: "$d = \\sqrt{48^2 + 27^2}$.",
              },
              {
                kind: "theorem",
                name: "Converse",
                statement: "Check $a^2 + b^2 = c^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diagonal: $d = \\sqrt{2304 + 729} = \\sqrt{3033} \\approx 55.1$ inches.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "For $8,15,17$: $64 + 225 = 289 = 17^2$ ✓.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Yes — it is a right triangle by the converse.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\approx 55.1$ in; yes, right triangle",
            commonErrors: [
              "Comparing $17$ to $8 + 15$ instead of checking squares.",
            ],
          },
        },
        {
          id: "m10-u2-pythagorean-theorem-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the right triangle shown, the legs measure $5$ and $12$ and the hypotenuse is labelled $c$. What is $c$?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 14], y: [-1.5, 11] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [5, 12],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [5, 0], from: [0, 0], to: [5, 12] },
              { t: "label", at: [2.5, -0.9], text: "$5$", anchor: "middle" },
              { t: "label", at: [6.1, 6], text: "$12$", anchor: "middle" },
              { t: "label", at: [1.7, 7.4], text: "$c$", anchor: "middle" },
            ],
            caption: "Find the hypotenuse $c$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$13$" },
              { id: "b", text: "$17$" },
              { id: "c", text: "$\\sqrt{119}$" },
              { id: "d", text: "$60$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean",
                statement:
                  "$c = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$.",
              },
            ],
            steps: [
              {
                reasoning: "The $5$-$12$-$13$ triple gives $c = 13$.",
                working: "c = 13",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $13$",
            commonErrors: [
              "Adding the legs $5 + 12 = 17$ instead of using squares.",
            ],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { geo, graphFigure } from "../figures.ts";

export const lesson13: Lesson = {
  id: "app1-u1-lesson-1-3",
  code: "1-3",
  title: "Circular Motion and Gravitation",
  goal: "I CAN analyze circular motion and apply the law of gravitation.",
  standards: ["NEW-2"],
  vocabulary: [
    {
      term: "Centripetal acceleration",
      definition: "$a_c = \\frac{v^2}{r}$ — toward center of circle.",
    },
    {
      term: "Centripetal force",
      definition: "Net force causing circular motion — not a separate force.",
    },
    {
      term: "Period",
      definition: "$T = \\frac{2\\pi r}{v}$ — time for one revolution.",
    },
    {
      term: "Universal gravitation",
      definition: "$F_g = G\\frac{m_1 m_2}{r^2}$ — inverse-square law.",
    },
    {
      term: "Orbital velocity",
      definition: "$v = \\sqrt{\\frac{GM}{r}}$ for circular orbits.",
    },
  ],
  concepts: [
    {
      id: "app1-u1-circular-gravity",
      title: "Circular motion and gravity",
      skill: "Relate centripetal force to gravity and orbital motion.",
      lesson: {
        sections: [
          {
            heading: "Circular motion",
            figure: geo({
              view: { x: [-4.5, 4.5], y: [-4, 4] },
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 3,
                  dashed: true,
                },
                { t: "point", at: [0, 0], label: "centre" },
                {
                  t: "circle",
                  center: [3, 0],
                  r: 0.32,
                  fill: "url(#g-blue)",
                  label: "object",
                },
                {
                  t: "segment",
                  from: [3, 0],
                  to: [3, 2.3],
                  arrow: true,
                },
                {
                  t: "label",
                  at: [3.3, 2.5],
                  text: "$v$ (tangent)",
                },
                {
                  t: "segment",
                  from: [3, 0],
                  to: [0.4, 0],
                  arrow: true,
                },
                {
                  t: "label",
                  at: [1.6, 0.5],
                  text: "$F_c$",
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 0],
                  dashed: true,
                },
                {
                  t: "label",
                  at: [1.5, -0.5],
                  text: "$r$",
                },
              ],
              caption:
                "The centripetal force points toward the centre — $F_c = \\frac{mv^2}{r}$, supplied by tension, friction or gravity.",
            }),
            body: "An object in uniform circular motion accelerates toward the center at $a_c = \\frac{v^2}{r}$, requiring a net inward force $F_c = \\frac{mv^2}{r}$. This is NOT a new force — it's whatever real force points inward: tension, friction, gravity, normal force.",
          },
          {
            heading: "Gravitation",
            figure: geo({
              view: { x: [-5, 5], y: [-4, 4] },
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 1.2,
                  fill: "url(#g-blue)",
                  label: "Earth",
                },
                { t: "circle", center: [0, 0], r: 3, dashed: true },
                {
                  t: "circle",
                  center: [3, 0],
                  r: 0.35,
                  fill: "url(#g-amber)",
                  label: "satellite",
                },
                {
                  t: "segment",
                  from: [3, 0],
                  to: [0.9, 0],
                  arrow: true,
                },
                { t: "label", at: [1.7, 0.55], text: "$F_g$" },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 0],
                  dashed: true,
                },
                { t: "label", at: [1.5, -0.5], text: "$r$" },
              ],
              caption:
                "Gravity supplies the centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$.",
            }),
            body: "Newton's law: $F_g = G\\frac{m_1m_2}{r^2}$ — every mass attracts every other. For orbits, gravity PROVIDES the centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$ gives $v = \\sqrt{\\frac{GM}{r}}$. Higher orbits need LOWER speed — counterintuitive but correct.",
          },
        ],
        keyFormulas: [
          {
            name: "Centripetal",
            statement: "$a_c = \\frac{v^2}{r}$, $F_c = \\frac{mv^2}{r}$",
          },
          { name: "Gravitation", statement: "$F_g = G\\frac{m_1m_2}{r^2}$" },
          { name: "Orbital speed", statement: "$v = \\sqrt{\\frac{GM}{r}}$" },
        ],
        workedExample: {
          problem:
            "Car rounds a $50$ m curve at $20$ m/s. What centripetal acceleration?",
          figure: geo({
            view: { x: [-5, 5], y: [-4, 4] },
            elements: [
              { t: "circle", center: [0, 0], r: 3, dashed: true },
              { t: "point", at: [0, 0], label: "centre of curve" },
              {
                t: "circle",
                center: [1.9, 2.3],
                r: 0.38,
                fill: "url(#g-rose)",
                label: "car",
              },
              {
                t: "segment",
                from: [1.9, 2.3],
                to: [0.5, 0.5],
                arrow: true,
              },
              {
                t: "label",
                at: [1.0, 1.2],
                text: "$F_c$ (friction)",
              },
              {
                t: "label",
                at: [2.4, 2.9],
                text: "$v = 20$ m/s",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [1.9, 2.3],
                dashed: true,
              },
              {
                t: "label",
                at: [0.9, 1.7],
                text: "$r = 50$ m",
              },
            ],
            caption: "$a_c = \\frac{v^2}{r}$ directed toward the centre of the curve.",
          }),
          solution:
            "$a_c = \\frac{v^2}{r} = \\frac{400}{50} = 8$ m/s$^2$ toward the center.",
        },
      },
      questions: [
        {
          id: "app1-u1-circular-gravity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal force is ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "a new force outward",
              },
              {
                id: "b",
                text: "the net inward force causing circular motion",
              },
              {
                id: "c",
                text: "centrifugal force",
              },
              {
                id: "d",
                text: "always gravity",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal",
                statement: "Real net force directed toward center.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It's whatever force points inward — tension, friction, gravity — not a separate force.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Net inward force",
            commonErrors: ["Inventing 'centrifugal force' as a real force."],
          },
        },
        {
          id: "app1-u1-circular-gravity-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "If orbital radius doubles, orbital speed ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "doubles",
              },
              {
                id: "b",
                text: "halves",
              },
              {
                id: "c",
                text: "becomes $\\frac{1}{\\sqrt{2}}$ of original",
              },
              {
                id: "d",
                text: "stays same",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "$v = \\sqrt{GM/r}$",
                statement: "$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v \\propto \\frac{1}{\\sqrt{r}}$; doubling $r$ divides $v$ by $\\sqrt{2} \\approx 0.707$.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$v/\\sqrt{2}$",
            commonErrors: [
              "Thinking speed increases with orbit size — it decreases.",
            ],
          },
        },
        {
          id: "app1-u1-circular-gravity-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $1000$ kg satellite orbits Earth ($GM = 3.986 \\times 10^{14}$ m³/s²) at $r = 7 \\times 10^6$ m. Find orbital speed. Enter km/s (rounded).",
          figure: graphFigure({
            x: [5, 12],
            y: [5, 9],
            series: [
              {
                kind: "points",
                points: [
                  [6.4, 7.89],
                  [7, 7.55],
                  [8, 7.06],
                  [10, 6.31],
                ],
                color: "#2563eb",
                label: "$v = \\sqrt{GM/r}$",
              },
            ],
            points: [{ at: [7, 7.55], label: "satellite" }],
            caption:
              "Orbital speed $v$ (km/s) vs orbital radius $r$ ($10^6$ m) for Earth satellites.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "$v$",
                answer: 7.55,
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Orbital speed",
                statement: "$v = \\sqrt{GM/r}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v = \\sqrt{\\frac{3.986 \\times 10^{14}}{7 \\times 10^6}} = \\sqrt{5.69 \\times 10^7} \\approx 7547$ m/s $\\approx 7.55$ km/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\approx 7.55$ km/s.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$7.55$ km/s",
            commonErrors: [
              "Squaring instead of square-rooting or unit errors.",
            ],
          },
        },
        {
          id: "app1-u1-circular-gravity-q4",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a satellite in a higher orbit moves SLOWER, not faster, despite feeling 'less gravity'.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Weaker gravity",
                statement: "$F_g \\propto 1/r^2$ decreases with distance.",
              },
              {
                kind: "theorem",
                name: "Orbital speed",
                statement: "$v = \\sqrt{GM/r}$ decreases as $r$ increases.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravity is weaker at larger $r$ — but orbital speed is set by $v = \\sqrt{GM/r}$, which also decreases with $r$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher orbit = longer path AND weaker pull needed to curve the path — speed drops as $1/\\sqrt{r}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Period actually increases strongly: $T = 2\\pi\\sqrt{r^3/GM}$ — Kepler's third law.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$v \\propto 1/\\sqrt{r}$ — slower at higher orbit",
            commonErrors: [
              "Assuming weaker gravity means faster orbit — it's the opposite.",
            ],
          },
        },
        {
          id: "app1-u1-circular-gravity-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows measured orbital speeds of satellites around Earth. (a) Use the satellite at $r = 7 \\times 10^6$ m to determine $GM$ and hence show that the data are consistent with $v = \\sqrt{GM/r}$. (b) Predict the orbital speed at $r = 12 \\times 10^6$ m. (c) State the effect on the orbital period if $r$ is doubled.",
          figure: graphFigure({
            x: [5, 12],
            y: [5, 9],
            series: [
              {
                kind: "points",
                points: [
                  [6.4, 7.89],
                  [7, 7.55],
                  [8, 7.06],
                  [10, 6.31],
                ],
                color: "#2563eb",
                label: "measured $v$",
              },
            ],
            points: [
              { at: [7, 7.55], label: "$r = 7$" },
              { at: [12, 5.76], label: "?" },
            ],
            caption:
              "Orbital speed $v$ (km/s) vs orbital radius $r$ ($10^6$ m) — the curve follows $v = \\sqrt{GM/r}$.",
          }),
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Orbital speed",
                statement: "$v = \\sqrt{GM/r} \\Rightarrow GM = v^2 r$.",
              },
              {
                kind: "theorem",
                name: "Kepler III",
                statement: "$T^2 \\propto r^3$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $GM = v^2 r = (7.55 \\times 10^3)^2 \\times 7 \\times 10^6$.",
                working:
                  "GM = v^2 r = (7.55 \\times 10^3)^2 (7 \\times 10^6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$GM \\approx 4.0 \\times 10^{14}$ m$^3$/s$^2$ — the other points give the same value, so the data fit $v = \\sqrt{GM/r}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(b) $v = \\sqrt{GM/r} = \\sqrt{\\frac{3.986 \\times 10^{14}}{12 \\times 10^6}} \\approx 5.77$ km/s.",
                working:
                  "v = \\sqrt{\\frac{3.986 \\times 10^{14}}{12 \\times 10^6}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(c) $T \\propto r^{3/2}$ — doubling $r$ increases the period by $2^{3/2} \\approx 2.83$.",
                working: "T \\propto r^{3/2}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $GM \\approx 4.0 \\times 10^{14}$ m$^3$/s$^2$ (b) $5.77$ km/s (c) period $\\times 2.83$",
            commonErrors: [
              "In (a) forgetting to convert km/s to m/s; in (c) saying the period halves or stays the same.",
            ],
          },
        },
      ],
    },
  ],
};

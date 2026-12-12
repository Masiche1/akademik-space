import type { Lesson } from "../../../types.ts";
import {
  circularMotionFigure,
  gravitationPairFigure,
  motionGraph,
  satelliteOrbitFigure,
  verticalCircleFigure,
} from "../figures.ts";

export const lesson113: Lesson = {
  id: "cial-p-u1-lesson-1-3",
  code: "1-3",
  title: "Circular motion and gravitation",
  goal: "I CAN describe circular motion, centripetal force and gravitational fields.",
  standards: ["9702 3.4: circular motion, 6: gravitation"],
  vocabulary: [
    {
      term: "Centripetal force",
      definition: "Net force toward centre keeping object in circle.",
    },
    {
      term: "Centripetal acceleration",
      definition: "$a = v^2/r$ toward centre.",
    },
    {
      term: "Angular velocity",
      definition: "Rate of angle change — $\\omega = v/r$.",
    },
    {
      term: "Gravitational field strength",
      definition: "Force per unit mass — $g = F/m$ (N/kg).",
    },
    {
      term: "Orbital motion",
      definition: "Motion under gravity alone — satellite stays in orbit.",
    },
    {
      term: "Escape velocity",
      definition: "Speed needed to escape gravitational field.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u1-circular",
      title: "Circular motion",
      skill:
        "Apply $F = mv^2/r$ and relate period, frequency and angular velocity.",
      lesson: {
        sections: [
          {
            heading: "Centripetal force",
            figure: circularMotionFigure({
              caption:
                "The net inward force $F = mv^2/r$ is supplied by tension, friction, gravity or the normal reaction — remove it and the object travels in a straight line.",
            }),
            body: "Object in uniform circular motion accelerates toward centre: $a = v^2/r = \\omega^2 r$. Required force $F = mv^2/r$ — provided by tension, friction, gravity, or normal reaction depending on situation. Without it, object moves in straight line (Newton's 1st law).",
          },
          {
            heading: "Period and frequency",
            figure: circularMotionFigure({
              caption:
                "$v = 2\\pi r/T$: one revolution covers circumference $2\\pi r$ in time $T$.",
            }),
            body: "$v = 2\\pi r / T$, $\\omega = 2\\pi / T = v/r$. $T$ = period (s), $f$ = frequency = $1/T$ (Hz). Centripetal acceleration can also be written $a = 4\\pi^2 r / T^2$.",
          },
          {
            heading: "Vertical circle",
            figure: verticalCircleFigure(),
            body: "At top of vertical circle: $T + mg = mv^2/r$ (minimum $v = \\sqrt{gr}$ for loop). At bottom: $T - mg = mv^2/r$. Condition for completing circle: $v \\geq \\sqrt{gr}$ at top.",
          },
        ],
        keyFormulas: [
          {
            name: "Centripetal",
            statement: "$F = \\frac{mv^2}{r} = m\\omega^2 r$",
          },
          {
            name: "Period",
            statement: "$v = \\frac{2\\pi r}{T}$, $\\omega = \\frac{2\\pi}{T}$",
          },
        ],
        workedExample: {
          problem:
            "A 0.5 kg mass on a 1 m string moves in a circle at 4 m/s. Find centripetal force.",
          figure: circularMotionFigure({
            caption:
              "$F = \\frac{mv^2}{r} = \\frac{0.5 \\times 16}{1} = 8\\ N$.",
          }),
          solution:
            "$F = \\frac{mv^2}{r} = \\frac{0.5 \\times 16}{1} = 8\\ N$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-cc-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What provides the centripetal force for a car going around a bend?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air resistance" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Friction between tyres and road" },
              { id: "d", text: "Engine thrust" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Centripetal force",
                statement: "Net inward force maintains circular motion.",
              },
            ],
            steps: [
              {
                reasoning: "Friction provides inward force for car on bend.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Friction",
          },
        },
        {
          id: "cial-p-u1-cc-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 2 kg mass moves in a circle of radius 0.5 m at 3 m/s. Find centripetal force.",
          figure: circularMotionFigure({
            caption: "$F = \\frac{mv^2}{r} = \\frac{2 \\times 9}{0.5}$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Centripetal", statement: "$F = mv^2/r$." },
            ],
            steps: [
              {
                reasoning: "$F = \\frac{2 \\times 9}{0.5} = \\frac{18}{0.5}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$F = 36\\ N$.", marks: 1, markCode: "M" },
              {
                reasoning: "Correct substitution and answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = 36\\ N$",
          },
        },
        {
          id: "cial-p-u1-cc-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A satellite orbits Earth in a circle. What happens to centripetal force if orbital radius doubles (same speed)?",
          figure: satelliteOrbitFigure({
            caption:
              "$F = mv^2/r$ at fixed $v$: doubling $r$ halves the required centripetal force.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Inverse square",
                statement: "$F \\propto 1/r^2$ for gravity.",
              },
            ],
            steps: [
              {
                reasoning: "Gravitational force decreases as $1/r^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Doubling r → force becomes $1/4$ of original.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Centripetal force provided by gravity decreases 4×.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "For same speed, larger orbit needs less centripetal force.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Force decreases to 1/4",
          },
        },
        {
          id: "cial-p-u1-cc-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Circular motion.",
          parts: [
            {
              label: "a",
              prompt: "Define centripetal force and give its direction.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A 1 kg mass on a 2 m string moves at 5 m/s. Find centripetal force.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What is the relationship between $v$, $r$ and $T$?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why does a satellite not fall to Earth?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Circular motion",
                statement:
                  "$F=mv^2/r$ toward centre; orbit = continuous free fall.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Net force toward centre.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Direction: radially inward.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$F = \\frac{1 \\times 25}{2} = 12.5\\ N$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$v = 2\\pi r/T$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Or $T = 2\\pi r/v$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Gravity provides centripetal force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Satellite has tangential velocity — falls toward Earth but misses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Continuous free fall = orbit.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) inward force (b) 12.5 N (c) v=2πr/T (d) gravity=centripetal",
          },
        },
        {
          id: "cial-p-u1-cc-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the direction of the centripetal acceleration of an object in uniform circular motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Away from the centre of the circle" },
              { id: "b", text: "Towards the centre of the circle" },
              { id: "c", text: "Along the tangent to the circle" },
              { id: "d", text: "Vertically upwards" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal acceleration",
                statement: "Acceleration is directed radially inward.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Uniform circular motion requires acceleration towards the centre.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Towards the centre",
          },
        },
        {
          id: "cial-p-u1-cc-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A $2\\ kg$ mass moves in a circle of radius $4\\ m$ at $5\\ m\\ s^{-1}$. Calculate the centripetal force.",
          figure: circularMotionFigure({
            caption: "$F = \\frac{mv^2}{r} = \\frac{2 \\times 25}{4}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "centripetal force",
                answer: 12.5,
                unit: "N",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Centripetal force",
                statement: "$F = mv^2/r$.",
              },
            ],
            steps: [
              {
                reasoning: "$F = 2 \\times 5^2/4 = 50/4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$F = 12.5\\ N$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$F = 12.5\\ N$",
          },
        },
        {
          id: "cial-p-u1-cc-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A point on a rotating object moves at $4\\ m\\ s^{-1}$ in a circle of radius $2\\ m$. Calculate the period of rotation.",
          figure: circularMotionFigure({
            caption: "$T = \\frac{2\\pi r}{v} = \\frac{2\\pi \\times 2}{4}$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Circular motion",
                statement: "$v = 2\\pi r/T$.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $T = 2\\pi r/v$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T = 2\\pi \\times 2/4 = \\pi\\ s$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$T \\approx 3.14\\ s$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T \\approx 3.14\\ s$",
          },
        },
        {
          id: "cial-p-u1-cc-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How is angular velocity $\\omega$ related to linear speed $v$ and radius $r$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\omega = v^2/r$" },
              { id: "b", text: "$\\omega = r/v$" },
              { id: "c", text: "$\\omega = rv$" },
              { id: "d", text: "$\\omega = v/r$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Angular velocity",
                statement: "$\\omega = v/r = 2\\pi/T$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Angular velocity is linear speed divided by radius.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\omega = v/r$",
          },
        },
        {
          id: "cial-p-u1-cc-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A small object moves in a vertical circle of radius $2.5\\ m$. Calculate the minimum speed needed at the top to maintain the circle. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: verticalCircleFigure({
            caption:
              "Limiting case at the top: tension $= 0$, so $mg = \\frac{mv^2}{r}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "minimum speed",
                answer: 4.95,
                unit: "m s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Vertical circle",
                statement:
                  "At the top, $T + mg = mv^2/r$; minimum speed has $T=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For the limiting case $mg = mv^2/r$, so $v = \\sqrt{gr}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = \\sqrt{9.81 \\times 2.5} = \\sqrt{24.525}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v \\approx 4.95\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v \\approx 4.95\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-cc-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why a satellite in a circular orbit is accelerating even though its speed is constant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Circular motion",
                statement:
                  "Acceleration is the rate of change of velocity, which is a vector.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The direction of the satellite's velocity changes continuously as it moves around the orbit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A change in velocity direction is an acceleration towards the centre.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gravity provides this centripetal force, so the satellite follows a curved path.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Constant speed does not mean constant velocity.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Velocity direction changes, so acceleration is towards the centre",
          },
        },
        {
          id: "cial-p-u1-cc-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which expression gives centripetal acceleration in terms of angular velocity and radius?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$a = \\omega r^2$" },
              { id: "b", text: "$a = 2\\omega r$" },
              { id: "c", text: "$a = \\omega/r$" },
              { id: "d", text: "$a = \\omega^2 r$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Centripetal acceleration",
                statement: "$a = v^2/r = \\omega^2 r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substituting $v = \\omega r$ into $a = v^2/r$ gives $a = \\omega^2 r$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = \\omega^2 r$",
          },
        },
        {
          id: "cial-p-u1-cc-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $0.8\\ kg$ mass on a string moves in a horizontal circle of radius $1.5\\ m$ at $6\\ m\\ s^{-1}$. Calculate the tension in the string, assuming it is the only horizontal force.",
          figure: circularMotionFigure({
            caption:
              "Tension supplies the centripetal force: $T = \\frac{mv^2}{r}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "tension", answer: 19.2, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Centripetal force",
                statement: "Tension supplies the inward force: $T = mv^2/r$.",
              },
            ],
            steps: [
              {
                reasoning: "$T = 0.8 \\times 6^2/1.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T = 0.8 \\times 36/1.5 = 28.8/1.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$T = 19.2\\ N$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T = 19.2\\ N$",
          },
        },
        {
          id: "cial-p-u1-cc-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An object completes one revolution every $1.25\\ s$. What is its frequency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5.0\\ Hz$" },
              { id: "b", text: "$0.8\\ Hz$" },
              { id: "c", text: "$0.125\\ Hz$" },
              { id: "d", text: "$1.25\\ Hz$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frequency",
                statement: "$f = 1/T$.",
              },
            ],
            steps: [
              {
                reasoning: "$f = 1/1.25 = 0.8\\ Hz$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$f = 0.8\\ Hz$",
          },
        },
        {
          id: "cial-p-u1-cc-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For a mass moving in a vertical circle, the tension at the bottom is greatest because:",
          figure: verticalCircleFigure({
            caption:
              "At the bottom $T - mg = \\frac{mv^2}{r}$, so $T = mg + \\frac{mv^2}{r}$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The radius is smallest at the bottom" },
              { id: "b", text: "Gravity acts upwards at the bottom" },
              {
                id: "c",
                text: "Tension acts towards the centre while weight acts away, so tension must support the weight and provide the centripetal force",
              },
              { id: "d", text: "The mass has maximum speed at the top" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Vertical circle",
                statement: "At the bottom, $T - mg = mv^2/r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At the bottom the tension must both support the weight and provide the centripetal force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T = mg + mv^2/r$ at the bottom",
          },
        },
        {
          id: "cial-p-u1-cc-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Circular motion.",
          parts: [
            {
              label: "a",
              prompt: "Define centripetal acceleration.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A $1.5\\ kg$ mass moves at $5\\ m\\ s^{-1}$ in a circle of radius $2\\ m$. Find the centripetal force.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State the relationship between speed, radius and period.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain the condition for an object to complete a vertical circle.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Circular motion",
                statement: "$a=v^2/r$; $F=mv^2/r$; $v=2\\pi r/T$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acceleration towards the centre of the circle.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "It changes the direction of velocity, not its magnitude.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$F = 1.5 \\times 5^2/2 = 1.5 \\times 25/2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$F = 18.75\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$v = 2\\pi r/T$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Equivalently $T = 2\\pi r/v$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "At the top, gravity and tension must provide enough inward force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The limiting condition is zero tension: $v = \\sqrt{gr}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The speed at the top must be at least $\\sqrt{gr}$ for the object to stay on the circular path.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) inward acceleration (b) 18.75 N (c) v=2πr/T (d) v_top ≥ √(gr)",
          },
        },
        {
          id: "cial-p-u1-cc-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $0.5\\ kg$ mass moves in a horizontal circle of radius $2\\ m$ at $8\\ m\\ s^{-1}$. Calculate its centripetal acceleration and the centripetal force.",
          figure: circularMotionFigure({
            caption:
              "$a = \\frac{v^2}{r} = \\frac{64}{2} = 32\\ m\\ s^{-2}$; $F = ma$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "centripetal acceleration",
                answer: 32,
                unit: "m s^-2",
                tolerance: 0.01,
              },
              {
                label: "centripetal force",
                answer: 16,
                unit: "N",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Circular motion",
                statement: "$a=v^2/r$ and $F=ma$.",
              },
            ],
            steps: [
              {
                reasoning: "$a = 8^2/2 = 64/2 = 32\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Acceleration = $32\\ m\\ s^{-2}$ towards the centre.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$F = ma = 0.5 \\times 32 = 16\\ N$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Force = $16\\ N$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a = 32\\ m\\ s^{-2}$; $F = 16\\ N$",
          },
        },
      ],
    },
    {
      id: "cial-p-u1-gravity",
      title: "Gravitational fields",
      skill:
        "Apply Newton's law of gravitation and gravitational field concepts.",
      lesson: {
        sections: [
          {
            heading: "Newton's law of gravitation",
            figure: gravitationPairFigure(),
            body: "$F = \\frac{GMm}{r^2}$ — force between masses $M$ and $m$ separated by $r$. $G = 6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$. Inverse square law: double distance → quarter force.",
          },
          {
            heading: "Gravitational field strength",
            figure: motionGraph({
              x: [0, 5],
              y: [0, 10],
              xLabel: "$r / R_E$",
              yLabel: "$g / N\\ kg^{-1}$",
              points: [
                [1, 9.81],
                [2, 2.45],
                [3, 1.09],
                [4, 0.61],
                [5, 0.39],
              ],
              marks: [
                { at: [1, 9.81], label: "surface" },
                { at: [4, 0.61], label: "$g = 0.61$" },
              ],
              caption:
                "$g = GM/r^2$: at $r = R_E$, $g \\approx 9.81\\ N\\ kg^{-1}$; each doubling of $r$ quarters $g$.",
            }),
            body: "$g = \\frac{GM}{r^2}$ at distance $r$ from mass $M$. On Earth's surface $g \\approx 9.81\\ N\\ kg^{-1}$. Weight $W = mg$ — same as gravitational force. Field strength decreases with altitude/distance.",
          },
          {
            heading: "Orbital motion",
            figure: satelliteOrbitFigure({
              caption:
                "Gravity supplies the centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$ → $v = \\sqrt{GM/r}$.",
            }),
            body: "Satellite in orbit: gravity provides centripetal force $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$ → orbital speed $v = \\sqrt{\\frac{GM}{r}}$. Higher orbit = slower speed, longer period. Escape velocity $v_e = \\sqrt{\\frac{2GM}{r}}$.",
          },
        ],
        keyFormulas: [
          { name: "Gravitation", statement: "$F = \\frac{GMm}{r^2}$" },
          { name: "g", statement: "$g = \\frac{GM}{r^2}$" },
          { name: "Orbital speed", statement: "$v = \\sqrt{\\frac{GM}{r}}$" },
        ],
        workedExample: {
          problem:
            "Calculate g at Earth's surface ($M = 6 \\times 10^{24}\\ kg$, $r = 6.4 \\times 10^6\\ m$).",
          figure: motionGraph({
            x: [0, 2],
            y: [0, 10],
            xLabel: "$r / 10^7\\ m$",
            yLabel: "$g / N\\ kg^{-1}$",
            points: [
              [0.64, 9.8],
              [1.0, 4.0],
              [1.28, 2.45],
            ],
            marks: [{ at: [0.64, 9.8], label: "surface" }],
            caption:
              "Computed $g \\approx 9.8\\ N\\ kg^{-1}$ at $r = 6.4 \\times 10^6\\ m$ — matches the surface value on the graph.",
          }),
          solution:
            "$g = \\frac{6.67\\times10^{-11} \\times 6\\times10^{24}}{(6.4\\times10^6)^2} = \\frac{4.0\\times10^{14}}{4.1\\times10^{13}} \\approx 9.8\\ N\\ kg^{-1}$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-gr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the value of the gravitational constant G?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.81\\ N\\ kg^{-1}$" },
              { id: "b", text: "$6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$" },
              { id: "c", text: "$6.02 \\times 10^{23}$" },
              { id: "d", text: "$3 \\times 10^8\\ m\\ s^{-1}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "G",
                statement: "$6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$.",
              },
            ],
            steps: [
              {
                reasoning: "G is the universal gravitational constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$",
          },
        },
        {
          id: "cial-p-u1-gr-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two masses of 1000 kg and 2000 kg are 10 m apart. Find gravitational force between them.",
          figure: gravitationPairFigure({
            caption:
              "$F = \\frac{GMm}{r^2} = \\frac{6.67\\times10^{-11} \\times 1000 \\times 2000}{10^2}$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Gravitation", statement: "$F = GMm/r^2$." },
            ],
            steps: [
              {
                reasoning:
                  "$F = \\frac{6.67\\times10^{-11} \\times 1000 \\times 2000}{100}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$F = \\frac{6.67\\times10^{-11} \\times 2\\times10^6}{100} = \\frac{1.33\\times10^{-4}}{100}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 1.33 \\times 10^{-6}\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = 1.33 \\times 10^{-6}\\ N$",
          },
        },
        {
          id: "cial-p-u1-gr-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why does g decrease with altitude?",
          figure: motionGraph({
            x: [1, 5],
            y: [0, 10],
            xLabel: "$r / R_E$",
            yLabel: "$g / N\\ kg^{-1}$",
            points: [
              [1, 9.81],
              [2, 2.45],
              [3, 1.09],
              [4, 0.61],
              [5, 0.39],
            ],
            caption: "$g \\propto 1/r^2$ — larger $r$ gives smaller $g$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Inverse square",
                statement: "$g \\propto 1/r^2$ — increases with distance.",
              },
            ],
            steps: [
              {
                reasoning: "$g = GM/r^2$ — g depends on distance from centre.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher altitude → larger r → smaller g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inverse square relationship.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At Earth's surface g ≈ 9.81; decreases above.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "g ∝ 1/r² — decreases with altitude",
          },
        },
        {
          id: "cial-p-u1-gr-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Gravitation.",
          parts: [
            {
              label: "a",
              prompt: "State Newton's law of gravitation.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define gravitational field strength g.",
              marks: 2,
            },
            { label: "c", prompt: "Why do satellites orbit Earth?", marks: 2 },
            { label: "d", prompt: "What is escape velocity?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitation",
                statement: "$F=GMm/r^2$; $g=GM/r^2$; orbit=centripetal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$F = GMm/r^2$ — inverse square.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$g = F/m = GM/r^2$.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Units N/kg.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Gravity provides centripetal force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Tangential velocity keeps it missing Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Minimum speed to escape gravitational field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$v_e = \\sqrt{2GM/r}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Object must reach infinity with zero residual speed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) GMm/r² (b) g=GM/r² (c) gravity+velocity (d) escape velocity",
          },
        },
        {
          id: "cial-p-u1-gr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression gives the gravitational field strength a distance $r$ from a point mass $M$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$g = GMr^2$" },
              { id: "b", text: "$g = GM/r^2$" },
              { id: "c", text: "$g = GMm/r$" },
              { id: "d", text: "$g = Mr^2/G$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitational field",
                statement: "$g = F/m = GM/r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Field strength is force per unit mass and follows the inverse-square law.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$g = GM/r^2$",
          },
        },
        {
          id: "cial-p-u1-gr-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two masses of $5000\\ kg$ and $20\\,000\\ kg$ are $10\\ m$ apart. Calculate the gravitational force between them. Take $G = 6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$.",
          figure: gravitationPairFigure({
            caption:
              "$F = \\frac{GMm}{r^2}$ with $M = 20\\,000\\ kg$, $m = 5000\\ kg$, $r = 10\\ m$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "gravitational force",
                answer: 0.0000667,
                unit: "N",
                tolerance: 0.000000001,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Gravitation", statement: "$F = GMm/r^2$." },
            ],
            steps: [
              {
                reasoning:
                  "$F = 6.67\\times10^{-11} \\times 5000 \\times 20\\,000/10^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$F = 6.67\\times10^{-11} \\times 10^8/100 = 6.67\\times10^{-5}\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 6.67 \\times 10^{-5}\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = 6.67 \\times 10^{-5}\\ N$",
          },
        },
        {
          id: "cial-p-u1-gr-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "At Earth's surface $g = 9.81\\ N\\ kg^{-1}$ and Earth's radius is $6.4 \\times 10^6\\ m$. Calculate $g$ at a distance of $1.28 \\times 10^7\\ m$ from Earth's centre and compare it with the surface value.",
          figure: motionGraph({
            x: [1, 3],
            y: [0, 10],
            xLabel: "$r / R_E$",
            yLabel: "$g / N\\ kg^{-1}$",
            points: [
              [1, 9.81],
              [2, 2.45],
              [3, 1.09],
            ],
            marks: [{ at: [2, 2.45], label: "$g = 2.45$" }],
            caption:
              "$r = 1.28 \\times 10^7\\ m = 2R_E$, so $g$ falls to one quarter of the surface value.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitational field",
                statement: "$g \\propto 1/r^2$ for the same planet.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The distance is twice Earth's radius, so $r_{new} = 2R_E$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$g_{new}/g_{surface} = (R_E/2R_E)^2 = 1/4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$g_{new} = 9.81/4 = 2.45\\ N\\ kg^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The field strength is one quarter of the surface value because $g$ follows an inverse-square law.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "$g = 2.45\\ N\\ kg^{-1}$, one quarter of the surface value",
          },
        },
        {
          id: "cial-p-u1-gr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the orbital speed of a satellite in a circular orbit of radius $r$ around a mass $M$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$v = \\sqrt{2GMr}$" },
              { id: "b", text: "$v = \\sqrt{GM/r}$" },
              { id: "c", text: "$v = \\sqrt{GMr}$" },
              { id: "d", text: "$v = GM/r^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Orbital motion",
                statement:
                  "Set gravity equal to centripetal force: $GMm/r^2 = mv^2/r$.",
              },
            ],
            steps: [
              {
                reasoning: "Rearranging gives $v = \\sqrt{GM/r}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v = \\sqrt{GM/r}$",
          },
        },
        {
          id: "cial-p-u1-gr-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An astronaut has mass $60\\ kg$. On the Moon, where $g = 1.62\\ N\\ kg^{-1}$, what is the astronaut's weight?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$60\\ N$" },
              { id: "b", text: "$37.2\\ N$" },
              { id: "c", text: "$97.2\\ N$" },
              { id: "d", text: "$588.6\\ N$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Weight", statement: "$W = mg$." },
            ],
            steps: [
              {
                reasoning: "$W = 60 \\times 1.62 = 97.2\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$97.2\\ N$",
          },
        },
        {
          id: "cial-p-u1-gr-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why an artificial satellite does not fall to Earth even though gravity attracts it towards Earth.",
          figure: satelliteOrbitFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital motion",
                statement:
                  "A satellite is in continuous free fall with sufficient tangential velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravity provides the centripetal force needed for circular motion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The satellite also has a large tangential velocity perpendicular to the radius.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Its curved path makes it fall towards Earth but continually miss it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The orbit is therefore a continuous free-fall motion under gravity alone.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Gravity curves the path while tangential velocity keeps the satellite missing Earth",
          },
        },
        {
          id: "cial-p-u1-gr-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The distance between two masses is halved. What happens to the gravitational force between them?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It becomes twice as large" },
              { id: "b", text: "It becomes half as large" },
              { id: "c", text: "It stays the same" },
              { id: "d", text: "It becomes four times larger" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Inverse-square law",
                statement: "$F \\propto 1/r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Halving $r$ multiplies the force by $(1/0.5)^2 = 4$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Four times larger",
          },
        },
        {
          id: "cial-p-u1-gr-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the escape velocity from the surface of Earth. Take $M = 6 \\times 10^{24}\\ kg$, $r = 6.4 \\times 10^6\\ m$ and $G = 6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$.",
          figure: satelliteOrbitFigure({
            caption:
              "$v_e = \\sqrt{2GM/r}$ — the speed needed to reach infinity.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "escape velocity",
                answer: 11184,
                unit: "m s^-1",
                tolerance: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Escape velocity",
                statement: "$v_e = \\sqrt{2GM/r}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v_e = \\sqrt{2 \\times 6.67\\times10^{-11} \\times 6\\times10^{24}/6.4\\times10^6}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_e = \\sqrt{1.25\\times10^8}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_e \\approx 11\\,184\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v_e \\approx 11.2\\ km\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-gr-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the SI units of gravitational field strength $g$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$m\\ s^{-2}$ only" },
              { id: "b", text: "$J\\ kg^{-1}$" },
              { id: "c", text: "$N\\ kg^{-1}$" },
              { id: "d", text: "$kg\\ m\\ s^{-2}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gravitational field strength",
                statement: "$g = F/m$, measured in $N\\ kg^{-1}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$N\\ kg^{-1}$ is equivalent to $m\\ s^{-2}$, but field strength is defined as force per unit mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$N\\ kg^{-1}$",
          },
        },
        {
          id: "cial-p-u1-gr-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "A satellite orbits at a distance of $2R_E$ from Earth's centre, where $R_E$ is Earth's radius and surface $g = 9.81\\ N\\ kg^{-1}$. Calculate the gravitational field strength at the satellite.",
          figure: motionGraph({
            x: [1, 3],
            y: [0, 10],
            xLabel: "$r / R_E$",
            yLabel: "$g / N\\ kg^{-1}$",
            points: [
              [1, 9.81],
              [2, 2.45],
              [3, 1.09],
            ],
            marks: [
              { at: [1, 9.81], label: "surface" },
              { at: [2, 2.45], label: "$g = 2.45$" },
            ],
            caption: "At $r = 2R_E$, $g = 9.81/4 = 2.45\\ N\\ kg^{-1}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "gravitational field strength",
                answer: 2.45,
                unit: "N kg^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitational field",
                statement: "$g \\propto 1/r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Doubling the distance reduces $g$ by a factor of $2^2 = 4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$g = 9.81/4 = 2.4525\\ N\\ kg^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$g \\approx 2.45\\ N\\ kg^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$g = 2.45\\ N\\ kg^{-1}$",
          },
        },
        {
          id: "cial-p-u1-gr-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Gravitation and orbital motion.",
          parts: [
            {
              label: "a",
              prompt: "State Newton's law of gravitation.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Define gravitational field strength.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain why $g$ decreases with distance from a planet.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Derive the expression for orbital speed.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitation",
                statement:
                  "$F=GMm/r^2$; $g=GM/r^2$; gravity supplies centripetal force.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$F = GMm/r^2$, directed along the line joining the centres.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "The force is inversely proportional to the square of separation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$g = F/m = GM/r^2$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "It is the gravitational force per unit mass.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "$g$ depends on $1/r^2$, so increasing orbital radius reduces field strength.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The planet's mass remains unchanged, so only distance changes $g$.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "For circular motion, gravity supplies centripetal force: $GMm/r^2 = mv^2/r$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Cancel $m$ and one factor of $r$: $GM/r = v^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$v = \\sqrt{GM/r}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) F=GMm/r² (b) g=GM/r² (c) inverse-square (d) v=√(GM/r)",
          },
        },
        {
          id: "cial-p-u1-gr-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A satellite orbits Earth in a circular orbit of radius $7.0 \\times 10^6\\ m$. Take $M = 6 \\times 10^{24}\\ kg$ and $G = 6.67 \\times 10^{-11}\\ N\\ m^2\\ kg^{-2}$. Calculate its orbital speed and orbital period.",
          figure: satelliteOrbitFigure({
            caption:
              "$v = \\sqrt{GM/r}$; period $T = 2\\pi r/v$ for $r = 7.0 \\times 10^6\\ m$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "orbital speed",
                answer: 7561,
                unit: "m s^-1",
                tolerance: 10,
              },
              {
                label: "orbital period",
                answer: 5818,
                unit: "s",
                tolerance: 10,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Orbital motion",
                statement: "$v=\\sqrt{GM/r}$ and $T=2\\pi r/v$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v = \\sqrt{6.67\\times10^{-11} \\times 6\\times10^{24}/7.0\\times10^6}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v \\approx 7561\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$T = 2\\pi \\times 7.0\\times10^6/7561 \\approx 5818\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Orbital period $\\approx 5.82 \\times 10^3\\ s$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$v \\approx 7561\\ m\\ s^{-1}$; $T \\approx 5818\\ s$",
          },
        },
        {
          id: "ciealp-u1-gravitation-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows how the gravitational field strength $g$ varies with distance $r$ from the centre of Earth, in units of Earth's radius $R_E$. Use the graph and $g_{surface} = 9.81\\ N\\ kg^{-1}$ to calculate (a) the field strength at $r = 4R_E$ and (b) the weight of a $600\\ kg$ satellite at that distance.",
          figure: motionGraph({
            x: [0, 5],
            y: [0, 10],
            xLabel: "$r / R_E$",
            yLabel: "$g / N\\ kg^{-1}$",
            points: [
              [1, 9.81],
              [2, 2.45],
              [3, 1.09],
              [4, 0.61],
              [5, 0.39],
            ],
            marks: [
              { at: [1, 9.81], label: "surface" },
              { at: [4, 0.61], label: "$g = 0.61$" },
            ],
            caption: "Inverse-square variation: $g = g_{surface}(R_E/r)^2$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "field strength at 4R_E",
                answer: 0.61,
                unit: "N kg^-1",
                tolerance: 0.01,
              },
              { label: "weight", answer: 368, unit: "N", tolerance: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Gravitational field",
                statement: "$g \\propto 1/r^2$ about a spherical mass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$g \\propto 1/r^2$, so $g_{4R_E} = 9.81/4^2 = 9.81/16$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$g = 0.613\\ N\\ kg^{-1}$ (graph reads $\\approx 0.61\\ N\\ kg^{-1}$).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$W = mg = 600 \\times 0.613 = 367.8\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight $\\approx 368\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$g = 0.61\\ N\\ kg^{-1}$; $W = 368\\ N$",
            commonErrors: [
              "Dividing $g$ by 4 instead of $4^2$ (inverse-square, not inverse-linear).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u1-circular-gravity-notes",
      title: "Circular motion and gravitation — revision notes",
      summary:
        "Centripetal force, orbital motion, Newton's law of gravitation.",
      sections: [
        {
          heading: "Circular motion",
          body: "$F = mv^2/r$ toward centre; $v = 2\\pi r/T$. Sources: tension, friction, gravity, normal reaction. Satellite orbit = gravity provides centripetal force.",
        },
        {
          heading: "Gravitation",
          body: "$F = GMm/r^2$; $g = GM/r^2$; orbital speed $v = \\sqrt{GM/r}$. Higher orbit = slower, longer period. Escape velocity $v_e = \\sqrt{2GM/r}$.",
        },
        {
          heading: "Exam checklist",
          body: "Centripetal force is not a new force — identify the real force providing it. For orbits equate gravity to centripetal force.",
        },
      ],
    },
  ],
};

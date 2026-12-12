import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "physsl-u2-lesson-2-3",
  code: "2-3",
  title: "Circular Motion",
  goal: "I CAN describe uniform circular motion in terms of period, angular speed and centripetal acceleration, and determine the centripetal force required for circular paths.",
  standards: ["Paper 1", "Paper 2", "Topic A.4"],
  vocabulary: [
    {
      term: "Uniform circular motion",
      definition:
        "Motion in a circle at constant speed; the velocity direction changes continuously.",
    },
    {
      term: "Period",
      definition: "Time for one complete revolution, $T$, measured in seconds.",
    },
    {
      term: "Frequency",
      definition:
        "Number of revolutions per second, $f = \\frac{1}{T}$, measured in hertz (Hz).",
    },
    {
      term: "Angular speed",
      definition:
        "Rate of change of angle, $\\omega = \\frac{2\\pi}{T}$, measured in rad/s.",
    },
    {
      term: "Centripetal acceleration",
      definition:
        "Acceleration directed towards the centre of the circle, $a = \\frac{v^2}{r} = r\\omega^2$, measured in m/s².",
    },
    {
      term: "Centripetal force",
      definition:
        "The resultant force towards the centre required to keep a body in circular motion, $F = \\frac{mv^2}{r}$, measured in newtons.",
    },
  ],
  concepts: [
    {
      id: "physsl-u2-circular",
      title: "Uniform circular motion",
      skill:
        "Relate period, frequency, angular speed, linear speed and centripetal acceleration for circular motion.",
      lesson: {
        sections: [
          {
            heading: "Speed and period",
            body: "In **uniform circular motion** the speed is constant but the direction of velocity changes continuously, so the object is accelerating. The circumference is $2\\pi r$, so $v = \\frac{2\\pi r}{T} = 2\\pi f r$. The **period** $T$ is the time per revolution and **frequency** $f = \\frac{1}{T}$ is revolutions per second.",
          },
          {
            heading: "Angular speed",
            body: "The **angular speed** $\\omega = \\frac{2\\pi}{T} = 2\\pi f$ (in rad/s) relates to linear speed by $v = r\\omega$. Angular speed is the same for every point on a rigid rotating body; linear speed increases with radius.",
          },
          {
            heading: "Centripetal acceleration",
            body: "The continuous change in direction of velocity requires an acceleration directed towards the centre: $a = \\frac{v^2}{r} = r\\omega^2$. It is called **centripetal** (centre-seeking) and exists even though the speed is constant.",
          },
        ],
        keyFormulas: [
          { name: "Speed", statement: "v = \\frac{2\\pi r}{T} = 2\\pi f r" },
          {
            name: "Angular speed",
            statement: "\\omega = \\frac{2\\pi}{T},\\ v = r\\omega",
          },
          {
            name: "Centripetal acceleration",
            statement: "a = \\frac{v^2}{r} = r\\omega^2",
          },
        ],
        workedExample: {
          problem:
            "A ball on a string of length $1.5$ m completes $10$ revolutions in $20$ s. Find its angular speed, linear speed and centripetal acceleration.",
          solution:
            "$f = \\frac{10}{20} = 0.50$ Hz, so $\\omega = 2\\pi f = \\pi = 3.14$ rad/s. Then $v = r\\omega = 1.5 \\times 3.14 = 4.71$ m/s and $a = \\frac{v^2}{r} = \\frac{22.2}{1.5} = 14.8$ m/s².",
        },
      },
      questions: [
        {
          id: "physsl-u2-circular-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For an object in uniform circular motion, the velocity vector is always:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Directed radially inwards" },
              { id: "c", text: "Constant in both magnitude and direction" },
              { id: "d", text: "Tangent to the circle" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Circular motion",
                statement:
                  "Velocity is tangent to the path; speed constant, direction changing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The velocity is always perpendicular to the radius.",
                working: "v \\perp r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Tangent to the circle",
            commonErrors: [
              "Thinking velocity points towards the centre — that is the acceleration.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-circular-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An object moves in a circle of radius $2.0$ m with a period of $4.0$ s. What is its speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.57$ m/s" },
              { id: "b", text: "$3.14$ m/s" },
              { id: "c", text: "$12.6$ m/s" },
              { id: "d", text: "$0.79$ m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = 2πr/T",
                statement: "v = \\frac{2\\pi r}{T}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute radius and period.",
                working: "v = \\frac{2\\pi \\times 2.0}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\pi = 3.14\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $3.14$ m/s",
            commonErrors: [
              "Using circumference $\\pi r$ instead of $2\\pi r$; dividing by radius.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A car rounds a horizontal bend of radius $50$ m at a steady $20$ m/s. What is its centripetal acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.16$ m/s²" },
              { id: "b", text: "$2.0$ m/s²" },
              { id: "c", text: "$8.0$ m/s²" },
              { id: "d", text: "$20$ m/s²" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $v$ and $r$.",
                working: "a = \\frac{20^2}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "a = 8.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $8.0$ m/s²",
            commonErrors: [
              "Using $a = \\frac{v}{r}$ or $\\frac{r}{v^2}$; forgetting to square the velocity.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An object of mass $0.20$ kg attached to a string of length $1.5$ m moves in a horizontal circle, completing $10$ revolutions in $20$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the angular speed of the object.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the linear speed of the object.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the centripetal acceleration of the object.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the centripetal force required to maintain the motion.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2π/T",
                statement:
                  "\\omega = \\frac{2\\pi}{T};\\ v = r\\omega;\\ a = \\frac{v^2}{r};\\ F = \\frac{mv^2}{r}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Frequency $f = \\frac{10}{20} = 0.50$ Hz; $\\omega = 2\\pi f$.",
                working: "\\omega = 2\\pi \\times 0.50",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\omega = 3.14\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Linear speed $v = r\\omega$.",
                working: "v = 1.5 \\times 3.14",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 4.71\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Centripetal acceleration $a = \\frac{v^2}{r}$.",
                working: "a = \\frac{4.71^2}{1.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "a = 14.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Centripetal force $F = ma$ (or $\\frac{mv^2}{r}$).",
                working: "F = 0.20 \\times 14.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "F = 2.96\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3.14$ rad/s (b) $4.71$ m/s (c) $14.8$ m/s² (d) $2.96$ N",
            commonErrors: [
              "Using diameter for radius; forgetting to convert revolutions to angular speed.",
            ],
            examinerNote: "FT through (b), (c) and (d).",
          },
        },
        {
          id: "physsl-u2-circular-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The period $T$ of an object in circular motion is defined as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the angle turned through in one second" },
              { id: "b", text: "the number of revolutions per second" },
              { id: "c", text: "the distance travelled in one second" },
              { id: "d", text: "the time for one complete revolution" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Period",
                statement: "T = time for one complete revolution, in seconds.",
              },
            ],
            steps: [
              {
                reasoning: "Period is a time, not a rate or a distance.",
                working: "T = \\text{time per revolution}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** the time for one complete revolution",
            commonErrors: ["Confusing period with frequency."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-circular-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An object moves in a circle of radius $3.0$ m with a period of $6.0$ s. What is its speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.57$ m/s" },
              { id: "b", text: "$0.52$ m/s" },
              { id: "c", text: "$6.28$ m/s" },
              { id: "d", text: "$3.14$ m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = 2πr/T",
                statement: "v = \\frac{2\\pi r}{T}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute radius and period into $v = \\frac{2\\pi r}{T}$.",
                working: "v = \\frac{2\\pi \\times 3.0}{6.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\pi = 3.14\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $3.14$ m/s",
            commonErrors: [
              "Using $\\pi r$ instead of $2\\pi r$; dividing by radius.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Angular speed $\\omega$ is measured in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "hertz (Hz)" },
              { id: "b", text: "metres per second (m/s)" },
              { id: "c", text: "radians per second (rad/s)" },
              { id: "d", text: "revolutions per minute (rpm)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Angular speed",
                statement:
                  "\\omega = \\frac{2\\pi}{T} in rad/s; Hz measures frequency, not angular speed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Angular speed is an angle per unit time, so its SI unit is rad/s.",
                working: "\\omega \\rightarrow \\text{rad/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** radians per second (rad/s)",
            commonErrors: [
              "Confusing angular speed (rad/s) with frequency (Hz).",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-circular-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An object rotates with a frequency of $2.0$ Hz. What is its angular speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12.6$ rad/s" },
              { id: "b", text: "$6.28$ rad/s" },
              { id: "c", text: "$3.14$ rad/s" },
              { id: "d", text: "$0.32$ rad/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2πf",
                statement: "\\omega = 2\\pi f",
              },
            ],
            steps: [
              {
                reasoning: "Substitute frequency into $\\omega = 2\\pi f$.",
                working: "\\omega = 2\\pi \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\omega = 12.6\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $12.6$ rad/s",
            commonErrors: [
              "Using $\\omega = f$ without $2\\pi$; using $\\frac{f}{2\\pi}$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A point moves in a circle of radius $4.0$ m with angular speed $3.0$ rad/s. What is its centripetal acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12$ m/s²" },
              { id: "b", text: "$48$ m/s²" },
              { id: "c", text: "$36$ m/s²" },
              { id: "d", text: "$9.0$ m/s²" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "a = rω²", statement: "a = r\\omega^2" },
            ],
            steps: [
              {
                reasoning:
                  "Substitute radius and angular speed into $a = r\\omega^2$.",
                working: "a = 4.0 \\times 3.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "a = 36\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $36$ m/s²",
            commonErrors: [
              "Using $a = \\frac{\\omega^2}{r}$ or forgetting to square $\\omega$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A rotor blade completes $20$ revolutions in $40$ s. Calculate the frequency of rotation.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the frequency in hertz.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Frequency in Hz", answer: 0.5, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frequency",
                statement:
                  "f = \\frac{\\text{number of revolutions}}{\\text{time}} = \\frac{1}{T}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Frequency is revolutions per second.",
                working: "f = \\frac{20}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "f = 0.50\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.50$ Hz",
            commonErrors: ["Inverting the ratio to get the period instead."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-circular-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An object moves in a circle of radius $2.5$ m with a period of $5.0$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the linear speed of the object.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the angular speed of the object.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Speed in m/s",
                answer: 3.14,
                unit: "m/s",
                tolerance: 0.02,
              },
              {
                label: "(b) Angular speed in rad/s",
                answer: 1.26,
                unit: "rad/s",
                tolerance: 0.02,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = 2πr/T",
                statement: "v = \\frac{2\\pi r}{T}.",
              },
              {
                kind: "formula",
                name: "ω = 2π/T",
                statement: "\\omega = \\frac{2\\pi}{T}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Speed $v = \\frac{2\\pi r}{T}$.",
                working: "v = \\frac{2\\pi \\times 2.5}{5.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = \\pi = 3.14\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Angular speed $\\omega = \\frac{2\\pi}{T}$.",
                working: "\\omega = \\frac{2\\pi}{5.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\omega = 1.26\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $3.14$ m/s (b) $1.26$ rad/s",
            commonErrors: ["Including radius in the angular speed formula."],
            examinerNote: "Independent parts.",
          },
        },
        {
          id: "physsl-u2-circular-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An object moves in a circle of radius $3.0$ m at a constant speed of $6.0$ m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration of the object.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the angular speed of the object.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Centripetal acceleration in m/s²",
                answer: 12,
                unit: "m/s^2",
              },
              { label: "(b) Angular speed in rad/s", answer: 2, unit: "rad/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}.",
              },
              {
                kind: "formula",
                name: "ω = v/r",
                statement: "\\omega = \\frac{v}{r}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal acceleration $a = \\frac{v^2}{r}$.",
                working: "a = \\frac{6.0^2}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 12\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Since $v = r\\omega$, $\\omega = \\frac{v}{r}$.",
                working: "\\omega = \\frac{6.0}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\omega = 2.0\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $12$ m/s² (b) $2.0$ rad/s",
            commonErrors: [
              "Using $a = \\frac{v}{r}$; confusing angular and linear speed.",
            ],
            examinerNote: "Independent parts.",
          },
        },
        {
          id: "physsl-u2-circular-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A fairground ride rotates in a horizontal circle of radius $8.0$ m. The ride completes one revolution every $4.0$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the angular speed of the ride.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the linear speed of a rider.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the centripetal acceleration of a rider.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Angular speed in rad/s",
                answer: 1.57,
                unit: "rad/s",
                tolerance: 0.01,
              },
              {
                label: "(b) Speed in m/s",
                answer: 12.6,
                unit: "m/s",
                tolerance: 0.1,
              },
              {
                label: "(c) Centripetal acceleration in m/s²",
                answer: 19.7,
                unit: "m/s^2",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2π/T",
                statement: "\\omega = \\frac{2\\pi}{T}.",
              },
              { kind: "formula", name: "v = rω", statement: "v = r\\omega." },
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Angular speed $\\omega = \\frac{2\\pi}{T}$.",
                working: "\\omega = \\frac{2\\pi}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\omega = 1.57\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Linear speed $v = r\\omega$.",
                working: "v = 8.0 \\times 1.57",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 12.6\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Centripetal acceleration $a = \\frac{v^2}{r}$ (or $r\\omega^2$).",
                working: "a = \\frac{12.57^2}{8.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "a = 19.7\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.57$ rad/s (b) $12.6$ m/s (c) $19.7$ m/s²",
            commonErrors: [
              "Using $2\\pi r$ for angular speed; forgetting to square in the acceleration formula.",
            ],
            examinerNote: "FT through (b) and (c).",
          },
        },
        {
          id: "physsl-u2-circular-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 4,
          stem: "The tip of a ceiling fan blade moves in a circle of radius $0.20$ m. The fan rotates at $5.0$ revolutions per second.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the angular speed of the fan.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the speed of the blade tip.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Angular speed in rad/s",
                answer: 31.4,
                unit: "rad/s",
                tolerance: 0.1,
              },
              {
                label: "(b) Speed of blade tip in m/s",
                answer: 6.28,
                unit: "m/s",
                tolerance: 0.02,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2πf",
                statement: "\\omega = 2\\pi f.",
              },
              { kind: "formula", name: "v = rω", statement: "v = r\\omega." },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Angular speed $\\omega = 2\\pi f$ with $f = 5.0$ Hz.",
                working: "\\omega = 2\\pi \\times 5.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\omega = 31.4\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Speed of blade tip $v = r\\omega$.",
                working: "v = 0.20 \\times 31.4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 6.28\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $31.4$ rad/s (b) $6.28$ m/s",
            commonErrors: [
              "Treating $5.0$ rev/s as an angular speed directly.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-circular-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A child of mass $30$ kg stands on a horizontal platform of a fairground ride. The platform rotates in a horizontal circle of radius $6.0$ m and completes one revolution every $4.0$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the angular speed of the platform.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the speed of the child.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the centripetal acceleration of the child.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the horizontal friction force exerted on the child by the platform.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2π/T",
                statement: "\\omega = \\frac{2\\pi}{T}.",
              },
              { kind: "formula", name: "v = rω", statement: "v = r\\omega." },
              {
                kind: "formula",
                name: "F = ma",
                statement: "F = ma with a = r\\omega^2.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Angular speed $\\omega = \\frac{2\\pi}{T}$.",
                working: "\\omega = \\frac{2\\pi}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\omega = 1.57\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Speed $v = r\\omega$.",
                working: "v = 6.0 \\times 1.57",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 9.42\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Centripetal acceleration $a = r\\omega^2$ (or $\\frac{v^2}{r}$).",
                working: "a = 6.0 \\times 1.57^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "a = 14.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Friction supplies the centripetal force: $F = ma$.",
                working: "F = 30 \\times 14.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "F = 444\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.57$ rad/s (b) $9.42$ m/s (c) $14.8$ m/s² (d) $444$ N",
            commonErrors: [
              "Forgetting mass is needed in (d); using diameter instead of radius.",
            ],
            examinerNote: "FT through (b), (c) and (d).",
          },
        },
        {
          id: "physsl-u2-circular-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A record turntable of radius $0.30$ m rotates at $33.3$ revolutions per minute. A small object of mass $0.010$ kg sits on the turntable at its edge.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the frequency of rotation in hertz.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the angular speed of the turntable.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the speed of the object at the edge.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the centripetal acceleration of the object.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Calculate the centripetal force required to keep the object on the turntable.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frequency",
                statement:
                  "f = \\frac{1}{T}; convert rpm to Hz by dividing by 60.",
              },
              {
                kind: "formula",
                name: "ω = 2πf",
                statement:
                  "\\omega = 2\\pi f;\\ v = r\\omega;\\ a = r\\omega^2;\\ F = ma.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Frequency $f = \\frac{33.3}{60}$ Hz.",
                working: "f = \\frac{33.3}{60}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "f = 0.555\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Angular speed $\\omega = 2\\pi f$.",
                working: "\\omega = 2\\pi \\times 0.555",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\omega = 3.49\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Speed at edge $v = r\\omega$.",
                working: "v = 0.30 \\times 3.49",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 1.05\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Centripetal acceleration $a = r\\omega^2$.",
                working: "a = 0.30 \\times 3.49^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "a = 3.65\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Centripetal force $F = ma$.",
                working: "F = 0.010 \\times 3.65",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "F = 0.0365\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $0.555$ Hz (b) $3.49$ rad/s (c) $1.05$ m/s (d) $3.65$ m/s² (e) $0.0365$ N",
            commonErrors: [
              "Forgetting to convert rpm to Hz in (a); using radius in cm without converting.",
            ],
            examinerNote: "FT through (b)–(e). Accept $33.3$ rpm $= 0.56$ Hz.",
          },
        },
      ],
    },
    {
      id: "physsl-u2-centripetal",
      title: "Centripetal force and applications",
      skill:
        "Identify the force providing centripetal acceleration and solve problems on flat and banked bends.",
      lesson: {
        sections: [
          {
            heading: "The centripetal force",
            body: "Centripetal force is not a new kind of force — it is the **resultant of real forces** directed towards the centre. For a car on a flat bend it is friction; for a satellite it is gravity; for a ball on a string it is tension. Its magnitude is $F = \\frac{mv^2}{r} = mr\\omega^2$.",
          },
          {
            heading: "Flat bends",
            body: "On a horizontal bend, friction supplies the centripetal force. The maximum speed before skidding is set by the maximum static friction $F_{\\text{max}} = \\mu mg$, giving $v_{\\text{max}} = \\sqrt{\\mu g r}$. Larger radius or larger friction allows a higher safe speed.",
          },
          {
            heading: "Banked bends",
            body: "On a banked track the normal reaction has a horizontal component $N\\sin\\theta$ pointing towards the centre, so friction is not needed: $N\\cos\\theta = mg$ and $N\\sin\\theta = \\frac{mv^2}{r}$, giving the ideal speed $v = \\sqrt{gr\\tan\\theta}$.",
          },
        ],
        keyFormulas: [
          { name: "Centripetal force", statement: "F = \\frac{mv^2}{r}" },
          {
            name: "Maximum speed on flat bend",
            statement: "v_{\\text{max}} = \\sqrt{\\mu g r}",
          },
          { name: "Banked bend", statement: "v = \\sqrt{g r \\tan\\theta}" },
        ],
        workedExample: {
          problem:
            "A $1200$ kg car rounds a flat bend of radius $100$ m at $15$ m/s. What friction force is required?",
          solution:
            "Friction supplies the centripetal force: $F = \\frac{mv^2}{r} = \\frac{1200 \\times 15^2}{100} = 2700$ N.",
        },
      },
      questions: [
        {
          id: "physsl-u2-centripetal-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The centripetal force required for circular motion is directed:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Along the tangent to the circle" },
              { id: "b", text: "Towards the centre of the circle" },
              { id: "c", text: "In the direction of motion" },
              { id: "d", text: "Away from the centre" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal force",
                statement:
                  "Centripetal means centre-seeking; it points to the centre.",
              },
            ],
            steps: [
              {
                reasoning: "It is the resultant force towards the centre.",
                working: "F \\rightarrow \\text{centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Towards the centre of the circle",
            commonErrors: [
              "Thinking centripetal force acts outward (that is centrifugal, a fictitious force in the rotating frame).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $0.50$ kg mass on a string of length $2.0$ m moves in a horizontal circle at $4.0$ m/s. What tension in the string is required? Ignore the string's mass.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8.0$ N" },
              { id: "b", text: "$4.0$ N" },
              { id: "c", text: "$2.0$ N" },
              { id: "d", text: "$16$ N" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}",
              },
            ],
            steps: [
              {
                reasoning: "Tension provides the centripetal force.",
                working: "F = \\frac{0.50 \\times 4.0^2}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "F = 4.0\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $4.0$ N",
            commonErrors: [
              "Using $v^2$ instead of $\\frac{v^2}{r}$ or forgetting to square velocity.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A $1200$ kg car travels around a flat circular bend of radius $100$ m at $15$ m/s. What minimum friction force between the tyres and road is needed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$18$ N" },
              { id: "b", text: "$1800$ N" },
              { id: "c", text: "$2700$ N" },
              { id: "d", text: "$11\\,800$ N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction as centripetal force",
                statement: "On a flat bend, friction supplies F = mv²/r.",
              },
            ],
            steps: [
              {
                reasoning: "Set friction equal to required centripetal force.",
                working: "F = \\frac{1200 \\times 15^2}{100}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "F = 2700\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $2700$ N",
            commonErrors: [
              "Using weight $mg$ as the answer; using $F = \\mu mg$ without knowing $\\mu$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A car of mass $800$ kg travels around a flat circular bend of radius $60$ m at a steady $20$ m/s. The maximum friction force available between the tyres and the road is $5000$ N. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration of the car.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the centripetal force required at $20$ m/s.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the maximum speed at which the car can negotiate the bend without skidding.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Comment on whether the car can maintain $20$ m/s around the bend.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}.",
              },
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}.",
              },
              {
                kind: "formula",
                name: "v_max = √(μgr)",
                statement: "At the limit, friction = mv^2/r.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal acceleration $a = \\frac{v^2}{r}$.",
                working: "a = \\frac{20^2}{60}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 6.67\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Centripetal force $F = ma$.",
                working: "F = 800 \\times 6.67",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 5330\\ \\text{N}\\ (5333\\ \\text{N})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Set maximum friction equal to centripetal force: $v = \\sqrt{\\frac{Fr}{m}}$.",
                working: "v = \\sqrt{\\frac{5000 \\times 60}{800}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = \\sqrt{375} = 19.4\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Compare $20$ m/s with $19.4$ m/s: required force $5330$ N exceeds available $5000$ N.",
                working: "5330 > 5000",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Conclude the car skids / cannot maintain the speed.",
                working: "\\text{car will skid}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $6.67$ m/s² (b) $5.33$ kN (c) $19.4$ m/s (d) No — the car will skid",
            commonErrors: [
              "Comparing speeds without checking forces; forgetting friction is the only horizontal force on a flat bend.",
            ],
            examinerNote: "FT from (a) and (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The centripetal force on an object in uniform circular motion is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a separate force that always acts outwards" },
              { id: "b", text: "zero because the speed is constant" },
              {
                id: "c",
                text: "the resultant of real forces directed towards the centre",
              },
              { id: "d", text: "the same as the weight of the object" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal force",
                statement:
                  "Centripetal force is the resultant of real forces (friction, tension, gravity, normal reaction) towards the centre.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It is not a new force; it is provided by existing forces.",
                working: "F_{\\text{cp}} = \\text{resultant towards centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** the resultant of real forces directed towards the centre",
            commonErrors: [
              "Believing centripetal force is a distinct force like gravity.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.0$ kg mass moves in a horizontal circle of radius $4.0$ m at a speed of $5.0$ m/s. What centripetal force is required?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$25$ N" },
              { id: "b", text: "$50$ N" },
              { id: "c", text: "$10$ N" },
              { id: "d", text: "$12.5$ N" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute mass, speed and radius.",
                working: "F = \\frac{2.0 \\times 5.0^2}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "F = 12.5\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $12.5$ N",
            commonErrors: [
              "Using $v$ instead of $v^2$; dividing by mass instead of radius.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "For a car travelling around a flat horizontal bend at constant speed, the centripetal force is provided by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the normal reaction from the road" },
              { id: "b", text: "the weight of the car" },
              { id: "c", text: "the engine thrust" },
              { id: "d", text: "friction between the tyres and the road" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction as centripetal force",
                statement:
                  "On a flat bend, static friction towards the centre supplies F = mv²/r.",
              },
            ],
            steps: [
              {
                reasoning:
                  "On a level road the only horizontal force available is friction.",
                working: "F_{\\text{fric}} = \\frac{mv^2}{r}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** friction between the tyres and the road",
            commonErrors: [
              "Choosing the normal reaction, which acts vertically on a flat road.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q8",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A car rounds a banked bend of radius $80$ m banked at an angle of $20^\\circ$. What is the ideal speed for the bend (no friction needed)? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$16.9$ m/s" },
              { id: "b", text: "$12.0$ m/s" },
              { id: "c", text: "$24.5$ m/s" },
              { id: "d", text: "$19.9$ m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Banked bend",
                statement: "v = \\sqrt{gr\\tan\\theta}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ideal speed on a banked bend $v = \\sqrt{gr\\tan\\theta}$.",
                working: "v = \\sqrt{9.81 \\times 80 \\times \\tan 20^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\sqrt{285.7} = 16.9\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $16.9$ m/s",
            commonErrors: [
              "Using $\\sin\\theta$ instead of $\\tan\\theta$; forgetting to take the square root.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A car travels around a flat bend of radius $25$ m. The coefficient of friction between the tyres and road is $0.40$. What is the maximum safe speed? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.9$ m/s" },
              { id: "b", text: "$19.8$ m/s" },
              { id: "c", text: "$4.95$ m/s" },
              { id: "d", text: "$98$ m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v_max = √(μgr)",
                statement:
                  "At the limit, \\mu mg = \\frac{mv^2}{r}, so v = \\sqrt{\\mu g r}.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set maximum friction equal to centripetal force and solve for $v$.",
                working: "v = \\sqrt{0.40 \\times 9.81 \\times 25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\sqrt{98.1} = 9.9\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $9.9$ m/s",
            commonErrors: [
              "Using $\\mu g$ without multiplying by $r$; forgetting the square root.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $500$ kg car travels around a flat bend of radius $50$ m at $20$ m/s. Calculate the centripetal force required.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal force in newtons.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Centripetal force in N", answer: 4000, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute mass, speed and radius.",
                working: "F = \\frac{500 \\times 20^2}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 4000\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4000$ N",
            commonErrors: [
              "Using $v$ not $v^2$; forgetting to square the speed.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-centripetal-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A car of mass $1000$ kg travels around a flat bend of radius $80$ m at a steady $25$ m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration of the car.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the centripetal force required.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Centripetal acceleration in m/s²",
                answer: 7.81,
                unit: "m/s^2",
                tolerance: 0.01,
              },
              {
                label: "(b) Centripetal force in N",
                answer: 7810,
                unit: "N",
                tolerance: 10,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}.",
              },
              {
                kind: "formula",
                name: "F = ma",
                statement: "F = ma = \\frac{mv^2}{r}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal acceleration $a = \\frac{v^2}{r}$.",
                working: "a = \\frac{25^2}{80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 7.81\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Centripetal force $F = ma$.",
                working: "F = 1000 \\times 7.8125",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 7813\\ \\text{N}\\ (7.81 \\text{ kN})",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $7.81$ m/s² (b) $7813$ N",
            commonErrors: ["Using $a = v/r$; forgetting mass in (b)."],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $1200$ kg car travels around a flat bend of radius $90$ m at $18$ m/s. The maximum available friction force is $5000$ N. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal force required at $18$ m/s.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the minimum coefficient of friction needed.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Required centripetal force in N",
                answer: 4320,
                unit: "N",
              },
              {
                label: "(b) Minimum coefficient of friction",
                answer: 0.367,
                tolerance: 0.005,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}.",
              },
              {
                kind: "formula",
                name: "F = μmg",
                statement:
                  "At the limit, \\mu mg = \\frac{mv^2}{r}, so \\mu = \\frac{v^2}{gr}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Required centripetal force $F = \\frac{mv^2}{r}$.",
                working: "F = \\frac{1200 \\times 18^2}{90}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 4320\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Minimum $\\mu = \\frac{F}{mg} = \\frac{4320}{1200 \\times 9.81}$.",
                working: "\\mu = \\frac{4320}{11772}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\mu = 0.367",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4320$ N (b) $0.367$",
            commonErrors: [
              "Using the maximum friction $5000$ N instead of the required force in (b).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A car of mass $1000$ kg travels around a banked bend of radius $60$ m banked at $15^\\circ$. The car takes the ideal line so that no friction is needed. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate $\\tan\\theta$ for this bend.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the ideal speed of the car.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the normal reaction force on the car.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) tan θ", answer: 0.268, tolerance: 0.001 },
              {
                label: "(b) Ideal speed in m/s",
                answer: 12.6,
                unit: "m/s",
                tolerance: 0.1,
              },
              {
                label: "(c) Normal reaction in N",
                answer: 10200,
                unit: "N",
                tolerance: 100,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Banked bend",
                statement:
                  "N\\sin\\theta = \\frac{mv^2}{r};\\ N\\cos\\theta = mg;\\ v = \\sqrt{gr\\tan\\theta};\\ N = \\frac{mg}{\\cos\\theta}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\tan 15^\\circ = 0.2679$.",
                working: "\\tan 15^\\circ = 0.268",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the value.",
                working: "\\tan\\theta = 0.268",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Ideal speed $v = \\sqrt{gr\\tan\\theta}$.",
                working: "v = \\sqrt{9.81 \\times 60 \\times 0.268}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 12.6\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Vertical balance: $N\\cos\\theta = mg$, so $N = \\frac{mg}{\\cos\\theta}$.",
                working: "N = \\frac{1000 \\times 9.81}{\\cos 15^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "N = 1.02 \\times 10^4\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.268$ (b) $12.6$ m/s (c) $1.02 \\times 10^4$ N",
            commonErrors: [
              "Using weight $mg$ as the normal reaction on a banked bend; forgetting the cosine factor.",
            ],
            examinerNote: "FT from (a) in (b). Accept N = 10156 N.",
          },
        },
        {
          id: "physsl-u2-centripetal-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A small mass of $0.40$ kg on a string of length $1.0$ m moves in a horizontal circle of radius $0.80$ m at a speed of $3.0$ m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal force required.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the tension in the string.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Centripetal force in N", answer: 4.5, unit: "N" },
              {
                label: "(b) Tension in string in N",
                answer: 5.63,
                unit: "N",
                tolerance: 0.02,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = mv²/r",
                statement:
                  "F = \\frac{mv^2}{r} is the horizontal component of tension.",
              },
              {
                kind: "principle",
                name: "Conical pendulum",
                statement:
                  "T\\sin\\theta = \\frac{mv^2}{r} with \\sin\\theta = \\frac{r}{L}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal force $F = \\frac{mv^2}{r}$.",
                working: "F = \\frac{0.40 \\times 3.0^2}{0.80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 4.5\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Tension's horizontal component equals the centripetal force: $T = \\frac{F}{\\sin\\theta} = \\frac{F L}{r}$.",
                working: "T = \\frac{4.5 \\times 1.0}{0.80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "T = 5.63\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4.5$ N (b) $5.63$ N",
            commonErrors: [
              "Equating tension directly to the centripetal force, ignoring the vertical component supporting the weight.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-centripetal-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $1200$ kg car travels around a flat circular bend of radius $50$ m at $20$ m/s. The coefficient of friction between the tyres and the road is $0.60$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration of the car.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the centripetal force required at $20$ m/s.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the maximum speed at which the car can round the bend without skidding.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State whether the car can maintain $20$ m/s around the bend, with a reason.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a = v²/r",
                statement: "a = \\frac{v^2}{r}.",
              },
              {
                kind: "formula",
                name: "F = mv²/r",
                statement: "F = \\frac{mv^2}{r}.",
              },
              {
                kind: "formula",
                name: "v_max = √(μgr)",
                statement: "v_{\\text{max}} = \\sqrt{\\mu g r}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal acceleration $a = \\frac{v^2}{r}$.",
                working: "a = \\frac{20^2}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 8.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Centripetal force $F = ma$.",
                working: "F = 1200 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 9600\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Maximum speed $v = \\sqrt{\\mu g r}$.",
                working: "v = \\sqrt{0.60 \\times 9.81 \\times 50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 17.2\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Compare $20$ m/s with $17.2$ m/s: required friction exceeds $\\mu mg = 0.60 \\times 1200 \\times 9.81 = 7063$ N < $9600$ N.",
                working: "9600 > 7063",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Conclude the car skids.",
                working: "\\text{car will skid}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $8.0$ m/s² (b) $9600$ N (c) $17.2$ m/s (d) No — the car will skid",
            commonErrors: [
              "Comparing $20$ m/s with $17.2$ m/s without calculating forces; using the wrong friction limit.",
            ],
            examinerNote: "FT from (b) and (c).",
          },
        },
        {
          id: "physsl-u2-centripetal-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The drum of a washing machine has radius $0.25$ m and spins at $20$ revolutions per second during the spin cycle. A $0.50$ kg item of clothing is pressed against the drum wall.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the angular speed of the drum.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the speed of the clothing against the drum wall.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the centripetal acceleration of the clothing.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the centripetal force on the clothing.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Calculate the period of rotation of the drum.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ω = 2πf",
                statement:
                  "\\omega = 2\\pi f;\\ v = r\\omega;\\ a = r\\omega^2;\\ F = ma.",
              },
              {
                kind: "definition",
                name: "Period",
                statement: "T = \\frac{1}{f}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Angular speed $\\omega = 2\\pi f$ with $f = 20$ Hz.",
                working: "\\omega = 2\\pi \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\omega = 126\\ \\text{rad/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Speed $v = r\\omega$.",
                working: "v = 0.25 \\times 126",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 31.4\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Centripetal acceleration $a = r\\omega^2$.",
                working: "a = 0.25 \\times 126^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "a = 3950\\ \\text{m/s}^2\\ (3.95 \\times 10^3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Centripetal force $F = ma$.",
                working: "F = 0.50 \\times 3950",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "F = 1975\\ \\text{N}\\ (1.97 \\text{ kN})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Period $T = \\frac{1}{f}$.",
                working: "T = \\frac{1}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "T = 0.050\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $126$ rad/s (b) $31.4$ m/s (c) $3.95 \\times 10^3$ m/s² (d) $1.97$ kN (e) $0.050$ s",
            commonErrors: [
              "Forgetting to convert frequency to angular speed; using rpm instead of Hz.",
            ],
            examinerNote: "FT through (b)–(e).",
          },
        },
      ],
    },
  ],
};

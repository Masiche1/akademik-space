import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  forceDiagram,
  graphFigure,
  vectorFigure,
} from "../figures.ts";

export const lessonp12: Lesson = {
  id: "ciep-u1-lesson-1-2",
  code: "1-2",
  title: "Scalars, Vectors and Free Fall",
  goal: "I CAN distinguish scalars from vectors and describe free fall and gravity.",
  standards: ["0655 1.2"],
  vocabulary: [
    {
      term: "Scalar",
      definition: "Quantity with magnitude only (speed, distance, mass, time).",
    },
    {
      term: "Vector",
      definition:
        "Quantity with magnitude and direction (velocity, acceleration, force, displacement).",
    },
    {
      term: "Displacement",
      definition: "Distance in a given direction — vector.",
    },
    {
      term: "Free fall",
      definition: "Motion under gravity only, ignoring air resistance.",
    },
    {
      term: "Acceleration of free fall (g)",
      definition:
        "9.8 m/s² downward — all objects fall at same rate in vacuum.",
    },
    {
      term: "Weight",
      definition: "Force of gravity on mass: W = mg (newtons).",
    },
    {
      term: "Terminal velocity",
      definition: "Constant velocity when drag equals weight.",
    },
    {
      term: "Resultant force",
      definition: "Single force equivalent to all forces acting.",
    },
  ],
  concepts: [
    {
      id: "ciep-u1-scalars-vectors",
      title: "Scalars and vectors",
      skill:
        "Distinguish scalars from vectors and resolve simple vector quantities.",
      lesson: {
        sections: [
          {
            heading: "Comparison",
            figure: acctTable(
              ["Scalar (magnitude only)", "Vector (magnitude + direction)"],
              [
                ["distance", "displacement"],
                ["speed", "velocity"],
                ["mass", "weight"],
                ["time", "acceleration"],
                ["energy", "momentum / force"],
              ],
              { caption: "Scalars have no direction; vectors do." },
            ),
            body: "| Scalar | Vector |\n|---|---|\n| Speed | Velocity |\n| Distance | Displacement |\n| Mass | Weight |\n| Time | Acceleration |\n| Energy | Force |\n\nScalars: magnitude only. Vectors: magnitude + direction.",
          },
          {
            heading: "Vector examples",
            figure: vectorFigure({
              vectors: [
                { label: "displacement 50 m north", deg: 90, len: 3 },
                { label: "velocity 15 m/s", deg: 0, len: 2.4 },
                { label: "acceleration 2 m/s²", deg: 60, len: 1.6 },
              ],
              resultant: { label: "resultant", deg: 30, len: 3.6 },
              caption:
                "Vectors add tip-to-tail; the resultant is the single equivalent vector.",
            }),
            body: "Velocity 20 m/s **east**; force 50 N **downward**; displacement 100 m **north**. Direction essential — 20 m/s east ≠ 20 m/s west.",
          },
          {
            heading: "Weight vs mass",
            figure: forceDiagram({
              body: { w: 2, h: 1.6, label: "mass $m$" },
              forces: [{ label: "$W = mg$", deg: -90, len: 2.6 }],
              caption:
                "Weight is the **force** on a mass due to gravity: $W = mg$, measured in newtons.",
            }),
            body: "Mass = amount of matter (kg, scalar). Weight = force of gravity = mg (N, vector). Weight changes with g; mass doesn't.",
          },
        ],
        keyFormulas: [
          { name: "Weight", statement: "$W = mg$" },
          { name: "g", statement: "$g = 9.8\\ \\text{m/s}^2$" },
        ],
        workedExample: {
          problem: "Calculate the weight of a 5 kg mass. (g=9.8)",
          figure: forceDiagram({
            body: { w: 2, h: 1.6, label: "$m = 5$ kg" },
            forces: [{ label: "$W = mg$", deg: -90, len: 2.6 }],
            caption:
              "Weight acts vertically downwards through the centre of mass.",
          }),
          solution: "W = mg = 5 × 9.8 = 49 N.",
        },
      },
      questions: [
        {
          id: "ciep-u1-scalars-vectors-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a vector quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Velocity" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Speed" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector",
                statement: "Magnitude + direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{velocity}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Velocity",
            commonErrors: ["Speed is scalar — velocity is vector."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between mass and weight.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mass vs weight",
                statement: "Mass scalar kg; weight vector N = mg.",
              },
            ],
            steps: [
              {
                reasoning: "Mass: amount of matter, kg.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight: force of gravity, N, = mg.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mass is the amount of matter in kg (scalar, constant); weight is the force of gravity on that mass in newtons (vector, W=mg, varies with g).",
            commonErrors: ["Saying 'weight is measured in kg'."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the weight of a 60 kg person on Earth. (g=9.8)",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 60 × 9.8.",
                working: "W = 60 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 588 N.", marks: 1, markCode: "A" },
              { reasoning: "Unit N.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "588 N",
            commonErrors: ["Using kg instead of N."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the difference between scalars and vectors with examples.",
          parts: [
            { label: "a", prompt: "Define scalar and vector.", marks: 3 },
            { label: "b", prompt: "Give two examples of each.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why direction matters for vectors.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar/vector",
                statement: "Scalar: magnitude; vector: magnitude+direction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Scalar definition.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Vector definition.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Scalars: speed/mass/time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Vectors: velocity/force/acceleration.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Two each.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Direction essential.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "20 m/s east ≠ west.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) scalar mag only/vector mag+dir (b) speed/mass vs velocity/force (c) direction matters",
            commonErrors: ["In (b) mixing scalar/vector examples."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a vector quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Energy" },
              { id: "c", text: "Force" },
              { id: "d", text: "Mass" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector",
                statement: "Magnitude + direction — force is a vector.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{force}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Force",
            commonErrors: ["Energy and mass are scalars."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of an 8 kg mass on Earth. (g = 9.8 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "Weight", answer: 78.4, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Weight", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 8 × 9.8.",
                working: "W = 8 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 78.4 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "78.4 N",
            commonErrors: ["Answering in kg instead of N."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "An astronaut travels to the Moon. What happens to her mass and weight?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both stay the same" },
              { id: "b", text: "Mass stays the same; weight decreases" },
              { id: "c", text: "Mass decreases; weight stays the same" },
              { id: "d", text: "Both decrease" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mass vs weight",
                statement: "Mass constant; W = mg changes with g.",
              },
            ],
            steps: [
              {
                reasoning: "g smaller on Moon → W smaller.",
                working: "W = mg,\\ g_{moon} < g_{earth}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Mass stays the same; weight decreases",
            commonErrors: ["Thinking mass changes with gravity."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the weight of a 12 kg mass on Earth (g = 9.8 N/kg). (b) Find the mass of an object weighing 490 N on Earth.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight", answer: 117.6, unit: "N" },
              { label: "(b) Mass", answer: 50, unit: "kg" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mg",
                statement: "W = mg and m = W/g.",
              },
            ],
            steps: [
              {
                reasoning: "W = 12 × 9.8.",
                working: "W = 12 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 117.6 N.", marks: 1, markCode: "A" },
              {
                reasoning: "m = 490/9.8.",
                working: "m = \\frac{490}{9.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 50 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 117.6 N (b) 50 kg",
            commonErrors: ["In (b) multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give two examples of scalar quantities and two examples of vector quantities, and state how you know each is scalar or vector.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar/vector",
                statement:
                  "Scalars: magnitude only; vectors: magnitude + direction.",
              },
            ],
            steps: [
              {
                reasoning: "Two scalars e.g. mass, time, speed, distance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Two vectors e.g. velocity, force, acceleration, displacement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Justification via direction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Scalars have magnitude only (e.g. mass, speed, time); vectors have magnitude and direction (e.g. velocity, force, displacement).",
            commonErrors: ["Listing 'weight' as a scalar — it is a vector."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A car travels at 20 m/s east, then at 20 m/s west. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The velocities are different" },
              { id: "b", text: "Both speed and velocity are identical" },
              { id: "c", text: "The velocities are the same" },
              { id: "d", text: "The speeds are different" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Velocity",
                statement: "Direction matters — east ≠ west.",
              },
            ],
            steps: [
              {
                reasoning: "Same magnitude, opposite direction.",
                working: "20\\ \\text{east} \\neq 20\\ \\text{west}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The velocities are different",
            commonErrors: [
              "Speeds are the same (both 20 m/s) but velocities differ.",
            ],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the weight of a 60 kg person on Earth (g = 9.8 N/kg). (b) Calculate the weight of the same person on the Moon where g = 1.6 N/kg.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight on Earth", answer: 588, unit: "N" },
              { label: "(b) Weight on Moon", answer: 96, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mg",
                statement: "Weight depends on g.",
              },
            ],
            steps: [
              {
                reasoning: "W = 60 × 9.8.",
                working: "W = 60 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 588 N.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 60 × 1.6.",
                working: "W = 60 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 96 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 588 N (b) 96 N",
            commonErrors: ["Changing the mass value for the Moon."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these is a vector quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Distance" },
              { id: "b", text: "Displacement" },
              { id: "c", text: "Speed" },
              { id: "d", text: "Mass" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vector",
                statement: "Displacement is a vector.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{displacement}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Displacement",
            commonErrors: ["Distance is the scalar version."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why weight is described as a vector quantity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Weight",
                statement: "Force of gravity — vector, measured in N.",
              },
            ],
            steps: [
              {
                reasoning: "Weight = force of gravity on a mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It acts in a direction — towards the centre of the Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Has magnitude and direction → vector; unit N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Weight is the gravitational force on a mass; it has a magnitude (in newtons) and a direction (downwards/towards the Earth's centre), so it is a vector quantity.",
            commonErrors: ["Saying weight is measured in kg."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of weight?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pascal" },
              { id: "b", text: "Kilogram" },
              { id: "c", text: "Joule" },
              { id: "d", text: "Newton" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Weight unit",
                statement: "Newton (N).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "W = mg \\Rightarrow \\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Newton",
            commonErrors: ["Kilogram is the unit of mass."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "An object has a mass of 4.0 kg on Earth (g = 9.8 N/kg).",
          parts: [
            {
              label: "a",
              prompt: "Define scalar and vector quantities.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the object's weight on Earth.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain what happens to the weight if g changes, and give an example.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar/vector/weight",
                statement:
                  "Scalar: magnitude; vector: magnitude+direction; W=mg.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Scalar = magnitude only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Vector = magnitude + direction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Examples each.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "W = 4 × 9.8.",
                working: "W = 4 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 39.2 N.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit N.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "W = mg → weight proportional to g.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Mass unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Example: Moon (g ≈ 1.6) → weight less.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) scalar/vector definitions (b) 39.2 N (c) W=mg so weight ∝ g; e.g. Moon",
            commonErrors: ["In (c) saying mass changes with g."],
          },
        },
        {
          id: "ciep-u1-scalars-vectors-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 70 kg astronaut has a weight of 686 N on Earth. Calculate her weight on the Moon where g = 1.6 N/kg, and explain why her mass is unchanged.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mg",
                statement: "Weight = mass × g; mass is constant.",
              },
            ],
            steps: [
              {
                reasoning: "Mass = amount of matter — same everywhere.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "W = 70 × 1.6.",
                working: "W = 70 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 112 N.", marks: 1, markCode: "A" },
              {
                reasoning: "Weight less because g smaller; mass unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "112 N — weight is less because g is smaller, but mass (70 kg) is unchanged because mass is the amount of matter.",
            commonErrors: [
              "Using 686 N as mass or dividing instead of multiplying.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u1-free-fall",
      title: "Free fall and gravity",
      skill: "Describe free fall, weight and acceleration due to gravity.",
      lesson: {
        sections: [
          {
            heading: "Free fall",
            figure: graphFigure({
              x: [0, 4],
              y: [0, 45],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 39.2],
                  ],
                  color: "#2563eb",
                },
              ],
              points: [{ at: [4, 39.2], label: "$v = gt$" }],
              caption:
                "In free fall velocity grows steadily — gradient = $g \\approx 9.8\\ \\text{m/s}^2$.",
            }),
            body: "Objects fall under gravity alone (ignoring air). All objects accelerate at **g = 9.8 m/s²** downward regardless of mass — in vacuum, feather and hammer fall together (Apollo 15 demo).",
          },
          {
            heading: "Weight and gravity",
            figure: forceDiagram({
              body: { w: 2, h: 1.6, label: "object" },
              forces: [{ label: "$W = mg$", deg: -90, len: 2.6 }],
              caption:
                "Earth's gravity pulls every mass towards its centre with acceleration $g$.",
            }),
            body: "Weight W = mg — force pulling object toward Earth. On Moon g ≈ 1.6 m/s² → weight less, mass same.",
          },
          {
            heading: "Air resistance",
            figure: forceDiagram({
              body: { w: 2, h: 1.6, label: "falling object" },
              forces: [
                { label: "$W = mg$ (down)", deg: -90, len: 3 },
                { label: "drag $F_d$ (up)", deg: 90, len: 1.8 },
              ],
              caption:
                "Drag grows with speed; at terminal velocity drag = weight and acceleration stops.",
            }),
            body: "In air, lighter objects with large surface area experience more drag → terminal velocity reached sooner. Parachutes increase drag to slow descent.",
          },
        ],
        keyFormulas: [
          { name: "Weight", statement: "$W = mg$" },
          { name: "g", statement: "$g = 9.8\\ \\text{m/s}^2$" },
        ],
        workedExample: {
          problem: "Why do all objects fall at the same rate in a vacuum?",
          figure: graphFigure({
            x: [0, 2],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 19.6],
                ],
                color: "#2563eb",
                label: "heavy",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 19.6],
                ],
                color: "#dc2626",
                label: "light",
              },
            ],
            caption:
              "In a vacuum every object has the same $v$–$t$ line — same acceleration $g$.",
          }),
          solution:
            "Weight and inertia both proportional to mass — gravitational acceleration g is independent of mass.",
        },
      },
      questions: [
        {
          id: "ciep-u1-free-fall-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the acceleration of free fall on Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 m/s² exactly" },
              { id: "b", text: "1.6 m/s²" },
              { id: "c", text: "98 m/s²" },
              { id: "d", text: "9.8 m/s²" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "g", statement: "9.8 m/s²." },
            ],
            steps: [
              { reasoning: "Recall.", working: "9.8", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(d)** 9.8 m/s²",
            commonErrors: ["10 is approximation, 9.8 is standard."],
          },
        },
        {
          id: "ciep-u1-free-fall-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a heavy object not fall faster than a light one in a vacuum?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "g independent of mass.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity ∝ mass; inertia ∝ mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They cancel → same acceleration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gravitational force and inertia are both proportional to mass, so they cancel — all objects accelerate at g = 9.8 m/s² regardless of mass in a vacuum.",
            commonErrors: ["Saying 'no gravity on light objects'."],
          },
        },
        {
          id: "ciep-u1-free-fall-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a parachutist reaches terminal velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Terminal velocity",
                statement: "Drag = weight → constant speed.",
              },
            ],
            steps: [
              {
                reasoning: "Falls → speed increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Air resistance increases with speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "When drag = weight → no acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Constant velocity reached.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "As the parachutist speeds up, air resistance increases until it equals weight — resultant force becomes zero, acceleration stops, and terminal velocity is reached.",
            commonErrors: ["Saying 'gravity stops' — forces balance."],
          },
        },
        {
          id: "ciep-u1-free-fall-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe free fall and factors affecting falling objects.",
          parts: [
            { label: "a", prompt: "Define free fall.", marks: 2 },
            { label: "b", prompt: "State g value and meaning.", marks: 3 },
            { label: "c", prompt: "Explain terminal velocity.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "g=9.8; terminal when drag=weight.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Motion under gravity only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No air resistance.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "g=9.8 m/s².", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "All objects same rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Independent of mass.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Speed↑→drag↑.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Drag=weight→no accel.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Constant velocity.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) gravity only (b) g=9.8 all same (c) drag=weight→terminal",
            commonErrors: ["In (c) saying 'falls forever accelerating'."],
          },
        },
        {
          id: "ciep-u1-free-fall-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Free fall is defined as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "motion with constant speed" },
              { id: "b", text: "any downward motion" },
              {
                id: "c",
                text: "motion under gravity alone, ignoring air resistance",
              },
              { id: "d", text: "falling at terminal velocity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Free fall",
                statement: "Gravity only, no air resistance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gravity only}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** motion under gravity alone, ignoring air resistance",
            commonErrors: ["Including air resistance — that's not free fall."],
          },
        },
        {
          id: "ciep-u1-free-fall-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 10 kg mass weighs 98 N on Earth. Calculate its weight on the Moon where g = 1.6 N/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "Weight on Moon", answer: 16, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mg",
                statement: "W = mg; g smaller on Moon.",
              },
            ],
            steps: [
              {
                reasoning: "W = 10 × 1.6.",
                working: "W = 10 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 16 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "16 N",
            commonErrors: [
              "Using 98 N directly — must recalculate with Moon's g.",
            ],
          },
        },
        {
          id: "ciep-u1-free-fall-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a vacuum, a feather and a hammer dropped together will…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "land at the same time" },
              { id: "b", text: "the hammer lands first" },
              { id: "c", text: "both float" },
              { id: "d", text: "the feather lands first" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "g independent of mass.",
              },
            ],
            steps: [
              {
                reasoning: "No air resistance → same acceleration.",
                working: "a = g = 9.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** land at the same time",
            commonErrors: [
              "Thinking heavier falls faster — only true with air resistance.",
            ],
          },
        },
        {
          id: "ciep-u1-free-fall-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the weight of a 5 kg mass on Earth (g = 9.8 N/kg). (b) Calculate the weight of the same mass on the Moon (g = 1.6 N/kg).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight on Earth", answer: 49, unit: "N" },
              { label: "(b) Weight on Moon", answer: 8, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 5 × 9.8.",
                working: "W = 5 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 49 N.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 5 × 1.6.",
                working: "W = 5 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 8 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 49 N (b) 8 N",
            commonErrors: ["Using different masses for Earth and Moon."],
          },
        },
        {
          id: "ciep-u1-free-fall-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the conditions needed for an object to reach terminal velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Terminal velocity",
                statement: "Air resistance = weight → zero resultant force.",
              },
            ],
            steps: [
              {
                reasoning: "Object must fall through a fluid (air).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Drag increases as speed increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Terminal velocity reached when drag equals weight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The object must fall through air; as its speed increases, air resistance grows until it equals the weight — the resultant force becomes zero and the speed stays constant.",
            commonErrors: ["Saying gravity switches off."],
          },
        },
        {
          id: "ciep-u1-free-fall-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A parachute is opened during a fall. What is the immediate effect?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air resistance increases and speed decreases" },
              { id: "b", text: "Speed increases" },
              { id: "c", text: "Gravity stops acting" },
              { id: "d", text: "Weight decreases" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Drag",
                statement: "Larger surface → more air resistance.",
              },
            ],
            steps: [
              {
                reasoning: "Parachute increases drag.",
                working: "F_{drag} \\uparrow \\Rightarrow v \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Air resistance increases and speed decreases",
            commonErrors: [
              "Thinking weight changes — only the forces balance changes.",
            ],
          },
        },
        {
          id: "ciep-u1-free-fall-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the weight of a 15 kg mass on Earth (g = 9.8 N/kg). (b) Calculate its weight on the Moon (g = 1.6 N/kg).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Weight on Earth", answer: 147, unit: "N" },
              { label: "(b) Weight on Moon", answer: 24, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 15 × 9.8.",
                working: "W = 15 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 147 N.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 15 × 1.6.",
                working: "W = 15 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 24 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 147 N (b) 24 N",
            commonErrors: ["Arithmetic slips — check multiplication."],
          },
        },
        {
          id: "ciep-u1-free-fall-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An object falls through air and eventually reaches a constant speed. This happens because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "air resistance equals its weight" },
              { id: "b", text: "gravity stops acting on it" },
              { id: "c", text: "its mass decreases" },
              { id: "d", text: "it runs out of energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Terminal velocity",
                statement: "Drag = weight → no acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F_{drag} = W \\Rightarrow a = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** air resistance equals its weight",
            commonErrors: ["The forces balance — gravity still acts."],
          },
        },
        {
          id: "ciep-u1-free-fall-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why all objects fall with the same acceleration in a vacuum, whatever their mass.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "Gravitational force and inertia both ∝ mass.",
              },
            ],
            steps: [
              {
                reasoning: "Weight = mg — force of gravity ∝ mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Inertia (resistance to acceleration) also ∝ mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "a = F/m = mg/m = g — mass cancels.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The gravitational force on an object is proportional to its mass, and its inertia is also proportional to mass — in a = F/m the mass cancels, leaving g = 9.8 m/s² for all objects.",
            commonErrors: ["Saying 'there is no gravity in a vacuum'."],
          },
        },
        {
          id: "ciep-u1-free-fall-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the value of g (acceleration of free fall) on Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.98 m/s²" },
              { id: "b", text: "98 m/s²" },
              { id: "c", text: "1.6 m/s²" },
              { id: "d", text: "9.8 m/s²" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "g", statement: "9.8 m/s² on Earth." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "g = 9.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 9.8 m/s²",
            commonErrors: ["1.6 m/s² is the Moon's value."],
          },
        },
        {
          id: "ciep-u1-free-fall-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A ball is dropped from rest and falls through air towards the ground.",
          parts: [
            {
              label: "a",
              prompt: "Define free fall and state the value of g.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain why a feather falls more slowly than a stone in air.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain what happens to the falling ball's velocity as it approaches the ground.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement:
                  "g=9.8; air resistance affects light/large-area objects.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Motion under gravity only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "g = 9.8 m/s².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Same for all masses in vacuum.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Feather: large surface area, low mass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Air resistance significant → reaches terminal velocity quickly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Stone: less drag relative to weight.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Velocity increases as it falls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Drag increases with speed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "May approach terminal velocity if fall long enough.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gravity only, g=9.8 (b) feather has more drag → terminal velocity sooner (c) speed increases; drag grows; may reach terminal velocity",
            commonErrors: ["In (b) saying gravity is weaker on the feather."],
          },
        },
        {
          id: "ciep-u1-free-fall-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A stone and a feather are dropped together in air, then again in a vacuum tube. Explain the difference in their motion in each case.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Air resistance",
                statement: "In air, drag matters; in vacuum, only gravity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In air: feather experiences large drag relative to weight.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Feather reaches terminal velocity quickly; stone keeps accelerating longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "In vacuum: no drag, both accelerate at g.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "They land together.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "In air the feather's large surface area causes air resistance that quickly balances its small weight (low terminal velocity), while the stone falls faster. In a vacuum there is no air resistance, so both accelerate at g = 9.8 m/s² and land together.",
            commonErrors: [
              "Claiming the feather has less gravity — same g, different drag.",
            ],
          },
        },
        {
          id: "ciep-u1-free-fall-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The velocity–time graph shows a ball dropped from rest falling through air. Use the graph to answer: (a) State the acceleration during the first stage of the fall. (b) Explain why the acceleration decreases as the ball speeds up. (c) Describe the motion once the graph becomes horizontal.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 60],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [3, 29.4],
                  [6, 45],
                  [9, 52],
                  [12, 54],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [6, 45], label: "drag growing" },
              { at: [12, 54], label: "terminal velocity" },
            ],
            caption:
              "v–t graph for a falling object in air: steep at first, flattening at terminal velocity.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall and drag",
                statement:
                  "a = g initially; drag grows with speed until drag = weight → terminal velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initial gradient ≈ 9.8 m/s² — near free-fall acceleration g.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "As v increases, air resistance/drag increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Net force = weight − drag decreases → acceleration decreases → curve flattens.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Horizontal section = constant velocity = terminal velocity (zero acceleration).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ≈ 9.8 m/s² (b) drag grows with speed, reducing net force and hence acceleration (c) constant velocity — terminal velocity, drag = weight",
            commonErrors: [
              "Saying the ball stops accelerating because gravity weakens — gravity stays ~constant; drag increases.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u1-scalars-vectors-notes",
      title: "Scalars, vectors and free fall — revision notes",
      summary: "Scalar vs vector, W=mg, free fall g=9.8, terminal velocity.",
      sections: [
        {
          heading: "Key facts",
          body: "Scalars: magnitude only. Vectors: magnitude+direction. W=mg. Free fall g=9.8 m/s² all masses. Terminal velocity when drag=weight.",
        },
        {
          heading: "Exam technique",
          body: "- Speed scalar, velocity vector.\n- Weight in N not kg.\n- Vacuum: all fall same rate.",
        },
      ],
    },
  ],
};

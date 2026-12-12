import type { Lesson } from "../../../types.ts";
import {
  forceDiagram,
  graphFigure,
  labeledFigure,
  vectorFigure,
} from "../figures.ts";

export const lessonp12: Lesson = {
  id: "olphys-u1-lesson-1-2",
  code: "1-2",
  title: "Scalars, Vectors and Free Fall",
  goal: "I CAN distinguish scalars from vectors and describe free fall and gravity.",
  standards: ["5054 1.2"],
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
      id: "olphys-u1-scalars-vectors",
      title: "Scalars and vectors",
      skill:
        "Distinguish scalars from vectors and resolve simple vector quantities.",
      lesson: {
        sections: [
          {
            heading: "Comparison",
            figure: labeledFigure({
              width: 460,
              height: 190,
              shapes: [
                {
                  t: "rect",
                  x: 20,
                  y: 50,
                  w: 190,
                  h: 85,
                  rx: 10,
                  fill: "#dbeafe",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 250,
                  y: 50,
                  w: 190,
                  h: 85,
                  rx: 10,
                  fill: "#dcfce7",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
              ],
              labels: [
                {
                  text: "Scalar — magnitude only",
                  at: [115, 150],
                  anchor: "middle",
                },
                {
                  text: "Vector — magnitude + direction",
                  at: [345, 150],
                  anchor: "middle",
                },
              ],
              caption: "Compare scalar and vector quantities.",
            }),
            body: "| Scalar | Vector |\n|---|---|\n| Speed | Velocity |\n| Distance | Displacement |\n| Mass | Weight |\n| Time | Acceleration |\n| Energy | Force |\n\nScalars: magnitude only. Vectors: magnitude + direction.",
          },
          {
            heading: "Vector examples",
            figure: vectorFigure({
              vectors: [
                { label: "20 m/s east", deg: 0, len: 2.6 },
                { label: "50 N downward", deg: 270, len: 2.2 },
                { label: "100 m north", deg: 90, len: 2.8 },
              ],
              view: { x: [-1, 5], y: [-3, 4] },
              caption: "Direction is essential for vectors.",
            }),
            body: "Velocity 20 m/s **east**; force 50 N **downward**; displacement 100 m **north**. Direction essential — 20 m/s east ≠ 20 m/s west.",
          },
          {
            heading: "Weight vs mass",
            figure: forceDiagram({
              body: { label: "mass m" },
              forces: [{ label: "W=mg", deg: 270, len: 2.4 }],
              caption: "Weight is the gravitational force on a mass.",
            }),
            body: "Mass = amount of matter (kg, scalar). Weight = force of gravity = mg (N, vector). Weight changes with g; mass doesn't.",
          },
        ],
        keyFormulas: [
          { name: "Weight", statement: "$W = mg$" },
          { name: "g", statement: "$g = 9.8\\ \\text{m/s}^2$" },
        ],
        workedExample: {
          figure: forceDiagram({
            body: { label: "5 kg" },
            forces: [{ label: "W=mg", deg: 270, len: 2.4 }],
            caption: "W = mg = 5 × 9.8 = 49 N.",
          }),
          problem: "Calculate the weight of a 5 kg mass. (g=9.8)",
          solution: "W = mg = 5 × 9.8 = 49 N.",
        },
      },
      questions: [
        {
          id: "olphys-u1-scalars-vectors-q1",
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
          id: "olphys-u1-scalars-vectors-q2",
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
          id: "olphys-u1-scalars-vectors-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the weight of a 60 kg person on Earth. (g=9.8)",
          figure: forceDiagram({
            body: { label: "60 kg" },
            forces: [{ label: "W=mg", deg: 270, len: 2.8 }],
            caption: "W = 60 × 9.8 = 588 N on Earth.",
          }),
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
          id: "olphys-u1-scalars-vectors-q4",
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
          id: "olphys-u1-scalars-vectors-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a scalar quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Velocity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar",
                statement: "Magnitude only, no direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{mass}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Mass",
            commonErrors: ["Weight is a vector — mass is the scalar."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of an 8 kg mass on Earth. (g = 9.8 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "weight", answer: 78.4, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "W = mg." },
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
            commonErrors: ["Answering 8 kg — weight is a force in newtons."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what is meant by a vector quantity and give two examples.",
          response: { type: "open" },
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
                reasoning: "Definition: magnitude and direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two examples: velocity/force/acceleration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A vector quantity has both magnitude and direction; examples include velocity, force and acceleration.",
            commonErrors: ["Giving scalar examples like speed or mass."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The weight of an object is measured in which unit?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N" },
              { id: "b", text: "Pa" },
              { id: "c", text: "kg" },
              { id: "d", text: "m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Weight unit",
                statement: "Weight is a force → newtons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "W = mg \\rightarrow \\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** N",
            commonErrors: ["kg measures mass, not weight."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object has a weight of 49 N on Earth. Calculate its mass. (g = 9.8 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 5, unit: "kg" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "m = W/g." },
            ],
            steps: [
              {
                reasoning: "m = 49/9.8.",
                working: "m = \\frac{49}{9.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5 kg",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why an astronaut's mass stays the same on the Moon but her weight changes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mass vs weight",
                statement: "Mass constant; weight = mg depends on g.",
              },
            ],
            steps: [
              {
                reasoning: "Mass = amount of matter, unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight = mg; g is smaller on Moon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So weight decreases, mass same.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mass is the amount of matter and does not change; weight is the gravitational force W = mg, and since g is about 1.6 N/kg on the Moon instead of 9.8, the weight is smaller.",
            commonErrors: [
              "Saying mass decreases in space — mass is constant.",
            ],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On the Moon, g ≈ 1.6 N/kg. What is the weight of a 60 kg person there?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$96\\ \\text{N}$" },
              { id: "b", text: "$600\\ \\text{N}$" },
              { id: "c", text: "$96\\ \\text{kg}$" },
              { id: "d", text: "$588\\ \\text{N}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W=mg",
                statement: "W = 60 × 1.6 = 96 N.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "W = 60 \\times 1.6 = 96",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $96\\ \\text{N}$",
            commonErrors: ["Using g = 9.8 (Earth value)."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A crate weighs 490 N on Earth (g = 9.8 N/kg). Calculate its mass and its weight on the Moon (g = 1.6 N/kg).",
          figure: vectorFigure({
            vectors: [
              { label: "Earth W=588 N", deg: 270, len: 2.4 },
              { label: "Moon W=96 N", deg: 90, len: 1.6 },
            ],
            view: { x: [-1, 3], y: [-3, 2] },
            caption: "Same mass; different gravitational field strength.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "mass", answer: 50, unit: "kg" },
              { label: "weight on Moon", answer: 80, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W=mg",
                statement: "m = W/g; W_moon = mg_moon.",
              },
            ],
            steps: [
              {
                reasoning: "m = 490/9.8 = 50 kg.",
                working: "m = \\frac{490}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "W_moon = 50 × 1.6.",
                working: "W = 50 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 80 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50 kg and 80 N",
            commonErrors: [
              "Recalculating mass on the Moon — mass is constant.",
            ],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A student is learning about scalar and vector quantities.",
          parts: [
            {
              label: "a",
              prompt: "Define a scalar quantity and a vector quantity.",
              marks: 3,
            },
            { label: "b", prompt: "Give two examples of each.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why direction is essential for vectors.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar/vector",
                statement:
                  "Scalar: magnitude only; vector: magnitude + direction.",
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
                reasoning: "Both defined completely.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Scalars e.g. speed, mass, time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Vectors e.g. velocity, force, acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two valid of each.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Direction changes the effect.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "20 m/s east ≠ 20 m/s west.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) scalar mag only/vector mag+dir (b) speed, mass vs velocity, force (c) direction matters",
            commonErrors: ["In (b) giving weight as scalar — it is a vector."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair are both vector quantities?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed and distance" },
              { id: "b", text: "Time and energy" },
              { id: "c", text: "Velocity and acceleration" },
              { id: "d", text: "Mass and weight" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vectors",
                statement: "Velocity and acceleration have direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{velocity},\\ \\text{acceleration}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Velocity and acceleration",
            commonErrors: [
              "Weight is a vector but mass is not — pair (c) fails.",
            ],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of a 25 kg mass on Earth. (g = 9.8 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "weight", answer: 245, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 25 × 9.8.",
                working: "W = 25 \\times 9.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 245 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "245 N",
            commonErrors: ["Quoting kg instead of N."],
          },
        },
        {
          id: "olphys-u1-scalars-vectors-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car drives 10 km east, then 10 km west, returning to its start. Explain why its average velocity for the journey is zero but its average speed is not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Velocity vs speed",
                statement: "Velocity uses displacement; speed uses distance.",
              },
            ],
            steps: [
              {
                reasoning: "Displacement = 0 (returns to start).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average velocity = displacement/time = 0.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance = 20 km → average speed > 0.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Displacement is zero because the car returns to its starting point, so average velocity is zero; total distance is 20 km so average speed is non-zero.",
            commonErrors: [
              "Using distance instead of displacement for velocity.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u1-free-fall",
      title: "Free fall and gravity",
      skill: "Describe free fall, weight and acceleration due to gravity.",
      lesson: {
        sections: [
          {
            heading: "Free fall",
            figure: graphFigure({
              x: [0, 3],
              y: [0, 30],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [1, 9.8],
                    [2, 19.6],
                    [3, 29.4],
                  ],
                  label: "free fall",
                },
              ],
              caption: "In a vacuum, v-t is a straight line of gradient g.",
            }),
            body: "Objects fall under gravity alone (ignoring air). All objects accelerate at **g = 9.8 m/s²** downward regardless of mass — in vacuum, feather and hammer fall together (Apollo 15 demo).",
          },
          {
            heading: "Weight and gravity",
            figure: forceDiagram({
              body: { label: "mass m" },
              forces: [{ label: "W=mg", deg: 270, len: 2.4 }],
              view: { x: [-4, 4], y: [-2, 4] },
              caption: "Weight depends on g; mass does not.",
            }),
            body: "Weight W = mg — force pulling object toward Earth. On Moon g ≈ 1.6 m/s² → weight less, mass same.",
          },
          {
            heading: "Air resistance",
            figure: forceDiagram({
              body: { label: "falling object" },
              forces: [
                { label: "weight W", deg: 270, len: 2.6 },
                { label: "air resistance", deg: 90, len: 1.7 },
              ],
              caption: "Drag opposes motion and increases with speed.",
            }),
            body: "In air, lighter objects with large surface area experience more drag → terminal velocity reached sooner. Parachutes increase drag to slow descent.",
          },
        ],
        keyFormulas: [
          { name: "Weight", statement: "$W = mg$" },
          { name: "g", statement: "$g = 9.8\\ \\text{m/s}^2$" },
        ],
        workedExample: {
          figure: graphFigure({
            x: [0, 4],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 19.6],
                ],
                label: "vacuum",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 8],
                  [2, 12],
                  [3, 12],
                  [4, 12],
                ],
                label: "with air",
              },
            ],
            caption:
              "Without air resistance all objects share the same v-t gradient.",
          }),
          problem: "Why do all objects fall at the same rate in a vacuum?",
          solution:
            "Weight and inertia both proportional to mass — gravitational acceleration g is independent of mass.",
        },
      },
      questions: [
        {
          id: "olphys-u1-free-fall-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the acceleration of free fall on Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 m/s² exactly" },
              { id: "b", text: "9.8 m/s²" },
              { id: "c", text: "98 m/s²" },
              { id: "d", text: "1.6 m/s²" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "g", statement: "9.8 m/s²." },
            ],
            steps: [
              { reasoning: "Recall.", working: "9.8", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** 9.8 m/s²",
            commonErrors: ["10 is approximation, 9.8 is standard."],
          },
        },
        {
          id: "olphys-u1-free-fall-q2",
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
          id: "olphys-u1-free-fall-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a parachutist reaches terminal velocity.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 16],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 9.8],
                  [2, 15],
                  [3, 15.5],
                  [4, 15.8],
                  [5, 16],
                  [6, 16],
                ],
                label: "terminal velocity",
              },
            ],
            caption: "Drag grows until it balances weight.",
          }),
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
          id: "olphys-u1-free-fall-q4",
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
          id: "olphys-u1-free-fall-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a vacuum, which object falls fastest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A heavy stone" },
              { id: "b", text: "They all fall at the same rate" },
              { id: "c", text: "A light feather" },
              { id: "d", text: "A wooden ball" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "g",
                statement: "g = 9.8 m/s² independent of mass in vacuum.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "a = g = 9.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** They all fall at the same rate",
            commonErrors: [
              "Thinking heavier objects always fall faster — true only when air resistance matters.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Terminal velocity is reached when",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the speed becomes zero" },
              { id: "b", text: "gravity stops acting" },
              { id: "c", text: "air resistance equals the weight" },
              { id: "d", text: "the weight becomes zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Terminal velocity",
                statement: "Drag = weight → resultant force zero.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "F_{\\text{drag}} = W",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Air resistance equals the weight",
            commonErrors: [
              "Saying gravity stops — gravity still acts; the forces balance.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the weight of a 5 kg mass on the Moon where $g = 1.6\\ \\text{N/kg}$.",
          response: {
            type: "numeric",
            parts: [{ label: "weight", answer: 8, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "W = mg." },
            ],
            steps: [
              {
                reasoning: "W = 5 × 1.6.",
                working: "W = 5 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 8 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8 N",
            commonErrors: ["Using g = 9.8 (Earth value)."],
          },
        },
        {
          id: "olphys-u1-free-fall-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two factors that affect how quickly an object falls through the air.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air resistance",
                statement: "Drag depends on speed, shape and area.",
              },
            ],
            steps: [
              {
                reasoning: "Shape/surface area affects drag.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass (weight) affects acceleration against drag.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Any two of: shape/surface area (a parachute has large area so more drag), mass/weight, and speed of the falling object.",
            commonErrors: [
              "Saying mass does not matter in air — drag affects light objects more.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about free fall is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air resistance helps objects fall faster" },
              { id: "b", text: "Heavier objects always fall faster in air" },
              { id: "c", text: "Weight does not depend on mass" },
              { id: "d", text: "g is the same for all masses in a vacuum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "g",
                statement: "g independent of mass.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "g = 9.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** g is the same for all masses in a vacuum",
            commonErrors: [
              "Heavier objects fall faster only because air resistance affects them less.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a parachutist's terminal velocity is lower after the parachute opens.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Terminal velocity",
                statement: "Larger drag → balance reached at lower speed.",
              },
            ],
            steps: [
              {
                reasoning: "The parachute increases surface area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Drag is greater at any given speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Drag equals weight at a lower speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The open parachute has a much larger surface area, so air resistance is greater at any speed; the drag therefore equals the skydiver's weight at a lower speed, giving a lower terminal velocity.",
            commonErrors: [
              "Saying the parachute reduces weight — weight is unchanged, only drag increases.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does a stone fall faster than a feather on Earth (in air)?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The stone has more weight so gravity pulls harder only on it",
              },
              {
                id: "b",
                text: "The feather experiences greater air resistance relative to its weight",
              },
              { id: "c", text: "g is larger for the denser stone" },
              { id: "d", text: "The feather is repelled upwards by the air" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air resistance",
                statement:
                  "Drag matters more for light objects with large area.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\frac{F_{\\text{drag}}}{W} \\text{ larger for feather}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** The feather experiences greater air resistance relative to its weight",
            commonErrors: [
              "g is the same for both — the difference is air resistance.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A mass weighs $98\\ \\text{N}$ on Earth where $g = 9.8\\ \\text{N/kg}$. Calculate its mass, and its weight on the Moon ($g = 1.6\\ \\text{N/kg}$) and on Mars ($g = 3.7\\ \\text{N/kg}$).",
          figure: forceDiagram({
            body: { label: "mass m" },
            forces: [{ label: "W=mg", deg: 270, len: 2.4 }],
            caption: "Weight changes with g while mass stays fixed.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "mass", answer: 10, unit: "kg" },
              { label: "weight on Moon", answer: 16, unit: "N" },
              { label: "weight on Mars", answer: 37, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "m = W/g; W = mg." },
            ],
            steps: [
              {
                reasoning: "m = 98/9.8 = 10 kg.",
                working: "m = \\frac{98}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "W_moon = 10 × 1.6 = 16 N.",
                working: "W = 10 \\times 1.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "W_mars = 10 × 3.7.",
                working: "W = 10 \\times 3.7",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 37 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "10 kg, 16 N and 37 N",
            commonErrors: [
              "Recalculating the mass for each planet — mass is constant.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the forces acting on an object falling through the air (a) before and (b) at terminal velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Forces during fall",
                statement:
                  "Weight down; drag up; balance at terminal velocity.",
              },
            ],
            steps: [
              { reasoning: "Weight acts downward.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Air resistance acts upward, smaller than weight initially.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At terminal velocity drag equals weight.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Resultant force zero → constant speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Weight downward and air resistance upward, with weight greater so the object accelerates; (b) at terminal velocity air resistance has increased to equal weight, so the resultant force is zero and speed stays constant.",
            commonErrors: ["Forgetting to mention air resistance acts upward."],
          },
        },
        {
          id: "olphys-u1-free-fall-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The acceleration of free fall $g$ on Earth is approximately",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.8\\ \\text{m/s}^2$" },
              { id: "b", text: "$1.6\\ \\text{m/s}^2$" },
              { id: "c", text: "$3.7\\ \\text{m/s}^2$" },
              { id: "d", text: "$98\\ \\text{m/s}^2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "g",
                statement: "g ≈ 9.8 m/s² on Earth.",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "9.8", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** $9.8\\ \\text{m/s}^2$",
            commonErrors: [
              "Confusing Earth's g with the Moon's 1.6 or Mars's 3.7.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object has a weight of $24\\ \\text{N}$ on the Moon where $g = 1.6\\ \\text{N/kg}$. Calculate its mass.",
          response: {
            type: "numeric",
            parts: [{ label: "mass", answer: 15, unit: "kg" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W=mg", statement: "m = W/g." },
            ],
            steps: [
              {
                reasoning: "m = 24/1.6.",
                working: "m = \\frac{24}{1.6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 15 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "15 kg",
            commonErrors: [
              "Using g = 9.8 — the weight was measured on the Moon.",
            ],
          },
        },
        {
          id: "olphys-u1-free-fall-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the Apollo 15 hammer-and-feather demonstration supported the theory of free fall.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement:
                  "In vacuum all objects fall at g regardless of mass.",
              },
            ],
            steps: [
              {
                reasoning: "On the Moon there is no air, so no air resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hammer and feather were released together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They landed at the same time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Shows g is independent of mass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "With no atmosphere on the Moon there is no air resistance, so the hammer and feather — very different masses — both accelerate at the same g and hit the ground together, demonstrating that free-fall acceleration does not depend on mass.",
            commonErrors: [
              "Saying gravity is weaker on the Moon — the point is both fall at the same rate.",
            ],
          },
        },
        {
          id: "cieolp-u1-free-fall-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure compares the velocity-time graph of an object falling in a vacuum with the same object falling with air resistance. (a) Calculate the velocity after 2 s in a vacuum. (b) State the terminal velocity shown. (c) Explain why the two graphs differ.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 19.6],
                  [4, 19.6],
                ],
                label: "vacuum",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1, 8],
                  [2, 12],
                  [3, 14],
                  [4, 15],
                  [5, 15.5],
                  [6, 15.8],
                ],
                label: "air resistance",
              },
            ],
            caption:
              "Vacuum: straight line. With air: curve level to terminal velocity.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Free fall",
                statement:
                  "$v=gt$ in a vacuum; terminal velocity occurs when drag equals weight.",
              },
            ],
            steps: [
              {
                reasoning: "Read $g=9.8$ m/s² and $t=2$ s.",
                working: "v = gt = 9.8 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Calculate vacuum velocity and read terminal velocity.",
                working:
                  "v = 19.6\\ \\text{m/s};\\ v_t \\approx 16\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Explain that air resistance increases until it balances weight.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $19.6$ m/s (b) $16$ m/s (c) drag increases until it equals weight",
            commonErrors: [
              "Thinking terminal velocity means the object stops accelerating because gravity stops.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u1-scalars-vectors-notes",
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

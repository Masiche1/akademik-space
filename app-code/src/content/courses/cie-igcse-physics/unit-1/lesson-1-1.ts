import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure, vectorFigure } from "../figures.ts";

export const lessonp11: Lesson = {
  id: "ciep-u1-lesson-1-1",
  code: "1-1",
  title: "Speed, Velocity and Acceleration",
  goal: "I CAN calculate speed, velocity and acceleration and interpret motion graphs.",
  standards: ["0655 1.1", "0655 1.2"],
  vocabulary: [
    {
      term: "Speed",
      definition: "Distance travelled per unit time (scalar, m/s).",
    },
    {
      term: "Velocity",
      definition: "Speed in a given direction (vector, m/s).",
    },
    { term: "Acceleration", definition: "Rate of change of velocity (m/s²)." },
    { term: "Distance", definition: "Total path length (scalar, m)." },
    {
      term: "Displacement",
      definition: "Shortest distance in a direction (vector, m).",
    },
    { term: "Uniform acceleration", definition: "Constant acceleration." },
    {
      term: "Deceleration",
      definition: "Negative acceleration (slowing down).",
    },
    {
      term: "Gradient",
      definition: "Slope of graph; on velocity-time = acceleration.",
    },
  ],
  concepts: [
    {
      id: "ciep-u1-motion-quantities",
      title: "Speed, velocity and acceleration",
      skill:
        "Calculate and distinguish speed, velocity, distance, displacement and acceleration.",
      lesson: {
        sections: [
          {
            heading: "Definitions",
            figure: acctTable(
              ["Quantity", "Formula", "Type"],
              [
                ["Speed", "$v = s/t$ (distance ÷ time)", "scalar"],
                ["Velocity", "$v = s/t$ (displacement ÷ time)", "vector"],
                ["Acceleration", "$a = (v-u)/t$", "vector"],
              ],
              {
                caption:
                  "Scalar = magnitude only; vector = magnitude + direction.",
              },
            ),
            body: "| Quantity | Formula | Type |\n|---|---|---|\n| Speed | distance ÷ time | scalar |\n| Velocity | displacement ÷ time | vector |\n| Acceleration | change in velocity ÷ time | vector |",
          },
          {
            heading: "Scalar vs vector",
            figure: vectorFigure({
              vectors: [
                { label: "$20\\ \\text{m/s}$ east", deg: 0, len: 3 },
                { label: "$4\\ \\text{m/s}^2$ north", deg: 90, len: 1.8 },
              ],
              caption:
                "Velocity and acceleration are vectors — they need a direction as well as a size.",
            }),
            body: "Speed/distance are scalars (magnitude only). Velocity/displacement/acceleration are vectors (magnitude + direction). Average speed = total distance ÷ total time.",
          },
          {
            heading: "Acceleration",
            figure: graphFigure({
              x: [0, 6],
              y: [0, 35],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [5, 30],
                  ],
                  color: "#2563eb",
                  label: "v–t",
                },
              ],
              points: [
                { at: [0, 10], label: "u = 10" },
                { at: [5, 30], label: "v = 30" },
              ],
              caption:
                "On a velocity–time graph the **gradient** is the acceleration.",
            }),
            body: "**a = (v − u) ÷ t** where u = initial velocity, v = final velocity. Positive = speeding up in direction of motion; negative = decelerating.",
          },
        ],
        keyFormulas: [
          { name: "Speed", statement: "$v = \\dfrac{s}{t}$" },
          { name: "Acceleration", statement: "$a = \\dfrac{v - u}{t}$" },
          {
            name: "Velocity-time area",
            statement: "$s = \\text{area under } v\\text{-}t \\text{ graph}$",
          },
        ],
        workedExample: {
          problem:
            "A car accelerates from 10 m/s to 30 m/s in 5 s. Find acceleration.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 35],
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [5, 30],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [0, 10], label: "$u$" },
              { at: [5, 30], label: "$v$" },
            ],
            caption:
              "$a = \\frac{v-u}{t} = \\frac{30-10}{5} = 4\\ \\text{m/s}^2$",
          }),
          solution: "a = (30 − 10)/5 = 20/5 = 4 m/s².",
        },
      },
      questions: [
        {
          id: "ciep-u1-motion-quantities-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "s/m" },
              { id: "b", text: "m/s" },
              { id: "c", text: "m" },
              { id: "d", text: "m/s²" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acceleration unit",
                statement: "m/s².",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** m/s²",
            commonErrors: ["m/s is velocity."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A runner covers 400 m in 50 s. Calculate average speed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "v = s/t = 400/50 = 8 m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "v = \\frac{400}{50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "8 \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "8 m/s",
            commonErrors: ["Units — must be m/s not just '8'."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A cyclist accelerates from rest to 12 m/s in 6 s. Calculate acceleration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acceleration",
                statement: "a = (v−u)/t.",
              },
            ],
            steps: [
              {
                reasoning: "Identify u=0, v=12, t=6.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply formula.",
                working: "a = \\frac{12-0}{6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
              { reasoning: "State with units.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2 m/s²",
            commonErrors: ["Forgetting u=0 (from rest)."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A car travels 150 km in 2 hours, then 100 km in 1 hour. Calculate average speed for the whole journey.",
          parts: [
            {
              label: "a",
              prompt: "Calculate total distance and total time.",
              marks: 2,
            },
            { label: "b", prompt: "Calculate average speed.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why average speed ≠ average of the two speeds.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Average speed",
                statement: "Total distance ÷ total time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Distance = 250 km.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Time = 3 h.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "v = 250/3.",
                working: "v = \\frac{250}{3}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 83.3 km/h.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "With units.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Different times per distance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Must weight by time not average speeds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Average of speeds = 75+100/2 = 87.5 ≠ 83.3.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 250 km, 3 h (b) 83.3 km/h (c) times differ → can't average speeds",
            commonErrors: [
              "In (c) averaging the two speeds — must use total distance/total time.",
            ],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a scalar quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Velocity" },
              { id: "b", text: "Distance" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Displacement" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Scalar",
                statement: "Magnitude only — distance is scalar.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{distance}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Distance",
            commonErrors: ["Velocity/displacement/acceleration are vectors."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A bus travels 240 m in 60 s at constant speed. Calculate its speed.",
          response: {
            type: "numeric",
            parts: [{ label: "Speed", answer: 4, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "v = s/t." },
            ],
            steps: [
              {
                reasoning: "v = s/t.",
                working: "v = \\frac{240}{60}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 m/s",
            commonErrors: ["Dividing time by distance."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Velocity differs from speed because velocity…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "includes a direction" },
              { id: "b", text: "has no units" },
              { id: "c", text: "uses distance not displacement" },
              { id: "d", text: "is always larger" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity",
                statement: "Speed in a given direction — vector.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v = \\frac{s}{t} \\text{ with direction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** includes a direction",
            commonErrors: ["Velocity is displacement/time, not distance/time."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A cyclist speeds up from 8 m/s to 20 m/s in 6 s — find the acceleration. (b) A walker covers 150 m in 25 s — find the average speed.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration", answer: 2, unit: "m/s²" },
              { label: "(b) Average speed", answer: 6, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Motion",
                statement: "a = (v−u)/t; v = s/t.",
              },
            ],
            steps: [
              {
                reasoning: "a = (20−8)/6.",
                working: "a = \\frac{20-8}{6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
              {
                reasoning: "speed = 150/25.",
                working: "v = \\frac{150}{25}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 2 m/s² (b) 6 m/s",
            commonErrors: ["Using v+u in (a); forgetting units."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between distance and displacement.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Distance vs displacement",
                statement:
                  "Distance: total path length, scalar. Displacement: shortest distance in a direction, vector.",
              },
            ],
            steps: [
              {
                reasoning: "Distance = total path length.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Displacement = straight-line in a direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Displacement can be zero after a loop; distance cannot.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Distance is the total path length travelled (scalar); displacement is the change in position in a given direction (vector) and can be smaller — even zero — after a round trip.",
            commonErrors: ["Treating them as the same quantity."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A car slows from 25 m/s to 10 m/s in 5 s. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$15\\ \\text{m/s}^2$" },
              { id: "b", text: "$3\\ \\text{m/s}^2$" },
              { id: "c", text: "$-3\\ \\text{m/s}^2$" },
              { id: "d", text: "$0.5\\ \\text{m/s}^2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acceleration",
                statement: "a = (v−u)/t.",
              },
            ],
            steps: [
              {
                reasoning: "a = (10−25)/5 = −3.",
                working: "a = \\frac{10-25}{5}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $-3\\ \\text{m/s}^2$",
            commonErrors: ["Dropping the negative sign for deceleration."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A train travels 600 km in 3 hours — find its average speed. (b) A scooter accelerates from 10 m/s to 22 m/s in 4 s — find its acceleration.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Average speed", answer: 200, unit: "km/h" },
              { label: "(b) Acceleration", answer: 3, unit: "m/s²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Motion",
                statement: "v = s/t; a = (v−u)/t.",
              },
            ],
            steps: [
              {
                reasoning: "Speed = 600/3.",
                working: "v = \\frac{600}{3}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 km/h.", marks: 1, markCode: "A" },
              {
                reasoning: "a = (22−10)/4.",
                working: "a = \\frac{22-10}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 200 km/h (b) 3 m/s²",
            commonErrors: ["Unit mismatch in (a) — km/h not m/s."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Average speed for a whole journey is calculated using…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "total time ÷ total distance" },
              { id: "b", text: "the fastest speed reached" },
              { id: "c", text: "the mean of the speeds on each leg" },
              { id: "d", text: "total distance ÷ total time" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Average speed",
                statement: "Total distance ÷ total time.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "v_{avg} = \\frac{\\text{total distance}}{\\text{total time}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** total distance ÷ total time",
            commonErrors: [
              "Averaging the leg speeds — wrong when times differ.",
            ],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why acceleration is described as a vector quantity.",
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
                reasoning: "Acceleration = rate of change of velocity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Velocity has direction, so change in velocity has direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "e.g. +4 m/s² vs −4 m/s² are different accelerations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Acceleration is the rate of change of velocity; since velocity is a vector, the change (and hence the acceleration) has both magnitude and direction — it is a vector quantity.",
            commonErrors: ["Saying acceleration has only magnitude."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of velocity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m/s" },
              { id: "b", text: "km/h only" },
              { id: "c", text: "m/s²" },
              { id: "d", text: "s/m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Velocity unit", statement: "m/s." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** m/s",
            commonErrors: ["m/s² is acceleration."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A delivery van travels 80 km in the first hour and 40 km in the second hour at constant speed within each hour.",
          parts: [
            {
              label: "a",
              prompt: "State the formula for average speed.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the average speed for the whole journey.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why this differs from the mean of the two leg speeds.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Average speed",
                statement: "v = total distance ÷ total time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "v = s/t using totals.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete formula.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Distance = 120 km.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "v = 120/2.",
                working: "v = \\frac{120}{2}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 60 km/h.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning:
                  "Leg speeds 80 and 40 → mean 60 coincidentally? Must weight by time.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Each leg took equal time here so mean equals average — generally not.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State correct principle: total/total.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) v = total distance/total time (b) 60 km/h (c) must use totals, not mean of leg speeds",
            commonErrors: ["In (b) using only one leg's speed."],
          },
        },
        {
          id: "ciep-u1-motion-quantities-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A runner jogs 3 km east and then 4 km west, taking 700 s in total. (a) Find her displacement. (b) Find her average velocity.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Displacement", answer: -1, unit: "km" },
              {
                label: "(b) Average velocity",
                answer: -1.43,
                tolerance: 0.01,
                unit: "m/s",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Velocity",
                statement: "v = displacement/t — vector.",
              },
            ],
            steps: [
              {
                reasoning: "3 km east then 4 km west → net 1 km west.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Displacement = −1 km (taking east as positive).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "v = −1000/700.",
                working: "v = \\frac{-1000}{700}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ −1.43 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) −1 km (b) −1.43 m/s",
            commonErrors: [
              "Using total distance 7 km for velocity — must use displacement.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u1-motion-graphs",
      title: "Motion graphs",
      skill: "Interpret and sketch distance-time and velocity-time graphs.",
      lesson: {
        sections: [
          {
            heading: "Distance-time graph",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 35],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 20],
                    [8, 20],
                    [12, 30],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "d–t graph: gradient = speed; flat section = stationary.",
            }),
            body: "- Gradient = **speed**.\n- Horizontal line = stationary.\n- Steeper = faster.\n- Curve = changing speed.",
          },
          {
            heading: "Velocity-time graph",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 35],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [4, 20],
                    [8, 20],
                    [12, 25],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "v–t graph: gradient = acceleration; **area** under the line = distance.",
            }),
            body: "- Gradient = **acceleration**.\n- Horizontal line = constant velocity.\n- Area under line = **distance**.\n- Below axis = negative velocity (opposite direction).",
          },
          {
            heading: "Sketching",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 60],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [10, 50],
                  ],
                  color: "#2563eb",
                  label: "d–t",
                },
                {
                  kind: "points",
                  points: [
                    [0, 5],
                    [10, 5],
                  ],
                  color: "#dc2626",
                  label: "constant v",
                },
              ],
              caption:
                "Uniform acceleration → straight line on v–t; constant speed → straight line on d–t.",
            }),
            body: "Uniform acceleration → straight line on v-t graph. Constant speed → horizontal line on d-t graph.",
          },
        ],
        keyFormulas: [
          {
            name: "d-t gradient",
            statement: "$\\text{gradient} = \\text{speed}$",
          },
          {
            name: "v-t gradient",
            statement: "$\\text{gradient} = \\text{acceleration}$",
          },
          { name: "v-t area", statement: "$\\text{area} = \\text{distance}$" },
        ],
        workedExample: {
          problem:
            "On a velocity-time graph, what does the area under the line represent?",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 30],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [4, 20],
                  [8, 20],
                ],
                color: "#2563eb",
              },
            ],
            caption: "Shaded area under a v–t graph = distance travelled.",
          }),
          solution: "Distance travelled — area = velocity × time.",
        },
      },
      questions: [
        {
          id: "ciep-u1-motion-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance-time graph, what does the gradient represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed" },
              { id: "b", text: "Distance" },
              { id: "c", text: "Time" },
              { id: "d", text: "Acceleration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t gradient",
                statement: "Gradient = speed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradient} = v",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Speed",
            commonErrors: ["Acceleration is on v-t graph."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a horizontal line on a velocity-time graph show?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Horizontal = constant velocity.",
              },
            ],
            steps: [
              { reasoning: "Interpret.", marks: 1, markCode: "M" },
              { reasoning: "State meaning.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Constant velocity (zero acceleration).",
            commonErrors: ["Stationary — that's only if v=0 line."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A velocity-time graph shows velocity increasing from 0 to 20 m/s over 4 s, then constant for 6 s. Calculate total distance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v-t area",
                statement: "Area = distance.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle area: ½×4×20 = 40 m.",
                working: "\\frac{1}{2} \\times 4 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rectangle: 20×6 = 120 m.",
                working: "20 \\times 6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Total = 160 m.", marks: 1, markCode: "A" },
              { reasoning: "State answer.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "160 m",
            commonErrors: ["Only calculating one section."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to determine acceleration from a velocity-time graph.",
          parts: [
            {
              label: "a",
              prompt: "State what the gradient represents.",
              marks: 2,
            },
            { label: "b", prompt: "Explain how to calculate it.", marks: 3 },
            {
              label: "c",
              prompt: "State what the area under the graph gives.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient=a, area=distance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gradient = acceleration.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "a = Δv/Δt = gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Choose two points on line.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Calculate rise/run.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Area = distance travelled.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "For triangle: ½×base×height.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "For rectangle: base×height.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sum all areas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gradient=acceleration (b) Δv/Δt (c) area=distance",
            commonErrors: [
              "In (c) using gradient for distance — that's acceleration.",
            ],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a velocity-time graph, what does the gradient represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acceleration" },
              { id: "b", text: "Speed" },
              { id: "c", text: "Distance" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t gradient",
                statement: "Gradient = acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradient} = a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Acceleration",
            commonErrors: ["Speed is the d-t gradient."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A distance-time graph rises 100 m in 20 s. Calculate the speed.",
          response: {
            type: "numeric",
            parts: [{ label: "Speed", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t gradient",
                statement: "Gradient = speed = 100/20.",
              },
            ],
            steps: [
              {
                reasoning: "speed = gradient = 100/20.",
                working: "v = \\frac{100}{20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5 m/s",
            commonErrors: ["Using area instead of gradient."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does a horizontal line on a distance-time graph show?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Constant speed" },
              { id: "b", text: "Negative velocity" },
              { id: "c", text: "Accelerating object" },
              { id: "d", text: "Stationary object" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Horizontal = distance not changing = stationary.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{flat} \\Rightarrow s \\text{ constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Stationary object",
            commonErrors: ["Zero gradient → zero speed, not constant speed."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "On a velocity-time graph, a horizontal line at 12 m/s lasts for 5 s. Calculate the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 60, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area = distance = 12 × 5.",
              },
            ],
            steps: [
              {
                reasoning: "Area = v × t.",
                working: "s = 12 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 60 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60 m",
            commonErrors: ["Using gradient instead of area."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what a distance-time graph looks like for an object moving with constant speed, and explain why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement:
                  "Constant speed → constant gradient → straight line.",
              },
            ],
            steps: [
              {
                reasoning: "Constant speed = constant gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Straight line sloping upward.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Steeper line = faster constant speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A straight line sloping upwards — distance increases by equal amounts each second, so the gradient (speed) is constant.",
            commonErrors: ["Drawing a curve — curves mean changing speed."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a velocity-time graph, a line drawn below the time axis means the object is…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "moving with negative velocity (opposite direction)",
              },
              { id: "b", text: "accelerating backwards only" },
              { id: "c", text: "stationary" },
              { id: "d", text: "decelerating" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Below axis = negative velocity.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v < 0 \\Rightarrow \\text{opposite direction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** moving with negative velocity (opposite direction)",
            commonErrors: ["Below axis is still motion, not rest."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A velocity-time graph shows velocity rising uniformly from 0 to 12 m/s in 4 s, then staying at 12 m/s for 8 s. (a) Find the acceleration. (b) Find the total distance.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration", answer: 3, unit: "m/s²" },
              { label: "(b) Total distance", answer: 120, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient = a; area = distance.",
              },
            ],
            steps: [
              {
                reasoning: "a = 12/4.",
                working: "a = \\frac{12}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 m/s².", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Area = triangle + rectangle = ½×4×12 + 12×8 = 24 + 96.",
                working: "\\tfrac{1}{2} \\times 4 \\times 12 + 12 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 120 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 3 m/s² (b) 120 m",
            commonErrors: ["In (b) using only one section of the area."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a velocity-time graph, the distance travelled is found from…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the highest point" },
              { id: "b", text: "the gradient" },
              { id: "c", text: "the intercept" },
              { id: "d", text: "the area under the line" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Area = distance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "s = \\text{area}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** the area under the line",
            commonErrors: ["Gradient gives acceleration, not distance."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how to find the acceleration of an object from its velocity-time graph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Acceleration = gradient = Δv/Δt.",
              },
            ],
            steps: [
              {
                reasoning: "Gradient of v-t graph = acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pick two points: a = Δv/Δt.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Units m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Acceleration equals the gradient of the velocity-time graph: choose two points on the line and calculate a = change in velocity ÷ change in time (Δv/Δt), giving units of m/s².",
            commonErrors: ["Dividing Δt by Δv — inverted."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance-time graph, the steepest slope represents…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero acceleration" },
              { id: "b", text: "the greatest speed" },
              { id: "c", text: "the longest time" },
              { id: "d", text: "the slowest speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t gradient",
                statement: "Gradient = speed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{steeper} = \\text{faster}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** the greatest speed",
            commonErrors: ["Confusing steepness with acceleration."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A cyclist's velocity-time graph shows three stages: velocity rises from 0 to 10 m/s in 5 s, stays at 10 m/s for 10 s, then falls to 0 in 5 s.",
          parts: [
            {
              label: "a",
              prompt: "State what the gradient of each section gives.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Calculate the distance travelled in the constant-velocity section.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Calculate the total distance travelled.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient = acceleration; area = distance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Section 1: acceleration +2 m/s².",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Section 2: zero acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Section 3: deceleration −2 m/s².",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Area = 10 × 10.",
                working: "s = 10 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 100 m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit m.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Triangles: ½×5×10 ×2 = 25 + 25.",
                working: "\\tfrac{1}{2} \\times 5 \\times 10 \\times 2 + 100",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Total = 150 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sum all areas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) +2, 0, −2 m/s² (b) 100 m (c) 150 m",
            commonErrors: ["In (c) missing one of the triangular areas."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) On a distance-time graph, a straight line rises from (0 s, 0 m) to (15 s, 75 m) — find the speed. (b) On a velocity-time graph, a horizontal line at 8 m/s lasts for 20 s — find the distance.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Speed", answer: 5, unit: "m/s" },
              { label: "(b) Distance", answer: 160, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graph features",
                statement: "d-t gradient = speed; v-t area = distance.",
              },
            ],
            steps: [
              {
                reasoning: "speed = 75/15.",
                working: "v = \\frac{75}{15}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "distance = 8 × 20.",
                working: "s = 8 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 160 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5 m/s (b) 160 m",
            commonErrors: ["Using the wrong graph feature for each part."],
          },
        },
        {
          id: "ciep-u1-motion-graphs-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The velocity–time graph shows a cyclist accelerating uniformly from rest to 8 m/s in 4 s, then travelling at constant velocity for 6 s. (a) State what the gradient of the first section gives. (b) Calculate the acceleration in the first section. (c) Calculate the total distance travelled.",
          figure: graphFigure({
            x: [0, 12],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [4, 8],
                  [10, 8],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [4, 8], label: "8 m/s" },
              { at: [10, 8], label: "t = 10 s" },
            ],
            caption: "The graph is essential — read off gradient and area.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v–t graph",
                statement:
                  "Gradient = acceleration; area under line = distance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient of a velocity–time graph gives acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "a = Δv/Δt = (8−0)/4.",
                working: "a = \\frac{8-0}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Distance = triangle + rectangle = ½×4×8 + 8×6 = 16 + 48 = 64 m.",
                working: "\\tfrac{1}{2} \\times 4 \\times 8 + 8 \\times 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) acceleration (b) 2 m/s² (c) 64 m",
            commonErrors: [
              "In (c) forgetting the triangular area or using time 10 s for the constant-velocity section.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u1-motion-notes",
      title: "Motion — revision notes",
      summary:
        "Speed/velocity/acceleration formulas, scalar vs vector, d-t and v-t graphs.",
      sections: [
        {
          heading: "Key facts",
          body: "Speed = distance/time (scalar). Velocity = displacement/time (vector). Acceleration = Δv/t. d-t gradient = speed; v-t gradient = acceleration; v-t area = distance.",
        },
        {
          heading: "Exam technique",
          body: "- Always check scalar vs vector.\n- v-t area: split into triangles/rectangles and sum.",
        },
      ],
    },
  ],
};

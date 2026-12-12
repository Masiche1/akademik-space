import type { Lesson } from "../../../types.ts";
import { graphFigure, vectorFigure } from "../figures.ts";

export const lessonp11: Lesson = {
  id: "olphys-u1-lesson-1-1",
  code: "1-1",
  title: "Speed, Velocity and Acceleration",
  goal: "I CAN calculate speed, velocity and acceleration and interpret motion graphs.",
  standards: ["5054 1.1", "5054 1.2"],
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
      id: "olphys-u1-motion-quantities",
      title: "Speed, velocity and acceleration",
      skill:
        "Calculate and distinguish speed, velocity, distance, displacement and acceleration.",
      lesson: {
        sections: [
          {
            heading: "Definitions",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 50],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [10, 50],
                  ],
                  label: "distance",
                },
              ],
              caption: "Distance-time graph: gradient gives speed.",
            }),
            body: "| Quantity | Formula | Type |\n|---|---|---|\n| Speed | distance ÷ time | scalar |\n| Velocity | displacement ÷ time | vector |\n| Acceleration | change in velocity ÷ time | vector |",
          },
          {
            heading: "Scalar vs vector",
            figure: vectorFigure({
              vectors: [
                { label: "velocity", deg: 20, len: 2.4 },
                { label: "force", deg: 110, len: 2 },
              ],
              resultant: { label: "resultant", deg: 45, len: 2.8 },
              caption: "Vectors have magnitude and direction.",
            }),
            body: "Speed/distance are scalars (magnitude only). Velocity/displacement/acceleration are vectors (magnitude + direction). Average speed = total distance ÷ total time.",
          },
          {
            heading: "Acceleration",
            figure: graphFigure({
              x: [0, 5],
              y: [10, 30],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [5, 30],
                  ],
                  label: "v=u+at",
                },
              ],
              points: [
                { at: [0, 10], label: "u" },
                { at: [5, 30], label: "v" },
              ],
              caption: "Velocity-time gradient gives acceleration.",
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
          figure: graphFigure({
            x: [0, 5],
            y: [0, 30],
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [5, 30],
                ],
                label: "v",
              },
            ],
            points: [
              { at: [0, 10], label: "u=10 m/s" },
              { at: [5, 30], label: "v=30 m/s" },
            ],
            caption: "a=(v-u)/t from the v-t gradient.",
          }),
          problem:
            "A car accelerates from 10 m/s to 30 m/s in 5 s. Find acceleration.",
          solution: "a = (30 − 10)/5 = 20/5 = 4 m/s².",
        },
      },
      questions: [
        {
          id: "olphys-u1-motion-quantities-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m/s" },
              { id: "b", text: "s/m" },
              { id: "c", text: "m/s²" },
              { id: "d", text: "m" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** m/s²",
            commonErrors: ["m/s is velocity."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A runner covers 400 m in 50 s. Calculate average speed.",
          figure: graphFigure({
            x: [0, 50],
            y: [0, 400],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [50, 400],
                ],
                label: "s-t",
              },
            ],
            caption: "Runner: 400 m in 50 s.",
          }),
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
          id: "olphys-u1-motion-quantities-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A cyclist accelerates from rest to 12 m/s in 6 s. Calculate acceleration.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 12],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [6, 12],
                ],
                label: "v-t",
              },
            ],
            caption: "Velocity rises from 0 to 12 m/s in 6 s.",
          }),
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
          id: "olphys-u1-motion-quantities-q4",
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
          id: "olphys-u1-motion-quantities-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a vector quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Displacement" },
              { id: "d", text: "Distance" },
            ],
            correctChoiceId: "c",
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
                working: "\\text{displacement}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Displacement",
            commonErrors: ["Speed is a scalar — velocity is the vector."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A bus travels 240 m in 40 s. Calculate its average speed.",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 6, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "v = s/t." },
            ],
            steps: [
              {
                reasoning: "Apply formula.",
                working: "v = \\frac{240}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "240 \\div 40 = 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 m/s",
            commonErrors: ["Quoting metres instead of m/s."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the difference between speed and velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Speed vs velocity",
                statement: "Speed scalar; velocity vector.",
              },
            ],
            steps: [
              {
                reasoning: "Speed: magnitude only, scalar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Velocity: magnitude + direction, vector.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Speed is distance travelled per unit time and is a scalar; velocity is displacement per unit time and is a vector because it includes direction.",
            commonErrors: [
              "Saying they are the same — velocity needs direction.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car accelerates from 8 m/s to 20 m/s in 3 s. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12\\ \\text{m/s}^2$" },
              { id: "b", text: "$36\\ \\text{m/s}^2$" },
              { id: "c", text: "$4\\ \\text{m/s}^2$" },
              { id: "d", text: "$0.4\\ \\text{m/s}^2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acceleration",
                statement: "a = (v−u)/t = (20−8)/3 = 4 m/s².",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "a = \\frac{20-8}{3} = 4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $4\\ \\text{m/s}^2$",
            commonErrors: ["Dividing 28 by 3 instead of 12 by 3."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cyclist slows from 15 m/s to 5 m/s in 5 s. Calculate the acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "acceleration", answer: -2, unit: "m/s²" }],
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
                reasoning: "a = (5−15)/5.",
                working: "a = \\frac{5-15}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= −2 m/s² (deceleration).",
                working: "\\frac{-10}{5} = -2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-2 m/s²",
            commonErrors: [
              "Giving +2 m/s² — slowing down is negative acceleration.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A train travels 120 km in 1.5 h, then 80 km in 0.5 h. Calculate the average speed for the whole journey.",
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
                reasoning: "Total distance 200 km, total time 2 h.",
                working: "200\\ \\text{km},\\ 2\\ \\text{h}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = 200/2.",
                working: "v = \\frac{200}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 100 km/h with units.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "100 km/h",
            commonErrors: [
              "Averaging the two speeds (80 + 160)/2 — must use totals.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An object moves at constant velocity. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its acceleration is zero" },
              { id: "b", text: "A resultant force acts on it" },
              { id: "c", text: "Its velocity is changing" },
              { id: "d", text: "It is accelerating" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Newton's first law",
                statement:
                  "Constant velocity → zero acceleration → zero resultant force.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta v = 0 \\Rightarrow a = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Its acceleration is zero",
            commonErrors: ["Constant velocity does not mean stationary."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A car accelerates uniformly from rest to 30 m/s in 6 s. Calculate the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 90, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "a = (v−u)/t; s = ut + ½at².",
              },
            ],
            steps: [
              {
                reasoning: "a = (30−0)/6 = 5 m/s².",
                working: "a = \\frac{30-0}{6} = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "s = 0 + ½(5)(36).",
                working: "s = \\frac{1}{2} \\times 5 \\times 36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "s = 90 m.",
                working: "= 90",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90 m",
            commonErrors: ["Forgetting the ½ factor in s = ut + ½at²."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A runner covers the first 100 m of a race at a steady 5 m/s, then covers the remaining 200 m uniformly at an average speed of 20 m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the time taken for the first 100 m.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the average speed for the whole race.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Explain why the average speed is not (5 + 20)/2 = 12.5 m/s.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Speed",
                statement: "v = s/t; average uses totals.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "t = s/v.",
                working: "t = \\frac{100}{5}",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 20 s.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Total distance = 300 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Time for second leg = 200/20 = 10 s; total = 30 s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "v = 300/30.",
                working: "v = \\frac{300}{30}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 10 m/s.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "The two legs take different times.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Must weight by time, not average the speeds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "(5+20)/2 = 12.5 ≠ 10.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 20 s (b) 10 m/s (c) unequal times — must use totals",
            commonErrors: [
              "In (c) averaging the two speeds instead of using total distance/total time.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "km/h only" },
              { id: "b", text: "$\\text{m/s}$" },
              { id: "c", text: "$\\text{m/s}^2$" },
              { id: "d", text: "$\\text{m}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Speed unit", statement: "m/s." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\text{m/s}$",
            commonErrors: ["m/s² is acceleration, not speed."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cyclist accelerates from rest to 8 m/s in 4 s. Calculate the acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "acceleration", answer: 2, unit: "m/s²" }],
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
                reasoning: "a = (8−0)/4.",
                working: "a = \\frac{8-0}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 m/s²",
            commonErrors: ["Using v alone instead of v − u."],
          },
        },
        {
          id: "olphys-u1-motion-quantities-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A runner jogs 400 m around a track and returns to the starting point. Explain why her average velocity for the whole run is zero even though her average speed is not zero.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Velocity vs displacement",
                statement:
                  "Velocity uses displacement (vector); speed uses distance (scalar).",
              },
            ],
            steps: [
              {
                reasoning: "She returns to start → displacement = 0.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average velocity = displacement ÷ time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance = 400 m → average speed > 0.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Velocity = 0 but speed ≠ 0.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Velocity is based on displacement, which is zero for a closed loop, so average velocity is zero; average speed is based on the 400 m distance travelled and is non-zero.",
            commonErrors: ["Confusing distance with displacement."],
          },
        },
      ],
    },
    {
      id: "olphys-u1-motion-graphs",
      title: "Motion graphs",
      skill: "Interpret and sketch distance-time and velocity-time graphs.",
      lesson: {
        sections: [
          {
            heading: "Distance-time graph",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 50],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [5, 25],
                    [10, 50],
                  ],
                  label: "distance",
                },
              ],
              caption: "Gradient = speed.",
            }),
            body: "- Gradient = **speed**.\n- Horizontal line = stationary.\n- Steeper = faster.\n- Curve = changing speed.",
          },
          {
            heading: "Velocity-time graph",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 20],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [10, 20],
                  ],
                  label: "velocity",
                },
              ],
              caption: "Gradient = acceleration; area = distance.",
            }),
            body: "- Gradient = **acceleration**.\n- Horizontal line = constant velocity.\n- Area under line = **distance**.\n- Below axis = negative velocity (opposite direction).",
          },
          {
            heading: "Sketching",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 20],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 8],
                    [10, 8],
                  ],
                  label: "steady then constant",
                },
                {
                  kind: "points",
                  points: [
                    [0, 4],
                    [4, 12],
                    [10, 4],
                  ],
                  label: "speed up then slow",
                },
              ],
              caption: "Compare distance-time and velocity-time sketches.",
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
          figure: graphFigure({
            x: [0, 5],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 20],
                ],
                label: "v",
              },
            ],
            points: [{ at: [5, 20], label: "v=20 m/s" }],
            caption: "Area under v-t = distance travelled.",
          }),
          problem:
            "On a velocity-time graph, what does the area under the line represent?",
          solution: "Distance travelled — area = velocity × time.",
        },
      },
      questions: [
        {
          id: "olphys-u1-motion-graphs-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance-time graph, what does the gradient represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acceleration" },
              { id: "b", text: "Distance" },
              { id: "c", text: "Time" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Speed",
            commonErrors: ["Acceleration is on v-t graph."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q2",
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
          id: "olphys-u1-motion-graphs-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A velocity-time graph shows velocity increasing from 0 to 20 m/s over 4 s, then constant for 6 s. Calculate total distance.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [4, 20],
                  [10, 20],
                ],
                label: "v",
              },
            ],
            caption: "Accelerate for 4 s, then constant velocity.",
          }),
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
          id: "olphys-u1-motion-graphs-q4",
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
          id: "olphys-u1-motion-graphs-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance–time graph, what does a horizontal line represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Deceleration" },
              { id: "b", text: "Acceleration" },
              { id: "c", text: "Constant speed" },
              { id: "d", text: "Stationary" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement:
                  "Horizontal line = no change in distance = stationary.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{horizontal} \\Rightarrow \\text{stationary}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Stationary",
            commonErrors: ["Constant speed needs a sloping straight line."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "On a distance–time graph a straight line passes through (0, 0) and (5 s, 30 m). Calculate the speed.",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 6, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "d-t gradient",
                statement: "Gradient = speed = Δdistance/Δtime.",
              },
            ],
            steps: [
              {
                reasoning: "Gradient = 30/5.",
                working: "\\frac{30}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 m/s",
            commonErrors: ["Using time/distance instead of distance/time."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what the area under a velocity–time graph represents.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area = distance travelled.",
              },
            ],
            steps: [
              {
                reasoning: "Area = distance travelled.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete statement.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The area under a velocity–time graph represents the distance travelled.",
            commonErrors: ["Gradient gives acceleration, not area."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does the gradient of a velocity–time graph represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Distance" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Acceleration",
            commonErrors: ["Speed is the gradient of a d-t graph."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A velocity–time graph shows a car accelerating uniformly from 0 to 10 m/s in 2 s, then travelling at 10 m/s for 8 s. Calculate the total distance.",
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 90, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area = distance; split into shapes.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle: ½×2×10 = 10 m.",
                working: "\\frac{1}{2} \\times 2 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rectangle: 10×8 = 80 m.",
                working: "10 \\times 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 90 m.",
                working: "10 + 80 = 90",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90 m",
            commonErrors: [
              "Using a rectangle for the accelerating section instead of a triangle.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Describe the shape of a distance–time graph for an object accelerating uniformly from rest.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement:
                  "Uniform acceleration → curve with increasing gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Curve, not a straight line.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gradient increases with time (speed increasing).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Curves upward away from time axis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A curve starting at the origin whose gradient (speed) steadily increases — it bends upward.",
            commonErrors: [
              "Drawing a straight line — that would be constant speed.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A distance–time graph shows a horizontal line at 50 m. What is the object doing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Moving at constant speed" },
              { id: "b", text: "Accelerating" },
              { id: "c", text: "Returning to the start" },
              { id: "d", text: "Stationary, 50 m from the start" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Horizontal = distance not changing.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{horizontal} \\Rightarrow \\text{stationary}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Stationary, 50 m from the start",
            commonErrors: [
              "Thinking any motion shows a sloping line — horizontal means not moving.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "On a velocity–time graph, velocity decreases uniformly from 20 m/s to 0 in 4 s. Calculate the distance travelled.",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 20],
                  [4, 0],
                ],
                label: "v",
              },
            ],
            caption: "Uniform deceleration from 20 m/s to rest.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 40, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area of triangle = distance.",
              },
            ],
            steps: [
              {
                reasoning: "Average velocity = 10 m/s.",
                working: "\\frac{20+0}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "s = ½×4×20.",
                working: "\\frac{1}{2} \\times 4 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 40 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "40 m",
            commonErrors: ["Using 20×4 = 80 m — ignores deceleration."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A velocity–time graph for a lift shows: velocity rises uniformly from 0 to 2 m/s in the first 3 s, stays at 2 m/s for the next 5 s, then falls uniformly to 0 in the final 2 s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration during the first 3 s.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the total distance travelled.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Describe the lift's motion between t = 3 s and t = 8 s.",
              marks: 3,
            },
          ],
          response: { type: "open" },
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
                part: "a",
                reasoning: "a = Δv/Δt = 2/3.",
                working: "a = \\frac{2-0}{3}",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 0.67 m/s².", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "First triangle: ½×3×2 = 3 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rectangle: 2×5 = 10 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Final triangle: ½×2×2 = 2 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Total = 15 m.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Constant velocity of 2 m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Zero acceleration (horizontal line).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Moving upward at steady speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.67 m/s² (b) 15 m (c) constant 2 m/s upward, zero acceleration",
            commonErrors: [
              "In (b) missing one of the three sections of the graph.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which feature of a velocity–time graph gives the acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Area under the line" },
              { id: "b", text: "Highest point reached" },
              { id: "c", text: "Gradient" },
              { id: "d", text: "Value at t = 0" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient = acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradient} = \\frac{\\Delta v}{\\Delta t} = a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Gradient",
            commonErrors: ["Area gives distance, not acceleration."],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "On a distance–time graph, an object moves 12 m in the first 3 s at constant speed, then 12 m in the next 2 s at a higher constant speed. Calculate the total distance and the average speed.",
          response: {
            type: "numeric",
            parts: [
              { label: "distance", answer: 24, unit: "m" },
              { label: "average speed", answer: 4.8, unit: "m/s" },
            ],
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
                reasoning: "Total distance = 12 + 12 = 24 m; total time = 5 s.",
                working: "12 + 12 = 24\\ \\text{m},\\ 3 + 2 = 5\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = 24/5.",
                working: "v = \\frac{24}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4.8 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "24 m and 4.8 m/s",
            commonErrors: [
              "Averaging the two speeds — must use total distance/total time.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-graphs-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between what a distance–time graph and a velocity–time graph show about acceleration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphs",
                statement:
                  "d-t: gradient = speed; v-t: gradient = acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "d-t gradient gives speed only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v-t gradient gives acceleration directly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Area under v-t gives distance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude v-t is more informative.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A distance–time graph only gives speed via its gradient; a velocity–time graph gives acceleration via its gradient and distance via its area, so it shows acceleration directly.",
            commonErrors: ["Saying d-t gradient gives acceleration."],
          },
        },
        {
          id: "cieolp-u1-motion-graphs-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a velocity-time graph for a cyclist. (a) Calculate the acceleration during the first 5 s. (b) Calculate the total distance travelled. (c) Calculate the average speed for the whole journey.",
          figure: graphFigure({
            x: [0, 15],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 20],
                  [15, 20],
                ],
                label: "v",
              },
            ],
            points: [
              { at: [5, 20], label: "20 m/s" },
              { at: [15, 20], label: "constant" },
            ],
            caption: "Velocity-time graph for the cyclist.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Motion graphs",
                statement:
                  "$a$ = gradient of $v$-$t$; distance = area; average speed = total distance / total time.",
              },
            ],
            steps: [
              {
                reasoning: "Read $u=0$, $v=20$ m/s and $t=5$ s from the graph.",
                working: "u = 0,\\ v = 20\\ \\text{m/s},\\ t = 5\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $a=(v-u)/t$.",
                working: "a = \\frac{20-0}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate acceleration and area under the graph.",
                working:
                  "a = 4\\ \\text{m/s}^2;\\ s = \\frac{1}{2}\\times5\\times20 + 20\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State distance and average speed with units.",
                working:
                  "s = 250\\ \\text{m},\\ v_{avg} = \\frac{250}{15} = 16.7\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4$ m/s² (b) $250$ m (c) $16.7$ m/s",
            commonErrors: [
              "Using the final velocity as average speed without finding the area.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u1-motion-notes",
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

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  motionGraph,
  projectileFigure,
  vtFromSegments,
} from "../figures.ts";

export const lesson111: Lesson = {
  id: "cial-p-u1-lesson-1-1",
  code: "1-1",
  title: "Kinematics",
  goal: "I CAN use suvat equations and interpret motion graphs.",
  standards: ["9702 2: kinematics"],
  vocabulary: [
    {
      term: "Displacement",
      definition: "Distance in a stated direction — vector.",
    },
    {
      term: "Velocity",
      definition: "Rate of change of displacement — $v = s/t$.",
    },
    {
      term: "Acceleration",
      definition: "Rate of change of velocity — $a = v/t$.",
    },
    {
      term: "Uniform acceleration",
      definition: "Constant acceleration — suvat equations apply.",
    },
    {
      term: "Projectile",
      definition: "Object moving under gravity only after launch.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u1-suvat",
      title: "SUVAT equations",
      skill: "Select and apply the correct kinematic equation.",
      lesson: {
        sections: [
          {
            heading: "The five equations",
            figure: acctTable(
              ["Equation", "Variables it links"],
              [
                [
                  "$v = u + at$",
                  "final velocity, initial velocity, acceleration, time",
                ],
                [
                  "$s = ut + \\frac{1}{2}at^2$",
                  "displacement without final velocity",
                ],
                ["$v^2 = u^2 + 2as$", "velocity and displacement, no time"],
                ["$s = \\frac{u+v}{2}t$", "displacement via average velocity"],
                [
                  "$s = vt - \\frac{1}{2}at^2$",
                  "displacement from final velocity",
                ],
              ],
              {
                title: "SUVAT equations — uniform acceleration only",
                caption: "Pick the equation matching the known variables.",
              },
            ),
            body: "For uniform acceleration: $v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s = \\frac{u+v}{2}t$, $s = vt - \\frac{1}{2}at^2$. Choose based on which variables are known/given. SI units throughout.",
          },
          {
            heading: "Free fall and projectiles",
            figure: projectileFigure({
              speed: 20,
              angleDeg: 30,
              caption:
                "Launch at angle $\\theta$: $v_x = v\\cos\\theta$ stays constant, $v_y = v\\sin\\theta$ is reduced by $g$.",
            }),
            body: "Free fall: $a = g = 9.81\\ m\\ s^{-2}$ downward, $u$ may be zero. Projectiles: horizontal motion constant velocity, vertical motion uniform acceleration $g$ — solve separately then combine. Time of flight depends only on vertical component.",
          },
          {
            heading: "Graph interpretation",
            figure: vtFromSegments({
              segments: [
                { t: [0, 4], v: [0, 16] },
                { t: [4, 9], v: 16 },
              ],
              marks: [
                { at: [2, 8], label: "gradient = a" },
                { at: [6.5, 12], label: "area = s" },
              ],
              caption:
                "v–t graph: gradient gives acceleration, area under the line gives displacement.",
            }),
            body: "Displacement–time: gradient = velocity. Velocity–time: gradient = acceleration, area = displacement. Acceleration–time: area = change in velocity. Curved lines indicate changing acceleration — suvat no longer applies.",
          },
        ],
        keyFormulas: [
          {
            name: "SUVAT",
            statement: "$v=u+at;\\ s=ut+\\tfrac12 at^2;\\ v^2=u^2+2as$",
          },
          { name: "g", statement: "$g = 9.81\\ m\\ s^{-2}$ downward" },
        ],
        workedExample: {
          problem:
            "A car accelerates from rest at $2\\ m\\ s^{-2}$ for 10 s. Find final velocity and distance.",
          figure: vtFromSegments({
            segments: [{ t: [0, 10], v: [0, 20] }],
            marks: [
              { at: [5, 10], label: "gradient = 2 m s⁻²" },
              { at: [5, 5], label: "area = 100 m" },
            ],
            caption:
              "v–t triangle: $v = at$ gives 20 m/s; area $\\frac12 \\times 10 \\times 20$ gives 100 m.",
          }),
          solution:
            "$v = 0 + 2 \\times 10 = 20\\ m\\ s^{-1}$. $s = \\frac{1}{2} \\times 2 \\times 10^2 = 100\\ m$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-sk-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ball is dropped from rest. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1\\ m\\ s^{-2}$ downward" },
              { id: "b", text: "$9.81\\ m\\ s^{-2}$ downward" },
              { id: "c", text: "$9.81\\ m\\ s^{-2}$ upward" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Free fall",
                statement: "All objects accelerate at g = 9.81 m/s² downward.",
              },
            ],
            steps: [
              {
                reasoning: "Dropped ball accelerates downward at g.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9.81\\ m\\ s^{-2}$ downward",
          },
        },
        {
          id: "cial-p-u1-sk-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A car travels at constant $20\\ m\\ s^{-1}$ for 5 s, then accelerates at $2\\ m\\ s^{-2}$ for 4 s. Calculate total displacement.",
          figure: vtFromSegments({
            segments: [
              { t: [0, 5], v: 20 },
              { t: [5, 9], v: [20, 28] },
            ],
            caption:
              "v–t: constant 20 m/s then uniform acceleration to 28 m/s.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Kinematics",
                statement:
                  "s = vt for constant velocity; suvat for acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "First stage: $s_1 = 20 \\times 5 = 100\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second stage: $s_2 = ut + \\frac12 at^2 = 20(4) + \\frac12(2)(16) = 96\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total $= 100 + 96 = 196\\ m$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$196\\ m$",
          },
        },
        {
          id: "cial-p-u1-sk-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A projectile is launched at $20\\ m\\ s^{-1}$ at $30°$ to the horizontal. Find its initial horizontal and vertical velocity components.",
          figure: projectileFigure({
            speed: 20,
            angleDeg: 30,
            caption:
              "Resolve $v$ into $v_x = v\\cos\\theta$ and $v_y = v\\sin\\theta$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Resolution",
                statement: "$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "$v_x = 20\\cos 30° = 17.3\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_y = 20\\sin 30° = 10\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both components correct.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Horizontal constant, vertical affected by g.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$v_x = 17.3$, $v_y = 10\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-sk-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Kinematics.",
          parts: [
            {
              label: "a",
              prompt: "State the three SUVAT equations.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "A stone falls from a cliff. Given $u = 0$, find $s$ after 3 s ($g = 9.81$).",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "What does the gradient of a velocity–time graph represent?",
              marks: 1,
            },
            {
              label: "d",
              prompt: "A projectile's horizontal velocity is constant. Why?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Kinematics",
                statement: "SUVAT applies to uniform acceleration only.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$v = u+at;\\ s = ut + \\frac12 at^2;\\ v^2 = u^2 + 2as$.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$s = \\frac12 \\times 9.81 \\times 9 = 44.1\\ m$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Acceleration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "No horizontal force acts after launch.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Newton's first law — constant velocity.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Only gravity acts (vertically).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 3 equations (b) 44.1 m (c) acceleration (d) no horizontal force",
          },
        },
        {
          id: "cial-p-u1-sk-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A car accelerates uniformly from $5\\ m\\ s^{-1}$ to $15\\ m\\ s^{-1}$ in 4 s. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.5\\ m\\ s^{-2}$" },
              { id: "b", text: "$3.75\\ m\\ s^{-2}$" },
              { id: "c", text: "$40\\ m\\ s^{-2}$" },
              { id: "d", text: "$10\\ m\\ s^{-2}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SUVAT",
                statement: "$a = (v-u)/t$ for uniform acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "$a = (15-5)/4 = 2.5\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.5\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-sk-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A train decelerates uniformly from $30\\ m\\ s^{-1}$ to rest in 12 s. Calculate the stopping distance.",
          figure: vtFromSegments({
            segments: [{ t: [0, 12], v: [30, 0] }],
            marks: [{ at: [6, 14], label: "area = stopping distance" }],
            caption:
              "Uniform deceleration: v–t is a straight line from 30 to 0 m/s.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "stopping distance", answer: 180, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SUVAT",
                statement: "$s = \\frac{(u+v)}{2}t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use average velocity: $s = \\frac{(30+0)}{2} \\times 12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$s = 15 \\times 12 = 180\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance = 180 m in direction of travel.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$s = 180\\ m$",
          },
        },
        {
          id: "cial-p-u1-sk-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ball is thrown vertically upward at $12\\ m\\ s^{-1}$. Calculate the time taken to reach its maximum height. Take $g = 9.81\\ m\\ s^{-2}$.",
          response: {
            type: "numeric",
            parts: [
              { label: "time", answer: 1.22, unit: "s", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SUVAT",
                statement: "At maximum height $v=0$; $v=u+at$.",
              },
            ],
            steps: [
              {
                reasoning: "$0 = 12 - 9.81t$ → $t = 12/9.81$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$t = 1.22\\ s$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$t = 1.22\\ s$",
          },
        },
        {
          id: "cial-p-u1-sk-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which SUVAT equation relates $v$, $u$, $a$ and $s$ but not $t$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$s = \\frac{u+v}{2}t$" },
              { id: "b", text: "$v = u + at$" },
              { id: "c", text: "$v^2 = u^2 + 2as$" },
              { id: "d", text: "$s = ut + \\frac{1}{2}at^2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SUVAT",
                statement: "$v^2=u^2+2as$ has no $t$.",
              },
            ],
            steps: [
              {
                reasoning: "Only $v^2=u^2+2as$ excludes time.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v^2 = u^2 + 2as$",
          },
        },
        {
          id: "cial-p-u1-sk-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A projectile is launched at $20\\ m\\ s^{-1}$ at $45°$ above the horizontal. Calculate the time of flight. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: projectileFigure({
            speed: 20,
            angleDeg: 45,
            caption:
              "Time of flight depends only on the vertical component $v_y$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Projectiles",
                statement:
                  "Vertical motion only determines time of flight: $t = 2u_y/g$.",
              },
            ],
            steps: [
              {
                reasoning: "$u_y = 20\\sin 45° = 14.1\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$t = 2 \\times 14.1/9.81 = 2.88\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Time of flight = 2.88 s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$t = 2.88\\ s$",
          },
        },
        {
          id: "cial-p-u1-sk-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An object falls from rest under gravity. Calculate how far it falls during the third second of its motion. Take $g = 9.81\\ m\\ s^{-2}$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "distance fallen in third second",
                answer: 24.5,
                unit: "m",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Free fall",
                statement:
                  "$s = \\frac12 gt^2$; distance in nth second = $s(n)-s(n-1)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distance in 3 s: $\\frac12 \\times 9.81 \\times 9 = 44.1\\ m$; in 2 s: $19.6\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Third second distance $= 44.1 - 19.6 = 24.5\\ m$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 24.5 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$24.5\\ m$",
          },
        },
        {
          id: "cial-p-u1-sk-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a velocity–time graph, a horizontal straight line represents:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A stationary object" },
              { id: "b", text: "Deceleration" },
              { id: "c", text: "Constant velocity (zero acceleration)" },
              { id: "d", text: "Uniform acceleration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t graph",
                statement: "Horizontal line = constant v = zero acceleration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zero gradient → zero acceleration → constant velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Constant velocity",
          },
        },
        {
          id: "cial-p-u1-sk-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car travels 100 m at a steady $20\\ m\\ s^{-1}$ and then 100 m at a steady $10\\ m\\ s^{-1}$. Calculate the average speed for the whole journey.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Average speed",
                statement:
                  "$v_{avg} = \\text{total distance}/\\text{total time}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Times: $t_1 = 100/20 = 5\\ s$, $t_2 = 100/10 = 10\\ s$; total $t = 15\\ s$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Total distance = 200 m.", marks: 1, markCode: "M" },
              {
                reasoning: "$v_{avg} = 200/15 = 13.3\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Average speed = 13.3 m/s (not 15 m/s — time-weighted).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v_{avg} = 13.3\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-sk-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a vector quantity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Speed" },
              { id: "c", text: "Displacement" },
              { id: "d", text: "Distance" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Vectors",
                statement: "Vectors have magnitude and direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Displacement has direction; the others are scalars.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Displacement",
          },
        },
        {
          id: "cial-p-u1-sk-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "A cyclist accelerates uniformly from rest at $1.5\\ m\\ s^{-2}$ for 8 s and then continues at constant velocity for 4 s. Calculate the total distance travelled.",
          figure: vtFromSegments({
            segments: [
              { t: [0, 8], v: [0, 12] },
              { t: [8, 12], v: 12 },
            ],
            caption: "v reaches 12 m/s after 8 s, then stays constant for 4 s.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "total distance", answer: 96, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SUVAT",
                statement: "$s = ut + \\frac12 at^2$; then $s = vt$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First stage: $s_1 = \\frac12 \\times 1.5 \\times 64 = 48\\ m$; velocity reached $v = 1.5 \\times 8 = 12\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second stage: $s_2 = 12 \\times 4 = 48\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total $= 48 + 48 = 96\\ m$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$s = 96\\ m$",
          },
        },
        {
          id: "cial-p-u1-sk-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why the horizontal velocity of a projectile remains constant throughout its flight when air resistance is neglected.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's first law",
                statement:
                  "No horizontal force → constant horizontal velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After launch, no horizontal force acts on the projectile.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "By Newton's first law the horizontal velocity stays constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only gravity acts, and it is vertical.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "No horizontal force → constant horizontal velocity",
          },
        },
        {
          id: "cial-p-u1-sk-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Kinematics — extended question.",
          parts: [
            {
              label: "a",
              prompt: "State two of the SUVAT equations.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A stone is dropped from a cliff 20 m high. Calculate the time taken to reach the ground. Take $g = 9.81\\ m\\ s^{-2}$.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State what the area under a velocity–time graph represents.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "A car accelerates uniformly from rest to $30\\ m\\ s^{-1}$ in 6 s. Calculate the distance travelled.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Kinematics",
                statement: "SUVAT applies to uniform acceleration only.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any two of $v=u+at$; $s=ut+\\frac12at^2$; $v^2=u^2+2as$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$s=\\frac12gt^2$ → $t=\\sqrt{2s/g}=\\sqrt{40/9.81}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$t=2.02\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Time = 2.02 s.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Displacement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Acceleration $a = 30/6 = 5\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$s = \\frac12 \\times 5 \\times 36 = 90\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Distance = 90 m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) two equations (b) 2.02 s (c) displacement (d) 90 m",
          },
        },
      ],
    },
    {
      id: "cial-p-u1-graphs",
      title: "Motion graphs",
      skill:
        "Interpret displacement, velocity and acceleration graphs including areas and gradients.",
      lesson: {
        sections: [
          {
            heading: "Gradient and area",
            figure: vtFromSegments({
              segments: [
                { t: [0, 6], v: 12 },
                { t: [6, 10], v: [12, 20] },
              ],
              marks: [
                { at: [3, 8], label: "area" },
                { at: [8, 18], label: "area" },
              ],
              caption:
                "v–t graph: gradient = acceleration, area = displacement (rectangle + trapezium here).",
            }),
            body: "s–t graph: gradient = velocity, flat = stationary. v–t graph: gradient = acceleration, area under = displacement. a–t graph: area = change in velocity. Curved v–t → changing acceleration.",
          },
          {
            heading: "Common shapes",
            figure: motionGraph({
              x: [0, 8],
              y: [0, 120],
              xLabel: "t / s",
              yLabel: "s / m",
              points: [
                [0, 0],
                [1, 2],
                [2, 8],
                [3, 18],
                [4, 32],
                [5, 50],
                [6, 70],
                [7, 90],
                [8, 110],
              ],
              caption:
                "s–t: curve while accelerating (gradient increasing), straight line at constant velocity.",
            }),
            body: "Constant velocity: straight line on s–t, horizontal line on v–t. Uniform acceleration: curve on s–t, straight line on v–t. Stationary: horizontal line on s–t, zero on v–t. Negative slope = deceleration or backward motion.",
          },
          {
            heading: "Reading graphs",
            figure: vtFromSegments({
              segments: [
                { t: [0, 4], v: 10 },
                { t: [4, 8], v: [10, 0] },
              ],
              marks: [
                { at: [2, 5], label: "s₁ = 40 m" },
                { at: [6, 4], label: "s₂ = 20 m" },
              ],
              caption:
                "Displacement from v–t = sum of areas; gradient = acceleration in each section.",
            }),
            body: "For displacement from v–t: calculate area (rectangle + triangle). For acceleration from v–t: gradient at point or overall. For velocity from s–t: gradient. Always state direction (+/-) for vectors.",
          },
        ],
        keyFormulas: [
          {
            name: "v–t area",
            statement: "Area under v–t graph = displacement",
          },
          { name: "s–t gradient", statement: "Gradient of s–t = velocity" },
        ],
        workedExample: {
          problem:
            "A v–t graph shows velocity rising from 0 to 20 m/s over 10 s then constant. What is displacement?",
          figure: vtFromSegments({
            segments: [
              { t: [0, 10], v: [0, 20] },
              { t: [10, 20], v: 20 },
            ],
            marks: [
              { at: [5, 9], label: "100 m" },
              { at: [15, 14], label: "200 m" },
            ],
            caption:
              "Area under v–t = triangle $\\frac12 \\times 10 \\times 20$ + rectangle $10 \\times 20$.",
          }),
          solution:
            "Area = triangle $\\frac12 \\times 10 \\times 20 = 100\\ m$ + rectangle $10 \\times 20 = 200\\ m$ = $300\\ m$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-mg-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the area under a velocity–time graph represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy" },
              { id: "b", text: "Force" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Displacement" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t graph",
                statement: "Area = displacement.",
              },
            ],
            steps: [
              {
                reasoning: "Area under v–t = displacement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Displacement",
          },
        },
        {
          id: "cial-p-u1-mg-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A car accelerates uniformly from 10 to 30 m/s in 5 s. Sketch/describe the v–t graph and find displacement.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t graph",
                statement:
                  "Straight line gradient = acceleration; area = displacement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Straight line from (0,10) to (5,30) — uniform acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Area = trapezium $\\frac{(10+30)}{2} \\times 5 = 100\\ m$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Displacement = 100 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$100\\ m$",
          },
        },
        {
          id: "cial-p-u1-mg-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "On an s–t graph, what does a horizontal line mean? What does a curved line mean?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s–t graph",
                statement: "Gradient=velocity; curve=changing velocity.",
              },
            ],
            steps: [
              {
                reasoning: "Horizontal line: zero gradient → stationary.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Straight sloped line: constant velocity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Curved line: changing velocity/acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gradient at any point gives instantaneous velocity.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Flat=stationary; curve=changing velocity",
          },
        },
        {
          id: "cial-p-u1-mg-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Motion graphs.",
          parts: [
            {
              label: "a",
              prompt: "What does the gradient of an s–t graph give?",
              marks: 1,
            },
            {
              label: "b",
              prompt: "What does the area under a v–t graph give?",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Describe the v–t graph for uniform acceleration from rest.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A v–t graph shows constant 15 m/s for 4 s then 0 for 2 s. Find total displacement.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Graph analysis",
                statement: "Gradient and area give kinematic quantities.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Velocity.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Displacement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Straight line from origin with positive gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gradient = acceleration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "First stage: $15 \\times 4 = 60\\ m$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Second stage: $0 \\times 2 = 0\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Total = 60 m.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) velocity (b) displacement (c) straight line (d) 60 m",
          },
        },
        {
          id: "cial-p-u1-mg-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a displacement–time graph, the gradient represents:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy" },
              { id: "b", text: "Acceleration" },
              { id: "c", text: "Velocity" },
              { id: "d", text: "Force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s–t graph",
                statement: "Gradient of s–t = velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gradient of displacement–time graph gives velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Velocity",
          },
        },
        {
          id: "cial-p-u1-mg-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "An object accelerates uniformly from rest. Its velocity–time graph is a straight line through the origin reaching $12\\ m\\ s^{-1}$ after 4 s. Find the displacement.",
          figure: vtFromSegments({
            segments: [{ t: [0, 4], v: [0, 12] }],
            marks: [{ at: [2, 5], label: "triangle area" }],
            caption:
              "Uniform acceleration from rest: displacement = area of triangle.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "displacement", answer: 24, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t area",
                statement:
                  "Area under v–t graph = displacement; triangle area $\\frac12 \\times base \\times height$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Displacement = area of triangle: $\\frac12 \\times 4 \\times 12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$s = 24\\ m$.", marks: 1, markCode: "M" },
              { reasoning: "Displacement = 24 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$s = 24\\ m$",
          },
        },
        {
          id: "cial-p-u1-mg-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A velocity–time graph shows a velocity constant at $8\\ m\\ s^{-1}$ for 3 s, then rising linearly to $20\\ m\\ s^{-1}$ over 4 s. Find the total displacement.",
          figure: vtFromSegments({
            segments: [
              { t: [0, 3], v: 8 },
              { t: [3, 7], v: [8, 20] },
            ],
            marks: [
              { at: [1.5, 4], label: "rectangle" },
              { at: [5, 18], label: "trapezium" },
            ],
            caption: "Total displacement = rectangle area + trapezium area.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "total displacement", answer: 80, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t area",
                statement: "Displacement = rectangle area + trapezium area.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rectangle: $8 \\times 3 = 24\\ m$; trapezium: $\\frac{(8+20)}{2} \\times 4 = 56\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total area $= 24 + 56 = 80\\ m$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Displacement = 80 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$s = 80\\ m$",
          },
        },
        {
          id: "cial-p-u1-mg-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The area under an acceleration–time graph represents:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Total distance" },
              { id: "c", text: "Displacement" },
              { id: "d", text: "Change in velocity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "a–t graph",
                statement: "Area under a–t = change in velocity.",
              },
            ],
            steps: [
              {
                reasoning: "Area under a–t graph gives change in velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Change in velocity",
          },
        },
        {
          id: "cial-p-u1-mg-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the displacement–time graph for an object that starts at rest, accelerates uniformly for 5 s, then continues at constant velocity for 5 s.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "s–t shape",
                statement:
                  "Gradient = velocity: curve while accelerating, straight line at constant velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First 5 s: curve with increasing gradient (velocity rising).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Curve starts horizontal (v = 0) and steepens.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second 5 s: straight line of constant positive gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gradient at end equals final velocity; displacement always increases.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Curve then straight line",
          },
        },
        {
          id: "cial-p-u1-mg-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A particle's velocity–time graph consists of a horizontal line at $+6\\ m\\ s^{-1}$ for 2 s, followed by a horizontal line at $-4\\ m\\ s^{-1}$ for 3 s. Find its displacement and the total distance travelled.",
          figure: vtFromSegments({
            segments: [
              { t: [0, 2], v: 6 },
              { t: [2, 5], v: -4 },
            ],
            marks: [
              { at: [1, 3], label: "+12 m" },
              { at: [3.5, -2], label: "−12 m" },
            ],
            caption:
              "Area above axis is + displacement; below axis is − displacement.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "displacement", answer: 0, unit: "m" },
              { label: "total distance", answer: 24, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t areas",
                statement:
                  "Area above axis = + displacement; below axis = − displacement; distance uses |v|.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Area 1 $= +6 \\times 2 = +12\\ m$; area 2 $= -4 \\times 3 = -12\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Displacement $= 12 - 12 = 0\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance $= 12 + 12 = 24\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Displacement can be zero even though distance is non-zero.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Displacement = 0 m; distance = 24 m",
          },
        },
        {
          id: "cial-p-u1-mg-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A horizontal straight line on an acceleration–time graph means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing acceleration" },
              { id: "b", text: "The object is stationary" },
              { id: "c", text: "Uniform acceleration" },
              { id: "d", text: "Constant velocity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "a–t graph",
                statement:
                  "Constant a-level on a–t = constant acceleration; zero line = zero acceleration = constant velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A horizontal line on an a–t graph means zero acceleration, i.e. constant velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Constant velocity",
          },
        },
        {
          id: "cial-p-u1-mg-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "An object accelerates uniformly from rest to $16\\ m\\ s^{-1}$ in 4 s, then travels at constant velocity for 6 s. Find the total displacement.",
          response: {
            type: "numeric",
            parts: [{ label: "total displacement", answer: 128, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t area",
                statement: "Triangle + rectangle areas under v–t graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Triangle: $\\frac12 \\times 4 \\times 16 = 32\\ m$; rectangle: $16 \\times 6 = 96\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total $= 32 + 96 = 128\\ m$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Displacement = 128 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$s = 128\\ m$",
          },
        },
        {
          id: "cial-p-u1-mg-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "On a velocity–time graph the velocity rises steadily from $5\\ m\\ s^{-1}$ to $25\\ m\\ s^{-1}$ in 4 s. Calculate the acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "acceleration", answer: 5, unit: "m s^-2" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t gradient",
                statement:
                  "Gradient of v–t = acceleration $= \\Delta v / \\Delta t$.",
              },
            ],
            steps: [
              {
                reasoning: "$a = (25 - 5)/4 = 20/4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$a = 5\\ m\\ s^{-2}$.", marks: 1, markCode: "M" },
              { reasoning: "Acceleration = 5 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a = 5\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-mg-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a velocity–time graph, the line dips below the time axis. This indicates that the object:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Has returned to its starting point" },
              { id: "b", text: "Is accelerating" },
              {
                id: "c",
                text: "Is moving in the opposite direction with negative velocity",
              },
              { id: "d", text: "Has zero velocity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t sign",
                statement:
                  "Negative v on graph = motion opposite to chosen positive direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Below the axis v is negative — motion in the negative direction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Moving in the opposite direction",
          },
        },
        {
          id: "cial-p-u1-mg-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Motion graph analysis.",
          parts: [
            {
              label: "a",
              prompt: "State what the gradient of a velocity–time graph gives.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A v–t graph shows velocity rising uniformly from 0 to $10\\ m\\ s^{-1}$ in 5 s, then constant for 5 s. Calculate the displacement.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Describe the corresponding s–t graph.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why the suvat equations cannot be applied to a curved v–t graph.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Graph analysis",
                statement:
                  "Gradient = a, area = s; curves mean non-uniform acceleration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acceleration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Triangle: $\\frac12 \\times 5 \\times 10 = 25\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rectangle: $10 \\times 5 = 50\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Total $= 25 + 50 = 75\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Displacement = 75 m.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Curve with decreasing gradient for first 5 s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Then straight line with constant gradient for last 5 s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Curved v–t means acceleration is changing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Suvat requires uniform (constant) acceleration.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) acceleration (b) 75 m (c) curve then straight line (d) a not constant",
          },
        },
        {
          id: "cial-p-u1-mg-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about an s–t graph is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The area under the graph gives velocity" },
              {
                id: "b",
                text: "A straight line through the origin represents uniform acceleration",
              },
              { id: "c", text: "A curve always represents deceleration" },
              {
                id: "d",
                text: "A straight line with constant gradient represents uniform velocity",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s–t graph",
                statement:
                  "Constant gradient = constant velocity; horizontal = stationary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant gradient on s–t = constant velocity; horizontal = stationary; curve = changing velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Constant gradient = uniform velocity",
          },
        },
        {
          id: "ciealp-u1-kinematics-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The velocity–time graph shown describes the motion of a cyclist. Use the graph to calculate (a) the acceleration during the first 6 s, and (b) the total distance travelled in the 16 s shown.",
          figure: vtFromSegments({
            segments: [
              { t: [0, 6], v: [4, 16] },
              { t: [6, 16], v: 16 },
            ],
            marks: [
              { at: [3, 8], label: "a = ?" },
              { at: [11, 12], label: "s = ?" },
            ],
            caption:
              "v rises uniformly from 4 to 16 m/s in 6 s, then stays at 16 m/s for 10 s.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "acceleration", answer: 2, unit: "m s^-2" },
              { label: "total distance", answer: 220, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "v–t graph",
                statement:
                  "Gradient = acceleration; area under graph = displacement.",
              },
            ],
            steps: [
              {
                reasoning: "Acceleration = gradient = $(16 - 4)/6 = 12/6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$a = 2\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Trapezium area: $\\frac{(4+16)}{2} \\times 6 = 60\\ m$; rectangle: $16 \\times 10 = 160\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total distance $= 60 + 160 = 220\\ m$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = 2\\ m\\ s^{-2}$; distance $= 220\\ m$",
            commonErrors: [
              "Using $16 \\times 16$ for the whole area instead of splitting into trapezium + rectangle.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u1-kinematics-notes",
      title: "Kinematics — revision notes",
      summary: "SUVAT equations, free fall, projectiles and motion graphs.",
      sections: [
        {
          heading: "SUVAT",
          body: "$v=u+at$, $s=ut+\\frac12at^2$, $v^2=u^2+2as$. Uniform acceleration only. Free fall: $a=g=9.81\\ m\\ s^{-2}$. Projectiles: horizontal constant, vertical accelerated — solve separately.",
        },
        {
          heading: "Graphs",
          body: "s–t: gradient=velocity. v–t: gradient=acceleration, area=displacement. a–t: area=Δv. Straight lines = constant rate; curves = changing.",
        },
        {
          heading: "Exam checklist",
          body: "Check sign conventions (up positive). For projectiles resolve velocity first, treat axes independently.",
        },
      ],
    },
  ],
};

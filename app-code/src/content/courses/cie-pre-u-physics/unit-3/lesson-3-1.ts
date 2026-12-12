import type { Lesson } from "../../../types.ts";
import {
  forceDiagram,
  geo,
  graphFigure,
  inclinedPlaneFigure,
  labeledFigure,
  pendulumFigure,
  solarSystemFigure,
  vectorFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "cipup-u3-lesson-3-1",
  code: "3-1",
  title: "Mechanics: motion, forces and energy",
  goal: "I CAN solve problems in kinematics, dynamics, momentum and energy.",
  standards: ["Cambridge Pre-U Physics 9792", "Paper 1: Mechanics"],
  vocabulary: [
    {
      term: "Displacement",
      definition: "Distance in a specific direction — vector.",
    },
    {
      term: "Velocity",
      definition: "Rate of change of displacement — vector.",
    },
    {
      term: "Acceleration",
      definition: "Rate of change of velocity.",
    },
    {
      term: "Force",
      definition: "Push or pull — measured in newtons.",
    },
    {
      term: "Weight",
      definition: "Force of gravity on mass — W = mg.",
    },
    {
      term: "Momentum",
      definition: "Mass × velocity — p = mv.",
    },
    {
      term: "Impulse",
      definition: "Force × time = change in momentum.",
    },
    {
      term: "Kinetic energy",
      definition: "Energy of motion — ½mv².",
    },
    {
      term: "Potential energy",
      definition: "Stored energy — mgh.",
    },
    {
      term: "Work done",
      definition: "Force × distance — W = Fs.",
    },
    {
      term: "Power",
      definition: "Rate of doing work — P = W/t.",
    },
    {
      term: "Density",
      definition: "Mass per unit volume — ρ = m/V.",
    },
  ],
  concepts: [
    {
      id: "cipup-u3-kinematics",
      title: "Kinematics",
      skill:
        "Use SUVAT equations to solve motion problems with constant acceleration.",
      lesson: {
        sections: [
          {
            heading: "Describing motion",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 60],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [2, 20],
                    [5, 45],
                    [8, 55],
                    [10, 60],
                  ],
                  color: "#2563eb",
                  label: "displacement–time",
                },
              ],
              points: [{ at: [5, 45], label: "gradient = velocity" }],
              caption:
                "Graphical analysis: s–t gradient gives velocity; v–t gradient gives acceleration and area gives displacement.",
            }),
            body: "**Displacement** (s): distance in direction — vector. **Velocity** (v): displacement/time — vector, m/s. **Acceleration** (a): Δv/Δt — vector, m/s². **Speed**: scalar magnitude of velocity. **Graphs**: s-t slope = v; v-t slope = a; v-t area = s.",
          },
          {
            heading: "SUVAT equations",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 40],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 3, b: 10, c: 0 },
                  color: "#2563eb",
                  label: "$v = u + at$",
                },
              ],
              points: [
                { at: [0, 10], label: "$u$" },
                { at: [6, 28], label: "gradient $= a$" },
              ],
              caption:
                "Constant acceleration gives a straight $v$–$t$ line: $v = u + at$, and area $= s = ut + \\tfrac{1}{2}at^2$.",
            }),
            body: "For constant acceleration: v = u + at; s = ut + ½at²; v² = u² + 2as; s = ½(u+v)t. **u** = initial velocity, **v** = final, **a** = acceleration, **s** = displacement, **t** = time. Choose the equation with the variables you know.",
          },
          {
            heading: "Free fall",
            figure: graphFigure({
              x: [0, 4],
              y: [0, 45],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "fn",
                  fn: { name: "linear", a: 9.81, b: 0, c: 0 },
                  color: "#dc2626",
                  label: "$v = gt$",
                },
              ],
              points: [{ at: [2, 19.6], label: "after 2 s" }],
              caption:
                "Free fall from rest: velocity grows linearly at $g = 9.81$ m/s²; distance fallen is the area under the line.",
            }),
            body: "Objects in free fall accelerate at g ≈ 9.81 m/s² downward, ignoring air resistance. **Vertical motion**: use SUVAT with a = g. **Horizontal motion**: a = 0 — constant velocity.",
          },
        ],
        keyFormulas: [
          {
            name: "Velocity",
            statement: "v = Δs/Δt",
          },
          {
            name: "Acceleration",
            statement: "a = Δv/Δt",
          },
          {
            name: "v² = u² + 2as",
            statement: "No time needed",
          },
          {
            name: "s = ut + ½at²",
            statement: "Displacement with time",
          },
        ],
        workedExample: {
          problem:
            "Car accelerates from 10 m/s to 30 m/s in 4 s. Find acceleration and displacement.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 35],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [4, 30],
                  [5, 30],
                ],
                color: "#2563eb",
                label: "$v$–$t$",
              },
            ],
            points: [
              { at: [0, 10], label: "$u = 10$" },
              { at: [4, 30], label: "$v = 30$" },
            ],
            caption:
              "$a = \\Delta v/\\Delta t = 5$ m/s²; area under the line $= s = 80$ m.",
          }),
          solution: "a = (30-10)/4 = 5 m/s². s = ½(10+30)(4) = 80 m.",
        },
      },
      questions: [
        {
          id: "cipup-u3-kin-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Velocity is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time only" },
              { id: "b", text: "Rate of change of displacement" },
              { id: "c", text: "Total distance" },
              { id: "d", text: "Rate of change of speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity",
                statement: "Δdisplacement/Δt.",
              },
            ],
            steps: [{ reasoning: "v = Δs/Δt.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Δdisplacement/Δt.",
          },
        },
        {
          id: "cipup-u3-kin-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Acceleration is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rate of change of velocity" },
              { id: "b", text: "Force" },
              { id: "c", text: "Speed" },
              { id: "d", text: "Rate of change of distance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Acceleration", statement: "Δv/Δt." },
            ],
            steps: [{ reasoning: "a = Δv/Δt.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Δv/Δt.",
          },
        },
        {
          id: "cipup-u3-kin-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Displacement is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total distance — scalar" },
              { id: "b", text: "Distance in a specific direction — vector" },
              { id: "c", text: "Speed" },
              { id: "d", text: "Acceleration" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Displacement",
                statement: "Vector distance.",
              },
            ],
            steps: [
              { reasoning: "Displacement = vector.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Vector distance.",
          },
        },
        {
          id: "cipup-u3-kin-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "SUVAT equation v = u + at relates:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Only displacement" },
              {
                id: "c",
                text: "Final velocity, initial velocity, acceleration, time",
              },
              { id: "d", text: "Only velocity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "SUVAT", statement: "v = u + at." },
            ],
            steps: [{ reasoning: "v = u + at.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) v, u, a, t.",
          },
        },
        {
          id: "cipup-u3-kin-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "SUVAT equations apply when acceleration is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing" },
              { id: "b", text: "Constant" },
              { id: "c", text: "Zero only" },
              { id: "d", text: "Decreasing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SUVAT condition",
                statement: "Constant acceleration.",
              },
            ],
            steps: [
              { reasoning: "SUVAT needs constant a.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Constant.",
          },
        },
        {
          id: "cipup-u3-kin-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Acceleration due to gravity g ≈:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3.7 m/s²" },
              { id: "b", text: "1.6 m/s²" },
              { id: "c", text: "9.81 m/s²" },
              { id: "d", text: "10 m/s" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "g", statement: "9.81 m/s²." },
            ],
            steps: [{ reasoning: "g = 9.81 m/s².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 9.81 m/s².",
          },
        },
        {
          id: "cipup-u3-kin-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a velocity-time graph, the area under the curve gives:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Acceleration" },
              { id: "c", text: "Displacement" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v-t graph",
                statement: "Area = displacement.",
              },
            ],
            steps: [{ reasoning: "v-t area = s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Displacement.",
          },
        },
        {
          id: "cipup-u3-kin-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a displacement-time graph, the gradient gives:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Velocity" },
              { id: "b", text: "Energy" },
              { id: "c", text: "Force" },
              { id: "d", text: "Acceleration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "s-t graph",
                statement: "Gradient = velocity.",
              },
            ],
            steps: [
              { reasoning: "s-t gradient = v.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Velocity.",
          },
        },
        {
          id: "cipup-u3-kin-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a velocity-time graph, the gradient gives:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy" },
              { id: "b", text: "Acceleration" },
              { id: "c", text: "Velocity" },
              { id: "d", text: "Force" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v-t gradient",
                statement: "Gradient = acceleration.",
              },
            ],
            steps: [
              { reasoning: "v-t gradient = a.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Acceleration.",
          },
        },
        {
          id: "cipup-u3-kin-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In free fall, vertical acceleration is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "g downward" },
              { id: "c", text: "Variable" },
              { id: "d", text: "g upward" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "a = g down.",
              },
            ],
            steps: [
              { reasoning: "Free fall = g down.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) g downward.",
          },
        },
        {
          id: "cipup-u3-kin-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Speed is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vector" },
              { id: "b", text: "Scalar magnitude of velocity" },
              { id: "c", text: "Always positive vector" },
              { id: "d", text: "Acceleration" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Speed", statement: "Scalar |v|." },
            ],
            steps: [
              { reasoning: "Speed = |v| scalar.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Scalar magnitude.",
          },
        },
        {
          id: "cipup-u3-kin-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "SUVAT: s = ut + ½at² — which variable is missing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "t" },
              { id: "b", text: "v (final velocity)" },
              { id: "c", text: "u" },
              { id: "d", text: "a" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SUVAT variables",
                statement: "s=ut+½at² has u,a,t,s.",
              },
            ],
            steps: [{ reasoning: "v missing.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) v.",
          },
        },
        {
          id: "cipup-u3-kin-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "An object thrown vertically up decelerates because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No force" },
              { id: "b", text: "Gravity acts downward opposing motion" },
              { id: "c", text: "Air resistance only" },
              { id: "d", text: "It speeds up" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vertical throw",
                statement: "g opposes upward motion.",
              },
            ],
            steps: [
              { reasoning: "g opposes up motion.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Gravity opposes.",
          },
        },
        {
          id: "cipup-u3-kin-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "At the top of vertical throw, velocity is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Initial value" },
              { id: "b", text: "Maximum" },
              { id: "c", text: "Negative" },
              { id: "d", text: "Zero (instantaneously)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Top of throw",
                statement: "v = 0 momentarily.",
              },
            ],
            steps: [{ reasoning: "Top: v = 0.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Zero.",
          },
        },
        {
          id: "cipup-u3-kin-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Average velocity =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total distance ÷ time" },
              { id: "b", text: "Total displacement ÷ total time" },
              { id: "c", text: "Maximum velocity" },
              { id: "d", text: "Final velocity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Average velocity",
                statement: "Δs/Δt.",
              },
            ],
            steps: [{ reasoning: "v_avg = Δs/Δt.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Δs/Δt.",
          },
        },
        {
          id: "cipup-u3-kin-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Instantaneous velocity is velocity at:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A specific instant" },
              { id: "b", text: "Start only" },
              { id: "c", text: "Average over trip" },
              { id: "d", text: "End only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Instantaneous velocity",
                statement: "At a point.",
              },
            ],
            steps: [
              {
                reasoning: "Instantaneous = at a point.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Specific instant.",
          },
        },
        {
          id: "cipup-u3-kin-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "A body with constant velocity has acceleration:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Increasing" },
              { id: "c", text: "g" },
              { id: "d", text: "Negative" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Constant velocity",
                statement: "a = 0.",
              },
            ],
            steps: [
              { reasoning: "Constant v → a = 0.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Zero.",
          },
        },
        {
          id: "cipup-u3-kin-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "v² = u² + 2as is useful when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only time given" },
              { id: "b", text: "Time is not given" },
              { id: "c", text: "Never useful" },
              { id: "d", text: "Only for force" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v²=u²+2as",
                statement: "No t needed.",
              },
            ],
            steps: [{ reasoning: "No time needed.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) When t not given.",
          },
        },
        {
          id: "cipup-u3-kin-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "Projectile motion combines:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No motion" },
              {
                id: "b",
                text: "Constant horizontal velocity + vertical acceleration",
              },
              { id: "c", text: "Acceleration in both directions" },
              { id: "d", text: "Circular motion" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile",
                statement: "Horizontal const + vertical accel.",
              },
            ],
            steps: [
              { reasoning: "Projectile = 2D motion.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Horizontal const + vertical accel.",
          },
        },
        {
          id: "cipup-u3-kin-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between speed and velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Speed vs velocity",
                statement: "Scalar vs vector.",
              },
            ],
            steps: [
              {
                reasoning: "Speed: scalar — magnitude only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Velocity: vector — magnitude + direction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Speed = scalar; velocity = vector.",
          },
        },
        {
          id: "cipup-u3-kin-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the three SUVAT equations.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SUVAT",
                statement: "Three equations.",
              },
            ],
            steps: [
              {
                reasoning: "v = u + at; v² = u² + 2as; s = ½(u+v)t.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Also s = ut + ½at².",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "v=u+at; v²=u²+2as; s=ut+½at².",
          },
        },
        {
          id: "cipup-u3-kin-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a projectile follows a parabolic path.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile path",
                statement: "Uniform horizontal + accelerated vertical.",
              },
            ],
            steps: [
              {
                reasoning: "Horizontal: constant velocity — uniform.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vertical: constant acceleration g — parabolic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combination gives parabola.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Uniform + accelerated → parabola.",
          },
        },
        {
          id: "cipup-u3-kin-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is thrown up at 20 m/s. Find max height and time to return (g=10).",
          figure: geo({
            view: { x: [-3, 3], y: [-1, 7] },
            elements: [
              {
                t: "segment",
                from: [-2.5, 0],
                to: [2.5, 0],
                label: "ground",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, 6.1],
                arrow: true,
                label: "$u = 20$ m/s",
                labelOffset: [0.3, 0],
              },
              { t: "point", at: [0, 6.1], label: "$v = 0$" },
              {
                t: "segment",
                from: [0, 6.1],
                to: [0, 0],
                dashed: true,
                label: "falls back",
                labelOffset: [0.3, 0],
              },
              {
                t: "label",
                at: [1.8, 3.4],
                text: "$a = g = 10$ m/s² downward",
                anchor: "start",
              },
            ],
            caption:
              "Vertical throw: rise and fall times are equal; peak height $h = u^2/2g$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Free fall", statement: "SUVAT with g." },
            ],
            steps: [
              {
                reasoning: "At top: v=0. v²=u²+2as → 0=400+2(-10)s → s=20m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Time up: v=u+at → 0=20-10t → t=2s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total time = 4s (up + down).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Max height 20m, total time 4s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20m height, 4s total.",
          },
        },
        {
          id: "cipup-u3-kin-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "Negative acceleration means velocity is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always down" },
              { id: "b", text: "Decreasing in positive direction" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Increasing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Negative acceleration",
                statement: "Slowing positive motion.",
              },
            ],
            steps: [
              {
                reasoning: "Negative a = deceleration.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Decreasing.",
          },
        },
        {
          id: "cipup-u3-kin-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is uniform acceleration?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Uniform acceleration",
                statement: "Constant a.",
              },
            ],
            steps: [
              {
                reasoning: "Acceleration constant over time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Velocity changes by equal amounts each second.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Constant acceleration.",
          },
        },
        {
          id: "cipup-u3-kin-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the difference between distance and displacement.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Distance vs displacement",
                statement: "Scalar vs vector path.",
              },
            ],
            steps: [
              {
                reasoning: "Distance: total path length — scalar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Displacement: straight-line change — vector.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance ≥ displacement always.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Distance = path; displacement = straight line.",
          },
        },
        {
          id: "cipup-u3-kin-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of acceleration are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m/s" },
              { id: "b", text: "s" },
              { id: "c", text: "m/s²" },
              { id: "d", text: "m" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acceleration units",
                statement: "m/s².",
              },
            ],
            steps: [{ reasoning: "a in m/s².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) m/s².",
          },
        },
        {
          id: "cipup-u3-kin-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the significance of the gradient of a velocity-time graph?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v-t gradient",
                statement: "Gradient = acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "Gradient = Δv/Δt = acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Positive gradient = speeding up; negative = slowing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gradient = acceleration.",
          },
        },
        {
          id: "cipup-u3-kin-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car accelerates from rest at 2 m/s² for 10 s. Find final velocity and distance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "SUVAT", statement: "Apply equations." },
            ],
            steps: [
              {
                reasoning: "v = u + at = 0 + 2(10) = 20 m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "s = ut + ½at² = 0 + ½(2)(100) = 100 m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Alternatively s = ½(u+v)t = ½(0+20)(10) = 100 m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = 20 m/s, s = 100 m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 m/s, 100 m.",
          },
        },
        {
          id: "cipup-u3-kin-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why do we use vectors for velocity but scalars for speed?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vector vs scalar",
                statement: "Direction matters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Velocity needs direction — two velocities can differ only by direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed is magnitude only — no direction needed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Velocity needs direction; speed doesn't.",
          },
        },
      ],
      correctChoiceId: "a",
    },
    {
      id: "cipup-u3-dynamics",
      title: "Dynamics: forces and Newton's laws",
      skill:
        "Apply Newton's laws, resolve forces, and solve equilibrium problems.",
      lesson: {
        sections: [
          {
            heading: "Newton's laws",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "$m$" },
              centre: true,
              forces: [
                { label: "$W = mg$", deg: 270, len: 2.0 },
                { label: "$N$", deg: 90, len: 1.8 },
                { label: "$F$", deg: 0, len: 2.2 },
                { label: "$f = \\mu N$", deg: 180, len: 1.6 },
              ],
              caption:
                "Free-body diagram: list every force, then apply $F_{net} = ma$.",
            }),
            body: "**1st**: object stays at rest or uniform motion unless acted on by force. **2nd**: F = ma — net force = mass × acceleration. **3rd**: every action has equal opposite reaction. **Weight**: W = mg. **Friction**: opposes motion.",
          },
          {
            heading: "Resolving forces",
            figure: inclinedPlaneFigure({
              angleDeg: 30,
              caption:
                "Resolve $mg$ into $mg\\sin\\theta$ down the slope and $mg\\cos\\theta$ into the slope; equilibrium needs $\\Sigma F_x = \\Sigma F_y = 0$.",
            }),
            body: "**Components**: Fx = F cos θ, Fy = F sin θ. **Equilibrium**: ΣFx = 0, ΣFy = 0. **Normal force**: perpendicular to surface. **Tension**: in ropes/strings. **Friction**: μN — coefficient × normal force.",
          },
          {
            heading: "Connected objects",
            figure: labeledFigure({
              width: 440,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 80,
                  w: 120,
                  h: 60,
                  rx: 6,
                  fill: "url(#g-blue)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "rect",
                  x: 240,
                  y: 80,
                  w: 120,
                  h: 60,
                  rx: 6,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 180,
                  y1: 110,
                  x2: 240,
                  y2: 110,
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                {
                  t: "line",
                  x1: 60,
                  y1: 150,
                  x2: 360,
                  y2: 150,
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
              ],
              labels: [
                { text: "$m_1$", at: [120, 115], anchor: "middle" },
                { text: "$m_2$", at: [300, 115], anchor: "middle" },
                {
                  text: "light inextensible string",
                  at: [210, 95],
                  anchor: "middle",
                },
                { text: "smooth table", at: [210, 172], anchor: "middle" },
              ],
              caption:
                "Connected by a string: both masses share the same acceleration $a = F/(m_1+m_2)$; tension differs per mass.",
            }),
            body: "For objects connected by strings: same acceleration. Apply F = ma to each, solve simultaneously. **Inclined plane**: resolve weight into parallel (mg sin θ) and perpendicular (mg cos θ) components.",
          },
        ],
        keyFormulas: [
          {
            name: "Newton's 2nd",
            statement: "F = ma",
          },
          {
            name: "Weight",
            statement: "W = mg",
          },
          {
            name: "Force components",
            statement: "Fx = Fcosθ, Fy = Fsinθ",
          },
          {
            name: "Friction",
            statement: "F = μN",
          },
        ],
        workedExample: {
          problem:
            "10 kg box on horizontal surface, μ=0.3. Find friction force.",
          figure: forceDiagram({
            body: { w: 2.4, h: 1.6, label: "$m = 10$ kg" },
            centre: true,
            forces: [
              { label: "$W = mg$", deg: 270, len: 2.0 },
              { label: "$N$", deg: 90, len: 1.8 },
              { label: "$f = \\mu N$", deg: 180, len: 1.6 },
            ],
            caption:
              "On a horizontal surface $N = mg = 98.1$ N, so $f = \\mu N = 0.3 \\times 98.1 = 29.4$ N.",
          }),
          solution: "N = mg = 98.1 N. F = μN = 0.3 × 98.1 = 29.4 N.",
        },
      },
      questions: [
        {
          id: "cipup-u3-dyn-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's first law states:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = ma" },
              { id: "b", text: "No law" },
              {
                id: "c",
                text: "Object stays at rest/uniform motion unless force acts",
              },
              { id: "d", text: "Action-reaction" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "1st law", statement: "Inertia." },
            ],
            steps: [{ reasoning: "1st = inertia.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Inertia.",
          },
        },
        {
          id: "cipup-u3-dyn-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's second law is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = m/v" },
              { id: "b", text: "F = mv" },
              { id: "c", text: "F = mg" },
              { id: "d", text: "F = ma" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "2nd law", statement: "F = ma." },
            ],
            steps: [{ reasoning: "2nd = F=ma.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) F = ma.",
          },
        },
        {
          id: "cipup-u3-dyn-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's third law states:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = ma" },
              { id: "b", text: "Inertia" },
              { id: "c", text: "No law" },
              { id: "d", text: "Every action has equal opposite reaction" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "3rd law",
                statement: "Action-reaction.",
              },
            ],
            steps: [
              { reasoning: "3rd = action-reaction.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Action-reaction.",
          },
        },
        {
          id: "cipup-u3-dyn-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Weight is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "W = m/g" },
              { id: "b", text: "W = ma" },
              { id: "c", text: "W = mg" },
              { id: "d", text: "W = mv" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Weight", statement: "W = mg." },
            ],
            steps: [{ reasoning: "W = mg.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) W = mg.",
          },
        },
        {
          id: "cipup-u3-dyn-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Friction acts:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No direction" },
              { id: "b", text: "Perpendicular" },
              { id: "c", text: "Opposite to motion" },
              { id: "d", text: "In direction of motion" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Opposes motion.",
              },
            ],
            steps: [
              { reasoning: "Friction = opposite.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Opposite to motion.",
          },
        },
        {
          id: "cipup-u3-dyn-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Normal force acts:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perpendicular to surface" },
              { id: "b", text: "Upward only" },
              { id: "c", text: "Downward" },
              { id: "d", text: "Parallel to surface" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Normal force",
                statement: "Perpendicular.",
              },
            ],
            steps: [
              { reasoning: "N = perpendicular.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Perpendicular.",
          },
        },
        {
          id: "cipup-u3-dyn-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Tension acts:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perpendicular" },
              { id: "b", text: "Downward" },
              { id: "c", text: "No direction" },
              { id: "d", text: "Along a rope/string" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Tension", statement: "Along rope." },
            ],
            steps: [
              { reasoning: "Tension = along rope.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Along rope.",
          },
        },
        {
          id: "cipup-u3-dyn-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Friction force =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "ma" },
              { id: "b", text: "mv" },
              { id: "c", text: "μN (coefficient × normal force)" },
              { id: "d", text: "mg" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Friction", statement: "F = μN." },
            ],
            steps: [{ reasoning: "F = μN.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) μN.",
          },
        },
        {
          id: "cipup-u3-dyn-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In equilibrium, net force is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Maximum" },
              { id: "b", text: "Variable" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Negative" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Equilibrium", statement: "ΣF = 0." },
            ],
            steps: [
              { reasoning: "Equilibrium = ΣF=0.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Zero.",
          },
        },
        {
          id: "cipup-u3-dyn-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Force is measured in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pascals" },
              { id: "b", text: "Newtons (N)" },
              { id: "c", text: "Joules" },
              { id: "d", text: "Watts" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Force units", statement: "N." },
            ],
            steps: [{ reasoning: "F in N.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Newsons.",
          },
        },
        {
          id: "cipup-u3-dyn-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Horizontal component of force F at angle θ:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F tan θ" },
              { id: "b", text: "F sin θ" },
              { id: "c", text: "F/θ" },
              { id: "d", text: "F cos θ" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Force component",
                statement: "Fx = Fcosθ.",
              },
            ],
            steps: [{ reasoning: "Fx = Fcosθ.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Fcosθ.",
          },
        },
        {
          id: "cipup-u3-dyn-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Vertical component of force F at angle θ:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F tan θ" },
              { id: "b", text: "F sin θ" },
              { id: "c", text: "F cos θ" },
              { id: "d", text: "F/θ" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Force component",
                statement: "Fy = Fsinθ.",
              },
            ],
            steps: [{ reasoning: "Fy = Fsinθ.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Fsinθ.",
          },
        },
        {
          id: "cipup-u3-dyn-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "On an incline, weight component parallel to slope is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mg tan θ" },
              { id: "b", text: "mg" },
              { id: "c", text: "mg sin θ" },
              { id: "d", text: "mg cos θ" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Incline",
                statement: "Parallel = mgsinθ.",
              },
            ],
            steps: [
              { reasoning: "Parallel = mgsinθ.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) mgsinθ.",
          },
        },
        {
          id: "cipup-u3-dyn-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "On an incline, weight component perpendicular to slope is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mg" },
              { id: "b", text: "mg tan θ" },
              { id: "c", text: "mg sin θ" },
              { id: "d", text: "mg cos θ" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Incline",
                statement: "Perpendicular = mgcosθ.",
              },
            ],
            steps: [{ reasoning: "Perp = mgcosθ.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) mgcosθ.",
          },
        },
        {
          id: "cipup-u3-dyn-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Net force on object accelerating at 2 m/s², mass 5 kg:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.4 N" },
              { id: "b", text: "2.5 N" },
              { id: "c", text: "7 N" },
              { id: "d", text: "10 N" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "F=ma", statement: "F = 5×2 = 10 N." },
            ],
            steps: [{ reasoning: "F = ma = 10 N.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 10 N.",
          },
        },
        {
          id: "cipup-u3-dyn-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Action-reaction pair forces act on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No objects" },
              { id: "b", text: "One object only" },
              { id: "c", text: "Same object" },
              { id: "d", text: "Different objects" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "3rd law",
                statement: "Different objects.",
              },
            ],
            steps: [
              {
                reasoning: "Action-reaction on different objects.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Different objects.",
          },
        },
        {
          id: "cipup-u3-dyn-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "Weight of 2 kg mass (g=9.81):",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9.81 N" },
              { id: "b", text: "4.9 N" },
              { id: "c", text: "19.62 N" },
              { id: "d", text: "2 N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "W=mg",
                statement: "W = 2×9.81 = 19.62 N.",
              },
            ],
            steps: [{ reasoning: "W = 19.62 N.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 19.62 N.",
          },
        },
        {
          id: "cipup-u3-dyn-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "Static friction:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acts on moving object" },
              { id: "b", text: "Acts upward" },
              { id: "c", text: "Acts on stationary object to prevent motion" },
              { id: "d", text: "Always zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Static friction",
                statement: "Prevents motion.",
              },
            ],
            steps: [
              {
                reasoning: "Static = prevents motion.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Prevents motion.",
          },
        },
        {
          id: "cipup-u3-dyn-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "Kinetic friction acts when object is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Moving" },
              { id: "b", text: "At rest" },
              { id: "c", text: "Floating" },
              { id: "d", text: "Stationary" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kinetic friction",
                statement: "Moving object.",
              },
            ],
            steps: [
              { reasoning: "Kinetic = moving.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Moving.",
          },
        },
        {
          id: "cipup-u3-dyn-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between mass and weight.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mass vs weight",
                statement: "Amount vs force.",
              },
            ],
            steps: [
              {
                reasoning: "Mass: amount of matter — kg — constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Weight: force of gravity — N — varies with g.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mass = matter; weight = gravity force.",
          },
        },
        {
          id: "cipup-u3-dyn-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Newton's three laws.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Newton's laws",
                statement: "Three laws.",
              },
            ],
            steps: [
              {
                reasoning: "1st: inertia; 2nd: F=ma; 3rd: action-reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correctly stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Inertia, F=ma, action-reaction.",
          },
        },
        {
          id: "cipup-u3-dyn-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why friction is a contact force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement: "Surface interaction.",
              },
            ],
            steps: [
              {
                reasoning: "Friction arises from surface irregularities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Requires physical contact between surfaces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Opposes relative motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Surface contact → friction.",
          },
        },
        {
          id: "cipup-u3-dyn-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 5 kg block on 30° incline. Find force needed to prevent sliding (μ=0.2, g=9.81).",
          figure: inclinedPlaneFigure({
            angleDeg: 30,
            caption:
              "Prevent sliding needs $F$ up the slope balancing $mg\\sin\\theta - \\mu mg\\cos\\theta$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Incline equilibrium",
                statement: "Resolve forces.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Parallel component = mg sin30 = 5×9.81×0.5 = 24.5 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Normal = mg cos30 = 5×9.81×0.866 = 42.5 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction = μN = 0.2×42.5 = 8.5 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Force needed = 24.5 - 8.5 = 16 N up slope.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 N up slope.",
          },
        },
        {
          id: "cipup-u3-dyn-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "Resultant force is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Largest force" },
              { id: "b", text: "Smallest force" },
              { id: "c", text: "Vector sum of all forces" },
              { id: "d", text: "No force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resultant",
                statement: "Vector sum.",
              },
            ],
            steps: [
              { reasoning: "Resultant = vector sum.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Vector sum.",
          },
        },
        {
          id: "cipup-u3-dyn-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the condition for equilibrium?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "principle", name: "Equilibrium", statement: "ΣF = 0." },
            ],
            steps: [
              {
                reasoning: "Net force = zero in all directions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Object at rest or uniform motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "ΣF = 0 — no acceleration.",
          },
        },
        {
          id: "cipup-u3-dyn-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a person doesn't accelerate downward despite gravity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ground reaction",
                statement: "Normal force balances weight.",
              },
            ],
            steps: [
              {
                reasoning: "Weight pulls down — normal force pushes up.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forces equal → net force zero → no acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium — Newton's 1st law.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Normal force = weight → equilibrium.",
          },
        },
        {
          id: "cipup-u3-dyn-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's second law applies to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Net force" },
              { id: "b", text: "Weight only" },
              { id: "c", text: "No force" },
              { id: "d", text: "Single force" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "F=ma", statement: "Net force." },
            ],
            steps: [{ reasoning: "F = net force.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Net force.",
          },
        },
        {
          id: "cipup-u3-dyn-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a free-body diagram?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Free-body diagram",
                statement: "All forces shown.",
              },
            ],
            steps: [
              {
                reasoning: "Diagram showing all forces on object.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Arrows from point, labelled with magnitudes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "All forces shown as arrows.",
          },
        },
        {
          id: "cipup-u3-dyn-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two masses 3 kg and 5 kg connected by string on smooth table, pulled by 20 N on 5 kg. Find acceleration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Connected objects",
                statement: "Total mass accelerates.",
              },
            ],
            steps: [
              {
                reasoning: "Total mass = 3 + 5 = 8 kg.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "F = ma → 20 = 8a → a = 2.5 m/s².",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both accelerate at 2.5 m/s² (connected).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Tension = 3×2.5 = 7.5 N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "a = 2.5 m/s², T = 7.5 N.",
          },
        },
        {
          id: "cipup-u3-dyn-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does friction decrease on icy surfaces?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction and surfaces",
                statement: "Smoother = less friction.",
              },
            ],
            steps: [
              {
                reasoning: "Ice is smoother — fewer surface irregularities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower coefficient of friction μ.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Smoother → lower μ → less friction.",
          },
        },
      ],
      correctChoiceId: "a",
    },
    {
      id: "cipup-u3-momentum",
      title: "Momentum and impulse",
      skill: "Apply conservation of momentum and impulse-momentum theorem.",
      lesson: {
        sections: [
          {
            heading: "Momentum",
            figure: vectorFigure({
              vectors: [
                { label: "$\\vec{p}_1 = m_1\\vec{u}_1$", deg: 0, len: 3 },
                { label: "$\\vec{p}_2 = m_2\\vec{u}_2$", deg: 25, len: 2 },
              ],
              caption:
                "$p = mv$ is a vector — direction matters in collisions and explosions.",
            }),
            body: "**Momentum**: p = mv — vector, kg m/s. **Impulse**: J = Ft = Δp — force × time = change in momentum. **Conservation**: total momentum before = after (no external force). **Collisions**: elastic (KE conserved), inelastic (KE lost).",
          },
          {
            heading: "Conservation problems",
            figure: labeledFigure({
              width: 440,
              height: 200,
              shapes: [
                {
                  t: "rect",
                  x: 40,
                  y: 90,
                  w: 90,
                  h: 50,
                  rx: 6,
                  fill: "url(#g-blue)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "rect",
                  x: 290,
                  y: 90,
                  w: 90,
                  h: 50,
                  rx: 6,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 40,
                  y1: 60,
                  x2: 240,
                  y2: 60,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "line",
                  x1: 200,
                  y1: 60,
                  x2: 380,
                  y2: 60,
                  stroke: "#334155",
                  strokeWidth: 2,
                },
              ],
              labels: [
                { text: "$m_1, u_1$", at: [85, 125], anchor: "middle" },
                { text: "$m_2, u_2$", at: [335, 125], anchor: "middle" },
                { text: "before collision", at: [110, 45], anchor: "middle" },
                {
                  text: "after: $m_1v_1 + m_2v_2$",
                  at: [290, 45],
                  anchor: "middle",
                },
              ],
              caption:
                "Collision: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$ — elastic keeps KE, inelastic loses it.",
            }),
            body: "For collision: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. **Explosions**: total momentum zero before → after. **Recoil**: gun/bullet — momentum equal opposite. **Newton's cradle**: demonstrates conservation.",
          },
          {
            heading: "Impulse applications",
            figure: graphFigure({
              x: [0, 0.2],
              y: [0, 20000],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [0.05, 20000],
                    [0.15, 0],
                  ],
                  color: "#dc2626",
                  label: "$F$–$t$",
                },
              ],
              points: [{ at: [0.05, 12000], label: "area $= J = \\Delta p$" }],
              caption:
                "Impulse $J = Ft = \\Delta p$ equals the area under a force–time graph; spreading the force over longer $t$ reduces peak force (airbags, crumple zones).",
            }),
            body: "**Airbags**: increase time → decrease force. **Crumple zones**: same principle. **Catching ball**: move hands back → increase time → reduce force. **J = Δp**: change in momentum = impulse.",
          },
        ],
        keyFormulas: [
          {
            name: "Momentum",
            statement: "p = mv",
          },
          {
            name: "Impulse",
            statement: "J = Ft = Δp",
          },
          {
            name: "Conservation",
            statement: "p_total before = p_total after",
          },
          {
            name: "Collision",
            statement: "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂",
          },
        ],
        workedExample: {
          problem:
            "2 kg at 3 m/s hits 1 kg at rest, they stick. Find final velocity.",
          figure: vectorFigure({
            vectors: [{ label: "$p = mv = 6$ kg m/s", deg: 0, len: 3 }],
            resultant: { label: "$v = 2$ m/s?", deg: 0, len: 2 },
            caption:
              "Perfectly inelastic collision: $2 \\times 3 = (2+1)v$ → $v = 2$ m/s.",
          }),
          solution: "p_before = 2×3 = 6. Total mass = 3 kg. v = 6/3 = 2 m/s.",
        },
      },
      questions: [
        {
          id: "cipup-u3-mom-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Momentum is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass × acceleration" },
              { id: "b", text: "Velocity only" },
              { id: "c", text: "Force × time" },
              { id: "d", text: "Mass × velocity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Momentum", statement: "p = mv." },
            ],
            steps: [{ reasoning: "p = mv.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) mv.",
          },
        },
        {
          id: "cipup-u3-mom-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Impulse is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force × time" },
              { id: "b", text: "Power" },
              { id: "c", text: "Energy" },
              { id: "d", text: "Mass × velocity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Impulse", statement: "J = Ft." },
            ],
            steps: [{ reasoning: "J = Ft.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Ft.",
          },
        },
        {
          id: "cipup-u3-mom-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Impulse equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force" },
              { id: "b", text: "Total momentum" },
              { id: "c", text: "Change in momentum" },
              { id: "d", text: "Kinetic energy" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Impulse-momentum",
                statement: "J = Δp.",
              },
            ],
            steps: [{ reasoning: "J = Δp.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Δp.",
          },
        },
        {
          id: "cipup-u3-mom-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Momentum is conserved when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Never" },
              { id: "b", text: "External force acts" },
              { id: "c", text: "Always" },
              { id: "d", text: "No external force acts" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "No external force.",
              },
            ],
            steps: [
              {
                reasoning: "Conserved = no external F.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) No external force.",
          },
        },
        {
          id: "cipup-u3-mom-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An elastic collision conserves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Momentum only" },
              { id: "b", text: "Energy only" },
              { id: "c", text: "Nothing" },
              { id: "d", text: "Momentum and kinetic energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Elastic collision",
                statement: "p + KE conserved.",
              },
            ],
            steps: [
              { reasoning: "Elastic = p + KE.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) p + KE.",
          },
        },
        {
          id: "cipup-u3-mom-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An inelastic collision conserves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Momentum and KE" },
              { id: "b", text: "Nothing" },
              { id: "c", text: "Momentum only — KE lost" },
              { id: "d", text: "KE only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inelastic collision",
                statement: "p conserved, KE lost.",
              },
            ],
            steps: [
              { reasoning: "Inelastic = p only.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Momentum only.",
          },
        },
        {
          id: "cipup-u3-mom-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of momentum are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N" },
              { id: "b", text: "W" },
              { id: "c", text: "kg m/s" },
              { id: "d", text: "J" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum units",
                statement: "kg m/s.",
              },
            ],
            steps: [{ reasoning: "p in kg m/s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) kg m/s.",
          },
        },
        {
          id: "cipup-u3-mom-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of impulse are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "J" },
              { id: "b", text: "kg m/s" },
              { id: "c", text: "N s" },
              { id: "d", text: "W" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Impulse units",
                statement: "N s = kg m/s.",
              },
            ],
            steps: [{ reasoning: "J in N s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) N s.",
          },
        },
        {
          id: "cipup-u3-mom-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Airbags reduce injury by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing force" },
              { id: "b", text: "No effect" },
              { id: "c", text: "Decreasing time" },
              { id: "d", text: "Increasing impact time → decreasing force" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Airbag", statement: "Δt↑ → F↓." },
            ],
            steps: [
              { reasoning: "Airbag = longer time.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Increase time → decrease force.",
          },
        },
        {
          id: "cipup-u3-mom-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Momentum of 2 kg at 5 m/s:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10 kg m/s" },
              { id: "b", text: "2.5 kg m/s" },
              { id: "c", text: "0.4 kg m/s" },
              { id: "d", text: "7 kg m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "p=mv", statement: "p = 2×5 = 10." },
            ],
            steps: [{ reasoning: "p = 10 kg m/s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 10 kg m/s.",
          },
        },
        {
          id: "cipup-u3-mom-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a collision, total momentum before equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nothing" },
              { id: "b", text: "Total energy" },
              { id: "c", text: "Total momentum after" },
              { id: "d", text: "Force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "p_before = p_after.",
              },
            ],
            steps: [{ reasoning: "p conserved.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) After.",
          },
        },
        {
          id: "cipup-u3-mom-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A perfectly inelastic collision is one where objects:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stick together after collision" },
              { id: "b", text: "No collision" },
              { id: "c", text: "Pass through" },
              { id: "d", text: "Bounce apart" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Perfectly inelastic",
                statement: "Stick together.",
              },
            ],
            steps: [
              {
                reasoning: "Perfectly inelastic = stick.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Stick together.",
          },
        },
        {
          id: "cipup-u3-mom-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Recoil of a gun is explained by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conservation of momentum" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Friction" },
              { id: "d", text: "Energy conservation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recoil",
                statement: "Momentum conservation.",
              },
            ],
            steps: [
              { reasoning: "Recoil = momentum.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Momentum conservation.",
          },
        },
        {
          id: "cipup-u3-mom-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an explosion, total momentum before is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Variable" },
              { id: "b", text: "Maximum" },
              { id: "c", text: "Zero (at rest)" },
              { id: "d", text: "Negative" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Explosion",
                statement: "p_before = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Explosion at rest → p=0.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Zero.",
          },
        },
        {
          id: "cipup-u3-mom-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Newton's cradle demonstrates:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity only" },
              { id: "b", text: "Conservation of momentum and energy" },
              { id: "c", text: "Friction" },
              { id: "d", text: "No physics" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Newton's cradle",
                statement: "p + KE conservation.",
              },
            ],
            steps: [
              { reasoning: "Cradle = conservation.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Conservation.",
          },
        },
        {
          id: "cipup-u3-mom-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Impulse is also equal to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change in momentum" },
              { id: "b", text: "Force" },
              { id: "c", text: "Energy" },
              { id: "d", text: "Total momentum" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Impulse", statement: "J = Δp." },
            ],
            steps: [{ reasoning: "J = Δp.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Δp.",
          },
        },
        {
          id: "cipup-u3-mom-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "Catching a ball with hands moving back:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Breaks ball" },
              { id: "b", text: "No effect" },
              { id: "c", text: "Reduces force by increasing time" },
              { id: "d", text: "Increases force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catching ball",
                statement: "Δt↑ → F↓.",
              },
            ],
            steps: [
              {
                reasoning: "Moving back = longer Δt.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Reduces force.",
          },
        },
        {
          id: "cipup-u3-mom-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 0.5 kg ball at 4 m/s has momentum:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0.125 kg m/s" },
              { id: "b", text: "2 kg m/s" },
              { id: "c", text: "4.5 kg m/s" },
              { id: "d", text: "8 kg m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "p=mv", statement: "p = 0.5×4 = 2." },
            ],
            steps: [{ reasoning: "p = 2 kg m/s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 2 kg m/s.",
          },
        },
        {
          id: "cipup-u3-mom-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "Momentum is a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Scalar" },
              { id: "b", text: "No quantity" },
              { id: "c", text: "Negative only" },
              { id: "d", text: "Vector quantity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Momentum", statement: "Vector." },
            ],
            steps: [{ reasoning: "p = vector.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Vector.",
          },
        },
        {
          id: "cipup-u3-mom-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between momentum and impulse.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Momentum vs impulse",
                statement: "State vs change.",
              },
            ],
            steps: [
              {
                reasoning: "Momentum: p = mv — current state.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Impulse: J = Ft = Δp — change in momentum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Momentum = state; impulse = change.",
          },
        },
        {
          id: "cipup-u3-mom-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the law of conservation of momentum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "p_total constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total momentum before = total after (no external force).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vector sum conserved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "p_total before = p_total after.",
          },
        },
        {
          id: "cipup-u3-mom-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why momentum is conserved in collisions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Momentum conservation",
                statement: "Newton's 3rd law.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Forces between colliding objects are equal and opposite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Act for same time → equal opposite impulses.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total momentum change = zero → conserved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Equal opposite forces → conserved.",
          },
        },
        {
          id: "cipup-u3-mom-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "2 kg at 3 m/s collides with stationary 1 kg, they stick. Find final velocity and KE lost.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Inelastic collision",
                statement: "Momentum conserved, KE lost.",
              },
            ],
            steps: [
              {
                reasoning: "p_before = 2×3 = 6 kg m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total mass = 3 kg → v = 6/3 = 2 m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "KE_before = ½(2)(9) = 9 J; KE_after = ½(3)(4) = 6 J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KE lost = 3 J.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "v = 2 m/s, KE lost = 3 J.",
          },
        },
        {
          id: "cipup-u3-mom-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "A rifle recoils because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No reason" },
              { id: "b", text: "Bullet momentum = rifle momentum (opposite)" },
              { id: "c", text: "Friction" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recoil",
                statement: "Equal opposite momentum.",
              },
            ],
            steps: [
              {
                reasoning: "Recoil = momentum conservation.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Equal opposite momentum.",
          },
        },
        {
          id: "cipup-u3-mom-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the impulse-momentum theorem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Impulse-momentum",
                statement: "J = Δp.",
              },
            ],
            steps: [
              {
                reasoning: "Impulse = force × time = change in momentum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ft = mv - mu.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Ft = Δp = mv - mu.",
          },
        },
        {
          id: "cipup-u3-mom-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why crumple zones in cars improve safety.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Crumple zones",
                statement: "Increase Δt → decrease F.",
              },
            ],
            steps: [
              {
                reasoning: "Crumple zone increases collision time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same momentum change (Δp) but longer time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "F = Δp/Δt → smaller force → less injury.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Longer time → smaller force.",
          },
        },
        {
          id: "cipup-u3-mom-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If two objects have same momentum, they have same:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Velocity" },
              { id: "b", text: "Mass" },
              { id: "c", text: "Mass × velocity product" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Momentum", statement: "p = mv." },
            ],
            steps: [
              { reasoning: "Same p = same mv.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) mv product.",
          },
        },
        {
          id: "cipup-u3-mom-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "What happens to momentum when two objects collide elastically?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Elastic collision",
                statement: "p + KE conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Total momentum conserved.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total kinetic energy also conserved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "p + KE conserved.",
          },
        },
        {
          id: "cipup-u3-mom-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.1 kg bullet at 400 m/s hits 2 kg block at rest. Bullet embeds. Find block velocity.",
          figure: labeledFigure({
            width: 440,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 80,
                w: 70,
                h: 50,
                rx: 4,
                fill: "url(#g-amber)",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "rect",
                x: 190,
                y: 80,
                w: 160,
                h: 50,
                rx: 6,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 110,
                y1: 105,
                x2: 190,
                y2: 105,
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "line",
                x1: 40,
                y1: 150,
                x2: 350,
                y2: 150,
                stroke: "#334155",
                strokeWidth: 2,
              },
            ],
            labels: [
              {
                text: "bullet $0.1$ kg, $400$ m/s",
                at: [75, 140],
                anchor: "middle",
              },
              {
                text: "block $2$ kg, at rest",
                at: [270, 140],
                anchor: "middle",
              },
              {
                text: "frictionless surface",
                at: [195, 172],
                anchor: "middle",
              },
            ],
            caption:
              "Perfectly inelastic collision: momentum conserved — $0.1 \\times 400 = (0.1+2)v$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ballistic pendulum",
                statement: "Momentum conservation.",
              },
            ],
            steps: [
              {
                reasoning: "p_before = 0.1×400 = 40 kg m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total mass = 0.1 + 2 = 2.1 kg.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = 40/2.1 = 19.05 m/s.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Block + bullet move at ~19 m/s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "≈19 m/s.",
          },
        },
        {
          id: "cipup-u3-mom-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is momentum a vector?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Momentum vector",
                statement: "Has direction.",
              },
            ],
            steps: [
              {
                reasoning: "p = mv — velocity is vector → momentum vector.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Direction matters in collisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Velocity is vector → momentum vector.",
          },
        },
      ],
      correctChoiceId: "a",
    },
    {
      id: "cipup-u3-energy",
      title: "Work, energy and power",
      skill:
        "Apply conservation of energy, work-energy theorem, and power calculations.",
      lesson: {
        sections: [
          {
            heading: "Work and energy",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "crate" },
              centre: true,
              forces: [
                { label: "$F$", deg: 0, len: 2.6 },
                { label: "$W = mg$", deg: 270, len: 1.8 },
                { label: "$N$", deg: 90, len: 1.6 },
              ],
              caption:
                "$W = Fs\\cos\\theta$; $KE = \\tfrac{1}{2}mv^2$, $PE = mgh$, elastic $PE = \\tfrac{1}{2}kx^2$.",
            }),
            body: "**Work**: W = Fs cos θ — force × displacement × cos(angle). **Kinetic energy**: KE = ½mv². **Gravitational PE**: PE = mgh. **Elastic PE**: ½kx². **Work-energy theorem**: W = ΔKE.",
          },
          {
            heading: "Conservation of energy",
            figure: pendulumFigure({
              caption:
                "Energy transforms PE ↔ KE; with no friction total mechanical energy is conserved, with friction some becomes heat and sound.",
            }),
            body: "**Total energy conserved**: KE + PE = constant (no friction). **With friction**: energy → heat/sound. **Energy transformations**: PE → KE (falling), KE → PE (rising), chemical → electrical (battery).",
          },
          {
            heading: "Power",
            figure: vectorFigure({
              vectors: [
                { label: "$\\vec{F}$", deg: 0, len: 2.6 },
                { label: "$\\vec{v}$", deg: 0, len: 1.8 },
              ],
              caption:
                "$P = W/t = Fv$ — power is the rate of doing work (W = J/s); efficiency = useful output ÷ total input.",
            }),
            body: "**Power**: P = W/t = Fv — rate of doing work. **Units**: watt (W) = J/s. **Efficiency**: useful output/total input × 100%. **Energy cannot be created or destroyed** — only transformed.",
          },
        ],
        keyFormulas: [
          {
            name: "Work",
            statement: "W = Fs cos θ",
          },
          {
            name: "Kinetic energy",
            statement: "KE = ½mv²",
          },
          {
            name: "Potential energy",
            statement: "PE = mgh",
          },
          {
            name: "Power",
            statement: "P = W/t = Fv",
          },
        ],
        workedExample: {
          problem: "5 kg mass falls 10 m. Find KE at bottom (g=9.81).",
          figure: geo({
            view: { x: [-3, 3], y: [-1, 6] },
            elements: [
              {
                t: "segment",
                from: [-2.5, 5],
                to: [2.5, 5],
                dashed: true,
              },
              {
                t: "label",
                at: [2.8, 5],
                text: "start: $PE = mgh = 490.5$ J",
                anchor: "start",
              },
              {
                t: "segment",
                from: [0, 5],
                to: [0, 0.6],
                arrow: true,
                label: "$v$",
              },
              { t: "segment", from: [0, 0], to: [2.5, 0] },
              {
                t: "label",
                at: [1.2, -0.6],
                text: "ground: $KE = PE$ lost",
                anchor: "middle",
              },
              {
                t: "segment",
                from: [-0.4, 4.6],
                to: [0.4, 4.6],
                arrow: true,
                dashed: true,
                label: "$h = 10$ m",
              },
            ],
            caption:
              "No friction: loss of $PE = mgh$ becomes $KE = \\tfrac{1}{2}mv^2$.",
          }),
          solution:
            "PE = mgh = 5×9.81×10 = 490.5 J. KE at bottom = 490.5 J (no friction). v = √(2gh) = 14 m/s.",
        },
      },
      questions: [
        {
          id: "cipup-u3-wq-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work done is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force × displacement" },
              { id: "b", text: "Energy only" },
              { id: "c", text: "Mass × velocity" },
              { id: "d", text: "Force × time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Work", statement: "W = Fs cos θ." },
            ],
            steps: [{ reasoning: "W = Fs.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) F × displacement.",
          },
        },
        {
          id: "cipup-u3-wq-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Kinetic energy is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mv" },
              { id: "b", text: "½mv²" },
              { id: "c", text: "mgh" },
              { id: "d", text: "Fv" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "KE", statement: "½mv²." },
            ],
            steps: [{ reasoning: "KE = ½mv².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) ½mv².",
          },
        },
        {
          id: "cipup-u3-wq-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gravitational PE is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fv" },
              { id: "b", text: "mg" },
              { id: "c", text: "mgh" },
              { id: "d", text: "½mv²" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [{ kind: "definition", name: "PE", statement: "mgh." }],
            steps: [{ reasoning: "PE = mgh.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) mgh.",
          },
        },
        {
          id: "cipup-u3-wq-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Power is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total work" },
              { id: "b", text: "Rate of doing work — W/t" },
              { id: "c", text: "Force" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Power", statement: "P = W/t." },
            ],
            steps: [{ reasoning: "P = W/t.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) W/t.",
          },
        },
        {
          id: "cipup-u3-wq-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of energy are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pascals" },
              { id: "b", text: "Newtons" },
              { id: "c", text: "Joules (J)" },
              { id: "d", text: "Watts" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Energy units", statement: "J." },
            ],
            steps: [{ reasoning: "E in J.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Joules.",
          },
        },
        {
          id: "cipup-u3-wq-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of power are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newtons" },
              { id: "b", text: "Pascals" },
              { id: "c", text: "Watts (W)" },
              { id: "d", text: "Joules" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Power units", statement: "W." },
            ],
            steps: [{ reasoning: "P in W.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Watts.",
          },
        },
        {
          id: "cipup-u3-wq-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "1 watt equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 newton" },
              { id: "b", text: "1 joule per second" },
              { id: "c", text: "1 pascal" },
              { id: "d", text: "1 joule" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Watt", statement: "J/s." },
            ],
            steps: [{ reasoning: "1 W = 1 J/s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 1 J/s.",
          },
        },
        {
          id: "cipup-u3-wq-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Work done = force × displacement ×:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "sin θ" },
              { id: "b", text: "tan θ" },
              { id: "c", text: "cos θ" },
              { id: "d", text: "No angle" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Work", statement: "W = Fs cos θ." },
            ],
            steps: [{ reasoning: "W = Fs cos θ.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) cos θ.",
          },
        },
        {
          id: "cipup-u3-wq-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When force and displacement are perpendicular, work done is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Variable" },
              { id: "b", text: "Zero" },
              { id: "c", text: "Negative" },
              { id: "d", text: "Maximum" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Perpendicular work",
                statement: "W = 0.",
              },
            ],
            steps: [
              { reasoning: "θ=90° → cos=0 → W=0.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Zero.",
          },
        },
        {
          id: "cipup-u3-wq-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Energy cannot be:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transferred" },
              { id: "b", text: "Transformed" },
              { id: "c", text: "Created or destroyed" },
              { id: "d", text: "Stored" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "No creation/destruction.",
              },
            ],
            steps: [
              { reasoning: "Energy conserved.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Created/destroyed.",
          },
        },
        {
          id: "cipup-u3-wq-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "KE of 2 kg at 3 m/s:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "12 J" },
              { id: "b", text: "6 J" },
              { id: "c", text: "18 J" },
              { id: "d", text: "9 J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "KE", statement: "KE = ½(2)(9) = 9 J." },
            ],
            steps: [{ reasoning: "KE = 9 J.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 9 J.",
          },
        },
        {
          id: "cipup-u3-wq-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "PE of 1 kg at height 5 m (g=9.81):",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "49.05 J" },
              { id: "b", text: "98.1 J" },
              { id: "c", text: "9.81 J" },
              { id: "d", text: "5 J" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "PE",
                statement: "PE = 1×9.81×5 = 49.05 J.",
              },
            ],
            steps: [{ reasoning: "PE = 49.05 J.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 49.05 J.",
          },
        },
        {
          id: "cipup-u3-wq-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work done by 10 N force over 5 m in direction of force:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "15 J" },
              { id: "b", text: "50 J" },
              { id: "c", text: "500 J" },
              { id: "d", text: "2 J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Work", statement: "W = 10×5 = 50 J." },
            ],
            steps: [{ reasoning: "W = 50 J.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 50 J.",
          },
        },
        {
          id: "cipup-u3-wq-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Power of 100 J done in 5 s:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 W" },
              { id: "b", text: "95 W" },
              { id: "c", text: "500 W" },
              { id: "d", text: "0.05 W" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Power", statement: "P = 100/5 = 20 W." },
            ],
            steps: [{ reasoning: "P = 20 W.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 20 W.",
          },
        },
        {
          id: "cipup-u3-wq-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Elastic potential energy is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kx" },
              { id: "b", text: "½kx²" },
              { id: "c", text: "mgh" },
              { id: "d", text: "½mv²" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Elastic PE", statement: "½kx²." },
            ],
            steps: [
              { reasoning: "Elastic PE = ½kx².", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) ½kx².",
          },
        },
        {
          id: "cipup-u3-wq-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Work-energy theorem states:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "W = Fv" },
              { id: "b", text: "W = PE" },
              { id: "c", text: "W = KE" },
              { id: "d", text: "W = ΔKE" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Work-energy", statement: "W = ΔKE." },
            ],
            steps: [{ reasoning: "W = ΔKE.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) W = ΔKE.",
          },
        },
        {
          id: "cipup-u3-wq-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "Efficiency is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "total input/output" },
              { id: "b", text: "input only" },
              { id: "c", text: "(useful output/total input) × 100%" },
              { id: "d", text: "output only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Efficiency",
                statement: "Output/input × 100%.",
              },
            ],
            steps: [
              { reasoning: "Eff = output/input.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Output/input × 100%.",
          },
        },
        {
          id: "cipup-u3-wq-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "When object falls, PE converts to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Kinetic energy" },
              { id: "b", text: "Nothing" },
              { id: "c", text: "Heat only" },
              { id: "d", text: "Sound" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transformation",
                statement: "PE → KE.",
              },
            ],
            steps: [{ reasoning: "Fall = PE → KE.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) KE.",
          },
        },
        {
          id: "cipup-u3-wq-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "With friction, energy is transformed to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "PE" },
              { id: "b", text: "More KE" },
              { id: "c", text: "Heat and sound" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction energy",
                statement: "→ heat/sound.",
              },
            ],
            steps: [
              { reasoning: "Friction = heat/sound.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Heat and sound.",
          },
        },
        {
          id: "cipup-u3-wq-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between work and power.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Work vs power",
                statement: "Amount vs rate.",
              },
            ],
            steps: [
              {
                reasoning: "Work: energy transferred — J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Power: rate of work — W = J/s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Work = amount; power = rate.",
          },
        },
        {
          id: "cipup-u3-wq-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the principle of conservation of energy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "Total energy constant.",
              },
            ],
            steps: [
              {
                reasoning: "Energy cannot be created or destroyed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only transformed from one form to another.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Total energy constant — only transformed.",
          },
        },
        {
          id: "cipup-u3-wq-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a falling object speeds up using energy concepts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Falling energy",
                statement: "PE → KE.",
              },
            ],
            steps: [
              {
                reasoning: "PE decreases as height decreases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KE increases as velocity increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy conserved — PE loss = KE gain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "PE → KE → speeds up.",
          },
        },
        {
          id: "cipup-u3-wq-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 2 kg mass is lifted 5 m. Find work done and power if lifted in 10 s (g=9.81).",
          figure: geo({
            view: { x: [-3, 3], y: [-1, 7] },
            elements: [
              { t: "point", at: [0, 0], label: "start" },
              { t: "point", at: [0, 5], label: "end" },
              {
                t: "segment",
                from: [-0.4, 0],
                to: [-0.4, 5],
                arrow: true,
                dashed: true,
                label: "$h = 5$ m",
                labelOffset: [-0.3, 0],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, 5],
                arrow: true,
                label: "$F = mg$ upward",
                labelOffset: [0.3, 0],
              },
              {
                t: "label",
                at: [2.2, 2.5],
                text: "$W = Fh = mgh$; $P = W/t$",
                anchor: "start",
              },
            ],
            caption:
              "Lifting steadily: work against gravity $= mgh$; power is work divided by time.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Work and power",
                statement: "W = mgh, P = W/t.",
              },
            ],
            steps: [
              {
                reasoning: "W = mgh = 2×9.81×5 = 98.1 J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "P = W/t = 98.1/10 = 9.81 W.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Force needed = mg = 19.62 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "W = 98.1 J, P = 9.81 W.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "98.1 J, 9.81 W.",
          },
        },
        {
          id: "cipup-u3-wq-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "P = Fv means power equals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass × velocity" },
              { id: "b", text: "Force × velocity" },
              { id: "c", text: "Force × time" },
              { id: "d", text: "Energy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Power", statement: "P = Fv." },
            ],
            steps: [{ reasoning: "P = Fv.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) Fv.",
          },
        },
        {
          id: "cipup-u3-wq-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a joule?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Joule",
                statement: "Unit of energy/work.",
              },
            ],
            steps: [
              {
                reasoning: "1 J = 1 N × 1 m = work done by 1 N over 1 m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Also = 1 W × 1 s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 N·m = 1 J.",
          },
        },
        {
          id: "cipup-u3-wq-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why efficiency is always less than 100%.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency < 100%",
                statement: "Energy losses.",
              },
            ],
            steps: [
              {
                reasoning: "Some energy lost as heat/sound/friction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Not all input energy converted to useful output.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Energy still conserved — just transformed to waste.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Losses → efficiency < 100%.",
          },
        },
        {
          id: "cipup-u3-wq-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A stretched spring stores:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Elastic potential energy" },
              { id: "b", text: "Heat" },
              { id: "c", text: "Kinetic energy" },
              { id: "d", text: "No energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spring energy",
                statement: "Elastic PE.",
              },
            ],
            steps: [
              { reasoning: "Spring = elastic PE.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Elastic PE.",
          },
        },
        {
          id: "cipup-u3-wq-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the difference between energy and power?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy vs power",
                statement: "Amount vs rate.",
              },
            ],
            steps: [
              {
                reasoning: "Energy: total amount — J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Power: rate of energy transfer — W.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Energy = amount; power = rate.",
          },
        },
        {
          id: "cipup-u3-wq-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rollercoaster car at top of hill has PE = 5000 J. At bottom, KE = 4500 J. Where did 500 J go?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Energy losses",
                statement: "Friction/air resistance.",
              },
            ],
            steps: [
              {
                reasoning: "PE decreased by 5000 J (height → KE).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KE only 4500 J — 500 J missing.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lost to friction, air resistance, sound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy conserved — transformed to heat/sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "500 J → friction/heat.",
          },
        },
        {
          id: "cipup-u3-wq-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a heavier object fall faster than a lighter one (ignoring air resistance)?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "Same acceleration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Actually both fall at same rate — g is independent of mass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "F = mg and a = F/m = g — mass cancels.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Same g — mass cancels.",
          },
        },
      ],
      correctChoiceId: "a",
    },
    {
      id: "cipup-u3-circular",
      title: "Circular motion and gravitation",
      skill: "Apply circular motion equations and Newton's law of gravitation.",
      lesson: {
        sections: [
          {
            heading: "Circular motion",
            figure: geo({
              view: { x: [-3.6, 3.6], y: [-3.6, 3.6] },
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 2.2,
                  dashed: true,
                  label: "radius $r$",
                },
                { t: "point", at: [0, 2.2], label: "$m$" },
                {
                  t: "segment",
                  from: [0, 2.2],
                  to: [0, 0.3],
                  arrow: true,
                  label: "$F = mv^2/r$",
                  labelOffset: [0.4, 0],
                },
                {
                  t: "segment",
                  from: [0, 2.2],
                  to: [1.4, 2.9],
                  arrow: true,
                  label: "$v$",
                  labelOffset: [0.2, 0.3],
                },
                {
                  t: "label",
                  at: [0, -2.9],
                  text: "$a = v^2/r = \\omega^2 r$ toward the centre",
                  anchor: "middle",
                },
              ],
              caption:
                "Circular motion at constant speed still has centripetal acceleration $v^2/r$.",
            }),
            body: "**Angular velocity**: ω = 2πf = v/r. **Centripetal acceleration**: a = v²/r = ω²r — toward centre. **Centripetal force**: F = mv²/r — required to keep circular motion. **Period**: T = 2πr/v.",
          },
          {
            heading: "Gravitation",
            figure: geo({
              view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 1.2,
                  label: "Earth $M$",
                },
                {
                  t: "circle",
                  center: [0, 0],
                  r: 3.4,
                  dashed: true,
                  label: "orbit radius $r$",
                },
                { t: "point", at: [3.4, 0], label: "satellite $m$" },
                {
                  t: "segment",
                  from: [3.4, 0],
                  to: [1.2, 0],
                  arrow: true,
                  label: "$F = GMm/r^2$",
                  labelOffset: [0, -0.4],
                },
                {
                  t: "label",
                  at: [0, -4.1],
                  text: "gravity supplies the centripetal force: $GMm/r^2 = mv^2/r$",
                  anchor: "middle",
                },
              ],
              caption:
                "Newton's law of gravitation $F = GMm/r^2$ is inverse-square; orbital motion balances it against centripetal force.",
            }),
            body: "**Newton's law**: F = Gm₁m₂/r² — inverse square law. **G** = 6.67×10⁻¹¹ N m²/kg². **Weight**: W = GMm/r². **Orbital motion**: gravity provides centripetal force. **Escape velocity**: v = √(2GM/r).",
          },
          {
            heading: "Applications",
            figure: solarSystemFigure({
              caption:
                "Satellites orbit under gravity; a geostationary orbit has period 24 h and stays above one point on the equator.",
            }),
            body: "**Satellites**: orbit due to gravity. **Geostationary**: period = 24h — stays over same point. **Weightlessness**: apparent weight zero in free fall. **Tides**: gravitational differences.",
          },
        ],
        keyFormulas: [
          {
            name: "Centripetal force",
            statement: "F = mv²/r",
          },
          {
            name: "Angular velocity",
            statement: "ω = v/r",
          },
          {
            name: "Gravitation",
            statement: "F = GMm/r²",
          },
          {
            name: "Escape velocity",
            statement: "v = √(2GM/r)",
          },
        ],
        workedExample: {
          problem:
            "Car turns radius 50 m at 20 m/s. Find centripetal acceleration.",
          figure: geo({
            view: { x: [-4, 4], y: [-3.4, 3.8] },
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 2.6,
                dashed: true,
                label: "$r = 50$ m",
              },
              { t: "point", at: [0, 2.6], label: "car" },
              {
                t: "segment",
                from: [0, 2.6],
                to: [0, 0.5],
                arrow: true,
                label: "$a = v^2/r$",
                labelOffset: [0.4, 0],
              },
              {
                t: "segment",
                from: [0, 2.6],
                to: [1.6, 3.2],
                arrow: true,
                label: "$v = 20$ m/s",
                labelOffset: [0.2, 0.3],
              },
            ],
            caption:
              "Turning car: centripetal acceleration $a = v^2/r = 400/50 = 8$ m/s².",
          }),
          solution: "a = v²/r = 400/50 = 8 m/s².",
        },
      },
      questions: [
        {
          id: "cipup-u3-circ-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal acceleration is directed:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Away from centre" },
              { id: "b", text: "Tangentially" },
              { id: "c", text: "Toward centre" },
              { id: "d", text: "No direction" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal",
                statement: "Toward centre.",
              },
            ],
            steps: [
              { reasoning: "Centripetal = centre.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Toward centre.",
          },
        },
        {
          id: "cipup-u3-circ-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal acceleration =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v²/r" },
              { id: "b", text: "v/r" },
              { id: "c", text: "mr²/v" },
              { id: "d", text: "mv²/r" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal accel",
                statement: "a = v²/r.",
              },
            ],
            steps: [{ reasoning: "a = v²/r.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) v²/r.",
          },
        },
        {
          id: "cipup-u3-circ-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal force =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mv" },
              { id: "b", text: "mg" },
              { id: "c", text: "v²/r" },
              { id: "d", text: "mv²/r" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal force",
                statement: "F = mv²/r.",
              },
            ],
            steps: [{ reasoning: "F = mv²/r.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) mv²/r.",
          },
        },
        {
          id: "cipup-u3-circ-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's law of gravitation:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "F = GM/r²" },
              { id: "b", text: "F = mg" },
              { id: "c", text: "F = GMm/r²" },
              { id: "d", text: "F = Gm/r" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravitation",
                statement: "F = GMm/r².",
              },
            ],
            steps: [{ reasoning: "F = GMm/r².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) GMm/r².",
          },
        },
        {
          id: "cipup-u3-circ-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gravitational constant G =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1.6 × 10⁻¹⁹" },
              { id: "b", text: "9.81" },
              { id: "c", text: "6.67 × 10⁻¹¹ N m²/kg²" },
              { id: "d", text: "3 × 10⁸" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "G", statement: "6.67×10⁻¹¹." },
            ],
            steps: [{ reasoning: "G = 6.67×10⁻¹¹.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 6.67×10⁻¹¹.",
          },
        },
        {
          id: "cipup-u3-circ-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal force is provided by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Centrifugal" },
              { id: "b", text: "Real forces (tension, friction, gravity)" },
              { id: "c", text: "No force" },
              { id: "d", text: "Fictitious force" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal source",
                statement: "Real forces.",
              },
            ],
            steps: [
              { reasoning: "Real forces provide it.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Real forces.",
          },
        },
        {
          id: "cipup-u3-circ-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Angular velocity ω =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v/r" },
              { id: "b", text: "v²/r" },
              { id: "c", text: "2πf" },
              { id: "d", text: "Both a and c" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Angular velocity",
                statement: "ω = v/r = 2πf.",
              },
            ],
            steps: [{ reasoning: "ω = v/r = 2πf.", marks: 1, markCode: "M" }],
            finalAnswer: "(d) Both.",
          },
        },
        {
          id: "cipup-u3-circ-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Period of circular motion T =:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v/r" },
              { id: "b", text: "2πr/v" },
              { id: "c", text: "v²/r" },
              { id: "d", text: "mv²/r" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Period", statement: "T = 2πr/v." },
            ],
            steps: [{ reasoning: "T = 2πr/v.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 2πr/v.",
          },
        },
        {
          id: "cipup-u3-circ-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Escape velocity is minimum speed to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Orbit" },
              { id: "b", text: "Escape gravitational pull" },
              { id: "c", text: "Stay on surface" },
              { id: "d", text: "Fall" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Escape velocity",
                statement: "Escape gravity.",
              },
            ],
            steps: [
              { reasoning: "Escape = leave gravity.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Escape gravity.",
          },
        },
        {
          id: "cipup-u3-circ-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A geostationary satellite has period:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 year" },
              { id: "b", text: "Variable" },
              { id: "c", text: "1 hour" },
              { id: "d", text: "24 hours" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Geostationary",
                statement: "24h period.",
              },
            ],
            steps: [{ reasoning: "Geo = 24h.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 24 hours.",
          },
        },
        {
          id: "cipup-u3-circ-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Centripetal acceleration of 2 kg at 4 m/s, r=2 m:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4 m/s²" },
              { id: "b", text: "8 m/s²" },
              { id: "c", text: "2 m/s²" },
              { id: "d", text: "16 m/s²" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Centripetal accel",
                statement: "a = v²/r = 16/2 = 8.",
              },
            ],
            steps: [{ reasoning: "a = 8 m/s².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 8 m/s².",
          },
        },
        {
          id: "cipup-u3-circ-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Centripetal force needed for 3 kg at 5 m/s, r=5 m:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3 N" },
              { id: "b", text: "15 N" },
              { id: "c", text: "25 N" },
              { id: "d", text: "75 N" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Centripetal force",
                statement: "F = mv²/r = 3×25/5 = 15.",
              },
            ],
            steps: [{ reasoning: "F = 15 N.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 15 N.",
          },
        },
        {
          id: "cipup-u3-circ-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Weight on Earth vs Moon:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Same" },
              { id: "b", text: "More on Moon" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Less on Moon (lower g)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weight varies",
                statement: "g varies.",
              },
            ],
            steps: [
              { reasoning: "Moon g < Earth g.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Less on Moon.",
          },
        },
        {
          id: "cipup-u3-circ-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Gravitational force is inversely proportional to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m" },
              { id: "b", text: "r" },
              { id: "c", text: "r² (square of distance)" },
              { id: "d", text: "Nothing" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse square",
                statement: "F ∝ 1/r².",
              },
            ],
            steps: [{ reasoning: "F ∝ 1/r².", marks: 1, markCode: "M" }],
            finalAnswer: "(a) r².",
          },
        },
        {
          id: "cipup-u3-circ-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "If distance doubles, gravitational force becomes:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Same" },
              { id: "b", text: "1/2" },
              { id: "c", text: "Double" },
              { id: "d", text: "1/4 (quarter)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inverse square",
                statement: "2² = 4 → 1/4.",
              },
            ],
            steps: [{ reasoning: "F → F/4.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) 1/4.",
          },
        },
        {
          id: "cipup-u3-circ-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Orbital velocity of satellite depends on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only speed" },
              { id: "b", text: "Nothing" },
              { id: "c", text: "Satellite mass" },
              { id: "d", text: "Radius of orbit and central mass" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital velocity",
                statement: "Depends on r and M.",
              },
            ],
            steps: [
              { reasoning: "v_orb depends on r, M.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) r and M.",
          },
        },
        {
          id: "cipup-u3-circ-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "Centrifugal force is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fictitious force in rotating frame" },
              { id: "b", text: "No force" },
              { id: "c", text: "Real force" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centrifugal",
                statement: "Fictitious.",
              },
            ],
            steps: [
              {
                reasoning: "Centrifugal = fictitious.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Fictitious.",
          },
        },
        {
          id: "cipup-u3-circ-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "In circular motion, speed is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Constant (if uniform)" },
              { id: "b", text: "Increasing" },
              { id: "c", text: "Zero" },
              { id: "d", text: "Decreasing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Circular speed",
                statement: "Constant in uniform.",
              },
            ],
            steps: [
              {
                reasoning: "Uniform circular = const speed.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Constant.",
          },
        },
        {
          id: "cipup-u3-circ-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "Weightlessness in orbit occurs because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No gravity" },
              { id: "b", text: "Object and spacecraft in free fall" },
              { id: "c", text: "Zero mass" },
              { id: "d", text: "No air" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weightlessness",
                statement: "Free fall.",
              },
            ],
            steps: [
              { reasoning: "Weightless = free fall.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "(a) Free fall.",
          },
        },
        {
          id: "cipup-u3-circ-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between centripetal and centrifugal force.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal vs centrifugal",
                statement: "Real vs fictitious.",
              },
            ],
            steps: [
              {
                reasoning: "Centripetal: real force toward centre.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Centrifugal: fictitious force away — rotating frame.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Centripetal = real; centrifugal = fictitious.",
          },
        },
        {
          id: "cipup-u3-circ-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Newton's law of universal gravitation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gravitation",
                statement: "F = GMm/r².",
              },
            ],
            steps: [
              {
                reasoning: "Every mass attracts every other with F = GMm/r².",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inverse square law — doubles distance → quarter force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "F = GMm/r² — inverse square.",
          },
        },
        {
          id: "cipup-u3-circ-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why satellites orbit Earth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital motion",
                statement: "Gravity = centripetal.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity pulls satellite toward Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forward velocity keeps it moving sideways.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gravity provides centripetal force for orbit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gravity = centripetal force → orbit.",
          },
        },
        {
          id: "cipup-u3-circ-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate centripetal force for 1000 kg car turning radius 100 m at 20 m/s.",
          figure: geo({
            view: { x: [-4.2, 4.2], y: [-3.4, 3.8] },
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 2.4,
                dashed: true,
                label: "$r = 100$ m",
              },
              { t: "point", at: [0, 2.4], label: "car $m = 1000$ kg" },
              {
                t: "segment",
                from: [0, 2.4],
                to: [0, 0.4],
                arrow: true,
                label: "$F = mv^2/r$",
                labelOffset: [0.4, 0],
              },
              {
                t: "segment",
                from: [0, 2.4],
                to: [1.5, 3.0],
                arrow: true,
                label: "$v = 20$ m/s",
                labelOffset: [0.2, 0.3],
              },
            ],
            caption:
              "Turning car: friction supplies $F = mv^2/r$ toward the centre of the bend.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Centripetal force",
                statement: "F = mv²/r.",
              },
            ],
            steps: [
              {
                reasoning: "F = mv²/r.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v² = 400 m²/s².",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "F = 1000×400/100 = 4000 N.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "F = 4000 N (4 kN).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4000 N.",
          },
        },
        {
          id: "cipup-u3-circ-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "Tidal forces are caused by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No force" },
              { id: "b", text: "Wind" },
              { id: "c", text: "Earth rotation only" },
              { id: "d", text: "Gravitational differences" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tides",
                statement: "Gravitational differences.",
              },
            ],
            steps: [
              {
                reasoning: "Tides = gravity differences.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Gravitational differences.",
          },
        },
        {
          id: "cipup-u3-circ-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a geostationary orbit?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Geostationary",
                statement: "24h period over equator.",
              },
            ],
            steps: [
              {
                reasoning: "Satellite period = Earth's rotation period.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Appears stationary over same point on equator.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24h orbit over equator — appears fixed.",
          },
        },
        {
          id: "cipup-u3-circ-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why objects appear weightless in orbit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Weightlessness",
                statement: "Free fall.",
              },
            ],
            steps: [
              {
                reasoning: "Spacecraft and objects fall together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No normal force — no apparent weight.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gravity still acts — provides centripetal force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Free fall → no normal force → weightless.",
          },
        },
        {
          id: "cipup-u3-circ-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Units of angular velocity are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "m/s" },
              { id: "b", text: "m/s²" },
              { id: "c", text: "Hz" },
              { id: "d", text: "rad/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Angular velocity units",
                statement: "rad/s.",
              },
            ],
            steps: [{ reasoning: "ω in rad/s.", marks: 1, markCode: "M" }],
            finalAnswer: "(a) rad/s.",
          },
        },
        {
          id: "cipup-u3-circ-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the relationship between centripetal force and gravity for orbiting satellite?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbit",
                statement: "Gravity provides centripetal.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity acts as centripetal force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "GMm/r² = mv²/r → orbital velocity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gravity = centripetal force.",
          },
        },
        {
          id: "cipup-u3-circ-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate escape velocity from Earth (M=6×10²⁴ kg, R=6.4×10⁶ m, G=6.67×10⁻¹¹).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Escape velocity",
                statement: "v = √(2GM/R).",
              },
            ],
            steps: [
              {
                reasoning: "v² = 2GM/R.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2GM = 2×6.67×10⁻¹¹×6×10²⁴ = 8×10¹⁴.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v² = 8×10¹⁴/6.4×10⁶ = 1.25×10⁸.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = √(1.25×10⁸) ≈ 11.2 km/s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "≈11.2 km/s.",
          },
        },
        {
          id: "cipup-u3-circ-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a satellite need forward velocity to orbit?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital velocity",
                statement: "Tangential motion.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity pulls inward — velocity keeps it sideways.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Without forward velocity, falls straight down.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Velocity + gravity → orbit.",
          },
        },
        {
          id: "cipup-u3-circ-q31",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows a satellite of mass $m$ in a circular orbit of radius $r$ around a planet of mass $M$. The satellite has speed $v$. (a) Identify the force acting on the satellite and state what it provides. (b) Show that the orbital speed is $v = \\sqrt{GM/r}$. (c) State and explain what happens to $v$ if the orbit radius is doubled.",
          figure: geo({
            view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 1.2,
                label: "planet $M$",
              },
              {
                t: "circle",
                center: [0, 0],
                r: 3.4,
                dashed: true,
                label: "orbit $r$",
              },
              { t: "point", at: [3.4, 0], label: "satellite $m$" },
              {
                t: "segment",
                from: [3.4, 0],
                to: [1.2, 0],
                arrow: true,
                label: "$F = GMm/r^2$",
                labelOffset: [0, -0.4],
              },
              {
                t: "segment",
                from: [3.4, 0],
                to: [4.2, 0.6],
                arrow: true,
                label: "$v$",
                labelOffset: [0.2, 0.3],
              },
            ],
            caption:
              "Gravity is the only force on the satellite and supplies the centripetal force for the circular orbit.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Orbital motion",
                statement:
                  "Gravity $GMm/r^2$ provides the centripetal force $mv^2/r$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The only force is gravitational attraction $F = GMm/r^2$ toward the planet; it provides the centripetal force.",
                working: "F = \\frac{GMm}{r^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Set gravity equal to centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$, so $v^2 = GM/r$ and $v = \\sqrt{GM/r}$.",
                working:
                  "\\frac{GMm}{r^2} = \\frac{mv^2}{r} \\Rightarrow v = \\sqrt{\\frac{GM}{r}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mass $m$ cancels, so orbit speed depends only on $M$ and $r$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$v \\propto 1/\\sqrt{r}$: doubling $r$ reduces speed by factor $\\sqrt{2}$, so $v_{new} = v/\\sqrt{2}$ (lower, slower orbit).",
                working: "v_{new} = v/\\sqrt{2} \\approx 0.71\\,v",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$v = \\sqrt{GM/r}$; doubling $r$ gives $v = v_{old}/\\sqrt{2}$",
            commonErrors: [
              "Forgetting that gravity alone provides the centripetal force — no extra inward force exists.",
              "Thinking larger orbits need higher speed — speed decreases as $r$ increases.",
            ],
          },
        },
      ],
      correctChoiceId: "a",
    },
  ],
};

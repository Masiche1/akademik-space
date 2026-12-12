import type { Lesson } from "../../../types.ts";
import { geo, graphFigure, processFigure } from "../figures.ts";

export const lessonp13: Lesson = {
  id: "olphys-u1-lesson-1-3",
  code: "1-3",
  title: "Motion Calculations and Graphs",
  goal: "I CAN solve motion problems using suvat equations and interpret motion graphs.",
  standards: ["5054 1.3"],
  vocabulary: [
    { term: "Suvat", definition: "Equations of motion: s, u, v, a, t." },
    { term: "Initial velocity (u)", definition: "Velocity at start." },
    { term: "Final velocity (v)", definition: "Velocity at end." },
    {
      term: "Acceleration (a)",
      definition: "Rate of change of velocity: a = (v−u)/t.",
    },
    { term: "Distance-time graph", definition: "Gradient = speed." },
    {
      term: "Velocity-time graph",
      definition: "Gradient = acceleration; area = distance.",
    },
    { term: "Uniform acceleration", definition: "Constant acceleration." },
    {
      term: "Deceleration",
      definition: "Negative acceleration (slowing down).",
    },
  ],
  concepts: [
    {
      id: "olphys-u1-suvat",
      title: "Equations of motion",
      skill: "Apply suvat equations to solve motion problems.",
      lesson: {
        sections: [
          {
            heading: "The equations",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 30],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 5],
                    [10, 25],
                  ],
                  label: "v=u+at",
                },
              ],
              caption:
                "Choose the suvat equation containing the known and unknown variables.",
            }),
            body: "For uniform acceleration:\n\n1. **v = u + at**\n2. **s = ut + ½at²**\n3. **v² = u² + 2as**\n4. **s = ½(u+v)t**\n\nChoose based on known/unknown variables.",
          },
          {
            heading: "Method",
            figure: processFigure(
              [
                { title: "List u,v,a,s,t" },
                { title: "Find unknown" },
                { title: "Choose equation" },
                { title: "Substitute and solve" },
              ],
              { layout: "row", caption: "Systematic suvat method." },
            ),
            body: "1. List knowns: u, v, a, s, t\n2. Identify unknown\n3. Pick equation with those variables\n4. Substitute and solve",
          },
          {
            heading: "Free fall application",
            figure: geo({
              view: { x: [-1, 8], y: [-1, 6] },
              elements: [
                {
                  t: "line",
                  through: [
                    [-0.5, 0],
                    [7.5, 0],
                  ],
                },
                {
                  t: "curve",
                  points: [
                    [0, 5],
                    [2, 4.2],
                    [4, 2.6],
                    [6, 0.6],
                    [7, 0],
                  ],
                  smooth: true,
                  arrow: true,
                },
                { t: "circle", center: [7, 0], r: 0.2, fill: "url(#g-blue)" },
                { t: "segment", from: [7, 0], to: [7, -0.8], arrow: true },
                { t: "label", at: [7.4, -0.8], text: "g", offset: [0.3, 0] },
              ],
              caption: "Dropped object: u=0 and a=g downward.",
            }),
            body: "a = g = 9.8 m/s² (or 10 for estimation). Object dropped: u=0. Thrown up: u>0, a=−9.8.",
          },
        ],
        keyFormulas: [
          { name: "v=u+at", statement: "$v = u + at$" },
          { name: "s=ut+½at²", statement: "$s = ut + \\tfrac{1}{2}at^2$" },
          { name: "v²=u²+2as", statement: "$v^2 = u^2 + 2as$" },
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
            points: [{ at: [5, 30], label: "v=30 m/s" }],
            caption: "a=(30-10)/5=4 m/s².",
          }),
          problem:
            "A car accelerates from 10 m/s to 30 m/s in 5 s. Find acceleration.",
          solution: "a = (v−u)/t = (30−10)/5 = 4 m/s².",
        },
      },
      questions: [
        {
          id: "olphys-u1-suvat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'u' represent in suvat equations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Initial velocity" },
              { id: "b", text: "Final velocity" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "u", statement: "Initial velocity." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "u = u_{initial}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Initial velocity",
            commonErrors: ["u vs v confusion."],
          },
        },
        {
          id: "olphys-u1-suvat-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car goes from 5 m/s to 25 m/s in 10 s. Calculate acceleration.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 5],
                  [10, 25],
                ],
                label: "v",
              },
            ],
            caption: "Velocity changes from 5 to 25 m/s in 10 s.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "a=(v−u)/t", statement: "a = (v−u)/t." },
            ],
            steps: [
              { reasoning: "a = (25−5)/10.", marks: 1, markCode: "M" },
              { reasoning: "= 2 m/s².", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 m/s²",
            commonErrors: ["Using v+u instead of v−u."],
          },
        },
        {
          id: "olphys-u1-suvat-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is dropped from rest. How far does it fall in 2 s? (g=9.8)",
          figure: graphFigure({
            x: [0, 2],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 19.6],
                ],
                label: "drop",
              },
            ],
            caption: "u=0, a=g=9.8 m/s².",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s=ut+½at²",
                statement: "s = ut + ½at².",
              },
            ],
            steps: [
              { reasoning: "u=0, t=2, a=9.8.", marks: 1, markCode: "M" },
              { reasoning: "s = 0 + ½(9.8)(4).", marks: 1, markCode: "M" },
              { reasoning: "= 19.6 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "19.6 m",
            commonErrors: ["Using a=10 without noting assumption."],
          },
        },
        {
          id: "olphys-u1-suvat-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A car accelerates uniformly from rest at 3 m/s² for 8 s. Calculate final velocity and distance.",
          parts: [
            { label: "a", prompt: "Find final velocity.", marks: 3 },
            { label: "b", prompt: "Find distance.", marks: 3 },
            { label: "c", prompt: "State which equation used.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v=u+at; s=ut+½at².",
              },
            ],
            steps: [
              { part: "a", reasoning: "v = 0 + 3×8.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "= 24 m/s.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "s = 0 + ½(3)(64).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 96 m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "v=u+at for (a); s=ut+½at² for (b).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct equations.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 24 m/s (b) 96 m (c) v=u+at; s=ut+½at²",
            commonErrors: ["In (b) forgetting ½ factor."],
          },
        },
        {
          id: "olphys-u1-suvat-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the suvat equations, what does 's' represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed" },
              { id: "b", text: "Distance travelled" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s",
                statement: "Distance (displacement) travelled.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "s = \\text{distance}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Distance travelled",
            commonErrors: ["Confusing s with speed — different quantities."],
          },
        },
        {
          id: "olphys-u1-suvat-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cyclist accelerates uniformly from 4 m/s to 16 m/s in 6 s. Calculate the acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "acceleration", answer: 2, unit: "m/s²" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "a=(v−u)/t", statement: "a = (v−u)/t." },
            ],
            steps: [
              {
                reasoning: "a = (16−4)/6.",
                working: "a = \\frac{16-4}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2 m/s².",
                working: "\\frac{12}{6} = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m/s²",
            commonErrors: ["Using v+u instead of v−u."],
          },
        },
        {
          id: "olphys-u1-suvat-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why the suvat equations can only be used for uniform acceleration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Uniform acceleration",
                statement: "Suvat assumes constant acceleration.",
              },
            ],
            steps: [
              {
                reasoning: "Equations assume acceleration is constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If acceleration varies, the relationships do not hold.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The suvat equations assume acceleration is uniform (constant); if acceleration changes during the motion the equations give incorrect results.",
            commonErrors: [
              "Saying the equations always work — they need constant a.",
            ],
          },
        },
        {
          id: "olphys-u1-suvat-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A car slows from 25 m/s to 5 m/s in 10 s. What is its acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\ \\text{m/s}^2$" },
              { id: "b", text: "$-2\\ \\text{m/s}^2$" },
              { id: "c", text: "$3\\ \\text{m/s}^2$" },
              { id: "d", text: "$-3\\ \\text{m/s}^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "a=(v−u)/t",
                statement: "a = (5−25)/10 = −2 m/s².",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "a = \\frac{5-25}{10} = -2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $-2\\ \\text{m/s}^2$",
            commonErrors: [
              "Ignoring the sign — slowing down is negative acceleration.",
            ],
          },
        },
        {
          id: "olphys-u1-suvat-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A ball is thrown vertically upward at 19.6 m/s. Calculate the time taken to reach its maximum height. (g = 9.8 m/s²)",
          response: {
            type: "numeric",
            parts: [{ label: "time", answer: 2, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v=u+at",
                statement: "At maximum height v = 0.",
              },
            ],
            steps: [
              {
                reasoning: "At top v = 0.",
                working: "0 = 19.6 - 9.8t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange for t.",
                working: "t = \\frac{19.6}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2 s.",
                working: "t = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 s",
            commonErrors: ["Forgetting v=0 at maximum height."],
          },
        },
        {
          id: "olphys-u1-suvat-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "A car brakes uniformly from 30 m/s to rest in 12 s. Calculate the deceleration and the stopping distance.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "a=(v−u)/t; s=½(u+v)t.",
              },
            ],
            steps: [
              {
                reasoning: "a = (0−30)/12.",
                working: "a = \\frac{0-30}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= −2.5 m/s² (deceleration 2.5 m/s²).",
                working: "a = -2.5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "s = ½(30+0)×12.",
                working: "s = \\tfrac{1}{2}(30+0) \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 180 m.",
                working: "s = 180 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Deceleration = 2.5 m/s²; stopping distance = 180 m",
            commonErrors: [
              "Using s=ut+½at² incorrectly — s=½(u+v)t is quicker.",
            ],
          },
        },
        {
          id: "olphys-u1-suvat-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which suvat equation is most convenient when u, v and t are known but s is required?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$v^2 = u^2 + 2as$" },
              { id: "b", text: "$s = \\tfrac{1}{2}(u+v)t$" },
              { id: "c", text: "$v = u + at$" },
              { id: "d", text: "$s = ut + \\tfrac{1}{2}at^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat choice",
                statement:
                  "Pick equation containing only known and unknown variables.",
              },
            ],
            steps: [
              {
                reasoning: "s=½(u+v)t uses u,v,t only.",
                working: "s = \\tfrac{1}{2}(u+v)t",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $s = \\tfrac{1}{2}(u+v)t$",
            commonErrors: [
              "Choosing an equation that still contains the unknown a.",
            ],
          },
        },
        {
          id: "olphys-u1-suvat-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car starts from rest and accelerates uniformly at 2 m/s². (a) Calculate the time taken to travel 100 m. (b) Calculate its final velocity.",
          response: {
            type: "numeric",
            parts: [
              { label: "time", answer: 10, unit: "s" },
              { label: "final velocity", answer: 20, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "s=ut+½at²; v=u+at.",
              },
            ],
            steps: [
              {
                reasoning: "u=0, so s = ½at².",
                working: "100 = \\tfrac{1}{2} \\times 2 \\times t^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "t²=100, t=10 s.",
                working: "t = 10 \\text{ s}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "v = u+at = 0+2×10.",
                working: "v = 2 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 20 m/s.",
                working: "v = 20 \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 10 s (b) 20 m/s",
            commonErrors: ["Forgetting u=0 simplifies the equation."],
          },
        },
        {
          id: "olphys-u1-suvat-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A stone is dropped from a cliff and strikes the water 3.0 s later. Calculate the height of the cliff and the impact speed. (g = 9.8 m/s²)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Free fall",
                statement: "u=0, a=g; s=½at²; v=at.",
              },
            ],
            steps: [
              {
                reasoning: "h = ½ × 9.8 × 3².",
                working: "h = \\tfrac{1}{2} \\times 9.8 \\times 9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 44.1 m.",
                working: "h = 44.1 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "v = 9.8 × 3.",
                working: "v = at = 9.8 \\times 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 29.4 m/s.",
                working: "v = 29.4 \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Height = 44.1 m; impact speed = 29.4 m/s",
            commonErrors: ["Using v=u+at with u=9.8 instead of 0."],
          },
        },
        {
          id: "olphys-u1-suvat-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When a ball thrown vertically upward reaches its highest point, its velocity is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing" },
              { id: "b", text: "At its maximum value" },
              { id: "c", text: "Equal to the launch velocity" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertical throw",
                statement: "v = 0 momentarily at maximum height.",
              },
            ],
            steps: [
              {
                reasoning: "Ball stops rising momentarily.",
                working: "v = 0 \\text{ at top}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Zero",
            commonErrors: [
              "Confusing velocity with acceleration — acceleration is still g downward.",
            ],
          },
        },
        {
          id: "olphys-u1-suvat-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car moving at 15 m/s accelerates uniformly at 2 m/s² for 10 s. (a) Calculate its final velocity. (b) Calculate the distance travelled.",
          response: {
            type: "numeric",
            parts: [
              { label: "final velocity", answer: 35, unit: "m/s" },
              { label: "distance", answer: 250, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v=u+at; s=ut+½at².",
              },
            ],
            steps: [
              {
                reasoning: "v = 15 + 2×10.",
                working: "v = u + at = 15 + 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 35 m/s.",
                working: "v = 35 \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "s = 15×10 + ½×2×10².",
                working: "s = ut + \\tfrac{1}{2}at^2 = 150 + 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 250 m.",
                working: "s = 250 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 35 m/s (b) 250 m",
            commonErrors: ["Forgetting the ut term in s."],
          },
        },
        {
          id: "olphys-u1-suvat-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A ball is thrown vertically upward at 15 m/s. Take g = 10 m/s².",
          parts: [
            {
              label: "a",
              prompt: "Calculate the time to reach maximum height.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the maximum height reached.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the velocity when the ball returns to the launch point.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v=u+at; v²=u²+2as; symmetry of throw.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "0 = 15 − 10t.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "t = 1.5 s.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "h = ½×15×1.5 or v²=2gh.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 11.25 m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Same speed, opposite direction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "15 m/s downward.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1.5 s (b) 11.25 m (c) 15 m/s downward",
            commonErrors: ["In (c) giving +15 without direction."],
          },
        },
      ],
    },
    {
      id: "olphys-u1-motion-analysis",
      title: "Interpreting motion graphs",
      skill: "Read distance–time and velocity–time graphs for motion analysis.",
      lesson: {
        sections: [
          {
            heading: "Distance–time graph",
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
              caption: "v=u+at gives a straight-line v-t graph.",
            }),
            body: "- Gradient = speed\n- Horizontal = stationary\n- Steeper = faster\n- Curve = changing speed",
          },
          {
            heading: "Velocity–time graph",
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
                  label: "s-t",
                },
              ],
              caption: "Gradient of s-t gives speed.",
            }),
            body: "- Gradient = acceleration\n- Horizontal = constant velocity\n- Area under line = distance travelled\n- Below axis = negative velocity (backward)",
          },
          {
            heading: "Sketching",
            figure: graphFigure({
              x: [0, 12],
              y: [0, 25],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 12],
                    [12, 12],
                  ],
                  label: "accelerate then steady",
                },
                {
                  kind: "points",
                  points: [
                    [0, 3],
                    [4, 10],
                    [12, 10],
                  ],
                  label: "decelerate then steady",
                },
              ],
              caption: "Sketch consistent d-t and v-t graphs.",
            }),
            body: "Constant speed → straight line on both. Acceleration → curve on d-t, straight slope on v-t. Deceleration → negative gradient on v-t.",
          },
        ],
        keyFormulas: [
          {
            name: "Gradient",
            statement: "$\\text{speed} = \\dfrac{\\Delta s}{\\Delta t}$",
          },
          {
            name: "Area",
            statement: "$\\text{distance} = \\text{area under } v\\text{-}t$",
          },
        ],
        workedExample: {
          figure: graphFigure({
            x: [0, 10],
            y: [0, 25],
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
            caption: "Area under v-t gives distance.",
          }),
          problem:
            "On a v-t graph, a line goes from (0,10) to (5,30). Find acceleration and distance.",
          solution:
            "a = (30−10)/5 = 4 m/s². Distance = area = ½(10+30)×5 = 100 m.",
        },
      },
      questions: [
        {
          id: "olphys-u1-motion-analysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the gradient of a distance–time graph give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acceleration" },
              { id: "b", text: "Speed" },
              { id: "c", text: "Time" },
              { id: "d", text: "Distance" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Gradient = speed.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gradient} = \\text{speed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Speed",
            commonErrors: ["v-t gradient is acceleration."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does the area under a velocity–time graph represent?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Area = distance.",
              },
            ],
            steps: [
              { reasoning: "Area = distance.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The area under a velocity–time graph represents the distance travelled.",
            commonErrors: ["Gradient is acceleration not distance."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A v-t graph shows velocity increasing from 0 to 20 m/s over 4 s. Find acceleration and distance.",
          figure: graphFigure({
            x: [0, 4],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [4, 20],
                ],
                label: "v",
              },
            ],
            caption: "Acceleration = gradient; distance = area.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient=a, area=s.",
              },
            ],
            steps: [
              { reasoning: "a = 20/4 = 5 m/s².", marks: 1, markCode: "M" },
              { reasoning: "Area = ½×4×20 = 40 m.", marks: 1, markCode: "M" },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
              { reasoning: "Units.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "a = 5 m/s², distance = 40 m",
            commonErrors: ["Using rectangle not triangle for area."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to interpret distance–time and velocity–time graphs.",
          parts: [
            { label: "a", prompt: "d-t graph features.", marks: 3 },
            { label: "b", prompt: "v-t graph features.", marks: 3 },
            { label: "c", prompt: "Compare usefulness.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphs",
                statement: "d-t: gradient=speed; v-t: gradient=a, area=s.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gradient=speed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Horizontal=stationary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Steeper=faster.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Gradient=acceleration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Area=distance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Below axis=negative v.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "v-t gives more info (a and s).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "d-t simpler for speed.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) gradient=speed (b) gradient=a/area=s (c) v-t more informative",
            commonErrors: ["In (c) saying d-t gives acceleration."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance–time graph, a horizontal line shows that the object is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Accelerating" },
              { id: "b", text: "Stationary" },
              { id: "c", text: "Moving at constant speed" },
              { id: "d", text: "Decelerating" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Horizontal = no change in distance = stationary.",
              },
            ],
            steps: [
              {
                reasoning: "No change in position.",
                working: "\\text{gradient} = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Stationary",
            commonErrors: [
              "Confusing horizontal d-t line with horizontal v-t line.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "On a distance–time graph a straight line passes through (0 s, 0 m) and (10 s, 50 m). Calculate the speed.",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Speed = gradient = Δs/Δt.",
              },
            ],
            steps: [
              {
                reasoning: "speed = 50/10.",
                working: "\\frac{50}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 5 m/s.",
                working: "5 \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 m/s",
            commonErrors: ["Reading time as distance — axes matter."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a curve on a distance–time graph indicate about the object's motion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Curve = changing gradient = changing speed.",
              },
            ],
            steps: [
              {
                reasoning: "Curve means gradient is not constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So the speed is changing (accelerating/decelerating).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A curve on a distance–time graph shows that the object's speed is changing — the gradient (and hence speed) is not constant.",
            commonErrors: [
              "Saying it shows constant speed — that's a straight line.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "On a velocity–time graph, a horizontal line represents...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Constant velocity" },
              { id: "b", text: "Acceleration" },
              { id: "c", text: "Stationary object" },
              { id: "d", text: "Decreasing speed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Horizontal = zero gradient = constant velocity.",
              },
            ],
            steps: [
              {
                reasoning: "Zero gradient.",
                working: "a = 0 \\Rightarrow v \\text{ constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Constant velocity",
            commonErrors: [
              "Confusing with distance–time horizontal line (stationary).",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A velocity–time graph shows velocity increasing uniformly from 8 m/s to 32 m/s in 6 s. (a) Calculate the acceleration. (b) Calculate the distance travelled.",
          response: {
            type: "numeric",
            parts: [
              { label: "acceleration", answer: 4, unit: "m/s²" },
              { label: "distance", answer: 120, unit: "m" },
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
                reasoning: "a = (32−8)/6.",
                working: "a = \\frac{32-8}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4 m/s².",
                working: "a = 4 \\text{ m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Area = ½(8+32)×6 (trapezium).",
                working: "s = \\tfrac{1}{2}(8+32) \\times 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 120 m.",
                working: "s = 120 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 m/s² (b) 120 m",
            commonErrors: [
              "Using rectangle 32×6 for area instead of trapezium.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the velocity–time graph for a car that accelerates uniformly from rest for 5 s, then travels at constant velocity for 5 s.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient=a; horizontal=constant v.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First 5 s: straight line rising from origin (acceleration).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Next 5 s: horizontal line (constant velocity).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Axes labelled velocity vs time.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A straight line with positive gradient from the origin for the first 5 s, then a horizontal line at the final velocity for the next 5 s.",
            commonErrors: [
              "Drawing a curve instead of straight lines for uniform acceleration.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A distance–time graph becomes steeper with time. This shows the object is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speeding up" },
              { id: "b", text: "Moving backwards" },
              { id: "c", text: "Slowing down" },
              { id: "d", text: "Stationary" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Steeper gradient = greater speed.",
              },
            ],
            steps: [
              {
                reasoning: "Increasing gradient.",
                working: "\\text{steeper} \\Rightarrow \\text{faster}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Speeding up",
            commonErrors: ["Confusing gradient with the line itself."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "On a velocity–time graph a cyclist rides at 15 m/s for 4 s and then at 25 m/s for 6 s. (a) Calculate the distance covered in the first section. (b) Calculate the total distance.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 15],
                  [4, 15],
                  [10, 25],
                ],
                label: "v",
              },
            ],
            caption: "Constant speed sections on a v-t graph.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "first section", answer: 60, unit: "m" },
              { label: "total distance", answer: 210, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Distance = area under line = v×t for constant v.",
              },
            ],
            steps: [
              {
                reasoning: "s₁ = 15 × 4.",
                working: "s_1 = vt = 15 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 60 m.",
                working: "s_1 = 60 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "s₂ = 25 × 6 = 150 m; total = 60+150.",
                working: "s = 60 + 150",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 210 m.",
                working: "s = 210 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 60 m (b) 210 m",
            commonErrors: ["Adding velocities before multiplying by time."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe and explain the velocity–time graph for an object thrown vertically upward, ignoring air resistance (take g = 9.8 m/s²).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Free fall: straight line, gradient = −g.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Straight line with negative gradient (deceleration g).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Gradient = −9.8 m/s².", marks: 1, markCode: "M" },
              {
                reasoning: "Line crosses time axis at maximum height (v=0).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Continues below axis — negative velocity on return.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A straight line sloping downward with gradient −9.8 m/s²; it crosses the time axis where velocity is zero (maximum height) and continues below the axis showing negative velocity as the object falls back.",
            commonErrors: [
              "Stopping the graph at the axis — it continues below.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a velocity–time graph the line falls below the time axis. This means...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The acceleration is zero" },
              { id: "b", text: "The object is stationary" },
              { id: "c", text: "The velocity is negative" },
              { id: "d", text: "The speed is maximum" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement:
                  "Below axis = negative velocity (opposite direction).",
              },
            ],
            steps: [
              {
                reasoning: "Negative region.",
                working: "v < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The velocity is negative",
            commonErrors: [
              "Thinking below axis means stopped — it means moving backward.",
            ],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car accelerates uniformly from rest to 20 m/s in 5 s, then maintains 20 m/s for 10 s. (a) Calculate the distance covered while accelerating. (b) Calculate the total distance covered.",
          response: {
            type: "numeric",
            parts: [
              { label: "acceleration distance", answer: 50, unit: "m" },
              { label: "total distance", answer: 250, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Area = triangle + rectangle.",
              },
            ],
            steps: [
              {
                reasoning: "Triangle area = ½×5×20.",
                working: "\\tfrac{1}{2} \\times 5 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 50 m.",
                working: "s = 50 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Rectangle = 20×10 = 200 m; total = 50+200.",
                working: "s = 50 + 200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 250 m.",
                working: "s = 250 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 50 m (b) 250 m",
            commonErrors: ["Treating the acceleration section as a rectangle."],
          },
        },
        {
          id: "olphys-u1-motion-analysis-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A distance–time graph shows a journey with three sections: the object is stationary for 2 s, then moves at constant speed for 6 s, then moves faster for 4 s.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe what each section of the distance–time graph shows.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State how the corresponding velocity–time graph would differ.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain which graph can be used to find acceleration.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Motion graphs",
                statement: "d-t: gradient=speed; v-t: gradient=a, area=s.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Section 1: horizontal (stationary).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Section 2: constant positive gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Section 3: steeper gradient (faster).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "v-t shows velocity levels, not distance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Zero then constant v then higher constant v.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Steps not slopes.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Only v-t gives acceleration (gradient).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "d-t only gives speed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude v-t needed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) horizontal then slope then steeper slope (b) v-t shows stepped constant velocities (c) v-t gradient gives acceleration",
            commonErrors: ["In (c) saying d-t gradient gives acceleration."],
          },
        },
        {
          id: "cieolp-u1-motion-analysis-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a velocity-time graph for a car. (a) Calculate the acceleration during the first 5 s. (b) Calculate the distance travelled while accelerating. (c) Calculate the total distance travelled. (d) State the car's acceleration after 5 s.",
          figure: graphFigure({
            x: [0, 15],
            y: [0, 25],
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
              { at: [15, 20], label: "steady" },
            ],
            caption: "Velocity-time graph for the car.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v-t graph",
                statement: "Gradient = acceleration; area = distance.",
              },
            ],
            steps: [
              {
                reasoning: "Read $u=0$, $v=20$ m/s, $t=5$ s.",
                working: "u = 0,\\ v = 20,\\ t = 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate acceleration.",
                working: "a = \\frac{20-0}{5} = 4\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate areas for both sections.",
                working:
                  "s_1 = \\frac{1}{2}\\times5\\times20 = 50\\ \\text{m};\\ s_2 = 20\\times10 = 200\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State total distance and final acceleration.",
                working: "s = 250\\ \\text{m};\\ a = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4$ m/s² (b) $50$ m (c) $250$ m (d) $0$",
            commonErrors: [
              "Forgetting the second section is at constant velocity so acceleration is zero.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u1-suvat-graphs-notes",
      title: "Motion calculations and graphs — revision notes",
      summary: "Suvat equations, v-t graph gradient/area.",
      sections: [
        {
          heading: "Key facts",
          body: "v=u+at; s=ut+½at²; v²=u²+2as. d-t gradient=speed. v-t gradient=a, area=s. Free fall a=9.8.",
        },
        {
          heading: "Exam technique",
          body: "- List knowns first, pick right equation.\n- v-t area: triangle for uniform accel.\n- Watch units: m/s², m/s, m, s.",
        },
      ],
    },
  ],
};

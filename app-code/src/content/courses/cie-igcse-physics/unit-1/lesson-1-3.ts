import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure, processFigure } from "../figures.ts";

export const lessonp13: Lesson = {
  id: "ciep-u1-lesson-1-3",
  code: "1-3",
  title: "Motion Calculations and Graphs",
  goal: "I CAN solve motion problems using suvat equations and interpret motion graphs.",
  standards: ["0655 1.3"],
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
      id: "ciep-u1-suvat",
      title: "Equations of motion",
      skill: "Apply suvat equations to solve motion problems.",
      lesson: {
        sections: [
          {
            heading: "The equations",
            figure: acctTable(
              ["Equation", "Links"],
              [
                ["$v = u + at$", "final velocity"],
                ["$s = ut + \\frac12 at^2$", "displacement"],
                ["$v^2 = u^2 + 2as$", "no time needed"],
                ["$s = \\frac{u+v}{2}t$", "average velocity × time"],
              ],
              {
                caption:
                  "SUVAT equations — valid only for **uniform** acceleration.",
              },
            ),
            body: "For uniform acceleration:\n\n1. **v = u + at**\n2. **s = ut + ½at²**\n3. **v² = u² + 2as**\n4. **s = ½(u+v)t**\n\nChoose based on known/unknown variables.",
          },
          {
            heading: "Method",
            figure: processFigure(
              [
                {
                  title: "List knowns",
                  subtitle: "u, v, a, s, t — note which are missing",
                  icon: "ruler",
                },
                {
                  title: "Choose equation",
                  subtitle: "pick the SUVAT equation containing your unknown",
                  icon: "calculator",
                },
                {
                  title: "Substitute & solve",
                  subtitle: "keep units; check sign of a",
                  icon: "check-circle",
                },
              ],
              { caption: "Structured method for every SUVAT problem." },
            ),
            body: "1. List knowns: u, v, a, s, t\n2. Identify unknown\n3. Pick equation with those variables\n4. Substitute and solve",
          },
          {
            heading: "Free fall application",
            figure: graphFigure({
              x: [0, 3],
              y: [0, 35],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [3, 29.4],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "Free fall: $u = 0$, $a = g \\approx 9.8\\ \\text{m/s}^2$ — substitute into SUVAT.",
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
            caption: "$a = (v-u)/t$ from the v–t gradient.",
          }),
          solution: "a = (v−u)/t = (30−10)/5 = 4 m/s².",
        },
      },
      questions: [
        {
          id: "ciep-u1-suvat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'u' represent in suvat equations?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time" },
              { id: "b", text: "Final velocity" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Initial velocity" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Initial velocity",
            commonErrors: ["u vs v confusion."],
          },
        },
        {
          id: "ciep-u1-suvat-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car goes from 5 m/s to 25 m/s in 10 s. Calculate acceleration.",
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
          id: "ciep-u1-suvat-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is dropped from rest. How far does it fall in 2 s? (g=9.8)",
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
          id: "ciep-u1-suvat-q4",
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
          id: "ciep-u1-suvat-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which suvat equation does NOT contain the time $t$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$s = ut + \\tfrac{1}{2}at^2$" },
              { id: "b", text: "$s = \\tfrac{1}{2}(u+v)t$" },
              { id: "c", text: "$v = u + at$" },
              { id: "d", text: "$v^2 = u^2 + 2as$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v² = u² + 2as has no t.",
              },
            ],
            steps: [
              {
                reasoning: "Inspect equations.",
                working: "v^2 = u^2 + 2as",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $v^2 = u^2 + 2as$",
            commonErrors: ["Misreading which variables appear."],
          },
        },
        {
          id: "ciep-u1-suvat-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A car accelerates uniformly at 2 m/s² from an initial velocity of 4 m/s for 5 s. Calculate its final velocity.",
          response: {
            type: "numeric",
            parts: [{ label: "Final velocity", answer: 14, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "v=u+at", statement: "v = u + at." },
            ],
            steps: [
              {
                reasoning: "v = 4 + 2×5.",
                working: "v = 4 + 2 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 14 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "14 m/s",
            commonErrors: ["Using s instead of v formula."],
          },
        },
        {
          id: "ciep-u1-suvat-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the suvat equations, the symbol $u$ stands for…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "initial velocity" },
              { id: "b", text: "final velocity" },
              { id: "c", text: "acceleration" },
              { id: "d", text: "distance" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "u",
                statement: "u = initial velocity.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "u = u_{initial}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** initial velocity",
            commonErrors: ["u vs v confusion."],
          },
        },
        {
          id: "ciep-u1-suvat-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A stone is dropped from rest and falls for 3 s with g = 10 m/s² — find the distance fallen using $s = ut + \\tfrac{1}{2}at^2$. (b) Find its final velocity using $v = u + at$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Distance", answer: 45, unit: "m" },
              { label: "(b) Final velocity", answer: 30, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Suvat", statement: "u=0, a=g=10." },
            ],
            steps: [
              {
                reasoning: "s = 0 + ½×10×3².",
                working: "s = \\tfrac{1}{2} \\times 10 \\times 9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 45 m.", marks: 1, markCode: "A" },
              {
                reasoning: "v = 0 + 10×3.",
                working: "v = 10 \\times 3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 45 m (b) 30 m/s",
            commonErrors: ["Forgetting the ½ in (a); wrong sign on a."],
          },
        },
        {
          id: "ciep-u1-suvat-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the recommended method for solving a suvat problem.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Suvat method",
                statement:
                  "List knowns → identify unknown → choose equation → substitute.",
              },
            ],
            steps: [
              {
                reasoning: "List known variables u, v, a, s, t.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Identify the unknown.", marks: 1, markCode: "M" },
              {
                reasoning: "Pick equation containing knowns+unknown; solve.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "List the known quantities (u, v, a, s, t), identify what is unknown, choose the suvat equation that contains those variables, then substitute and solve — checking units.",
            commonErrors: ["Picking an equation missing the unknown."],
          },
        },
        {
          id: "ciep-u1-suvat-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A ball is thrown vertically upwards. While it is rising, its acceleration is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-9.8\\ \\text{m/s}^2$ (downward) throughout" },
              { id: "b", text: "$9.8\\ \\text{m/s}^2$ upward throughout" },
              { id: "c", text: "zero at the top only" },
              { id: "d", text: "changing direction with velocity" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Free fall",
                statement: "a = g always downward.",
              },
            ],
            steps: [
              {
                reasoning: "Gravity always acts downward.",
                working: "a = -g = -9.8\\ \\text{m/s}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $-9.8\\ \\text{m/s}^2$ (downward) throughout",
            commonErrors: [
              "Thinking acceleration is zero at the top — only velocity is momentarily zero.",
            ],
          },
        },
        {
          id: "ciep-u1-suvat-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object is dropped from rest and falls 45 m. Take g = 10 m/s². (a) Find its speed on hitting the ground using $v^2 = u^2 + 2as$. (b) Find the time of fall.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Final speed", answer: 30, unit: "m/s" },
              { label: "(b) Time", answer: 3, unit: "s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v²=u²+2as; v=u+at.",
              },
            ],
            steps: [
              {
                reasoning: "v² = 0 + 2×10×45 = 900.",
                working: "v^2 = 2 \\times 10 \\times 45",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 30 m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "t = v/a = 30/10.",
                working: "t = \\frac{30}{10}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 30 m/s (b) 3 s",
            commonErrors: ["Forgetting to square-root v² in (a)."],
          },
        },
        {
          id: "ciep-u1-suvat-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An object moving at constant velocity has acceleration…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero" },
              { id: "b", text: "equal to its velocity" },
              { id: "c", text: "equal to g" },
              { id: "d", text: "negative" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acceleration",
                statement: "a = Δv/t; constant v → a = 0.",
              },
            ],
            steps: [
              {
                reasoning: "No change in velocity.",
                working: "\\Delta v = 0 \\Rightarrow a = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** zero",
            commonErrors: ["Confusing speed with acceleration."],
          },
        },
        {
          id: "ciep-u1-suvat-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why choosing the correct suvat equation matters.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Suvat",
                statement:
                  "Each equation contains a different set of variables.",
              },
            ],
            steps: [
              {
                reasoning: "Equations contain different variables.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Must know the unknown and the knowns first.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wrong equation → cannot solve or get nonsense.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Each suvat equation relates a different combination of s, u, v, a and t; the correct one must contain the unknown together with only known quantities, so identifying knowns and the unknown first is essential.",
            commonErrors: ["Memorising equations without checking variables."],
          },
        },
        {
          id: "ciep-u1-suvat-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the suvat equations, the symbol $s$ represents…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "acceleration" },
              { id: "b", text: "displacement/distance travelled" },
              { id: "c", text: "time" },
              { id: "d", text: "speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s",
                statement: "s = displacement/distance.",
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
            finalAnswer: "**(b)** displacement/distance travelled",
            commonErrors: ["s is not speed."],
          },
        },
        {
          id: "ciep-u1-suvat-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A car accelerates uniformly from rest at 4 m/s².",
          parts: [
            { label: "a", prompt: "List the four suvat equations.", marks: 3 },
            {
              label: "b",
              prompt: "Calculate the distance travelled in 6 s.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the final velocity after 6 s and state the equation used.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Suvat",
                statement: "v=u+at; s=ut+½at²; v²=u²+2as; s=½(u+v)t.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Any three correct equations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All four listed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct symbols.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "s = 0 + ½×4×6².",
                working: "s = \\tfrac{1}{2} \\times 4 \\times 36",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 72 m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit m.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "v = 0 + 4×6.",
                working: "v = 4 \\times 6",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 24 m/s.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Equation: v = u + at.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) four equations (b) 72 m (c) 24 m/s using v=u+at",
            commonErrors: ["In (b) forgetting the ½ factor."],
          },
        },
        {
          id: "ciep-u1-suvat-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car accelerates uniformly from 10 m/s at 3 m/s² for 4 s. (a) Find its final velocity. (b) Find the distance travelled.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Final velocity", answer: 22, unit: "m/s" },
              { label: "(b) Distance", answer: 64, unit: "m" },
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
                reasoning: "v = 10 + 3×4.",
                working: "v = 10 + 3 \\times 4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 22 m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "s = 10×4 + ½×3×16 = 40 + 24.",
                working:
                  "s = 10 \\times 4 + \\tfrac{1}{2} \\times 3 \\times 4^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 64 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 22 m/s (b) 64 m",
            commonErrors: ["Dropping the ut term in (b) — u ≠ 0."],
          },
        },
      ],
    },
    {
      id: "ciep-u1-motion-analysis",
      title: "Interpreting motion graphs",
      skill: "Read distance–time and velocity–time graphs for motion analysis.",
      lesson: {
        sections: [
          {
            heading: "Distance–time graph",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 60],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 20],
                    [10, 50],
                  ],
                  color: "#2563eb",
                },
              ],
              caption: "d–t: gradient = speed. Curved line = changing speed.",
            }),
            body: "- Gradient = speed\n- Horizontal = stationary\n- Steeper = faster\n- Curve = changing speed",
          },
          {
            heading: "Velocity–time graph",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 40],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 5],
                    [4, 25],
                    [10, 25],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "v–t: gradient = acceleration; area = distance; matches SUVAT.",
            }),
            body: "- Gradient = acceleration\n- Horizontal = constant velocity\n- Area under line = distance travelled\n- Below axis = negative velocity (backward)",
          },
          {
            heading: "Sketching",
            figure: graphFigure({
              x: [0, 8],
              y: [0, 40],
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
                { at: [0, 10], label: "u" },
                { at: [5, 30], label: "v" },
              ],
              caption:
                "Uniform acceleration → straight v–t line; the triangle+rectangle area gives distance.",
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
          problem:
            "On a v-t graph, a line goes from (0,10) to (5,30). Find acceleration and distance.",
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
              { at: [0, 10], label: "$(0,10)$" },
              { at: [5, 30], label: "$(5,30)$" },
            ],
            caption: "Gradient gives $a$; trapezium area gives distance.",
          }),
          solution:
            "a = (30−10)/5 = 4 m/s². Distance = area = ½(10+30)×5 = 100 m.",
        },
      },
      questions: [
        {
          id: "ciep-u1-motion-analysis-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the gradient of a distance–time graph give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed" },
              { id: "b", text: "Distance" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Time" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Speed",
            commonErrors: ["v-t gradient is acceleration."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q2",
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
          id: "ciep-u1-motion-analysis-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A v-t graph shows velocity increasing from 0 to 20 m/s over 4 s. Find acceleration and distance.",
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
          id: "ciep-u1-motion-analysis-q4",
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
          id: "ciep-u1-motion-analysis-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a velocity-time graph, the gradient represents…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "time" },
              { id: "b", text: "speed" },
              { id: "c", text: "distance" },
              { id: "d", text: "acceleration" },
            ],
            correctChoiceId: "d",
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
                working: "\\text{gradient} = \\frac{\\Delta v}{\\Delta t} = a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** acceleration",
            commonErrors: ["Speed is on the d-t graph."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A distance-time graph is a straight line from (0 s, 0 m) to (20 s, 100 m). Calculate the speed.",
          response: {
            type: "numeric",
            parts: [{ label: "Speed", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t gradient",
                statement: "speed = Δs/Δt.",
              },
            ],
            steps: [
              {
                reasoning: "speed = 100/20.",
                working: "v = \\frac{100}{20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5 m/s",
            commonErrors: ["Reading the graph upside down."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The area under a velocity-time graph gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "distance travelled" },
              { id: "b", text: "acceleration" },
              { id: "c", text: "displacement only if v is constant" },
              { id: "d", text: "speed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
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
            finalAnswer: "**(a)** distance travelled",
            commonErrors: ["Gradient is acceleration."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object moves at a constant 12 m/s for 10 s. On a v-t graph this is a rectangle — find the distance travelled.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 120, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area = v × t.",
              },
            ],
            steps: [
              {
                reasoning: "Area = 12 × 10.",
                working: "s = 12 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 120 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "120 m",
            commonErrors: ["Multiplying by time twice."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the shape of a distance-time graph for an object accelerating uniformly from rest.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Increasing gradient → curve upward.",
              },
            ],
            steps: [
              {
                reasoning: "Speed increases → gradient increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Graph curves upwards (concave up).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Starts steepening from origin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A curve starting at the origin that gets progressively steeper — because the gradient equals speed, which is increasing.",
            commonErrors: [
              "Drawing a straight line — that would be constant speed.",
            ],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a velocity-time graph, the line crosses below the time axis. This means the object is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "decelerating to zero" },
              {
                id: "b",
                text: "moving with negative velocity (returning direction)",
              },
              { id: "c", text: "at rest" },
              { id: "d", text: "accelerating upwards" },
            ],
            correctChoiceId: "b",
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
                working: "v < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** moving with negative velocity (returning direction)",
            commonErrors: ["Below axis is motion, not rest."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A v-t graph shows velocity rising from 8 m/s to 32 m/s in 6 s — find the acceleration. (b) Find the distance covered in that time.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration", answer: 4, unit: "m/s²" },
              { label: "(b) Distance", answer: 120, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t graph",
                statement: "Gradient=a; area=trapezium ½(u+v)t.",
              },
            ],
            steps: [
              {
                reasoning: "a = (32−8)/6.",
                working: "a = \\frac{32-8}{6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 m/s².", marks: 1, markCode: "A" },
              {
                reasoning: "Area = ½(8+32)×6.",
                working: "s = \\tfrac{1}{2}(8+32) \\times 6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 120 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 4 m/s² (b) 120 m",
            commonErrors: [
              "In (b) using triangle area instead of trapezium (u ≠ 0).",
            ],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a distance-time graph, a horizontal section means the object is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "accelerating" },
              { id: "b", text: "moving at constant speed" },
              { id: "c", text: "moving backwards" },
              { id: "d", text: "stationary" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "d-t graph",
                statement: "Horizontal = no change in distance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{flat} \\Rightarrow v = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** stationary",
            commonErrors: ["Zero gradient means zero speed."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how the area under a velocity-time graph gives the distance travelled, including non-rectangular shapes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "v-t area",
                statement: "Area = velocity × time = distance.",
              },
            ],
            steps: [
              {
                reasoning: "Area = v × t for constant velocity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Split into triangles/rectangles for changing velocity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sum all areas = total distance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Distance equals the area under the v-t graph: for a rectangle it is v × t; for uniform acceleration use a triangle (½ × base × height) or trapezium (½(u+v)t), and sum all sections.",
            commonErrors: ["Using gradient to find distance."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On a distance-time graph, a steeper gradient means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "more time" },
              { id: "b", text: "lower speed" },
              { id: "c", text: "higher speed" },
              { id: "d", text: "greater acceleration" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** higher speed",
            commonErrors: ["d-t graph does not directly show acceleration."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A runner's motion is recorded: she stands still for 5 s, runs at 6 m/s for 10 s, then stands still for 5 s.",
          parts: [
            {
              label: "a",
              prompt: "Describe the distance-time graph for this motion.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the distance covered while running.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the shape of the corresponding velocity-time graph.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graphs",
                statement: "d-t: flat then slope then flat; v-t: 0→6→0.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Flat (stationary) for 5 s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Straight sloping line for 10 s.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Flat again for 5 s.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "distance = 6 × 10.",
                working: "s = 6 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 60 m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit m.", marks: 1, markCode: "B" },
              { part: "c", reasoning: "v=0 for 5 s.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "v=6 m/s for 10 s.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "v=0 for 5 s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) flat-slope-flat (b) 60 m (c) 0→6→0 m/s steps",
            commonErrors: ["In (a) drawing a curve for the running section."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A d-t graph rises 60 m over 12 s — find the speed. (b) A v-t graph shows a horizontal line at 15 m/s for 8 s — find the distance.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Speed", answer: 5, unit: "m/s" },
              { label: "(b) Distance", answer: 120, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Graph features",
                statement: "d-t gradient=speed; v-t area=distance.",
              },
            ],
            steps: [
              {
                reasoning: "speed = 60/12.",
                working: "v = \\frac{60}{12}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "distance = 15 × 8.",
                working: "s = 15 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 120 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5 m/s (b) 120 m",
            commonErrors: ["Swapping the two graph features."],
          },
        },
        {
          id: "ciep-u1-motion-analysis-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The velocity–time graph shows a car accelerating uniformly from 10 m/s to 30 m/s over 5 s, then braking uniformly to rest over the next 4 s. (a) Find the acceleration during the first stage. (b) Find the deceleration during the second stage. (c) Find the total distance travelled.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 35],
            series: [
              {
                kind: "points",
                points: [
                  [0, 10],
                  [5, 30],
                  [9, 0],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [5, 30], label: "30 m/s" },
              { at: [9, 0], label: "rest" },
            ],
            caption:
              "Two uniform stages — gradient for acceleration, area for distance.",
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
                reasoning: "First gradient = (30−10)/5.",
                working: "a = \\frac{30-10}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 m/s².", marks: 1, markCode: "A" },
              {
                reasoning: "Braking gradient = (0−30)/4 = −7.5 m/s².",
                working: "a = \\frac{0-30}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Distance = trapezium ½(10+30)×5 + triangle ½×4×30 = 100 + 60 = 160 m.",
                working:
                  "\\tfrac{1}{2}(10+30)\\times5 + \\tfrac{1}{2}\\times4\\times30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 m/s² (b) −7.5 m/s² (c) 160 m",
            commonErrors: [
              "In (c) using only part of the area; forgetting the trapezium for the first stage.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u1-suvat-graphs-notes",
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

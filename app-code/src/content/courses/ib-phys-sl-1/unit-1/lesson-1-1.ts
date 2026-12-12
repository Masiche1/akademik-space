import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  forceDiagram,
  graphFigure,
  processFigure,
  vectorFigure,
} from "../figures.ts";

export const lesson11: Lesson = {
  id: "physsl-u1-lesson-1-1",
  code: "1-1",
  title: "Motion in One Dimension",
  goal: "I CAN describe motion using displacement, velocity and acceleration, apply the equations of uniformly accelerated motion, and interpret distance–time and velocity–time graphs including free fall.",
  standards: ["Paper 1", "Paper 2", "Topic A.1"],
  vocabulary: [
    {
      term: "Displacement",
      definition:
        "Change in position of an object in a given direction; vector quantity measured in metres (m).",
    },
    {
      term: "Velocity",
      definition:
        "Rate of change of displacement; vector quantity measured in metres per second (m/s).",
    },
    {
      term: "Acceleration",
      definition:
        "Rate of change of velocity; vector quantity measured in metres per second squared (m/s²).",
    },
    {
      term: "Uniform acceleration",
      definition:
        "Motion in which the acceleration is constant, so the suvat equations apply.",
    },
    {
      term: "Free fall",
      definition:
        "Motion under gravity alone with acceleration g = 9.81 N/kg directed downwards.",
    },
    {
      term: "Velocity–time graph",
      definition:
        "Graph of velocity against time; its gradient is acceleration and the area under it is displacement.",
    },
  ],
  concepts: [
    {
      id: "physsl-u1-suvat",
      title: "Displacement, velocity, acceleration and the suvat equations",
      skill:
        "Apply $v=u+at$, $s=ut+\\frac{1}{2}at^2$ and $v^2=u^2+2as$ to uniformly accelerated motion.",
      lesson: {
        sections: [
          {
            heading: "Describing motion",
            figure: vectorFigure({
              vectors: [
                { label: "$v$", deg: 0, len: 3 },
                { label: "$a$", deg: 35, len: 1.6 },
              ],
              caption:
                "Velocity $v$ and acceleration $a$ are vectors — direction matters, not just size.",
            }),
            body: "**Displacement** $s$ is the change in position in a stated direction. **Velocity** $v = \\frac{\\Delta s}{\\Delta t}$ is the rate of change of displacement, and **acceleration** $a = \\frac{\\Delta v}{\\Delta t}$ is the rate of change of velocity. Both velocity and acceleration are vectors; a negative acceleration acting on an object moving in the positive direction is a deceleration.",
          },
          {
            heading: "The suvat equations",
            figure: acctTable(
              ["Equation", "Connects"],
              [
                ["$v = u + at$", "$v, u, a, t$"],
                ["$s = ut + \\frac{1}{2}at^2$", "$s, u, a, t$"],
                ["$v^2 = u^2 + 2as$", "$v, u, a, s$"],
                ["$s = \\frac{(u+v)}{2}t$", "$s, u, v, t$"],
              ],
              {
                caption:
                  "Pick the equation containing your three known quantities plus the unknown.",
              },
            ),
            body: "For motion with **uniform acceleration** the following four equations connect displacement $s$, initial velocity $u$, final velocity $v$, acceleration $a$ and time $t$:\n\n- $v = u + at$\n- $s = ut + \\frac{1}{2}at^2$\n- $v^2 = u^2 + 2as$\n- $s = \\frac{(u+v)}{2}t$\n\nThey are in the formula booklet. Choose the equation that contains the three quantities you know plus the one you want.",
          },
          {
            heading: "Strategy",
            figure: processFigure(
              [
                {
                  title: "List quantities",
                  subtitle: "u, v, a, s, t — mark the unknown",
                  icon: "ruler",
                },
                {
                  title: "Choose equation",
                  subtitle: "One with 3 knowns + 1 unknown",
                  icon: "triangle",
                },
                {
                  title: "Substitute & solve",
                  subtitle: "Keep signs consistent",
                  icon: "check-circle",
                },
              ],
              { caption: "A consistent sign convention avoids most suvat errors." },
            ),
            body: "First list $u$, $v$, $a$, $s$ and $t$, marking the unknown. Then select an equation containing only known quantities and one unknown. Always state a positive direction and keep signs consistent; a quantity acting against the chosen positive direction is negative.",
          },
        ],
        keyFormulas: [
          { name: "First equation", statement: "v = u + at" },
          { name: "Second equation", statement: "s = ut + \\frac{1}{2}at^2" },
          { name: "Third equation", statement: "v^2 = u^2 + 2as" },
        ],
        workedExample: {
          problem:
            "A car accelerates uniformly from 8 m/s to 20 m/s in 4.0 s. Find its acceleration and the distance travelled.",
          figure: graphFigure({
            x: [0, 5],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 8],
                  [4, 20],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [0, 8], label: "$u = 8$ m/s" },
              { at: [4, 20], label: "$v = 20$ m/s" },
            ],
            caption:
              "Gradient gives $a$; area under the line gives $s$.",
          }),
          solution:
            "$a = \\frac{v-u}{t} = \\frac{20-8}{4} = 3.0\\ \\text{m/s}^2$. For distance use $s = \\frac{(u+v)}{2}t = \\frac{8+20}{2} \\times 4 = 56\\ \\text{m}$.",
        },
      },
      questions: [
        {
          id: "physsl-u1-suvat-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A car accelerates uniformly from rest at $2.0$ m/s² for $5.0$ s. What is its final velocity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.5$ m/s" },
              { id: "b", text: "$20$ m/s" },
              { id: "c", text: "$7.5$ m/s" },
              { id: "d", text: "$10$ m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "v = u + at", statement: "v = u + at" },
            ],
            steps: [
              {
                reasoning: "From rest $u=0$; substitute $a=2.0$ and $t=5.0$.",
                working: "v = 0 + 2.0 \\times 5.0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $10$ m/s",
            commonErrors: [
              "Dividing by time instead of multiplying; confusing acceleration with velocity.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u1-suvat-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A train accelerates uniformly from rest at $0.50$ m/s² for $30$ s. What distance does it cover?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$450$ m" },
              { id: "b", text: "$15$ m" },
              { id: "c", text: "$112.5$ m" },
              { id: "d", text: "$225$ m" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ut + ½at²",
                statement: "s = ut + \\frac{1}{2}at^2",
              },
            ],
            steps: [
              {
                reasoning: "From rest $u=0$, so $s = \\frac{1}{2}at^2$.",
                working: "s = \\frac{1}{2} \\times 0.50 \\times 30^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "s = 225\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $225$ m",
            commonErrors: [
              "Omitting the factor $\\frac{1}{2}$, giving $450$ m.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A stone falls freely from rest through a vertical distance of $19.62$ m. Taking $g = 9.81$ N/kg, what is its speed just before hitting the ground?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.81$ m/s" },
              { id: "b", text: "$4.90$ m/s" },
              { id: "c", text: "$39.2$ m/s" },
              { id: "d", text: "$19.6$ m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as",
              },
            ],
            steps: [
              {
                reasoning: "Use $v^2 = u^2 + 2as$ with $u=0$ and $a=g=9.81$.",
                working: "v = \\sqrt{2 \\times 9.81 \\times 19.62}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = \\sqrt{384.9} = 19.6\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $19.6$ m/s",
            commonErrors: [
              "Using $v=gt$ without finding the time first; forgetting to take the square root.",
            ],
            examinerNote: "M1 A1. FT from a wrong substitution.",
          },
        },
        {
          id: "physsl-u1-suvat-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A car travels at a constant speed of $15$ m/s for $20$ s, then accelerates uniformly at $1.5$ m/s² for a further $10$ s along a straight road.",
          figure: graphFigure({
            x: [0, 32],
            y: [0, 35],
            series: [
              {
                kind: "points",
                points: [
                  [0, 15],
                  [20, 15],
                  [30, 30],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [20, 15], label: "stage 1 ends" },
              { at: [30, 30], label: "$v = 30$ m/s" },
            ],
            caption:
              "Stage 1 is a rectangle; stage 2 is a trapezium under the v–t graph.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the distance travelled during the first stage.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the velocity of the car at the end of the second stage.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the distance travelled during the second stage.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the total distance travelled by the car.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = vt",
                statement: "s = vt for constant speed.",
              },
              {
                kind: "formula",
                name: "suvat equations",
                statement:
                  "v = u + at; s = ut + \\frac{1}{2}at^2; s = \\frac{(u+v)}{2}t.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Constant speed, so use $s = vt$.",
                working: "s = 15 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 300\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v = u + at$ with $u=15$, $a=1.5$, $t=10$.",
                working: "v = 15 + 1.5 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 30\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use $s = ut + \\frac{1}{2}at^2$ (or $s=\\frac{(u+v)}{2}t$).",
                working:
                  "s = 15 \\times 10 + \\frac{1}{2} \\times 1.5 \\times 10^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "s = 150 + 75 = 225\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Add the distances from the two stages.",
                working: "300 + 225",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "525\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $300$ m (b) $30$ m/s (c) $225$ m (d) $525$ m",
            commonErrors: [
              "Using the final velocity $30$ m/s as the initial velocity in part (c).",
              "Forgetting the $\\frac{1}{2}$ in the displacement equation.",
            ],
            examinerNote: "FT is awarded in (c) and (d) from an incorrect (b).",
          },
        },
        {
          id: "physsl-u1-suvat-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A cyclist accelerates uniformly from rest at $1.5$ m/s² for $8.0$ s. What distance does the cyclist cover?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$24$ m" },
              { id: "b", text: "$12$ m" },
              { id: "c", text: "$96$ m" },
              { id: "d", text: "$48$ m" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "suvat equations",
                statement:
                  "v = u + at; s = ut + \\frac{1}{2}at^2; s = \\frac{(u+v)}{2}t.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the final velocity first: $v = u + at$ with $u = 0$.",
                working: "v = 0 + 1.5 \\times 8.0 = 12\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $s = \\frac{(u+v)}{2}t$ to get the distance.",
                working: "s = \\frac{0 + 12}{2} \\times 8.0 = 48\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $48$ m",
            commonErrors: [
              "Using $s = ut + \\frac{1}{2}at^2$ but forgetting $u = 0$ contributes nothing — that method gives the same answer if done correctly.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A motorbike accelerates uniformly from $10$ m/s to $30$ m/s in $5.0$ s. Calculate the distance travelled.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the distance travelled in metres.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Distance travelled in m", answer: 100, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = (u+v)t/2",
                statement: "s = \\frac{(u+v)}{2}t",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Use the average-velocity form $s = \\frac{(u+v)}{2}t$ since $u$, $v$ and $t$ are known.",
                working: "s = \\frac{10 + 30}{2} \\times 5.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 20 \\times 5.0 = 100\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ m",
            commonErrors: [
              "Using $v = u + at$ when $a$ is not given; multiplying final velocity by time without averaging.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A car travelling at $25$ m/s brakes with a uniform deceleration of $5.0$ m/s². How long does it take the car to stop?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5.0$ s" },
              { id: "b", text: "$10$ s" },
              { id: "c", text: "$125$ s" },
              { id: "d", text: "$0.20$ s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "v = u + at", statement: "v = u + at" },
            ],
            steps: [
              {
                reasoning:
                  "The car stops so $v = 0$; take the initial direction as positive so $a = -5.0$ m/s².",
                working: "0 = 25 + (-5.0)t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $t$.",
                working: "t = \\frac{25}{5.0} = 5.0\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $5.0$ s",
            commonErrors: [
              "Dividing $25$ by $5.0$ incorrectly or forgetting the car must reach $v = 0$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A stone is dropped from rest and falls through a vertical distance of $44.1$ m. Take $g = 9.81$ N/kg. Calculate the time of fall.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the time of fall in seconds.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Time of fall in s", answer: 3, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ½at²",
                statement: "s = \\frac{1}{2}at^2\\ \\text{from rest}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From rest $u = 0$, so use $s = \\frac{1}{2}gt^2$ with $a = g$.",
                working: "s = \\frac{1}{2}gt^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Rearrange for $t$ and substitute $s = 44.1$ m, $g = 9.81$ N/kg.",
                working:
                  "t = \\sqrt{\\frac{2 \\times 44.1}{9.81}} = \\sqrt{8.99}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "t = 3.00\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.00$ s",
            commonErrors: [
              "Forgetting the factor $\\frac{1}{2}$; taking the square root of only $2s$.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A ball is thrown vertically upwards with an initial speed of $15$ m/s. What is its maximum height? Take $g = 9.81$ N/kg and ignore air resistance.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7.34$ m" },
              { id: "b", text: "$23.0$ m" },
              { id: "c", text: "$5.74$ m" },
              { id: "d", text: "$11.5$ m" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as",
              },
            ],
            steps: [
              {
                reasoning:
                  "At maximum height $v = 0$; use $v^2 = u^2 + 2as$ with $a = -g$.",
                working: "0 = 15^2 - 2(9.81)s",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $s$.",
                working: "s = \\frac{225}{19.62} = 11.5\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $11.5$ m",
            commonErrors: [
              "Using $g = 10$ inconsistently with the given data; doubling the height (that is the total up-and-down distance logic error).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q10",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A train decelerates uniformly from $20$ m/s to $8.0$ m/s while covering a distance of $240$ m.",
          figure: graphFigure({
            x: [0, 20],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 20],
                  [17.1, 8],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [0, 20], label: "$u = 20$ m/s" },
              { at: [17.1, 8], label: "$v = 8$ m/s" },
            ],
            caption:
              "The shaded trapezium area equals the $240$ m displacement.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Calculate the deceleration of the train.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the time taken for the deceleration.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Deceleration in m/s²",
                answer: -0.7,
                unit: "m/s^2",
              },
              {
                label: "(b) Time in s",
                answer: 17.1,
                unit: "s",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as",
              },
              {
                kind: "formula",
                name: "s = (u+v)t/2",
                statement: "s = \\frac{(u+v)}{2}t",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Use $v^2 = u^2 + 2as$; time is not given so this is the suitable equation.",
                working: "8.0^2 = 20^2 + 2a(240)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Solve for $a$; the negative sign indicates deceleration.",
                working: "a = \\frac{64 - 400}{480} = -0.70\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $s = \\frac{(u+v)}{2}t$ which avoids needing the acceleration.",
                working: "240 = \\frac{20 + 8.0}{2}t",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "t = \\frac{240}{14} = 17.1\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $-0.70$ m/s² (deceleration $0.70$ m/s²) (b) $17.1$ s",
            commonErrors: [
              "Forgetting the negative sign for deceleration; using $v = u + at$ in (b) before finding $a$.",
            ],
            examinerNote:
              "M1 A1 in each part. Accept $0.70$ m/s² stated as deceleration.",
          },
        },
        {
          id: "physsl-u1-suvat-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A ball is thrown vertically upwards with a speed of $14$ m/s. Take the upwards direction as positive and $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the velocity of the ball $1.50$ s after it is thrown.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the maximum height reached by the ball.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Velocity in m/s",
                answer: -0.715,
                unit: "m/s",
                tolerance: 0.005,
              },
              {
                label: "(b) Maximum height in m",
                answer: 9.99,
                unit: "m",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = u + at",
                statement: "v = u + at with a = -9.81 m/s² upwards positive.",
              },
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Use $v = u + at$ with $u = 14$ m/s and $a = -9.81$ m/s².",
                working: "v = 14 - 9.81 \\times 1.50",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Evaluate; the negative sign means the ball is moving downwards.",
                working: "v = -0.715\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "At maximum height $v = 0$; use $v^2 = u^2 + 2as$.",
                working: "0 = 14^2 - 2(9.81)s",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = \\frac{196}{19.62} = 9.99\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-0.715$ m/s (b) $9.99$ m",
            commonErrors: [
              "Using $a = +9.81$ in (a); forgetting that part (b) measures height above the launch point.",
            ],
            examinerNote: "FT from a consistent sign convention.",
          },
        },
        {
          id: "physsl-u1-suvat-q12",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "An object moves with an initial velocity of $6.0$ m/s and a uniform acceleration of $3.0$ m/s² for $4.0$ s. Calculate its displacement during this time.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the displacement in metres.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Displacement in m", answer: 48, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ut + ½at²",
                statement: "s = ut + \\frac{1}{2}at^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "All of $u$, $a$ and $t$ are known, so use $s = ut + \\frac{1}{2}at^2$.",
                working:
                  "s = 6.0 \\times 4.0 + \\frac{1}{2} \\times 3.0 \\times 4.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate both terms.",
                working: "s = 24 + 24 = 48\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48$ m",
            commonErrors: [
              "Dropping the $ut$ term or the $\\frac{1}{2}$ factor.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "A runner accelerates uniformly from $2.0$ m/s to $10$ m/s while covering a distance of $20$ m. Calculate the acceleration of the runner.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration in m/s².",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Acceleration in m/s²", answer: 2.4, unit: "m/s^2" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Time is not given, so use $v^2 = u^2 + 2as$.",
                working: "10^2 = 2.0^2 + 2a(20)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rearrange for $a$.",
                working: "a = \\frac{100 - 4}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 2.4\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.4$ m/s²",
            commonErrors: [
              "Using $v = u + at$ without knowing $t$; subtracting velocities instead of squares.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-suvat-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A car starts from rest and accelerates uniformly at $2.0$ m/s² for $10$ s. It then travels at a constant speed for a further $20$ s.",
          figure: graphFigure({
            x: [0, 32],
            y: [0, 25],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 20],
                  [30, 20],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [10, 20], label: "$v = 20$ m/s" },
              { at: [30, 20], label: "constant speed" },
            ],
            caption:
              "Triangle then rectangle — total area is the total distance.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the distance travelled during the acceleration.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the total distance travelled by the car.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Distance in m", answer: 100, unit: "m" },
              { label: "(b) Total distance in m", answer: 500, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ½at²",
                statement: "s = \\frac{1}{2}at^2\\ \\text{from rest}",
              },
              {
                kind: "formula",
                name: "s = vt",
                statement: "s = vt\\ \\text{at constant speed}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "From rest, use $s = \\frac{1}{2}at^2$.",
                working: "s = \\frac{1}{2} \\times 2.0 \\times 10^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 100\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Final speed $v = at = 20$ m/s; second-stage distance is $20 \\times 20 = 400$ m; add to (a).",
                working: "100 + 400",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "500\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $100$ m (b) $500$ m",
            commonErrors: [
              "Forgetting to find the speed at the end of the acceleration stage before using $s = vt$.",
            ],
            examinerNote:
              "FT from (a) is not applicable; (b) depends on the speed found.",
          },
        },
        {
          id: "physsl-u1-suvat-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A ball is dropped from rest from the top of a cliff of height $45$ m. Take $g = 9.81$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt:
                "Determine the time taken for the ball to reach the ground.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Determine the speed of the ball just before it hits the ground.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Determine the velocity of the ball $2.0$ s after it is dropped.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Determine the distance fallen by the ball in the first $2.0$ s.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ½gt²",
                statement: "s = \\frac{1}{2}gt^2\\ \\text{from rest}",
              },
              {
                kind: "formula",
                name: "v = gt and v² = 2gs",
                statement: "v = gt;\\ v^2 = 2gs",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From rest use $s = \\frac{1}{2}gt^2$ with $s = 45$ m.",
                working: "45 = \\frac{1}{2}(9.81)t^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve for $t$.",
                working: "t = \\sqrt{\\frac{90}{9.81}} = 3.03\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v^2 = 2gs$ (or $v = gt$ with $t$ from (a)).",
                working: "v = \\sqrt{2 \\times 9.81 \\times 45}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate and state direction.",
                working: "v = 29.7\\ \\text{m/s downward}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $v = gt$ with $t = 2.0$ s.",
                working: "v = 9.81 \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate and state direction.",
                working: "v = 19.6\\ \\text{m/s downward}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Use $s = \\frac{1}{2}gt^2$ with $t = 2.0$ s.",
                working: "s = \\frac{1}{2} \\times 9.81 \\times 2.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "s = 19.6\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $3.03$ s (b) $29.7$ m/s downward (c) $19.6$ m/s downward (d) $19.6$ m",
            commonErrors: [
              "Using the height $45$ m for part (d) instead of the first $2.0$ s; forgetting to state direction in (b) and (c).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-suvat-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A ball is thrown vertically upwards at $18$ m/s from a balcony $10$ m above the ground. Take $g = 9.81$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the time taken to reach the highest point.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the height of the highest point above the balcony.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total time taken for the ball to reach the ground.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the velocity of the ball just before it hits the ground.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = u + at",
                statement: "v = u + at with a = -9.81 m/s² upwards positive.",
              },
              {
                kind: "formula",
                name: "s = ut + ½at²",
                statement:
                  "s = ut + \\frac{1}{2}at^2;\\ \\text{ground is at } s = -10\\ \\text{m}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "At the highest point $v = 0$; use $v = u + at$.",
                working: "0 = 18 - 9.81t",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "t = 1.83\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v^2 = u^2 + 2as$ with $v = 0$.",
                working: "s = \\frac{18^2}{2 \\times 9.81}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = 16.5\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Solve $-10 = 18t - \\frac{1}{2}(9.81)t^2$ for the positive root.",
                working:
                  "4.905t^2 - 18t - 10 = 0 \\Rightarrow t = 4.16\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the total time.",
                working: "t = 4.16\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Use $v = u + at$ with $t = 4.16$ s.",
                working: "v = 18 - 9.81 \\times 4.16 = -22.8\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State magnitude and direction.",
                working: "22.8\\ \\text{m/s downward}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.83$ s (b) $16.5$ m (c) $4.16$ s (d) $22.8$ m/s downward",
            commonErrors: [
              "Measuring height above ground instead of above the balcony in (b); taking only the upward part of the flight in (c).",
            ],
            examinerNote:
              "FT from (c) in (d). Quadratic formula or calculator solve accepted.",
          },
        },
      ],
    },
    {
      id: "physsl-u1-graphs",
      title: "Motion graphs and free fall",
      skill:
        "Interpret distance–time and velocity–time graphs and solve vertical free-fall problems with $g = 9.81$ N/kg.",
      lesson: {
        sections: [
          {
            heading: "Distance–time graphs",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 40],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [4, 20],
                    [10, 20],
                  ],
                  color: "#2563eb",
                  label: "s–t",
                },
              ],
              points: [
                { at: [4, 20], label: "moving" },
                { at: [7, 20], label: "stationary" },
              ],
              caption:
                "Gradient = speed; a horizontal section means the object is stationary.",
            }),
            body: "On a distance–time graph the **gradient is speed** and a horizontal section means the object is stationary. A curve with increasing gradient means the object is speeding up; a straight line means constant speed.",
          },
          {
            heading: "Velocity–time graphs",
            figure: graphFigure({
              x: [0, 10],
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
                  label: "v–t",
                },
              ],
              points: [
                { at: [4, 8], label: "area 1 = triangle" },
                { at: [7, 8], label: "area 2 = rectangle" },
              ],
              caption:
                "Gradient = acceleration; the area under the line = displacement.",
            }),
            body: "On a velocity–time graph the **gradient is acceleration** and the **area under the graph is displacement** (distance travelled when velocity keeps one sign). Triangles and rectangles give areas; a line sloping downwards means deceleration.",
          },
          {
            heading: "Free fall",
            figure: graphFigure({
              x: [0, 3],
              y: [-14, 14],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 12],
                    [1.22, 0],
                    [2.44, -12],
                  ],
                  color: "#2563eb",
                  label: "v–t (up positive)",
                },
              ],
              points: [
                { at: [0, 12], label: "$u = 12$ m/s" },
                { at: [1.22, 0], label: "highest point" },
                { at: [2.44, -12], label: "back to ground" },
              ],
              caption:
                "Acceleration is constant at $-9.81$ m/s² throughout — the slope never changes.",
            }),
            body: "An object in **free fall** has acceleration $g = 9.81$ N/kg downwards, whether moving up or down. When a ball is thrown vertically upwards, its velocity decreases at $9.81$ m/s every second until it reaches zero at the highest point, then it accelerates downwards. Take the direction of the initial motion as positive so that $a = -9.81$ m/s².",
          },
        ],
        keyFormulas: [
          {
            name: "Gradient of s–t graph",
            statement:
              "Speed = \\frac{\\text{change in distance}}{\\text{change in time}}",
          },
          {
            name: "Area under v–t graph",
            statement: "Displacement = area under velocity–time graph",
          },
          {
            name: "Free fall",
            statement: "a = -g = -9.81\\ \\text{m/s}^2\\ (upwards positive)",
          },
        ],
        workedExample: {
          problem:
            "A ball is thrown vertically upwards at 12 m/s. Find its velocity after 2.0 s. Take $g = 9.81$ N/kg.",
          figure: graphFigure({
            x: [0, 3],
            y: [-14, 14],
            series: [
              {
                kind: "points",
                points: [
                  [0, 12],
                  [1.22, 0],
                  [2.44, -12],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [0, 12], label: "$u$" },
              { at: [2, -7.62], label: "$v(2.0\\ \\text{s})$" },
            ],
            caption:
              "At $t = 2.0$ s the velocity has passed through zero and is negative — moving downwards.",
          }),
          solution:
            "Taking upwards as positive, $v = u + at = 12 + (-9.81)(2.0) = 12 - 19.62 = -7.62$ m/s, i.e. 7.62 m/s downwards.",
        },
      },
      questions: [
        {
          id: "physsl-u1-graphs-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "On a velocity–time graph, what does the area under the graph represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acceleration" },
              { id: "b", text: "Distance travelled" },
              { id: "c", text: "Force" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t graph",
                statement:
                  "Gradient = acceleration; area = displacement/distance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Area under $v$–$t$ has units of (m/s) × s = m, a distance.",
                working: "\\text{area} = \\int v\\,dt = s",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Distance travelled",
            commonErrors: [
              "Confusing the gradient (acceleration) with the area (distance).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u1-graphs-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A stone is dropped from rest. What is its velocity after $3.0$ s? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$29.4$ m/s downwards" },
              { id: "b", text: "$3.27$ m/s downwards" },
              { id: "c", text: "$14.7$ m/s downwards" },
              { id: "d", text: "$29.4$ m/s upwards" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "v = u + at", statement: "v = u + at" },
            ],
            steps: [
              {
                reasoning:
                  "From rest $u=0$; acceleration is $g$ downwards, so take magnitude $9.81$ m/s².",
                working: "v = 0 + 9.81 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and state direction.",
                working: "v = 29.4\\ \\text{m/s downwards}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $29.4$ m/s downwards",
            commonErrors: [
              "Using $\\frac{1}{2}gt$ or $gt^2$; stating upwards as the direction.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "An object accelerates uniformly from rest to $16$ m/s in $8$ s, then continues at a constant $16$ m/s for a further $4$ s. What total distance does it travel?",
          figure: graphFigure({
            x: [0, 13],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [8, 16],
                  [12, 16],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [8, 16], label: "triangle area" },
              { at: [10, 16], label: "rectangle area" },
            ],
            caption: "Total distance = total area under the v–t graph.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$64$ m" },
              { id: "b", text: "$96$ m" },
              { id: "c", text: "$192$ m" },
              { id: "d", text: "$128$ m" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Area under v–t graph",
                statement: "Distance = area under velocity–time graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Area 1 is a triangle: $\\frac{1}{2} \\times 8 \\times 16 = 64$ m. Area 2 is a rectangle: $16 \\times 4 = 64$ m.",
                working: "64 + 64",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total distance.",
                working: "128\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $128$ m",
            commonErrors: [
              "Treating the first stage as a rectangle $8 \\times 16 = 128$ m.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A ball is projected vertically upwards with an initial speed of $12$ m/s from the ground. Take $g = 9.81$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Determine the time taken to reach the highest point.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Determine the maximum height reached by the ball.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Determine the total time the ball is in the air.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the velocity of the ball just before it hits the ground.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = u + at",
                statement: "v = u + at with a = -9.81 m/s² upwards positive.",
              },
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "At the highest point $v=0$; use $v=u+at$.",
                working: "0 = 12 - 9.81t",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "t = 1.22\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v^2=u^2+2as$ with $v=0$.",
                working: "0 = 12^2 - 2(9.81)s",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = \\frac{144}{19.62} = 7.34\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Motion is symmetric: time down equals time up.",
                working: "t_{\\text{total}} = 2 \\times 1.22",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "2.44\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "By symmetry the ball returns with the same speed it was thrown, directed downwards.",
                working: "v = 12\\ \\text{m/s downwards}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State magnitude and direction.",
                working: "12\\ \\text{m/s downward}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.22$ s (b) $7.34$ m (c) $2.44$ s (d) $12$ m/s downwards",
            commonErrors: [
              "Forgetting to double the time in (c).",
              "Stating the velocity in (d) as upwards.",
            ],
            examinerNote:
              "Allow $\\frac{u}{g}$ and $\\frac{u^2}{2g}$ methods in (a) and (b).",
          },
        },
        {
          id: "physsl-u1-graphs-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "On a velocity–time graph, what does the gradient represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Distance travelled" },
              { id: "b", text: "Time" },
              { id: "c", text: "Acceleration" },
              { id: "d", text: "Speed" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t graph",
                statement: "Gradient = acceleration; area = displacement.",
              },
            ],
            steps: [
              {
                reasoning: "The gradient is $\\frac{\\Delta v}{\\Delta t}$.",
                working: "\\frac{\\Delta v}{\\Delta t}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "That ratio is the definition of acceleration.",
                working: "a = \\frac{\\Delta v}{\\Delta t}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Acceleration",
            commonErrors: [
              "Confusing gradient with area; the area gives displacement.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A distance–time graph for an object moving in a straight line is a straight line sloping upwards. What does this show about the object's motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The object moves at constant speed" },
              { id: "b", text: "The object is accelerating" },
              { id: "c", text: "The object is at rest" },
              { id: "d", text: "The object is decelerating" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "s–t graph",
                statement: "Gradient of distance–time graph = speed.",
              },
            ],
            steps: [
              {
                reasoning: "A straight line has a constant gradient.",
                working: "\\text{constant gradient}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The gradient of a distance–time graph is speed, so the speed is constant.",
                working: "\\text{constant speed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The object moves at constant speed",
            commonErrors: [
              "Thinking any upward slope means acceleration; on an s–t graph only a curve shows changing speed.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which feature of a velocity–time graph gives the displacement of an object?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The area under the line" },
              { id: "b", text: "The maximum value of the velocity" },
              { id: "c", text: "The intercept on the velocity axis" },
              { id: "d", text: "The gradient of the line" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Area under v–t graph",
                statement: "Displacement = area under velocity–time graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Displacement is the change in velocity integrated over time.",
                working: "\\Delta s = \\int v\\,dt",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Integration corresponds to area under the graph.",
                working: "\\text{area} = s",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The area under the line",
            commonErrors: [
              "Choosing the gradient, which gives acceleration instead.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A cyclist rides at a steady speed of $6.0$ m/s for $15$ s. Calculate the distance travelled.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the distance travelled in metres.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Distance travelled in m", answer: 90, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = vt",
                statement: "s = vt\\ \\text{for constant speed}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Speed is constant, so distance is speed times time.",
                working: "s = 6.0 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 90\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$90$ m",
            commonErrors: ["Dividing speed by time instead of multiplying."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "The velocity of an object increases uniformly from $4.0$ m/s to $12$ m/s over $8.0$ s. Calculate the displacement of the object during this time.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the displacement in metres.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Displacement in m", answer: 64, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = (u+v)t/2",
                statement: "s = \\frac{(u+v)}{2}t",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "For uniform acceleration the average velocity is $\\frac{u+v}{2}$.",
                working: "\\bar{v} = \\frac{4.0 + 12}{2} = 8.0\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Displacement is average velocity times time.",
                working: "s = \\bar{v}t = 8.0 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 64\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$64$ m",
            commonErrors: [
              "Using the final velocity $12$ m/s as if it were constant throughout.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A velocity increases uniformly from $5.0$ m/s to $15$ m/s in $10$ s. What is the displacement during this time?",
          parts: [
            {
              label: "a",
              prompt: "Calculate the displacement in metres.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Displacement in m", answer: 100, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = (u+v)t/2",
                statement: "s = \\frac{(u+v)}{2}t",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Average velocity $\\frac{5.0+15}{2} = 10$ m/s; displacement $= \\bar{v}t$.",
                working: "s = \\frac{5.0 + 15}{2} \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 10 \\times 10 = 100\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$100$ m",
            commonErrors: ["Using $15 \\times 10$ as the displacement."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 2,
          stem: "A ball is thrown vertically upwards at $10$ m/s. Taking the upwards direction as positive and $g = 9.81$ N/kg, what is its velocity $1.0$ s after being thrown?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.81$ m/s upwards" },
              { id: "b", text: "$0.19$ m/s upwards" },
              { id: "c", text: "$-0.19$ m/s" },
              { id: "d", text: "$19.6$ m/s downwards" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = u + at",
                statement: "v = u + at with a = -9.81 m/s² upwards positive.",
              },
            ],
            steps: [
              {
                reasoning: "Use $v = u + at$ with $a = -g$.",
                working: "v = 10 - 9.81 \\times 1.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Evaluate; a positive result means the ball still moves upwards.",
                working: "v = 0.19\\ \\text{m/s upward}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $0.19$ m/s upwards",
            commonErrors: [
              "Using $a = +9.81$ and getting $19.8$ m/s; misreading a small positive value as downwards.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The velocity of an object increases uniformly from $0$ to $12$ m/s in $6.0$ s and then remains constant at $12$ m/s for $4.0$ s.",
          figure: graphFigure({
            x: [0, 11],
            y: [0, 15],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [6, 12],
                  [10, 12],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [6, 12], label: "$v = 12$ m/s" },
              { at: [10, 12], label: "t = 10 s" },
            ],
            caption: "Read displacement from the areas under each stage.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Calculate the displacement during the first $6.0$ s.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the total displacement of the object.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Displacement in m", answer: 36, unit: "m" },
              { label: "(b) Total displacement in m", answer: 84, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Area under v–t graph",
                statement: "Displacement = area under velocity–time graph.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "First stage is a triangle under the v–t graph: $\\frac{1}{2} \\times 6.0 \\times 12$.",
                working: "s = \\frac{1}{2} \\times 6.0 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "s = 36\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Second stage is a rectangle $12 \\times 4.0 = 48$ m; add the areas.",
                working: "36 + 48",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "84\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $36$ m (b) $84$ m",
            commonErrors: [
              "Treating the first stage as a rectangle $6.0 \\times 12$; forgetting to add the second stage.",
            ],
            examinerNote: "M1 A1 in each part.",
          },
        },
        {
          id: "physsl-u1-graphs-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A stone is thrown vertically upwards from the ground with a speed of $20$ m/s. Take $g = 9.81$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Determine the time taken to reach the highest point.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Determine the maximum height reached.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Time in s",
                answer: 2.04,
                unit: "s",
                tolerance: 0.01,
              },
              {
                label: "(b) Maximum height in m",
                answer: 20.4,
                unit: "m",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = u + at",
                statement: "v = u + at with a = -9.81 m/s² upwards positive.",
              },
              {
                kind: "formula",
                name: "v² = u² + 2as",
                statement: "v^2 = u^2 + 2as.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "At the highest point $v = 0$; use $v = u + at$.",
                working: "0 = 20 - 9.81t",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "t = \\frac{20}{9.81} = 2.04\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v^2 = u^2 + 2as$ with $v = 0$.",
                working: "s = \\frac{20^2}{2 \\times 9.81}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = 20.4\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.04$ s (b) $20.4$ m",
            commonErrors: [
              "Forgetting the negative sign of $g$ when upwards is positive; halving the height incorrectly.",
            ],
            examinerNote: "Allow $u/g$ and $u^2/2g$ methods.",
          },
        },
        {
          id: "physsl-u1-graphs-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A ball is dropped from rest from a height of $20$ m above the ground. Take $g = 9.81$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the time taken to reach the ground.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the speed of the ball just before it hits the ground.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Time in s",
                answer: 2.02,
                unit: "s",
                tolerance: 0.01,
              },
              {
                label: "(b) Speed in m/s",
                answer: 19.8,
                unit: "m/s",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "s = ½gt²",
                statement: "s = \\frac{1}{2}gt^2\\ \\text{from rest}",
              },
              { kind: "formula", name: "v² = 2gs", statement: "v^2 = 2gs" },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "From rest use $s = \\frac{1}{2}gt^2$ with $s = 20$ m.",
                working: "20 = \\frac{1}{2}(9.81)t^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "t = \\sqrt{\\frac{40}{9.81}} = 2.02\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Use $v^2 = 2gs$ directly, or $v = gt$ with $t$ from (a).",
                working: "v = \\sqrt{2 \\times 9.81 \\times 20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate and state direction.",
                working: "v = 19.8\\ \\text{m/s downward}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.02$ s (b) $19.8$ m/s downward",
            commonErrors: [
              "Using $t = 2.0$ s rounded too early and compounding the error; forgetting direction.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-graphs-q15",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A velocity–time graph shows a horizontal line. What does this indicate about the object's motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The object moves with constant velocity" },
              { id: "b", text: "The object is at rest" },
              { id: "c", text: "The object is accelerating" },
              { id: "d", text: "The object has zero displacement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "v–t graph",
                statement:
                  "Horizontal line: dv/dt = 0, so velocity is constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A horizontal line means zero gradient, hence zero acceleration.",
                working: "a = \\frac{dv}{dt} = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Zero acceleration means constant velocity (which may be zero only if the line lies on the time axis).",
                working: "v = \\text{constant}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The object moves with constant velocity",
            commonErrors: [
              "Assuming constant velocity means at rest — the line could be above the axis.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-graphs-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "The velocity–time graph of an object moving in a straight line consists of two stages: the velocity increases uniformly from $0$ to $16$ m/s in $8.0$ s, then decreases uniformly to $0$ in a further $4.0$ s.",
          figure: graphFigure({
            x: [0, 13],
            y: [0, 20],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [8, 16],
                  [12, 0],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [8, 16], label: "peak $v = 16$ m/s" },
              { at: [4, 8], label: "stage 1" },
              { at: [10, 8], label: "stage 2" },
            ],
            caption:
              "Two triangular areas; gradients give the accelerations.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration during the first stage.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the deceleration during the second stage.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the displacement during the first stage.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the total displacement of the object.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v–t graph",
                statement: "Gradient = acceleration; area = displacement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Acceleration is the gradient of the first stage: $\\frac{16}{8.0}$.",
                working: "a = \\frac{16}{8.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 2.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Deceleration is the magnitude of the gradient of the second stage: $\\frac{16}{4.0}$.",
                working: "a = \\frac{16}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "4.0\\ \\text{m/s}^2\\ \\text{(deceleration)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Area under stage 1 is a triangle.",
                working: "s = \\frac{1}{2} \\times 8.0 \\times 16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "s = 64\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Area under stage 2 is a triangle $\\frac{1}{2} \\times 4.0 \\times 16 = 32$ m; add.",
                working: "64 + 32",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "96\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $2.0$ m/s² (b) $4.0$ m/s² deceleration (c) $64$ m (d) $96$ m",
            commonErrors: [
              "Using velocity change per total time for (a); forgetting the second triangle in (d).",
            ],
            examinerNote: "M1 A1 in each part.",
          },
        },
        {
          id: "physsl-u1-graphs-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The velocity–time graph shows an object accelerating uniformly from rest to $8.0$ m/s in $4.0$ s, then travelling at a constant $8.0$ m/s for a further $4.0$ s.",
          figure: graphFigure({
            x: [0, 9],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [4, 8],
                  [8, 8],
                ],
                color: "#2563eb",
                label: "v–t",
              },
            ],
            points: [
              { at: [4, 8], label: "$v = 8$ m/s" },
              { at: [6, 8], label: "constant $v$" },
            ],
            caption:
              "The graph is essential — read the gradient and the areas.",
          }),
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration during the first $4.0$ s.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the total displacement of the object.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Acceleration in m/s²",
                answer: 2.0,
                unit: "m/s^2",
              },
              { label: "(b) Total displacement in m", answer: 48, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "v–t graph",
                statement: "Gradient = acceleration; area = displacement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Acceleration is the gradient of the first stage: $\\frac{8.0 - 0}{4.0}$.",
                working: "a = \\frac{8.0}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 2.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Total displacement is the total area: triangle $\\frac{1}{2} \\times 4.0 \\times 8.0$ plus rectangle $8.0 \\times 4.0$.",
                working: "s = \\frac{1}{2} \\times 4.0 \\times 8.0 + 8.0 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = 16 + 32 = 48\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.0$ m/s² (b) $48$ m",
            commonErrors: [
              "Using the total time $8.0$ s in the gradient for (a); treating the first stage as a rectangle.",
            ],
            examinerNote: "M1 A1 in each part.",
          },
        },
      ],
    },
  ],
};

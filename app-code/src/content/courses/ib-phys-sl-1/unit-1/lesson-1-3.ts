import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  processFigure,
  vectorFigure,
} from "../figures.ts";

export const lesson13: Lesson = {
  id: "physsl-u1-lesson-1-3",
  code: "1-3",
  title: "Momentum and Impulse",
  goal: "I CAN calculate momentum and impulse, apply the impulse–momentum relation, and use conservation of momentum to analyse collisions and explosions.",
  standards: ["Paper 1", "Paper 2", "Topic A.2"],
  vocabulary: [
    {
      term: "Momentum",
      definition:
        "Product of mass and velocity, $p = mv$; vector quantity measured in kg m/s.",
    },
    {
      term: "Impulse",
      definition:
        "Product of force and time, $J = F\\Delta t$; equals the change in momentum.",
    },
    {
      term: "Impulse–momentum principle",
      definition:
        "$F\\Delta t = \\Delta p$: the change in momentum equals the impulse delivered by the resultant force.",
    },
    {
      term: "Conservation of momentum",
      definition:
        "In an isolated system the total momentum before an interaction equals the total momentum after it.",
    },
    {
      term: "Elastic collision",
      definition:
        "Collision in which kinetic energy as well as momentum is conserved.",
    },
    {
      term: "Inelastic collision",
      definition:
        "Collision in which momentum is conserved but some kinetic energy is lost, e.g. bodies sticking together.",
    },
  ],
  concepts: [
    {
      id: "physsl-u1-momentum",
      title: "Momentum and impulse",
      skill:
        "Use $p = mv$, $J = F\\Delta t$ and $F\\Delta t = \\Delta p$ to analyse forces during collisions.",
      lesson: {
        sections: [
          {
            heading: "Momentum",
            figure: acctTable(
              ["Quantity", "Symbol", "Unit"],
              [
                ["Momentum", "$p = mv$", "kg m/s"],
                ["Impulse", "$J = F\\Delta t$", "N s"],
                ["Force", "$F$", "N"],
              ],
              {
                caption:
                  "Note $1$ N s $= 1$ kg m/s — impulse equals change in momentum.",
              },
            ),
            body: "**Momentum** $p = mv$ is a vector measured in kg m/s. A large mass or high velocity gives large momentum, which is why heavy or fast objects are hard to stop.",
          },
          {
            heading: "Impulse",
            figure: graphFigure({
              x: [0, 0.12],
              y: [0, 60],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [0.05, 50],
                    [0.1, 0],
                  ],
                  color: "#2563eb",
                  label: "F–t",
                },
              ],
              points: [
                { at: [0.05, 50], label: "$F_{\\max}$" },
                { at: [0.1, 0], label: "$t$" },
              ],
              caption:
                "Impulse is the **area under the force–time graph** — same $\\Delta p$, smaller $F$ for longer $\\Delta t$.",
            }),
            body: "**Impulse** $J = F\\Delta t$ is the product of the average resultant force and the contact time. The impulse–momentum principle states $F\\Delta t = \\Delta p = mv - mu$. For a given change in momentum, a larger force acts for a shorter time: crumple zones and airbags increase $\\Delta t$ to reduce $F$.",
          },
          {
            heading: "Working with vectors",
            figure: vectorFigure({
              vectors: [
                { label: "$p_i$ (before)", deg: 0, len: 3 },
                { label: "$p_f$ (after, reversed)", deg: 180, len: 3 },
              ],
              caption:
                "On rebound the final momentum points the opposite way, so $\\Delta p = p_f - p_i$ adds the magnitudes.",
            }),
            body: "Momentum is a vector, so changes must be signed. If a ball rebounds, its final momentum has the opposite sign to its initial momentum and $\\Delta p$ is the sum of the two magnitudes.",
          },
        ],
        keyFormulas: [
          { name: "Momentum", statement: "p = mv" },
          { name: "Impulse", statement: "J = F\\Delta t" },
          {
            name: "Impulse–momentum",
            statement: "F\\Delta t = \\Delta p = mv - mu",
          },
        ],
        workedExample: {
          problem:
            "A $0.20$ kg ball moving at $15$ m/s is stopped by a catcher's mitt in $0.050$ s. Find the average force exerted.",
          figure: graphFigure({
            x: [0, 0.06],
            y: [0, 80],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [0.05, 60],
                ],
                color: "#2563eb",
                label: "F–t (average)",
              },
            ],
            points: [
              { at: [0.025, 60], label: "$F = 60$ N" },
              { at: [0.05, 0], label: "$\\Delta t = 0.050$ s" },
            ],
            caption:
              "Area $= F\\Delta t = \\Delta p = 3.0$ kg m/s — the impulse on the ball.",
          }),
          solution:
            "$\\Delta p = 0 - (0.20 \\times 15) = -3.0$ kg m/s. $F = \\frac{\\Delta p}{\\Delta t} = \\frac{3.0}{0.050} = 60$ N.",
        },
      },
      questions: [
        {
          id: "physsl-u1-momentum-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is the SI unit of momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "joule (J)" },
              { id: "b", text: "newton (N)" },
              { id: "c", text: "kg m/s" },
              { id: "d", text: "watt (W)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum",
                statement: "p = mv; unit kg m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Mass in kg times velocity in m/s.",
                working: "\\text{kg} \\times \\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** kg m/s",
            commonErrors: ["Confusing momentum with force (N = kg m/s²)."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "physsl-u1-momentum-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.0$ kg trolley moves at $3.0$ m/s. What is its momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.5$ kg m/s" },
              { id: "b", text: "$6.0$ kg m/s" },
              { id: "c", text: "$5.0$ kg m/s" },
              { id: "d", text: "$9.0$ kg m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv" },
            ],
            steps: [
              {
                reasoning: "Substitute into $p=mv$.",
                working: "p = 2.0 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "p = 6.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $6.0$ kg m/s",
            commonErrors: ["Dividing mass by velocity."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A constant force of $50$ N acts on a $5.0$ kg mass for $0.20$ s. What is the change in velocity of the mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.50$ m/s" },
              { id: "b", text: "$200$ m/s" },
              { id: "c", text: "$10$ m/s" },
              { id: "d", text: "$2.0$ m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "FΔt = Δp",
                statement: "F\\Delta t = \\Delta p = m\\Delta v",
              },
            ],
            steps: [
              {
                reasoning:
                  "Impulse $J = F\\Delta t = 50 \\times 0.20 = 10$ N s equals $m\\Delta v$.",
                working: "\\Delta v = \\frac{F\\Delta t}{m} = \\frac{10}{5.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\Delta v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $2.0$ m/s",
            commonErrors: [
              "Computing $F/m$ without multiplying by time, or multiplying by mass.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q4",
          figure: vectorFigure({
            vectors: [
              { label: "$p_i = +1.8$ kg m/s", deg: 0, len: 3 },
              { label: "$p_f = -1.2$ kg m/s", deg: 180, len: 2 },
            ],
            caption:
              "Rebound reverses the momentum sign, so $\\Delta p = p_f - p_i = -3.0$ kg m/s.",
          }),
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $0.15$ kg ball travelling horizontally at $12$ m/s strikes a wall and rebounds at $8.0$ m/s in the opposite direction. The contact lasts $0.040$ s. Take the initial direction as positive.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the initial momentum of the ball.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the change in momentum of the ball.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the average force exerted by the wall on the ball.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the impulse delivered to the ball.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv." },
              {
                kind: "formula",
                name: "Impulse–momentum",
                statement: "J = F\\Delta t = \\Delta p.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Initial momentum $p = mv$.",
                working: "p_i = 0.15 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p_i = 1.8\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Rebound is negative: $\\Delta p = mv - mu = 0.15(-8.0) - 1.8$.",
                working: "\\Delta p = -1.2 - 1.8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate; magnitude is $3.0$ kg m/s.",
                working: "\\Delta p = -3.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Average force $F = \\Delta p / \\Delta t$.",
                working: "F = \\frac{3.0}{0.040}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 75\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Impulse equals the change in momentum in magnitude.",
                working: "J = 3.0\\ \\text{N s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the value.",
                working: "J = 3.0\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.8$ kg m/s (b) $-3.0$ kg m/s (magnitude $3.0$) (c) $75$ N (d) $3.0$ N s",
            commonErrors: [
              "Computing $\\Delta p$ as $1.8 - 1.2 = 0.6$ by ignoring the reversal of direction.",
            ],
            examinerNote:
              "FT from (b) in (c) and (d). Sign convention must be consistent.",
          },
        },
        {
          id: "physsl-u1-momentum-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The momentum of an object is defined as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mass $\\times$ velocity" },
              { id: "b", text: "mass $\\times$ acceleration" },
              { id: "c", text: "force $\\times$ time" },
              { id: "d", text: "mass $\\times$ displacement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum",
                statement: "p = mv;\\ \\text{vector, unit kg m/s}.",
              },
            ],
            steps: [
              {
                reasoning: "Momentum is the product of mass and velocity.",
                working: "p = mv",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Its unit is kg m/s.",
                working: "\\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** mass $\\times$ velocity",
            commonErrors: [
              "Confusing $p = mv$ with $F = ma$ or $J = F\\Delta t$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The impulse delivered to an object is equal to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "its weight times the distance moved" },
              { id: "b", text: "its kinetic energy" },
              { id: "c", text: "its final momentum" },
              { id: "d", text: "the change in its momentum" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Impulse–momentum principle",
                statement: "J = F\\Delta t = \\Delta p",
              },
            ],
            steps: [
              {
                reasoning: "Impulse is $J = F\\Delta t$.",
                working: "J = F\\Delta t",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "By the impulse–momentum principle this equals the change in momentum.",
                working: "J = \\Delta p",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** the change in its momentum",
            commonErrors: [
              "Thinking impulse equals final momentum — it equals the change in momentum.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A ball strikes a wall and rebounds with the same speed at which it arrived. Compared with its momentum just before impact, the change in momentum of the ball is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "twice the magnitude of the momentum" },
              { id: "b", text: "half the magnitude of the momentum" },
              { id: "c", text: "zero" },
              { id: "d", text: "equal to the magnitude of the momentum" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Δp = mv − mu",
                statement:
                  "\\Delta p = mv - mu;\\ \\text{rebound reverses direction}",
              },
            ],
            steps: [
              {
                reasoning:
                  "The rebound velocity has the opposite sign: $\\Delta p = mv_f - mv_i = -mv - mv$.",
                working: "\\Delta p = -2mv",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The magnitude of the change is twice the momentum magnitude.",
                working: "|\\Delta p| = 2mv",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** twice the magnitude of the momentum",
            commonErrors: [
              "Assuming $\\Delta p = 0$ because the speed is unchanged — direction matters.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $0.50$ kg ball moves at $12$ m/s. Calculate its momentum.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the momentum in kg m/s.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Momentum in kg m/s", answer: 6, unit: "kg m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute mass and velocity into $p = mv$.",
                working: "p = 0.50 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 6.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.0$ kg m/s",
            commonErrors: ["Dividing mass by velocity instead of multiplying."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A car of mass $1500$ kg travels at $20$ m/s. Calculate its momentum.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the momentum in kg m/s.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Momentum in kg m/s", answer: 30000, unit: "kg m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into $p = mv$.",
                working: "p = 1500 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 3.0 \\times 10^4\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.0 \\times 10^4$ kg m/s",
            commonErrors: [
              "Arithmetic slips with large numbers; giving the answer in g m/s instead of kg m/s.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A $2.0$ kg object speeds up uniformly from $3.0$ m/s to $7.0$ m/s. Calculate the change in its momentum.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the change in momentum in kg m/s.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "Change in momentum in kg m/s",
                answer: 8,
                unit: "kg m/s",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Δp = mΔv",
                statement: "\\Delta p = m(v - u) = m\\Delta v",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Change in momentum is final minus initial momentum: $\\Delta p = m(v - u)$.",
                working: "\\Delta p = 2.0 \\times (7.0 - 3.0)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate the velocity change.",
                working: "\\Delta v = 4.0\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate the momentum change.",
                working: "\\Delta p = 8.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8.0$ kg m/s",
            commonErrors: [
              "Computing $mv$ for the final momentum only; subtracting masses instead of velocities.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-momentum-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $0.20$ kg ball initially at rest is struck by a bat and leaves at $15$ m/s. The contact between bat and ball lasts $0.040$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the change in momentum of the ball.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the average force exerted on the ball by the bat.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Change in momentum in kg m/s",
                answer: 3,
                unit: "kg m/s",
              },
              { label: "(b) Average force in N", answer: 75, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Δp = mv − mu",
                statement: "\\Delta p = mv - mu.",
              },
              {
                kind: "formula",
                name: "FΔt = Δp",
                statement: "F\\Delta t = \\Delta p",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Initial momentum is zero, so $\\Delta p = mv$.",
                working: "\\Delta p = 0.20 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "\\Delta p = 3.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Average force $F = \\Delta p / \\Delta t$.",
                working: "F = \\frac{3.0}{0.040}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 75\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $3.0$ kg m/s (b) $75$ N",
            commonErrors: [
              "Forgetting the ball started from rest; dividing by mass instead of time.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-momentum-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A $0.10$ kg ball moving at $20$ m/s strikes a wall and rebounds at $15$ m/s in the opposite direction. The contact lasts $0.050$ s. Take the initial direction as positive.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the change in momentum of the ball.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the magnitude of the average force exerted by the wall on the ball.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Change in momentum in kg m/s",
                answer: -3.5,
                unit: "kg m/s",
              },
              { label: "(b) Average force in N", answer: 70, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Δp = mv − mu",
                statement:
                  "\\Delta p = mv - mu;\\ \\text{rebound velocity is negative}.",
              },
              {
                kind: "formula",
                name: "FΔt = Δp",
                statement: "F = \\frac{\\Delta p}{\\Delta t}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rebound velocity is $-15$ m/s; $\\Delta p = m(v - u) = 0.10 \\times (-15 - 20)$.",
                working: "\\Delta p = -3.5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the signed value.",
                working: "\\Delta p = -3.5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Average force magnitude $F = |\\Delta p| / \\Delta t$.",
                working: "F = \\frac{3.5}{0.050}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 70\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-3.5$ kg m/s (b) $70$ N",
            commonErrors: [
              "Computing $\\Delta p = 0.10 \\times (20 - 15) = 0.5$ by ignoring the reversal of direction.",
            ],
            examinerNote:
              "FT from (a) in (b). Consistent sign convention required.",
          },
        },
        {
          id: "physsl-u1-momentum-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A constant horizontal force of $80$ N acts on a $4.0$ kg trolley for $0.50$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the impulse delivered to the trolley.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the change in velocity of the trolley.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Impulse in N s", answer: 40, unit: "N s" },
              {
                label: "(b) Change in velocity in m/s",
                answer: 10,
                unit: "m/s",
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "J = FΔt", statement: "J = F\\Delta t" },
              {
                kind: "law",
                name: "Impulse–momentum principle",
                statement: "J = \\Delta p = m\\Delta v",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Impulse is force times time.",
                working: "J = 80 \\times 0.50",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "J = 40\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Since $J = m\\Delta v$, $\\Delta v = J/m$.",
                working: "\\Delta v = \\frac{40}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "\\Delta v = 10\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $40$ N s (b) $10$ m/s",
            commonErrors: [
              "Dividing impulse by time again; forgetting $\\Delta p = m\\Delta v$ needs the mass.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-momentum-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg trolley moving at $4.0$ m/s is brought to rest by a constant braking force acting for $0.80$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the change in momentum of the trolley.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the average braking force.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Change in momentum in kg m/s",
                answer: -8,
                unit: "kg m/s",
              },
              { label: "(b) Average force in N", answer: 10, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Δp = mv − mu",
                statement: "\\Delta p = mv - mu;\\ v = 0\\ \\text{finally}.",
              },
              {
                kind: "formula",
                name: "FΔt = Δp",
                statement: "F = \\frac{\\Delta p}{\\Delta t}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Final velocity is zero: $\\Delta p = 0 - (2.0 \\times 4.0)$.",
                working: "\\Delta p = -8.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the signed value.",
                working: "\\Delta p = -8.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Average force $F = |\\Delta p|/\\Delta t$.",
                working: "F = \\frac{8.0}{0.80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 10\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $-8.0$ kg m/s (b) $10$ N",
            commonErrors: [
              "Using $\\Delta p = +8.0$ without checking direction; dividing by mass instead of time.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-momentum-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A stationary shell of mass $2.0$ kg explodes into two fragments of masses $0.80$ kg and $1.20$ kg that move in opposite directions along a straight line. The $0.80$ kg fragment moves off at $12$ m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the momentum of the $0.80$ kg fragment.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the momentum of the $1.20$ kg fragment.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the speed of the $1.20$ kg fragment.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the direction of motion of the $1.20$ kg fragment.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement:
                  "Total momentum stays zero: the fragments' momenta are equal and opposite.",
              },
              { kind: "formula", name: "p = mv", statement: "p = mv" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Momentum of the light fragment $p = mv$.",
                working: "p = 0.80 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 9.6\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Total momentum remains zero, so the heavy fragment's momentum is equal and opposite.",
                working: "p_{1.2} = -9.6\\ \\text{kg m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the value.",
                working: "p = -9.6\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Speed $v = |p|/m$.",
                working: "v = \\frac{9.6}{1.20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 8.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Negative momentum means motion opposite to the light fragment.",
                working: "p < 0 \\Rightarrow \\text{opposite direction}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the direction.",
                working: "\\text{Opposite to the } 0.80\\ \\text{ kg fragment}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $9.6$ kg m/s (b) $-9.6$ kg m/s (c) $8.0$ m/s (d) opposite to the $0.80$ kg fragment",
            commonErrors: [
              "Equating speeds rather than momenta; giving the heavy fragment a higher speed.",
            ],
            examinerNote: "FT from (b) in (c).",
          },
        },
        {
          id: "physsl-u1-momentum-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A ball of mass $0.050$ kg moving horizontally at $30$ m/s is caught and brought to rest by a person's hands. The stopping takes $0.020$ s.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the momentum of the ball just before it is caught.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the change in momentum of the ball.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the average force exerted on the ball by the hands.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the impulse delivered to the ball.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv" },
              {
                kind: "formula",
                name: "Impulse–momentum",
                statement: "J = F\\Delta t = \\Delta p",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Momentum before the catch $p = mv$.",
                working: "p = 0.050 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 1.5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Final velocity is zero, so $\\Delta p = 0 - 1.5$.",
                working: "\\Delta p = -1.5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the signed value.",
                working: "\\Delta p = -1.5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Average force $F = |\\Delta p|/\\Delta t$.",
                working: "F = \\frac{1.5}{0.020}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 75\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Impulse equals the magnitude of the change in momentum.",
                working: "J = 1.5\\ \\text{N s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the value.",
                working: "J = 1.5\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.5$ kg m/s (b) $-1.5$ kg m/s (c) $75$ N (d) $1.5$ N s",
            commonErrors: [
              "Giving $\\Delta p = +1.5$ without a sign convention; confusing impulse (N s) with force (N).",
            ],
            examinerNote: "FT from (b) in (c) and (d).",
          },
        },
      ],
    },
    {
      id: "physsl-u1-collisions",
      title: "Conservation of momentum",
      skill:
        "Apply conservation of momentum to collisions, explosions and objects sticking together.",
      lesson: {
        sections: [
          {
            heading: "The principle",
            figure: processFigure(
              [
                {
                  title: "Isolated system",
                  subtitle: "No external resultant force",
                  icon: "git-branch",
                },
                {
                  title: "Zero impulse",
                  subtitle: "$\\sum F_{\\text{ext}} = 0$ during collision",
                  icon: "x-circle",
                },
                {
                  title: "p conserved",
                  subtitle: "Total momentum before = after",
                  icon: "check-circle",
                },
              ],
              { caption: "Momentum is conserved in every collision." },
            ),
            body: "In an **isolated system** — no external resultant force — total momentum is conserved:\n\n$$\\sum p_{\\text{before}} = \\sum p_{\\text{after}}$$\n\nThis holds for all collisions. For two bodies colliding along a line, $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.",
          },
          {
            heading: "Collisions and explosions",
            figure: vectorFigure({
              vectors: [
                { label: "$p_A$ before", deg: 0, len: 2.6 },
                { label: "$p_B = 0$ before", deg: 180, len: 0.4 },
              ],
              resultant: {
                label: "$p_A' + p_B' = p_A$ after",
                deg: 0,
                len: 2.6,
              },
              caption:
                "In an explosion the single initial momentum splits into equal-and-opposite fragment momenta.",
            }),
            body: "In an **inelastic collision** the bodies may stick together, so they share a common final velocity $v = \\frac{m_1u_1 + m_2u_2}{m_1+m_2}$. In an **explosion** a stationary object breaks into pieces whose momenta must sum to zero — if one piece moves one way, the others must carry equal momentum the other way.",
          },
          {
            heading: "Energy note",
            figure: acctTable(
              ["Collision type", "Momentum", "Kinetic energy"],
              [
                ["Elastic", "conserved", "conserved"],
                ["Inelastic (stick)", "conserved", "not conserved — some becomes thermal energy"],
              ],
              {
                caption:
                  "Momentum is ALWAYS conserved in collisions; KE only in elastic ones.",
              },
            ),
            body: "Momentum is always conserved in collisions, but kinetic energy is only conserved in **elastic** collisions. In inelastic collisions kinetic energy is lost, usually as heat and sound.",
          },
        ],
        keyFormulas: [
          {
            name: "Conservation",
            statement: "\\sum p_{\\text{before}} = \\sum p_{\\text{after}}",
          },
          {
            name: "Sticking together",
            statement: "v = \\frac{m_1u_1 + m_2u_2}{m_1+m_2}",
          },
          {
            name: "Explosion",
            statement: "\\sum m_i v_i = 0 for pieces from rest",
          },
        ],
        workedExample: {
          problem:
            "A $2.0$ kg trolley moving at $3.0$ m/s collides with a stationary $1.0$ kg trolley and they stick together. Find their common velocity.",
          figure: vectorFigure({
            vectors: [
              { label: "$p_A = 6.0$ kg m/s", deg: 0, len: 3 },
              { label: "$p_B = 0$", deg: 180, len: 0.4 },
            ],
            resultant: {
              label: "$p = (2.0+1.0)v$",
              deg: 0,
              len: 3,
            },
            caption:
              "Total momentum $6.0$ kg m/s is shared by the combined $3.0$ kg mass.",
          }),
          solution:
            "$v = \\frac{2.0 \\times 3.0 + 1.0 \\times 0}{2.0+1.0} = \\frac{6.0}{3.0} = 2.0$ m/s.",
        },
      },
      questions: [
        {
          id: "physsl-u1-collisions-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In an isolated system undergoing a collision, what happens to the total momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It decreases" },
              { id: "b", text: "It becomes zero" },
              { id: "c", text: "It increases" },
              { id: "d", text: "It remains constant" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "Total momentum of an isolated system is constant.",
              },
            ],
            steps: [
              {
                reasoning: "Momentum is conserved in all collisions.",
                working: "\\sum p_{\\text{before}} = \\sum p_{\\text{after}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It remains constant",
            commonErrors: [
              "Thinking kinetic energy conservation implies momentum conservation — the reverse is true.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "physsl-u1-collisions-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.0$ kg trolley moving at $3.0$ m/s collides with a stationary $1.0$ kg trolley. They stick together. What is their common velocity after the collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.0$ m/s" },
              { id: "b", text: "$1.0$ m/s" },
              { id: "c", text: "$3.0$ m/s" },
              { id: "d", text: "$6.0$ m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1+m_2)v",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conserve momentum: $v = \\frac{2.0 \\times 3.0}{3.0}$.",
                working: "v = \\frac{6.0}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2.0$ m/s",
            commonErrors: [
              "Dividing by only one mass; forgetting the second trolley was stationary.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A stationary $4.0$ kg object explodes into two pieces of masses $1.0$ kg and $3.0$ kg that move in opposite directions along a line. The $1.0$ kg piece moves off at $6.0$ m/s. What is the speed of the $3.0$ kg piece?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$18$ m/s" },
              { id: "b", text: "$6.0$ m/s" },
              { id: "c", text: "$2.0$ m/s" },
              { id: "d", text: "$0.50$ m/s" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement:
                  "Total momentum stays zero: momenta of the pieces are equal and opposite.",
              },
            ],
            steps: [
              {
                reasoning: "Set $1.0 \\times 6.0 + 3.0v = 0$.",
                working: "3.0v = -6.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the magnitude.",
                working: "v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $2.0$ m/s",
            commonErrors: [
              "Equating speeds rather than momenta; giving $6.0$ m/s or $18$ m/s.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $3.0$ kg trolley moving at $4.0$ m/s collides with a stationary $1.0$ kg trolley on a frictionless track. The trolleys stick together after the collision.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total momentum of the system before the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the common velocity of the trolleys after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total kinetic energy of the system before the collision.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the kinetic energy lost in the collision.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1+m_2)v.",
              },
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Only the first trolley moves: $p = mv$.",
                working: "p = 3.0 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 12\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sticking together: $v = \\frac{12}{4.0}$.",
                working: "v = \\frac{3.0 \\times 4.0}{3.0+1.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 3.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "KE before = $\\frac{1}{2}m_1u_1^2$ only.",
                working: "E_k = \\frac{1}{2} \\times 3.0 \\times 4.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E_k = 24\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "KE after = $\\frac{1}{2}(4.0)(3.0)^2 = 18$ J; loss = $24-18$.",
                working: "24 - 18",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "6.0\\ \\text{J lost}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $12$ kg m/s (b) $3.0$ m/s (c) $24$ J (d) $6.0$ J",
            commonErrors: [
              "Including the stationary trolley's KE as zero incorrectly handled; forgetting KE is not conserved in this inelastic collision.",
            ],
            examinerNote: "FT from (b) in (d).",
          },
        },
        {
          id: "physsl-u1-collisions-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The total momentum of a system of colliding objects is conserved provided that...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the collision is elastic" },
              {
                id: "b",
                text: "no external resultant force acts on the system",
              },
              { id: "c", text: "the objects have equal masses" },
              { id: "d", text: "kinetic energy is conserved" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "Total momentum is constant in an isolated system.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conservation of momentum requires an isolated system with no external resultant force.",
                working:
                  "F_{\\text{ext}} = 0 \\Rightarrow \\sum p = \\text{constant}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Internal forces during the collision cannot change the total momentum.",
                working: "\\Delta p_{\\text{total}} = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** no external resultant force acts on the system",
            commonErrors: [
              "Thinking the collision must be elastic for momentum conservation — it applies to all collisions.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In an inelastic collision in which the objects stick together, which quantity is conserved?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Momentum only" },
              { id: "b", text: "Both momentum and kinetic energy" },
              { id: "c", text: "Neither momentum nor kinetic energy" },
              { id: "d", text: "Kinetic energy only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "Momentum is conserved in all collisions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Momentum is conserved in every collision, elastic or inelastic.",
                working: "\\sum p_{\\text{before}} = \\sum p_{\\text{after}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Kinetic energy is lost (as heat and sound) when objects stick together.",
                working: "E_k \\text{ is not conserved}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Momentum only",
            commonErrors: [
              "Assuming kinetic energy is always conserved in collisions.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two trolleys of equal mass $m$ collide elastically head-on: one moving at speed $u$ and the other stationary. After the collision...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "both move at $u/2$" },
              { id: "b", text: "both rebound at speed $u$" },
              { id: "c", text: "the moving trolley continues at $u$" },
              {
                id: "d",
                text: "the moving trolley stops and the stationary one moves at $u$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elastic collision",
                statement:
                  "For equal masses in a 1D elastic collision, velocities are exchanged.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conservation of momentum and kinetic energy for equal masses gives velocity exchange: $v_1 = 0$, $v_2 = u$.",
                working: "v_1 = u_2 = 0,\\ v_2 = u_1 = u",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the statement describing the exchange.",
                working: "\\text{velocities exchanged}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** the moving trolley stops and the stationary one moves at $u$",
            commonErrors: [
              "Thinking both trolleys move together — that describes a perfectly inelastic collision.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $5.0$ kg trolley moves at $4.0$ m/s. Calculate its momentum.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the momentum in kg m/s.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Momentum in kg m/s", answer: 20, unit: "kg m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "p = mv", statement: "p = mv" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into $p = mv$.",
                working: "p = 5.0 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 20\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20$ kg m/s",
            commonErrors: [
              "Dividing mass by velocity; giving the answer in N instead of kg m/s.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A stationary object of mass $2.0$ kg explodes into two pieces of equal mass $1.0$ kg that move in opposite directions. One piece moves at $5.0$ m/s. Calculate the speed of the other piece.",
          parts: [
            { label: "a", prompt: "Calculate the speed in m/s.", marks: 3 },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Speed in m/s", answer: 5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement:
                  "Total momentum stays zero, so the pieces' momenta are equal and opposite.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Set the momenta equal and opposite: $m_1v_1 = m_2v_2$.",
                working: "1.0 \\times 5.0 = 1.0 \\times v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "The masses are equal so the speeds must be equal.",
                working: "v = 5.0\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate the speed.",
                working: "v = 5.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5.0$ m/s",
            commonErrors: [
              "Adding the momenta instead of setting them equal and opposite; giving $10$ m/s.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A $1.0$ kg trolley moving at $5.0$ m/s collides with a stationary $4.0$ kg trolley and they stick together. Calculate their common velocity.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the common velocity in m/s.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Common velocity in m/s", answer: 1, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1 + m_2)v",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Conserve momentum: the stationary trolley contributes zero.",
                working: "v = \\frac{m_1u_1}{m_1 + m_2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Substitute the values.",
                working: "v = \\frac{1.0 \\times 5.0}{1.0 + 4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 1.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.0$ m/s",
            commonErrors: [
              "Dividing by only the moving trolley's mass; forgetting the second trolley's mass in the total.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-collisions-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $1.5$ kg trolley moving at $6.0$ m/s collides with a stationary $0.50$ kg trolley on a smooth track. The trolleys stick together.",
          parts: [
            {
              label: "a",
              prompt: "Calculate their common velocity after the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the total momentum of the system after the collision.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Common velocity in m/s", answer: 4.5, unit: "m/s" },
              { label: "(b) Momentum in kg m/s", answer: 9, unit: "kg m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1 + m_2)v",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sticking together: $v = \\frac{m_1u_1}{m_1 + m_2}$.",
                working: "v = \\frac{1.5 \\times 6.0}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 4.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Total momentum after equals total momentum before: $(m_1 + m_2)v$.",
                working: "p = 2.0 \\times 4.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "p = 9.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $4.5$ m/s (b) $9.0$ kg m/s",
            commonErrors: [
              "Using the mass of only one trolley; forgetting momentum is conserved so (b) equals the initial momentum $9.0$ kg m/s.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-collisions-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "Two trolleys of masses $1.0$ kg and $2.0$ kg move along the same line in the same direction at $3.0$ m/s and $1.0$ m/s respectively and collide, sticking together.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the total momentum before the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate their common velocity after the collision.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Total momentum in kg m/s",
                answer: 5,
                unit: "kg m/s",
              },
              {
                label: "(b) Common velocity in m/s",
                answer: 1.67,
                unit: "m/s",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "\\sum p_{\\text{before}} = \\sum p_{\\text{after}}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Both trolleys move, so add both momenta: $1.0 \\times 3.0 + 2.0 \\times 1.0$.",
                working: "p = 3.0 + 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 5.0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Common velocity $v = \\frac{\\text{total } p}{\\text{total } m} = \\frac{5.0}{3.0}$.",
                working: "v = \\frac{5.0}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 1.67\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $5.0$ kg m/s (b) $1.67$ m/s",
            commonErrors: [
              "Treating the second trolley as stationary; subtracting momenta instead of adding when they move the same way.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-collisions-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg trolley moving at $5.0$ m/s collides with a stationary $3.0$ kg trolley on a smooth track. The trolleys stick together after the collision.",
          parts: [
            {
              label: "a",
              prompt: "Calculate their common velocity after the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the kinetic energy lost in the collision.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Common velocity in m/s", answer: 2, unit: "m/s" },
              { label: "(b) Kinetic energy lost in J", answer: 15, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1 + m_2)v",
              },
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sticking together: $v = \\frac{2.0 \\times 5.0}{5.0}$.",
                working: "v = \\frac{10}{5.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "KE before $= \\frac{1}{2}(2.0)(5.0)^2 = 25$ J; KE after $= \\frac{1}{2}(5.0)(2.0)^2 = 10$ J; loss $= 25 - 10$.",
                working: "25 - 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "15\\ \\text{J lost}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.0$ m/s (b) $15$ J",
            commonErrors: [
              "Assuming kinetic energy is conserved; forgetting only the moving trolley had KE before.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-collisions-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $0.50$ kg ball moving at $8.0$ m/s collides with a stationary $1.5$ kg ball. The balls stick together after the collision.",
          parts: [
            {
              label: "a",
              prompt: "Calculate their common velocity after the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the kinetic energy of the system before the collision.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Common velocity in m/s", answer: 2, unit: "m/s" },
              { label: "(b) Kinetic energy in J", answer: 16, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1 + m_2)v",
              },
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sticking together: $v = \\frac{0.50 \\times 8.0}{2.0}$.",
                working: "v = \\frac{4.0}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Only the $0.50$ kg ball was moving: $E_k = \\frac{1}{2}mv^2$.",
                working: "E_k = \\frac{1}{2} \\times 0.50 \\times 8.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_k = 16\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.0$ m/s (b) $16$ J",
            commonErrors: [
              "Adding kinetic energies of both balls before — the stationary ball has zero KE.",
            ],
            examinerNote: "FT from (a) is not needed for (b).",
          },
        },
        {
          id: "physsl-u1-collisions-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $4.0$ kg trolley moving at $3.0$ m/s collides with a stationary $2.0$ kg trolley on a smooth horizontal track. The trolleys stick together after the collision.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total momentum of the system before the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total kinetic energy before the collision.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the total kinetic energy after the collision.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "m_1u_1 + m_2u_2 = (m_1 + m_2)v",
              },
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Only the first trolley moves: $p = m_1u_1$.",
                working: "p = 4.0 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 12\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Sticking together: $v = \\frac{12}{6.0}$.",
                working: "v = \\frac{4.0 \\times 3.0}{6.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 2.0\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "KE before is only from the moving trolley: $\\frac{1}{2}m_1u_1^2$.",
                working: "E_k = \\frac{1}{2} \\times 4.0 \\times 3.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E_k = 18\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "KE after $= \\frac{1}{2}(6.0)(2.0)^2 = 12$ J.",
                working: "E_k = \\frac{1}{2} \\times 6.0 \\times 2.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "E_k = 12\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $12$ kg m/s (b) $2.0$ m/s (c) $18$ J (d) $12$ J",
            commonErrors: [
              "Including the stationary trolley's KE as nonzero; assuming KE is conserved (it is not, here).",
            ],
            examinerNote: "FT from (b) in (d).",
          },
        },
        {
          id: "physsl-u1-collisions-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Two trolleys on a smooth horizontal track collide head-on and stick together. Trolley A has mass $2.0$ kg and moves at $3.0$ m/s to the right; trolley B has mass $1.0$ kg and moves at $1.0$ m/s to the left. Take right as positive.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total momentum of the system before the collision.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate their common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total kinetic energy before the collision.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the total kinetic energy after the collision.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement:
                  "\\sum p_{\\text{before}} = \\sum p_{\\text{after}};\\ \\text{head-on means opposite signs}.",
              },
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Total momentum $= 2.0 \\times 3.0 + 1.0 \\times (-1.0)$.",
                working: "p = 6.0 - 1.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "p = 5.0\\ \\text{kg m/s to the right}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Common velocity $v = \\frac{5.0}{3.0}$.",
                working: "v = \\frac{5.0}{2.0 + 1.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate; positive means to the right.",
                working: "v = 1.67\\ \\text{m/s right}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "KE before $= \\frac{1}{2}(2.0)(3.0)^2 + \\frac{1}{2}(1.0)(1.0)^2$.",
                working: "E_k = 9.0 + 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E_k = 9.5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "KE after $= \\frac{1}{2}(3.0)(1.67)^2 = \\frac{1}{2}(3.0)\\left(\\frac{5}{3}\\right)^2$.",
                working: "E_k = \\frac{25}{6} \\approx 4.17\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "E_k = 4.17\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $5.0$ kg m/s right (b) $1.67$ m/s right (c) $9.5$ J (d) $4.17$ J",
            commonErrors: [
              "Adding the momenta as if both moved right; forgetting to square velocities in KE; assuming KE conservation.",
            ],
            examinerNote: "FT from (b) in (d).",
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";

export const lesson11: Lesson = {
  id: "mypp5-u1-lesson-1-1",
  code: "1-1",
  title: "Momentum and Collisions",
  goal: "I CAN calculate momentum, apply conservation of momentum in collisions, and analyse impulse and collision types.",
  standards: [
    "Key concept: Change",
    "MYP Sciences: Forces",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Momentum",
      definition:
        "Mass times velocity; vector quantity, $p = mv$, measured in kg m/s.",
    },
    {
      term: "Impulse",
      definition:
        "Force times time; equals change in momentum, $F = \\Delta p / \\Delta t$, in N s.",
    },
    {
      term: "Conservation of momentum",
      definition:
        "Total momentum before a collision equals total momentum after, when no external force acts.",
    },
    {
      term: "Elastic collision",
      definition:
        "Collision where kinetic energy is conserved as well as momentum.",
    },
    {
      term: "Inelastic collision",
      definition:
        "Collision where some kinetic energy is lost, usually as heat and sound; objects may stick together.",
    },
    {
      term: "Explosion",
      definition:
        "Event where one object splits into parts; total momentum stays the same, often zero initially.",
    },
  ],
  concepts: [
    {
      id: "mypp5-u1-mom",
      title: "Momentum, impulse and conservation",
      skill:
        "Calculate momentum and impulse and apply conservation of momentum.",
      lesson: {
        sections: [
          {
            heading: "Momentum and impulse",
            body: "**Momentum** $p = mv$ (kg m/s) is a vector. A force acting for a time produces an **impulse** $F\\Delta t = \\Delta p$. Crumple zones and airbags work by increasing collision time, which reduces the force for the same momentum change.",
          },
          {
            heading: "Conservation of momentum",
            body: "When no external force acts, total momentum before = total momentum after: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$. This holds for all collisions. For objects that stick together, treat them as one mass moving at the shared final velocity.",
          },
          {
            heading: "Recoil and explosions",
            body: "If total momentum is zero before (e.g. a stationary object splits), the parts move with equal and opposite momenta. Rocket propulsion and recoil of a gun are everyday examples of momentum conservation.",
          },
        ],
        keyFormulas: [
          { name: "Momentum", statement: "$p = mv$ kg m/s" },
          { name: "Impulse", statement: "$F\\Delta t = \\Delta p$ N s" },
          {
            name: "Conservation",
            statement: "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$",
          },
        ],
        workedExample: {
          problem:
            "A 0.5 kg ball moving at 4 m/s hits a stationary 0.5 kg ball and they stick together. Find the final velocity.",
          solution:
            "$0.5 \\times 4 = (0.5 + 0.5)v$, so $v = 2$ m/s in the original direction.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-mom-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kg" },
              { id: "b", text: "N s" },
              { id: "c", text: "kg m/s" },
              { id: "d", text: "N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum",
                statement: "$p = mv$; unit kg m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Mass in kg times velocity in m/s.",
                working: "\\text{kg}\\times\\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** kg m/s",
            commonErrors: ["Confusing momentum with impulse unit N s."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypp5-u1-mom-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 1200 kg car travelling at 15 m/s stops in 5 s. What is the magnitude of the impulse on the car?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "18000 N s" },
              { id: "b", text: "3600 N s" },
              { id: "c", text: "72 000 N s" },
              { id: "d", text: "9000 N s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "$J = \\Delta p = m\\Delta v = 1200 \\times 15$",
              },
            ],
            steps: [
              {
                reasoning: "Impulse = change in momentum = 1200 × 15.",
                working: "1200\\times15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "18000\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18 000 N s",
            commonErrors: [
              "Forgetting to multiply by time, or dividing by time.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 2 kg trolley moving at 3 m/s collides with a stationary 1 kg trolley and they stick together. What is the common velocity after the collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6 m/s" },
              { id: "b", text: "2 m/s" },
              { id: "c", text: "1.5 m/s" },
              { id: "d", text: "3 m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conservation",
                statement: "$2 \\times 3 = (2+1)v$",
              },
            ],
            steps: [
              {
                reasoning: "Initial momentum = 6 kg m/s.",
                working: "2\\times3=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total mass after sticking = 3 kg.",
                working: "m=3\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 6/3 = 2$ m/s.",
                working: "v=\\frac{6}{3}=2\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m/s",
            commonErrors: ["Using only the 2 kg mass in the denominator."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A firework of mass 0.5 kg explodes at rest into two fragments. The first fragment has mass 0.3 kg and velocity 12 m/s in one direction.",
          parts: [
            {
              label: "a",
              prompt: "State the total momentum before the explosion.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the momentum of the first fragment.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the speed and direction of the second fragment.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A firework designer wants to reduce the force on the launch tube during ignition. Suggest how the explosion time could be changed and explain why this reduces the force.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Design a fair test to measure the momentum of a moving dynamics cart before it hits a second cart.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conservation",
                statement:
                  "Total momentum before = total after; initial momentum zero.",
              },
              {
                kind: "formula",
                name: "Impulse",
                statement:
                  "$F = \\Delta p / \\Delta t$; longer time → smaller force.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Firework at rest → total momentum = 0.",
                working: "p=0\\ \\text{kg m/s}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$p = mv = 0.3 \\times 12$.",
                working: "0.3\\times12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "3.6\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Second fragment mass = 0.2 kg; momentum must be equal and opposite: $0.2v = 3.6$.",
                working: "0.2v=3.6",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$v = 18$ m/s in the opposite direction.",
                working: "v=18\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Increase the explosion time (slower burn / cushioning).",
                working: "\\text{longer } \\Delta t",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Same impulse over longer time → smaller force ($F = \\Delta p/\\Delta t$).",
                working: "F\\downarrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Measure mass with a balance and velocity with light gates/ticker timer; repeat and average.",
                working: "\\text{measure } m, v",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) 0 (b) 3.6 kg m/s (c) 18 m/s opposite (d) longer explosion time lowers force (e) measure mass and velocity, repeat",
            commonErrors: [
              "Using mass 0.5 kg for the second fragment; ignoring direction in (c).",
            ],
            examinerNote:
              "B1 for (a); M1 A1 for (b); M1 A1 for (c); M1 A1 for (d); M1 for (e).",
          },
        },
        {
          id: "mypp5-u1-mom-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of impulse?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kg m/s" },
              { id: "b", text: "J/s" },
              { id: "c", text: "N s" },
              { id: "d", text: "Pa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Impulse",
                statement:
                  "$J = F\\Delta t = \\Delta p$; unit newton-second (N s).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Impulse = force × time, or equivalently change in momentum.",
                working: "J=F\\Delta t",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** N s",
            commonErrors: [
              "Confusing impulse unit with momentum unit kg m/s (they are numerically equal but expressed differently).",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypp5-u1-mom-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Calculate the momentum of a 2.5 kg ball moving at 6 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 15, unit: "kg m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Momentum", statement: "$p = mv$" },
            ],
            steps: [
              {
                reasoning: "$p = 2.5 \\times 6$.",
                working: "2.5\\times6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "15 kg m/s",
            commonErrors: [
              "Forgetting units or dividing instead of multiplying.",
            ],
            examinerNote: "A1 for 15.",
          },
        },
        {
          id: "mypp5-u1-mom-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "An 800 kg car travelling at 10 m/s is brought to rest by the brakes. What impulse acts on the car?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "800 N s" },
              { id: "b", text: "80 N s" },
              { id: "c", text: "80 000 N s" },
              { id: "d", text: "8 000 N s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "$J = \\Delta p = mv = 800 \\times 10$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Impulse equals change in momentum = initial momentum since final = 0.",
                working: "800\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "8000\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 8 000 N s",
            commonErrors: [
              "Dividing by the stopping time when only impulse is asked.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A constant force of 200 N acts on a cart for 0.5 s. What is the impulse delivered?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 100, unit: "N s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "$J = F\\Delta t = 200 \\times 0.5$",
              },
            ],
            steps: [
              {
                reasoning: "Impulse = force × time.",
                working: "200\\times0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "100\\ \\text{N s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "100 N s",
            commonErrors: ["Dividing force by time instead of multiplying."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 3 kg trolley moving at 2 m/s collides with a stationary 1 kg trolley and they stick together. What is their common velocity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2.0 m/s" },
              { id: "b", text: "0.75 m/s" },
              { id: "c", text: "1.5 m/s" },
              { id: "d", text: "6.0 m/s" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Conservation",
                statement: "$3 \\times 2 = (3+1)v$",
              },
            ],
            steps: [
              {
                reasoning: "Initial momentum = 6 kg m/s.",
                working: "3\\times2=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combined mass = 4 kg.",
                working: "m=4\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 6/4 = 1.5$ m/s.",
                working: "v=1.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 1.5 m/s",
            commonErrors: ["Dividing by only the moving trolley's mass."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A firework of mass 0.4 kg at rest explodes into two fragments. One fragment of mass 0.1 kg moves at 20 m/s. What is the speed of the other fragment?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6.67, tolerance: 0.02, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Recoil",
                statement:
                  "Total momentum remains zero; fragment momenta are equal and opposite.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fragment 1 momentum = $0.1 \\times 20 = 2$ kg m/s; fragment 2 must have $-2$ kg m/s.",
                working: "p_2=-2\\ \\text{kg m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass of fragment 2 = $0.4 - 0.1 = 0.3$ kg.",
                working: "m_2=0.3\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 2/0.3 \\approx 6.7$ m/s.",
                working: "v=\\frac{2}{0.3}\\approx6.67",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6.67 m/s (opposite direction)",
            commonErrors: ["Using total mass 0.4 kg for the second fragment."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "A car airbag inflates very quickly when a car crashes.",
          parts: [
            { label: "a", prompt: "Define impulse.", marks: 1 },
            {
              label: "b",
              prompt:
                "State the relationship between impulse and change in momentum.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Explain why a rapid inflation time can reduce the force on a passenger.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Name two other safety features that work by increasing collision time.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Impulse",
                statement: "$J = F\\Delta t = \\Delta p$.",
              },
              {
                kind: "principle",
                name: "Force-time trade-off",
                statement:
                  "For fixed $\\Delta p$, longer $\\Delta t$ gives smaller $F$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Impulse = force × time of contact (or change in momentum).",
                working: "J=F\\Delta t",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Impulse equals the change in momentum of the object.",
                working: "J=\\Delta p",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Passenger's momentum change is fixed; extending collision time reduces average force.",
                working: "\\Delta t\\uparrow \\Rightarrow F\\downarrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Apply $F = \\Delta p/\\Delta t$.",
                working: "F=\\Delta p/\\Delta t",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Any two of: crumple zones, seat belts, helmets, bumpers, sand traps.",
                working: "\\text{e.g. crumple zone, seat belt}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) F×t (b) J = Δp (c) longer time → smaller force (d) crumple zones, seat belts",
            commonErrors: [
              "Claiming the airbag reduces momentum change — it reduces force only.",
            ],
            examinerNote: "B1 each for (a),(b); M1 A1 for (c); B2 for (d).",
          },
        },
        {
          id: "mypp5-u1-mom-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A 2 kg trolley moving at 3 m/s to the right collides with a 1 kg trolley moving at 1 m/s to the left. They stick together.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total momentum before the collision, taking right as positive.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the direction of motion after the collision.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Explain why momentum is conserved even though kinetic energy is not.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = mv$ with direction as sign.",
              },
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Momentum conserved in all collisions; KE only in elastic ones.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = (2 \\times 3) + (1 \\times (-1))$.",
                working: "6-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$p = 5$ kg m/s to the right.",
                working: "p=5\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$5 = (2+1)v$.",
                working: "5=3v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v = 1.67$ m/s (accept 1.7).",
                working: "v=\\frac{5}{3}\\approx1.67",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Positive result → to the right.",
                working: "\\text{right}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "No external horizontal force acts, so momentum is conserved; KE is lost as heat/sound/deformation in the perfectly inelastic collision.",
                working: "\\text{KE}\\rightarrow\\text{heat/sound}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 5 kg m/s right (b) 1.67 m/s (c) right (d) momentum conserved (no external force); KE dissipated",
            commonErrors: [
              "Ignoring the direction sign of the second trolley.",
            ],
            examinerNote:
              "M1 A1 for (a); M1 A1 for (b); A1 for (c); A2 for (d).",
          },
        },
        {
          id: "mypp5-u1-mom-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For which condition is total momentum guaranteed to be conserved in a collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "When the objects are equal mass" },
              { id: "b", text: "When kinetic energy is conserved" },
              { id: "c", text: "When no external force acts on the system" },
              { id: "d", text: "When the collision is perfectly inelastic" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Momentum is conserved when the net external force on the system is zero.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conservation of momentum requires no net external force; it holds for all collision types.",
                working: "F_{ext}=0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** no external force",
            commonErrors: [
              "Confusing momentum conservation with energy conservation.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-mom-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ball moving at 5 m/s hits a wall and rebounds at 4 m/s in the opposite direction. Compared with not bouncing, the impulse on the ball is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Larger, because momentum changes from +5 to −4 m/s",
              },
              {
                id: "b",
                text: "Smaller, because the ball returns more slowly",
              },
              { id: "c", text: "The same" },
              { id: "d", text: "Zero, because the ball ends up moving" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "$J = \\Delta p = m(v - u)$ with sign.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Momentum changes by $m(4) - m(-5)$ magnitude $9m$ rather than $5m$ if it stopped.",
                working: "\\Delta p = m(4-(-5))=9m",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Direction reversal increases the momentum change and hence impulse.",
                working: "\\Delta p\\uparrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** larger impulse",
            commonErrors: [
              "Using only the final speed without considering direction change.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-mom-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A rifle of mass 4 kg fires a bullet of mass 0.02 kg. The bullet leaves the barrel at 800 m/s. The rifle is free to recoil.",
          parts: [
            {
              label: "a",
              prompt:
                "State the total momentum of the rifle–bullet system before firing.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the momentum of the bullet as it leaves the barrel.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the recoil velocity of the rifle.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why the rifle's recoil velocity is much smaller than the bullet's velocity.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "A heavier rifle is used instead. Predict and explain the effect on recoil velocity, and suggest one real-world application of recoil.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Total momentum before = total after; zero before firing.",
              },
              { kind: "formula", name: "Momentum", statement: "$p = mv$." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "System at rest before firing → total momentum = 0.",
                working: "p=0",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$p = 0.02 \\times 800$.",
                working: "0.02\\times800",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$p = 16$ kg m/s.",
                working: "16\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Rifle momentum = −16 kg m/s; $v = 16/4$.",
                working: "v=\\frac{16}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$v = 4$ m/s backwards.",
                working: "v=4\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Same momentum magnitude but rifle is much heavier, so $v = p/m$ is smaller.",
                working: "v\\propto 1/m",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Heavier rifle → smaller recoil speed for same bullet; applications: gun recoil, rocket launch, firing cannons.",
                working: "m\\uparrow \\Rightarrow v_{recoil}\\downarrow",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 0 (b) 16 kg m/s (c) 4 m/s backward (d) heavier mass, same momentum (e) smaller recoil; rocket/gun",
            commonErrors: [
              "Forgetting direction of recoil; dividing bullet momentum by bullet mass.",
            ],
            examinerNote:
              "B1 for (a); M1 A1 for (b); M1 A1 for (c); A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-mom-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.5 kg ball moving at 8 m/s collides with a stationary 1.5 kg ball and they stick together.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the total momentum of the system before the collision.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the kinetic energy of the combined mass after the collision.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4, unit: "kg m/s" },
              { label: "b", answer: 2, unit: "m/s" },
              { label: "c", answer: 4, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = mv$; conservation gives $4 = 2v$.",
              },
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = 0.5 \\times 8 = 4$ kg m/s.",
                working: "0.5\\times8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$4 = (0.5+1.5)v = 2v$.",
                working: "4=2v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v = 2$ m/s.",
                working: "v=2\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$KE = \\frac{1}{2}(2)(2^2) = 4$ J.",
                working: "\\frac{1}{2}\\times2\\times4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 kg m/s (b) 2 m/s (c) 4 J",
            commonErrors: [
              "Using only the 0.5 kg mass for KE after; objects stick so use combined mass.",
            ],
            examinerNote: "A1 for (a); M1 A1 for (b); A1 for (c).",
          },
        },
      ],
    },
    {
      id: "mypp5-u1-coll",
      title: "Elastic, inelastic and perfectly inelastic collisions",
      skill:
        "Distinguish collision types using kinetic energy and apply conservation laws to each.",
      lesson: {
        sections: [
          {
            heading: "Types of collision",
            body: "**Elastic**: kinetic energy conserved (bouncing ball, ideal gas molecules). **Inelastic**: some KE lost as heat/sound/deformation but objects separate. **Perfectly inelastic**: objects stick together — maximum KE loss while momentum is still conserved.",
          },
          {
            heading: "Two-body momentum problems",
            body: "For two objects, set up $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$ with directions as signs. If objects stick, one unknown $v$; if they separate, need extra information such as energy conservation for elastic collisions.",
          },
          {
            heading: "Real collisions",
            body: "Car crashes are mostly inelastic — crumple zones increase collision time and distance, reducing peak force and converting KE to deformation. In explosions or recoil, momentum conservation predicts fragment speeds before energy considerations.",
          },
        ],
        keyFormulas: [
          {
            name: "Momentum",
            statement: "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$",
          },
          { name: "Kinetic energy", statement: "$KE = \\frac{1}{2}mv^2$" },
          { name: "Elastic check", statement: "KE before = KE after" },
        ],
        workedExample: {
          problem:
            "A 3 kg trolley at 2 m/s hits a stationary 1 kg trolley and they stick. Compare KE before and after.",
          solution:
            "$v = (3\\times2)/4 = 1.5$ m/s. $KE_{before} = 6$ J; $KE_{after} = \\frac{1}{2}(4)(1.5)^2 = 4.5$ J — energy lost.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-coll-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which collision type is kinetic energy conserved?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Inelastic" },
              { id: "b", text: "Explosive" },
              { id: "c", text: "Elastic" },
              { id: "d", text: "Perfectly inelastic" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Elastic collision",
                statement: "Both momentum and kinetic energy conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Elastic collisions conserve kinetic energy.",
                working: "\\text{KE conserved}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Elastic",
            commonErrors: ["Thinking all collisions conserve KE."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-coll-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two 1 kg balls collide elastically. One moves at 3 m/s, the other is stationary. What happens to the moving ball in a 1-D elastic collision of equal masses?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both stop" },
              { id: "b", text: "It stops and the other moves at 3 m/s" },
              { id: "c", text: "Both move at 1.5 m/s" },
              { id: "d", text: "It continues at 3 m/s" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equal-mass elastic",
                statement:
                  "Equal masses exchange velocities in 1-D elastic collision.",
              },
            ],
            steps: [
              {
                reasoning: "Velocities are exchanged for equal masses.",
                working: "\\text{exchange } v",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moving ball stops; other moves at 3 m/s.",
                working: "v=3\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) velocities exchanged",
            commonErrors: ["Assuming both move together (that is inelastic)."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 4 kg mass moving at 1.5 m/s collides with a stationary 2 kg mass. After the collision they move together. What is the common velocity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1.0 m/s" },
              { id: "b", text: "0.5 m/s" },
              { id: "c", text: "1.5 m/s" },
              { id: "d", text: "2.0 m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perfectly inelastic",
                statement: "$4 \\times 1.5 = 6v$",
              },
            ],
            steps: [
              {
                reasoning: "Initial momentum = 6 kg m/s.",
                working: "4\\times1.5=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combined mass = 6 kg.",
                working: "m=6\\ \\text{kg}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 1$ m/s.",
                working: "v=\\frac{6}{6}=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1 m/s",
            commonErrors: ["Using 4 kg instead of 6 kg total mass."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A 1500 kg car travelling at 20 m/s collides head-on with a stationary 1000 kg car. After the collision the cars move together.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the momentum of the moving car before the collision.",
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
                "Calculate the kinetic energy before and after the collision and state whether it is elastic, inelastic or perfectly inelastic.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why crumple zones reduce injury even though momentum is unchanged.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "Describe how you would investigate whether a toy car collision is elastic or inelastic, identifying the independent, dependent and controlled variables.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = mv$; conservation applies.",
              },
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$ to compare collision type.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = 1500 \\times 20$.",
                working: "1500\\times20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "30000\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$30000 = (1500+1000)v$.",
                working: "30000=2500v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v = 12$ m/s.",
                working: "v=12\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$KE_{before} = \\frac{1}{2}(1500)(20^2) = 300000$ J.",
                working: "300000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$KE_{after} = \\frac{1}{2}(2500)(12^2) = 180000$ J — KE lost, cars stick → perfectly inelastic.",
                working: "180000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Crumple zone lengthens collision time, reducing force ($F = \\Delta p/\\Delta t$).",
                working: "\\Delta t\\uparrow,\\ F\\downarrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Measure speeds before/after with light gates; independent = release height, dependent = KE lost, controlled = masses, track, friction.",
                working: "\\text{fair test variables}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 30 000 kg m/s (b) 12 m/s (c) 300 kJ → 180 kJ, perfectly inelastic (d) longer time, smaller force (e) measure KE before/after",
            commonErrors: [
              "Computing KE after with only one car's mass; forgetting cars stick so KE is never conserved.",
            ],
            examinerNote:
              "M1 A1 each for (a),(b); M1 A1 for (c); M1 for (d); B1 for (e).",
          },
        },
        {
          id: "mypp5-u1-coll-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a perfectly inelastic collision, what happens to the kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is reduced to the maximum possible while momentum is still conserved",
              },
              { id: "b", text: "It is fully conserved" },
              { id: "c", text: "It increases" },
              { id: "d", text: "It becomes gravitational PE" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Perfectly inelastic",
                statement:
                  "Objects stick; maximum KE loss compatible with momentum conservation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sticking together gives the greatest possible KE loss.",
                working: "\\text{max KE loss}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** maximum KE loss",
            commonErrors: [
              "Thinking perfectly inelastic means all KE is lost.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-coll-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two 2 kg balls each move at 3 m/s in opposite directions and collide elastically. What is their total kinetic energy before the collision?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 18, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic energy",
                statement:
                  "$KE = \\frac{1}{2}mv^2$; each ball contributes 9 J.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each ball: $\\frac{1}{2}(2)(3^2) = 9$ J; two balls → 18 J.",
                working: "2\\times9=18\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18 J",
            commonErrors: [
              "Forgetting both balls contribute; using momentum formula.",
            ],
            examinerNote: "A1 for 18.",
          },
        },
        {
          id: "mypp5-u1-coll-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 1 kg ball moving at 4 m/s collides head-on with a stationary 3 kg ball and they stick together. What is their common velocity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 m/s" },
              { id: "b", text: "4 m/s" },
              { id: "c", text: "0.25 m/s" },
              { id: "d", text: "3 m/s" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Perfectly inelastic",
                statement: "$1 \\times 4 = (1+3)v$",
              },
            ],
            steps: [
              {
                reasoning: "Initial momentum = 4 kg m/s; combined mass = 4 kg.",
                working: "4=4v",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 1$ m/s.",
                working: "v=1\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 1 m/s",
            commonErrors: ["Using only the 1 kg mass in the denominator."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 0.5 kg ball has kinetic energy 4 J. What is its speed?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$ → $v = \\sqrt{2KE/m}$",
              },
            ],
            steps: [
              {
                reasoning: "$4 = \\frac{1}{2}(0.5)v^2$ → $v^2 = 16$.",
                working: "v^2=\\frac{2\\times4}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 4$ m/s.",
                working: "v=4\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 m/s",
            commonErrors: [
              "Forgetting the factor of $\\frac{1}{2}$ or forgetting the square root.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 2 kg trolley moving at 5 m/s collides with a stationary 2 kg trolley. After the collision they move together at 2.5 m/s. How much kinetic energy was lost?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "25 J" },
              { id: "b", text: "50 J" },
              { id: "c", text: "6.25 J" },
              { id: "d", text: "12.5 J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE comparison",
                statement: "$KE_{before} = 25$ J; $KE_{after} = 12.5$ J",
              },
            ],
            steps: [
              {
                reasoning: "$KE_{before} = \\frac{1}{2}(2)(25) = 25$ J.",
                working: "25\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$KE_{after} = \\frac{1}{2}(4)(2.5^2) = 12.5$ J; lost = 12.5 J.",
                working: "25-12.5=12.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lost energy = 12.5 J.",
                working: "12.5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 12.5 J",
            commonErrors: ["Computing KE after with only one trolley's mass."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 0.2 kg ball moving at 10 m/s hits a wall and rebounds at 8 m/s in the opposite direction. Calculate the change in momentum of the ball.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3.6, unit: "kg m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Impulse",
                statement: "$\\Delta p = m(v - u)$ with direction as sign.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Take initial direction as positive: $u = 10$, $v = -8$ m/s.",
                working: "u=10,\\ v=-8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\Delta p = 0.2 \\times (-8 - 10) = 0.2 \\times (-18)$.",
                working: "0.2\\times(-18)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\Delta p = -3.6$ kg m/s, magnitude 3.6 kg m/s (opposite to initial motion).",
                working: "\\Delta p=-3.6\\ \\text{kg m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.6 kg m/s (opposite direction)",
            commonErrors: [
              "Using $v - u = 8 - 10$ without reversing sign for the rebound.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "A student drops a basketball from a height and it bounces back up, but not to the same height.",
          parts: [
            {
              label: "a",
              prompt: "State whether this collision is elastic or inelastic.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Explain your answer in terms of energy.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Name two ways the 'missing' energy is dissipated.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one change that would make the bounce closer to elastic.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Inelastic collision",
                statement:
                  "KE not conserved; some converted to heat, sound and deformation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Inelastic (not perfectly, since the ball rebounds).",
                working: "\\text{inelastic}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Kinetic energy after is less than before; energy is dissipated, so KE is not conserved.",
                working: "KE_{after}<KE_{before}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Energy lost as heat, sound and permanent deformation of the ball/court.",
                working: "\\text{heat, sound, deformation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Any two: heat, sound, deformation, air resistance.",
                working: "\\text{heat + sound}",
                marks: 2,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "Use a more elastic ball/material or reduce air resistance; inflate ball properly.",
                working: "\\text{better material}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) inelastic (b) KE not conserved (c) heat/sound/deformation (d) more elastic material",
            commonErrors: [
              "Calling it perfectly inelastic because objects don't stick — they do separate.",
            ],
            examinerNote: "B1 for (a); M1 A1 for (b); B2 for (c); B1 for (d).",
          },
        },
        {
          id: "mypp5-u1-coll-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A 4 kg trolley moving at 3 m/s collides with a stationary 2 kg trolley. They stick together.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the momentum before the collision.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the kinetic energy before and after the collision.",
              marks: 3,
            },
            { label: "d", prompt: "State the type of collision.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 12, unit: "kg m/s" },
              { label: "b", answer: 2, unit: "m/s" },
              { label: "c", answer: 18, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = mv$; conserved.",
              },
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = 4 \\times 3 = 12$ kg m/s.",
                working: "4\\times3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$12 = 6v$.",
                working: "12=6v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v = 2$ m/s.",
                working: "v=2\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$KE_{before} = \\frac{1}{2}(4)(9) = 18$ J.",
                working: "18\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$KE_{after} = \\frac{1}{2}(6)(4) = 12$ J.",
                working: "12\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "KE lost = 6 J — energy dissipated.",
                working: "18-12=6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Objects stick → perfectly inelastic.",
                working: "\\text{perfectly inelastic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 12 kg m/s (b) 2 m/s (c) 18 J → 12 J (d) perfectly inelastic",
            commonErrors: [
              "Answering part (c) with only KE after, not both values.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 M1 A1 for (c); B1 for (d).",
          },
        },
        {
          id: "mypp5-u1-coll-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which quantity is conserved in EVERY type of collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Direction of motion" },
              { id: "b", text: "Momentum" },
              { id: "c", text: "Speed" },
              { id: "d", text: "Kinetic energy" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement:
                  "Momentum is always conserved (no external force); KE only in elastic collisions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Momentum conservation holds for elastic, inelastic and perfectly inelastic collisions.",
                working: "p_{total}\\ \\text{const}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Momentum",
            commonErrors: ["Assuming kinetic energy is always conserved."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-coll-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Two identical balls collide elastically. Ball A moves at 6 m/s towards stationary ball B. What are the velocities after the collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both move at 6 m/s" },
              { id: "b", text: "Both move at 3 m/s" },
              { id: "c", text: "A stops; B moves at 6 m/s" },
              { id: "d", text: "A rebounds at 6 m/s; B stays at rest" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equal masses",
                statement:
                  "In 1-D elastic collision of equal masses, velocities are exchanged.",
              },
            ],
            steps: [
              {
                reasoning: "Equal masses exchange velocities.",
                working: "v_A \\leftrightarrow v_B",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A stops; B moves at 6 m/s.",
                working: "v_B=6\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** A stops, B moves at 6 m/s",
            commonErrors: ["Assuming both move together — that is inelastic."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-coll-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A 3 kg trolley moving at 4 m/s collides with a stationary 1 kg trolley and they stick together. Take the initial direction as positive.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the initial momentum of the system.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the kinetic energy before and after the collision.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain where the 'lost' kinetic energy went.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "Design a fair test to determine whether a real collision between two dynamics trolleys is elastic or inelastic, identifying variables.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = mv$; $12 = 4v$ → $v = 3$ m/s.",
              },
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$ before and after.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = 3 \\times 4 = 12$ kg m/s.",
                working: "3\\times4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$12 = (3+1)v$.",
                working: "12=4v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v = 3$ m/s.",
                working: "v=3\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$KE_{before} = \\frac{1}{2}(3)(16) = 24$ J.",
                working: "24\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$KE_{after} = \\frac{1}{2}(4)(9) = 18$ J — KE decreased.",
                working: "18\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Dissipated as heat, sound and permanent deformation of the trolleys.",
                working: "\\text{heat/sound/deformation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Measure speeds of both trolleys before/after with light gates or ticker timer; compare total KE before and after. Independent = release height/speed, dependent = KE difference, controlled = masses, track, friction.",
                working: "\\text{measure KE before/after}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 12 kg m/s (b) 3 m/s (c) 24 J → 18 J (d) heat/sound/deformation (e) compare KE before vs after",
            commonErrors: [
              "Computing KE after with combined mass but wrong velocity; forgetting KE is never conserved when objects stick.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 A1 for (c); A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-coll-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two trolleys of masses 2 kg and 4 kg collide and stick together. The 2 kg trolley was moving at 6 m/s before the collision.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the momentum of the system before the collision.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the common velocity after the collision.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the fraction of kinetic energy lost in the collision.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 12, unit: "kg m/s" },
              { label: "b", answer: 2, unit: "m/s" },
              { label: "c", answer: 0.5, unit: "" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Momentum",
                statement: "$p = 12$ kg m/s; $v = 2$ m/s.",
              },
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE_{before} = 36$ J; $KE_{after} = 18$ J.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = 2 \\times 6 = 12$ kg m/s.",
                working: "2\\times6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$12 = 6v$ → $v = 2$ m/s.",
                working: "v=2\\ \\text{m/s}",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$KE_{before} = 36$ J, $KE_{after} = 18$ J; fraction lost $= 18/36 = 0.5$.",
                working: "\\frac{36-18}{36}=0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 12 kg m/s (b) 2 m/s (c) 0.5 (half lost)",
            commonErrors: [
              "Expressing the fraction as a percentage vs decimal — both accepted; forgetting combined mass for KE.",
            ],
            examinerNote: "A1 for (a); M1 A1 for (b); A1 for (c).",
          },
        },
      ],
    },
  ],
};

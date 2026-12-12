import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "mypp5-u1-lesson-1-2",
  code: "1-2",
  title: "Energy Conservation and Projectiles",
  goal: "I CAN apply energy conservation with friction losses and analyse projectile motion with and without air resistance.",
  standards: [
    "Key concept: Energy",
    "MYP Sciences: Energy",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Energy conservation",
      definition:
        "Energy is never created or destroyed, only transferred; total energy stays constant.",
    },
    {
      term: "Dissipated energy",
      definition:
        "Useful energy lost as heat/sound due to friction, air resistance or deformation.",
    },
    {
      term: "Mechanical energy",
      definition:
        "Sum of kinetic energy $\\frac{1}{2}mv^2$ and gravitational potential energy $mgh$.",
    },
    {
      term: "Projectile",
      definition:
        "Object launched into the air moving under gravity alone; follows a parabolic path.",
    },
    {
      term: "Trajectory",
      definition:
        "The curved path of a projectile; a parabola when air resistance is negligible.",
    },
    {
      term: "Range",
      definition:
        "Horizontal distance travelled by a projectile before returning to launch height.",
    },
  ],
  concepts: [
    {
      id: "mypp5-u1-enfr",
      title: "Energy conservation with friction",
      skill:
        "Apply energy conservation accounting for dissipated energy in real systems.",
      lesson: {
        sections: [
          {
            heading: "Energy budget",
            body: "Energy conservation means $\\text{total energy in} = \\text{total energy out} + \\text{dissipated}$. On a slope, gravitational PE converts to KE minus work done against friction: $mgh = \\frac{1}{2}mv^2 + F_{fr}d$.",
          },
          {
            heading: "Work done by friction",
            body: "Friction converts mechanical energy to heat. The **work done against friction** $W = F_{fr} \\times d$ equals the energy dissipated. Measuring the speed at the bottom of a ramp lets you find the frictional force.",
          },
          {
            heading: "Real applications",
            body: "Braking distance: KE $\\frac{1}{2}mv^2$ is dissipated by friction $F_{br}d$, so $d = \\frac{mv^2}{2F_{br}}$ — doubling speed quadruples braking distance. Safety features aim to dissipate energy gradually.",
          },
        ],
        keyFormulas: [
          {
            name: "Energy balance",
            statement: "$mgh = \\frac{1}{2}mv^2 + F_{fr}d$",
          },
          { name: "Work vs friction", statement: "$W = F_{fr}d$ J" },
          { name: "Braking distance", statement: "$d = \\frac{mv^2}{2F}$" },
        ],
        workedExample: {
          problem:
            "A 2 kg block slides down a 3 m ramp of height 1.5 m and reaches the bottom at 4 m/s. How much energy was dissipated by friction?",
          solution:
            "$PE = 2 \\times 9.8 \\times 1.5 = 29.4$ J; $KE = \\frac{1}{2}(2)(4^2) = 16$ J; dissipated = 13.4 J.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-enfr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to the 'missing' kinetic energy of a ball that does not bounce back to its release height?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays inside the ball" },
              {
                id: "b",
                text: "It is transferred to surroundings as heat and sound",
              },
              { id: "c", text: "It is destroyed" },
              { id: "d", text: "It becomes momentum" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "Energy is transferred, not destroyed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Friction and deformation dissipate energy as heat and sound.",
                working: "\\text{heat+sound}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** transferred as heat and sound",
            commonErrors: ["Thinking energy is destroyed by friction."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-enfr-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 1000 kg car travels at 20 m/s. What is its kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 000 J" },
              { id: "b", text: "10 000 J" },
              { id: "c", text: "400 000 J" },
              { id: "d", text: "200 000 J" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2 = \\frac{1}{2}(1000)(400)$",
              },
            ],
            steps: [
              {
                reasoning: "$KE = \\frac{1}{2} \\times 1000 \\times 20^2$.",
                working: "\\frac{1}{2}\\times1000\\times400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "200000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 000 J",
            commonErrors: ["Forgetting the factor $\\frac{1}{2}$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ball is dropped from 20 m. Ignoring air resistance, what is its speed just before hitting the ground? Take $g = 9.8$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "196 m/s" },
              { id: "b", text: "392 m/s" },
              { id: "c", text: "19.6 m/s" },
              { id: "d", text: "14 m/s" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$mgh = \\frac{1}{2}mv^2$ → $v = \\sqrt{2gh}$",
              },
            ],
            steps: [
              {
                reasoning: "Set PE = KE; mass cancels.",
                working: "mgh=\\frac{1}{2}mv^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$v = \\sqrt{2 \\times 9.8 \\times 20} = \\sqrt{392}$.",
                working: "\\sqrt{392}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v \\approx 19.8$ m/s.",
                working: "v\\approx19.8\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19.6–19.8 m/s (b)",
            commonErrors: [
              "Using $v = gt$ with wrong time; forgetting the square root.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A 60 kg cyclist and bike roll down a hill of vertical height 12 m starting from rest, reaching the bottom at 12 m/s. Friction and air resistance act throughout.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gravitational potential energy lost.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the kinetic energy gained at the bottom.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the energy dissipated by friction and air resistance.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Predict how the final speed would change if the cyclist braked gently on the way down, and justify your answer.",
              marks: 1,
            },
            {
              label: "e",
              prompt:
                "Design a fair test to measure the energy dissipated when a toy car rolls down a ramp, identifying variables.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "PE", statement: "$PE = mgh$" },
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$PE_{lost} = KE_{gained} + E_{dissipated}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PE = 60 \\times 9.8 \\times 12$.",
                working: "60\\times9.8\\times12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$KE = \\frac{1}{2}(60)(12^2)$.",
                working: "\\frac{1}{2}\\times60\\times144",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate: 5184 J.",
                working: "5184\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$PE = 7056$ J; dissipated = 7056 − 5184.",
                working: "7056-5184",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 1872 J.",
                working: "1872\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Final speed lower — more energy dissipated by braking.",
                working: "v\\downarrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Measure height with metre rule, mass with balance, final speed with light gates; independent variable = starting height or surface, dependent = dissipated energy, controlled = mass, ramp angle.",
                working: "\\text{fair test}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 7056 J (b) 5184 J (c) 1872 J (d) lower speed, more dissipation (e) measure m, h, v with controls",
            commonErrors: [
              "Using 10 N/kg instead of 9.8 without noting; adding PE and KE instead of subtracting for dissipation.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 A1 for (c); A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-enfr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for gravitational potential energy near Earth's surface?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$PE = mv$" },
              { id: "b", text: "$PE = mgh$" },
              { id: "c", text: "$PE = Fd$" },
              { id: "d", text: "$PE = \\frac{1}{2}mv^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Gravitational PE",
                statement: "$PE = mgh$ joules.",
              },
            ],
            steps: [
              {
                reasoning: "PE depends on mass, g and height.",
                working: "PE=mgh",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $PE = mgh$",
            commonErrors: ["Confusing PE with KE formula."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-enfr-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Calculate the gravitational potential energy of a 2 kg mass raised 5 m above the ground. Take $g = 9.8$ N/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 98, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PE",
                statement: "$PE = mgh = 2 \\times 9.8 \\times 5$",
              },
            ],
            steps: [
              {
                reasoning: "$PE = 2 \\times 9.8 \\times 5 = 98$ J.",
                working: "2\\times9.8\\times5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "98 J",
            commonErrors: [
              "Using $g = 10$ without stating it, or forgetting to multiply all three factors.",
            ],
            examinerNote: "A1 for 98.",
          },
        },
        {
          id: "mypp5-u1-enfr-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A rollercoaster car loses height and speeds up. Ignoring friction, which statement about energy is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "PE decreases as KE increases by the same amount",
              },
              { id: "b", text: "KE is converted into momentum" },
              { id: "c", text: "Both PE and KE stay constant" },
              { id: "d", text: "PE increases as KE decreases" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement:
                  "Energy transfers between PE and KE with no loss when friction is ignored.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Losing height reduces PE; speed increases KE by an equal amount.",
                working: "PE\\downarrow = KE\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total mechanical energy stays constant.",
                working: "E_{total}\\ \\text{const}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** PE → KE equally",
            commonErrors: ["Thinking energy is created during the descent."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 500 kg car travels at 10 m/s. Calculate its kinetic energy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 25000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2 = \\frac{1}{2}(500)(100)$",
              },
            ],
            steps: [
              {
                reasoning: "$KE = \\frac{1}{2} \\times 500 \\times 10^2$.",
                working: "\\frac{1}{2}\\times500\\times100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "25000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 000 J",
            commonErrors: [
              "Using $mv^2$ without the $\\frac{1}{2}$; squaring incorrectly.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A car's braking distance is proportional to its kinetic energy. If a car's speed doubles, by what factor does its braking distance increase?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays the same" },
              { id: "b", text: "4" },
              { id: "c", text: "8" },
              { id: "d", text: "2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Braking distance",
                statement:
                  "$d \\propto KE \\propto v^2$ for constant braking force.",
              },
            ],
            steps: [
              {
                reasoning: "KE depends on $v^2$; doubling speed quadruples KE.",
                working: "KE \\propto v^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same braking force → distance proportional to KE → factor 4.",
                working: "d \\propto v^2 \\Rightarrow \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Braking distance ×4.",
                working: "\\times 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 4 times",
            commonErrors: ["Assuming distance doubles because speed doubles."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 2 kg block slides down a ramp through a vertical height of 1.5 m and reaches the bottom at 4 m/s. Friction acts throughout. Take $g = 9.8$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gravitational PE lost.",
              marks: 1,
            },
            { label: "b", prompt: "Calculate the KE at the bottom.", marks: 1 },
            {
              label: "c",
              prompt: "Calculate the energy dissipated by friction.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 29.4, unit: "J" },
              { label: "b", answer: 16, unit: "J" },
              { label: "c", answer: 13.4, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "PE", statement: "$PE = mgh$" },
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$PE_{lost} = KE_{gained} + E_{dissipated}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PE = 2 \\times 9.8 \\times 1.5$.",
                working: "2\\times9.8\\times1.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$KE = \\frac{1}{2}(2)(4^2) = 16$ J.",
                working: "16\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dissipated = $29.4 - 16$.",
                working: "29.4-16",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 13.4 J.",
                working: "13.4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 29.4 J (b) 16 J (c) 13.4 J",
            commonErrors: [
              "Adding PE and KE instead of subtracting for dissipation.",
            ],
            examinerNote: "A1 for (a),(b); M1 A1 for (c).",
          },
        },
        {
          id: "mypp5-u1-enfr-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "A stone is dropped from a cliff 45 m high. Take $g = 9.8$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the gravitational PE of the stone just before release, given its mass is 0.5 kg.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "State what happens to this PE as the stone falls.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Calculate the kinetic energy just before it hits the ground.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why the stone's speed at the bottom does not depend on its mass.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "PE", statement: "$PE = mgh$" },
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$mgh = \\frac{1}{2}mv^2$; mass cancels.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PE = 0.5 \\times 9.8 \\times 45 = 220.5$ J.",
                working: "0.5\\times9.8\\times45",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "PE converts to KE as height decreases.",
                working: "PE\\rightarrow KE",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "$KE = PE = 220.5$ J at the bottom.",
                working: "KE=220.5\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate $v$: $\\frac{1}{2}(0.5)v^2 = 220.5$ → $v \\approx 29.7$ m/s; KE value accepted as 220.5 J.",
                working: "v\\approx29.7\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Both PE and KE are proportional to $m$, so mass cancels in $v = \\sqrt{2gh}$.",
                working: "m\\ \\text{cancels}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 220.5 J (b) PE → KE (c) KE = 220.5 J, v ≈ 29.7 m/s (d) mass cancels",
            commonErrors: [
              "Forgetting that KE at bottom equals initial PE when air resistance ignored.",
            ],
            examinerNote: "A1 for (a); B1 for (b); M1 A1 for (c); A2 for (d).",
          },
        },
        {
          id: "mypp5-u1-enfr-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A 60 kg skier starts from rest at the top of a slope 30 m high and reaches the bottom at 20 m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gravitational PE at the top.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the kinetic energy at the bottom.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total energy dissipated by friction and air resistance.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how snow spray and warm skis are evidence of energy dissipation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "PE",
                statement: "$PE = mgh = 60 \\times 9.8 \\times 30$",
              },
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$PE = KE + E_{diss}$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PE = 60 \\times 9.8 \\times 30 = 17 640$ J.",
                working: "17640\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$KE = \\frac{1}{2}(60)(20^2) = 12 000$ J.",
                working: "12000\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "12000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dissipated = $17 640 - 12 000 = 5 640$ J.",
                working: "5640\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "5640\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Snow spray (kinetic energy of snow) and warmth show mechanical energy converted to heat/sound — evidence of dissipation.",
                working: "\\text{energy}\\rightarrow\\text{heat/sound}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 17 640 J (b) 12 000 J (c) 5 640 J (d) spray/warmth = dissipated energy",
            commonErrors: ["Using g = 10 inconsistently between parts."],
            examinerNote:
              "A1 for (a); M1 A1 for (b); M1 A1 for (c); A2 for (d).",
          },
        },
        {
          id: "mypp5-u1-enfr-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which form of energy does friction primarily convert mechanical energy into?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nuclear energy" },
              { id: "b", text: "Heat (thermal energy)" },
              { id: "c", text: "Light" },
              { id: "d", text: "Sound only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Friction",
                statement:
                  "Friction converts mechanical energy mainly into heat, plus some sound.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rubbing surfaces warm up — thermal energy is the main product.",
                working: "\\text{heat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Heat",
            commonErrors: [
              "Thinking friction destroys energy rather than transforming it.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypp5-u1-enfr-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 0.2 kg ball is thrown vertically upward at 10 m/s. Ignoring air resistance, what is its maximum height? Take $g = 9.8$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "10.2 m" },
              { id: "b", text: "51 m" },
              { id: "c", text: "102 m" },
              { id: "d", text: "5.1 m" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy balance",
                statement: "$\\frac{1}{2}mv^2 = mgh$ → $h = v^2/(2g)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$h = \\frac{10^2}{2 \\times 9.8} = \\frac{100}{19.6}$.",
                working: "\\frac{100}{19.6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$h \\approx 5.1$ m.",
                working: "5.1\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** 5.1 m",
            commonErrors: ["Using $h = v^2/g$ or forgetting the factor of 2."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-enfr-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A delivery van of mass 1200 kg travels at 15 m/s and must stop. The brakes provide a constant total force of 30 000 N.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the van's initial kinetic energy.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the work done by the brakes.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Calculate the stopping distance.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "The van is fully loaded (mass 1800 kg) and travelling at the same speed. Explain what happens to the stopping distance and why.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Suggest two vehicle safety features that increase stopping distance or reduce impact force, and explain the physics of each.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kinetic energy",
                statement: "$KE = \\frac{1}{2}mv^2$",
              },
              {
                kind: "formula",
                name: "Work-energy",
                statement: "$Fd = KE$ → $d = KE/F$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$KE = \\frac{1}{2}(1200)(225) = 135 000$ J.",
                working: "135000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Brakes do work equal to KE dissipated: $W = 135 000$ J.",
                working: "W=135000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$d = W/F = 135 000/30 000$.",
                working: "\\frac{135000}{30000}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$d = 4.5$ m.",
                working: "4.5\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "KE increases with mass ($\\frac{1}{2}mv^2$), so stopping distance increases in proportion to mass → 6.75 m.",
                working: "d \\propto m",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Any two: crumple zones (increase collision time/distance → smaller force), seat belts (increase stopping time → smaller force), ABS (prevents lock-up, maintains friction), airbags (extend impact time).",
                working:
                  "\\text{longer } \\Delta t \\Rightarrow \\text{smaller } F",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 135 kJ (b) 135 kJ (c) 4.5 m (d) longer distance ∝ mass (e) crumple zones/seat belts",
            commonErrors: [
              "Doubling distance when speed doubles — it quadruples.",
            ],
            examinerNote:
              "A1 each for (a),(b); M1 A1 for (c); A2 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-enfr-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 3 kg crate slides down a rough ramp of vertical height 2 m, reaching the bottom at 5 m/s. Take $g = 9.8$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the gravitational PE lost.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the kinetic energy at the bottom.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Calculate the energy dissipated by friction.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Calculate the average frictional force if the ramp is 4 m long.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 58.8, unit: "J" },
              { label: "b", answer: 37.5, unit: "J" },
              { label: "c", answer: 21.3, unit: "J" },
              { label: "d", answer: 5.3, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "PE", statement: "$PE = mgh$" },
              {
                kind: "formula",
                name: "Work vs friction",
                statement: "$W = F_{fr}d$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$PE = 3 \\times 9.8 \\times 2 = 58.8$ J.",
                working: "3\\times9.8\\times2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$KE = \\frac{1}{2}(3)(25) = 37.5$ J.",
                working: "37.5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Dissipated = $58.8 - 37.5 = 21.3$ J.",
                working: "58.8-37.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$F = W/d = 21.3/4 = 5.3$ N.",
                working: "\\frac{21.3}{4}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 58.8 J (b) 37.5 J (c) 21.3 J (d) 5.3 N",
            commonErrors: [
              "Using ramp length instead of height for PE; using height for friction distance.",
            ],
            examinerNote: "A1 for (a),(b),(c); M1 A1 for (d).",
          },
        },
      ],
    },
    {
      id: "mypp5-u1-proj",
      title: "Projectile motion",
      skill:
        "Resolve projectile motion into horizontal and vertical components and predict trajectory, range and time of flight.",
      lesson: {
        sections: [
          {
            heading: "Independence of motions",
            body: "A projectile's motion splits into two independent parts: **horizontal** motion at constant velocity $v_x = v\\cos\\theta$ (no horizontal force) and **vertical** motion under gravity $v_y = v\\sin\\theta - gt$. Air resistance, when included, curves the path and shortens the range.",
          },
          {
            heading: "Trajectory and range",
            body: "With no air resistance the path is a parabola. Time of flight $T = \\frac{2v\\sin\\theta}{g}$ for launch and landing at the same height; range $R = \\frac{v^2 \\sin 2\\theta}{g}$, maximum at $45^{\\circ}$. Higher launch increases time aloft and range.",
          },
          {
            heading: "Applications and air resistance",
            body: "Sports balls, artillery and ski jumps are projectiles. Real trajectories deviate: air resistance reduces range and makes the path asymmetric, greatest effect at high speed or low density (e.g. beach football vs American football).",
          },
        ],
        keyFormulas: [
          {
            name: "Components",
            statement: "$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$",
          },
          {
            name: "Time of flight",
            statement: "$T = \\frac{2v\\sin\\theta}{g}$",
          },
          {
            name: "Range",
            statement:
              "$R = \\frac{v^2\\sin 2\\theta}{g}$, max at $45^{\\circ}$",
          },
        ],
        workedExample: {
          problem:
            "A ball is kicked at 20 m/s at 30° to the horizontal. Find its initial vertical component.",
          solution: "$v_y = 20 \\sin 30^{\\circ} = 20 \\times 0.5 = 10$ m/s.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-proj-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which force acts on a projectile after launch, ignoring air resistance?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity only" },
              { id: "b", text: "Launch force" },
              { id: "c", text: "Air resistance only" },
              { id: "d", text: "Horizontal force" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile",
                statement:
                  "Only gravity acts after launch; horizontal velocity is constant.",
              },
            ],
            steps: [
              {
                reasoning: "No horizontal force → only vertical gravity.",
                working: "\\text{gravity only}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gravity only",
            commonErrors: ["Thinking the launch force continues."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-proj-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A projectile is launched at 30° above the horizontal. What is the ratio of its vertical to horizontal velocity component?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 : 1" },
              { id: "b", text: "2 : 1" },
              { id: "c", text: "0.5 : 1" },
              { id: "d", text: "$\\tan 30^{\\circ} = 0.58$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement:
                  "$\\frac{v_y}{v_x} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$",
              },
            ],
            steps: [
              {
                reasoning: "Ratio = tan of launch angle.",
                working: "\\tan 30^{\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "0.577",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\tan 30^{\\circ} \\approx 0.58$ (b)",
            commonErrors: ["Using sin/cos ratio without dividing."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Two projectiles are launched at the same speed: one at 30° and one at 60°. Ignoring air resistance, which has the greater range?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "60° has greater range" },
              { id: "b", text: "Both have equal range" },
              { id: "c", text: "Cannot be determined" },
              { id: "d", text: "30° has greater range" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Range",
                statement:
                  "$R \\propto \\sin 2\\theta$; $\\sin 60^{\\circ} = \\sin 120^{\\circ}$",
              },
            ],
            steps: [
              {
                reasoning: "Range depends on $\\sin 2\\theta$.",
                working: "\\sin 2\\theta",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$2 \\times 30^{\\circ} = 60^{\\circ}$ and $2 \\times 60^{\\circ} = 120^{\\circ}$; sines are equal.",
                working: "\\sin 60^{\\circ}=\\sin 120^{\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equal ranges.",
                working: "R_{30}=R_{60}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(c) equal range",
            commonErrors: ["Assuming higher angle always gives longer range."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A football is kicked from the ground at 25 m/s at 40° to the horizontal. Take $g = 9.8$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the horizontal component of velocity.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the vertical component of velocity.",
              marks: 1,
            },
            { label: "c", prompt: "Calculate the time of flight.", marks: 2 },
            {
              label: "d",
              prompt: "Calculate the range of the kick.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Explain why a real kicked ball travels a shorter distance, and describe how you would test the effect of air resistance fairly.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement: "$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$",
              },
              {
                kind: "formula",
                name: "Flight and range",
                statement: "$T = 2v_y/g$, $R = v_x T$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$v_x = 25\\cos 40^{\\circ} = 19.2$ m/s.",
                working: "25\\cos40^{\\circ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v_y = 25\\sin 40^{\\circ} = 16.1$ m/s.",
                working: "25\\sin40^{\\circ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$T = 2 \\times 16.1 / 9.8$.",
                working: "\\frac{2 \\times 16.1}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$T \\approx 3.3$ s.",
                working: "T\\approx3.3\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$R = v_x T = 19.2 \\times 3.3$.",
                working: "19.2\\times3.3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$R \\approx 63$ m.",
                working: "R\\approx63\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Air resistance opposes motion, reducing speed and range; test by kicking identical balls in vacuum-like conditions vs normal air, keeping angle and speed controlled, measuring range.",
                working: "\\text{air resistance reduces } R",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 19.2 m/s (b) 16.1 m/s (c) 3.3 s (d) ~63 m (e) air resistance shortens range; fair test with controlled launch",
            commonErrors: [
              "Using sin for horizontal component; forgetting factor of 2 in time of flight.",
            ],
            examinerNote:
              "A1 each for (a),(b); M1 A1 for (c); M1 A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-proj-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a projectile launched and landing at the same height, which statement about its horizontal velocity is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It increases steadily" },
              { id: "b", text: "It stays constant" },
              { id: "c", text: "It reverses direction at the top" },
              { id: "d", text: "It decreases to zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile",
                statement:
                  "No horizontal force → horizontal velocity is constant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only gravity acts, vertically; horizontal motion is uniform.",
                working: "v_x=\\text{const}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** constant",
            commonErrors: [
              "Thinking horizontal velocity decreases like vertical velocity.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-proj-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A projectile is launched at 20 m/s at $60^{\circ}$ to the horizontal. Calculate its horizontal component of velocity.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement: "$v_x = v\\cos\\theta = 20\\cos 60^{\circ}$",
              },
            ],
            steps: [
              {
                reasoning: "$v_x = 20 \\times 0.5 = 10$ m/s.",
                working: "20\\cos60^{\circ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 m/s",
            commonErrors: [
              "Using sin instead of cos for the horizontal component.",
            ],
            examinerNote: "A1 for 10.",
          },
        },
        {
          id: "mypp5-u1-proj-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which expression gives the time of flight of a projectile launched and landing at the same height?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$T = \\frac{v\\cos\\theta}{g}$" },
              { id: "b", text: "$T = \\frac{2v\\sin\\theta}{g}$" },
              { id: "c", text: "$T = \\frac{v^2}{g}$" },
              { id: "d", text: "$T = \\frac{v\\sin\\theta}{g}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Time of flight",
                statement: "$T = \\frac{2v\\sin\\theta}{g}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Time up equals time down; vertical component $v\\sin\\theta$ decelerates under $g$.",
                working: "T=\\frac{2v_y}{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_y = v\\sin\\theta$, so $T = 2v\\sin\\theta/g$.",
                working: "T=\\frac{2v\\sin\\theta}{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $T = \\frac{2v\\sin\\theta}{g}$",
            commonErrors: ["Forgetting the factor of 2 (up and down)."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A projectile is launched at 15 m/s at $30^{\circ}$ to the horizontal. Calculate its initial vertical component of velocity.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 7.5, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement: "$v_y = v\\sin\\theta = 15\\sin 30^{\circ}$",
              },
            ],
            steps: [
              {
                reasoning: "$v_y = 15 \\times 0.5$.",
                working: "15\\sin30^{\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_y = 7.5$ m/s.",
                working: "7.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "7.5 m/s",
            commonErrors: ["Using cos for the vertical component."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For a projectile launched and landing at the same height with no air resistance, at which angle is the range maximum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90^{\circ}$" },
              { id: "b", text: "$60^{\circ}$" },
              { id: "c", text: "$45^{\circ}$" },
              { id: "d", text: "$30^{\circ}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Range",
                statement:
                  "$R = \\frac{v^2\\sin 2\\theta}{g}$; maximum when $\\sin 2\\theta = 1$ → $\\theta = 45^{\circ}$.",
              },
            ],
            steps: [
              {
                reasoning: "Range depends on $\\sin 2\\theta$.",
                working: "R \\propto \\sin 2\\theta",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Maximum when $2\\theta = 90^{\circ}$, i.e. $\\theta = 45^{\circ}$.",
                working: "\\theta=45^{\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer $45^{\circ}$.",
                working: "45^{\circ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $45^{\\circ}$",
            commonErrors: [
              "Thinking 90° gives maximum range — that gives zero range.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ball is launched at 20 m/s at $30^{\\circ}$ to the horizontal and lands at the same height. Calculate the time of flight. Take $g = 9.8$ N/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.04, tolerance: 0.01, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Time of flight",
                statement: "$T = \\frac{2v\\sin\\theta}{g}$",
              },
            ],
            steps: [
              {
                reasoning: "$v_y = 20\\sin 30^{\\circ} = 10$ m/s.",
                working: "10\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T = 2 \\times 10 / 9.8$.",
                working: "\\frac{20}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T \\approx 2.04$ s.",
                working: "2.04\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.04 s",
            commonErrors: [
              "Using horizontal component or forgetting factor of 2.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which component of a projectile's velocity is affected by gravity during flight?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vertical only" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Both equally" },
              { id: "d", text: "Horizontal only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile",
                statement:
                  "Gravity acts vertically, changing only the vertical component.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravity is vertical → only $v_y$ changes; $v_x$ stays constant.",
                working: "v_y \\text{ changes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Vertical only",
            commonErrors: [
              "Thinking gravity slows the whole projectile uniformly.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-proj-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A projectile is launched at 20 m/s at $45^{\\circ}$. Calculate its range on level ground. Take $g = 9.8$ N/kg.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 40.8, tolerance: 0.1, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Range",
                statement:
                  "$R = \\frac{v^2\\sin 2\\theta}{g} = \\frac{400 \\times \\sin 90^{\\circ}}{9.8}$",
              },
            ],
            steps: [
              {
                reasoning: "$R = \\frac{400 \\times 1}{9.8}$.",
                working: "\\frac{400}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$R \\approx 40.8$ m.",
                working: "40.8\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40.8 m",
            commonErrors: [
              "Using degrees vs radians incorrectly in sin; using sin θ instead of sin 2θ.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ball is kicked horizontally off a cliff at 8 m/s. What is its horizontal velocity 1 s after leaving the cliff?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "17.8 m/s" },
              { id: "b", text: "0 m/s" },
              { id: "c", text: "9.8 m/s" },
              { id: "d", text: "8 m/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Projectile",
                statement:
                  "Horizontal velocity is constant in the absence of air resistance.",
              },
            ],
            steps: [
              {
                reasoning: "No horizontal force → $v_x$ remains 8 m/s.",
                working: "v_x=8\\ \\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 8 m/s",
            commonErrors: ["Adding gravity to the horizontal velocity."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypp5-u1-proj-q14",
          difficulty: "core",
          totalMarks: 6,
          stem: "A golfer hits a ball at 30 m/s at $50^{\\circ}$ to the horizontal. Take $g = 9.8$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the horizontal component of the launch velocity.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the vertical component of the launch velocity.",
              marks: 1,
            },
            { label: "c", prompt: "Calculate the time of flight.", marks: 2 },
            {
              label: "d",
              prompt:
                "State the shape of the ball's trajectory and explain why.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement: "$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$",
              },
              {
                kind: "principle",
                name: "Trajectory",
                statement:
                  "Constant horizontal velocity + uniform vertical acceleration → parabola.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$v_x = 30\\cos 50^{\\circ} = 19.3$ m/s.",
                working: "30\\cos50^{\\circ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v_y = 30\\sin 50^{\\circ} = 23.0$ m/s.",
                working: "30\\sin50^{\\circ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$T = 2 \\times 23.0 / 9.8$.",
                working: "\\frac{2\\times23.0}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$T \\approx 4.7$ s.",
                working: "4.7\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Parabolic path; constant $v_x$ with $v_y$ changing uniformly under gravity produces a parabola.",
                working: "\\text{parabola}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 19.3 m/s (b) 23.0 m/s (c) 4.7 s (d) parabola — constant vx, uniform vy",
            commonErrors: [
              "Swapping sin and cos; forgetting factor of 2 in T.",
            ],
            examinerNote: "A1 each for (a),(b); M1 A1 for (c); B2 for (d).",
          },
        },
        {
          id: "mypp5-u1-proj-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Compared with a projectile in a vacuum, a real ball kicked through air has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No vertical motion" },
              { id: "b", text: "A shorter range and an asymmetric path" },
              { id: "c", text: "The same range but faster flight" },
              { id: "d", text: "A longer range and symmetric path" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Air resistance",
                statement:
                  "Drag opposes motion, reducing speed and range and making the trajectory asymmetric.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Air resistance does negative work, lowering both horizontal and vertical speeds.",
                working: "F_{drag} \\text{ opposes } v",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Result: shorter range and asymmetric (steeper descent) path.",
                working: "R\\downarrow,\\ \\text{asymmetric}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer (b).",
                working: "(b)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** shorter range, asymmetric path",
            commonErrors: [
              "Ignoring air resistance entirely in real situations.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-proj-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A projectile is launched at 30 m/s at $30^{\\circ}$ to the horizontal and lands at the same height. Take $g = 9.8$ N/kg and ignore air resistance.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the horizontal component of velocity.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the vertical component of velocity.",
              marks: 1,
            },
            { label: "c", prompt: "Calculate the time of flight.", marks: 1 },
            { label: "d", prompt: "Calculate the range.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 26, tolerance: 0.1, unit: "m/s" },
              { label: "b", answer: 15, unit: "m/s" },
              { label: "c", answer: 3.06, tolerance: 0.05, unit: "s" },
              { label: "d", answer: 79.6, tolerance: 0.2, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Components",
                statement: "$v_x = v\\cos\\theta$, $v_y = v\\sin\\theta$",
              },
              {
                kind: "formula",
                name: "Flight and range",
                statement: "$T = 2v_y/g$; $R = v_xT$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$v_x = 30\\cos 30^{\\circ} = 25.98 \\approx 26$ m/s.",
                working: "30\\cos30^{\\circ}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v_y = 30\\sin 30^{\\circ} = 15$ m/s.",
                working: "15\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$T = 30/9.8 \\approx 3.06$ s.",
                working: "\\frac{30}{9.8}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$R = 25.98 \\times 3.06 \\approx 79.6$ m.",
                working: "25.98\\times3.06",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 26 m/s (b) 15 m/s (c) 3.06 s (d) 79.6 m",
            commonErrors: [
              "Using $v^2\\sin 2\\theta/g$ with wrong angle; forgetting T uses vertical component.",
            ],
            examinerNote: "A1 for (a),(b); M1 A1 for (c),(d).",
          },
        },
      ],
    },
  ],
};

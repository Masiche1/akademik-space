import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "mypp5-u1-lesson-1-3",
  code: "1-3",
  title: "Circular Motion, Density, Pressure and Moments",
  goal: "I CAN analyse circular motion with centripetal force, apply density and pressure relationships, and solve moments problems in complex systems.",
  standards: [
    "Key concept: Forces",
    "MYP Sciences: Forces",
    "Criterion B: Investigating scientifically",
  ],
  vocabulary: [
    {
      term: "Centripetal force",
      definition:
        "Net force directed towards the centre of a circle required for circular motion; $F = mv^2/r$.",
    },
    {
      term: "Centripetal acceleration",
      definition:
        "Acceleration towards the centre of circular motion; $a = v^2/r$, changes direction not speed.",
    },
    {
      term: "Density",
      definition: "Mass per unit volume; $\\rho = m/V$, measured in kg/m³.",
    },
    {
      term: "Pressure",
      definition:
        "Force per unit area; $p = F/A$ (liquids: $p = \\rho gh$), measured in Pa.",
    },
    {
      term: "Moment",
      definition:
        "Turning effect of a force about a pivot; $M = F \\times d$, measured in N m.",
    },
    {
      term: "Hydraulic system",
      definition:
        "Uses Pascal's principle: pressure applied to fluid transmits equally, multiplying force.",
    },
  ],
  concepts: [
    {
      id: "mypp5-u1-circ",
      title: "Circular motion and centripetal force",
      skill:
        "Identify centripetal force sources and calculate centripetal acceleration and force.",
      lesson: {
        sections: [
          {
            heading: "What causes circular motion",
            body: "An object in uniform circular motion has constant speed but changing velocity, so it accelerates towards the centre: $a = \\frac{v^2}{r}$. The required net inward force — **centripetal force** $F = \\frac{mv^2}{r}$ — is provided by tension, friction, gravity or normal reaction, never a separate 'centrifugal force'.",
          },
          {
            heading: "Examples",
            body: "A car cornering: friction provides centripetal force; too fast → friction exceeded → skids. The Moon: gravity provides centripetal force. A bucket swung in a circle: tension + gravity components. Washing machines: drum pushes water inward.",
          },
          {
            heading: "Banked curves and safety",
            body: "On banked tracks the normal reaction has an inward component, reducing the friction needed. Banked roads let cars corner at higher speed safely. Centripetal requirements explain why tight curves need lower speed limits.",
          },
        ],
        keyFormulas: [
          {
            name: "Centripetal acceleration",
            statement: "$a = \\frac{v^2}{r}$ m/s²",
          },
          { name: "Centripetal force", statement: "$F = \\frac{mv^2}{r}$ N" },
          { name: "Period link", statement: "$v = \\frac{2\\pi r}{T}$" },
        ],
        workedExample: {
          problem:
            "A 1000 kg car rounds a bend of radius 50 m at 20 m/s. What centripetal force is needed?",
          solution:
            "$F = \\frac{1000 \\times 20^2}{50} = 8000$ N, provided by friction.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-circ-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What provides the centripetal force for a car driving around a flat circular bend?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Engine thrust" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "Air resistance" },
              { id: "d", text: "Friction between tyres and road" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal force",
                statement: "Net inward force causes circular motion.",
              },
            ],
            steps: [
              {
                reasoning: "On flat bend, sideways friction points to centre.",
                working: "\\text{friction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Friction",
            commonErrors: ["Thinking a force pushes the car outward."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-circ-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A stone on a 1 m string is whirled in a horizontal circle at 4 m/s. What is the centripetal acceleration?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "16 m/s²" },
              { id: "b", text: "4 m/s²" },
              { id: "c", text: "2 m/s²" },
              { id: "d", text: "8 m/s²" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal acceleration",
                statement: "$a = v^2/r = 16/1$",
              },
            ],
            steps: [
              {
                reasoning: "$a = v^2/r = 4^2/1$.",
                working: "\\frac{16}{1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "16\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "16 m/s²",
            commonErrors: ["Using $v/r$ instead of $v^2/r$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 0.5 kg mass on a 2 m string moves in a horizontal circle at 6 m/s. What tension is required (assume string horizontal)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9 N" },
              { id: "b", text: "3 N" },
              { id: "c", text: "4.5 N" },
              { id: "d", text: "18 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal force",
                statement: "$F = mv^2/r = 0.5 \\times 36 / 2$",
              },
            ],
            steps: [
              {
                reasoning: "Tension provides centripetal force.",
                working: "T=\\frac{mv^2}{r}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 0.5 \\times 36 / 2 = 9$ N.",
                working: "\\frac{0.5\\times36}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State value.",
                working: "9\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "9 N",
            commonErrors: [
              "Forgetting to divide by radius or multiply by mass.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A 1200 kg car takes a flat bend of radius 80 m. The maximum friction force available between tyres and road is 7000 N.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the maximum centripetal acceleration the car can sustain.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the maximum safe speed on this bend.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why a wet road reduces the safe cornering speed.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Design a fair test to measure how maximum cornering speed varies with radius, identifying variables.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Evaluate whether banking the bend would be a better safety solution than relying on friction alone.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal force",
                statement: "$F_{max} = \\frac{mv^2}{r}$",
              },
              {
                kind: "principle",
                name: "Friction limit",
                statement:
                  "Friction provides the inward force up to its maximum.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$a = F/m = 7000/1200$.",
                working: "\\frac{7000}{1200}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$a \\approx 5.83$ m/s².",
                working: "5.83\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v = \\sqrt{ar} = \\sqrt{5.83 \\times 80}$.",
                working: "\\sqrt{5.83\\times80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$v \\approx 21.6$ m/s.",
                working: "21.6\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Water reduces friction coefficient → lower maximum friction → lower safe speed.",
                working: "\\mu\\downarrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Drive a model car around cones of different radius on a banked track; independent = radius, dependent = max speed, controlled = car, surface, tyres.",
                working: "\\text{fair test}",
                marks: 2,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "Banking adds inward normal component, reducing friction demand → safer in wet conditions; friction alone depends on surface.",
                working: "\\text{banking helps}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 5.8 m/s² (b) 21.6 m/s (c) wet → less friction (d) vary radius, measure max speed (e) banking is safer",
            commonErrors: [
              "Setting centripetal force equal to weight instead of friction; forgetting units.",
            ],
            examinerNote:
              "M1 A1 each for (a),(b); A1 for (c); B2 for (d); A1 for (e).",
          },
        },
        {
          id: "mypp5-u1-circ-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In uniform circular motion, the centripetal force acts:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tangentially to the circle" },
              { id: "b", text: "Away from the centre" },
              { id: "c", text: "Vertically upwards" },
              { id: "d", text: "Towards the centre of the circle" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal force",
                statement: "Always directed towards the centre of the circle.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It is the net inward force causing the centripetal acceleration.",
                working: "F \\rightarrow \\text{centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** towards the centre",
            commonErrors: [
              "Confusing centripetal (inward) with centrifugal (outward).",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-circ-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An object moves in a circle of radius 50 m at a speed of 10 m/s. Calculate its centripetal acceleration.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "m/s²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal acceleration",
                statement: "$a = \\frac{v^2}{r} = \\frac{100}{50}$",
              },
            ],
            steps: [
              {
                reasoning: "$a = 10^2/50 = 2$ m/s².",
                working: "\\frac{100}{50}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m/s²",
            commonErrors: ["Using $v/r$ instead of $v^2/r$."],
            examinerNote: "A1 for 2.",
          },
        },
        {
          id: "mypp5-u1-circ-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What force provides the centripetal force when a car rounds a flat (unbanked) bend?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air resistance" },
              { id: "b", text: "Engine thrust" },
              { id: "c", text: "Friction between tyres and road" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Centripetal source",
                statement:
                  "On a flat bend, friction supplies the inward force.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tyre-road friction points towards the centre of the turn.",
                working: "F_{friction} \\rightarrow \\text{centre}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: friction.",
                working: "\\text{friction}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** friction",
            commonErrors: ["Naming a 'centrifugal force' — none exists."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 500 kg car rounds a bend of radius 25 m at 10 m/s. What centripetal force is required?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2000, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal force",
                statement:
                  "$F = \\frac{mv^2}{r} = \\frac{500 \\times 100}{25}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "$F = \\frac{500 \\times 10^2}{25} = \\frac{50000}{25}$.",
                working: "\\frac{50000}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 2000$ N.",
                working: "2000\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2000 N",
            commonErrors: ["Using $mv/r$ instead of $mv^2/r$."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A car takes a bend of fixed radius. If its speed doubles, what happens to the centripetal force required?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays the same" },
              { id: "b", text: "It quadruples" },
              { id: "c", text: "It halves" },
              { id: "d", text: "It doubles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal force",
                statement:
                  "$F = \\frac{mv^2}{r}$; $F \\propto v^2$ for fixed $m, r$.",
              },
            ],
            steps: [
              {
                reasoning: "Force depends on $v^2$.",
                working: "F \\propto v^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Doubling $v$ → $v^2$ ×4 → $F$ ×4.",
                working: "(2v)^2=4v^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Force quadruples.",
                working: "\\times 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** quadruples",
            commonErrors: ["Assuming force is proportional to speed."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A stone on a string of length 2 m makes one complete circle in 4 s. Calculate its speed. Take $\\pi = 3.14$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3.14, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circular motion",
                statement:
                  "$v = \\frac{2\\pi r}{T} = \\frac{2 \\times 3.14 \\times 2}{4}$",
              },
            ],
            steps: [
              {
                reasoning: "Circumference = $2\\pi r = 12.56$ m.",
                working: "2\\pi r=12.56",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 12.56/4 = 3.14$ m/s.",
                working: "v=3.14\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "3.14\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.14 m/s",
            commonErrors: [
              "Using diameter instead of radius; forgetting circumference = 2πr.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q11",
          difficulty: "foundation",
          totalMarks: 6,
          stem: "Objects in circular motion need a force directed towards the centre.",
          parts: [
            { label: "a", prompt: "Name this force.", marks: 1 },
            {
              label: "b",
              prompt: "Give the formula for centripetal acceleration.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "For a car cornering, state what provides this force.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "For the Moon orbiting Earth, state what provides this force.",
              marks: 1,
            },
            {
              label: "e",
              prompt: "Explain why a 'centrifugal force' is not a real force.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal force",
                statement:
                  "$F = mv^2/r$ directed to centre; provided by real forces.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Centripetal force.",
                working: "F_c",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$a = v^2/r$ (or $F = mv^2/r$).",
                working: "a=v^2/r",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Friction between tyres and road.",
                working: "\\text{friction}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Gravitational attraction of Earth.",
                working: "\\text{gravity}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "It is an apparent/fictional force in the rotating frame; no real outward force acts — inertia makes passengers feel pushed outward.",
                working: "\\text{inertia, not a force}",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) centripetal (b) a = v²/r (c) friction (d) gravity (e) apparent force/inertia",
            commonErrors: ["Listing 'centrifugal force' as a real force."],
            examinerNote: "B1 each for (a)-(d); A2 for (e).",
          },
        },
        {
          id: "mypp5-u1-circ-q12",
          difficulty: "core",
          totalMarks: 7,
          stem: "A 1000 kg car rounds a bend of radius 60 m at a constant speed of 15 m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the centripetal force required.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State whether the car's speed is increasing, decreasing or constant, and justify your answer.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "The bend is banked so that the normal reaction has an inward component. Explain how this affects the friction needed.",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain why speed limits are lower on tight bends.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal force",
                statement: "$F = \\frac{mv^2}{r}$",
              },
              {
                kind: "principle",
                name: "Banking",
                statement:
                  "Normal reaction's inward component reduces required friction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$a = 15^2/60 = 3.75$ m/s².",
                working: "\\frac{225}{60}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$F = 1000 \\times 3.75 = 3750$ N.",
                working: "3750\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "3750\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Constant — uniform circular motion has constant speed; only direction changes.",
                working: "\\text{constant speed}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning:
                  "The inward component of normal reaction contributes to centripetal force, so less friction is needed; on a perfectly banked curve friction may be zero at the design speed.",
                working: "R_{inward} \\text{ helps}",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$F \\propto 1/r$ — smaller radius needs larger force for the same speed; if it exceeds friction, the car skids.",
                working: "r\\downarrow \\Rightarrow F\\uparrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 3.75 m/s² (b) 3750 N (c) constant speed (d) banking reduces friction (e) smaller r → larger F",
            commonErrors: [
              "Thinking speed increases because force acts; acceleration is centripetal only.",
            ],
            examinerNote:
              "A1 for (a); M1 A1 for (b); B1 for (c); A2 for (d); A1 for (e).",
          },
        },
        {
          id: "mypp5-u1-circ-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A passenger in a turning car feels pushed outwards. What is the correct physics explanation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A real outward force pushes the passenger" },
              { id: "b", text: "Friction pushes the passenger outwards" },
              { id: "c", text: "Gravity pushes the passenger outwards" },
              {
                id: "d",
                text: "The passenger's inertia resists the change in direction",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Inertia",
                statement:
                  "In the car's frame the passenger appears flung outward due to inertia; no real outward force exists.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The body tends to continue in a straight line; the car turns beneath it.",
                working: "\\text{inertia}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** inertia",
            commonErrors: ["Believing centrifugal force is real."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-circ-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are velodrome tracks and motorway bends banked (sloped)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To reduce the mass of the vehicle" },
              { id: "b", text: "To increase the radius of the turn" },
              { id: "c", text: "To make the track look faster" },
              {
                id: "d",
                text: "So the normal reaction has an inward component, reducing the friction needed",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Banked curves",
                statement:
                  "Normal reaction's horizontal component helps provide centripetal force.",
              },
            ],
            steps: [
              {
                reasoning:
                  "On a bank, the normal force tilts inward, contributing to $F = mv^2/r$.",
                working: "R \\text{ has inward component}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less friction required → safer at higher speeds.",
                working: "F_{friction}\\downarrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** inward normal component reduces friction",
            commonErrors: [
              "Thinking banking increases speed limit by increasing friction.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-circ-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A washing machine drum of radius 0.25 m spins at 1200 rpm. A small item of mass 0.05 kg is pressed against the drum wall.",
          parts: [
            {
              label: "a",
              prompt: "Convert the spin rate to revolutions per second.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the period of one revolution.",
              marks: 1,
            },
            {
              label: "c",
              prompt: "Calculate the speed of the item.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the centripetal force on the item.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Explain what would happen if the drum spun faster, referring to the force required.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Circular motion",
                statement: "$v = 2\\pi r/T$; $F = mv^2/r$",
              },
              {
                kind: "principle",
                name: "Force source",
                statement:
                  "The drum wall's normal reaction provides the centripetal force.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$1200/60 = 20$ rev/s.",
                working: "20\\ \\text{rev/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$T = 1/20 = 0.05$ s.",
                working: "0.05\\ \\text{s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$v = 2\\pi(0.25)/0.05 = 31.4$ m/s.",
                working: "31.4\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "31.4\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$F = 0.05 \\times 31.4^2/0.25 = 197$ N.",
                working: "197\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "197\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "$F \\propto v^2$; faster spin → much larger required centripetal force, so items are pressed harder against the wall and water is forced outward through holes.",
                working: "v\\uparrow \\Rightarrow F\\uparrow",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 20 rev/s (b) 0.05 s (c) 31.4 m/s (d) 197 N (e) F ∝ v², harder press",
            commonErrors: [
              "Using rpm directly without converting to rev/s; forgetting r in metres.",
            ],
            examinerNote:
              "A1 each for (a),(b); M1 A1 for (c); M1 A1 for (d); A2 for (e).",
          },
        },
        {
          id: "mypp5-u1-circ-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An 800 kg car rounds a bend of radius 30 m at 12 m/s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the centripetal acceleration.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the centripetal force required.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Calculate the centripetal force if the radius doubles but speed is unchanged.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Calculate the speed needed for a centripetal force of 9600 N on the original radius.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4.8, unit: "m/s²" },
              { label: "b", answer: 3840, unit: "N" },
              { label: "c", answer: 1920, unit: "N" },
              { label: "d", answer: 19, tolerance: 0.1, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Centripetal",
                statement: "$a = v^2/r$, $F = mv^2/r$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$a = 144/30 = 4.8$ m/s².",
                working: "\\frac{144}{30}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$F = 800 \\times 4.8 = 3840$ N.",
                working: "3840\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$F \\propto 1/r$: doubling r halves F → 1920 N.",
                working: "3840/2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "$v^2 = Fr/m = 9600 \\times 30/800 = 360$ → $v = 18.97 \\approx 19$ m/s.",
                working: "\\sqrt{360}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 4.8 m/s² (b) 3840 N (c) 1920 N (d) 19 m/s",
            commonErrors: ["Doubling force when radius doubles — it halves."],
            examinerNote: "A1 for (a),(b); M1 A1 for (c),(d).",
          },
        },
      ],
    },
    {
      id: "mypp5-u1-dpm",
      title: "Density, pressure and moments",
      skill:
        "Apply density and pressure relationships and solve moments problems including combined systems.",
      lesson: {
        sections: [
          {
            heading: "Density and pressure",
            body: "**Density** $\\rho = m/V$ explains why some materials float. **Pressure** $p = F/A$ explains sharp knives and wide tyres: same force over smaller area gives higher pressure. In liquids $p = \\rho gh$ increases with depth — why dams are thicker at the base and why ears 'pop' descending.",
          },
          {
            heading: "Moments",
            body: "**Moment** $= F \\times d$ about a pivot. In equilibrium: sum of clockwise moments = sum of anticlockwise moments, and total force = 0. A lever multiplies force: effort $\\times$ effort arm = load $\\times$ load arm. More effort arm than load arm = mechanical advantage.",
          },
          {
            heading: "Complex systems",
            body: "For beams with multiple forces, take moments about a chosen pivot to eliminate unknown forces there. Centre of gravity: an object balances where the weight acts; uniform objects have CoG at their geometric centre. Hydraulic presses use Pascal's principle to multiply force.",
          },
        ],
        keyFormulas: [
          { name: "Density", statement: "$\\rho = \\frac{m}{V}$ kg/m³" },
          {
            name: "Pressure",
            statement: "$p = \\frac{F}{A}$ Pa; liquid $p = \\rho gh$",
          },
          { name: "Moment equilibrium", statement: "$F_1d_1 = F_2d_2$" },
        ],
        workedExample: {
          problem:
            "A 500 N weight sits 2 m from a pivot. What force is needed 4 m from the pivot on the other side to balance it?",
          solution: "$F = \\frac{500 \\times 2}{4} = 250$ N.",
        },
      },
      questions: [
        {
          id: "mypp5-u1-dpm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "J" },
              { id: "b", text: "Pa" },
              { id: "c", text: "N/m" },
              { id: "d", text: "N" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pressure",
                statement: "$p = F/A$; unit pascal (Pa).",
              },
            ],
            steps: [
              {
                reasoning: "Pascal is the SI unit of pressure.",
                working: "\\text{Pa}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Pa",
            commonErrors: ["Confusing pressure with force (N)."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypp5-u1-dpm-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block of mass 2400 kg has volume 1.2 m³. What is its density?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2000 kg/m³" },
              { id: "b", text: "4800 kg/m³" },
              { id: "c", text: "1200 kg/m³" },
              { id: "d", text: "2880 kg/m³" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = m/V = 2400/1.2$",
              },
            ],
            steps: [
              {
                reasoning: "Density = mass ÷ volume.",
                working: "\\frac{2400}{1.2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "2000\\ \\text{kg/m}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2000 kg/m³",
            commonErrors: ["Dividing volume by mass."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A force of 30 N acts perpendicular at 1.5 m from a pivot on one side. What force at 0.5 m on the other side balances it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "90 N" },
              { id: "b", text: "15 N" },
              { id: "c", text: "45 N" },
              { id: "d", text: "10 N" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moments",
                statement:
                  "$F_1d_1 = F_2d_2$ → $30 \\times 1.5 = F \\times 0.5$",
              },
            ],
            steps: [
              {
                reasoning: "Moment left = 45 N m.",
                working: "30\\times1.5=45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 45/0.5$.",
                working: "\\frac{45}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = 90$ N.",
                working: "90\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "90 N",
            commonErrors: [
              "Putting both forces on the same side; smaller arm needs larger force.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A uniform plank of length 4 m and weight 200 N rests on two supports. One support is at each end. A 400 N crate is placed 1 m from the left end.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the moment of the crate about the left support.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the moment of the plank's weight about the left support (weight acts at the centre).",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Calculate the upward force needed at the right support for equilibrium.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A hydraulic jack has pistons of area 0.001 m² and 0.05 m². Calculate the output force for an input force of 50 N.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Explain why a dam is built thicker at the base, using pressure ideas, and evaluate one other real application of pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moments",
                statement: "Clockwise moments = anticlockwise moments.",
              },
              {
                kind: "formula",
                name: "Pascal",
                statement:
                  "Pressure transmits equally: $F_2 = F_1 \\times A_2/A_1$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$M = 400 \\times 1 = 400$ N m.",
                working: "400\\times1",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Centre at 2 m: $M = 200 \\times 2 = 400$ N m.",
                working: "200\\times2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Total clockwise = 800 N m; $R \\times 4 = 800$.",
                working: "800=R\\times4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$R = 200$ N.",
                working: "R=200\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$F_2 = 50 \\times 0.05/0.001$.",
                working: "50\\times50",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$F_2 = 2500$ N.",
                working: "2500\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Pressure $p = \\rho gh$ increases with depth, so base needs more strength; e.g. wide tyres reduce ground pressure for heavy vehicles.",
                working: "p\\propto h",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 400 N m (b) 400 N m (c) 200 N (d) 2500 N (e) pressure grows with depth; wide tyres",
            commonErrors: [
              "Forgetting plank weight acts at centre; confusing moment arm with total length.",
            ],
            examinerNote:
              "A1 each for (a),(b); M1 A1 for (c); M1 A1 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-dpm-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for density?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\rho = \\frac{m}{V}$" },
              { id: "b", text: "$\\rho = mV$" },
              { id: "c", text: "$\\rho = \\frac{V}{m}$" },
              { id: "d", text: "$\\rho = \\frac{F}{A}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = m/V$ in kg/m³.",
              },
            ],
            steps: [
              {
                reasoning: "Density = mass per unit volume.",
                working: "\\rho=m/V",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\rho = m/V$",
            commonErrors: ["Confusing density with pressure formula F/A."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "mypp5-u1-dpm-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A block has mass 54 g and volume 20 cm³. Calculate its density in kg/m³.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2700, unit: "kg/m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement:
                  "$\\rho = \\frac{54\\text{ g}}{20\\text{ cm}^3} = 2.7\\text{ g/cm}^3$",
              },
            ],
            steps: [
              {
                reasoning: "$2.7\\text{ g/cm}^3 \\times 1000 = 2700$ kg/m³.",
                working: "2.7\\times1000",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2700 kg/m³",
            commonErrors: [
              "Leaving answer in g/cm³; forgetting ×1000 conversion.",
            ],
            examinerNote: "A1 for 2700.",
          },
        },
        {
          id: "mypp5-u1-dpm-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a sharp knife cut better than a blunt one?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The same force acts over a smaller area, giving higher pressure",
              },
              { id: "b", text: "It has less friction" },
              { id: "c", text: "It moves faster" },
              { id: "d", text: "It is heavier" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "$p = F/A$; smaller contact area → higher pressure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sharp edge has tiny area → pressure is large for the same force.",
                working: "A\\downarrow \\Rightarrow p\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher pressure cuts material.",
                working: "p\\uparrow",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** smaller area, higher pressure",
            commonErrors: [
              "Attributing it to weight or speed rather than pressure.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 200 N acts on an area of 0.02 m². Calculate the pressure exerted.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 10000, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "$p = F/A = 200/0.02$",
              },
            ],
            steps: [
              {
                reasoning: "$p = 200/0.02$.",
                working: "\\frac{200}{0.02}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$p = 10\\,000$ Pa.",
                working: "10000\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "10 000 Pa",
            commonErrors: [
              "Inverting the formula; unit errors (should be Pa = N/m²).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why are dams built much thicker at the base than at the top?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To stop fish swimming upstream" },
              {
                id: "b",
                text: "Pressure in a liquid increases with depth ($p = \\rho gh$), so the base must withstand more force",
              },
              { id: "c", text: "Water is heavier at the bottom" },
              { id: "d", text: "For decoration" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Liquid pressure",
                statement: "$p = \\rho gh$ — pressure increases with depth.",
              },
            ],
            steps: [
              {
                reasoning: "Deeper water → greater pressure on the dam wall.",
                working: "p=\\rho gh",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Greater pressure → greater force, needing thicker/stronger structure at base.",
                working: "F=pA \\uparrow",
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
            finalAnswer: "**(b)** pressure increases with depth",
            commonErrors: ["Thinking pressure is the same at all depths."],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A see-saw is balanced when a 300 N child sits 1.5 m from the pivot. What force must a second child apply 1.0 m from the pivot on the other side to balance it?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 450, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment equilibrium",
                statement: "$F_1d_1 = F_2d_2$",
              },
            ],
            steps: [
              {
                reasoning: "$F_2 = F_1d_1/d_2 = 300 \\times 1.5/1.0$.",
                working: "\\frac{300\\times1.5}{1.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F_2 = 450$ N.",
                working: "450\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "450\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "450 N",
            commonErrors: [
              "Multiplying instead of dividing distances; using wrong arm lengths.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A lever has the effort arm three times longer than the load arm. What is its mechanical advantage?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "3" },
              { id: "b", text: "1" },
              { id: "c", text: "9" },
              { id: "d", text: "1/3" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mechanical advantage",
                statement: "MA = effort arm / load arm = 3.",
              },
            ],
            steps: [
              {
                reasoning: "Force is multiplied by ratio of arms.",
                working: "MA=d_{eff}/d_{load}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 3",
            commonErrors: ["Inverting the ratio."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "mypp5-u1-dpm-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A uniform metre rule pivots at the 50 cm mark. Where must a 2 N weight be hung to balance it if the rule's weight is 1 N acting at its centre?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 25, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment equilibrium",
                statement:
                  "$2 \\times d = 1 \\times 50$ cm about pivot → $d = 25$ cm",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rule's weight acts at 50 cm from pivot with moment $1 \\times 50$.",
                working: "M_{rule}=50\\ \\text{N cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$d = 50/2 = 25$ cm on the other side.",
                working: "d=25\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 cm from pivot",
            commonErrors: ["Balancing at the same point as the rule's weight."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "kg/m³" },
              { id: "b", text: "Pa" },
              { id: "c", text: "N" },
              { id: "d", text: "J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pressure",
                statement: "$p = F/A$; unit pascal (Pa = N/m²).",
              },
            ],
            steps: [
              {
                reasoning: "Pressure = force per unit area → N/m² = Pa.",
                working: "\\text{Pa}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Pa",
            commonErrors: [
              "Confusing pressure with force (N) or density (kg/m³).",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypp5-u1-dpm-q14",
          difficulty: "core",
          totalMarks: 7,
          stem: "A uniform wooden plank 3 m long and weighing 60 N is balanced on a pivot 1 m from its left end. A 120 N weight is placed at the right end.",
          parts: [
            {
              label: "a",
              prompt: "State the condition for equilibrium of moments.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Calculate the moment of the plank's weight about the pivot.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Calculate the moment of the 120 N weight about the pivot.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Explain whether the plank is in equilibrium and what additional force would be needed.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Describe how you would find the centre of gravity of an irregular object experimentally.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M = Fd$; clockwise moments = anticlockwise moments.",
              },
              {
                kind: "principle",
                name: "Centre of gravity",
                statement: "Object balances where resultant weight acts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Sum of clockwise moments equals sum of anticlockwise moments.",
                working: "\\Sigma M_{cw}=\\Sigma M_{acw}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Plank's CoG at 1.5 m from left = 0.5 m right of pivot; moment = $60 \\times 0.5 = 30$ N m clockwise.",
                working: "30\\ \\text{N m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Weight at 2 m right of pivot; moment = $120 \\times 2 = 240$ N m clockwise.",
                working: "240\\ \\text{N m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Not balanced — clockwise moments exceed anticlockwise; need an upward force or counterweight producing 210 N m anticlockwise.",
                working: "240-30=210\\ \\text{N m needed}",
                marks: 2,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Suspend the object from a point, hang a plumb line, mark the vertical line; repeat from another point; intersection is the CoG.",
                working: "\\text{plumb lines}",
                marks: 2,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) CW = ACW (b) 30 N m CW (c) 240 N m CW (d) unbalanced, need 210 N m ACW (e) plumb-line method",
            commonErrors: [
              "Measuring plank's weight arm from the wrong point — pivot is 1 m from left, CoG is 0.5 m right of it.",
            ],
            examinerNote:
              "B1 for (a); M1 A1 for (b); M1 A1 for (c); A2 for (d); B2 for (e).",
          },
        },
        {
          id: "mypp5-u1-dpm-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 10 kg block has volume 0.005 m³. It is placed on a table with contact area 0.02 m². Calculate the pressure it exerts on the table. Take $g = 9.8$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "98 Pa" },
              { id: "b", text: "4900 Pa" },
              { id: "c", text: "2450 Pa" },
              { id: "d", text: "2000 Pa" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure",
                statement: "$p = F/A = mg/A$",
              },
            ],
            steps: [
              {
                reasoning: "$F = 10 \\times 9.8 = 98$ N.",
                working: "98\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$p = 98/0.02 = 4900$ Pa.",
                working: "\\frac{98}{0.02}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "4900\\ \\text{Pa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** 4900 Pa",
            commonErrors: [
              "Using volume instead of contact area; forgetting weight = mg.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypp5-u1-dpm-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A metal block has mass 12 kg and volume 0.004 m³. A 600 N force acts on it over an area of 0.03 m².",
          parts: [
            {
              label: "a",
              prompt: "Calculate the density of the block.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Calculate the pressure exerted by the force.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "A lever balances a 60 N load 1.5 m from the pivot. Calculate the effort force needed 0.5 m from the pivot on the other side.",
              marks: 1,
            },
            {
              label: "d",
              prompt: "State the unit of each answer in (a) and (b).",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3000, unit: "kg/m³" },
              { label: "b", answer: 20000, unit: "Pa" },
              { label: "c", answer: 180, unit: "N" },
              { label: "d", answer: 2, unit: "" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Density", statement: "$\\rho = m/V$" },
              { kind: "formula", name: "Pressure", statement: "$p = F/A$" },
              {
                kind: "formula",
                name: "Moment",
                statement: "$F_1d_1 = F_2d_2$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$\\rho = 12/0.004 = 3000$ kg/m³.",
                working: "\\frac{12}{0.004}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$p = 600/0.03 = 20\\,000$ Pa.",
                working: "\\frac{600}{0.03}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$F = 60 \\times 1.5/0.5 = 180$ N.",
                working: "\\frac{60\\times1.5}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Density in kg/m³, pressure in Pa (N/m²).",
                working: "\\text{kg/m}^3,\\ \\text{Pa}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 3000 kg/m³ (b) 20 000 Pa (c) 180 N (d) kg/m³ and Pa",
            commonErrors: [
              "Mixing up density and pressure formulas; wrong arm for the moment.",
            ],
            examinerNote: "A1 for (a),(b); M1 A1 for (c); B1 for (d).",
          },
        },
      ],
    },
  ],
};

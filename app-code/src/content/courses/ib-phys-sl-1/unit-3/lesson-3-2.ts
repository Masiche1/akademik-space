import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "physsl-u3-lesson-3-2",
  code: "3-2",
  title: "Heat Transfer",
  goal: "I CAN explain conduction, convection and thermal radiation, calculate the rate of conduction through a material, and identify the best emitters and absorbers of radiation.",
  standards: ["Paper 1", "Paper 2", "Topic B.1"],
  vocabulary: [
    {
      term: "Conduction",
      definition:
        "Transfer of heat through a material by particle collisions and free electrons, without bulk movement.",
    },
    {
      term: "Convection",
      definition:
        "Transfer of heat by the bulk movement of a heated fluid; warm fluid rises because it is less dense.",
    },
    {
      term: "Thermal radiation",
      definition:
        "Transfer of energy by electromagnetic waves (infrared) that can travel through a vacuum.",
    },
    {
      term: "Thermal conductivity",
      definition:
        "Measure of how well a material conducts heat; good conductors have high values, insulators low.",
    },
    {
      term: "Black body",
      definition:
        "Ideal surface that absorbs all incident radiation and is the best possible emitter at every wavelength.",
    },
    {
      term: "Dull black surface",
      definition:
        "Surface that is a good absorber and good emitter of thermal radiation.",
    },
  ],
  concepts: [
    {
      id: "physsl-u3-conduction",
      title: "Conduction and convection",
      skill:
        "Explain conduction and convection mechanisms and calculate the rate of heat conduction through a material.",
      lesson: {
        sections: [
          {
            heading: "Conduction",
            body: "In **conduction** heat flows through a solid by vibrations of particles being passed along and, in metals, by drifting free electrons. The rate of conduction is proportional to the cross-sectional area $A$ and the temperature difference $\\Delta T$, and inversely proportional to the thickness $x$:\n\n$$P = \\frac{kA\\Delta T}{x}$$\n\nwhere $k$ is the **thermal conductivity** of the material. Metals have high $k$; wood, plastic and still air have low $k$ and act as insulators.",
          },
          {
            heading: "Insulation",
            body: "To reduce conduction losses, use materials with low $k$ and increase thickness $x$: cavity wall insulation, loft insulation and double glazing all trap air, a poor conductor. Reflective foil reduces radiation transfer as well.",
          },
          {
            heading: "Convection",
            body: "In **convection** a heated fluid expands, becomes less dense and rises; cooler denser fluid sinks to replace it, creating a **convection current**. This is how heat spreads through air, water and the atmosphere. It cannot occur in solids because the particles cannot move freely.",
          },
        ],
        keyFormulas: [
          {
            name: "Rate of conduction",
            statement: "P = \\frac{kA\\Delta T}{x}",
          },
          {
            name: "Convection",
            statement: "Warm fluid is less dense, rises; cool fluid sinks",
          },
          {
            name: "Insulator",
            statement: "Low k and large x reduce conduction",
          },
        ],
        workedExample: {
          problem:
            "A copper bar of cross-section $4.0 \\times 10^{-4}$ m² and length $0.50$ m has ends at $100$ °C and $20$ °C. Given $k = 80$ W/(m·K), find the rate of heat conduction.",
          solution:
            "$P = \\frac{kA\\Delta T}{x} = \\frac{80 \\times 4.0 \\times 10^{-4} \\times 80}{0.50} = 5.1$ W.",
        },
      },
      questions: [
        {
          id: "physsl-u3-conduction-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Heat is conducted through a metal by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Evaporation of particles" },
              { id: "b", text: "Bulk movement of the metal" },
              {
                id: "c",
                text: "Collisions of particles and drift of free electrons",
              },
              { id: "d", text: "Electromagnetic waves" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conduction",
                statement:
                  "Conduction transfers heat by particle collisions and free electrons without bulk movement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metals conduct mainly via free electrons plus lattice vibrations.",
                working: "\\text{collisions + electrons}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Collisions of particles and drift of free electrons",
            commonErrors: [
              "Describing convection (bulk movement) as conduction.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-conduction-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A bar of cross-sectional area $0.02$ m², length $0.50$ m and thermal conductivity $k = 200$ W/(m·K) conducts between surfaces at $100$ °C and $0$ °C. What is the rate of heat conduction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$40$ W" },
              { id: "b", text: "$2000$ W" },
              { id: "c", text: "$80$ W" },
              { id: "d", text: "$800$ W" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute all quantities.",
                working: "P = \\frac{200 \\times 0.02 \\times 100}{0.50}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 800\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $800$ W",
            commonErrors: [
              "Multiplying by length instead of dividing; forgetting the temperature difference.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "Convection currents are set up in a pan of water heated from below. Why does the heated water rise?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It expands, becomes less dense, and is pushed up by cooler denser water",
              },
              { id: "b", text: "It becomes more dense" },
              { id: "c", text: "Its particles stop moving" },
              { id: "d", text: "It is pulled upwards by magnetic forces" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convection",
                statement:
                  "Heated fluid expands, density falls, and buoyancy drives it upwards.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heating lowers density; cooler fluid sinks and displaces it.",
                working: "\\rho_{\\text{hot}} < \\rho_{\\text{cold}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the mechanism.",
                working: "\\text{less dense rises}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** It expands, becomes less dense, and is pushed up by cooler denser water",
            commonErrors: [
              "Saying hot water is 'lighter' without reference to density; confusing with conduction.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A metal rod of length $0.50$ m and cross-sectional area $4.0 \\times 10^{-4}$ m² has thermal conductivity $k = 80$ W/(m·K). One end is maintained at $100$ °C and the other at $20$ °C.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the temperature gradient along the rod.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the rate of heat conduction along the rod.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total heat conducted along the rod in $60$ s.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why metals are better conductors of heat than plastics.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}.",
              },
              {
                kind: "principle",
                name: "Conduction mechanism",
                statement:
                  "Metals have free electrons that carry energy quickly; plastics do not.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gradient = temperature difference ÷ length.",
                working: "\\frac{100-20}{0.50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "160\\ \\text{K/m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Rate $P = \\frac{kA\\Delta T}{x}$.",
                working:
                  "P = \\frac{80 \\times 4.0 \\times 10^{-4} \\times 80}{0.50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 5.12\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Heat $Q = Pt$.",
                working: "Q = 5.12 \\times 60",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "Q = 307\\ \\text{J}\\ (307.2)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Metals contain free electrons that drift and transfer energy rapidly.",
                working: "\\text{free electrons}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Plastics lack free electrons; heat passes only by slower particle collisions.",
                working: "\\text{particle collisions only}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $160$ K/m (b) $5.12$ W (c) $307$ J (d) metals have free electrons that carry heat quickly",
            commonErrors: [
              "Dividing by area instead of length; forgetting $\\Delta T$ rather than using one end temperature.",
            ],
            examinerNote: "FT from (b) in (c).",
          },
        },
        {
          id: "physsl-u3-conduction-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Which material is usually the best conductor of heat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Wood" },
              { id: "c", text: "Plastic" },
              { id: "d", text: "Still air" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Thermal conductivity",
                statement:
                  "Metals have high thermal conductivity $k$; wood, plastic and air have low $k$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Copper is a metal with free electrons and high $k$.",
                working: "k_{\\text{Cu}} \\text{ large}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Copper",
            commonErrors: [
              "Choosing air because it 'moves' — convection needs fluid flow, not conduction.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-conduction-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A metal bar of cross-sectional area $2.0 \\times 10^{-4}$ m² and thickness $0.40$ m has thermal conductivity $k = 50$ W/(m·K). Its faces are at $80$ K and $0$ K. What is the rate of heat conduction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.50$ W" },
              { id: "b", text: "$2.0$ W" },
              { id: "c", text: "$8.0$ W" },
              { id: "d", text: "$0.020$ W" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute all quantities.",
                working:
                  "P = \\frac{50 \\times 2.0 \\times 10^{-4} \\times 80}{0.40}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 2.0\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $2.0$ W",
            commonErrors: [
              "Dividing by area instead of length; forgetting $\\Delta T = 80$ K.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A wall conducts heat at a certain rate. If the thickness of the wall is doubled while the area, temperature difference and material stay the same, the rate of heat conduction:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Doubles" },
              { id: "b", text: "Halves" },
              { id: "c", text: "Becomes one quarter" },
              { id: "d", text: "Stays the same" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement:
                  "P \\propto \\frac{1}{x} at fixed $k$, $A$ and $\\Delta T$.",
              },
            ],
            steps: [
              {
                reasoning: "Rate is inversely proportional to thickness.",
                working: "P \\propto \\frac{1}{x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Doubling $x$ halves $P$.",
                working: "x \\to 2x \\Rightarrow P \\to \\frac{P}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Halves",
            commonErrors: ["Thinking thicker walls conduct faster."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Convection cannot occur in a solid because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solids contain no particles" },
              { id: "b", text: "Solids conduct heat too well" },
              { id: "c", text: "Radiation replaces convection in solids" },
              {
                id: "d",
                text: "The particles of a solid are fixed in position and cannot flow",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convection",
                statement:
                  "Convection needs bulk movement of a fluid; solid particles vibrate about fixed positions.",
              },
            ],
            steps: [
              {
                reasoning: "Convection requires macroscopic flow of matter.",
                working: "\\text{needs fluid flow}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solid particles cannot move freely, so no convection current forms.",
                working: "\\text{particles fixed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** The particles of a solid are fixed in position and cannot flow",
            commonErrors: [
              "Confusing particle vibration (which conducts heat) with bulk flow.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For a conductor with fixed $k$ and $\\Delta T$, the cross-sectional area is doubled and the thickness is halved. The rate of heat conduction changes by a factor of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{1}{2}$" },
              { id: "b", text: "$2$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "It is unchanged" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "$P \\propto \\frac{A}{x}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Area doubles $P$; halving thickness also doubles $P$.",
                working: "P \\propto \\frac{A}{x}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Combined factor $2 \\times 2 = 4$.",
                working: "2 \\times 2 = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $4$",
            commonErrors: [
              "Multiplying the factors wrongly or ignoring the thickness change.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Calculate the rate of heat conduction through a copper bar of cross-sectional area $1.5 \\times 10^{-4}$ m² and length $0.30$ m, with $k = 80$ W/(m·K) and a temperature difference of $60$ K across it.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate (W)", answer: 2.4, unit: "W" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the formula and substitute all quantities.",
                working:
                  "P = \\frac{80 \\times 1.5 \\times 10^{-4} \\times 60}{0.30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the numerator and denominator.",
                working: "P = \\frac{0.72}{0.30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 2.4\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.4$ W",
            commonErrors: [
              "Multiplying by length instead of dividing; using area as $x$.",
            ],
            examinerNote: "Allow 2.40 W.",
          },
        },
        {
          id: "physsl-u3-conduction-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A wall of area $12$ m² and thickness $0.20$ m has thermal conductivity $k = 0.50$ W/(m·K). The inside and outside temperatures are $25$ °C and $7$ °C. Calculate the rate of heat loss through the wall.",
          response: {
            type: "numeric",
            parts: [{ label: "Rate (W)", answer: 540, unit: "W" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Temperature difference $\\Delta T = 25 - 7 = 18$ K.",
                working: "\\Delta T = 18\\ \\text{K}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $P = \\frac{kA\\Delta T}{x}$.",
                working: "P = \\frac{0.50 \\times 12 \\times 18}{0.20}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 540\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the final rate with unit.",
                working: "540\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$540$ W",
            commonErrors: [
              "Using Celsius values inconsistently — the difference is the same in K; forgetting the division by thickness.",
            ],
            examinerNote: "M1 M1 A1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A metal rod of cross-sectional area $4.0 \\times 10^{-4}$ m² and length $0.60$ m conducts heat at a rate of $24$ W when the temperature difference across it is $75$ K. Calculate the thermal conductivity $k$ of the metal.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Thermal conductivity (W/(m·K))",
                answer: 480,
                unit: "W/(m·K)",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "k = \\frac{Px}{A\\Delta T}",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $P = \\frac{kA\\Delta T}{x}$ for $k$.",
                working: "k = \\frac{Px}{A\\Delta T}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute the known quantities.",
                working:
                  "k = \\frac{24 \\times 0.60}{4.0 \\times 10^{-4} \\times 75}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify the denominator.",
                working: "A\\Delta T = 4.0 \\times 10^{-4} \\times 75 = 0.030",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "k = \\frac{14.4}{0.030} = 480\\ \\text{W/(m·K)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$480$ W/(m·K)",
            commonErrors: [
              "Inverting the formula; forgetting that $x$ multiplies in the numerator when rearranged.",
            ],
            examinerNote: "M1 M1 M1 A1.",
          },
        },
        {
          id: "physsl-u3-conduction-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A copper rod conducts heat along its length at a rate of $8.0$ W for $15$ minutes. Calculate the total energy transferred along the rod in this time.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 7200, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "E = Pt", statement: "E = Pt" },
            ],
            steps: [
              {
                reasoning: "Convert time to seconds: $t = 15 \\times 60$.",
                working: "t = 900\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into $E = Pt$.",
                working: "E = 8.0 \\times 900",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E = 7200\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7200$ J",
            commonErrors: [
              "Using $t = 15$ s; confusing rate with total energy.",
            ],
            examinerNote: "Allow $7.2 \\times 10^3$ J.",
          },
        },
        {
          id: "physsl-u3-conduction-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A brick wall of area $8.0$ m², thickness $0.15$ m and thermal conductivity $k = 0.20$ W/(m·K) separates two rooms at temperatures differing by $20$ K. Calculate the total energy conducted through the wall in $8.0$ hours.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 6144000, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}.",
              },
              { kind: "formula", name: "E = Pt", statement: "E = Pt." },
            ],
            steps: [
              {
                reasoning: "Substitute into $P = \\frac{kA\\Delta T}{x}$.",
                working: "P = \\frac{0.20 \\times 8.0 \\times 20}{0.15}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the rate.",
                working: "P = 213\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Convert time: $t = 8.0 \\times 3600$.",
                working: "t = 28800\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy $E = Pt$.",
                working: "E = 213 \\times 28800",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E = 6.14 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.14 \\times 10^6$ J",
            commonErrors: [
              "Using hours without converting to seconds; forgetting to find $P$ first.",
            ],
            examinerNote: "FT from $P$; accept $6.1 \\times 10^6$ J.",
          },
        },
        {
          id: "physsl-u3-conduction-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A wall of area $10$ m², thickness $0.25$ m and thermal conductivity $k = 0.40$ W/(m·K) separates a room at $25$ °C from outside at $5$ °C.",
          parts: [
            {
              label: "a",
              prompt:
                "State two ways of reducing the rate of heat conduction through a wall.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the rate of heat conduction through the wall.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why a layer of trapped air inside cavity wall insulation reduces heat loss.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}.",
              },
              {
                kind: "principle",
                name: "Insulation",
                statement: "Low $k$ materials and trapped air slow conduction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Increase thickness $x$ or use a material of lower thermal conductivity $k$.",
                working: "\\text{larger } x\\ \\text{or lower } k",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Any two valid methods, e.g. cavity insulation or double glazing.",
                working: "\\text{two valid methods}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Substitute into $P = \\frac{kA\\Delta T}{x}$ with $\\Delta T = 20$ K.",
                working: "P = \\frac{0.40 \\times 10 \\times 20}{0.25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 320\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Still air has a very low thermal conductivity.",
                working: "k_{\\text{air}} \\text{ is small}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Trapped air cannot convect freely, so it acts as an insulator.",
                working: "\\text{no convection in trapped air}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) increase thickness / use lower-$k$ material (b) $320$ W (c) trapped air has low conductivity and cannot convect",
            commonErrors: [
              "Suggesting shiny surfaces for conduction — they affect radiation, not conduction.",
            ],
            examinerNote: "Accept any two valid insulation methods in (a).",
          },
        },
        {
          id: "physsl-u3-conduction-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A metal rod of length $0.40$ m and cross-sectional area $1.0 \\times 10^{-3}$ m² has thermal conductivity $k = 100$ W/(m·K). One end is maintained at $300$ °C and the other at $20$ °C.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the temperature gradient along the rod.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the rate of heat conduction along the rod.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total energy conducted along the rod in $5.0$ minutes.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why a copper rod conducts heat better than a wooden rod of the same dimensions.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = kAΔT/x",
                statement: "P = \\frac{kA\\Delta T}{x}.",
              },
              {
                kind: "principle",
                name: "Conduction mechanism",
                statement:
                  "Free electrons in metals transfer energy much faster than lattice vibrations alone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gradient = temperature difference ÷ length.",
                working: "\\frac{300-20}{0.40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "700\\ \\text{K/m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Rate $P = \\frac{kA\\Delta T}{x}$.",
                working:
                  "P = \\frac{100 \\times 1.0 \\times 10^{-3} \\times 280}{0.40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 70\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Energy $Q = Pt$ with $t = 5.0 \\times 60 = 300$ s.",
                working: "Q = 70 \\times 300",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "Q = 2.1 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Copper has free electrons that drift and carry energy quickly.",
                working: "\\text{free electrons}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Wood has no free electrons; heat passes only by slower particle collisions.",
                working: "\\text{particle collisions only}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $700$ K/m (b) $70$ W (c) $2.1 \\times 10^4$ J (d) copper has free electrons; wood does not",
            commonErrors: [
              "Using one end temperature instead of $\\Delta T$; forgetting to convert minutes to seconds.",
            ],
            examinerNote: "FT from (b) in (c).",
          },
        },
      ],
    },
    {
      id: "physsl-u3-radiation",
      title: "Thermal radiation",
      skill:
        "Explain thermal radiation and identify surfaces that are good absorbers, reflectors and emitters.",
      lesson: {
        sections: [
          {
            heading: "Thermal radiation",
            body: "**Thermal radiation** is energy transferred by infrared electromagnetic waves. Unlike conduction and convection it needs no medium and travels through a vacuum at the speed of light. All bodies emit radiation; the hotter the body and the larger its surface area, the more power it radiates. The radiated power also depends strongly on the absolute temperature: for a black body $P \\propto T^4$ where $T$ is in kelvin.",
          },
          {
            heading: "Surfaces",
            body: "A **dull black surface** is the best absorber and the best emitter of radiation. A **shiny white or silvered surface** is a poor absorber and poor emitter — it reflects most radiation. This is why dull black solar panels absorb heat well, while shiny foil-lined jackets and vacuum flasks reflect body heat back and reduce losses.",
          },
          {
            heading: "Applications",
            body: "Greenhouse gases absorb outgoing infrared radiation and re-emit it, warming the atmosphere. Emergency blankets use a shiny metallic coating to reflect radiant heat back to the body. Thermos flasks combine a vacuum (no conduction/convection) with silvered walls (no radiation).",
          },
        ],
        keyFormulas: [
          {
            name: "Radiation needs no medium",
            statement: "Thermal radiation travels through a vacuum",
          },
          {
            name: "Black body",
            statement: "Best absorber and best emitter at all wavelengths",
          },
          {
            name: "Temperature dependence",
            statement: "P \\propto T^4\\ (T \\text{ in K})",
          },
        ],
        workedExample: {
          problem: "Explain why a shiny foil blanket helps retain body heat.",
          solution:
            "The shiny metallic surface reflects most of the infrared radiation emitted by the body back towards the skin instead of absorbing and re-radiating it away, reducing net radiative heat loss.",
        },
      },
      questions: [
        {
          id: "physsl-u3-radiation-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Unlike conduction and convection, thermal radiation:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only occurs in metals" },
              { id: "b", text: "Needs fluid particles to move" },
              { id: "c", text: "Can travel through a vacuum" },
              { id: "d", text: "Requires a solid medium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thermal radiation",
                statement:
                  "Infrared waves transfer energy without needing a medium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radiation is electromagnetic and travels through vacuum.",
                working: "\\text{vacuum OK}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Can travel through a vacuum",
            commonErrors: ["Thinking all heat transfer requires particles."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u3-radiation-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which surface is the best emitter of thermal radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dull black surface" },
              { id: "b", text: "Clear glass" },
              { id: "c", text: "Shiny white paint" },
              { id: "d", text: "Polished silver" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface properties",
                statement:
                  "Dull black surfaces are the best absorbers and emitters; shiny surfaces reflect.",
              },
            ],
            steps: [
              {
                reasoning: "Good emitters are good absorbers: dull and black.",
                working: "\\text{dull black}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the surface.",
                working: "\\text{best emitter}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Dull black surface",
            commonErrors: [
              "Choosing shiny surfaces thinking they 'reflect heat out'.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "The absolute temperature of a surface is doubled. Assuming it radiates as a black body, by what factor does the radiated power approximately increase?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$16$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Stefan–Boltzmann",
                statement: "P \\propto T^4.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Power depends on the fourth power of absolute temperature.",
                working: "2^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $16$",
            commonErrors: [
              "Using $P \\propto T$ or $T^2$; using °C instead of kelvin (temperature must be absolute).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A blackened metal plate of surface area $0.10$ m² is maintained at a uniform temperature of $500$ K. The Stefan–Boltzmann constant is $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴). Treat the plate as a black body, $P = \\sigma A T^4$.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the rate at which the plate radiates energy.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the total energy radiated by the plate in $120$ s.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the new radiated power if the area is doubled while the temperature stays at $500$ K.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why covering the plate with a shiny foil reduces its heat loss by radiation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
              {
                kind: "property",
                name: "Shiny surfaces",
                statement:
                  "Shiny surfaces reflect rather than absorb and emit radiation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $\\sigma$, $A$ and $T^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 0.10 \\times 500^4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "P = 354\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy $E = Pt$.",
                working: "E = 354 \\times 120",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E = 4.25 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Power is proportional to area; doubling area doubles power.",
                working: "P = 2 \\times 354",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P = 708\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Shiny foil reflects the infrared radiation instead of absorbing and re-emitting it.",
                working: "\\text{reflects radiation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Less radiation leaves the plate, so net heat loss falls.",
                working: "\\text{reduced emission}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $354$ W (b) $4.25 \\times 10^4$ J (c) $708$ W (d) shiny foil reflects infrared radiation, reducing emission",
            commonErrors: [
              "Using °C for $T$; forgetting $T^4$ means area doubles power only linearly.",
            ],
            examinerNote: "FT from (a) in (b). Formula is given in the stem.",
          },
        },
        {
          id: "physsl-u3-radiation-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Thermal radiation is mainly:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electric current in wires" },
              { id: "b", text: "Infrared electromagnetic waves" },
              { id: "c", text: "Sound waves" },
              { id: "d", text: "Moving particles of air" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thermal radiation",
                statement:
                  "Thermal radiation consists of infrared electromagnetic waves.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heat transfer by radiation is infrared EM radiation.",
                working: "\\text{infrared EM waves}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Infrared electromagnetic waves",
            commonErrors: [
              "Thinking radiation requires particles to carry it.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u3-radiation-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which surface is the best absorber of thermal radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Polished aluminium" },
              { id: "b", text: "Shiny white paint" },
              { id: "c", text: "Dull black surface" },
              { id: "d", text: "White paper" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface properties",
                statement:
                  "Dull black surfaces absorb (and emit) radiation best; shiny surfaces reflect.",
              },
            ],
            steps: [
              {
                reasoning: "Best absorbers are dull and dark.",
                working: "\\text{dull black}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Identify the matching surface.",
                working: "\\text{best absorber}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Dull black surface",
            commonErrors: [
              "Choosing shiny surfaces because they 'reflect heat'.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A shiny silvered surface is a poor emitter of thermal radiation mainly because it:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Reflects most incident radiation instead of absorbing and re-emitting it",
              },
              { id: "b", text: "Cannot conduct electricity" },
              { id: "c", text: "Has a very low temperature always" },
              { id: "d", text: "Is always in a vacuum" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface properties",
                statement:
                  "Good emitters are good absorbers; shiny surfaces reflect radiation.",
              },
            ],
            steps: [
              {
                reasoning: "Emission requires absorption of energy first.",
                working: "\\text{absorb then emit}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Shiny surfaces reflect rather than absorb, so they emit poorly.",
                working: "\\text{reflects most IR}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Reflects most incident radiation instead of absorbing and re-emitting it",
            commonErrors: [
              "Thinking shiny surfaces emit more because they are 'bright'.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q8",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A black body radiates with power $P$. If its absolute temperature is halved, the new radiated power is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{P}{2}$" },
              { id: "b", text: "$\\frac{P}{16}$" },
              { id: "c", text: "$\\frac{P}{8}$" },
              { id: "d", text: "$\\frac{P}{4}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Stefan–Boltzmann",
                statement: "P \\propto T^4 with $T$ in kelvin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Power depends on the fourth power of absolute temperature.",
                working: "P \\propto T^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Halving $T$ gives factor $\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}$.",
                working: "\\left(\\frac{1}{2}\\right)^4 = \\frac{1}{16}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\frac{P}{16}$",
            commonErrors: [
              "Using Celsius temperature; using $T^2$ dependence.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "For a black body, the radiated power $P$ is proportional to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$A T$" },
              { id: "b", text: "$\\frac{A}{T^4}$" },
              { id: "c", text: "$A T^2$" },
              { id: "d", text: "$A T^4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Stefan–Boltzmann",
                statement: "P = \\sigma A T^4.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the Stefan–Boltzmann law.",
                working: "P = \\sigma A T^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Power is proportional to area and the fourth power of absolute temperature.",
                working: "P \\propto A T^4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $A T^4$",
            commonErrors: [
              "Confusing with conduction's dependence on area only.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u3-radiation-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Calculate the rate at which a blackened surface of area $0.050$ m² at a temperature of $400$ K radiates energy. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴).",
          response: {
            type: "numeric",
            parts: [{ label: "Power (W)", answer: 72.6, unit: "W" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $\\sigma$, $A$ and $T^4 = 400^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 0.050 \\times 400^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the powers of ten.",
                working: "P = 5.67 \\times 10^{-8} \\times 1.28 \\times 10^9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 72.6\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$72.6$ W",
            commonErrors: [
              "Using $T$ in °C; squaring instead of taking the fourth power.",
            ],
            examinerNote: "Allow 72.58 W or $7.26 \\times 10^1$ W.",
          },
        },
        {
          id: "physsl-u3-radiation-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A black body has surface area $0.20$ m² and temperature $600$ K. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴). Calculate the total energy it radiates in $60$ s.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 88200, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
              { kind: "formula", name: "E = Pt", statement: "E = Pt." },
            ],
            steps: [
              {
                reasoning: "Substitute into $P = \\sigma A T^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 0.20 \\times 600^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the power.",
                working: "P = 1.47 \\times 10^3\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Energy $E = Pt$ with $t = 60$ s.",
                working: "E = 1470 \\times 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E = 8.82 \\times 10^4\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8.82 \\times 10^4$ J",
            commonErrors: [
              "Forgetting that $T$ must be in kelvin; stopping at power instead of finding energy.",
            ],
            examinerNote: "FT from $P$; accept $8.8 \\times 10^4$ J.",
          },
        },
        {
          id: "physsl-u3-radiation-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A black body of surface area $0.10$ m² radiates energy at a rate of $200$ W. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴). Calculate its temperature.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature (K)", answer: 433, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "T = \\left(\\frac{P}{\\sigma A}\\right)^{1/4}",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $P = \\sigma A T^4$ for $T$.",
                working: "T = \\left(\\frac{P}{\\sigma A}\\right)^{1/4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute values.",
                working:
                  "T = \\left(\\frac{200}{5.67 \\times 10^{-8} \\times 0.10}\\right)^{1/4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the fourth root.",
                working: "T = \\left(3.53 \\times 10^{10}\\right)^{1/4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "T = 433\\ \\text{K}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$433$ K",
            commonErrors: [
              "Taking a square root instead of a fourth root; forgetting $\\sigma A$ in the denominator.",
            ],
            examinerNote: "Accept 432–434 K.",
          },
        },
        {
          id: "physsl-u3-radiation-q13",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "A person's head can be modelled as a black body of surface area $0.020$ m² at a skin temperature of $310$ K. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴). Calculate the energy radiated by the head in $60$ s.",
          response: {
            type: "numeric",
            parts: [{ label: "Energy (J)", answer: 628, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
              { kind: "formula", name: "E = Pt", statement: "E = Pt." },
            ],
            steps: [
              {
                reasoning: "Substitute into $P = \\sigma A T^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 0.020 \\times 310^4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the power.",
                working: "P = 10.5\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Energy $E = Pt$.",
                working: "E = 10.5 \\times 60 = 628\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$628$ J",
            commonErrors: [
              "Using 37 °C directly instead of 310 K; stopping at power.",
            ],
            examinerNote: "Allow 630 J; FT from $P$.",
          },
        },
        {
          id: "physsl-u3-radiation-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "A black body must radiate energy at a rate of $500$ W while at a temperature of $500$ K. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴). Calculate the surface area required.",
          response: {
            type: "numeric",
            parts: [{ label: "Area (m²)", answer: 0.141, unit: "m²" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "A = \\frac{P}{\\sigma T^4}",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange $P = \\sigma A T^4$ for $A$.",
                working: "A = \\frac{P}{\\sigma T^4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate $T^4 = 500^4$.",
                working: "T^4 = 6.25 \\times 10^{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute into the expression.",
                working:
                  "A = \\frac{500}{5.67 \\times 10^{-8} \\times 6.25 \\times 10^{10}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the denominator.",
                working: "\\sigma T^4 = 3.54 \\times 10^3\\ \\text{W/m}^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "A = 0.141\\ \\text{m}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.141$ m²",
            commonErrors: [
              "Inverting the proportion; forgetting $T^4$ is very large.",
            ],
            examinerNote: "Accept 0.14 m².",
          },
        },
        {
          id: "physsl-u3-radiation-q15",
          difficulty: "core",
          paper: "2",
          totalMarks: 6,
          stem: "A blackened metal plate of surface area $0.15$ m² is maintained at a uniform temperature of $450$ K. Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴).",
          parts: [
            {
              label: "a",
              prompt:
                "Explain why a dull black surface radiates energy faster than a shiny silvered surface at the same temperature.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the rate at which the plate radiates energy.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why the inside walls of a vacuum flask are silvered.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface properties",
                statement:
                  "Dull black surfaces are good emitters/absorbers; shiny surfaces reflect radiation.",
              },
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A dull black surface absorbs incident radiation readily and re-emits it.",
                working: "\\text{good absorber and emitter}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "A shiny surface reflects most radiation, so it emits poorly.",
                working: "\\text{reflects radiation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute into $P = \\sigma A T^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 0.15 \\times 450^4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 349\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The silvered coating reflects infrared radiation back into the flask.",
                working: "\\text{reflects IR back}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Less radiant heat escapes, keeping the contents hot or cold.",
                working: "\\text{reduced radiative loss}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) dull black absorbs and re-emits; shiny reflects (b) $349$ W (c) silvered walls reflect infrared radiation back",
            commonErrors: [
              "Confusing emission with reflection; using Celsius temperature in (b).",
            ],
            examinerNote: "Accept 348–350 W in (b).",
          },
        },
        {
          id: "physsl-u3-radiation-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A black body has surface area $2.0$ m². Take $\\sigma = 5.67 \\times 10^{-8}$ W/(m²·K⁴).",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the rate at which it radiates energy at a temperature of $300$ K.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the new radiated power when the temperature rises to $600$ K.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the total energy radiated in $300$ s at $600$ K.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how the greenhouse effect causes the Earth's surface temperature to rise.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = σAT⁴",
                statement: "P = \\sigma A T^4.",
              },
              {
                kind: "principle",
                name: "Greenhouse effect",
                statement:
                  "Greenhouse gases absorb outgoing infrared radiation and re-emit it in all directions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute into $P = \\sigma A T^4$.",
                working: "P = 5.67 \\times 10^{-8} \\times 2.0 \\times 300^4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "P = 919\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Temperature doubles, so power increases by $2^4 = 16$.",
                working: "P_{600} = 16 \\times 919",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 1.47 \\times 10^4\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Energy $E = Pt$ with $t = 300$ s.",
                working: "E = 1.47 \\times 10^4 \\times 300",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "E = 4.41 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Greenhouse gases absorb outgoing infrared radiation from the surface.",
                working: "\\text{absorb IR}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "They re-emit some of it back towards the surface, reducing net heat loss.",
                working: "\\text{re-emit back to surface}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $919$ W (b) $1.47 \\times 10^4$ W (c) $4.41 \\times 10^6$ J (d) greenhouse gases absorb and re-emit infrared radiation back to the surface",
            commonErrors: [
              "Doubling power instead of multiplying by 16 in (b); confusing incoming solar radiation with outgoing infrared.",
            ],
            examinerNote:
              "FT from (a) in (b) and (c). Accept 918–920 W in (a).",
          },
        },
      ],
    },
  ],
};

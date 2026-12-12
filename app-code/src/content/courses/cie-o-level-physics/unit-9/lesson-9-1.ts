import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  diffusionFigure,
  gasLawGraph,
  gasPressureFigure,
  graphFigure,
  labeledFigure,
  processFigure,
  statesFigure,
} from "../figures.ts";

export const lessonp91: Lesson = {
  id: "olphys-u9-lesson-9-1",
  code: "9-1",
  title: "Solids, Liquids and Gases",
  goal: "I CAN describe the particle model of solids, liquids and gases and explain their properties.",
  standards: ["5054 9.1", "5054 9.2"],
  vocabulary: [
    {
      term: "Particle model",
      definition:
        "Matter made of particles in motion; arrangement determines state.",
    },
    {
      term: "Brownian motion",
      definition: "Random movement of particles in fluid.",
    },
    {
      term: "Diffusion",
      definition: "Net movement from high to low concentration.",
    },
    {
      term: "Evaporation",
      definition: "Liquid → gas at surface below boiling point.",
    },
    { term: "Sublimation", definition: "Solid → gas directly." },
    {
      term: "Pressure",
      definition: "Force per unit area; gas pressure from particle collisions.",
    },
    {
      term: "Absolute zero",
      definition: "−273°C / 0 K — minimum possible temperature.",
    },
    {
      term: "Melting point",
      definition: "Temperature where solid ↔ liquid at constant T.",
    },
  ],
  concepts: [
    {
      id: "olphys-u9-states",
      title: "States of matter",
      skill:
        "Describe particle arrangement, movement and energy in three states.",
      lesson: {
        sections: [
          {
            heading: "Particle model",
            figure: statesFigure({
              caption:
                "Solid: ordered lattice, vibrating; liquid: disordered but close; gas: far apart, fast random motion.",
            }),
            body: "| State | Arrangement | Movement | Energy |\n|---|---|---|---|\n| Solid | regular, close | vibrate fixed | lowest |\n| Liquid | close, disordered | slide past | medium |\n| Gas | far apart | fast random | highest |",
          },
          {
            heading: "Changes of state",
            figure: processFigure(
              [
                { title: "Solid", subtitle: "ordered, vibrate" },
                { title: "Liquid", subtitle: "disordered, slide" },
                { title: "Gas", subtitle: "random, fast" },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "Melting/freezing at the melting point; boiling/condensation at the boiling point — both at constant temperature.",
              },
            ),
            body: "Melting/freezing at fixed T; boiling at fixed T; evaporation any T at surface; condensation reverse; sublimation solid→gas.",
          },
          {
            heading: "Evidence",
            figure: diffusionFigure({
              caption:
                "Dye spreads through water and smoke particles jitter — direct evidence that particles move randomly.",
            }),
            body: "Diffusion, Brownian motion, gases filling containers, compressibility — all show particles exist and move.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does a gas fill its container?",
          figure: labeledFigure({
            width: 440,
            height: 260,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 60,
                w: 320,
                h: 160,
                rx: 6,
                fill: "#eff6ff",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              ...[
                [100, 100],
                [160, 90],
                [240, 105],
                [300, 95],
                [120, 170],
                [200, 180],
                [280, 165],
                [340, 190],
                [180, 140],
                [260, 150],
              ].map(([cx, cy]) => ({
                t: "circle" as const,
                cx,
                cy,
                r: 7,
                fill: "#2563eb",
                opacity: 0.8,
              })),
              ...[
                [100, 100],
                [240, 105],
                [120, 170],
                [280, 165],
                [260, 150],
              ].map(([cx, cy]) => ({
                t: "path" as const,
                d: `M ${cx} ${cy} L ${cx + 18} ${cy + 10}`,
                stroke: "#2563eb",
                strokeWidth: 1.5,
              })),
            ],
            labels: [
              {
                text: "gas particles move randomly in all directions",
                at: [220, 245],
                anchor: "middle",
              },
              { text: "collide with walls", at: [60, 50], target: [110, 80] },
            ],
            caption:
              "Random fast motion spreads particles through the whole container volume.",
          }),
          solution:
            "Gas particles move randomly with high energy, colliding with walls and spreading throughout available space.",
        },
      },
      questions: [
        {
          id: "olphys-u9-states-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which state do particles have most energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas" },
              { id: "b", text: "Solid" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "All equal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy",
                statement: "Gas > liquid > solid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gas}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gas",
            commonErrors: ["Solids have most order, not energy."],
          },
        },
        {
          id: "olphys-u9-states-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish evaporation from boiling.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Evap vs boil",
                statement: "Evap: surface, any T. Boil: throughout, fixed T.",
              },
            ],
            steps: [
              { reasoning: "Where.", marks: 1, markCode: "M" },
              { reasoning: "Temperature.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Evaporation occurs at the surface at any temperature; boiling occurs throughout at a fixed temperature.",
            commonErrors: ["Saying evaporation needs 100°C."],
          },
        },
        {
          id: "olphys-u9-states-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gases are easily compressed but solids are not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compressibility",
                statement: "Gas particles far apart → space to compress.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles far apart.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Large empty spaces.", marks: 1, markCode: "M" },
              {
                reasoning: "Solid particles close-packed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gas particles are far apart with large empty spaces between them, so they can be pushed closer together; solid particles are already close-packed with no room.",
            commonErrors: ["Saying 'gas particles are soft' — it's spacing."],
          },
        },
        {
          id: "olphys-u9-states-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the particle model of solids, liquids and gases.",
          parts: [
            { label: "a", prompt: "Compare arrangement.", marks: 3 },
            { label: "b", prompt: "Compare movement.", marks: 3 },
            {
              label: "c",
              prompt:
                "Explain why temperature stays constant during state change.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement:
                  "Arrangement: regular→disordered→random; movement: vibrate→slide→fast.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Solid regular close.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Liquid disordered; gas far apart.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Solid vibrates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Liquid slides; gas fast random.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Energy used to break attractions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not raising KE.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) regular→disordered→random (b) vibrate→slide→fast (c) energy breaks bonds not raises T",
            commonErrors: [
              "In (c) saying temperature rises during melting — it stays constant.",
            ],
          },
        },
        {
          id: "olphys-u9-states-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which change of state occurs when a solid turns directly into a gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Evaporation" },
              { id: "b", text: "Condensation" },
              { id: "c", text: "Sublimation" },
              { id: "d", text: "Melting" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Changes of state",
                statement: "Sublimation: solid to gas directly.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{sublimation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sublimation",
            commonErrors: ["Melting goes solid to liquid first."],
          },
        },
        {
          id: "olphys-u9-states-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During boiling, the temperature of the liquid...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "doubles" },
              { id: "b", text: "rises steadily" },
              { id: "c", text: "falls" },
              { id: "d", text: "stays constant" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boiling",
                statement: "Temperature stays constant during boiling.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** stays constant",
            commonErrors: ["Temperature only rises before boiling starts."],
          },
        },
        {
          id: "olphys-u9-states-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In which state can particles slide past one another while staying close together?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liquid" },
              { id: "b", text: "Solid" },
              { id: "c", text: "Gas" },
              { id: "d", text: "Plasma" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Liquid: close but disordered, particles slide.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{liquid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Liquid",
            commonErrors: ["Gases are far apart, not close."],
          },
        },
        {
          id: "olphys-u9-states-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does the temperature stay constant while a solid melts?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Heat energy breaks bonds instead of raising kinetic energy",
              },
              { id: "b", text: "Particles stop moving completely" },
              { id: "c", text: "The thermometer cannot detect the change" },
              { id: "d", text: "Latent heat is released to the surroundings" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Melting",
                statement: "Energy absorbed breaks attractions, not raises KE.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bonds}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Heat breaks bonds instead of raising kinetic energy",
            commonErrors: ["Saying particles stop — they still vibrate."],
          },
        },
        {
          id: "olphys-u9-states-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which process is the reverse of evaporation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Freezing" },
              { id: "b", text: "Sublimation" },
              { id: "c", text: "Condensation" },
              { id: "d", text: "Melting" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Changes of state",
                statement: "Condensation: gas to liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{condensation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Condensation",
            commonErrors: ["Freezing is liquid to solid."],
          },
        },
        {
          id: "olphys-u9-states-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 100 °C to kelvin.",
          figure: graphFigure({
            x: [-300, 200],
            y: [0, 550],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [-273, 0],
                  [0, 273],
                  [100, 373],
                ],
                color: "#2563eb",
                label: "K = °C + 273",
              },
            ],
            points: [{ at: [100, 373], label: "373 K" }],
            caption:
              "$K = \\text{°C} + 273$ — a straight line with gradient 1.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 373, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Apply K = °C + 273.",
                working: "100 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 373",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "373 K",
            commonErrors: ["Forgetting to add 273."],
          },
        },
        {
          id: "olphys-u9-states-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert -20 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 253, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Apply K = °C + 273.",
                working: "-20 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 253",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "253 K",
            commonErrors: ["Sign error with negative Celsius."],
          },
        },
        {
          id: "olphys-u9-states-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A liquid boils at 150 °C. Express this temperature in kelvin.",
          figure: graphFigure({
            x: [-273, 250],
            y: [0, 600],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [-273, 0],
                  [0, 273],
                  [150, 423],
                ],
                color: "#2563eb",
                label: "K = °C + 273",
              },
            ],
            points: [{ at: [150, 423], label: "423 K" }],
            caption: "Read across from °C to K on the conversion line.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 423, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Apply K = °C + 273.",
                working: "150 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 423",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "423 K",
            commonErrors: ["Using the Celsius value directly."],
          },
        },
        {
          id: "olphys-u9-states-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 0 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: -273, unit: "°C" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "°C = K - 273." },
            ],
            steps: [
              {
                reasoning: "Rearrange °C = K - 273.",
                working: "0 - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= -273",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-273 °C",
            commonErrors: ["Adding 273 instead of subtracting."],
          },
        },
        {
          id: "olphys-u9-states-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two properties of a gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement:
                  "Gas: fills container, compressible, fast diffusion.",
              },
            ],
            steps: [
              {
                reasoning: "Gases fill their container.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gases are easily compressed (or diffuse quickly).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gases fill their container and are easily compressed because particles are far apart.",
            commonErrors: ["Listing solid or liquid properties instead."],
          },
        },
        {
          id: "olphys-u9-states-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a gas will expand to fill any container.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas behaviour",
                statement:
                  "Random fast particles spread through all available space.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gas particles are far apart and move randomly at high speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They move in all directions, not just one.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They collide with the walls and keep moving until space is filled.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude: gas spreads to occupy all available volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas particles move randomly and rapidly in all directions, colliding with walls until they occupy the whole container.",
            commonErrors: [
              "Saying 'gas pushes outwards' without particle reasoning.",
            ],
          },
        },
        {
          id: "olphys-u9-states-q16",
          difficulty: "core",
          totalMarks: 6,
          stem: "Describe the particle model of a gas.",
          parts: [
            {
              label: "a",
              prompt: "Describe arrangement and movement of gas particles.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why gases are compressible.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Relate temperature to gas pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic model",
                statement:
                  "Gas: far apart, random fast motion, elastic collisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particles are tiny and far apart.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "They move randomly at high speed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Large empty spaces allow compression.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They collide elastically with walls and each other.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Higher temperature means faster particles and higher pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the conclusion clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) tiny, far apart, random fast motion (b) large empty spaces, elastic collisions (c) faster particles give higher pressure",
            commonErrors: ["Missing the pressure link in (c)."],
          },
        },
      ],
    },
    {
      id: "olphys-u9-gas-pressure",
      title: "Gas pressure and kinetic theory",
      skill:
        "Explain gas pressure using particle collisions and absolute zero.",
      lesson: {
        sections: [
          {
            heading: "Gas pressure",
            figure: gasPressureFigure({
              caption:
                "Gas pressure is the total force per unit area from countless particle collisions with the walls.",
            }),
            body: "Pressure = force per unit area from particle collisions with container walls. More particles/faster particles → more collisions → higher pressure.",
          },
          {
            heading: "Absolute zero",
            figure: graphFigure({
              x: [-273, 400],
              y: [0, 300],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [-273, 0],
                    [0, 100],
                    [273, 200],
                  ],
                  color: "#dc2626",
                  label: "P ∝ T",
                },
              ],
              points: [{ at: [-273, 0], label: "absolute zero" }],
              caption:
                "At constant volume $P \\propto T$ — the line extrapolates to zero pressure at $-273$°C.",
            }),
            body: "−273°C (0 K) — particles have minimum kinetic energy. Temperature in Kelvin: K = °C + 273.",
          },
          {
            heading: "Temperature and pressure",
            figure: gasLawGraph({
              law: "pressure",
              caption:
                "At constant volume, pressure is proportional to absolute temperature.",
            }),
            body: "Higher temperature → faster particles → more forceful collisions → higher pressure (at constant volume).",
          },
        ],
        keyFormulas: [{ name: "Kelvin", statement: "$K = \\text{°C} + 273$" }],
        workedExample: {
          problem: "Convert 27°C to Kelvin.",
          figure: graphFigure({
            x: [0, 120],
            y: [0, 420],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [-273, 0],
                  [0, 273],
                  [27, 300],
                ],
                color: "#2563eb",
                label: "K = °C + 273",
              },
            ],
            points: [{ at: [27, 300], label: "300 K" }],
            caption: "Add 273 to the Celsius reading.",
          }),
          solution: "K = 27 + 273 = 300 K.",
        },
      },
      questions: [
        {
          id: "olphys-u9-gas-pressure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is absolute zero in Celsius?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−273°C" },
              { id: "b", text: "0°C" },
              { id: "c", text: "−100°C" },
              { id: "d", text: "100°C" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "−273°C / 0 K.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-273^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** −273°C",
            commonErrors: ["0°C is ice point, not absolute zero."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain what causes gas pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement: "Particle collisions with walls.",
              },
            ],
            steps: [
              {
                reasoning: "Particles collide with walls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each collision = force → pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas pressure is caused by particles colliding with the container walls — each collision exerts a force, and many collisions create pressure.",
            commonErrors: [
              "Saying 'gas pushes on walls' without collision explanation.",
            ],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas pressure increases when temperature rises at constant volume.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "P-T relation",
                statement:
                  "Higher T → faster particles → more forceful collisions.",
              },
            ],
            steps: [
              { reasoning: "Temperature ↑ → KE ↑.", marks: 1, markCode: "M" },
              { reasoning: "Particles move faster.", marks: 1, markCode: "M" },
              {
                reasoning: "More forceful + more frequent collisions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Pressure rises.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Higher temperature gives particles more kinetic energy, so they move faster and collide more forcefully and frequently with walls — increasing pressure.",
            commonErrors: ["Saying 'particles expand' — they move faster."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gas pressure using the kinetic particle model.",
          parts: [
            { label: "a", prompt: "Describe what gas particles do.", marks: 3 },
            {
              label: "b",
              prompt: "Explain how collisions create pressure.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain effect of temperature on pressure.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas model",
                statement:
                  "Fast random particles → wall collisions → pressure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Far apart, fast random motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Collide with walls and each other.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Each collision exerts force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Many collisions = continuous force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force/area = pressure.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Higher T → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More forceful collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pressure increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fast random, collide walls (b) force/area=P (c) faster→higher P",
            commonErrors: ["In (b) forgetting force per area definition."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes the pressure of a gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity pulling particles down" },
              {
                id: "b",
                text: "Collisions of particles with the container walls",
              },
              { id: "c", text: "Static electricity between particles" },
              { id: "d", text: "The weight of the gas" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement:
                  "Pressure = force per unit area from particle collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{collisions}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Collisions of particles with the container walls",
            commonErrors: ["Weight does not explain pressure in a sealed gas."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Pressure is defined as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "energy divided by time" },
              { id: "b", text: "force divided by area" },
              { id: "c", text: "force multiplied by area" },
              { id: "d", text: "mass divided by volume" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pressure",
                statement: "P = F/A, measured in pascals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = \\frac{F}{A}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** force divided by area",
            commonErrors: ["Inverting the relationship."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The SI unit of pressure is the...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pascal" },
              { id: "b", text: "watt" },
              { id: "c", text: "joule" },
              { id: "d", text: "newton" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pressure units",
                statement: "1 Pa = 1 N/m².",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Pa} = \\text{N/m}^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** pascal",
            commonErrors: ["Newton is force, not pressure."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A sealed, rigid gas cylinder is heated. What happens to the gas pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays the same because volume is fixed" },
              { id: "b", text: "It depends only on the number of particles" },
              {
                id: "c",
                text: "It increases because particles move faster and collide more forcefully",
              },
              { id: "d", text: "It decreases because particles expand" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "P-T relation",
                statement:
                  "Higher T → faster particles → higher pressure at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{faster} \\to \\text{higher } P",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** It increases because particles move faster and collide more forcefully",
            commonErrors: ["Volume being fixed does not keep pressure fixed."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Absolute zero is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "-100 °C" },
              { id: "b", text: "100 K" },
              { id: "c", text: "0 °C" },
              { id: "d", text: "-273 °C / 0 K" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Absolute zero",
                statement: "-273 °C = 0 K, minimum possible temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "-273^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** -273 °C / 0 K",
            commonErrors: ["0 °C is the ice point, not absolute zero."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 50 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 323, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "Apply K = °C + 273.",
                working: "50 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 323",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "323 K",
            commonErrors: ["Using Celsius in gas law calculations."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 12 N acts uniformly on an area of 0.5 m². Calculate the pressure.",
          figure: labeledFigure({
            width: 400,
            height: 220,
            shapes: [
              {
                t: "rect",
                x: 100,
                y: 140,
                w: 200,
                h: 30,
                rx: 4,
                fill: "url(#g-slate)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "line",
                x1: 200,
                y1: 140,
                x2: 200,
                y2: 60,
                stroke: "#dc2626",
                strokeWidth: 4,
              },
              { t: "path", d: "M 200 60 L 188 78 L 212 78 Z", fill: "#dc2626" },
              ...[
                [110, 165],
                [150, 165],
                [250, 165],
                [290, 165],
              ].map(([cx]) => ({
                t: "path" as const,
                d: `M ${cx} 140 L ${cx} 120`,
                stroke: "#dc2626",
                strokeWidth: 2,
              })),
            ],
            labels: [
              { text: "F = 12 N", at: [290, 50], target: [200, 62] },
              { text: "A = 0.5 m²", at: [120, 185], anchor: "middle" },
              { text: "P = F/A", at: [330, 160], target: [302, 160] },
            ],
            caption: "Pressure is force spread over area.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 24, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Pressure", statement: "P = F/A." },
            ],
            steps: [
              {
                reasoning: "Apply P = F/A.",
                working: "P = \\frac{12}{0.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 24",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24 Pa",
            commonErrors: ["Multiplying force by area instead of dividing."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A gas in a rigid container is at 300 K. Convert this to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 27, unit: "°C" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "°C = K - 273." },
            ],
            steps: [
              {
                reasoning: "Rearrange °C = K - 273.",
                working: "300 - 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 27",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "27 °C",
            commonErrors: ["Adding 273 instead of subtracting."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A gas at constant volume has pressure 100 kPa at 300 K. It is heated to 600 K. Calculate the new pressure.",
          figure: graphFigure({
            x: [0, 700],
            y: [0, 250],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [300, 100],
                  [600, 200],
                ],
                color: "#dc2626",
                label: "P = T/3",
              },
            ],
            points: [
              { at: [300, 100], label: "start" },
              { at: [600, 200], label: "end" },
            ],
            caption:
              "$P \\propto T$ at constant volume — doubling T doubles P.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 200, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P proportional to T at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "P proportional to T at constant V.",
                working: "\\frac{P_2}{100} = \\frac{600}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "P_2 = 200",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 kPa",
            commonErrors: ["Halving pressure instead of doubling."],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how the motion of gas particles produces pressure on the walls of a container.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement: "Random particle collisions → force per unit area.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Particles move randomly and collide with the walls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each collision exerts a force on the wall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Many collisions give a continuous force; force per unit area is pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas particles collide randomly with the walls; each collision exerts a force, and the total force per unit area is the pressure.",
            commonErrors: [
              "Saying particles 'push' without mentioning collisions.",
            ],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the pressure inside a bicycle tyre increases on a hot day.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "P-T relation",
                statement: "Hot day → faster air particles → higher pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Air inside tyre is heated by the surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles gain kinetic energy and move faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Collisions with tyre walls become more frequent and more forceful.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore pressure increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "On a hot day the air in the tyre is warmer, so particles move faster and collide more forcefully and frequently with the walls, raising the pressure.",
            commonErrors: [
              "Saying the air 'expands' — the tyre volume is nearly fixed.",
            ],
          },
        },
        {
          id: "olphys-u9-gas-pressure-q16",
          difficulty: "core",
          totalMarks: 6,
          stem: "Explain gas pressure using the kinetic particle model.",
          parts: [
            {
              label: "a",
              prompt: "Describe the motion of gas particles.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how collisions produce pressure.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain the effect of temperature on pressure.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Kinetic theory",
                statement:
                  "Random motion → wall collisions → pressure; T raises P.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gas particles are far apart and move randomly at high speed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "They collide with the walls and each other.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Each collision exerts a force; many give a continuous force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Pressure = force / area.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Higher temperature → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More forceful collisions → higher pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) far apart, random fast motion, collide walls (b) force per area = pressure (c) faster particles → higher pressure",
            commonErrors: ["In (b) forgetting force per unit area."],
          },
        },
        {
          id: "cieolp-u9-gas-pressure-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A fixed mass of gas in a rigid container has a pressure of 200 kPa at 250 K. (a) Calculate the pressure at 400 K. (b) Express 400 K in degrees Celsius.",
          figure: graphFigure({
            x: [0, 450],
            y: [0, 450],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [250, 200],
                  [400, 320],
                ],
                color: "#dc2626",
                label: "P = 0.8T",
              },
            ],
            points: [
              { at: [250, 200], label: "start" },
              { at: [400, 320], label: "end" },
            ],
            caption: "$P \\propto T$ at constant volume: $P = 0.8T$ kPa.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure at 400 K", answer: 320, unit: "kPa" },
              { label: "temperature in °C", answer: 127, unit: "°C" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement: "P ∝ T at constant volume.",
              },
              { kind: "formula", name: "Kelvin", statement: "°C = K − 273." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "P₂ = 200 × 400/250 = 320 kPa.",
                working: "P_2 = 200 \\times \\frac{400}{250}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "°C = 400 − 273 = 127°C.",
                working: "\\text{°C} = 400 - 273 = 127",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "320 kPa; 127 °C",
            commonErrors: [
              "Using Celsius instead of kelvin in part (a).",
              "Adding 273 instead of subtracting in part (b).",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u9-states-gases-notes",
      title: "States of matter and gas pressure — revision notes",
      summary: "Particle model, changes of state, gas pressure, absolute zero.",
      sections: [
        {
          heading: "Key facts",
          body: "Solid: vibrate; liquid: slide; gas: fast random. Evap=surface any T; boil=throughout fixed T. Gas pressure from wall collisions. Absolute zero = −273°C/0K. K = °C+273.",
        },
        {
          heading: "Exam technique",
          body: "- Temperature constant during state change (energy breaks bonds).\n- Gas compressible: far apart particles.",
        },
      ],
    },
  ],
};

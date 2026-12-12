import type { Lesson } from "../../../types.ts";
import {
  diffusionFigure,
  gasLawGraph,
  gasPressureFigure,
  labeledFigure,
  processFigure,
  statesFigure,
  thermometerFigure,
} from "../figures.ts";

export const lessonp91: Lesson = {
  id: "ciep-u9-lesson-9-1",
  code: "9-1",
  title: "Solids, Liquids and Gases",
  goal: "I CAN describe the particle model of solids, liquids and gases and explain their properties.",
  standards: ["0655 9.1", "0655 9.2"],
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
      id: "ciep-u9-states",
      title: "States of matter",
      skill:
        "Describe particle arrangement, movement and energy in three states.",
      lesson: {
        sections: [
          {
            heading: "Particle model",
            figure: statesFigure({
              caption:
                "Solid particles vibrate in fixed positions, liquid particles slide past each other, gas particles move fast and randomly.",
            }),
            body: "| State | Arrangement | Movement | Energy |\n|---|---|---|---|\n| Solid | regular, close | vibrate fixed | lowest |\n| Liquid | close, disordered | slide past | medium |\n| Gas | far apart | fast random | highest |",
          },
          {
            heading: "Changes of state",
            figure: processFigure(
              [
                { title: "Solid", subtitle: "particles vibrate in place" },
                { title: "Melting", subtitle: "fixed temperature" },
                { title: "Liquid", subtitle: "particles slide past" },
                { title: "Boiling", subtitle: "fixed temperature" },
                { title: "Gas", subtitle: "fast random motion" },
              ],
              {
                caption:
                  "Melting and boiling happen at fixed temperatures; evaporation can occur at any temperature at the surface.",
              },
            ),
            body: "Melting/freezing at fixed T; boiling at fixed T; evaporation any T at surface; condensation reverse; sublimation solid→gas.",
          },
          {
            heading: "Evidence",
            figure: diffusionFigure({
              caption:
                "Diffusion and Brownian motion show that particles exist and move — gases fill their containers because particles spread out randomly.",
            }),
            body: "Diffusion, Brownian motion, gases filling containers, compressibility — all show particles exist and move.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does a gas fill its container?",
          figure: labeledFigure({
            width: 460,
            height: 220,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 40,
                w: 340,
                h: 140,
                rx: 8,
                fill: "#f0f9ff",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "circle",
                cx: 120,
                cy: 80,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 200,
                cy: 60,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 300,
                cy: 90,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 150,
                cy: 140,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 260,
                cy: 150,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 340,
                cy: 130,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
              {
                t: "circle",
                cx: 90,
                cy: 150,
                r: 9,
                fill: "#2563eb",
                opacity: 0.7,
              },
            ],
            labels: [
              {
                text: "container walls",
                at: [230, 30],
                target: [230, 40],
                anchor: "middle",
              },
              {
                text: "gas particles spread to fill all the space",
                at: [230, 200],
                target: [230, 182],
                anchor: "middle",
              },
            ],
            caption:
              "Gas particles move randomly with high energy and collide with the walls, spreading throughout the container.",
          }),
          solution:
            "Gas particles move randomly with high energy, colliding with walls and spreading throughout available space.",
        },
      },
      questions: [
        {
          id: "ciep-u9-states-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which state do particles have most energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liquid" },
              { id: "b", text: "Solid" },
              { id: "c", text: "All equal" },
              { id: "d", text: "Gas" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Gas",
            commonErrors: ["Solids have most order, not energy."],
          },
        },
        {
          id: "ciep-u9-states-q2",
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
          id: "ciep-u9-states-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gases are easily compressed but solids are not.",
          figure: statesFigure({
            caption:
              "Compare the spacing of particles in each state — which state has the most empty space?",
          }),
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
          id: "ciep-u9-states-q4",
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
          id: "ciep-u9-states-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which change of state is a solid changing directly to a gas called?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sublimation" },
              { id: "b", text: "Melting" },
              { id: "c", text: "Condensation" },
              { id: "d", text: "Evaporation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sublimation",
                statement: "Solid → gas directly.",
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
            finalAnswer: "**(a)** Sublimation",
            commonErrors: ["Evaporation is liquid → gas only."],
          },
        },
        {
          id: "ciep-u9-states-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert −10 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 263, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$K = \\text{°C} + 273$",
              },
            ],
            steps: [
              {
                reasoning: "−10 + 273.",
                working: "-10 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 263 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "263 K",
            commonErrors: ["Subtracting 273 instead of adding."],
          },
        },
        {
          id: "ciep-u9-states-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why a liquid takes the shape of its container but keeps its own volume.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Liquids",
                statement:
                  "Particles slide past → take shape; close-packed → fixed volume.",
              },
            ],
            steps: [
              {
                reasoning: "Liquid particles can slide past each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "But stay close together → volume fixed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Liquid particles slide past each other so the liquid takes the container's shape, but they remain close-packed so the volume stays fixed.",
            commonErrors: ["Saying liquid volume changes with container."],
          },
        },
        {
          id: "ciep-u9-states-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state has a fixed volume but no fixed shape?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vapour" },
              { id: "b", text: "Solid" },
              { id: "c", text: "Gas" },
              { id: "d", text: "Liquid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Liquid: fixed volume, no fixed shape.",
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
            finalAnswer: "**(d)** Liquid",
            commonErrors: ["Gas has neither fixed shape nor volume."],
          },
        },
        {
          id: "ciep-u9-states-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Water boils at 100 °C at sea level. Convert this temperature to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 373, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$K = \\text{°C} + 273$",
              },
            ],
            steps: [
              {
                reasoning: "100 + 273.",
                working: "100 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 373 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "373 K",
            commonErrors: ["Giving 100 K — °C must be converted."],
          },
        },
        {
          id: "ciep-u9-states-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a puddle feels cold as it evaporates.",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 110,
                w: 300,
                h: 60,
                rx: 6,
                fill: "#7dd3fc",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 140 100 q 8 -14 0 -24",
                stroke: "#2563eb",
                strokeWidth: 2.5,
                fill: "none",
              },
              {
                t: "path",
                d: "M 230 100 q 8 -14 0 -24",
                stroke: "#2563eb",
                strokeWidth: 2.5,
                fill: "none",
              },
              {
                t: "path",
                d: "M 320 100 q 8 -14 0 -24",
                stroke: "#2563eb",
                strokeWidth: 2.5,
                fill: "none",
              },
              {
                t: "circle",
                cx: 140,
                cy: 70,
                r: 8,
                fill: "#2563eb",
                opacity: 0.6,
              },
              {
                t: "circle",
                cx: 230,
                cy: 60,
                r: 8,
                fill: "#2563eb",
                opacity: 0.6,
              },
              {
                t: "circle",
                cx: 320,
                cy: 70,
                r: 8,
                fill: "#2563eb",
                opacity: 0.6,
              },
            ],
            labels: [
              {
                text: "liquid surface",
                at: [230, 185],
                target: [230, 172],
                anchor: "middle",
              },
              {
                text: "particles escaping",
                at: [230, 30],
                target: [230, 55],
                anchor: "middle",
              },
            ],
            caption:
              "Evaporation removes particles from the liquid surface — which particles leave first?",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaporative cooling",
                statement:
                  "Fastest particles escape → average KE of remainder falls.",
              },
            ],
            steps: [
              {
                reasoning: "Particles have a range of speeds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fastest particles escape by evaporation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Remaining particles have lower average KE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower KE = lower temperature → cooling.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The fastest-moving particles escape during evaporation, so the average kinetic energy — and hence temperature — of the remaining liquid decreases, producing cooling.",
            commonErrors: [
              "Saying evaporation 'absorbs heat from air' without particle explanation.",
            ],
          },
        },
        {
          id: "ciep-u9-states-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During boiling, the temperature of the liquid...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays constant" },
              { id: "b", text: "Rises steadily" },
              { id: "c", text: "Falls steadily" },
              { id: "d", text: "Becomes zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boiling",
                statement: "Fixed temperature during state change.",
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
            finalAnswer: "**(a)** Stays constant",
            commonErrors: ["Thinking temperature rises during boiling."],
          },
        },
        {
          id: "ciep-u9-states-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A block of ice has a volume of 250 cm³. Express this volume in m³. ($1\\ \\text{cm}^3 = 10^{-6}\\ \\text{m}^3$)",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 0.00025, unit: "m^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume conversion",
                statement:
                  "$250 \\times 10^{-6} = 2.5 \\times 10^{-4}\\ \\text{m}^3$",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by 10⁻⁶.",
                working: "250 \\times 10^{-6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2.5×10⁻⁴.", marks: 1, markCode: "M" },
              { reasoning: "Unit m³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2.5 \\times 10^{-4}$ m³",
            commonErrors: ["Multiplying by 10⁶ instead of 10⁻⁶."],
          },
        },
        {
          id: "ciep-u9-states-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is the reverse of evaporation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Condensation" },
              { id: "b", text: "Sublimation" },
              { id: "c", text: "Freezing" },
              { id: "d", text: "Melting" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Condensation",
                statement: "Gas → liquid, reverse of evaporation.",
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
            finalAnswer: "**(a)** Condensation",
            commonErrors: ["Freezing is liquid → solid."],
          },
        },
        {
          id: "ciep-u9-states-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas occupies a volume of 4.0 dm³. Convert this volume to cm³. ($1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3$)",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 4000, unit: "cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "1 dm³ = 1000 cm³.",
              },
            ],
            steps: [
              {
                reasoning: "4.0 × 1000.",
                working: "4.0 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4000 cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4000 cm³",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u9-states-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "In which state does diffusion occur fastest?",
          figure: diffusionFigure({
            caption:
              "Diffusion is fastest where particles have the most freedom of movement.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All equal" },
              { id: "b", text: "Liquid" },
              { id: "c", text: "Solid" },
              { id: "d", text: "Gas" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diffusion",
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
            finalAnswer: "**(d)** Gas",
            commonErrors: ["Solids diffuse extremely slowly."],
          },
        },
        {
          id: "ciep-u9-states-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain changes of state using the particle model.",
          parts: [
            {
              label: "a",
              prompt: "Describe melting at particle level.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe boiling at particle level.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why temperature stays constant during a change of state.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "State changes",
                statement:
                  "Energy breaks bonds; KE unchanged during transition.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Heat breaks bonds/attractions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Particles gain freedom to slide.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Particles gain enough KE to escape.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Bubbles form throughout liquid.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Energy used to break bonds.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not used to raise KE.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude constant T.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bonds break, particles slide (b) particles escape as bubbles (c) energy breaks bonds not raises KE → T constant",
            commonErrors: ["In (c) saying temperature rises during melting."],
          },
        },
      ],
    },
    {
      id: "ciep-u9-gas-pressure",
      title: "Gas pressure and kinetic theory",
      skill:
        "Explain gas pressure using particle collisions and absolute zero.",
      lesson: {
        sections: [
          {
            heading: "Gas pressure",
            figure: gasPressureFigure({
              caption:
                "Gas pressure is produced by particles colliding with the container walls — faster or more numerous particles mean more frequent, harder collisions.",
            }),
            body: "Pressure = force per unit area from particle collisions with container walls. More particles/faster particles → more collisions → higher pressure.",
          },
          {
            heading: "Absolute zero",
            figure: thermometerFigure({
              caption:
                "Absolute zero is $-273$ °C ($0$ K) — the lowest possible temperature, where particles have minimum kinetic energy.",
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
          figure: thermometerFigure({
            celsius: 27,
            caption:
              "27 °C on the Celsius scale is 300 K on the Kelvin scale: $K = \\text{°C} + 273$.",
          }),
          solution: "K = 27 + 273 = 300 K.",
        },
      },
      questions: [
        {
          id: "ciep-u9-gas-pressure-q1",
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
          id: "ciep-u9-gas-pressure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain what causes gas pressure.",
          figure: gasPressureFigure({
            caption:
              "Each collision of a particle with the wall exerts a force — many collisions produce a steady pressure.",
          }),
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
          id: "ciep-u9-gas-pressure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gas pressure increases when temperature rises at constant volume.",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "At constant volume, pressure rises in proportion to absolute temperature.",
          }),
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
          id: "ciep-u9-gas-pressure-q4",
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
          id: "ciep-u9-gas-pressure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If the volume of a fixed mass of gas is halved at constant temperature, the pressure...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Halves" },
              { id: "b", text: "Doubles" },
              { id: "c", text: "Quadruples" },
              { id: "d", text: "Stays the same" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Boyle's law",
                statement: "$P \\propto \\frac{1}{V}$ at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P \\propto \\frac{1}{V}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Doubles",
            commonErrors: ["Thinking pressure halves with volume."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 127 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 400, unit: "K" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$K = \\text{°C} + 273$",
              },
            ],
            steps: [
              {
                reasoning: "127 + 273.",
                working: "127 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "400 K",
            commonErrors: ["Using 273.15 vs 273 — both acceptable."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State how gas pressure is defined.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pressure",
                statement: "Force per unit area.",
              },
            ],
            steps: [
              {
                reasoning: "Force ÷ area.",
                working: "P = \\frac{F}{A}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Applied to wall collisions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas pressure is the force exerted by particle collisions per unit area of the container walls.",
            commonErrors: ["Not mentioning force per unit area."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which change increases the pressure of a gas in a sealed rigid container?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Letting it expand" },
              { id: "b", text: "Removing gas" },
              { id: "c", text: "Cooling the gas" },
              { id: "d", text: "Heating the gas" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "P–T relation",
                statement:
                  "Higher T → faster particles → higher P at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{heating}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Heating the gas",
            commonErrors: ["Cooling decreases pressure."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A gas at 120 kPa occupies 3.0 m³. It is compressed to 1.5 m³ at constant temperature. Find the new pressure.",
          figure: gasLawGraph({
            law: "boyle",
            caption:
              "Halving the volume at constant temperature doubles the pressure.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Boyle's law",
                statement: "$P_1V_1 = P_2V_2$",
              },
            ],
            steps: [
              {
                reasoning: "$P_2 = \\frac{P_1V_1}{V_2}$.",
                working: "P_2 = \\frac{120 \\times 3.0}{1.5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 240.", marks: 1, markCode: "M" },
              { reasoning: "240 kPa.", marks: 1, markCode: "A" },
              { reasoning: "Unit kPa.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "240 kPa",
            commonErrors: ["Using V₂ in numerator — gives 60 kPa."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain, using the particle model, why squeezing a bicycle pump makes the air inside hotter and higher in pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compression",
                statement: "Smaller volume → more frequent collisions.",
              },
            ],
            steps: [
              { reasoning: "Volume decreases.", marks: 1, markCode: "M" },
              {
                reasoning: "Particles collide with walls more often.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Pressure rises.", marks: 1, markCode: "M" },
              {
                reasoning: "Work done on gas raises temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Compressing the gas reduces its volume so particles hit the walls more frequently, raising pressure; work done on the gas also increases particle kinetic energy, raising its temperature.",
            commonErrors: ["Ignoring the temperature effect."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At absolute zero, the particles of an ideal gas have...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero kinetic energy" },
              { id: "b", text: "No mass" },
              { id: "c", text: "Maximum kinetic energy" },
              { id: "d", text: "Minimum possible kinetic energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Absolute zero",
                statement: "Minimum possible KE (0 K).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{minimum KE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Minimum possible kinetic energy",
            commonErrors: [
              "Saying exactly zero KE — it is the minimum possible.",
            ],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 0 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: -273, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Kelvin",
                statement: "$\\text{°C} = K - 273$",
              },
            ],
            steps: [
              {
                reasoning: "0 − 273.",
                working: "0 - 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= −273 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "−273 °C",
            commonErrors: ["Sign error giving +273."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "More gas is pumped into a sealed rigid container. What happens to the pressure?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It stays the same" },
              { id: "b", text: "It increases" },
              { id: "c", text: "It becomes zero" },
              { id: "d", text: "It decreases" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "More particles → more collisions → higher P.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{increases}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It increases",
            commonErrors: ["Volume is fixed so only particle number changes."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A gas at 100 kPa and 300 K is heated at constant volume to 400 K. Find the new pressure.",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "At constant volume, $P \\propto T$ — scale the pressure by the temperature ratio.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Pressure", answer: 133.3, tolerance: 0.1, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$ at constant V.",
              },
            ],
            steps: [
              {
                reasoning: "$P_2 = P_1 \\times \\frac{T_2}{T_1}$.",
                working: "P_2 = 100 \\times \\frac{400}{300}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 133.3.", marks: 1, markCode: "M" },
              { reasoning: "Unit kPa.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "133 kPa (133.3 kPa)",
            commonErrors: ["Using °C instead of kelvin — T must be in K."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "The plunger of a gas syringe is pushed in slowly. What happens to the gas pressure inside?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It increases" },
              { id: "b", text: "It decreases" },
              { id: "c", text: "It becomes zero" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Boyle's law",
                statement: "Smaller volume → higher pressure at constant T.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{increases}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** It increases",
            commonErrors: ["Thinking smaller volume means lower pressure."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain gas pressure using the kinetic particle model.",
          parts: [
            {
              label: "a",
              prompt: "Describe the motion of gas particles.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain how collisions produce pressure.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain the effect of temperature on pressure at constant volume.",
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
                  "Random fast particles → wall collisions → pressure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particles far apart, fast random motion.",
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
                reasoning: "Each collision exerts a force on wall.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Many collisions → continuous force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Pressure = force/area.",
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
                reasoning: "More forceful and frequent collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pressure rises.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fast random, collide walls (b) force/area=P (c) faster→higher P",
            commonErrors: ["In (b) not linking collisions to force."],
          },
        },
        {
          id: "ciep-u9-gas-pressure-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the pressure of a fixed mass of gas against absolute temperature at constant volume. (a) State the relationship shown. (b) The pressure is 150 kPa at 300 K — use the graph to find the pressure at 500 K.",
          figure: gasLawGraph({
            law: "pressure",
            caption:
              "Pressure against absolute temperature for a fixed mass of gas at constant volume — pressure rises in proportion to temperature.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Pressure at 500 K", answer: 250, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Pressure law",
                statement:
                  "At constant volume $P \\propto T$ with $T$ in kelvin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The graph is a straight line through the origin, so pressure is proportional to absolute temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use the ratio: $\\frac{P_2}{P_1} = \\frac{T_2}{T_1}$ with $P_1 = 150$ kPa at $T_1 = 300$ K.",
                working: "\\frac{P_2}{150} = \\frac{500}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for the new pressure.",
                working: "P_2 = 150 \\times \\frac{500}{300} = 250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the pressure in kilopascals.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $P \\propto T$ (b) 250 kPa",
            commonErrors: [
              "Using Celsius temperatures instead of kelvin.",
              "Reversing the temperature ratio.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u9-states-gases-notes",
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

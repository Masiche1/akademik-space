import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  diffusionFigure,
  graphFigure,
  labeledFigure,
  processFigure,
  statesFigure,
} from "../figures.ts";

export const lessonp93: Lesson = {
  id: "ciep-u9-lesson-9-3",
  code: "9-3",
  title: "Solids, Liquids and Gases Comparison",
  goal: "I CAN compare the properties of solids, liquids and gases.",
  standards: ["0655 9.3"],
  vocabulary: [
    {
      term: "Fixed shape",
      definition: "Solid — particles vibrate in fixed positions.",
    },
    {
      term: "Fixed volume",
      definition: "Solid and liquid — nearly incompressible.",
    },
    { term: "Flow", definition: "Liquids and gases — take container shape." },
    {
      term: "Compressibility",
      definition: "Gases compress easily; solids/liquids barely.",
    },
    {
      term: "Diffusion",
      definition: "Particles spreading — fastest in gases.",
    },
    { term: "Meniscus", definition: "Curved liquid surface in container." },
    {
      term: "Surface tension",
      definition: "Liquid surface behaves like stretched film.",
    },
    {
      term: "Brownian motion",
      definition: "Random particle motion observable in liquids/gases.",
    },
  ],
  concepts: [
    {
      id: "ciep-u9-states-comparison",
      title: "States of matter comparison",
      skill: "Compare solids, liquids and gases using particle theory.",
      lesson: {
        sections: [
          {
            heading: "Particle arrangement",
            figure: statesFigure({
              caption:
                "Solid particles vibrate in fixed positions, liquid particles slide past each other, gas particles move fast and randomly far apart.",
            }),
            body: "- **Solid**: tightly packed, fixed positions, vibrate only\n- **Liquid**: close but can slide past each other\n- **Gas**: far apart, random fast motion",
          },
          {
            heading: "Properties comparison",
            figure: acctTable(
              ["Property", "Solid", "Liquid", "Gas"],
              [
                ["Shape", "Fixed", "Container", "Container"],
                ["Volume", "Fixed", "Fixed", "Fills container"],
                ["Compressible", "No", "Barely", "Yes"],
                ["Diffusion", "Very slow", "Slow", "Fast"],
              ],
              {
                caption:
                  "Solids keep their shape and resist compression; gases fill their container and compress easily.",
              },
            ),
            body: "| Property | Solid | Liquid | Gas |\n|---|---|---|---|\n| Shape | Fixed | Container | Container |\n| Volume | Fixed | Fixed | Fills container |\n| Compressible | No | Barely | Yes |\n| Diffusion | Very slow | Slow | Fast |",
          },
          {
            heading: "Transitions",
            figure: processFigure(
              [
                { title: "Solid", subtitle: "ordered particles" },
                { title: "Melting", subtitle: "absorbs latent heat" },
                { title: "Liquid", subtitle: "disordered" },
                {
                  title: "Boiling / evaporation",
                  subtitle: "absorbs latent heat",
                },
                { title: "Gas", subtitle: "far apart, fast" },
              ],
              {
                caption:
                  "State changes absorb latent heat at constant temperature; cooling reverses the process.",
              },
            ),
            body: "Solid→liquid: melting (absorb heat). Liquid→gas: boiling/evaporation. Reverse on cooling.\n\nLatent heat needed for transitions without temp change.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why do gases diffuse faster than liquids?",
          figure: diffusionFigure({
            caption:
              "Gas particles move faster and have far more space between them, so they mix much more quickly.",
          }),
          solution:
            "Gas particles move faster and have more space — collisions spread them quickly.",
        },
      },
      questions: [
        {
          id: "ciep-u9-states-comparison-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state has fixed shape and volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liquid" },
              { id: "b", text: "All" },
              { id: "c", text: "Solid" },
              { id: "d", text: "Gas" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Solid fixed both.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{solid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Solid",
            commonErrors: ["Liquid fixed volume only."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which state is most compressible?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Gas most compressible.",
              },
            ],
            steps: [
              { reasoning: "Gas.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gas — particles far apart with empty space between them.",
            commonErrors: ["Liquid compresses slightly."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion is fastest in gases.",
          figure: diffusionFigure({
            caption:
              "Which state lets particles move fastest and furthest between collisions?",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement: "Fast random motion+space.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles move fast.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Large spaces between particles.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Quick spreading.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gas particles have high kinetic energy and large spaces between them — they mix rapidly through random motion.",
            commonErrors: ["Not mentioning particle speed."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare solids, liquids and gases.",
          parts: [
            { label: "a", prompt: "Particle arrangement.", marks: 3 },
            { label: "b", prompt: "Physical properties.", marks: 3 },
            { label: "c", prompt: "State transitions.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "States",
                statement: "Arrangement/properties/transitions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Solid fixed, liquid slide, gas random.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Spacing differences.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Shape/volume/compressibility.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Compare all three.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Melting/boiling.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Latent heat.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) arrangement (b) shape/volume/compress (c) melting/boiling+latent heat",
            commonErrors: ["In (b) only comparing two states."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state of matter has a fixed volume but no fixed shape?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas" },
              { id: "b", text: "Plasma" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "Solid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Liquid: fixed volume, container shape.",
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
            finalAnswer: "**(c)** Liquid",
            commonErrors: ["Gas has no fixed volume either."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A metal block has mass 240 g and volume 30 cm³. Calculate its density in g/cm³.",
          response: {
            type: "numeric",
            parts: [{ label: "Density", answer: 8, unit: "g/cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = \\frac{m}{V}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\rho = \\frac{240}{30}$.",
                working: "\\rho = \\frac{240}{30}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 8 g/cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "8 g/cm³",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are solids almost impossible to compress?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solids",
                statement: "Particles close-packed, fixed positions.",
              },
            ],
            steps: [
              {
                reasoning: "Solid particles already tightly packed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No empty space to compress into.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Solid particles are already close-packed in fixed positions with no significant empty space, so they cannot be pushed closer together.",
            commonErrors: ["Saying 'particles are hard' — it's about spacing."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which states of matter can flow?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Liquid only" },
              { id: "b", text: "Solid only" },
              { id: "c", text: "Liquid and gas" },
              { id: "d", text: "Solid and liquid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flow",
                statement: "Liquids and gases flow.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{liquid + gas}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Liquid and gas",
            commonErrors: ["Solids do not flow."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Ice melts at 0 °C and water boils at 100 °C. Express 100 °C in kelvin.",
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
            commonErrors: ["Leaving answer in °C."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the rate of diffusion in solids, liquids and gases, explaining the differences.",
          figure: diffusionFigure({
            caption:
              "Diffusion rate depends on particle speed and the space available for movement.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement:
                  "Gas > liquid > solid due to particle speed and spacing.",
              },
            ],
            steps: [
              {
                reasoning: "Gases: fast random motion, large spaces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Liquids: slower sliding motion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solids: particles vibrate in place.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Order: gas > liquid > solid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diffusion is fastest in gases (fast random motion, large spaces), slower in liquids (particles slide past), and extremely slow in solids (particles only vibrate about fixed positions): gas > liquid > solid.",
            commonErrors: [
              "Not explaining why — must link to particle behaviour.",
            ],
          },
        },
        {
          id: "ciep-u9-states-comparison-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A meniscus is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A measuring cylinder's scale" },
              { id: "b", text: "A solid's edge" },
              {
                id: "c",
                text: "The curved surface of a liquid in a container",
              },
              { id: "d", text: "A gas bubble" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meniscus",
                statement: "Curved liquid surface.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{curved surface}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The curved surface of a liquid in a container",
            commonErrors: ["Confusing with liquid level generally."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A liquid has a volume of 750 cm³. Convert this to m³. ($1\\ \\text{cm}^3 = 10^{-6}\\ \\text{m}^3$)",
          response: {
            type: "numeric",
            parts: [{ label: "Volume", answer: 0.00075, unit: "m^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "cm³ → m³: ×10⁻⁶.",
              },
            ],
            steps: [
              {
                reasoning: "750 × 10⁻⁶.",
                working: "750 \\times 10^{-6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 7.5×10⁻⁴ m³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$7.5 \\times 10^{-4}$ m³",
            commonErrors: ["Using 10³ instead of 10⁻⁶."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During melting, the temperature of the substance...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Falls" },
              { id: "b", text: "Rises continuously" },
              { id: "c", text: "Stays constant" },
              { id: "d", text: "Becomes zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Melting",
                statement: "Fixed temperature during phase change.",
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
            finalAnswer: "**(c)** Stays constant",
            commonErrors: ["Thinking temperature rises while melting."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A liquid has mass 500 g and volume 250 cm³. Calculate its density.",
          response: {
            type: "numeric",
            parts: [{ label: "Density", answer: 2, unit: "g/cm^3" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "$\\rho = \\frac{m}{V}$",
              },
            ],
            steps: [
              {
                reasoning: "$\\rho = \\frac{500}{250}$.",
                working: "\\rho = \\frac{500}{250}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 g/cm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 g/cm³",
            commonErrors: ["Inverting mass and volume."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Surface tension causes a liquid surface to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Disappear" },
              { id: "b", text: "Become rigid" },
              {
                id: "c",
                text: "Behave like a stretched film, minimising area",
              },
              { id: "d", text: "Expand to fill all space" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Surface tension",
                statement: "Surface acts like stretched film.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{stretched film}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Behave like a stretched film, minimising area",
            commonErrors: ["Confusing with pressure inside liquid."],
          },
        },
        {
          id: "ciep-u9-states-comparison-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare solids, liquids and gases using particle theory.",
          parts: [
            {
              label: "a",
              prompt: "Compare particle arrangement in the three states.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Compare shape, volume and compressibility.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the role of latent heat in state changes.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "States comparison",
                statement: "Arrangement, properties, latent heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Solid: regular fixed; liquid: disordered sliding; gas: far apart random.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Spacing: close → close → far.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Shape: fixed/container/container.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Volume & compressibility compared.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Latent heat absorbed/released.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Breaks/forms bonds at constant T.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) regular→disordered→random (b) solid fixed both; liquid fixed V; gas fills (c) latent heat breaks bonds at constant T",
            commonErrors: [
              "In (c) saying temperature changes during transition.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u9-brownian",
      title: "Brownian motion and diffusion",
      skill: "Explain Brownian motion and diffusion in different states.",
      lesson: {
        sections: [
          {
            heading: "Brownian motion",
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
                  cx: 230,
                  cy: 110,
                  r: 16,
                  fill: "#fbbf24",
                  stroke: "#334155",
                  strokeWidth: 2,
                },
                {
                  t: "path",
                  d: "M 190 80 q 20 -15 40 -5 q 20 10 35 -10 q 15 -18 40 -8",
                  stroke: "#dc2626",
                  strokeWidth: 2,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 195 140 q 25 12 45 2 q 20 -10 40 8 q 18 16 35 6",
                  stroke: "#dc2626",
                  strokeWidth: 2,
                  fill: "none",
                },
                { t: "circle", cx: 120, cy: 80, r: 5, fill: "#2563eb" },
                { t: "circle", cx: 160, cy: 140, r: 5, fill: "#2563eb" },
                { t: "circle", cx: 300, cy: 70, r: 5, fill: "#2563eb" },
                { t: "circle", cx: 340, cy: 150, r: 5, fill: "#2563eb" },
              ],
              labels: [
                {
                  text: "pollen grain",
                  at: [230, 190],
                  target: [230, 128],
                  anchor: "middle",
                },
                { text: "jagged path", at: [380, 90], target: [330, 95] },
                {
                  text: "invisible moving particles",
                  at: [140, 60],
                  target: [140, 76],
                },
              ],
              caption:
                "Pollen grains jitter randomly in water — evidence for invisible moving particles.",
            }),
            body: "Random zigzag movement of particles suspended in fluid — caused by collisions with invisible fast-moving particles.\n\nEvidence for particle theory: pollen grains in water jitter randomly.",
          },
          {
            heading: "Diffusion",
            figure: diffusionFigure({
              caption:
                "Diffusion is the net movement of particles from high to low concentration — fastest in gases.",
            }),
            body: "Net movement of particles from high to low concentration.\n\n- Gases: fast (perfume spreads quickly)\n- Liquids: slower\n- Solids: very slow (years)",
          },
          {
            heading: "Factors",
            figure: graphFigure({
              x: [0, 100],
              y: [0, 100],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [20, 20],
                    [50, 50],
                    [80, 80],
                  ],
                  color: "#2563eb",
                },
              ],
              points: [{ at: [80, 80], label: "faster at higher T" }],
              caption:
                "Diffusion is faster at higher temperature, in gases rather than liquids, and for lighter particles.",
            }),
            body: "Diffusion faster with: higher temperature (faster particles), gases vs liquids, lighter particles.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does perfume smell spread faster in summer?",
          figure: diffusionFigure({
            caption:
              "Warmer air gives perfume particles more kinetic energy, so they diffuse through the room more quickly.",
          }),
          solution: "Higher temperature → faster particles → faster diffusion.",
        },
      },
      questions: [
        {
          id: "ciep-u9-brownian-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Brownian motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Random particle motion from collisions" },
              { id: "b", text: "Magnetic movement" },
              { id: "c", text: "Gravitational pull" },
              { id: "d", text: "Ordered movement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Brownian",
                statement: "Random collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{random}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Random particle motion from collisions",
            commonErrors: ["Not random — it's random."],
          },
        },
        {
          id: "ciep-u9-brownian-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does Brownian motion provide evidence for?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian",
                statement: "Evidence for particle theory.",
              },
            ],
            steps: [
              {
                reasoning: "Invisible particles exist.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "It provides evidence that matter is made of tiny particles in constant random motion.",
            commonErrors: ["Not linking to theory."],
          },
        },
        {
          id: "ciep-u9-brownian-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion is faster at higher temperatures.",
          figure: graphFigure({
            x: [0, 100],
            y: [0, 100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 20],
                  [50, 50],
                  [80, 80],
                ],
                color: "#2563eb",
              },
            ],
            points: [{ at: [80, 80], label: "higher T → faster spreading" }],
            caption:
              "Diffusion rate rises with temperature because particles move faster.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement: "Higher T→faster particles.",
              },
            ],
            steps: [
              {
                reasoning: "Heat→more kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Faster random motion.", marks: 1, markCode: "M" },
              { reasoning: "Quick mixing.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Higher temperature gives particles more kinetic energy — they move faster and spread more quickly through diffusion.",
            commonErrors: ["Not linking T to speed."],
          },
        },
        {
          id: "ciep-u9-brownian-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain Brownian motion and diffusion.",
          parts: [
            { label: "a", prompt: "Define Brownian motion.", marks: 3 },
            { label: "b", prompt: "Define diffusion.", marks: 3 },
            { label: "c", prompt: "Compare in states.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian/Diffusion",
                statement: "Random motion; spreading; gas>liquid>solid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Random zigzag.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "From collisions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "High→low conc.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Net movement.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Gas fastest.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Solid slowest.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) random collisions (b) high→low (c) gas>liquid>solid",
            commonErrors: ["Swapping definitions."],
          },
        },
        {
          id: "ciep-u9-brownian-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Pollen grains jitter randomly in water. This observation is evidence for...",
          figure: labeledFigure({
            width: 460,
            height: 200,
            shapes: [
              {
                t: "rect",
                x: 60,
                y: 40,
                w: 340,
                h: 120,
                rx: 8,
                fill: "#f0f9ff",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              {
                t: "circle",
                cx: 230,
                cy: 100,
                r: 16,
                fill: "#fbbf24",
                stroke: "#334155",
                strokeWidth: 2,
              },
              {
                t: "path",
                d: "M 195 75 q 20 -15 40 -5 q 20 10 35 -10 q 15 -18 40 -8",
                stroke: "#dc2626",
                strokeWidth: 2,
                fill: "none",
              },
              {
                t: "path",
                d: "M 200 125 q 25 12 45 2 q 20 -10 40 8 q 18 16 35 6",
                stroke: "#dc2626",
                strokeWidth: 2,
                fill: "none",
              },
              { t: "circle", cx: 130, cy: 75, r: 5, fill: "#2563eb" },
              { t: "circle", cx: 320, cy: 140, r: 5, fill: "#2563eb" },
            ],
            labels: [
              {
                text: "pollen grain",
                at: [230, 180],
                target: [230, 118],
                anchor: "middle",
              },
              { text: "random zigzag path", at: [390, 85], target: [330, 85] },
            ],
            caption:
              "The grain's jittery path is caused by collisions with invisible, fast-moving water particles.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water currents" },
              { id: "b", text: "Gravity" },
              { id: "c", text: "The existence of invisible moving particles" },
              { id: "d", text: "Magnetism" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement: "Evidence for particle theory.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{particles}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The existence of invisible moving particles",
            commonErrors: ["Not linking to particle theory."],
          },
        },
        {
          id: "ciep-u9-brownian-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 40 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 313, unit: "K" }],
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
                reasoning: "40 + 273.",
                working: "40 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 313 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "313 K",
            commonErrors: ["Using 273.15 — 313 acceptable."],
          },
        },
        {
          id: "ciep-u9-brownian-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define diffusion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "Net movement high → low concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Particles spread from high to low concentration.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Due to random motion.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Diffusion is the net movement of particles from a region of high concentration to a region of low concentration due to their random motion.",
            commonErrors: ["Omitting 'net movement' or direction."],
          },
        },
        {
          id: "ciep-u9-brownian-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Diffusion occurs fastest in...",
          figure: diffusionFigure({
            caption:
              "Diffusion is fastest where particles are farthest apart and moving fastest.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gases" },
              { id: "b", text: "Solids" },
              { id: "c", text: "All states equally" },
              { id: "d", text: "Liquids" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Gases",
            commonErrors: ["Solids diffuse extremely slowly."],
          },
        },
        {
          id: "ciep-u9-brownian-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 300 K to degrees Celsius.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 27, unit: "°C" }],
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
                reasoning: "300 − 273.",
                working: "300 - 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 27 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "27 °C",
            commonErrors: ["Sign error."],
          },
        },
        {
          id: "ciep-u9-brownian-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two factors that make diffusion faster.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion factors",
                statement: "Higher T, gas vs liquid, lighter particles.",
              },
            ],
            steps: [
              {
                reasoning: "Higher temperature → faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gases diffuse faster than liquids.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lighter/smaller particles diffuse faster.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two valid factors explained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diffusion is faster at higher temperatures (particles have more kinetic energy and move faster), in gases rather than liquids/solids (more space and faster motion), and for lighter particles.",
            commonErrors: ["Listing factors without explanation."],
          },
        },
        {
          id: "ciep-u9-brownian-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Brownian motion can be observed in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nowhere" },
              { id: "b", text: "Liquids and gases" },
              { id: "c", text: "Vacuum" },
              { id: "d", text: "Solids only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Brownian motion",
                statement: "Observable in fluids.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fluids}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Liquids and gases",
            commonErrors: ["It needs a fluid medium."],
          },
        },
        {
          id: "ciep-u9-brownian-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 10 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "Temperature", answer: 283, unit: "K" }],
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
                reasoning: "10 + 273.",
                working: "10 + 273",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 283 K.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "283 K",
            commonErrors: ["Using 273.15 — 283.15 acceptable."],
          },
        },
        {
          id: "ciep-u9-brownian-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "The smell of perfume spreads through a room because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air currents carry it" },
              { id: "b", text: "Gravity pulls it down" },
              { id: "c", text: "Light carries the smell" },
              { id: "d", text: "Perfume particles diffuse through the air" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement: "Gas particles spread high → low concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{diffusion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Perfume particles diffuse through the air",
            commonErrors: ["Not naming diffusion."],
          },
        },
        {
          id: "ciep-u9-brownian-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Convert 100 °C to kelvin.",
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
            commonErrors: ["Leaving in °C."],
          },
        },
        {
          id: "ciep-u9-brownian-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Diffusion in solids is extremely slow because solid particles...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Are far apart" },
              { id: "b", text: "Only vibrate about fixed positions" },
              { id: "c", text: "Have no energy" },
              { id: "d", text: "Move very fast" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solids",
                statement: "Particles vibrate in place — cannot spread.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{vibrate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Only vibrate about fixed positions",
            commonErrors: [
              "Solids' particles do have energy — they just can't move freely.",
            ],
          },
        },
        {
          id: "ciep-u9-brownian-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain Brownian motion and diffusion.",
          parts: [
            {
              label: "a",
              prompt:
                "Define Brownian motion and state what it provides evidence for.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Define diffusion and state its direction.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Compare diffusion rates in the three states of matter.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian/diffusion",
                statement: "Random collisions; high→low; gas>liquid>solid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Random zigzag motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Caused by collisions with moving particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evidence for particle theory.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Net movement high→low concentration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Due to random particle motion.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Gas fastest.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Liquid slower; solid very slow.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) random collisions → evidence for particles (b) high→low concentration (c) gas>liquid>solid",
            commonErrors: ["In (a) not linking to particle collisions."],
          },
        },
        {
          id: "ciep-u9-brownian-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows how the diffusion coefficient of a gas changes with temperature. (a) Describe the relationship shown. (b) Read the diffusion coefficient at 60 °C and at 20 °C, then calculate the factor by which it increases.",
          figure: graphFigure({
            x: [0, 100],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [20, 2],
                  [50, 5],
                  [80, 8],
                ],
                color: "#2563eb",
              },
            ],
            points: [
              { at: [20, 2], label: "2 ×10⁻⁵ cm²/s at 20 °C" },
              { at: [80, 8], label: "8 ×10⁻⁵ cm²/s at 80 °C" },
            ],
            caption:
              "Diffusion coefficient (×10⁻⁵ cm²/s) against temperature (°C) for a gas.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Increase factor", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement:
                  "Higher temperature gives particles more kinetic energy, so they diffuse faster.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The points lie on a straight line through the origin, so the diffusion coefficient is proportional to temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read from the graph: coefficient is $2 \\times 10^{-5}$ cm²/s at 20 °C and $6 \\times 10^{-5}$ cm²/s at 60 °C.",
                working: "\\frac{6}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the factor of increase: $6 \\div 2 = 3$.",
                working: "\\frac{6 \\times 10^{-5}}{2 \\times 10^{-5}} = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the factor — the coefficient triples between 20 °C and 60 °C.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) coefficient proportional to temperature (b) factor = 3",
            commonErrors: [
              "Reading the graph at the wrong temperatures.",
              "Subtracting the values instead of dividing.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u9-states-notes",
      title: "States of matter and diffusion — revision notes",
      summary: "Particle arrangement, properties, Brownian motion, diffusion.",
      sections: [
        {
          heading: "Key facts",
          body: "Solid: fixed. Liquid: fixed volume. Gas: fills container. Brownian=random collisions. Diffusion: gas>liquid>solid.",
        },
        {
          heading: "Exam technique",
          body: "- Compare all three states.\n- Diffusion needs no energy input.\n- Temperature increases diffusion.",
        },
      ],
    },
  ],
};

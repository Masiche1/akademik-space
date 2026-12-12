import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  coolingCurveFigure,
  diffusionFigure,
  graphFigure,
  labeledFigure,
  statesFigure,
} from "../figures.ts";

export const lessonp93: Lesson = {
  id: "olphys-u9-lesson-9-3",
  code: "9-3",
  title: "Solids, Liquids and Gases Comparison",
  goal: "I CAN compare the properties of solids, liquids and gases.",
  standards: ["5054 9.3"],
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
      id: "olphys-u9-states-comparison",
      title: "States of matter comparison",
      skill: "Compare solids, liquids and gases using particle theory.",
      lesson: {
        sections: [
          {
            heading: "Particle arrangement",
            figure: statesFigure({
              caption:
                "Particle arrangement in the three states: fixed in solids, close but sliding in liquids, far apart and random in gases.",
            }),
            body: "- **Solid**: tightly packed, fixed positions, vibrate only\n- **Liquid**: close but can slide past each other\n- **Gas**: far apart, random fast motion",
          },
          {
            heading: "Properties comparison",
            figure: acctTable(
              ["Property", "Solid", "Liquid", "Gas"],
              [
                ["Shape", "Fixed", "Takes container", "Takes container"],
                ["Volume", "Fixed", "Fixed", "Fills container"],
                ["Compressible", "No", "Barely", "Yes"],
                ["Diffusion", "Very slow", "Slow", "Fast"],
              ],
              {
                title: "States of matter comparison",
                caption:
                  "Shape, volume, compressibility and diffusion rates differ across the three states.",
              },
            ),
            body: "| Property | Solid | Liquid | Gas |\n|---|---|---|---|\n| Shape | Fixed | Container | Container |\n| Volume | Fixed | Fixed | Fills container |\n| Compressible | No | Barely | Yes |\n| Diffusion | Very slow | Slow | Fast |",
          },
          {
            heading: "Transitions",
            figure: coolingCurveFigure({
              caption:
                "Cooling and heating curves: latent heat is absorbed or released during state changes at constant temperature.",
            }),
            body: "Solid→liquid: melting (absorb heat). Liquid→gas: boiling/evaporation. Reverse on cooling.\n\nLatent heat needed for transitions without temp change.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why do gases diffuse faster than liquids?",
          figure: diffusionFigure({
            caption:
              "Diffusion is fastest in gases: rapid random motion through large empty spaces spreads particles quickly.",
          }),
          solution:
            "Gas particles move faster and have more space — collisions spread them quickly.",
        },
      },
      questions: [
        {
          id: "olphys-u9-states-comparison-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state has fixed shape and volume?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas" },
              { id: "b", text: "All" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "Solid" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Solid",
            commonErrors: ["Liquid fixed volume only."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q2",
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
          id: "olphys-u9-states-comparison-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion is fastest in gases.",
          figure: acctTable(
            ["State", "Diffusion rate"],
            [
              ["Solid", "Very slow — years for visible spreading"],
              ["Liquid", "Slow — e.g. ink in water"],
              ["Gas", "Fast — e.g. perfume in a room"],
            ],
            {
              title: "Relative diffusion rates",
              caption:
                "Diffusion is slowest in solids, moderate in liquids, and fastest in gases.",
            },
          ),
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
          id: "olphys-u9-states-comparison-q4",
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
          id: "olphys-u9-states-comparison-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state of matter has a fixed volume but no fixed shape?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid" },
              { id: "b", text: "Gas" },
              { id: "c", text: "None of them" },
              { id: "d", text: "Liquid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement: "Liquid: fixed volume, takes container shape.",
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
            commonErrors: ["Gases have no fixed volume."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Diffusion of particles is fastest in...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "gases" },
              { id: "b", text: "liquids" },
              { id: "c", text: "solids" },
              { id: "d", text: "all states equally" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diffusion",
                statement: "Gas > liquid > solid diffusion rate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gas} > \\text{liquid} > \\text{solid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** gases",
            commonErrors: ["Solids diffuse extremely slowly."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Surface tension is a property of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "gases" },
              { id: "b", text: "liquid surfaces" },
              { id: "c", text: "plasma" },
              { id: "d", text: "solids" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface tension",
                statement: "Liquid surface behaves like a stretched film.",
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
            finalAnswer: "**(b)** liquid surfaces",
            commonErrors: ["Gases have no surface to tension."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A meniscus is observed when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a liquid is placed in a container" },
              { id: "b", text: "a gas is compressed" },
              { id: "c", text: "a solid melts" },
              { id: "d", text: "two solids touch" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Meniscus",
                statement: "Curved liquid surface in a container.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{meniscus}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** a liquid is placed in a container",
            commonErrors: ["Meniscus is a liquid surface feature."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Liquids are difficult to compress because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "gravity holds them together" },
              { id: "b", text: "their particles are far apart" },
              {
                id: "c",
                text: "their particles are already close together with little free space",
              },
              { id: "d", text: "they have no particles" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compressibility",
                statement:
                  "Liquid particles close-packed → little room to compress.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{close together}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** their particles are already close together with little free space",
            commonErrors: [
              "Gases compress easily because particles are far apart.",
            ],
          },
        },
        {
          id: "olphys-u9-states-comparison-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cube has side length 3.0 cm. Calculate its volume in cm³.",
          figure: labeledFigure({
            shapes: [
              {
                t: "rect",
                x: 40,
                y: 60,
                w: 60,
                h: 60,
                fill: "url(#g-blue)",
              },
              {
                t: "path",
                d: "M 100,60 L 140,25 L 200,25 L 200,85 L 160,120 L 100,120 Z",
                fill: "none",
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 100,
                y1: 60,
                x2: 140,
                y2: 25,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 200,
                y1: 25,
                x2: 200,
                y2: 85,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 200,
                y1: 85,
                x2: 160,
                y2: 120,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 160,
                y1: 120,
                x2: 100,
                y2: 120,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 160,
                y1: 120,
                x2: 160,
                y2: 60,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 140,
                y1: 25,
                x2: 140,
                y2: 85,
                stroke: "#9ca3af",
              },
              {
                t: "line",
                x1: 140,
                y1: 85,
                x2: 160,
                y2: 60,
                stroke: "#9ca3af",
              },
            ],
            labels: [
              {
                text: "3.0 cm",
                at: [70, 45],
                target: [100, 60],
              },
              {
                text: "3.0 cm",
                at: [215, 60],
                target: [200, 60],
              },
              {
                text: "3.0 cm",
                at: [130, 140],
                target: [130, 120],
              },
            ],
            caption: "Cube side $l = 3.0$ cm; find $V = l^3$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "volume", answer: 27, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Volume", statement: "V = l x w x h." },
            ],
            steps: [
              {
                reasoning: "V = l³.",
                working: "V = 3.0^3",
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
            finalAnswer: "27 cm³",
            commonErrors: ["Squaring instead of cubing."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object has mass 240 g and volume 80 cm³. Calculate its density in g/cm³.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["mass m", "240 g"],
              ["volume V", "80 cm³"],
            ],
            {
              title: "Density data",
              caption: "$\\rho = \\frac{m}{V}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "density", answer: 3.0, unit: "g/cm³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Density", statement: "ρ = m/V." },
            ],
            steps: [
              {
                reasoning: "Apply ρ = m/V.",
                working: "\\rho = \\frac{240}{80}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 3.0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3.0 g/cm³",
            commonErrors: ["Inverting mass and volume."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A metal block has mass 540 g and volume 200 cm³. Calculate its density in kg/m³.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["mass m", "540 g"],
              ["volume V", "200 cm³"],
            ],
            {
              title: "Density data",
              caption:
                "$\\rho = \\frac{m}{V}$ in g/cm³, then convert: $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "density", answer: 2700, unit: "kg/m³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density",
                statement: "ρ = m/V; 1 g/cm³ = 1000 kg/m³.",
              },
            ],
            steps: [
              {
                reasoning: "ρ = m/V in g/cm³.",
                working: "\\rho = \\frac{540}{200} = 2.7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert: ×1000 for kg/m³.",
                working: "2.7 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 2700",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2700 kg/m³",
            commonErrors: ["Stopping at 2.7 without unit conversion."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 45 cm to metres.",
          figure: graphFigure({
            x: [0, 100],
            y: [0, 1.5],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [100, 1],
                ],
                color: "#2563eb",
                label: "m = cm/100",
              },
            ],
            points: [{ at: [45, 0.45], label: "45 cm = 0.45 m" }],
            caption:
              "centi- means $\\times 0.01$: $45\\text{ cm} = 0.45\\text{ m}$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "length", answer: 0.45, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Prefixes",
                statement: "centi- = ×0.01.",
              },
            ],
            steps: [
              {
                reasoning: "centi = ÷100.",
                working: "45 \\div 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 0.45",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.45 m",
            commonErrors: ["Multiplying by 100 instead of dividing."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Compare the compressibility of solids, liquids and gases.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Compressibility",
                statement: "Gas >> liquid > solid compressibility.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solids: virtually incompressible — particles fixed and close.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Liquids: barely compressible — particles close but can slide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gases: easily compressed — large empty spaces between particles; link to particle spacing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gases compress easily due to large spaces between particles; liquids barely compress; solids are virtually incompressible.",
            commonErrors: ["Not explaining with particle spacing."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a liquid has a definite volume but no definite shape.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Particle model",
                statement:
                  "Close particles → fixed V; sliding → no fixed shape.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Liquid particles are close together, so volume is nearly fixed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Particles can slide past each other, taking the container's shape.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No regular arrangement means no fixed shape.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude: definite volume, no definite shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Liquid particles are close together giving a definite volume, but they can slide past each other so the liquid takes the shape of its container.",
            commonErrors: ["Saying liquids have no volume."],
          },
        },
        {
          id: "olphys-u9-states-comparison-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare solids, liquids and gases.",
          figure: acctTable(
            ["Property", "Solid", "Liquid", "Gas"],
            [
              ["Shape", "Fixed", "Container", "Container"],
              ["Volume", "Fixed", "Fixed", "Fills container"],
              ["Compressible", "No", "Barely", "Yes"],
              ["Diffusion", "Very slow", "Slow", "Fast"],
            ],
            {
              title: "Use the particle model",
              caption:
                "Arrange particles in each state, then compare compressibility and diffusion.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Compare particle arrangement and shape/volume.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Compare compressibility and diffusion.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe state transitions and latent heat.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "States comparison",
                statement:
                  "Arrangement, properties, transitions differ across states.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Arrangement: solid regular fixed, liquid disordered close, gas far apart random.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Shape/volume: solid fixed both, liquid fixed V only, gas neither.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Compressibility: solid no, liquid barely, gas yes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Diffusion: solid very slow, liquid slow, gas fast.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Transitions need latent heat at constant temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reverse transitions occur on cooling.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) regular/fixed → disordered/close → far apart/random (b) solid fixed both, liquid V only, gas neither; gas most compressible and fastest diffusion (c) latent heat at constant T",
            commonErrors: ["Comparing only two states."],
          },
        },
      ],
    },
    {
      id: "olphys-u9-brownian",
      title: "Brownian motion and diffusion",
      skill: "Explain Brownian motion and diffusion in different states.",
      lesson: {
        sections: [
          {
            heading: "Brownian motion",
            figure: diffusionFigure({
              caption:
                "A visible pollen grain jitters randomly as it is bombarded unevenly by fast-moving, invisible water molecules.",
            }),
            body: "Random zigzag movement of particles suspended in fluid — caused by collisions with invisible fast-moving particles.\n\nEvidence for particle theory: pollen grains in water jitter randomly.",
          },
          {
            heading: "Diffusion",
            figure: graphFigure({
              x: [0, 3],
              y: [0, 3],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [0.4, 0.2],
                    [0.9, 0.5],
                    [1.5, 1.0],
                    [2.2, 1.8],
                    [3, 3],
                  ],
                  color: "#16a34a",
                  label: "spreading",
                },
              ],
              caption:
                "Net movement of particles from high to low concentration over time.",
            }),
            body: "Net movement of particles from high to low concentration.\n\n- Gases: fast (perfume spreads quickly)\n- Liquids: slower\n- Solids: very slow (years)",
          },
          {
            heading: "Factors",
            figure: acctTable(
              ["Factor", "Effect on diffusion"],
              [
                ["Higher temperature", "Faster particles → faster diffusion"],
                ["Gas vs liquid", "More space + faster motion → much faster"],
                ["Lighter particles", "Move faster → diffuse faster"],
              ],
              {
                title: "What speeds up diffusion?",
                caption:
                  "Higher temperature, lower density (gas) and lighter particles all increase diffusion rate.",
              },
            ),
            body: "Diffusion faster with: higher temperature (faster particles), gases vs liquids, lighter particles.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does perfume smell spread faster in summer?",
          figure: graphFigure({
            x: [0, 30],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [15, 5],
                  [30, 10],
                ],
                color: "#dc2626",
                label: "summer (hot)",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [15, 2],
                  [30, 4],
                ],
                color: "#2563eb",
                label: "winter (cold)",
              },
            ],
            caption:
              "Higher temperature → faster particles → faster diffusion.",
          }),
          solution: "Higher temperature → faster particles → faster diffusion.",
        },
      },
      questions: [
        {
          id: "olphys-u9-brownian-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Brownian motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Random particle motion from collisions" },
              { id: "b", text: "Ordered movement" },
              { id: "c", text: "Magnetic movement" },
              { id: "d", text: "Gravitational pull" },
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
          id: "olphys-u9-brownian-q2",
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
          id: "olphys-u9-brownian-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion is faster at higher temperatures.",
          figure: graphFigure({
            x: [0, 40],
            y: [0, 12],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [20, 2],
                  [40, 4],
                ],
                color: "#2563eb",
                label: "cold",
              },
              {
                kind: "points",
                points: [
                  [0, 0],
                  [20, 5],
                  [40, 10],
                ],
                color: "#dc2626",
                label: "hot",
              },
            ],
            caption:
              "Higher temperature gives particles more kinetic energy — faster random motion and quicker spreading.",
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
          id: "olphys-u9-brownian-q4",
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
          id: "olphys-u9-brownian-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Brownian motion is best observed using...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a solid on a table" },
              { id: "b", text: "a gas in a sealed flask" },
              { id: "c", text: "a metal block in vacuum" },
              { id: "d", text: "pollen grains suspended in water" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Brownian motion",
                statement: "Visible grains jitter in a fluid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pollen in water}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** pollen grains suspended in water",
            commonErrors: ["Needs a fluid with invisible fast particles."],
          },
        },
        {
          id: "olphys-u9-brownian-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Brownian motion is caused by...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "collisions with invisible, fast-moving particles",
              },
              { id: "b", text: "magnetic fields" },
              { id: "c", text: "light shining on the particles" },
              { id: "d", text: "gravity pulling particles down" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement:
                  "Random motion from uneven collisions with fluid particles.",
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
              "**(a)** collisions with invisible, fast-moving particles",
            commonErrors: ["Not a directed force — it's random collisions."],
          },
        },
        {
          id: "olphys-u9-brownian-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Brownian motion provides evidence that...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "matter is continuous" },
              {
                id: "b",
                text: "matter is made of particles in constant random motion",
              },
              { id: "c", text: "liquids have no particles" },
              { id: "d", text: "all particles are visible" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement: "Evidence for the particle theory of matter.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{particle theory}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** matter is made of particles in constant random motion",
            commonErrors: [
              "Brownian motion is indirect evidence particles exist.",
            ],
          },
        },
        {
          id: "olphys-u9-brownian-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Brownian motion is observed to be faster at...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "higher temperatures" },
              { id: "b", text: "lower temperatures" },
              { id: "c", text: "zero pressure" },
              { id: "d", text: "absolute zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement:
                  "Higher T → faster particles → faster Brownian motion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\uparrow \\Rightarrow \\text{faster}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** higher temperatures",
            commonErrors: ["Colder fluids slow the motion."],
          },
        },
        {
          id: "olphys-u9-brownian-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A visible pollen grain jitters randomly even though it is far larger than water molecules because...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "it is bombarded unevenly by countless fast-moving water molecules",
              },
              { id: "b", text: "it is magnetic" },
              { id: "c", text: "it is attracted to the light" },
              { id: "d", text: "the water is boiling" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement:
                  "Unequal molecular bombardment causes random jitter.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{unequal bombardment}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** it is bombarded unevenly by countless fast-moving water molecules",
            commonErrors: [
              "The grain moves due to net imbalance of molecular hits.",
            ],
          },
        },
        {
          id: "olphys-u9-brownian-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a Brownian motion experiment the water temperature is 27 °C. Convert this to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 300, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "K = °C + 273.",
                working: "27 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "300 K",
            commonErrors: ["Forgetting the conversion."],
          },
        },
        {
          id: "olphys-u9-brownian-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "A student counts jitter movements of a pollen grain in 10 s over five trials: 12, 15, 14, 13, 16. Calculate the mean count.",
          figure: acctTable(
            ["Trial", "1", "2", "3", "4", "5"],
            [["Count", "12", "15", "14", "13", "16"]],
            {
              title: "Pollen grain jitter counts",
              caption: "Mean $= \\frac{\\text{sum of counts}}{5}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "mean", answer: 14, unit: "movements" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Mean",
                statement: "Mean = sum / number of readings.",
              },
            ],
            steps: [
              {
                reasoning: "Sum the counts.",
                working: "12 + 15 + 14 + 13 + 16 = 70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 5.",
                working: "70 \\div 5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14 movements",
            commonErrors: ["Averaging incorrectly."],
          },
        },
        {
          id: "olphys-u9-brownian-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For the counts 12, 15, 14, 13, 16 the range is 16 - 12 = 4. Calculate the uncertainty as half the range.",
          figure: acctTable(
            ["Reading", "Value"],
            [
              ["minimum", "12"],
              ["maximum", "16"],
              ["range", "16 − 12 = 4"],
            ],
            {
              title: "Uncertainty from repeats",
              caption: "Uncertainty $= \\frac{\\text{max} - \\text{min}}{2}$.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "uncertainty", answer: 2, unit: "movements" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Uncertainty",
                statement: "Uncertainty = half range for repeats.",
              },
            ],
            steps: [
              {
                reasoning: "Half range = (max - min)/2.",
                working: "\\frac{16 - 12}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 movements",
            commonErrors: ["Quoting the full range instead of half."],
          },
        },
        {
          id: "olphys-u9-brownian-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Convert 20 °C to kelvin.",
          response: {
            type: "numeric",
            parts: [{ label: "temperature", answer: 293, unit: "K" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                reasoning: "K = °C + 273.",
                working: "20 + 273",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer.",
                working: "= 293",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "293 K",
            commonErrors: ["Adding the wrong constant."],
          },
        },
        {
          id: "olphys-u9-brownian-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how Brownian motion provides evidence for the particle model of matter.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement: "Random jitter → invisible particles exist.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Visible grains move randomly even though no force acts on them.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is explained by collisions with invisible moving particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore matter must be made of tiny particles in motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Brownian motion shows visible particles jitter randomly, which can only be explained by collisions with invisible moving particles — evidence that matter is made of particles.",
            commonErrors: ["Not linking the observation to particle theory."],
          },
        },
        {
          id: "olphys-u9-brownian-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion occurs without any overall force or energy input.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion",
                statement: "Random motion → net high-to-low spreading.",
              },
            ],
            steps: [
              {
                reasoning: "Particles are always in random motion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More particles move from high to low concentration by chance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The net movement is down the concentration gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No external force is needed — random motion does the spreading.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diffusion happens because particles move randomly; more move from regions of high concentration to low, giving a net spread with no external force needed.",
            commonErrors: ["Saying a 'force' drives diffusion."],
          },
        },
        {
          id: "olphys-u9-brownian-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare Brownian motion and diffusion.",
          parts: [
            { label: "a", prompt: "Define each process.", marks: 2 },
            { label: "b", prompt: "State what they have in common.", marks: 2 },
            {
              label: "c",
              prompt: "Compare how they appear in different states.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian vs diffusion",
                statement: "Jitter vs net spreading; both evidence particles.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Brownian: random jitter of suspended particles from collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Diffusion: net spreading from high to low concentration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Both show particles in random motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both are faster at higher temperature.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Diffusion is fastest in gases; Brownian seen in liquids/gases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude with the key difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Brownian = random collisions; diffusion = net high→low spreading (b) both random motion, faster when hot (c) gas fastest; Brownian visible in fluids",
            commonErrors: ["Swapping the two definitions."],
          },
        },
        {
          id: "olphys-u9-brownian-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student repeats a Brownian motion experiment at two temperatures. At 20 °C the mean count is 10 movements in 10 s; at 40 °C it is 14 movements in 10 s. (a) Convert both temperatures to kelvin. (b) Explain why the count increases at the higher temperature.",
          figure: acctTable(
            ["Temperature", "°C", "K"],
            [
              ["cold", "20", "293"],
              ["hot", "40", "313"],
            ],
            {
              title: "Temperature conversion",
              caption: "$K = {}^\\circ\\text{C} + 273$.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement: "Higher T → faster particles → more jitter.",
              },
              { kind: "formula", name: "Kelvin", statement: "K = °C + 273." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "293 K and 313 K.",
                working: "20 + 273 = 293;\\ 40 + 273 = 313",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Higher temperature → larger average kinetic energy → faster water molecules → more frequent, harder collisions on the pollen grain → more jitter.",
                marks: 2,
                markCode: "M",
              },
              {
                reasoning: "Link the observation to particle theory clearly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 293 K and 313 K (b) hotter water molecules move faster and collide more often, so the grain jitters more",
            commonErrors: [
              "Not converting to kelvin in part (a).",
              "Not linking temperature to particle speed.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u9-states-notes",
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

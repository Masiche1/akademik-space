import type { Lesson } from "../../../types.ts";
import {
  particleStatesFigure,
  diffusionFigure,
  particleFigure,
  tempCurveFigure,
} from "../figures.ts";

export const lesson111: Lesson = {
  id: "olchem-u1-lesson-1-1",
  code: "1-1",
  title: "Particle Model and Changing State",
  goal: "I CAN describe the particle model of matter and explain changes of state and diffusion.",
  standards: ["5070 1.1"],
  vocabulary: [
    {
      term: "Particle model",
      definition:
        "Matter made of tiny particles in constant motion; arrangement/energy determines state.",
    },
    {
      term: "Diffusion",
      definition: "Net movement of particles from high to low concentration.",
    },
    {
      term: "Sublimation",
      definition: "Solid changes directly to gas without becoming liquid.",
    },
    {
      term: "Evaporation",
      definition: "Liquid → gas at the surface, below boiling point.",
    },
    { term: "Condensation", definition: "Gas → liquid." },
    {
      term: "Melting/Freezing",
      definition: "Solid ↔ liquid at melting point.",
    },
    {
      term: "Boiling",
      definition: "Liquid → gas throughout, at boiling point.",
    },
    {
      term: "Brownian motion",
      definition: "Random motion of particles in a fluid.",
    },
  ],
  concepts: [
    {
      id: "olchem-u1-particle-model",
      title: "The particle model",
      skill:
        "Describe solids, liquids and gases in terms of particle arrangement, movement and energy.",
      lesson: {
        sections: [
          {
            heading: "Three states",
            figure: particleStatesFigure(),
            body: "| State | Arrangement | Movement | Energy |\n|---|---|---|---|\n| Solid | regular, close-packed | vibrate in fixed positions | lowest |\n| Liquid | close, disordered | slide past each other | medium |\n| Gas | far apart, random | fast, random motion | highest |",
          },
          {
            heading: "Evidence for particles",
            figure: diffusionFigure(),
            body: "- **Diffusion**: particles spread out (e.g. smell travels).\n- **Brownian motion**: pollen grains jittered by invisible water molecules.\n- Solids keep shape, liquids flow, gases fill containers — all explained by particle model.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain why a gas fills its container completely.",
          figure: particleFigure({
            particles: [
              { x: 70, y: 60 },
              { x: 130, y: 90 },
              { x: 200, y: 55 },
              { x: 250, y: 110 },
              { x: 100, y: 140 },
              { x: 170, y: 160 },
              { x: 230, y: 150 },
              { x: 80, y: 170 },
              { x: 140, y: 45 },
            ],
            caption:
              "Gas particles are far apart and move randomly in all directions — they collide with every wall.",
          }),
          solution:
            "Gas particles are far apart with high energy, moving randomly in all directions — they collide with walls and spread to occupy all available space.",
        },
      },
      questions: [
        {
          id: "olchem-u1-particle-model-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which state do particles have the most energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All equal" },
              { id: "b", text: "Solid" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "Gas" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Particle energy",
                statement: "Gas > liquid > solid.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles move fastest.",
                working: "\\text{gas}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Gas",
            commonErrors: [
              "Thinking solids have more energy because they're 'hard'.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two differences between the particles in a solid and a liquid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States comparison",
                statement:
                  "Solid: fixed positions, vibrate. Liquid: slide past, no fixed positions.",
              },
            ],
            steps: [
              {
                reasoning: "Arrangement difference.",
                working: "\\text{regular vs disordered}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Movement difference.",
                working: "\\text{vibrate vs slide}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Solid particles are regularly arranged and only vibrate; liquid particles are disordered and slide past each other.",
            commonErrors: ["Saying liquids have 'no movement' — they flow."],
          },
        },
        {
          id: "olchem-u1-particle-model-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how Brownian motion provides evidence for the particle model.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Brownian motion",
                statement:
                  "Visible particles jittered by invisible moving particles.",
              },
            ],
            steps: [
              {
                reasoning: "Describe observation.",
                working: "\\text{random jitter}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Invisible particles cause it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude evidence for particles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pollen grains in water move randomly because they are bombarded by invisible, constantly moving water molecules — direct evidence that matter is made of moving particles.",
            commonErrors: [
              "Saying pollen moves by itself — it's caused by water molecules.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the particle model of the three states of matter.",
          parts: [
            {
              label: "a",
              prompt: "Compare particle arrangement in solid, liquid and gas.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Compare particle movement in each state.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why gases are easily compressed.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "States",
                statement:
                  "Arrangement: regular→disordered→random; movement: vibrate→slide→fast random.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Solid regular close-packed.",
                working: "\\text{solid}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Liquid close disordered; gas far apart.",
                working: "\\text{liquid/gas}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete arrangement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Solid vibrates only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Liquid slides; gas moves fast randomly.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete movement.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Gas particles far apart → space to compress.",
                working: "\\text{empty space}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) regular close → disordered close → far apart (b) vibrate → slide → fast random (c) large empty spaces between particles",
            commonErrors: [
              "In (c) saying 'gas particles are small' — it's the space between them.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which state are particles arranged in a regular, ordered pattern?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All states" },
              { id: "b", text: "Gas" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "Solid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Particle arrangement",
                statement: "Solid = regular; liquid/gas = disordered.",
              },
            ],
            steps: [
              {
                reasoning: "Recall arrangement.",
                working: "\\text{solid regular}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Solid",
            commonErrors: ["Thinking liquids are also regularly arranged."],
          },
        },
        {
          id: "olchem-u1-particle-model-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The particles in a gas move:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fast in random directions" },
              { id: "b", text: "Only up and down" },
              { id: "c", text: "Very slowly in fixed positions" },
              { id: "d", text: "Not at all" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas particles",
                statement: "Fast, random motion in all directions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall gas movement.",
                working: "\\text{random fast}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Fast in random directions",
            commonErrors: [
              "Describing gas particles as vibrating in place — that's solids.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A gas fills its whole container completely because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Particles attract the walls strongly" },
              {
                id: "b",
                text: "Particles move randomly and collide with every wall",
              },
              { id: "c", text: "Particles expand to fill space" },
              { id: "d", text: "The gas has no particles" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas filling",
                statement: "Random motion + collisions with walls.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles move randomly in all directions.",
                working: "\\text{random motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Particles move randomly and collide with every wall",
            commonErrors: [
              "Saying particles 'expand' — they don't change size.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the arrangement and movement of particles in a liquid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Liquid particles",
                statement: "Close but disordered; slide past each other.",
              },
            ],
            steps: [
              {
                reasoning: "Arrangement: close together but disordered.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Movement: slide past one another.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Particles are close together but disordered, and they slide past each other.",
            commonErrors: [
              "Saying liquid particles are fixed in place — they flow.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a solid has a fixed shape.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solid structure",
                statement: "Particles held in fixed positions by attractions.",
              },
            ],
            steps: [
              {
                reasoning: "Particles in regular arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Strong attractions hold them in fixed positions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only vibrate, cannot move freely → fixed shape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Solid particles are held in fixed positions by strong attractions; they can only vibrate, so the solid keeps its shape.",
            commonErrors: [
              "Saying 'particles are stuck' without mentioning vibrations.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what happens to particle energy and movement when ice melts to form water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Melting",
                statement: "Energy absorbed; particles gain freedom to move.",
              },
            ],
            steps: [
              {
                reasoning: "Heat energy supplied to ice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles gain kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They overcome attractions and slide past each other (liquid).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Energy is absorbed, particles gain kinetic energy and overcome the attractions holding them in place, so they can slide past each other as a liquid.",
            commonErrors: [
              "Saying particles 'break into atoms' — they stay as H₂O molecules.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a gas exerts pressure on the walls of its container.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas pressure",
                statement:
                  "Pressure = force from particle collisions with walls.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles move randomly at high speed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They collide with the container walls.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each collision exerts a force on the wall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Many collisions per second = measurable pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas particles move rapidly and randomly, colliding frequently with the container walls; each collision exerts a force, and the huge number of collisions produces pressure.",
            commonErrors: [
              "Saying particles 'push' on walls — it's collisions.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A solid is heated until it becomes a liquid and then a gas. Describe how the particles change at each stage.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heating a substance",
                statement: "Increasing energy → more particle freedom.",
              },
            ],
            steps: [
              {
                reasoning: "Solid: particles vibrate in fixed positions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Liquid: gain enough energy to slide past each other.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gas: gain even more energy, move freely and far apart.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy increases through all stages.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heating gives particles more energy: in the solid they only vibrate in fixed positions, in the liquid they slide past each other, and in the gas they move rapidly in all directions far apart.",
            commonErrors: [
              "Saying particles are created/destroyed — only their motion changes.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state has particles that can slide past one another?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid" },
              { id: "b", text: "None" },
              { id: "c", text: "Liquid" },
              { id: "d", text: "Gas only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Particle movement",
                statement: "Liquid particles slide past each other.",
              },
            ],
            steps: [
              {
                reasoning: "Recall liquid movement.",
                working: "\\text{liquid slides}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Liquid",
            commonErrors: [
              "Choosing gas only — gas particles move freely, but liquids also slide.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The particles in a solid:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vibrate about fixed positions" },
              { id: "b", text: "Do not move at all" },
              { id: "c", text: "Are far apart" },
              { id: "d", text: "Move fast in all directions" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solid particles",
                statement: "Vibrate in fixed positions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall solid movement.",
                working: "\\text{vibrate fixed}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Vibrate about fixed positions",
            commonErrors: ["Saying 'do not move at all' — they vibrate."],
          },
        },
        {
          id: "olchem-u1-particle-model-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why the same substance occupies a much larger volume as a gas than as a liquid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "State volumes",
                statement: "Gas particles far apart → large volume.",
              },
            ],
            steps: [
              {
                reasoning: "In a liquid particles are close together.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In a gas particles are far apart with empty space between.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same number of particles spread over larger volume.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gas particles are far apart with large spaces between them, so the same number of particles occupies a much larger volume than in the liquid state where particles are close together.",
            commonErrors: [
              "Saying gas particles are bigger — it's the spacing.",
            ],
          },
        },
        {
          id: "olchem-u1-particle-model-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A sealed syringe contains a fixed amount of gas.",
          figure: particleFigure({
            container: { x: 40, y: 40, w: 240, h: 130 },
            particles: [
              { x: 70, y: 70 },
              { x: 110, y: 60 },
              { x: 150, y: 80 },
              { x: 190, y: 65 },
              { x: 220, y: 90 },
              { x: 90, y: 120 },
              { x: 130, y: 130 },
              { x: 170, y: 115 },
              { x: 210, y: 125 },
              { x: 60, y: 145 },
              { x: 120, y: 150 },
              { x: 180, y: 150 },
              { x: 230, y: 60 },
              { x: 80, y: 95 },
              { x: 140, y: 100 },
              { x: 200, y: 140 },
            ],
            caption:
              "After compression the same number of gas particles is squeezed into a smaller volume.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Describe the arrangement and movement of the gas particles.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe what happens to the particles when the plunger is pushed in.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why the pressure inside increases.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas in syringe",
                statement:
                  "Compression → less space → more frequent collisions → higher pressure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Particles far apart, random arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Move fast in all directions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Volume decreases → particles closer together.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Same number of particles in smaller space.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Collide with walls more often.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More frequent collisions = greater force on walls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pressure is force per unit area.",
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
              "(a) far apart, fast random (b) closer, more frequent wall collisions (c) more collisions → higher pressure",
            commonErrors: [
              "In (b) saying particles are 'squeezed smaller' — same particles, less space.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u1-changing-state",
      title: "Changing state and diffusion",
      skill:
        "Explain melting, boiling, sublimation, evaporation and diffusion.",
      lesson: {
        sections: [
          {
            heading: "Changes of state",
            figure: tempCurveFigure({
              mp: 0,
              bp: 100,
              caption:
                "Heating curve: temperature plateaus at the melting point (0 °C) and boiling point (100 °C) of water while state changes.",
            }),
            body: "- **Melting** solid→liquid; **freezing** reverse — at fixed melting point.\n- **Boiling** liquid→gas throughout — at fixed boiling point.\n- **Evaporation** liquid→gas at surface only, any temperature.\n- **Condensation** gas→liquid.\n- **Sublimation** solid→gas directly (e.g. dry ice, iodine).",
          },
          {
            heading: "Diffusion",
            figure: diffusionFigure({
              caption:
                "Diffusion: net movement of particles from high to low concentration — faster in gases because particles are far apart and energetic.",
            }),
            body: "Particles move from **high to low concentration** due to random motion — faster in gases (more space), slower in liquids, negligible in solids. Rate increases with temperature (more kinetic energy).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does a puddle disappear on a warm day without boiling?",
          figure: particleFigure({
            particles: [
              { x: 60, y: 150 },
              { x: 90, y: 160 },
              { x: 120, y: 145 },
              { x: 150, y: 165 },
              { x: 180, y: 150 },
              { x: 210, y: 160 },
              { x: 240, y: 145 },
              { x: 270, y: 160 },
              { x: 80, y: 90, fill: "url(#g-cyan)" },
              { x: 140, y: 70, fill: "url(#g-cyan)" },
              { x: 200, y: 85, fill: "url(#g-cyan)" },
              { x: 250, y: 65, fill: "url(#g-cyan)" },
              { x: 110, y: 45, fill: "url(#g-cyan)" },
              { x: 230, y: 30, fill: "url(#g-cyan)" },
            ],
            labels: [
              { text: "liquid surface", at: [170, 190], anchor: "middle" },
              {
                text: "escaping vapour molecules",
                at: [170, 15],
                anchor: "middle",
              },
            ],
            caption:
              "Evaporation: the fastest-moving surface molecules escape as gas below the boiling point.",
          }),
          solution:
            "Evaporation: surface water molecules gain enough energy to escape as gas below the boiling point.",
        },
      },
      questions: [
        {
          id: "olchem-u1-changing-state-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is sublimation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid changes directly to gas" },
              { id: "b", text: "Gas to solid" },
              { id: "c", text: "Solid to liquid" },
              { id: "d", text: "Liquid to gas" },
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
                reasoning: "Recall definition.",
                working: "\\text{sublimation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Solid changes directly to gas",
            commonErrors: ["Including a liquid stage — sublimation skips it."],
          },
        },
        {
          id: "olchem-u1-changing-state-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish evaporation from boiling.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Evaporation vs boiling",
                statement:
                  "Evap: surface only, any temp. Boiling: throughout, fixed temp.",
              },
            ],
            steps: [
              {
                reasoning: "Where it occurs.",
                working: "\\text{surface vs throughout}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Temperature condition.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Evaporation happens at the surface at any temperature; boiling happens throughout the liquid at a fixed boiling point.",
            commonErrors: ["Saying evaporation needs 100°C."],
          },
        },
        {
          id: "olchem-u1-changing-state-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why diffusion is faster in gases than in liquids.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion rate",
                statement: "Faster where particles have more space and energy.",
              },
            ],
            steps: [
              {
                reasoning: "Gas particles farther apart → move freely.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gas particles have more kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Liquid particles closer → more collisions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Gas particles are far apart with high kinetic energy, so they mix rapidly; liquid particles are close together and collide frequently, slowing diffusion.",
            commonErrors: [
              "Only citing temperature — it's about particle spacing and energy.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe how the particle model explains changes of state.",
          parts: [
            {
              label: "a",
              prompt: "Explain melting using particle energy.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain boiling using particle energy.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why temperature stays constant during a change of state.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Changes of state",
                statement:
                  "Energy breaks/overcomes particle attractions; temperature constant while state changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Heating gives particles energy to overcome attractions.",
                working: "\\text{energy input}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Particles move from fixed positions → slide.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Conclude liquid formed.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "More energy → particles escape as gas.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Throughout liquid, not just surface.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Conclude.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning:
                  "Energy used to break attractions, not raise temperature.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) energy overcomes attractions → particles slide (b) more energy → escape as gas throughout (c) energy breaks bonds not raises KE",
            commonErrors: [
              "In (c) saying 'temperature rises during boiling' — it stays constant.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Evaporation is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas changing to liquid" },
              { id: "b", text: "Liquid changing to gas throughout" },
              { id: "c", text: "Solid changing to gas" },
              {
                id: "d",
                text: "Liquid changing to gas at the surface, below boiling point",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Evaporation",
                statement: "Surface only, any temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "\\text{evaporation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Liquid changing to gas at the surface, below boiling point",
            commonErrors: ["Confusing evaporation with boiling."],
          },
        },
        {
          id: "olchem-u1-changing-state-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Condensation is the change of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas to liquid" },
              { id: "b", text: "Solid to liquid" },
              { id: "c", text: "Liquid to gas" },
              { id: "d", text: "Liquid to solid" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Condensation",
                statement: "Gas → liquid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "\\text{gas} \\to \\text{liquid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gas to liquid",
            commonErrors: [
              "Reversing the change — evaporation is liquid to gas.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Dry ice (solid carbon dioxide) changes directly into a gas. This is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Freezing" },
              { id: "b", text: "Evaporation" },
              { id: "c", text: "Condensation" },
              { id: "d", text: "Sublimation" },
            ],
            correctChoiceId: "d",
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
                reasoning: "Solid to gas directly.",
                working: "\\text{sublimation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Sublimation",
            commonErrors: ["Calling it evaporation — no liquid stage occurs."],
          },
        },
        {
          id: "olchem-u1-changing-state-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why evaporation cools the skin.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaporative cooling",
                statement: "Escaping molecules carry away kinetic energy.",
              },
            ],
            steps: [
              {
                reasoning: "Only the fastest-moving surface molecules escape.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They take kinetic energy with them as they become gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Remaining liquid has lower average energy → cooler skin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The molecules that escape during evaporation are the fastest-moving ones and carry away kinetic energy, leaving the remaining liquid cooler.",
            commonErrors: [
              "Saying 'cold spreads from outside' — cooling comes from escaping molecules.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the particle arrangement before and after water freezes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Freezing",
                statement: "Liquid disordered → solid regular lattice.",
              },
            ],
            steps: [
              {
                reasoning: "Before: disordered, sliding particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After: regular arrangement, fixed positions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Before freezing particles are disordered and slide past each other; after freezing they form a regular arrangement vibrating in fixed positions.",
            commonErrors: [
              "Saying particles stop moving — they vibrate in place.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Diffusion is the net movement of particles from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cold to hot regions" },
              { id: "b", text: "Low to high concentration" },
              { id: "c", text: "High to low concentration" },
              { id: "d", text: "Solid to liquid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement: "High → low concentration.",
              },
            ],
            steps: [
              {
                reasoning: "Recall direction.",
                working: "\\text{high} \\to \\text{low}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** High to low concentration",
            commonErrors: ["Reversing the direction."],
          },
        },
        {
          id: "olchem-u1-changing-state-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boiling is the change of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid to gas directly" },
              { id: "b", text: "Gas to liquid" },
              {
                id: "c",
                text: "Liquid to gas throughout the liquid at a fixed temperature",
              },
              { id: "d", text: "Liquid to gas at the surface only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Boiling",
                statement: "Liquid → gas throughout, at boiling point.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "\\text{boiling}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Liquid to gas throughout the liquid at a fixed temperature",
            commonErrors: [
              "Confusing boiling with evaporation (surface only, any temperature).",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which state of matter diffuses the fastest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All states equally" },
              { id: "b", text: "Liquid" },
              { id: "c", text: "Gas" },
              { id: "d", text: "Solid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diffusion rate",
                statement:
                  "Fastest in gases — particles far apart and energetic.",
              },
            ],
            steps: [
              {
                reasoning: "Recall diffusion.",
                working: "\\text{gas fastest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Gas",
            commonErrors: [
              "Solids barely diffuse — particles vibrate in place.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "At what temperature does pure water boil at standard atmospheric pressure?",
          figure: tempCurveFigure({
            mp: 0,
            bp: 100,
            caption:
              "Heating curve of pure water: melting point 0 °C, boiling point 100 °C at standard pressure.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 100, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Boiling point of water",
                statement: "100 °C at standard pressure.",
              },
            ],
            steps: [
              {
                reasoning: "Recall boiling point of water.",
                working: "100^\\circ\\text{C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "100",
            commonErrors: ["Answering 0 °C — that is the melting point."],
          },
        },
        {
          id: "olchem-u1-changing-state-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a puddle of water can disappear on a warm day even though the temperature never reaches 100 °C.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Evaporation",
                statement:
                  "Surface molecules escape as gas below boiling point.",
              },
            ],
            steps: [
              {
                reasoning: "Warmth gives surface molecules energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fastest molecules escape as gas at the surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Occurs at any temperature — no need to reach boiling point.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Evaporation happens at the surface: the fastest-moving water molecules gain enough energy to escape as gas even below 100 °C, so the puddle slowly disappears.",
            commonErrors: [
              "Saying water must boil first — evaporation needs no boiling.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how the rate of diffusion changes when a gas is heated, and explain why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion and temperature",
                statement:
                  "Higher temperature → faster particle movement → faster diffusion.",
              },
            ],
            steps: [
              {
                reasoning: "Heating increases particle kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles move faster and mix more quickly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude rate increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diffusion becomes faster because heating gives particles more kinetic energy, so they move faster and spread through the available space more quickly.",
            commonErrors: [
              "Saying temperature doesn't affect diffusion — it does.",
            ],
          },
        },
        {
          id: "olchem-u1-changing-state-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A sealed container holds ice and water at 0 °C and is slowly heated.",
          figure: tempCurveFigure({
            mp: 0,
            bp: 100,
            caption:
              "Heating curve for the sealed container: first plateau at the melting point 0 °C, second at the boiling point 100 °C.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Compare the particle arrangement in the ice and the water.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe what happens to the particles while the ice melts.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why the temperature stays at 0 °C during melting.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Melting",
                statement:
                  "Energy breaks particle attractions before temperature rises.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Ice: regular arrangement, particles vibrate in fixed positions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Water: disordered particles that slide past each other.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Heat energy absorbed by particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Particles gain energy to overcome attractions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "They move from fixed positions to sliding (liquid).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Energy is used to break attractions, not raise kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Average particle energy unchanged → temperature constant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Temperature only rises after all ice has melted.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ice regular/vibrate vs water disordered/slide (b) energy overcomes attractions → liquid (c) energy used breaking bonds not raising KE",
            commonErrors: ["In (c) saying temperature rises during melting."],
          },
        },
        {
          id: "olchem-u1-changing-state-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the heating curve of a pure substance X. The two horizontal plateaus occur at 25 °C and 140 °C.",
          figure: tempCurveFigure({
            mp: 25,
            bp: 140,
            t0: 10,
            tMax: 160,
            caption:
              "Heating curve of substance X: melting point 25 °C, boiling point 140 °C.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Heating curves",
                statement:
                  "Temperature is constant during each change of state; the plateaus give the melting and boiling points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the lower plateau as the melting point (25 °C).",
                working: "T_\\text{mp} = 25^\\circ\\text{C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Read the upper plateau as the boiling point (140 °C).",
                working: "T_\\text{bp} = 140^\\circ\\text{C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State between the plateaus is liquid; temperature constant because energy breaks particle attractions rather than raising kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Conclude: solid below 25 °C, liquid 25–140 °C, gas above 140 °C.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Melting point 25 °C and boiling point 140 °C; X is solid below 25 °C, liquid between 25 °C and 140 °C and gas above 140 °C. Temperature stays constant on each plateau because the energy supplied is used to overcome the forces between particles, not to increase their kinetic energy.",
            commonErrors: [
              "Swapping the plateaus — the first plateau is always melting, the second boiling.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u1-states-notes",
      title: "Particle model and changing state — revision notes",
      summary:
        "Particle arrangement/movement in three states, diffusion, evaporation vs boiling, sublimation.",
      sections: [
        {
          heading: "Key facts",
          body: "Solid: regular, vibrate. Liquid: disordered, slide. Gas: far apart, fast random. Diffusion: high→low concentration, fastest in gases. Evaporation = surface only any temp; boiling = throughout at fixed temp. Sublimation = solid→gas directly.",
        },
        {
          heading: "Exam technique",
          body: "- Always link state properties to particle arrangement AND movement.\n- 'Evidence for particles': diffusion, Brownian motion, gases filling containers.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  labeledFigure,
  processFigure,
  graphFigure,
  stomataFigure,
  alveolusFigure,
  breathingFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "ediasbio-u2-lesson-2-2",
  code: "2-2",
  title: "Gas Exchange",
  goal: "I CAN explain the mechanism and adaptations for gas exchange in humans and other organisms.",
  standards: ["IB2 Transport", "Gas exchange"],
  vocabulary: [
    {
      term: "Alveolus",
      definition:
        "Tiny air sac in lungs where gas exchange occurs by diffusion.",
    },
    {
      term: "Ventilation",
      definition: "Breathing movements that move air into and out of lungs.",
    },
    {
      term: "Surfactant",
      definition:
        "Substance reducing surface tension in alveoli, preventing collapse.",
    },
    {
      term: "Partial pressure",
      definition:
        "Pressure exerted by one gas in a mixture; drives diffusion gradients.",
    },
  ],
  concepts: [
    {
      id: "ediasbio-u2-human-gas",
      title: "Gas exchange in humans",
      skill:
        "Describe ventilation, gas exchange at alveoli, and transport of oxygen and carbon dioxide.",
      lesson: {
        sections: [
          {
            heading: "Ventilation",
            figure: breathingFigure({ phase: "in", caption: "Inspiration — diaphragm contracts and flattens; thoracic volume increases" }),
            body: "Inspiration: diaphragm contracts and flattens, external intercostal muscles contract → thoracic volume increases → pressure drops → air rushes in. Expiration: muscles relax, diaphragm domes, volume decreases → air pushed out. Vital capacity ~4.5 dm³; tidal volume ~0.5 dm³ at rest.",
          },
          {
            heading: "Alveoli and diffusion",
            figure: alveolusFigure("Alveolus adaptations — one-cell-thick wall, huge surface area, moist lining"),
            body: "Alveoli adaptations: thin (one-cell wall) for short diffusion distance; huge surface area (~70 m²); moist lining dissolves gases; rich capillary network maintains gradients; surfactant prevents collapse. O₂ diffuses into blood (high pO₂ alveoli → low pO₂ blood); CO₂ diffuses out.",
          },
          {
            heading: "Transport in blood",
            figure: graphFigure({ x: [0, 100], y: [0, 100], series: [{ kind: "points", points: [[0, 25], [10, 35], [20, 50], [30, 70], [40, 85], [50, 93], [60, 96], [80, 98], [100, 99]], label: "Saturation" }], points: [{ at: [40, 85], label: "resting tissues", labelOffset: [0.4, 0.6] }, { at: [100, 99], label: "alveolar air", labelOffset: [-0.2, -0.8] }], caption: "Oxygen dissociation curve — haemoglobin saturation vs oxygen partial pressure" }),
            body: "Oxygen binds haemoglobin in red blood cells forming oxyhaemoglobin (cooperative, sigmoid curve). CO₂ transported mainly as hydrogen carbonate ions (HCO₃⁻) in plasma; small amounts dissolved or on haemoglobin. Bohr effect: high CO₂/low pH lowers O₂ affinity.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "Hb + 4O₂ ⇌ HbO₂" },
          { name: "Key formula", statement: "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻" },
        ],
        workedExample: {
          figure: alveolusFigure("Alveolus adaptations — one-cell-thick wall, huge surface area, moist lining"),
          problem: "Why is the alveolus wall only one cell thick?",
          solution:
            "To minimise the diffusion distance for O₂ and CO₂, increasing the rate of gas exchange by Fick's law (rate ∝ surface area / thickness).",
        },
      },
      questions: [
        {
          id: "ediasbio-gas-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gas diffuses from blood into alveoli?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide" },
              { id: "b", text: "Water vapour only" },
              { id: "c", text: "Nitrogen" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gas exchange",
                statement: "O₂ in, CO₂ out down partial pressure gradients.",
              },
            ],
            steps: [
              {
                reasoning: "CO₂ produced by respiration diffuses into alveoli.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Carbon dioxide",
          },
        },
        {
          id: "ediasbio-gas-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the role of the diaphragm during inspiration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ventilation",
                statement:
                  "Diaphragm contracts → volume up → pressure down → air in.",
              },
            ],
            steps: [
              {
                reasoning:
                  "External intercostal muscles contract, raising ribs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diaphragm contracts and flattens → thoracic volume increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure drops below atmospheric → air flows in.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Diaphragm contracts → volume ↑ → pressure ↓ → air in",
            commonErrors: ["Saying diaphragm relaxes during inspiration."],
          },
        },
        {
          id: "ediasbio-gas-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how haemoglobin's structure is adapted to its function.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Haemoglobin",
                statement: "Four haem groups bind O₂ cooperatively.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contains four haem groups, each binding one O₂ molecule.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cooperative binding — binding one O₂ makes further binding easier (sigmoid curve).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Loads O₂ in lungs (high pO₂), unloads in tissues (low pO₂).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Bohr effect shifts curve right in metabolising tissues → efficient unloading.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 haem groups; cooperative binding; Bohr effect",
            commonErrors: ["Saying haemoglobin dissolves O₂ physically."],
          },
        },
        {
          id: "ediasbio-gas-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the adaptations of the alveoli for efficient gas exchange.",
          parts: [
            {
              label: "a",
              prompt: "Surface area and diffusion distance.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Maintenance of diffusion gradients.",
              marks: 3,
            },
            { label: "c", prompt: "Other adaptations.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alveoli",
                statement: "Fick's law: rate ∝ area/thickness.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Huge total surface area (~70 m²) from ~300 million alveoli.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Wall one cell thick → short diffusion path for gases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Linked to Fick's law.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Moist lining dissolves gases for diffusion.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Dense capillary network removes O₂ and delivers CO₂ → maintains steep gradients.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ventilation continually refreshes alveolar air.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Partial pressure differences drive diffusion.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Surfactant reduces surface tension → prevents collapse.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Elastic fibres allow recoil during expiration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conclusion: maximised rate of gas exchange.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Large SA, thin walls, capillaries, surfactant",
            commonErrors: ["Missing surfactant or capillary role."],
          },
        },
      ],
    },
    {
      id: "ediasbio-u2-other-gas",
      title: "Gas exchange in other organisms",
      skill: "Compare gas exchange surfaces across fish, insects and plants.",
      lesson: {
        sections: [
          {
            heading: "Fish gills",
            figure: labeledFigure({ width: 640, height: 260 }, [{ t: "line", x1: 60, y1: 80, x2: 580, y2: 80, stroke: "#0e7490", strokeWidth: 4 }, { t: "line", x1: 60, y1: 180, x2: 580, y2: 180, stroke: "#dc2626", strokeWidth: 4 }, { t: "path", d: "M580 80 L 610 68 M580 80 L 610 92", stroke: "#0e7490", strokeWidth: 3 }, { t: "path", d: "M60 180 L 30 168 M60 180 L 30 192", stroke: "#dc2626", strokeWidth: 3 }, { t: "rect", x: 160, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 300, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 440, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }], [{ text: "Water flow", at: [320, 50], anchor: "middle" }, { text: "Blood flow", at: [320, 220], anchor: "middle" }, { text: "Gill lamellae", at: [200, 190], target: [200, 168] }, { text: "Countercurrent", at: [520, 140], anchor: "middle" }], { caption: "Fish gills — countercurrent flow maintains a steep diffusion gradient" }),
            body: "Countercurrent flow: water and blood flow in opposite directions → maintains steep partial pressure gradient along whole gill → very efficient (~80% O₂ extracted). Gill filaments and lamellae provide large surface area.",
          },
          {
            heading: "Insect tracheae",
            figure: processFigure([{ title: "Spiracles", subtitle: "Valves open for gas entry", icon: "arrow-right" }, { title: "Tracheae and tracheoles", subtitle: "Chitin-lined tubes to tissues", icon: "repeat" }, { title: "Cells", subtitle: "O₂ diffuses directly to cells; CO₂ out", icon: "check-circle" }], { caption: "Insect gas exchange — tracheal system delivers air directly to cells" }),
            body: "Air enters via spiracles → tracheae → tracheoles directly to cells. No blood transport needed; gas exchange by diffusion/tracheal fluid. Thin tracheole walls, large surface area; active ventilation in larger insects.",
          },
          {
            heading: "Plants",
            figure: stomataFigure("Gas exchange through stomata — guard cells control pore size"),
            body: "Gas exchange through stomata in leaves; spongy mesophyll with air spaces; thin-walled cells; photosynthesis consumes CO₂ and releases O₂ while respiration does the reverse — net exchange depends on light.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement: "Countercurrent exchange maximises gradient",
          },
        ],
        workedExample: {
          figure: labeledFigure({ width: 640, height: 260 }, [{ t: "line", x1: 60, y1: 80, x2: 580, y2: 80, stroke: "#0e7490", strokeWidth: 4 }, { t: "line", x1: 60, y1: 180, x2: 580, y2: 180, stroke: "#dc2626", strokeWidth: 4 }, { t: "path", d: "M580 80 L 610 68 M580 80 L 610 92", stroke: "#0e7490", strokeWidth: 3 }, { t: "path", d: "M60 180 L 30 168 M60 180 L 30 192", stroke: "#dc2626", strokeWidth: 3 }, { t: "rect", x: 160, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 300, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }, { t: "rect", x: 440, y: 95, w: 80, h: 70, rx: 8, fill: "url(#g-cyan)", stroke: "#0e7490", strokeWidth: 2 }], [{ text: "Water flow", at: [320, 50], anchor: "middle" }, { text: "Blood flow", at: [320, 220], anchor: "middle" }, { text: "Gill lamellae", at: [200, 190], target: [200, 168] }, { text: "Countercurrent", at: [520, 140], anchor: "middle" }], { caption: "Fish gills — countercurrent flow maintains a steep diffusion gradient" }),
          problem:
            "Why is countercurrent flow more efficient than cocurrent flow in gills?",
          solution:
            "Blood meets fresh oxygenated water throughout its path, so the partial pressure gradient is maintained along the whole exchange surface instead of equilibrating early.",
        },
      },
      questions: [
        {
          id: "ediasbio-fish-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the advantage of countercurrent flow in fish gills?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It maintains a steep diffusion gradient" },
              { id: "b", text: "It requires no water flow" },
              { id: "c", text: "It reduces gill surface area" },
              { id: "d", text: "It works without blood" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Countercurrent",
                statement: "Opposite flows maintain gradient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Oxygenated water meets blood throughout → efficient extraction.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Maintains steep gradient",
          },
        },
        {
          id: "ediasbio-fish-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how insects transport gases to their cells.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tracheal system",
                statement: "Direct air delivery to cells.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Air enters through spiracles and travels along tracheae.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Tracheoles branch to individual cells — no blood transport.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gas exchange by diffusion across thin tracheole walls.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Spiracles → tracheae → tracheoles → diffusion to cells",
            commonErrors: ["Saying insects use lungs or gills."],
          },
        },
        {
          id: "ediasbio-fish-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why leaves have a large internal air space system.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Leaf air spaces",
                statement: "Maximise gas diffusion surface.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Spongy mesophyll air spaces provide large surface area for gas exchange.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Thin-walled mesophyll cells shorten diffusion distance to chloroplasts/stomata.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CO₂ diffuses from air spaces into cells for photosynthesis; O₂ diffuses out.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude efficiency.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Air spaces maximise surface area for diffusion",
            commonErrors: ["Confusing with xylem transport."],
          },
        },
        {
          id: "ediasbio-fish-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare the gas exchange surfaces of fish gills and mammalian lungs.",
          parts: [
            { label: "a", prompt: "Describe the structure of each.", marks: 4 },
            {
              label: "b",
              prompt: "Compare efficiency of gas exchange.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one similarity in principle.",
              marks: 3,
            },
          ],
          figure: compareTables({ title: "Human lungs", columns: ["Adaptation", "Benefit"], rows: [["Alveoli — huge number", "Large surface area (~70 m²)"], ["One-cell wall", "Short diffusion distance"], ["Moist lining + capillaries", "Efficient gas exchange"], ["Ventilation", "Renews air constantly"]] }, { title: "Fish gills", columns: ["Adaptation", "Benefit"], rows: [["Gill filaments + lamellae", "Large surface area"], ["Thin epithelium", "Short diffusion distance"], ["Countercurrent flow", "Maintains steep gradient"], ["Ventilation of water", "Renews water constantly"]] }, { caption: "Gas exchange surfaces — lungs vs gills" }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gills vs lungs",
                statement: "Both maximise SA, minimise distance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gills: filaments with lamellae; countercurrent blood/water flow.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Lungs: alveoli with capillaries; ventilation renews air.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both have thin exchange surfaces.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State both structures.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Gills more efficient (~80% O₂ extracted) due to countercurrent gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Lungs extract ~25% O₂ but support terrestrial air breathing.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Conclude comparison.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Both rely on diffusion across thin, moist surfaces.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both maintain concentration gradients via flow.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Both have large surface areas.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Both thin/moist/large SA; gills use countercurrent",
            commonErrors: ["Saying lungs are more efficient than gills."],
          },
        },
        {
          id: "ediasbio-fish-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives the partial pressures of oxygen and carbon dioxide in inspired air, alveolar air and expired air. (a) Explain why the oxygen percentage in expired air (about 16%) is higher than in alveolar air (about 14%). (b) Explain why carbon dioxide in alveolar air is much higher than in inspired air.",
          figure: acctTable(["Gas", "Inspired air (%)", "Alveolar air (%)", "Expired air (%)"], [["Oxygen", "21", "14", "16"], ["Carbon dioxide", "0.04", "5.5", "4"], ["Nitrogen and water vapour", "79", "80.5", "80"]], { title: "Partial pressures of gases in the lungs", caption: "Gas composition changes as air passes through the alveoli" }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas exchange",
                statement: "Gases move by diffusion down partial pressure gradients.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen diffuses from alveolar air into blood; some dead-space air that never reached alveoli mixes in, raising expired O₂ above alveolar.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon dioxide diffuses from blood into alveoli, raising alveolar CO₂ far above inspired air.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Expired air is a mixture of alveolar air and dead-space air — not identical to alveolar air.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Link both observations to diffusion gradients and dead space.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "O₂ drops in alveoli then mixes with dead-space air; CO₂ rises via diffusion from blood",
            commonErrors: ["Saying expired air equals alveolar air."],
          },
        },
      ],
    },
  ],
};

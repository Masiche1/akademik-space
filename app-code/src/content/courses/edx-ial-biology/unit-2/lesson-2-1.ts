import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  activeTransportFigure,
  cellFigure,
  compareTables,
  diffusionFigure,
  labeledFigure,
  osmosisFigure,
  processFigure,
  rootHairCellFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "edialbio-u2-lesson-2-1",
  code: "2-1",
  title: "Diffusion, Osmosis and Active Transport",
  goal: "I CAN explain diffusion, osmosis and active transport and predict water movement in cells.",
  standards: ["IB2 Transport", "Membrane transport"],
  vocabulary: [
    {
      term: "Diffusion",
      definition:
        "Net movement of particles from high to low concentration down a concentration gradient (passive).",
    },
    {
      term: "Osmosis",
      definition:
        "Net movement of water across a partially permeable membrane from dilute to concentrated solution.",
    },
    {
      term: "Active transport",
      definition:
        "Movement of substances against a concentration gradient using energy from ATP.",
    },
    {
      term: "Turgid / plasmolysed",
      definition:
        "Plant cell swollen with water, firm / cell membrane pulled away from wall.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u2-passive",
      title: "Diffusion and osmosis",
      skill:
        "Explain passive transport mechanisms and predict osmosis outcomes in cells.",
      lesson: {
        sections: [
          {
            heading: "Diffusion",
            figure: diffusionFigure(
              "Diffusion — net movement from high to low concentration down the gradient",
            ),
            body: "Particles move randomly; net movement is from high to low concentration until equilibrium. Rate increases with temperature, concentration gradient and surface area. Gas exchange and absorption of food molecules rely on diffusion.",
          },
          {
            heading: "Osmosis",
            figure: osmosisFigure(
              "Osmosis — water moves across a partially permeable membrane",
            ),
            body: "Water moves across a partially permeable membrane from dilute (high water potential) to concentrated (low water potential) solution. In animal cells: hypotonic → cell swells/bursts; hypertonic → shrinks (crenation); isotonic → no net change. In plant cells: hypotonic → turgid (wall prevents bursting); hypertonic → plasmolysed.",
          },
          {
            heading: "Factors",
            figure: acctTable(
              ["Factor", "Effect on osmosis rate"],
              [
                ["Concentration gradient", "Larger gradient → faster water movement"],
                ["Membrane surface area", "Larger area → faster water movement"],
                ["Temperature", "Higher temperature → faster molecular movement"],
                ["Water potential ψ = ψs + ψp", "Water moves from high to low ψ"],
              ],
              { title: "Factors affecting osmosis", caption: "ψ = ψs + ψp" },
            ),
            body: "Osmosis rate depends on concentration gradient, membrane surface area and temperature. Water potential ψ = ψs + ψp; pure water ψ = 0, solutions negative.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "ψ = ψs + ψp" },
          {
            name: "Key formula",
            statement: "Water moves high → low water potential",
          },
        ],
        workedExample: {
          problem:
            "A plant cell is placed in a concentrated salt solution. What happens?",
          figure: cellFigure({
            plant: true,
            caption:
              "Plasmolysis — water leaves the cell, membrane pulls away from the wall",
          }),
          solution:
            "Water leaves by osmosis (lower water potential inside); vacuole shrinks; membrane pulls away from wall → plasmolysis; cell becomes flaccid.",
        },
      },
      questions: [
        {
          id: "edialbio-osm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Water moves by osmosis from which solution to which?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Against the gradient" },
              { id: "b", text: "High solute → low solute only" },
              { id: "c", text: "Dilute → concentrated" },
              { id: "d", text: "Concentrated → dilute" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Osmosis",
                statement: "Water moves down its water potential gradient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water moves toward higher solute concentration (lower water potential).",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dilute → concentrated",
          },
        },
        {
          id: "edialbio-osm-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe what happens to an animal cell placed in a hypotonic solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hypotonic",
                statement: "Outside water potential higher → water enters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water enters cell by osmosis (outside is more dilute).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cell swells as vacuole/cytoplasm expands.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "No cell wall → cell bursts (haemolysis in red blood cells).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Water enters → cell swells and may burst",
            commonErrors: ["Confusing hypotonic/hypertonic."],
          },
        },
        {
          id: "edialbio-osm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a plant cell becomes turgid rather than bursting in a hypotonic solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cell wall",
                statement: "Rigid wall resists expansion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water enters by osmosis as outside solution is dilute.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vacuole and cytoplasm swell, pushing membrane against cell wall.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cell wall is rigid and fully permeable — cannot burst.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Result: turgid cell supporting plant tissues.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cell wall prevents bursting → turgor",
            commonErrors: ["Saying wall is impermeable."],
          },
        },
        {
          id: "edialbio-osm-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare diffusion and osmosis.",
          figure: compareTables(
            {
              title: "Diffusion",
              columns: ["Feature", "Diffusion"],
              rows: [
                ["What moves", "Solute particles"],
                ["Direction", "Down concentration gradient"],
                ["Membrane needed", "No (can occur in open space)"],
                ["Energy", "None (passive)"],
                ["Example", "O₂ into blood in lungs"],
              ],
            },
            {
              title: "Osmosis",
              columns: ["Feature", "Osmosis"],
              rows: [
                ["What moves", "Water (solvent)"],
                ["Direction", "Down water potential gradient"],
                ["Membrane needed", "Yes — partially permeable"],
                ["Energy", "None (passive)"],
                ["Example", "Water uptake by root hairs"],
              ],
            },
            { caption: "Diffusion vs osmosis" },
          ),
          parts: [
            { label: "a", prompt: "Define each process.", marks: 3 },
            {
              label: "b",
              prompt: "Compare direction and membrane requirements.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one biological example of each.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion vs osmosis",
                statement: "Solute vs solvent movement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Diffusion: net movement of solute particles down concentration gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Osmosis: net movement of water across partially permeable membrane down water potential gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both passive, no energy required.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Diffusion can occur in open space or across membranes; osmosis requires partially permeable membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Osmosis moves solvent (water); diffusion usually solute.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both down gradients.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Diffusion example: gas exchange in lungs / absorption of glucose.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Osmosis example: water uptake by root hairs / kidney tubule.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Second valid example each.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "Diffusion: solute; osmosis: water across PPM",
            commonErrors: [
              "Saying osmosis needs a membrane for diffusion too.",
            ],
          },
        },
      ],
    },
    {
      id: "edialbio-u2-active",
      title: "Active transport and bulk transport",
      skill:
        "Explain active transport and endo/exocytosis and their roles in cells.",
      lesson: {
        sections: [
          {
            heading: "Active transport",
            figure: activeTransportFigure(
              "Active transport — carrier proteins pump solute against the gradient using ATP",
            ),
            body: "Movement of substances against their concentration gradient, powered by ATP via carrier proteins. Example: sodium-potassium pump in nerve cells; root hair cells absorb mineral ions from soil where they are less concentrated than inside the cell.",
          },
          {
            heading: "Bulk transport",
            figure: processFigure(
              [
                { title: "Endocytosis", subtitle: "membrane engulfs material", icon: "arrow-right" },
                { title: "Phagocytosis", subtitle: "solids — e.g. pathogens", icon: "circle-dot" },
                { title: "Pinocytosis", subtitle: "fluid droplets", icon: "droplets" },
                { title: "Exocytosis", subtitle: "vesicle fuses, contents released", icon: "check-circle" },
              ],
              { layout: "row", caption: "Bulk transport across the membrane" },
            ),
            body: "Endocytosis: membrane invaginates to engulf particles — phagocytosis (solids, e.g. white blood cells engulfing pathogens) and pinocytosis (fluids). Exocytosis: vesicles fuse with membrane to secrete substances (e.g. digestive enzymes, neurotransmitters).",
          },
          {
            heading: "Facilitated diffusion",
            figure: labeledFigure(
              { width: 480, height: 280 },
              [
                { t: "rect", x: 200, y: 40, w: 80, h: 200, fill: "url(#g-slate)", stroke: "#334155", strokeWidth: 3 },
                { t: "path", d: "M 210 90 L 270 90 L 270 190 L 210 190 Z", fill: "url(#g-violet)", stroke: "#6d28d9", strokeWidth: 2 },
                { t: "path", d: "M 210 130 L 270 130 L 270 150 L 210 150 Z", fill: "#0e7490" },
                { t: "circle", cx: 120, cy: 140, r: 18, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
                { t: "circle", cx: 360, cy: 140, r: 18, fill: "url(#g-amber)", stroke: "#b45309", strokeWidth: 2 },
                { t: "line", x1: 138, y1: 140, x2: 205, y2: 140, stroke: "#b45309", strokeWidth: 3 },
                { t: "line", x1: 275, y1: 140, x2: 342, y2: 140, stroke: "#b45309", strokeWidth: 3 },
              ],
              [
                { text: "Glucose (polar, large)", at: [40, 220], target: [120, 140] },
                { text: "Channel / carrier protein", at: [320, 40], target: [240, 120] },
                { text: "Membrane", at: [240, 260], target: [240, 240], anchor: "middle" },
                { text: "Down gradient — no ATP", at: [120, 60], target: [150, 140] },
              ],
              { caption: "Facilitated diffusion — protein pathway, still passive" },
            ),
            body: "Large/polar molecules (glucose, ions) cross membranes via channel or carrier proteins down their gradient — no ATP needed, still 'downhill'.",
          },
        ],
        keyFormulas: [
          {
            name: "Active transport",
            statement: "ATP → ADP + Pi powers carriers",
          },
        ],
        workedExample: {
          problem:
            "Why must root hair cells use active transport for some mineral ions?",
          figure: rootHairCellFigure(
            "Root hair cells absorb mineral ions against the concentration gradient",
          ),
          solution:
            "Ions may be less concentrated in soil water than in the cell sap; moving them in requires energy against the gradient — ATP-powered carriers do this.",
        },
      },
      questions: [
        {
          id: "edialbio-active-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Active transport moves substances in which direction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only gases" },
              { id: "b", text: "Down the gradient" },
              { id: "c", text: "Against the gradient" },
              { id: "d", text: "Only water" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active transport",
                statement: "Against gradient, requires ATP.",
              },
            ],
            steps: [
              {
                reasoning: "Requires energy from ATP.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Against the gradient",
          },
        },
        {
          id: "edialbio-active-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between phagocytosis and pinocytosis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endocytosis",
                statement: "Engulfing material by membrane invagination.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Phagocytosis: engulfs solid particles (e.g. pathogens by white blood cells).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Pinocytosis: engulfs droplets of extracellular fluid.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Both are forms of endocytosis forming vesicles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Phagocytosis: solids; pinocytosis: fluids",
            commonErrors: ["Reversing the two."],
          },
        },
        {
          id: "edialbio-active-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why carrier proteins are needed for facilitated diffusion of glucose.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Facilitated diffusion",
                statement: "Polar/large molecules need protein channels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Glucose is polar and too large to cross the hydrophobic membrane core by simple diffusion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Carrier/channel proteins provide a hydrophilic pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Movement is still down the concentration gradient — no ATP needed.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Glucose needs protein pathway; still passive",
            commonErrors: ["Calling it active transport."],
          },
        },
        {
          id: "edialbio-active-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare active transport with facilitated diffusion.",
          figure: compareTables(
            {
              title: "Active transport",
              columns: ["Feature", "Active transport"],
              rows: [
                ["Direction", "Against concentration gradient"],
                ["Energy", "ATP required"],
                ["Proteins", "Carrier/pump proteins"],
                ["Example", "Na⁺/K⁺ pump; root hair mineral uptake"],
              ],
            },
            {
              title: "Facilitated diffusion",
              columns: ["Feature", "Facilitated diffusion"],
              rows: [
                ["Direction", "Down concentration gradient"],
                ["Energy", "No ATP (passive)"],
                ["Proteins", "Channel / carrier proteins"],
                ["Example", "Glucose uptake via GLUT carriers"],
              ],
            },
            { caption: "Active transport vs facilitated diffusion" },
          ),
          parts: [
            { label: "a", prompt: "Define both processes.", marks: 3 },
            {
              label: "b",
              prompt: "Compare energy requirement and direction.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one example of each in the human body.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "AT vs facilitated",
                statement: "ATP vs no ATP; up vs down gradient.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Active transport: movement against gradient via ATP-powered carriers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Facilitated diffusion: movement down gradient via channel/carrier proteins.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both use membrane proteins.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Active transport requires ATP; facilitated does not.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "AT goes against gradient; FD down gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Consequence: FD saturates at high rate limit; AT can concentrate substances.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "AT example: Na⁺/K⁺ pump in neurons; root hair mineral uptake.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "FD example: glucose uptake by cells via GLUT carriers.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Second valid example each.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "AT: ATP + against gradient; FD: no ATP + down gradient",
            commonErrors: ["Saying FD needs energy."],
          },
        },
        {
          id: "edialbio-active-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Potato cylinders were placed in sucrose solutions of different concentrations and left for 30 minutes. The table shows the percentage change in mass. (a) Identify the approximate concentration of the cell sap of the potato tissue. (b) Explain your answer in terms of water potential and osmosis. (c) Predict the appearance of a cylinder placed in 0.4 mol dm⁻³ sucrose and justify it.",
          figure: acctTable(
            ["Sucrose concentration (mol dm⁻³)", "Percentage change in mass"],
            [
              ["0.0 (distilled water)", "+18.5"],
              ["0.2", "+6.2"],
              ["0.3", "0.0"],
              ["0.4", "−5.4"],
              ["0.6", "−14.8"],
            ],
            { title: "Osmosis in potato cylinders", caption: "Mass change after 30 min" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmosis",
                statement: "Water moves from higher to lower water potential until equilibrium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cell sap ≈ 0.3 mol dm⁻³ — the only concentration giving 0.0% mass change (isotonic).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At isotonic concentration the water potential inside equals outside → no net water movement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Below 0.3 mol dm⁻³ water enters (mass increases); above it water leaves (mass decreases) — consistent with osmosis down the water potential gradient.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "In 0.4 mol dm⁻³ the cylinder loses mass: external water potential is lower → water leaves → flaccid/plasmolysed cells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cell sap ≈ 0.3 mol dm⁻³; 0.4 mol dm⁻³ is hypertonic so the cylinder loses water",
            commonErrors: ["Reading the sign backwards; ignoring the zero-change row."],
          },
        },
      ],
    },
  ],
};

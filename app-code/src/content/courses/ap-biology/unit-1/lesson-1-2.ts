import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  activeTransportFigure,
  apBioBilayerFigure,
  compareTables,
  osmosisFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "apbio-u1-lesson-1-2",
  code: "1-2",
  title: "Cell Structure and Membrane Transport",
  goal: "I CAN compare prokaryotic and eukaryotic cells and describe membrane transport mechanisms.",
  standards: ["CELL-1"],
  vocabulary: [
    {
      term: "Prokaryote",
      definition:
        "Cell without a nucleus or membrane-bound organelles (bacteria, archaea).",
    },
    {
      term: "Eukaryote",
      definition:
        "Cell with a nucleus and membrane-bound organelles (protists, fungi, plants, animals).",
    },
    {
      term: "Selectively permeable",
      definition: "Membrane allows some substances to pass but not others.",
    },
    {
      term: "Passive transport",
      definition:
        "Movement down the concentration gradient without energy: diffusion, osmosis, facilitated diffusion.",
    },
    {
      term: "Active transport",
      definition:
        "Movement against the gradient using energy, e.g., the sodium-potassium pump.",
    },
  ],
  concepts: [
    {
      id: "apbio-u1-cell-structure",
      title: "Cells and transport",
      skill: "Compare cell types and classify transport across membranes.",
      lesson: {
        sections: [
          {
            heading: "Cell organization",
            figure: compareTables(
              {
                title: "Prokaryote",
                columns: ["Feature", "Present?"],
                rows: [
                  ["Nucleus", "No — DNA in nucleoid"],
                  ["Membrane-bound organelles", "No"],
                  ["Cell wall", "Yes (peptidoglycan)"],
                  ["Size", "~1–5 µm"],
                  ["Examples", "bacteria, archaea"],
                ],
              },
              {
                title: "Eukaryote",
                columns: ["Feature", "Present?"],
                rows: [
                  ["Nucleus", "Yes — membrane-bound"],
                  ["Membrane-bound organelles", "Yes (mito, ER, Golgi…)"],
                  ["Cell wall", "Plants/fungi only"],
                  ["Size", "~10–100 µm"],
                  ["Examples", "protists, fungi, plants, animals"],
                ],
              },
              { caption: "Prokaryotic vs eukaryotic cell organization" },
            ),
            body: "Prokaryotes lack a nucleus — DNA floats in the nucleoid — and have no membrane-bound organelles. Eukaryotes compartmentalize functions: nucleus (DNA), mitochondria (respiration), chloroplasts (photosynthesis in plants/algae), ER and Golgi (protein processing).",
          },
          {
            heading: "Transport across membranes",
            figure: apBioBilayerFigure({
              proteins: ["channel", "carrier", "pump"],
              caption:
                "Selectively permeable bilayer with channel, carrier and pump proteins",
            }),
            body: "The phospholipid bilayer is selectively permeable. **Passive** transport (diffusion, osmosis, facilitated diffusion through channel/carrier proteins) moves down gradients without ATP. **Active** transport (pumps, endocytosis, exocytosis) moves against gradients using energy.",
          },
        ],
        keyFormulas: [
          {
            name: "Diffusion",
            statement: "Net movement from high to low concentration",
          },
          {
            name: "Osmosis",
            statement:
              "Diffusion of water across a selectively permeable membrane",
          },
        ],
        workedExample: {
          problem:
            "A cell is placed in a hypertonic solution. What happens and why?",
          figure: osmosisFigure(
            "Hypertonic surroundings — water leaves the cell by osmosis",
          ),
          solution:
            "Hypertonic = higher solute concentration outside. Water leaves the cell by osmosis, so the cell shrinks (crenates in animal cells, plasmolyzes in plant cells).",
        },
      },
      questions: [
        {
          id: "apbio-u1-cell-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which cell type has membrane-bound organelles?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Prokaryote",
              },
              {
                id: "b",
                text: "Eukaryote",
              },
              {
                id: "c",
                text: "Both equally",
              },
              {
                id: "d",
                text: "Neither",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eukaryote",
                statement: "Membrane-bound nucleus and organelles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Eukaryotes have a true nucleus and organelles; prokaryotes do not.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Eukaryote",
            commonErrors: ["Reversing the definitions of pro- and eukaryote."],
          },
        },
        {
          id: "apbio-u1-cell-structure-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Oxygen moving from alveoli into blood is an example of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "active transport",
              },
              {
                id: "b",
                text: "simple diffusion",
              },
              {
                id: "c",
                text: "endocytosis",
              },
              {
                id: "d",
                text: "facilitated diffusion",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Diffusion",
                statement:
                  "Small nonpolar molecules cross membranes down their gradient without help.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$O_2$ is small and nonpolar — it diffuses directly through the bilayer.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Simple diffusion",
            commonErrors: ["Overcomplicating with protein-mediated transport."],
          },
        },
        {
          id: "apbio-u1-cell-structure-q3",
          figure: activeTransportFigure(
            "Na⁺/K⁺ pump — ATP powers 3 Na⁺ out and 2 K⁺ in per cycle",
          ),
          difficulty: "core",
          totalMarks: 2,
          stem: "The sodium-potassium pump moves $3$ Na$^+$ out and $2$ K$^+$ in per cycle. How many ions move per cycle in total? Enter the number.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Ions",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "concept",
                name: "Pump stoichiometry",
                statement: "$3 + 2 = 5$ ions per cycle.",
              },
            ],
            steps: [
              {
                reasoning: "$3 + 2 = 5$ ions moved per ATP-powered cycle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $5$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$5$",
            commonErrors: ["Subtracting instead of adding the ion counts."],
          },
        },
        {
          id: "apbio-u1-cell-structure-q4",
          figure: apBioBilayerFigure({
            proteins: ["channel", "carrier", "pump"],
            caption:
              "Channel/carrier proteins mediate facilitated diffusion; pumps use ATP for active transport",
          }),
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Distinguish between facilitated diffusion and active transport, giving one example of each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Facilitated diffusion",
                statement: "Protein-mediated, down gradient, no energy.",
              },
              {
                kind: "definition",
                name: "Active transport",
                statement: "Against gradient, requires energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Facilitated diffusion uses channel/carrier proteins but moves WITH the gradient — no ATP needed. Example: glucose entering cells via GLUT transporters.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Active transport moves AGAINST the gradient using energy. Example: sodium-potassium pump using ATP.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both mechanisms correctly contrasted.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Facilitated = with gradient/no ATP; active = against gradient/ATP",
            commonErrors: ["Saying facilitated diffusion requires energy."],
          },
        },
        {
          id: "apbio-u1-cell-structure-q5",
          figure: acctTable(
            ["Solution", "Solute outside vs inside cell", "Water movement", "Cell mass change"],
            [
              ["Distilled water", "much lower outside", "into cell", "+40% (cells lyse)"],
              ["0.9% NaCl", "equal inside and out", "balanced", "~0%"],
              ["5% NaCl", "higher outside", "out of cell", "−35% (cells crenate)"],
            ],
            {
              title: "Red blood cells in three solutions",
              caption:
                "Osmosis drives water toward the higher solute concentration",
            },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Red blood cells were placed in distilled water, 0.9% NaCl, and 5% NaCl (results in the table).\n\n(a) Name each solution as hypotonic, isotonic, or hypertonic relative to the cell.\n\n(b) Explain the mass change in the distilled-water tube using osmosis.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tonicity",
                statement:
                  "Hypotonic = lower solute outside; isotonic = equal; hypertonic = higher outside.",
              },
              {
                kind: "concept",
                name: "Osmosis",
                statement: "Water moves toward higher solute concentration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distilled water has almost no solute → hypotonic; 0.9% NaCl matches the cell → isotonic; 5% NaCl has more solute → hypertonic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In hypotonic solution, solute concentration is higher INSIDE the cell, so water enters by osmosis down its water-potential gradient — cells swell and lyse (+40%).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In hypertonic solution water leaves, so cells shrink and crenate (−35%); in isotonic solution net water movement is zero (~0%).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Correctly links water direction to solute gradient in all three tubes.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Hypotonic / isotonic / hypertonic; water enters hypotonic cells and leaves hypertonic cells",
            commonErrors: [
              "Saying solute moves rather than water, or reversing the gradient direction.",
            ],
          },
        },
      ],
    },
  ],
};

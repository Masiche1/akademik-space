import type { Lesson } from "../../../types.ts";
import {
  cellFigure,
  compareTables,
  labeledFigure,
} from "../figures.ts";

export const lesson11: Lesson = {
  id: "bio11-u1-lesson-1-1",
  code: "1-1",
  title: "Cell Structure",
  goal: "I CAN identify cell structures and explain their functions.",
  standards: ["HS-LS1-1", "HS-LS1-2"],
  vocabulary: [
    { term: "Nucleus", definition: "Control center containing DNA." },
    { term: "Mitochondria", definition: "Powerhouse producing ATP." },
    { term: "Ribosome", definition: "Protein synthesis site." },
    { term: "Cell membrane", definition: "Controls what enters/exits." },
    { term: "Organelle", definition: "Specialized cell structure." },
  ],
  concepts: [
    {
      id: "bio11-u1-cell-structure",
      title: "Cell structure",
      skill: "Identify organelles and their functions.",
      lesson: {
        sections: [
          {
            heading: "Eukaryotic cells",
            figure: cellFigure({
              plant: true,
              caption:
                "Eukaryotic plant cell: nucleus, mitochondria, ribosomes and cell membrane are shared with animal cells.",
            }),
            body: "Plant and animal cells have a nucleus and membrane-bound organelles. The nucleus stores DNA and controls the cell. Mitochondria produce ATP (energy). Ribosomes build proteins. The cell membrane controls what enters and exits.",
          },
          {
            heading: "Plant vs animal",
            figure: compareTables(
              {
                title: "Plant cell",
                columns: ["Structure", "Present?"],
                rows: [
                  ["Cell wall", "yes"],
                  ["Chloroplasts", "yes"],
                  ["Large central vacuole", "yes"],
                  ["Centrioles", "no"],
                ],
              },
              {
                title: "Animal cell",
                columns: ["Structure", "Present?"],
                rows: [
                  ["Cell wall", "no"],
                  ["Chloroplasts", "no"],
                  ["Large central vacuole", "no — small vacuoles"],
                  ["Centrioles", "yes"],
                ],
              },
              {
                caption:
                  "Plant cells have a cell wall, chloroplasts and a large vacuole; animal cells have centrioles instead.",
              },
            ),
            body: "Plant cells have a cell wall, chloroplasts (photosynthesis) and a large central vacuole. Animal cells lack these but have centrioles. Both share nucleus, mitochondria, ribosomes and membrane.",
          },
        ],
        keyFormulas: [
          { name: "Nucleus", statement: "DNA + control." },
          { name: "Mitochondria", statement: "ATP energy." },
          { name: "Chloroplast", statement: "Photosynthesis (plants)." },
        ],
        workedExample: {
          problem: "Which organelle produces most of a cell's ATP?",
          figure: cellFigure({
            plant: false,
            caption:
              "Animal cell: the mitochondria (labelled) are the site of cellular respiration and ATP production.",
          }),
          solution:
            "Mitochondria — cellular respiration occurs there, generating ATP.",
        },
      },
      questions: [
        {
          id: "bio11-u1-cell-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'powerhouse' of the cell is the ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "nucleus",
              },
              {
                id: "b",
                text: "ribosome",
              },
              {
                id: "c",
                text: "mitochondria",
              },
              {
                id: "d",
                text: "vacuole",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitochondria",
                statement: "Produces ATP energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mitochondria produce ATP through cellular respiration.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** mitochondria",
            commonErrors: ["Choosing the nucleus."],
          },
        },
        {
          id: "bio11-u1-cell-structure-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which structure is found ONLY in plant cells?",
          figure: cellFigure({
            plant: true,
            caption:
              "Plant cell — look for the structures that animal cells lack.",
          }),
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "nucleus",
              },
              {
                id: "b",
                text: "mitochondria",
              },
              {
                id: "c",
                text: "chloroplast",
              },
              {
                id: "d",
                text: "cell membrane",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chloroplast",
                statement: "Photosynthesis — plants only.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Chloroplasts are unique to plant cells (and algae).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** chloroplast",
            commonErrors: ["Choosing mitochondria which both have."],
          },
        },
        {
          id: "bio11-u1-cell-structure-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cell has 4 main organelles: nucleus, mitochondria, ribosomes, membrane. How many listed?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Organelles",
                answer: 4,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Count",
                statement: "Count organelles.",
              },
            ],
            steps: [
              {
                reasoning: "4 organelles.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$",
            commonErrors: ["Counting only membrane-bound ones."],
          },
        },
        {
          id: "bio11-u1-cell-structure-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Compare plant and animal cells: name two structures unique to plants and explain their functions.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cell wall",
                statement: "Support + protection.",
              },
              {
                kind: "definition",
                name: "Chloroplast",
                statement: "Photosynthesis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Plant cells have a cell wall (support/protection) and chloroplasts (photosynthesis); animal cells lack both.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both unique structures named with functions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Cell wall + chloroplasts unique to plants.**",
            commonErrors: ["Naming shared organelles."],
          },
        },
        {
          id: "bio11-u1-cell-structure-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a plant cell with four structures labelled A, B, C and D. Structure C is the site where most of the cell's ATP is produced.\n\n(a) Name structure C.\n(b) State the function of structure B.\n(c) Explain why a root hair cell, which has no chloroplasts, cannot make its own glucose by photosynthesis.",
          figure: labeledFigure(
            { width: 640, height: 480 },
            [
              {
                t: "rect",
                x: 40,
                y: 40,
                w: 560,
                h: 400,
                rx: 40,
                fill: "url(#g-green)",
                stroke: "#166534",
                strokeWidth: 6,
              },
              {
                t: "ellipse",
                cx: 480,
                cy: 140,
                rx: 48,
                ry: 48,
                fill: "url(#g-violet)",
                stroke: "#6d28d9",
                strokeWidth: 2,
              },
              {
                t: "ellipse",
                cx: 200,
                cy: 140,
                rx: 42,
                ry: 26,
                fill: "url(#g-lime)",
                stroke: "#4d7c0f",
                strokeWidth: 1.5,
              },
              {
                t: "ellipse",
                cx: 400,
                cy: 330,
                rx: 32,
                ry: 17,
                fill: "url(#g-rose)",
                stroke: "#be123c",
                strokeWidth: 1.5,
              },
              {
                t: "ellipse",
                cx: 300,
                cy: 260,
                rx: 190,
                ry: 140,
                fill: "url(#g-cyan)",
                stroke: "#0891b2",
                strokeWidth: 2,
                opacity: 0.5,
              },
            ],
            [
              { text: "A", at: [480, 140], anchor: "middle" },
              { text: "B", at: [200, 140], anchor: "middle" },
              { text: "C", at: [400, 330], anchor: "middle" },
              { text: "D", at: [330, 60], anchor: "middle" },
            ],
            {
              caption:
                "Lettered plant cell: A nucleus, B chloroplast, C mitochondrion, D cell wall.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitochondrion",
                statement: "Site of cellular respiration; produces most of the cell's ATP.",
              },
              {
                kind: "definition",
                name: "Chloroplast",
                statement: "Site of photosynthesis in plant cells.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Structure C is the mitochondrion — the organelle where cellular respiration generates ATP.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Structure B is a chloroplast; its function is to carry out photosynthesis, converting light energy into glucose.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Photosynthesis requires chloroplasts containing chlorophyll. A root hair cell is underground, receives no light, and lacks chloroplasts, so it cannot synthesise glucose and must obtain sugars from the plant.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) Mitochondrion (b) Photosynthesis (c) No chloroplasts/light, so no photosynthesis.",
            commonErrors: [
              "Naming structure B as the nucleus or vacuole.",
              "Saying root hair cells 'breathe' instead of obtaining glucose from the plant.",
            ],
            examinerNote:
              "B1 for mitochondrion. B1 for chloroplast + photosynthesis. R1 for linking missing chloroplasts/light to no glucose production.",
          },
        },
      ],
    },
  ],
};

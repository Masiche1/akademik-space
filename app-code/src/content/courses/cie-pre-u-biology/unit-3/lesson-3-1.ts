import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  activeTransportFigure,
  cellCycleFigure,
  diffusionFigure,
  membraneFigure,
  osmosisFigure,
  processFigure,
  replicatedChromosomeFigure,
} from "../figures.ts";

export const lesson31: Lesson = {
  id: "cipub-u3-lesson-3-1",
  code: "3-1",
  title: "Cell biology in depth",
  goal: "I CAN explain cell structure, membrane transport, cell division and organelle function in depth.",
  standards: [
    "Cambridge Pre-U Biology 9769",
    "Paper 1: Core topics — cell biology",
  ],
  vocabulary: [
    {
      term: "Plasma membrane",
      definition:
        "Phospholipid bilayer with proteins — controls what enters/leaves cell.",
    },
    {
      term: "Fluid mosaic model",
      definition:
        "Membrane model — proteins float in fluid phospholipid bilayer.",
    },
    {
      term: "Diffusion",
      definition: "Net movement of particles from high to low concentration.",
    },
    {
      term: "Osmosis",
      definition: "Diffusion of water across partially permeable membrane.",
    },
    {
      term: "Active transport",
      definition: "Movement against concentration gradient using ATP energy.",
    },
    {
      term: "Endocytosis",
      definition: "Cell membrane engulfs material — phagocytosis, pinocytosis.",
    },
    {
      term: "Exocytosis",
      definition: "Vesicle fuses with membrane to release contents.",
    },
    {
      term: "Mitosis",
      definition: "Cell division producing two identical diploid cells.",
    },
    {
      term: "Meiosis",
      definition: "Cell division producing four haploid gametes.",
    },
    {
      term: "Cytokinesis",
      definition: "Cytoplasm division after nuclear division.",
    },
    {
      term: "Chromosome",
      definition: "Condensed DNA + proteins — carries genetic information.",
    },
    {
      term: "Centromere",
      definition: "Point where sister chromatids join.",
    },
  ],
  concepts: [
    {
      id: "cipub-u3-membrane",
      title: "Cell membrane transport",
      skill:
        "Explain diffusion, osmosis, active transport and bulk transport across membranes.",
      lesson: {
        sections: [
          {
            heading: "Membrane structure",
            figure: membraneFigure(),
            body: "**Fluid mosaic model**: phospholipid bilayer with embedded proteins — membrane is fluid (components move) and mosaic (proteins scattered). **Phospholipids**: hydrophilic heads, hydrophobic tails — form bilayer. **Proteins**: channel proteins (pores), carrier proteins (transport), glycoproteins (recognition). **Cholesterol**: stabilises membrane, affects fluidity.",
          },
          {
            heading: "Passive transport",
            figure: diffusionFigure(),
            body: "**Diffusion**: net movement from high to low concentration — no energy needed. Factors: concentration gradient, temperature, surface area, distance. **Osmosis**: diffusion of water across partially permeable membrane — from high water potential to low. **Facilitated diffusion**: uses channel/carrier proteins — still passive (no ATP).",
          },
          {
            heading: "Active and bulk transport",
            figure: activeTransportFigure(),
            body: "**Active transport**: movement against concentration gradient — needs ATP and carrier proteins. Example: sodium-potassium pump, mineral uptake in roots. **Endocytosis**: membrane engulfs material — phagocytosis (solids), pinocytosis (liquids). **Exocytosis**: vesicle fuses with membrane to release contents — secretion, neurotransmitters.",
          },
        ],
        keyFormulas: [
          {
            name: "Diffusion",
            statement: "High → low concentration · no energy",
          },
          {
            name: "Osmosis",
            statement: "Water across partially permeable membrane",
          },
          {
            name: "Active transport",
            statement: "Against gradient · needs ATP",
          },
          {
            name: "Bulk transport",
            statement: "Endocytosis (in) · exocytosis (out)",
          },
        ],
        workedExample: {
          problem: "Why does active transport need ATP?",
          figure: activeTransportFigure(
            "Carrier protein pumps solute against its gradient using ATP",
          ),
          solution:
            "Moving against concentration gradient requires energy — ATP powers carrier proteins.",
        },
      },
      questions: [
        {
          id: "cipub-u3-mem-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The fluid mosaic model describes the cell membrane as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Protein only" },
              {
                id: "b",
                text: "Fluid phospholipid bilayer with embedded proteins",
              },
              { id: "c", text: "Solid wall" },
              { id: "d", text: "Lipid only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fluid mosaic",
                statement: "Fluid bilayer + embedded proteins.",
              },
            ],
            steps: [
              {
                reasoning: "Fluid mosaic = fluid bilayer + proteins.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Fluid bilayer + proteins.",
          },
        },
        {
          id: "cipub-u3-mem-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Phospholipids in the membrane have:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only hydrophobic" },
              { id: "b", text: "Hydrophilic heads and hydrophobic tails" },
              { id: "c", text: "No polarity" },
              { id: "d", text: "Only hydrophilic" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phospholipid",
                statement: "Hydrophilic heads, hydrophobic tails.",
              },
            ],
            steps: [
              {
                reasoning: "Phospholipid = polar structure.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Hydrophilic heads, hydrophobic tails.",
          },
        },
        {
          id: "cipub-u3-mem-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Diffusion is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Net movement from high to low concentration" },
              { id: "b", text: "Water movement" },
              { id: "c", text: "Movement against gradient" },
              { id: "d", text: "Active transport" },
            ],
            correctChoiceId: "a",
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
                reasoning: "Diffusion = down gradient.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) High to low concentration.",
          },
        },
        {
          id: "cipub-u3-mem-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Osmosis is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Diffusion of water across partially permeable membrane",
              },
              { id: "b", text: "Active transport" },
              { id: "c", text: "Endocytosis" },
              { id: "d", text: "Diffusion of solutes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Osmosis",
                statement: "Water across partially permeable membrane.",
              },
            ],
            steps: [
              {
                reasoning: "Osmosis = water diffusion.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Water diffusion.",
          },
        },
        {
          id: "cipub-u3-mem-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Active transport requires:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only osmosis" },
              { id: "b", text: "No energy" },
              { id: "c", text: "Only diffusion" },
              { id: "d", text: "ATP energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active transport",
                statement: "Needs ATP.",
              },
            ],
            steps: [
              {
                reasoning: "Active = needs ATP.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) ATP energy.",
          },
        },
        {
          id: "cipub-u3-mem-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Endocytosis is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Membrane engulfs material into cell" },
              { id: "b", text: "Diffusion" },
              { id: "c", text: "Material released" },
              { id: "d", text: "Osmosis" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Endocytosis",
                statement: "Engulfs material in.",
              },
            ],
            steps: [
              {
                reasoning: "Endocytosis = into cell.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Engulfs material in.",
          },
        },
        {
          id: "cipub-u3-mem-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Exocytosis is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Vesicle fuses with membrane to release contents",
              },
              { id: "b", text: "Osmosis" },
              { id: "c", text: "Material engulfed" },
              { id: "d", text: "Diffusion" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Exocytosis",
                statement: "Vesicle releases out.",
              },
            ],
            steps: [
              {
                reasoning: "Exocytosis = out of cell.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Vesicle releases out.",
          },
        },
        {
          id: "cipub-u3-mem-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Channel proteins in the membrane:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stabilise membrane" },
              { id: "b", text: "Carry molecules" },
              { id: "c", text: "Recognise cells" },
              { id: "d", text: "Form pores for specific molecules" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Channel protein",
                statement: "Forms pores.",
              },
            ],
            steps: [
              {
                reasoning: "Channel = pores.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Form pores.",
          },
        },
        {
          id: "cipub-u3-mem-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Carrier proteins in the membrane:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bind and transport specific molecules" },
              { id: "b", text: "Stabilise" },
              { id: "c", text: "Form pores" },
              { id: "d", text: "Recognise cells" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carrier protein",
                statement: "Binds and transports.",
              },
            ],
            steps: [
              {
                reasoning: "Carrier = binds/transports.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Bind and transport.",
          },
        },
        {
          id: "cipub-u3-mem-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Facilitated diffusion uses:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Active transport" },
              { id: "b", text: "Endocytosis" },
              { id: "c", text: "Channel or carrier proteins — still passive" },
              { id: "d", text: "ATP" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Facilitated diffusion",
                statement: "Uses proteins, still passive.",
              },
            ],
            steps: [
              {
                reasoning: "Facilitated = proteins, passive.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Proteins, still passive.",
          },
        },
        {
          id: "cipub-u3-mem-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Factors affecting diffusion rate include:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only pressure" },
              {
                id: "b",
                text: "Concentration gradient, temperature, surface area",
              },
              { id: "c", text: "Only concentration" },
              { id: "d", text: "Only temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion factors",
                statement: "Gradient, temperature, area.",
              },
            ],
            steps: [
              {
                reasoning: "Multiple factors.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Gradient, temperature, area.",
          },
        },
        {
          id: "cipub-u3-mem-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Water potential refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water pressure" },
              { id: "b", text: "Amount of water" },
              { id: "c", text: "Water temperature" },
              { id: "d", text: "Potential energy of water in a system" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Water potential",
                statement: "Energy of water in system.",
              },
            ],
            steps: [
              {
                reasoning: "Water potential = energy.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Energy of water.",
          },
        },
        {
          id: "cipub-u3-mem-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cell placed in a hypotonic solution will:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lose water and shrink" },
              { id: "b", text: "Stay same" },
              { id: "c", text: "Gain water and swell" },
              { id: "d", text: "Burst immediately" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hypotonic",
                statement: "Higher water potential outside → water enters.",
              },
            ],
            steps: [
              {
                reasoning: "Hypotonic = water enters.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Gain water, swell.",
          },
        },
        {
          id: "cipub-u3-mem-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cell placed in a hypertonic solution will:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lose water and shrink (plasmolysis)" },
              { id: "b", text: "Stay same" },
              { id: "c", text: "Burst" },
              { id: "d", text: "Gain water" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hypertonic",
                statement: "Water leaves → plasmolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Hypertonic = water leaves.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Lose water, plasmolysis.",
          },
        },
        {
          id: "cipub-u3-mem-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Plasmolysis occurs when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cell gains water" },
              {
                id: "b",
                text: "Plant cell loses water in hypertonic solution",
              },
              { id: "c", text: "Cell divides" },
              { id: "d", text: "Cell dies" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plasmolysis",
                statement: "Water loss in hypertonic.",
              },
            ],
            steps: [
              {
                reasoning: "Plasmolysis = water loss.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Water loss in hypertonic.",
          },
        },
        {
          id: "cipub-u3-mem-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Turgor pressure in plant cells results from:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Active transport" },
              { id: "b", text: "Water entering cell against cell wall" },
              { id: "c", text: "Water leaving" },
              { id: "d", text: "Cell division" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Turgor pressure",
                statement: "Water pressure against cell wall.",
              },
            ],
            steps: [
              {
                reasoning: "Turgor = water pressure.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Water pressure against wall.",
          },
        },
        {
          id: "cipub-u3-mem-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "The sodium-potassium pump is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Osmosis" },
              { id: "b", text: "Diffusion" },
              { id: "c", text: "Active transport" },
              { id: "d", text: "Endocytosis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Na/K pump",
                statement: "Active transport example.",
              },
            ],
            steps: [
              {
                reasoning: "Na/K pump = active transport.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Active transport.",
          },
        },
        {
          id: "cipub-u3-mem-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "Phagocytosis is a type of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Endocytosis — engulfing solids" },
              { id: "b", text: "Osmosis" },
              { id: "c", text: "Diffusion" },
              { id: "d", text: "Exocytosis" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phagocytosis",
                statement: "Endocytosis of solids.",
              },
            ],
            steps: [
              {
                reasoning: "Phagocytosis = solids in.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Endocytosis of solids.",
          },
        },
        {
          id: "cipub-u3-mem-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "Pinocytosis is a type of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Exocytosis" },
              { id: "b", text: "Osmosis" },
              { id: "c", text: "Diffusion" },
              { id: "d", text: "Endocytosis — engulfing liquids" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pinocytosis",
                statement: "Endocytosis of liquids.",
              },
            ],
            steps: [
              {
                reasoning: "Pinocytosis = liquids in.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Endocytosis of liquids.",
          },
        },
        {
          id: "cipub-u3-mem-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between diffusion and osmosis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion vs osmosis",
                statement: "Solutes vs water.",
              },
            ],
            steps: [
              {
                reasoning: "Diffusion: movement of solutes/particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Osmosis: movement of water specifically.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Diffusion = solutes; osmosis = water.",
          },
        },
        {
          id: "cipub-u3-mem-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two factors affecting diffusion rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffusion factors",
                statement: "Gradient, temperature, area, distance.",
              },
            ],
            steps: [
              {
                reasoning: "Concentration gradient and temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Surface area and distance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gradient, temperature, surface area, distance.",
          },
        },
        {
          id: "cipub-u3-mem-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why active transport is necessary for some substances.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Active transport need",
                statement: "Against gradient requires energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Some substances need to move against concentration gradient.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diffusion/osmosis can't achieve this — passive only.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Active transport uses ATP to power carrier proteins.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Against gradient needs ATP-powered carriers.",
          },
        },
        {
          id: "cipub-u3-mem-q23",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A plant root absorbs minerals from soil. Explain the transport mechanism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Mineral uptake",
                statement: "Active transport needed.",
              },
            ],
            steps: [
              {
                reasoning: "Mineral ions often at lower concentration in soil.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Root cells use active transport — ATP + carrier proteins.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moves ions against gradient into root cells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Then transported via xylem to rest of plant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Active transport against gradient → xylem transport.",
          },
        },
        {
          id: "cipub-u3-mem-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "Glycoproteins in the membrane function in:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transport" },
              { id: "b", text: "Stabilisation" },
              { id: "c", text: "Cell recognition" },
              { id: "d", text: "Energy production" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Glycoprotein",
                statement: "Cell recognition.",
              },
            ],
            steps: [
              {
                reasoning: "Glycoprotein = recognition.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Cell recognition.",
          },
        },
        {
          id: "cipub-u3-mem-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the role of cholesterol in the membrane?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cholesterol role",
                statement: "Stabilises membrane fluidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stabilises membrane — prevents too fluid or too rigid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Affects fluidity — important at different temperatures.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Stabilises fluidity — prevents extremes.",
          },
        },
        {
          id: "cipub-u3-mem-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how exocytosis works.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exocytosis mechanism",
                statement: "Vesicle fuses with membrane.",
              },
            ],
            steps: [
              {
                reasoning: "Vesicle containing substance moves to membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vesicle membrane fuses with plasma membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Contents released outside cell — requires ATP.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Vesicle fuses → contents released → ATP needed.",
          },
        },
        {
          id: "cipub-u3-mem-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which transport requires ATP?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Osmosis" },
              { id: "b", text: "Facilitated diffusion" },
              { id: "c", text: "Diffusion" },
              { id: "d", text: "Active transport" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "ATP transport",
                statement: "Only active transport.",
              },
            ],
            steps: [
              {
                reasoning: "Active = ATP.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Active transport.",
          },
        },
        {
          id: "cipub-u3-mem-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the cell membrane described as 'fluid'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Membrane fluidity",
                statement: "Components can move.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Phospholipids and proteins can move within membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Allows membrane to change shape — endocytosis/exocytosis.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Components move — allows shape change.",
          },
        },
        {
          id: "cipub-u3-mem-q29",
          figure: osmosisFigure(
            "Red blood cell in distilled water — water enters by osmosis",
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A red blood cell is placed in distilled water. Predict and explain what happens.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Osmosis prediction",
                statement: "Hypotonic → water enters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Distilled water = hypotonic (higher water potential).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Water enters cell by osmosis.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No cell wall — cell swells and bursts (haemolysis).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Animal cells lack cell wall — can't withstand pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Water enters → cell bursts (no cell wall).",
          },
        },
        {
          id: "cipub-u3-mem-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the difference between phagocytosis and pinocytosis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Phago vs pino",
                statement: "Solids vs liquids.",
              },
            ],
            steps: [
              {
                reasoning: "Phagocytosis: engulfing solid particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pinocytosis: engulfing liquid droplets.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Phago = solids; pino = liquids.",
          },
        },
        {
          id: "cipub-u3-mem-q31",
          figure: membraneFigure({
            caption:
              "Fluid mosaic membrane — transport proteins span the bilayer",
          }),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows the fluid mosaic model of the plasma membrane. (a) Label the phospholipid bilayer, a channel protein and a carrier protein. (b) Explain why the membrane is described as 'fluid'. (c) A red blood cell is placed in distilled water and bursts. Identify which transport process occurred and explain the mechanism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fluid mosaic model",
                statement:
                  "Phospholipid bilayer with embedded proteins; lipids and proteins can move laterally.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Phospholipid bilayer = two layers of phospholipids; channel protein = pore allowing passive diffusion; carrier protein = binds and translocates specific molecules.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Phospholipids and proteins move laterally within the bilayer (fluidity), influenced by temperature and cholesterol content.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Osmosis — water moved by osmosis down its water potential gradient into the hypotonic cell, causing it to swell and burst (haemolysis).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bilayer/channel/carrier labelled; (b) lateral movement of components; (c) osmosis → haemolysis.",
            commonErrors: ["Saying 'diffusion of water' instead of osmosis."],
          },
        },
      ],
    },
    {
      id: "cipub-u3-division",
      title: "Cell division: mitosis and meiosis",
      skill: "Explain stages of mitosis and meiosis and their significance.",
      lesson: {
        sections: [
          {
            heading: "The cell cycle",
            figure: cellCycleFigure(),
            body: "**Interphase**: G1 (growth), S (DNA replication), G2 (preparation). **Mitosis**: nuclear division — prophase, metaphase, anaphase, telophase. **Cytokinesis**: cytoplasm divides. Cell cycle is tightly controlled — checkpoints prevent errors.",
          },
          {
            heading: "Mitosis stages",
            figure: replicatedChromosomeFigure(
              "Replicated chromosome — sister chromatids joined at the centromere",
            ),
            body: "**Prophase**: chromosomes condense, nuclear envelope breaks, spindle forms. **Metaphase**: chromosomes align at equator (metaphase plate), spindle fibres attach to centromeres. **Anaphase**: sister chromatids separate, pulled to opposite poles. **Telophase**: nuclear envelopes reform, chromosomes decondense. **Cytokinesis**: cell splits into two identical daughter cells.",
          },
          {
            heading: "Meiosis and significance",
            figure: processFigure(
              [
                {
                  title: "Prophase I",
                  subtitle: "crossing over between homologous chromatids",
                  icon: "repeat",
                },
                {
                  title: "Metaphase I",
                  subtitle: "homologous pairs align randomly",
                  icon: "git-branch",
                },
                {
                  title: "Anaphase I",
                  subtitle: "homologous chromosomes separate",
                  icon: "arrow-right",
                },
                {
                  title: "Meiosis II",
                  subtitle: "sister chromatids separate → 4 haploid cells",
                  icon: "check-circle",
                },
              ],
              { caption: "Meiosis I and II generate variation" },
            ),
            body: "**Meiosis**: two divisions (Meiosis I and II) producing four haploid cells. **Meiosis I**: homologous chromosomes separate — crossing over creates variation. **Meiosis II**: sister chromatids separate — like mitosis. Significance: produces gametes for sexual reproduction — genetic variation through independent assortment and crossing over.",
          },
        ],
        keyFormulas: [
          {
            name: "Mitosis result",
            statement: "Two identical diploid cells",
          },
          {
            name: "Meiosis result",
            statement: "Four different haploid cells",
          },
          {
            name: "Mitosis stages",
            statement: "Prophase → metaphase → anaphase → telophase",
          },
          {
            name: "Meiosis significance",
            statement: "Gametes + genetic variation",
          },
        ],
        workedExample: {
          problem: "Why does meiosis produce variation?",
          figure: processFigure(
            [
              {
                title: "Crossing over",
                subtitle: "prophase I — segments exchanged",
                icon: "repeat",
              },
              {
                title: "Independent assortment",
                subtitle: "metaphase I — random orientation",
                icon: "git-branch",
              },
              {
                title: "Random fertilisation",
                subtitle: "unique gamete combinations",
                icon: "check-circle",
              },
            ],
            { caption: "Sources of variation in meiosis" },
          ),
          solution:
            "Crossing over exchanges genetic material; independent assortment shuffles chromosomes — produces unique gametes.",
        },
      },
      questions: [
        {
          id: "cipub-u3-div-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Mitosis produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Different cells" },
              { id: "b", text: "Four haploid cells" },
              { id: "c", text: "Two identical diploid cells" },
              { id: "d", text: "One cell" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mitosis result",
                statement: "Two identical diploid.",
              },
            ],
            steps: [
              {
                reasoning: "Mitosis = identical diploid.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Two identical diploid.",
          },
        },
        {
          id: "cipub-u3-div-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Meiosis produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diploid cells" },
              { id: "b", text: "Two identical diploid" },
              { id: "c", text: "Four different haploid cells" },
              { id: "d", text: "One cell" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meiosis result",
                statement: "Four different haploid.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis = four haploid.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Four different haploid.",
          },
        },
        {
          id: "cipub-u3-div-q3",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Prophase of mitosis involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chromosomes align" },
              {
                id: "b",
                text: "Chromosomes condense, nuclear envelope breaks",
              },
              { id: "c", text: "Chromatids separate" },
              { id: "d", text: "Cell splits" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Prophase",
                statement: "Condensation, envelope breaks.",
              },
            ],
            steps: [
              {
                reasoning: "Prophase = condensation.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Condense, envelope breaks.",
          },
        },
        {
          id: "cipub-u3-div-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Metaphase of mitosis involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chromatids separate" },
              { id: "b", text: "Chromosomes align at equator" },
              { id: "c", text: "Chromosomes condense" },
              { id: "d", text: "Cell splits" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphase",
                statement: "Align at equator.",
              },
            ],
            steps: [
              {
                reasoning: "Metaphase = alignment.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Align at equator.",
          },
        },
        {
          id: "cipub-u3-div-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Anaphase of mitosis involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA replicates" },
              { id: "b", text: "Cell splits" },
              { id: "c", text: "Chromosomes align" },
              { id: "d", text: "Sister chromatids separate to opposite poles" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anaphase",
                statement: "Chromatids separate.",
              },
            ],
            steps: [
              {
                reasoning: "Anaphase = separation.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Chromatids separate.",
          },
        },
        {
          id: "cipub-u3-div-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Telophase of mitosis involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cell splits" },
              { id: "b", text: "Chromatids separate" },
              { id: "c", text: "Chromosomes align" },
              {
                id: "d",
                text: "Nuclear envelopes reform, chromosomes decondense",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Telophase",
                statement: "Envelopes reform.",
              },
            ],
            steps: [
              {
                reasoning: "Telophase = reform.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Envelopes reform.",
          },
        },
        {
          id: "cipub-u3-div-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Cytokinesis is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nuclear division" },
              { id: "b", text: "Division of cytoplasm after nuclear division" },
              { id: "c", text: "DNA replication" },
              { id: "d", text: "Chromosome condensation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cytokinesis",
                statement: "Cytoplasm division.",
              },
            ],
            steps: [
              {
                reasoning: "Cytokinesis = cytoplasm split.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Cytoplasm division.",
          },
        },
        {
          id: "cipub-u3-div-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Interphase includes:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only meiosis" },
              { id: "b", text: "Cytokinesis" },
              { id: "c", text: "G1, S, G2 phases" },
              { id: "d", text: "Only mitosis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interphase",
                statement: "G1, S, G2.",
              },
            ],
            steps: [
              {
                reasoning: "Interphase = G1/S/G2.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) G1, S, G2.",
          },
        },
        {
          id: "cipub-u3-div-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The S phase of interphase involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cell division" },
              { id: "b", text: "Cell growth" },
              { id: "c", text: "Protein synthesis" },
              { id: "d", text: "DNA replication" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "S phase",
                statement: "DNA replication.",
              },
            ],
            steps: [
              {
                reasoning: "S = DNA replication.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) DNA replication.",
          },
        },
        {
          id: "cipub-u3-div-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Crossing over occurs during:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mitosis" },
              { id: "b", text: "Interphase" },
              { id: "c", text: "Meiosis I prophase" },
              { id: "d", text: "Cytokinesis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Crossing over",
                statement: "Meiosis I prophase.",
              },
            ],
            steps: [
              {
                reasoning: "Crossing over = meiosis I.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Meiosis I prophase.",
          },
        },
        {
          id: "cipub-u3-div-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Independent assortment refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA replication" },
              { id: "b", text: "Chromosome condensation" },
              { id: "c", text: "Random arrangement of homologous chromosomes" },
              { id: "d", text: "Cell division" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Independent assortment",
                statement: "Random chromosome arrangement.",
              },
            ],
            steps: [
              {
                reasoning: "Independent = random arrangement.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Random arrangement.",
          },
        },
        {
          id: "cipub-u3-div-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A homologous chromosome pair consists of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Different genes" },
              { id: "b", text: "Identical chromosomes" },
              { id: "c", text: "One chromosome" },
              {
                id: "d",
                text: "Two chromosomes with same genes (one from each parent)",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Homologous pair",
                statement: "Same genes, one from each parent.",
              },
            ],
            steps: [
              {
                reasoning: "Homologous = same genes.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Same genes, one each parent.",
          },
        },
        {
          id: "cipub-u3-div-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "A centromere is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "End of chromosome" },
              { id: "b", text: "DNA sequence" },
              { id: "c", text: "Spindle fibre" },
              { id: "d", text: "Point where sister chromatids join" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centromere",
                statement: "Where chromatids join.",
              },
            ],
            steps: [
              {
                reasoning: "Centromere = join point.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Where chromatids join.",
          },
        },
        {
          id: "cipub-u3-div-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sister chromatids are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Homologous pairs" },
              { id: "b", text: "Identical copies of a chromosome" },
              { id: "c", text: "Gametes" },
              { id: "d", text: "Different chromosomes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sister chromatids",
                statement: "Identical copies.",
              },
            ],
            steps: [
              {
                reasoning: "Sister = identical.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Identical copies.",
          },
        },
        {
          id: "cipub-u3-div-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "The spindle apparatus is made of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "DNA" },
              { id: "b", text: "Proteins only" },
              { id: "c", text: "Actin" },
              { id: "d", text: "Microtubules" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spindle",
                statement: "Microtubules.",
              },
            ],
            steps: [
              {
                reasoning: "Spindle = microtubules.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Microtubules.",
          },
        },
        {
          id: "cipub-u3-div-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Meiosis I is called 'reductional' because:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It reduces chromosome number from diploid to haploid",
              },
              { id: "b", text: "It reduces protein" },
              { id: "c", text: "It reduces DNA" },
              { id: "d", text: "It reduces cell size" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reductional division",
                statement: "Diploid → haploid.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis I = reduction.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Diploid to haploid.",
          },
        },
        {
          id: "cipub-u3-div-q17",
          difficulty: "core",
          totalMarks: 1,
          stem: "Meiosis II is similar to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mitosis" },
              { id: "b", text: "Cytokinesis" },
              { id: "c", text: "Interphase" },
              { id: "d", text: "Meiosis I" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Meiosis II",
                statement: "Like mitosis — chromatids separate.",
              },
            ],
            steps: [
              {
                reasoning: "Meiosis II = mitosis-like.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Mitosis.",
          },
        },
        {
          id: "cipub-u3-div-q18",
          difficulty: "core",
          totalMarks: 1,
          stem: "A diploid cell has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Four sets" },
              { id: "b", text: "Two sets of chromosomes" },
              { id: "c", text: "One set" },
              { id: "d", text: "No chromosomes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diploid",
                statement: "Two chromosome sets.",
              },
            ],
            steps: [
              {
                reasoning: "Diploid = 2n.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Two sets.",
          },
        },
        {
          id: "cipub-u3-div-q19",
          difficulty: "core",
          totalMarks: 1,
          stem: "A haploid cell has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two sets" },
              { id: "b", text: "Four sets" },
              { id: "c", text: "No chromosomes" },
              { id: "d", text: "One set of chromosomes" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Haploid",
                statement: "One chromosome set.",
              },
            ],
            steps: [
              {
                reasoning: "Haploid = n.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) One set.",
          },
        },
        {
          id: "cipub-u3-div-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between mitosis and meiosis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis vs meiosis",
                statement: "Identical vs varied gametes.",
              },
            ],
            steps: [
              {
                reasoning: "Mitosis: two identical diploid cells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Meiosis: four different haploid gametes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mitosis = identical diploid; meiosis = varied haploid.",
          },
        },
        {
          id: "cipub-u3-div-q21",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two sources of genetic variation in meiosis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Genetic variation",
                statement: "Crossing over + independent assortment.",
              },
            ],
            steps: [
              {
                reasoning: "Crossing over exchanges genetic material.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Independent assortment shuffles chromosomes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Crossing over + independent assortment.",
          },
        },
        {
          id: "cipub-u3-div-q22",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the significance of mitosis in living organisms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis significance",
                statement: "Growth, repair, asexual reproduction.",
              },
            ],
            steps: [
              {
                reasoning: "Produces identical cells for growth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Replaces damaged cells — repair.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Enables asexual reproduction — identical offspring.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Growth, repair, asexual reproduction.",
          },
        },
        {
          id: "cipub-u3-div-q23",
          figure: acctTable(
            ["Cell type", "Chromosome number"],
            [
              ["Body cell (diploid, 2n)", "8"],
              ["Gamete (haploid, n)", "?"],
            ],
            { caption: "Chromosome numbers before and after meiosis" },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A species has 2n=8. How many chromosomes in gametes? Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Chromosome calculation",
                statement: "Gametes are haploid (n).",
              },
            ],
            steps: [
              {
                reasoning: "2n=8 means diploid has 8 chromosomes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gametes are haploid — n=4.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Meiosis halves chromosome number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fertilisation restores diploid — 2n=8 in offspring.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gametes have 4 chromosomes (n=4).",
          },
        },
        {
          id: "cipub-u3-div-q24",
          difficulty: "core",
          totalMarks: 1,
          stem: "The metaphase plate is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A centromere" },
              { id: "b", text: "A chromosome" },
              { id: "c", text: "A spindle fibre" },
              { id: "d", text: "The equatorial plane where chromosomes align" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphase plate",
                statement: "Equatorial alignment plane.",
              },
            ],
            steps: [
              {
                reasoning: "Metaphase plate = equator.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Equatorial plane.",
          },
        },
        {
          id: "cipub-u3-div-q25",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is 'nondisjunction'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nondisjunction",
                statement: "Failure of chromosomes to separate.",
              },
            ],
            steps: [
              {
                reasoning: "Failure of chromosomes/chromatids to separate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Results in abnormal chromosome numbers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Failure to separate → abnormal numbers.",
          },
        },
        {
          id: "cipub-u3-div-q26",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how crossing over increases genetic variation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Crossing over",
                statement: "Exchanges genetic material.",
              },
            ],
            steps: [
              {
                reasoning: "Homologous chromosomes exchange segments.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Creates new allele combinations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increases variation beyond independent assortment.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exchanges segments → new combinations → more variation.",
          },
        },
        {
          id: "cipub-u3-div-q27",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gametes are produced by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Interphase" },
              { id: "b", text: "Meiosis" },
              { id: "c", text: "Mitosis" },
              { id: "d", text: "Cytokinesis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gamete production",
                statement: "Meiosis.",
              },
            ],
            steps: [
              {
                reasoning: "Gametes = meiosis.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) Meiosis.",
          },
        },
        {
          id: "cipub-u3-div-q28",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are daughter cells from mitosis identical?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mitosis identical",
                statement: "Same chromosome number and genes.",
              },
            ],
            steps: [
              {
                reasoning: "DNA replicates before division — exact copies.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sister chromatids are identical — separate equally.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "DNA replicates exactly → identical cells.",
          },
        },
        {
          id: "cipub-u3-div-q29",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why meiosis is essential for sexual reproduction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Meiosis significance",
                statement: "Gametes + variation + chromosome number.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Produces haploid gametes — correct chromosome number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fertilisation restores diploid — maintains species number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Crossing over + independent assortment create variation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Variation allows evolution and adaptation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Gametes + variation + chromosome number maintenance.",
          },
        },
        {
          id: "cipub-u3-div-q30",
          difficulty: "core",
          totalMarks: 2,
          stem: "What happens if nondisjunction occurs in meiosis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nondisjunction consequence",
                statement: "Abnormal chromosome numbers.",
              },
            ],
            steps: [
              {
                reasoning: "Chromosomes fail to separate properly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Gametes have wrong chromosome number → genetic disorders.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Abnormal chromosome numbers → genetic disorders.",
          },
        },
        {
          id: "cipub-u3-div-q31",
          figure: acctTable(
            ["Organism", "Diploid number 2n", "Gamete number n"],
            [
              ["Fruit fly", "8", "4"],
              ["Human", "46", "23"],
              ["Bread wheat", "42", "21"],
            ],
            { caption: "Diploid and haploid chromosome numbers" },
          ),
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table lists the diploid chromosome number (2n) of three species. (a) State the haploid chromosome number (n) in the gametes of each species. (b) Explain why gametes must be haploid for sexual reproduction to maintain the species' chromosome number. (c) State one way meiosis generates genetic variation between gametes of the same individual.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Haploid gametes",
                statement:
                  "Meiosis halves the chromosome number so fertilisation restores the diploid number.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Gametes are haploid: n = 2n ÷ 2 → fruit fly n = 4, human n = 23, wheat n = 21.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Two haploid gametes fuse at fertilisation, restoring the diploid (2n) chromosome number in the zygote.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "If gametes were diploid, each generation would double the chromosome number — the species' karyotype would not be maintained.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Independent assortment of chromosomes at metaphase I or crossing over during prophase I produces genetically different gametes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) n = 4, 23, 21; (b) fertilisation restores 2n; (c) independent assortment / crossing over.",
            commonErrors: [
              "Quoting 2n as the gamete number — meiosis halves the chromosome number.",
            ],
          },
        },
      ],
    },
  ],
};

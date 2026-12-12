import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  activeTransportFigure,
  compareTables,
  diffusionFigure,
  ibBioSlMembraneFigure,
  osmosisFigure,
  processFigure,
  redBloodCellFigure,
  rootHairCellFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "biosl-u1-lesson-1-2",
  code: "1-2",
  title: "Membrane Transport",
  goal: "I CAN explain diffusion, osmosis and facilitated diffusion, describe active transport, and use water potential to explain water movement in cells.",
  standards: ["Paper 1", "Paper 2", "Topic A.2"],
  vocabulary: [
    {
      term: "Diffusion",
      definition:
        "The net movement of particles from a region of higher concentration to a region of lower concentration, down a concentration gradient.",
    },
    {
      term: "Osmosis",
      definition:
        "The net movement of water molecules across a partially permeable membrane from a region of higher water potential to a region of lower water potential.",
    },
    {
      term: "Facilitated diffusion",
      definition:
        "Diffusion of polar or charged molecules across a membrane through specific channel or carrier proteins, down a concentration gradient.",
    },
    {
      term: "Active transport",
      definition:
        "The movement of molecules across a membrane against a concentration gradient, using energy from ATP.",
    },
    {
      term: "Partially permeable membrane",
      definition:
        "A membrane that allows small molecules such as water to pass freely but restricts larger or charged molecules.",
    },
    {
      term: "Water potential",
      definition:
        "The tendency of water to move from one place to another; pure water has the highest water potential, solutes lower it.",
    },
  ],
  concepts: [
    {
      id: "biosl-u1-passive",
      title: "Passive transport",
      skill:
        "Explain diffusion, osmosis and facilitated diffusion and predict the effect of tonicity on cells.",
      lesson: {
        sections: [
          {
            heading: "Diffusion and osmosis",
            figure: osmosisFigure(
              "Osmosis — water moves across a partially permeable membrane",
            ),
            body: "**Diffusion** is the net movement of particles down a concentration gradient — from high to low concentration — and requires no energy. Small non-polar molecules such as oxygen and carbon dioxide diffuse directly through the phospholipid bilayer. **Osmosis** is the diffusion of water across a partially permeable membrane, from a region of higher water potential (more dilute solution) to lower water potential (more concentrated solution).",
          },
          {
            heading: "Facilitated diffusion",
            figure: processFigure(
              [
                { title: "Molecule binds", subtitle: "Carrier protein on outer face", icon: "circle-dot" },
                { title: "Shape change", subtitle: "Protein changes conformation", icon: "repeat" },
                { title: "Release inside", subtitle: "Molecule freed on inner face", icon: "arrow-right" },
              ],
              { caption: "Facilitated diffusion via a carrier protein" },
            ),
            body: "Polar and charged molecules such as glucose and ions cannot pass through the hydrophobic bilayer directly. They move by **facilitated diffusion** through channel proteins (which form pores) or carrier proteins (which change shape to carry the molecule across). This is still passive — no ATP is needed — and the movement is down the concentration gradient.",
          },
          {
            heading: "Water potential and tonicity",
            figure: compareTables(
              {
                title: "Animal cell",
                columns: ["Solution", "Water movement", "Result"],
                rows: [
                  ["Hypertonic (lower $\\Psi$)", "Water leaves", "Cell shrinks — crenation"],
                  ["Isotonic (equal $\\Psi$)", "No net movement", "Normal"],
                  ["Hypotonic (higher $\\Psi$)", "Water enters", "Cell swells — lysis"],
                ],
              },
              {
                title: "Plant cell",
                columns: ["Solution", "Water movement", "Result"],
                rows: [
                  ["Hypertonic (lower $\\Psi$)", "Water leaves", "Plasmolysis — membrane pulls away"],
                  ["Isotonic (equal $\\Psi$)", "No net movement", "Flaccid to turgid"],
                  ["Hypotonic (higher $\\Psi$)", "Water enters", "Turgid — wall prevents bursting"],
                ],
              },
              { caption: "Effect of tonicity on animal and plant cells" },
            ),
            body: "Water potential ($\\Psi$) is highest in pure water ($0$ kPa) and becomes more negative as solute concentration rises. A cell in a **hypertonic** solution loses water and shrinks (plasmolysis in plants); in a **hypotonic** solution it gains water and may burst (lysis in animal cells); in an **isotonic** solution there is no net movement. Turgor in plant cells is maintained because the cell wall prevents bursting.",
          },
        ],
        keyFormulas: [
          {
            name: "Water potential",
            statement:
              "\\Psi = \\Psi_{\\text{solute}} + \\Psi_{\\text{pressure}}; \\text{pure water } \\Psi = 0",
          },
          {
            name: "Osmosis",
            statement: "Water moves from higher to lower water potential",
          },
          {
            name: "Tonicity",
            statement:
              "Hypertonic = lower water potential outside; hypotonic = higher outside; isotonic = equal",
          },
        ],
        workedExample: {
          problem:
            "A red blood cell is placed in distilled water. Predict and explain what happens.",
          figure: redBloodCellFigure(
            "Red blood cell in distilled water — water enters by osmosis",
          ),
          solution:
            "Distilled water has a higher water potential than the cell's cytoplasm. Water enters the cell by osmosis. The cell has no cell wall, so it swells and bursts (haemolysis/lysis).",
        },
      },
      questions: [
        {
          id: "biosl-u1-passive-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In which direction do particles move during diffusion?",
          figure: diffusionFigure(
            "Diffusion — net movement from high to low concentration",
          ),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Against the concentration gradient" },
              { id: "b", text: "In both directions equally" },
              { id: "c", text: "From high to low concentration" },
              { id: "d", text: "From low to high concentration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffusion",
                statement:
                  "Diffusion is the net movement of particles down a concentration gradient, from high to low concentration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Diffusion proceeds down the concentration gradient.",
                working: "\\text{high}\\to\\text{low}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "No energy is required.",
                working: "\\text{passive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** From high to low concentration",
            commonErrors: [
              "Thinking particles move 'up' the gradient or randomly net movement.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "What happens to an animal cell placed in a hypotonic solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It becomes plasmolysed" },
              { id: "b", text: "Nothing — there is no net water movement" },
              { id: "c", text: "It loses water and shrinks" },
              { id: "d", text: "It gains water and may burst" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmosis in hypotonic solution",
                statement:
                  "In a hypotonic solution the external water potential is higher, so water enters the cell; animal cells without walls may burst (lysis).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hypotonic solution has higher water potential than the cell.",
                working: "\\Psi_{\\text{outside}}>\\Psi_{\\text{inside}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Water enters by osmosis and the cell swells and may burst.",
                working: "\\text{lysis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** It gains water and may burst",
            commonErrors: [
              "Confusing hypotonic with hypertonic — water moves towards the lower water potential.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Glucose is a polar molecule that cannot diffuse directly through the phospholipid bilayer. Which statement about its movement into cells is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It moves by active transport against its concentration gradient, using ATP",
              },
              {
                id: "b",
                text: "It moves by facilitated diffusion through carrier proteins, down its concentration gradient",
              },
              {
                id: "c",
                text: "It diffuses directly through the hydrophobic core of the bilayer",
              },
              { id: "d", text: "It moves by osmosis because it is a solvent" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Facilitated diffusion",
                statement:
                  "Polar/charged molecules cross membranes through channel or carrier proteins down their concentration gradient without ATP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Glucose is polar and cannot cross the hydrophobic bilayer directly.",
                working: "\\text{polar, blocked}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Carrier proteins allow passage down the gradient — facilitated diffusion, no ATP.",
                working: "\\text{carrier protein}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Active transport is against the gradient; osmosis is water only.",
                working: "\\text{down gradient}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** Facilitated diffusion through carrier proteins down the gradient",
            commonErrors: [
              "Assuming all transport of glucose requires ATP — uptake from gut is active, but uptake into cells is often facilitated.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A student places a dialysis tubing bag containing a 10% sucrose solution into a beaker of distilled water and leaves it overnight.",
          figure: osmosisFigure(
            "Dialysis tubing (partially permeable) in distilled water",
          ),
          parts: [
            {
              label: "a",
              prompt: "Name the process by which water moves into the bag.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain, in terms of water potential, why water moves into the bag.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State two variables the student should control to make the investigation valid.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the use of a dialysis tubing bag as a model of a cell membrane.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Osmosis",
                statement:
                  "Osmosis is the net movement of water across a partially permeable membrane from higher to lower water potential.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The process is osmosis.",
                working: "\\text{osmosis}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "Define it correctly: water across a partially permeable membrane.",
                working: "\\text{water, partially permeable}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The sucrose solution has lower water potential than distilled water.",
                working: "\\Psi_{\\text{inside}}<\\Psi_{\\text{outside}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Water therefore moves from the beaker into the bag down the water potential gradient.",
                working: "\\text{high}\\to\\text{low }\\Psi",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Control variables such as temperature, volume of solutions, time left, type of tubing.",
                working: "\\text{temperature, volume, time}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Give two valid controlled variables.",
                working: "\\text{2 variables}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "It is partially permeable like a membrane and cheap/easy to use.",
                working: "\\text{partially permeable}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Limitation: it is not a phospholipid bilayer with proteins, so it cannot model active transport or facilitated diffusion.",
                working: "\\text{no proteins}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) osmosis (b) water moves from high to low water potential into the sucrose solution (c) e.g. temperature and time controlled (d) partially permeable and simple, but lacks membrane proteins",
            commonErrors: [
              "In (b), saying water moves towards 'higher concentration' — it moves towards lower water potential (diluter solution).",
              "In (c), listing the independent variable (concentration) as a controlled variable.",
            ],
            examinerNote: "B1 A1 for (a); M1 A1 for (b), (d).",
          },
        },
        {
          id: "biosl-u1-passive-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement defines osmosis?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Movement of ions against their concentration gradient using ATP",
              },
              {
                id: "b",
                text: "Diffusion of oxygen through the phospholipid bilayer",
              },
              {
                id: "c",
                text: "Net movement of water across a partially permeable membrane down a water potential gradient",
              },
              {
                id: "d",
                text: "Movement of solute down its concentration gradient",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Osmosis",
                statement:
                  "Osmosis is the net movement of water across a partially permeable membrane from higher to lower water potential.",
              },
            ],
            steps: [
              {
                reasoning: "Osmosis involves water, not solute.",
                working: "\\text{water movement}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It occurs across a partially permeable membrane.",
                working: "\\text{partially permeable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Net movement of water across a partially permeable membrane down a water potential gradient",
            commonErrors: ["Confusing osmosis with diffusion of solutes."],
          },
        },
        {
          id: "biosl-u1-passive-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Two solutions have water potentials of $-150$ kPa and $-450$ kPa. Calculate the difference in water potential between them.",
          figure: acctTable(
            ["Solution", "Water potential ($\\Psi$)"],
            [
              ["Solution 1", "$-150$ kPa"],
              ["Solution 2", "$-450$ kPa"],
              ["Difference", "$450-150=300$ kPa"],
            ],
            { caption: "Water potentials of two solutions" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Difference", answer: 300, unit: "kPa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Water potential difference",
                statement:
                  "Subtract the smaller water potential magnitude from the larger one.",
              },
            ],
            steps: [
              {
                reasoning: "The difference is $450-150$.",
                working: "450-150=300",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The difference is $300$ kPa.",
                working: "300\\text{ kPa}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$300$ kPa",
            commonErrors: [
              "Adding the magnitudes instead of subtracting them.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solution A has a sucrose concentration of $0.2$ mol dm$^{-3}$ and solution B has $0.8$ mol dm$^{-3}$. Calculate the ratio of solute concentration in A to that in B as a decimal, and the difference in concentration between the two solutions.",
          response: {
            type: "numeric",
            parts: [
              { label: "Concentration ratio A/B", answer: 0.25 },
              {
                label: "Concentration difference",
                answer: 0.6,
                unit: "mol dm$^{-3}$",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Solute and water potential",
                statement:
                  "Higher solute concentration gives lower water potential.",
              },
            ],
            steps: [
              {
                reasoning: "Divide $0.2$ by $0.8$ to obtain the ratio.",
                working: "\\frac{0.2}{0.8}=0.25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Subtract $0.8-0.2$ for the concentration difference.",
                working: "0.8-0.2=0.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solution A is more dilute and therefore has the higher water potential.",
                working: "\\Psi_A>\\Psi_B",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ratio $=0.25$; difference $=0.6$ mol dm$^{-3}$; solution A has higher water potential",
            commonErrors: [
              "Reversing the ratio or thinking the more concentrated solution has higher water potential.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement about facilitated diffusion is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It moves polar molecules through membrane proteins down a concentration gradient",
              },
              { id: "b", text: "It only occurs for water molecules" },
              {
                id: "c",
                text: "It requires ATP because it moves molecules against a gradient",
              },
              { id: "d", text: "It occurs without any membrane proteins" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Facilitated diffusion",
                statement:
                  "Facilitated diffusion uses channel or carrier proteins to move polar or charged molecules down a concentration gradient without ATP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Membrane proteins are required for polar molecules.",
                working: "\\text{channel/carrier proteins}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "No ATP is needed because movement is down the gradient.",
                working: "\\text{down gradient}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** It moves polar molecules through membrane proteins down a concentration gradient",
            commonErrors: ["Calling facilitated diffusion active transport."],
          },
        },
        {
          id: "biosl-u1-passive-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A beaker contains $200$ cm$^3$ of solution and a dialysis bag contains $50$ cm$^3$. Calculate the total volume of solution and the percentage of the total volume inside the bag.",
          response: {
            type: "numeric",
            parts: [
              { label: "Total volume", answer: 250, unit: "cm$^3$" },
              { label: "Percentage inside bag", answer: 20, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement:
                  "Percentage equals part divided by total multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Add the two volumes.",
                working: "200+50=250",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $\\frac{50}{250}\\times100=20\\%$.",
                working: "\\frac{50}{250}\\times100=20",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "Total $=250$ cm$^3$; bag $=20\\%$",
            commonErrors: [
              "Calculating the percentage using only the beaker volume.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Cell X has water potential $-300$ kPa and is placed in a solution of water potential $-100$ kPa. Calculate the water potential gradient and state the direction in which water will move.",
          figure: acctTable(
            ["Region", "Water potential ($\\Psi$)", "Water movement"],
            [
              ["Cell X", "$-300$ kPa", "water leaves cell"],
              ["Solution", "$-100$ kPa", "water enters solution"],
              ["Gradient", "$200$ kPa", "high $\\Psi\\to$ low $\\Psi$"],
            ],
            { caption: "Water potential gradient across the cell membrane" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Water potential gradient", answer: 200, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmosis direction",
                statement: "Water moves from higher to lower water potential.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the two water potentials.",
                working: "300-100=200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The gradient is $200$ kPa.",
                working: "200\\text{ kPa}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Water moves from the $-100$ kPa solution into the cell because $-100>-300$.",
                working: "-100\\to-300",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Gradient $=200$ kPa; water moves from the solution into the cell",
            commonErrors: [
              "Saying water moves towards the more negative water potential.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A student measures the mass of a plant cell before and after placing it in a hypertonic solution. The mass falls from $4.0$ g to $3.2$ g. Calculate the percentage decrease in mass.",
          figure: acctTable(
            ["Measurement", "Mass (g)"],
            [
              ["Before (in isotonic solution)", "$4.0$"],
              ["After (in hypertonic solution)", "$3.2$"],
              ["Mass lost", "$0.8$ g"],
            ],
            { caption: "Mass change of a plant cell in hypertonic solution" },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "Percentage decrease", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "Percentage decrease equals loss divided by original value multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Mass loss is $4.0-3.2=0.8$ g.",
                working: "4.0-3.2=0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage decrease is $\\frac{0.8}{4.0}\\times100=20\\%$.",
                working: "\\frac{0.8}{4.0}\\times100=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20\\%$ decrease",
            commonErrors: [
              "Dividing the loss by the final mass instead of the original mass.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A potato cylinder has an initial mass of $2.0$ g. After one hour in $0.2$ mol dm$^{-3}$ sucrose its mass is $2.1$ g, and in $0.6$ mol dm$^{-3}$ sucrose its mass is $1.6$ g. Calculate the percentage change in mass for each solution.",
          figure: acctTable(
            ["Sucrose concentration", "Initial mass (g)", "Final mass (g)", "Change"],
            [
              ["$0.2$ mol dm$^{-3}$", "$2.0$", "$2.1$", "+$0.1$ g (gain)"],
              ["$0.6$ mol dm$^{-3}$", "$2.0$", "$1.6$", "-$0.4$ g (loss)"],
            ],
            { caption: "Potato cylinder masses after one hour in two sucrose solutions" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Change in 0.2 mol dm$^{-3}$", answer: 5, unit: "%" },
              { label: "Change in 0.6 mol dm$^{-3}$", answer: -20, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "Percentage change equals final minus initial divided by initial multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For $0.2$ mol dm$^{-3}$, change is $2.1-2.0=0.1$ g.",
                working: "2.1-2.0=0.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage change is $\\frac{0.1}{2.0}\\times100=5\\%$.",
                working: "\\frac{0.1}{2.0}\\times100=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "For $0.6$ mol dm$^{-3}$, change is $1.6-2.0=-0.4$ g.",
                working: "1.6-2.0=-0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Percentage change is $\\frac{-0.4}{2.0}\\times100=-20\\%$.",
                working: "\\frac{-0.4}{2.0}\\times100=-20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$0.2$ mol dm$^{-3}$: $+5\\%$; $0.6$ mol dm$^{-3}$: $-20\\%$",
            commonErrors: [
              "Using the final mass as the denominator or ignoring the negative sign for mass loss.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "A red blood cell is placed in three different solutions: distilled water, isotonic saline and concentrated salt solution.",
          figure: redBloodCellFigure(
            "Red blood cell — behaviour depends on the tonicity of the surrounding solution",
          ),
          parts: [
            {
              label: "a",
              prompt: "Describe what happens to the cell in each solution.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain each outcome in terms of water potential.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State why a plant cell placed in concentrated salt solution behaves differently from a red blood cell.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Tonicity",
                statement:
                  "Cells gain water in hypotonic solutions, lose water in hypertonic solutions and show no net movement in isotonic solutions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Distilled water: cell gains water and bursts.",
                working: "\\text{haemolysis}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Isotonic saline: no net water movement.",
                working: "\\text{no change}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Concentrated salt: cell loses water and shrinks.",
                working: "\\text{crenation}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Distilled water has higher water potential than the cell.",
                working: "\\Psi_{\\text{water}}>\\Psi_{\\text{cell}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Isotonic solution has approximately equal water potential.",
                working: "\\Psi_{\\text{equal}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Salt solution has lower water potential, so water leaves.",
                working: "\\Psi_{\\text{salt}}<\\Psi_{\\text{cell}}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "The plant cell has a cellulose cell wall.",
                working: "\\text{cell wall}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "It plasmolyses but does not burst because the wall prevents lysis.",
                working: "\\text{plasmolysis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) distilled water causes swelling/lysis, isotonic no net movement, salt causes shrinkage (b) water follows water-potential gradient (c) plant cell wall prevents bursting and causes plasmolysis",
            commonErrors: [
              "Saying plant cells cannot lose water — they plasmolyse in hypertonic solutions.",
            ],
            examinerNote:
              "Award one mark for each correct outcome and each correct water-potential explanation.",
          },
        },
        {
          id: "biosl-u1-passive-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "What happens to a plant cell placed in a hypertonic solution?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It loses water and the plasma membrane pulls away from the cell wall",
              },
              { id: "b", text: "It becomes turgid and bursts" },
              { id: "c", text: "It gains water until the vacuole fills" },
              {
                id: "d",
                text: "Nothing, because the cell wall prevents water movement",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Plasmolysis",
                statement:
                  "In a hypertonic solution water leaves a plant cell and the plasma membrane retracts from the cell wall.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Water leaves because external water potential is lower.",
                working: "\\text{water leaves}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cell wall remains in place while the membrane pulls away.",
                working: "\\text{plasmolysis}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** It loses water and the plasma membrane pulls away from the cell wall",
            commonErrors: [
              "Saying the whole plant cell shrinks — the wall stays in place.",
            ],
          },
        },
        {
          id: "biosl-u1-passive-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 9,
          stem: "A student investigates osmosis using potato cylinders placed in sucrose solutions of different concentrations.",
          parts: [
            {
              label: "a",
              prompt: "State two variables that should be controlled.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how the student should calculate percentage change in mass.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain why cylinders in the most dilute solution gain mass while those in concentrated sucrose lose mass.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Evaluate one weakness of using potato tissue in this investigation.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Osmosis investigation",
                statement:
                  "Osmosis moves water into cells in dilute solutions and out of cells in concentrated solutions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Control variables such as temperature, time, cylinder size and sucrose volume.",
                working: "\\text{temperature, time, size}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Give two valid controlled variables.",
                working: "\\text{2 variables}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Percentage change $=\\frac{\\text{final}-\\text{initial}}{\\text{initial}}\\times100$.",
                working: "\\text{percentage change formula}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "A positive value means mass gain; a negative value means mass loss.",
                working: "\\text{sign indicates direction}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The dilute solution has higher water potential than the potato cells.",
                working: "\\Psi_{\\text{outside}}>\\Psi_{\\text{inside}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Water therefore enters the cells by osmosis.",
                working: "\\text{water enters}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Concentrated sucrose has lower water potential, so water leaves the cells.",
                working: "\\Psi_{\\text{outside}}<\\Psi_{\\text{inside}}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Potato cells are plant cells and contain a cell wall.",
                working: "\\text{cell wall}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This may limit water loss compared with animal cells, so results may not represent all tissues.",
                working: "\\text{limited water loss}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) control temperature, time and cylinder dimensions (b) percentage change formula (c) dilute solution has higher water potential so water enters; concentrated solution has lower water potential so water leaves (d) plant cell wall limits water loss",
            commonErrors: [
              "Controlling sucrose concentration — it is the independent variable.",
              "Only describing results without explaining water potential.",
            ],
            examinerNote:
              "M1 A1 for (a), (b) and (d); up to three marks in (c).",
          },
        },
        {
          id: "biosl-u1-passive-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A cell has a water potential of $-250$ kPa. Solution A has a water potential of $-50$ kPa and solution B has a water potential of $-600$ kPa. Calculate the water potential difference between the cell and solution B, and between solutions A and B.",
          figure: acctTable(
            ["Pair compared", "Water potentials ($\\Psi$)", "Difference"],
            [
              ["Cell vs solution B", "$-250$ vs $-600$ kPa", "$350$ kPa"],
              ["Solution A vs solution B", "$-50$ vs $-600$ kPa", "$550$ kPa"],
            ],
            { caption: "Water potential differences to be calculated" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Cell and B difference", answer: 350, unit: "kPa" },
              { label: "A and B difference", answer: 550, unit: "kPa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Water potential difference",
                statement:
                  "Subtract the water potentials, using magnitudes when comparing gradients.",
              },
            ],
            steps: [
              {
                reasoning: "Cell to B: $600-250=350$ kPa.",
                working: "600-250=350",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A to B: $600-50=550$ kPa.",
                working: "600-50=550",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Solution B has the lowest water potential of the three.",
                working: "\\Psi_B\\text{ lowest}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cell-B $=350$ kPa; A-B $=550$ kPa",
            commonErrors: [
              "Subtracting signed values incorrectly and getting negative differences.",
            ],
          },
        },
      ],
    },
    {
      id: "biosl-u1-active",
      title: "Active transport and membrane proteins",
      skill:
        "Describe the structure of the cell membrane and explain active transport using ATP.",
      lesson: {
        sections: [
          {
            heading: "The fluid mosaic membrane",
            figure: ibBioSlMembraneFigure(
              "Fluid mosaic model — phospholipid bilayer with embedded proteins",
            ),
            body: "The cell surface membrane is a **phospholipid bilayer** with proteins embedded in or attached to it — the **fluid mosaic model**. Phospholipids are amphipathic: hydrophilic phosphate heads face the water on each side, hydrophobic fatty acid tails face inwards. The membrane is fluid because phospholipids and proteins can move laterally. Cholesterol helps maintain fluidity at different temperatures.",
          },
          {
            heading: "Channel and carrier proteins",
            figure: activeTransportFigure(
              "Carrier protein acting as a pump — ATP phosphorylates the protein",
            ),
            body: "Integral proteins span the membrane. **Channel proteins** form water-filled pores specific for one ion or molecule. **Carrier proteins** bind a specific molecule on one side and change shape to release it on the other. Both can mediate facilitated diffusion. Carrier proteins can also work as **pumps** for active transport: the protein is phosphorylated by ATP, changing shape and moving the molecule against its gradient.",
          },
          {
            heading: "Active transport in living systems",
            figure: rootHairCellFigure(
              "Root hair cell — active uptake of mineral ions needs many mitochondria",
            ),
            body: "Active transport moves molecules or ions from low to high concentration using energy released from ATP. Root hair cells use it to take up mineral ions from dilute soil water against the gradient — essential for plant nutrition. In humans, the sodium-potassium pump in nerve and muscle cell membranes maintains ion gradients needed for nerve impulses and muscle contraction.",
          },
        ],
        keyFormulas: [
          {
            name: "Fluid mosaic model",
            statement:
              "Phospholipid bilayer + embedded proteins; fluid and mosaic",
          },
          {
            name: "Active transport",
            statement:
              "Movement against the concentration gradient using energy from ATP",
          },
          {
            name: "Na+/K+ pump",
            statement: "Moves 3 Na+ out and 2 K+ in per ATP hydrolysed",
          },
        ],
        workedExample: {
          problem:
            "Explain how mineral ions such as nitrate are absorbed by root hair cells from dilute soil water.",
          figure: activeTransportFigure(
            "Active transport of nitrate ions into a root hair cell",
          ),
          solution:
            "Nitrate ions move against their concentration gradient by active transport. Carrier proteins in the root hair cell membrane bind nitrate and use ATP to change shape, moving the ions into the cell where their concentration is higher.",
        },
      },
      questions: [
        {
          id: "biosl-u1-active-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does active transport require that passive transport does not?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A partially permeable membrane" },
              { id: "b", text: "A phospholipid bilayer" },
              { id: "c", text: "Energy from ATP" },
              { id: "d", text: "A concentration gradient" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active transport",
                statement:
                  "Active transport moves molecules against their concentration gradient and requires energy from ATP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Active transport is against the gradient and needs ATP.",
                working: "\\text{ATP required}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Both types need a membrane; the gradient is not required for active transport.",
                working: "\\text{against gradient}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Energy from ATP",
            commonErrors: [
              "Thinking active transport follows the concentration gradient.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement correctly distinguishes channel proteins from carrier proteins?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Channel proteins form pores specific for a molecule; carrier proteins bind and change shape",
              },
              {
                id: "b",
                text: "Channel proteins are found only on the outside of the membrane; carrier proteins only inside",
              },
              {
                id: "c",
                text: "Channel proteins change shape to carry molecules; carrier proteins form fixed pores",
              },
              {
                id: "d",
                text: "Channel proteins require ATP; carrier proteins do not",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Membrane proteins",
                statement:
                  "Channel proteins form pores; carrier proteins bind a specific molecule and change shape to transport it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Channel proteins provide a pore; carrier proteins undergo a conformational change.",
                working: "\\text{pore vs shape change}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both can mediate facilitated diffusion; ATP is only needed for active transport.",
                working: "\\text{no ATP needed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** Channel proteins form pores; carrier proteins bind and change shape",
            commonErrors: [
              "Reversing the roles of channel and carrier proteins.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 3,
          stem: "Why do root hair cells contain large numbers of mitochondria?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To store water for the plant" },
              {
                id: "b",
                text: "To release energy for active transport of mineral ions",
              },
              { id: "c", text: "To produce glucose from soil minerals" },
              { id: "d", text: "To carry out photosynthesis in the roots" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Active transport",
                statement:
                  "Active transport against a concentration gradient requires ATP, produced by aerobic respiration in mitochondria.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mineral ions are taken up against their gradient from dilute soil water.",
                working: "\\text{against gradient}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This requires ATP released by aerobic respiration in mitochondria.",
                working: "\\text{ATP needed}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Many mitochondria support the high energy demand.",
                working: "\\text{many mitochondria}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(b)** To release energy for active transport of mineral ions",
            commonErrors: [
              "Saying roots photosynthesise — roots are underground and have no chloroplasts.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "The sodium-potassium pump in the membrane of animal cells moves sodium ions out of the cell and potassium ions into the cell against their concentration gradients.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe how the sodium-potassium pump uses ATP to transport ions.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State why this transport is described as 'active'.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain the importance of maintaining different ion concentrations inside and outside nerve cells.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Distinguish between active transport and facilitated diffusion, giving one example of each.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Active transport",
                statement:
                  "Movement of molecules against their concentration gradient using energy from ATP.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "ATP is hydrolysed, phosphorylating the pump protein.",
                working: "\\text{ATP hydrolysis}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The protein changes shape, releasing Na+ outside and binding K+ to bring it in.",
                working: "\\text{shape change}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Ions move against their concentration gradients.",
                working: "\\text{against gradient}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Energy from ATP is required.",
                working: "\\text{ATP required}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The gradient stores potential energy for nerve impulses.",
                working: "\\text{electrochemical gradient}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Its rapid reversal generates the action potential for nerve transmission.",
                working: "\\text{action potential}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Active transport needs ATP and moves against the gradient; facilitated diffusion is down the gradient with no ATP.",
                working: "\\text{ATP vs no ATP}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Give examples such as ion pumping (active) and glucose uptake via carriers (facilitated).",
                working: "\\text{examples}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ATP phosphorylates the pump, changing its shape to move ions (b) against gradient + ATP needed (c) maintains electrochemical gradient for nerve impulses (d) active needs ATP/against gradient; facilitated is down gradient without ATP",
            commonErrors: [
              "In (b), only stating 'against the gradient' without mentioning ATP — both conditions are needed.",
              "In (d), giving an example that does not match the mechanism described.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u1-active-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the fluid mosaic model, which part of a phospholipid faces the aqueous environment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The hydrophilic phosphate heads" },
              { id: "b", text: "The hydrophobic fatty acid tails" },
              { id: "c", text: "The cholesterol molecules" },
              { id: "d", text: "The glycoprotein receptors" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phospholipid",
                statement:
                  "Phospholipids are amphipathic: hydrophilic phosphate heads face water while hydrophobic tails face inwards.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The heads are attracted to water on both sides of the membrane.",
                working: "\\text{hydrophilic heads}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "The tails are hydrophobic and form the internal layer.",
                working: "\\text{hydrophobic tails}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** The hydrophilic phosphate heads",
            commonErrors: ["Reversing the positions of heads and tails."],
          },
        },
        {
          id: "biosl-u1-active-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Each cycle of the sodium-potassium pump uses one ATP, moves three sodium ions out of the cell and two potassium ions into the cell. If the pump completes $12$ cycles, calculate the number of sodium ions moved out and the number of potassium ions moved in.",
          figure: acctTable(
            ["Per pump cycle", "Sodium ions", "Potassium ions", "ATP"],
            [
              ["One cycle", "3 out", "2 in", "1 used"],
              ["12 cycles", "$3\\times12=36$ out", "$2\\times12=24$ in", "$12$ used"],
            ],
            { caption: "Sodium-potassium pump — ions moved per cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Sodium ions moved out", answer: 36 },
              { label: "Potassium ions moved in", answer: 24 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sodium-potassium pump",
                statement:
                  "One ATP hydrolysed moves three sodium ions out and two potassium ions in.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $3\\times12$ for sodium.",
                working: "3\\times12=36",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $2\\times12$ for potassium.",
                working: "2\\times12=24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check that the totals match the stated ratio.",
                working: "36:24=3:2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Sodium $=36$; potassium $=24$",
            commonErrors: [
              "Reversing the numbers moved for sodium and potassium.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A membrane patch contains $600$ phospholipid molecules and $150$ protein molecules. Calculate the percentage of molecules that are proteins.",
          response: {
            type: "numeric",
            parts: [{ label: "Percentage proteins", answer: 20, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement:
                  "Percentage equals part divided by total multiplied by $100$.",
              },
            ],
            steps: [
              {
                reasoning: "Total molecules $=600+150=750$.",
                working: "600+150=750",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Protein percentage $=\\frac{150}{750}\\times100=20\\%$.",
                working: "\\frac{150}{750}\\times100=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20\\%$",
            commonErrors: [
              "Dividing proteins by phospholipids instead of total molecules.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Which statement about cholesterol in the cell membrane is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It helps maintain membrane fluidity at different temperatures",
              },
              {
                id: "b",
                text: "It prevents all movement of membrane proteins",
              },
              { id: "c", text: "It forms channels for facilitated diffusion" },
              {
                id: "d",
                text: "It is the main source of ATP for active transport",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cholesterol",
                statement:
                  "Cholesterol is a steroid embedded in the membrane that helps regulate fluidity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cholesterol buffers fluidity as temperature changes.",
                working: "\\text{fluidity regulation}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It does not supply ATP or form transport proteins.",
                working: "\\text{not ATP or channel}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(a)** It helps maintain membrane fluidity at different temperatures",
            commonErrors: ["Thinking cholesterol is a transport protein."],
          },
        },
        {
          id: "biosl-u1-active-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A root hair cell contains $250$ mitochondria. On average each mitochondrion can produce $40$ ATP molecules per second during active transport. Calculate the total ATP production per second and the ATP produced by $10$ mitochondria in one second.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Mitochondria per cell", "$250$"],
              ["ATP per mitochondrion per second", "$40$"],
              ["Total ATP per second", "$250\\times40$"],
            ],
            { caption: "ATP production by mitochondria in a root hair cell" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total ATP per second", answer: 10000 },
              { label: "ATP from 10 mitochondria", answer: 400 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate calculation",
                statement:
                  "Total rate equals number of mitochondria multiplied by ATP produced per mitochondrion per second.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $250\\times40$.",
                working: "250\\times40=10000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate $10\\times40$.",
                working: "10\\times40=400",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the correct units for ATP molecules per second.",
                working: "\\text{ATP s}^{-1}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Total $=10000$ ATP s$^{-1}$; from $10$ mitochondria $=400$ ATP s$^{-1}$",
            commonErrors: [
              "Forgetting to use the average rate per mitochondrion.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "The concentration of sodium ions is $145$ mmol dm$^{-3}$ outside a cell and $12$ mmol dm$^{-3}$ inside. Calculate the difference in sodium ion concentration across the membrane.",
          figure: acctTable(
            ["Location", "Na$^+$ concentration"],
            [
              ["Outside the cell", "$145$ mmol dm$^{-3}$"],
              ["Inside the cell", "$12$ mmol dm$^{-3}$"],
              ["Gradient", "$145-12=133$ mmol dm$^{-3}$"],
            ],
            { caption: "Sodium ion concentration gradient across the membrane" },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Concentration difference",
                answer: 133,
                unit: "mmol dm$^{-3}$",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration gradient",
                statement:
                  "The gradient is the difference between outside and inside concentrations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract inside concentration from outside concentration.",
                working: "145-12=133",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The difference is $133$ mmol dm$^{-3}$.",
                working: "133\\text{ mmol dm}^{-3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$133$ mmol dm$^{-3}$",
            commonErrors: [
              "Subtracting in the wrong order and obtaining a negative gradient.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "A plant root has $400$ root hair cells and each cell contains an average of $30$ mitochondria. Calculate the total number of mitochondria in these root hairs. If another root has $15000$ mitochondria distributed among $400$ root hair cells, calculate the average number per cell.",
          response: {
            type: "numeric",
            parts: [
              { label: "Total mitochondria", answer: 12000 },
              { label: "Average per cell", answer: 37.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Average",
                statement: "Average equals total divided by number of cells.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate $400\\times30$.",
                working: "400\\times30=12000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide the stated total by $400$ cells.",
                working: "\\frac{15000}{400}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The average is $37.5$ mitochondria per cell.",
                working: "37.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Total $=12000$; average $=37.5$ per cell",
            commonErrors: [
              "Using $15000/30$ instead of dividing by the number of cells.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A membrane contains $60$ channel proteins and $40$ carrier proteins. Each channel protein transports $1000$ ions per second and each carrier protein transports $500$ molecules per second. Calculate the total transport by channel proteins, the total transport by carrier proteins, the combined transport, and the percentage of total transport due to channel proteins.",
          figure: compareTables(
            {
              title: "Channel proteins",
              columns: ["Quantity", "Value"],
              rows: [
                ["Number of proteins", "$60$"],
                ["Rate per protein", "$1000$ ions s$^{-1}$"],
                ["Total transport", "$60{,}000$ ions s$^{-1}$"],
              ],
            },
            {
              title: "Carrier proteins",
              columns: ["Quantity", "Value"],
              rows: [
                ["Number of proteins", "$40$"],
                ["Rate per protein", "$500$ molecules s$^{-1}$"],
                ["Total transport", "$20{,}000$ molecules s$^{-1}$"],
              ],
            },
            { caption: "Transport rates of membrane proteins" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Channel transport", answer: 60000, unit: "s$^{-1}$" },
              { label: "Carrier transport", answer: 20000, unit: "s$^{-1}$" },
              { label: "Combined transport", answer: 80000, unit: "s$^{-1}$" },
              { label: "Channel percentage", answer: 75, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transport capacity",
                statement:
                  "Total transport equals number of proteins multiplied by transport rate per protein.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Channel transport is $60\\times1000=60000$ per second.",
                working: "60\\times1000=60000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Carrier transport is $40\\times500=20000$ per second.",
                working: "40\\times500=20000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Combined transport is $60000+20000=80000$ per second.",
                working: "60000+20000=80000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Channel percentage is $\\frac{60000}{80000}\\times100=75\\%$.",
                working: "\\frac{60000}{80000}\\times100=75",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Channels $=60000$ s$^{-1}$; carriers $=20000$ s$^{-1}$; total $=80000$ s$^{-1}$; channels $=75\\%$",
            commonErrors: [
              "Adding protein numbers without multiplying by their transport rates.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 8,
          stem: "The cell surface membrane controls the movement of substances into and out of a cell.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the arrangement of phospholipids and proteins in the fluid mosaic model.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Distinguish between a channel protein and a carrier protein.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how a carrier protein can act as a pump during active transport.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State why membrane fluidity is important for cell function.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fluid mosaic model",
                statement:
                  "The membrane is a phospholipid bilayer with embedded or attached proteins that can move laterally.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Phospholipids form a bilayer with hydrophilic heads outside and hydrophobic tails inside.",
                working: "\\text{phospholipid bilayer}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Proteins are embedded in or attached to the bilayer and can move laterally.",
                working: "\\text{mosaic proteins}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Channel proteins form fixed pores specific for a molecule or ion.",
                working: "\\text{channel pore}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Carrier proteins bind a specific molecule and change shape to transport it.",
                working: "\\text{carrier shape change}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "ATP phosphorylation changes the carrier protein shape.",
                working: "\\text{ATP phosphorylation}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "This allows movement against the concentration gradient.",
                working: "\\text{against gradient}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Fluidity allows proteins and lipids to move and membranes to change shape.",
                working: "\\text{lateral movement}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "This supports transport, vesicle formation and cell flexibility.",
                working: "\\text{membrane processes}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bilayer with hydrophilic heads outside and mobile proteins (b) channels form pores; carriers change shape (c) ATP changes carrier shape to move molecules against gradient (d) fluidity supports movement and membrane processes",
            commonErrors: [
              "Saying channel proteins change shape — carriers do that.",
              "Claiming the membrane is static.",
            ],
            examinerNote: "M1 A1 for each part.",
          },
        },
        {
          id: "biosl-u1-active-q14",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which process is an example of active transport?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen diffusing into a leaf cell" },
              { id: "b", text: "Water moving by osmosis into a plant cell" },
              {
                id: "c",
                text: "Glucose moving into a cell through a carrier protein down its gradient",
              },
              {
                id: "d",
                text: "Nitrate ions being absorbed by root hair cells against their gradient",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Active transport",
                statement:
                  "Active transport moves substances against their concentration gradient and requires ATP.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only nitrate uptake is against the gradient and ATP-dependent.",
                working: "\\text{against gradient + ATP}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Diffusion, facilitated diffusion and osmosis do not require ATP.",
                working: "\\text{passive processes}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** Nitrate ions being absorbed by root hair cells against their gradient",
            commonErrors: [
              "Choosing facilitated diffusion of glucose as active transport.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A student investigates how temperature affects the rate of active transport of ions across a membrane using a respiration inhibitor.",
          parts: [
            {
              label: "a",
              prompt: "State the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why a respiration inhibitor would reduce active transport.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Predict the effect of raising temperature from $10$ °C to $35$ °C on active transport before any denaturation occurs.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Suggest one control variable and one improvement to the investigation.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Evaluate whether this experiment can be carried out on living tissue safely.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Active transport and respiration",
                statement:
                  "Active transport depends on ATP produced by respiration, so inhibitors reduce transport.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Independent variable is temperature.",
                working: "\\text{temperature}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Dependent variable is the rate of ion transport.",
                working: "\\text{rate of transport}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Respiration produces ATP needed for active transport.",
                working: "\\text{ATP production}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "An inhibitor reduces ATP supply and therefore slows transport.",
                working: "\\text{less ATP}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Higher temperature increases molecular movement and ATP production up to a point.",
                working: "\\text{more collisions/ATP}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The rate should increase until enzymes involved begin to denature.",
                working: "\\text{rate increases}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Control variables such as pH, ion concentration or membrane type.",
                working: "\\text{control variables}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Improvement such as repeats, quantitative ion measurement or colourimeter use.",
                working: "\\text{repeats/measurement}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Respiration inhibitors can damage or kill cells, so ethical and safety issues arise.",
                working: "\\text{safety/ethics}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Using isolated membranes or model systems may reduce risk but reduce validity.",
                working: "\\text{model systems}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) IV temperature, DV transport rate (b) inhibitor reduces ATP (c) rate increases until denaturation (d) control pH/ions; improve with repeats (e) inhibitors may harm tissue; model systems are safer but less valid",
            commonErrors: [
              "Ignoring ATP supply in (b).",
              "Suggesting a control variable that is actually the independent variable.",
            ],
            examinerNote:
              "Award marks for correct variables, mechanism and practical evaluation.",
          },
        },
        {
          id: "biosl-u1-active-q16",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A membrane contains $80$ saturated fatty acid tails and $120$ unsaturated fatty acid tails. Calculate the percentage of tails that are saturated and the percentage that are unsaturated.",
          figure: acctTable(
            ["Fatty acid tail", "Count", "Percentage"],
            [
              ["Saturated", "$80$", "$\\frac{80}{200}\\times100=40\\%$"],
              ["Unsaturated", "$120$", "$\\frac{120}{200}\\times100=60\\%$"],
              ["Total tails", "$200$", "$100\\%$"],
            ],
            { caption: "Saturated and unsaturated fatty acid tails in the membrane" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Saturated tails", answer: 40, unit: "%" },
              { label: "Unsaturated tails", answer: 60, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Membrane fluidity",
                statement:
                  "Saturated tails pack closely and reduce fluidity; unsaturated tails introduce kinks and increase fluidity.",
              },
            ],
            steps: [
              {
                reasoning: "Total tails $=80+120=200$.",
                working: "80+120=200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Saturated percentage $=\\frac{80}{200}\\times100=40\\%$ and unsaturated $=60\\%$.",
                working: "40\\%\\text{ and }60\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Saturated $=40\\%$; unsaturated $=60\\%$",
            commonErrors: [
              "Using only $80$ or $120$ as the total instead of $200$.",
            ],
          },
        },
        {
          id: "biosl-u1-active-q17",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "The table shows the ion movements per cycle of the sodium-potassium pump in a neuron. The pump completes $20$ cycles every second.",
          figure: acctTable(
            ["Per pump cycle", "Sodium ions", "Potassium ions", "ATP used"],
            [
              ["One cycle", "$3$ moved out", "$2$ moved in", "$1$"],
              ["20 cycles per second", "to calculate", "to calculate", "to calculate"],
            ],
            { caption: "Sodium-potassium pump — movements per cycle" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Sodium ions moved out per second", answer: 60 },
              { label: "Potassium ions moved in per second", answer: 40 },
              { label: "ATP molecules used per second", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sodium-potassium pump",
                statement:
                  "Each cycle uses one ATP to move three sodium ions out of the cell and two potassium ions into the cell.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply sodium ions per cycle by cycles per second.",
                working: "3\\times20=60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply potassium ions per cycle by cycles per second.",
                working: "2\\times20=40",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "One ATP is hydrolysed per cycle, so $20$ cycles use $20$ ATP.",
                working: "1\\times20=20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Na$^+$ out $=60$ s$^{-1}$; K$^+$ in $=40$ s$^{-1}$; ATP used $=20$ s$^{-1}$",
            commonErrors: [
              "Reversing the ion directions or forgetting that one ATP is used per cycle.",
            ],
          },
        },
      ],
    },
  ],
};

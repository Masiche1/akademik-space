import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  blastFurnaceFigure,
  compareTables,
  rustingFigure,
} from "../figures.ts";

export const lesson181: Lesson = {
  id: "ciecy-u8-lesson-8-1",
  code: "8-1",
  title: "Metals: Properties, Extraction and Corrosion",
  goal: "I CAN describe metal properties, extraction methods and corrosion.",
  standards: ["0654 8.1", "0654 8.2", "0654 8.3"],
  vocabulary: [
    {
      term: "Metal",
      definition:
        "Element forming positive ions; lustrous, conducts heat/electricity, malleable.",
    },
    {
      term: "Ore",
      definition: "Rock containing enough metal to be worth extracting.",
    },
    {
      term: "Extraction",
      definition: "Removing metal from ore — method depends on reactivity.",
    },
    {
      term: "Electrolysis",
      definition: "Extraction of very reactive metals (Al, Na).",
    },
    {
      term: "Blast furnace",
      definition: "Extracts iron from haematite using coke and limestone.",
    },
    {
      term: "Alloy",
      definition:
        "Mixture of metals (or metal+non-metal) with improved properties.",
    },
    {
      term: "Corrosion",
      definition:
        "Gradual destruction of metal by reaction with environment (e.g. rusting of iron).",
    },
    {
      term: "Galvanising",
      definition: "Coating iron/steel with zinc to prevent rusting.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u8-extraction",
      title: "Metal extraction",
      skill:
        "Explain how extraction method depends on metal reactivity and describe the blast furnace.",
      lesson: {
        sections: [
          {
            heading: "Extraction by reactivity",
            figure: acctTable(
              ["Reactivity", "Metals", "Extraction method"],
              [
                [
                  "Low (below C)",
                  "Cu, Ag, Au",
                  "Roasting / heating ore / displacement",
                ],
                [
                  "Medium",
                  "Zn, Fe, Sn, Pb",
                  "Reduction with carbon (blast furnace)",
                ],
                [
                  "High (above C)",
                  "Al, Na, K, Ca, Mg",
                  "Electrolysis of molten compound",
                ],
              ],
              {
                caption:
                  "More reactive metals need electrolysis — carbon cannot reduce them.",
              },
            ),
            body: "| Reactivity | Method | Examples |\n|---|---|---|\n| Very high (K–Al) | electrolysis of molten compound | Al, Na, Mg |\n| Middle (Zn–Cu) | reduction with carbon/coke | Fe, Zn, Pb, Cu |\n| Low (Cu, Ag, Au) | found native / simple heating | Au, Ag |",
          },
          {
            heading: "Blast furnace (iron)",
            figure: blastFurnaceFigure(),
            body: "Haematite (Fe₂O₃) + coke (C) + limestone (CaCO₃) + hot air.\n- C + O₂ → CO₂; CO₂ + C → 2CO\n- 3CO + Fe₂O₃ → 2Fe + 3CO₂\n- CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why is aluminium extracted by electrolysis but iron by carbon reduction?",
          figure: compareTables(
            {
              title: "Iron",
              columns: ["", ""],
              rows: [
                ["Reactivity", "Below carbon"],
                ["Method", "C reduces Fe₂O₃ in blast furnace"],
                ["Why", "Carbon can remove oxygen"],
              ],
            },
            {
              title: "Aluminium",
              columns: ["", ""],
              rows: [
                ["Reactivity", "Above carbon"],
                ["Method", "Electrolysis of Al₂O₃ in cryolite"],
                [
                  "Why",
                  "Carbon cannot reduce it — Al bonds oxygen too strongly",
                ],
              ],
            },
          ),
          solution:
            "Aluminium is very reactive — carbon can't reduce it; needs electrolysis. Iron is less reactive — carbon can reduce its oxide in the blast furnace.",
        },
      },
      questions: [
        {
          id: "ciecy-u8-extraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which method extracts aluminium from its ore?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon reduction" },
              { id: "b", text: "Heating alone" },
              { id: "c", text: "Filtering" },
              { id: "d", text: "Electrolysis" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Extraction",
                statement: "Very reactive metals need electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Al = electrolysis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Electrolysis",
            commonErrors: ["Carbon reduction — Al too reactive for that."],
          },
        },
        {
          id: "ciecy-u8-extraction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name the three raw materials used in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement: "Iron ore, coke, limestone.",
              },
            ],
            steps: [
              { reasoning: "Haematite/iron ore.", marks: 1, markCode: "M" },
              { reasoning: "Coke + limestone.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Iron ore (haematite), coke (carbon) and limestone.",
            commonErrors: [
              "Including air — it's needed but not a 'raw material' in the usual sense.",
            ],
          },
        },
        {
          id: "ciecy-u8-extraction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the role of limestone in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Limestone role",
                statement: "Removes silica impurities as slag.",
              },
            ],
            steps: [
              {
                reasoning: "CaCO₃ decomposes to CaO + CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CaO reacts with SiO₂ → CaSiO₃ slag.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slag floats and is removed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Limestone decomposes to CaO which reacts with silica impurities to form slag (calcium silicate), removed from the furnace.",
            commonErrors: [
              "Saying it 'adds iron' — it's a flux removing impurities.",
            ],
          },
        },
        {
          id: "ciecy-u8-extraction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the extraction of iron in the blast furnace.",
          parts: [
            {
              label: "a",
              prompt: "Name the iron ore and reducing agent.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the reduction reaction.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the role of limestone and hot air.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement:
                  "Fe₂O₃ + CO → Fe; CaCO₃ removes impurities; hot air sustains combustion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Haematite Fe₂O₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Coke/CO reducing agent.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "CO reduces Fe₂O₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "3CO + Fe₂O₃ → 2Fe + 3CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Limestone → slag removes SiO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Hot air burns coke → heat + CO.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "CO is the actual reductant.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Fe₂O₃+coke (b) 3CO+Fe₂O₃→2Fe+3CO₂ (c) limestone→slag, air→heat+CO",
            commonErrors: ["In (b) using C directly — CO is the reductant."],
          },
        },
        {
          id: "ciecy-u8-extraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is extracted by electrolysis because it is very reactive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Iron" },
              { id: "c", text: "Gold" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Extraction",
                statement: "Very reactive metals need electrolysis.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Aluminium",
            commonErrors: ["Cu and Au need only heating/simple methods."],
          },
        },
        {
          id: "ciecy-u8-extraction-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which metal is least reactive and found native in the Earth?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium" },
              { id: "b", text: "Gold" },
              { id: "c", text: "Iron" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity",
                statement: "Au/Ag/Cu low — native.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Gold",
            commonErrors: ["Na is very reactive."],
          },
        },
        {
          id: "ciecy-u8-extraction-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of iron produced from 10 mol Fe₂O₃ in 3CO + Fe₂O₃ → 2Fe + 3CO₂ (Aᵣ Fe = 56).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1120, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 Fe₂O₃ → 2 Fe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(Fe) = 2 \\times 10 = 20 mol; m = 20 \\times 56 = 1120 g.",
                working: "20 \\times 56",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1120 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1120 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-extraction-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the blast furnace, CO₂ + C → 2CO. Calculate the mass of CO produced when 44 g of CO₂ (Mᵣ = 44) reacts completely with excess carbon (Mᵣ CO = 28).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 56, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 CO₂ → 2 CO; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(CO₂) = 44/44 = 1.0 mol → n(CO) = 2.0 mol.",
                working: "44 / 44 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m(CO) = 2.0 \\times 28 = 56 g.",
                working: "2.0 \\times 28",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "56 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-extraction-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why carbon can reduce iron oxide but cannot reduce aluminium oxide.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement: "C can reduce metals below it; not those above.",
              },
            ],
            steps: [
              {
                reasoning: "Fe is below C in reactivity series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Al is above C — more reactive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "C can't reduce Al₂O₃; electrolysis needed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Iron is less reactive than carbon so coke can reduce its oxide; aluminium is more reactive than carbon so carbon cannot reduce Al₂O₃ — electrolysis is required.",
            commonErrors: ["Saying 'Al is too heavy'."],
          },
        },
        {
          id: "ciecy-u8-extraction-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the percentage of iron in Fe₂O₃ (Aᵣ Fe = 56, O = 16).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 70, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "(2×56)/(2×56+3×16) × 100.",
              },
            ],
            steps: [
              {
                reasoning: "Mᵣ Fe₂O₃ = 112 + 48 = 160.",
                working: "2 \\times 56 + 3 \\times 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage = 112/160 \\times 100 = 70%.",
                working: "112 / 160 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 70%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "70%",
            commonErrors: ["Using Mᵣ = 102 (Al₂O₃) by mistake."],
          },
        },
        {
          id: "ciecy-u8-extraction-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Slag forms by CaO + SiO₂ → CaSiO₃. Calculate the mass of slag produced from 56 g of CaO (Mᵣ = 56) assuming excess SiO₂ and a 1:1 mole ratio (Mᵣ CaSiO₃ = 116).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 116, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "n = m/Mᵣ; 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "n(CaO) = 56/56 = 1.0 mol → n(CaSiO₃) = 1.0 mol.",
                working: "56 / 56",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 1.0 \\times 116 = 116 g.",
                working: "1.0 \\times 116",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "116 g",
            commonErrors: ["Using Mᵣ of CaO for slag."],
          },
        },
        {
          id: "ciecy-u8-extraction-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the role of hot air in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hot air",
                statement: "Burns coke → heat + CO.",
              },
            ],
            steps: [
              { reasoning: "O₂ in air burns coke.", marks: 1, markCode: "M" },
              {
                reasoning: "Provides heat for furnace.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forms CO₂ → CO (reducing agent).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Hot air supplies oxygen to burn coke, providing the high temperature needed and producing CO/CO₂ which generate the CO reducing agent.",
            commonErrors: ["Saying air reduces the ore directly."],
          },
        },
        {
          id: "ciecy-u8-extraction-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal is extracted by simple heating of its ore?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Magnesium" },
              { id: "b", text: "Sodium" },
              { id: "c", text: "Gold" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Low reactivity",
                statement: "Au/Ag found native.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Gold",
            commonErrors: ["Al/Na/Mg need electrolysis."],
          },
        },
        {
          id: "ciecy-u8-extraction-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the extraction of a metal by carbon reduction using iron as an example.",
          parts: [
            { label: "a", prompt: "Name ore and reducing agent.", marks: 2 },
            { label: "b", prompt: "Write main reduction equation.", marks: 2 },
            {
              label: "c",
              prompt: "Explain role of limestone and hot air.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Blast furnace",
                statement: "Fe₂O₃ + CO → Fe; limestone→slag; air→heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Haematite Fe₂O₃; coke/CO.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fe₂O₃ + 3CO → 2Fe + 3CO₂.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Limestone removes silica as slag.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Hot air burns coke → heat.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "CO₂ + C → 2CO reductant.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) Fe₂O₃+coke (b) eqn (c) slag/heat/CO",
            commonErrors: ["Using C not CO as reducer."],
          },
        },
        {
          id: "ciecy-u8-extraction-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The main iron ore used in the blast furnace is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bauxite" },
              { id: "b", text: "Malachite" },
              { id: "c", text: "Galena" },
              { id: "d", text: "Haematite" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Iron ore",
                statement: "Haematite Fe₂O₃.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Haematite",
            commonErrors: ["Bauxite is aluminium ore."],
          },
        },
        {
          id: "ciecy-u8-extraction-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Metals above carbon in the reactivity series are extracted by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Heating alone" },
              { id: "b", text: "Electrolysis" },
              { id: "c", text: "Filtering" },
              { id: "d", text: "Carbon reduction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity",
                statement: "Above C → electrolysis.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Electrolysis",
            commonErrors: ["Below C → carbon reduction."],
          },
        },
      ],
    },
    {
      id: "ciecy-u8-corrosion",
      title: "Corrosion and alloys",
      skill:
        "Explain rusting, prevention methods and the properties of alloys.",
      lesson: {
        sections: [
          {
            heading: "Rusting",
            figure: rustingFigure(),
            body: "Iron + oxygen + water → hydrated iron(III) oxide (rust). Needs **both O₂ and H₂O**. Faster with salts, scratches. Only iron/rust — aluminium forms protective oxide layer so doesn't rust visibly.",
          },
          {
            heading: "Prevention",
            figure: acctTable(
              ["Method", "How it works"],
              [
                ["Painting / oiling", "Barrier excludes O₂ and H₂O"],
                ["Galvanising (Zn)", "Zn sacrificially corrodes instead of Fe"],
                ["Tin plating", "Barrier — but Fe rusts if scratched"],
                [
                  "Alloying (stainless steel)",
                  "Cr forms protective oxide layer",
                ],
              ],
              {
                caption:
                  "Prevention either blocks the reactants or sacrifices a more reactive metal.",
              },
            ),
            body: "- **Barrier**: paint, oil, plastic coating.\n- **Galvanising**: zinc coating (sacrificial — Zn oxidises first).\n- **Sacrificial protection**: attach more reactive metal (Mg/Zn).\n- **Tin plating**: only works if coating intact.",
          },
          {
            heading: "Alloys",
            figure: acctTable(
              ["Alloy", "Composition", "Advantage"],
              [
                ["Steel", "Fe + C", "Stronger than pure iron"],
                ["Stainless steel", "Fe + Cr + Ni", "Resists corrosion"],
                ["Brass", "Cu + Zn", "Harder, golden colour"],
              ],
              {
                caption:
                  "Different-sized atoms disrupt layers → harder, often more corrosion-resistant.",
              },
            ),
            body: "Mixture of metals → different sized atoms disrupt lattice → harder/stronger. Steel (Fe+C) harder than pure Fe; brass (Cu+Zn); duralumin (Al+Cu+Mg).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does galvanised iron resist rusting even when scratched?",
          figure: rustingFigure({
            caption:
              "Zinc is more reactive than iron — it corrodes preferentially, protecting the iron.",
          }),
          solution:
            "Zinc is more reactive than iron — it oxidises preferentially (sacrificial protection), protecting the iron underneath even at scratches.",
        },
      },
      questions: [
        {
          id: "ciecy-u8-corrosion-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What two conditions are needed for iron to rust?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water only" },
              { id: "b", text: "Heat and light" },
              { id: "c", text: "Oxygen only" },
              { id: "d", text: "Oxygen and water" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rusting",
                statement: "Needs O₂ + H₂O.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "O_2 + H_2O",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Oxygen and water",
            commonErrors: ["Only one — both required."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how galvanising prevents rusting.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Galvanising",
                statement: "Zinc coating; Zn oxidises preferentially.",
              },
            ],
            steps: [
              { reasoning: "Zinc coating barrier.", marks: 1, markCode: "M" },
              {
                reasoning: "Zn more reactive → sacrificial.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Iron is coated with zinc; zinc is more reactive so it oxidises preferentially, protecting the iron even at scratches (sacrificial protection).",
            commonErrors: [
              "Saying it just 'covers' — the sacrificial aspect is key.",
            ],
          },
        },
        {
          id: "ciecy-u8-corrosion-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why alloys are harder than pure metals.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alloys",
                statement: "Different sized atoms disrupt lattice → harder.",
              },
            ],
            steps: [
              {
                reasoning: "Alloy = mixture of atoms.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different sizes disrupt regular lattice.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Layers can't slide easily → harder.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Alloy atoms of different sizes disrupt the regular lattice, preventing layers from sliding past each other — making the material harder and stronger.",
            commonErrors: [
              "Saying 'more atoms = harder' — it's the lattice disruption.",
            ],
          },
        },
        {
          id: "ciecy-u8-corrosion-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the rusting of iron and methods to prevent it.",
          parts: [
            {
              label: "a",
              prompt: "State the conditions needed for rusting.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write the word equation for rusting.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe two prevention methods.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rusting",
                statement:
                  "Fe + O₂ + H₂O → hydrated iron(III) oxide; prevent via barrier/sacrificial.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Oxygen.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Water.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Iron + oxygen + water → rust.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Hydrated iron(III) oxide.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Galvanising (zinc).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sacrificial (Mg/Zn anode).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Painting/oiling barrier.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid method.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Complete two methods.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) O₂+H₂O (b) Fe+O₂+H₂O→rust (c) galvanise, sacrificial, paint",
            commonErrors: ["In (c) only listing methods without explanation."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Iron rusts only when both of these are present:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen and water" },
              { id: "b", text: "Oxygen and heat" },
              { id: "c", text: "Light and air" },
              { id: "d", text: "Water and salt only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rusting",
                statement: "Needs O₂ + H₂O.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Oxygen and water",
            commonErrors: ["Salt speeds it but isn't essential."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Galvanising iron means coating it with:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Paint" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Tin" },
              { id: "d", text: "Zinc" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Galvanising",
                statement: "Zinc coating.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Zinc",
            commonErrors: ["Tin plating is different."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Rust is hydrated iron(III) oxide. If pure iron Fe (Aᵣ = 56) forms Fe₂O₃ (Mᵣ = 160), calculate the mass of rust formed from 28 g of iron, assuming complete conversion to Fe₂O₃.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 40, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "2 Fe → 1 Fe₂O₃." },
            ],
            steps: [
              {
                reasoning: "n(Fe) = 28/56 = 0.5 mol → n(Fe₂O₃) = 0.25 mol.",
                working: "28 / 56 \\div 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 0.25 \\times 160 = 40 g.",
                working: "0.25 \\times 160",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "When iron corrodes, Fe → Fe³⁺ + 3e⁻. Calculate the number of moles of electrons released when 0.5 mol of Fe atoms are oxidised.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electrons",
                statement: "n(e⁻) = 3 \\times n(Fe).",
              },
            ],
            steps: [
              {
                reasoning: "n(e⁻) = 3 \\times 0.5 = 1.5 mol.",
                working: "3 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1.5 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.5 mol",
            commonErrors: ["Using 2 electrons (Fe²⁺)."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Brass is an alloy of copper and zinc. A sample contains 6.5 g Cu (Aᵣ = 65) and 2.6 g Zn (Aᵣ = 65). (a) Calculate total mass. (b) Calculate percentage of copper.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 9.1, unit: "g" },
              { label: "b", answer: 71.4, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "% = part/whole \\times 100.",
              },
            ],
            steps: [
              {
                reasoning: "(a) total = 6.5 + 2.6 = 9.1 g.",
                working: "6.5 + 2.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) %Cu = 6.5/9.1 \\times 100 = 71.4%.",
                working: "6.5 / 9.1 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 9.1 g (b) 71.4%",
            commonErrors: ["Using only Cu mass as total."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Steel contains 1.2% carbon by mass. Calculate the mass of carbon in 500 g of steel.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = %/100 \\times total.",
              },
            ],
            steps: [
              {
                reasoning: "mass C = 1.2/100 \\times 500 = 6.0 g.",
                working: "0.012 \\times 500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 6 g.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 g",
            commonErrors: ["Using 1.2 g per 100 g confusion."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does aluminium not rust visibly even though it is reactive?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Aluminium",
                statement: "Protective oxide layer.",
              },
            ],
            steps: [
              { reasoning: "Forms thin Al₂O₃ layer.", marks: 1, markCode: "M" },
              {
                reasoning: "Layer adheres and prevents further corrosion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Aluminium forms a thin, adherent layer of aluminium oxide that protects the metal underneath from further reaction with oxygen and water.",
            commonErrors: ["Saying 'aluminium doesn't react'."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how sacrificial protection prevents rusting of iron.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial",
                statement: "More reactive metal corrodes preferentially.",
              },
            ],
            steps: [
              {
                reasoning: "Attach Zn or Mg to iron.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More reactive metal oxidises first.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Iron protected underneath.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A more reactive metal (Zn/Mg) attached to iron oxidises preferentially, so the iron does not rust — the sacrificial metal is 'used up' instead.",
            commonErrors: ["Attaching a less reactive metal."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is galvanised iron better protected than tin-plated iron when scratched?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zinc is cheaper" },
              { id: "b", text: "Tin is more reactive" },
              { id: "c", text: "Tin doesn't coat iron" },
              { id: "d", text: "Zinc is more reactive than iron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sacrificial",
                statement: "Zn more reactive than Fe.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Zinc is more reactive than iron",
            commonErrors: ["Tin is less reactive — scratch exposes iron."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the rusting of iron and how to prevent it.",
          parts: [
            { label: "a", prompt: "Conditions for rusting.", marks: 2 },
            { label: "b", prompt: "Word equation for rusting.", marks: 2 },
            {
              label: "c",
              prompt: "Three prevention methods with reasons.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rusting",
                statement: "Fe+O₂+H₂O→rust; prevent via barrier/sacrificial.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Oxygen and water.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Iron + oxygen + water → hydrated iron(III) oxide.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Galvanising (Zn barrier+sacrificial).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Painting/oiling (barrier).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sacrificial anode (Mg/Zn).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reasons given.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) O₂+H₂O (b) word eqn (c) galvanise/paint/sacrificial",
            commonErrors: ["In (c) methods without explanation."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a barrier method of preventing rust?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding acid" },
              { id: "b", text: "Painting" },
              { id: "c", text: "Adding salt" },
              { id: "d", text: "Heating" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Barrier",
                statement: "Paint/oil/plastic blocks O₂+H₂O.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Painting",
            commonErrors: ["Salt speeds rusting."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Alloys are harder than pure metals because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are hotter" },
              { id: "b", text: "They have more atoms" },
              { id: "c", text: "Different sized atoms disrupt the lattice" },
              { id: "d", text: "They are purer" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alloys",
                statement: "Lattice disruption → harder.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Different sized atoms disrupt the lattice",
            commonErrors: ["Not about atom count."],
          },
        },
        {
          id: "ciecy-u8-corrosion-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows two iron nails: one wrapped in magnesium ribbon and one wrapped in copper wire, both left in damp air. Predict which nail rusts first and explain your reasoning using the conditions for rusting and the reactivity series.",
          figure: rustingFigure({
            caption:
              "Rusting needs both oxygen and water; prevention can be physical or electrochemical.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rusting",
                statement:
                  "Iron rusts only when both oxygen and water are present; it is an electrochemical oxidation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both nails have O₂ and H₂O available — both could rust.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mg is above Fe in the reactivity series → Mg oxidises preferentially, protecting the iron (sacrificial protection).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cu is below Fe → copper cannot protect iron; if anything it accelerates rusting via galvanic coupling.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The Mg-wrapped nail resists rusting; the Cu-wrapped nail rusts (possibly faster).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The copper-wrapped nail rusts first — Mg sacrifices itself to protect iron, while Cu cannot.",
            commonErrors: [
              "Thinking any metal coating protects — only metals MORE reactive than iron (like Zn, Mg) give sacrificial protection.",
              "Forgetting rusting needs both water AND oxygen.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u8-metals-notes",
      title: "Metals — revision notes",
      summary:
        "Extraction by reactivity, blast furnace, rusting, prevention, alloys.",
      sections: [
        {
          heading: "Key facts",
          body: "Very reactive (Al,Na) → electrolysis; middle (Fe,Zn) → carbon reduction; low (Au,Ag) → native. Blast furnace: Fe₂O₃+coke+limestone+air. Rust needs O₂+H₂O. Prevent: galvanise, sacrificial, paint. Alloys harder (lattice disruption).",
        },
        {
          heading: "Exam technique",
          body: "- Match extraction method to reactivity position.\n- Galvanising = sacrificial (Zn oxidises first).",
        },
      ],
    },
  ],
};

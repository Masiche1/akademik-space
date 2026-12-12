import type { Lesson } from "../../../types.ts";
import {
  compareTables,
  blastFurnaceFigure,
  aluminiumCellFigure,
  rustingFigure,
  metallicFigure,
  acctTable,
} from "../figures.ts";

export const lesson181: Lesson = {
  id: "olchem-u8-lesson-8-1",
  code: "8-1",
  title: "Metals: Properties, Extraction and Corrosion",
  goal: "I CAN describe metal properties, extraction methods and corrosion.",
  standards: ["5070 8.1", "5070 8.2", "5070 8.3"],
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
      id: "olchem-u8-extraction",
      title: "Metal extraction",
      skill:
        "Explain how extraction method depends on metal reactivity and describe the blast furnace.",
      lesson: {
        sections: [
          {
            heading: "Extraction by reactivity",
            figure: compareTables(
              {
                title: "Above carbon (K–Al)",
                columns: ["Method", "Examples"],
                rows: [
                  ["electrolysis of molten compound", "Al, Na, Mg"],
                  ["carbon cannot reduce them", "too reactive"],
                ],
              },
              {
                title: "Below carbon (Zn–Au)",
                columns: ["Method", "Examples"],
                rows: [
                  ["reduction with carbon/coke", "Fe, Zn, Pb, Cu"],
                  ["native / simple heating", "Au, Ag"],
                ],
              },
              {
                caption:
                  "Carbon sits in the middle of the reactivity series — it can only reduce metals below it.",
              },
            ),
            body: "| Reactivity | Method | Examples |\n|---|---|---|\n| Very high (K–Al) | electrolysis of molten compound | Al, Na, Mg |\n| Middle (Zn–Cu) | reduction with carbon/coke | Fe, Zn, Pb, Cu |\n| Low (Cu, Ag, Au) | found native / simple heating | Au, Ag |",
          },
          {
            heading: "Blast furnace (iron)",
            figure: blastFurnaceFigure({
              caption:
                "Blast furnace: coke + hot air makes CO, which reduces Fe₂O₃ to Fe; limestone removes silica as slag.",
            }),
            body: "Haematite (Fe₂O₃) + coke (C) + limestone (CaCO₃) + hot air.\n- C + O₂ → CO₂; CO₂ + C → 2CO\n- 3CO + Fe₂O₃ → 2Fe + 3CO₂\n- CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why is aluminium extracted by electrolysis but iron by carbon reduction?",
          figure: aluminiumCellFigure({
            caption:
              "Aluminium is above carbon in the reactivity series — only molten electrolysis can extract it; iron is below carbon and can be reduced by CO.",
          }),
          solution:
            "Aluminium is very reactive — carbon can't reduce it; needs electrolysis. Iron is less reactive — carbon can reduce its oxide in the blast furnace.",
        },
      },
      questions: [
        {
          id: "olchem-u8-extraction-q1",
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
          id: "olchem-u8-extraction-q2",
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
          id: "olchem-u8-extraction-q3",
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
          id: "olchem-u8-extraction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the extraction of iron in the blast furnace.",
          figure: blastFurnaceFigure({
            caption:
              "Charge of iron ore + coke + limestone enters the top; hot air blasts in at the tuyeres; molten iron taps out below.",
          }),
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
          id: "olchem-u8-extraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gold is found native (uncombined) in the Earth because it is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "very reactive" },
              { id: "b", text: "a good conductor" },
              { id: "c", text: "the least reactive metal" },
              { id: "d", text: "very dense" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Least reactive = native.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Au unreactive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** the least reactive metal",
            commonErrors: [
              "Density/conductivity don't explain native occurrence.",
            ],
          },
        },
        {
          id: "olchem-u8-extraction-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Metals extracted by electrolysis of molten compounds are those that are...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "below carbon in the reactivity series" },
              { id: "b", text: "above carbon in the reactivity series" },
              { id: "c", text: "unreactive metals" },
              { id: "d", text: "the least reactive" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extraction",
                statement: "Above C → electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{above C} \\to \\text{electrolysis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** above carbon in the reactivity series",
            commonErrors: ["Carbon cannot reduce metals above it."],
          },
        },
        {
          id: "olchem-u8-extraction-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2$, calculate the moles of Fe produced from $1.50$ mol of Fe₂O₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol Fe₂O₃ → 2 mol Fe.",
              },
            ],
            steps: [
              {
                reasoning: "$1.50 \\times 2 = 3.0$ mol.",
                working: "n(Fe) = 1.50 \\times 2 = 3.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3.0$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-extraction-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{CO}_2 + \\text{C} \\rightarrow 2\\text{CO}$, calculate the moles of CO produced from $1.20$ mol of CO₂.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol CO₂ → 2 mol CO.",
              },
            ],
            steps: [
              {
                reasoning: "$1.20 \\times 2 = 2.4$ mol.",
                working: "n(CO) = 1.20 \\times 2 = 2.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$2.4$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-extraction-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which metal is extracted by reduction with carbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Potassium" },
              { id: "b", text: "Zinc" },
              { id: "c", text: "Sodium" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Middle reactivity → carbon reduction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Zn middle}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Zinc",
            commonErrors: ["Al, Na, K are above carbon — need electrolysis."],
          },
        },
        {
          id: "olchem-u8-extraction-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For $\\text{CO}_2 + \\text{C} \\rightarrow 2\\text{CO}$, if $0.80$ mol of CO₂ reacts, calculate the moles of CO formed.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 mol CO₂ → 2 mol CO.",
              },
            ],
            steps: [
              {
                reasoning: "$0.80 \\times 2 = 1.6$ mol.",
                working: "n(CO) = 0.80 \\times 2 = 1.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.6$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-extraction-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Slag in the blast furnace is mainly...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "unreacted ore" },
              { id: "b", text: "carbon monoxide" },
              { id: "c", text: "calcium silicate" },
              { id: "d", text: "molten iron" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Slag",
                statement: "CaSiO₃ impurity product.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CaSiO}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** calcium silicate",
            commonErrors: ["Slag is a waste product, not iron."],
          },
        },
        {
          id: "olchem-u8-extraction-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the method of extracting a metal depends on its position in the reactivity series.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extraction",
                statement: "Reactivity determines method.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Very reactive metals (above C) cannot be reduced by carbon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They need electrolysis of molten compounds.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Middle reactivity metals are reduced by carbon/CO.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Least reactive found native or by simple heating.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metals above carbon in the reactivity series are too reactive for carbon reduction and need electrolysis; middle reactivity metals are reduced by carbon or carbon monoxide; the least reactive are found native or extracted by simple heating.",
            commonErrors: ["Saying all metals use the same method."],
          },
        },
        {
          id: "olchem-u8-extraction-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The main iron ore used in the blast furnace is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Galena" },
              { id: "b", text: "Malachite" },
              { id: "c", text: "Bauxite" },
              { id: "d", text: "Haematite" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Iron ore",
                statement: "Haematite = Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Fe}_2\\text{O}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Haematite",
            commonErrors: ["Bauxite is aluminium ore."],
          },
        },
        {
          id: "olchem-u8-extraction-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2$, calculate the moles of CO needed to produce $2.0$ mol of Fe.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "3 mol CO → 2 mol Fe.",
              },
            ],
            steps: [
              {
                reasoning: "$n(CO) = 2.0 \\times \\frac{3}{2} = 3.0$ mol.",
                working: "n(CO) = 2.0 \\times \\frac{3}{2} = 3.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3.0$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-extraction-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the main reactions that occur in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Blast furnace",
                statement: "C→CO₂→CO→reduce Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning: "Coke burns: C + O₂ → CO₂ (provides heat).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO₂ + C → 2CO (forming reducing agent).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO reduces Fe₂O₃ → Fe + CO₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Coke burns to CO₂ which reacts with more coke to form CO; CO then reduces iron(III) oxide to iron, itself being oxidised back to CO₂.",
            commonErrors: ["Saying coke directly reduces the ore — CO does."],
          },
        },
        {
          id: "olchem-u8-extraction-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain how metals are extracted from their ores.",
          parts: [
            {
              label: "a",
              prompt: "Match each reactivity group to its extraction method.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the key reactions in the blast furnace.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State the products of the blast furnace.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Extraction",
                statement: "Reactivity → method.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Very high reactivity → electrolysis.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Middle → carbon/CO reduction; low → native.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct grouping.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "C + O₂ → CO₂; CO₂ + C → 2CO.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "CO reduces Fe₂O₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Limestone removes silica as slag.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Molten iron + slag + waste gases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete products.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) electrolysis/carbon/native by reactivity (b) CO forms then reduces Fe₂O₃ (c) Fe+slag+gases",
            commonErrors: ["In (a) putting aluminium with carbon reduction."],
          },
        },
      ],
    },
    {
      id: "olchem-u8-corrosion",
      title: "Corrosion and alloys",
      skill:
        "Explain rusting, prevention methods and the properties of alloys.",
      lesson: {
        sections: [
          {
            heading: "Rusting",
            figure: rustingFigure({
              caption:
                "Rusting needs BOTH water and oxygen — an electrochemical process producing hydrated iron(III) oxide.",
            }),
            body: "Iron + oxygen + water → hydrated iron(III) oxide (rust). Needs **both O₂ and H₂O**. Faster with salts, scratches. Only iron/rust — aluminium forms protective oxide layer so doesn't rust visibly.",
          },
          {
            heading: "Prevention",
            figure: compareTables(
              {
                title: "Barrier methods",
                columns: ["Method", "How it works", "Weakness"],
                rows: [
                  [
                    "Paint / oil / plastic",
                    "blocks O₂ and H₂O",
                    "fails when scratched",
                  ],
                  [
                    "Tin plating",
                    "physical coating",
                    "fails if coating damaged",
                  ],
                ],
              },
              {
                title: "Sacrificial methods",
                columns: ["Method", "How it works", "Weakness"],
                rows: [
                  [
                    "Galvanising (Zn)",
                    "Zn oxidises first",
                    "coating must last",
                  ],
                  [
                    "Sacrificial anode (Mg/Zn)",
                    "more reactive metal corrodes",
                    "anode needs replacing",
                  ],
                ],
              },
              {
                caption:
                  "Sacrificial protection keeps working even at scratches because the coating metal corrodes preferentially.",
              },
            ),
            body: "- **Barrier**: paint, oil, plastic coating.\n- **Galvanising**: zinc coating (sacrificial — Zn oxidises first).\n- **Sacrificial protection**: attach more reactive metal (Mg/Zn).\n- **Tin plating**: only works if coating intact.",
          },
          {
            heading: "Alloys",
            figure: metallicFigure({
              caption:
                "Metallic lattice: in an alloy, differently sized atoms disrupt the regular arrangement — layers cannot slide easily, making the alloy harder.",
            }),
            body: "Mixture of metals → different sized atoms disrupt lattice → harder/stronger. Steel (Fe+C) harder than pure Fe; brass (Cu+Zn); duralumin (Al+Cu+Mg).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does galvanised iron resist rusting even when scratched?",
          figure: rustingFigure({
            caption:
              "Zinc coating on iron: at a scratch, Zn (more reactive) oxidises preferentially and protects the iron underneath.",
          }),
          solution:
            "Zinc is more reactive than iron — it oxidises preferentially (sacrificial protection), protecting the iron underneath even at scratches.",
        },
      },
      questions: [
        {
          id: "olchem-u8-corrosion-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What two conditions are needed for iron to rust?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen and water" },
              { id: "b", text: "Heat and light" },
              { id: "c", text: "Water only" },
              { id: "d", text: "Oxygen only" },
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
            steps: [
              {
                reasoning: "Recall.",
                working: "O_2 + H_2O",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Oxygen and water",
            commonErrors: ["Only one — both required."],
          },
        },
        {
          id: "olchem-u8-corrosion-q2",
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
          id: "olchem-u8-corrosion-q3",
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
          id: "olchem-u8-corrosion-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the rusting of iron and methods to prevent it.",
          figure: rustingFigure({
            caption:
              "Rusting needs both water and oxygen; galvanising and sacrificial anodes prevent it.",
          }),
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
          id: "olchem-u8-corrosion-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Rust is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "iron(II) oxide" },
              { id: "b", text: "iron carbonate" },
              { id: "c", text: "iron hydroxide only" },
              { id: "d", text: "hydrated iron(III) oxide" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rust",
                statement: "Hydrated iron(III) oxide.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Fe(III) oxide hydrate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** hydrated iron(III) oxide",
            commonErrors: ["Rust is not simply Fe₂O₃ — it is hydrated."],
          },
        },
        {
          id: "olchem-u8-corrosion-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which method protects iron even when the coating is scratched?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Galvanising" },
              { id: "b", text: "Painting" },
              { id: "c", text: "Oiling" },
              { id: "d", text: "Plastic dipping" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Galvanising",
                statement: "Zinc = barrier + sacrificial.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Zn sacrificial}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Galvanising",
            commonErrors: ["Barrier methods fail once scratched."],
          },
        },
        {
          id: "olchem-u8-corrosion-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $4\\text{Fe} + 3\\text{O}_2 \\rightarrow 2\\text{Fe}_2\\text{O}_3$, calculate the moles of O₂ needed to react with $0.80$ mol of Fe.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.6 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "4 mol Fe : 3 mol O₂.",
              },
            ],
            steps: [
              {
                reasoning: "$n(O_2) = 0.80 \\times \\frac{3}{4} = 0.60$ mol.",
                working: "n(O_2) = 0.80 \\times \\frac{3}{4} = 0.6",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.60$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-corrosion-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $4\\text{Fe} + 3\\text{O}_2 \\rightarrow 2\\text{Fe}_2\\text{O}_3$, calculate the moles of Fe₂O₃ produced from $1.2$ mol of O₂.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.8 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "3 mol O₂ → 2 mol Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n(Fe_2O_3) = 1.2 \\times \\frac{2}{3} = 0.80$ mol.",
                working: "n = 1.2 \\times \\frac{2}{3} = 0.8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.80$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-corrosion-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does aluminium not rust visibly like iron?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is less reactive than iron" },
              { id: "b", text: "It contains no oxygen" },
              { id: "c", text: "It forms a protective oxide layer" },
              { id: "d", text: "It is a better conductor" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Aluminium",
                statement: "Protective oxide layer.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{oxide layer}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It forms a protective oxide layer",
            commonErrors: ["Aluminium is MORE reactive than iron."],
          },
        },
        {
          id: "olchem-u8-corrosion-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "During corrosion $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$. Calculate the moles of electrons lost when $0.25$ mol of Zn corrodes.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Half equation",
                statement: "1 mol Zn → 2 mol e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "$0.25 \\times 2 = 0.50$ mol e⁻.",
                working: "n(e^-) = 0.25 \\times 2 = 0.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.50$ mol",
            commonErrors: ["Using 1 electron per Zn atom."],
          },
        },
        {
          id: "olchem-u8-corrosion-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An alloy is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "a gaseous mixture" },
              { id: "b", text: "a pure metal" },
              {
                id: "c",
                text: "a mixture of metals (or a metal and non-metal)",
              },
              { id: "d", text: "a compound of two non-metals" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alloy",
                statement: "Mixture of metals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{mixture}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** a mixture of metals (or a metal and non-metal)",
            commonErrors: ["An alloy is a mixture, not a compound."],
          },
        },
        {
          id: "olchem-u8-corrosion-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare barrier protection and sacrificial protection of iron.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Protection",
                statement: "Barrier blocks; sacrificial corrodes first.",
              },
            ],
            steps: [
              {
                reasoning: "Barrier (paint/oil) blocks O₂ and H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Barrier fails if scratched — iron exposed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sacrificial uses more reactive metal (Zn/Mg).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sacrificial metal corrodes preferentially even at scratches.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Barrier protection (paint, oil) physically blocks oxygen and water but fails if scratched; sacrificial protection attaches a more reactive metal (Zn/Mg) which corrodes preferentially, protecting the iron even at scratches.",
            commonErrors: ["Saying barrier protection works at scratches."],
          },
        },
        {
          id: "olchem-u8-corrosion-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is used in jewellery because it does not corrode?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Gold" },
              { id: "c", text: "Iron" },
              { id: "d", text: "Zinc" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gold",
                statement: "Unreactive → no corrosion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Au unreactive}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Gold",
            commonErrors: ["Copper tarnishes; iron rusts."],
          },
        },
        {
          id: "olchem-u8-corrosion-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $4\\text{Fe} + 3\\text{O}_2 \\rightarrow 2\\text{Fe}_2\\text{O}_3$, calculate the moles of Fe needed to produce $0.60$ mol of Fe₂O₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 mol Fe₂O₃ → 4 mol Fe.",
              },
            ],
            steps: [
              {
                reasoning: "$n(Fe) = 0.60 \\times \\frac{4}{2} = 1.2$ mol.",
                working: "n(Fe) = 0.60 \\times 2 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-corrosion-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why alloys are harder and stronger than pure metals.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Alloys",
                statement: "Lattice disruption → harder.",
              },
            ],
            steps: [
              {
                reasoning: "Alloy atoms are of different sizes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They disrupt the regular lattice arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Layers cannot slide easily → harder/stronger.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Atoms of different sizes in an alloy disrupt the regular lattice, preventing layers of atoms from sliding over each other, making the alloy harder and stronger than the pure metal.",
            commonErrors: [
              "Saying 'more atoms = harder' — it is the disruption.",
            ],
          },
        },
        {
          id: "olchem-u8-corrosion-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe rusting of iron and the methods used to prevent it.",
          parts: [
            {
              label: "a",
              prompt: "State the conditions and product of rusting.",
              marks: 3,
            },
            { label: "b", prompt: "Describe two barrier methods.", marks: 2 },
            {
              label: "c",
              prompt: "Describe sacrificial protection including galvanising.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Corrosion",
                statement: "O₂+H₂O→rust; barrier/sacrificial prevent.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Needs oxygen.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Needs water.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Product: hydrated iron(III) oxide.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Paint/oil/plastic blocks O₂+H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two valid barrier methods.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Attach more reactive metal (Zn/Mg).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "It corrodes preferentially.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Galvanising = zinc coating (barrier + sacrificial).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) O₂+H₂O→hydrated Fe(III) oxide (b) paint/oil barrier (c) Zn/Mg sacrificial, galvanise",
            commonErrors: ["In (c) attaching a LESS reactive metal."],
          },
        },
        {
          id: "cieolc-u8-corrosion-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identical iron nails were placed in four conditions for two weeks. The table shows the mass of each nail lost. (a) State which nail corroded most and which corroded least. (b) Explain why the galvanised nail lost less mass than the bare nail even though both were exposed to water and oxygen.",
          figure: acctTable(
            ["Nail setup", "Water present", "Oxygen present", "Mass loss / g"],
            [
              ["Bare nail, damp air", "yes", "yes", "2.4"],
              ["Bare nail, boiled water (no air)", "yes", "no", "0.1"],
              ["Bare nail, dry air", "no", "yes", "0.0"],
              ["Galvanised nail, damp air", "yes", "yes", "0.3"],
            ],
            {
              title: "Corrosion experiment — mass loss after 14 days",
              caption: "Compare the conditions and the mass lost by each nail.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rusting conditions",
                statement:
                  "Iron rusts only when BOTH water and oxygen are present.",
              },
              {
                kind: "property",
                name: "Galvanising",
                statement:
                  "Zinc is more reactive — it oxidises preferentially (sacrificial protection).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Bare nail in damp air lost most mass (2.4 g); dry-air nail lost none (0.0 g).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Boiled-water nail lost almost nothing (0.1 g) — no oxygen.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Galvanised nail lost only 0.3 g — zinc oxidised instead of iron.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Zn is more reactive than Fe so it corrodes preferentially, protecting the iron even though water and oxygen are present.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Most: bare nail in damp air (2.4 g); least: bare nail in dry air (0.0 g). (b) Zinc is more reactive than iron, so it oxidises preferentially — the iron is protected by sacrificial protection even though water and oxygen are present.",
            commonErrors: [
              "Attributing the galvanised nail's low loss to the zinc merely 'blocking' water — the sacrificial mechanism is the point.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u8-metals-notes",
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

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  blastFurnaceFigure,
  aluminiumCellFigure,
} from "../figures.ts";

export const lesson183: Lesson = {
  id: "olchem-u8-lesson-8-3",
  code: "8-3",
  title: "Extraction in Detail: Iron and Aluminium",
  goal: "I CAN describe the blast furnace for iron and electrolysis for aluminium extraction.",
  standards: ["5070 8.3"],
  vocabulary: [
    {
      term: "Blast furnace",
      definition: "Tall furnace reducing iron ore with coke and limestone.",
    },
    {
      term: "Coke",
      definition: "Carbon fuel/reducing agent in blast furnace.",
    },
    {
      term: "Limestone (CaCO₃)",
      definition: "Added to remove silica impurities as slag.",
    },
    {
      term: "Slag",
      definition: "Calcium silicate waste product floating on molten iron.",
    },
    {
      term: "Cast iron",
      definition: "Iron from blast furnace — high carbon, brittle.",
    },
    {
      term: "Steel",
      definition:
        "Iron + controlled carbon (0.1-1.5%) — stronger, less brittle.",
    },
    {
      term: "Electrolytic extraction",
      definition: "Using electricity to reduce metal ions (Al, Na, Mg).",
    },
    {
      term: "Cryolite",
      definition:
        "AlF₃/Na₃AlF₆ mixture lowering Al₂O₃ melting point in electrolysis.",
    },
  ],
  concepts: [
    {
      id: "olchem-u8-blast-furnace",
      title: "The blast furnace",
      skill: "Describe iron extraction, reactions and products.",
      lesson: {
        sections: [
          {
            heading: "Inputs",
            figure: acctTable(
              ["Input", "Role in the furnace"],
              [
                ["Iron ore (haematite, Fe₂O₃)", "source of iron"],
                ["Coke (C)", "fuel + source of CO reducing agent"],
                ["Limestone (CaCO₃)", "flux — removes silica as slag"],
                ["Hot air", "provides O₂ for combustion"],
              ],
              {
                caption:
                  "The four inputs to the blast furnace and what each does.",
              },
            ),
            body: "- Iron ore (haematite, Fe₂O₃)\n- Coke (C) — fuel + reducing agent\n- Limestone (CaCO₃) — removes silica impurities\n- Hot air — provides oxygen",
          },
          {
            heading: "Key reactions",
            figure: processFigure(
              [
                {
                  title: "C + O₂ → CO₂",
                  subtitle: "coke burns — heat",
                  icon: "zap",
                },
                {
                  title: "CO₂ + C → 2CO",
                  subtitle: "forms reducing agent",
                  icon: "repeat",
                },
                {
                  title: "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
                  subtitle: "iron reduced",
                  icon: "atom",
                },
                {
                  title: "CaCO₃ → CaO; CaO + SiO₂ → CaSiO₃",
                  subtitle: "slag forms",
                  icon: "git-branch",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "Sequence of reactions inside the blast furnace — CO is recycled as it is oxidised back to CO₂.",
              },
            ),
            body: "1. C + O₂ → CO₂ (heat)\n2. CO₂ + C → 2CO (reducing agent)\n3. Fe₂O₃ + 3CO → 2Fe + 3CO₂ (reduction)\n4. CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag)",
          },
          {
            heading: "Products",
            figure: blastFurnaceFigure({
              caption:
                "Molten iron (cast iron) is tapped from the bottom; slag floats on top and waste gases escape at the top.",
            }),
            body: "- Molten iron (cast iron, ~4% C) — tapped at bottom\n- Slag (CaSiO₃) — floats on top, removed\n- Waste gases (CO₂, CO) — top",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What is the role of limestone in the blast furnace?",
          figure: acctTable(
            ["Step", "Equation", "Purpose"],
            [
              ["1", "CaCO₃ → CaO + CO₂", "decompose limestone"],
              ["2", "CaO + SiO₂ → CaSiO₃", "remove silica impurity as slag"],
            ],
            {
              caption:
                "Limestone is a flux — it converts silica impurities into slag that floats on the iron.",
            },
          ),
          solution:
            "It decomposes to CaO which reacts with silica (SiO₂) impurity to form slag (CaSiO₃), which floats on the iron and is removed.",
        },
      },
      questions: [
        {
          id: "olchem-u8-blast-furnace-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the reducing agent in the blast furnace?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iron ore" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Carbon monoxide" },
              { id: "d", text: "Limestone" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement: "CO reduces Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CO}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Carbon monoxide",
            commonErrors: ["Coke is fuel; CO is actual reducer."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the equation for reduction of iron(III) oxide in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Blast furnace",
                statement: "Fe₂O₃ + 3CO → 2Fe + 3CO₂.",
              },
            ],
            steps: [
              { reasoning: "Equation.", marks: 1, markCode: "M" },
              { reasoning: "Balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
            commonErrors: ["Using C instead of CO as reducer."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the role of limestone in iron extraction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Limestone",
                statement: "Removes silica as slag.",
              },
            ],
            steps: [
              { reasoning: "CaCO₃ → CaO + CO₂.", marks: 1, markCode: "M" },
              {
                reasoning: "CaO + SiO₂ → CaSiO₃ slag.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slag floats and removed.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Limestone decomposes to CaO which reacts with silica impurities to form calcium silicate slag, which floats on the molten iron and is removed.",
            commonErrors: ["Saying 'adds carbon' — it's for impurity removal."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the blast furnace process for extracting iron.",
          figure: blastFurnaceFigure({
            caption:
              "Charge enters the top; hot air enters at the tuyeres; molten iron and slag collect at the bottom.",
          }),
          parts: [
            { label: "a", prompt: "List the raw materials.", marks: 2 },
            { label: "b", prompt: "Describe the key reactions.", marks: 4 },
            { label: "c", prompt: "Describe the products.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Blast furnace",
                statement: "Ore+coke+limestone+air → Fe+slag.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fe₂O₃ ore, coke, limestone, air.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "C burns → CO₂; CO₂+C→2CO.",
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
                reasoning: "Limestone removes silica.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Molten iron bottom.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Slag floats top.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Waste gases escape.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ore/coke/limestone/air (b) CO₂→CO→reduce Fe₂O₃ (c) Fe+slag+gases",
            commonErrors: ["In (b) missing CO formation step."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The molten iron produced in the blast furnace is tapped from...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the middle" },
              { id: "b", text: "the side" },
              { id: "c", text: "the bottom" },
              { id: "d", text: "the top" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement: "Iron sinks to bottom.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bottom}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** the bottom",
            commonErrors: ["Slag floats on top; iron is denser."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Slag produced in the blast furnace is mainly...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "calcium silicate" },
              { id: "b", text: "carbon dioxide" },
              { id: "c", text: "unreacted coke" },
              { id: "d", text: "molten iron" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Slag",
                statement: "CaSiO₃ waste product.",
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
            finalAnswer: "**(a)** calcium silicate",
            commonErrors: ["Slag is not iron — it is the impurity product."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For $\\text{CO}_2 + \\text{C} \\rightarrow 2\\text{CO}$, calculate the moles of CO produced from $1.50$ mol of CO₂.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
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
                reasoning: "$1.50 \\times 2 = 3.0$ mol.",
                working: "n(CO) = 1.50 \\times 2 = 3.0",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$3.0$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2$, calculate the moles of Fe produced from $2.25$ mol of CO.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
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
                reasoning: "$n(Fe) = 2.25 \\times \\frac{2}{3} = 1.5$ mol.",
                working: "n(Fe) = 2.25 \\times \\frac{2}{3} = 1.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.5$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Hot air is blown into the blast furnace to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "carry the ore" },
              { id: "b", text: "cool the furnace" },
              { id: "c", text: "provide oxygen for combustion" },
              { id: "d", text: "remove the slag" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hot air",
                statement: "Provides O₂ for burning coke.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "O_2 \\text{ for combustion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** provide oxygen for combustion",
            commonErrors: ["Hot air provides oxygen, not cooling."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2$ (Mr Fe₂O₃ = 160, Ar Fe = 56), calculate the mass of Fe produced from $80$ g of Fe₂O₃.",
          response: { type: "numeric", parts: [{ label: "a", answer: 56 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 mol Fe₂O₃ → 2 mol Fe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$n(Fe_2O_3) = 80/160 = 0.50$ mol → $n(Fe) = 1.0$ mol.",
                working: "n(Fe) = 0.50 \\times 2 = 1.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass Fe = $1.0 \\times 56 = 56$ g.",
                working: "m = 1.0 \\times 56 = 56",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$56$ g",
            commonErrors: ["Using a 1:1 mole ratio."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Cast iron produced in the blast furnace contains approximately what percentage of carbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0%" },
              { id: "b", text: "0.5%" },
              { id: "c", text: "4%" },
              { id: "d", text: "20%" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cast iron",
                statement: "~4% carbon, brittle.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\approx 4\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 4%",
            commonErrors: ["Steel has less carbon (~0.1–1.5%)."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why carbon monoxide, not coke, is described as the reducing agent in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reducing agent",
                statement: "CO donates electrons to reduce Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning: "Coke burns: C + O₂ → CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO₂ + C → 2CO forms carbon monoxide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO reduces Fe₂O₃ to Fe (itself → CO₂).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "CO is the species actually removing oxygen from the ore.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Coke first burns to CO₂ which reacts with more coke to form CO; it is CO that removes oxygen from Fe₂O₃ (being oxidised back to CO₂), so CO — not coke — is the reducing agent.",
            commonErrors: ["Saying coke directly reduces the ore."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a product of the blast furnace besides iron?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sulphuric acid" },
              { id: "b", text: "Ammonia" },
              { id: "c", text: "Slag" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace products",
                statement: "Fe + slag + gases.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{slag}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Slag",
            commonErrors: ["Slag is the main by-product besides waste gases."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "For $\\text{Fe}_2\\text{O}_3 + 3\\text{CO} \\rightarrow 2\\text{Fe} + 3\\text{CO}_2$, calculate the moles of Fe₂O₃ needed to produce $3.0$ mol of Fe.",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 mol Fe → 1 mol Fe₂O₃.",
              },
            ],
            steps: [
              {
                reasoning: "$n(Fe_2O_3) = 3.0 \\times \\frac{1}{2} = 1.5$ mol.",
                working: "n = 3.0 \\times \\frac{1}{2} = 1.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.5$ mol",
            commonErrors: ["Using a 1:1 ratio."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the products of the blast furnace and how they are separated.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Products",
                statement: "Fe bottom, slag top, gases escape.",
              },
            ],
            steps: [
              {
                reasoning: "Molten iron is tapped from the bottom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slag floats on top and is removed separately.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Waste gases escape from the top.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Molten iron sinks to the bottom and is tapped off; slag (calcium silicate) floats on top and is removed; waste gases (CO₂, CO) escape from the top.",
            commonErrors: ["Saying slag is removed from the bottom."],
          },
        },
        {
          id: "olchem-u8-blast-furnace-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the blast furnace process for extracting iron.",
          parts: [
            { label: "a", prompt: "List the raw materials used.", marks: 2 },
            {
              label: "b",
              prompt: "Describe the key chemical reactions.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe the products and how they are separated.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Blast furnace",
                statement: "Ore + coke + limestone + air → Fe + slag.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Iron ore (haematite), coke, limestone, hot air.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All four named.",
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
                reasoning: "CO reduces Fe₂O₃ → Fe.",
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
                reasoning: "Molten iron tapped at bottom.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Slag floats on top, removed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Waste gases escape top.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ore/coke/limestone/air (b) CO forms→reduces Fe₂O₃ (c) Fe bottom, slag top, gases out",
            commonErrors: ["In (b) omitting the CO formation step."],
          },
        },
      ],
    },
    {
      id: "olchem-u8-aluminium-extraction",
      title: "Electrolytic extraction of aluminium",
      skill: "Describe electrolysis of alumina and why cryolite is used.",
      lesson: {
        sections: [
          {
            heading: "Why electrolysis",
            figure: compareTables(
              {
                title: "Below carbon (e.g. Fe, Zn, Cu)",
                columns: ["Method", "Example"],
                rows: [["reduction with coke/CO", "blast furnace for iron"]],
              },
              {
                title: "Above carbon (e.g. Al, Na, Mg)",
                columns: ["Method", "Example"],
                rows: [
                  ["electrolysis of molten compound", "Al₂O₃ in cryolite"],
                ],
              },
              {
                caption:
                  "Carbon can only reduce metals below it — aluminium sits above carbon and needs electrolysis.",
              },
            ),
            body: "Aluminium is more reactive than carbon — cannot be reduced by coke in a furnace. Must use **electrolysis** of molten Al₂O₃.",
          },
          {
            heading: "The process",
            figure: aluminiumCellFigure({
              caption:
                "Hall–Héroult cell: Al³⁺ is reduced to molten aluminium at the cathode; oxide is oxidised to O₂ at the carbon anodes, which are consumed and replaced.",
            }),
            body: "Al₂O₃ dissolved in **cryolite** (lowers mp from 2050°C to ~950°C — saves energy).\n\nElectrolysis:\n- Cathode (−): Al³⁺ + 3e⁻ → Al (molten aluminium collected)\n- Anode (+): 2O²⁻ → O₂ + 4e⁻ (anodes are carbon, burn away → replaced)",
          },
          {
            heading: "Half equations",
            figure: acctTable(
              ["Electrode", "Reaction", "Product"],
              [
                ["Cathode (−)", "Al³⁺ + 3e⁻ → Al", "molten aluminium"],
                ["Anode (+)", "2O²⁻ → O₂ + 4e⁻", "oxygen (anodes burn away)"],
              ],
              {
                caption:
                  "Reduction at the cathode gives aluminium; oxidation at the anode gives oxygen — 3 mol e⁻ per mol Al.",
              },
            ),
            body: "Cathode: Al³⁺ + 3e⁻ → Al\nAnode: 2O²⁻ − 4e⁻ → O₂ (or C + 2O²⁻ → CO₂ + 4e⁻)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is cryolite added in aluminium extraction?",
          figure: acctTable(
            ["Electrolyte", "Melting point / °C", "Effect"],
            [
              ["Pure Al₂O₃", "~2050", "too hot to electrolyse cheaply"],
              ["Al₂O₃ in cryolite", "~950", "much lower energy cost"],
            ],
            {
              caption:
                "Cryolite is not a catalyst — it dissolves Al₂O₃ and lowers the operating temperature.",
            },
          ),
          solution:
            "It lowers the melting point of Al₂O₃ from ~2050°C to ~950°C, reducing energy costs for electrolysis.",
        },
      },
      questions: [
        {
          id: "olchem-u8-aluminium-extraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why can't aluminium be extracted by heating with carbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It's too reactive — above carbon" },
              { id: "b", text: "It's too light" },
              { id: "c", text: "It's too expensive" },
              { id: "d", text: "It melts too easily" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extraction",
                statement: "Above C needs electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{above C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It's too reactive — above carbon in the series",
            commonErrors: ["Saying 'too expensive' — it's reactivity."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the role of cryolite in aluminium extraction?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cryolite",
                statement: "Lowers melting point.",
              },
            ],
            steps: [
              { reasoning: "Lowers mp of Al₂O₃.", marks: 1, markCode: "M" },
              { reasoning: "Saves energy cost.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Cryolite dissolves Al₂O₃ and lowers its melting point from ~2050°C to ~950°C, reducing the energy needed for electrolysis.",
            commonErrors: ["Saying 'speeds reaction' — it's mp reduction."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write half-equations for aluminium extraction by electrolysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Al electrolysis",
                statement: "Cathode: Al³⁺+3e⁻→Al; anode: O²⁻→O₂.",
              },
            ],
            steps: [
              {
                reasoning: "Cathode: Al³⁺ + 3e⁻ → Al.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Anode: 2O²⁻ → O₂ + 4e⁻.", marks: 1, markCode: "M" },
              { reasoning: "Label electrodes.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Cathode: Al³⁺ + 3e⁻ → Al. Anode: 2O²⁻ → O₂ + 4e⁻",
            commonErrors: ["Swapping cathode/anode products."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the extraction of aluminium by electrolysis.",
          parts: [
            {
              label: "a",
              prompt: "Explain why electrolysis is needed.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the electrolyte and its preparation.",
              marks: 3,
            },
            { label: "c", prompt: "Describe electrode reactions.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Al extraction",
                statement: "Al₂O₃ in cryolite, electrolysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Al above C in series.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Carbon can't reduce it.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Need electrolysis.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Al₂O₃ + cryolite.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cryolite lowers mp.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Molten electrolyte.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Cathode: Al³⁺→Al.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Anode: O²⁻→O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Anodes burn away.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) above C→electrolysis (b) Al₂O₃+cryolite molten (c) Al³⁺→Al cathode, O²⁻→O₂ anode",
            commonErrors: ["In (c) wrong half-equation at anode."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "During the electrolysis of aluminium, at which electrode is molten aluminium produced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cathode" },
              { id: "b", text: "Neither electrode" },
              { id: "c", text: "Both electrodes" },
              { id: "d", text: "Anode" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Al electrolysis",
                statement: "Al³⁺ reduced at cathode.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{cathode}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cathode",
            commonErrors: [
              "Aluminium forms at the cathode where reduction occurs.",
            ],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Cryolite is a mixture of aluminium fluoride (AlF₃) and which other fluoride?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Calcium fluoride (CaF₂)" },
              { id: "b", text: "Hydrogen fluoride (HF)" },
              { id: "c", text: "Sodium fluoride (NaF)" },
              { id: "d", text: "Potassium chloride (KCl)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cryolite",
                statement: "Na₃AlF₆ mixture lowers mp.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NaF}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sodium fluoride (NaF)",
            commonErrors: ["Cryolite is a fluoride mixture, not chloride."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are the carbon anodes in aluminium electrolysis replaced regularly?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They burn away reacting with the oxygen produced",
              },
              { id: "b", text: "They dissolve in the electrolyte" },
              { id: "c", text: "They melt at the operating temperature" },
              { id: "d", text: "They become coated with aluminium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Anodes",
                statement: "Carbon anodes are consumed by O₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** They burn away reacting with the oxygen produced",
            commonErrors: [
              "The anode is oxidised/consumed — it is not just worn.",
            ],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why must the electrolyte in aluminium extraction be kept molten?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To allow the ions to move" },
              { id: "b", text: "To increase the voltage needed" },
              { id: "c", text: "To make it conduct electricity" },
              { id: "d", text: "To prevent aluminium forming" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Molten electrolyte",
                statement: "Ions must be free to move.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ions move}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** To allow the ions to move",
            commonErrors: [
              "Molten state lets ions carry charge — solid ions are fixed.",
            ],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these metals must be extracted by electrolysis because it is above carbon in the reactivity series?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Copper" },
              { id: "b", text: "Zinc" },
              { id: "c", text: "Iron" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extraction method",
                statement: "Above C → electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Al above C}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Aluminium",
            commonErrors: ["Cu, Fe and Zn can be reduced by carbon."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does one Al³⁺ ion gain during electrolysis?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Al³⁺",
                statement: "$\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$",
              },
            ],
            steps: [
              {
                reasoning: "Three electrons balance the +3 charge.",
                working: "3e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Answering 1 — Al³⁺ carries a +3 charge."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many moles of aluminium are deposited when 6 mol of electrons are used to reduce Al³⁺ ions?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Al³⁺",
                statement:
                  "$\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$; 3 mol e⁻ per mol Al",
              },
            ],
            steps: [
              {
                reasoning: "Each mol Al needs 3 mol e⁻.",
                working: "6 \\div 3 = 2 \\text{ mol Al}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 18 — divide electrons by 3."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What mass of aluminium is deposited when 3 mol of electrons are used to reduce Al³⁺ ions? (Ar of Al = 27)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 27, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Al³⁺",
                statement:
                  "$\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$; 1 mol Al = 27 g",
              },
            ],
            steps: [
              {
                reasoning: "3 mol e⁻ → 1 mol Al → 27 g.",
                working:
                  "3 \\text{ mol } e^- \\rightarrow 1 \\text{ mol Al} = 27 \\text{ g}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "27 g",
            commonErrors: ["Multiplying by 3 — 3 mol e⁻ gives only 1 mol Al."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles of electrons are needed to deposit 13.5 g of aluminium? (Ar of Al = 27)",
          response: { type: "numeric", parts: [{ label: "a", answer: 1.5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Al³⁺",
                statement: "$\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$",
              },
            ],
            steps: [
              {
                reasoning: "13.5 g = 0.5 mol Al → 1.5 mol e⁻.",
                working:
                  "0.5 \\text{ mol Al} \\times 3 = 1.5 \\text{ mol } e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1.5",
            commonErrors: [
              "Answering 0.5 — each mole of Al needs 3 moles of electrons.",
            ],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the half-equation for the reaction at the cathode during aluminium electrolysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cathode",
                statement: "Al³⁺ + 3e⁻ → Al.",
              },
            ],
            steps: [
              {
                reasoning: "Correct species and products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced charges and atoms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Al³⁺ + 3e⁻ → Al",
            commonErrors: ["Writing the anode equation at the cathode."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the half-equation for the reaction at the anode during aluminium electrolysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Anode", statement: "2O²⁻ → O₂ + 4e⁻." },
            ],
            steps: [
              {
                reasoning: "Correct species and products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced charges and atoms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2O²⁻ → O₂ + 4e⁻",
            commonErrors: ["Forgetting the electrons on the correct side."],
          },
        },
        {
          id: "olchem-u8-aluminium-extraction-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the electrolytic extraction of aluminium.",
          figure: aluminiumCellFigure({
            caption:
              "Al₂O₃ dissolved in cryolite is electrolysed — molten aluminium collects at the cathode, oxygen forms at the carbon anodes.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Explain why electrolysis is needed instead of reduction with carbon.",
              marks: 3,
            },
            { label: "b", prompt: "Describe the role of cryolite.", marks: 3 },
            {
              label: "c",
              prompt: "Describe the products formed at each electrode.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Al extraction",
                statement: "Al₂O₃ in cryolite; Al at cathode, O₂ at anode.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Al is above C in reactivity series.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Carbon cannot reduce Al³⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Electrolysis required.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Dissolves Al₂O₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Lowers mp ~2050→~950 °C.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Saves energy.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Cathode: Al³⁺→Al.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Anode: O²⁻→O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Molten Al collected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) above C→electrolysis (b) cryolite lowers mp (c) Al at cathode, O₂ at anode",
            commonErrors: [
              "In (b) calling cryolite a catalyst — it lowers melting point.",
            ],
          },
        },
        {
          id: "cieolc-u8-aluminium-extraction-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "During electrolysis, $4.5$ mol of electrons reach the cathode where $\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$ occurs, and $4.5$ mol of electrons are released at the anode where $2\\text{O}^{2-} \\rightarrow \\text{O}_2 + 4e^-$ occurs. (a) Calculate the moles of aluminium deposited. (b) Calculate the mass of aluminium deposited (Ar Al = 27). (c) Calculate the moles of oxygen formed at the anode.",
          figure: acctTable(
            ["Electrode", "Half-equation", "Electrons involved"],
            [
              ["Cathode (−)", "Al³⁺ + 3e⁻ → Al", "3 mol e⁻ per mol Al"],
              ["Anode (+)", "2O²⁻ → O₂ + 4e⁻", "4 mol e⁻ per mol O₂"],
            ],
            {
              caption:
                "Use the mole ratio between electrons and product from each half-equation.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1.5 },
              { label: "b", answer: 40.5, unit: "g" },
              { label: "c", answer: 1.125 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electrolysis mole ratio",
                statement:
                  "n(Al) = n(e⁻) ÷ 3; n(O₂) = n(e⁻) ÷ 4; mass = moles × Ar.",
              },
            ],
            steps: [
              {
                reasoning: "Moles Al = 4.5 ÷ 3.",
                working: "n(Al) = \\frac{4.5}{3} = 1.5\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass Al = 1.5 × 27 g.",
                working: "m(Al) = 1.5 \\times 27 = 40.5\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Moles O₂ = 4.5 ÷ 4.",
                working: "n(O_2) = \\frac{4.5}{4} = 1.125\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "All three answers correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1.5 mol Al (b) 40.5 g Al (c) 1.125 mol O₂",
            commonErrors: [
              "Multiplying moles of electrons by 3 instead of dividing — remember 3 mol e⁻ give only 1 mol Al.",
              "Using the Al ratio for the anode product.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u8-extraction-notes",
      title: "Extraction detail — revision notes",
      summary: "Blast furnace for iron, electrolysis for aluminium.",
      sections: [
        {
          heading: "Key facts",
          body: "Blast furnace: Fe₂O₃+3CO→2Fe+3CO₂; limestone→slag; coke fuel/CO source. Al: above C→electrolysis of Al₂O₃ in cryolite; cathode Al³⁺+3e⁻→Al.",
        },
        {
          heading: "Exam technique",
          body: "- Below C → blast furnace; above C → electrolysis.\n- Cryolite = mp reducer not catalyst.\n- Anodes in Al electrolysis are consumed.",
        },
      ],
    },
  ],
};

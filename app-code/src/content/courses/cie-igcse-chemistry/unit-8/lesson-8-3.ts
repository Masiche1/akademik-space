import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  aluminiumCellFigure,
  blastFurnaceFigure,
} from "../figures.ts";

export const lesson183: Lesson = {
  id: "ciecy-u8-lesson-8-3",
  code: "8-3",
  title: "Extraction in Detail: Iron and Aluminium",
  goal: "I CAN describe the blast furnace for iron and electrolysis for aluminium extraction.",
  standards: ["0654 8.3"],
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
      id: "ciecy-u8-blast-furnace",
      title: "The blast furnace",
      skill: "Describe iron extraction, reactions and products.",
      lesson: {
        sections: [
          {
            heading: "Inputs",
            figure: blastFurnaceFigure(),
            body: "- Iron ore (haematite, Fe₂O₃)\n- Coke (C) — fuel + reducing agent\n- Limestone (CaCO₃) — removes silica impurities\n- Hot air — provides oxygen",
          },
          {
            heading: "Key reactions",
            figure: acctTable(
              ["Zone", "Reaction"],
              [
                ["Top", "Coke burns: C + O₂ → CO₂"],
                ["Middle", "CO₂ + C → 2CO (reduction gas)"],
                ["Lower", "Fe₂O₃ + 3CO → 2Fe + 3CO₂"],
                ["Slag", "CaCO₃ + SiO₂ → CaSiO₃ (removes impurity)"],
              ],
              {
                caption:
                  "CO is the actual reducing agent — carbon first makes it.",
              },
            ),
            body: "1. C + O₂ → CO₂ (heat)\n2. CO₂ + C → 2CO (reducing agent)\n3. Fe₂O₃ + 3CO → 2Fe + 3CO₂ (reduction)\n4. CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag)",
          },
          {
            heading: "Products",
            figure: acctTable(
              ["Output", "What it is", "Use"],
              [
                ["Molten iron", "≈96% Fe", "Cast into pig iron → steel"],
                ["Slag (calcium silicate)", "CaSiO₃", "Road building, cement"],
                ["Waste gases", "CO₂, CO, N₂", "Cleaned before release"],
              ],
              { caption: "Limestone removes silica impurities as slag." },
            ),
            body: "- Molten iron (cast iron, ~4% C) — tapped at bottom\n- Slag (CaSiO₃) — floats on top, removed\n- Waste gases (CO₂, CO) — top",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What is the role of limestone in the blast furnace?",
          figure: blastFurnaceFigure({
            caption:
              "Limestone decomposes to CaO, which reacts with silica impurity to form slag.",
          }),
          solution:
            "It decomposes to CaO which reacts with silica (SiO₂) impurity to form slag (CaSiO₃), which floats on the iron and is removed.",
        },
      },
      questions: [
        {
          id: "ciecy-u8-blast-furnace-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the reducing agent in the blast furnace?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon monoxide" },
              { id: "b", text: "Limestone" },
              { id: "c", text: "Oxygen" },
              { id: "d", text: "Iron ore" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Carbon monoxide",
            commonErrors: ["Coke is fuel; CO is actual reducer."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q2",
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
          id: "ciecy-u8-blast-furnace-q3",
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
          id: "ciecy-u8-blast-furnace-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the blast furnace process for extracting iron.",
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
          id: "ciecy-u8-blast-furnace-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The product tapped from the bottom of the blast furnace is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Slag" },
              { id: "b", text: "CO₂ gas" },
              { id: "c", text: "Limestone" },
              { id: "d", text: "Molten iron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement: "Iron bottom, slag top.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Molten iron",
            commonErrors: ["Slag floats on top."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The main reducing agent in the blast furnace is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Limestone" },
              { id: "b", text: "Carbon monoxide" },
              { id: "c", text: "Oxygen" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace",
                statement: "CO reduces Fe₂O₃.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Carbon monoxide",
            commonErrors: ["Coke is fuel; CO is reducer."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of iron produced from 1.0 mol Fe₂O₃ via Fe₂O₃ + 3CO → 2Fe + 3CO₂ (Aᵣ Fe = 56).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 112, unit: "g" }],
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
                reasoning: "n(Fe) = 2.0 mol; m = 2.0 \\times 56 = 112 g.",
                working: "2.0 \\times 56",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 112 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "112 g",
            commonErrors: ["1:1 ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For Fe₂O₃ + 3CO → 2Fe + 3CO₂, calculate the moles of CO needed to reduce 2.0 mol Fe₂O₃.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 Fe₂O₃ : 3 CO.",
              },
            ],
            steps: [
              {
                reasoning: "n(CO) = 3 \\times 2.0 = 6.0 mol.",
                working: "3 \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 6 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 mol",
            commonErrors: ["Using 1:1 ratio."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the sequence of reactions that produces carbon monoxide in the blast furnace.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "CO formation",
                statement: "C + O₂ → CO₂; CO₂ + C → 2CO.",
              },
            ],
            steps: [
              {
                reasoning: "Coke burns: C + O₂ → CO₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "CO₂ + C → 2CO.", marks: 1, markCode: "M" },
              { reasoning: "CO is actual reductant.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Coke burns in hot air to form CO₂, which reacts with more coke to form CO — the actual reducing agent for Fe₂O₃.",
            commonErrors: ["Saying coke reduces ore directly."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of CO₂ produced when 12 g of carbon (Aᵣ = 12) burns completely: C + O₂ → CO₂ (Mᵣ CO₂ = 44).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 44, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 C → 1 CO₂; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(C) = 12/12 = 1.0 mol → n(CO₂) = 1.0 mol.",
                working: "12 / 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m(CO₂) = 1.0 \\times 44 = 44 g.",
                working: "1.0 \\times 44",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 44 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "44 g",
            commonErrors: ["Using Mᵣ of CO (28)."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Slag forms by CaO + SiO₂ → CaSiO₃. Calculate the mass of slag produced from 28 g CaO (Mᵣ = 56) with excess SiO₂, 1:1 mole ratio (Mᵣ CaSiO₃ = 116).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 58, unit: "g" }],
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
                reasoning: "n(CaO) = 28/56 = 0.5 mol → n(CaSiO₃) = 0.5 mol.",
                working: "28 / 56",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 0.5 \\times 116 = 58 g.",
                working: "0.5 \\times 116",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "58 g",
            commonErrors: ["Using Mᵣ CaO for slag."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the products of the blast furnace and their uses.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Products",
                statement: "Iron, slag, waste gases.",
              },
            ],
            steps: [
              {
                reasoning: "Molten iron (cast iron) — steel making.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slag — cement/road aggregate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Waste gases — recycled/heat.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Molten cast iron (for steel), slag (cement/aggregate), and waste gases (CO₂/CO) which can be used for heat recovery.",
            commonErrors: ["Only naming iron."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The waste gas leaving the top of the blast furnace contains:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrogen only" },
              { id: "b", text: "Hydrogen" },
              { id: "c", text: "CO₂ and CO" },
              { id: "d", text: "Only oxygen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Waste gases", statement: "CO₂ + CO." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** CO₂ and CO",
            commonErrors: ["Oxygen is consumed."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the blast furnace process in detail.",
          parts: [
            { label: "a", prompt: "List inputs.", marks: 2 },
            { label: "b", prompt: "Key reactions.", marks: 3 },
            { label: "c", prompt: "Products and their removal.", marks: 3 },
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
                reasoning: "Fe₂O₃, coke, limestone, hot air.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "C+O₂→CO₂; CO₂+C→2CO; CO reduces Fe₂O₃; limestone→slag.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Iron bottom, slag top, gases escape.",
                marks: 3,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) inputs (b) reactions (c) products",
            commonErrors: ["Missing CO formation step."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Cast iron from the blast furnace contains about:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No carbon" },
              { id: "b", text: "4% carbon" },
              { id: "c", text: "20% carbon" },
              { id: "d", text: "0.1% carbon" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cast iron",
                statement: "~4% C, brittle.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** 4% carbon",
            commonErrors: ["Steel has less (~1.5%)."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Limestone in the blast furnace acts as a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reducing agent" },
              { id: "b", text: "Fuel" },
              { id: "c", text: "Flux" },
              { id: "d", text: "Catalyst" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Limestone",
                statement: "Flux — removes impurities.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Flux",
            commonErrors: ["Not a reducer or fuel."],
          },
        },
      ],
    },
    {
      id: "ciecy-u8-aluminium-extraction",
      title: "Electrolytic extraction of aluminium",
      skill: "Describe electrolysis of alumina and why cryolite is used.",
      lesson: {
        sections: [
          {
            heading: "Why electrolysis",
            figure: aluminiumCellFigure(),
            body: "Aluminium is more reactive than carbon — cannot be reduced by coke in a furnace. Must use **electrolysis** of molten Al₂O₃.",
          },
          {
            heading: "The process",
            figure: aluminiumCellFigure({
              caption:
                "Al₂O₃ dissolved in molten cryolite lowers the melting point.",
            }),
            body: "Al₂O₃ dissolved in **cryolite** (lowers mp from 2050°C to ~950°C — saves energy).\n\nElectrolysis:\n- Cathode (−): Al³⁺ + 3e⁻ → Al (molten aluminium collected)\n- Anode (+): 2O²⁻ → O₂ + 4e⁻ (anodes are carbon, burn away → replaced)",
          },
          {
            heading: "Half equations",
            figure: acctTable(
              ["Electrode", "Reaction"],
              [
                ["Cathode (–)", "$Al^{3+} + 3e^- \\rightarrow Al$"],
                ["Anode (+)", "$2O^{2-} \\rightarrow O_2 + 4e^-$"],
                ["Overall", "$2Al_2O_3 \\rightarrow 4Al + 3O_2$"],
              ],
              { caption: "Carbon anodes are consumed by the oxygen produced." },
            ),
            body: "Cathode: Al³⁺ + 3e⁻ → Al\nAnode: 2O²⁻ − 4e⁻ → O₂ (or C + 2O²⁻ → CO₂ + 4e⁻)",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why is cryolite added in aluminium extraction?",
          figure: aluminiumCellFigure({
            caption:
              "Cryolite dissolves Al₂O₃ and lowers the operating temperature from ~2000°C to ~950°C.",
          }),
          solution:
            "It lowers the melting point of Al₂O₃ from ~2050°C to ~950°C, reducing energy costs for electrolysis.",
        },
      },
      questions: [
        {
          id: "ciecy-u8-aluminium-extraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why can't aluminium be extracted by heating with carbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It's too expensive" },
              { id: "b", text: "It's too light" },
              { id: "c", text: "It melts too easily" },
              { id: "d", text: "It's too reactive — above carbon" },
            ],
            correctChoiceId: "d",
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
              "**(d)** It's too reactive — above carbon in the series",
            commonErrors: ["Saying 'too expensive' — it's reactivity."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q2",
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
          id: "ciecy-u8-aluminium-extraction-q3",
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
          id: "ciecy-u8-aluminium-extraction-q4",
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
          id: "ciecy-u8-aluminium-extraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Aluminium is extracted by electrolysis of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "AlCl₃ only" },
              { id: "b", text: "Bauxite rock" },
              { id: "c", text: "Al metal" },
              { id: "d", text: "Al₂O₃ (alumina)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Al extraction",
                statement: "Al₂O₃ electrolyte.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Al₂O₃ (alumina)",
            commonErrors: ["Bauxite is purified to Al₂O₃ first."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The half-equation at the cathode during aluminium extraction is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Al → Al³⁺ + 3e⁻" },
              { id: "b", text: "2O²⁻ → O₂ + 4e⁻" },
              { id: "c", text: "Al³⁺ + 3e⁻ → Al" },
              { id: "d", text: "O₂ → 2O²⁻" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cathode",
                statement: "Reduction: Al³⁺ + 3e⁻ → Al.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Al³⁺ + 3e⁻ → Al",
            commonErrors: ["O²⁻ oxidation is at anode."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of aluminium produced from 2.0 mol Al³⁺ ions during electrolysis (Aᵣ Al = 27).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 54, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 Al³⁺ → 1 Al; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(Al) = 2.0 mol; m = 2.0 \\times 27 = 54 g.",
                working: "2.0 \\times 27",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 54 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "54 g",
            commonErrors: ["Dividing by 3 for electrons."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the mass of Al₂O₃ (Mᵣ = 102) needed to produce 4.0 mol of Al, given 2Al₂O₃ → 4Al + 3O₂.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 204, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "2 Al₂O₃ : 4 Al.",
              },
            ],
            steps: [
              {
                reasoning:
                  "n(Al₂O₃) = 4.0 \\times 2/4 = 2.0 mol; m = 2.0 \\times 102 = 204 g.",
                working: "2.0 \\times 102",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 204 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "204 g",
            commonErrors: ["1:1 mole ratio assumed."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Cryolite lowers the melting point of Al₂O₃ from 2050 °C to 950 °C. (a) Calculate the reduction in melting point. (b) Calculate the percentage reduction.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1100, unit: "°C" },
              { label: "b", answer: 53.7, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement: "reduction = old - new; % = reduction/old × 100.",
              },
            ],
            steps: [
              {
                reasoning: "(a) 2050 - 950 = 1100 °C.",
                working: "2050 - 950",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) 1100/2050 × 100 = 53.7%.",
                working: "1100 / 2050 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1100 °C (b) 53.7%",
            commonErrors: ["Using 950 as denominator."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "During electrolysis, Al³⁺ + 3e⁻ → Al. Calculate the moles of electrons needed to produce 13.5 g of Al (Aᵣ = 27).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electrons",
                statement: "n(e⁻) = 3 × n(Al).",
              },
            ],
            steps: [
              {
                reasoning: "n(Al) = 13.5/27 = 0.50 mol.",
                working: "13.5 / 27",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n(e⁻) = 3 \\times 0.50 = 1.5 mol.",
                working: "3 \\times 0.50",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1.5 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.5 mol",
            commonErrors: ["Not multiplying by 3."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why are the carbon anodes in aluminium electrolysis replaced regularly?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Anodes",
                statement: "Carbon burns away reacting with O₂.",
              },
            ],
            steps: [
              {
                reasoning: "O₂ formed at anode reacts with C.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Anodes consumed → replaced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxygen produced at the anode reacts with the carbon anode, burning it away — so anodes must be replaced periodically.",
            commonErrors: ["Saying they melt."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the half-equations at each electrode in aluminium extraction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half equations",
                statement: "Cathode reduction, anode oxidation.",
              },
            ],
            steps: [
              {
                reasoning: "Cathode: Al³⁺ + 3e⁻ → Al.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Anode: 2O²⁻ → O₂ + 4e⁻ (or C + 2O²⁻ → CO₂ + 4e⁻).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Labels correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Cathode (−): Al³⁺ + 3e⁻ → Al. Anode (+): 2O²⁻ → O₂ + 4e⁻ (carbon anode may form CO₂).",
            commonErrors: ["Swapping electrodes."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why can't aluminium be extracted by heating its oxide with carbon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Al is above carbon in reactivity" },
              { id: "b", text: "Carbon is too expensive" },
              { id: "c", text: "Al₂O₃ is too heavy" },
              { id: "d", text: "Al₂O₃ is insoluble" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity",
                statement: "Above C → carbon can't reduce.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Al is above carbon in reactivity",
            commonErrors: ["Reactivity not cost."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the extraction of aluminium by electrolysis.",
          parts: [
            { label: "a", prompt: "Why electrolysis is needed.", marks: 2 },
            { label: "b", prompt: "Electrolyte and cryolite role.", marks: 3 },
            { label: "c", prompt: "Electrode reactions.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Al extraction",
                statement: "Al₂O₃/cryolite electrolysis.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Al above C → can't use carbon.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Al₂O₃ dissolved in cryolite.",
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
                reasoning: "Cathode: Al³⁺+3e⁻→Al.",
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
                reasoning: "Anodes consumed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) above C (b) cryolite lowers mp (c) half eqns",
            commonErrors: ["Cryolite as catalyst."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The electrolyte in aluminium extraction is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Molten NaCl" },
              { id: "b", text: "Molten iron" },
              { id: "c", text: "Al₂O₃ dissolved in cryolite" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electrolyte",
                statement: "Al₂O₃ in cryolite.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Al₂O₃ dissolved in cryolite",
            commonErrors: ["Not aqueous — Al would react."],
          },
        },
        {
          id: "ciecy-u8-aluminium-extraction-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "At the anode during aluminium electrolysis, the product is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chlorine" },
              { id: "b", text: "Hydrogen" },
              { id: "c", text: "Oxygen" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "technique", name: "Anode", statement: "O²⁻ → O₂." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Oxygen",
            commonErrors: ["Al forms at cathode."],
          },
        },
        {
          id: "ciecy-u8-blast-furnace-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows the blast furnace. Write the equations for: (a) the formation of carbon monoxide; (b) the reduction of iron(III) oxide; (c) the formation of slag from silica impurity. Explain the role of carbon monoxide.",
          figure: blastFurnaceFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Blast furnace chemistry",
                statement:
                  "Coke burns to CO₂, which is reduced to CO — CO is the actual reducing agent for the iron ore.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) $C + O_2 \\rightarrow CO_2$ then $CO_2 + C \\rightarrow 2CO$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "(b) $Fe_2O_3 + 3CO \\rightarrow 2Fe + 3CO_2$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "(c) $CaCO_3 \\rightarrow CaO + CO_2$; $CaO + SiO_2 \\rightarrow CaSiO_3$ (slag).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "CO removes oxygen from Fe₂O₃ — it is the reducing agent; carbon itself mainly makes CO.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "CO forms via $CO_2 + C \\rightarrow 2CO$; reduces $Fe_2O_3 + 3CO \\rightarrow 2Fe + 3CO_2$; limestone → CaO removes SiO₂ as slag $CaSiO_3$.",
            commonErrors: [
              "Writing Fe₂O₃ + C directly — accept but CO is the expected reductant.",
              "Forgetting limestone's role is slag formation, not the reduction.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u8-extraction-notes",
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

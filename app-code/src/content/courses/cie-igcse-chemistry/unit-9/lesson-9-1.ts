import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson191: Lesson = {
  id: "ciecy-u9-lesson-9-1",
  code: "9-1",
  title: "Air and Water",
  goal: "I CAN describe the composition of air, water pollution and water treatment.",
  standards: ["0654 9.1", "0654 9.2", "0654 9.3"],
  vocabulary: [
    {
      term: "Air composition",
      definition:
        "~78% N₂, ~21% O₂, ~1% argon, ~0.04% CO₂, variable water vapour.",
    },
    {
      term: "Greenhouse effect",
      definition: "Greenhouse gases trap heat → global warming.",
    },
    {
      term: "Carbon footprint",
      definition: "Total CO₂-equivalent emissions caused by an activity.",
    },
    {
      term: "Sulphur dioxide",
      definition: "SO₂ from burning sulphur-containing fuels → acid rain.",
    },
    {
      term: "Hard water",
      definition:
        "Water containing dissolved Ca²⁺/Mg²⁺ ions (hydrogencarbonates/sulphates).",
    },
    {
      term: "Temporary hardness",
      definition: "Caused by Ca(HCO₃)₂; removed by boiling.",
    },
    {
      term: "Permanent hardness",
      definition: "Caused by CaSO₄; needs ion exchange/resin.",
    },
    {
      term: "Water treatment",
      definition: "Coagulation, filtration, chlorination to make water safe.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u9-air",
      title: "Composition of air and pollution",
      skill: "Describe air composition and the effects of major pollutants.",
      lesson: {
        sections: [
          {
            heading: "Composition of air",
            figure: acctTable(
              ["Gas", "Percentage by volume"],
              [
                ["Nitrogen", "78%"],
                ["Oxygen", "21%"],
                ["Argon", "0.9%"],
                ["Carbon dioxide", "0.04%"],
                ["Water vapour", "varies"],
              ],
              { caption: "Air is ~99% nitrogen and oxygen." },
            ),
            body: "Nitrogen ~78%, oxygen ~21%, argon ~1%, carbon dioxide ~0.04%, water vapour variable. Tests: glowing splint → O₂ (relights), limewater → CO₂ (milky), hot copper → O₂ (black CuO).",
          },
          {
            heading: "Air pollution",
            figure: acctTable(
              ["Pollutant", "Source", "Effect"],
              [
                ["SO₂", "Burning fossil fuels with sulfur", "Acid rain"],
                ["NOₓ", "Vehicle engines (hot N₂ + O₂)", "Acid rain, smog"],
                ["CO", "Incomplete combustion", "Toxic"],
                ["Particulates", "Smoke, dust", "Breathing problems"],
                ["CO₂", "Complete combustion", "Greenhouse gas"],
              ],
              { caption: "Pollutants come mainly from burning fossil fuels." },
            ),
            body: "| Pollutant | Source | Effect |\n|---|---|---|\n| CO₂ | burning fossil fuels | greenhouse effect |\n| SO₂ | sulphur in fuels | acid rain |\n| NOₓ | high-temp combustion (engines) | acid rain, smog |\n| CO | incomplete combustion | toxic gas |\n| Particulates | soot, dust | respiratory damage |",
          },
          {
            heading: "Reducing pollution",
            figure: acctTable(
              ["Method", "Pollutant targeted"],
              [
                ["Catalytic converters", "CO, NOₓ → CO₂, N₂"],
                ["Flue gas desulfurisation", "SO₂ removed"],
                ["Low-sulfur fuels", "Less SO₂ formed"],
                ["Filters", "Particulates trapped"],
              ],
              { caption: "Each method removes a specific pollutant." },
            ),
            body: "Catalytic converters (CO/NOₓ→less harmful), low-sulphur fuels, scrubbers, renewable energy, carbon capture.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does burning coal cause acid rain?",
          figure: acctTable(
            ["Step", "Chemistry"],
            [
              ["1", "Coal contains sulfur → SO₂ released"],
              ["2", "$SO_2 + H_2O \\rightarrow H_2SO_3$"],
              ["3", "$2SO_2 + O_2 \\rightarrow 2SO_3$ → H₂SO₄"],
              ["4", "Acid rain lowers pH of soil and water"],
            ],
            {
              caption:
                "Sulfur dioxide oxidises and dissolves to form sulfuric acid.",
            },
          ),
          solution:
            "Coal contains sulphur → SO₂ released → reacts with water vapour → sulphuric acid → falls as acid rain (pH<5.6).",
        },
      },
      questions: [
        {
          id: "ciecy-u9-air-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What percentage of air is approximately nitrogen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "21%" },
              { id: "b", text: "1%" },
              { id: "c", text: "78%" },
              { id: "d", text: "50%" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "N₂ ~78%, O₂ ~21%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "N_2 = 78\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** 78%",
            commonErrors: ["Confusing N₂ with O₂ percentages."],
          },
        },
        {
          id: "ciecy-u9-air-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the test for oxygen gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "O₂ test",
                statement: "Glowing splint relights.",
              },
            ],
            steps: [
              { reasoning: "Method.", marks: 1, markCode: "M" },
              { reasoning: "Result.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A glowing splint relights in oxygen.",
            commonErrors: ["Using limewater — that's CO₂."],
          },
        },
        {
          id: "ciecy-u9-air-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how sulphur dioxide causes acid rain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Acid rain",
                statement: "SO₂ + H₂O → H₂SO₄ → pH<5.6 rain.",
              },
            ],
            steps: [
              {
                reasoning: "SO₂ released from sulphur fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reacts with water vapour.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Forms sulphuric acid.", marks: 1, markCode: "M" },
              { reasoning: "Falls as acid rain.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "SO₂ from burning sulphur-containing fuels reacts with atmospheric water vapour to form sulphuric acid, which falls as acid rain with pH below 5.6.",
            commonErrors: ["Missing the water vapour step."],
          },
        },
        {
          id: "ciecy-u9-air-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the composition of air and tests for its components.",
          parts: [
            {
              label: "a",
              prompt: "Give the main components of air.",
              marks: 3,
            },
            { label: "b", prompt: "Describe the test for oxygen.", marks: 2 },
            {
              label: "c",
              prompt: "Describe the test for carbon dioxide.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air tests",
                statement: "O₂ relights splint; CO₂ milks limewater.",
              },
            ],
            steps: [
              { part: "a", reasoning: "N₂ ~78%.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "O₂ ~21%.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Ar ~1%, CO₂ ~0.04%.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Glowing splint.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Relights.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Bubble through limewater.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Turns milky.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) N₂78/O₂21/Ar1/CO₂0.04 (b) splint relights (c) limewater milky",
            commonErrors: [
              "In (c) saying 'turns blue' — it's milky/white precipitate.",
            ],
          },
        },
        {
          id: "ciecy-u9-air-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Approximately what percentage of air is oxygen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "78%" },
              { id: "b", text: "50%" },
              { id: "c", text: "1%" },
              { id: "d", text: "21%" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "O₂ ~21%.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** 21%",
            commonErrors: ["78% is N₂."],
          },
        },
        {
          id: "ciecy-u9-air-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pollutant is produced by high-temperature combustion in engines?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "NOₓ" },
              { id: "b", text: "Particulates only" },
              { id: "c", text: "Chlorine" },
              { id: "d", text: "SO₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NOₓ",
                statement: "High-temp combustion.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** NOₓ",
            commonErrors: ["SO₂ comes from sulphur in fuels."],
          },
        },
        {
          id: "ciecy-u9-air-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the mass of nitrogen in 100 g of air, given air is ~78% N₂ by mass (approximation).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 78, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "m = 0.78 \\times 100 = 78 g.",
                working: "0.78 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 78 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "78 g",
            commonErrors: ["Using 21% (oxygen)."],
          },
        },
        {
          id: "ciecy-u9-air-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A fuel sample contains 3.0% sulphur by mass. Calculate the mass of sulphur in 200 kg of fuel.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "m = 0.03 \\times 200 = 6 kg.",
                working: "0.03 \\times 200",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 6 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 kg",
            commonErrors: ["Unit confusion kg vs g."],
          },
        },
        {
          id: "ciecy-u9-air-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "If 1 mol of S burns to form SO₂ (S + O₂ → SO₂), calculate the mass of SO₂ (Mᵣ = 64) produced from 8.0 g of sulphur (Aᵣ = 32).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 16, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 S → 1 SO₂; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(S) = 8.0/32 = 0.25 mol → n(SO₂) = 0.25 mol.",
                working: "8.0 / 32",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m(SO₂) = 0.25 \\times 64 = 16 g.",
                working: "0.25 \\times 64",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 16 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "16 g",
            commonErrors: ["1:1 ratio forgotten — it is correct here."],
          },
        },
        {
          id: "ciecy-u9-air-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A catalytic converter reduces NOₓ emissions. If a car emits 4.6 g NO₂ (Mᵣ = 46) per km and the converter removes 75% of it, calculate the mass of NO₂ emitted per km after conversion.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.15, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "remaining = (1 - 0.75) × original.",
              },
            ],
            steps: [
              {
                reasoning: "Remaining = 25% × 4.6 = 1.15 g.",
                working: "0.25 \\times 4.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1.15 g.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.15 g",
            commonErrors: ["Calculating removed mass instead."],
          },
        },
        {
          id: "ciecy-u9-air-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the test for carbon dioxide and its result.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂ test",
                statement: "Limewater → milky.",
              },
            ],
            steps: [
              {
                reasoning: "Bubble gas through limewater.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Turns milky (CaCO₃ precipitate).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Bubble the gas through limewater — it turns milky due to formation of calcium carbonate precipitate.",
            commonErrors: ["Saying 'turns blue'."],
          },
        },
        {
          id: "ciecy-u9-air-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how catalytic converters reduce air pollution from vehicle exhausts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic converter",
                statement: "Converts CO/NOₓ to less harmful gases.",
              },
            ],
            steps: [
              {
                reasoning: "Contains Pt/Pd/Rh catalyst.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "CO → CO₂; NOₓ → N₂.", marks: 1, markCode: "M" },
              { reasoning: "Less harmful emissions.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Catalytic converters use platinum-group metals to catalyse reactions converting toxic CO to CO₂ and NOₓ to N₂, reducing harmful exhaust emissions.",
            commonErrors: ["Removing CO₂ — it targets CO and NOₓ."],
          },
        },
        {
          id: "ciecy-u9-air-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which gas causes the greenhouse effect when emitted in excess?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrogen" },
              { id: "b", text: "Argon" },
              { id: "c", text: "Carbon dioxide" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Greenhouse gases",
                statement: "CO₂, CH₄, H₂O.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Carbon dioxide",
            commonErrors: ["N₂/O₂/Ar are not GHG."],
          },
        },
        {
          id: "ciecy-u9-air-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the composition of air and the main pollutants.",
          parts: [
            { label: "a", prompt: "Main components of air.", marks: 3 },
            {
              label: "b",
              prompt: "Two pollutants and their effects.",
              marks: 3,
            },
            { label: "c", prompt: "One way to reduce pollution.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air",
                statement: "N₂78/O₂21; pollutants SO₂/NOₓ/CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "N₂ ~78%, O₂ ~21%.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ar ~1%, CO₂ ~0.04%.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "SO₂ → acid rain.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "CO₂ → greenhouse.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct effects.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Catalytic converters/renewables.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) N₂/O₂/Ar/CO₂ (b) pollutants+effects (c) solution",
            commonErrors: ["Wrong percentages."],
          },
        },
        {
          id: "ciecy-u9-air-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The most abundant gas in air is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Argon" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Nitrogen" },
              { id: "d", text: "Carbon dioxide" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Air", statement: "N₂ ~78%." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Nitrogen",
            commonErrors: ["O₂ is second."],
          },
        },
        {
          id: "ciecy-u9-air-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Incomplete combustion of fuels produces toxic:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N₂" },
              { id: "b", text: "CO₂" },
              { id: "c", text: "O₂" },
              { id: "d", text: "CO" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO",
                statement: "Toxic gas from incomplete combustion.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** CO",
            commonErrors: ["CO₂ is complete combustion product."],
          },
        },
      ],
    },
    {
      id: "ciecy-u9-water",
      title: "Water: hardness and treatment",
      skill:
        "Distinguish hard/soft water, describe hardness types and water treatment.",
      lesson: {
        sections: [
          {
            heading: "Hard vs soft water",
            figure: compareTables(
              {
                title: "Hard water",
                columns: ["", ""],
                rows: [
                  ["Contains", "Ca²⁺, Mg²⁺ ions"],
                  ["Source", "Limestone regions"],
                  ["With soap", "Forms scum, poor lather"],
                  ["With heating", "CaCO₃ scale forms"],
                ],
              },
              {
                title: "Soft water",
                columns: ["", ""],
                rows: [
                  ["Contains", "Few Ca²⁺/Mg²⁺"],
                  ["Source", "Rain-fed reservoirs"],
                  ["With soap", "Lathers easily"],
                  ["With heating", "No scale"],
                ],
              },
            ),
            body: "Hard water contains dissolved **Ca²⁺/Mg²⁺**.\n- **Temporary**: Ca(HCO₃)₂ — removed by boiling (decomposes to CaCO₃).\n- **Permanent**: CaSO₄ — needs ion exchange/resin.\n\nProblems: doesn't lather with soap, scale in kettles/pipes.",
          },
          {
            heading: "Water treatment",
            figure: acctTable(
              ["Stage", "Purpose"],
              [
                ["Screening", "Remove large debris"],
                ["Sedimentation", "Heavy particles settle"],
                ["Filtration", "Remove fine suspended solids"],
                ["Chlorination", "Kill bacteria and pathogens"],
              ],
              { caption: "Each stage removes a different type of impurity." },
            ),
            body: "1. **Coagulation**: alum makes particles clump.\n2. **Sedimentation**: clumps settle.\n3. **Filtration**: removes solids.\n4. **Chlorination**: kills microbes.",
          },
          {
            heading: "Making hard water soft",
            figure: acctTable(
              ["Method", "How it works", "Drawback"],
              [
                [
                  "Boiling",
                  "Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂",
                  "Temporary hardness only",
                ],
                [
                  "Washing soda",
                  "Na₂CO₃ precipitates Ca²⁺/Mg²⁺",
                  "Adds sodium ions",
                ],
                [
                  "Ion exchange",
                  "Resin swaps Na⁺ for Ca²⁺/Mg²⁺",
                  "Needs regeneration",
                ],
              ],
              {
                caption:
                  "Temporary hardness is removed by boiling; permanent needs other methods.",
              },
            ),
            body: "- Boiling (temporary only).\n- Ion exchange column: Na⁺/K⁺ resin swaps for Ca²⁺/Mg²⁺.\n- Adding washing soda (Na₂CO₃) precipitates CaCO₃.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does hard water not lather easily with soap?",
          figure: compareTables(
            {
              title: "Soft water",
              columns: ["", ""],
              rows: [
                ["Ca²⁺/Mg²⁺", "Absent"],
                ["With soap", "Lathers immediately"],
              ],
            },
            {
              title: "Hard water",
              columns: ["", ""],
              rows: [
                ["Ca²⁺/Mg²⁺", "Present"],
                [
                  "With soap",
                  "Forms scum: 2C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca↓",
                ],
              ],
            },
          ),
          solution:
            "Ca²⁺/Mg²⁺ ions react with soap to form scum (insoluble precipitate) instead of lather.",
        },
      },
      questions: [
        {
          id: "ciecy-u9-water-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What ions make water hard?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cl⁻ and SO₄²⁻" },
              { id: "b", text: "Ca²⁺ and Mg²⁺" },
              { id: "c", text: "H⁺ and OH⁻" },
              { id: "d", text: "Na⁺ and K⁺" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hard water",
                statement: "Ca²⁺/Mg²⁺ ions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "Ca^{2+}, Mg^{2+}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Ca²⁺ and Mg²⁺",
            commonErrors: ["Naming the anions — it's the cations."],
          },
        },
        {
          id: "ciecy-u9-water-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State one difference between temporary and permanent hardness.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hardness types",
                statement:
                  "Temporary: Ca(HCO₃)₂, removed by boiling. Permanent: CaSO₄, needs resin.",
              },
            ],
            steps: [
              {
                reasoning: "Temporary vs permanent cause.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different removal methods.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Temporary hardness is caused by calcium hydrogencarbonate and removed by boiling; permanent hardness (sulphate) requires ion exchange.",
            commonErrors: ["Saying both removed by boiling."],
          },
        },
        {
          id: "ciecy-u9-water-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why hard water is a problem for washing and heating.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hard water problems",
                statement: "Scum with soap, scale in pipes/kettles.",
              },
            ],
            steps: [
              {
                reasoning: "Ca²⁺/Mg²⁺ react with soap → scum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less lather → more soap needed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Heating precipitates CaCO₃ scale.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Ca²⁺/Mg²⁺ form scum with soap (wasted soap, less cleaning) and precipitate as scale in kettles/pipes when heated, reducing efficiency.",
            commonErrors: ["Only mentioning one problem."],
          },
        },
        {
          id: "ciecy-u9-water-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the treatment of water to make it safe to drink.",
          parts: [
            {
              label: "a",
              prompt: "Describe the four stages of treatment.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Explain why each stage is needed.",
              marks: 3,
            },
            { label: "c", prompt: "State why chlorine is added.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Water treatment",
                statement: "Coagulate→settle→filter→chlorinate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alum coagulation.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sedimentation + filtration.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Chlorination.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete stages.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Remove suspended solids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Kill pathogens.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete reasons.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Chlorine kills bacteria/microbes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Makes water safe.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) coagulate→settle→filter→chlorinate (b) remove solids, kill microbes (c) chlorine disinfects",
            commonErrors: ["In (a) missing a stage or wrong order."],
          },
        },
        {
          id: "ciecy-u9-water-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Temporary hardness in water is caused by dissolved:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "MgCl₂ only" },
              { id: "b", text: "NaCl" },
              { id: "c", text: "Ca(HCO₃)₂" },
              { id: "d", text: "CaSO₄" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Temporary hardness",
                statement: "Ca(HCO₃)₂.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Ca(HCO₃)₂",
            commonErrors: ["CaSO₄ is permanent."],
          },
        },
        {
          id: "ciecy-u9-water-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Permanent hardness is removed by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Filtering" },
              { id: "b", text: "Ion exchange resin" },
              { id: "c", text: "Boiling" },
              { id: "d", text: "Standing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Permanent hardness",
                statement: "Needs ion exchange.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** Ion exchange resin",
            commonErrors: ["Boiling only removes temporary."],
          },
        },
        {
          id: "ciecy-u9-water-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A water sample contains 120 mg/dm³ of Ca²⁺. Calculate the mass of Ca²⁺ in 2.5 dm³ of water.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 300, unit: "mg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Concentration",
                statement: "mass = c × V.",
              },
            ],
            steps: [
              {
                reasoning: "m = 120 \\times 2.5 = 300 mg.",
                working: "120 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 300 mg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "300 mg",
            commonErrors: ["Unit conversion error."],
          },
        },
        {
          id: "ciecy-u9-water-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Hard water contains 0.010 mol/dm³ Ca²⁺. Calculate the mass of Ca²⁺ (Aᵣ = 40) in 500 cm³ (0.500 dm³) of water.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.2, unit: "g" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = cV; m = nMᵣ." },
            ],
            steps: [
              {
                reasoning:
                  "n = 0.010 \\times 0.500 = 0.0050 mol; m = 0.0050 \\times 40 = 0.20 g.",
                working: "0.010 \\times 0.500 \\times 40",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.20 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.20 g",
            commonErrors: ["Using 500 instead of 0.500 dm³."],
          },
        },
        {
          id: "ciecy-u9-water-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Temporary hardness is removed by boiling: Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂. If 1.0 g Ca(HCO₃)₂ (Mᵣ = 162) decomposes completely, calculate moles of CaCO₃ formed (1:1 ratio).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.00617, unit: "mol" }],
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
                reasoning: "n = 1.0/162 = 0.00617 mol.",
                working: "1.0 / 162",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 → n(CaCO₃) = 0.00617 mol.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.00617 mol",
            commonErrors: ["Wrong Mᵣ used."],
          },
        },
        {
          id: "ciecy-u9-water-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Washing soda Na₂CO₃ (Mᵣ = 106) is added to hard water to remove Ca²⁺ as CaCO₃. Calculate the mass of Na₂CO₃ needed to react with 0.020 mol Ca²⁺ (1:1 ratio).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2.12, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "n = 0.020 mol; m = nMᵣ.",
              },
            ],
            steps: [
              { reasoning: "n(Na₂CO₃) = 0.020 mol.", marks: 1, markCode: "M" },
              {
                reasoning: "m = 0.020 \\times 106 = 2.12 g.",
                working: "0.020 \\times 106",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 2.12 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2.12 g",
            commonErrors: ["Wrong mole ratio."],
          },
        },
        {
          id: "ciecy-u9-water-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why hard water forms scum with soap.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Scum",
                statement: "Ca²⁺/Mg²⁺ + soap → insoluble precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Ca²⁺/Mg²⁺ react with soap anions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Form insoluble scum instead of lather.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ca²⁺ and Mg²⁺ ions react with soap to form an insoluble precipitate (scum), so less lather forms and more soap is needed.",
            commonErrors: ["Saying soap dissolves."],
          },
        },
        {
          id: "ciecy-u9-water-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how an ion exchange column softens hard water.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ion exchange",
                statement: "Resin swaps Na⁺/K⁺ for Ca²⁺/Mg²⁺.",
              },
            ],
            steps: [
              {
                reasoning: "Resin contains Na⁺/K⁺ ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ca²⁺/Mg²⁺ exchanged for Na⁺/K⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Soft water produced; resin regenerated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Water passes through a resin column where Ca²⁺ and Mg²⁺ ions are exchanged for Na⁺ or K⁺ ions held on the resin, producing soft water; the resin is later regenerated with brine.",
            commonErrors: ["Saying ions are removed entirely."],
          },
        },
        {
          id: "ciecy-u9-water-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which stage of water treatment kills harmful microorganisms?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chlorination" },
              { id: "b", text: "Filtration" },
              { id: "c", text: "Sedimentation" },
              { id: "d", text: "Coagulation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chlorination",
                statement: "Disinfects water.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Chlorination",
            commonErrors: ["Filtration removes solids not microbes."],
          },
        },
        {
          id: "ciecy-u9-water-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe hard water and its treatment.",
          parts: [
            {
              label: "a",
              prompt: "Define hard water and name ions.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Distinguish temporary and permanent hardness.",
              marks: 3,
            },
            { label: "c", prompt: "Two methods to soften water.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hard water",
                statement: "Ca²⁺/Mg²⁺ ions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Contains Ca²⁺/Mg²⁺.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Temporary: Ca(HCO₃)₂, boils away.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Permanent: CaSO₄, needs resin.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct distinction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Boiling / ion exchange / washing soda.",
                marks: 3,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) Ca²⁺/Mg²⁺ (b) temp vs perm (c) boil/resin",
            commonErrors: ["Both removed by boiling."],
          },
        },
        {
          id: "ciecy-u9-water-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Soft water is defined as water with:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No dissolved substances" },
              { id: "b", text: "High salt content" },
              { id: "c", text: "Low Ca²⁺/Mg²⁺ content" },
              { id: "d", text: "Low pH" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Soft water",
                statement: "Low Ca²⁺/Mg²⁺.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Low Ca²⁺/Mg²⁺ content",
            commonErrors: ["Still contains other dissolved substances."],
          },
        },
        {
          id: "ciecy-u9-water-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Hard water causes scale in kettles because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CaCO₃ precipitates on heating" },
              { id: "b", text: "Ions evaporate" },
              { id: "c", text: "Soap dissolves" },
              { id: "d", text: "Water evaporates" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Scale", statement: "CaCO₃ deposit." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** CaCO₃ precipitates on heating",
            commonErrors: ["Temporary hardness decomposes to CaCO₃."],
          },
        },
        {
          id: "ciecy-u9-air-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure summarises the composition of clean air. A sample of air is passed over heated magnesium, which reacts with oxygen to form MgO. If the air volume shrinks by 21% after the reaction, explain what this shows and calculate the percentage of oxygen in the sample.",
          figure: acctTable(
            ["Gas", "% by volume"],
            [
              ["Nitrogen", "78"],
              ["Oxygen", "21"],
              ["Argon + others", "1"],
            ],
            {
              caption:
                "Only oxygen reacts with Mg — the volume decrease measures its percentage.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement:
                  "Oxygen is ~21% of air; nitrogen does not react with Mg.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Mg reacts only with O₂: $2Mg + O_2 \\rightarrow 2MgO$ — the O₂ is consumed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The 21% volume loss = the oxygen percentage.",
                working: "\\text{O}_2 = 21\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Confirms clean air is ~21% oxygen; the rest (N₂, Ar) is unreactive toward Mg.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxygen makes up 21% of the air — it was the only gas consumed by the magnesium.",
            commonErrors: [
              "Assuming all gases react — nitrogen and argon are inert toward Mg.",
              "Forgetting the volume measured after cooling to RTP.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u9-air-water-notes",
      title: "Air and water — revision notes",
      summary:
        "Air composition, pollutants, acid rain, hard/soft water, water treatment.",
      sections: [
        {
          heading: "Key facts",
          body: "Air: N₂78/O₂21/Ar1/CO₂0.04%. Pollutants: CO₂→greenhouse, SO₂/NOₓ→acid rain, CO→toxic. Hard water: Ca²⁺/Mg²⁺; temporary (boils away) vs permanent (resin). Treatment: coagulate→settle→filter→chlorinate.",
        },
        {
          heading: "Exam technique",
          body: "- Gas tests: O₂ relights splint, CO₂ milks limewater.\n- Hard water problems: scum + scale.",
        },
      ],
    },
  ],
};

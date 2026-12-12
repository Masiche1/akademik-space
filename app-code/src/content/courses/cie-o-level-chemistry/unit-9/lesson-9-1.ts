import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  greenhouseFigure,
} from "../figures.ts";

export const lesson191: Lesson = {
  id: "olchem-u9-lesson-9-1",
  code: "9-1",
  title: "Air and Water",
  goal: "I CAN describe the composition of air, water pollution and water treatment.",
  standards: ["5070 9.1", "5070 9.2", "5070 9.3"],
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
      id: "olchem-u9-air",
      title: "Composition of air and pollution",
      skill: "Describe air composition and the effects of major pollutants.",
      lesson: {
        sections: [
          {
            heading: "Composition of air",
            figure: acctTable(
              ["Gas", "Approx. % by volume", "Test"],
              [
                ["Nitrogen (N₂)", "78", "—"],
                ["Oxygen (O₂)", "21", "glowing splint relights"],
                ["Argon (Ar)", "1", "—"],
                ["Carbon dioxide (CO₂)", "0.04", "limewater turns milky"],
                ["Water vapour", "variable", "—"],
              ],
              {
                caption:
                  "Air is mostly nitrogen and oxygen — the other gases are trace amounts.",
              },
            ),
            body: "Nitrogen ~78%, oxygen ~21%, argon ~1%, carbon dioxide ~0.04%, water vapour variable. Tests: glowing splint → O₂ (relights), limewater → CO₂ (milky), hot copper → O₂ (black CuO).",
          },
          {
            heading: "Air pollution",
            figure: acctTable(
              ["Pollutant", "Main source", "Environmental / health effect"],
              [
                [
                  "CO₂",
                  "burning fossil fuels",
                  "greenhouse effect, global warming",
                ],
                ["SO₂", "sulphur in fuels", "acid rain"],
                [
                  "NOₓ",
                  "high-temperature combustion (engines)",
                  "acid rain, smog",
                ],
                ["CO", "incomplete combustion", "toxic gas"],
                ["Particulates", "soot, dust", "respiratory damage"],
              ],
              {
                caption:
                  "Major air pollutants, where they come from and what they do.",
              },
            ),
            body: "| Pollutant | Source | Effect |\n|---|---|---|\n| CO₂ | burning fossil fuels | greenhouse effect |\n| SO₂ | sulphur in fuels | acid rain |\n| NOₓ | high-temp combustion (engines) | acid rain, smog |\n| CO | incomplete combustion | toxic gas |\n| Particulates | soot, dust | respiratory damage |",
          },
          {
            heading: "Reducing pollution",
            figure: processFigure(
              [
                {
                  title: "Low-sulphur fuels & scrubbers",
                  subtitle: "less SO₂ released",
                  icon: "flask",
                },
                {
                  title: "Catalytic converters",
                  subtitle: "CO/NOₓ → less harmful gases",
                  icon: "zap",
                },
                {
                  title: "Renewable energy",
                  subtitle: "less fossil fuel burned",
                  icon: "leaf",
                },
                {
                  title: "Carbon capture",
                  subtitle: "CO₂ trapped before release",
                  icon: "circle-dot",
                },
              ],
              {
                layout: "row",
                caption: "Four strategies for reducing air pollution.",
              },
            ),
            body: "Catalytic converters (CO/NOₓ→less harmful), low-sulphur fuels, scrubbers, renewable energy, carbon capture.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does burning coal cause acid rain?",
          figure: processFigure(
            [
              {
                title: "S in coal",
                subtitle: "burning releases SO₂",
                icon: "flask-conical",
              },
              {
                title: "SO₂ + H₂O",
                subtitle: "forms sulphuric acid",
                icon: "droplets",
              },
              {
                title: "Acid rain (pH < 5.6)",
                subtitle: "harms lakes, buildings, forests",
                icon: "globe",
              },
            ],
            {
              layout: "row",
              caption: "Chain from coal combustion to acid rain.",
            },
          ),
          solution:
            "Coal contains sulphur → SO₂ released → reacts with water vapour → sulphuric acid → falls as acid rain (pH<5.6).",
        },
      },
      questions: [
        {
          id: "olchem-u9-air-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What percentage of air is approximately nitrogen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "78%" },
              { id: "b", text: "21%" },
              { id: "c", text: "1%" },
              { id: "d", text: "50%" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** 78%",
            commonErrors: ["Confusing N₂ with O₂ percentages."],
          },
        },
        {
          id: "olchem-u9-air-q2",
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
          id: "olchem-u9-air-q3",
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
          id: "olchem-u9-air-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the composition of air and tests for its components.",
          figure: acctTable(
            ["Gas", "% by volume", "Test and result"],
            [
              ["Oxygen (O₂)", "21", "glowing splint relights"],
              [
                "Carbon dioxide (CO₂)",
                "0.04",
                "bubbles through limewater → milky",
              ],
            ],
            {
              caption:
                "The two testable minor components of air and their positive tests.",
            },
          ),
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
          id: "olchem-u9-air-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Approximately what percentage of air is oxygen?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "21%" },
              { id: "b", text: "0.04%" },
              { id: "c", text: "78%" },
              { id: "d", text: "50%" },
            ],
            correctChoiceId: "a",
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
                working: "O_2 = 21\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 21%",
            commonErrors: ["Confusing with nitrogen at 78%."],
          },
        },
        {
          id: "olchem-u9-air-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the test for carbon dioxide gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Limewater turns milky" },
              { id: "b", text: "Glowing splint relights" },
              { id: "c", text: "Litmus paper turns blue" },
              { id: "d", text: "Hot copper turns black" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂ test",
                statement: "Limewater → milky CaCO₃.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{limewater milky}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Limewater turns milky",
            commonErrors: ["Relighting splint tests oxygen."],
          },
        },
        {
          id: "olchem-u9-air-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Nitrogen oxides (NOx) are mainly produced by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decomposition of waste" },
              { id: "b", text: "High-temperature combustion in engines" },
              { id: "c", text: "Photosynthesis in plants" },
              { id: "d", text: "Burning coal at low temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NOx source",
                statement: "High-temperature combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{high T combustion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** High-temperature combustion in engines",
            commonErrors: [
              "NOx forms at high temperatures where N₂ and O₂ react.",
            ],
          },
        },
        {
          id: "olchem-u9-air-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Carbon monoxide is dangerous because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is produced by complete combustion" },
              {
                id: "b",
                text: "It is toxic and reduces oxygen carriage in blood",
              },
              { id: "c", text: "It causes acid rain" },
              { id: "d", text: "It destroys the ozone layer" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO",
                statement: "Toxic gas from incomplete combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CO toxic}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** It is toxic and reduces oxygen carriage in blood",
            commonErrors: [
              "CO binds haemoglobin — it does not cause acid rain.",
            ],
          },
        },
        {
          id: "olchem-u9-air-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which device reduces carbon monoxide and nitrogen oxides in vehicle exhaust fumes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ozone generator" },
              { id: "b", text: "Limewater scrubber" },
              { id: "c", text: "Particulate filter" },
              { id: "d", text: "Catalytic converter" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic converter",
                statement: "Converts CO and NOx to less harmful gases.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{catalytic converter}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Catalytic converter",
            commonErrors: [
              "Scrubbers remove SO₂ from power station flue gases.",
            ],
          },
        },
        {
          id: "olchem-u9-air-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the approximate percentage of argon in air?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "Ar ~1%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "Ar = 1\\%",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Confusing with CO₂ at ~0.04%."],
          },
        },
        {
          id: "olchem-u9-air-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a 250 cm³ sample of air, what is the approximate volume of oxygen?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 52.5, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "O₂ ~21%.",
              },
            ],
            steps: [
              {
                reasoning: "21% of 250 = 52.5.",
                working: "0.21 \\times 250 = 52.5 \\text{ cm}^3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "52.5 cm³",
            commonErrors: ["Using 78% — that gives nitrogen, not oxygen."],
          },
        },
        {
          id: "olchem-u9-air-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the approximate percentage of carbon dioxide in air?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.04, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "CO₂ ~0.04%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "CO_2 = 0.04\\%",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.04",
            commonErrors: ["It is a trace gas, much less than 1%."],
          },
        },
        {
          id: "olchem-u9-air-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In 1000 cm³ of air, approximately what volume is nitrogen (taking air as 78% N₂)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 780, unit: "cm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Air composition",
                statement: "N₂ ~78%.",
              },
            ],
            steps: [
              {
                reasoning: "78% of 1000 = 780.",
                working: "0.78 \\times 1000 = 780 \\text{ cm}^3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "780 cm³",
            commonErrors: ["Using oxygen's 21% gives the wrong gas."],
          },
        },
        {
          id: "olchem-u9-air-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the test for carbon dioxide gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂ test",
                statement: "Bubble through limewater → milky.",
              },
            ],
            steps: [
              { reasoning: "Method.", marks: 1, markCode: "M" },
              { reasoning: "Result.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Bubble the gas through limewater — it turns milky due to the formation of calcium carbonate.",
            commonErrors: [
              "Saying it 'turns blue' — the precipitate is white/milky.",
            ],
          },
        },
        {
          id: "olchem-u9-air-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why carbon monoxide is a dangerous pollutant.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO",
                statement: "Toxic, from incomplete combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Formed by incomplete combustion.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Colourless, odourless gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Binds to haemoglobin in blood.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduces oxygen transport → suffocation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "CO forms from incomplete combustion, is colourless and odourless, and binds to haemoglobin preventing oxygen transport in blood, causing suffocation.",
            commonErrors: ["Saying it causes acid rain — that's SO₂/NOx."],
          },
        },
        {
          id: "olchem-u9-air-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the main air pollutants and how to reduce them.",
          parts: [
            {
              label: "a",
              prompt: "Name three air pollutants and their sources.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe the environmental effect of each.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State two methods to reduce air pollution.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Air pollution",
                statement: "CO₂/greenhouse, SO₂/NOx/acid rain, CO/toxic.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CO₂ from fossil fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "SO₂ from sulphur fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "NOx from engines.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Greenhouse effect.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Acid rain.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Respiratory/toxic effects.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Catalytic converters.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Low-sulphur fuels/renewables.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) CO₂/SO₂/NOx + sources (b) greenhouse/acid rain/toxicity (c) converters/renewables",
            commonErrors: ["Mixing up pollutant and effect."],
          },
        },
      ],
    },
    {
      id: "olchem-u9-water",
      title: "Water: hardness and treatment",
      skill:
        "Distinguish hard/soft water, describe hardness types and water treatment.",
      lesson: {
        sections: [
          {
            heading: "Hard vs soft water",
            figure: compareTables(
              {
                title: "Temporary hardness",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Cause", "dissolved Ca(HCO₃)₂"],
                  ["Removed by", "boiling — decomposes to CaCO₃"],
                ],
              },
              {
                title: "Permanent hardness",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Cause", "dissolved CaSO₄ / MgSO₄"],
                  ["Removed by", "ion exchange resin or washing soda"],
                ],
              },
              {
                caption:
                  "Both contain Ca²⁺/Mg²⁺ ions but need different methods to remove them.",
              },
            ),
            body: "Hard water contains dissolved **Ca²⁺/Mg²⁺**.\n- **Temporary**: Ca(HCO₃)₂ — removed by boiling (decomposes to CaCO₃).\n- **Permanent**: CaSO₄ — needs ion exchange/resin.\n\nProblems: doesn't lather with soap, scale in kettles/pipes.",
          },
          {
            heading: "Water treatment",
            figure: processFigure(
              [
                {
                  title: "Coagulation",
                  subtitle: "alum makes particles clump",
                  icon: "git-branch",
                },
                {
                  title: "Sedimentation",
                  subtitle: "clumps settle out",
                  icon: "arrow-right",
                },
                {
                  title: "Filtration",
                  subtitle: "removes remaining solids",
                  icon: "flask",
                },
                {
                  title: "Chlorination",
                  subtitle: "kills microbes",
                  icon: "droplets",
                },
              ],
              {
                layout: "row",
                caption:
                  "The four stages of water treatment before water is safe to drink.",
              },
            ),
            body: "1. **Coagulation**: alum makes particles clump.\n2. **Sedimentation**: clumps settle.\n3. **Filtration**: removes solids.\n4. **Chlorination**: kills microbes.",
          },
          {
            heading: "Making hard water soft",
            figure: compareTables(
              {
                title: "Works for",
                columns: ["Method", "Temporary", "Permanent"],
                rows: [
                  ["Boiling", "yes — CaCO₃ precipitates", "no"],
                  ["Ion exchange column", "yes", "yes — resin swaps ions"],
                  ["Washing soda (Na₂CO₃)", "yes", "yes — CaCO₃ precipitates"],
                ],
              },
              {
                title: "How it works",
                columns: ["Method", "Chemistry"],
                rows: [
                  ["Boiling", "Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂"],
                  ["Ion exchange", "Na⁺/K⁺ resin exchanges for Ca²⁺/Mg²⁺"],
                  ["Washing soda", "Ca²⁺ + CO₃²⁻ → CaCO₃(s)"],
                ],
              },
              {
                caption:
                  "Only boiling fails for permanent hardness — use ion exchange or washing soda instead.",
              },
            ),
            body: "- Boiling (temporary only).\n- Ion exchange column: Na⁺/K⁺ resin swaps for Ca²⁺/Mg²⁺.\n- Adding washing soda (Na₂CO₃) precipitates CaCO₃.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does hard water not lather easily with soap?",
          figure: acctTable(
            ["Ion", "Reaction with soap", "Result"],
            [
              [
                "Ca²⁺ / Mg²⁺ (hard water)",
                "forms insoluble salt",
                "scum — no lather",
              ],
              ["Na⁺ (soft water)", "forms soluble salt", "lather forms"],
            ],
            {
              caption:
                "Divalent ions in hard water precipitate soap as scum instead of forming lather.",
            },
          ),
          solution:
            "Ca²⁺/Mg²⁺ ions react with soap to form scum (insoluble precipitate) instead of lather.",
        },
      },
      questions: [
        {
          id: "olchem-u9-water-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What ions make water hard?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cl⁻ and SO₄²⁻" },
              { id: "b", text: "Na⁺ and K⁺" },
              { id: "c", text: "H⁺ and OH⁻" },
              { id: "d", text: "Ca²⁺ and Mg²⁺" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Ca²⁺ and Mg²⁺",
            commonErrors: ["Naming the anions — it's the cations."],
          },
        },
        {
          id: "olchem-u9-water-q2",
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
          id: "olchem-u9-water-q3",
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
          id: "olchem-u9-water-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the treatment of water to make it safe to drink.",
          figure: processFigure(
            [
              {
                title: "Coagulation",
                subtitle: "alum added — particles clump",
                icon: "git-branch",
              },
              {
                title: "Sedimentation",
                subtitle: "clumps settle in tanks",
                icon: "arrow-right",
              },
              {
                title: "Filtration",
                subtitle: "sand/gravel beds remove solids",
                icon: "flask",
              },
              {
                title: "Chlorination",
                subtitle: "chlorine kills remaining microbes",
                icon: "droplets",
              },
            ],
            {
              layout: "row",
              caption: "Standard sequence for treating drinking water.",
            },
          ),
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
          id: "olchem-u9-water-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Temporary hardness of water is removed by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Boiling" },
              { id: "b", text: "Ion exchange only" },
              { id: "c", text: "Adding chlorine" },
              { id: "d", text: "Filtration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Temporary hardness",
                statement: "Ca(HCO₃)₂ decomposes on boiling.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{boiling}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Boiling",
            commonErrors: ["Permanent hardness cannot be removed by boiling."],
          },
        },
        {
          id: "olchem-u9-water-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Permanent hardness of water is removed by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Leaving it to settle" },
              { id: "b", text: "Boiling only" },
              { id: "c", text: "Adding oxygen" },
              { id: "d", text: "An ion exchange column" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Permanent hardness",
                statement: "Needs ion exchange/resin.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ion exchange}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** An ion exchange column",
            commonErrors: ["Boiling only removes temporary hardness."],
          },
        },
        {
          id: "olchem-u9-water-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is scum formed when hard water reacts with soap?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A gas" },
              { id: "b", text: "A soluble salt" },
              { id: "c", text: "A strong acid" },
              { id: "d", text: "An insoluble precipitate" },
            ],
            correctChoiceId: "d",
          },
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
                reasoning: "Recall.",
                working: "\\text{insoluble precipitate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** An insoluble precipitate",
            commonErrors: ["Scum is the white solid that stops lather."],
          },
        },
        {
          id: "olchem-u9-water-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the first stage of water treatment to make water safe to drink?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Coagulation with alum" },
              { id: "b", text: "Chlorination" },
              { id: "c", text: "Boiling" },
              { id: "d", text: "Ion exchange" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Water treatment",
                statement: "Coagulate→settle→filter→chlorinate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{coagulation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Coagulation with alum",
            commonErrors: ["Chlorination is the last stage, not the first."],
          },
        },
        {
          id: "olchem-u9-water-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is chlorine added at the final stage of water treatment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To remove dissolved solids" },
              { id: "b", text: "To remove hardness ions" },
              { id: "c", text: "To make the water acidic" },
              { id: "d", text: "To kill bacteria and other microbes" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Chlorination",
                statement: "Kills pathogens.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{disinfect}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** To kill bacteria and other microbes",
            commonErrors: ["Chlorine disinfects; it does not soften water."],
          },
        },
        {
          id: "olchem-u9-water-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Boiling Ca(HCO₃)₂ produces CaCO₃. How many moles of CaCO₃ are formed from 1 mol of Ca(HCO₃)₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Temporary hardness",
                statement:
                  "$\\text{Ca(HCO}_3)_2 \\rightarrow \\text{CaCO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2$",
              },
            ],
            steps: [
              {
                reasoning: "One Ca in each formula unit.",
                working:
                  "1 \\text{ mol Ca(HCO}_3)_2 \\rightarrow 1 \\text{ mol CaCO}_3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Counting CO₂ instead of CaCO₃."],
          },
        },
        {
          id: "olchem-u9-water-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What mass of CaCO₃ is formed when 1 mol of Ca(HCO₃)₂ is boiled? (Ca = 40, C = 12, O = 16, H = 1)",
          figure: acctTable(
            ["Species", "Formula", "Molar mass / g mol⁻¹"],
            [
              ["Calcium hydrogencarbonate", "Ca(HCO₃)₂", "162"],
              ["Calcium carbonate", "CaCO₃", "100"],
              ["Water", "H₂O", "18"],
              ["Carbon dioxide", "CO₂", "44"],
            ],
            {
              caption:
                "Boiling decomposes Ca(HCO₃)₂ in a 1 : 1 ratio to CaCO₃.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 100, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M_r of CaCO₃ = 40 + 12 + 48 = 100.",
              },
            ],
            steps: [
              {
                reasoning: "1 mol CaCO₃ = 100 g.",
                working: "M_r = 40 + 12 + 3 \\times 16 = 100 \\text{ g}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "100 g",
            commonErrors: ["Adding hydrogen atoms — CaCO₃ has none."],
          },
        },
        {
          id: "olchem-u9-water-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the pH of pure water at 25 °C?",
          response: { type: "numeric", parts: [{ label: "a", answer: 7 }] },
          markscheme: {
            principles: [
              { kind: "property", name: "pH scale", statement: "Neutral = 7." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pH} = 7",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "7",
            commonErrors: ["Pure water is neutral, not acidic."],
          },
        },
        {
          id: "olchem-u9-water-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the relative formula mass of Ca(HCO₃)₂? (Ca = 40, H = 1, C = 12, O = 16)",
          response: { type: "numeric", parts: [{ label: "a", answer: 162 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Molar mass",
                statement: "M_r = 40 + 2(1 + 12 + 48) = 162.",
              },
            ],
            steps: [
              {
                reasoning: "40 + 2 × 61 = 162.",
                working: "40 + 2 \\times (1 + 12 + 3 \\times 16) = 162",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "162",
            commonErrors: ["Forgetting the ×2 for two HCO₃ groups."],
          },
        },
        {
          id: "olchem-u9-water-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe how an ion exchange column removes permanent hardness from water.",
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
                reasoning: "Ca²⁺/Mg²⁺ swap onto resin.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Hard water passes through a resin column containing Na⁺ or K⁺ ions; Ca²⁺ and Mg²⁺ ions are exchanged onto the resin, leaving soft water.",
            commonErrors: [
              "Saying the resin 'absorbs' all ions — it specifically exchanges cations.",
            ],
          },
        },
        {
          id: "olchem-u9-water-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain the difference between temporary and permanent hardness and how each is removed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hardness types",
                statement: "Temporary: Ca(HCO₃)₂; permanent: CaSO₄.",
              },
            ],
            steps: [
              {
                reasoning: "Temporary = hydrogencarbonate.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Removed by boiling.", marks: 1, markCode: "M" },
              { reasoning: "Permanent = sulphate.", marks: 1, markCode: "M" },
              {
                reasoning: "Needs ion exchange/washing soda.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Temporary hardness is caused by Ca(HCO₃)₂ and removed by boiling; permanent hardness (CaSO₄) is not removed by boiling and needs ion exchange or washing soda.",
            commonErrors: ["Claiming boiling removes both types."],
          },
        },
        {
          id: "olchem-u9-water-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the methods used to soften hard water.",
          figure: compareTables(
            {
              title: "Method",
              columns: ["Method", "Temporary hardness", "Permanent hardness"],
              rows: [
                ["Boiling", "removes it", "does NOT remove it"],
                ["Ion exchange", "removes it", "removes it"],
                ["Washing soda", "removes it", "removes it"],
              ],
            },
            {
              title: "Underlying chemistry",
              columns: ["Method", "Reaction"],
              rows: [
                ["Boiling", "Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O"],
                ["Ion exchange", "resin: Na⁺/K⁺ ↔ Ca²⁺/Mg²⁺"],
                ["Washing soda", "Ca²⁺ + CO₃²⁻ → CaCO₃(s)"],
              ],
            },
            {
              caption:
                "Boiling is the only method that fails for permanent hardness.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe removal by boiling.", marks: 3 },
            {
              label: "b",
              prompt: "Describe removal by ion exchange.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe removal using washing soda.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Softening water",
                statement: "Boil, ion exchange, or precipitate with Na₂CO₃.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Ca(HCO₃)₂ decomposes on heating.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "CaCO₃ precipitates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Temporary hardness only.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Resin with Na⁺/K⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Exchanges Ca²⁺/Mg²⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Works for both types.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Na₂CO₃ added.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "CaCO₃ precipitates.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) boiling→CaCO₃ ppt (b) resin exchanges Ca²⁺/Mg²⁺ (c) Na₂CO₃→CaCO₃ ppt",
            commonErrors: [
              "In (a) forgetting boiling only works for temporary hardness.",
            ],
          },
        },
        {
          id: "cieolc-u9-water-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sample of hard water contains $16.2$ g of dissolved Ca(HCO₃)₂ (Mr = 162). The water is boiled, and Ca(HCO₃)₂ decomposes according to Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂ (Mr CaCO₃ = 100, Mr CO₂ = 44). (a) Calculate the moles of Ca(HCO₃)₂ in the sample. (b) Calculate the moles of CaCO₃ formed. (c) Calculate the mass of CaCO₃ precipitated. (d) Calculate the mass of CO₂ released.",
          figure: acctTable(
            ["Species", "Formula", "Molar mass / g mol⁻¹"],
            [
              ["Calcium hydrogencarbonate", "Ca(HCO₃)₂", "162"],
              ["Calcium carbonate", "CaCO₃", "100"],
              ["Carbon dioxide", "CO₂", "44"],
            ],
            {
              title: "Temporary hardness data",
              caption:
                "The decomposition is 1 : 1 : 1 — one mole of Ca(HCO₃)₂ gives one mole each of CaCO₃ and CO₂.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.1 },
              { label: "b", answer: 0.1 },
              { label: "c", answer: 10, unit: "g" },
              { label: "d", answer: 4.4, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles and mass",
                statement:
                  "n = m ÷ Mr; the equation gives a 1 : 1 : 1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Moles Ca(HCO₃)₂ = 16.2 ÷ 162.",
                working: "n = \\frac{16.2}{162} = 0.10\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 0.10 mol CaCO₃.",
                working: "n(CaCO_3) = 0.10\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CaCO₃ = 0.10 × 100 g.",
                working: "m = 0.10 \\times 100 = 10\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass CO₂ = 0.10 × 44 g.",
                working: "m = 0.10 \\times 44 = 4.4\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 0.10 mol (b) 0.10 mol (c) 10 g (d) 4.4 g",
            commonErrors: [
              "Using the wrong molar mass for CO₂, or forgetting the 1 : 1 : 1 ratio from the equation.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u9-air-water-notes",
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

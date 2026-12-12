import type { Lesson } from "../../../types.ts";
import { acctTable, gasCollectionFigure } from "../figures.ts";

export const lesson1111: Lesson = {
  id: "ciecy-u11-lesson-11-1",
  code: "11-1",
  title: "Chemical Tests",
  goal: "I CAN describe tests for gases, ions and organic compounds.",
  standards: ["0654 11.1", "0654 11.2"],
  vocabulary: [
    {
      term: "Flame test",
      definition: "Identifies metal ions by characteristic flame colour.",
    },
    {
      term: "Precipitate test",
      definition:
        "Adding reagent to form coloured insoluble salt identifying ion.",
    },
    {
      term: "Gas test",
      definition: "Specific test identifying a gas (e.g. limewater for CO₂).",
    },
    { term: "Litmus", definition: "Indicator for acid/alkali." },
    { term: "Damp blue litmus", definition: "Turns red in ammonia gas." },
    { term: "Glowing splint", definition: "Relights in oxygen." },
    { term: "Limewater", definition: "Turns milky with CO₂." },
    {
      term: "Bromine water",
      definition: "Decolorises with unsaturated hydrocarbons/phenol.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u11-gas-tests",
      title: "Tests for gases",
      skill: "Describe and interpret tests for common gases.",
      lesson: {
        sections: [
          {
            heading: "Gas tests",
            figure: acctTable(
              ["Gas", "Test", "Positive result"],
              [
                ["O₂", "Glowing splint", "Relights"],
                ["H₂", "Lighted splint", "Pops"],
                ["CO₂", "Limewater", "Turns milky"],
                ["Cl₂", "Damp litmus", "Bleaches white"],
                ["NH₃", "Damp red litmus", "Turns blue"],
              ],
              { caption: "Each gas gives a characteristic test result." },
            ),
            body: "| Gas | Test | Result |\n|---|---|---|\n| O₂ | glowing splint | relights |\n| H₂ | lighted splint | squeaky pop |\n| CO₂ | limewater | turns milky |\n| NH₃ | damp red litmus | turns blue |\n| Cl₂ | damp blue litmus | bleaches white |",
          },
          {
            heading: "Collecting gases",
            figure: gasCollectionFigure(),
            body: "- **Upward delivery**: denser-than-air gases (CO₂, Cl₂).\n- **Downward delivery**: lighter gases (NH₃, H₂).\n- **Over water**: gases insoluble in water (O₂, H₂).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "A gas turns limewater milky. Identify it.",
          figure: acctTable(
            ["Test", "Result"],
            [
              ["Bubble gas through limewater", "Turns milky"],
              [
                "Equation",
                "$CO_2 + Ca(OH)_2 \\rightarrow CaCO_3\\downarrow + H_2O$",
              ],
            ],
            {
              caption: "Milky limewater = CO₂ (calcium carbonate precipitate).",
            },
          ),
          solution:
            "CO₂ — reacts with Ca(OH)₂ to form insoluble CaCO₃ (milky precipitate).",
        },
      },
      questions: [
        {
          id: "ciecy-u11-gas-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What test identifies hydrogen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lighted splint gives squeaky pop" },
              { id: "b", text: "Glowing splint relights" },
              { id: "c", text: "Limewater turns milky" },
              { id: "d", text: "Litmus turns blue" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "H₂ test",
                statement: "Squeaky pop with lighted splint.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{squeaky pop}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Lighted splint gives squeaky pop",
            commonErrors: ["Confusing with O₂ test."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the test for carbon dioxide.",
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
              "Bubble the gas through limewater — it turns milky due to CaCO₃ precipitate.",
            commonErrors: ["Saying 'turns blue' — it's milky/white."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why ammonia is collected by downward delivery.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas collection",
                statement: "Light gases collected downward.",
              },
            ],
            steps: [
              {
                reasoning: "NH₃ less dense than air.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Would escape upward collection.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Downward delivery traps it.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Ammonia is less dense than air, so it rises — downward delivery (gas jar inverted or delivery tube reaching bottom) prevents escape.",
            commonErrors: ["Saying it's 'heavy' — it's lighter than air."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe tests for oxygen, hydrogen and carbon dioxide.",
          parts: [
            { label: "a", prompt: "Test for oxygen.", marks: 2 },
            { label: "b", prompt: "Test for hydrogen.", marks: 2 },
            { label: "c", prompt: "Test for carbon dioxide.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas tests",
                statement:
                  "O₂ splint relights, H₂ squeaky pop, CO₂ milky limewater.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Glowing splint.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Relights.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Lighted splint.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Squeaky pop.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Limewater.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Bubble through.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Turns milky.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "CaCO₃ precipitate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) splint relights (b) squeaky pop (c) limewater milky",
            commonErrors: ["In (b) using glowing splint — that's O₂."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the positive result of the test for oxygen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Limewater turns milky" },
              { id: "b", text: "A glowing splint relights" },
              { id: "c", text: "Damp blue litmus turns red" },
              { id: "d", text: "A lighted splint gives a squeaky pop" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "O₂ test",
                statement: "Glowing splint relights in oxygen.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{glowing splint relights}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A glowing splint relights",
            commonErrors: ["The squeaky pop is the hydrogen test."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which gas bleaches damp blue litmus paper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ammonia" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Chlorine" },
              { id: "d", text: "Carbon dioxide" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cl₂ test",
                statement: "Bleaches damp blue litmus white.",
              },
            ],
            steps: [
              {
                reasoning: "Chlorine is a bleaching agent.",
                working: "\\text{Cl}_2 \\to \\text{bleaches litmus}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Chlorine",
            commonErrors: ["Ammonia turns litmus blue, not bleached."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How is hydrogen gas usually collected?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "By freezing it" },
              { id: "b", text: "By upward delivery" },
              { id: "c", text: "By downward delivery or over water" },
              { id: "d", text: "It cannot be collected" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas collection",
                statement: "Light gases collected downward or over water.",
              },
            ],
            steps: [
              {
                reasoning: "H₂ is lighter than air.",
                working: "M_r(\\text{H}_2) = 2 < 29",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** By downward delivery or over water",
            commonErrors: ["Upward delivery is for denser gases like CO₂."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A gas turns damp red litmus paper blue but has no effect on limewater. Which gas is it most likely to be?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chlorine" },
              { id: "b", text: "Carbon dioxide" },
              { id: "c", text: "Ammonia" },
              { id: "d", text: "Hydrogen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas identification",
                statement: "NH₃ is alkaline: turns red litmus blue.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Basic gas turns litmus blue; CO₂ would turn limewater milky; Cl₂ bleaches.",
                working: "\\text{NH}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ammonia",
            commonErrors: [
              "CO₂ also affects litmus but turns limewater milky.",
            ],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Of the gases O₂, H₂, CO₂, NH₃ and Cl₂, how many are less dense than air and are therefore collected by downward delivery?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas density",
                statement: "Gases with Mr < 29 are lighter than air.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compare Mr values: H₂ = 2, NH₃ = 17 are below 29; O₂ = 32, CO₂ = 44, Cl₂ = 71 are above.",
                working: "M_r < 29 \\Rightarrow \\text{H}_2, \\text{NH}_3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Count of lighter gases.",
                working: "= 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 gases (H₂ and NH₃)",
            commonErrors: ["Including Cl₂ — it is much denser than air."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for chlorine gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cl₂ test",
                statement: "Bleaches damp blue litmus paper white.",
              },
            ],
            steps: [
              {
                reasoning: "Hold damp blue litmus paper in the gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Observe bleaching to white.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State this identifies chlorine.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Expose damp blue litmus paper to the gas — it is bleached white, identifying chlorine.",
            commonErrors: ["Confusing with ammonia which turns litmus blue."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of carbon dioxide, CO₂. (C = 12, O = 16)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 44, unit: "" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "CO₂", statement: "Mr = 44." },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "12 + 2(16)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "44",
            commonErrors: ["Forgetting one oxygen atom."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Answer the following about gas tests and collection.",
          parts: [
            { label: "a", prompt: "Describe the test for oxygen.", marks: 2 },
            { label: "b", prompt: "Describe the test for ammonia.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why ammonia is collected by downward delivery.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas tests",
                statement:
                  "O₂ relights splint; NH₃ turns damp red litmus blue.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Insert glowing splint.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "It relights.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Hold damp red litmus paper in gas.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Turns blue.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Identifies ammonia.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "NH₃ less dense than air (Mr 17 < 29).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Would escape upward collection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Downward delivery traps it.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) glowing splint relights (b) damp red litmus→blue (c) lighter than air",
            commonErrors: [
              "In (b) saying litmus turns red — ammonia is basic.",
            ],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these gases can be collected over water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Carbon dioxide" },
              { id: "c", text: "Ammonia" },
              { id: "d", text: "Chlorine" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas collection",
                statement:
                  "Only gases insoluble in water are collected over water.",
              },
            ],
            steps: [
              {
                reasoning: "O₂ is insoluble; CO₂, NH₃ and Cl₂ react/dissolve.",
                working: "\\text{O}_2 \\text{ insoluble}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Oxygen",
            commonErrors: ["CO₂ reacts with water forming carbonic acid."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many of the five gases in the test table (O₂, H₂, CO₂, NH₃, Cl₂) give a positive splint test — either a relight or a squeaky pop?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Splint tests",
                statement: "O₂ relights glowing splint; H₂ gives squeaky pop.",
              },
            ],
            steps: [
              {
                reasoning: "O₂ and H₂ only.",
                working: "\\text{O}_2, \\text{H}_2 \\Rightarrow 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 gases",
            commonErrors: ["Including CO₂ which uses limewater instead."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe methods of collecting gases.",
          parts: [
            {
              label: "a",
              prompt: "Describe upward delivery and give an example gas.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe downward delivery and give an example gas.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Why is carbon dioxide not collected over water?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Gas collection",
                statement:
                  "Denser gases upward; lighter gases downward; soluble gases not over water.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Delivery tube to bottom of upright jar; denser gas fills it.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Example: CO₂ or Cl₂.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Delivery tube to top of inverted jar; lighter gas rises/trapped.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Example: NH₃ or H₂.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CO₂ is soluble/reacts with water.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Would dissolve so little gas collected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) upward: CO₂/Cl₂ (b) downward: NH₃/H₂ (c) CO₂ soluble in water",
            commonErrors: [
              "In (c) saying CO₂ is insoluble — it reacts with water.",
            ],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of ammonia, NH₃. (N = 14, H = 1)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 17, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₃",
                statement: "Mr = 17, lighter than air (29).",
              },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "14 + 3(1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "17",
            commonErrors: ["Writing NH₂ or forgetting the subscript 3."],
          },
        },
      ],
    },
    {
      id: "ciecy-u11-ion-tests",
      title: "Tests for ions",
      skill:
        "Describe flame tests and precipitation tests for cations and anions.",
      lesson: {
        sections: [
          {
            heading: "Flame tests (cations)",
            figure: acctTable(
              ["Ion", "Flame colour"],
              [
                ["Li⁺", "Crimson"],
                ["Na⁺", "Yellow"],
                ["K⁺", "Lilac"],
                ["Ca²⁺", "Orange-red"],
                ["Cu²⁺", "Blue-green"],
              ],
              {
                caption: "Each metal ion gives a characteristic flame colour.",
              },
            ),
            body: "| Ion | Flame colour |\n|---|---|\n| Li⁺ | crimson/red |\n| Na⁺ | yellow |\n| K⁺ | lilac |\n| Ca²⁺ | brick red |\n| Cu²⁺ | blue-green |",
          },
          {
            heading: "Precipitation tests (cations)",
            figure: acctTable(
              ["Ion", "Reagent", "Precipitate"],
              [
                ["Ag⁺", "Dilute HCl", "White AgCl"],
                ["Pb²⁺", "KI", "Yellow PbI₂"],
                ["Cu²⁺", "NaOH", "Blue Cu(OH)₂"],
                ["Fe²⁺", "NaOH", "Green → brown Fe(OH)₂/₃"],
                ["Fe³⁺", "NaOH", "Red-brown Fe(OH)₃"],
              ],
              { caption: "Add reagent → observe precipitate colour." },
            ),
            body: "Add NaOH:\n- Cu²⁺ → pale blue precipitate (dissolves in excess → deep blue [Cu(OH)₄]²⁻)\n- Fe²⁺ → green precipitate → brown on air\n- Fe³⁺ → orange/brown precipitate\n- Ca²⁺ → white precipitate (insoluble in excess)\n\nAdd AgNO₃ for Cl⁻/Br⁻/I⁻ → AgCl white, AgBr cream, AgI yellow.",
          },
          {
            heading: "Anion tests",
            figure: acctTable(
              ["Ion", "Test", "Result"],
              [
                ["Cl⁻", "HNO₃ + AgNO₃", "White ppt, soluble in NH₃(aq)"],
                ["Br⁻", "HNO₃ + AgNO₃", "Cream ppt, partly soluble in NH₃"],
                ["I⁻", "HNO₃ + AgNO₃", "Yellow ppt, insoluble in NH₃"],
                ["SO₄²⁻", "BaCl₂ + HCl", "White ppt BaSO₄"],
                ["CO₃²⁻", "Dilute acid", "Effervescence — CO₂"],
              ],
              {
                caption: "Silver halides differ by colour and NH₃ solubility.",
              },
            ),
            body: "- **CO₃²⁻**: add acid → effervescence (CO₂).\n- **SO₄²⁻**: BaCl₂ → white precipitate (BaSO₄).\n- **Cl⁻/Br⁻/I⁻**: AgNO₃ → AgCl white, AgBr cream, AgI yellow.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A solution gives a yellow flame and white precipitate with AgNO₃. Identify ions.",
          figure: acctTable(
            ["Observation", "Conclusion"],
            [
              ["Yellow flame", "Na⁺ present"],
              ["White ppt with AgNO₃", "Cl⁻ (AgCl)"],
              ["Confirm", "Ppt dissolves in dilute NH₃ → chloride confirmed"],
            ],
            { caption: "Flame test for cation; AgNO₃ for anion." },
          ),
          solution: "Yellow flame → Na⁺. White precipitate → Cl⁻ (AgCl).",
        },
      },
      questions: [
        {
          id: "ciecy-u11-ion-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does potassium give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yellow" },
              { id: "b", text: "Brick red" },
              { id: "c", text: "Crimson" },
              { id: "d", text: "Lilac" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame tests",
                statement: "K⁺ = lilac.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "K^+ = \\text{lilac}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Lilac",
            commonErrors: ["Confusing with Na⁺ yellow."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What precipitate forms when NaOH is added to Cu²⁺ solution?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu²⁺ test",
                statement: "Pale blue precipitate.",
              },
            ],
            steps: [
              { reasoning: "Colour.", marks: 1, markCode: "M" },
              { reasoning: "State precipitate.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A pale blue precipitate of copper(II) hydroxide.",
            commonErrors: ["Wrong colour — it's pale blue."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to test for carbonate ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₃²⁻ test",
                statement: "Add acid → CO₂ effervescence.",
              },
            ],
            steps: [
              { reasoning: "Add dilute acid.", marks: 1, markCode: "M" },
              { reasoning: "Effervescence = CO₂.", marks: 1, markCode: "M" },
              { reasoning: "Confirm with limewater.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Add dilute acid — effervescence occurs; pass gas through limewater to confirm CO₂ (turns milky).",
            commonErrors: ["Not confirming gas identity with limewater."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe tests to identify Na⁺, Cu²⁺ and Cl⁻ ions in a solution.",
          parts: [
            { label: "a", prompt: "Test for Na⁺.", marks: 2 },
            { label: "b", prompt: "Test for Cu²⁺.", marks: 3 },
            { label: "c", prompt: "Test for Cl⁻.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion tests",
                statement:
                  "Na⁺ yellow flame; Cu²⁺ blue ppt with NaOH; Cl⁻ white ppt with AgNO₃.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Flame test.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Yellow flame.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Add NaOH.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Pale blue precipitate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Add AgNO₃.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "White precipitate AgCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "In nitric acid to prevent interference.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) flame yellow (b) NaOH→blue ppt (c) AgNO₃→white ppt AgCl",
            commonErrors: ["In (c) forgetting acidify with HNO₃ first."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does calcium (Ca²⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Golden yellow" },
              { id: "b", text: "Blue-green" },
              { id: "c", text: "Lilac" },
              { id: "d", text: "Brick red" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ca²⁺ flame",
                statement: "Brick red / orange-red.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Ca}^{2+} = \\text{brick red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Brick red",
            commonErrors: ["Confusing with Li⁺ crimson or K⁺ lilac."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What precipitate colour forms when NaOH is added to Fe³⁺ solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pale blue" },
              { id: "b", text: "Orange/brown" },
              { id: "c", text: "White" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fe³⁺ test",
                statement: "Orange/brown precipitate with NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Fe}^{3+} \\to \\text{orange/brown ppt}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Orange/brown",
            commonErrors: ["Green is Fe²⁺, blue is Cu²⁺."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What precipitate forms when AgNO₃ is added to a chloride solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cream" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "White" },
              { id: "d", text: "No precipitate" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cl⁻ test",
                statement: "AgCl is a white precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{AgCl white ppt}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** White",
            commonErrors: ["Yellow is AgI, cream is AgBr."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many of the ions Ca²⁺, Mg²⁺, Cu²⁺ and Fe³⁺ give a white precipitate with NaOH that is insoluble in excess NaOH?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NaOH tests",
                statement:
                  "Ca²⁺ and Mg²⁺ give white ppt insoluble in excess; Cu²⁺ blue, Fe³⁺ orange.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only Ca²⁺ and Mg²⁺ fit — white and insoluble in excess.",
                working: "\\text{Ca}^{2+}, \\text{Mg}^{2+}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Count.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 ions (Ca²⁺ and Mg²⁺)",
            commonErrors: [
              "Including Cu²⁺ or Fe³⁺ — their precipitates are coloured.",
            ],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "What is the charge on the sulfate ion, SO₄²⁻?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sulfate ion",
                statement: "SO₄²⁻ has charge 2−.",
              },
            ],
            steps: [
              {
                reasoning: "Read the superscript charge.",
                working: "\\text{SO}_4^{2-}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Charge value.",
                working: "= -2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "−2",
            commonErrors: ["Confusing charge with the subscript 4."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for sulfate (SO₄²⁻) ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white BaSO₄ precipitate, insoluble in HCl.",
              },
            ],
            steps: [
              {
                reasoning: "Add barium chloride solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "White precipitate of BaSO₄ forms.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Confirm insoluble in dilute HCl.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add BaCl₂(aq) — a white precipitate of BaSO₄ forms, which is insoluble in dilute hydrochloric acid.",
            commonErrors: [
              "Not confirming the precipitate is insoluble in acid.",
            ],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Calculate the relative molecular mass of barium sulfate, BaSO₄. (Ba = 137, S = 32, O = 16)",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 233, unit: "" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "BaSO₄", statement: "Mr = 233." },
            ],
            steps: [
              {
                reasoning: "Sum atomic masses.",
                working: "137 + 32 + 4(16)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mr value.",
                working: "= 233",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "233",
            commonErrors: ["Using 3 oxygens — BaSO₄ has four."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe tests to identify K⁺, Cu²⁺ and Cl⁻ in a solution.",
          parts: [
            { label: "a", prompt: "Test for K⁺ by flame.", marks: 2 },
            { label: "b", prompt: "Test for Cu²⁺ with NaOH.", marks: 3 },
            { label: "c", prompt: "Test for Cl⁻ with AgNO₃.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion tests",
                statement: "K⁺ lilac flame; Cu²⁺ blue ppt; Cl⁻ white AgCl ppt.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Flame test with clean wire.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Lilac flame identifies K⁺ (cobalt glass if Na⁺ present).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add NaOH(aq).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Pale blue precipitate of Cu(OH)₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Confirms Cu²⁺.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Acidify with dilute HNO₃ first.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add AgNO₃ → white precipitate AgCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Identifies chloride.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) lilac flame (b) NaOH→blue ppt (c) HNO₃+AgNO₃→white ppt",
            commonErrors: ["In (c) forgetting to acidify before AgNO₃."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour precipitate does AgNO₃ give with iodide ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cream" },
              { id: "b", text: "Blue" },
              { id: "c", text: "White" },
              { id: "d", text: "Yellow" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "I⁻ test",
                statement: "AgI is a yellow precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{AgI yellow ppt}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Yellow",
            commonErrors: ["Cream is AgBr, white is AgCl."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many halide ions give a coloured (non-white) precipitate with AgNO₃?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halide tests",
                statement:
                  "AgBr cream and AgI yellow are coloured; AgCl is white.",
              },
            ],
            steps: [
              {
                reasoning: "Br⁻ and I⁻ only.",
                working: "\\text{Br}^-, \\text{I}^- \\Rightarrow 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 ions (Br⁻ and I⁻)",
            commonErrors: ["Counting Cl⁻ — AgCl is white."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe tests for the three common anions.",
          parts: [
            { label: "a", prompt: "Test for carbonate ions.", marks: 2 },
            { label: "b", prompt: "Test for sulfate ions.", marks: 2 },
            { label: "c", prompt: "Test for chloride ions.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Anion tests",
                statement:
                  "CO₃²⁻ acid→CO₂; SO₄²⁻ BaCl₂→white ppt; Cl⁻ AgNO₃→white ppt.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Add dilute acid → effervescence of CO₂ (limewater milky).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add BaCl₂ → white ppt BaSO₄ insoluble in HCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Acidify with HNO₃ then add AgNO₃ → white ppt AgCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete test.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) acid→effervescence (b) BaCl₂→white ppt (c) HNO₃+AgNO₃→white ppt",
            commonErrors: ["In (c) skipping the acidification step."],
          },
        },
        {
          id: "ciecy-u11-ion-tests-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is the solution acidified with dilute HNO₃ before adding AgNO₃ in the halide test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To make the reaction faster" },
              { id: "b", text: "To dissolve any precipitate already present" },
              {
                id: "c",
                text: "To prevent interference from carbonate and hydroxide ions",
              },
              { id: "d", text: "To make the solution alkaline" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Halide test",
                statement:
                  "HNO₃ removes CO₃²⁻/OH⁻ which also give precipitates with AgNO₃.",
              },
            ],
            steps: [
              {
                reasoning: "Acid eliminates interfering anions.",
                working:
                  "\\text{HNO}_3 \\text{ removes CO}_3^{2-}, \\text{OH}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** To prevent interference from carbonate and hydroxide ions",
            commonErrors: ["Saying it is to speed up the reaction."],
          },
        },
        {
          id: "ciecy-u11-gas-tests-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "A gas is collected over water in the apparatus shown. It relights a glowing splint. Identify the gas and explain the result. What would happen if the same gas were tested with a lighted splint instead?",
          figure: gasCollectionFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gas tests",
                statement:
                  "Each gas gives a characteristic result: O₂ relights a glowing splint; H₂ pops with a lighted splint.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Relighting a glowing splint is the test for oxygen.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Oxygen supports combustion — it makes the splint burn again.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A lighted splint would just burn brighter — no pop (that test is for H₂).",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "Oxygen — relights a glowing splint; a lighted splint would burn more vigorously, not pop.",
            commonErrors: [
              "Confusing the two splint tests — glowing splint = O₂, lighted splint pop = H₂.",
              "Saying hydrogen — hydrogen gives a pop, not relighting.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u11-tests-notes",
      title: "Chemical tests — revision notes",
      summary:
        "Gas tests (splints, limewater, litmus), flame tests, precipitation tests.",
      sections: [
        {
          heading: "Key facts",
          body: "O₂ relights splint, H₂ squeaky pop, CO₂ milky limewater, NH₃→blue litmus. Flames: Li crimson, Na yellow, K lilac, Ca brick red, Cu blue-green. NaOH: Cu²⁺ blue ppt, Fe²⁺ green→brown, Fe³⁺ orange. AgNO₃: Cl⁻ white, Br⁻ cream, I⁻ yellow.",
        },
        {
          heading: "Exam technique",
          body: "- Always state reagent + observation + conclusion.\n- AgNO₃ test needs acidify with HNO₃ first.",
        },
      ],
    },
  ],
};

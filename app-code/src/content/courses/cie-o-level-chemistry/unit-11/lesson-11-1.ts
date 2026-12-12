import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1111: Lesson = {
  id: "olchem-u11-lesson-11-1",
  code: "11-1",
  title: "Chemical Tests",
  goal: "I CAN describe tests for gases, ions and organic compounds.",
  standards: ["5070 11.1", "5070 11.2"],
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
      id: "olchem-u11-gas-tests",
      title: "Tests for gases",
      skill: "Describe and interpret tests for common gases.",
      lesson: {
        sections: [
          {
            heading: "Gas tests",
            figure: acctTable(
              ["Gas", "Test", "Positive result"],
              [
                ["Oxygen (O₂)", "glowing splint", "relights"],
                ["Hydrogen (H₂)", "lighted splint", "squeaky pop"],
                ["Carbon dioxide (CO₂)", "limewater", "turns milky"],
                ["Ammonia (NH₃)", "damp red litmus", "turns blue"],
                ["Chlorine (Cl₂)", "damp blue litmus", "bleached white"],
              ],
              {
                caption:
                  "Learn the test AND the positive result — a negative result proves nothing.",
              },
            ),
            body: "| Gas | Test | Result |\n|---|---|---|\n| O₂ | glowing splint | relights |\n| H₂ | lighted splint | squeaky pop |\n| CO₂ | limewater | turns milky |\n| NH₃ | damp red litmus | turns blue |\n| Cl₂ | damp blue litmus | bleaches white |",
          },
          {
            heading: "Collecting gases",
            figure: compareTables(
              {
                title: "Upward delivery",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Gas density", "denser than air"],
                  ["Examples", "CO₂, Cl₂"],
                  ["Why", "gas sinks into the jar"],
                ],
              },
              {
                title: "Downward delivery",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Gas density", "lighter than air"],
                  ["Examples", "NH₃, H₂"],
                  ["Why", "gas rises into the jar"],
                ],
              },
              {
                caption:
                  "Collect over water only for gases that do not dissolve (O₂, H₂).",
              },
            ),
            body: "- **Upward delivery**: denser-than-air gases (CO₂, Cl₂).\n- **Downward delivery**: lighter gases (NH₃, H₂).\n- **Over water**: gases insoluble in water (O₂, H₂).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "A gas turns limewater milky. Identify it.",
          figure: acctTable(
            ["Gas", "Test", "Result with limewater"],
            [
              [
                "Carbon dioxide",
                "bubble through Ca(OH)₂",
                "milky — CaCO₃ precipitate",
              ],
              ["Oxygen", "glowing splint", "splint relights"],
              ["Hydrogen", "lighted splint", "squeaky pop"],
            ],
            {
              caption:
                "Only CO₂ gives a positive limewater test — the milky colour is CaCO₃.",
            },
          ),
          solution:
            "CO₂ — reacts with Ca(OH)₂ to form insoluble CaCO₃ (milky precipitate).",
        },
      },
      questions: [
        {
          id: "olchem-u11-gas-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What test identifies hydrogen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glowing splint relights" },
              { id: "b", text: "Litmus turns blue" },
              { id: "c", text: "Lighted splint gives squeaky pop" },
              { id: "d", text: "Limewater turns milky" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Lighted splint gives squeaky pop",
            commonErrors: ["Confusing with O₂ test."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q2",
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
          id: "olchem-u11-gas-tests-q3",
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
          id: "olchem-u11-gas-tests-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe tests for oxygen, hydrogen and carbon dioxide.",
          figure: acctTable(
            ["Gas", "Test", "Positive result"],
            [
              ["Oxygen (O₂)", "glowing splint held in gas", "splint relights"],
              ["Hydrogen (H₂)", "lighted splint held at jet", "squeaky pop"],
              [
                "Carbon dioxide (CO₂)",
                "bubble through limewater",
                "turns milky",
              ],
            ],
            {
              caption:
                "Each gas needs its own test — the splint tests are easily confused.",
            },
          ),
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
          id: "olchem-u11-gas-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the test for oxygen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Litmus turns blue" },
              { id: "b", text: "Lighted splint gives squeaky pop" },
              { id: "c", text: "Glowing splint relights" },
              { id: "d", text: "Limewater turns milky" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "O₂ test",
                statement: "Glowing splint relights.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{relights}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Glowing splint relights",
            commonErrors: ["Squeaky pop is hydrogen."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the test for ammonia gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Damp red litmus turns blue" },
              { id: "b", text: "Limewater turns milky" },
              { id: "c", text: "Glowing splint relights" },
              { id: "d", text: "Bleaches blue litmus white" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NH₃ test",
                statement: "Damp red litmus → blue (alkaline).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{red} \\to \\text{blue}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Damp red litmus turns blue",
            commonErrors: ["Bleaching blue litmus is chlorine."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Of the gases O₂, H₂, CO₂ and NH₃, how many can be collected over water (are insoluble or sparingly soluble in water)?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas collection",
                statement:
                  "O₂ and H₂ collected over water; CO₂ and NH₃ are too soluble.",
              },
            ],
            steps: [
              {
                reasoning: "O₂ and H₂ are insoluble — count = 2.",
                working: "\\text{O}_2, \\text{H}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Including CO₂ or NH₃ — both dissolve readily in water.",
            ],
          },
        },
        {
          id: "olchem-u11-gas-tests-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the test for chlorine gas.",
          response: { type: "open" },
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
                reasoning: "Hold damp blue litmus paper in the gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It is bleached white (unlike other gases).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Chlorine bleaches damp blue litmus paper white — a bleaching action unique among common gases.",
            commonErrors: ["Saying it 'turns blue' — that's ammonia."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Carbon dioxide is collected by upward delivery because it is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Soluble in water" },
              { id: "b", text: "Lighter than air" },
              { id: "c", text: "Denser than air" },
              { id: "d", text: "Colourless" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas collection",
                statement: "Denser-than-air gases collected upward.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{denser}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Denser than air",
            commonErrors: [
              "Colourlessness doesn't determine collection method.",
            ],
          },
        },
        {
          id: "olchem-u11-gas-tests-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to distinguish oxygen from hydrogen using splint tests.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Splint tests",
                statement:
                  "O₂ relights glowing splint; H₂ gives squeaky pop with lighted splint.",
              },
            ],
            steps: [
              {
                reasoning: "Insert glowing splint — relights = oxygen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Alternatively use lighted splint — squeaky pop = hydrogen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxygen supports combustion; hydrogen is flammable.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different observations distinguish them.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxygen relights a glowing splint (supports combustion); hydrogen gives a squeaky pop with a lighted splint (burns explosively).",
            commonErrors: ["Using the wrong splint for each gas."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which gas turns limewater milky?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon dioxide" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Hydrogen" },
              { id: "d", text: "Ammonia" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂ test",
                statement: "Limewater turns milky.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Carbon dioxide",
            commonErrors: ["Ammonia turns litmus blue, not limewater."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Of the gases CO₂, Cl₂, NH₃ and H₂, how many are denser than air and collected by upward delivery?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Gas density",
                statement: "CO₂ and Cl₂ denser than air; NH₃ and H₂ lighter.",
              },
            ],
            steps: [
              {
                reasoning: "CO₂ and Cl₂ = 2 gases.",
                working: "\\text{CO}_2, \\text{Cl}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Including NH₃ — it is lighter than air."],
          },
        },
        {
          id: "olchem-u11-gas-tests-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe how oxygen gas is collected in the laboratory.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Gas collection",
                statement: "O₂ collected over water or upward delivery.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen is sparingly soluble in water.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collected over water in a gas jar.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxygen is collected over water in an inverted gas jar, since it is only slightly soluble in water.",
            commonErrors: [
              "O₂ is slightly soluble, not completely insoluble — collection still works.",
            ],
          },
        },
        {
          id: "olchem-u11-gas-tests-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why the test for ammonia uses damp litmus paper rather than dry litmus paper.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ammonia test",
                statement: "NH₃ dissolves in water to form alkaline solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ammonia is a gas — needs to dissolve to show alkalinity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Damp paper provides water for NH₃ to dissolve.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Forms NH₄OH — alkaline solution turns litmus blue.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dry litmus would not work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Ammonia dissolves in the water on damp litmus to form an alkaline solution that turns the litmus blue; dry paper has no water so the test fails.",
            commonErrors: [
              "Saying ammonia 'is a liquid' — it must dissolve first.",
            ],
          },
        },
        {
          id: "olchem-u11-gas-tests-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student has three unlabelled gases: oxygen, hydrogen and carbon dioxide.",
          parts: [
            {
              label: "a",
              prompt: "Describe tests to identify each gas.",
              marks: 6,
            },
            {
              label: "b",
              prompt: "State the observation for each positive test.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Gas identification",
                statement: "Splints for O₂/H₂; limewater for CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "O₂: glowing splint test.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "H₂: lighted splint test.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "CO₂: bubble through limewater.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct method for each.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Limewater identifies CO₂ first (or order flexible).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete identification scheme.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Relights / squeaky pop / milky.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "All three observations correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) O₂ splint relights; H₂ squeaky pop; CO₂ limewater milky (b) relights/pop/milky",
            commonErrors: [
              "Using the same splint test for both O₂ and H₂ without distinguishing.",
            ],
          },
        },
        {
          id: "olchem-u11-gas-tests-q16",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why chlorine is stored in a fume cupboard and handled carefully.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Chlorine properties",
                statement: "Toxic, irritant gas; bleaching agent.",
              },
            ],
            steps: [
              {
                reasoning: "Chlorine is toxic and an irritant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It can damage lungs/eyes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fume cupboard removes harmful vapour.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Chlorine is a toxic, irritating gas that can harm the lungs and eyes, so it is handled in a fume cupboard to remove harmful vapour.",
            commonErrors: ["Only saying 'it's dangerous' without reasons."],
          },
        },
      ],
    },
    {
      id: "olchem-u11-ion-tests",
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
                ["Li⁺", "crimson / red"],
                ["Na⁺", "yellow"],
                ["K⁺", "lilac"],
                ["Ca²⁺", "brick red"],
                ["Cu²⁺", "blue-green"],
              ],
              {
                caption:
                  "Flame colours identify metal cations — learn the colour, not just the ion.",
              },
            ),
            body: "| Ion | Flame colour |\n|---|---|\n| Li⁺ | crimson/red |\n| Na⁺ | yellow |\n| K⁺ | lilac |\n| Ca²⁺ | brick red |\n| Cu²⁺ | blue-green |",
          },
          {
            heading: "Precipitation tests (cations)",
            figure: compareTables(
              {
                title: "With NaOH(aq)",
                columns: ["Ion", "Precipitate"],
                rows: [
                  ["Cu²⁺", "pale blue → deep blue in excess"],
                  ["Fe²⁺", "green → brown in air"],
                  ["Fe³⁺", "orange/brown"],
                  ["Ca²⁺", "white, insoluble in excess"],
                ],
              },
              {
                title: "With AgNO₃(aq) (halides)",
                columns: ["Ion", "Precipitate colour"],
                rows: [
                  ["Cl⁻", "AgCl — white"],
                  ["Br⁻", "AgBr — cream"],
                  ["I⁻", "AgI — yellow"],
                ],
              },
              {
                caption:
                  "Precipitate colour is the identifying result for each ion.",
              },
            ),
            body: "Add NaOH:\n- Cu²⁺ → pale blue precipitate (dissolves in excess → deep blue [Cu(OH)₄]²⁻)\n- Fe²⁺ → green precipitate → brown on air\n- Fe³⁺ → orange/brown precipitate\n- Ca²⁺ → white precipitate (insoluble in excess)\n\nAdd AgNO₃ for Cl⁻/Br⁻/I⁻ → AgCl white, AgBr cream, AgI yellow.",
          },
          {
            heading: "Anion tests",
            figure: acctTable(
              ["Ion", "Reagent", "Positive result"],
              [
                ["CO₃²⁻", "dilute acid", "effervescence — CO₂ gas"],
                ["SO₄²⁻", "BaCl₂", "white precipitate BaSO₄"],
                ["Cl⁻", "acidified AgNO₃", "white AgCl"],
                ["Br⁻", "acidified AgNO₃", "cream AgBr"],
                ["I⁻", "acidified AgNO₃", "yellow AgI"],
              ],
              {
                caption:
                  "Each anion has a characteristic test — colour or gas evolved.",
              },
            ),
            body: "- **CO₃²⁻**: add acid → effervescence (CO₂).\n- **SO₄²⁻**: BaCl₂ → white precipitate (BaSO₄).\n- **Cl⁻/Br⁻/I⁻**: AgNO₃ → AgCl white, AgBr cream, AgI yellow.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A solution gives a yellow flame and white precipitate with AgNO₃. Identify ions.",
          figure: compareTables(
            {
              title: "Observation 1",
              columns: ["Test", "Result", "Ion identified"],
              rows: [["Flame test", "yellow", "Na⁺"]],
            },
            {
              title: "Observation 2",
              columns: ["Test", "Result", "Ion identified"],
              rows: [["AgNO₃ added", "white precipitate", "Cl⁻ (AgCl)"]],
            },
            {
              caption:
                "Combine flame colour and precipitation colour to identify both ions.",
            },
          ),
          solution: "Yellow flame → Na⁺. White precipitate → Cl⁻ (AgCl).",
        },
      },
      questions: [
        {
          id: "olchem-u11-ion-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does potassium give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yellow" },
              { id: "b", text: "Brick red" },
              { id: "c", text: "Lilac" },
              { id: "d", text: "Crimson" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Lilac",
            commonErrors: ["Confusing with Na⁺ yellow."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q2",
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
          id: "olchem-u11-ion-tests-q3",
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
          id: "olchem-u11-ion-tests-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe tests to identify Na⁺, Cu²⁺ and Cl⁻ ions in a solution.",
          figure: acctTable(
            ["Ion", "Test", "Positive result"],
            [
              ["Na⁺", "flame test", "yellow flame"],
              ["Cu²⁺", "add NaOH(aq)", "pale blue precipitate"],
              ["Cl⁻", "acidify + AgNO₃", "white AgCl precipitate"],
            ],
            {
              caption:
                "Cations use flame or NaOH tests; the halide needs AgNO₃.",
            },
          ),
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
          id: "olchem-u11-ion-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does lithium (Li⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lilac" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "Crimson/red" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame tests",
                statement: "Li⁺ = crimson/red.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Li}^+ = \\text{red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Crimson/red",
            commonErrors: ["Confusing with Ca²⁺ brick red."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What precipitate forms when NaOH is added to Fe³⁺ solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Orange/brown" },
              { id: "b", text: "White" },
              { id: "c", text: "Pale blue" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "a",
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
                working: "\\text{Fe}^{3+} \\to \\text{orange}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Orange/brown",
            commonErrors: ["Green is Fe²⁺, blue is Cu²⁺."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many of the halide ions Cl⁻, Br⁻ and I⁻ give a WHITE precipitate with AgNO₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Silver halides",
                statement: "AgCl white; AgBr cream; AgI yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Only Cl⁻ gives white AgCl.",
                working: "\\text{AgCl white}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["AgBr is cream and AgI is yellow — not white."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the test for sulfate (SO₄²⁻) ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white precipitate BaSO₄.",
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
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add BaCl₂ solution — a white precipitate of barium sulfate forms if sulfate ions are present.",
            commonErrors: ["Using AgNO₃ — that's for halides."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What colour precipitate does bromide (Br⁻) give with AgNO₃?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cream" },
              { id: "b", text: "White" },
              { id: "c", text: "Yellow" },
              { id: "d", text: "Orange" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Silver halides",
                statement: "AgBr = cream.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{AgBr cream}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cream",
            commonErrors: ["White is AgCl; yellow is AgI."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to test for halide ions (Cl⁻, Br⁻, I⁻) in a solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Halide test",
                statement: "HNO₃ then AgNO₃ → coloured silver halide.",
              },
            ],
            steps: [
              {
                reasoning: "Acidify with dilute nitric acid first.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add silver nitrate solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "White = Cl⁻, cream = Br⁻, yellow = I⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude identification by precipitate colour.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Acidify with dilute HNO₃ (removes carbonate interference), add AgNO₃ — white AgCl, cream AgBr or yellow AgI identifies the halide.",
            commonErrors: [
              "Skipping the acid — carbonates also give white precipitates.",
            ],
          },
        },
        {
          id: "olchem-u11-ion-tests-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The test for carbonate ions involves adding:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Silver nitrate" },
              { id: "b", text: "Sodium hydroxide" },
              { id: "c", text: "Dilute acid" },
              { id: "d", text: "Barium chloride" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₃²⁻ test",
                statement: "Acid → CO₂ effervescence.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{dilute acid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dilute acid",
            commonErrors: ["AgNO₃ tests halides; BaCl₂ tests sulfate."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many of the ions Cl⁻, Br⁻, I⁻, SO₄²⁻ give a precipitate with AgNO₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "AgNO₃ test",
                statement:
                  "All halides give silver halide precipitates; sulfate does not.",
              },
            ],
            steps: [
              {
                reasoning: "Cl⁻, Br⁻, I⁻ precipitate; SO₄²⁻ does not = 3.",
                working: "3 \\text{ halides}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Sulfate gives no precipitate with AgNO₃ in this test.",
            ],
          },
        },
        {
          id: "olchem-u11-ion-tests-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the flame colours of Ca²⁺ and Cu²⁺ ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame tests",
                statement: "Ca²⁺ = brick red; Cu²⁺ = blue-green.",
              },
            ],
            steps: [
              {
                reasoning: "Ca²⁺ gives brick red flame.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cu²⁺ gives blue-green flame.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Ca²⁺: brick red (orange-red); Cu²⁺: blue-green.",
            commonErrors: ["Confusing Ca²⁺ brick red with Li⁺ crimson."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a green precipitate formed with NaOH turns brown on standing in air.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fe²⁺ test",
                statement: "Fe(OH)₂ oxidises to Fe(OH)₃ in air.",
              },
            ],
            steps: [
              {
                reasoning: "Green precipitate is Fe(OH)₂ (Fe²⁺).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxygen in air oxidises Fe²⁺ to Fe³⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe(OH)₃ is orange/brown.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude colour change.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The green Fe(OH)₂ precipitate is oxidised by oxygen in air to orange/brown Fe(OH)₃.",
            commonErrors: ["Saying it 'dissolves' — it's oxidation."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "An unknown solution may contain one cation and one anion from the list: Na⁺, Cu²⁺, Fe³⁺, Cl⁻, SO₄²⁻.",
          parts: [
            {
              label: "a",
              prompt: "Describe how to test for the cation.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Describe how to test for the anion.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ion identification",
                statement: "Flame/NaOH for cations; AgNO₃/BaCl₂ for anions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Flame test: Na⁺ yellow.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add NaOH: Cu²⁺ blue ppt, Fe³⁺ orange ppt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct reagent.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Complete cation scheme.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Acidify with HNO₃, add AgNO₃ → white ppt = Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add BaCl₂ → white ppt = SO₄²⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct reagents.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete anion scheme.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) flame/NaOH ppt colours (b) AgNO₃→Cl⁻, BaCl₂→SO₄²⁻",
            commonErrors: ["In (b) forgetting to acidify before AgNO₃."],
          },
        },
        {
          id: "olchem-u11-ion-tests-q16",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how to distinguish chloride, bromide and iodide ions in three separate solutions.",
          figure: acctTable(
            ["Ion", "Reagent", "Precipitate", "Colour"],
            [
              ["Cl⁻", "acidified AgNO₃", "AgCl", "white"],
              ["Br⁻", "acidified AgNO₃", "AgBr", "cream"],
              ["I⁻", "acidified AgNO₃", "AgI", "yellow"],
            ],
            {
              caption:
                "Same reagent — the precipitate colour identifies each halide.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Halide distinction",
                statement: "AgNO₃ precipitate colours differ.",
              },
            ],
            steps: [
              {
                reasoning: "Add acidified AgNO₃ to each solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Observe precipitate colour: white/cream/yellow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Match colours to Cl⁻/Br⁻/I⁻.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Acidify each with HNO₃ and add AgNO₃: white precipitate = Cl⁻, cream = Br⁻, yellow = I⁻.",
            commonErrors: ["Not acidifying — interference from other ions."],
          },
        },
        {
          id: "cieolc-u11-ion-tests-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student adds $25.0$ cm³ of $0.200$ mol/dm³ silver nitrate solution to excess sodium chloride solution. The reaction $AgNO_3 + NaCl \\rightarrow AgCl + NaNO_3$ goes to completion (Mr AgCl = 143.5). (a) Calculate the moles of AgNO₃ used. (b) Calculate the moles of AgCl precipitated. (c) Calculate the mass of AgCl formed. (d) Calculate the moles of NaCl needed for complete reaction.",
          figure: acctTable(
            ["Species", "Formula", "Mr / g mol⁻¹", "Mole ratio"],
            [
              ["Silver nitrate", "AgNO₃", "170", "1 : 1 : 1"],
              ["Sodium chloride", "NaCl", "58.5", "1 per AgNO₃"],
              ["Silver chloride", "AgCl", "143.5", "1 per AgNO₃"],
            ],
            {
              title: "Halide test data",
              caption:
                "The precipitation is 1 : 1 — moles of AgCl equal moles of AgNO₃ added.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.005 },
              { label: "b", answer: 0.005 },
              { label: "c", answer: 0.7175, unit: "g" },
              { label: "d", answer: 0.005 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Precipitation stoichiometry",
                statement: "n = c × V; AgNO₃ + NaCl → AgCl is 1 : 1 : 1.",
              },
            ],
            steps: [
              {
                reasoning: "n(AgNO₃) = 0.200 × 0.0250.",
                working:
                  "n = 0.200 \\times \\frac{25.0}{1000} = 0.0050\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 0.0050 mol AgCl.",
                working: "n(AgCl) = 0.0050\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass AgCl = 0.0050 × 143.5 g.",
                working: "m = 0.0050 \\times 143.5 = 0.7175\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NaCl needed = same moles, 0.0050 mol.",
                working: "n(NaCl) = 0.0050\\ \\text{mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.0050 mol (b) 0.0050 mol (c) 0.7175 g (d) 0.0050 mol",
            commonErrors: [
              "Using 25.0 cm³ directly instead of converting to dm³.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u11-tests-notes",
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

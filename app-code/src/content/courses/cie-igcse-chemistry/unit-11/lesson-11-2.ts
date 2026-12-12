import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson1112: Lesson = {
  id: "ciecy-u11-lesson-11-2",
  code: "11-2",
  title: "Flame Tests and Qualitative Analysis",
  goal: "I CAN identify metal ions by flame colour and describe systematic qualitative analysis.",
  standards: ["0654 11.2"],
  vocabulary: [
    {
      term: "Flame test",
      definition: "Identifying metal ions by characteristic flame colours.",
    },
    {
      term: "Nichrome wire",
      definition: "Inert wire used to hold samples in flame tests.",
    },
    {
      term: "Qualitative analysis",
      definition: "Systematic scheme identifying ions in unknown mixture.",
    },
    {
      term: "Confirmatory test",
      definition: "Second test confirming ion identity after initial grouping.",
    },
    {
      term: "Group reagent",
      definition: "Reagent separating ions into groups (e.g. NaOH, HCl).",
    },
    {
      term: "Precipitate",
      definition: "Insoluble solid formed when ions react.",
    },
    {
      term: "Sodium ions",
      definition: "Na⁺ gives persistent golden-yellow flame.",
    },
    {
      term: "Potassium ions",
      definition: "K⁺ gives lilac flame (masked by Na⁺).",
    },
  ],
  concepts: [
    {
      id: "ciecy-u11-flame-tests",
      title: "Flame tests",
      skill: "Identify metal cations by flame colour.",
      lesson: {
        sections: [
          {
            heading: "Flame colours",
            figure: acctTable(
              ["Cation", "Flame colour"],
              [
                ["Li⁺", "Crimson"],
                ["Na⁺", "Yellow"],
                ["K⁺", "Lilac"],
                ["Ca²⁺", "Orange-red"],
                ["Cu²⁺", "Blue-green"],
                ["Ba²⁺", "Green"],
              ],
              { caption: "Flame test identifies the metal cation." },
            ),
            body: "| Ion | Flame colour |\n|---|---|\n| Li⁺ | red |\n| Na⁺ | golden yellow |\n| K⁺ | lilac |\n| Ca²⁺ | orange-red (brick) |\n| Cu²⁺ | blue-green |\n| Ba²⁺ | green |",
          },
          {
            heading: "Method",
            figure: acctTable(
              ["Step", "Action"],
              [
                ["1", "Clean nichrome wire with HCl"],
                ["2", "Dip in solid / moisten with solution"],
                ["3", "Hold in blue Bunsen flame"],
                ["4", "Observe flame colour"],
              ],
              { caption: "Each ion gives a characteristic flame colour." },
            ),
            body: "Clean nichrome wire in HCl → dip in sample → hold in blue Bunsen flame → observe colour. Sodium masks other colours — view through blue cobalt glass for K⁺.",
          },
          {
            heading: "Limitations",
            figure: compareTables(
              {
                title: "Limitations",
                columns: ["", ""],
                rows: [
                  ["Na⁺ contamination", "Yellow masks other colours"],
                  ["Mixtures", "Colours blend — hard to separate"],
                ],
              },
              {
                title: "Solutions",
                columns: ["", ""],
                rows: [
                  ["Cobalt blue glass", "Filters to confirm K⁺"],
                  ["Confirmatory tests", "Precipitation for certainty"],
                ],
              },
            ),
            body: "Only works for metal cations; mixtures can confuse colours; some colours similar (Ca vs Li).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "A compound gives a lilac flame. Which ion is present?",
          figure: acctTable(
            ["Flame colour", "Ion"],
            [
              ["Crimson", "Li⁺"],
              ["Yellow", "Na⁺"],
              ["Lilac", "K⁺"],
              ["Orange-red", "Ca²⁺"],
              ["Blue-green", "Cu²⁺"],
            ],
            { caption: "Match the colour to the ion table." },
          ),
          solution: "Potassium (K⁺) — lilac is characteristic of K⁺.",
        },
      },
      questions: [
        {
          id: "ciecy-u11-flame-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does sodium give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Green" },
              { id: "b", text: "Lilac" },
              { id: "c", text: "Golden yellow" },
              { id: "d", text: "Red" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Na⁺ flame",
                statement: "Golden yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{yellow}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Golden yellow",
            commonErrors: ["Confusing with K⁺ lilac."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is blue cobalt glass used in potassium flame tests?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cobalt glass",
                statement: "Filters yellow Na⁺ light.",
              },
            ],
            steps: [
              { reasoning: "Blocks sodium yellow.", marks: 1, markCode: "M" },
              { reasoning: "Reveals lilac K⁺.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Blue cobalt glass absorbs the intense yellow light from sodium impurities, allowing the lilac potassium colour to be seen clearly.",
            commonErrors: ["Saying 'makes flame blue' — it filters light."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how to perform a flame test.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test",
                statement: "Clean wire→sample→flame→observe.",
              },
            ],
            steps: [
              {
                reasoning: "Clean nichrome wire in HCl.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Dip in sample.", marks: 1, markCode: "M" },
              { reasoning: "Hold in Bunsen flame.", marks: 1, markCode: "M" },
              { reasoning: "Record colour.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Clean nichrome wire in hydrochloric acid → dip in sample → hold in blue Bunsen flame → observe and record flame colour.",
            commonErrors: ["Not cleaning wire first — contamination."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe flame tests and their limitations.",
          parts: [
            { label: "a", prompt: "List three flame colours.", marks: 3 },
            { label: "b", prompt: "Describe the method.", marks: 3 },
            { label: "c", prompt: "State two limitations.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test",
                statement: "Metal ions give characteristic colours.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Any three correct colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct ion-colour pairs.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Clean wire.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Dip+flame+observe.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Only metal cations.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Mixtures/Na masking.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) any 3 colours (b) clean→dip→flame (c) cations only/mixtures",
            commonErrors: ["In (a) wrong colour-ion pairs."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does barium (Ba²⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lilac" },
              { id: "b", text: "Golden yellow" },
              { id: "c", text: "Brick red" },
              { id: "d", text: "Green" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Ba²⁺ flame", statement: "Green." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Ba}^{2+} = \\text{green}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Green",
            commonErrors: ["Confusing with Cu²⁺ blue-green."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which ion–flame colour pair is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "K⁺ — golden yellow" },
              { id: "b", text: "Li⁺ — crimson" },
              { id: "c", text: "Na⁺ — lilac" },
              { id: "d", text: "Cu²⁺ — red" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame colours",
                statement:
                  "Li⁺ crimson, Na⁺ yellow, K⁺ lilac, Cu²⁺ blue-green.",
              },
            ],
            steps: [
              {
                reasoning: "Check each pair.",
                working: "\\text{Li}^+ = \\text{crimson}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Li⁺ — crimson",
            commonErrors: ["Swapping Na⁺ and K⁺ colours."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Why is the nichrome wire cleaned in hydrochloric acid before a flame test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To cool the wire down" },
              {
                id: "b",
                text: "To remove contaminants that could give false colours",
              },
              { id: "c", text: "To make it expand in the flame" },
              { id: "d", text: "To add chloride ions to the sample" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test method",
                statement: "Clean wire prevents contamination.",
              },
            ],
            steps: [
              {
                reasoning: "Leftover ions would mask the sample's colour.",
                working: "\\text{clean} \\to \\text{no contamination}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To remove contaminants that could give false colours",
            commonErrors: [
              "Thinking HCl is a reactant — it only cleans the wire.",
            ],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A sample contains both Na⁺ and K⁺. The lilac potassium colour cannot be seen clearly. What should be done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Add more sample" },
              { id: "b", text: "Use a hotter flame" },
              { id: "c", text: "View through blue cobalt glass" },
              { id: "d", text: "Use a copper wire instead" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cobalt glass",
                statement: "Filters yellow Na⁺ light to reveal lilac K⁺.",
              },
            ],
            steps: [
              {
                reasoning: "Cobalt glass absorbs sodium yellow.",
                working: "\\text{Co glass} \\to \\text{lilac visible}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** View through blue cobalt glass",
            commonErrors: [
              "A hotter flame does not remove the masking effect.",
            ],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many metal cations are listed in the flame colour table (Li⁺, Na⁺, K⁺, Ca²⁺, Cu²⁺, Ba²⁺)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame test table",
                statement: "Six cations have characteristic flame colours.",
              },
            ],
            steps: [
              {
                reasoning: "Count the ions in the table.",
                working: "\\text{Li, Na, K, Ca, Cu, Ba}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total count.",
                working: "= 6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 cations",
            commonErrors: ["Missing Ba²⁺ at the end of the table."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe how to test for potassium ions by flame test, including the role of cobalt glass.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "K⁺ flame test",
                statement: "Lilac flame; cobalt glass removes Na⁺ yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Clean nichrome wire in HCl, dip in sample.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hold in blue Bunsen flame and observe.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Lilac colour = K⁺; view through cobalt glass if Na⁺ present.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Clean wire→dip in sample→hold in flame; lilac flame indicates K⁺, viewed through blue cobalt glass to filter out sodium yellow.",
            commonErrors: ["Omitting cobalt glass when Na⁺ may be present."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many ions in the flame colour table give a green or blue-green flame (Cu²⁺ and Ba²⁺)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame colours",
                statement: "Cu²⁺ blue-green and Ba²⁺ green.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the green-family colours.",
                working:
                  "\\text{Cu}^{2+} \\text{ blue-green}; \\text{Ba}^{2+} \\text{ green}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Count.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 ions (Cu²⁺ and Ba²⁺)",
            commonErrors: ["Including Ca²⁺ which is brick red/orange."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Answer the following about flame tests.",
          parts: [
            {
              label: "a",
              prompt: "List three correct ion–flame colour pairs.",
              marks: 3,
            },
            { label: "b", prompt: "Describe the flame test method.", marks: 3 },
            {
              label: "c",
              prompt: "State one limitation of flame tests.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame tests",
                statement: "Characteristic colours identify metal cations.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any three correct pairs, e.g. Na⁺ yellow, K⁺ lilac, Ca²⁺ brick red.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Each pair correctly matched.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "All three correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Clean nichrome wire in HCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Dip in sample, hold in blue flame, observe colour.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete method.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Only works for metal cations / mixtures confuse colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Valid limitation stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) any 3 pairs (b) clean→dip→flame→observe (c) cations only/mixtures",
            commonErrors: ["In (a) mismatched colours and ions."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does copper(II) (Cu²⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue-green" },
              { id: "b", text: "Golden yellow" },
              { id: "c", text: "Crimson" },
              { id: "d", text: "Lilac" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu²⁺ flame",
                statement: "Blue-green.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Cu}^{2+} = \\text{blue-green}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Blue-green",
            commonErrors: ["Confusing with Ba²⁺ green."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many steps are in the standard flame test method — clean wire, dip in sample, hold in flame, observe colour?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test method",
                statement: "Four stages: clean, dip, flame, observe.",
              },
            ],
            steps: [
              {
                reasoning: "Count the stages.",
                working: "4 \\text{ steps}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 steps",
            commonErrors: ["Forgetting to count observing the colour."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Answer the following about limitations of flame tests.",
          parts: [
            {
              label: "a",
              prompt: "Why does sodium cause a problem in flame tests?",
              marks: 2,
            },
            {
              label: "b",
              prompt: "How is this problem overcome for potassium?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State another limitation of flame tests.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flame test limits",
                statement: "Na⁺ yellow masks other colours; mixtures confuse.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Intense golden-yellow Na⁺ emission masks other colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Makes detection of e.g. K⁺ difficult.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "View through blue cobalt glass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Glass absorbs yellow, reveals lilac.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Only works for metal cations, or mixtures give confusing colours, or similar colours (Li/Ca).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Valid limitation stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Na⁺ yellow masks (b) cobalt glass (c) cations only/mixtures",
            commonErrors: [
              "In (b) saying use a bigger flame — cobalt glass is required.",
            ],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many ions in the flame colour table give a red or orange shade — Li⁺ (red) and Ca²⁺ (brick red/orange)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame colours",
                statement:
                  "Li⁺ red and Ca²⁺ brick red are the red/orange family.",
              },
            ],
            steps: [
              {
                reasoning: "Identify red-family colours.",
                working:
                  "\\text{Li}^+ \\text{ red}; \\text{Ca}^{2+} \\text{ brick red}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Count.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 ions (Li⁺ and Ca²⁺)",
            commonErrors: ["Including K⁺ lilac which is purple, not red."],
          },
        },
      ],
    },
    {
      id: "ciecy-u11-qualitative",
      title: "Qualitative analysis scheme",
      skill: "Describe systematic identification of cations and anions.",
      lesson: {
        sections: [
          {
            heading: "Cation analysis",
            figure: acctTable(
              ["Test", "Cation detected"],
              [
                [
                  "NaOH(aq) dropwise",
                  "Al³⁺, Zn²⁺, Pb²⁺ — white ppt, may dissolve in excess",
                ],
                [
                  "NaOH(aq) excess",
                  "Al³⁺, Zn²⁺ dissolve; Ca²⁺, Mg²⁺ ppt remains",
                ],
                ["NH₃(aq)", "Distinguishes some cations"],
              ],
              {
                caption:
                  "Precipitate solubility in excess distinguishes cations.",
              },
            ),
            body: "Add NaOH(aq):\n- Group I: Al³⁺, Zn²⁺, Pb²⁺ → white ppt, dissolves in excess (Al, Zn)\n- Group II: Cu²⁺ → blue ppt; Fe²⁺ → green; Fe³⁺ → orange\n- Group III: Ca²⁺, Mg²⁺ → white ppt insoluble",
          },
          {
            heading: "Anion analysis",
            figure: acctTable(
              ["Anion", "Confirmatory test"],
              [
                ["Cl⁻", "AgNO₃ → white AgCl, soluble in NH₃"],
                ["Br⁻", "AgNO₃ → cream AgBr"],
                ["I⁻", "AgNO₃ → yellow AgI"],
                ["SO₄²⁻", "BaCl₂ → white BaSO₄ insoluble in HCl"],
                ["CO₃²⁻", "Acid → CO₂ gas turns limewater milky"],
              ],
              { caption: "Use specific reagents to confirm each anion." },
            ),
            body: "- Cl⁻: HNO₃ + AgNO₃ → white ppt AgCl\n- SO₄²⁻: BaCl₂ → white ppt BaSO₄ (insoluble in HCl)\n- CO₃²⁻: acid → effervescence CO₂ (limewater cloudy)",
          },
          {
            heading: "Confirmatory tests",
            figure: acctTable(
              ["Ion", "Confirm with"],
              [
                ["Fe²⁺", "KMnO₄ decolourised / green→brown ppt"],
                ["Fe³⁺", "KSCN → blood-red"],
                ["NH₄⁺", "NaOH + heat → NH₃ turns red litmus blue"],
              ],
              { caption: "Second test needed when a result is ambiguous." },
            ),
            body: "Initial group → specific reagent confirms. E.g. white ppt + NaOH could be Al/Zn/Pb — add more NaOH: Al/Zn dissolve, Pb doesn't.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A white precipitate forms with NaOH but dissolves in excess NaOH. Which ions possible?",
          figure: acctTable(
            ["Ion", "NaOH(aq) result"],
            [
              ["Ca²⁺, Mg²⁺", "White ppt, insoluble in excess"],
              ["Al³⁺", "White ppt Al(OH)₃, dissolves in excess → aluminate"],
              ["Zn²⁺", "White ppt Zn(OH)₂, dissolves in excess"],
              ["Pb²⁺", "White ppt, may dissolve"],
            ],
            {
              caption:
                "Solubility in excess distinguishes amphoteric hydroxides.",
            },
          ),
          solution:
            "Al³⁺ or Zn²⁺ — both form white hydroxide precipitates soluble in excess NaOH (amphoteric).",
        },
      },
      questions: [
        {
          id: "ciecy-u11-qualitative-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What reagent tests for chloride ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "BaCl₂" },
              { id: "b", text: "NaOH" },
              { id: "c", text: "AgNO₃" },
              { id: "d", text: "Limewater" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cl⁻ test",
                statement: "AgNO₃ → white AgCl.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{AgNO}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** AgNO₃",
            commonErrors: ["BaCl₂ tests SO₄²⁻."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What colour precipitate does Cu²⁺ give with NaOH?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cu²⁺ test",
                statement: "Blue precipitate.",
              },
            ],
            steps: [
              { reasoning: "Blue ppt.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Blue precipitate of Cu(OH)₂.",
            commonErrors: ["Saying 'white' — that's Al/Zn/Pb."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A solution gives white precipitate with NaOH that dissolves in excess. Identify possible ions and how to distinguish.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Qualitative",
                statement: "Al/Zn amphoteric; Pb not.",
              },
            ],
            steps: [
              { reasoning: "Al³⁺ or Zn²⁺ possible.", marks: 1, markCode: "M" },
              {
                reasoning: "Pb²⁺ also white but insoluble in excess.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distinguish by other tests/flame.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Al³⁺ or Zn²⁺ (both dissolve in excess NaOH); Pb²⁺ gives white ppt insoluble in excess — distinguish further with confirmatory tests or flame test.",
            commonErrors: ["Forgetting Pb²⁺ also gives white ppt."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to identify an unknown cation using NaOH.",
          parts: [
            { label: "a", prompt: "Describe initial test.", marks: 3 },
            { label: "b", prompt: "Describe colour observations.", marks: 3 },
            { label: "c", prompt: "Describe confirmatory step.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cation analysis",
                statement: "NaOH → precipitate colour/group.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add NaOH(aq) dropwise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Observe precipitate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add excess NaOH.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Blue=Cu²⁺, green=Fe²⁺, orange=Fe³⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "White=Al/Zn/Pb.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct colours.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "White ppt + excess NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Dissolves=Al/Zn; insoluble=Pb.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Further tests confirm.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) NaOH dropwise→excess (b) colour ID (c) excess NaOH dissolves Al/Zn",
            commonErrors: ["In (b) missing Fe colours."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which anion is tested by adding BaCl₂ solution?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chloride" },
              { id: "b", text: "Hydroxide" },
              { id: "c", text: "Sulfate" },
              { id: "d", text: "Carbonate" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white BaSO₄ precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{BaCl}_2 \\to \\text{BaSO}_4",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sulfate",
            commonErrors: ["AgNO₃ tests halides, not sulfate."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A white precipitate forms with NaOH that dissolves in excess NaOH. Which ions are possible?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fe³⁺" },
              { id: "b", text: "Ca²⁺" },
              { id: "c", text: "Cu²⁺" },
              { id: "d", text: "Al³⁺ or Zn²⁺" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Amphoteric hydroxides",
                statement: "Al(OH)₃ and Zn(OH)₂ dissolve in excess NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "White ppt + soluble in excess = Al³⁺ or Zn²⁺.",
                working: "\\text{Al}^{3+} \\text{ or } \\text{Zn}^{2+}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Al³⁺ or Zn²⁺",
            commonErrors: [
              "Pb²⁺ also gives white ppt but does NOT dissolve in excess.",
            ],
          },
        },
        {
          id: "ciecy-u11-qualitative-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the positive observation when testing for carbonate ions with dilute acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lilac flame" },
              { id: "b", text: "White precipitate" },
              { id: "c", text: "Effervescence (bubbles of gas)" },
              { id: "d", text: "Blue colour" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₃²⁻ test",
                statement: "Acid releases CO₂ gas.",
              },
            ],
            steps: [
              {
                reasoning: "CO₂ effervesces.",
                working: "\\text{CO}_3^{2-} + \\text{acid} \\to \\text{CO}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Effervescence (bubbles of gas)",
            commonErrors: ["Confusing with precipitation tests."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "How many of the ions Al³⁺, Zn²⁺, Pb²⁺ and Cu²⁺ give a precipitate with NaOH that dissolves in excess NaOH?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Qualitative analysis",
                statement:
                  "Al³⁺ and Zn²⁺ hydroxides are amphoteric; Pb²⁺ and Cu²⁺ are not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Al(OH)₃ and Zn(OH)₂ dissolve in excess; Pb(OH)₂ and Cu(OH)₂ do not.",
                working: "\\text{Al}^{3+}, \\text{Zn}^{2+}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Count.", working: "= 2", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 ions (Al³⁺ and Zn²⁺)",
            commonErrors: [
              "Including Pb²⁺ — its white precipitate is insoluble in excess.",
            ],
          },
        },
        {
          id: "ciecy-u11-qualitative-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Into how many groups do cations fall when NaOH(aq) is added in the qualitative analysis scheme?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cation groups",
                statement:
                  "Three groups: I (Al, Zn, Pb), II (Cu, Fe), III (Ca, Mg).",
              },
            ],
            steps: [
              {
                reasoning: "Recall the groups.",
                working: "\\text{Group I, II, III}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Number of groups.",
                working: "= 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 groups",
            commonErrors: [
              "Counting only the coloured precipitates as one group each.",
            ],
          },
        },
        {
          id: "ciecy-u11-qualitative-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for sulfate ions in qualitative analysis.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white BaSO₄, insoluble in dilute HCl.",
              },
            ],
            steps: [
              {
                reasoning: "Add barium chloride solution.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "White precipitate forms.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Confirm insoluble in dilute hydrochloric acid.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add BaCl₂(aq) — white precipitate of BaSO₄ forms, insoluble in dilute HCl.",
            commonErrors: ["Not checking solubility in acid."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "What is the charge on the carbonate ion, CO₃²⁻?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -2, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Carbonate ion",
                statement: "CO₃²⁻ has charge 2−.",
              },
            ],
            steps: [
              {
                reasoning: "Read the superscript.",
                working: "\\text{CO}_3^{2-}",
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
            commonErrors: ["Confusing with CO₂ which is neutral."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q12",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe a qualitative analysis scheme for an unknown solution.",
          parts: [
            {
              label: "a",
              prompt: "Describe the cation test with NaOH.",
              marks: 3,
            },
            { label: "b", prompt: "Describe tests for two anions.", marks: 3 },
            {
              label: "c",
              prompt: "Explain the role of confirmatory tests.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Qualitative analysis",
                statement: "Group reagent then confirmatory reagent.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Add NaOH dropwise, observe precipitate colour/group.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add excess NaOH to check solubility.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Colours identify Cu²⁺/Fe²⁺/Fe³⁺ or white group.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cl⁻: acidify HNO₃ + AgNO₃ → white ppt.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "SO₄²⁻: BaCl₂ → white ppt insoluble in HCl (or CO₃²⁻ acid → effervescence).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both tests correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Initial test only groups ions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Confirmatory reagent distinguishes within group.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) NaOH→ppt colour/excess (b) AgNO₃/BaCl₂ tests (c) confirmatory distinguishes group",
            commonErrors: ["In (c) skipping confirmatory step."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens when NaOH is added to Pb²⁺ solution, and what happens in excess NaOH?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "White precipitate that dissolves in excess" },
              { id: "b", text: "Effervescence" },
              { id: "c", text: "Blue precipitate" },
              { id: "d", text: "White precipitate insoluble in excess" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pb²⁺ test",
                statement:
                  "White Pb(OH)₂ precipitate, insoluble in excess NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "Pb(OH)₂ is not amphoteric.",
                working: "\\text{Pb}^{2+} \\to \\text{white ppt, insoluble}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** White precipitate insoluble in excess",
            commonErrors: [
              "Confusing with Al³⁺/Zn²⁺ whose precipitates dissolve.",
            ],
          },
        },
        {
          id: "ciecy-u11-qualitative-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many anions are listed with specific tests in the qualitative analysis scheme (Cl⁻, SO₄²⁻, CO₃²⁻)?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Anion tests",
                statement: "Three anions have listed tests.",
              },
            ],
            steps: [
              {
                reasoning: "Count Cl⁻, SO₄²⁻, CO₃²⁻.",
                working: "= 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 anions",
            commonErrors: ["Including cations which use NaOH/flame tests."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q15",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe confirmatory tests for three anions.",
          parts: [
            { label: "a", prompt: "Test for chloride ions.", marks: 2 },
            { label: "b", prompt: "Test for sulfate ions.", marks: 2 },
            { label: "c", prompt: "Test for carbonate ions.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Anion tests",
                statement: "AgNO₃, BaCl₂, dilute acid respectively.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Acidify HNO₃, add AgNO₃ → white ppt AgCl.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Add BaCl₂ → white ppt BaSO₄ insoluble in HCl.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning:
                  "Add dilute acid → effervescence; limewater turns milky.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) HNO₃+AgNO₃→white ppt (b) BaCl₂→white ppt (c) acid→CO₂ effervescence",
            commonErrors: ["In (a) forgetting acidification."],
          },
        },
        {
          id: "ciecy-u11-qualitative-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A white precipitate forms when BaCl₂ is added and it does not dissolve in dilute HCl. What does this confirm?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The solution is alkaline" },
              { id: "b", text: "Carbonate ions are present" },
              { id: "c", text: "Sulfate ions are present" },
              { id: "d", text: "Chloride ions are present" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "SO₄²⁻ confirmatory",
                statement:
                  "BaSO₄ is insoluble in dilute acid — confirms sulfate.",
              },
            ],
            steps: [
              {
                reasoning: "White ppt + insoluble in HCl = BaSO₄.",
                working: "\\text{BaSO}_4 \\text{ insoluble in HCl}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sulfate ions are present",
            commonErrors: ["Carbonate would effervesce with acid instead."],
          },
        },
        {
          id: "ciecy-u11-flame-tests-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "A solid gives a lilac flame in the Bunsen burner. (a) Which ion is present? (b) Another student says the flame could also be caused by sodium contamination. How could you confirm potassium is really present?",
          figure: acctTable(
            ["Ion", "Flame colour"],
            [
              ["Li⁺", "Crimson"],
              ["Na⁺", "Yellow"],
              ["K⁺", "Lilac"],
              ["Ca²⁺", "Orange-red"],
              ["Cu²⁺", "Blue-green"],
            ],
            { caption: "Lilac = potassium, but Na⁺ yellow can mask it." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Flame test",
                statement:
                  "Metal ions give characteristic flame colours; Na⁺ contamination can mask other colours.",
              },
            ],
            steps: [
              {
                reasoning: "Lilac flame indicates K⁺.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Sodium's yellow flame is intense and can hide lilac — use cobalt blue glass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cobalt blue glass absorbs yellow → lilac still visible if K⁺ present; or use a confirmatory precipitation test.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "K⁺ present; confirm with cobalt blue glass (filters Na yellow) or a precipitation test.",
            commonErrors: [
              "Ignoring Na contamination — always check for masking.",
              "Confusing lilac (K⁺) with other colours.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u11-tests-notes",
      title: "Flame tests and qualitative analysis — revision notes",
      summary: "Flame colours, NaOH cation analysis, anion confirmatory tests.",
      sections: [
        {
          heading: "Key facts",
          body: "Flames: Li red, Na yellow, K lilac, Ca brick-red, Cu blue-green. NaOH: Cu²⁺blue, Fe²⁺green, Fe³⁺orange, Al/Zn/Pb white. Cl⁻+AgNO₃→white AgCl; SO₄²⁻+BaCl₂→white BaSO₄.",
        },
        {
          heading: "Exam technique",
          body: "- Cobalt glass for K⁺ (Na masks).\n- White ppt + excess NaOH: dissolves=Al/Zn, stays=Pb.\n- Always add confirmatory reagent.",
        },
      ],
    },
  ],
};

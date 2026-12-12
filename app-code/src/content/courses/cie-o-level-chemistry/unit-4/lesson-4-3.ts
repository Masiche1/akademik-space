import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  simpleCellFigure,
} from "../figures.ts";

const REACTIVITY_SERIES_TABLE = acctTable(
  ["Reactivity series (most → least reactive)"],
  [
    ["K"],
    ["Na"],
    ["Ca"],
    ["Mg"],
    ["Al"],
    ["Zn"],
    ["Fe"],
    ["Pb"],
    ["(H)"],
    ["Cu"],
    ["Ag"],
    ["Au"],
  ],
  {
    caption:
      "A metal displaces another from solution only if it is higher in the series; metals above (H) react with dilute acids.",
  },
);

export const lesson143: Lesson = {
  id: "olchem-u4-lesson-4-3",
  code: "4-3",
  title: "Oxidation Numbers and the Electrochemical Series",
  goal: "I CAN assign oxidation numbers and use the reactivity series to predict displacement reactions.",
  standards: ["5070 4.3"],
  vocabulary: [
    {
      term: "Oxidation number",
      definition:
        "Apparent charge on an atom if electrons were transferred completely.",
    },
    {
      term: "Electrochemical series",
      definition:
        "List of half-reactions in order of ease of reduction (same as reactivity).",
    },
    {
      term: "Standard electrode potential",
      definition: "Voltage for a half-cell vs standard hydrogen electrode.",
    },
    {
      term: "Displacement",
      definition:
        "More reactive metal displaces less reactive from its salt solution.",
    },
    {
      term: "Cell potential",
      definition: "EMF of a cell = cathode potential − anode potential.",
    },
    {
      term: "Cathode",
      definition:
        "Electrode where reduction occurs (positive in electrolysis of solution).",
    },
    {
      term: "Anode",
      definition:
        "Electrode where oxidation occurs (negative in electrolysis of solution).",
    },
    {
      term: "Selective discharge",
      definition:
        "When multiple ions compete, the easier one is discharged first.",
    },
  ],
  concepts: [
    {
      id: "olchem-u4-oxidation-numbers",
      title: "Oxidation numbers",
      skill: "Assign oxidation numbers to elements in compounds and ions.",
      lesson: {
        sections: [
          {
            heading: "Rules",
            body: "1. Element: oxidation number = 0 (Na, O₂, Cl₂).\n2. Simple ion: oxidation number = charge (Na⁺=+1, Cl⁻=−1).\n3. Oxygen: −2 (except peroxides −1, OF₂ +2).\n4. Hydrogen: +1 (except metal hydrides −1).\n5. Group 1: +1; Group 2: +2; halogens: −1 (except with O).\n6. Sum of oxidation numbers = charge of species (0 for neutral).",
            figure: acctTable(
              ["Rule", "Oxidation number"],
              [
                ["Element in standard state", "0"],
                ["Simple ion", "= its charge"],
                ["Oxygen (except peroxides)", "−2"],
                ["Hydrogen (except metal hydrides)", "+1"],
                ["Group 1 / Group 2 metals", "+1 / +2"],
                ["Halogens (except with O)", "−1"],
              ],
              {
                caption:
                  "The oxidation numbers in a species must sum to its overall charge.",
              },
            ),
          },
          {
            heading: "Examples",
            body: "- H₂SO₄: H=+1×2, O=−2×4, S=? → +2−8+S=0 → S=+6\n- KMnO₄: K=+1, O=−2×4, Mn=? → +1−8+Mn=0 → Mn=+7\n- Cr₂O₇²⁻: 2Cr + 7(−2) = −2 → 2Cr = +12 → Cr=+6",
            figure: acctTable(
              ["Species", "Unknown", "Working", "Oxidation number"],
              [
                ["H₂SO₄", "S", "+2 − 8 + S = 0", "+6"],
                ["KMnO₄", "Mn", "+1 − 8 + Mn = 0", "+7"],
                ["Cr₂O₇²⁻", "Cr", "2Cr − 14 = −2", "+6"],
              ],
              {
                caption:
                  "Work backwards from the known oxidation numbers — the sum must equal the charge.",
              },
            ),
          },
          {
            heading: "Detecting redox",
            body: "If oxidation number increases → oxidised; decreases → reduced. Change in oxidation number indicates redox.",
            figure: compareTables(
              {
                title: "Oxidation number increases",
                columns: ["Species", "Change"],
                rows: [
                  ["Fe²⁺ → Fe³⁺", "+2 → +3"],
                  ["Cu → Cu²⁺", "0 → +2"],
                ],
              },
              {
                title: "Oxidation number decreases",
                columns: ["Species", "Change"],
                rows: [
                  ["Ag⁺ → Ag", "+1 → 0"],
                  ["Cl₂ → 2Cl⁻", "0 → −1"],
                ],
              },
              {
                caption:
                  "Any change in oxidation number signals a redox reaction.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Find the oxidation number of Mn in KMnO₄.",
          solution: "K=+1, O₄=−8. Sum must be 0: +1 + Mn − 8 = 0 → Mn = +7.",
          figure: acctTable(
            ["Species", "Oxidation number", "Contribution"],
            [
              ["K", "+1", "+1"],
              ["Mn", "x", "x"],
              ["O × 4", "−2", "−8"],
              ["Sum (neutral)", "0", "0"],
            ],
            { caption: "+1 + x − 8 = 0 → x = +7." },
          ),
        },
      },
      questions: [
        {
          id: "olchem-u4-oxidation-numbers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the oxidation number of oxygen in H₂O?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "−2" },
              { id: "c", text: "−1" },
              { id: "d", text: "+2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxygen ox. no.",
                statement: "−2 in compounds (except peroxides).",
              },
            ],
            steps: [
              { reasoning: "Recall.", working: "-2", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(b)** −2",
            commonErrors: ["−1 is peroxide only."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the oxidation number of sulfur in H₂SO₄?",
          figure: acctTable(
            ["Species", "Oxidation number", "Contribution"],
            [
              ["H × 2", "+1", "+2"],
              ["S", "x", "x"],
              ["O × 4", "−2", "−8"],
              ["Sum (neutral)", "0", "0"],
            ],
            { caption: "+2 + x − 8 = 0 → x = +6." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "Sum = 0 for neutral compound.",
              },
            ],
            steps: [
              {
                reasoning: "H₂SO₄: 2(+1) + S + 4(−2) = 0.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "S = +6.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "+6",
            commonErrors: ["Getting +4 — check arithmetic: +2−8+S=0 → S=+6."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Assign oxidation numbers to all elements in KMnO₄.",
          figure: acctTable(
            ["Element", "Oxidation number", "Contribution"],
            [
              ["K", "+1", "+1"],
              ["Mn", "x", "x"],
              ["O × 4", "−2", "−8"],
              ["Sum (neutral)", "0", "0"],
            ],
            { caption: "Solve +1 + x − 8 = 0 for x." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation numbers",
                statement: "K=+1, O=−2, Mn=?",
              },
            ],
            steps: [
              { reasoning: "K = +1.", marks: 1, markCode: "M" },
              { reasoning: "O = −2 × 4 = −8.", marks: 1, markCode: "M" },
              {
                reasoning: "+1 + Mn − 8 = 0 → Mn = +7.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State all.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "K=+1, Mn=+7, O=−2",
            commonErrors: ["Forgetting K contributes +1."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how oxidation numbers identify redox reactions.",
          parts: [
            {
              label: "a",
              prompt: "State what oxidation number change means.",
              marks: 3,
            },
            { label: "b", prompt: "Apply to Fe²⁺ → Fe³⁺.", marks: 3 },
            {
              label: "c",
              prompt: "Apply to Cu + 2Ag⁺ → Cu²⁺ + 2Ag.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Increase = oxidation; decrease = reduction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Increase in ox. no. = loss of electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Decrease = gain of electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Change indicates redox.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fe: +2 → +3 (increase).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Oxidised (loses e⁻).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Cu: 0 → +2 (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Ag: +1 → 0 (reduced).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Redox confirmed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ↑=oxidation ↓=reduction (b) Fe²⁺→Fe³⁺ oxidised (c) Cu oxidised, Ag⁺ reduced",
            commonErrors: ["In (c) missing charge on Ag⁺."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the oxidation number of sodium in Na metal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "+2" },
              { id: "b", text: "0" },
              { id: "c", text: "+1" },
              { id: "d", text: "−1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Oxidation number",
                statement: "Element in standard state = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Na is an element.",
                working: "\\text{Na} = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 0",
            commonErrors: ["Choosing +1 — that is Na⁺ in compounds."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the oxidation number of chlorine in NaCl?",
          response: { type: "numeric", parts: [{ label: "a", answer: -1 }] },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Oxidation number",
                statement: "Halogens = −1 in ionic compounds.",
              },
            ],
            steps: [
              {
                reasoning: "Cl⁻ has charge −1.",
                working: "\\text{Cl}^- = -1",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "−1",
            commonErrors: ["Answering +1 — chlorine is more electronegative."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the oxidation number of hydrogen in H₂O?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−2" },
              { id: "b", text: "+1" },
              { id: "c", text: "0" },
              { id: "d", text: "−1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Oxidation number",
                statement: "Hydrogen = +1 in compounds with non-metals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall rule.",
                working: "\\text{H} = +1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** +1",
            commonErrors: ["−1 applies only in metal hydrides like NaH."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the oxidation number of nitrogen in NH₃.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "Sum = 0 for neutral molecule.",
              },
            ],
            steps: [
              {
                reasoning: "N + 3(+1) = 0.",
                working: "N + 3 = 0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "N = −3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "−3",
            commonErrors: [
              "Answering +3 — nitrogen is more electronegative than H.",
            ],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the oxidation number of manganese in MnO₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "Mn + 2(−2) = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Mn = +4.",
                working: "\\text{Mn} - 4 = 0 \\Rightarrow \\text{Mn} = +4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "+4",
            commonErrors: ["Answering +7 — that is Mn in KMnO₄."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the oxidation number of chromium in Cr₂O₇²⁻?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "+3" },
              { id: "b", text: "−2" },
              { id: "c", text: "+6" },
              { id: "d", text: "+7" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "2Cr + 7(−2) = −2.",
              },
            ],
            steps: [
              {
                reasoning: "2Cr = +12 → Cr = +6.",
                working: "2\\text{Cr} = +12",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** +6",
            commonErrors: ["Forgetting the 2− charge on the ion."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For Cl₂ + 2KBr → 2KCl + Br₂, state which element is oxidised and which is reduced using oxidation numbers.",
          figure: acctTable(
            ["Element", "Before", "After", "Change"],
            [
              ["Cl (in Cl₂ → KCl)", "0", "−1", "decreased → reduced"],
              ["Br (in KBr → Br₂)", "−1", "0", "increased → oxidised"],
            ],
            {
              caption:
                "K stays +1 and does not change — only Cl and Br change oxidation number.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Cl: 0→−1 (reduced); Br: −1→0 (oxidised).",
              },
            ],
            steps: [
              {
                reasoning: "Cl₂: Cl goes 0 → −1 in KCl (decrease).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Decreased → reduced.", marks: 1, markCode: "A" },
              {
                reasoning: "Br⁻: Br goes −1 → 0 in Br₂ (increase).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Increased → oxidised.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Chlorine is reduced (0 → −1); bromine is oxidised (−1 → 0).",
            commonErrors: ["Reversing — increase in ox. no. = oxidation."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the oxidation number of sulfur in SO₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "S + 2(−2) = 0.",
              },
            ],
            steps: [
              {
                reasoning: "S = +4.",
                working: "\\text{S} - 4 = 0 \\Rightarrow \\text{S} = +4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "+4",
            commonErrors: ["Answering +6 — that is SO₄²⁻, not SO₂."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Use oxidation numbers to analyse Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.",
          parts: [
            {
              label: "a",
              prompt:
                "State the oxidation numbers of Cu and Ag before and after.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Identify which is oxidised and which is reduced.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Conclude whether this is a redox reaction.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Cu: 0→+2; Ag: +1→0.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Cu: 0 → +2.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Ag: +1 → 0.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "State both.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Cu increased → oxidised.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ag decreased → reduced.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Oxidation numbers changed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both oxidation and reduction occur.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Redox confirmed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Cu 0→+2, Ag +1→0 (b) Cu oxidised, Ag reduced (c) redox",
            commonErrors: ["In (a) giving Ag as 0 before — it is Ag⁺."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "The sum of oxidation numbers in SO₄²⁻ must equal:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−2" },
              { id: "b", text: "−1" },
              { id: "c", text: "+2" },
              { id: "d", text: "0" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "rule",
                name: "Oxidation numbers",
                statement: "Sum = charge of the ion.",
              },
            ],
            steps: [
              {
                reasoning: "Ion charge is 2−.",
                working: "\\sum = -2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** −2",
            commonErrors: ["Using 0 — that is for neutral compounds only."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the oxidation number of nitrogen in NO₃⁻?",
          figure: acctTable(
            ["Species", "Oxidation number", "Contribution"],
            [
              ["N", "x", "x"],
              ["O × 3", "−2", "−6"],
              ["Sum (charge)", "−1", "−1"],
            ],
            { caption: "x − 6 = −1 → x = +5." },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "N + 3(−2) = −1.",
              },
            ],
            steps: [
              {
                reasoning: "N = +5.",
                working: "N - 6 = -1 \\Rightarrow N = +5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "+5",
            commonErrors: ["Using 0 for the sum — the ion has charge −1."],
          },
        },
        {
          id: "olchem-u4-oxidation-numbers-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which change in oxidation number indicates oxidation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "−1 → 0" },
              { id: "b", text: "+2 → 0" },
              { id: "c", text: "+7 → +2" },
              { id: "d", text: "0 → −2" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Increase in ox. no. = oxidation.",
              },
            ],
            steps: [
              {
                reasoning: "−1 → 0 is an increase.",
                working: "-1 \\rightarrow 0 = \\text{increase}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** −1 → 0",
            commonErrors: ["Choosing (b) — a decrease is reduction."],
          },
        },
      ],
    },
    {
      id: "olchem-u4-reactivity-series",
      title: "Reactivity series and displacement",
      skill:
        "Use the reactivity series to predict displacement reactions and electrode products.",
      lesson: {
        sections: [
          {
            heading: "The series",
            body: "K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au\n\nMore reactive metals: lose electrons easily, stronger reducing agents, displace less reactive metals from solutions.",
            figure: REACTIVITY_SERIES_TABLE,
          },
          {
            heading: "Displacement rules",
            body: "A metal displaces another from solution only if it is **more reactive** (higher in series).\n- Zn + CuSO₄ → ZnSO₄ + Cu ✓ (Zn above Cu)\n- Cu + ZnSO₄ → no reaction ✗ (Cu below Zn)\n- Metals above H react with acids → H₂; below H do not.",
            figure: compareTables(
              {
                title: "Reaction occurs",
                columns: ["Mixture", "Outcome"],
                rows: [
                  ["Zn + CuSO₄", "Zn + CuSO₄ → ZnSO₄ + Cu"],
                  ["Mg + CuSO₄", "Mg + CuSO₄ → MgSO₄ + Cu"],
                ],
              },
              {
                title: "No reaction",
                columns: ["Mixture", "Outcome"],
                rows: [
                  ["Cu + ZnSO₄", "no reaction — Cu below Zn"],
                  ["Ag + CuSO₄", "no reaction — Ag below Cu"],
                ],
              },
              {
                caption:
                  "Displacement happens only when the added metal is higher in the series than the metal in solution.",
              },
            ),
          },
          {
            heading: "Uses",
            body: "Predicting whether reactions occur, extracting metals (electrolysis vs reduction), sacrificial protection (zinc on iron).",
            figure: processFigure(
              [
                {
                  title: "Predict displacement",
                  subtitle: "compare positions in series",
                  icon: "git-branch",
                },
                {
                  title: "Choose extraction method",
                  subtitle:
                    "high metals → electrolysis; lower → carbon reduction",
                  icon: "zap",
                },
                {
                  title: "Sacrificial protection",
                  subtitle: "more reactive metal corrodes first",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "The reactivity series guides predictions about displacement, extraction and corrosion.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Will iron react with copper(II) sulfate solution?",
          solution:
            "Fe is above Cu in the series → yes: Fe + CuSO₄ → FeSO₄ + Cu.",
          figure: acctTable(
            ["Metal", "Series position", "Result"],
            [
              ["Fe", "above Cu", "displaces Cu"],
              ["Cu (in CuSO₄)", "below Fe", "replaced"],
            ],
            {
              caption: "Fe + CuSO₄ → FeSO₄ + Cu.",
            },
          ),
        },
      },
      questions: [
        {
          id: "olchem-u4-reactivity-series-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is most reactive: K, Na, Cu or Ag?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ag" },
              { id: "b", text: "Na" },
              { id: "c", text: "Cu" },
              { id: "d", text: "K" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "K most reactive of the options.",
              },
            ],
            steps: [
              {
                reasoning: "Recall series.",
                working: "K > Na > ... > Ag",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** K",
            commonErrors: ["Heavy = more reactive misconception — K is top."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Will copper react with zinc sulfate solution? Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Only more reactive metal displaces.",
              },
            ],
            steps: [
              { reasoning: "Cu below Zn in series.", marks: 1, markCode: "M" },
              {
                reasoning: "Cu less reactive → cannot displace Zn.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "No — copper is below zinc in the reactivity series, so it cannot displace zinc from its solution.",
            commonErrors: [
              "Saying 'copper is unreactive' — it's just below zinc.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Predict whether each reaction occurs: (a) Mg + CuSO₄ (b) Ag + CuSO₄.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Higher in series displaces lower.",
              },
            ],
            steps: [
              { reasoning: "Mg above Cu → reacts.", marks: 1, markCode: "M" },
              {
                reasoning: "Equation: Mg + CuSO₄ → MgSO₄ + Cu.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Ag below Cu → no reaction.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Yes — Mg + CuSO₄ → MgSO₄ + Cu. (b) No — Ag is below Cu, cannot displace.",
            commonErrors: ["In (b) predicting reaction anyway."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how the reactivity series predicts displacement reactions.",
          parts: [
            { label: "a", prompt: "State the rule.", marks: 3 },
            { label: "b", prompt: "Apply to Zn + CuSO₄.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why metals above H react with acids.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reactivity series",
                statement:
                  "Higher displaces lower; above H → reacts with acid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "More reactive displaces less.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Only from solution.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Zn above Cu → displaces.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Zn + CuSO₄ → ZnSO₄ + Cu.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Above H → more reactive than H.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Displaces H⁺ → H₂ gas.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) higher displaces lower (b) Zn+CuSO₄→ZnSO₄+Cu (c) above H→displaces H⁺→H₂",
            commonErrors: [
              "In (c) saying 'reacts with all acids' — only dilute.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is above zinc in the reactivity series?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gold" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Silver" },
              { id: "d", text: "Iron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Fe is above Zn.",
              },
            ],
            steps: [
              {
                reasoning: "Recall series.",
                working: "\\text{Fe} > \\text{Zn}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Iron",
            commonErrors: ["Cu, Ag, Au are all below Zn."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which metal will displace silver from silver nitrate solution?",
          figure: acctTable(
            ["Metal", "Position vs Ag"],
            [
              ["Au", "below Ag — cannot displace"],
              ["Ag", "same metal — no displacement"],
              ["Cu", "above Ag — displaces"],
              ["Pt", "below Ag — cannot displace"],
            ],
            {
              caption:
                "Only a metal higher than Ag in the series can displace it from solution.",
            },
          ),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gold" },
              { id: "b", text: "Silver" },
              { id: "c", text: "Copper" },
              { id: "d", text: "Platinum" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Only metals above Ag displace it.",
              },
            ],
            steps: [
              {
                reasoning: "Cu is above Ag in the series.",
                working: "\\text{Cu} > \\text{Ag}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Copper",
            commonErrors: [
              "Choosing Ag itself — a metal cannot displace itself.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Will lead react with copper(II) sulfate solution? Explain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Pb above Cu → displaces.",
              },
            ],
            steps: [
              {
                reasoning: "Pb is above Cu in the series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So it displaces Cu: Pb + CuSO₄ → PbSO₄ + Cu.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Yes — lead is above copper, so Pb + CuSO₄ → PbSO₄ + Cu.",
            commonErrors: [
              "Saying no because Pb is 'unreactive' — it is still above Cu.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does one K atom lose when it forms K⁺?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ion formation",
                statement: "K → K⁺ + e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge +1 needs 1 electron.",
                working: "\\text{K} \\rightarrow \\text{K}^+ + e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — K⁺ has only a +1 charge."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal will NOT react with dilute hydrochloric acid?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Silver" },
              { id: "b", text: "Zinc" },
              { id: "c", text: "Iron" },
              { id: "d", text: "Magnesium" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acids",
                statement: "Metals below H do not react with dilute acids.",
              },
            ],
            steps: [
              {
                reasoning: "Ag is below H.",
                working: "\\text{Ag} < \\text{H}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Silver",
            commonErrors: ["Zn, Fe, Mg are all above H."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why aluminium cannot be extracted from its ore by reduction with carbon, but zinc can.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extraction",
                statement:
                  "Very reactive metals need electrolysis; less reactive can be reduced by carbon.",
              },
            ],
            steps: [
              {
                reasoning: "Al is very high in the series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Carbon cannot reduce Al₂O₃ — Al holds O too strongly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn is lower → carbon can reduce ZnO.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Aluminium is too reactive — carbon cannot displace it from its oxide, so electrolysis is needed. Zinc is less reactive, so carbon can reduce ZnO to Zn.",
            commonErrors: [
              "Saying Al 'doesn't react' — it reacts too strongly to be reduced by carbon.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a cell with Mg/Mg²⁺ and Cu/Cu²⁺ half-cells, which electrode is the anode (negative)?",
          figure: simpleCellFigure({
            caption:
              "The more reactive metal (Mg) is the anode (−); the less reactive (Cu) is the cathode (+).",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both" },
              { id: "b", text: "Magnesium" },
              { id: "c", text: "Copper" },
              { id: "d", text: "Neither" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cell electrodes",
                statement: "More reactive metal = anode (negative).",
              },
            ],
            steps: [
              {
                reasoning: "Mg more reactive than Cu.",
                working: "\\text{Mg} > \\text{Cu}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Magnesium",
            commonErrors: ["Choosing Cu — less reactive metal is the cathode."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles of electrons are transferred in Fe + 2Ag⁺ → Fe²⁺ + 2Ag?",
          figure: acctTable(
            ["Half-change", "Electrons"],
            [
              ["Fe → Fe²⁺", "2 released"],
              ["2Ag⁺ → 2Ag", "2 consumed (1 each)"],
            ],
            {
              caption:
                "Fe loses 2e⁻ and the two Ag⁺ ions each gain 1e⁻ — balanced at 2 mol e⁻.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron transfer",
                statement: "Fe → Fe²⁺ + 2e⁻; 2Ag⁺ + 2e⁻ → 2Ag.",
              },
            ],
            steps: [
              {
                reasoning: "Fe loses 2 electrons.",
                working: "\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: [
              "Answering 4 — two Ag⁺ each take 1 electron, total 2.",
            ],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Analyse the displacement reaction Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.",
          parts: [
            {
              label: "a",
              prompt: "State the reactivity-series positions of Cu and Ag.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain why the reaction occurs.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Predict whether Ag + Cu(NO₃)₂ would react.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Higher in series displaces lower.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Cu above Ag.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "State positions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Cu more reactive → displaces Ag⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cu oxidised, Ag⁺ reduced.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Ag below Cu → cannot displace.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "No reaction.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Correct conclusion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) Cu above Ag (b) Cu displaces Ag⁺ (c) no reaction",
            commonErrors: ["In (c) predicting reaction — Ag is below Cu."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the strongest reducing agent: Mg, Zn, Cu or Ag?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mg" },
              { id: "b", text: "Zn" },
              { id: "c", text: "Cu" },
              { id: "d", text: "Ag" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Highest in series = strongest reducing agent.",
              },
            ],
            steps: [
              {
                reasoning: "Mg highest of the options.",
                working: "\\text{Mg} > \\text{Zn} > \\text{Cu} > \\text{Ag}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Mg",
            commonErrors: ["Choosing Zn — Mg is higher."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles of H₂ are produced when 0.5 mol of Mg reacts with excess dilute hydrochloric acid?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.5, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Metal + acid",
                statement: "Mg + 2HCl → MgCl₂ + H₂; 1:1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "1 mol Mg → 1 mol H₂.",
                working: "n(\\text{H}_2) = 0.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.5 mol",
            commonErrors: ["Answering 1 — ratio is 1:1, not 1:2."],
          },
        },
        {
          id: "olchem-u4-reactivity-series-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sequence is in the correct order from most to least reactive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn > Fe > Cu" },
              { id: "b", text: "Ag > Cu > Zn" },
              { id: "c", text: "Fe > Cu > Zn" },
              { id: "d", text: "Cu > Zn > Fe" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Zn > Fe > Pb > Cu.",
              },
            ],
            steps: [
              {
                reasoning: "Recall order.",
                working: "\\text{Zn} > \\text{Fe} > \\text{Cu}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Zn > Fe > Cu",
            commonErrors: ["Reversing the series."],
          },
        },
        {
          id: "cieolc-u4-reactivity-series-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Using the reactivity series in the figure, $0.56$ g of iron is added to excess copper(II) sulfate solution: $\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}$. (a) Calculate the moles of iron. (b) Calculate the mass of copper deposited. (Ar: Fe = 56, Cu = 63.5)",
          figure: REACTIVITY_SERIES_TABLE,
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.01, unit: "mol" },
              { label: "b", answer: 0.635, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement:
                  "Fe is above Cu in the series, so Fe displaces Cu in a 1:1 mole ratio.",
              },
            ],
            steps: [
              {
                reasoning: "$n(\\text{Fe}) = \\frac{0.56}{56} = 0.010$ mol.",
                working: "n = \\frac{0.56}{56} = 0.01",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fe : Cu = 1 : 1, so $n(\\text{Cu}) = 0.010$ mol and mass = $0.010 \\times 63.5 = 0.635$ g.",
                working: "m = 0.01 \\times 63.5 = 0.635",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $0.010$ mol (b) $0.635$ g",
            commonErrors: [
              "Using the Ar of Fe for the copper mass — use Ar of Cu = 63.5.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u4-series-notes",
      title: "Oxidation numbers and reactivity series — revision notes",
      summary:
        "Oxidation number rules, detecting redox, displacement predictions.",
      sections: [
        {
          heading: "Key facts",
          body: "Ox. no.: element=0, ion=charge, O=−2, H=+1. Sum=0 for neutral. ↑ox.no.=oxidised. Series: K>Na>Ca>Mg>Al>Zn>Fe>Pb>(H)>Cu>Ag>Au. Above H reacts with acids.",
        },
        {
          heading: "Exam technique",
          body: "- Work backwards from known ox. numbers to unknown.\n- Displacement only from solution, only if more reactive.\n- Electrolysis: cations→cathode, anions→anode.",
        },
      ],
    },
  ],
};

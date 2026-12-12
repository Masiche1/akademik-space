import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

const OXIDATION_REDUCTION_TABLE = compareTables(
  {
    title: "Oxidation (OIL)",
    columns: ["Change", "Half-change"],
    rows: [
      ["Lose electrons", "Fe²⁺ → Fe³⁺ + e⁻"],
      ["Gain oxygen", "H₂ → H₂O"],
      ["Lose hydrogen", "H₂S → S + H₂"],
    ],
  },
  {
    title: "Reduction (RIG)",
    columns: ["Change", "Half-change"],
    rows: [
      ["Gain electrons", "Cu²⁺ + 2e⁻ → Cu"],
      ["Lose oxygen", "2CuO → 2Cu + O₂"],
      ["Gain hydrogen", "N₂ → NH₃"],
    ],
  },
  { caption: "OILRIG: oxidation is loss, reduction is gain — of electrons." },
);

export const lesson142: Lesson = {
  id: "olchem-u4-lesson-4-2",
  code: "4-2",
  title: "Redox Reactions and Half-Equations",
  goal: "I CAN identify oxidation and reduction and write half-equations for redox reactions.",
  standards: ["5070 4.2"],
  vocabulary: [
    {
      term: "Oxidation",
      definition: "Loss of electrons or gain of oxygen / loss of hydrogen.",
    },
    {
      term: "Reduction",
      definition: "Gain of electrons or loss of oxygen / gain of hydrogen.",
    },
    {
      term: "Redox",
      definition: "Reaction involving both oxidation and reduction.",
    },
    {
      term: "OILRIG",
      definition:
        "Mnemonic: Oxidation Is Loss, Reduction Is Gain (of electrons).",
    },
    {
      term: "Half-equation",
      definition:
        "Shows only oxidation or only reduction half of a redox reaction.",
    },
    {
      term: "Oxidising agent",
      definition: "Species that oxidises another (itself reduced).",
    },
    {
      term: "Reducing agent",
      definition: "Species that reduces another (itself oxidised).",
    },
    {
      term: "Displacement reaction",
      definition:
        "More reactive element displaces less reactive from compound.",
    },
  ],
  concepts: [
    {
      id: "olchem-u4-redox",
      title: "Oxidation and reduction",
      skill: "Identify oxidation/reduction using OILRIG and electron transfer.",
      lesson: {
        sections: [
          {
            heading: "OILRIG",
            body: "**O**xidation **I**s **L**oss (of electrons); **R**eduction **I**s **G**ain (of electrons).\n\nAlso: oxidation = gain of oxygen or loss of hydrogen; reduction = loss of oxygen or gain of hydrogen.",
            figure: OXIDATION_REDUCTION_TABLE,
          },
          {
            heading: "Examples",
            body: "- Mg + Cl₂ → MgCl₂: Mg loses 2e⁻ (oxidised); Cl₂ gains 2e⁻ (reduced).\n- CuO + H₂ → Cu + H₂O: CuO loses oxygen (reduced); H₂ gains oxygen (oxidised).\n- Fe²⁺ → Fe³⁺ + e⁻: oxidation (electron lost).",
            figure: acctTable(
              ["Reaction", "Oxidised", "Reduced"],
              [
                ["Mg + Cl₂ → MgCl₂", "Mg", "Cl₂"],
                ["CuO + H₂ → Cu + H₂O", "H₂", "CuO"],
                ["Fe²⁺ → Fe³⁺ + e⁻", "Fe²⁺", "—"],
              ],
              {
                caption:
                  "In every redox reaction one species is oxidised and another is reduced.",
              },
            ),
          },
          {
            heading: "Agents",
            body: "The species **oxidised** is the **reducing agent**; the species **reduced** is the **oxidising agent**. In every redox reaction, one species is oxidised and another reduced.",
            figure: acctTable(
              ["Agent", "Definition", "In Zn + Cu²⁺ → Zn²⁺ + Cu"],
              [
                ["Oxidising agent", "species that is reduced", "Cu²⁺ → Cu"],
                ["Reducing agent", "species that is oxidised", "Zn → Zn²⁺"],
              ],
              {
                caption:
                  "The agent is named for what it does to the OTHER species, not what happens to itself.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "In Zn + Cu²⁺ → Zn²⁺ + Cu, what is oxidised and reduced?",
          solution:
            "Zn loses electrons → Zn²⁺ (oxidised); Cu²⁺ gains electrons → Cu (reduced). Zn is reducing agent, Cu²⁺ is oxidising agent.",
          figure: acctTable(
            ["Change", "Species", "Agent role"],
            [
              ["Zn → Zn²⁺ + 2e⁻", "Zn oxidised", "reducing agent"],
              ["Cu²⁺ + 2e⁻ → Cu", "Cu²⁺ reduced", "oxidising agent"],
            ],
            { caption: "2e⁻ transfer from Zn to Cu²⁺." },
          ),
        },
      },
      questions: [
        {
          id: "olchem-u4-redox-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does OILRIG stand for?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Oxidation Involves Light, Reduction Involves Gas",
              },
              { id: "b", text: "Oxygen Is Lost, Reduction Is Gained" },
              { id: "c", text: "Only Ionic Loss Results In Gain" },
              { id: "d", text: "Oxidation Is Loss, Reduction Is Gain" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "OILRIG",
                statement: "Oxidation Is Loss, Reduction Is Gain of electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{OILRIG}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Oxidation Is Loss, Reduction Is Gain",
            commonErrors: ["Remembering backwards — oxidation = loss."],
          },
        },
        {
          id: "olchem-u4-redox-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "In Mg + 2HCl → MgCl₂ + H₂, identify what is oxidised and reduced.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Mg loses e⁻; H⁺ gains e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Mg → Mg²⁺ loses electrons (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "H⁺ → H₂ gains electrons (reduced).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mg is oxidised (loses electrons); hydrogen ions are reduced (gain electrons to form H₂).",
            commonErrors: [
              "Saying MgCl₂ is oxidised — track the element, not compound.",
            ],
          },
        },
        {
          id: "olchem-u4-redox-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify the oxidising and reducing agents in Fe₂O₃ + 3CO → 2Fe + 3CO₂.",
          figure: acctTable(
            ["Species", "Change", "Agent role"],
            [
              ["Fe₂O₃", "→ Fe (loses oxygen)", "oxidising agent"],
              ["CO", "→ CO₂ (gains oxygen)", "reducing agent"],
            ],
            {
              caption:
                "Track the element that changes: Fe in Fe₂O₃ and C in CO.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox agents",
                statement:
                  "Oxidised species = reducing agent; reduced = oxidising agent.",
              },
            ],
            steps: [
              {
                reasoning: "Fe₂O₃ loses oxygen → Fe reduced.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CO gains oxygen → CO₂ oxidised.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe₂O₃ = oxidising agent; CO = reducing agent.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Fe₂O₃ is the oxidising agent (Fe reduced); CO is the reducing agent (C oxidised to CO₂).",
            commonErrors: [
              "Swapping agent and species — agent is what causes change in the OTHER.",
            ],
          },
        },
        {
          id: "olchem-u4-redox-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain oxidation and reduction in the reaction CuO + H₂ → Cu + H₂O.",
          parts: [
            {
              label: "a",
              prompt: "Identify which species gains and loses oxygen.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State which is oxidised and which reduced.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Identify oxidising and reducing agents.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Loss of O = reduction; gain of O = oxidation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CuO loses oxygen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "H₂ gains oxygen → H₂O.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "CuO reduced (loss of O).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "H₂ oxidised (gain of O).",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "CuO oxidises H₂ → oxidising agent.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "H₂ reduces CuO → reducing agent.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) CuO loses O, H₂ gains O (b) CuO reduced, H₂ oxidised (c) CuO=oxidising, H₂=reducing",
            commonErrors: ["In (b) reversing oxidation/reduction."],
          },
        },
        {
          id: "olchem-u4-redox-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In Zn + CuSO₄ → ZnSO₄ + Cu, which species is oxidised?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cu²⁺" },
              { id: "b", text: "Cu" },
              { id: "c", text: "Zn" },
              { id: "d", text: "SO₄²⁻" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "OILRIG",
                statement: "Zn loses electrons → oxidised.",
              },
            ],
            steps: [
              {
                reasoning: "Zn → Zn²⁺ loses e⁻.",
                working: "\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Zn",
            commonErrors: ["Choosing Cu²⁺ — it is reduced, not oxidised."],
          },
        },
        {
          id: "olchem-u4-redox-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which change is a reduction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cl₂ → 2Cl⁻ + 2e⁻" },
              { id: "b", text: "Fe²⁺ → Fe³⁺ + e⁻" },
              { id: "c", text: "Mg → Mg²⁺ + 2e⁻" },
              { id: "d", text: "Cu²⁺ + 2e⁻ → Cu" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reduction",
                statement: "Gain of electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Only (b) shows electrons gained.",
                working: "\\text{e}^- \\text{ on left}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Cu²⁺ + 2e⁻ → Cu",
            commonErrors: ["Choosing (a) — electrons on right = oxidation."],
          },
        },
        {
          id: "olchem-u4-redox-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "In 2Mg + O₂ → 2MgO, identify what is oxidised and what is reduced.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement:
                  "Mg gains oxygen → oxidised; O₂ loses oxygen → reduced.",
              },
            ],
            steps: [
              {
                reasoning: "Mg → MgO gains oxygen (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "O₂ → O²⁻ in MgO loses oxygen (reduced).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Magnesium is oxidised (gains oxygen); oxygen is reduced (loses oxygen).",
            commonErrors: ["Saying MgO is oxidised — track the element Mg."],
          },
        },
        {
          id: "olchem-u4-redox-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does Fe²⁺ lose when it is oxidised to Fe³⁺?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxidation",
                statement: "Fe²⁺ → Fe³⁺ + e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge rises by 1 → 1 electron lost.",
                working: "\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — only the charge difference matters."],
          },
        },
        {
          id: "olchem-u4-redox-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In CuO + H₂ → Cu + H₂O, which is the oxidising agent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CuO" },
              { id: "b", text: "Cu" },
              { id: "c", text: "H₂O" },
              { id: "d", text: "H₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox agents",
                statement: "The species reduced is the oxidising agent.",
              },
            ],
            steps: [
              {
                reasoning: "CuO is reduced → oxidising agent.",
                working: "\\text{CuO reduced}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** CuO",
            commonErrors: ["Choosing H₂ — it is the reducing agent."],
          },
        },
        {
          id: "olchem-u4-redox-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "For 2Na + Cl₂ → 2NaCl, state (a) the electrons lost per Na atom and (b) the electrons gained by one Cl₂ molecule.",
          figure: acctTable(
            ["Process", "Half-change", "Electrons"],
            [
              ["Na → Na⁺", "oxidation", "1 per Na atom"],
              ["Cl₂ → 2Cl⁻", "reduction", "2 per Cl₂ molecule"],
            ],
            {
              caption:
                "Two Na atoms lose 1e⁻ each; one Cl₂ gains 2e⁻ — the electrons balance.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron transfer",
                statement: "Na → Na⁺ + e⁻; Cl₂ + 2e⁻ → 2Cl⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Na → Na⁺ + e⁻ → 1 electron per atom.",
                working: "\\text{Na} \\rightarrow \\text{Na}^+ + e^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cl₂ + 2e⁻ → 2Cl⁻ → 2 electrons.",
                working: "\\text{Cl}_2 + 2e^- \\rightarrow 2\\text{Cl}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 1 (b) 2",
            commonErrors: ["In (b) answering 1 — two Cl⁻ ions form."],
          },
        },
        {
          id: "olchem-u4-redox-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Gaining oxygen in a reaction is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decomposition only" },
              { id: "b", text: "Oxidation" },
              { id: "c", text: "Neutralisation" },
              { id: "d", text: "Reduction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oxidation",
                statement: "Gain of oxygen or loss of hydrogen or loss of e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall definition.",
                working: "\\text{gain O} = \\text{oxidation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Oxidation",
            commonErrors: ["Choosing reduction — loss of oxygen is reduction."],
          },
        },
        {
          id: "olchem-u4-redox-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons are gained when one Cl₂ molecule is reduced to 2Cl⁻?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reduction of Cl₂",
                statement: "Cl₂ + 2e⁻ → 2Cl⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Two Cl atoms each need 1 electron.",
                working: "\\text{Cl}_2 + 2e^- \\rightarrow 2\\text{Cl}^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — Cl₂ has two atoms."],
          },
        },
        {
          id: "olchem-u4-redox-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain oxidation and reduction in Zn + 2HCl → ZnCl₂ + H₂.",
          parts: [
            {
              label: "a",
              prompt: "Identify which species loses and gains electrons.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State which is oxidised and which is reduced.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Identify the oxidising and reducing agents.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Zn loses e⁻; H⁺ gains e⁻; agents are opposites.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Zn → Zn²⁺ loses electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "H⁺ → H₂ gains electrons.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State both.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Zn oxidised.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "H⁺ reduced.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "HCl/H⁺ oxidises Zn → oxidising agent.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Zn reduces H⁺ → reducing agent.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Zn loses e⁻, H⁺ gains e⁻ (b) Zn oxidised, H⁺ reduced (c) H⁺ oxidising agent, Zn reducing agent",
            commonErrors: ["In (c) naming ZnCl₂ instead of the species."],
          },
        },
        {
          id: "olchem-u4-redox-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Reduction is best described as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Loss of electrons" },
              { id: "b", text: "Loss of hydrogen" },
              { id: "c", text: "Gain of electrons" },
              { id: "d", text: "Gain of oxygen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reduction",
                statement: "Gain of electrons (RIG).",
              },
            ],
            steps: [
              {
                reasoning: "Recall OILRIG.",
                working: "\\text{RIG} = \\text{gain e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Gain of electrons",
            commonErrors: ["Confusing with oxidation definitions."],
          },
        },
        {
          id: "olchem-u4-redox-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why zinc is described as the reducing agent in Zn + Cu²⁺ → Zn²⁺ + Cu.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reducing agent",
                statement:
                  "Species that is itself oxidised causes reduction of another.",
              },
            ],
            steps: [
              {
                reasoning: "Zn loses electrons → Zn²⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Losing electrons = oxidation of Zn.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn causes Cu²⁺ to be reduced.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Zinc loses electrons (is oxidised) while causing Cu²⁺ to gain electrons (be reduced), so Zn is the reducing agent.",
            commonErrors: [
              "Calling Zn the oxidising agent — it is oxidised itself.",
            ],
          },
        },
        {
          id: "olchem-u4-redox-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In Fe₂O₃ + 3CO → 2Fe + 3CO₂, which species is reduced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fe₂O₃" },
              { id: "b", text: "Fe" },
              { id: "c", text: "CO" },
              { id: "d", text: "CO₂" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Fe₂O₃ loses oxygen → Fe reduced.",
              },
            ],
            steps: [
              {
                reasoning: "Loss of oxygen = reduction.",
                working: "\\text{Fe}_2\\text{O}_3 \\rightarrow \\text{Fe}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Fe₂O₃",
            commonErrors: ["Choosing CO — it is oxidised to CO₂."],
          },
        },
      ],
    },
    {
      id: "olchem-u4-half-equations",
      title: "Half-equations",
      skill: "Write and balance half-equations for oxidation and reduction.",
      lesson: {
        sections: [
          {
            heading: "Writing half-equations",
            body: "Show electron loss/gain for one species at a time.\n\nOxidation (lose e⁻): Mg → Mg²⁺ + 2e⁻\nReduction (gain e⁻): Cl₂ + 2e⁻ → 2Cl⁻\n\nBalance atoms first, then charge with electrons.",
            figure: processFigure(
              [
                {
                  title: "Write species → products",
                  subtitle: "one species only",
                  icon: "atom",
                },
                {
                  title: "Balance atoms",
                  subtitle: "e.g. Cl₂ → 2Cl⁻",
                  icon: "ruler",
                },
                {
                  title: "Balance charge with e⁻",
                  subtitle: "oxidation: e⁻ on right; reduction: e⁻ on left",
                  icon: "calculator",
                },
                {
                  title: "Check both sides",
                  subtitle: "atoms AND charge equal",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Method for writing a balanced half-equation: atoms first, then charge.",
              },
            ),
          },
          {
            heading: "Examples",
            body: "Zn → Zn²⁺ + 2e⁻ (oxidation)\nCu²⁺ + 2e⁻ → Cu (reduction)\n2Cl⁻ → Cl₂ + 2e⁻ (oxidation, reversed)\nO₂ + 4e⁻ → 2O²⁻ (reduction)",
            figure: acctTable(
              ["Type", "Half-equation"],
              [
                ["oxidation", "Zn → Zn²⁺ + 2e⁻"],
                ["reduction", "Cu²⁺ + 2e⁻ → Cu"],
                ["oxidation", "2Cl⁻ → Cl₂ + 2e⁻"],
                ["reduction", "O₂ + 4e⁻ → 2O²⁻"],
              ],
              {
                caption:
                  "Electrons appear on the right for oxidation and on the left for reduction.",
              },
            ),
          },
          {
            heading: "Combining halves",
            body: "Multiply half-equations so electrons cancel, then add.\nZn → Zn²⁺ + 2e⁻\nCu²⁺ + 2e⁻ → Cu\nOverall: Zn + Cu²⁺ → Zn²⁺ + Cu",
            figure: processFigure(
              [
                {
                  title: "Write both halves",
                  subtitle: "one oxidation + one reduction",
                  icon: "atom",
                },
                {
                  title: "Match electron numbers",
                  subtitle: "multiply halves if needed",
                  icon: "calculator",
                },
                {
                  title: "Add and cancel e⁻",
                  subtitle: "electrons never appear in the overall equation",
                  icon: "git-branch",
                },
              ],
              {
                layout: "row",
                caption: "Zn + Cu²⁺ → Zn²⁺ + Cu once the 2e⁻ cancel.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write half-equations for Mg reacting with Cl₂.",
          solution:
            "Mg → Mg²⁺ + 2e⁻ (oxidation); Cl₂ + 2e⁻ → 2Cl⁻ (reduction). Overall: Mg + Cl₂ → MgCl₂.",
          figure: acctTable(
            ["Step", "Equation"],
            [
              ["Oxidation half", "Mg → Mg²⁺ + 2e⁻"],
              ["Reduction half", "Cl₂ + 2e⁻ → 2Cl⁻"],
              ["Overall (e⁻ cancel)", "Mg + Cl₂ → MgCl₂"],
            ],
            {
              caption: "Both halves release/consume 2e⁻, so they add directly.",
            },
          ),
        },
      },
      questions: [
        {
          id: "olchem-u4-half-equations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is an oxidation half-equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn → Zn²⁺ + 2e⁻" },
              { id: "b", text: "Cu²⁺ + 2e⁻ → Cu" },
              { id: "c", text: "Cl₂ + 2e⁻ → 2Cl⁻" },
              { id: "d", text: "Na⁺ + e⁻ → Na" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oxidation half-eqn",
                statement: "Electrons on product side (lost).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{e}^- \\text{ on right}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Zn → Zn²⁺ + 2e⁻",
            commonErrors: ["Picking reduction — electrons on wrong side."],
          },
        },
        {
          id: "olchem-u4-half-equations-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the reduction half-equation for Cl₂.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Balance atoms then charge.",
              },
            ],
            steps: [
              { reasoning: "Cl₂ + 2e⁻ → 2Cl⁻.", marks: 1, markCode: "M" },
              { reasoning: "Charge balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Cl₂ + 2e⁻ → 2Cl⁻",
            commonErrors: ["Writing Cl₂ → 2Cl + 2e⁻ — that's oxidation."],
          },
        },
        {
          id: "olchem-u4-half-equations-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write half-equations for the reaction Zn + Cu²⁺ → Zn²⁺ + Cu.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Zn→Zn²⁺+2e⁻; Cu²⁺+2e⁻→Cu.",
              },
            ],
            steps: [
              { reasoning: "Zn → Zn²⁺ + 2e⁻.", marks: 1, markCode: "M" },
              { reasoning: "Cu²⁺ + 2e⁻ → Cu.", marks: 1, markCode: "M" },
              { reasoning: "Both balanced.", marks: 1, markCode: "M" },
              { reasoning: "State both.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Oxidation: Zn → Zn²⁺ + 2e⁻; Reduction: Cu²⁺ + 2e⁻ → Cu",
            commonErrors: ["Reversing which half is oxidation."],
          },
        },
        {
          id: "olchem-u4-half-equations-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to write balanced half-equations for a redox reaction.",
          parts: [
            {
              label: "a",
              prompt: "State the steps for an oxidation half-equation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the steps for a reduction half-equation.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how electrons cancel when combining.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Balance atoms, then charge with e⁻.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write species → products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Balance atoms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add e⁻ to products to balance charge.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Write species → products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balance atoms.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add e⁻ to reactants to balance charge.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Multiply halves to equal e⁻ numbers.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add halves; e⁻ cancel.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Overall equation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) atoms→charge→e⁻ products (b) atoms→charge→e⁻ reactants (c) equalise+cancel",
            commonErrors: ["Forgetting to balance charge after atoms."],
          },
        },
        {
          id: "olchem-u4-half-equations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a reduction half-equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn → Zn²⁺ + 2e⁻" },
              { id: "b", text: "Na → Na⁺ + e⁻" },
              { id: "c", text: "Cu²⁺ + 2e⁻ → Cu" },
              { id: "d", text: "2Cl⁻ → Cl₂ + 2e⁻" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reduction half-eqn",
                statement: "Electrons on reactant side (gained).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{e}^- \\text{ on left}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Cu²⁺ + 2e⁻ → Cu",
            commonErrors: ["Choosing (a) — electrons on right = oxidation."],
          },
        },
        {
          id: "olchem-u4-half-equations-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "In an oxidation half-equation, on which side of the arrow do the electrons appear?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electrons never appear" },
              { id: "b", text: "Both sides" },
              { id: "c", text: "Reactant side (left)" },
              { id: "d", text: "Product side (right)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oxidation half-eqn",
                statement: "Electrons lost → appear on product side.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{e}^- \\text{ right} = \\text{oxidation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Product side (right)",
            commonErrors: ["Reversing with reduction half-equations."],
          },
        },
        {
          id: "olchem-u4-half-equations-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the oxidation half-equation for magnesium forming Mg²⁺.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Balance atoms then charge with e⁻.",
              },
            ],
            steps: [
              { reasoning: "Mg → Mg²⁺ + 2e⁻.", marks: 1, markCode: "M" },
              {
                reasoning: "Charge balanced (+2 both sides).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Mg → Mg²⁺ + 2e⁻",
            commonErrors: ["Writing Mg → Mg⁺ + e⁻ — wrong ion charge."],
          },
        },
        {
          id: "olchem-u4-half-equations-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons appear in the oxidation half-equation Al → Al³⁺ + ?e⁻?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxidation half-eqn",
                statement: "Al → Al³⁺ + 3e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge +3 needs 3 electrons.",
                working: "\\text{Al} \\rightarrow \\text{Al}^{3+} + 3e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Answering 2 — Al³⁺ has a 3+ charge."],
          },
        },
        {
          id: "olchem-u4-half-equations-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which half-equation is correctly balanced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn²⁺ + 2e⁻ → Zn + 2e⁻" },
              { id: "b", text: "Zn → Zn²⁺ + 2e⁻" },
              { id: "c", text: "Zn → Zn⁺ + 2e⁻" },
              { id: "d", text: "Zn → Zn²⁺ + e⁻" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Balancing",
                statement: "Atoms and charge must both balance.",
              },
            ],
            steps: [
              {
                reasoning: "(b) atoms and charge balanced.",
                working: "0 = +2 - 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Zn → Zn²⁺ + 2e⁻",
            commonErrors: ["(a) charge not balanced; (d) wrong ion."],
          },
        },
        {
          id: "olchem-u4-half-equations-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the half-equations for 2Na + Cl₂ → 2NaCl.",
          figure: acctTable(
            ["Step", "Equation"],
            [
              ["Oxidation half", "Na → Na⁺ + e⁻"],
              ["Reduction half", "Cl₂ + 2e⁻ → 2Cl⁻"],
              ["Combine (×2 Na)", "2Na + Cl₂ → 2NaCl"],
            ],
            {
              caption:
                "The Na half is doubled so both sides release and consume 2e⁻.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Na → Na⁺ + e⁻; Cl₂ + 2e⁻ → 2Cl⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Na → Na⁺ + e⁻ (oxidation).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cl₂ + 2e⁻ → 2Cl⁻ (reduction).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both balanced in atoms and charge.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Oxidation: Na → Na⁺ + e⁻; Reduction: Cl₂ + 2e⁻ → 2Cl⁻",
            commonErrors: ["Writing Cl₂ → 2Cl + 2e⁻ — that is oxidation."],
          },
        },
        {
          id: "olchem-u4-half-equations-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many moles of electrons are transferred in the overall reaction Zn + Cu²⁺ → Zn²⁺ + Cu?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Electron balance",
                statement: "Zn loses 2e⁻ = Cu²⁺ gains 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "2 electrons transferred per Zn.",
                working: "\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 mol",
            commonErrors: [
              "Answering 4 — count electrons, not charge units twice.",
            ],
          },
        },
        {
          id: "olchem-u4-half-equations-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To balance charge in a reduction half-equation, electrons are added to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The product side" },
              { id: "b", text: "Neither — charge cannot be balanced" },
              { id: "c", text: "The reactant side" },
              { id: "d", text: "Both sides equally" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Reduction gains e⁻ → electrons on reactant side.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{e}^- \\text{ left} = \\text{reduction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The reactant side",
            commonErrors: [
              "Confusing with oxidation where e⁻ go on the right.",
            ],
          },
        },
        {
          id: "olchem-u4-half-equations-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to write and combine half-equations for Mg + Cl₂ → MgCl₂.",
          parts: [
            {
              label: "a",
              prompt: "Write the oxidation half-equation for Mg.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Write the reduction half-equation for Cl₂.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how the halves combine to give the overall equation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Mg → Mg²⁺ + 2e⁻; Cl₂ + 2e⁻ → 2Cl⁻; e⁻ cancel.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Mg → Mg²⁺.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Add 2e⁻ to products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mg → Mg²⁺ + 2e⁻.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Cl₂ → 2Cl⁻.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Add 2e⁻ to reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Cl₂ + 2e⁻ → 2Cl⁻.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Equal electrons already (2 each).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Add halves; 2e⁻ cancel.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Mg + Cl₂ → MgCl₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Mg→Mg²⁺+2e⁻ (b) Cl₂+2e⁻→2Cl⁻ (c) add, e⁻ cancel → Mg+Cl₂→MgCl₂",
            commonErrors: ["In (b) putting e⁻ on product side."],
          },
        },
        {
          id: "olchem-u4-half-equations-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which half-equation is correctly balanced for the oxidation of iron to Fe²⁺?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fe → Fe²⁺ + 2e⁻" },
              { id: "b", text: "Fe → Fe³⁺ + 3e⁻" },
              { id: "c", text: "Fe²⁺ + 2e⁻ → Fe" },
              { id: "d", text: "Fe → Fe²⁺ + e⁻" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Balancing",
                statement: "Fe²⁺ needs 2 electrons lost.",
              },
            ],
            steps: [
              {
                reasoning: "Atoms and charge balanced only in (b).",
                working: "0 = +2 - 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Fe → Fe²⁺ + 2e⁻",
            commonErrors: ["Choosing (d) — that is Fe³⁺, not Fe²⁺."],
          },
        },
        {
          id: "olchem-u4-half-equations-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "To combine 2Al → 2Al³⁺ + 6e⁻ with Cl₂ + 2e⁻ → 2Cl⁻: (a) state the electrons in the aluminium half, and (b) state the multiplier needed for the chlorine half.",
          figure: acctTable(
            ["Half-equation", "Electrons", "Multiplier"],
            [
              ["2Al → 2Al³⁺ + 6e⁻", "6 released", "1"],
              ["Cl₂ + 2e⁻ → 2Cl⁻", "2 consumed", "3"],
            ],
            {
              caption:
                "6e⁻ must be consumed on the other side: 3 × (Cl₂ + 2e⁻ → 2Cl⁻).",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Combining halves",
                statement: "Multiply halves so electron numbers match.",
              },
            ],
            steps: [
              {
                reasoning: "Al half releases 6e⁻.",
                working: "6e^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "6 ÷ 2 = 3 → multiply Cl₂ half by 3.",
                working: "6 \\div 2 = 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 6 (b) 3",
            commonErrors: [
              "In (b) using 2 as multiplier — electrons must total equally.",
            ],
          },
        },
        {
          id: "olchem-u4-half-equations-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Adding Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu gives which overall equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn + Cu²⁺ → Zn²⁺ + Cu" },
              { id: "b", text: "Zn + Cu²⁺ + 4e⁻ → Zn²⁺ + Cu" },
              { id: "c", text: "Zn + Cu → Zn²⁺ + Cu²⁺" },
              { id: "d", text: "Zn²⁺ + Cu²⁺ → Zn + Cu" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Combining halves",
                statement: "Equal e⁻ cancel on addition.",
              },
            ],
            steps: [
              {
                reasoning: "2e⁻ cancel; species remain.",
                working: "\\text{e}^- \\text{ cancel}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** Zn + Cu²⁺ → Zn²⁺ + Cu",
            commonErrors: ["Leaving electrons in the overall equation."],
          },
        },
        {
          id: "cieolc-u4-half-equations-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows the half-equations for zinc reacting with silver nitrate solution. (a) State the number of electrons released per Zn atom. (b) State the multiplier needed for the silver half-equation so electrons balance. (c) Calculate the moles of silver deposited when $0.15$ mol of Zn reacts completely with excess AgNO₃.",
          figure: acctTable(
            ["Half-equation", "Electrons", "Multiplier"],
            [
              ["Zn → Zn²⁺ + 2e⁻", "2 released", "1"],
              ["Ag⁺ + e⁻ → Ag", "1 consumed", "2"],
            ],
            {
              caption:
                "2e⁻ must be consumed: 2 × (Ag⁺ + e⁻ → Ag), giving Zn + 2Ag⁺ → Zn²⁺ + 2Ag.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 2 },
              { label: "c", answer: 0.3, unit: "mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Combining halves",
                statement:
                  "Balance atoms and charge, then equalise electrons before adding.",
              },
            ],
            steps: [
              {
                reasoning: "Zn → Zn²⁺ releases 2 electrons.",
                working: "\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each Ag⁺ takes 1e⁻, so the silver half needs multiplier 2.",
                working: "2 \\div 1 = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Overall ratio Zn : Ag = 1 : 2, so $n(\\text{Ag}) = 2 \\times 0.15$.",
                working: "n(\\text{Ag}) = 0.15 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n(\\text{Ag}) = 0.30$ mol.",
                working: "n(\\text{Ag}) = 0.30 \\text{ mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2$ (b) $2$ (c) $0.30$ mol",
            commonErrors: [
              "Using a 1:1 ratio in (c) — two Ag⁺ are reduced per Zn.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u4-redox-notes",
      title: "Redox and half-equations — revision notes",
      summary:
        "OILRIG, oxidation/reduction identification, writing half-equations.",
      sections: [
        {
          heading: "Key facts",
          body: "Oxidation = lose e⁻/gain O/lose H. Reduction = gain e⁻/lose O/gain H. Oxidised species = reducing agent. Half-eqn: balance atoms then charge with e⁻.",
        },
        {
          heading: "Exam technique",
          body: "- Track the element changing, not whole compound.\n- Electrons on right = oxidation; left = reduction.\n- Combine halves so e⁻ cancel.",
        },
      ],
    },
  ],
};

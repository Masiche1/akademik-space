import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, simpleCellFigure } from "../figures.ts";

export const lesson142: Lesson = {
  id: "ciecy-u4-lesson-4-2",
  code: "4-2",
  title: "Redox Reactions and Half-Equations",
  goal: "I CAN identify oxidation and reduction and write half-equations for redox reactions.",
  standards: ["0654 4.2"],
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
      id: "ciecy-u4-redox",
      title: "Oxidation and reduction",
      skill: "Identify oxidation/reduction using OILRIG and electron transfer.",
      lesson: {
        sections: [
          {
            heading: "OILRIG",
            figure: acctTable(
              ["Process", "Change", "Example"],
              [
                ["Oxidation", "Loss of electrons (OIL)", "Zn → Zn²⁺ + 2e⁻"],
                ["Reduction", "Gain of electrons (RIG)", "Cu²⁺ + 2e⁻ → Cu"],
              ],
              { caption: "OIL RIG — oxidation Is loss, reduction Is gain." },
            ),
            body: "**O**xidation **I**s **L**oss (of electrons); **R**eduction **I**s **G**ain (of electrons).\n\nAlso: oxidation = gain of oxygen or loss of hydrogen; reduction = loss of oxygen or gain of hydrogen.",
          },
          {
            heading: "Examples",
            body: "- Mg + Cl₂ → MgCl₂: Mg loses 2e⁻ (oxidised); Cl₂ gains 2e⁻ (reduced).\n- CuO + H₂ → Cu + H₂O: CuO loses oxygen (reduced); H₂ gains oxygen (oxidised).\n- Fe²⁺ → Fe³⁺ + e⁻: oxidation (electron lost).",
          },
          {
            heading: "Agents",
            figure: compareTables(
              {
                title: "Oxidising agent",
                columns: ["", ""],
                rows: [
                  ["Definition", "Substance that oxidises another"],
                  ["Itself", "Is reduced"],
                  ["Example", "Cl₂, KMnO₄, concentrated H₂SO₄"],
                ],
              },
              {
                title: "Reducing agent",
                columns: ["", ""],
                rows: [
                  ["Definition", "Substance that reduces another"],
                  ["Itself", "Is oxidised"],
                  ["Example", "H₂, C, metals, SO₂"],
                ],
              },
            ),
            body: "The species **oxidised** is the **reducing agent**; the species **reduced** is the **oxidising agent**. In every redox reaction, one species is oxidised and another reduced.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "In Zn + Cu²⁺ → Zn²⁺ + Cu, what is oxidised and reduced?",
          figure: compareTables(
            {
              title: "Zn",
              columns: ["", ""],
              rows: [
                ["Change", "Zn → Zn²⁺"],
                ["Electron", "Loses 2e⁻"],
                ["Process", "Oxidation"],
              ],
            },
            {
              title: "Cu²⁺",
              columns: ["", ""],
              rows: [
                ["Change", "Cu²⁺ → Cu"],
                ["Electron", "Gains 2e⁻"],
                ["Process", "Reduction"],
              ],
            },
          ),
          solution:
            "Zn loses electrons → Zn²⁺ (oxidised); Cu²⁺ gains electrons → Cu (reduced). Zn is reducing agent, Cu²⁺ is oxidising agent.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-redox-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does OILRIG stand for?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxidation Is Loss, Reduction Is Gain" },
              {
                id: "b",
                text: "Oxidation Involves Light, Reduction Involves Gas",
              },
              { id: "c", text: "Only Ionic Loss Results In Gain" },
              { id: "d", text: "Oxygen Is Lost, Reduction Is Gained" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Oxidation Is Loss, Reduction Is Gain",
            commonErrors: ["Remembering backwards — oxidation = loss."],
          },
        },
        {
          id: "ciecy-u4-redox-q2",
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
          id: "ciecy-u4-redox-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify the oxidising and reducing agents in Fe₂O₃ + 3CO → 2Fe + 3CO₂.",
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
          id: "ciecy-u4-redox-q4",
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
          id: "ciecy-u4-redox-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to OILRIG, what does oxidation involve?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gain of hydrogen only" },
              { id: "b", text: "Gain of electrons" },
              { id: "c", text: "Loss of electrons" },
              { id: "d", text: "Loss of oxygen only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "OILRIG",
                statement: "Oxidation Is Loss of electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "O \\to \\text{loss}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Loss of electrons",
            commonErrors: ["Reversing OILRIG — oxidation is LOSS."],
          },
        },
        {
          id: "ciecy-u4-redox-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the reaction 2Na + Cl₂ → 2NaCl, identify which element is oxidised and which is reduced.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Na loses e⁻; Cl gains e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Na → Na⁺ loses electron (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cl₂ → 2Cl⁻ gains electrons (reduced).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Sodium is oxidised; chlorine is reduced.",
            commonErrors: ["Naming NaCl instead of the element changing."],
          },
        },
        {
          id: "ciecy-u4-redox-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many electrons does Fe²⁺ lose to become Fe³⁺?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fe ion",
                statement: "Fe²⁺ → Fe³⁺ + e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge difference.",
                working: "+2 \\to +3 = 1e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Answering 2 — charge changes by only 1."],
          },
        },
        {
          id: "ciecy-u4-redox-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the reaction 2Mg + O₂ → 2MgO, how many electrons does each oxygen atom gain?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons per O atom", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Oxide ion",
                statement: "O → O²⁻ gains 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "O (0) → O²⁻ (−2).",
                working: "0 \\to -2 = 2e^-",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each O gains 2 electrons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 4 — that's per O₂ molecule, not per atom.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify the oxidising agent and reducing agent in CH₄ + 2O₂ → CO₂ + 2H₂O.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox agents",
                statement: "Oxidised species reduces the other.",
              },
            ],
            steps: [
              {
                reasoning: "C in CH₄ gains oxygen → oxidised to CO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "O₂ loses oxygen → reduced to H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CH₄ = reducing agent; O₂ = oxidising agent.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "CH₄ is the reducing agent (carbon oxidised); O₂ is the oxidising agent (oxygen reduced).",
            commonErrors: [
              "Swapping agent/species — the agent causes the OTHER to change.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q10",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Analyse the reaction Fe₂O₃ + 3H₂ → 2Fe + 3H₂O in terms of oxygen transfer.",
          parts: [
            {
              label: "a",
              prompt: "Identify which species loses and which gains oxygen.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State which is oxidised and which is reduced.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Identify the oxidising and reducing agents.",
              marks: 2,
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
                reasoning: "Fe₂O₃ loses oxygen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "H₂ gains oxygen → H₂O.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Fe₂O₃ reduced; H₂ oxidised.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct pairing.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Fe₂O₃ oxidising agent; H₂ reducing agent.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) Fe₂O₃ loses O, H₂ gains O (b) Fe₂O₃ reduced, H₂ oxidised (c) Fe₂O₃ oxidising, H₂ reducing",
            commonErrors: [
              "In (b) saying Fe₂O₃ is oxidised — it loses oxygen so is reduced.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is the oxidising agent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zn" },
              { id: "b", text: "Zn²⁺" },
              { id: "c", text: "Cu²⁺" },
              { id: "d", text: "Cu" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidising agent",
                statement: "Species that is reduced.",
              },
            ],
            steps: [
              {
                reasoning: "Cu²⁺ → Cu is reduced.",
                working: "Cu^{2+} + 2e^- \\to Cu",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Cu²⁺",
            commonErrors: [
              "Choosing Zn — it's oxidised, so it's the reducing agent.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Classify the change Cu²⁺ + 2e⁻ → Cu as oxidation or reduction.",
          response: { type: "open" },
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
                reasoning: "Electrons on reactant side = gained.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Therefore reduction.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Reduction — Cu²⁺ gains electrons.",
            commonErrors: [
              "Calling it oxidation because charge decreases — check electrons.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a displacement reaction is always a redox reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement = redox",
                statement: "One metal loses e⁻, another gains e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "More reactive metal loses electrons (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less reactive metal ion gains electrons (reduced).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both oxidation and reduction occur.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude redox.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "In displacement, the more reactive metal loses electrons (oxidation) while the less reactive metal ion gains them (reduction) — so every displacement is redox.",
            commonErrors: ["Not mentioning both electron transfer directions."],
          },
        },
        {
          id: "ciecy-u4-redox-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "In the reaction MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O, chlorine is oxidised from −1 to 0. How many electrons does each Cl atom lose?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons per Cl", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Oxidation number",
                statement: "−1 → 0 means loss of 1e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Change in oxidation number = electrons.",
                working: "0 - (-1) = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each Cl loses 1 electron.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 1.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1",
            commonErrors: [
              "Answering 2 — two Cl atoms each lose 1 electron; the question asks per atom.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A species that is oxidised during a reaction acts as what?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Product only" },
              { id: "b", text: "Reducing agent" },
              { id: "c", text: "Catalyst" },
              { id: "d", text: "Oxidising agent" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reducing agent",
                statement: "Species that is oxidised.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{oxidised} \\to \\text{reducing agent}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Reducing agent",
            commonErrors: [
              "Swapping — oxidised species IS the reducing agent.",
            ],
          },
        },
        {
          id: "ciecy-u4-redox-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to identify oxidation and reduction in a chemical reaction.",
          parts: [
            {
              label: "a",
              prompt: "State two definitions of oxidation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State two definitions of reduction.",
              marks: 3,
            },
            { label: "c", prompt: "Apply OILRIG to Fe + S → FeS.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Identifying redox",
                statement: "e⁻ loss/gain, O/H transfer, OILRIG.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Loss of electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Gain of oxygen / loss of hydrogen.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Gain of electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Loss of oxygen / gain of hydrogen.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Fe → Fe²⁺ loses e⁻ (oxidised).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "S → S²⁻ gains e⁻ (reduced).",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) lose e⁻/gain O/lose H (b) gain e⁻/lose O/gain H (c) Fe oxidised, S reduced",
            commonErrors: ["In (c) saying S is oxidised — it gains electrons."],
          },
        },
      ],
    },
    {
      id: "ciecy-u4-half-equations",
      title: "Half-equations",
      skill: "Write and balance half-equations for oxidation and reduction.",
      lesson: {
        sections: [
          {
            heading: "Writing half-equations",
            figure: acctTable(
              ["Step", "Action"],
              [
                ["1", "Write the species on each side"],
                ["2", "Balance atoms (except O and H)"],
                ["3", "Balance O with H₂O, H with H⁺"],
                ["4", "Balance charge with electrons"],
              ],
              { caption: "Acidic conditions: use H⁺ and H₂O to balance." },
            ),
            body: "Show electron loss/gain for one species at a time.\n\nOxidation (lose e⁻): Mg → Mg²⁺ + 2e⁻\nReduction (gain e⁻): Cl₂ + 2e⁻ → 2Cl⁻\n\nBalance atoms first, then charge with electrons.",
          },
          {
            heading: "Examples",
            body: "Zn → Zn²⁺ + 2e⁻ (oxidation)\nCu²⁺ + 2e⁻ → Cu (reduction)\n2Cl⁻ → Cl₂ + 2e⁻ (oxidation, reversed)\nO₂ + 4e⁻ → 2O²⁻ (reduction)",
          },
          {
            heading: "Combining halves",
            figure: acctTable(
              ["Half-equation type", "Example"],
              [
                ["Oxidation (loss e⁻)", "$Zn \\rightarrow Zn^{2+} + 2e^-$"],
                ["Reduction (gain e⁻)", "$Cu^{2+} + 2e^- \\rightarrow Cu$"],
                ["Overall", "$Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu$"],
              ],
              {
                caption:
                  "Electrons must cancel — multiply halves so e⁻ counts match.",
              },
            ),
            body: "Multiply half-equations so electrons cancel, then add.\nZn → Zn²⁺ + 2e⁻\nCu²⁺ + 2e⁻ → Cu\nOverall: Zn + Cu²⁺ → Zn²⁺ + Cu",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write half-equations for Mg reacting with Cl₂.",
          figure: acctTable(
            ["Half", "Equation"],
            [
              ["Oxidation", "$Mg \\rightarrow Mg^{2+} + 2e^-$"],
              ["Reduction", "$Cl_2 + 2e^- \\rightarrow 2Cl^-$"],
            ],
            {
              caption:
                "Mg loses electrons (oxidised); Cl₂ gains them (reduced).",
            },
          ),
          solution:
            "Mg → Mg²⁺ + 2e⁻ (oxidation); Cl₂ + 2e⁻ → 2Cl⁻ (reduction). Overall: Mg + Cl₂ → MgCl₂.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-half-equations-q1",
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
          id: "ciecy-u4-half-equations-q2",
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
          id: "ciecy-u4-half-equations-q3",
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
          id: "ciecy-u4-half-equations-q4",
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
          id: "ciecy-u4-half-equations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a reduction half-equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2Cl⁻ → Cl₂ + 2e⁻" },
              { id: "b", text: "Cu²⁺ + 2e⁻ → Cu" },
              { id: "c", text: "Na → Na⁺ + e⁻" },
              { id: "d", text: "Zn → Zn²⁺ + 2e⁻" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reduction half-eqn",
                statement: "Electrons on reactant side.",
              },
            ],
            steps: [
              {
                reasoning: "e⁻ on left = gain = reduction.",
                working: "e^- \\text{ left}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Cu²⁺ + 2e⁻ → Cu",
            commonErrors: [
              "Picking one with e⁻ on the right — that's oxidation.",
            ],
          },
        },
        {
          id: "ciecy-u4-half-equations-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the oxidation half-equation for magnesium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Mg → Mg²⁺ + 2e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Mg loses 2 electrons.",
                working: "Mg \\to Mg^{2+} + 2e^-",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Charge balanced.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Mg → Mg²⁺ + 2e⁻",
            commonErrors: ["Writing Mg²⁺ + 2e⁻ → Mg — that's reduction."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Complete the half-equation: Al → Al³⁺ + ? e⁻. How many electrons?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Al oxidation",
                statement: "Al → Al³⁺ + 3e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Charge balance.",
                working: "0 \\to +3 = 3e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Answering 2 — Al³⁺ needs three electrons lost."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many electrons appear in the reduction half-equation O₂ + ? e⁻ → 2O²⁻?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Balance atoms then charge.",
              },
            ],
            steps: [
              {
                reasoning: "2 O²⁻ has charge −4.",
                working: "2 \\times (-2) = -4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Need 4 e⁻ on left to balance.",
                working: "O_2 + 4e^- \\to 2O^{2-}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: [
              "Answering 2 — each O²⁻ needs 2e⁻, two of them need 4.",
            ],
          },
        },
        {
          id: "ciecy-u4-half-equations-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the oxidation and reduction half-equations for the reaction 2Na + Cl₂ → 2NaCl.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Na→Na⁺+e⁻; Cl₂+2e⁻→2Cl⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Oxidation: Na → Na⁺ + e⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduction: Cl₂ + 2e⁻ → 2Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both balanced for atoms and charge.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both clearly.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Oxidation: Na → Na⁺ + e⁻; Reduction: Cl₂ + 2e⁻ → 2Cl⁻",
            commonErrors: [
              "Writing Cl₂ → 2Cl⁻ without electrons — charge unbalanced.",
            ],
          },
        },
        {
          id: "ciecy-u4-half-equations-q10",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe the method for writing balanced half-equations.",
          parts: [
            {
              label: "a",
              prompt: "State the steps for balancing atoms.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State how electrons are used to balance charge.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State which side electrons go on for oxidation and reduction.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Atoms first, then charge with e⁻.",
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
                reasoning: "Balance atom numbers first.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add e⁻ to make charges equal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Check total charge each side.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Oxidation: e⁻ on product side.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reduction: e⁻ on reactant side.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) atoms first (b) e⁻ balance charge (c) oxi: right, red: left",
            commonErrors: ["In (c) reversing electron sides."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In an oxidation half-equation, on which side of the arrow do electrons appear?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reactant side (left)" },
              { id: "b", text: "Either side" },
              { id: "c", text: "Product side (right)" },
              { id: "d", text: "They never appear" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Oxidation half-eqn",
                statement: "e⁻ lost → products.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "e^- \\text{ on right}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Product side (right)",
            commonErrors: ["Putting them left — that's reduction."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Write the reduction half-equation for hydrogen ions forming H₂ gas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "2H⁺ + 2e⁻ → H₂.",
              },
            ],
            steps: [
              {
                reasoning: "Balance H atoms: 2H⁺ → H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balance charge with 2e⁻ on left.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2H⁺ + 2e⁻ → H₂",
            commonErrors: ["Writing H⁺ + e⁻ → H — atoms unbalanced."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write the half-equations and overall equation for Zn + 2H⁺ → Zn²⁺ + H₂.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Zn→Zn²⁺+2e⁻; 2H⁺+2e⁻→H₂.",
              },
            ],
            steps: [
              {
                reasoning: "Oxidation: Zn → Zn²⁺ + 2e⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduction: 2H⁺ + 2e⁻ → H₂.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Add halves; e⁻ cancel.", marks: 1, markCode: "M" },
              {
                reasoning: "Overall equation correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Zn → Zn²⁺ + 2e⁻; 2H⁺ + 2e⁻ → H₂; overall Zn + 2H⁺ → Zn²⁺ + H₂",
            commonErrors: [
              "Not cancelling electrons — they must not appear in overall equation.",
            ],
          },
        },
        {
          id: "ciecy-u4-half-equations-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "When combining Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu, how many electrons must cancel?",
          response: {
            type: "numeric",
            parts: [{ label: "electrons", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Combining halves",
                statement: "Equal numbers of e⁻ cancel.",
              },
            ],
            steps: [
              {
                reasoning: "Both halves have 2 e⁻.",
                working: "2e^- \\text{ each}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "2 electrons cancel out.", marks: 1, markCode: "M" },
              { reasoning: "Answer 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 4 — only 2 e⁻ appear in each half; they cancel pairwise.",
            ],
          },
        },
        {
          id: "ciecy-u4-half-equations-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "To balance charge in a reduction half-equation, electrons are added to which side?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Both sides" },
              { id: "b", text: "Product side" },
              { id: "c", text: "Reactant side" },
              { id: "d", text: "Neither side" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Reduction: e⁻ on reactant side.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "e^- \\text{ left for reduction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Reactant side",
            commonErrors: ["Putting them on product side — that's oxidation."],
          },
        },
        {
          id: "ciecy-u4-half-equations-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to derive the overall equation from two half-equations.",
          parts: [
            {
              label: "a",
              prompt: "State how to write the oxidation half-equation.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State how to write the reduction half-equation.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how to combine them into the overall equation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equations",
                statement: "Balance atoms+charge; equalise and cancel e⁻.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Species → products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Balance atoms then charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "e⁻ on product side.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Species → products.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balance atoms then charge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "e⁻ on reactant side.",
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
                reasoning: "Check atoms and charge balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) atoms→charge→e⁻ right (b) atoms→charge→e⁻ left (c) equalise+cancel+check",
            commonErrors: ["Forgetting to check final equation is balanced."],
          },
        },
        {
          id: "ciecy-u4-redox-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a simple cell made from zinc and copper electrodes in copper(II) sulfate solution. The zinc electrode gradually dissolves while copper is deposited on the copper electrode. Explain these observations in terms of oxidation and reduction.",
          figure: simpleCellFigure({
            caption:
              "Zn/Cu cell: Zn oxidised at the anode; Cu²⁺ reduced at the cathode.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Redox in cells",
                statement:
                  "The more reactive metal is oxidised; ions of the less reactive metal are reduced at the other electrode.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zn is above Cu in the reactivity series → Zn is the stronger reducing agent.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Zn loses electrons: $Zn \\rightarrow Zn^{2+} + 2e^-$ — oxidation, so the zinc electrode dissolves.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Cu²⁺ gains electrons at the copper electrode: $Cu^{2+} + 2e^- \\rightarrow Cu$ — reduction.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Electrons flow through the external circuit from Zn to Cu → electrical current.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "Zinc is oxidised to Zn²⁺ (dissolves); Cu²⁺ is reduced to Cu metal which plates onto the copper electrode — a redox reaction driven by the reactivity difference.",
            commonErrors: [
              "Saying copper dissolves — it is deposited, not dissolved.",
              "Forgetting to balance charge/electrons in the half-equations.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u4-redox-notes",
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

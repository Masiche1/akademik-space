import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "ediaschem-u2-lesson-2-2",
  code: "2-2",
  title: "Redox Reactions",
  goal: "I CAN identify oxidation and reduction, assign oxidation states and balance redox equations.",
  standards: ["IC2 Inorganic and physical chemistry", "Redox"],
  vocabulary: [
    {
      term: "Oxidation",
      definition:
        "Loss of electrons or gain of oxygen; increase in oxidation state.",
    },
    {
      term: "Reduction",
      definition:
        "Gain of electrons or loss of oxygen; decrease in oxidation state.",
    },
    {
      term: "Oxidising agent",
      definition: "Substance that is reduced (accepts electrons).",
    },
    {
      term: "Disproportionation",
      definition: "Same element both oxidised and reduced in one reaction.",
    },
  ],
  concepts: [
    {
      id: "ediaschem-u2-redox-basic",
      title: "Oxidation, reduction and oxidation states",
      skill:
        "Define redox in terms of electron transfer and assign oxidation numbers.",
      lesson: {
        sections: [
          {
            heading: "Definitions",
            figure: processFigure(
              [
                { title: "Oxidation", subtitle: "loses electrons (OIL)", icon: "zap" },
                { title: "e⁻ transfer", subtitle: "electrons move species → species", icon: "arrow-right" },
                { title: "Reduction", subtitle: "gains electrons (RIG)", icon: "battery" },
              ],
              { layout: "cycle", loop: true, caption: "OIL RIG — oxidation and reduction always occur together." },
            ),
            body: "Oxidation = loss of electrons (OIL RIG). Reduction = gain of electrons. OIL RIG: Oxidation Is Loss, Reduction Is Gain. Both occur together in redox reactions — electrons transferred. Oxidising agent is reduced; reducing agent is oxidised.",
          },
          {
            heading: "Oxidation states",
            figure: acctTable(
              ["Species / ion", "Oxidation state rule"],
              [
                ["Element", "0"],
                ["Simple ion", "= ion charge"],
                ["Oxygen", "−2 (peroxides −1)"],
                ["Hydrogen", "+1 (metal hydrides −1)"],
                ["Fluorine", "−1"],
                ["Compound / polyatomic ion", "sum = 0 / = charge"],
              ],
              {
                title: "Oxidation state rules",
                caption: "E.g. KMnO₄: K +1, O −8 total → Mn = +7.",
              },
            ),
            body: "Rules: elements = 0; ions = charge; O = −2 (except peroxides −1); H = +1 (except metal hydrides −1); F = −1; sum in compound = 0, in ion = charge. E.g. in KMnO₄: K=+1, O=−2×4=−8, Mn=+7.",
          },
          {
            heading: "Identifying redox",
            figure: compareTables(
              {
                title: "Redox reactions",
                columns: ["Type", "Example"],
                rows: [
                  ["Displacement", "Zn + Cu²⁺ → Zn²⁺ + Cu"],
                  ["Metal extraction", "Fe₂O₃ + 3CO → 2Fe + 3CO₂"],
                  ["Corrosion", "4Fe + 3O₂ → 2Fe₂O₃"],
                  ["Respiration", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O"],
                ],
              },
              {
                title: "Non-redox reactions",
                columns: ["Type", "Example"],
                rows: [
                  ["Acid–base", "HCl + NaOH → NaCl + H₂O"],
                  ["Precipitation", "AgNO₃ + NaCl → AgCl + NaNO₃"],
                  ["Decomposition", "CaCO₃ → CaO + CO₂ (thermal only)"],
                ],
              },
              { caption: "Check oxidation states — a change means redox." },
            ),
            body: "Check oxidation states: increase = oxidation, decrease = reduction. Displacement reactions, metal extraction, rusting, respiration are redox. Non-redox: acid-base, precipitation, most decomposition.",
          },
        ],
        keyFormulas: [
          {
            name: "OIL RIG",
            statement: "Oxidation Is Loss, Reduction Is Gain",
          },
        ],
        workedExample: {
          problem: "Assign oxidation states to each element in Na₂Cr₂O₇.",
          figure: acctTable(
            ["Element", "Count", "Contribution"],
            [
              ["Na", "×2", "+2"],
              ["O", "×7", "−14"],
              ["Cr", "×2", "must total +12 → +6 each"],
            ],
            {
              title: "Working for Na₂Cr₂O₇",
              caption: "Sum of all oxidation states = 0 for a neutral compound.",
            },
          ),
          solution: "Na=+1 (×2=+2), O=−2 (×7=−14). Sum=0 → 2Cr = +12 → Cr=+6.",
        },
      },
      questions: [
        {
          id: "ediaschem-redox-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "OIL RIG stands for:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxidation Is Gain, Reduction Is Loss" },
              { id: "b", text: "Oxidation Involves Light" },
              { id: "c", text: "Oxidation Is Loss, Reduction Is Gain" },
              { id: "d", text: "Only Ionic Losses Gain" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "OIL RIG",
                statement: "Oxidation = electron loss.",
              },
            ],
            steps: [{ reasoning: "Direct mnemonic.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Oxidation Is Loss, Reduction Is Gain",
          },
        },
        {
          id: "ediaschem-redox-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Assign oxidation states to S in SO₂ and SO₄²⁻.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation states",
                statement: "O=−2; sum=0 or ion charge.",
              },
            ],
            steps: [
              {
                reasoning: "SO₂: S + 2(−2) = 0 → S = +4.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "SO₄²⁻: S + 4(−2) = −2 → S = +6.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "SO₂: S=+4; SO₄²⁻: S=+6",
            commonErrors: ["Forgetting ion charge."],
          },
        },
        {
          id: "ediaschem-redox-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Identify which species is oxidised and which is reduced in: Zn + Cu²⁺ → Zn²⁺ + Cu.",
          figure: acctTable(
            ["Species", "Oxidation state before", "After", "Change"],
            [
              ["Zn", "0", "+2", "oxidation"],
              ["Cu²⁺", "+2", "0", "reduction"],
            ],
            { title: "Oxidation-state changes" },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Zn: 0→+2 (oxidised); Cu: +2→0 (reduced).",
              },
            ],
            steps: [
              {
                reasoning: "Zn: oxidation state 0 → +2 (increase) = oxidation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cu²⁺: +2 → 0 (decrease) = reduction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn is reducing agent; Cu²⁺ is oxidising agent.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Electrons transferred Zn→Cu²⁺.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Zn oxidised, Cu²⁺ reduced",
            commonErrors: ["Reversing agent labels."],
          },
        },
        {
          id: "ediaschem-redox-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Explain oxidation and reduction in terms of electron transfer and oxygen transfer.",
          parts: [
            { label: "a", prompt: "Electron definitions.", marks: 4 },
            { label: "b", prompt: "Oxygen definitions.", marks: 3 },
            {
              label: "c",
              prompt: "Why both definitions are equivalent.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Redox",
                statement: "e⁻ loss/gain = O gain/loss.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Oxidation: loss of electrons (OIL).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reduction: gain of electrons (RIG).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Increase/decrease in oxidation state corresponds.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Both occur simultaneously.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Oxidation: gain of oxygen or loss of hydrogen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Reduction: loss of oxygen or gain of hydrogen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Example: CuO + H₂ → Cu + H₂O (Cu reduced, H oxidised).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Oxygen is electronegative — gains electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Gaining O = losing e⁻ = oxidation; losing O = gaining e⁻ = reduction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Definitions consistent.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "e⁻ transfer and O transfer are equivalent views",
            commonErrors: ["Treating them as different phenomena."],
          },
        },
      ],
    },
    {
      id: "ediaschem-u2-redox-equations",
      title: "Balancing redox equations",
      skill: "Balance half-equations and construct full ionic redox equations.",
      lesson: {
        sections: [
          {
            heading: "Half-equations",
            figure: processFigure(
              [
                { title: "Balance atoms", subtitle: "O with H₂O, H with H⁺", icon: "ruler" },
                { title: "Balance charge", subtitle: "add e⁻ to the correct side", icon: "zap" },
                { title: "Equalise e⁻", subtitle: "multiply half-equations", icon: "calculator" },
                { title: "Add halves", subtitle: "cancel spectator species", icon: "check-circle" },
              ],
              { caption: "Standard recipe for balancing ionic redox equations." },
            ),
            body: "Write oxidation and reduction separately. Balance atoms, then charge with e⁻. Oxidation: electrons on right; reduction: electrons on left. Multiply to equalise electrons; add.",
          },
          {
            heading: "Example",
            figure: compareTables(
              {
                title: "Oxidation half",
                columns: ["", ""],
                rows: [
                  ["Equation", "Zn → Zn²⁺ + 2e⁻"],
                  ["e⁻ side", "right (lost)"],
                  ["Charge check", "0 = +2 − 2"],
                ],
              },
              {
                title: "Reduction half",
                columns: ["", ""],
                rows: [
                  ["Equation", "Cu²⁺ + 2e⁻ → Cu"],
                  ["e⁻ side", "left (gained)"],
                  ["Charge check", "+2 − 2 = 0"],
                ],
              },
              { caption: "Equal electron counts → add the halves: Zn + Cu²⁺ → Zn²⁺ + Cu." },
            ),
            body: "Zn → Zn²⁺ + 2e⁻ (oxidation); Cu²⁺ + 2e⁻ → Cu (reduction). Combine: Zn + Cu²⁺ → Zn²⁺ + Cu.",
          },
          {
            heading: "Acidified KMnO₄",
            figure: processFigure(
              [
                { title: "MnO₄⁻ purple", subtitle: "Mn in +7 state", icon: "droplets" },
                { title: "+ 8H⁺ + 5e⁻", subtitle: "gains electrons in acid", icon: "zap" },
                { title: "Mn²⁺ colourless", subtitle: "purple colour lost", icon: "check-circle" },
              ],
              { caption: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O — the basis of permanganate titrations." },
            ),
            body: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (reduction). Used to oxidise Fe²⁺, C₂O₄²⁻, etc. MnO₄⁻ is purple — decolourised when reduced; used in titrations.",
          },
        ],
        keyFormulas: [
          {
            name: "Key formula",
            statement:
              "Balance atoms → balance charge with e⁻ → equalise e⁻ → add",
          },
        ],
        workedExample: {
          problem: "Balance: Fe²⁺ → Fe³⁺ and Cl₂ → 2Cl⁻.",
          figure: acctTable(
            ["Half-equation", "Electrons", "Multiplier"],
            [
              ["Fe²⁺ → Fe³⁺ + e⁻", "1 e⁻ lost", "×2"],
              ["Cl₂ + 2e⁻ → 2Cl⁻", "2 e⁻ gained", "×1"],
              ["2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻", "2 e⁻ each side", "combined"],
            ],
            { title: "Combining half-equations" },
          ),
          solution:
            "Fe²⁺ → Fe³⁺ + e⁻ (×2); Cl₂ + 2e⁻ → 2Cl⁻. Combined: 2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻.",
        },
      },
      questions: [
        {
          id: "ediaschem-half-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a reduction half-equation, electrons appear on which side?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Right" },
              { id: "b", text: "Neither" },
              { id: "c", text: "Left" },
              { id: "d", text: "Both" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reduction",
                statement: "Gains electrons — e⁻ on left.",
              },
            ],
            steps: [
              { reasoning: "Reduction gains e⁻.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(c)** Left",
          },
        },
        {
          id: "ediaschem-half-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the half-equation for the oxidation of Zn to Zn²⁺.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Atoms + charge balanced.",
              },
            ],
            steps: [
              { reasoning: "Zn → Zn²⁺.", marks: 1, markCode: "M" },
              {
                reasoning: "Add 2e⁻ to right to balance charge.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Zn → Zn²⁺ + 2e⁻.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Zn → Zn²⁺ + 2e⁻",
            commonErrors: ["Electrons on wrong side."],
          },
        },
        {
          id: "ediaschem-half-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Balance: MnO₄⁻ + H⁺ + e⁻ → Mn²⁺ + H₂O in acid solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Half-equation",
                statement: "Balance O with H₂O, H with H⁺, charge with e⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Balance O: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "O: 4 left = 4 right in H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "H: 8 left = 8 right in 4H₂O.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Charge: −1+8−5=+2 = +2 right. Balanced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O",
            commonErrors: ["Wrong H⁺ or e⁻ count."],
          },
        },
        {
          id: "ediaschem-half-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Balance the redox equation: Fe²⁺ + Cr₂O₇²⁻ + H⁺ → Fe³⁺ + Cr³⁺ + H₂O.",
          parts: [
            {
              label: "a",
              prompt: "Write the Fe²⁺ oxidation half-equation.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write the dichromate reduction half-equation.",
              marks: 4,
            },
            { label: "c", prompt: "Combine to full equation.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Redox balancing",
                statement: "Half-equations → combine.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Fe²⁺ → Fe³⁺ + e⁻ (×6 needed).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct half-equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balance Cr: 2 each side.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Balance O with 7H₂O; H with 14H⁺; charge with 6e⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Check charge: −2+14−6=+6 = 2(+3).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "6Fe²⁺ + Cr₂O₇²⁻ + 14H⁺ → 6Fe³⁺ + 2Cr³⁺ + 7H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Multiply Fe half-eq by 6, dichromate by 1.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Verify atoms and charge balance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Final balanced equation.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "6Fe²⁺ + Cr₂O₇²⁻ + 14H⁺ → 6Fe³⁺ + 2Cr³⁺ + 7H₂O",
            commonErrors: ["Not equalising electrons."],
          },
        },
        {
          id: "ediaschem-half-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives the half-equations for a redox reaction in acid. Study the figure and write the balanced overall ionic equation, including state symbols not required.",
          figure: acctTable(
            ["Half-equation", "Type", "Electrons"],
            [
              ["Fe²⁺ → Fe³⁺ + e⁻", "oxidation", "1 e⁻ lost"],
              ["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O", "reduction", "5 e⁻ gained"],
            ],
            {
              title: "Half-equations to combine",
              caption: "Electron counts must be equalised before adding.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Redox balancing",
                statement: "Multiply half-equations so electrons equalise, then add.",
              },
            ],
            steps: [
              {
                reasoning:
                  "LCM of 1 and 5 electrons is 5 → multiply the Fe half-equation by 5.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "5Fe²⁺ → 5Fe³⁺ + 5e⁻ combined with MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Overall: MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O — atoms and charge both balance.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Electrons cancel (spectator).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O",
            commonErrors: [
              "Multiplying the wrong half-equation or forgetting H⁺/H₂O.",
            ],
          },
        },
      ],
    },
  ],
};

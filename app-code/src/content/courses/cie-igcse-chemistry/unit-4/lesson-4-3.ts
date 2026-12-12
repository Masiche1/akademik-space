import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson143: Lesson = {
  id: "ciecy-u4-lesson-4-3",
  code: "4-3",
  title: "Oxidation Numbers and the Electrochemical Series",
  goal: "I CAN assign oxidation numbers and use the reactivity series to predict displacement reactions.",
  standards: ["0654 4.3"],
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
      id: "ciecy-u4-oxidation-numbers",
      title: "Oxidation numbers",
      skill: "Assign oxidation numbers to elements in compounds and ions.",
      lesson: {
        sections: [
          {
            heading: "Rules",
            figure: acctTable(
              ["Rule", "Example"],
              [
                ["Element = 0", "O₂, Fe, Na"],
                ["Group 1 = +1", "Na⁺, K⁺"],
                ["Group 2 = +2", "Mg²⁺, Ca²⁺"],
                ["Oxygen = −2 (except peroxides)", "H₂O"],
                ["Hydrogen = +1 (with non-metals)", "H₂O, HCl"],
                ["Sum = charge of ion/compound", "KMnO₄: +1+x−8=0 → x=+7"],
              ],
              {
                caption:
                  "Use the rules to solve for the unknown oxidation number.",
              },
            ),
            body: "1. Element: oxidation number = 0 (Na, O₂, Cl₂).\n2. Simple ion: oxidation number = charge (Na⁺=+1, Cl⁻=−1).\n3. Oxygen: −2 (except peroxides −1, OF₂ +2).\n4. Hydrogen: +1 (except metal hydrides −1).\n5. Group 1: +1; Group 2: +2; halogens: −1 (except with O).\n6. Sum of oxidation numbers = charge of species (0 for neutral).",
          },
          {
            heading: "Examples",
            body: "- H₂SO₄: H=+1×2, O=−2×4, S=? → +2−8+S=0 → S=+6\n- KMnO₄: K=+1, O=−2×4, Mn=? → +1−8+Mn=0 → Mn=+7\n- Cr₂O₇²⁻: 2Cr + 7(−2) = −2 → 2Cr = +12 → Cr=+6",
          },
          {
            heading: "Detecting redox",
            figure: acctTable(
              ["Observation", "Conclusion"],
              [
                ["Oxidation number increases", "Oxidation (loss of e⁻)"],
                ["Oxidation number decreases", "Reduction (gain of e⁻)"],
                ["Element → compound, or vice versa", "Likely redox"],
              ],
              {
                caption:
                  "Any change in oxidation number signals a redox reaction.",
              },
            ),
            body: "If oxidation number increases → oxidised; decreases → reduced. Change in oxidation number indicates redox.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Find the oxidation number of Mn in KMnO₄.",
          figure: acctTable(
            ["Step", "Calculation"],
            [
              ["K", "+1"],
              ["O₄", "$4 \\times (-2) = -8$"],
              ["Total", "0 (neutral) → Mn = +7"],
            ],
            { caption: "+1 + x + (−8) = 0 → x = +7." },
          ),
          solution: "K=+1, O₄=−8. Sum must be 0: +1 + Mn − 8 = 0 → Mn = +7.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-oxidation-numbers-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the oxidation number of oxygen in H₂O?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "+2" },
              { id: "c", text: "−1" },
              { id: "d", text: "−2" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** −2",
            commonErrors: ["−1 is peroxide only."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the oxidation number of sulfur in H₂SO₄?",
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
          id: "ciecy-u4-oxidation-numbers-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Assign oxidation numbers to all elements in KMnO₄.",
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
          id: "ciecy-u4-oxidation-numbers-q4",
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
          id: "ciecy-u4-oxidation-numbers-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the usual oxidation number of oxygen in a compound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-2$" },
              { id: "b", text: "$+2$" },
              { id: "c", text: "$0$" },
              { id: "d", text: "$-1$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Oxygen is usually $-2$ in compounds.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the rule.",
                working: "O = -2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $-2$",
            commonErrors: ["Using $-1$, which applies to peroxides."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the oxidation number of sulfur in $\\text{H}_2\\text{SO}_4$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement:
                  "Sum of oxidation numbers equals zero for a neutral compound.",
              },
            ],
            steps: [
              {
                reasoning: "Set $2(+1)+S+4(-2)=0$.",
                working: "2 - 8 + S = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve to get $S=+6$.",
                working: "S = +6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+6$",
            commonErrors: ["Forgetting oxygen contributes $-8$."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Assign oxidation numbers to chromium in $\\text{Cr}_2\\text{O}_7^{2-}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "Sum equals ion charge $-2$.",
              },
            ],
            steps: [
              {
                reasoning: "Oxygen total = $7 \\times (-2) = -14$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation: $2Cr - 14 = -2$.",
                working: "2Cr - 14 = -2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve $2Cr = +12$, so Cr = $+6$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Cr = $+6$",
            commonErrors: ["Setting sum to zero instead of $-2$."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is the oxidation number of an element in its standard state, such as $\\text{O}_2$ or $\\text{Fe}$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$" },
              { id: "b", text: "$+1$" },
              { id: "c", text: "$-1$" },
              { id: "d", text: "$+2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement:
                  "Elements in standard state have oxidation number zero.",
              },
            ],
            steps: [
              {
                reasoning: "Uncombined elements are zero.",
                working: "\\text{element} = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $0$",
            commonErrors: ["Assigning nonzero values to pure elements."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "What is the oxidation number of manganese in $\\text{KMnO}_4$?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 7, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "K=+1, O=-2; solve for Mn.",
              },
            ],
            steps: [
              {
                reasoning: "$+1 + Mn + 4(-2) = 0$.",
                working: "+1 + Mn - 8 = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$Mn = +7$.",
                working: "Mn = +7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+7$",
            commonErrors: ["Ignoring potassium's +1."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what oxidation and reduction mean in terms of oxidation numbers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Increase = oxidation; decrease = reduction.",
              },
            ],
            steps: [
              {
                reasoning: "Oxidation is an increase in oxidation number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It corresponds to loss of electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduction is a decrease in oxidation number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It corresponds to gain of electrons; both occur together in redox.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Oxidation is an increase in oxidation number (loss of electrons); reduction is a decrease (gain of electrons).",
            commonErrors: ["Reversing the definitions."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the oxidation number of the ion $\\text{Cl}^-$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$" },
              { id: "b", text: "$+1$" },
              { id: "c", text: "$-1$" },
              { id: "d", text: "$-2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Simple ions have oxidation number equal to charge.",
              },
            ],
            steps: [
              {
                reasoning: "Charge is $-1$.",
                working: "\\text{Cl}^- = -1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $-1$",
            commonErrors: ["Using $-2$ from oxygen rule."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "What is the oxidation number of nitrogen in $\\text{NH}_4^+$?",
          response: { type: "numeric", parts: [{ label: "a", answer: -3 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation number",
                statement: "Sum equals $+1$ for the ion.",
              },
            ],
            steps: [
              {
                reasoning: "$N + 4(+1) = +1$.",
                working: "N + 4 = +1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$N = -3$.",
                working: "N = -3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-3$",
            commonErrors: ["Setting sum to zero instead of +1."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Use oxidation numbers to show that $\\text{Zn} + \\text{Cu}^{2+} \\rightarrow \\text{Zn}^{2+} + \\text{Cu}$ is a redox reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Redox",
                statement: "Oxidation number changes identify redox.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Zn changes from $0$ to $+2$: oxidation number increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Zn is oxidised (loses electrons).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cu changes from $+2$ to $0$: oxidation number decreases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cu is reduced (gains electrons); reaction is redox.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Zn is oxidised $0 \\to +2$ and Cu$^{2+}$ is reduced $+2 \\to 0$, so it is a redox reaction.",
            commonErrors: ["Missing the charge on Cu²⁺."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For a neutral compound, what must the sum of oxidation numbers equal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$" },
              { id: "b", text: "$+1$" },
              { id: "c", text: "$-1$" },
              { id: "d", text: "The molar mass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement:
                  "Sum equals the overall charge; zero for neutral species.",
              },
            ],
            steps: [
              {
                reasoning: "Neutral species have zero charge.",
                working: "\\sum ox.no. = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $0$",
            commonErrors: ["Using ion charge for neutral compounds."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the oxidation number of chlorine in $\\text{Cl}_2$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 0 }] },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Oxidation numbers",
                statement: "Elemental form has oxidation number zero.",
              },
            ],
            steps: [
              {
                reasoning: "$\\text{Cl}_2$ is an element.",
                working: "\\text{Cl}_2 \\text{ element}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Oxidation number is $0$.",
                working: "ox.no. = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0$",
            commonErrors: ["Using $-1$ from chloride ion."],
          },
        },
        {
          id: "ciecy-u4-oxidation-numbers-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Assign oxidation numbers to all elements in $\\text{Na}_2\\text{Cr}_2\\text{O}_7$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Oxidation numbers",
                statement: "Na=+1, O=-2; solve for Cr.",
              },
            ],
            steps: [
              {
                reasoning: "Sodium = $+1$ each; oxygen = $-2$ each.",
                working: "Na=+1, O=-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equation: $2(+1)+2Cr+7(-2)=0$.",
                working: "2 + 2Cr - 14 = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve $2Cr = +12$, Cr = $+6$.",
                working: "Cr = +6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State all: Na +1, Cr +6, O -2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Na=+1, Cr=+6, O=-2",
            commonErrors: ["Forgetting two sodium atoms contribute +2."],
          },
        },
      ],
    },
    {
      id: "ciecy-u4-reactivity-series",
      title: "Reactivity series and displacement",
      skill:
        "Use the reactivity series to predict displacement reactions and electrode products.",
      lesson: {
        sections: [
          {
            heading: "The series",
            figure: acctTable(
              ["Reactivity", "Metals"],
              [
                ["High", "K, Na, Ca, Mg, Al"],
                ["Medium", "Zn, Fe, Sn, Pb"],
                ["Low", "Cu, Ag, Au"],
                ["Reference", "H (between Pb and Cu)"],
              ],
              {
                caption:
                  "More reactive = higher in the series = stronger reducing agent.",
              },
            ),
            body: "K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au\n\nMore reactive metals: lose electrons easily, stronger reducing agents, displace less reactive metals from solutions.",
          },
          {
            heading: "Displacement rules",
            figure: compareTables(
              {
                title: "Metal + acid",
                columns: ["", ""],
                rows: [
                  ["Condition", "Metal above H"],
                  ["Products", "Salt + H₂"],
                  ["Example", "Zn + H₂SO₄ → ZnSO₄ + H₂"],
                ],
              },
              {
                title: "Metal + salt solution",
                columns: ["", ""],
                rows: [
                  ["Condition", "Metal above the salt's metal"],
                  ["Products", "New salt + displaced metal"],
                  ["Example", "Zn + CuSO₄ → ZnSO₄ + Cu"],
                ],
              },
            ),
            body: "A metal displaces another from solution only if it is **more reactive** (higher in series).\n- Zn + CuSO₄ → ZnSO₄ + Cu ✓ (Zn above Cu)\n- Cu + ZnSO₄ → no reaction ✗ (Cu below Zn)\n- Metals above H react with acids → H₂; below H do not.",
          },
          {
            heading: "Uses",
            body: "Predicting whether reactions occur, extracting metals (electrolysis vs reduction), sacrificial protection (zinc on iron).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Will iron react with copper(II) sulfate solution?",
          figure: compareTables(
            {
              title: "Series position",
              columns: ["", ""],
              rows: [
                ["Fe", "Above Cu"],
                ["Cu", "Below Fe"],
              ],
            },
            {
              title: "Prediction",
              columns: ["", ""],
              rows: [
                ["More reactive?", "Yes — Fe displaces Cu"],
                ["Result", "FeSO₄ + Cu formed"],
              ],
            },
          ),
          solution:
            "Fe is above Cu in the series → yes: Fe + CuSO₄ → FeSO₄ + Cu.",
        },
      },
      questions: [
        {
          id: "ciecy-u4-reactivity-series-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which metal is most reactive: K, Na, Cu or Ag?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "K" },
              { id: "b", text: "Na" },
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
            finalAnswer: "**(a)** K",
            commonErrors: ["Heavy = more reactive misconception — K is top."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q2",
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
          id: "ciecy-u4-reactivity-series-q3",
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
          id: "ciecy-u4-reactivity-series-q4",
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
          id: "ciecy-u4-reactivity-series-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the reactivity series, which metal is more reactive: magnesium or copper?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are equal" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Magnesium" },
              { id: "d", text: "Cannot be compared" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Higher in the series means more reactive.",
              },
            ],
            steps: [
              {
                reasoning: "Mg is above Cu in the series.",
                working: "Mg > Cu",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Magnesium",
            commonErrors: [
              "Thinking copper is more reactive because it is denser.",
            ],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many electrons does a magnesium atom lose to form $\\text{Mg}^{2+}$?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion formation",
                statement: "Mg is in Group 2 and loses two outer electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Group 2 atoms have two outer electrons.",
                working: "\\text{Mg} \\to \\text{Mg}^{2+}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Losing two electrons gives charge $+2$.",
                working: "e^- \\text{ lost} = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ electrons",
            commonErrors: ["Answering one electron."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the rule for predicting whether one metal will displace another from a solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement:
                  "Only a more reactive metal displaces a less reactive metal from solution.",
              },
            ],
            steps: [
              {
                reasoning: "Compare positions in the reactivity series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The higher metal is more reactive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It can displace the lower metal from its salt solution; the reverse cannot occur.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A metal displaces another only if it is higher (more reactive) in the reactivity series and the reaction is in solution.",
            commonErrors: ["Saying any metal can displace any other."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which metal reacts with dilute hydrochloric acid to produce hydrogen gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gold" },
              { id: "b", text: "Copper" },
              { id: "c", text: "Silver" },
              { id: "d", text: "Zinc" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Acid reactions",
                statement: "Metals above hydrogen react with dilute acids.",
              },
            ],
            steps: [
              {
                reasoning: "Zn is above H in the series.",
                working: "Zn > H",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Zinc",
            commonErrors: ["Choosing copper, which is below hydrogen."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In the series K, Na, Ca, Mg, Al, Zn, Fe, Pb, H, Cu, Ag, Au, how many metals are more reactive than hydrogen?",
          response: { type: "numeric", parts: [{ label: "a", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Metals before H are more reactive than hydrogen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count metals before H: K, Na, Ca, Mg, Al, Zn, Fe, Pb.",
                working: "8 \\text{ metals}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total is eight.",
                working: "8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$ metals",
            commonErrors: ["Including copper or silver."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Predict and explain whether iron reacts with copper(II) sulfate solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement: "Fe is above Cu, so it displaces copper.",
              },
            ],
            steps: [
              {
                reasoning: "Locate Fe and Cu in the reactivity series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fe is more reactive than Cu.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equation: $\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}$.",
                working: "Fe + CuSO_4 \\to FeSO_4 + Cu",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Copper metal is deposited and solution colour fades.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Yes — Fe + CuSO₄ → FeSO₄ + Cu; iron is more reactive and displaces copper.",
            commonErrors: ["Writing Cu + FeSO₄ as the reaction."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is zinc often attached to iron to protect it from rusting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zinc makes iron magnetic" },
              {
                id: "b",
                text: "Zinc is more reactive and corrodes preferentially",
              },
              { id: "c", text: "Zinc stops all oxygen reaching iron" },
              { id: "d", text: "Zinc is less reactive than iron" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Sacrificial protection",
                statement:
                  "A more reactive metal corrodes instead of the protected metal.",
              },
            ],
            steps: [
              {
                reasoning: "Zn is above Fe, so it oxidises preferentially.",
                working: "Zn > Fe",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Zinc is more reactive and corrodes preferentially",
            commonErrors: ["Saying zinc is less reactive."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many of the metals silver and gold are below copper in the reactivity series?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement: "Order near the bottom is Cu > Ag > Au.",
              },
            ],
            steps: [
              {
                reasoning: "Both Ag and Au are below Cu.",
                working: "Cu > Ag > Au",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Count = 2.",
                working: "2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2$ metals",
            commonErrors: ["Including copper itself."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why copper does not react with zinc sulfate solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Displacement",
                statement:
                  "Less reactive metal cannot displace a more reactive metal.",
              },
            ],
            steps: [
              {
                reasoning: "Cu is below Zn in the reactivity series.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cu is less reactive than Zn.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Displacement requires the added metal to be more reactive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore no reaction occurs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Copper is below zinc, so it cannot displace zinc from solution; no reaction occurs.",
            commonErrors: ["Predicting copper metal forms anyway."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which method is used to extract very reactive metals such as aluminium from their ores?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electrolysis" },
              { id: "b", text: "Filtration" },
              { id: "c", text: "Heating with carbon" },
              { id: "d", text: "Displacement by iron" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Metal extraction",
                statement:
                  "Very reactive metals are extracted by electrolysis.",
              },
            ],
            steps: [
              {
                reasoning: "Al is high in the series.",
                working: "Al \\to \\text{electrolysis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Electrolysis",
            commonErrors: ["Choosing displacement for a metal above carbon."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A metal atom loses two electrons to form an ion. What is the charge on the ion?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "+" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion charge",
                statement: "Losing two electrons gives $+2$.",
              },
            ],
            steps: [
              {
                reasoning: "Each lost electron adds $+1$.",
                working: "2 \\times (+1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Charge = $+2$.",
                working: "q = +2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$+2$",
            commonErrors: ["Giving $-2$."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the reactions of magnesium and zinc with dilute hydrochloric acid.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Acid reactions",
                statement: "Both are above H but Mg is more reactive.",
              },
            ],
            steps: [
              {
                reasoning: "Both Mg and Zn are above hydrogen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both react with dilute HCl to form salt and H₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mg is higher than Zn, so it is more reactive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Mg typically reacts faster/more vigorously than Zn.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Both react with dilute HCl producing H₂; magnesium is more reactive and reacts more vigorously than zinc.",
            commonErrors: ["Saying zinc does not react with acid."],
          },
        },
        {
          id: "ciecy-u4-reactivity-series-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows part of the reactivity series. Metal X is placed between zinc and iron. Predict, with reasons, whether X will: (a) react with dilute hydrochloric acid; (b) displace zinc from zinc sulfate solution.",
          figure: acctTable(
            ["Reactivity (high → low)", ""],
            [
              ["K, Na, Ca, Mg, Al, Zn", ""],
              ["X (between Zn and Fe)", ""],
              ["Fe, Pb, H, Cu, Ag, Au", ""],
            ],
            { caption: "Use positions in the series to predict reactions." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reactivity series",
                statement:
                  "A metal displaces any metal below it and any metal above H displaces hydrogen from acids.",
              },
            ],
            steps: [
              {
                reasoning:
                  "X is above H in the series → it will react with dilute HCl to give a salt and hydrogen.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "X is below Zn → zinc is more reactive → X cannot displace Zn from ZnSO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Overall: reacts with acid (yes), displaces zinc (no).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Yes — X is above H so it reacts with HCl releasing H₂. (b) No — Zn is above X, so Zn is more reactive and X cannot displace it.",
            commonErrors: [
              "Predicting displacement backwards — the MORE reactive metal displaces the LESS reactive one.",
              "Forgetting the H reference point for acid reactions.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u4-series-notes",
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

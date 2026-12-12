import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson1112: Lesson = {
  id: "olchem-u11-lesson-11-2",
  code: "11-2",
  title: "Flame Tests and Qualitative Analysis",
  goal: "I CAN identify metal ions by flame colour and describe systematic qualitative analysis.",
  standards: ["5070 11.2"],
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
      id: "olchem-u11-flame-tests",
      title: "Flame tests",
      skill: "Identify metal cations by flame colour.",
      lesson: {
        sections: [
          {
            heading: "Flame colours",
            figure: acctTable(
              ["Ion", "Flame colour"],
              [
                ["Li⁺", "red"],
                ["Na⁺", "golden yellow"],
                ["K⁺", "lilac"],
                ["Ca²⁺", "orange-red (brick)"],
                ["Cu²⁺", "blue-green"],
                ["Ba²⁺", "green"],
              ],
              {
                caption:
                  "Each metal ion gives a characteristic flame colour — the basis of flame tests.",
              },
            ),
            body: "| Ion | Flame colour |\n|---|---|\n| Li⁺ | red |\n| Na⁺ | golden yellow |\n| K⁺ | lilac |\n| Ca²⁺ | orange-red (brick) |\n| Cu²⁺ | blue-green |\n| Ba²⁺ | green |",
          },
          {
            heading: "Method",
            figure: processFigure(
              [
                {
                  title: "Clean wire",
                  subtitle: "nichrome wire in HCl removes contamination",
                  icon: "flask",
                },
                {
                  title: "Dip in sample",
                  subtitle: "moistened wire picks up compound",
                  icon: "droplets",
                },
                {
                  title: "Blue flame",
                  subtitle: "hold in roaring Bunsen flame",
                  icon: "thermometer",
                },
                {
                  title: "Observe colour",
                  subtitle: "cobalt glass for K⁺ if Na⁺ present",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption: "Standard flame test procedure.",
              },
            ),
            body: "Clean nichrome wire in HCl → dip in sample → hold in blue Bunsen flame → observe colour. Sodium masks other colours — view through blue cobalt glass for K⁺.",
          },
          {
            heading: "Limitations",
            figure: acctTable(
              ["Limitation", "Consequence", "Workaround"],
              [
                [
                  "Only metal cations",
                  "anions give no flame colour",
                  "use precipitation tests instead",
                ],
                [
                  "Mixtures confuse colours",
                  "one colour may mask another",
                  "blue cobalt glass for K⁺",
                ],
                [
                  "Similar colours",
                  "Ca²⁺ vs Li⁺ both reddish",
                  "confirm with another test",
                ],
              ],
              {
                caption:
                  "Flame tests are a screening tool — confirm ambiguous results with other tests.",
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
              ["red", "Li⁺"],
              ["golden yellow", "Na⁺"],
              ["lilac", "K⁺"],
              ["blue-green", "Cu²⁺"],
              ["green", "Ba²⁺"],
            ],
            {
              caption: "Lilac is the characteristic colour of potassium ions.",
            },
          ),
          solution: "Potassium (K⁺) — lilac is characteristic of K⁺.",
        },
      },
      questions: [
        {
          id: "olchem-u11-flame-tests-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does sodium give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Golden yellow" },
              { id: "b", text: "Green" },
              { id: "c", text: "Red" },
              { id: "d", text: "Lilac" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Golden yellow",
            commonErrors: ["Confusing with K⁺ lilac."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q2",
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
          id: "olchem-u11-flame-tests-q3",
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
          id: "olchem-u11-flame-tests-q4",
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
          id: "olchem-u11-flame-tests-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does copper(II) (Cu²⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Red" },
              { id: "b", text: "Blue-green" },
              { id: "c", text: "Golden yellow" },
              { id: "d", text: "Lilac" },
            ],
            correctChoiceId: "b",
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
                working: "\\text{blue-green}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Blue-green",
            commonErrors: ["Confusing with Ca²⁺ brick red."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What flame colour does calcium (Ca²⁺) give?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Orange-red (brick)" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "Green" },
              { id: "d", text: "Crimson red" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ca²⁺ flame",
                statement: "Orange-red/brick red.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{brick red}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Orange-red (brick)",
            commonErrors: ["Li⁺ is crimson red — similar but distinct."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many different metal ions are listed in the flame colour table (Li⁺, Na⁺, K⁺, Ca²⁺, Cu²⁺, Ba²⁺)?",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame tests",
                statement: "Six cations have characteristic flame colours.",
              },
            ],
            steps: [
              {
                reasoning: "Count the ions in the table.",
                working: "6",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Miscounting the table entries."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the nichrome wire cleaned in hydrochloric acid before each flame test?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test method",
                statement: "Clean wire removes contaminating ions.",
              },
            ],
            steps: [
              {
                reasoning: "Previous samples leave residue on the wire.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cleaning ensures only the new sample colours the flame.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Cleaning removes traces of previous samples so the observed flame colour comes only from the new sample.",
            commonErrors: [
              "Saying it's to 'disinfect' — it's about contamination.",
            ],
          },
        },
        {
          id: "olchem-u11-flame-tests-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which ion's intense flame colour can mask other colours in a mixture?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ba²⁺" },
              { id: "b", text: "Li⁺" },
              { id: "c", text: "K⁺" },
              { id: "d", text: "Na⁺" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sodium masking",
                statement:
                  "Na⁺ golden yellow is intense and masks other colours.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Na}^+ \\text{ masks}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Na⁺",
            commonErrors: [
              "Cobalt glass is used specifically because of sodium.",
            ],
          },
        },
        {
          id: "olchem-u11-flame-tests-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two limitations of flame tests.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flame test limitations",
                statement: "Only cations; mixtures confuse colours.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only works for metal cations — anions and molecular compounds give no colour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mixtures can give confused/mixed colours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Some colours are similar (Ca²⁺ vs Li⁺), hard to distinguish.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two valid limitations stated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Only works for metal cations; mixtures give mixed colours; some colours (e.g. Ca²⁺ and Li⁺ reds) are hard to tell apart.",
            commonErrors: ["Listing only one limitation."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does blue cobalt glass do during a flame test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cools the sample" },
              { id: "b", text: "Makes the flame burn blue" },
              { id: "c", text: "Magnifies the flame" },
              { id: "d", text: "Filters out the yellow light from sodium" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cobalt glass",
                statement: "Absorbs yellow Na⁺ light to reveal K⁺ lilac.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{filters yellow}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Filters out the yellow light from sodium",
            commonErrors: [
              "It doesn't change the flame — it filters the light seen.",
            ],
          },
        },
        {
          id: "olchem-u11-flame-tests-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many of the ions in the flame table (Li⁺, Na⁺, K⁺, Ca²⁺, Cu²⁺, Ba²⁺) give a green flame?",
          response: { type: "numeric", parts: [{ label: "a", answer: 1 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Flame tests",
                statement: "Only Ba²⁺ gives green.",
              },
            ],
            steps: [
              {
                reasoning: "Ba²⁺ = green; count = 1.",
                working: "\\text{Ba}^{2+}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["Confusing blue-green (Cu²⁺) with green (Ba²⁺)."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the flame colour of K⁺ and explain why cobalt glass may be needed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "K⁺ flame",
                statement: "Lilac; masked by Na⁺ yellow.",
              },
            ],
            steps: [
              { reasoning: "K⁺ gives lilac flame.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Sodium impurities mask it — cobalt glass filters yellow.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "K⁺ gives a lilac flame; if sodium is present its intense yellow masks the lilac, so blue cobalt glass is used to filter the yellow light.",
            commonErrors: ["Forgetting the masking reason for cobalt glass."],
          },
        },
        {
          id: "olchem-u11-flame-tests-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a flame test can only identify metal cations.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Flame test principle",
                statement:
                  "Metal cations emit characteristic colours when heated.",
              },
            ],
            steps: [
              {
                reasoning: "Heating excites electrons in metal atoms/ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Electrons fall back emitting specific wavelengths → colour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only certain metal ions have these characteristic electron transitions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Anions/molecular compounds don't give these colours.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metal cations emit characteristic colours when heated because their electrons absorb and re-emit specific wavelengths; anions and molecular compounds lack these transitions, so only metal cations are identified.",
            commonErrors: [
              "Saying 'the flame colours the metal' — electrons emit the light.",
            ],
          },
        },
        {
          id: "olchem-u11-flame-tests-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A white solid contains an unknown metal cation.",
          parts: [
            {
              label: "a",
              prompt: "Describe how to perform a flame test on it.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State three possible flame colours and the ions they indicate.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how to confirm a potassium result if sodium is also present.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flame test",
                statement: "Clean wire → sample → flame → observe colour.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Clean nichrome wire in HCl.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Dip in solid/moistened sample.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Hold in blue Bunsen flame, observe.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Any three correct pairs, e.g. Na⁺ yellow, K⁺ lilac, Ca²⁺ brick red.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Three pairs complete.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "View through blue cobalt glass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Lilac visible → K⁺ confirmed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) clean→dip→flame (b) any 3 pairs (c) cobalt glass→lilac",
            commonErrors: [
              "In (c) forgetting cobalt glass filters sodium yellow.",
            ],
          },
        },
        {
          id: "olchem-u11-flame-tests-q16",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe a confirmatory test for potassium ions when sodium is also present in the sample.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "K⁺ confirmation",
                statement: "Cobalt glass filters Na⁺ yellow.",
              },
            ],
            steps: [
              {
                reasoning: "Perform flame test as usual.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "View flame through blue cobalt glass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lilac colour confirms K⁺.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "View the flame through blue cobalt glass — it absorbs the intense yellow sodium light, revealing the lilac potassium colour if K⁺ is present.",
            commonErrors: [
              "Saying cobalt glass 'creates' lilac — it only filters.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u11-qualitative",
      title: "Qualitative analysis scheme",
      skill: "Describe systematic identification of cations and anions.",
      lesson: {
        sections: [
          {
            heading: "Cation analysis",
            figure: compareTables(
              {
                title: "White precipitate with NaOH",
                columns: ["Ion", "In excess NaOH"],
                rows: [
                  ["Al³⁺", "dissolves (amphoteric)"],
                  ["Zn²⁺", "dissolves (amphoteric)"],
                  ["Pb²⁺", "does NOT dissolve"],
                  ["Ca²⁺ / Mg²⁺", "insoluble — different group"],
                ],
              },
              {
                title: "Coloured precipitates",
                columns: ["Ion", "Precipitate"],
                rows: [
                  ["Cu²⁺", "blue"],
                  ["Fe²⁺", "green → brown in air"],
                  ["Fe³⁺", "orange/brown"],
                ],
              },
              {
                caption:
                  "NaOH splits cations into groups by precipitate colour and solubility in excess.",
              },
            ),
            body: "Add NaOH(aq):\n- Group I: Al³⁺, Zn²⁺, Pb²⁺ → white ppt, dissolves in excess (Al, Zn)\n- Group II: Cu²⁺ → blue ppt; Fe²⁺ → green; Fe³⁺ → orange\n- Group III: Ca²⁺, Mg²⁺ → white ppt insoluble",
          },
          {
            heading: "Anion analysis",
            figure: acctTable(
              ["Ion", "Reagent", "Positive result"],
              [
                ["Cl⁻", "HNO₃ + AgNO₃", "white AgCl precipitate"],
                ["SO₄²⁻", "BaCl₂", "white BaSO₄ — insoluble in HCl"],
                [
                  "CO₃²⁻",
                  "dilute acid",
                  "effervescence — CO₂ turns limewater cloudy",
                ],
              ],
              {
                caption:
                  "Order matters — test carbonate first before acidifying.",
              },
            ),
            body: "- Cl⁻: HNO₃ + AgNO₃ → white ppt AgCl\n- SO₄²⁻: BaCl₂ → white ppt BaSO₄ (insoluble in HCl)\n- CO₃²⁻: acid → effervescence CO₂ (limewater cloudy)",
          },
          {
            heading: "Confirmatory tests",
            figure: processFigure(
              [
                {
                  title: "Initial group test",
                  subtitle: "e.g. white ppt with NaOH",
                  icon: "flask",
                },
                {
                  title: "Several ions possible",
                  subtitle: "Al³⁺, Zn²⁺, Pb²⁺",
                  icon: "repeat",
                },
                {
                  title: "Specific reagent",
                  subtitle: "excess NaOH, then confirm individually",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Qualitative analysis: narrow down group, then confirm the exact ion.",
              },
            ),
            body: "Initial group → specific reagent confirms. E.g. white ppt + NaOH could be Al/Zn/Pb — add more NaOH: Al/Zn dissolve, Pb doesn't.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A white precipitate forms with NaOH but dissolves in excess NaOH. Which ions possible?",
          figure: acctTable(
            ["Ion", "NaOH precipitate", "In excess NaOH"],
            [
              ["Al³⁺", "white", "dissolves"],
              ["Zn²⁺", "white", "dissolves"],
              ["Pb²⁺", "white", "does NOT dissolve"],
            ],
            {
              caption:
                "White ppt soluble in excess → Al³⁺ or Zn²⁺ (amphoteric hydroxides).",
            },
          ),
          solution:
            "Al³⁺ or Zn²⁺ — both form white hydroxide precipitates soluble in excess NaOH (amphoteric).",
        },
      },
      questions: [
        {
          id: "olchem-u11-qualitative-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What reagent tests for chloride ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "AgNO₃" },
              { id: "b", text: "BaCl₂" },
              { id: "c", text: "NaOH" },
              { id: "d", text: "Limewater" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** AgNO₃",
            commonErrors: ["BaCl₂ tests SO₄²⁻."],
          },
        },
        {
          id: "olchem-u11-qualitative-q2",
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
          id: "olchem-u11-qualitative-q3",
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
          id: "olchem-u11-qualitative-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe how to identify an unknown cation using NaOH.",
          figure: acctTable(
            ["Observation with NaOH(aq)", "Possible ion(s)"],
            [
              ["Blue precipitate", "Cu²⁺"],
              ["Green → brown precipitate", "Fe²⁺"],
              ["Orange/brown precipitate", "Fe³⁺"],
              ["White ppt soluble in excess", "Al³⁺ or Zn²⁺"],
              ["White ppt insoluble in excess", "Ca²⁺ or Mg²⁺"],
            ],
            {
              caption:
                "NaOH separates cations into groups by precipitate colour and excess solubility.",
            },
          ),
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
          id: "olchem-u11-qualitative-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which reagent is used to test for sulfate ions?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Limewater" },
              { id: "b", text: "BaCl₂" },
              { id: "c", text: "NaOH" },
              { id: "d", text: "AgNO₃" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white BaSO₄.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{BaCl}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** BaCl₂",
            commonErrors: ["AgNO₃ tests halides."],
          },
        },
        {
          id: "olchem-u11-qualitative-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What colour is the precipitate of AgCl?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "White" },
              { id: "b", text: "Yellow" },
              { id: "c", text: "Orange" },
              { id: "d", text: "Cream" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "AgCl",
                statement: "White precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{AgCl white}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** White",
            commonErrors: ["Cream is AgBr; yellow is AgI."],
          },
        },
        {
          id: "olchem-u11-qualitative-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many of the halide ions Cl⁻, Br⁻, I⁻ give a COLOURED (cream or yellow) precipitate with AgNO₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Silver halides",
                statement: "AgBr cream, AgI yellow — coloured; AgCl white.",
              },
            ],
            steps: [
              {
                reasoning: "Br⁻ and I⁻ = 2.",
                working: "2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["AgCl is white, not coloured."],
          },
        },
        {
          id: "olchem-u11-qualitative-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the test for carbonate ions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "CO₃²⁻ test",
                statement: "Dilute acid → CO₂; confirm with limewater.",
              },
            ],
            steps: [
              {
                reasoning: "Add dilute acid — effervescence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pass gas through limewater — turns milky (CO₂).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add dilute acid; effervescence occurs. Bubble the gas through limewater — it turns milky, confirming CO₂ and hence carbonate ions.",
            commonErrors: ["Not confirming the gas is CO₂."],
          },
        },
        {
          id: "olchem-u11-qualitative-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A white precipitate forms with NaOH that does NOT dissolve in excess NaOH. Which ion is most likely?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Pb²⁺" },
              { id: "b", text: "Cu²⁺" },
              { id: "c", text: "Zn²⁺" },
              { id: "d", text: "Al³⁺" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pb²⁺ test",
                statement: "White ppt insoluble in excess NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Pb}^{2+}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Pb²⁺",
            commonErrors: ["Al³⁺ and Zn²⁺ dissolve in excess NaOH."],
          },
        },
        {
          id: "olchem-u11-qualitative-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why Al³⁺ and Zn²⁺ give white precipitates with NaOH that dissolve in excess NaOH, while Pb²⁺ does not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Amphoteric hydroxides",
                statement:
                  "Al(OH)₃ and Zn(OH)₂ are amphoteric — dissolve in excess NaOH.",
              },
            ],
            steps: [
              {
                reasoning: "NaOH first forms insoluble hydroxide precipitates.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Al(OH)₃ and Zn(OH)₂ are amphoteric — react with excess NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They form soluble complexes like [Al(OH)₄]⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pb(OH)₂ is not amphoteric — stays insoluble.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Al(OH)₃ and Zn(OH)₂ are amphoteric hydroxides that dissolve in excess NaOH forming soluble complexes; Pb(OH)₂ is not amphoteric so its precipitate remains.",
            commonErrors: [
              "Saying all white precipitates dissolve — Pb²⁺ doesn't.",
            ],
          },
        },
        {
          id: "olchem-u11-qualitative-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What precipitate does Fe²⁺ give with NaOH?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Orange" },
              { id: "b", text: "Green" },
              { id: "c", text: "White" },
              { id: "d", text: "Pale blue" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fe²⁺ test",
                statement: "Green precipitate.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Fe}^{2+} \\to \\text{green}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Green",
            commonErrors: ["Orange is Fe³⁺."],
          },
        },
        {
          id: "olchem-u11-qualitative-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many of the cations Cu²⁺, Fe²⁺, Fe³⁺, Ca²⁺, Al³⁺ give a white precipitate with NaOH?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NaOH tests",
                statement: "Ca²⁺ and Al³⁺ give white precipitates.",
              },
            ],
            steps: [
              {
                reasoning: "Ca²⁺ and Al³⁺ = 2.",
                working: "2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Including Cu²⁺/Fe²⁺/Fe³⁺ — those are coloured."],
          },
        },
        {
          id: "olchem-u11-qualitative-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the test for sulfate ions, including why acidification may be needed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SO₄²⁻ test",
                statement: "BaCl₂ → white BaSO₄, insoluble in acid.",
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
                reasoning:
                  "BaSO₄ is insoluble in dilute acid — confirms sulfate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Add BaCl₂ — white BaSO₄ precipitate forms; it is insoluble in dilute acid, distinguishing it from other white precipitates.",
            commonErrors: [
              "Forgetting BaSO₄ is acid-insoluble (unlike BaCO₃).",
            ],
          },
        },
        {
          id: "olchem-u11-qualitative-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How would you distinguish between Al³⁺ and Zn²⁺ ions, both of which give white precipitates soluble in excess NaOH?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Al³⁺ vs Zn²⁺",
                statement:
                  "Use further confirmatory tests — e.g. different solubility or other reagents.",
              },
            ],
            steps: [
              {
                reasoning: "Both give white ppt soluble in excess NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "NaOH test alone cannot distinguish them.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Use confirmatory tests (e.g. different behaviour with other reagents).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State conclusion.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The NaOH test cannot distinguish them; further confirmatory tests (e.g. adding other reagents or comparing solubility behaviour) are needed to identify Al³⁺ versus Zn²⁺.",
            commonErrors: ["Claiming NaOH alone distinguishes them."],
          },
        },
        {
          id: "olchem-u11-qualitative-q15",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "An unknown solution contains one of: Ca²⁺, Cu²⁺, Fe³⁺, Al³⁺.",
          parts: [
            {
              label: "a",
              prompt: "Describe the initial NaOH test and its observations.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Describe how to distinguish between the white-precipitate ions.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cation scheme",
                statement: "NaOH → colour/group; excess NaOH → solubility.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add NaOH dropwise.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Cu²⁺ blue, Fe³⁺ orange, Ca²⁺/Al³⁺ white.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Add excess NaOH.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Al³⁺ ppt dissolves; Ca²⁺ stays.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "White ppt could be Ca²⁺ or Al³⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Add excess NaOH — Al³⁺ dissolves, Ca²⁺ does not.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Further confirmatory test if needed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Conclude identification.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) NaOH→colour; excess→solubility (b) excess NaOH: Al dissolves, Ca stays",
            commonErrors: ["In (b) not adding excess NaOH."],
          },
        },
        {
          id: "olchem-u11-qualitative-q16",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the sequence of tests to identify Cl⁻, SO₄²⁻ and CO₃²⁻ in a single unknown solution.",
          figure: processFigure(
            [
              {
                title: "1. Dilute acid",
                subtitle: "effervescence → CO₃²⁻ present",
                icon: "flask",
              },
              {
                title: "2. HNO₃ + AgNO₃",
                subtitle: "white ppt → Cl⁻",
                icon: "droplets",
              },
              {
                title: "3. BaCl₂",
                subtitle: "white ppt → SO₄²⁻",
                icon: "check-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "Test carbonate FIRST — acid added later would interfere.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Anion scheme",
                statement:
                  "CO₃²⁻ acid test; then AgNO₃ for Cl⁻; BaCl₂ for SO₄²⁻.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add dilute acid first — effervescence indicates CO₃²⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Then acidify with HNO₃ and add AgNO₃ — white ppt = Cl⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add BaCl₂ — white ppt = SO₄²⁻.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Test for carbonate first with dilute acid (effervescence); then acidify with HNO₃ and add AgNO₃ for Cl⁻ (white ppt); add BaCl₂ for SO₄²⁻ (white ppt).",
            commonErrors: [
              "Testing carbonate last — acid would interfere with other tests.",
            ],
          },
        },
        {
          id: "cieolc-u11-qualitative-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student tests an unknown solution for sulfate by adding $20.0$ cm³ of $0.150$ mol/dm³ BaCl₂ solution to excess Na₂SO₄. The reaction $BaCl_2 + Na_2SO_4 \\rightarrow BaSO_4 + 2NaCl$ goes to completion (Mr BaSO₄ = 233, Mr SO₄²⁻ = 96). (a) Calculate the moles of BaCl₂ used. (b) Calculate the moles of BaSO₄ precipitated. (c) Calculate the mass of BaSO₄ formed. (d) Calculate the mass of sulfate ions in the precipitate.",
          figure: acctTable(
            ["Species", "Formula", "Mr / g mol⁻¹", "Mole ratio"],
            [
              ["Barium chloride", "BaCl₂", "208", "1 : 1 : 1"],
              ["Sodium sulfate", "Na₂SO₄", "142", "1 per BaCl₂"],
              ["Barium sulfate", "BaSO₄", "233", "1 per BaCl₂"],
            ],
            {
              title: "Sulfate test data",
              caption:
                "The precipitation is 1 : 1 — moles of BaSO₄ equal moles of BaCl₂ added.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.003 },
              { label: "b", answer: 0.003 },
              { label: "c", answer: 0.699, unit: "g" },
              { label: "d", answer: 0.288, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Precipitation stoichiometry",
                statement: "n = c × V; BaCl₂ + Na₂SO₄ → BaSO₄ is 1 : 1 : 1.",
              },
            ],
            steps: [
              {
                reasoning: "n(BaCl₂) = 0.150 × 0.0200.",
                working:
                  "n = 0.150 \\times \\frac{20.0}{1000} = 0.0030\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 : 1 ratio → 0.0030 mol BaSO₄.",
                working: "n(BaSO_4) = 0.0030\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass BaSO₄ = 0.0030 × 233 g.",
                working: "m = 0.0030 \\times 233 = 0.699\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass SO₄²⁻ = 0.0030 × 96 g.",
                working: "m = 0.0030 \\times 96 = 0.288\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 0.0030 mol (b) 0.0030 mol (c) 0.699 g (d) 0.288 g",
            commonErrors: [
              "Using the molar mass of BaCl₂ instead of BaSO₄ for the precipitate mass.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u11-tests-notes",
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

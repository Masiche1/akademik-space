import type { Lesson } from "../../../types.ts";
import { acctTable, bohrFigure, periodicTableFigure } from "../figures.ts";

export const lesson121: Lesson = {
  id: "olchem-u2-lesson-2-1",
  code: "2-1",
  title: "Atomic Structure and the Periodic Table",
  goal: "I CAN describe atomic structure, electron arrangement and locate elements in the periodic table.",
  standards: ["5070 2.1", "5070 2.2"],
  vocabulary: [
    {
      term: "Atom",
      definition:
        "Smallest particle of an element; nucleus of protons + neutrons, orbiting electrons.",
    },
    {
      term: "Atomic number",
      definition: "Number of protons; defines the element.",
    },
    { term: "Mass number", definition: "Protons + neutrons." },
    {
      term: "Isotope",
      definition: "Same element, different neutrons → different mass numbers.",
    },
    {
      term: "Electron arrangement",
      definition: "Distribution of electrons in shells, e.g. 2.8.1.",
    },
    {
      term: "Group",
      definition:
        "Vertical column; same outer electrons → similar chemical properties.",
    },
    {
      term: "Period",
      definition: "Horizontal row; same number of occupied shells.",
    },
    {
      term: "Relative atomic mass (Ar)",
      definition: "Average mass of atoms compared to 1/12 of carbon-12.",
    },
  ],
  concepts: [
    {
      id: "olchem-u2-atomic-structure",
      title: "Atoms, isotopes and electron arrangement",
      skill:
        "Describe subatomic particles, isotopes and electron shell arrangements.",
      lesson: {
        sections: [
          {
            heading: "Subatomic particles",
            figure: acctTable(
              ["Particle", "Charge", "Mass", "Location"],
              [
                ["Proton", "+1", "~1", "nucleus"],
                ["Neutron", "0", "~1", "nucleus"],
                ["Electron", "−1", "~1/1840", "shells"],
              ],
              {
                caption:
                  "A neutral atom has equal protons and electrons; the mass number = protons + neutrons.",
              },
            ),
            body: "| Particle | Charge | Mass | Location |\n|---|---|---|---|\n| Proton | +1 | ~1 | nucleus |\n| Neutron | 0 | ~1 | nucleus |\n| Electron | −1 | ~1/1840 | shells |\n\nNeutral atom: protons = electrons. Mass number = protons + neutrons.",
          },
          {
            heading: "Electron arrangement",
            figure: bohrFigure({
              symbol: "Na",
              shells: [2, 8, 1],
              caption:
                "Sodium (Z = 11): 2 electrons in the first shell, 8 in the second, 1 in the outer shell — arrangement 2.8.1.",
            }),
            body: "Electrons fill shells in order: **2, 8, 8** (first shell max 2, second/third max 8). E.g. sodium (11) = 2.8.1. The **outer shell electrons** determine chemical behaviour.",
          },
          {
            heading: "Isotopes",
            figure: acctTable(
              ["Property", "¹²C", "¹⁴C"],
              [
                ["Protons", "6", "6"],
                ["Neutrons", "6", "8"],
                ["Electrons", "6", "6"],
                ["Chemical properties", "same", "same"],
                ["Mass number", "12", "14"],
              ],
              {
                caption:
                  "Carbon-12 and carbon-14 are isotopes: same protons and electrons, different neutrons.",
              },
            ),
            body: "Same protons, different neutrons → same chemical properties, different physical properties (mass). E.g. carbon-12 and carbon-14. Chlorine's Ar ≈ 35.5 because it's a mix of isotopes.",
          },
        ],
        keyFormulas: [
          {
            name: "Mass number",
            statement: "$A = \\text{protons} + \\text{neutrons}$",
          },
        ],
        workedExample: {
          problem:
            "An atom has 17 protons and 20 neutrons. Give its mass number and electron arrangement.",
          figure: bohrFigure({
            symbol: "Cl",
            shells: [2, 8, 7],
            caption:
              "Chlorine-37: 17 protons, 20 neutrons (A = 37), 17 electrons arranged 2.8.7.",
          }),
          solution:
            "A = 17 + 20 = 37. Electrons = 17 (neutral) → arrangement 2.8.7 (chlorine).",
        },
      },
      questions: [
        {
          id: "olchem-u2-atomic-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particle has a relative charge of −1?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nucleus" },
              { id: "b", text: "Neutron" },
              { id: "c", text: "Proton" },
              { id: "d", text: "Electron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Subatomic particles",
                statement: "Electron −1, proton +1, neutron 0.",
              },
            ],
            steps: [
              {
                reasoning: "Recall charges.",
                working: "e^- = -1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Electron",
            commonErrors: ["Confusing proton (+1) with electron (−1)."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "An atom has atomic number 12 and mass number 24. State the numbers of protons, neutrons and electrons.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Nucleon numbers",
                statement:
                  "Z = protons; A = protons + neutrons; electrons = protons (neutral).",
              },
            ],
            steps: [
              {
                reasoning: "Protons = Z = 12.",
                working: "p = 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Neutrons = 24−12 = 12; electrons = 12.",
                working: "n = 12, e = 12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 protons, 12 neutrons, 12 electrons.",
            commonErrors: [
              "Using mass number for electrons — electrons = atomic number.",
            ],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why isotopes have the same chemical properties but different physical properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Isotopes",
                statement:
                  "Same protons/electrons → same chemistry; different neutrons → different mass.",
              },
            ],
            steps: [
              {
                reasoning: "Same atomic number → same electron arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same electrons → same chemical behaviour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different neutrons → different mass number.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude physical difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Isotopes have the same protons and electrons (same chemistry), but different numbers of neutrons give different masses (different physical properties like density).",
            commonErrors: ["Saying 'same everything except name'."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the structure of an atom and the arrangement of electrons.",
          parts: [
            {
              label: "a",
              prompt: "Describe the nucleus and its particles.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe electron shells and their capacities.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give the electron arrangement of calcium (Z = 20).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Atomic structure",
                statement: "Nucleus: protons+neutrons. Shells fill 2,8,8.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Nucleus contains protons and neutrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Electrons orbit in shells.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "First shell max 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Second/third shells max 8.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "20 electrons → fill shells.",
                working: "2.8.8.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct arrangement.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) nucleus p+n, electrons in shells (b) 2,8,8 capacities (c) 2.8.8.2",
            commonErrors: [
              "In (c) writing 2.8.10 — third shell holds max 8 before fourth opens.",
            ],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particles are found in the nucleus of an atom?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Protons and neutrons" },
              { id: "b", text: "Neutrons and electrons" },
              { id: "c", text: "Protons and electrons" },
              { id: "d", text: "Electrons only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Atomic structure",
                statement: "The nucleus contains protons and neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Electrons occupy shells outside the nucleus.",
                working: "\\text{nucleus} = p + n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Protons and neutrons",
            commonErrors: ["Including electrons in the nucleus."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The mass number of an atom is equal to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Protons plus electrons" },
              { id: "b", text: "Number of protons only" },
              { id: "c", text: "Protons plus neutrons" },
              { id: "d", text: "Number of neutrons only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mass number",
                statement: "A = protons + neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition.",
                working: "A = p + n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Protons plus neutrons",
            commonErrors: ["Using atomic number instead of mass number."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the electron arrangement of neon (Z = 10)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8.2" },
              { id: "b", text: "2.8" },
              { id: "c", text: "2.8.1" },
              { id: "d", text: "2.2" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electron arrangement",
                statement: "Shells fill 2, then 8.",
              },
            ],
            steps: [
              {
                reasoning: "10 electrons fill the first two shells.",
                working: "2 + 8 = 10",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 2.8",
            commonErrors: ["Starting a third shell before the second is full."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Isotopes of the same element have the same number of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nucleons" },
              { id: "b", text: "Protons" },
              { id: "c", text: "Neutrons" },
              { id: "d", text: "Mass numbers" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isotopes",
                statement: "Same protons, different neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Atomic number defines the element.",
                working: "\\text{same } Z",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Protons",
            commonErrors: ["Confusing isotopes with different elements."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An atom of oxygen-16 has 8 protons. How many neutrons does it contain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "6" },
              { id: "c", text: "16" },
              { id: "d", text: "24" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass number",
                statement: "Neutrons = mass number − atomic number.",
              },
            ],
            steps: [
              {
                reasoning: "n = 16 − 8.",
                working: "16 - 8 = 8",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** 8",
            commonErrors: ["Answering 16 — that is the mass number."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An atom has 11 protons and 12 neutrons. What is its mass number?",
          figure: acctTable(
            ["Particle", "Number"],
            [
              ["Protons", "11"],
              ["Neutrons", "12"],
              ["Electrons (neutral)", "11"],
            ],
            {
              caption: "Sodium-23: mass number = protons + neutrons = 11 + 12.",
            },
          ),
          response: { type: "numeric", parts: [{ label: "a", answer: 23 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass number",
                statement: "A = protons + neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Add protons and neutrons.",
                working: "11 + 12 = 23",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "23",
            commonErrors: ["Using only the number of protons."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many electrons does a neutral atom with atomic number 17 contain?",
          response: { type: "numeric", parts: [{ label: "a", answer: 17 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Neutral atoms",
                statement: "Electrons = protons = atomic number.",
              },
            ],
            steps: [
              {
                reasoning: "A neutral atom has equal protons and electrons.",
                working: "e^- = Z = 17",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "17",
            commonErrors: ["Using the mass number instead of atomic number."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "An atom has 6 protons and 6 neutrons. What is its mass number?",
          response: { type: "numeric", parts: [{ label: "a", answer: 12 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass number",
                statement: "A = protons + neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Add the nucleons.",
                working: "6 + 6 = 12",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "12",
            commonErrors: ["Giving the atomic number instead."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A neutral atom has atomic number 20 and mass number 40.",
          figure: bohrFigure({
            symbol: "Ca",
            shells: [2, 8, 8, 2],
            caption:
              "Calcium-40: Z = 20 (20 protons, 20 electrons), A = 40 (20 neutrons), arrangement 2.8.8.2.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20, unit: "protons" },
              { label: "b", answer: 20, unit: "neutrons" },
              { label: "c", answer: 20, unit: "electrons" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Subatomic particles",
                statement: "Z gives protons and electrons; A−Z gives neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Protons equal the atomic number.",
                working: "p = 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Neutrons = 40 − 20.",
                working: "n = 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Neutral atom: electrons = protons.",
                working: "e^- = 20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20 (b) 20 (c) 20",
            commonErrors: ["Using mass number for the number of electrons."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why the outer electron arrangement determines an element's chemical properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electron arrangement",
                statement:
                  "Outer electrons are involved in bonding and reactions.",
              },
            ],
            steps: [
              {
                reasoning: "Chemical reactions involve outer-shell electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Inner-shell electrons are shielded and less involved.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same outer arrangement gives similar chemical behaviour.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Outer electrons take part in bonding and reactions, so elements with the same outer electron arrangement have similar chemical properties.",
            commonErrors: ["Saying all electrons determine chemistry equally."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare chlorine-35 and chlorine-37.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Isotopes",
                statement: "Same protons and electrons; different neutrons.",
              },
            ],
            steps: [
              {
                reasoning: "Both have 17 protons and 17 electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same electron arrangement gives same chemistry.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Chlorine-35 has 18 neutrons; chlorine-37 has 20 neutrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Different neutron numbers give different masses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "They are isotopes: same protons/electrons so same chemical properties, but different numbers of neutrons so different mass numbers and physical properties.",
            commonErrors: ["Treating them as different elements."],
          },
        },
        {
          id: "olchem-u2-atomic-structure-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "A neutral atom has 13 protons and 14 neutrons.",
          figure: bohrFigure({
            symbol: "Al",
            shells: [2, 8, 3],
            caption:
              "Aluminium-27: 13 protons, 14 neutrons (A = 27), 13 electrons arranged 2.8.3.",
          }),
          parts: [
            {
              label: "a",
              prompt: "State its atomic number and mass number.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the numbers of protons, neutrons and electrons.",
              marks: 2,
            },
            { label: "c", prompt: "Give its electron arrangement.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Atomic structure",
                statement: "Z = protons = electrons; A = protons + neutrons.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Atomic number = 13.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Mass number = 13 + 14 = 27.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Protons = 13, neutrons = 14.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Electrons = 13 for a neutral atom.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Fill shells 2, 8, then 3.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Electron arrangement is 2.8.3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) Z=13, A=27 (b) 13p, 14n, 13e (c) 2.8.3",
            commonErrors: [
              "In (c) writing 2.11 — the third shell is not filled beyond 8 before the fourth opens.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u2-periodic-table",
      title: "The periodic table",
      skill:
        "Explain groups, periods and how position relates to electron arrangement and properties.",
      lesson: {
        sections: [
          {
            heading: "Groups and periods",
            figure: periodicTableFigure({
              highlight: ["Li", "Na", "Mg", "Cl"],
              caption:
                "Group = column (same outer electrons); period = row (same number of shells).",
            }),
            body: "- **Group number** = number of outer-shell electrons (for Groups 1, 2, 13–18).\n- **Period number** = number of occupied electron shells.\n- Elements in the same group have similar chemical properties (same outer electrons).",
          },
          {
            heading: "Key groups",
            figure: acctTable(
              ["Group", "Name", "Outer e⁻", "Examples"],
              [
                ["1", "Alkali metals", "1", "Li, Na"],
                ["2", "Alkaline earth", "2", "Be, Mg"],
                ["17", "Halogens", "7", "F, Cl"],
                ["18", "Noble gases", "8 (full)", "He, Ne, Ar"],
              ],
              {
                caption:
                  "Key groups of the first 18 elements — group number = outer electrons.",
              },
            ),
            body: "| Group | Name | Outer e⁻ | Examples |\n|---|---|---|---|\n| 1 | Alkali metals | 1 | Li, Na, K |\n| 2 | Alkaline earth | 2 | Mg, Ca |\n| 17 | Halogens | 7 | F, Cl, Br |\n| 18 | Noble gases | 8 (full) | He, Ne, Ar |",
          },
          {
            heading: "Trends",
            figure: acctTable(
              ["Direction", "Atomic size", "Metallic character"],
              [
                ["Down a group", "increases", "increases"],
                ["Across a period (→)", "decreases", "decreases"],
              ],
              {
                caption:
                  "Periodic trends: atoms grow down groups and shrink across periods.",
              },
            ),
            body: "Down a group: atomic size increases, metallic character increases (alkali metals get more reactive). Across a period: metallic → non-metallic character increases.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "An element is in Group 2, Period 3. How many outer electrons does it have and what's its electron arrangement?",
          figure: bohrFigure({
            symbol: "Mg",
            shells: [2, 8, 2],
            caption:
              "Group 2 → 2 outer electrons; Period 3 → 3 shells → magnesium 2.8.2.",
          }),
          solution:
            "Group 2 → 2 outer electrons. Period 3 → 3 shells → arrangement 2.8.2 (magnesium).",
        },
      },
      questions: [
        {
          id: "olchem-u2-periodic-table-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Elements in the same group have similar chemical properties because they have the same:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mass number" },
              { id: "b", text: "Atomic radius" },
              { id: "c", text: "Number of shells" },
              { id: "d", text: "Number of outer electrons" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Groups",
                statement: "Same outer electrons → similar chemistry.",
              },
            ],
            steps: [
              {
                reasoning: "Recall rule.",
                working: "\\text{outer e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Number of outer electrons",
            commonErrors: ["Choosing shells — that's period, not group."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "An element has electron arrangement 2.8.7. State its group and period.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group/period",
                statement: "Group = outer e⁻; period = number of shells.",
              },
            ],
            steps: [
              {
                reasoning: "7 outer electrons → Group 17.",
                working: "\\text{Group 17}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "3 shells → Period 3.",
                working: "\\text{Period 3}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Group 17, Period 3.",
            commonErrors: ["Swapping group and period."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why noble gases are unreactive.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Noble gases",
                statement: "Full outer shell → stable → unreactive.",
              },
            ],
            steps: [
              {
                reasoning: "Group 18 → 8 outer electrons (full shell).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Stable configuration needs no change.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No tendency to gain/lose/share electrons.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude unreactive.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Noble gases have full outer electron shells — a stable arrangement — so they have no tendency to gain, lose or share electrons and are unreactive.",
            commonErrors: [
              "Saying 'they have no electrons' — they have full shells.",
            ],
          },
        },
        {
          id: "olchem-u2-periodic-table-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe how position in the periodic table relates to electron arrangement and properties.",
          parts: [
            {
              label: "a",
              prompt: "Explain what group number tells you.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain what period number tells you.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Describe the trend in metallic character down Group 1.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periodic trends",
                statement:
                  "Group = outer e⁻; period = shells; metallic character increases down groups.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Group number = outer electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Same group → similar chemistry.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Period number = occupied shells.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning:
                  "Down group → more shells → outer e⁻ further from nucleus.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less attraction → easier to lose e⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reactivity increases down Group 1.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) group=outer e⁻→similar properties (b) period=shells (c) more shells→e⁻ lost easier→more reactive",
            commonErrors: [
              "In (c) saying reactivity decreases — it increases down Group 1.",
            ],
          },
        },
        {
          id: "olchem-u2-periodic-table-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For Groups 1, 2 and 13–18, the group number equals the number of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Protons" },
              { id: "b", text: "Outer-shell electrons" },
              { id: "c", text: "Neutrons" },
              { id: "d", text: "Occupied shells" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Groups",
                statement:
                  "Group number gives outer electrons for these groups.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the group rule.",
                working: "\\text{group} = \\text{outer e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Outer-shell electrons",
            commonErrors: ["Confusing group number with period number."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The period number of an element tells you:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The number of occupied electron shells" },
              { id: "b", text: "The number of outer electrons" },
              { id: "c", text: "The mass number" },
              { id: "d", text: "The number of protons" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periods",
                statement: "Period number = occupied shells.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the period rule.",
                working: "\\text{period} = \\text{shells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The number of occupied electron shells",
            commonErrors: ["Saying period gives group information."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "An element has electron arrangement 2.8.1. In which group and period is it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Group 8, Period 3" },
              { id: "b", text: "Group 1, Period 3" },
              { id: "c", text: "Group 1, Period 2" },
              { id: "d", text: "Group 3, Period 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group and period",
                statement:
                  "One outer electron → Group 1; three shells → Period 3.",
              },
            ],
            steps: [
              {
                reasoning: "Count outer electrons and shells.",
                working: "1 \\text{ outer e}^-, 3 \\text{ shells}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** Group 1, Period 3",
            commonErrors: [
              "Counting total electrons instead of outer electrons.",
            ],
          },
        },
        {
          id: "olchem-u2-periodic-table-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many outer-shell electrons does a halogen have?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "8" },
              { id: "b", text: "2" },
              { id: "c", text: "1" },
              { id: "d", text: "7" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halogens",
                statement: "Group 17 elements have 7 outer electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Group 17 → 7 outer electrons.",
                working: "\\text{Group 17} = 7\\text{ e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 7",
            commonErrors: ["Using the group number 17 instead of 7."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which trend is correct when moving down Group 1?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Atomic radius decreases" },
              { id: "b", text: "Number of shells decreases" },
              { id: "c", text: "Reactivity decreases" },
              { id: "d", text: "Atomic radius and reactivity increase" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Group 1 trend",
                statement: "More shells make outer electrons easier to lose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Down the group, atoms become larger and more reactive.",
                working:
                  "\\text{radius} \\uparrow, \\text{reactivity} \\uparrow",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Atomic radius and reactivity increase",
            commonErrors: ["Reversing the reactivity trend."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "An element has electron arrangement 2.8.8.1. Which group and period is it in?",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1, unit: "group" },
              { label: "b", answer: 4, unit: "period" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group and period",
                statement: "Outer electrons give group; shells give period.",
              },
            ],
            steps: [
              {
                reasoning: "One outer electron gives Group 1.",
                working: "\\text{Group } 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Four occupied shells give Period 4.",
                working: "\\text{Period } 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) Group 1 (b) Period 4",
            commonErrors: ["Using total electrons to find the group."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many outer-shell electrons does an element in Group 2 have?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Groups",
                statement:
                  "Group number gives outer electrons for Groups 1, 2, 13–18.",
              },
            ],
            steps: [
              {
                reasoning: "Group 2 has two outer electrons.",
                working: "\\text{Group } 2 = 2\\text{ e}^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 2 shells instead of electrons."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many occupied electron shells does an element in Period 3 have?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periods",
                statement:
                  "Period number equals the number of occupied shells.",
              },
            ],
            steps: [
              {
                reasoning: "Period 3 means three occupied shells.",
                working: "\\text{Period } 3 = 3 \\text{ shells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Confusing period with group number."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An element has electron arrangement 2.8.6.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6, unit: "outer electrons" },
              { label: "b", answer: 3, unit: "shells" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electron arrangement",
                statement:
                  "Last number gives outer electrons; number of groups gives shells.",
              },
            ],
            steps: [
              {
                reasoning: "Six electrons are in the outer shell.",
                working: "\\text{outer e}^- = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Three shell groups are occupied.",
                working: "\\text{shells} = 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 6 (b) 3",
            commonErrors: [
              "Counting total electrons instead of outer electrons.",
            ],
          },
        },
        {
          id: "olchem-u2-periodic-table-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why elements in the same group have similar chemical properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Groups",
                statement: "Same outer electrons lead to similar reactions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Elements in a group have the same number of outer electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Outer electrons control bonding and reactions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore their chemical properties are similar.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "They have the same number of outer-shell electrons, which control chemical reactions, so their chemical properties are similar.",
            commonErrors: ["Saying they have identical atoms or masses."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the trend in metallic character down Group 1.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Metallic character",
                statement:
                  "Outer electrons become easier to lose down the group.",
              },
            ],
            steps: [
              {
                reasoning: "Atoms gain more electron shells down the group.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Outer electrons are further from the nucleus.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Attraction to the nucleus is weaker.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Electrons are lost more easily, increasing metallic character/reactivity.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Down Group 1, atoms have more shells and their outer electrons are further from the nucleus, so electrons are lost more easily and metallic character and reactivity increase.",
            commonErrors: [
              "Saying metallic character decreases down the group.",
            ],
          },
        },
        {
          id: "olchem-u2-periodic-table-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "An element has electron arrangement 2.8.8.2.",
          parts: [
            { label: "a", prompt: "State its group and period.", marks: 2 },
            {
              label: "b",
              prompt: "State how many outer electrons it has.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Explain why its chemical properties are similar to magnesium.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periodic table",
                statement: "Group = outer electrons; period = shells.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two outer electrons give Group 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Four shells give Period 4.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "It has 2 outer electrons.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "It has the same number of outer electrons as magnesium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Outer electrons control chemical reactions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Therefore chemical properties are similar.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Group 2, Period 4 (b) 2 (c) same outer electrons → similar chemistry",
            commonErrors: ["In (a) reversing group and period."],
          },
        },
        {
          id: "olchem-u2-periodic-table-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives the electron arrangement and atomic number of four elements, P, Q, R and S.",
          figure: acctTable(
            ["Element", "Electron arrangement", "Atomic number"],
            [
              ["P", "2.8.1", "11"],
              ["Q", "2.8.7", "17"],
              ["R", "2.8.8.2", "20"],
              ["S", "2.8.8", "18"],
            ],
            {
              caption: "Use the electron arrangement to find group and period.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "State the group and period of element R.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why P reacts similarly to sodium even though S has the same number of shells as P.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group and period",
                statement: "Group = outer electrons; period = occupied shells.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "R has 2 outer electrons → Group 2.",
                working: "\\text{Group } 2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "R has 4 shells → Period 4.",
                working: "\\text{Period } 4",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "P (2.8.1) has 1 outer electron, same as sodium → same group.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "S (2.8.8) has a full outer shell, so different chemistry despite 3 shells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Group 2, Period 4 (b) same outer electrons as Na → similar reactions; shell count alone does not determine group",
            commonErrors: [
              "In (b) saying same period means same properties — group (outer electrons) matters.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u2-atomic-notes",
      title: "Atomic structure and periodic table — revision notes",
      summary:
        "Subatomic particles, isotopes, electron arrangement 2.8.x, groups/periods, noble gases.",
      sections: [
        {
          heading: "Key facts",
          body: "Proton +1, neutron 0, electron −1. A = p+n; Z = p = e⁻ (neutral). Shells fill 2,8,8. Group = outer e⁻, period = shells. Noble gases: full shell → unreactive. Down Group 1: more reactive.",
        },
        {
          heading: "Exam technique",
          body: "- Electron arrangement: fill 2 then 8 then 8 — calcium (20) = 2.8.8.2.\n- Link group/period to electron arrangement, not memorised facts.",
        },
      ],
    },
  ],
};

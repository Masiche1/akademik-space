import type { Lesson } from "../../../types.ts";
import { acctTable, bohrFigure, periodicTableFigure } from "../figures.ts";

export const lesson121: Lesson = {
  id: "ciecy-u2-lesson-2-1",
  code: "2-1",
  title: "Atomic Structure and the Periodic Table",
  goal: "I CAN describe atomic structure, electron arrangement and locate elements in the periodic table.",
  standards: ["0654 2.1", "0654 2.2"],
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
      id: "ciecy-u2-atomic-structure",
      title: "Atoms, isotopes and electron arrangement",
      skill:
        "Describe subatomic particles, isotopes and electron shell arrangements.",
      lesson: {
        sections: [
          {
            heading: "Subatomic particles",
            figure: acctTable(
              ["Particle", "Relative charge", "Relative mass", "Location"],
              [
                ["Proton", "$+1$", "1", "Nucleus"],
                ["Neutron", "0", "1", "Nucleus"],
                ["Electron", "$-1$", "about $1/1840$", "Electron shells"],
              ],
              {
                caption:
                  "The atom is neutral because protons and electrons balance.",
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
                "Sodium: 2.8.1 — first shell holds 2, second holds 8, third holds 1.",
            }),
            body: "Electrons fill shells in order: **2, 8, 8** (first shell max 2, second/third max 8). E.g. sodium (11) = 2.8.1. The **outer shell electrons** determine chemical behaviour.",
          },
          {
            heading: "Isotopes",
            figure: acctTable(
              ["Isotope", "Protons", "Neutrons", "Nucleon (mass) number"],
              [
                ["$^{12}$C", "6", "6", "12"],
                ["$^{13}$C", "6", "7", "13"],
                ["$^{14}$C", "6", "8", "14"],
              ],
              {
                caption:
                  "Carbon isotopes: same protons (Z = 6), different neutrons — same chemistry, different mass.",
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
              "Chlorine-37: 17 protons, 20 neutrons, 17 electrons → 2.8.7.",
          }),
          solution:
            "A = 17 + 20 = 37. Electrons = 17 (neutral) → arrangement 2.8.7 (chlorine).",
        },
      },
      questions: [
        {
          id: "ciecy-u2-atomic-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particle has a relative charge of −1?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nucleus" },
              { id: "b", text: "Proton" },
              { id: "c", text: "Neutron" },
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
          id: "ciecy-u2-atomic-structure-q2",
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
          id: "ciecy-u2-atomic-structure-q3",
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
          id: "ciecy-u2-atomic-structure-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the structure of an atom and the arrangement of electrons.",
          figure: bohrFigure({
            symbol: "O",
            shells: [2, 6],
            caption:
              "Oxygen: nucleus (8p + 8n) surrounded by shells holding 2 then 6 electrons.",
          }),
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
          id: "ciecy-u2-atomic-structure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which particle has a charge of $+1$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Proton" },
              { id: "b", text: "Nucleus" },
              { id: "c", text: "Neutron" },
              { id: "d", text: "Electron" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Subatomic particles",
                statement: "Proton $+1$, neutron $0$, electron $-1$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall particle charges.",
                working: "p = +1",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Proton",
            commonErrors: ["Confusing proton charge with neutron charge."],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An atom has atomic number $13$ and mass number $27$. Calculate the number of neutrons.",
          response: { type: "numeric", parts: [{ label: "a", answer: 14 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Nucleon numbers",
                statement: "$A = p + n$ and $Z = p$ for a neutral atom.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Neutrons are found by subtracting the atomic number from the mass number.",
                working: "n = A - Z = 27 - 13",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the neutron number.",
                working: "n = 14",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "14 neutrons",
            commonErrors: [
              "Adding atomic and mass numbers instead of subtracting.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the electron arrangement of phosphorus, $Z = 15$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.8.5$" },
              { id: "b", text: "$2.8.7$" },
              { id: "c", text: "$2.8.8.1$" },
              { id: "d", text: "$2.8.8$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electron arrangement",
                statement: "Shells fill $2,8,8$.",
              },
            ],
            steps: [
              {
                reasoning: "Fifteen electrons fill shells as 2, 8, then 5.",
                working: "2 + 8 + 5 = 15",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $2.8.5$",
            commonErrors: [
              "Writing $2.8.7$ by putting seven electrons in the second shell.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which pair of nuclei are isotopes of the same element?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Carbon-12 and carbon-14" },
              { id: "b", text: "Carbon-12 and nitrogen-14" },
              { id: "c", text: "Hydrogen-1 and helium-4" },
              { id: "d", text: "Oxygen-16 and oxygen-18 ions" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isotopes",
                statement: "Same proton number, different neutron numbers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Isotopes belong to the same element and differ only in neutrons.",
                working: "{}^{12}C \\text{ and } {}^{14}C",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Carbon-12 and carbon-14",
            commonErrors: [
              "Choosing nuclei of different elements with similar mass numbers.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A neutral atom has $17$ protons and mass number $37$. Calculate its numbers of neutrons and electrons.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20 },
              { label: "b", answer: 17 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Subatomic numbers",
                statement:
                  "$n = A - Z$ and electrons equal protons in a neutral atom.",
              },
            ],
            steps: [
              {
                reasoning: "Use the mass number to find neutrons.",
                working: "n = 37 - 17 = 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A neutral atom has equal protons and electrons.",
                working: "e = 17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20$ neutrons and $17$ electrons",
            commonErrors: ["Using the mass number as the electron count."],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why electron shells have maximum capacities and why outer-shell electrons control chemical behaviour.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electron shells",
                statement:
                  "Shell capacities limit arrangement; outer electrons participate in bonding.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Electrons occupy discrete energy levels called shells.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each shell has a maximum capacity, commonly $2,8,8$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Outer electrons are furthest from the nucleus and least tightly held.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They are the electrons involved in chemical bonding, so they determine properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Shells have limited capacities, so electrons fill them in order; outer-shell electrons are most easily involved in bonding and therefore control chemical behaviour.",
            commonErrors: [
              "Saying all electrons equally determine chemical properties.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the electron arrangement of the chloride ion, $\\text{Cl}^-$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.8.8$" },
              { id: "b", text: "$2.8.8.1$" },
              { id: "c", text: "$2.8.7$" },
              { id: "d", text: "$2.8.9$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ion electron arrangement",
                statement:
                  "Chlorine has $17$ protons; $\\text{Cl}^-$ has $18$ electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Gaining one electron gives a full outer shell.",
                working: "17 + 1 = 18 \\to 2.8.8",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $2.8.8$",
            commonErrors: [
              "Giving neutral chlorine $2.8.7$ instead of the ion's $18$ electrons.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calcium-40 has atomic number $20$. Give its numbers of protons, neutrons and electrons.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 20 },
              { label: "b", answer: 20 },
              { label: "c", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Subatomic numbers",
                statement:
                  "$Z = p$, $n = A - Z$, and neutral atoms have $e = p$.",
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
                reasoning: "Neutrons equal mass number minus atomic number.",
                working: "n = 40 - 20 = 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A neutral atom has the same number of electrons as protons.",
                working: "e = 20",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20$ protons, $20$ neutrons and $20$ electrons",
            commonErrors: [
              "Using electrons instead of the atomic number in $A-Z$; for a neutral atom they are equal here, but protons are set by the atomic number.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare carbon-12 and carbon-14 atoms.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Isotopes",
                statement:
                  "Same element means same protons and electrons; different neutrons change mass.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both are carbon atoms, so both have $6$ protons and $6$ electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Carbon-14 has two more neutrons than carbon-12.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Their chemical properties are the same because electron arrangements match.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Physical properties such as mass differ because the nuclei have different masses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Carbon-12 and carbon-14 have the same protons, electrons and chemistry, but carbon-14 has more neutrons and therefore a larger mass and different physical properties.",
            commonErrors: [
              "Claiming isotopes have different chemical properties.",
            ],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the mass number of an atom represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Number of electrons" },
              { id: "b", text: "Number of shells" },
              { id: "c", text: "Number of protons plus neutrons" },
              { id: "d", text: "Number of protons only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mass number",
                statement: "$A = \\text{protons} + \\text{neutrons}$.",
              },
            ],
            steps: [
              {
                reasoning: "Mass number counts nucleons in the nucleus.",
                working: "A = p + n",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Number of protons plus neutrons",
            commonErrors: ["Confusing mass number with atomic number."],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "An atom has electron arrangement $2.8.8.2$. What is its atomic number?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$22$" },
              { id: "b", text: "$18$" },
              { id: "c", text: "$12$" },
              { id: "d", text: "$20$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electron arrangement",
                statement:
                  "Total electrons equal atomic number in a neutral atom.",
              },
            ],
            steps: [
              {
                reasoning: "Add all shell electrons.",
                working: "2 + 8 + 8 + 2 = 20",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $20$",
            commonErrors: ["Counting only the outer-shell electrons."],
          },
        },
        {
          id: "ciecy-u2-atomic-structure-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Sulfur-34 has atomic number $16$. Give its numbers of protons, neutrons and electrons.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 16 },
              { label: "b", answer: 18 },
              { label: "c", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Subatomic numbers",
                statement: "$p = Z$, $n = A - Z$, and neutral $e = p$.",
              },
            ],
            steps: [
              {
                reasoning: "Protons equal the atomic number.",
                working: "p = 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Neutrons equal $34 - 16$.",
                working: "n = 18",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Electrons equal protons in a neutral atom.",
                working: "e = 16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$16$ protons, $18$ neutrons and $16$ electrons",
            commonErrors: ["Using mass number $34$ for the electron count."],
          },
        },
      ],
    },
    {
      id: "ciecy-u2-periodic-table",
      title: "The periodic table",
      skill:
        "Explain groups, periods and how position relates to electron arrangement and properties.",
      lesson: {
        sections: [
          {
            heading: "Groups and periods",
            figure: periodicTableFigure({
              caption:
                "Period number = number of occupied shells; group number = number of outer electrons (for Groups 1, 2 and 13–18).",
            }),
            body: "- **Group number** = number of outer-shell electrons (for Groups 1, 2, 13–18).\n- **Period number** = number of occupied electron shells.\n- Elements in the same group have similar chemical properties (same outer electrons).",
          },
          {
            heading: "Key groups",
            figure: acctTable(
              ["Group", "Name", "Outer electrons", "Behaviour"],
              [
                ["1", "Alkali metals", "1", "Reactive metals, form $+1$ ions"],
                [
                  "2",
                  "Alkaline earth metals",
                  "2",
                  "Reactive metals, form $+2$ ions",
                ],
                ["7", "Halogens", "7", "Reactive non-metals, form $-1$ ions"],
                [
                  "0/18",
                  "Noble gases",
                  "8 (full)",
                  "Unreactive — full outer shell",
                ],
              ],
              {
                caption:
                  "Outer-electron count controls an element's chemistry.",
              },
            ),
            body: "| Group | Name | Outer e⁻ | Examples |\n|---|---|---|---|\n| 1 | Alkali metals | 1 | Li, Na, K |\n| 2 | Alkaline earth | 2 | Mg, Ca |\n| 17 | Halogens | 7 | F, Cl, Br |\n| 18 | Noble gases | 8 (full) | He, Ne, Ar |",
          },
          {
            heading: "Trends",
            figure: acctTable(
              ["Trend", "Across a period (→)", "Down a group (↓)"],
              [
                ["Atomic size", "Decreases", "Increases"],
                ["Metallic character", "Decreases", "Increases (Groups 1–2)"],
                ["Reactivity of metals", "Decreases", "Increases (Group 1)"],
                ["Reactivity of halogens", "Increases", "Decreases"],
              ],
              {
                caption:
                  "Trends follow outer-electron arrangement and nuclear attraction.",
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
            caption: "Magnesium: Group 2, Period 3 → 2.8.2.",
          }),
          solution:
            "Group 2 → 2 outer electrons. Period 3 → 3 shells → arrangement 2.8.2 (magnesium).",
        },
      },
      questions: [
        {
          id: "ciecy-u2-periodic-table-q1",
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
          id: "ciecy-u2-periodic-table-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "An element has electron arrangement 2.8.7. State its group and period.",
          figure: periodicTableFigure({
            highlight: ["Cl"],
            caption:
              "2.8.7 = chlorine: 3 shells → Period 3; 7 outer electrons → Group 7.",
          }),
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
          id: "ciecy-u2-periodic-table-q3",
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
          id: "ciecy-u2-periodic-table-q4",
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
          id: "ciecy-u2-periodic-table-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the period number of an element tell you?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Number of occupied electron shells" },
              { id: "b", text: "Number of outer electrons" },
              { id: "c", text: "Number of neutrons" },
              { id: "d", text: "Atomic mass" },
            ],
            correctChoiceId: "a",
          },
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
                reasoning: "Recall the periodic-table rule.",
                working: "\\text{period} = \\text{shells}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Number of occupied electron shells",
            commonErrors: ["Confusing period with group."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An element has electron arrangement $2.8.2$. State its group number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group number",
                statement:
                  "For main-group elements, group number equals outer-shell electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the outer-shell electrons.",
                working: "\\text{outer } e^- = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert outer electrons to group number.",
                working: "\\text{Group } 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Group 2",
            commonErrors: ["Using the total electron count $12$ as the group."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "An element has electron arrangement $2.8.6$. State its group, period and name the group.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group and period",
                statement:
                  "Group equals outer electrons; period equals shells.",
              },
            ],
            steps: [
              {
                reasoning: "There are six outer electrons.",
                working: "\\text{outer } e^- = 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Six outer electrons mean Group 16.",
                working: "\\text{Group } 16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Three shells mean Period 3; Group 16 is a chalcogen/non-metal group.",
                working: "\\text{Period } 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Group 16, Period 3 (a chalcogen).",
            commonErrors: [
              "Writing Group 6 instead of Group 16 for IGCSE main-group numbering.",
            ],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which element is in the same group as magnesium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Silicon" },
              { id: "b", text: "Sodium" },
              { id: "c", text: "Calcium" },
              { id: "d", text: "Aluminium" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Groups",
                statement:
                  "Elements in the same group have the same outer-electron number.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Magnesium and calcium both have two outer electrons.",
                working: "Mg \\text{ and } Ca \\to \\text{Group } 2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Calcium",
            commonErrors: [
              "Choosing sodium because both are metals, not because they share a group.",
            ],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An element is in Group 1 and Period 4. Give its number of outer electrons and occupied shells.",
          figure: periodicTableFigure({
            caption:
              "Group 1 elements (H, Li, Na) are shaded in spirit — each has 1 outer electron and one shell per period.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1 },
              { label: "b", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Group and period",
                statement: "Group gives outer electrons; period gives shells.",
              },
            ],
            steps: [
              {
                reasoning: "Group 1 has one outer electron.",
                working: "\\text{outer } e^- = 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Period 4 has four occupied shells.",
                working: "\\text{shells} = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1$ outer electron and $4$ shells",
            commonErrors: ["Reversing the meanings of group and period."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the trend in metallic character across Period 3.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Periodic trend",
                statement:
                  "Metallic character decreases across a period as outer electrons increase.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Across Period 3, elements change from sodium to argon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Outer electrons increase from one to eight across the period.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Atoms become less willing to lose electrons and more willing to gain them.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore metallic character decreases and non-metallic character increases across the period.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Metallic character decreases across Period 3 because outer electrons increase and atoms are less able to lose electrons; non-metallic character increases.",
            commonErrors: [
              "Saying metallic character increases across a period.",
            ],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are noble gases generally unreactive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are all liquids" },
              { id: "b", text: "They have the smallest atoms" },
              { id: "c", text: "They have full outer shells" },
              { id: "d", text: "They have no electrons" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Noble gases",
                statement:
                  "A full outer shell is stable, so no electron transfer is needed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Group 18 atoms already have stable full outer shells.",
                working: "\\text{full shell} \\to \\text{stable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** They have full outer shells",
            commonErrors: ["Saying noble gases have no electrons."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An atom has electron arrangement $2.8.7$. What is its atomic number?",
          response: { type: "numeric", parts: [{ label: "a", answer: 17 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Atomic number",
                statement:
                  "Atomic number equals total electrons in a neutral atom.",
              },
            ],
            steps: [
              {
                reasoning: "Add the electrons in all shells.",
                working: "2 + 8 + 7 = 17",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A neutral atom has equal protons and electrons.",
                working: "Z = 17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$17$",
            commonErrors: ["Using only the outer-shell electrons."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why potassium is more reactive than lithium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Group 1 trend",
                statement:
                  "Down a group, outer electrons are farther from the nucleus and easier to lose.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both lithium and potassium are in Group 1 with one outer electron.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Potassium has more occupied shells than lithium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Its outer electron is farther from the nucleus and less strongly attracted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It is therefore lost more easily, so potassium is more reactive.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Potassium has more shells, so its outer electron is farther from the nucleus and easier to lose; it is therefore more reactive than lithium.",
            commonErrors: [
              "Claiming potassium has more outer electrons than lithium.",
            ],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many outer electrons do halogens have in their neutral atoms?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$8$" },
              { id: "c", text: "$7$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Halogens",
                statement: "Group 17 elements have seven outer electrons.",
              },
            ],
            steps: [
              {
                reasoning: "Group 17 means seven outer-shell electrons.",
                working: "\\text{Group } 17 \\to 7 \\text{ outer } e^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $7$",
            commonErrors: ["Confusing halogens with noble gases."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "An element has electron arrangement $2.8.8.1$. What is its period number?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Period number",
                statement:
                  "Period equals the number of occupied electron shells.",
              },
            ],
            steps: [
              {
                reasoning: "Count the occupied shells in $2.8.8.1$.",
                working: "2 | 8 | 8 | 1 \\to 4 \\text{ shells}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Four shells mean Period 4.",
                working: "\\text{Period } 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Period 4",
            commonErrors: ["Counting electrons instead of shells."],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Use electron arrangement to explain why sodium and chlorine have different chemical properties.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electron arrangement and properties",
                statement:
                  "Different groups mean different outer electrons and different chemistry.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sodium has arrangement $2.8.1$ and chlorine has $2.8.7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sodium has one outer electron while chlorine has seven.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They therefore tend to lose and gain electrons respectively.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Different outer-electron numbers produce different chemical properties.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sodium has one outer electron and chlorine has seven, so they bond differently; different outer-electron arrangements give different chemical properties.",
            commonErrors: [
              "Comparing only total electrons rather than outer electrons.",
            ],
          },
        },
        {
          id: "ciecy-u2-periodic-table-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the first 18 elements with Group 1 shaded. Use the figure to answer the questions.",
          figure: periodicTableFigure({
            highlight: ["H", "Li", "Na"],
            caption: "Group 1 (alkali metals) is shaded.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periodic table structure",
                statement:
                  "Group number = outer electrons; period number = occupied shells; same group → similar chemistry.",
              },
            ],
            steps: [
              {
                reasoning: "Period 3, Group 1 element is sodium (Na).",
                working: "\\text{Na}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Every Group 1 element has exactly 1 outer electron.",
                working: "\\text{1 outer electron}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Same outer-electron arrangement → similar chemical properties (lose 1 electron to form +1 ions).",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) Sodium. (b) 1 outer electron. (c) Same group → same outer-electron arrangement → similar properties.",
            commonErrors: [
              "Counting all electrons instead of outer-shell electrons.",
              "Saying elements in a group have the same number of shells — they have the same outer electrons.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u2-atomic-notes",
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

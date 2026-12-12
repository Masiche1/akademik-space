import type { Lesson } from "../../../types.ts";
import {
  ballStickFigure,
  compareTables,
  ionicLatticeFigure,
  metallicFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "chem12-u2-lesson-2-1",
  code: "2-1",
  title: "Types of Chemical Bonds",
  goal: "I CAN distinguish ionic, covalent and metallic bonding.",
  standards: ["HS-PS1-2", "HS-PS1-3"],
  vocabulary: [
    { term: "Ionic bond", definition: "Electron transfer, ions attract." },
    { term: "Covalent bond", definition: "Electron sharing." },
    { term: "Metallic bond", definition: "Electron sea in metals." },
    { term: "Electronegativity", definition: "Electron attraction." },
    { term: "Ion", definition: "Charged atom." },
  ],
  concepts: [
    {
      id: "chem12-u2-bonding-types",
      title: "Types of bonding",
      skill: "Distinguish ionic, covalent and metallic bonds.",
      lesson: {
        sections: [
          {
            heading: "Ionic vs covalent",
            figure: compareTables(
              {
                title: "Ionic bonding",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Electron behaviour", "transfer"],
                  ["Particles", "ions (Na⁺, Cl⁻)"],
                  ["Example", "NaCl"],
                  ["Typical state", "crystalline solid"],
                ],
              },
              {
                title: "Covalent bonding",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Electron behaviour", "sharing"],
                  ["Particles", "molecules (H₂O, CO₂)"],
                  ["Example", "H₂O"],
                  ["Typical state", "molecular solid / liquid / gas"],
                ],
              },
              {
                caption:
                  "Ionic = electron transfer between metal and nonmetal; covalent = sharing between nonmetals.",
              },
            ),
            body: "Ionic bonds form when one atom transfers electrons to another (metal + nonmetal) — ions attract (NaCl). Covalent bonds form when atoms share electrons (nonmetal + nonmetal) — molecules (H2O, CO2).",
          },
          {
            heading: "Metallic bonding",
            figure: metallicFigure({
              caption:
                "Metallic bonding: positive metal ions in a lattice surrounded by a sea of delocalised electrons.",
            }),
            body: "Metals share a 'sea' of delocalized electrons — explains conductivity, malleability and luster. Bond type predicts properties: ionic = brittle solids, covalent = molecules, metallic = conductive.",
          },
        ],
        keyFormulas: [
          { name: "Ionic", statement: "Transfer → ions." },
          { name: "Covalent", statement: "Share → molecules." },
          { name: "Metallic", statement: "Electron sea." },
        ],
        workedExample: {
          problem: "What type of bond is in water (H2O)?",
          figure: ballStickFigure({
            atoms: [
              { x: 160, y: 120, label: "O", fill: "#fecdd3", r: 20 },
              { x: 105, y: 80, label: "H", fill: "#e0e7ff", r: 14 },
              { x: 215, y: 80, label: "H", fill: "#e0e7ff", r: 14 },
            ],
            bonds: [
              [0, 1],
              [0, 2],
            ],
            width: 320,
            height: 210,
            caption:
              "H₂O: oxygen shares one electron pair with each hydrogen — two covalent bonds.",
          }),
          solution:
            "Covalent — hydrogen and oxygen share electrons to form molecules.",
        },
      },
      questions: [
        {
          id: "chem12-u2-bonding-types-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An ionic bond involves ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "electron sharing",
              },
              {
                id: "b",
                text: "electron transfer",
              },
              {
                id: "c",
                text: "electron sea",
              },
              {
                id: "d",
                text: "no electrons",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic",
                statement: "Electron transfer between atoms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ionic bonds form through electron transfer creating ions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** electron transfer",
            commonErrors: ["Confusing with covalent."],
          },
        },
        {
          id: "chem12-u2-bonding-types-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which compound has ionic bonding?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "H2O",
              },
              {
                id: "b",
                text: "CO2",
              },
              {
                id: "c",
                text: "NaCl",
              },
              {
                id: "d",
                text: "CH4",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic",
                statement: "Metal + nonmetal = NaCl.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NaCl is ionic (Na metal + Cl nonmetal); the others are covalent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** NaCl",
            commonErrors: ["Choosing a molecular compound."],
          },
        },
        {
          id: "chem12-u2-bonding-types-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "There are 3 main types of chemical bonds. How many?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Types",
                answer: 3,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Count",
                statement: "Ionic, covalent, metallic.",
              },
            ],
            steps: [
              {
                reasoning: "3 types.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: ["Missing metallic."],
          },
        },
        {
          id: "chem12-u2-bonding-types-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why metals conduct electricity but ionic compounds do not (in solid form).",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metallic",
                statement: "Delocalized electrons move.",
              },
              {
                kind: "definition",
                name: "Ionic",
                statement: "Fixed ions, no free electrons.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metals have a 'sea' of delocalized electrons that move freely, carrying current. Solid ionic compounds have fixed ions in a lattice — electrons can't move, so no conduction (though they conduct when molten/dissolved).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explains electron mobility difference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**Metals: free electrons; ionic solids: locked ions.**",
            commonErrors: ["Saying ionic compounds never conduct."],
          },
        },
        {
          id: "chem12-u2-bonding-types-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a small section of a sodium chloride crystal. In this ionic lattice the ions always pair off one-for-one. If the shown region contains 12 chloride ions, how many sodium ions must it contain, and what is the overall charge of the region?",
          figure: ionicLatticeFigure({
            rows: 3,
            cols: 4,
            cation: "Na⁺",
            anion: "Cl⁻",
            caption:
              "NaCl lattice: Na⁺ and Cl⁻ ions alternate in a 1:1 checkerboard.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Sodium ions",
                answer: 12,
              },
              {
                label: "Net charge (units of e)",
                answer: 0,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ionic lattice",
                statement: "Cations and anions in fixed 1:1 ratio.",
              },
              {
                kind: "principle",
                name: "Charge neutrality",
                statement: "Total positive charge equals total negative charge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The lattice shows Na⁺ and Cl⁻ alternating — every Cl⁻ is matched by one Na⁺.",
                working: "n_{\\text{Na}^+} = n_{\\text{Cl}^-} = 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the 1:1 ratio to get the sodium count.",
                working: "12\\ \\text{Na}^+",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Equal numbers of +1 and −1 ions cancel: net charge is zero.",
                working: "12(+1) + 12(-1) = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12 Na⁺ ions; net charge $= 0$",
            commonErrors: [
              "Doubling the count because each ion 'touches' several neighbours.",
              "Giving a nonzero net charge for a neutral crystal.",
            ],
            examinerNote: "M1 for the 1:1 ratio from the figure. Allow ecf.",
          },
        },
      ],
    },
  ],
};

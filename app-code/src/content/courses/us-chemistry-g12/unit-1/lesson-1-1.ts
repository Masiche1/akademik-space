import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  bohrFigure,
  labeledFigure,
  sCircle,
  sLine,
} from "../figures.ts";

export const lesson11: Lesson = {
  id: "chem12-u1-lesson-1-1",
  code: "1-1",
  title: "Atomic Structure",
  goal: "I CAN describe atomic structure and calculate subatomic particles.",
  standards: ["HS-PS1-1"],
  vocabulary: [
    { term: "Proton", definition: "Positive particle in nucleus." },
    { term: "Neutron", definition: "Neutral particle in nucleus." },
    { term: "Electron", definition: "Negative particle in orbitals." },
    { term: "Atomic number", definition: "Proton count." },
    { term: "Mass number", definition: "Protons + neutrons." },
  ],
  concepts: [
    {
      id: "chem12-u1-atomic-structure",
      title: "Atomic structure",
      skill: "Describe atoms and calculate particle counts.",
      lesson: {
        sections: [
          {
            heading: "Subatomic particles",
            figure: labeledFigure({
              width: 320,
              height: 240,
              shapes: [
                sCircle(160, 120, 46, {
                  fill: "#fecdd3",
                  stroke: "#be123c",
                  strokeWidth: 2,
                }),
                sCircle(160, 120, 18, {
                  fill: "#fda4af",
                  stroke: "#be123c",
                  strokeWidth: 1.5,
                }),
                sCircle(196, 120, 8, { fill: "#bae6fd", stroke: "#0369a1" }),
                sCircle(112, 108, 8, { fill: "#bae6fd", stroke: "#0369a1" }),
                sCircle(128, 152, 8, { fill: "#fde68a", stroke: "#b45309" }),
                sLine(196, 120, 232, 96),
                sLine(112, 108, 76, 84),
                sLine(128, 152, 92, 176),
              ],
              labels: [
                { text: "protons (+)", at: [160, 120], anchor: "middle" },
                { text: "neutron", at: [228, 92] },
                { text: "electron (−)", at: [70, 78] },
                { text: "nucleus", at: [160, 190], anchor: "middle" },
              ],
              caption:
                "Protons and neutrons sit in the nucleus; electrons occupy shells around it.",
            }),
            body: "Atoms have protons (positive, in nucleus), neutrons (neutral, in nucleus) and electrons (negative, in orbitals). Atomic number = proton count (defines the element). Mass number = protons + neutrons.",
          },
          {
            heading: "Isotopes and ions",
            figure: acctTable(
              ["Species", "Protons", "Neutrons", "Electrons", "Charge"],
              [
                ["$^{12}$C", "6", "6", "6", "0"],
                ["$^{14}$C", "6", "8", "6", "0"],
                ["Na$^{+}$", "11", "12", "10", "+1"],
                ["Cl$^{-}$", "17", "18", "18", "−1"],
              ],
              {
                caption:
                  "Isotopes differ in neutrons (C-12 vs C-14); ions differ in electrons (Na+, Cl−).",
              },
            ),
            body: "Isotopes are same element with different neutron counts (e.g., C-12, C-14). Ions are charged atoms — lost/gained electrons. Electron configuration describes electron arrangement in shells/orbitals.",
          },
        ],
        keyFormulas: [
          { name: "Atomic number", statement: "Protons." },
          { name: "Mass number", statement: "p + n." },
          { name: "Neutrons", statement: "Mass - atomic #." },
        ],
        workedExample: {
          problem:
            "An atom has 6 protons and 8 neutrons. What is its atomic number, mass number and electron count?",
          figure: bohrFigure({
            symbol: "C-14",
            shells: [2, 8, 4],
            caption:
              "Carbon-14: 6 protons, 8 neutrons, 6 electrons in shells 2-8-4.",
          }),
          solution:
            "Atomic number = 6 (carbon), mass number = 14, electrons = 6 (neutral atom).",
        },
      },
      questions: [
        {
          id: "chem12-u1-atomic-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The atomic number equals the number of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "neutrons",
              },
              {
                id: "b",
                text: "protons",
              },
              {
                id: "c",
                text: "electrons + protons",
              },
              {
                id: "d",
                text: "nucleons",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Atomic number",
                statement: "Proton count defines element.",
              },
            ],
            steps: [
              {
                reasoning: "Atomic number = number of protons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** protons",
            commonErrors: ["Confusing with mass number."],
          },
        },
        {
          id: "chem12-u1-atomic-structure-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "An atom has atomic number 8 and mass number 16. How many neutrons?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "8",
              },
              {
                id: "b",
                text: "16",
              },
              {
                id: "c",
                text: "24",
              },
              {
                id: "d",
                text: "4",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Neutrons",
                statement: "$16 - 8 = 8$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Neutrons = mass number - atomic number = $16 - 8 = 8$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** 8",
            commonErrors: ["Adding instead of subtracting."],
          },
        },
        {
          id: "chem12-u1-atomic-structure-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A neutral atom has 11 protons. How many electrons?",
          figure: bohrFigure({
            symbol: "Na",
            shells: [2, 8, 1],
            caption: "Sodium atom: 11 electrons arranged 2-8-1.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Electrons",
                answer: 11,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Neutral atom",
                statement: "Electrons = protons.",
              },
            ],
            steps: [
              {
                reasoning: "Neutral atom: 11 electrons balance 11 protons.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11$",
            commonErrors: ["Thinking electrons = neutrons."],
          },
        },
        {
          id: "chem12-u1-atomic-structure-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Distinguish an isotope from an ion, giving an example of each.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Isotope",
                statement: "Same element, different neutrons.",
              },
              {
                kind: "definition",
                name: "Ion",
                statement: "Charged atom, different electrons.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Isotope: C-12 vs C-14 — same protons, different neutrons. Ion: Na+ lost an electron → positive charge; Cl- gained one → negative charge.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both distinguished with correct examples.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Isotope = neutron variant; ion = charged.**",
            commonErrors: ["Swapping the definitions."],
          },
        },
        {
          id: "chem12-u1-atomic-structure-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The diagram shows a neutral atom of chlorine-35. Use the figure to find its atomic number, mass number, number of neutrons and number of electrons.",
          figure: labeledFigure({
            width: 300,
            height: 230,
            shapes: [
              sCircle(150, 118, 22, {
                fill: "#fecdd3",
                stroke: "#be123c",
                strokeWidth: 2,
              }),
              sCircle(150, 118, 40, {
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: 1.5,
              }),
              sCircle(150, 118, 62, {
                fill: "none",
                stroke: "#94a3b8",
                strokeWidth: 1.5,
              }),
              sCircle(112, 78, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(188, 78, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(96, 118, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(204, 118, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(112, 158, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(188, 158, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(150, 52, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(150, 184, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(74, 96, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(226, 96, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(74, 140, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(226, 140, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(104, 60, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(196, 60, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(104, 176, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
              sCircle(196, 176, 6, {
                fill: "#fde68a",
                stroke: "#b45309",
              }),
            ],
            labels: [
              { text: "17p + 18n", at: [150, 118], anchor: "middle" },
              {
                text: "2, 8, 7 electron shells",
                at: [150, 214],
                anchor: "middle",
              },
            ],
            caption:
              "Chlorine-35 atom: nucleus contains 17 protons and 18 neutrons; 17 electrons fill the shells.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Neutrons",
                answer: 18,
              },
              {
                label: "Electrons",
                answer: 17,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mass number",
                statement: "Mass number = protons + neutrons = 35.",
              },
              {
                kind: "definition",
                name: "Neutral atom",
                statement: "Electrons = protons in a neutral atom.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the counts from the figure: $Z = 17$ protons and mass number $A = 35$.",
                working: "n = A - Z = 35 - 17",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the neutron count.",
                working: "n = 18",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The atom is neutral, so electron count equals proton count: 17 electrons.",
                working: "e^- = 17",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Neutrons $= 18$; electrons $= 17$",
            commonErrors: [
              "Adding protons and mass number instead of subtracting.",
              "Counting electrons as 18 by confusing neutrons with electrons.",
            ],
            examinerNote: "M1 for reading Z and A from the figure. Allow ecf.",
          },
        },
      ],
    },
  ],
};

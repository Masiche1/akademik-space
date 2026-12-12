import type { Lesson } from "../../../types.ts";
import { acctTable, graphFigure, periodicTableFigure } from "../figures.ts";

export const lesson12: Lesson = {
  id: "chem12-u1-lesson-1-2",
  code: "1-2",
  title: "Periodic Trends",
  goal: "I CAN explain periodic trends in atomic radius, ionization energy and electronegativity.",
  standards: ["HS-PS1-1"],
  vocabulary: [
    { term: "Atomic radius", definition: "Atom size." },
    { term: "Ionization energy", definition: "Energy to remove electron." },
    { term: "Electronegativity", definition: "Electron attraction." },
    { term: "Period", definition: "Horizontal row." },
    { term: "Group", definition: "Vertical column, similar properties." },
  ],
  concepts: [
    {
      id: "chem12-u1-periodic-trends",
      title: "Periodic trends",
      skill: "Explain trends across periods and down groups.",
      lesson: {
        sections: [
          {
            heading: "Across a period",
            figure: graphFigure({
              x: [10, 18],
              y: [80, 200],
              series: [
                {
                  kind: "points",
                  points: [
                    [11, 186],
                    [12, 160],
                    [13, 143],
                    [14, 117],
                    [15, 110],
                    [16, 104],
                    [17, 99],
                  ],
                  color: "#2563eb",
                  label: "atomic radius (pm)",
                },
              ],
              points: [
                { at: [11, 186], label: "Na" },
                { at: [17, 99], label: "Cl" },
              ],
              caption:
                "Period 3 atomic radii fall from Na to Cl as nuclear charge increases.",
            }),
            body: "Moving left to right: atomic radius decreases (more protons pull electrons closer), ionization energy increases (harder to remove electrons), electronegativity increases (stronger pull on shared electrons).",
          },
          {
            heading: "Down a group",
            figure: acctTable(
              ["Group 17", "Atomic radius", "Ionization energy", "Electronegativity"],
              [
                ["F", "smallest", "highest", "3.98"],
                ["Cl", "↑", "↓", "3.16"],
                ["Br", "↑", "↓", "2.96"],
                ["I", "largest", "lowest", "2.66"],
              ],
              {
                caption:
                  "Down group 17, extra electron shells make atoms larger and outer electrons easier to remove.",
              },
            ),
            body: "Moving top to bottom: atomic radius increases (more electron shells), ionization energy decreases (outer electrons farther away), electronegativity decreases (except noble gases). Metals tend left/bottom, nonmetals right/top.",
          },
        ],
        keyFormulas: [
          { name: "Across", statement: "Radius ↓, IE ↑, EN ↑." },
          { name: "Down", statement: "Radius ↑, IE ↓, EN ↓." },
        ],
        workedExample: {
          problem: "Which has higher electronegativity: Na or Cl?",
          figure: periodicTableFigure({
            highlight: ["Na", "Cl"],
            caption: "Na (group 1) and Cl (group 17) — both highlighted.",
          }),
          solution:
            "Cl — it's to the right in period 3, so higher electronegativity.",
        },
      },
      questions: [
        {
          id: "chem12-u1-periodic-trends-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Atomic radius generally ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "increases across a period",
              },
              {
                id: "b",
                text: "decreases across a period",
              },
              {
                id: "c",
                text: "stays constant",
              },
              {
                id: "d",
                text: "doubles each period",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Atomic radius",
                statement: "Decreases left→right.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Atomic radius decreases across a period due to increased nuclear charge.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** decreases across a period",
            commonErrors: ["Reversing the trend."],
          },
        },
        {
          id: "chem12-u1-periodic-trends-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which element has the highest electronegativity?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Na",
              },
              {
                id: "b",
                text: "Cl",
              },
              {
                id: "c",
                text: "K",
              },
              {
                id: "d",
                text: "Ca",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electronegativity",
                statement: "Increases right and up.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cl is top-right region — highest electronegativity among these.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Cl",
            commonErrors: ["Choosing a metal."],
          },
        },
        {
          id: "chem12-u1-periodic-trends-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "The periodic table has 18 groups (columns). How many?",
          figure: periodicTableFigure({
            caption:
              "Groups are the vertical columns; this table shows groups 1, 2 and 13–18.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Groups",
                answer: 18,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Group",
                statement: "18 vertical columns.",
              },
            ],
            steps: [
              {
                reasoning: "18 groups.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$18$",
            commonErrors: ["Counting periods instead."],
          },
        },
        {
          id: "chem12-u1-periodic-trends-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Explain why Cl has a smaller atomic radius than Na even though it has more protons and electrons.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Radius",
                statement: "Decreases across period.",
              },
              {
                kind: "skill",
                name: "Nuclear charge",
                statement: "More protons pull harder.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both are in period 3. Cl has 17 protons vs Na's 11 — greater nuclear charge pulls electrons closer, so Cl's radius is smaller despite more electrons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correctly explains nuclear charge effect.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**More protons = smaller radius across period.**",
            commonErrors: ["Thinking more electrons = bigger always."],
          },
        },
        {
          id: "chem12-u1-periodic-trends-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table gives Pauling electronegativity values for group 17. Calculate how much larger the electronegativity of fluorine is than that of iodine.",
          figure: acctTable(
            ["Element", "Electronegativity (Pauling)"],
            [
              ["F", "3.98"],
              ["Cl", "3.16"],
              ["Br", "2.96"],
              ["I", "2.66"],
            ],
            {
              title: "Group 17 electronegativity",
              caption: "Electronegativity falls down the group.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Difference",
                answer: 1.32,
                unit: "Pauling units",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Electronegativity trend",
                statement: "Decreases down a group.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the values from the figure: F = 3.98 and I = 2.66.",
                working: "\\Delta EN = 3.98 - 2.66",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Subtract to find the difference.",
                working: "\\Delta EN = 1.32",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the answer with units.",
                working: "1.32\\ \\text{Pauling units}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.32$",
            commonErrors: [
              "Subtracting in the wrong order and giving a negative value.",
              "Using Cl instead of F or Br instead of I.",
            ],
            examinerNote: "M1 for correct values read from the table. Allow ecf.",
          },
        },
      ],
    },
  ],
};

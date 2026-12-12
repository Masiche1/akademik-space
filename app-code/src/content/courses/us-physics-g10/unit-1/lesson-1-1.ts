import type { Lesson } from "../../../types.ts";
import { acctTable, forceDiagram, graphFigure } from "../figures.ts";

export const lesson11: Lesson = {
  id: "phys10-u1-lesson-1-1",
  code: "1-1",
  title: "Newton's Laws of Motion",
  goal: "I CAN apply Newton's three laws to explain and predict motion.",
  standards: ["HS-PS2-1"],
  vocabulary: [
    { term: "Force", definition: "Push or pull measured in newtons." },
    { term: "Inertia", definition: "Resistance to change in motion." },
    { term: "Acceleration", definition: "Rate of change of velocity." },
    { term: "Net force", definition: "Vector sum of all forces." },
    {
      term: "Normal force",
      definition: "Support force perpendicular to surface.",
    },
  ],
  concepts: [
    {
      id: "phys10-u1-newtons-laws",
      title: "Newton's laws",
      skill: "Apply Newton's three laws to motion problems.",
      lesson: {
        sections: [
          {
            heading: "The three laws",
            figure: acctTable(
              ["Law", "Statement", "Example"],
              [
                ["1st (inertia)", "Velocity stays constant unless net force acts", "Seatbelt holds you forward in a crash"],
                ["2nd", "$F = ma$ — net force equals mass times acceleration", "Heavier box needs more push for same $a$"],
                ["3rd", "Every action has an equal, opposite reaction", "Rocket exhaust pushes rocket forward"],
              ],
              { caption: "Newton's three laws of motion." },
            ),
            body: "First law: an object stays at rest or constant velocity unless a net force acts (inertia). Second law: $F = ma$ — force equals mass times acceleration. Third law: every action has an equal and opposite reaction.",
          },
          {
            heading: "Free-body diagrams",
            figure: forceDiagram({
              forces: [
                { label: "$F$", deg: 0 },
                { label: "$W = mg$", deg: 270 },
                { label: "$N$", deg: 90 },
                { label: "$f$", deg: 180 },
              ],
              body: { w: 2.4, h: 1.6, label: "box" },
              caption:
                "Free-body diagram: only forces **on** the object are drawn; $F_{net}$ gives $a = F_{net}/m$.",
            }),
            body: "To solve problems, draw all forces on an object: weight ($mg$ down), normal force (up), friction, applied forces. The net force determines acceleration: $a = F_{net}/m$.",
          },
        ],
        keyFormulas: [
          { name: "Second law", statement: "$F = ma$" },
          { name: "Weight", statement: "$W = mg$" },
          { name: "Net force", statement: "Vector sum." },
        ],
        workedExample: {
          problem:
            "A 5 kg box is pushed with 20 N on a frictionless floor. What is its acceleration?",
          figure: forceDiagram({
            forces: [{ label: "$F = 20$ N", deg: 0 }],
            body: { w: 2.4, h: 1.6, label: "5 kg" },
            caption: "Only the applied force acts horizontally; weight and normal force cancel vertically.",
          }),
          solution: "$a = F/m = 20/5 = 4$ m/s².",
        },
      },
      questions: [
        {
          id: "phys10-u1-newtons-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's first law is also called the law of ___.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "action-reaction",
              },
              {
                id: "b",
                text: "inertia",
              },
              {
                id: "c",
                text: "acceleration",
              },
              {
                id: "d",
                text: "gravity",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "First law",
                statement: "Objects resist change in motion = inertia.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The first law describes inertia — resistance to changes in motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** inertia",
            commonErrors: ["Confusing with second law."],
          },
        },
        {
          id: "phys10-u1-newtons-laws-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 2 kg object accelerates at 3 m/s². What net force acts on it?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "1.5 N",
              },
              {
                id: "b",
                text: "5 N",
              },
              {
                id: "c",
                text: "6 N",
              },
              {
                id: "d",
                text: "9 N",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Second law",
                statement: "$F = ma = 2 \\times 3 = 6$ N.",
              },
            ],
            steps: [
              {
                reasoning: "$F = ma = 2 \\times 3 = 6$ N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** 6 N",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "phys10-u1-newtons-laws-q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 10 kg object experiences a net force of 50 N. What is its acceleration?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Acceleration",
                answer: 5,
                unit: "m/s²",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Second law",
                statement: "$a = F/m = 50/10 = 5$ m/s².",
              },
            ],
            steps: [
              {
                reasoning: "$a = 50/10 = 5$ m/s².",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5$ m/s²",
            commonErrors: ["Multiplying m by a instead of dividing."],
          },
        },
        {
          id: "phys10-u1-newtons-laws-q4",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A book rests on a table. Identify the action-reaction force pair involving the book and explain why the book doesn't accelerate downward.",
          response: {
            type: "open",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Third law",
                statement: "Equal and opposite forces.",
              },
              {
                kind: "skill",
                name: "Equilibrium",
                statement: "Net force zero.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The book pushes down on the table; the table pushes up on the book (normal force). The book doesn't accelerate because weight down is balanced by normal force up — net force is zero.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Action-reaction pair identified and equilibrium explained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**Table pushes up on book; forces balance.**",
            commonErrors: ["Naming wrong force pair."],
          },
        },
        {
          id: "phys10-u1-newtons-laws-q5",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The velocity-time graph shows a 4 kg sled starting from rest, speeding up uniformly to $6\\ \\text{m/s}$ in $3\\ \\text{s}$, then continuing at constant velocity for another $2\\ \\text{s}$. Calculate the sled's displacement during the whole $5\\ \\text{s}$.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 8],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [3, 6],
                  [5, 6],
                ],
                color: "#2563eb",
                label: "v-t",
              },
            ],
            points: [
              { at: [3, 6], label: "6 m/s" },
            ],
            caption:
              "Velocity-time graph for the sled — the displacement is the area under the line.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "Displacement",
                answer: 21,
                unit: "m",
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Area under v-t graph",
                statement:
                  "The area between a velocity-time graph and the time axis equals displacement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Split the graph into a triangle (first 3 s) and a rectangle (next 2 s).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Triangle area: $\\tfrac{1}{2} \\times 3 \\times 6 = 9$ m.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Rectangle area: $2 \\times 6 = 12$ m; total $9 + 12 = 21$ m.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$21$ m",
            commonErrors: [
              "Using distance = speed × time with a single speed.",
              "Ignoring the triangle and using $5 \\times 6 = 30$ m.",
            ],
          },
        },
      ],
    },
  ],
};

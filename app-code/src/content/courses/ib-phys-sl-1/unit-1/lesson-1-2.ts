import type { Lesson } from "../../../types.ts";
import {
  forceDiagram,
  inclinedPlaneFigure,
  processFigure,
  vectorFigure,
} from "../figures.ts";

export const lesson12: Lesson = {
  id: "physsl-u1-lesson-1-2",
  code: "1-2",
  title: "Newton's Laws and Friction",
  goal: "I CAN apply Newton's three laws of motion, resolve forces, and analyse friction and equilibrium including objects on inclines.",
  standards: ["Paper 1", "Paper 2", "Topic A.2"],
  vocabulary: [
    {
      term: "Force",
      definition:
        "A push or pull measured in newtons (N); a vector quantity that can change an object's velocity.",
    },
    {
      term: "Newton",
      definition:
        "SI unit of force; the force needed to accelerate a 1 kg mass at 1 m/s².",
    },
    {
      term: "Resultant force",
      definition: "The vector sum of all forces acting on a body.",
    },
    {
      term: "Weight",
      definition:
        "Gravitational force on a mass, $W = mg$, acting towards the centre of the Earth; measured in N.",
    },
    {
      term: "Friction",
      definition:
        "Contact force opposing relative motion or its tendency; magnitude $F = \\mu N$ for sliding.",
    },
    {
      term: "Equilibrium",
      definition:
        "State in which the resultant force on a body is zero, so its velocity is constant.",
    },
  ],
  concepts: [
    {
      id: "physsl-u1-newton",
      title: "Newton's laws and the resultant force",
      skill:
        "Apply $F = ma$ and Newton's third law to analyse forces on accelerating bodies.",
      lesson: {
        sections: [
          {
            heading: "Newton's three laws",
            figure: processFigure(
              [
                {
                  title: "1st law — inertia",
                  subtitle: "Constant velocity unless a resultant force acts",
                  icon: "arrow-right",
                },
                {
                  title: "2nd law — F = ma",
                  subtitle: "Resultant force = mass × acceleration",
                  icon: "zap",
                },
                {
                  title: "3rd law — action–reaction",
                  subtitle: "Forces come in equal, opposite pairs",
                  icon: "repeat",
                },
              ],
              { caption: "The three laws underpin every dynamics problem." },
            ),
            body: "**Newton's first law**: an object remains at rest or in uniform motion unless acted on by a resultant force. **Newton's second law**: the acceleration of a body is proportional to the resultant force and inversely proportional to its mass, $F = ma$. **Newton's third law**: when body A exerts a force on body B, body B exerts an equal and opposite force on body A — the pair acts on different bodies, so it never cancels within one body.",
          },
          {
            heading: "Resultant force and weight",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "$m$" },
              forces: [
                { label: "$F$", deg: 0, len: 2.6 },
                { label: "$f$", deg: 180, len: 1.6 },
                { label: "$N$", deg: 90, len: 2.0 },
                { label: "$W = mg$", deg: 270, len: 2.4 },
              ],
              caption:
                "On level ground $N = W$; the resultant horizontal force is $F - f$.",
            }),
            body: "Forces are vectors: resolve or add them along a line before applying $F = ma$. **Weight** $W = mg$ is the gravitational force, with $g = 9.81$ N/kg near the Earth's surface. On a horizontal surface with no vertical acceleration, the normal reaction $N$ equals $mg$.",
          },
          {
            heading: "Free-body reasoning",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "body" },
              centre: true,
              forces: [
                { label: "$P$", deg: 20, len: 2.8 },
                { label: "$W$", deg: 270, len: 2.4 },
                { label: "$N$", deg: 90, len: 2.0 },
                { label: "$f$", deg: 200, len: 1.6 },
              ],
              view: { x: [-5, 5], y: [-2.5, 5.5] },
              caption:
                "Draw every contact and field force on the body before resolving.",
            }),
            body: "Draw a free-body diagram listing every force on the body only. Decide the positive direction, then write $F_{\\text{net}} = \\sum F$. In an **elevator** accelerating upwards, the floor pushes harder than $mg$; accelerating downwards, it pushes less. Apparent weight equals $m(g+a)$ with sign chosen by direction.",
          },
        ],
        keyFormulas: [
          { name: "Second law", statement: "F = ma" },
          { name: "Weight", statement: "W = mg" },
          {
            name: "Apparent weight",
            statement: "N = m(g + a) for upward acceleration",
          },
        ],
        workedExample: {
          problem:
            "A 5.0 kg box is pushed along a frictionless floor with a resultant force of 20 N. Find its acceleration.",
          figure: forceDiagram({
            body: { w: 2.4, h: 1.6, label: "$5.0$ kg" },
            forces: [
              { label: "$F = 20$ N", deg: 0, len: 3 },
              { label: "$W$", deg: 270, len: 2.4 },
              { label: "$N$", deg: 90, len: 2.0 },
            ],
            caption:
              "Frictionless floor: the only horizontal force is the $20$ N push.",
          }),
          solution:
            "$a = \\frac{F}{m} = \\frac{20}{5.0} = 4.0\\ \\text{m/s}^2$ in the direction of the force.",
        },
      },
      questions: [
        {
          id: "physsl-u1-newton-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is the SI unit of force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pascal (Pa)" },
              { id: "b", text: "joule (J)" },
              { id: "c", text: "newton (N)" },
              { id: "d", text: "watt (W)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Newton",
                statement: "1 N = 1 kg m/s².",
              },
            ],
            steps: [
              {
                reasoning: "Force is measured in newtons.",
                working: "\\text{N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** newton (N)",
            commonErrors: ["Confusing force with energy (joule)."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u1-newton-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $4.0$ kg mass accelerates at $3.0$ m/s². What is the resultant force acting on it?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7.0$ N" },
              { id: "b", text: "$1.3$ N" },
              { id: "c", text: "$0.75$ N" },
              { id: "d", text: "$12$ N" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma" },
            ],
            steps: [
              {
                reasoning: "Substitute mass and acceleration into $F=ma$.",
                working: "F = 4.0 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "F = 12\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $12$ N",
            commonErrors: [
              "Dividing mass by acceleration instead of multiplying.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A book rests on a horizontal table. The table exerts an upward normal force of $20$ N on the book. What force does the book exert on the table?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20$ N directed upwards on the book" },
              { id: "b", text: "$20$ N directed downwards on the book" },
              { id: "c", text: "$20$ N directed downwards on the table" },
              { id: "d", text: "$0$ N — the forces cancel" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's third law",
                statement:
                  "For every action force there is an equal and opposite reaction force acting on the other body.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The reaction to the table on the book acts on the table, opposite in direction, equal in magnitude.",
                working: "F_{\\text{book on table}} = 20\\ \\text{N downward}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State direction and body.",
                working: "\\text{downward on the table}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $20$ N directed downwards on the table",
            commonErrors: [
              "Claiming the forces cancel — they act on different bodies.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q4",
          figure: forceDiagram({
            body: { w: 2.4, h: 1.6, label: "person" },
            centre: true,
            forces: [
              { label: "$N$ (scales)", deg: 90, len: 3.4 },
              { label: "$W = mg$", deg: 270, len: 2.4 },
            ],
            view: { x: [-5, 5], y: [-2.5, 5.5] },
            caption:
              "The lift accelerates upwards, so $N > W$ and the person feels heavier.",
          }),
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $60$ kg person stands on weighing scales in a lift. The lift cable pulls the lift upwards so that it accelerates upwards at $1.5$ m/s². Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the weight of the person.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the reading on the scales while the lift accelerates upwards.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the resultant force acting on the person.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the scale reading when the lift moves upwards at constant velocity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg." },
              {
                kind: "formula",
                name: "F = ma",
                statement:
                  "F = ma; apparent weight N = m(g + a) for upward acceleration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight is $W=mg$.",
                working: "W = 60 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 589\\ \\text{N}\\ (588.6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Scale reading is the normal force; for upward acceleration $N = m(g+a)$.",
                working: "N = 60 \\times (9.81 + 1.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "N = 60 \\times 11.31 = 679\\ \\text{N}\\ (678.6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Resultant force produces the acceleration: $F=ma$.",
                working: "F = 60 \\times 1.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 90\\ \\text{N}\\ upward",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "At constant velocity $a=0$, so the normal force equals the weight.",
                working: "N = mg = 589\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the reading.",
                working: "589\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $589$ N (b) $679$ N (c) $90$ N upward (d) $589$ N",
            commonErrors: [
              "Reading the scale as $mg$ during acceleration; forgetting that weight acts downward while normal force acts upward.",
            ],
            examinerNote:
              "FT from (a) in (b) and (d). Values to 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u1-newton-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What is the weight of a $2.0$ kg mass near the Earth's surface? Take $g = 9.81$ N/kg.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.0$ N" },
              { id: "b", text: "$39.2$ N" },
              { id: "c", text: "$19.6$ N" },
              { id: "d", text: "$9.81$ N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg" },
            ],
            steps: [
              {
                reasoning:
                  "Weight is mass times gravitational field strength: $W = mg$.",
                working: "W = 2.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "W = 19.6\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $19.6$ N",
            commonErrors: [
              "Reporting mass (2.0 kg) instead of weight; forgetting to multiply by $g$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Two horizontal forces act on a body: $30$ N directed east and $40$ N directed west. What is the resultant force on the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10$ N east" },
              { id: "b", text: "$70$ N east" },
              { id: "c", text: "$70$ N west" },
              { id: "d", text: "$10$ N west" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resultant force",
                statement: "The vector sum of all forces acting on a body.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The forces are in opposite directions, so subtract the magnitudes.",
                working: "40 - 30 = 10\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The larger force is westward, so the resultant points west.",
                working: "10\\ \\text{N west}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $10$ N west",
            commonErrors: [
              "Adding the magnitudes to get $70$ N; choosing the wrong direction.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "According to Newton's first law of motion, an object moving with constant velocity will...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "accelerate in the direction of motion" },
              { id: "b", text: "speed up unless a force acts on it" },
              { id: "c", text: "come to rest after a short time" },
              {
                id: "d",
                text: "continue at constant velocity unless a resultant force acts on it",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's first law",
                statement:
                  "An object remains at rest or in uniform motion unless acted on by a resultant force.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Newton's first law states that zero resultant force means zero acceleration.",
                working: "F_{\\text{net}} = 0 \\Rightarrow a = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Constant velocity (including rest) continues unless a resultant force acts.",
                working: "v = \\text{constant}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "**(d)** continue at constant velocity unless a resultant force acts on it",
            commonErrors: [
              "Thinking motion requires a force to be maintained — a common Aristotelian misconception.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A mass of $3.0$ kg rests on the Earth's surface where $g = 9.81$ N/kg. Calculate its weight.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the weight in newtons.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Weight in N", answer: 29.4, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight is $W = mg$.",
                working: "W = 3.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 29.4\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$29.4$ N",
            commonErrors: [
              "Giving the mass $3.0$ kg instead of the weight in newtons.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A resultant force of $24$ N acts on a $6.0$ kg mass on a smooth horizontal surface. Calculate the acceleration of the mass.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration in m/s².",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Acceleration in m/s²", answer: 4, unit: "m/s^2" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply Newton's second law $F = ma$.",
                working: "a = \\frac{F}{m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Substitute the force and mass.",
                working: "a = \\frac{24}{6.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 4.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4.0$ m/s²",
            commonErrors: [
              "Multiplying mass by force; dividing force by mass incorrectly.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q10",
          figure: vectorFigure({
            vectors: [
              { label: "$30$ N east", deg: 0, len: 3 },
              { label: "$40$ N west", deg: 180, len: 4 },
            ],
            resultant: { label: "$10$ N west", deg: 180, len: 1 },
            caption:
              "Add vectors head-to-tail: the resultant points west with magnitude $10$ N.",
          }),
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A horizontal force of $18$ N acts on a $3.0$ kg mass on a smooth horizontal surface. Calculate the acceleration of the mass.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration in m/s².",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "Acceleration in m/s²", answer: 6, unit: "m/s^2" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma" },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "On a smooth surface the applied force is the resultant force: $a = F/m$.",
                working: "a = \\frac{18}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 6.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6.0$ m/s²",
            commonErrors: [
              "Including a friction force that does not exist on a smooth surface.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-newton-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $5.0$ kg box rests on a smooth horizontal floor. A horizontal force of $30$ N is applied to the box.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration of the box.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate its velocity after $4.0$ s if it started from rest.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration in m/s²", answer: 6, unit: "m/s^2" },
              { label: "(b) Velocity in m/s", answer: 24, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma." },
              { kind: "formula", name: "v = u + at", statement: "v = u + at." },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Smooth floor so the $30$ N force is the resultant force.",
                working: "a = \\frac{30}{5.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 6.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $v = u + at$ with $u = 0$ and $t = 4.0$ s.",
                working: "v = 6.0 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = 24\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6.0$ m/s² (b) $24$ m/s",
            commonErrors: [
              "Forgetting the floor is smooth so no friction opposes the force.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-newton-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg object on a smooth horizontal surface experiences a force of $12$ N directed to the right and a force of $5.0$ N directed to the left.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the resultant force on the object.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the acceleration of the object.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Resultant force in N", answer: 7, unit: "N" },
              { label: "(b) Acceleration in m/s²", answer: 3.5, unit: "m/s^2" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resultant force",
                statement: "The vector sum of all forces acting on a body.",
              },
              { kind: "formula", name: "F = ma", statement: "F = ma." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opposing forces subtract: $12 - 5.0$.",
                working: "F = 12 - 5.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate; the resultant points right.",
                working: "F = 7.0\\ \\text{N to the right}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $a = F/m$ with the resultant force.",
                working: "a = \\frac{7.0}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "a = 3.5\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $7.0$ N to the right (b) $3.5$ m/s²",
            commonErrors: [
              "Adding the forces to get $17$ N; using one force instead of the resultant in (b).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-newton-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $10$ kg crate on a smooth horizontal floor is pulled by a horizontal force of $60$ N.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration of the crate.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the distance travelled by the crate in $3.0$ s if it starts from rest.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration in m/s²", answer: 6, unit: "m/s^2" },
              { label: "(b) Distance in m", answer: 27, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma." },
              {
                kind: "formula",
                name: "s = ½at²",
                statement: "s = \\frac{1}{2}at^2\\ \\text{from rest}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Smooth floor, so $a = F/m$.",
                working: "a = \\frac{60}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 6.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $s = \\frac{1}{2}at^2$ from rest.",
                working: "s = \\frac{1}{2} \\times 6.0 \\times 3.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = 27\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6.0$ m/s² (b) $27$ m",
            commonErrors: [
              "Using $s = ut + \\frac{1}{2}at^2$ but forgetting $u = 0$ adds nothing — same result; using $v = at$ then stopping early.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-newton-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $70$ kg person stands on weighing scales inside a lift. The lift accelerates upwards at $2.0$ m/s². Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the weight of the person.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the reading on the scales during the upward acceleration.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Weight in N",
                answer: 687,
                unit: "N",
                tolerance: 0.5,
              },
              {
                label: "(b) Scale reading in N",
                answer: 827,
                unit: "N",
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg." },
              {
                kind: "formula",
                name: "Apparent weight",
                statement: "N = m(g + a) for upward acceleration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight is $W = mg$.",
                working: "W = 70 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 686.7 \\approx 687\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "For upward acceleration the normal force is $N = m(g + a)$.",
                working: "N = 70 \\times (9.81 + 2.0)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "N = 826.7 \\approx 827\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $687$ N (b) $827$ N",
            commonErrors: [
              "Reading the scale as $mg$ during acceleration; using $m(g - a)$ for upward motion.",
            ],
            examinerNote: "FT from (a) in (b). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u1-newton-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An $80$ kg person stands on weighing scales in a lift. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the weight of the person.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the scale reading when the lift accelerates upwards at $1.2$ m/s².",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the resultant force acting on the person during this acceleration.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the scale reading when the lift moves downwards at constant velocity.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mg", statement: "W = mg." },
              {
                kind: "formula",
                name: "F = ma and apparent weight",
                statement:
                  "F = ma;\\ N = m(g + a)\\ \\text{upward},\\ N = m(g - a)\\ \\text{downward}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight is $W = mg$.",
                working: "W = 80 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 784.8 \\approx 785\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Upward acceleration: $N = m(g + a)$.",
                working: "N = 80 \\times (9.81 + 1.2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "N = 880.8 \\approx 881\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The resultant force produces the upward acceleration: $F = ma$.",
                working: "F = 80 \\times 1.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate and state direction.",
                working: "F = 96\\ \\text{N upward}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Constant velocity means $a = 0$, so $N = mg$ again.",
                working: "N = 80 \\times 9.81 = 784.8\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the reading.",
                working: "785\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $785$ N (b) $881$ N (c) $96$ N upward (d) $785$ N",
            commonErrors: [
              "Using $m(g - a)$ for upward acceleration; forgetting that apparent weight returns to $mg$ at constant velocity.",
            ],
            examinerNote: "FT from (a) in (b) and (d).",
          },
        },
        {
          id: "physsl-u1-newton-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $12$ kg object on a smooth horizontal surface experiences a force of $50$ N directed to the right and a force of $20$ N directed to the left.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the resultant force on the object.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the acceleration of the object.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate its velocity after $3.0$ s if it started from rest.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the distance travelled in those $3.0$ s.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma." },
              {
                kind: "formula",
                name: "v = u + at and s = ½at²",
                statement:
                  "v = u + at;\\ s = \\frac{1}{2}at^2\\ \\text{from rest}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opposing forces subtract: $50 - 20$.",
                working: "F = 50 - 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate; resultant points right.",
                working: "F = 30\\ \\text{N to the right}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $a = F/m$.",
                working: "a = \\frac{30}{12}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "a = 2.5\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use $v = u + at$ with $u = 0$.",
                working: "v = 2.5 \\times 3.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "v = 7.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Use $s = \\frac{1}{2}at^2$ from rest.",
                working: "s = \\frac{1}{2} \\times 2.5 \\times 3.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "s = 11.25\\ \\text{m} \\approx 11.3\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $30$ N right (b) $2.5$ m/s² (c) $7.5$ m/s (d) $11.3$ m",
            commonErrors: ["Adding the forces; using the wrong mass in (b)."],
            examinerNote: "FT from (b) in (c) and (d).",
          },
        },
      ],
    },
    {
      id: "physsl-u1-friction",
      title: "Friction and equilibrium",
      skill:
        "Use $F = \\mu N$ to analyse friction on horizontal surfaces and inclines, and apply equilibrium conditions.",
      lesson: {
        sections: [
          {
            heading: "Friction",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "block" },
              forces: [
                { label: "$P$", deg: 0, len: 2.8 },
                { label: "$f = \\mu N$", deg: 180, len: 2.0 },
                { label: "$N$", deg: 90, len: 2.0 },
                { label: "$W$", deg: 270, len: 2.4 },
              ],
              caption:
                "Kinetic friction $f = \\mu N$ opposes the sliding direction.",
            }),
            body: "**Friction** is a contact force that opposes relative motion (or its tendency). For sliding, the friction force is $F = \\mu N$ where $\\mu$ is the coefficient of friction and $N$ the normal reaction. On a horizontal surface $N = mg$. Static friction can be less than $\\mu N$ — an object at rest experiences only the friction needed to prevent motion, up to a maximum of $\\mu_s N$.",
          },
          {
            heading: "Forces on an incline",
            figure: inclinedPlaneFigure({
              angleDeg: 30,
              caption:
                "Resolve $mg$ into $mg\\sin\\theta$ along the slope and $mg\\cos\\theta$ into the slope; $N = mg\\cos\\theta$ on a fixed incline.",
            }),
            body: "On a slope at angle $\\theta$, resolve the weight into components: $mg\\sin\\theta$ down the slope and $mg\\cos\\theta$ into the plane, so $N = mg\\cos\\theta$. An object sliding down at constant speed has friction $F = \\mu mg\\cos\\theta$ acting up the slope. For equilibrium along the slope, applied forces must balance $mg\\sin\\theta$.",
          },
          {
            heading: "Equilibrium",
            figure: forceDiagram({
              body: { w: 2.4, h: 1.6, label: "crate" },
              forces: [
                { label: "$P$", deg: 0, len: 2.6 },
                { label: "$f$", deg: 180, len: 2.6 },
                { label: "$N$", deg: 90, len: 2.0 },
                { label: "$W$", deg: 270, len: 2.4 },
              ],
              caption:
                "Constant speed means zero resultant force: $P = f$ horizontally and $N = W$ vertically.",
            }),
            body: "An object is in **equilibrium** when the resultant force is zero in every direction; it then has zero acceleration (it may be at rest or moving at constant velocity). Typical problems give constant-speed motion and ask for the applied force, which must equal the friction.",
          },
        ],
        keyFormulas: [
          { name: "Friction", statement: "F = \\mu N" },
          { name: "Normal on incline", statement: "N = mg\\cos\\theta" },
          {
            name: "Weight components",
            statement:
              "mg\\sin\\theta\\ \\text{along slope},\\ mg\\cos\\theta\\ \\text{into plane}",
          },
        ],
        workedExample: {
          problem:
            "A $2.0$ kg block slides at constant speed down a $30^\\circ$ incline with $\\mu = 0.20$. Find the friction force. Take $g = 9.81$ N/kg.",
          figure: inclinedPlaneFigure({
            angleDeg: 30,
            caption:
              "At constant speed the friction force $\\mu N$ up the slope balances $mg\\sin\\theta$ down the slope.",
          }),
          solution:
            "$N = mg\\cos 30^\\circ = 2.0 \\times 9.81 \\times 0.866 = 17.0$ N. Then $F = \\mu N = 0.20 \\times 17.0 = 3.4$ N.",
        },
      },
      questions: [
        {
          id: "physsl-u1-friction-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "In which direction does the friction force act on a sliding block?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Vertically upwards" },
              { id: "b", text: "Perpendicular to the surface" },
              { id: "c", text: "Opposite to the direction of relative motion" },
              { id: "d", text: "In the same direction as the motion" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Friction",
                statement: "Friction opposes relative motion or its tendency.",
              },
            ],
            steps: [
              {
                reasoning: "Friction always opposes sliding.",
                working: "\\text{opposite to motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Opposite to the direction of relative motion",
            commonErrors: [
              "Thinking friction assists motion; confusing friction with normal force.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u1-friction-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $10$ kg box slides on a horizontal floor with coefficient of friction $\\mu = 0.30$. Take $g = 9.81$ N/kg. What is the friction force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3.27$ N" },
              { id: "b", text: "$294$ N" },
              { id: "c", text: "$29.4$ N" },
              { id: "d", text: "$98.1$ N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = μN", statement: "F = \\mu N" },
            ],
            steps: [
              {
                reasoning:
                  "On a horizontal surface $N = mg = 10 \\times 9.81 = 98.1$ N.",
                working: "N = 98.1\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction $F = \\mu N = 0.30 \\times 98.1$.",
                working: "F = 29.4\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $29.4$ N",
            commonErrors: [
              "Using $mg$ as the answer directly (98.1 N is the normal force).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A $2.0$ kg block slides down a rough $30^\\circ$ incline. The coefficient of kinetic friction is $\\mu = 0.20$. Take $g = 9.81$ N/kg. What is the friction force on the block?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.81$ N" },
              { id: "b", text: "$17.0$ N" },
              { id: "c", text: "$3.4$ N" },
              { id: "d", text: "$19.6$ N" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta on an incline.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N." },
            ],
            steps: [
              {
                reasoning:
                  "Normal force $N = mg\\cos 30^\\circ = 2.0 \\times 9.81 \\times 0.866 = 17.0$ N.",
                working: "N = 17.0\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction $F = \\mu N = 0.20 \\times 17.0 = 3.4$ N.",
                working: "F = 3.4\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $3.4$ N",
            commonErrors: [
              "Using $N = mg$ instead of $mg\\cos\\theta$; using $mg\\sin\\theta$ as the normal force.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $5.0$ kg crate is pulled along a horizontal floor at constant speed by a horizontal force $P$. The coefficient of kinetic friction is $\\mu = 0.40$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the normal reaction force on the crate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the friction force acting on the crate.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the applied force $P$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the work done against friction when the crate moves $8.0$ m.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg",
                statement: "N = mg on a horizontal surface.",
              },
              {
                kind: "formula",
                name: "F = μN and equilibrium",
                statement: "F = \\mu N; constant speed means P = friction.",
              },
              { kind: "formula", name: "W = Fs", statement: "W = Fs." },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Normal reaction equals weight on a horizontal floor.",
                working: "N = 5.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "N = 49.1\\ \\text{N}\\ (49.05)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Friction $F = \\mu N$.",
                working: "F = 0.40 \\times 49.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 19.6\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Constant speed means zero acceleration, so $P$ balances friction.",
                working: "P = 19.6\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the force.",
                working: "P = 19.6\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Work against friction $W = Fs$ with $s = 8.0$ m.",
                working: "W = 19.62 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "W = 157\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $49.1$ N (b) $19.6$ N (c) $P = 19.6$ N (d) $157$ J",
            commonErrors: [
              "Assuming $P$ exceeds friction because the crate moves; it moves at constant speed so forces balance.",
            ],
            examinerNote: "FT from (b) in (c) and (d).",
          },
        },
        {
          id: "physsl-u1-friction-q5",
          figure: forceDiagram({
            body: { w: 2.4, h: 1.6, label: "crate" },
            forces: [
              { label: "$P$", deg: 0, len: 2.8 },
              { label: "$f = \\mu N$", deg: 180, len: 1.8 },
              { label: "$N$", deg: 90, len: 2.0 },
              { label: "$W$", deg: 270, len: 2.4 },
            ],
            caption:
              "Constant speed: the pull $P$ exactly balances kinetic friction $\\mu N$.",
          }),
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "What does the coefficient of friction $\\mu$ between two surfaces in contact depend on?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The speed of sliding" },
              { id: "b", text: "The applied force" },
              { id: "c", text: "The nature of the surfaces in contact" },
              { id: "d", text: "The mass of the object" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coefficient of friction",
                statement:
                  "\\mu is a property of the pair of surfaces in contact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In the simple model $F = \\mu N$, $\\mu$ characterises the surfaces, not the motion.",
                working: "\\mu = \\text{surface property}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It does not depend on mass, speed or applied force.",
                working: "\\mu \\neq f(m,\\, v,\\, F)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** The nature of the surfaces in contact",
            commonErrors: [
              "Thinking heavier objects have larger $\\mu$; $\\mu$ is independent of mass.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A block rests on a rough incline at an angle $\\theta$ to the horizontal. What is the normal reaction force on the block?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$mg\\cos\\theta$" },
              { id: "b", text: "$mg$" },
              { id: "c", text: "$\\mu mg$" },
              { id: "d", text: "$mg\\sin\\theta$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta\\ \\text{on an incline}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resolve the weight into components; the component into the plane is $mg\\cos\\theta$.",
                working: "W_{\\perp} = mg\\cos\\theta",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With no acceleration perpendicular to the plane, $N$ balances this component.",
                working: "N = mg\\cos\\theta",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $mg\\cos\\theta$",
            commonErrors: [
              "Using $N = mg$ as on a horizontal surface; confusing $\\sin\\theta$ and $\\cos\\theta$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A crate is pulled along a rough horizontal floor at constant speed by a horizontal force $P$. What is the magnitude of $P$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal to the weight of the crate" },
              { id: "b", text: "Zero" },
              { id: "c", text: "Equal to the friction force" },
              { id: "d", text: "Equal to $\\mu mg^2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement:
                  "Constant speed means zero resultant force, so forces balance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Constant speed means zero acceleration, hence zero resultant force.",
                working: "F_{\\text{net}} = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Horizontally, $P$ must balance the friction force.",
                working: "P = F_{\\text{friction}}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Equal to the friction force",
            commonErrors: [
              "Thinking $P$ must exceed friction for motion to occur — it only needs to exceed friction to accelerate.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $4.0$ kg box slides on a rough horizontal floor where $\\mu = 0.25$. Take $g = 9.81$ N/kg. Calculate the friction force on the box.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the friction force in newtons.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Friction force in N", answer: 9.81, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg",
                statement: "N = mg on a horizontal surface.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N" },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Combine $N = mg$ and $F = \\mu N$ to get $F = \\mu mg$.",
                working: "F = 0.25 \\times 4.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 9.81\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9.81$ N",
            commonErrors: [
              "Using $N = mg$ as the final answer; dropping the factor $\\mu$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A $6.0$ kg crate rests on a rough horizontal floor where $\\mu = 0.20$. Take $g = 9.81$ N/kg. Calculate the friction force acting on the crate.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the friction force in newtons.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "Friction force in N",
                answer: 11.8,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg",
                statement: "N = mg on a horizontal surface.",
              },
              {
                kind: "formula",
                name: "F = μN",
                statement: "F = \\mu N;\\ F_{\\max} = \\mu N",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum friction $F = \\mu N = \\mu mg$.",
                working: "F = 0.20 \\times 6.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 11.8\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11.8$ N",
            commonErrors: [
              "Reporting the normal force $58.9$ N instead of the friction force.",
            ],
            examinerNote:
              "M1 A1. Note: this is the maximum friction; the actual static friction may be less.",
          },
        },
        {
          id: "physsl-u1-friction-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A $5.0$ kg block slides at constant speed down a rough $25^\\circ$ incline. The coefficient of kinetic friction is $\\mu = 0.30$. Take $g = 9.81$ N/kg. Calculate the friction force on the block.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the friction force in newtons.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "Friction force in N",
                answer: 13.3,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta on an incline.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N" },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Normal reaction on the incline: $N = mg\\cos\\theta$.",
                working:
                  "N = 5.0 \\times 9.81 \\times \\cos 25^\\circ = 44.5\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Kinetic friction $F = \\mu N$.",
                working: "F = 0.30 \\times 44.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 13.3\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$13.3$ N",
            commonErrors: [
              "Using $N = mg$ instead of $mg\\cos\\theta$; using $mg\\sin\\theta$ as the normal force.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "physsl-u1-friction-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $8.0$ kg box is pulled at constant speed along a rough horizontal floor by a horizontal force $P$. The coefficient of kinetic friction is $\\mu = 0.35$.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the friction force acting on the box.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the applied force $P$.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Friction force in N",
                answer: 27.5,
                unit: "N",
                tolerance: 0.05,
              },
              {
                label: "(b) Applied force in N",
                answer: 27.5,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "F = μN",
                statement: "F = \\mu N with N = mg.",
              },
              {
                kind: "principle",
                name: "Equilibrium",
                statement:
                  "Constant speed means the applied force equals the friction force.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Friction $F = \\mu N = \\mu mg$.",
                working: "F = 0.35 \\times 8.0 \\times 9.81",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 27.5\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Constant speed means zero resultant force, so $P$ balances friction.",
                working: "P = 27.5\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the force.",
                working: "P = 27.5\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $27.5$ N (b) $P = 27.5$ N",
            commonErrors: [
              "Assuming $P$ must be larger than friction because the box moves.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-friction-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg block slides down a rough $30^\\circ$ incline. The coefficient of kinetic friction is $\\mu = 0.30$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the normal reaction force on the block.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the friction force on the block.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Normal reaction in N",
                answer: 17.0,
                unit: "N",
                tolerance: 0.05,
              },
              {
                label: "(b) Friction force in N",
                answer: 5.1,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta on an incline.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal reaction $N = mg\\cos 30^\\circ$.",
                working: "N = 2.0 \\times 9.81 \\times \\cos 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "N = 17.0\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Friction $F = \\mu N$.",
                working: "F = 0.30 \\times 17.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 5.10\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $17.0$ N (b) $5.10$ N",
            commonErrors: [
              "Using $N = mg$; using $mg\\sin\\theta$ as the normal force.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-friction-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $4.0$ kg block slides down a rough $20^\\circ$ incline. The coefficient of kinetic friction is $\\mu = 0.40$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the normal reaction force on the block.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the friction force on the block.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Normal reaction in N",
                answer: 36.9,
                unit: "N",
                tolerance: 0.05,
              },
              {
                label: "(b) Friction force in N",
                answer: 14.8,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta on an incline.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N" },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal reaction $N = mg\\cos 20^\\circ$.",
                working: "N = 4.0 \\times 9.81 \\times \\cos 20^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "N = 36.9\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Friction $F = \\mu N$.",
                working: "F = 0.40 \\times 36.9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 14.8\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $36.9$ N (b) $14.8$ N",
            commonErrors: [
              "Using $\\sin 20^\\circ$ instead of $\\cos 20^\\circ$ for the normal force.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u1-friction-q14",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $10$ kg crate rests on a rough $30^\\circ$ incline and is held in place by a rope parallel to the slope. The coefficient of static friction is $\\mu_s = 0.40$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the component of the crate's weight acting down the slope.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the minimum tension in the rope needed to prevent the crate from slipping.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Weight component in N",
                answer: 49.1,
                unit: "N",
                tolerance: 0.05,
              },
              {
                label: "(b) Minimum tension in N",
                answer: 15.1,
                unit: "N",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weight components",
                statement:
                  "mg\\sin\\theta\\ \\text{along slope},\\ mg\\cos\\theta\\ \\text{into plane}.",
              },
              {
                kind: "formula",
                name: "F = μN and equilibrium",
                statement:
                  "F_{\\max} = \\mu_s N;\\ \\text{equilibrium along slope requires balance}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Component of weight down the slope is $mg\\sin\\theta$.",
                working:
                  "W_{\\parallel} = 10 \\times 9.81 \\times \\sin 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W_{\\parallel} = 49.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Maximum friction up the slope is $\\mu_s mg\\cos\\theta = 0.40 \\times 10 \\times 9.81 \\times \\cos 30^\\circ = 34.0$ N; minimum tension makes up the difference.",
                working: "T_{\\min} = 49.05 - 34.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "T_{\\min} = 15.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $49.1$ N (b) $15.1$ N",
            commonErrors: [
              "Using $mg\\cos\\theta$ for the down-slope component; ignoring friction so tension equals the full weight component.",
            ],
            examinerNote:
              "FT from (a). Friction is assumed to act up the slope at its maximum for minimum tension.",
          },
        },
        {
          id: "physsl-u1-friction-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $5.0$ kg crate is placed on a rough $35^\\circ$ incline. The coefficient of static friction is $\\mu_s = 0.30$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the normal reaction force on the crate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the maximum static friction force available.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the component of the crate's weight acting down the slope.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the additional force parallel to the slope needed to hold the crate in equilibrium.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "N = mg cos θ",
                statement: "N = mg\\cos\\theta.",
              },
              {
                kind: "formula",
                name: "F = μN",
                statement: "F_{\\max} = \\mu_s N.",
              },
              {
                kind: "formula",
                name: "Weight components",
                statement: "mg\\sin\\theta\\ \\text{down the slope}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Normal reaction $N = mg\\cos 35^\\circ$.",
                working: "N = 5.0 \\times 9.81 \\times \\cos 35^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "N = 40.2\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Maximum static friction $F = \\mu_s N$.",
                working: "F = 0.30 \\times 40.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 12.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Down-slope component of weight is $mg\\sin 35^\\circ$.",
                working:
                  "W_{\\parallel} = 5.0 \\times 9.81 \\times \\sin 35^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "W_{\\parallel} = 28.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Since $28.1 > 12.1$ the crate would slide; the extra force up the slope makes up the shortfall: $28.1 - 12.1$.",
                working: "F_{\\text{extra}} = 28.14 - 12.05",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "F_{\\text{extra}} = 16.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $40.2$ N (b) $12.1$ N (c) $28.1$ N (d) $16.1$ N",
            commonErrors: [
              "Comparing friction with $mg$ instead of the down-slope component; forgetting friction acts up the slope.",
            ],
            examinerNote: "FT from (a) in (b) and (c) in (d).",
          },
        },
        {
          id: "physsl-u1-friction-q16",
          figure: inclinedPlaneFigure({
            angleDeg: 20,
            caption:
              "The rope pulls parallel to the slope; friction $\\mu N$ also acts up the slope at constant speed.",
          }),
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $3.0$ kg block is pulled at constant speed up a rough $20^\\circ$ incline by a rope parallel to the slope. The coefficient of kinetic friction is $\\mu = 0.35$. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the component of the block's weight acting down the slope.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the normal reaction force on the block.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the friction force acting on the block.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the tension in the rope.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Weight components",
                statement:
                  "mg\\sin\\theta\\ \\text{along slope},\\ mg\\cos\\theta\\ \\text{into plane}.",
              },
              { kind: "formula", name: "F = μN", statement: "F = \\mu N." },
              {
                kind: "principle",
                name: "Equilibrium",
                statement:
                  "Constant speed: tension balances weight component plus friction.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Down-slope component of weight is $mg\\sin 20^\\circ$.",
                working:
                  "W_{\\parallel} = 3.0 \\times 9.81 \\times \\sin 20^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W_{\\parallel} = 10.1\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Normal reaction $N = mg\\cos 20^\\circ$.",
                working: "N = 3.0 \\times 9.81 \\times \\cos 20^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "N = 27.7\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Kinetic friction $F = \\mu N$ acts down the slope opposing the motion.",
                working: "F = 0.35 \\times 27.7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "F = 9.68\\ \\text{N} \\approx 9.7\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Constant speed up the slope: tension balances weight component plus friction: $T = mg\\sin\\theta + \\mu mg\\cos\\theta$.",
                working: "T = 10.07 + 9.68",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "T = 19.8\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $10.1$ N (b) $27.7$ N (c) $9.7$ N (d) $T = 19.8$ N",
            commonErrors: [
              "Subtracting friction instead of adding it when pulling up the slope; using $N = mg$.",
            ],
            examinerNote: "FT from (b) in (c) and (d).",
          },
        },
        {
          id: "physsl-u1-friction-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $2.0$ kg block is released from rest on a smooth (frictionless) incline at the angle shown. Take $g = 9.81$ N/kg.",
          figure: inclinedPlaneFigure({
            angleDeg: 30,
            caption:
              "The incline is smooth — only the component of weight along the slope produces acceleration.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the component of the block's weight acting down the slope.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the acceleration of the block down the slope.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Weight component in N",
                answer: 9.81,
                unit: "N",
                tolerance: 0.01,
              },
              {
                label: "(b) Acceleration in m/s²",
                answer: 4.91,
                unit: "m/s^2",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Incline resolution",
                statement:
                  "Component along slope $= mg\\sin\\theta$; $a = g\\sin\\theta$ on a smooth incline.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The weight component down the slope is $mg\\sin\\theta$ with $\\theta = 30^\\circ$ from the figure.",
                working: "F = 2.0 \\times 9.81 \\times \\sin 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 9.81\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "On a smooth incline $a = \\frac{F}{m} = g\\sin\\theta$.",
                working: "a = \\frac{9.81}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate (equivalently $a = 9.81 \\times 0.5$).",
                working: "a = 4.91\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $9.81$ N (b) $4.91$ m/s²",
            commonErrors: [
              "Using $mg\\cos\\theta$ (the into-slope component); forgetting that a smooth incline has no friction.",
            ],
            examinerNote: "M1 A1 in each part.",
          },
        },
      ],
    },
  ],
};

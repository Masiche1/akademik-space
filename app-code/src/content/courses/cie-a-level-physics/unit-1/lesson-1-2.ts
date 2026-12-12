import type { Lesson } from "../../../types.ts";
import {
  collisionFigure,
  connectedBlocksFigure,
  forceDiagram,
  forceTimeGraph,
  inclinedPlaneFigure,
  motionGraph,
  vectorFigure,
} from "../figures.ts";

export const lesson112: Lesson = {
  id: "cial-p-u1-lesson-1-2",
  code: "1-2",
  title: "Newton's laws and momentum",
  goal: "I CAN apply Newton's laws, resolve forces and use conservation of momentum.",
  standards: ["9702 3: dynamics, momentum"],
  vocabulary: [
    { term: "Force", definition: "Push or pull measured in newtons ($N$)." },
    { term: "Weight", definition: "Gravitational force on mass — $W = mg$." },
    {
      term: "Friction",
      definition: "Force opposing relative motion between surfaces.",
    },
    { term: "Momentum", definition: "Mass × velocity — $p = mv$ (vector)." },
    {
      term: "Impulse",
      definition: "Force × time = change in momentum — $Ft = \\Delta p$.",
    },
    {
      term: "Normal reaction",
      definition: "Contact force perpendicular to surface.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u1-newton",
      title: "Newton's laws and forces",
      skill: "Apply Newton's three laws and resolve forces on inclined planes.",
      lesson: {
        sections: [
          {
            heading: "Three laws",
            figure: forceDiagram({
              body: { label: "block", w: 2.6, h: 1.4 },
              centre: true,
              forces: [
                { label: "$W = mg$", deg: 270, len: 2.0 },
                { label: "$N$", deg: 90, len: 2.0 },
                { label: "$F$ applied", deg: 0, len: 2.4 },
                { label: "$F_f$", deg: 180, len: 1.8 },
              ],
              caption:
                "Free-body diagram: weight down, normal reaction up, applied force and friction horizontal.",
            }),
            body: "1st: object stays at rest/uniform motion unless net force acts. 2nd: $F = ma$ (net force). 3rd: every action has equal opposite reaction. Weight $W = mg$ acts vertically down; normal reaction perpendicular to surface; friction opposes motion.",
          },
          {
            heading: "Resolving forces",
            figure: inclinedPlaneFigure({
              angleDeg: 30,
              caption:
                "Weight resolves into $mg\\sin\\theta$ along the slope and $mg\\cos\\theta$ into the slope ($N = mg\\cos\\theta$).",
            }),
            body: "On a slope at angle $\\theta$: weight component along slope $= mg\\sin\\theta$, perpendicular $= mg\\cos\\theta$. Resolve all forces parallel and perpendicular to motion; apply $F = ma$ in each direction. Friction $F_f = \\mu N$ where $\\mu$ = coefficient of friction, $N$ = normal reaction.",
          },
          {
            heading: "Connected bodies",
            figure: connectedBlocksFigure({
              caption:
                "Two masses on a light inextensible string share the same acceleration $a$; tension $T$ is the same throughout.",
            }),
            body: "For two masses on a string/pulley: treat as system ($F_{net} = (m_1+m_2)a$) or separately with tension $T$. Tension same throughout string. Pulley assumed frictionless unless stated.",
          },
        ],
        keyFormulas: [
          { name: "Newton II", statement: "$F = ma$" },
          { name: "Weight", statement: "$W = mg$" },
          { name: "Friction", statement: "$F_f = \\mu N$" },
        ],
        workedExample: {
          problem:
            "A 5 kg block on a horizontal surface has $\\mu = 0.2$. What force is needed to move it at constant velocity?",
          figure: forceDiagram({
            body: { label: "5 kg", w: 2.6, h: 1.4 },
            forces: [
              { label: "$W$", deg: 270, len: 2.0 },
              { label: "$N$", deg: 90, len: 2.0 },
              { label: "$F$", deg: 0, len: 1.8 },
              { label: "$F_f = \\mu N$", deg: 180, len: 1.8 },
            ],
            caption:
              "Constant velocity → zero resultant → applied force equals friction $\\mu N$.",
          }),
          solution:
            "$N = mg = 5 \\times 9.81 = 49\\ N$; $F_f = 0.2 \\times 49 = 9.8\\ N$; constant velocity → applied force $= 9.8\\ N$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-nw-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the weight of a 2 kg mass ($g = 9.81\\ m\\ s^{-2}$)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\ N$" },
              { id: "b", text: "$19.6\\ N$" },
              { id: "c", text: "$4.9\\ N$" },
              { id: "d", text: "$9.81\\ N$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Weight", statement: "$W = mg$." },
            ],
            steps: [
              {
                reasoning: "$W = 2 \\times 9.81 = 19.6\\ N$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$19.6\\ N$",
          },
        },
        {
          id: "cial-p-u1-nw-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 10 kg box is pulled with 50 N on a rough surface ($\\mu = 0.3$). Find acceleration.",
          figure: forceDiagram({
            body: { label: "10 kg", w: 2.6, h: 1.4 },
            forces: [
              { label: "$W$", deg: 270, len: 2.2 },
              { label: "$N$", deg: 90, len: 2.2 },
              { label: "$F = 50$ N", deg: 0, len: 2.6 },
              { label: "$F_f = \\mu N$", deg: 180, len: 2.2 },
            ],
            caption:
              "Resolve horizontally: $F - F_f = ma$; vertically: $N = mg$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton II",
                statement: "$F_{net} = ma$; $F_f = \\mu N$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$N = mg = 98.1\\ N$; $F_f = 0.3 \\times 98.1 = 29.4\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F_{net} = 50 - 29.4 = 20.6\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$a = 20.6/10 = 2.06\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = 2.06\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-nw-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A block slides down a frictionless slope at 30°. Find its acceleration.",
          figure: inclinedPlaneFigure({
            angleDeg: 30,
            caption:
              "Frictionless: only $mg\\sin 30°$ acts along the slope → $a = g\\sin 30°$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclined plane",
                statement: "Resolve weight: $mg\\sin\\theta$ along slope.",
              },
            ],
            steps: [
              {
                reasoning: "Component along slope $= mg\\sin 30° = 0.5mg$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$F = ma$: $0.5mg = ma$ → $a = 0.5g$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$a = 4.9\\ m\\ s^{-2}$ down the slope.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Direction down slope; frictionless assumed.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$a = 4.9\\ m\\ s^{-2}$ down slope",
          },
        },
        {
          id: "cial-p-u1-nw-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Newton's laws.",
          parts: [
            { label: "a", prompt: "State Newton's three laws.", marks: 3 },
            {
              label: "b",
              prompt: "A 5 kg mass accelerates at 3 m/s². Find net force.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "What is friction $F_f$ when $\\mu = 0.4$ and $N = 100\\ N$?",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "On a 30° slope, what fraction of weight acts along the slope?",
              marks: 2,
            },
            {
              label: "e",
              prompt: "Explain Newton's third law with an example.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton's laws",
                statement: "F=ma; action-reaction pairs.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three laws stated correctly.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$F = 5 \\times 3 = 15\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$F_f = 0.4 \\times 100 = 40\\ N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$mg\\sin 30° = 0.5mg$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Half the weight.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Action-reaction pair on different bodies.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Example: book on table — book pushes table, table pushes book.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) 3 laws (b) 15 N (c) 40 N (d) half weight (e) action-reaction",
          },
        },
        {
          id: "cial-p-u1-nw-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Joule" },
              { id: "b", text: "Newton ($kg\\ m\\ s^{-2}$)" },
              { id: "c", text: "Pascal" },
              { id: "d", text: "Watt" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Force unit",
                statement: "$1\\ N = 1\\ kg\\ m\\ s^{-2}$ from $F=ma$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Force is measured in newtons; joule = energy, pascal = pressure, watt = power.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Newton",
          },
        },
        {
          id: "cial-p-u1-nw-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "An 8 kg box is pulled along a horizontal surface at constant velocity. The coefficient of friction is $\\mu = 0.25$. Calculate the applied force. Take $g = 9.81\\ m\\ s^{-2}$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "applied force",
                answer: 19.62,
                unit: "N",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Friction",
                statement:
                  "$F_f = \\mu N$; constant velocity → applied force = friction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$N = mg = 8 \\times 9.81 = 78.48\\ N$; $F_f = 0.25 \\times 78.48$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$F = 19.62\\ N$.", marks: 1, markCode: "M" },
              {
                reasoning: "Applied force = 19.62 N.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = 19.62\\ N$",
          },
        },
        {
          id: "cial-p-u1-nw-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Two masses of 3 kg and 5 kg are connected by a light inextensible string on a smooth horizontal table. A horizontal force of 12 N pulls the 5 kg mass. Find the acceleration of the system.",
          figure: connectedBlocksFigure({
            caption:
              "System mass = 8 kg; the 12 N force accelerates both masses together.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton II",
                statement:
                  "Treat connected bodies as one system: $F = (m_1+m_2)a$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Total mass $= 3 + 5 = 8\\ kg$; no friction on smooth table.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$a = 12/8$.", marks: 1, markCode: "M" },
              { reasoning: "$a = 1.5\\ m\\ s^{-2}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$a = 1.5\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-nw-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A block rests on a slope inclined at angle $\\theta$ to the horizontal. What is the normal reaction $N$ in terms of $m$ and $g$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$N = mg/\\cos\\theta$" },
              { id: "b", text: "$N = mg\\sin\\theta$" },
              { id: "c", text: "$N = mg$" },
              { id: "d", text: "$N = mg\\cos\\theta$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclined plane",
                statement:
                  "Resolve weight perpendicular to slope: $N = mg\\cos\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Component of weight perpendicular to slope is $mg\\cos\\theta$; normal reaction equals it.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$N = mg\\cos\\theta$",
          },
        },
        {
          id: "cial-p-u1-nw-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 5 kg block slides down a rough slope inclined at $30°$ to the horizontal. The coefficient of sliding friction is $\\mu = 0.2$. Find the acceleration of the block. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: inclinedPlaneFigure({
            angleDeg: 30,
            caption:
              "Sliding down: $a = g(\\sin\\theta - \\mu\\cos\\theta)$ — gravity component minus friction.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "acceleration",
                answer: 3.21,
                unit: "m s^-2",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclined plane",
                statement:
                  "$a = g(\\sin\\theta - \\mu\\cos\\theta)$ for sliding down.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sin 30° = 0.5$; $\\cos 30° = 0.866$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$N = mg\\cos\\theta$; friction $= \\mu mg\\cos\\theta$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$a = g(0.5 - 0.2 \\times 0.866) = 9.81 \\times 0.327$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$a = 3.21\\ m\\ s^{-2}$ down the slope.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = 3.21\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-nw-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Newton's first law of motion states that an object:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Always moves in a circle under a central force",
              },
              {
                id: "b",
                text: "Exerts an equal and opposite force on every object it acts on",
              },
              {
                id: "c",
                text: "Accelerates in proportion to the force applied",
              },
              {
                id: "d",
                text: "Remains at rest or in uniform motion unless acted on by a resultant force",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton I",
                statement:
                  "Zero resultant force → zero acceleration (inertia).",
              },
            ],
            steps: [
              {
                reasoning:
                  "First law = inertia: constant velocity unless net force acts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Remains at rest or uniform motion unless net force acts",
          },
        },
        {
          id: "cial-p-u1-nw-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two masses of 4 kg and 6 kg hang vertically over a frictionless pulley. What is the acceleration of the system? Take $g = 9.81\\ m\\ s^{-2}$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$9.81\\ m\\ s^{-2}$" },
              { id: "b", text: "$0.98\\ m\\ s^{-2}$" },
              { id: "c", text: "$1.96\\ m\\ s^{-2}$" },
              { id: "d", text: "$3.27\\ m\\ s^{-2}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton II",
                statement: "$a = (m_2-m_1)g/(m_1+m_2)$ for Atwood machine.",
              },
            ],
            steps: [
              {
                reasoning: "$a = (6-4) \\times 9.81/10 = 1.96\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = 1.96\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u1-nw-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 5 kg block is held at rest on a frictionless slope inclined at $30°$ to the horizontal. Calculate the force needed to hold it in place. Take $g = 9.81\\ m\\ s^{-2}$.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "holding force",
                answer: 24.5,
                unit: "N",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclined plane",
                statement:
                  "Component along slope $= mg\\sin\\theta$; holding force must equal it.",
              },
            ],
            steps: [
              {
                reasoning: "$F = mg\\sin 30° = 5 \\times 9.81 \\times 0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$F = 24.5\\ N$.", marks: 1, markCode: "M" },
              {
                reasoning: "Force = 24.5 N up the slope.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = 24.5\\ N$",
          },
        },
        {
          id: "cial-p-u1-nw-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pair of forces forms a Newton's third law action–reaction pair?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The weight of a book and its mass" },
              {
                id: "b",
                text: "The applied force on a block and the friction on the block",
              },
              {
                id: "c",
                text: "The weight of a book and the normal reaction on the book",
              },
              {
                id: "d",
                text: "The force of a table on a book and the force of the book on the table",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton III",
                statement:
                  "Action–reaction pairs act on different bodies, equal and opposite.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contact forces between table and book are equal, opposite and on different bodies.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Table on book / book on table",
          },
        },
        {
          id: "cial-p-u1-nw-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two horizontal forces act on an object: 30 N due east and 40 N due north. Calculate the magnitude of the resultant force and its direction relative to east.",
          figure: vectorFigure({
            vectors: [
              { label: "$30$ N east", deg: 0, len: 3 },
              { label: "$40$ N north", deg: 90, len: 3 },
            ],
            resultant: { label: "$R$", deg: 53.1, len: 4.2 },
            caption:
              "Perpendicular forces add as vectors: $R = \\sqrt{30^2+40^2}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "resultant magnitude", answer: 50, unit: "N" },
              {
                label: "angle north of east",
                answer: 53.1,
                unit: "deg",
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vector addition",
                statement:
                  "$R = \\sqrt{F_1^2 + F_2^2}$; $\\theta = \\tan^{-1}(F_2/F_1)$.",
              },
            ],
            steps: [
              {
                reasoning: "$R = \\sqrt{30^2 + 40^2} = \\sqrt{2500} = 50\\ N$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Magnitude = 50 N.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "$\\theta = \\tan^{-1}(40/30) = 53.1°$ north of east.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Direction 53.1° north of east.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 N at 53.1° north of east",
          },
        },
        {
          id: "cial-p-u1-nw-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Newton's laws and inclined planes.",
          parts: [
            {
              label: "a",
              prompt: "State Newton's second law of motion.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A 3 kg mass experiences a net force of 12 N. Find its acceleration.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "A block slides down a frictionless slope at $30°$. Find its acceleration. Take $g = 9.81\\ m\\ s^{-2}$.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "The same block now has $\\mu = 0.25$. Find its acceleration.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Newton II",
                statement:
                  "$F=ma$; on slope resolve $mg\\sin\\theta$ and $\\mu mg\\cos\\theta$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Acceleration proportional to net force, inversely to mass: $F = ma$.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "$a = 12/3$.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "$a = 4\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$a = g\\sin 30° = 9.81 \\times 0.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$a = 4.9\\ m\\ s^{-2}$ down the slope.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Direction down the slope stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "$a = g(\\sin 30° - 0.25\\cos 30°) = 9.81(0.5 - 0.2165)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$a = 9.81 \\times 0.2835 = 2.78\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Acceleration = 2.78 m/s² down slope.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) F=ma (b) 4 m/s² (c) 4.9 m/s² (d) 2.78 m/s²",
          },
        },
        {
          id: "cial-p-u1-nw-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A block on a horizontal surface has a normal reaction of 200 N and coefficient of friction $\\mu = 0.35$. Calculate the friction force.",
          response: {
            type: "numeric",
            parts: [{ label: "friction force", answer: 70, unit: "N" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Friction", statement: "$F_f = \\mu N$." },
            ],
            steps: [
              {
                reasoning: "$F_f = 0.35 \\times 200$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$F_f = 70\\ N$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$F_f = 70\\ N$",
          },
        },
      ],
    },
    {
      id: "cial-p-u1-momentum",
      title: "Momentum and impulse",
      skill: "Apply conservation of momentum and impulse-momentum theorem.",
      lesson: {
        sections: [
          {
            heading: "Momentum",
            figure: vectorFigure({
              vectors: [
                { label: "$\\vec{p}_1 = m_1\\vec{u}_1$", deg: 0, len: 3 },
                { label: "$\\vec{p}_2 = m_2\\vec{u}_2$", deg: 55, len: 2.2 },
              ],
              resultant: { label: "$\\vec{p}_{total}$", deg: 25, len: 3.6 },
              caption:
                "Momentum $\\vec{p} = m\\vec{v}$ is a vector — direction matters when adding momenta.",
            }),
            body: "$p = mv$ — vector quantity. Total momentum conserved in isolated systems (no external force). Collisions: elastic (KE conserved) vs inelastic (KE not conserved, objects may stick).",
          },
          {
            heading: "Conservation of momentum",
            figure: collisionFigure({
              caption:
                "Before: $m_1u_1 + m_2u_2$. After: $m_1v_1 + m_2v_2$. Equal and opposite — total unchanged.",
            }),
            body: "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$. For explosion: total momentum before = 0, after = sum of parts (equal opposite). For collision: solve simultaneous equations. In perfectly inelastic collision objects move together at common velocity.",
          },
          {
            heading: "Impulse",
            figure: forceTimeGraph({
              caption:
                "The shaded area under a force–time graph equals impulse $Ft = \\Delta p$.",
            }),
            body: "$Ft = \\Delta p = m(v - u)$. Force–time graph: area = impulse = change in momentum. Long impact time reduces force (crumple zones, airbags). Short time = large force (hammer).",
          },
        ],
        keyFormulas: [
          { name: "Momentum", statement: "$p = mv$" },
          {
            name: "Conservation",
            statement: "$m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$",
          },
          { name: "Impulse", statement: "$Ft = \\Delta p$" },
        ],
        workedExample: {
          problem:
            "A 1000 kg car at 20 m/s hits a stationary 1000 kg car and they stick together. Find common velocity.",
          figure: collisionFigure({
            caption:
              "Perfectly inelastic collision: momentum conserved, kinetic energy not.",
          }),
          solution: "$1000 \\times 20 = 2000v$ → $v = 10\\ m\\ s^{-1}$.",
        },
      },
      questions: [
        {
          id: "cial-p-u1-mom-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the momentum of a 2 kg object moving at 5 m/s?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.5\\ kg\\ m\\ s^{-1}$" },
              { id: "b", text: "$10\\ kg\\ m\\ s^{-1}$" },
              { id: "c", text: "$10\\ N$" },
              { id: "d", text: "$7\\ kg\\ m\\ s^{-1}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Momentum", statement: "$p = mv$." },
            ],
            steps: [
              {
                reasoning: "$p = 2 \\times 5 = 10\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10\\ kg\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 2 kg object moving at 3 m/s collides with a stationary 4 kg object and they stick together. Find common velocity.",
          figure: collisionFigure({
            caption:
              "$2 \\times 3 + 0 = (2+4)v$ — momentum before equals momentum after.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum conservation",
                statement: "Total momentum before = after.",
              },
            ],
            steps: [
              {
                reasoning: "Before: $2 \\times 3 + 0 = 6\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "After: $(2+4)v = 6v$.", marks: 1, markCode: "M" },
              { reasoning: "$v = 1\\ m\\ s^{-1}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$v = 1\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A force of 50 N acts on a 5 kg mass for 0.2 s. Find change in momentum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Impulse", statement: "$Ft = \\Delta p$." },
            ],
            steps: [
              {
                reasoning: "$Ft = 50 \\times 0.2 = 10\\ N\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta p = 10\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Units: N s = kg m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "Impulse equals change in momentum.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$\\Delta p = 10\\ kg\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Momentum.",
          parts: [
            {
              label: "a",
              prompt: "Define momentum and give its unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A 3 kg ball at 4 m/s hits a wall and rebounds at 2 m/s. Find impulse.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "What is conserved in an isolated system?",
              marks: 1,
            },
            { label: "d", prompt: "Why do airbags reduce injury?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum",
                statement:
                  "$p=mv$; impulse $Ft=\\Delta p$; momentum conserved.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$p = mv$; unit kg m/s.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$\\Delta p = m(v-u) = 3(2-4) = -6$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Magnitude $= 6\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Direction reversed — sign matters.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Total momentum.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Increases impact time → reduces force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$Ft = \\Delta p$ — longer t means smaller F.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Same momentum change but less force on body.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) p=mv (b) 6 kg m/s (c) momentum (d) longer time→less force",
          },
        },
        {
          id: "cial-p-u1-mom-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which statement about momentum is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It is conserved only when two objects collide",
              },
              {
                id: "b",
                text: "It is the product of mass and velocity, so it is a vector",
              },
              { id: "c", text: "It is a scalar measured in newtons" },
              { id: "d", text: "It is always positive for every object" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Momentum",
                statement: "$p = mv$ — a vector quantity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Momentum has magnitude and direction; its SI unit is kg m s⁻¹.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$p = mv$ is a vector",
          },
        },
        {
          id: "cial-p-u1-mom-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A 4 kg trolley moves at $7\\ m\\ s^{-1}$. Calculate its momentum.",
          response: {
            type: "numeric",
            parts: [{ label: "momentum", answer: 28, unit: "kg m s^-1" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Momentum", statement: "$p = mv$." },
            ],
            steps: [
              { reasoning: "$p = 4 \\times 7$.", marks: 1, markCode: "M" },
              {
                reasoning: "$p = 28\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$p = 28\\ kg\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 3 kg trolley moving at $4\\ m\\ s^{-1}$ collides with a stationary 5 kg trolley. They stick together. Find their common velocity.",
          figure: collisionFigure({
            caption:
              "Perfectly inelastic: trolleys move together at common velocity $v$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum conservation",
                statement:
                  "$m_1u_1+m_2u_2=(m_1+m_2)v$ for a perfectly inelastic collision.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initial momentum $= 3 \\times 4 + 5 \\times 0 = 12\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final momentum $= (3+5)v = 8v$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$8v = 12$ gives $v = 1.5\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v = 1.5\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which equation gives the impulse delivered to an object?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$F = mv$" },
              { id: "b", text: "$W = Fs$" },
              { id: "c", text: "$p = Ft$" },
              { id: "d", text: "$Ft = \\Delta p$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Impulse",
                statement:
                  "Impulse equals change in momentum: $Ft = \\Delta p$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The impulse–momentum theorem equates force × time to $m(v-u)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$Ft = \\Delta p$",
          },
        },
        {
          id: "cial-p-u1-mom-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A $0.5\\ kg$ ball moving at $8\\ m\\ s^{-1}$ towards a wall rebounds at $6\\ m\\ s^{-1}$ in the opposite direction. Calculate the magnitude of the impulse on the ball.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "impulse magnitude",
                answer: 7,
                unit: "kg m s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Impulse",
                statement:
                  "$Ft = m(v-u)$; take the initial direction as positive.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Take the initial direction as positive, so $u = 8$ and $v = -6\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta p = 0.5(-6-8) = -7\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Impulse $= \\Delta p = -7\\ N\\ s$, opposite to the initial direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Magnitude of impulse $= 7\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7\\ kg\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u1-mom-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Two identical $2\\ kg$ trolleys move towards each other on a smooth track. One moves at $4\\ m\\ s^{-1}$ to the right and the other at $2\\ m\\ s^{-1}$ to the left. They collide elastically. State the final velocity of each trolley.",
          figure: collisionFigure({
            caption:
              "Elastic collision of equal masses: velocities are exchanged.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elastic collision",
                statement: "Momentum and kinetic energy are both conserved.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For equal masses in a one-dimensional elastic collision, the trolleys exchange velocities.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The trolley initially moving right at $4\\ m\\ s^{-1}$ finishes moving left at $2\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The trolley initially moving left at $2\\ m\\ s^{-1}$ finishes moving right at $4\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total momentum and kinetic energy are unchanged.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Velocities exchanged: $2\\ m\\ s^{-1}$ left and $4\\ m\\ s^{-1}$ right",
          },
        },
        {
          id: "cial-p-u1-mom-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The total momentum of a system is conserved when:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The collision is perfectly inelastic" },
              { id: "b", text: "The objects have equal masses" },
              { id: "c", text: "The objects move at the same velocity" },
              {
                id: "d",
                text: "No external resultant force acts on the system",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation of momentum",
                statement: "Total momentum is constant for an isolated system.",
              },
            ],
            steps: [
              {
                reasoning:
                  "External resultant forces change total momentum; internal collision forces cannot.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "No external resultant force",
          },
        },
        {
          id: "cial-p-u1-mom-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A stationary $4\\ kg$ object breaks into two pieces. A $1\\ kg$ piece moves at $12\\ m\\ s^{-1}$ to the east. Find the velocity of the $3\\ kg$ piece.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "velocity of 3 kg piece",
                answer: -4,
                unit: "m s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum conservation",
                statement: "$0 = m_1v_1+m_2v_2$ for an explosion from rest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initial momentum is zero, so the pieces must have equal and opposite momenta.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$0 = 1 \\times 12 + 3v$ gives $v = -4\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The $3\\ kg$ piece moves at $4\\ m\\ s^{-1}$ to the west.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v = -4\\ m\\ s^{-1}$ (west)",
          },
        },
        {
          id: "cial-p-u1-mom-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two identical masses move with the same speed in opposite directions. What is their total momentum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Twice the momentum of one mass" },
              { id: "b", text: "Zero" },
              { id: "c", text: "Equal to the momentum of one mass" },
              { id: "d", text: "It cannot be determined without the speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Vector momentum",
                statement: "Momenta in opposite directions subtract.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Equal masses and equal opposite velocities give $mv + m(-v) = 0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Zero",
          },
        },
        {
          id: "cial-p-u1-mom-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which collision is kinetic energy conserved?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A perfectly elastic collision" },
              { id: "b", text: "Any collision between moving objects" },
              { id: "c", text: "A perfectly inelastic collision" },
              {
                id: "d",
                text: "A collision in which the objects stick together",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Elastic collision",
                statement: "Both momentum and kinetic energy are conserved.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Inelastic collisions conserve momentum but not kinetic energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Perfectly elastic collision",
          },
        },
        {
          id: "cial-p-u1-mom-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Momentum and impulse.",
          parts: [
            {
              label: "a",
              prompt: "Define momentum and state its SI unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find the momentum of a $5\\ kg$ mass moving at $-2\\ m\\ s^{-1}$.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "A constant force of $40\\ N$ acts for $0.25\\ s$. Calculate the impulse.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why total momentum is conserved in an isolated collision.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "State one difference between elastic and perfectly inelastic collisions.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum and impulse",
                statement:
                  "$p=mv$; $Ft=\\Delta p$; total momentum is conserved when no external resultant force acts.",
              },
            ],
            steps: [
              { part: "a", reasoning: "$p = mv$.", marks: 1, markCode: "A" },
              {
                part: "a",
                reasoning: "SI unit is $kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$p = 5 \\times (-2) = -10\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$Ft = 40 \\times 0.25$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Impulse $= 10\\ N\\ s = 10\\ kg\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Internal forces between colliding objects are equal and opposite, so their impulses cancel.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "With no external resultant force, the total momentum before equals the total momentum after.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "e",
                reasoning:
                  "In an elastic collision kinetic energy is conserved.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "In a perfectly inelastic collision kinetic energy is not conserved and the objects usually move together.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) p=mv, kg m/s (b) -10 kg m/s (c) 10 N s (d) internal forces cancel (e) KE conserved only elastically",
          },
        },
        {
          id: "cial-p-u1-mom-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $2\\ kg$ mass moving at $6\\ m\\ s^{-1}$ collides with a stationary $3\\ kg$ mass and they stick together. Find the common velocity and the kinetic energy lost in the collision.",
          figure: collisionFigure({
            caption:
              "Momentum conserved: $12 = 5v$; kinetic energy is lost (converted to heat/sound/deformation).",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "common velocity",
                answer: 2.4,
                unit: "m s^-1",
                tolerance: 0.01,
              },
              {
                label: "kinetic energy lost",
                answer: 21.6,
                unit: "J",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Momentum and energy",
                statement: "$m_1u_1=(m_1+m_2)v$; $E_k=\\frac12mv^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$2 \\times 6 = 5v$ gives $v = 2.4\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Initial kinetic energy $= \\frac12 \\times 2 \\times 36 = 36\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Final kinetic energy $= \\frac12 \\times 5 \\times 2.4^2 = 14.4\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy lost $= 36 - 14.4 = 21.6\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v = 2.4\\ m\\ s^{-1}$; energy lost $= 21.6\\ J$",
          },
        },
        {
          id: "ciealp-u1-momentum-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The force–time graph shown represents the force exerted on a $3\\ kg$ trolley initially moving at $2\\ m\\ s^{-1}$. Use the graph to calculate (a) the impulse delivered and (b) the trolley's final velocity.",
          figure: motionGraph({
            x: [0, 8],
            y: [0, 60],
            xLabel: "t / s",
            yLabel: "F / N",
            points: [
              [0, 0],
              [0, 0],
              [4, 0],
              [4, 40],
              [6, 40],
              [6, 0],
              [8, 0],
            ],
            marks: [{ at: [5, 22], label: "area = impulse" }],
            caption:
              "F = 40 N constant from t = 4 s to t = 6 s; zero before and after.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "impulse", answer: 80, unit: "N s" },
              {
                label: "final velocity",
                answer: 28.67,
                unit: "m s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Impulse–momentum",
                statement:
                  "$Ft = \\Delta p = m(v - u)$; area under F–t = impulse.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Impulse = area of rectangle $= 40 \\times (6 - 4)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Impulse $= 80\\ N\\ s$.", marks: 1, markCode: "A" },
              {
                reasoning: "$80 = 3(v - 2)$ → $v - 2 = 80/3 = 26.67$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 2 + 26.67 = 28.67\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Impulse $= 80\\ N\\ s$; final velocity $= 28.67\\ m\\ s^{-1}$",
            commonErrors: [
              "Using force × total time (8 s) instead of the 2 s the force acts.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u1-dynamics-notes",
      title: "Newton's laws and momentum — revision notes",
      summary:
        "Forces, friction, inclined planes, momentum conservation and impulse.",
      sections: [
        {
          heading: "Forces",
          body: "$F=ma$, $W=mg$, $F_f=\\mu N$. On slope: $mg\\sin\\theta$ along, $mg\\cos\\theta$ perpendicular. Resolve parallel/perpendicular to motion.",
        },
        {
          heading: "Momentum",
          body: "$p=mv$; conserved in isolated systems. $Ft=\\Delta p$ (impulse). Longer impact time → smaller force (airbags, crumple zones).",
        },
        {
          heading: "Exam checklist",
          body: "Draw free-body diagrams first. Momentum is a vector — watch signs on rebound collisions.",
        },
      ],
    },
  ],
};

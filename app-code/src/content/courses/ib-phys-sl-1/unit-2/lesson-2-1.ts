import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  geo,
  graphFigure,
  processFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "physsl-u2-lesson-2-1",
  code: "2-1",
  title: "Work, Kinetic Energy and Power",
  goal: "I CAN calculate work done by a constant force, apply the work–energy theorem to kinetic energy, and determine mechanical power using $P = \\frac{W}{t}$ and $P = Fv$.",
  standards: ["Paper 1", "Paper 2", "Topic A.3"],
  vocabulary: [
    {
      term: "Work done",
      definition:
        "Energy transferred by a force acting through a displacement; $W = Fs\\cos\\theta$ measured in joules (J).",
    },
    {
      term: "Joule",
      definition: "SI unit of work and energy; 1 J = 1 N m = 1 kg m²/s².",
    },
    {
      term: "Kinetic energy",
      definition:
        "Energy of motion, $E_k = \\frac{1}{2}mv^2$, measured in joules.",
    },
    {
      term: "Work–energy theorem",
      definition:
        "The net work done on a body equals its change in kinetic energy.",
    },
    {
      term: "Power",
      definition:
        "Rate of doing work or transferring energy, measured in watts (W); $1\\ \\text{W} = 1\\ \\text{J/s}$.",
    },
    {
      term: "Efficiency",
      definition:
        "Ratio of useful output power or energy to total input, $\\eta = \\frac{\\text{useful}}{\\text{input}}$, often quoted as a percentage.",
    },
  ],
  concepts: [
    {
      id: "physsl-u2-work",
      title: "Work and kinetic energy",
      skill:
        "Calculate work done by a force at an angle and apply the work–energy theorem.",
      lesson: {
        sections: [
          {
            heading: "Work done by a force",
            figure: geo({
              view: { x: [-1, 9], y: [-3, 5] },
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [2.6, 0],
                    [2.6, 1.4],
                    [0, 1.4],
                  ],
                  fill: "url(#g-blue)",
                },
                { t: "label", at: [1.3, 0.7], text: "crate" },
                { t: "line", through: [[-0.5, 0], [8.5, 0]] },
                { t: "segment", from: [1.3, 0.7], to: [7.5, 0.7], arrow: true },
                { t: "label", at: [4.6, 1.0], text: "displacement $s$" },
                {
                  t: "segment",
                  from: [1.3, 0.7],
                  to: [4.5, 3.6],
                  arrow: true,
                },
                {
                  t: "angle",
                  at: [1.3, 0.7],
                  from: [4.5, 0.7],
                  to: [4.5, 3.6],
                  radius: 0.9,
                  label: "$\\theta$",
                },
                { t: "label", at: [4.0, 4.2], text: "force $F$" },
                { t: "label", at: [6.5, -1.0], text: "$W = Fs\\cos\\theta$ — joules" },
              ],
              caption:
                "Only the component $F\\cos\\theta$ along the displacement does work.",
            }),
            body: "**Work done** by a constant force is $W = Fs\\cos\\theta$, where $F$ is the force, $s$ the displacement and $\\theta$ the angle between them. Work is a scalar measured in joules. Only the component of force along the displacement does work: a force perpendicular to the motion does zero work.",
          },
          {
            heading: "Kinetic energy and the work–energy theorem",
            figure: geo({
              view: { x: [-1, 9], y: [-2, 4] },
              elements: [
                {
                  t: "circle",
                  center: [1.5, 0.8],
                  r: 0.8,
                  fill: "url(#g-blue)",
                  label: "$m$",
                },
                { t: "segment", from: [1.5, 0.8], to: [7.5, 0.8], arrow: true },
                { t: "label", at: [4.8, 1.1], text: "$v$" },
                {
                  t: "segment",
                  from: [1.5, 0.8],
                  to: [1.5, 3.0],
                  arrow: true,
                },
                { t: "label", at: [0.7, 2.4], text: "$W_{net}$" },
                { t: "label", at: [5.0, -1.0], text: "$E_k = \\frac{1}{2}mv^2$" },
                { t: "label", at: [5.0, -1.8], text: "$W_{net} = \\Delta E_k$" },
              ],
              caption:
                "Net work on a body changes its kinetic energy: $W_{net} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.",
            }),
            body: "**Kinetic energy** $E_k = \\frac{1}{2}mv^2$ is the energy a body has because of its motion. The **work–energy theorem** states that the net work done on a body equals its change in kinetic energy: $W_{\\text{net}} = \\Delta E_k = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.",
          },
          {
            heading: "Sign conventions",
            figure: compareTables(
              {
                title: "Positive work ($W > 0$)",
                columns: ["Situation", "Effect"],
                rows: [
                  ["force has component along motion", "speed increases, $\\Delta E_k > 0$"],
                  ["e.g. engine pushing car", "kinetic energy grows"],
                ],
              },
              {
                title: "Negative work ($W < 0$)",
                columns: ["Situation", "Effect"],
                rows: [
                  ["force opposes motion", "speed decreases, $\\Delta E_k < 0$"],
                  ["e.g. friction braking", "kinetic energy falls"],
                  ["$W_{net} = 0$", "constant speed — $E_k$ unchanged"],
                ],
              },
              {
                caption:
                  "Sign of work follows $\\cos\\theta$: acute → positive, obtuse → negative.",
              },
            ),
            body: "Work done by a force has the same sign as $\\cos\\theta$: positive when the force has a component along the motion, negative when it opposes the motion (e.g. friction). If the net work is zero the kinetic energy — and hence the speed — is unchanged, as in motion at constant velocity.",
          },
        ],
        keyFormulas: [
          { name: "Work", statement: "W = Fs\\cos\\theta" },
          { name: "Kinetic energy", statement: "E_k = \\frac{1}{2}mv^2" },
          {
            name: "Work–energy theorem",
            statement: "W_{\\text{net}} = \\Delta E_k",
          },
        ],
        workedExample: {
          figure: geo({
            view: { x: [-1, 9], y: [-2, 5] },
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [2.2, 0],
                  [2.2, 1.2],
                  [0, 1.2],
                ],
                fill: "url(#g-blue)",
              },
              { t: "label", at: [1.1, 0.6], text: "crate" },
              { t: "line", through: [[-0.5, 0], [8.5, 0]] },
              { t: "segment", from: [1.1, 0.6], to: [7.3, 0.6], arrow: true },
              { t: "label", at: [4.5, 0.9], text: "$s = 8.0$ m" },
              {
                t: "segment",
                from: [1.1, 0.6],
                to: [3.6, 4.0],
                arrow: true,
              },
              { t: "label", at: [3.0, 4.3], text: "$F = 50$ N" },
              {
                t: "angle",
                at: [1.1, 0.6],
                from: [3.6, 0.6],
                to: [3.6, 4.0],
                radius: 0.8,
                label: "$60°$",
              },
              { t: "label", at: [5.5, -1.2], text: "$W = 50 \\times 8.0 \\times \\cos 60° = 200$ J" },
            ],
            caption:
              "Force at $60°$ to the displacement: $W = Fs\\cos\\theta = 200$ J.",
          }),
          problem:
            "A $50$ N force pulls a crate $8.0$ m along the floor at $60^\\circ$ to the horizontal. Find the work done.",
          solution:
            "$W = Fs\\cos\\theta = 50 \\times 8.0 \\times \\cos 60^\\circ = 400 \\times 0.5 = 200$ J.",
        },
      },
      questions: [
        {
          id: "physsl-u2-work-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is the SI unit of work done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "joule (J)" },
              { id: "b", text: "newton (N)" },
              { id: "c", text: "pascal (Pa)" },
              { id: "d", text: "watt (W)" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Joule",
                statement:
                  "Work and energy are measured in joules; 1 J = 1 N m.",
              },
            ],
            steps: [
              {
                reasoning: "Work = force × displacement, unit N m = J.",
                working: "\\text{J}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** joule (J)",
            commonErrors: ["Confusing work with power (watt)."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "physsl-u2-work-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A horizontal force of $20$ N pushes a box through $5.0$ m in the direction of the force. What work is done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4.0$ J" },
              { id: "b", text: "$100$ J" },
              { id: "c", text: "$25$ J" },
              { id: "d", text: "$400$ J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs",
                statement: "W = Fs when force and displacement are parallel.",
              },
            ],
            steps: [
              {
                reasoning: "Force parallel to displacement, so $W = Fs$.",
                working: "W = 20 \\times 5.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "W = 100\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $100$ J",
            commonErrors: [
              "Dividing force by distance; using $\\theta$ when force and displacement are parallel.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A force of $20$ N pulls a crate $10$ m along a horizontal floor, acting at $60^\\circ$ above the horizontal. What work is done by the force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$100$ J" },
              { id: "b", text: "$50$ J" },
              { id: "c", text: "$200$ J" },
              { id: "d", text: "$173$ J" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement: "W = Fs\\cos\\theta",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only the horizontal component does work: $W = 20 \\times 10 \\times \\cos 60^\\circ$.",
                working: "W = 200 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "W = 100\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $100$ J",
            commonErrors: [
              "Using $Fs$ without $\\cos\\theta$ (200 J); using $\\sin\\theta$ (173 J).",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A sledge of mass $10$ kg is pulled $25$ m across level snow at constant speed by a rope that makes an angle of $30^\\circ$ with the horizontal. The applied force is $60$ N. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the horizontal component of the applied force.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the work done by the applied force.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the magnitude of the friction force acting on the sledge.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "State the net work done on the sledge and justify your answer.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement: "W = Fs\\cos\\theta.",
              },
              {
                kind: "principle",
                name: "Constant speed",
                statement:
                  "Constant speed means zero acceleration, so the horizontal forces balance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Horizontal component $F_x = F\\cos 30^\\circ$.",
                working: "F_x = 60 \\times \\cos 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F_x = 52.0\\ \\text{N}\\ (51.96)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Work by applied force $W = Fs\\cos\\theta$.",
                working: "W = 60 \\times 25 \\times \\cos 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = 1300\\ \\text{J}\\ (1299\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Constant speed: friction equals the horizontal component of the pull.",
                working: "F_{\\text{fric}} = 52.0\\ \\text{N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the value.",
                working: "F_{\\text{fric}} = 52.0\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Work by friction $= -52.0 \\times 25 = -1300$ J cancels the work by the pull; net work is zero.",
                working: "W_{\\text{net}} = 0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Justify: constant velocity so $\\Delta E_k = 0$ by the work–energy theorem.",
                working: "\\Delta E_k = 0 \\Rightarrow W_{\\text{net}} = 0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $52.0$ N (b) $1.30 \\times 10^3$ J (c) $52.0$ N (d) net work $= 0$ J",
            commonErrors: [
              "Using the full $60$ N as the horizontal component; forgetting friction does negative work.",
            ],
            examinerNote: "FT from (a) in (c) and (d).",
          },
        },
        {
          id: "physsl-u2-work-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A $40$ N force acts vertically upwards on a box while the box moves $3.0$ m horizontally. What work is done by this force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0$ J" },
              { id: "b", text: "$120$ J" },
              { id: "c", text: "$360$ J" },
              { id: "d", text: "$13$ J" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement:
                  "W = Fs\\cos\\theta; a force perpendicular to the displacement does no work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The force is at $90^\\circ$ to the displacement, so $\\cos 90^\\circ = 0$.",
                working: "W = 40 \\times 3.0 \\times \\cos 90^\\circ = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $0$ J",
            commonErrors: [
              "Multiplying force by distance without the cosine factor.",
            ],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-work-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "The work done by friction on a body that is sliding along a surface is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero" },
              { id: "b", text: "always positive" },
              { id: "c", text: "always negative" },
              { id: "d", text: "positive when the body speeds up" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sign of work",
                statement:
                  "Work is negative when the force has a component opposite to the displacement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Friction acts opposite to the motion, so it removes kinetic energy.",
                working: "W_{\\text{fric}} < 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** always negative",
            commonErrors: [
              "Thinking friction does positive work because it acts on a moving body.",
            ],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-work-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $15$ kg trolley moves at a steady $3.0$ m/s. What is its kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$22.5$ J" },
              { id: "b", text: "$675$ J" },
              { id: "c", text: "$67.5$ J" },
              { id: "d", text: "$135$ J" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute mass and speed into $E_k = \\frac{1}{2}mv^2$.",
                working: "E_k = \\frac{1}{2} \\times 15 \\times 3.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "E_k = 67.5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $67.5$ J",
            commonErrors: [
              "Forgetting the factor $\\frac{1}{2}$; using $v$ instead of $v^2$.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $12$ N force pulls a sledge $8.0$ m along the ground at $30^\\circ$ to the horizontal. How much work is done by the force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$48$ J" },
              { id: "b", text: "$96$ J" },
              { id: "c", text: "$83.1$ J" },
              { id: "d", text: "$166$ J" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement: "W = Fs\\cos\\theta",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only the component along the displacement does work.",
                working: "W = 12 \\times 8.0 \\times \\cos 30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "W = 83.1\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $83.1$ J",
            commonErrors: [
              "Using $\\sin\\theta$ instead of $\\cos\\theta$; omitting the cosine factor entirely.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A $4.0$ kg mass speeds up from $2.0$ m/s to $6.0$ m/s. What is the net work done on the mass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$16$ J" },
              { id: "b", text: "$128$ J" },
              { id: "c", text: "$64$ J" },
              { id: "d", text: "$32$ J" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work–energy theorem",
                statement:
                  "W_{\\text{net}} = \\Delta E_k = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2",
              },
            ],
            steps: [
              {
                reasoning: "Net work equals the change in kinetic energy.",
                working: "W = \\frac{1}{2} \\times 4.0 \\times (6.0^2 - 2.0^2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "W = 2.0 \\times 32 = 64\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $64$ J",
            commonErrors: [
              "Computing $\\frac{1}{2}mv^2$ with only the final speed; subtracting speeds instead of kinetic energies.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A horizontal force of $35$ N pushes a box through $4.0$ m in the direction of the force. Calculate the work done.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done in joules.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Work done in J", answer: 140, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs",
                statement: "W = Fs when force and displacement are parallel.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Force is parallel to displacement, so $W = Fs$.",
                working: "W = 35 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 140\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$140$ J",
            commonErrors: [
              "Dividing force by distance instead of multiplying.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A $2.5$ kg mass travels at $8.0$ m/s. Calculate its kinetic energy.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the kinetic energy in joules.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Kinetic energy in J", answer: 80, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $m = 2.5$ kg and $v = 8.0$ m/s.",
                working: "E_k = \\frac{1}{2} \\times 2.5 \\times 8.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_k = 80\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$80$ J",
            commonErrors: [
              "Dropping the factor $\\frac{1}{2}$; forgetting to square the speed.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-work-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $3.0$ kg crate initially at rest on a smooth horizontal floor is pushed by a constant horizontal force of $9.0$ N through $12$ m.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done by the force.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the speed of the crate after travelling $12$ m.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Work done in J", answer: 108, unit: "J" },
              {
                label: "(b) Final speed in m/s",
                answer: 8.49,
                unit: "m/s",
                tolerance: 0.05,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = Fs", statement: "W = Fs." },
              {
                kind: "law",
                name: "Work–energy theorem",
                statement:
                  "W_{\\text{net}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2; the floor is smooth so all work becomes kinetic energy.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work done by the constant force.",
                working: "W = 9.0 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 108\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Work equals gain in kinetic energy from rest: $v = \\sqrt{2W/m}$.",
                working: "v = \\sqrt{\\frac{2 \\times 108}{3.0}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "v = \\sqrt{72} = 8.49\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $108$ J (b) $8.49$ m/s",
            commonErrors: [
              "Using $v = u + at$ without finding the acceleration first; forgetting the crate started from rest.",
            ],
            examinerNote: "M1 A1 in each part.",
          },
        },
        {
          id: "physsl-u2-work-q13",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A $20$ kg crate is dragged $15$ m along a horizontal floor by a rope at $40^\\circ$ to the horizontal. The tension in the rope is $80$ N and the friction force is a constant $25$ N.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done by the tension.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the net work done on the crate.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Work by tension in J",
                answer: 919.3,
                unit: "J",
                tolerance: 0.5,
              },
              {
                label: "(b) Net work in J",
                answer: 544.3,
                unit: "J",
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement: "W = Fs\\cos\\theta.",
              },
              {
                kind: "principle",
                name: "Net work",
                statement:
                  "W_{\\text{net}} = W_{\\text{applied}} + W_{\\text{friction}}; friction work is negative.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work by tension $W = Fs\\cos\\theta$.",
                working: "W = 80 \\times 15 \\times \\cos 40^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 919\\ \\text{J}\\ (919.3)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Work by friction $= -25 \\times 15 = -375$ J; net work is the sum.",
                working: "W_{\\text{net}} = 919.3 - 375",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W_{\\text{net}} = 544\\ \\text{J}\\ (544.3)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $919$ J (b) $544$ J",
            commonErrors: [
              "Using $\\sin 40^\\circ$; forgetting that friction work is negative.",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-work-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A $50$ N horizontal force acts on a $10$ kg box initially at rest on a smooth horizontal floor for $4.0$ s.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the acceleration of the box.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the distance moved by the box.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the work done by the force.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Acceleration in m/s²", answer: 5, unit: "m/s^2" },
              { label: "(b) Distance in m", answer: 40, unit: "m" },
              { label: "(c) Work done in J", answer: 2000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "F = ma", statement: "F = ma." },
              {
                kind: "formula",
                name: "s = ½at²",
                statement: "s = \\frac{1}{2}at^2\\ \\text{from rest}.",
              },
              { kind: "formula", name: "W = Fs", statement: "W = Fs." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Newton's second law: $a = F/m$.",
                working: "a = \\frac{50}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "a = 5.0\\ \\text{m/s}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Distance from rest under constant acceleration: $s = \\frac{1}{2}at^2$.",
                working: "s = \\frac{1}{2} \\times 5.0 \\times 4.0^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "s = 40\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Work done $W = Fs$ using the distance from (b).",
                working: "W = 50 \\times 40",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate (equivalently $\\frac{1}{2}mv^2$ with $v = at$).",
                working: "W = 2000\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $5.0$ m/s² (b) $40$ m (c) $2000$ J",
            commonErrors: [
              "Using $s = ut + \\frac{1}{2}at^2$ but forgetting $u = 0$; using time instead of distance in $W = Fs$.",
            ],
            examinerNote: "FT from (a) and (b).",
          },
        },
        {
          id: "physsl-u2-work-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $5.0$ kg crate is pushed $12$ m along a horizontal floor by a force of $45$ N directed at $25^\\circ$ above the horizontal. A constant friction force of $18$ N opposes the motion.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done by the applied force.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the work done by friction.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the net work done on the crate.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the speed of the crate at the end of the $12$ m if it started from rest.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = Fs cos θ",
                statement: "W = Fs\\cos\\theta.",
              },
              {
                kind: "law",
                name: "Work–energy theorem",
                statement:
                  "W_{\\text{net}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work by the applied force $W = Fs\\cos\\theta$.",
                working: "W = 45 \\times 12 \\times \\cos 25^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "W = 489\\ \\text{J}\\ (489.4)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Work by friction is negative: $W = -Fs$.",
                working: "W = -18 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = -216\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Net work is the sum of the works done by all forces.",
                working: "W_{\\text{net}} = 489.4 - 216",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "W_{\\text{net}} = 273\\ \\text{J}\\ (273.4)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "From rest, $W_{\\text{net}} = \\frac{1}{2}mv^2$, so $v = \\sqrt{2W/m}$.",
                working: "v = \\sqrt{\\frac{2 \\times 273.4}{5.0}}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "v = 10.5\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $489$ J (b) $-216$ J (c) $273$ J (d) $10.5$ m/s",
            commonErrors: [
              "Quoting friction work as positive; forgetting $u = 0$ in (d); using the applied force alone for the final speed.",
            ],
            examinerNote: "FT from (c) in (d).",
          },
        },
        {
          id: "physsl-u2-work-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A car of mass $900$ kg accelerates uniformly from rest to $20$ m/s over a distance of $200$ m on a level road. The total resistive force (friction and air resistance) is $600$ N.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the final kinetic energy of the car.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the work done against the resistive force.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the total work done by the engine.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the average driving force of the engine.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Calculate the average power output of the engine if the journey takes $25$ s.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "E_k = ½mv²",
                statement: "E_k = \\frac{1}{2}mv^2.",
              },
              {
                kind: "law",
                name: "Work–energy theorem",
                statement:
                  "W_{\\text{engine}} = \\Delta E_k + W_{\\text{against resistance}}.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Final kinetic energy $E_k = \\frac{1}{2}mv^2$.",
                working: "E_k = \\frac{1}{2} \\times 900 \\times 20^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "E_k = 1.80 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Work against resistance $= Fs$.",
                working: "W = 600 \\times 200",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = 1.20 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Engine work supplies the kinetic energy gain plus the work lost to resistance.",
                working: "W = 1.80 \\times 10^5 + 1.20 \\times 10^5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "W = 3.00 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Average driving force $= W/s$.",
                working: "F = \\frac{3.00 \\times 10^5}{200}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "F = 1500\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Average power $P = W/t$.",
                working: "P = \\frac{3.00 \\times 10^5}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working:
                  "P = 1.20 \\times 10^4\\ \\text{W} = 12.0\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $1.80 \\times 10^5$ J (b) $1.20 \\times 10^5$ J (c) $3.00 \\times 10^5$ J (d) $1500$ N (e) $12.0$ kW",
            commonErrors: [
              "Forgetting the work done against resistance in (c); using only $\\Delta E_k$ for engine work.",
            ],
            examinerNote: "FT from (c) in (d) and (e).",
          },
        },
      ],
    },
    {
      id: "physsl-u2-power",
      title: "Power",
      skill:
        "Calculate power from work and time or from force and velocity using $P = Fv$.",
      lesson: {
        sections: [
          {
            heading: "Power as a rate",
            figure: acctTable(
              ["Formula", "Use when", "Unit"],
              [
                ["$P = \\frac{W}{t}$", "work/energy and time known", "W = J/s"],
                ["$P = \\frac{E}{t}$", "energy transferred per second", "W"],
                ["$P = Fv$", "constant force and speed given", "W"],
              ],
              {
                title: "Power — the rate of energy transfer",
                caption:
                  "$P = Fs/t = Fv$ when the body moves at constant velocity.",
              },
            ),
            body: "**Power** is the rate of doing work or transferring energy: $P = \\frac{W}{t} = \\frac{E}{t}$, measured in watts where $1\\ \\text{W} = 1\\ \\text{J/s}$. Since $W = Fs$, for a body moving at constant velocity $v$ under a driving force $F$, $P = \\frac{Fs}{t} = Fv$.",
          },
          {
            heading: "Choosing the formula",
            figure: processFigure(
              [
                {
                  title: "Have $W$ and $t$?",
                  subtitle: "e.g. person climbing stairs",
                  icon: "ruler",
                },
                {
                  title: "Have $F$ and $v$?",
                  subtitle: "e.g. vehicle at steady speed",
                  icon: "arrow-right",
                },
                {
                  title: "Accelerating?",
                  subtitle: "$F = ma + F_{friction}$, then $P = Fv$",
                  icon: "zap",
                },
              ],
              {
                layout: "row",
                caption:
                  "Pick $P = W/t$ for energy-time data; $P = Fv$ for force-velocity data.",
              },
            ),
            body: "Use $P = \\frac{W}{t}$ when the work or energy and the time are known (e.g. a person climbing stairs). Use $P = Fv$ when a force and a speed are given (e.g. a vehicle). For a vehicle accelerating, $F = ma + F_{\\text{friction}}$, so the engine power is $P = (ma + F_{\\text{friction}})v$.",
          },
          {
            heading: "Efficiency",
            figure: compareTables(
              {
                title: "Input",
                columns: ["Quantity", "Symbol"],
                rows: [
                  ["total energy/power supplied", "$E_{in}$ or $P_{in}$"],
                  ["wasted as heat & sound", "always > 0"],
                ],
              },
              {
                title: "Useful output",
                columns: ["Quantity", "Symbol"],
                rows: [
                  ["useful energy/power delivered", "$E_{out}$ or $P_{out}$"],
                  ["$\\eta = \\frac{\\text{useful output}}{\\text{total input}}$", "always < 1"],
                ],
              },
              {
                caption:
                  "No machine is perfect — some input energy is always dissipated.",
              },
            ),
            body: "Machines are never perfect: some input energy is wasted as heat and sound. **Efficiency** $\\eta = \\frac{\\text{useful output}}{\\text{total input}}$ (or output power ÷ input power). Useful output power $= \\eta \\times$ input power.",
          },
        ],
        keyFormulas: [
          { name: "Power from work", statement: "P = \\frac{W}{t}" },
          { name: "Power from force", statement: "P = Fv" },
          {
            name: "Efficiency",
            statement:
              "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["driving force $F$", "400 N"],
              ["speed $v$", "25 m/s"],
              ["power $P = Fv$", "$400 \\times 25$"],
              ["result", "10 000 W = 10 kW"],
            ],
            {
              title: "Engine power",
              caption: "$P = Fv$ applies when force and velocity are known.",
            },
          ),
          problem:
            "A car experiences a driving force of $400$ N while moving at $25$ m/s. What power does the engine deliver?",
          solution:
            "$P = Fv = 400 \\times 25 = 10\\,000\\ \\text{W} = 10\\ \\text{kW}$.",
        },
      },
      questions: [
        {
          id: "physsl-u2-power-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "What is the SI unit of power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pascal (Pa)" },
              { id: "b", text: "newton (N)" },
              { id: "c", text: "watt (W)" },
              { id: "d", text: "joule (J)" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "definition", name: "Watt", statement: "1 W = 1 J/s." },
            ],
            steps: [
              {
                reasoning: "Power is measured in watts.",
                working: "\\text{W}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** watt (W)",
            commonErrors: ["Confusing power with energy (joule)."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-power-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A machine does $600$ J of work in $30$ s. What is its power output?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.050$ W" },
              { id: "b", text: "$600$ W" },
              { id: "c", text: "$20$ W" },
              { id: "d", text: "$18\\,000$ W" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute work and time.",
                working: "P = \\frac{600}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 20\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $20$ W",
            commonErrors: ["Multiplying work by time instead of dividing."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A car experiences a constant driving force of $400$ N while travelling at a steady $25$ m/s. What power is the engine delivering?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6.4$ kW" },
              { id: "b", text: "$10$ kW" },
              { id: "c", text: "$100$ kW" },
              { id: "d", text: "$16$ kW" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = Fv",
                statement: "P = Fv for constant velocity.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Steady speed means driving force equals resistive force; use $P = Fv$.",
                working: "P = 400 \\times 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 10\\,000\\ \\text{W} = 10\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $10$ kW",
            commonErrors: [
              "Using $P = W/t$ without knowing work; dividing force by speed.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "A $60$ kg student climbs a flight of stairs of total vertical height $12$ m in $20$ s. Take $g = 9.81$ N/kg.",
          parts: [
            { label: "a", prompt: "Calculate the student's weight.", marks: 2 },
            {
              label: "b",
              prompt: "Calculate the useful work done against gravity.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the useful mechanical power output of the student.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "If the student's actual power output is $400$ W, calculate the efficiency of the climb.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mgΔh",
                statement: "Work against gravity W = mgh.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight $W = mg$.",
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
                reasoning: "Work against gravity $W = mgh$.",
                working: "W = 60 \\times 9.81 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "W = 7060\\ \\text{J}\\ (7063\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Useful power $P = W/t$.",
                working: "P = \\frac{7063}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P = 353\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Efficiency $\\eta = \\frac{353}{400}$.",
                working: "\\eta = \\frac{353}{400}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate as a percentage.",
                working: "\\eta = 0.883 = 88\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $589$ N (b) $7.06 \\times 10^3$ J (c) $353$ W (d) $88\\%$",
            commonErrors: [
              "Using total power as input but forgetting to compare with useful output; using $g=10$ where $9.81$ is expected.",
            ],
            examinerNote: "FT from (b) and (c). 3 s.f. answers accepted.",
          },
        },
        {
          id: "physsl-u2-power-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "Power is defined as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the work done divided by the time taken" },
              { id: "b", text: "the energy multiplied by the time" },
              { id: "c", text: "the force multiplied by the velocity squared" },
              { id: "d", text: "the force multiplied by the displacement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Power",
                statement: "P = \\frac{W}{t} = \\frac{E}{t}.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Power is the rate of doing work or transferring energy.",
                working: "P = \\frac{W}{t}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** the work done divided by the time taken",
            commonErrors: ["Confusing power with work or with force."],
            examinerNote: "B1 for (a).",
          },
        },
        {
          id: "physsl-u2-power-q6",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "An electric motor does $2400$ J of work in $60$ s. What is the power output of the motor?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$144\\,000$ W" },
              { id: "b", text: "$2400$ W" },
              { id: "c", text: "$40$ W" },
              { id: "d", text: "$0.025$ W" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}",
              },
            ],
            steps: [
              {
                reasoning: "Substitute work and time into $P = \\frac{W}{t}$.",
                working: "P = \\frac{2400}{60}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 40\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $40$ W",
            commonErrors: ["Multiplying work by time; forgetting to divide."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q7",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "$1$ kilowatt ($1$ kW) is equal to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1000$ W" },
              { id: "b", text: "$100$ W" },
              { id: "c", text: "$10$ W" },
              { id: "d", text: "$0.001$ W" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Kilowatt",
                statement: "1 kW = 10^3 W = 10^3 J/s.",
              },
            ],
            steps: [
              {
                reasoning: "The prefix kilo- means a thousand.",
                working: "1\\ \\text{kW} = 1000\\ \\text{W}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $1000$ W",
            commonErrors: ["Confusing kilowatt with kilojoule."],
            examinerNote: "B1 for (b).",
          },
        },
        {
          id: "physsl-u2-power-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A crane exerts a steady upward force of $50$ N on a load moving vertically upwards at $8.0$ m/s. What power is being transferred to the load?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$400$ W" },
              { id: "b", text: "$6400$ W" },
              { id: "c", text: "$58$ W" },
              { id: "d", text: "$6.25$ W" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = Fv",
                statement:
                  "P = Fv for a force acting on a body moving at velocity v.",
              },
            ],
            steps: [
              {
                reasoning: "Use $P = Fv$ since force and velocity are known.",
                working: "P = 50 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "P = 400\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $400$ W",
            commonErrors: [
              "Dividing force by velocity; squaring the velocity.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q9",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 2,
          stem: "A device uses $300$ J of input energy to provide $240$ J of useful output energy. What is the efficiency of the device?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$20\\%$" },
              { id: "b", text: "$125\\%$" },
              { id: "c", text: "$56\\%$" },
              { id: "d", text: "$80\\%$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{total input}}",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute useful and input energies into the efficiency formula.",
                working: "\\eta = \\frac{240}{300}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate and convert to a percentage.",
                working: "\\eta = 0.80 = 80\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $80\\%$",
            commonErrors: [
              "Inverting the ratio; forgetting to express as a percentage.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A water pump does $1800$ J of work in $45$ s. Calculate the power output of the pump.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the power output in watts.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [{ label: "Power output in W", answer: 40, unit: "W" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Power is work done divided by time.",
                working: "P = \\frac{1800}{45}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "P = 40\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40$ W",
            commonErrors: ["Multiplying work by time."],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "physsl-u2-power-q11",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "An $80$ kg person climbs a vertical height of $15$ m in $30$ s at constant speed. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the useful work done against gravity.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the average useful power output.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Useful work done in J",
                answer: 11800,
                unit: "J",
                tolerance: 1,
              },
              {
                label: "(b) Average power in W",
                answer: 392,
                unit: "W",
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mgh",
                statement: "W = mgh for lifting at constant speed.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Work against gravity equals the gain in gravitational potential energy.",
                working: "W = 80 \\times 9.81 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "W = 11\\,772\\ \\text{J}\\ (1.18 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Average power $P = \\frac{W}{t}$ using the work from (a).",
                working: "P = \\frac{11772}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 392\\ \\text{W}\\ (392.4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.18 \\times 10^4$ J (b) $392$ W",
            commonErrors: [
              "Using weight instead of mass without $g$; forgetting the time division in (b).",
            ],
            examinerNote: "FT from (a) in (b). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u2-power-q12",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A car engine provides a driving force of $500$ N while the car moves at a steady $30$ m/s. The overall efficiency of the engine is $60\\%$.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the useful output power of the engine.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the total input power supplied to the engine.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Useful output power in W",
                answer: 15000,
                unit: "W",
              },
              { label: "(b) Input power in W", answer: 25000, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P = Fv",
                statement: "P = Fv for constant speed.",
              },
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output power}}{\\text{input power}}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Useful output power $P = Fv$.",
                working: "P = 500 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "P = 15\\,000\\ \\text{W} = 15\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Input power $= \\frac{\\text{output power}}{\\eta} = \\frac{15000}{0.60}$.",
                working: "P_{\\text{in}} = \\frac{15000}{0.60}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working:
                  "P_{\\text{in}} = 25\\,000\\ \\text{W} = 25\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $15\\ \\text{kW}$ (b) $25\\ \\text{kW}$",
            commonErrors: [
              "Multiplying by efficiency instead of dividing in (b).",
            ],
            examinerNote: "FT from (a) in (b).",
          },
        },
        {
          id: "physsl-u2-power-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A pump lifts $200$ kg of water through a vertical height of $10$ m in $60$ s. Take $g = 9.81$ N/kg. The motor driving the pump has an efficiency of $65\\%$.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done against gravity.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the useful mechanical power output of the pump.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the input electrical power to the motor.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Work done in J",
                answer: 19600,
                unit: "J",
                tolerance: 10,
              },
              {
                label: "(b) Useful power in W",
                answer: 327,
                unit: "W",
                tolerance: 1,
              },
              {
                label: "(c) Input power in W",
                answer: 503,
                unit: "W",
                tolerance: 2,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "W = mgh", statement: "W = mgh." },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output}}{\\text{input}}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work done against gravity $W = mgh$.",
                working: "W = 200 \\times 9.81 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "W = 19\\,620\\ \\text{J}\\ (1.96 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Useful mechanical power $P = \\frac{W}{t}$.",
                working: "P = \\frac{19620}{60}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 327\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Input power $= \\frac{\\text{useful power}}{\\eta} = \\frac{327}{0.65}$.",
                working: "P_{\\text{in}} = \\frac{327}{0.65}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P_{\\text{in}} = 503\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.96 \\times 10^4$ J (b) $327$ W (c) $503$ W",
            commonErrors: [
              "Using mass in grams; multiplying by efficiency instead of dividing in (c).",
            ],
            examinerNote: "FT from (b) in (c). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u2-power-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A $75$ kg cyclist rides up a hill gaining $20$ m of vertical height in $40$ s at constant speed. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the work done against gravity.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the average power output of the cyclist.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Work done in J",
                answer: 14700,
                unit: "J",
                tolerance: 20,
              },
              {
                label: "(b) Average power in W",
                answer: 368,
                unit: "W",
                tolerance: 1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "W = mgh",
                statement: "W = mgh at constant speed.",
              },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Work against gravity $W = mgh$.",
                working: "W = 75 \\times 9.81 \\times 20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working:
                  "W = 14\\,715\\ \\text{J}\\ (1.47 \\times 10^4\\ \\text{J})",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Average power $P = \\frac{W}{t}$.",
                working: "P = \\frac{14715}{40}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "P = 368\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1.47 \\times 10^4$ J (b) $368$ W",
            commonErrors: [
              "Using the horizontal distance instead of vertical height; forgetting to divide by time.",
            ],
            examinerNote: "FT from (a) in (b). 3 s.f. accepted.",
          },
        },
        {
          id: "physsl-u2-power-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "An electric motor rated at an input power of $800$ W lifts a crate. The motor has an efficiency of $70\\%$. The crate has mass $60$ kg and is raised through $6.0$ m in $25$ s. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the useful output power of the motor.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the gain in gravitational potential energy of the crate.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Calculate the average mechanical power used to raise the crate.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Calculate the efficiency of the lifting process only (mechanical power compared with motor output power).",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "\\eta = \\frac{\\text{useful output power}}{\\text{input power}}.",
              },
              { kind: "formula", name: "E_p = mgh", statement: "E_p = mgh." },
              {
                kind: "formula",
                name: "P = W/t",
                statement: "P = \\frac{W}{t}.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Useful output power $= \\eta \\times$ input power.",
                working: "P_{\\text{out}} = 0.70 \\times 800",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "P_{\\text{out}} = 560\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "GPE gained $= mgh$.",
                working: "E_p = 60 \\times 9.81 \\times 6.0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "E_p = 3532\\ \\text{J}\\ (3531.6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Mechanical power used $= \\frac{E_p}{t}$.",
                working: "P = \\frac{3531.6}{25}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P = 141\\ \\text{W}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Lifting efficiency $= \\frac{\\text{mechanical power}}{\\text{motor output power}} = \\frac{141}{560}$.",
                working: "\\eta = \\frac{141.3}{560}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate as a percentage.",
                working: "\\eta = 0.252 = 25.2\\%",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $560$ W (b) $3.53 \\times 10^3$ J (c) $141$ W (d) $25.2\\%$",
            commonErrors: [
              "Comparing mechanical power with input power instead of motor output power in (d); forgetting the motor efficiency in (a).",
            ],
            examinerNote: "FT from (a) and (c) in (d).",
          },
        },
        {
          id: "physsl-u2-power-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A $1400$ kg car travels at a steady $30$ m/s up a straight road rising $1$ m for every $20$ m of road travelled (a $5\\%$ gradient). The total resistive force acting on the car is $900$ N. Take $g = 9.81$ N/kg.",
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the component of the car's weight acting down the slope.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Calculate the total driving force required to maintain the steady speed.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Calculate the power output of the engine.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Calculate the work done against gravity in $10$ s.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Calculate the work done against the resistive force in $10$ s.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Component of weight",
                statement:
                  "Component down the slope $= mg \\sin\\theta = mg \\times \\frac{1}{20}$.",
              },
              { kind: "formula", name: "P = Fv", statement: "P = Fv." },
              { kind: "formula", name: "W = Fs", statement: "W = Fs." },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Component of weight along the slope $= mg \\times \\frac{1}{20}$.",
                working: "F = 1400 \\times 9.81 \\times \\frac{1}{20}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "F = 687\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Driving force must overcome both the weight component and resistance.",
                working: "F = 687 + 900",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "F = 1587\\ \\text{N}\\ (1586.7)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Engine power $P = Fv$.",
                working: "P = 1586.7 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "P = 47\\,600\\ \\text{W} = 47.6\\ \\text{kW}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "In $10$ s the car travels $300$ m and gains $15$ m; work against gravity $= mgh$.",
                working: "W = 1400 \\times 9.81 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "W = 2.06 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Work against resistance $= Fs = 900 \\times 300$.",
                working: "W = 900 \\times 300",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "W = 2.70 \\times 10^5\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $687$ N (b) $1587$ N (c) $47.6$ kW (d) $2.06 \\times 10^5$ J (e) $2.70 \\times 10^5$ J",
            commonErrors: [
              "Ignoring the weight component on the slope; using horizontal speed rather than distance along the road.",
            ],
            examinerNote:
              "FT from (a) and (b). Accept $\\sin\\theta = 0.05$ giving $687$ N.",
          },
        },
        {
          id: "physsl-u2-power-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The figure shows a graph of work done by an engine against time. (a) Calculate the power output during the first 2.0 s and during the last 2.0 s. (b) Explain what the changing gradient of the graph means physically.",
          figure: graphFigure({
            x: [0, 6],
            y: [0, 7500],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 1200],
                  [4, 3600],
                  [6, 7200],
                ],
                color: "#2563eb",
                label: "$W$ vs $t$",
              },
            ],
            points: [
              { at: [1, 600], label: "gradient = power" },
              { at: [5, 5400], label: "steeper = more power" },
            ],
            caption:
              "Gradient of a work–time graph gives power $P = dW/dt$; it increases over the interval.",
          }),
          parts: [
            {
              label: "a",
              prompt:
                "Calculate the power output during the first 2.0 s and during the last 2.0 s.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain what the changing gradient of the graph means physically.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power from graph",
                statement: "$P = W/t$ = gradient of $W$–$t$ graph.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "First 2 s: $P = \\Delta W/\\Delta t = (1200 - 0)/2.0$.",
                working: "P = 600 W",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Last 2 s: $P = (7200 - 3600)/2.0$.",
                working: "P = 1800 W",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The gradient rises because the engine does work at a faster rate — more energy per second is transferred.",
                marks: 1,
                markCode: "R",
              },
              {
                part: "b",
                reasoning:
                  "Power is not constant here; it increases from 600 W to 1800 W.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 600 W then 1800 W. (b) Rising gradient = increasing power output.",
            commonErrors: [
              "Reading the total work (7200 J) instead of the gradient — power needs a rate, not a total.",
            ],
          },
        },
      ],
    },
  ],
};

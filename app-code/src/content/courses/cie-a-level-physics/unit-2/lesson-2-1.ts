import type { Lesson } from "../../../types.ts";
import {
  efficiencyFigure,
  energyTransferFigure,
  forceDiagram,
  inclinedPlaneFigure,
  motionGraph,
  vtFromSegments,
  workAngleFigure,
} from "../figures.ts";

export const lesson211: Lesson = {
  id: "cial-p-u2-lesson-2-1",
  code: "2-1",
  title: "Work, energy and power",
  goal: "I CAN apply work–energy theorem, conservation of energy and power calculations.",
  standards: ["9702 5: work, energy, power"],
  vocabulary: [
    {
      term: "Work done",
      definition:
        "Force × displacement in force direction — $W = Fs\\cos\\theta$ (J).",
    },
    {
      term: "Kinetic energy",
      definition: "Energy of motion — $E_k = \\frac12 mv^2$.",
    },
    {
      term: "Gravitational PE",
      definition: "Energy from height — $E_p = mgh$.",
    },
    {
      term: "Elastic PE",
      definition: "Energy stored in stretched/compressed spring.",
    },
    {
      term: "Power",
      definition: "Rate of energy transfer — $P = W/t = Fv$ (W).",
    },
    { term: "Efficiency", definition: "Useful output / total input × 100%." },
  ],
  concepts: [
    {
      id: "cial-p-u2-work-energy",
      title: "Work and energy",
      skill: "Calculate work done and apply conservation of energy.",
      lesson: {
        sections: [
          {
            heading: "Work done",
            figure: workAngleFigure({
              angleDeg: 60,
              caption:
                "$W = Fs\\cos\\theta$: the perpendicular component of $F$ does no work.",
            }),
            body: "$W = Fs\\cos\\theta$ where $\\theta$ is angle between force and displacement. Only force component in direction of motion does work. Work = energy transferred (J). Negative work = energy removed.",
          },
          {
            heading: "Kinetic and potential energy",
            figure: energyTransferFigure({
              caption:
                "Without friction, $E_k + E_p$ stays constant: $mgh$ lost becomes $\\frac12 mv^2$ gained.",
            }),
            body: "$E_k = \\frac12 mv^2$; $E_p = mgh$ (near surface). Total mechanical energy conserved if no friction: $E_k + E_p = \\text{constant}$. With friction, energy dissipated as heat/sound.",
          },
          {
            heading: "Work–energy theorem",
            figure: motionGraph({
              x: [0, 10],
              y: [0, 60],
              xLabel: "$s / m$",
              yLabel: "$F / N$",
              points: [
                [0, 0],
                [0, 50],
                [8, 50],
                [8, 0],
              ],
              marks: [{ at: [4, 30], label: "area = $W = \\Delta E_k$" }],
              caption:
                "Work done = area under an $F$–$s$ graph; by the work–energy theorem this equals $\\Delta E_k$.",
            }),
            body: "Net work done = change in kinetic energy: $W_{net} = \\Delta E_k$. Useful for problems where forces act over distance but time unknown.",
          },
        ],
        keyFormulas: [
          { name: "Work", statement: "$W = Fs\\cos\\theta$" },
          { name: "KE", statement: "$E_k = \\frac12 mv^2$" },
          { name: "GPE", statement: "$E_p = mgh$" },
        ],
        workedExample: {
          problem:
            "A 2 kg mass falls 5 m. Find KE on reaching ground ($g = 9.81$).",
          figure: energyTransferFigure({
            caption:
              "$E_p = mgh = 2 \\times 9.81 \\times 5 = 98.1\\ J$ becomes $E_k = 98.1\\ J$.",
          }),
          solution:
            "$E_p = mgh = 2 \\times 9.81 \\times 5 = 98.1\\ J$; $E_k = E_p = 98.1\\ J$ (energy conserved).",
        },
      },
      questions: [
        {
          id: "cial-p-u2-we-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the work done by a 10 N force moving an object 5 m in the force direction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\ J$" },
              { id: "b", text: "$50\\ J$" },
              { id: "c", text: "$15\\ J$" },
              { id: "d", text: "$500\\ J$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [{ kind: "law", name: "Work", statement: "$W = Fs$." }],
            steps: [
              {
                reasoning: "$W = 10 \\times 5 = 50\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$50\\ J$",
          },
        },
        {
          id: "cial-p-u2-we-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 500 kg car accelerates from 10 to 20 m/s. Find change in KE.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "KE",
                statement:
                  "$E_k = \\frac12 mv^2$; $\\Delta E_k = \\frac12 m(v^2-u^2)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\Delta E_k = \\frac12 \\times 500 \\times (400 - 100)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$= 250 \\times 300 = 75,000\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta E_k = 75\\ kJ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta E_k = 75\\ kJ$",
          },
        },
        {
          id: "cial-p-u2-we-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A force of 100 N acts at 60° to the direction of motion over 10 m. Find work done.",
          figure: workAngleFigure({
            angleDeg: 60,
            caption: "$W = 100 \\times 10 \\times \\cos 60° = 500\\ J$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work at angle",
                statement: "$W = Fs\\cos\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$W = Fs\\cos\\theta$ — only parallel component does work.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$W = 100 \\times 10 \\times \\cos 60° = 100 \\times 10 \\times 0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$W = 500\\ J$.", marks: 1, markCode: "A" },
              {
                reasoning: "Perpendicular component does no work.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$W = 500\\ J$",
          },
        },
        {
          id: "cial-p-u2-we-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Work and energy.",
          parts: [
            {
              label: "a",
              prompt: "Define work done and state its unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "A 3 kg mass is lifted 2 m. Find GPE gained.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What is the work–energy theorem?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A 2 kg mass falls from 10 m. Find speed on reaching ground ($g=9.81$).",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Energy",
                statement: "$W=Fs\\cos\\theta$; $E_k=\\frac12mv^2$; $E_p=mgh$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$W = Fs\\cos\\theta$; unit joule.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$E_p = mgh = 3 \\times 9.81 \\times 2 = 58.9\\ J$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Net work = change in KE.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$mgh = \\frac12 mv^2$ → $v = \\sqrt{2gh}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "$v = \\sqrt{2 \\times 9.81 \\times 10} = \\sqrt{196.2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$v = 14.0\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) Fs cosθ, J (b) 58.9 J (c) W=ΔKE (d) 14.0 m/s",
          },
        },
        {
          id: "cial-p-u2-we-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When is work done by a force?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "When the object moves in the direction of the force component",
              },
              { id: "b", text: "Whenever a force acts on an object" },
              { id: "c", text: "Only when the force is vertical" },
              { id: "d", text: "Only when the object accelerates" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work done",
                statement:
                  "$W = Fs\\cos\\theta$; only the component parallel to displacement does work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A perpendicular force does no work because $\\cos 90° = 0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "When displacement has a component along the force",
          },
        },
        {
          id: "cial-p-u2-we-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A $3\\ kg$ object moves at $8\\ m\\ s^{-1}$. Calculate its kinetic energy.",
          response: {
            type: "numeric",
            parts: [{ label: "kinetic energy", answer: 96, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Kinetic energy",
                statement: "$E_k = \\frac12 mv^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$E_k = \\frac12 \\times 3 \\times 8^2 = \\frac12 \\times 3 \\times 64$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$E_k = 96\\ J$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$E_k = 96\\ J$",
          },
        },
        {
          id: "cial-p-u2-we-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A mass falls freely through a height of $5\\ m$ from rest. What is its speed on reaching the ground? Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: energyTransferFigure({
            caption: "$v = \\sqrt{2gh} = \\sqrt{2 \\times 9.81 \\times 5}$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$14.0\\ m\\ s^{-1}$" },
              { id: "b", text: "$9.9\\ m\\ s^{-1}$" },
              { id: "c", text: "$49.1\\ m\\ s^{-1}$" },
              { id: "d", text: "$4.9\\ m\\ s^{-1}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Energy conservation",
                statement: "$mgh = \\frac12 mv^2$, so $v = \\sqrt{2gh}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v = \\sqrt{2 \\times 9.81 \\times 5} = \\sqrt{98.1} \\approx 9.9\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v \\approx 9.9\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-we-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the work–energy theorem state?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Power equals force times distance" },
              { id: "b", text: "Work done equals mass times acceleration" },
              { id: "c", text: "Kinetic energy is always conserved" },
              {
                id: "d",
                text: "Net work done equals the change in kinetic energy",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work–energy theorem",
                statement: "$W_{net} = \\Delta E_k$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The theorem relates the total work done on an object to its change in kinetic energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$W_{net} = \\Delta E_k$",
          },
        },
        {
          id: "cial-p-u2-we-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A force of $80\\ N$ moves an object through $12\\ m$. The force acts at $30°$ to the displacement. Calculate the work done.",
          figure: workAngleFigure({
            angleDeg: 30,
            caption: "$W = 80 \\times 12 \\times \\cos 30° = 831\\ J$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work done", answer: 831.4, unit: "J", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work at an angle",
                statement: "$W = Fs\\cos\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "$W = 80 \\times 12 \\times \\cos 30°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$W = 960 \\times 0.866 = 831.4\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Work done $= 831\\ J$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$W = 831\\ J$",
          },
        },
        {
          id: "cial-p-u2-we-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "A roller coaster car of mass $400\\ kg$ is released from rest at a height of $20\\ m$. Ignoring friction, calculate its speed at the bottom.",
          figure: energyTransferFigure({
            caption:
              "$mgh = \\frac12 mv^2$ → $v = \\sqrt{2 \\times 9.81 \\times 20} \\approx 19.8\\ m\\ s^{-1}$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Energy conservation",
                statement:
                  "$mgh = \\frac12 mv^2$ when mechanical energy is conserved.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gravitational potential energy lost is $mgh = 400 \\times 9.81 \\times 20$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This becomes kinetic energy: $\\frac12 \\times 400 \\times v^2 = mgh$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cancel mass and solve $v = \\sqrt{2gh} = \\sqrt{2 \\times 9.81 \\times 20}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = \\sqrt{392.4} \\approx 19.8\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v \\approx 19.8\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-we-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A force opposes the motion of an object while the object moves forwards. What is the sign of the work done by this force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It depends only on the mass" },
              { id: "b", text: "Negative" },
              { id: "c", text: "Positive" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work sign",
                statement:
                  "$\\cos 180° = -1$, so work is negative when force opposes displacement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A force opposite to the displacement removes kinetic energy, so the work done by it is negative.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Negative",
          },
        },
        {
          id: "cial-p-u2-we-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "A $2\\ kg$ object accelerates from $4\\ m\\ s^{-1}$ to $7\\ m\\ s^{-1}$. Calculate its initial and final kinetic energies.",
          response: {
            type: "numeric",
            parts: [
              { label: "initial kinetic energy", answer: 16, unit: "J" },
              { label: "final kinetic energy", answer: 49, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Kinetic energy",
                statement: "$E_k = \\frac12 mv^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$E_{k,i} = \\frac12 \\times 2 \\times 4^2 = 16\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Initial kinetic energy = $16\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$E_{k,f} = \\frac12 \\times 2 \\times 7^2 = 49\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final kinetic energy = $49\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E_{k,i}=16\\ J$; $E_{k,f}=49\\ J$",
          },
        },
        {
          id: "cial-p-u2-we-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of work done and energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Pascal" },
              { id: "c", text: "Watt" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Joule",
                statement: "$1\\ J = 1\\ N\\ m$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Work is force times displacement, so its unit is the newton metre, called the joule.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Joule",
          },
        },
        {
          id: "cial-p-u2-we-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $5\\ kg$ block slides from rest down a rough slope through a vertical height of $3\\ m$ and reaches the bottom with speed $4\\ m\\ s^{-1}$. Calculate the energy dissipated by friction. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: inclinedPlaneFigure({
            caption:
              "GPE lost ($mgh$) = KE gained ($\\frac12 mv^2$) + energy dissipated by friction.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Energy conservation",
                statement: "Lost GPE = gained KE + energy dissipated.",
              },
            ],
            steps: [
              {
                reasoning:
                  "GPE lost $= mgh = 5 \\times 9.81 \\times 3 = 147.15\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "KE gained $= \\frac12 \\times 5 \\times 4^2 = 40\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy dissipated $= 147.15 - 40$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy dissipated $= 107.15\\ J \\approx 107\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$107\\ J$ dissipated",
          },
        },
        {
          id: "cial-p-u2-we-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Work and energy.",
          parts: [
            {
              label: "a",
              prompt:
                "State the formula for work done at an angle to displacement.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A $4\\ kg$ mass is raised through $6\\ m$. Calculate the gain in gravitational potential energy. Take $g=9.81$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "What is the work–energy theorem?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A $10\\ N$ force moves a box $8\\ m$ along a rough floor. The box starts and ends at rest. Explain the energy transfers.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work and energy",
                statement:
                  "$W=Fs\\cos\\theta$; $E_p=mgh$; $W_{net}=\\Delta E_k$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$W = Fs\\cos\\theta$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$E_p = mgh = 4 \\times 9.81 \\times 6$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$E_p = 235.44\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Net work done on an object equals its change in kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$W_{net} = \\Delta E_k = \\frac12mv^2-\\frac12mu^2$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "The applied force does $80\\ J$ of work on the box.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Because the box starts and ends at rest, its kinetic energy change is zero.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Friction does $-80\\ J$ of work and dissipates the energy as heat and sound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Total energy is conserved, but mechanical energy is transferred to thermal energy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) Fs cosθ (b) 235.44 J (c) Wnet=ΔKE (d) work in = friction losses",
          },
        },
        {
          id: "cial-p-u2-we-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A horizontal force of $10\\ N$ moves a $2\\ kg$ box through $8\\ m$ on a smooth floor, starting from rest. Calculate the work done and the final kinetic energy.",
          figure: forceDiagram({
            body: { label: "2 kg", w: 2.4, h: 1.4 },
            forces: [{ label: "$F = 10$ N", deg: 0, len: 2.8 }],
            caption:
              "$W = Fs = 80\\ J$ — on a smooth floor all of it becomes $\\Delta E_k$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "work done", answer: 80, unit: "J" },
              { label: "final kinetic energy", answer: 80, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Work–energy theorem",
                statement: "$W = Fs$ and $W = \\Delta E_k$.",
              },
            ],
            steps: [
              {
                reasoning: "$W = 10 \\times 8 = 80\\ J$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Work done = $80\\ J$.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "On a smooth floor all work becomes kinetic energy, so $\\Delta E_k = 80\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final kinetic energy = $80\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$W = 80\\ J$; $E_k = 80\\ J$",
          },
        },
      ],
    },
    {
      id: "cial-p-u2-power",
      title: "Power and efficiency",
      skill: "Calculate power, efficiency and energy transfer rates.",
      lesson: {
        sections: [
          {
            heading: "Power",
            figure: motionGraph({
              x: [0, 10],
              y: [0, 1200],
              xLabel: "$t / s$",
              yLabel: "$P / W$",
              points: [
                [0, 0],
                [0, 1000],
                [10, 1000],
                [10, 0],
              ],
              marks: [{ at: [5, 600], label: "area = $E = Pt$" }],
              caption:
                "Constant power: energy transferred in time $t$ is the area under the $P$–$t$ graph.",
            }),
            body: "$P = \\frac{W}{t} = \\frac{E}{t}$ (watts). For constant force: $P = Fv$. For lifting: $P = mgv$. Power is scalar — rate of energy transfer.",
          },
          {
            heading: "Efficiency",
            figure: efficiencyFigure({
              inputLabel: "$E_{in}$",
              usefulLabel: "$E_{useful}$",
              wastedLabel: "$E_{wasted}$",
              caption:
                "$\\eta = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$ — always below 100%.",
            }),
            body: "$\\eta = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$. Always < 100% — some energy lost as heat/sound. Useful output depends on device (useful KE, light, etc.).",
          },
          {
            heading: "Energy transfer",
            figure: energyTransferFigure({
              caption:
                "Mechanical $P = Fv$ and gravitational $P = mgv$ are rates of energy transfer; combine with efficiency for real devices.",
            }),
            body: "Electrical: $P = VI$; mechanical: $P = Fv$; gravitational: $P = mgv$ when lifting at speed $v$. Combine with efficiency to find actual vs ideal power.",
          },
        ],
        keyFormulas: [
          { name: "Power", statement: "$P = \\frac{W}{t} = Fv$" },
          {
            name: "Efficiency",
            statement:
              "$\\eta = \\frac{\\text{output}}{\\text{input}} \\times 100\\%$",
          },
        ],
        workedExample: {
          problem:
            "A motor lifts a 50 kg mass at 2 m/s. Find power ($g = 9.81$).",
          figure: forceDiagram({
            body: { label: "50 kg", w: 2.2, h: 1.8 },
            forces: [
              { label: "$F = mg$", deg: 90, len: 2.6 },
              { label: "$W$", deg: 270, len: 2.0 },
            ],
            caption: "$P = Fv = mgv = 50 \\times 9.81 \\times 2 = 981\\ W$.",
          }),
          solution: "$P = Fv = mgv = 50 \\times 9.81 \\times 2 = 981\\ W$.",
        },
      },
      questions: [
        {
          id: "cial-p-u2-pw-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the power of a machine doing 100 J of work in 5 s?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$500\\ W$" },
              { id: "b", text: "$0.2\\ W$" },
              { id: "c", text: "$20\\ W$" },
              { id: "d", text: "$105\\ W$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Power", statement: "$P = W/t$." },
            ],
            steps: [
              { reasoning: "$P = 100/5 = 20\\ W$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$20\\ W$",
          },
        },
        {
          id: "cial-p-u2-pw-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A crane lifts 200 kg at 1.5 m/s. Find power required ($g = 9.81$).",
          figure: forceDiagram({
            body: { label: "200 kg", w: 2.4, h: 1.6 },
            forces: [
              { label: "$F = mg$", deg: 90, len: 2.8 },
              { label: "$mg$", deg: 270, len: 2.2 },
            ],
            caption: "$P = Fv = mgv$ at constant lifting speed.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Power", statement: "$P = Fv = mgv$." },
            ],
            steps: [
              {
                reasoning: "$P = mgv = 200 \\times 9.81 \\times 1.5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$= 200 \\times 9.81 \\times 1.5 = 2943\\ W$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P = 2.94\\ kW$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P = 2.94\\ kW$",
          },
        },
        {
          id: "cial-p-u2-pw-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A motor is 80% efficient. Input power is 5 kW. Find useful output power.",
          figure: efficiencyFigure({
            inputLabel: "$5\\ kW$",
            usefulLabel: "$P_{out}$",
            wastedLabel: "$1\\ kW$",
            caption: "$P_{out} = 0.80 \\times 5 = 4\\ kW$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Efficiency",
                statement: "$\\eta = \\text{output}/\\text{input}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\eta = 0.8 = \\text{output}/5000$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Output $= 0.8 \\times 5000 = 4000\\ W$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P_{out} = 4\\ kW$.", marks: 1, markCode: "A" },
              { reasoning: "20% lost as heat/sound.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "$P_{out} = 4\\ kW$",
          },
        },
        {
          id: "cial-p-u2-pw-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Power and efficiency.",
          parts: [
            { label: "a", prompt: "Define power and give its unit.", marks: 2 },
            {
              label: "b",
              prompt:
                "A 1000 kg car accelerates from 0 to 20 m/s in 10 s. Find average power.",
              marks: 4,
            },
            { label: "c", prompt: "What is efficiency?", marks: 1 },
            {
              label: "d",
              prompt: "A device has 90% efficiency. Input 200 W. Find output.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power",
                statement: "$P=W/t=Fv$; $\\eta=\\text{out}/\\text{in}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rate of energy transfer; watt.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$\\Delta E_k = \\frac12 \\times 1000 \\times 400 = 200,000\\ J$.",
                marks: 2,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$P = 200,000/10 = 20,000\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$P = 20\\ kW$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Useful output/input × 100%.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$P_{out} = 0.9 \\times 200 = 180\\ W$.",
                marks: 2,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) W/t, W (b) 20 kW (c) out/in (d) 180 W",
          },
        },
        {
          id: "cial-p-u2-pw-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the definition of power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rate of energy transfer or work done" },
              { id: "b", text: "Force multiplied by distance" },
              { id: "c", text: "Mass multiplied by acceleration" },
              { id: "d", text: "Total energy stored by an object" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Power",
                statement: "$P = W/t = E/t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Power measures how quickly energy is transferred or work is done.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rate of energy transfer",
          },
        },
        {
          id: "cial-p-u2-pw-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A car engine provides a driving force of $500\\ N$ while the car moves at $20\\ m\\ s^{-1}$. Calculate the useful mechanical power.",
          figure: forceDiagram({
            body: { label: "car", w: 3.2, h: 1.4 },
            forces: [{ label: "$F = 500$ N", deg: 0, len: 3.0 }],
            caption: "$P = Fv = 500 \\times 20 = 10\\ kW$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "power", answer: 10000, unit: "W" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power",
                statement: "$P = Fv$ for a constant force.",
              },
            ],
            steps: [
              {
                reasoning: "$P = Fv = 500 \\times 20$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P = 10\\,000\\ W$.", marks: 1, markCode: "M" },
              { reasoning: "$P = 10\\ kW$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P = 10\\ kW$",
          },
        },
        {
          id: "cial-p-u2-pw-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A motor lifts a $80\\ kg$ mass vertically at a steady speed of $0.5\\ m\\ s^{-1}$. Calculate the useful power output. Take $g = 9.81\\ m\\ s^{-2}$.",
          figure: forceDiagram({
            body: { label: "$80$ kg", w: 2.2, h: 1.8 },
            forces: [
              { label: "$F = mg$", deg: 90, len: 2.6 },
              { label: "$mg$", deg: 270, len: 2.0 },
            ],
            caption: "Steady speed → $F = mg$; $P = Fv = mgv$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power",
                statement:
                  "At constant velocity, lifting force equals weight: $P = mgv$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The lifting force is $F = mg = 80 \\times 9.81 = 784.8\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$P = Fv = 784.8 \\times 0.5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P = 392.4\\ W$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$P = 392.4\\ W$",
          },
        },
        {
          id: "cial-p-u2-pw-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How is efficiency defined?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Total input divided by useful output" },
              { id: "b", text: "Work done divided by time only" },
              {
                id: "c",
                text: "Useful output divided by total input, expressed as a percentage",
              },
              { id: "d", text: "Kinetic energy divided by potential energy" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Efficiency",
                statement:
                  "$\\eta = \\text{useful output}/\\text{total input} \\times 100\\%$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Efficiency compares useful energy or power with the total energy or power supplied.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$\\eta = \\text{output}/\\text{input} \\times 100\\%$",
          },
        },
        {
          id: "cial-p-u2-pw-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A device has useful output power $600\\ W$ and total input power $1000\\ W$. What is its efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$40\\%$" },
              { id: "b", text: "$60\\%$" },
              { id: "c", text: "$166.7\\%$" },
              { id: "d", text: "$0.6\\%$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Efficiency",
                statement: "$\\eta = P_{out}/P_{in} \\times 100\\%$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\eta = 600/1000 \\times 100 = 60\\%$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60\\%$",
          },
        },
        {
          id: "cial-p-u2-pw-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why the efficiency of a real machine is always less than $100\\%$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy losses",
                statement:
                  "Energy is dissipated as heat, sound and deformation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Some input energy is transferred to unwanted thermal energy through friction and resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Some energy may be transferred as sound or used to deform moving parts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Useful output is therefore always smaller than total input.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hence $\\eta < 100\\%$ for every real device.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Energy is always dissipated as heat, sound or deformation",
          },
        },
        {
          id: "cial-p-u2-pw-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which formula gives the electrical power supplied to a device?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = V/I$" },
              { id: "b", text: "$P = IR$" },
              { id: "c", text: "$P = VI$" },
              { id: "d", text: "$P = It$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Electrical power",
                statement:
                  "$P = VI$ where $V$ is potential difference and $I$ is current.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Electrical power is the product of potential difference and current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P = VI$",
          },
        },
        {
          id: "cial-p-u2-pw-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "A motor receives $1800\\ J$ of electrical energy in $90\\ s$ and has an efficiency of $75\\%$. Calculate its input power and useful output power.",
          figure: efficiencyFigure({
            inputLabel: "$1800\\ J$ in 90 s",
            usefulLabel: "$15\\ W$",
            wastedLabel: "$5\\ W$",
            caption:
              "$P_{in} = 1800/90 = 20\\ W$; $P_{out} = 0.75 \\times 20$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "input power", answer: 20, unit: "W" },
              { label: "useful output power", answer: 15, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power and efficiency",
                statement: "$P = E/t$ and $P_{out} = \\eta P_{in}$.",
              },
            ],
            steps: [
              {
                reasoning: "$P_{in} = 1800/90 = 20\\ W$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Input power = $20\\ W$.", marks: 1, markCode: "A" },
              {
                reasoning: "$P_{out} = 0.75 \\times 20 = 15\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Useful output power = $15\\ W$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P_{in}=20\\ W$; $P_{out}=15\\ W$",
          },
        },
        {
          id: "cial-p-u2-pw-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Pascal" },
              { id: "c", text: "Watt" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Watt",
                statement: "$1\\ W = 1\\ J\\ s^{-1}$.",
              },
            ],
            steps: [
              {
                reasoning: "Power is energy per unit time, measured in watts.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Watt",
          },
        },
        {
          id: "cial-p-u2-pw-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $1200\\ kg$ car accelerates from $10\\ m\\ s^{-1}$ to $20\\ m\\ s^{-1}$ in $8\\ s$. Calculate the increase in kinetic energy and the average power supplied to the car.",
          figure: vtFromSegments({
            segments: [{ t: [0, 8], v: [10, 20] }],
            marks: [{ at: [4, 22], label: "a = 1.25 m s⁻²" }],
            caption:
              "$\\Delta E_k = \\frac12 m(v^2-u^2)$; $P = \\Delta E_k/t$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "increase in kinetic energy",
                answer: 180000,
                unit: "J",
              },
              { label: "average power", answer: 22500, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power",
                statement:
                  "$\\Delta E_k = \\frac12m(v^2-u^2)$ and $P = \\Delta E_k/t$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\Delta E_k = \\frac12 \\times 1200 \\times (20^2-10^2) = 600 \\times 300$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta E_k = 180\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$P = 180\\,000/8 = 22\\,500\\ W$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$P = 22.5\\ kW$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\Delta E_k = 180\\ kJ$; $P = 22.5\\ kW$",
          },
        },
        {
          id: "cial-p-u2-pw-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Power and efficiency.",
          parts: [
            {
              label: "a",
              prompt: "Define power and state its SI unit.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A $60\\ kg$ person climbs stairs of height $12\\ m$ in $20\\ s$. Calculate the useful power. Take $g=9.81$.",
              marks: 3,
            },
            { label: "c", prompt: "Define efficiency.", marks: 1 },
            {
              label: "d",
              prompt:
                "A lamp has input power $100\\ W$ and efficiency $15\\%$. Calculate the useful output power.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power and efficiency",
                statement: "$P=W/t=mgv$; $\\eta=\\text{output}/\\text{input}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Power is the rate of energy transfer or work done.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "SI unit is the watt ($W$).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$P = mgh/t = 60 \\times 9.81 \\times 12/20$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$P = 7063.2/20 = 353.16\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$P \\approx 353\\ W$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Efficiency = useful output/input × 100%.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$P_{out} = 0.15 \\times 100$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "$P_{out} = 15\\ W$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Most input power is dissipated as heat.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) W/t, W (b) 353 W (c) out/in (d) 15 W",
          },
        },
        {
          id: "cial-p-u2-pw-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A device has an input power of $4.0\\ kW$ and efficiency $75\\%$. Calculate the useful output power and the power wasted as thermal energy.",
          figure: efficiencyFigure({
            inputLabel: "$4.0\\ kW$",
            usefulLabel: "$P_{out}$",
            wastedLabel: "$P_{wasted}$",
            caption:
              "$P_{out} = 0.75 \\times 4000 = 3000\\ W$; $P_{wasted} = 1000\\ W$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "useful output power", answer: 3000, unit: "W" },
              { label: "wasted power", answer: 1000, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Efficiency",
                statement:
                  "$P_{out} = \\eta P_{in}$ and $P_{wasted} = P_{in}-P_{out}$.",
              },
            ],
            steps: [
              {
                reasoning: "$P_{out} = 0.75 \\times 4000 = 3000\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Useful output power = $3000\\ W$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$P_{wasted} = 4000 - 3000 = 1000\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wasted power = $1000\\ W$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P_{out}=3000\\ W$; $P_{wasted}=1000\\ W$",
          },
        },
        {
          id: "ciealp-u2-power-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the output power $P$ of an electric motor as a function of time $t$. Use the graph to calculate (a) the total energy output in the 10 s shown and (b) the average power output.",
          figure: motionGraph({
            x: [0, 10],
            y: [0, 5000],
            xLabel: "$t / s$",
            yLabel: "$P / W$",
            points: [
              [0, 0],
              [0, 2000],
              [4, 2000],
              [4, 4000],
              [10, 4000],
              [10, 0],
            ],
            marks: [
              { at: [2, 2400], label: "area₁ = 8000 J" },
              { at: [7, 4400], label: "area₂ = 24000 J" },
            ],
            caption:
              "Step-wise constant power: $P = 2000\\ W$ for $0 \\leq t \\leq 4\\ s$, then $P = 4000\\ W$ for $4 \\leq t \\leq 10\\ s$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "total energy", answer: 32000, unit: "J" },
              { label: "average power", answer: 3200, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Power",
                statement: "$P = E/t$; energy = area under a $P$–$t$ graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Energy = area under graph: $2000 \\times 4 + 4000 \\times 6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total energy $= 8000 + 24000 = 32\\,000\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "$P_{avg} = 32\\,000/10 = 3200\\ W$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Average power $= 3.2\\ kW$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Energy $= 32\\,000\\ J$; average power $= 3200\\ W$",
            commonErrors: [
              "Using only one rectangle, or dividing by the wrong time interval.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u2-energy-notes",
      title: "Work, energy and power — revision notes",
      summary: "Work-energy theorem, KE/GPE, power and efficiency.",
      sections: [
        {
          heading: "Energy",
          body: "$W = Fs\\cos\\theta$; $E_k = \\frac12 mv^2$; $E_p = mgh$. Conservation: $E_k + E_p = $ const (no friction). Work–energy theorem: $W_{net} = \\Delta E_k$.",
        },
        {
          heading: "Power",
          body: "$P = W/t = Fv$. Efficiency $= \\text{output}/\\text{input} \\times 100\\%$. Always <100% — losses as heat.",
        },
        {
          heading: "Exam checklist",
          body: "For falling objects use energy conservation ($mgh = \\frac12 mv^2$) — quicker than suvat. Check angle for work done.",
        },
      ],
    },
  ],
};

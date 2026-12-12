import type { Lesson } from "../../../types.ts";
import {
  horizontalOscillatorFigure,
  motionGraph,
  shmEnergyGraph,
  shmGraph,
} from "../figures.ts";

export const lesson212: Lesson = {
  id: "cial-p-u2-lesson-2-2",
  code: "2-2",
  title: "Simple harmonic motion",
  goal: "I CAN describe SHM, use $x = A\\sin(\\omega t)$ and relate SHM to circular motion.",
  standards: ["9702 14: oscillations"],
  vocabulary: [
    {
      term: "SHM",
      definition:
        "Acceleration proportional to displacement, opposite direction: $a = -\\omega^2 x$.",
    },
    {
      term: "Amplitude",
      definition: "Maximum displacement from equilibrium — $A$.",
    },
    {
      term: "Period",
      definition: "Time for one complete oscillation — $T$ (s).",
    },
    {
      term: "Frequency",
      definition: "Oscillations per second — $f = 1/T$ (Hz).",
    },
    {
      term: "Angular frequency",
      definition: "$\\omega = 2\\pi f = 2\\pi/T$ (rad/s).",
    },
    {
      term: "Restoring force",
      definition: "Force pulling object back to equilibrium — $F = -kx$.",
    },
  ],
  concepts: [
    {
      id: "cial-p-u2-shm",
      title: "SHM equations",
      skill:
        "Apply SHM equations for displacement, velocity, acceleration and energy.",
      lesson: {
        sections: [
          {
            heading: "Defining equation",
            figure: horizontalOscillatorFigure({
              caption:
                "Restoring force $F = -kx$ gives $a = -\\omega^2 x$: acceleration is proportional to displacement and directed to equilibrium.",
            }),
            body: "SHM: $a = -\\omega^2 x$ where $x$ = displacement from equilibrium. Equivalent: $F = -kx$ (Hooke's law / restoring force). Acceleration always toward equilibrium, max at extremes, zero at centre.",
          },
          {
            heading: "Displacement and velocity",
            figure: shmGraph({
              amplitude: 1,
              period: 2,
              caption:
                "$x = A\\sin\\omega t$: $v$ leads $x$ by $\\pi/2$; $a = -\\omega^2 x$ is inverted relative to $x$.",
            }),
            body: "If $x = A\\sin(\\omega t)$: velocity $v = A\\omega\\cos(\\omega t)$, acceleration $a = -A\\omega^2\\sin(\\omega t) = -\\omega^2 x$. At extremes: $v=0$, $a$ max. At equilibrium: $v$ max, $a=0$.",
          },
          {
            heading: "Energy in SHM",
            figure: shmEnergyGraph({
              caption:
                "$E_k$ peaks at equilibrium, $E_p$ peaks at the extremes; their sum $\\frac12 kA^2$ is constant.",
            }),
            body: "Total energy constant: $E = \\frac12 kA^2$. Kinetic max at equilibrium ($E_k = \\frac12 kA^2$), potential max at extremes. $E_k + E_p = $ const. Graphs of $x$, $v$, $a$ vs $t$ are sinusoidal, phase-shifted by $\\pi/2$.",
          },
        ],
        keyFormulas: [
          { name: "SHM", statement: "$a = -\\omega^2 x$, $\\omega = 2\\pi f$" },
          { name: "Displacement", statement: "$x = A\\sin(\\omega t)$" },
          { name: "Energy", statement: "$E = \\frac12 kA^2$" },
        ],
        workedExample: {
          problem:
            "An oscillator has $A = 0.1\\ m$, $f = 2\\ Hz$. Find $\\omega$ and max acceleration.",
          figure: shmGraph({
            amplitude: 0.1,
            period: 0.5,
            caption:
              "$\\omega = 2\\pi f = 4\\pi \\approx 12.6\\ rad\\ s^{-1}$; $a_{max} = \\omega^2 A$.",
          }),
          solution:
            "$\\omega = 2\\pi \\times 2 = 4\\pi \\approx 12.6\\ rad\\ s^{-1}$. $a_{max} = \\omega^2 A = 158 \\times 0.1 = 15.8\\ m\\ s^{-2}$.",
        },
      },
      questions: [
        {
          id: "cial-p-u2-sh-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the defining condition for SHM?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero acceleration throughout" },
              {
                id: "b",
                text: "Acceleration proportional to displacement, opposite direction",
              },
              { id: "c", text: "Constant velocity" },
              { id: "d", text: "Maximum speed at extremes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SHM",
                statement: "$a = -\\omega^2 x$.",
              },
            ],
            steps: [
              {
                reasoning: "$a \\propto -x$ defines SHM.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = -\\omega^2 x$",
          },
        },
        {
          id: "cial-p-u2-sh-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "An oscillator has $f = 0.5\\ Hz$. Find period and angular frequency.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement: "$T=1/f$, $\\omega=2\\pi f$.",
              },
            ],
            steps: [
              { reasoning: "$T = 1/0.5 = 2\\ s$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$\\omega = 2\\pi \\times 0.5 = \\pi \\approx 3.14\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both values correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T = 2\\ s$, $\\omega = \\pi\\ rad\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-sh-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "At what point in SHM is kinetic energy maximum and potential energy minimum?",
          figure: shmEnergyGraph({
            caption:
              "KE is greatest when $x = 0$ (equilibrium); PE is greatest at $x = \\pm A$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SHM energy",
                statement: "KE max at equilibrium; PE max at extremes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At equilibrium ($x = 0$): velocity max, acceleration zero.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E_k = \\frac12 mv^2$ max → KE max at centre.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "PE $= \\frac12 kx^2$ zero at centre → PE min.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total energy remains constant.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "At equilibrium — KE max, PE min",
          },
        },
        {
          id: "cial-p-u2-sh-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "SHM.",
          parts: [
            {
              label: "a",
              prompt: "Define SHM and state the key equation.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "For $x = A\\sin(\\omega t)$, what are $v$ and $a$?",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Where is acceleration maximum in SHM?",
              marks: 1,
            },
            {
              label: "d",
              prompt: "Explain how SHM relates to circular motion.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement: "$a=-\\omega^2 x$; projection of circular motion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$a \\propto -x$; $a = -\\omega^2 x$.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v = A\\omega\\cos(\\omega t)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$a = -A\\omega^2\\sin(\\omega t)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "At maximum displacement (extremes).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "SHM = projection of uniform circular motion.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Reference circle: radius = amplitude.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Same period/frequency as circular motion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) a=-ω²x (b) v,v,a sinusoidal (c) extremes (d) circular projection",
          },
        },
        {
          id: "cial-p-u2-sh-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which equation defines simple harmonic motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$a = \\omega x$" },
              { id: "b", text: "$a = \\omega^2 x$" },
              { id: "c", text: "$a = -\\omega^2 x$" },
              { id: "d", text: "$a = -x$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SHM",
                statement:
                  "Acceleration is proportional to displacement and directed towards equilibrium.",
              },
            ],
            steps: [
              {
                reasoning: "$a = -\\omega^2 x$ is the defining SHM equation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a = -\\omega^2 x$",
          },
        },
        {
          id: "cial-p-u2-sh-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An oscillator has frequency $3\\ Hz$. Calculate its angular frequency.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "angular frequency",
                answer: 18.85,
                unit: "rad s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "SHM", statement: "$\\omega = 2\\pi f$." },
            ],
            steps: [
              {
                reasoning: "$\\omega = 2\\pi \\times 3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\omega = 18.85\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\omega = 18.85\\ rad\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-sh-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "An oscillator has frequency $0.25\\ Hz$. Find its period and angular frequency.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement: "$T = 1/f$ and $\\omega = 2\\pi f$.",
              },
            ],
            steps: [
              { reasoning: "$T = 1/0.25 = 4\\ s$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$\\omega = 2\\pi \\times 0.25 = \\pi/2 \\approx 1.57\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Period = $4\\ s$ and angular frequency = $1.57\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T = 4\\ s$; $\\omega = 1.57\\ rad\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-sh-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At the maximum displacement of an SHM oscillator, which quantities have their extreme values?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Velocity is zero and acceleration is maximum" },
              { id: "b", text: "Velocity and acceleration are both maximum" },
              { id: "c", text: "Both velocity and acceleration are zero" },
              { id: "d", text: "Velocity is maximum and acceleration is zero" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SHM",
                statement:
                  "At extremes $x=\\pm A$, $v=0$ and $|a|=\\omega^2A$ is maximum.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The oscillator momentarily stops at each extreme but the restoring acceleration is greatest there.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$v=0$, acceleration maximum",
          },
        },
        {
          id: "cial-p-u2-sh-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "The displacement of an oscillator is given by $x = 0.2\\sin(4t)$, where $x$ is in metres and $t$ is in seconds. State the amplitude and angular frequency, and find the period.",
          figure: shmGraph({
            amplitude: 0.2,
            period: 1.57,
            caption:
              "$x = 0.2\\sin(4t)$: $A = 0.2\\ m$, $\\omega = 4\\ rad\\ s^{-1}$, $T = 2\\pi/4 \\approx 1.57\\ s$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "amplitude", answer: 0.2, unit: "m" },
              { label: "angular frequency", answer: 4, unit: "rad s^-1" },
              { label: "period", answer: 1.57, unit: "s", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "SHM",
                statement: "$x=A\\sin(\\omega t)$; $\\omega=2\\pi/T$.",
              },
            ],
            steps: [
              {
                reasoning: "Compare with $x=A\\sin(\\omega t)$: $A = 0.2\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The coefficient of $t$ gives $\\omega = 4\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T = 2\\pi/\\omega = 2\\pi/4 = \\pi/2 \\approx 1.57\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Amplitude $0.2\\ m$, angular frequency $4\\ rad\\ s^{-1}$, period $1.57\\ s$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$A=0.2\\ m$; $\\omega=4\\ rad\\ s^{-1}$; $T=1.57\\ s$",
          },
        },
        {
          id: "cial-p-u2-sh-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain how kinetic energy and potential energy vary during one oscillation of a mass on a spring.",
          figure: shmEnergyGraph({
            caption:
              "Energy swaps between KE and PE twice per cycle while $E_{total} = \\frac12 kA^2$ stays constant.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "SHM energy",
                statement:
                  "Total energy $E=\\frac12kA^2$ is constant; energy exchanges between kinetic and elastic potential forms.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At equilibrium the extension is zero, so potential energy is minimum and speed is maximum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Kinetic energy is therefore maximum at equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "At the extremes speed is zero and elastic potential energy is maximum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The sum of kinetic and potential energies remains constant if damping is negligible.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Energy transfers between KE at equilibrium and PE at extremes; total remains constant",
          },
        },
        {
          id: "cial-p-u2-sh-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which motion is equivalent to simple harmonic motion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Motion in a vertical circle" },
              { id: "b", text: "Motion with constant acceleration" },
              {
                id: "c",
                text: "Motion with constant speed in a straight line",
              },
              {
                id: "d",
                text: "The projection of uniform circular motion onto a diameter",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Reference circle",
                statement: "SHM is the projection of uniform circular motion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The component of circular motion along one diameter obeys $a=-\\omega^2x$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Projection of uniform circular motion",
          },
        },
        {
          id: "cial-p-u2-sh-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "An oscillator has amplitude $0.05\\ m$ and angular frequency $10\\ rad\\ s^{-1}$. What is its maximum acceleration?",
          figure: shmGraph({
            amplitude: 0.05,
            period: 0.63,
            caption:
              "$a_{max} = \\omega^2 A = 100 \\times 0.05$ at the extremes.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$0.5\\ m\\ s^{-2}$" },
              { id: "b", text: "$50\\ m\\ s^{-2}$" },
              { id: "c", text: "$100\\ m\\ s^{-2}$" },
              { id: "d", text: "$5\\ m\\ s^{-2}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement: "$a_{max} = \\omega^2 A$.",
              },
            ],
            steps: [
              {
                reasoning: "$a_{max} = 10^2 \\times 0.05 = 5\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5\\ m\\ s^{-2}$",
          },
        },
        {
          id: "cial-p-u2-sh-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which expression represents the restoring force in SHM?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$F = -kx$" },
              { id: "b", text: "$F = kx$" },
              { id: "c", text: "$F = mx$" },
              { id: "d", text: "$F = k/x$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Restoring force",
                statement:
                  "The force is proportional to displacement and opposite in direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$F=-kx$ gives acceleration $a=-(k/m)x=-\\omega^2x$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = -kx$",
          },
        },
        {
          id: "cial-p-u2-sh-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An oscillator has displacement $x = 0.1\\sin(5t)$, with $x$ in metres and $t$ in seconds. Calculate the displacement and velocity at $t = 0.2\\ s$.",
          figure: shmGraph({
            amplitude: 0.1,
            period: 1.26,
            caption:
              "$x = 0.1\\sin(5t)$: evaluate at $\\omega t = 5 \\times 0.2 = 1.0\\ rad$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "displacement",
                answer: 0.0841,
                unit: "m",
                tolerance: 0.001,
              },
              {
                label: "velocity",
                answer: 0.27,
                unit: "m s^-1",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "SHM",
                statement:
                  "$x=A\\sin(\\omega t)$ and $v=A\\omega\\cos(\\omega t)$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At $t=0.2\\ s$, $\\omega t = 5 \\times 0.2 = 1.0\\ rad$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x = 0.1\\sin 1.0 = 0.0841\\ m$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$v = 0.1 \\times 5 \\times \\cos 1.0 = 0.270\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Displacement = $0.084\\ m$ and velocity = $0.270\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=0.084\\ m$; $v=0.270\\ m\\ s^{-1}$",
          },
        },
        {
          id: "cial-p-u2-sh-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Simple harmonic motion.",
          parts: [
            {
              label: "a",
              prompt: "State the defining equation of SHM.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "For $x=A\\sin(\\omega t)$, write expressions for velocity and acceleration.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "An oscillator has $f=2\\ Hz$. Find $T$ and $\\omega$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain where kinetic and potential energies are maximum during SHM.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement:
                  "$a=-\\omega^2x$; $x=A\\sin(\\omega t)$; energy exchanges between KE and PE.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$a = -\\omega^2 x$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$v = A\\omega\\cos(\\omega t)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$a = -A\\omega^2\\sin(\\omega t)$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Both are derivatives of displacement with respect to time.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "$T = 1/2 = 0.5\\ s$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$\\omega = 2\\pi \\times 2 = 4\\pi \\approx 12.6\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Kinetic energy is maximum at equilibrium where speed is greatest.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Potential energy is maximum at the extremes where displacement is greatest.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Total mechanical energy remains constant in ideal SHM.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) a=-ω²x (b) v,v,a expressions (c) T=0.5 s, ω=12.6 (d) KE centre, PE extremes",
          },
        },
        {
          id: "cial-p-u2-sh-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A $0.5\\ kg$ mass oscillates on a spring of force constant $80\\ N\\ m^{-1}$ with amplitude $0.2\\ m$. Calculate the maximum speed and maximum acceleration of the mass.",
          figure: horizontalOscillatorFigure({
            caption:
              "$\\omega = \\sqrt{k/m}$; $v_{max} = \\omega A$; $a_{max} = \\omega^2 A$.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "maximum speed",
                answer: 2.53,
                unit: "m s^-1",
                tolerance: 0.01,
              },
              {
                label: "maximum acceleration",
                answer: 32,
                unit: "m s^-2",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "SHM",
                statement:
                  "$\\omega=\\sqrt{k/m}$; $v_{max}=\\omega A$; $a_{max}=\\omega^2A$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\omega = \\sqrt{80/0.5} = \\sqrt{160} \\approx 12.65\\ rad\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_{max} = 12.65 \\times 0.2 = 2.53\\ m\\ s^{-1}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$a_{max} = \\omega^2 A = 160 \\times 0.2 = 32\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Maximum speed = $2.53\\ m\\ s^{-1}$ and maximum acceleration = $32\\ m\\ s^{-2}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$v_{max}=2.53\\ m\\ s^{-1}$; $a_{max}=32\\ m\\ s^{-2}$",
          },
        },
      ],
    },
    {
      id: "cial-p-u2-spring",
      title: "Hooke's law and elasticity",
      skill: "Apply $F = kx$ and elastic energy $E = \\frac12 kx^2$.",
      lesson: {
        sections: [
          {
            heading: "Hooke's law",
            figure: motionGraph({
              x: [0, 0.15],
              y: [0, 30],
              xLabel: "$x / m$",
              yLabel: "$F / N$",
              points: [
                [0, 0],
                [0.15, 30],
              ],
              marks: [{ at: [0.08, 18], label: "gradient = $k$" }],
              caption:
                "$F = kx$ within the elastic limit — a straight line through the origin with gradient $k$.",
            }),
            body: "$F = kx$ within elastic limit — force proportional to extension. $k$ = spring constant (N/m). Beyond elastic limit: permanent deformation. Stress = $F/A$, strain = $\\Delta L/L$; Hooke's law: stress $\\propto$ strain.",
          },
          {
            heading: "Elastic potential energy",
            figure: motionGraph({
              x: [0, 0.12],
              y: [0, 24],
              xLabel: "$x / m$",
              yLabel: "$F / N$",
              points: [
                [0, 0],
                [0.1, 20],
                [0.1, 0],
              ],
              marks: [{ at: [0.05, 8], label: "area = $\\frac12 kx^2$" }],
              caption:
                "Area under the $F$–$x$ line = work done stretching = elastic PE $\\frac12 kx^2$.",
            }),
            body: "$E_p = \\frac12 kx^2$ for spring extension $x$. Area under F–x graph = work done = elastic PE. For SHM mass on spring: $\\omega = \\sqrt{k/m}$, $T = 2\\pi\\sqrt{m/k}$.",
          },
          {
            heading: "Stress, strain and Young's modulus",
            figure: motionGraph({
              x: [0, 0.004],
              y: [0, 4],
              xLabel: "$\\epsilon$ (strain)",
              yLabel: "$\\sigma / 10^3\\ Pa$ (stress)",
              points: [
                [0, 0],
                [0.002, 2],
                [0.004, 4],
              ],
              marks: [{ at: [0.0025, 2.6], label: "gradient = $E$" }],
              caption:
                "Within the elastic region, $\\sigma = E\\epsilon$ — stress–strain graph is linear with gradient = Young's modulus.",
            }),
            body: "Stress $\\sigma = F/A$ (Pa); strain $\\epsilon = \\Delta L/L$ (unitless). Young's modulus $E = \\sigma/\\epsilon$ (Pa). Stiff materials: high $E$ (steel); flexible: low $E$ (rubber). Elastic limit: point beyond which deformation permanent.",
          },
        ],
        keyFormulas: [
          { name: "Hooke's law", statement: "$F = kx$" },
          { name: "Elastic PE", statement: "$E = \\frac12 kx^2$" },
          {
            name: "Young's modulus",
            statement: "$E = \\frac{\\sigma}{\\epsilon}$",
          },
        ],
        workedExample: {
          problem:
            "A spring with $k = 200\\ N\\ m^{-1}$ is extended 0.05 m. Find force and elastic PE.",
          figure: motionGraph({
            x: [0, 0.08],
            y: [0, 20],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.05, 10],
              [0.05, 0],
            ],
            marks: [{ at: [0.025, 4], label: "area = 0.25 J" }],
            caption:
              "$F = kx = 200 \\times 0.05 = 10\\ N$; $E = \\frac12 kx^2 = 0.25\\ J$.",
          }),
          solution:
            "$F = kx = 200 \\times 0.05 = 10\\ N$. $E = \\frac12 \\times 200 \\times 0.0025 = 0.25\\ J$.",
        },
      },
      questions: [
        {
          id: "cial-p-u2-sp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is Hooke's law?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Constant force regardless of extension" },
              { id: "b", text: "Force inversely proportional to extension" },
              { id: "c", text: "Force proportional to mass" },
              {
                id: "d",
                text: "Force proportional to extension within elastic limit",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Hooke's law", statement: "$F = kx$." },
            ],
            steps: [
              {
                reasoning: "F ∝ x within elastic limit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$F = kx$",
          },
        },
        {
          id: "cial-p-u2-sp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A spring has $k = 50\\ N\\ m^{-1}$. What extension produces 10 N force?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Hooke's law", statement: "$x = F/k$." },
            ],
            steps: [
              { reasoning: "$x = F/k = 10/50$.", marks: 1, markCode: "M" },
              { reasoning: "$x = 0.2\\ m$.", marks: 1, markCode: "M" },
              { reasoning: "Correct units (m).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x = 0.2\\ m$",
          },
        },
        {
          id: "cial-p-u2-sp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "What is the elastic potential energy stored in a spring extended 0.1 m with $k = 100\\ N\\ m^{-1}$?",
          figure: motionGraph({
            x: [0, 0.12],
            y: [0, 12],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.1, 10],
              [0.1, 0],
            ],
            marks: [{ at: [0.05, 4], label: "area = $E$" }],
            caption: "$E = \\frac12 kx^2 = \\frac12 \\times 100 \\times 0.01$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elastic PE",
                statement: "$E = \\frac12 kx^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$E = \\frac12 \\times 100 \\times 0.01$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$E = 0.5\\ J$.", marks: 1, markCode: "A" },
              {
                reasoning: "Area under F–x graph = PE.",
                marks: 1,
                markCode: "B",
              },
              { reasoning: "Units correct (J).", marks: 1, markCode: "B" },
            ],
            finalAnswer: "$E = 0.5\\ J$",
          },
        },
        {
          id: "cial-p-u2-sp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Elasticity.",
          parts: [
            { label: "a", prompt: "State Hooke's law.", marks: 1 },
            { label: "b", prompt: "Define stress and strain.", marks: 3 },
            { label: "c", prompt: "What is Young's modulus?", marks: 2 },
            {
              label: "d",
              prompt:
                "A mass oscillates on a spring. How does period depend on mass and spring constant?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elasticity",
                statement:
                  "$F=kx$; $\\sigma=F/A$; $\\epsilon=\\Delta L/L$; $E=\\sigma/\\epsilon$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$F = kx$ within elastic limit.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Stress $= F/A$ (Pa).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Strain $= \\Delta L/L$ (unitless).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both defined correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$E = \\sigma/\\epsilon$ — stiffness.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Units Pa; higher = stiffer.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "$T = 2\\pi\\sqrt{m/k}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Period increases with mass, decreases with k.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "SHM with $\\omega = \\sqrt{k/m}$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) F=kx (b) σ=F/A, ε=ΔL/L (c) E=σ/ε (d) T=2π√(m/k)",
          },
        },
        {
          id: "cial-p-u2-sp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Within its elastic limit, the extension of a spring is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Independent of the applied force" },
              { id: "b", text: "Inversely proportional to the applied force" },
              { id: "c", text: "Proportional to the applied force" },
              { id: "d", text: "Proportional to the square of the force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hooke's law",
                statement: "$F = kx$ within the elastic limit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Extension is directly proportional to force until the elastic limit is reached.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Extension is proportional to force",
          },
        },
        {
          id: "cial-p-u2-sp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A spring of force constant $125\\ N\\ m^{-1}$ is stretched by a force of $25\\ N$. Calculate the extension.",
          figure: motionGraph({
            x: [0, 0.25],
            y: [0, 30],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.2, 25],
            ],
            caption: "$x = F/k = 25/125 = 0.2\\ m$ on the $F = kx$ line.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "extension", answer: 0.2, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Hooke's law", statement: "$x = F/k$." },
            ],
            steps: [
              { reasoning: "$x = 25/125 = 0.2\\ m$.", marks: 1, markCode: "M" },
              { reasoning: "Extension = $0.20\\ m$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x = 0.20\\ m$",
          },
        },
        {
          id: "cial-p-u2-sp-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "A spring with force constant $40\\ N\\ m^{-1}$ is extended by $0.15\\ m$. Calculate the elastic potential energy stored.",
          figure: motionGraph({
            x: [0, 0.2],
            y: [0, 10],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.15, 6],
              [0.15, 0],
            ],
            caption:
              "$E = \\frac12 \\times 40 \\times 0.15^2$ — area under $F$–$x$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elastic potential energy",
                statement: "$E = \\frac12 kx^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$E = \\frac12 \\times 40 \\times 0.15^2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E = 20 \\times 0.0225 = 0.45\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Elastic potential energy = $0.45\\ J$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E = 0.45\\ J$",
          },
        },
        {
          id: "cial-p-u2-sp-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pair correctly defines stress and strain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stress $= kx$; strain $= \\Delta L/L$" },
              { id: "b", text: "Stress $= F/A$; strain $= \\Delta L/L$" },
              { id: "c", text: "Stress $= Fx$; strain $= F/A$" },
              { id: "d", text: "Stress $= \\Delta L/L$; strain $= F/A$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stress and strain",
                statement:
                  "Stress is force per unit area; strain is fractional extension.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sigma = F/A$ and $\\epsilon = \\Delta L/L$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\sigma=F/A$; $\\epsilon=\\Delta L/L$",
          },
        },
        {
          id: "cial-p-u2-sp-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How is Young's modulus calculated?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$E = F\\Delta L$" },
              { id: "b", text: "$E = \\sigma\\epsilon$" },
              { id: "c", text: "$E = \\epsilon/\\sigma$" },
              { id: "d", text: "$E = \\sigma/\\epsilon$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Young's modulus",
                statement: "$E = \\sigma/\\epsilon$, a measure of stiffness.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Young's modulus is the ratio of stress to strain within the elastic region.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E = \\sigma/\\epsilon$",
          },
        },
        {
          id: "cial-p-u2-sp-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain what happens to a metal wire when it is stretched beyond its elastic limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Elastic limit",
                statement:
                  "Beyond the elastic limit, deformation becomes permanent.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Within the elastic limit, the wire returns to its original length when the force is removed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Beyond the elastic limit the atoms or crystal structure are permanently rearranged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The wire does not return to its original length after the force is removed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Further stretching may lead to plastic deformation and eventually fracture.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Permanent deformation occurs beyond the elastic limit",
          },
        },
        {
          id: "cial-p-u2-sp-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the area under a force–extension graph for a spring represent?",
          figure: motionGraph({
            x: [0, 0.1],
            y: [0, 10],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.1, 10],
              [0.1, 0],
            ],
            marks: [{ at: [0.05, 3], label: "area = $\\frac12 kx^2$" }],
            caption:
              "Shaded area under $F$–$x$ = elastic potential energy stored.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Spring constant" },
              { id: "b", text: "Power output" },
              { id: "c", text: "Elastic potential energy stored" },
              { id: "d", text: "Kinetic energy of the spring" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elastic PE",
                statement:
                  "Work done stretching the spring equals the area under the $F$–$x$ graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "For a triangular force–extension graph, area $= \\frac12 kx^2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Elastic potential energy",
          },
        },
        {
          id: "cial-p-u2-sp-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $0.5\\ kg$ mass oscillates on a spring of force constant $200\\ N\\ m^{-1}$. Calculate the period of oscillation.",
          figure: horizontalOscillatorFigure({
            caption:
              "$T = 2\\pi\\sqrt{m/k} = 2\\pi\\sqrt{0.5/200} \\approx 0.314\\ s$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "period", answer: 0.314, unit: "s", tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Mass–spring SHM",
                statement: "$T = 2\\pi\\sqrt{m/k}$.",
              },
            ],
            steps: [
              {
                reasoning: "$T = 2\\pi\\sqrt{0.5/200} = 2\\pi\\sqrt{0.0025}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T = 2\\pi \\times 0.05 = 0.314\\ s$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Period = $0.314\\ s$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T = 0.314\\ s$",
          },
        },
        {
          id: "cial-p-u2-sp-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the SI units of the spring constant $k$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$N\\ m^{-1}$" },
              { id: "b", text: "$kg\\ m\\ s^{-2}$" },
              { id: "c", text: "$J\\ m^{-1}$" },
              { id: "d", text: "$N\\ m$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spring constant",
                statement: "$k = F/x$, measured in $N\\ m^{-1}$.",
              },
            ],
            steps: [
              {
                reasoning: "From $F=kx$, the unit is newtons per metre.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$N\\ m^{-1}$",
          },
        },
        {
          id: "cial-p-u2-sp-q14",
          difficulty: "core",
          totalMarks: 4,
          stem: "A spring has force constant $300\\ N\\ m^{-1}$ and is extended by $0.05\\ m$. Calculate the applied force and the elastic potential energy stored.",
          figure: motionGraph({
            x: [0, 0.08],
            y: [0, 20],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.05, 15],
              [0.05, 0],
            ],
            caption:
              "$F = 300 \\times 0.05 = 15\\ N$; $E = \\frac12 \\times 300 \\times 0.05^2 = 0.375\\ J$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "force", answer: 15, unit: "N" },
              {
                label: "elastic potential energy",
                answer: 0.375,
                unit: "J",
                tolerance: 0.001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elasticity",
                statement: "$F=kx$ and $E=\\frac12kx^2$.",
              },
            ],
            steps: [
              {
                reasoning: "$F = 300 \\times 0.05 = 15\\ N$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Force = $15\\ N$.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "$E = \\frac12 \\times 300 \\times 0.05^2 = 150 \\times 0.0025$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$E = 0.375\\ J$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$F=15\\ N$; $E=0.375\\ J$",
          },
        },
        {
          id: "cial-p-u2-sp-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Hooke's law and elasticity.",
          parts: [
            {
              label: "a",
              prompt:
                "State Hooke's law and the condition under which it applies.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "A spring has $k=80\\ N\\ m^{-1}$ and extension $0.1\\ m$. Calculate the force and elastic potential energy.",
              marks: 3,
            },
            { label: "c", prompt: "Define stress and strain.", marks: 2 },
            {
              label: "d",
              prompt: "What does Young's modulus measure?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elasticity",
                statement:
                  "$F=kx$; $E=\\frac12kx^2$; $\\sigma=F/A$; $\\epsilon=\\Delta L/L$; $E=\\sigma/\\epsilon$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$F = kx$ within the elastic limit.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning:
                  "The limit is the maximum stress before permanent deformation.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning: "$F = 80 \\times 0.1 = 8\\ N$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "$E = \\frac12 \\times 80 \\times 0.01 = 0.4\\ J$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Force = $8\\ N$ and elastic PE = $0.4\\ J$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Stress $= F/A$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Strain $= \\Delta L/L$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Young's modulus measures stiffness as stress divided by strain.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Higher Young's modulus means a material is harder to deform.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) F=kx (b) 8 N, 0.4 J (c) σ=F/A, ε=ΔL/L (d) stiffness",
          },
        },
        {
          id: "cial-p-u2-sp-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A wire of original length $2.0\\ m$ and cross-sectional area $2.0 \\times 10^{-4}\\ m^2$ supports a force of $400\\ N$ within its elastic limit, extending by $4.0\\ mm$. Calculate the strain and Young's modulus.",
          figure: motionGraph({
            x: [0, 0.004],
            y: [0, 3],
            xLabel: "$\\epsilon$",
            yLabel: "$\\sigma / 10^6\\ Pa$",
            points: [
              [0, 0],
              [0.002, 2],
            ],
            marks: [{ at: [0.003, 1.4], label: "gradient = $E$" }],
            caption:
              "$\\epsilon = 0.004/2.0 = 0.002$; $\\sigma = F/A = 2.0 \\times 10^6\\ Pa$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "strain", answer: 0.002 },
              { label: "Young's modulus", answer: 1000000000, unit: "Pa" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Elasticity",
                statement:
                  "$\\epsilon=\\Delta L/L$; $\\sigma=F/A$; $E=\\sigma/\\epsilon$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\epsilon = 0.004/2.0 = 0.002$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Strain = $0.002$ (dimensionless).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$\\sigma = 400/(2.0\\times10^{-4}) = 2.0\\times10^6\\ Pa$; $E = 2.0\\times10^6/0.002$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E = 1.0\\times10^9\\ Pa$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\epsilon=0.002$; $E=1.0\\times10^9\\ Pa$",
          },
        },
        {
          id: "ciealp-u2-elasticity-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows the force $F$ required to extend a spring by $x$. Use the graph to determine (a) the spring constant $k$ and (b) the elastic potential energy stored when the spring is extended by $0.08\\ m$.",
          figure: motionGraph({
            x: [0, 0.1],
            y: [0, 30],
            xLabel: "$x / m$",
            yLabel: "$F / N$",
            points: [
              [0, 0],
              [0.08, 24],
              [0.08, 0],
            ],
            marks: [
              { at: [0.04, 14], label: "slope = $k$" },
              { at: [0.04, 6], label: "area = elastic PE" },
            ],
            caption:
              "Linear $F$–$x$ graph: gradient gives $k$; area under the line to $x = 0.08\\ m$ gives $E$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "spring constant", answer: 300, unit: "N m^-1" },
              {
                label: "elastic potential energy",
                answer: 0.96,
                unit: "J",
                tolerance: 0.01,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Hooke's law",
                statement:
                  "$F = kx$; elastic PE $= \\frac12 kx^2$ = area under $F$–$x$ graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$k = F/x = 24/0.08 = 300\\ N\\ m^{-1}$ (gradient of the line).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Spring constant $k = 300\\ N\\ m^{-1}$.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "$E = \\frac12 kx^2 = \\frac12 \\times 300 \\times 0.08^2$ (or area $= \\frac12 \\times 0.08 \\times 24$).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$E = 0.96\\ J$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$k = 300\\ N\\ m^{-1}$; $E = 0.96\\ J$",
            commonErrors: [
              "Using $kx^2$ without the factor of $\\tfrac12$ — the area under the line is triangular.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cial-p-u2-shm-spring-notes",
      title: "SHM and elasticity — revision notes",
      summary:
        "Simple harmonic motion, Hooke's law, stress/strain and Young's modulus.",
      sections: [
        {
          heading: "SHM",
          body: "$a = -\\omega^2 x$; $x = A\\sin(\\omega t)$; $\\omega = 2\\pi f$. KE max at equilibrium, PE max at extremes. SHM = projection of circular motion.",
        },
        {
          heading: "Elasticity",
          body: "$F = kx$; $E_p = \\frac12 kx^2$; $\\sigma = F/A$; $\\epsilon = \\Delta L/L$; $E = \\sigma/\\epsilon$. Mass-spring: $T = 2\\pi\\sqrt{m/k}$.",
        },
        {
          heading: "Exam checklist",
          body: "For SHM identify amplitude, period, angular frequency. For springs check if within elastic limit.",
        },
      ],
    },
  ],
};

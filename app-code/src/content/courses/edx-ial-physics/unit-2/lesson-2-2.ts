import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  doubleSlitFigure,
  singleSlitFigure,
  standingWaveFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "edialphys-u2-lesson-2-2",
  code: "2-2",
  title: "Interference and Superposition",
  goal: "I CAN explain superposition, interference patterns and standing waves.",
  standards: ["P2 Waves and optics", "Interference"],
  vocabulary: [
    {
      term: "Superposition",
      definition: "When two waves meet, displacements add.",
    },
    {
      term: "Constructive / destructive interference",
      definition: "Waves in phase reinforce / out of phase cancel.",
    },
    {
      term: "Coherence",
      definition:
        "Constant phase relationship between waves — needed for stable interference.",
    },
    {
      term: "Standing wave",
      definition:
        "Wave pattern with fixed nodes and antinodes; formed by superposition of identical waves.",
    },
  ],
  concepts: [
    {
      id: "edialphys-u2-interference",
      title: "Interference and diffraction patterns",
      skill:
        "Explain interference conditions and interpret Young's double-slit pattern.",
      lesson: {
        sections: [
          {
            heading: "Interference conditions",
            figure: acctTable(
              ["Condition", "Path difference", "Result"],
              [
                ["Constructive", "$\\Delta = n\\lambda$ $(n = 0, 1, 2, \\ldots)$", "Bright fringe — waves reinforce"],
                ["Destructive", "$\\Delta = (n + \\tfrac{1}{2})\\lambda$", "Dark fringe — waves cancel"],
              ],
              {
                caption:
                  "Stable fringes need **coherent** sources — constant phase difference, made by splitting one wavefront (double slit, thin film).",
              },
            ),
            body: "Constructive: path difference = nλ (n=0,1,2…) → bright fringes. Destructive: path difference = (n+½)λ → dark fringes. Requires coherent sources (constant phase difference) — achieved by splitting one wavefront (double slit, thin film).",
          },
          {
            heading: "Double-slit experiment",
            figure: doubleSlitFigure({
              slitSep: "$d$",
              screenDist: "$D$",
              caption:
                "Fringe spacing $y = \\frac{\\lambda D}{d}$ — larger $\\lambda$ or smaller $d$ gives wider spacing.",
            }),
            body: "Two slits act as coherent sources. Fringe spacing y = λD/d where D = slit-to-screen distance, d = slit separation. Wider spacing for larger λ or smaller d. Demonstrates wave nature of light.",
          },
          {
            heading: "Single-slit diffraction",
            figure: singleSlitFigure({
              slitWidth: "$a$",
              caption:
                "Central maximum width $\\propto \\frac{\\lambda}{a}$ — narrower slit → wider pattern.",
            }),
            body: "Single slit diffracts light into central maximum + minima. Central maximum width ∝ λ/a where a = slit width. Narrower slit → wider pattern. Explains why radio diffracts around buildings.",
          },
        ],
        keyFormulas: [
          { name: "Constructive", statement: "Δ = nλ" },
          { name: "Destructive", statement: "Δ = (n+½)λ" },
          { name: "Key formula", statement: "y = λD/d" },
        ],
        workedExample: {
          problem:
            "In a double-slit experiment D = 1 m, d = 0.5 mm, λ = 600 nm. Find fringe spacing.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$D$", "$1\\ \\text{m}$"],
              ["$d$", "$0.5\\ \\text{mm} = 0.5 \\times 10^{-3}\\ \\text{m}$"],
              ["$\\lambda$", "$600\\ \\text{nm} = 600 \\times 10^{-9}\\ \\text{m}$"],
            ],
            {
              caption: "$y = \\frac{\\lambda D}{d}$",
            },
          ),
          solution:
            "y = λD/d = (600×10⁻⁹ × 1)/(0.5×10⁻³) = 1.2×10⁻³ m = 1.2 mm.",
        },
      },
      questions: [
        {
          id: "edialphys-interf-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For constructive interference, path difference must be:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "λ/2" },
              { id: "b", text: "(n+½)λ" },
              { id: "c", text: "nλ" },
              { id: "d", text: "Zero only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Interference",
                statement: "Constructive: nλ; destructive: (n+½)λ.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** nλ",
          },
        },
        {
          id: "edialphys-interf-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "What is needed for stable interference fringes?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Coherence",
                statement: "Constant phase relationship required.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sources must be coherent — constant phase difference.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same frequency and wavelength.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Achieved by splitting one wavefront (double slit/thin film).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Coherent sources (same f, constant phase diff)",
            commonErrors: ["Two independent light bulbs won't work."],
          },
        },
        {
          id: "edialphys-interf-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why fringe spacing in double-slit experiment increases with wavelength.",
          figure: doubleSlitFigure({
            caption:
              "$y = \\frac{\\lambda D}{d}$ — fringe spacing is directly proportional to $\\lambda$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fringe spacing",
                statement: "y = λD/d.",
              },
            ],
            steps: [
              {
                reasoning: "y = λD/d — spacing directly proportional to λ.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Longer λ → larger path differences → fringes further apart.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Red light (long λ) gives wider fringes than blue.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "y ∝ λ",
            commonErrors: ["Saying d changes."],
          },
        },
        {
          id: "edialphys-interf-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the double-slit experiment and explain what it demonstrates.",
          figure: doubleSlitFigure({
            slitSep: "$d$ (slit separation)",
            screenDist: "$D$ (slit–screen distance)",
            caption:
              "Alternating bright and dark fringes appear on the screen.",
          }),
          parts: [
            { label: "a", prompt: "Apparatus and setup.", marks: 3 },
            { label: "b", prompt: "Observed pattern.", marks: 3 },
            { label: "c", prompt: "What it proves about light.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Double slit",
                statement: "Coherent sources → interference.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Monochromatic light → single slit → double slit → screen.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Single slit ensures coherence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Screen far enough for fringes to separate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alternating bright/dark fringes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Central maximum brightest and widest.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Spacing uniform (approximately).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Proves light is a wave (interference requires wave superposition).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Particles cannot produce interference.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Supports Huygens wave model.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclusion.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "Bright/dark fringes → wave nature of light",
            commonErrors: ["Saying it proves particle nature."],
          },
        },
      ],
    },
    {
      id: "edialphys-u2-standing",
      title: "Standing waves",
      skill:
        "Describe standing waves, nodes/antinodes and harmonics on strings and in pipes.",
      lesson: {
        sections: [
          {
            heading: "Formation",
            figure: standingWaveFigure({
              type: "string",
              harmonic: 1,
              caption:
                "Two identical waves travelling in opposite directions superpose → fixed nodes and antinodes.",
            }),
            body: "Two identical waves travelling in opposite directions superpose. Nodes: points of zero amplitude (destructive). Antinodes: maximum amplitude (constructive). Wave appears stationary.",
          },
          {
            heading: "Strings",
            figure: standingWaveFigure({
              type: "string",
              harmonic: 3,
              caption:
                "Fixed ends → nodes at both ends. $f = \\frac{nv}{2L}$ — harmonics are integer multiples of the fundamental.",
            }),
            body: "Fixed ends → nodes at ends. Fundamental (1st harmonic): λ/2 = L. 2nd harmonic: λ = L. nth: nλ/2 = L. f = nv/2L. Higher harmonics are integer multiples of fundamental.",
          },
          {
            heading: "Pipes",
            figure: standingWaveFigure({
              type: "closed",
              harmonic: 1,
              caption:
                "Closed pipe: node at closed end, antinode at open end → $\\frac{\\lambda}{4} = L$, only **odd** harmonics.",
            }),
            body: "Open pipe: antinodes at both ends; fundamental λ/2 = L. Closed pipe: node at closed end, antinode at open; fundamental λ/4 = L → only odd harmonics. Explains musical instruments.",
          },
        ],
        keyFormulas: [
          { name: "String", statement: "f = nv/2L" },
          { name: "Closed pipe", statement: "f = nv/4L (odd n)" },
        ],
        workedExample: {
          problem:
            "A 0.5 m string has fundamental frequency 200 Hz. Find wave speed.",
          figure: standingWaveFigure({
            type: "string",
            harmonic: 1,
            caption:
              "Fundamental: $\\frac{\\lambda}{2} = L = 0.5\\ \\text{m}$, $f_1 = 200\\ \\text{Hz}$.",
          }),
          solution: "f = v/2L → v = 2Lf = 2×0.5×200 = 200 m/s.",
        },
      },
      questions: [
        {
          id: "edialphys-sw-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A node in a standing wave is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero amplitude" },
              { id: "b", text: "Maximum amplitude" },
              { id: "c", text: "Maximum frequency" },
              { id: "d", text: "Travelling wave" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Node",
                statement: "Zero amplitude point.",
              },
            ],
            steps: [
              {
                reasoning: "Node = destructive superposition.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Zero amplitude",
          },
        },
        {
          id: "edialphys-sw-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A string of length 1 m vibrates at fundamental frequency 100 Hz. Find the speed of waves on the string.",
          figure: standingWaveFigure({
            type: "string",
            harmonic: 1,
            caption:
              "Fundamental on a string: $\\frac{\\lambda}{2} = L = 1\\ \\text{m}$, $f_1 = 100\\ \\text{Hz}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 200, tolerance: 1, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Standing wave",
                statement: "f₁ = v/2L.",
              },
            ],
            steps: [
              { reasoning: "v = 2Lf₁ = 2×1×100.", marks: 1, markCode: "M" },
              { reasoning: "= 200 m/s.", marks: 1, markCode: "M" },
              { reasoning: "Answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "200 m/s",
            commonErrors: ["Using L not 2L."],
          },
        },
        {
          id: "edialphys-sw-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a closed pipe only supports odd harmonics.",
          figure: standingWaveFigure({
            type: "closed",
            harmonic: 1,
            caption:
              "Closed end = node, open end = antinode → $\\frac{\\lambda}{4} = L$; only odd harmonics fit.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Closed pipe",
                statement: "Node at closed end, antinode at open.",
              },
            ],
            steps: [
              {
                reasoning: "Closed end must be a node (air can't move).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Open end must be antinode.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only wavelengths λ/4, 3λ/4, 5λ/4… fit → odd harmonics only.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Even harmonics would require wrong boundary conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Boundary conditions → only odd harmonics",
            commonErrors: [
              "Saying closed pipe has no even harmonics by choice.",
            ],
          },
        },
        {
          id: "edialphys-sw-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the formation of standing waves and compare strings and pipes.",
          figure: standingWaveFigure({
            type: "string",
            harmonic: 2,
            caption:
              "Standing wave: counter-propagating waves superpose into fixed nodes (N) and antinodes (A).",
          }),
          parts: [
            { label: "a", prompt: "How standing waves form.", marks: 3 },
            { label: "b", prompt: "Nodes and antinodes.", marks: 3 },
            { label: "c", prompt: "Compare string and open pipe.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Standing waves",
                statement: "Superposition of counter-propagating waves.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Two identical waves travel in opposite directions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Superposition creates fixed pattern of nodes/antinodes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Wave doesn't appear to travel.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Nodes: zero amplitude (destructive).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Antinodes: maximum amplitude (constructive).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Separation = λ/2.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Both support harmonics; fundamental λ/2 = L.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "String: fixed ends = nodes; pipe open: antinodes at ends.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Similar harmonic series for open pipe and string.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "Counter-waves superpose → nodes/antinodes",
            commonErrors: [
              "Saying energy doesn't flow — it does but net zero.",
            ],
          },
        },
        {
          id: "edialphys-sw-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a standing wave on a string fixed at both ends. The string is $0.80\\ \\text{m}$ long and waves travel along it at $240\\ \\text{m/s}$. (a) Calculate the fundamental frequency. (b) Calculate the frequency of the second harmonic.",
          figure: standingWaveFigure({
            type: "string",
            harmonic: 2,
            caption:
              "String fixed at both ends: $L = 0.80\\ \\text{m}$, wave speed $v = 240\\ \\text{m/s}$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Fundamental frequency", answer: 150, tolerance: 1, unit: "Hz" },
              { label: "(b) Second harmonic", answer: 300, tolerance: 1, unit: "Hz" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "String harmonics",
                statement: "$f_n = \\frac{nv}{2L}$; fundamental $f_1 = \\frac{v}{2L}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Fundamental: $\\frac{\\lambda}{2} = L$, so $f_1 = \\frac{v}{2L}$.",
                working: "f_1 = \\frac{240}{2 \\times 0.80}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Fundamental frequency.",
                working: "f_1 = 150\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Second harmonic is twice the fundamental: $f_2 = 2f_1$.",
                working: "f_2 = 2 \\times 150 = 300\\ \\text{Hz}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Second harmonic frequency.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 150 Hz (b) 300 Hz",
            commonErrors: [
              "Using $L$ instead of $2L$ in the fundamental formula.",
            ],
          },
        },
      ],
    },
  ],
};

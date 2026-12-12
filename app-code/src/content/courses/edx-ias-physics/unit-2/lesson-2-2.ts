import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  diffractionFigure,
  labeledFigure,
} from "../figures.ts";

export const lesson22: Lesson = {
  id: "ediasphys-u2-lesson-2-2",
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
      id: "ediasphys-u2-interference",
      title: "Interference and diffraction patterns",
      skill:
        "Explain interference conditions and interpret Young's double-slit pattern.",
      lesson: {
        sections: [
          {
            heading: "Interference conditions",
            body: "Constructive: path difference = nλ (n=0,1,2…) → bright fringes. Destructive: path difference = (n+½)λ → dark fringes. Requires coherent sources (constant phase difference) — achieved by splitting one wavefront (double slit, thin film).",
            figure: acctTable(
              ["Path difference", "Result", "Fringe"],
              [
                ["$n\\lambda$  ($n = 0, 1, 2, \\ldots$)", "Waves in phase — reinforce", "Bright"],
                ["$(n + \\tfrac{1}{2})\\lambda$", "Waves out of phase — cancel", "Dark"],
              ],
              {
                caption:
                  "Interference conditions: constructive at $n\\lambda$, destructive at $(n+\\tfrac{1}{2})\\lambda$.",
              },
            ),
          },
          {
            heading: "Double-slit experiment",
            body: "Two slits act as coherent sources. Fringe spacing y = λD/d where D = slit-to-screen distance, d = slit separation. Wider spacing for larger λ or smaller d. Demonstrates wave nature of light.",
            figure: labeledFigure({
              width: 380,
              height: 240,
              shapes: [
                // light source
                {
                  t: "rect",
                  x: 20,
                  y: 90,
                  w: 26,
                  h: 60,
                  fill: "url(#g-amber)",
                  opacity: 0.6,
                },
                // barrier segments (two slits = two gaps)
                {
                  t: "rect",
                  x: 170,
                  y: 20,
                  w: 12,
                  h: 70,
                  fill: "#475569",
                },
                {
                  t: "rect",
                  x: 170,
                  y: 104,
                  w: 12,
                  h: 32,
                  fill: "#475569",
                },
                {
                  t: "rect",
                  x: 170,
                  y: 160,
                  w: 12,
                  h: 60,
                  fill: "#475569",
                },
                // screen
                {
                  t: "rect",
                  x: 330,
                  y: 20,
                  w: 10,
                  h: 200,
                  fill: "#334155",
                },
                // wavefronts from upper slit
                {
                  t: "path",
                  d: "M 182 95 Q 250 60 320 80",
                  stroke: "#2563eb",
                  strokeWidth: 1.5,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 182 95 Q 250 130 320 110",
                  stroke: "#2563eb",
                  strokeWidth: 1.5,
                  fill: "none",
                },
                // wavefronts from lower slit
                {
                  t: "path",
                  d: "M 182 140 Q 250 110 320 130",
                  stroke: "#dc2626",
                  strokeWidth: 1.5,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 182 140 Q 250 170 320 150",
                  stroke: "#dc2626",
                  strokeWidth: 1.5,
                  fill: "none",
                },
              ],
              labels: [
                { text: "source", at: [33, 200], target: [33, 155] },
                { text: "double slit", at: [176, 60], target: [176, 55] },
                { text: "slit separation $d$", at: [120, 122], target: [176, 120] },
                { text: "screen", at: [352, 200], target: [335, 120] },
                { text: "$D$", at: [250, 215], target: [250, 120] },
                {
                  text: "bright / dark fringes",
                  at: [280, 30],
                  target: [325, 60],
                },
              ],
              caption:
                "Young's double-slit experiment: two coherent sources produce interference fringes; spacing $y = \\lambda D/d$.",
            }),
          },
          {
            heading: "Single-slit diffraction",
            body: "Single slit diffracts light into central maximum + minima. Central maximum width ∝ λ/a where a = slit width. Narrower slit → wider pattern. Explains why radio diffracts around buildings.",
            figure: diffractionFigure({
              caption:
                "Single-slit diffraction: the central maximum is twice as wide as the secondary maxima; narrower slit → wider spread.",
            }),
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
          solution:
            "y = λD/d = (600×10⁻⁹ × 1)/(0.5×10⁻³) = 1.2×10⁻³ m = 1.2 mm.",
          figure: labeledFigure({
            width: 360,
            height: 200,
            shapes: [
              { t: "rect", x: 30, y: 80, w: 20, h: 40, fill: "url(#g-amber)", opacity: 0.6 },
              { t: "rect", x: 140, y: 20, w: 10, h: 55, fill: "#475569" },
              { t: "rect", x: 140, y: 105, w: 10, h: 55, fill: "#475569" },
              { t: "rect", x: 140, y: 170, w: 10, h: 10, fill: "#475569" },
              { t: "rect", x: 300, y: 20, w: 8, h: 160, fill: "#334155" },
              { t: "path", d: "M 150 75 Q 220 50 296 70", stroke: "#2563eb", strokeWidth: 1.5, fill: "none" },
              { t: "path", d: "M 150 125 Q 220 150 296 130", stroke: "#2563eb", strokeWidth: 1.5, fill: "none" },
            ],
            labels: [
              { text: "slits", at: [145, 90], target: [145, 80] },
              { text: "$d = 0.5\\ \\text{mm}$", at: [100, 105], target: [145, 102] },
              { text: "screen", at: [316, 190], target: [304, 120] },
              { text: "$D = 1\\ \\text{m}$", at: [225, 185], target: [225, 120] },
            ],
            caption:
              "$y = \\dfrac{\\lambda D}{d} = \\dfrac{(600\\times10^{-9})(1)}{0.5\\times10^{-3}} = 1.2\\times10^{-3}\\ \\text{m} = 1.2\\ \\text{mm}$",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-interf-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For constructive interference, path difference must be:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero only" },
              { id: "b", text: "(n+½)λ" },
              { id: "c", text: "λ/2" },
              { id: "d", text: "nλ" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** nλ",
          },
        },
        {
          id: "ediasphys-interf-q2",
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
          id: "ediasphys-interf-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why fringe spacing in double-slit experiment increases with wavelength.",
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
          id: "ediasphys-interf-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the double-slit experiment and explain what it demonstrates.",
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
      id: "ediasphys-u2-standing",
      title: "Standing waves",
      skill:
        "Describe standing waves, nodes/antinodes and harmonics on strings and in pipes.",
      lesson: {
        sections: [
          {
            heading: "Formation",
            body: "Two identical waves travelling in opposite directions superpose. Nodes: points of zero amplitude (destructive). Antinodes: maximum amplitude (constructive). Wave appears stationary.",
            figure: labeledFigure({
              width: 380,
              height: 220,
              shapes: [
                // string baseline
                {
                  t: "line",
                  x1: 30,
                  y1: 120,
                  x2: 350,
                  y2: 120,
                  stroke: "#475569",
                  strokeWidth: 2,
                },
                // fundamental envelope (upper + lower)
                {
                  t: "path",
                  d: "M 30 120 Q 190 30 350 120",
                  stroke: "#2563eb",
                  strokeWidth: 2,
                  fill: "none",
                },
                {
                  t: "path",
                  d: "M 30 120 Q 190 210 350 120",
                  stroke: "#2563eb",
                  strokeWidth: 2,
                  fill: "none",
                },
                // node markers
                { t: "circle", cx: 30, cy: 120, r: 6, fill: "#dc2626" },
                { t: "circle", cx: 350, cy: 120, r: 6, fill: "#dc2626" },
                // antinode marker
                { t: "circle", cx: 190, cy: 120, r: 4, fill: "none", stroke: "#16a34a", strokeWidth: 2 },
              ],
              labels: [
                { text: "node", at: [30, 150], target: [30, 126] },
                { text: "node", at: [350, 150], target: [350, 126] },
                { text: "antinode", at: [190, 60], target: [190, 95] },
                { text: "$\\lambda/2 = L$", at: [190, 190], target: [190, 122] },
              ],
              caption:
                "Fundamental standing wave on a string fixed at both ends: nodes at the ends, one antinode in the middle.",
            }),
          },
          {
            heading: "Strings",
            body: "Fixed ends → nodes at ends. Fundamental (1st harmonic): λ/2 = L. 2nd harmonic: λ = L. nth: nλ/2 = L. f = nv/2L. Higher harmonics are integer multiples of fundamental.",
            figure: acctTable(
              ["Harmonic $n$", "Wavelength $\\lambda$", "Frequency $f$"],
              [
                ["1 (fundamental)", "$\\dfrac{2L}{1} = 2L$", "$\\dfrac{v}{2L}$"],
                ["2", "$\\dfrac{2L}{2} = L$", "$\\dfrac{v}{L}$"],
                ["3", "$\\dfrac{2L}{3}$", "$\\dfrac{3v}{2L}$"],
                ["$n$", "$\\dfrac{2L}{n}$", "$\\dfrac{nv}{2L}$"],
              ],
              {
                caption:
                  "Harmonics on a string fixed at both ends: $n\\lambda/2 = L$ gives $f_n = nv/2L$.",
              },
            ),
          },
          {
            heading: "Pipes",
            body: "Open pipe: antinodes at both ends; fundamental λ/2 = L. Closed pipe: node at closed end, antinode at open; fundamental λ/4 = L → only odd harmonics. Explains musical instruments.",
            figure: compareTables(
              {
                title: "Open pipe",
                columns: ["Feature", "Boundary"],
                rows: [
                  ["Left end", "Antinode"],
                  ["Right end", "Antinode"],
                  ["Fundamental", "$\\lambda/2 = L$"],
                  ["Harmonics", "All integers: $f = nv/2L$"],
                ],
              },
              {
                title: "Closed pipe",
                columns: ["Feature", "Boundary"],
                rows: [
                  ["Closed end", "Node"],
                  ["Open end", "Antinode"],
                  ["Fundamental", "$\\lambda/4 = L$"],
                  ["Harmonics", "Odd only: $f = nv/4L$ ($n$ odd)"],
                ],
              },
              {
                caption:
                  "Open vs closed pipes: different end conditions give different harmonic series.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "String", statement: "f = nv/2L" },
          { name: "Closed pipe", statement: "f = nv/4L (odd n)" },
        ],
        workedExample: {
          problem:
            "A 0.5 m string has fundamental frequency 200 Hz. Find wave speed.",
          solution: "f = v/2L → v = 2Lf = 2×0.5×200 = 200 m/s.",
          figure: labeledFigure({
            width: 380,
            height: 200,
            shapes: [
              { t: "line", x1: 40, y1: 110, x2: 340, y2: 110, stroke: "#475569", strokeWidth: 2 },
              { t: "path", d: "M 40 110 Q 190 30 340 110", stroke: "#2563eb", strokeWidth: 2, fill: "none" },
              { t: "path", d: "M 40 110 Q 190 190 340 110", stroke: "#2563eb", strokeWidth: 2, fill: "none" },
              { t: "circle", cx: 40, cy: 110, r: 6, fill: "#dc2626" },
              { t: "circle", cx: 340, cy: 110, r: 6, fill: "#dc2626" },
              { t: "circle", cx: 190, cy: 110, r: 4, fill: "none", stroke: "#16a34a", strokeWidth: 2 },
            ],
            labels: [
              { text: "$L = 0.5\\ \\text{m}$", at: [190, 175], target: [190, 112] },
              { text: "$f_1 = 200\\ \\text{Hz}$", at: [60, 60], target: [120, 80] },
              { text: "node", at: [40, 135], target: [40, 117] },
            ],
            caption:
              "Fundamental on $L = 0.5\\ \\text{m}$: $v = 2Lf_1 = 2 \\times 0.5 \\times 200 = 200\\ \\text{m/s}$.",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-sw-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A node in a standing wave is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Maximum frequency" },
              { id: "b", text: "Zero amplitude" },
              { id: "c", text: "Travelling wave" },
              { id: "d", text: "Maximum amplitude" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Zero amplitude",
          },
        },
        {
          id: "ediasphys-sw-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A string of length 1 m vibrates at fundamental frequency 100 Hz. Find the speed of waves on the string.",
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
          id: "ediasphys-sw-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a closed pipe only supports odd harmonics.",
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
          id: "ediasphys-sw-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the formation of standing waves and compare strings and pipes.",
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
          id: "ediasphys-sw-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows the first three harmonics of a string of length $L = 0.80\\ \\text{m}$ fixed at both ends, with wave speed $v = 240\\ \\text{m/s}$. For the second harmonic shown, (a) state the number of nodes and antinodes, and (b) calculate its frequency.",
          figure: labeledFigure({
            width: 420,
            height: 240,
            shapes: [
              { t: "line", x1: 30, y1: 60, x2: 390, y2: 60, stroke: "#475569", strokeWidth: 1.5 },
              // fundamental
              { t: "path", d: "M 30 60 Q 105 20 180 60 Q 255 100 330 60 Q 360 80 390 60", stroke: "#94a3b8", strokeWidth: 1.5, fill: "none" },
              // second harmonic: node at centre
              { t: "path", d: "M 30 140 Q 75 100 120 140 Q 165 180 210 140 Q 255 100 300 140 Q 345 180 390 140", stroke: "#2563eb", strokeWidth: 2, fill: "none" },
              // third harmonic
              { t: "path", d: "M 30 220 Q 60 190 90 220 Q 120 250 150 220 Q 180 190 210 220 Q 240 250 270 220 Q 300 190 330 220 Q 360 250 390 220", stroke: "#94a3b8", strokeWidth: 1.5, fill: "none" },
              { t: "circle", cx: 30, cy: 140, r: 5, fill: "#dc2626" },
              { t: "circle", cx: 210, cy: 140, r: 5, fill: "#dc2626" },
              { t: "circle", cx: 390, cy: 140, r: 5, fill: "#dc2626" },
            ],
            labels: [
              { text: "1st", at: [60, 40], target: [60, 55] },
              { text: "2nd harmonic", at: [210, 110], target: [210, 138] },
              { text: "3rd", at: [60, 240], target: [60, 222] },
              { text: "$L = 0.80\\ \\text{m}$, $v = 240\\ \\text{m/s}$", at: [330, 235], target: [330, 225] },
            ],
            caption:
              "First three harmonics on a string fixed at both ends ($L = 0.80\\ \\text{m}$, $v = 240\\ \\text{m/s}$).",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "String harmonics",
                statement: "$n\\lambda/2 = L$; $f_n = nv/2L$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Second harmonic ($n = 2$): nodes at both ends AND the centre → 3 nodes, 2 antinodes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "For $n = 2$: $\\lambda = L = 0.80\\ \\text{m}$ (since $n\\lambda/2 = L$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$f = v/\\lambda = 240/0.80$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$f = 300\\ \\text{Hz}$ (or $f_2 = 2v/2L = v/L = 300\\ \\text{Hz}$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "3 nodes, 2 antinodes; $f = 300\\ \\text{Hz}$",
            commonErrors: [
              "Using $\\lambda/4$ (closed-pipe condition).",
              "Counting only end nodes.",
            ],
          },
        },
      ],
    },
  ],
};

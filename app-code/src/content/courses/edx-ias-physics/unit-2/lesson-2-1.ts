import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  diffractionFigure,
  emSpectrumFigure,
  graphFigure,
  refractionFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "ediasphys-u2-lesson-2-1",
  code: "2-1",
  title: "Wave Properties",
  goal: "I CAN describe reflection, refraction, diffraction and the wave equation v = fλ.",
  standards: ["P2 Waves and optics", "Wave behaviour"],
  vocabulary: [
    {
      term: "Wavelength (λ)",
      definition: "Distance between successive crests, in metres.",
    },
    {
      term: "Frequency (f)",
      definition: "Number of oscillations per second, in hertz.",
    },
    {
      term: "Amplitude (A)",
      definition: "Maximum displacement from equilibrium.",
    },
    {
      term: "Refraction",
      definition: "Change in direction/speed of wave crossing between media.",
    },
  ],
  concepts: [
    {
      id: "ediasphys-u2-wave-basics",
      title: "Wave equation and wave properties",
      skill: "Use v = fλ and describe reflection, refraction and diffraction.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            body: "v = fλ where v = speed (m/s), f = frequency (Hz), λ = wavelength (m). For EM waves in vacuum c = 3×10⁸ m/s. Frequency is set by source — unchanged across media; speed and wavelength change in refraction.",
            figure: transverseWaveFigure({
              wavelength: 4,
              amplitude: 1.2,
              caption:
                "A transverse wave: $\\lambda$ is crest-to-crest distance, $v = f\\lambda$.",
            }),
          },
          {
            heading: "Reflection and refraction",
            body: "Reflection: angle of incidence = angle of reflection; specular (smooth) vs diffuse (rough). Refraction: wave bends toward normal entering denser medium (slower), away leaving; Snell's law n₁sinθ₁ = n₂sinθ₂. Refractive index n = c/v.",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 30,
              caption:
                "Refraction at an air–glass boundary: the wave slows in glass ($n = 1.5$) and bends toward the normal.",
            }),
          },
          {
            heading: "Diffraction",
            body: "Waves spread when passing through gaps/apertures comparable to λ. Significant diffraction when gap ≈ λ. Longer wavelengths diffract more. Explains radio reception around obstacles; why sound bends around corners.",
            figure: diffractionFigure({
              caption:
                "Diffraction through a gap: the smaller the gap relative to $\\lambda$, the more the wave spreads.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "v = fλ" },
          { name: "Key formula", statement: "n = c/v" },
          { name: "Key formula", statement: "n₁sinθ₁ = n₂sinθ₂" },
        ],
        workedExample: {
          problem: "A wave has f = 5 Hz and λ = 2 m. Find v.",
          solution: "v = fλ = 5×2 = 10 m/s.",
          figure: transverseWaveFigure({
            wavelength: 2,
            amplitude: 0.9,
            caption:
              "$f = 5\\ \\text{Hz}$, $\\lambda = 2\\ \\text{m}$ → $v = f\\lambda = 10\\ \\text{m/s}$.",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-wave-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the wave equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = λ/f" },
              { id: "b", text: "v = fλ" },
              { id: "c", text: "v = f+λ" },
              { id: "d", text: "v = f/λ" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Wave equation",
                statement: "v = fλ.",
              },
            ],
            steps: [{ reasoning: "Direct.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** v = fλ",
          },
        },
        {
          id: "ediasphys-wave-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A wave travels at 340 m/s with wavelength 0.68 m. Calculate frequency.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 500, tolerance: 1, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "method", name: "Wave equation", statement: "f = v/λ." },
            ],
            steps: [
              { reasoning: "f = v/λ = 340/0.68.", marks: 1, markCode: "M" },
              { reasoning: "= 500 Hz.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "500 Hz",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ediasphys-wave-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a wave bends toward the normal when entering a denser medium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement: "Slower speed → shorter λ → bends toward normal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Denser medium → lower wave speed → shorter wavelength (f unchanged).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Wavefronts hit boundary at angle → one end slows first → direction changes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bends toward normal (lower n side has higher speed).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Snell's law describes quantitatively.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Speed decreases → λ decreases → bends toward normal",
            commonErrors: ["Saying frequency changes."],
          },
        },
        {
          id: "ediasphys-wave-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare reflection, refraction and diffraction of waves.",
          parts: [
            { label: "a", prompt: "Describe each phenomenon.", marks: 4 },
            { label: "b", prompt: "State what changes in each.", marks: 3 },
            { label: "c", prompt: "Give one example of each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Wave phenomena",
                statement: "Direction/speed/spreading.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Reflection: wave bounces off surface; angle i = angle r.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Refraction: bends at boundary between media.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Diffraction: spreads through gap/aperture.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "All wave behaviours.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Reflection: direction changes, speed/f/λ same.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Refraction: speed and λ change, f constant.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Diffraction: spreads; wavelength unchanged.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Reflection: mirror/echo.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Refraction: straw bent in water/prism.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Diffraction: radio around building/sound through door.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reflect: direction; refract: speed/λ; diffract: spread",
            commonErrors: ["Confusing refraction and diffraction."],
          },
        },
      ],
    },
    {
      id: "ediasphys-u2-em",
      title: "Electromagnetic spectrum",
      skill:
        "Describe the EM spectrum, wave-particle duality and uses of each region.",
      lesson: {
        sections: [
          {
            heading: "EM spectrum",
            body: "All EM waves travel at c = 3×10⁸ m/s in vacuum. Regions by wavelength: radio (>1 m) → microwave (mm–m) → infrared (nm–mm) → visible (400–700 nm) → UV (10–400 nm) → X-ray (0.01–10 nm) → gamma (<0.01 nm). All transverse waves; need no medium.",
            figure: emSpectrumFigure({
              caption:
                "The electromagnetic spectrum — wavelength increases from gamma (left) to radio (right); all regions travel at $c$ in vacuum.",
            }),
          },
          {
            heading: "Properties",
            body: "Wavelength increases left-to-right in diagram (radio longest, gamma shortest). Frequency inversely proportional: f = c/λ. Energy E = hf increases with frequency. Visible light only small band; most EM invisible.",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 10],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0.5, 9],
                    [1, 7.5],
                    [2, 6],
                    [4, 4.5],
                    [7, 3],
                    [9.5, 2],
                  ],
                  color: "#7c3aed",
                  label: "$f = c/\\lambda$ (inverse)",
                },
              ],
              caption:
                "Frequency vs wavelength for EM waves: $f = c/\\lambda$ — short $\\lambda$ (gamma, X-ray) means high $f$ and high photon energy $E = hf$.",
            }),
          },
          {
            heading: "Uses and dangers",
            body: "Radio: communication. Microwave: cooking, satellite. IR: remote controls, thermal imaging. Visible: vision. UV: sterilisation, causes sunburn/cancer. X-ray: imaging, ionising. Gamma: radiotherapy, sterilisation — most ionising/dangerous.",
            figure: acctTable(
              ["Region", "Main use", "Hazard level"],
              [
                ["Radio", "Broadcasting, mobile phones", "None"],
                ["Microwave", "Cooking, satellite links", "Heating only"],
                ["Infrared", "Remote controls, night vision", "Low"],
                ["Visible", "Vision, photography", "Low"],
                ["UV", "Sterilisation, vitamin D", "Sunburn, skin cancer"],
                ["X-ray", "Medical imaging", "Ionising"],
                ["Gamma", "Radiotherapy, sterilisation", "Most ionising"],
              ],
              {
                caption:
                  "Higher-frequency regions carry more energy per photon and are more ionising.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "c = fλ" },
          { name: "Key formula", statement: "E = hf" },
          { name: "Key formula", statement: "f = c/λ" },
        ],
        workedExample: {
          problem: "Calculate frequency of 600 nm light.",
          solution: "f = c/λ = 3×10⁸/(600×10⁻⁹) = 5×10¹⁴ Hz.",
          figure: graphFigure({
            x: [0, 800],
            y: [0, 6],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 5.5],
                  [200, 4.8],
                  [400, 4],
                  [600, 3],
                  [800, 2.2],
                ],
                color: "#2563eb",
                label: "$f = c/\\lambda$",
              },
            ],
            caption:
              "At $\\lambda = 600\\ \\text{nm}$ (orange light): $f = \\dfrac{3\\times10^8}{600\\times10^{-9}} = 5\\times10^{14}\\ \\text{Hz}$.",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-em-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which has the longest wavelength in the EM spectrum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "Radio" },
              { id: "c", text: "X-ray" },
              { id: "d", text: "Visible" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "EM spectrum",
                statement: "Radio longest, gamma shortest.",
              },
            ],
            steps: [
              {
                reasoning: "Radio waves metres to km.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Radio",
          },
        },
        {
          id: "ediasphys-em-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the frequency of a wave with λ = 0.1 m.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 3e9, tolerance: 1, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "method", name: "EM wave", statement: "f = c/λ." },
            ],
            steps: [
              { reasoning: "f = 3×10⁸/0.1.", marks: 1, markCode: "M" },
              { reasoning: "= 3×10⁹ Hz.", marks: 1, markCode: "M" },
              { reasoning: "Answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3×10⁹ Hz",
            commonErrors: ["Using wrong c."],
          },
        },
        {
          id: "ediasphys-em-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gamma rays are more dangerous than radio waves.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "EM energy",
                statement: "E = hf — higher f → higher energy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Gamma has very high frequency → very high photon energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Can ionise atoms/damage DNA → cancer, mutation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Radio photons have tiny energy → non-ionising, safe.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conclude danger ∝ photon energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "γ high f → ionising; radio low f → safe",
            commonErrors: ["Saying all EM is dangerous."],
          },
        },
        {
          id: "ediasphys-em-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe the electromagnetic spectrum and the relationship between wavelength, frequency and energy.",
          parts: [
            {
              label: "a",
              prompt: "Order the regions by wavelength.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State speed in vacuum and the wave equation.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain energy relationship and give one use each of two regions.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "EM spectrum",
                statement: "Radio→γ; c=fλ; E=hf.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Radio, microwave, infrared, visible, UV, X-ray, gamma.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Radio longest; gamma shortest.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "c = 3×10⁸ m/s in vacuum.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "v = fλ; for EM f=c/λ.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "All regions same speed in vacuum.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "E = hf → energy increases with frequency (decreases with λ).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Radio: communication; UV: sterilisation (any two).",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Second use.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "Radio→γ; c=fλ; E=hf",
            commonErrors: ["Reversing λ/f order."],
          },
        },
        {
          id: "ediasphys-em-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table shows three EM waves. Wave A has $\\lambda = 0.030\\ \\text{m}$, wave B has $\\lambda = 5.0\\ \\text{nm}$, wave C has $\\lambda = 700\\ \\text{nm}$. Using $c = 3.0 \\times 10^8\\ \\text{m/s}$ and $h = 6.6 \\times 10^{-34}\\ \\text{J s}$, (a) calculate the frequency and photon energy of wave B, and (b) state which region of the spectrum each wave belongs to.",
          figure: acctTable(
            ["Wave", "$\\lambda$ / m", "Region"],
            [
              ["A", "$0.030$", "microwave"],
              ["B", "$5.0 \\times 10^{-9}$", "UV"],
              ["C", "$700 \\times 10^{-9}$", "visible (red)"],
            ],
            {
              caption:
                "Three EM waves with different wavelengths — all travel at $c$ in vacuum.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "EM wave relations",
                statement: "$f = c/\\lambda$ and $E = hf$.",
              },
            ],
            steps: [
              {
                reasoning: "$f = c/\\lambda = 3.0\\times10^8 / 5.0\\times10^{-9}$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$f = 6.0\\times10^{16}\\ \\text{Hz}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$E = hf = 6.6\\times10^{-34} \\times 6.0\\times10^{16} = 4.0\\times10^{-17}\\ \\text{J}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "B = UV, C = visible red, A = microwave (from $\\lambda$ ranges).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$f_B = 6.0\\times10^{16}\\ \\text{Hz}$, $E_B = 4.0\\times10^{-17}\\ \\text{J}$; A microwave, B UV, C visible",
            commonErrors: [
              "Using $\\lambda$ in nm without converting to m.",
              "Confusing frequency and wavelength order.",
            ],
          },
        },
      ],
    },
  ],
};

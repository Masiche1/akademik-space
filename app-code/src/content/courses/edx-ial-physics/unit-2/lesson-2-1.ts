import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  diffractionFigure,
  emSpectrumFigure,
  refractionFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "edialphys-u2-lesson-2-1",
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
      id: "edialphys-u2-wave-basics",
      title: "Wave equation and wave properties",
      skill: "Use v = fλ and describe reflection, refraction and diffraction.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            figure: transverseWaveFigure({
              wavelength: 4,
              amplitude: 1.2,
              label: "$\\lambda$",
              caption: "$v = f\\lambda$ — speed = frequency × wavelength.",
            }),
            body: "v = fλ where v = speed (m/s), f = frequency (Hz), λ = wavelength (m). For EM waves in vacuum c = 3×10⁸ m/s. Frequency is set by source — unchanged across media; speed and wavelength change in refraction.",
          },
          {
            heading: "Reflection and refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 40,
              caption:
                "Refraction: $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$; wave bends **toward** the normal entering a denser medium ($n = c/v$).",
            }),
            body: "Reflection: angle of incidence = angle of reflection; specular (smooth) vs diffuse (rough). Refraction: wave bends toward normal entering denser medium (slower), away leaving; Snell's law n₁sinθ₁ = n₂sinθ₂. Refractive index n = c/v.",
          },
          {
            heading: "Diffraction",
            figure: diffractionFigure({
              caption:
                "Waves spread when the gap is comparable to $\\lambda$ — significant diffraction when gap $\\approx \\lambda$.",
            }),
            body: "Waves spread when passing through gaps/apertures comparable to λ. Significant diffraction when gap ≈ λ. Longer wavelengths diffract more. Explains radio reception around obstacles; why sound bends around corners.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "v = fλ" },
          { name: "Key formula", statement: "n = c/v" },
          { name: "Key formula", statement: "n₁sinθ₁ = n₂sinθ₂" },
        ],
        workedExample: {
          problem: "A wave has f = 5 Hz and λ = 2 m. Find v.",
          figure: transverseWaveFigure({
            wavelength: 2,
            amplitude: 1,
            label: "$\\lambda = 2\\ \\text{m}$",
            caption: "$v = f\\lambda = 5 \\times 2 = 10\\ \\text{m/s}$",
          }),
          solution: "v = fλ = 5×2 = 10 m/s.",
        },
      },
      questions: [
        {
          id: "edialphys-wave-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the wave equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = f/λ" },
              { id: "b", text: "v = f+λ" },
              { id: "c", text: "v = λ/f" },
              { id: "d", text: "v = fλ" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** v = fλ",
          },
        },
        {
          id: "edialphys-wave-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A wave travels at 340 m/s with wavelength 0.68 m. Calculate frequency.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$v$", "$340\\ \\text{m/s}$"],
              ["$\\lambda$", "$0.68\\ \\text{m}$"],
            ],
            {
              caption: "$f = \\frac{v}{\\lambda}$",
            },
          ),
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
          id: "edialphys-wave-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a wave bends toward the normal when entering a denser medium.",
          figure: refractionFigure({
            n1: 1,
            n2: 1.4,
            theta1Deg: 45,
            caption:
              "Entering a denser medium: speed and $\\lambda$ decrease, $f$ stays constant → bend **toward** the normal.",
          }),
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
          id: "edialphys-wave-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare reflection, refraction and diffraction of waves.",
          figure: acctTable(
            ["Phenomenon", "What happens", "What changes"],
            [
              ["Reflection", "Wave bounces off a surface", "Direction only — $v$, $f$, $\\lambda$ unchanged"],
              ["Refraction", "Bends at a boundary between media", "Speed and $\\lambda$ change; $f$ constant"],
              ["Diffraction", "Spreads through a gap $\\approx \\lambda$", "Direction spreads; $\\lambda$ unchanged"],
            ],
            {
              caption: "Use the table to structure your comparison.",
            },
          ),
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
      id: "edialphys-u2-em",
      title: "Electromagnetic spectrum",
      skill:
        "Describe the EM spectrum, wave-particle duality and uses of each region.",
      lesson: {
        sections: [
          {
            heading: "EM spectrum",
            figure: emSpectrumFigure({
              caption:
                "All EM waves travel at $c = 3 \\times 10^{8}\\ \\text{m/s}$ in vacuum — radio longest wavelength, gamma shortest.",
            }),
            body: "All EM waves travel at c = 3×10⁸ m/s in vacuum. Regions by wavelength: radio (>1 m) → microwave (mm–m) → infrared (nm–mm) → visible (400–700 nm) → UV (10–400 nm) → X-ray (0.01–10 nm) → gamma (<0.01 nm). All transverse waves; need no medium.",
          },
          {
            heading: "Properties",
            figure: acctTable(
              ["Relationship", "Formula", "Trend"],
              [
                ["Wavelength vs frequency", "$f = \\dfrac{c}{\\lambda}$", "Inverse — longer $\\lambda$ means lower $f$"],
                ["Photon energy", "$E = hf$", "Higher $f$ → higher energy"],
                ["Speed in vacuum", "$c = 3 \\times 10^{8}\\ \\text{m/s}$", "Same for all regions"],
              ],
              {
                caption:
                  "Wavelength increases radio → gamma; frequency and energy increase in the opposite direction.",
              },
            ),
            body: "Wavelength increases left-to-right in diagram (radio longest, gamma shortest). Frequency inversely proportional: f = c/λ. Energy E = hf increases with frequency. Visible light only small band; most EM invisible.",
          },
          {
            heading: "Uses and dangers",
            figure: acctTable(
              ["Region", "Use / hazard"],
              [
                ["Radio", "Communication — non-ionising"],
                ["Microwave", "Cooking, satellite links"],
                ["Infrared", "Remote controls, thermal imaging"],
                ["Visible", "Vision"],
                ["UV", "Sterilisation; sunburn / skin cancer risk"],
                ["X-ray", "Medical imaging — ionising"],
                ["Gamma", "Radiotherapy, sterilisation — most ionising, most dangerous"],
              ],
              {
                caption:
                  "Ionising power (and danger) rises with photon energy $E = hf$.",
              },
            ),
            body: "Radio: communication. Microwave: cooking, satellite. IR: remote controls, thermal imaging. Visible: vision. UV: sterilisation, causes sunburn/cancer. X-ray: imaging, ionising. Gamma: radiotherapy, sterilisation — most ionising/dangerous.",
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "c = fλ" },
          { name: "Key formula", statement: "E = hf" },
          { name: "Key formula", statement: "f = c/λ" },
        ],
        workedExample: {
          problem: "Calculate frequency of 600 nm light.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$\\lambda$", "$600\\ \\text{nm} = 600 \\times 10^{-9}\\ \\text{m}$"],
              ["$c$", "$3 \\times 10^{8}\\ \\text{m/s}$"],
            ],
            {
              caption: "$f = \\frac{c}{\\lambda}$",
            },
          ),
          solution: "f = c/λ = 3×10⁸/(600×10⁻⁹) = 5×10¹⁴ Hz.",
        },
      },
      questions: [
        {
          id: "edialphys-em-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which has the longest wavelength in the EM spectrum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "X-ray" },
              { id: "b", text: "Gamma" },
              { id: "c", text: "Radio" },
              { id: "d", text: "Visible" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Radio",
          },
        },
        {
          id: "edialphys-em-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the frequency of a wave with λ = 0.1 m.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$\\lambda$", "$0.1\\ \\text{m}$"],
              ["$c$", "$3 \\times 10^{8}\\ \\text{m/s}$"],
            ],
            {
              caption: "$f = \\frac{c}{\\lambda}$",
            },
          ),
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
          id: "edialphys-em-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why gamma rays are more dangerous than radio waves.",
          figure: emSpectrumFigure({
            caption:
              "Gamma: highest frequency → highest photon energy $E = hf$ → ionising. Radio: lowest frequency → non-ionising.",
          }),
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
          id: "edialphys-em-q4",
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
          id: "edialphys-em-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows an electromagnetic wave travelling in vacuum. (a) Calculate its frequency. (b) Calculate the energy of one photon.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["$\\lambda$", "$3.0\\ \\text{m}$"],
              ["$c$", "$3 \\times 10^{8}\\ \\text{m/s}$"],
              ["$h$", "$6.63 \\times 10^{-34}\\ \\text{J s}$"],
            ],
            {
              caption: "$f = \\frac{c}{\\lambda}$ and $E = hf$",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Frequency", answer: 1e8, tolerance: 1e6, unit: "Hz" },
              { label: "(b) Photon energy", answer: 6.63e-26, tolerance: 0.01e-26, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "EM wave",
                statement: "$c = f\\lambda$ and $E = hf$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Substitute $\\lambda = 3.0$ m into $f = c/\\lambda$.",
                working: "f = \\frac{3 \\times 10^{8}}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Frequency.",
                working: "f = 1 \\times 10^{8}\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $E = hf$ with the frequency from (a).",
                working: "E = 6.63 \\times 10^{-34} \\times 1 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Photon energy.",
                working: "E = 6.63 \\times 10^{-26}\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $1 \\times 10^{8}$ Hz (b) $6.63 \\times 10^{-26}$ J",
            commonErrors: [
              "Multiplying by $\\lambda$ instead of dividing by it.",
            ],
          },
        },
      ],
    },
  ],
};

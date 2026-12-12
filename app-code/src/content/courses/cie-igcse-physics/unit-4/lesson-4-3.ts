import type { Lesson } from "../../../types.ts";
import {
  emSpectrumFigure,
  processFigure,
  transverseWaveFigure,
  prismDispersionFigure,
  graphFigure,
} from "../figures.ts";

export const lessonp43: Lesson = {
  id: "ciep-u4-lesson-4-3",
  code: "4-3",
  title: "Light Waves and Electromagnetic Spectrum",
  goal: "I CAN describe the electromagnetic spectrum and explain light wave properties.",
  standards: ["0655 4.3"],
  vocabulary: [
    {
      term: "Electromagnetic wave",
      definition: "Transverse wave carrying energy — no medium needed.",
    },
    {
      term: "Spectrum",
      definition: "Range of EM waves ordered by frequency/wavelength.",
    },
    {
      term: "Radio waves",
      definition: "Lowest frequency, longest wavelength — communication.",
    },
    {
      term: "Microwaves",
      definition: "Used in cooking, satellite communication.",
    },
    {
      term: "Infrared",
      definition: "Heat radiation — remote controls, thermal imaging.",
    },
    {
      term: "Visible light",
      definition: "Only EM waves human eye detects (400-700 nm).",
    },
    {
      term: "Ultraviolet",
      definition: "High energy — causes sunburn, used in sterilisation.",
    },
    {
      term: "X-rays/gamma",
      definition: "Highest frequency — medical imaging, cancer treatment.",
    },
  ],
  concepts: [
    {
      id: "ciep-u4-em-spectrum",
      title: "Electromagnetic spectrum",
      skill: "Describe the EM spectrum and uses of each region.",
      lesson: {
        sections: [
          {
            heading: "EM waves",
            figure: emSpectrumFigure({
              caption:
                "All EM waves travel at $c = 3 \\times 10^8$ m/s in vacuum.",
            }),
            body: "Transverse waves that travel through **vacuum** at 3×10⁸ m/s.\n\nAll EM waves: same speed, different frequency/wavelength/energy.",
          },
          {
            heading: "Spectrum order",
            figure: emSpectrumFigure({
              caption:
                "Order by increasing frequency: radio → microwave → IR → visible → UV → X-ray → gamma.",
            }),
            body: "**Radio → Microwave → Infrared → Visible → UV → X-ray → Gamma**\n\n- Low freq/long λ → high freq/short λ\n- Low energy → high energy\n- Uses: communication → imaging → sterilisation",
          },
          {
            heading: "Key uses",
            figure: processFigure(
              [
                {
                  title: "Radio/microwave",
                  subtitle: "communication, cooking",
                  icon: "network",
                },
                {
                  title: "IR/visible",
                  subtitle: "heat sensing, vision",
                  icon: "atom",
                },
                {
                  title: "UV/X-ray/gamma",
                  subtitle: "sterilising, imaging, radiotherapy",
                  icon: "zap",
                },
              ],
              {
                caption:
                  "Higher frequency = more energy per photon; uses match penetrating power.",
              },
            ),
            body: "- Radio: TV/radio broadcast\n- Microwave: cooking, satellite\n- Infrared: heat, remote control\n- Visible: sight\n- UV: sterilisation, suntan\n- X-ray: medical imaging\n- Gamma: cancer radiotherapy",
          },
        ],
        keyFormulas: [
          { name: "EM speed", statement: "$c = 3 \\times 10^8\\ \\text{m/s}$" },
          { name: "Wave equation", statement: "$c = f\\lambda$" },
        ],
        workedExample: {
          problem: "An EM wave has wavelength 0.5 m. Find frequency.",
          figure: graphFigure({
            x: [0, 1.5],
            y: [0, 10],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1.5, 0],
                ],
                color: "#2563eb",
              },
            ],
            caption:
              "$f = c/\\lambda = 3\\times10^8 / 0.5 = 6\\times10^8$ Hz — microwave region.",
          }),
          solution: "f = c/λ = 3×10⁸/0.5 = 6×10⁸ Hz (radio wave region).",
        },
      },
      questions: [
        {
          id: "ciep-u4-em-spectrum-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which EM wave has the highest frequency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "Radio" },
              { id: "c", text: "Infrared" },
              { id: "d", text: "Visible" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement: "Gamma highest freq.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\gamma \\text{ highest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gamma",
            commonErrors: ["Confusing frequency with wavelength order."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of infrared radiation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Infrared",
                statement: "Heat, remote control, imaging.",
              },
            ],
            steps: [
              { reasoning: "Any two valid uses.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Heating/thermal imaging and remote controls (or night vision, cooking).",
            commonErrors: ["Giving visible light uses."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An EM wave has wavelength 300 nm. Find frequency. (c=3×10⁸ m/s)",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "f = c/λ." },
            ],
            steps: [
              { reasoning: "λ = 300 nm = 3×10⁻⁷ m.", marks: 1, markCode: "M" },
              { reasoning: "f = 3×10⁸/3×10⁻⁷.", marks: 1, markCode: "M" },
              { reasoning: "= 10¹⁵ Hz.", marks: 1, markCode: "A" },
              { reasoning: "Unit Hz.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "10¹⁵ Hz (UV region)",
            commonErrors: ["Not converting nm to m."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the electromagnetic spectrum and its uses.",
          parts: [
            { label: "a", prompt: "List spectrum order.", marks: 3 },
            { label: "b", prompt: "State speed of EM waves.", marks: 3 },
            {
              label: "c",
              prompt: "Give three uses of different regions.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "EM spectrum",
                statement: "Radio→gamma order; c=3×10⁸; various uses.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Low→high freq.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "3×10⁸ m/s.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Vacuum same for all.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any three valid uses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct regions.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) radio→gamma (b) 3×10⁸ m/s (c) uses",
            commonErrors: ["In (b) saying different speeds."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which region of the EM spectrum has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radio" },
              { id: "b", text: "Ultraviolet" },
              { id: "c", text: "Visible" },
              { id: "d", text: "Gamma" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement: "Radio: longest λ, lowest f.",
              },
            ],
            steps: [
              {
                reasoning: "Recall order.",
                working:
                  "\\text{radio} \\to \\text{gamma}: \\lambda \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Radio",
            commonErrors: ["Frequency and wavelength order are opposite."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An EM wave has wavelength 0.03 m. Calculate its frequency. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "Frequency", answer: 10000000000, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave equation", statement: "f = c/λ." },
            ],
            steps: [
              {
                reasoning: "f = 3×10⁸/0.03.",
                working: "f = \\frac{3 \\times 10^8}{0.03}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1×10¹⁰ Hz.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1×10¹⁰ Hz",
            commonErrors: [
              "Unit conversion not needed here but check powers of ten.",
            ],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Microwaves are used for…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "sterilising surgical instruments" },
              { id: "b", text: "cooking and satellite communication" },
              { id: "c", text: "seeing in the dark" },
              { id: "d", text: "medical X-ray imaging" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Microwaves",
                statement: "Cooking, satellite links.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{microwave uses}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** cooking and satellite communication",
            commonErrors: ["Confusing with infrared or X-rays."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the frequency of light with wavelength 600 nm (c = 3×10⁸ m/s). (b) Calculate the frequency of a wave with wavelength 1 m.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "(a) Frequency of light",
                answer: 500000000000000,
                unit: "Hz",
              },
              { label: "(b) Frequency", answer: 300000000, unit: "Hz" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "f = c/λ",
                statement: "f = c/λ; 1 nm = 10⁻⁹ m.",
              },
            ],
            steps: [
              {
                reasoning: "λ = 600 nm = 6×10⁻⁷ m; f = 3×10⁸/6×10⁻⁷.",
                working: "f = \\frac{3 \\times 10^8}{6 \\times 10^{-7}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5×10¹⁴ Hz.", marks: 1, markCode: "A" },
              {
                reasoning: "f = 3×10⁸/1.",
                working: "f = \\frac{3 \\times 10^8}{1}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3×10⁸ Hz.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5×10¹⁴ Hz (b) 3×10⁸ Hz",
            commonErrors: ["Forgetting nm → m conversion in (a)."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the speed of electromagnetic waves and the medium they need to travel through.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM waves",
                statement: "c = 3×10⁸ m/s; travel through vacuum.",
              },
            ],
            steps: [
              { reasoning: "Speed = 3×10⁸ m/s.", marks: 1, markCode: "M" },
              {
                reasoning: "No medium needed — vacuum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same speed for all EM waves.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "EM waves travel at 3×10⁸ m/s in a vacuum — unlike sound, they need no medium and all regions of the spectrum travel at this same speed.",
            commonErrors: ["Saying they need air like sound."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which EM wave carries the most energy per photon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gamma" },
              { id: "b", text: "Radio" },
              { id: "c", text: "Visible" },
              { id: "d", text: "Infrared" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM energy",
                statement: "Higher frequency → higher energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E \\propto f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Gamma",
            commonErrors: ["Energy increases with frequency."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the frequency of a wave with wavelength 3×10⁻⁷ m. (b) Calculate the wavelength of a wave with frequency 10⁸ Hz. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Frequency", answer: 1000000000000000, unit: "Hz" },
              { label: "(b) Wavelength", answer: 3, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave equation",
                statement: "f = c/λ; λ = c/f.",
              },
            ],
            steps: [
              {
                reasoning: "f = 3×10⁸/3×10⁻⁷.",
                working: "f = \\frac{3 \\times 10^8}{3 \\times 10^{-7}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10¹⁵ Hz.", marks: 1, markCode: "A" },
              {
                reasoning: "λ = 3×10⁸/10⁸.",
                working: "\\lambda = \\frac{3 \\times 10^8}{10^8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 10¹⁵ Hz (b) 3 m",
            commonErrors: ["Inverting f = c/λ for part (b)."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Ultraviolet radiation is used to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "sterilise equipment and cause sunburn" },
              { id: "b", text: "take medical X-rays" },
              { id: "c", text: "cook food quickly" },
              { id: "d", text: "transmit TV signals" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "UV",
                statement: "Sterilisation, sunburn, suntan.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{UV uses}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** sterilise equipment and cause sunburn",
            commonErrors: ["X-rays are a different region."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why all electromagnetic waves travel at the same speed in a vacuum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM waves",
                statement: "c = 3×10⁸ m/s for all EM waves.",
              },
            ],
            steps: [
              {
                reasoning: "EM waves are transverse waves needing no medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Speed set by electric/magnetic fields in vacuum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Frequency/wavelength change but c constant.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "All EM waves are oscillations of electric and magnetic fields that propagate through vacuum; the wave speed is determined by these fields (c = 3×10⁸ m/s) and is the same regardless of frequency or wavelength.",
            commonErrors: [
              "Saying different frequencies travel at different speeds.",
            ],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which EM wave has the lowest frequency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Infrared" },
              { id: "b", text: "Ultraviolet" },
              { id: "c", text: "Radio" },
              { id: "d", text: "X-rays" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement: "Radio lowest f, longest λ.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radio} \\to \\text{gamma}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Radio",
            commonErrors: ["Lowest frequency = longest wavelength."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A satellite communication system uses microwaves.",
          parts: [
            {
              label: "a",
              prompt:
                "List the EM spectrum in order from lowest to highest frequency.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State one use each of radio waves, infrared and gamma rays.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "An EM wave has frequency 10⁹ Hz — calculate its wavelength.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM spectrum",
                statement: "Order + uses + c=fλ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Radio→microwave→IR→visible→UV→X→gamma.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct order.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Any three valid uses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct regions matched.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "λ = 3×10⁸/10⁹.",
                working: "\\lambda = \\frac{3 \\times 10^8}{10^9}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 0.3 m.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "(a) radio→gamma order (b) radio: broadcast, IR: remote/heat, gamma: radiotherapy (c) 0.3 m",
            commonErrors: ["In (c) multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u4-em-spectrum-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the wavelength of an EM wave with frequency 6×10¹⁴ Hz. (b) Calculate the frequency of an EM wave with wavelength 0.2 m. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Wavelength", answer: 0.0000005, unit: "m" },
              { label: "(b) Frequency", answer: 1500000000, unit: "Hz" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave equation",
                statement: "λ = c/f; f = c/λ.",
              },
            ],
            steps: [
              {
                reasoning: "λ = 3×10⁸/6×10¹⁴.",
                working: "\\lambda = \\frac{3 \\times 10^8}{6 \\times 10^{14}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5×10⁻⁷ m.", marks: 1, markCode: "A" },
              {
                reasoning: "f = 3×10⁸/0.2.",
                working: "f = \\frac{3 \\times 10^8}{0.2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.5×10⁹ Hz.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5×10⁻⁷ m (b) 1.5×10⁹ Hz",
            commonErrors: ["Powers of ten errors."],
          },
        },
      ],
    },
    {
      id: "ciep-u4-light-waves",
      title: "Light wave properties",
      skill: "Describe light as EM wave and its properties.",
      lesson: {
        sections: [
          {
            heading: "Light nature",
            figure: transverseWaveFigure({
              caption:
                "Light is a transverse EM wave — oscillating electric and magnetic fields.",
            }),
            body: "Visible light = EM waves 400-700 nm. Transverse wave, travels at 3×10⁸ m/s in vacuum.\n\nBehaves as wave (interference, diffraction) and particle (photons) — wave-particle duality.",
          },
          {
            heading: "Colour",
            figure: prismDispersionFigure({
              caption:
                "White light splits into colours — each wavelength refracts differently.",
            }),
            body: "White light = all colours. Prism splits into spectrum: red→violet.\n\n- Red: longest λ, lowest freq\n- Violet: shortest λ, highest freq\n- Each colour has characteristic wavelength",
          },
          {
            heading: "Light interactions",
            figure: processFigure(
              [
                {
                  title: "Reflection",
                  subtitle: "bounces off surfaces",
                  icon: "repeat",
                },
                {
                  title: "Refraction",
                  subtitle: "bends entering new medium",
                  icon: "triangle",
                },
                {
                  title: "Absorption",
                  subtitle: "energy transferred to object",
                  icon: "thermometer",
                },
              ],
              {
                caption:
                  "Light can reflect, refract, diffract and be absorbed.",
              },
            ),
            body: "- **Reflection**: bounce off surface\n- **Refraction**: bend entering different medium\n- **Dispersion**: split into colours (prism)\n- **Absorption**: energy transferred to object",
          },
        ],
        keyFormulas: [
          {
            name: "Light speed",
            statement: "$c = 3 \\times 10^8\\ \\text{m/s}$",
          },
        ],
        workedExample: {
          problem: "Light travels 1.5×10¹¹ m to Sun. Time?",
          figure: graphFigure({
            x: [0, 600],
            y: [0, 12],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [500, 8.3],
                ],
                color: "#2563eb",
              },
            ],
            caption:
              "$t = d/c = 1.5\\times10^{11} / 3\\times10^8 \\approx 500$ s.",
          }),
          solution: "t = d/v = 1.5×10¹¹/3×10⁸ = 500 s ≈ 8.3 min.",
        },
      },
      questions: [
        {
          id: "ciep-u4-light-waves-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is white light made of?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only red" },
              { id: "b", text: "No colours" },
              { id: "c", text: "Only blue" },
              { id: "d", text: "All colours combined" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light",
                statement: "White = all colours.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{all colours}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** All colours combined",
            commonErrors: ["White is not absence of colour."],
          },
        },
        {
          id: "ciep-u4-light-waves-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What happens when white light passes through a prism?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dispersion",
                statement: "Splits into spectrum.",
              },
            ],
            steps: [
              {
                reasoning: "Dispersion splits colours.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "It disperses into a spectrum of colours (red to violet) because different wavelengths refract differently.",
            commonErrors: ["Saying 'absorbed' — dispersed."],
          },
        },
        {
          id: "ciep-u4-light-waves-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Light travels 3×10⁸ m in 1 s. How far in 0.5 s?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Light", statement: "d = ct." },
            ],
            steps: [
              { reasoning: "d = 3×10⁸ × 0.5.", marks: 1, markCode: "M" },
              { reasoning: "= 1.5×10⁸ m.", marks: 1, markCode: "A" },
              { reasoning: "Correct.", marks: 1, markCode: "B" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "1.5×10⁸ m",
            commonErrors: ["Doubling instead of halving."],
          },
        },
        {
          id: "ciep-u4-light-waves-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe light as a wave and its properties.",
          parts: [
            { label: "a", prompt: "What type of wave is light?", marks: 3 },
            { label: "b", prompt: "Explain dispersion.", marks: 3 },
            { label: "c", prompt: "State speed of light.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Light",
                statement: "EM transverse wave; dispersion; c=3×10⁸.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "EM transverse wave.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Visible spectrum range.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Prism splits colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Different λ refract differently.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "3×10⁸ m/s.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Vacuum.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) EM transverse (b) prism dispersion (c) 3×10⁸ m/s",
            commonErrors: ["In (a) saying longitudinal."],
          },
        },
        {
          id: "ciep-u4-light-waves-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Light is classified as which type of wave?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "longitudinal" },
              { id: "b", text: "mechanical" },
              { id: "c", text: "stationary" },
              { id: "d", text: "transverse" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light",
                statement: "Light is a transverse EM wave.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{transverse}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** transverse",
            commonErrors: ["Sound is longitudinal; light is transverse."],
          },
        },
        {
          id: "ciep-u4-light-waves-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the distance light travels in 2 s. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 600000000, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Light", statement: "d = ct." },
            ],
            steps: [
              {
                reasoning: "d = 3×10⁸ × 2.",
                working: "d = 3 \\times 10^8 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6×10⁸ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6×10⁸ m",
            commonErrors: ["Powers of ten."],
          },
        },
        {
          id: "ciep-u4-light-waves-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the visible spectrum, which colour has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue" },
              { id: "b", text: "Violet" },
              { id: "c", text: "Green" },
              { id: "d", text: "Red" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement: "Red longest λ, lowest f in visible.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{red} \\to \\text{violet}: \\lambda \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Red",
            commonErrors: ["Red deflected least by prism."],
          },
        },
        {
          id: "ciep-u4-light-waves-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the time light takes to travel 3×10⁸ m. (b) Calculate the distance light travels in 0.001 s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Time", answer: 1, unit: "s" },
              { label: "(b) Distance", answer: 300000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Light", statement: "d = ct." },
            ],
            steps: [
              {
                reasoning: "t = d/c = 3×10⁸/3×10⁸.",
                working: "t = \\frac{3 \\times 10^8}{3 \\times 10^8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1 s.", marks: 1, markCode: "A" },
              {
                reasoning: "d = 3×10⁸ × 0.001.",
                working: "d = 3 \\times 10^8 \\times 0.001",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3×10⁵ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1 s (b) 300,000 m",
            commonErrors: ["Decimal errors with 0.001."],
          },
        },
        {
          id: "ciep-u4-light-waves-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens to white light when it passes through a prism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dispersion",
                statement: "Different wavelengths refract differently.",
              },
            ],
            steps: [
              {
                reasoning: "White light = all colours.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each wavelength refracts by different amount.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result: spectrum red→violet.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "White light is dispersed into its constituent colours because each wavelength refracts by a slightly different amount when entering the prism — red bends least and violet most, producing a spectrum.",
            commonErrors: ["Saying light is absorbed or reflected."],
          },
        },
        {
          id: "ciep-u4-light-waves-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Refraction of light occurs when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "light bounces off a surface" },
              { id: "b", text: "light is absorbed" },
              { id: "c", text: "light splits into colours only" },
              {
                id: "d",
                text: "light changes speed entering a different medium and bends",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement: "Speed change → bending.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{refraction} = \\text{bending}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** light changes speed entering a different medium and bends",
            commonErrors: ["Reflection is bouncing; refraction is bending."],
          },
        },
        {
          id: "ciep-u4-light-waves-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the frequency of light with wavelength 500 nm (c = 3×10⁸ m/s). (b) Calculate the wavelength of light with frequency 3×10¹⁴ Hz.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Frequency", answer: 600000000000000, unit: "Hz" },
              { label: "(b) Wavelength", answer: 0.000001, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave equation",
                statement: "f = c/λ; λ = c/f.",
              },
            ],
            steps: [
              {
                reasoning: "λ = 500 nm = 5×10⁻⁷ m; f = 3×10⁸/5×10⁻⁷.",
                working: "f = \\frac{3 \\times 10^8}{5 \\times 10^{-7}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6×10¹⁴ Hz.", marks: 1, markCode: "A" },
              {
                reasoning: "λ = 3×10⁸/3×10¹⁴.",
                working: "\\lambda = \\frac{3 \\times 10^8}{3 \\times 10^{14}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10⁻⁶ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 6×10¹⁴ Hz (b) 10⁻⁶ m",
            commonErrors: ["nm → m conversion; powers of ten."],
          },
        },
        {
          id: "ciep-u4-light-waves-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which colour of visible light has the highest frequency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Red" },
              { id: "b", text: "Green" },
              { id: "c", text: "Yellow" },
              { id: "d", text: "Violet" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Visible spectrum",
                statement: "Violet highest f, shortest λ.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{violet} \\to \\text{highest}\\ f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Violet",
            commonErrors: ["Frequency order opposite to wavelength order."],
          },
        },
        {
          id: "ciep-u4-light-waves-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Distinguish between reflection and refraction of light.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light",
                statement:
                  "Reflection: bounce; refraction: bend at medium change.",
              },
            ],
            steps: [
              {
                reasoning: "Reflection = light bouncing off surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Refraction = bending entering different medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Refraction caused by speed change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reflection is light bouncing off a surface (e.g. mirror); refraction is light bending as it passes into a different medium because its speed changes — refraction also causes dispersion in a prism.",
            commonErrors: ["Confusing the two."],
          },
        },
        {
          id: "ciep-u4-light-waves-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The visible spectrum of light covers approximately…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "400–700 nm" },
              { id: "b", text: "all wavelengths equally" },
              { id: "c", text: "100–200 nm" },
              { id: "d", text: "700–1000 nm" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Visible light",
                statement: "400–700 nm.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "400\\text{-}700\\ \\text{nm}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 400–700 nm",
            commonErrors: ["Infrared is just above 700 nm."],
          },
        },
        {
          id: "ciep-u4-light-waves-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Sunlight takes about 8 minutes to reach Earth.",
          parts: [
            {
              label: "a",
              prompt:
                "State what type of wave light is and its speed in vacuum.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain why a prism produces a spectrum from sunlight.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Calculate the distance light travels in 60 s.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light",
                statement: "EM transverse wave; c=3×10⁸; dispersion.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "EM transverse wave.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "c = 3×10⁸ m/s.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Vacuum.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "White light = all colours.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Different λ refract differently.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Spectrum produced.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "d = 3×10⁸ × 60.",
                working: "d = 3 \\times 10^8 \\times 60",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "= 1.8×10¹⁰ m.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "(a) EM transverse, 3×10⁸ m/s (b) dispersion by prism (c) 1.8×10¹⁰ m",
            commonErrors: ["In (c) arithmetic with powers of ten."],
          },
        },
        {
          id: "ciep-u4-light-waves-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the time for light to travel 1.5×10¹¹ m (the Earth–Sun distance). (b) Calculate the distance light travels in 0.002 s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Time", answer: 500, unit: "s" },
              { label: "(b) Distance", answer: 600000, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Light", statement: "t = d/c; d = ct." },
            ],
            steps: [
              {
                reasoning: "t = 1.5×10¹¹/3×10⁸.",
                working: "t = \\frac{1.5 \\times 10^{11}}{3 \\times 10^8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 s.", marks: 1, markCode: "A" },
              {
                reasoning: "d = 3×10⁸ × 0.002.",
                working: "d = 3 \\times 10^8 \\times 0.002",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6×10⁵ m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 500 s (b) 600,000 m",
            commonErrors: [
              "500 s ≈ 8.3 minutes — the '8 minutes' sunlight time.",
            ],
          },
        },
        {
          id: "ciep-u4-light-waves-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The EM spectrum diagram is shown. (a) Name the region labelled X with wavelength about 10⁻⁹ m. (b) Name the region with the longest wavelength. (c) State one use of ultraviolet radiation.",
          figure: emSpectrumFigure({
            caption:
              "Identify the band from its position: longer wavelength → left, higher frequency → right.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM spectrum",
                statement:
                  "Order: radio, microwave, IR, visible, UV, X-ray, gamma — increasing frequency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$10^{-9}$ m sits between visible (~10⁻⁷ m) and X-ray — ultraviolet.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Radio waves have the longest wavelengths (lowest frequency).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any valid use: sterilising, fluorescence detection, counterfeit detection.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ultraviolet (UV) (b) radio waves (c) e.g. sterilising water / detecting forged banknotes",
            commonErrors: [
              "Confusing UV with X-rays; forgetting wavelength decreases as frequency increases.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u4-light-notes",
      title: "Light and EM spectrum — revision notes",
      summary: "EM spectrum order, light properties, dispersion.",
      sections: [
        {
          heading: "Key facts",
          body: "EM: radio→gamma. All c=3×10⁸ m/s. White light=all colours. Prism→spectrum. Uses: communication→imaging.",
        },
        {
          heading: "Exam technique",
          body: "- v=fλ for EM waves too.\n- Higher freq = higher energy.\n- Dispersion = wavelength-dependent refraction.",
        },
      ],
    },
  ],
};

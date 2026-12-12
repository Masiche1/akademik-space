import type { Lesson } from "../../../types.ts";
import {
  emSpectrumFigure,
  graphFigure,
  mirrorFigure,
  prismFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lessonp43: Lesson = {
  id: "olphys-u4-lesson-4-3",
  code: "4-3",
  title: "Light Waves and Electromagnetic Spectrum",
  goal: "I CAN describe the electromagnetic spectrum and explain light wave properties.",
  standards: ["5054 4.3"],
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
      id: "olphys-u4-em-spectrum",
      title: "Electromagnetic spectrum",
      skill: "Describe the EM spectrum and uses of each region.",
      lesson: {
        sections: [
          {
            heading: "EM waves",
            figure: emSpectrumFigure({
              caption: "Electromagnetic spectrum ordered by frequency.",
            }),
            body: "Transverse waves that travel through **vacuum** at 3×10⁸ m/s.\n\nAll EM waves: same speed, different frequency/wavelength/energy.",
          },
          {
            heading: "Spectrum order",
            figure: emSpectrumFigure({
              caption:
                "Radio → microwave → infrared → visible → UV → X-ray → gamma.",
            }),
            body: "**Radio → Microwave → Infrared → Visible → UV → X-ray → Gamma**\n\n- Low freq/long λ → high freq/short λ\n- Low energy → high energy\n- Uses: communication → imaging → sterilisation",
          },
          {
            heading: "Key uses",
            figure: emSpectrumFigure({
              caption: "Each region has characteristic uses.",
            }),
            body: "- Radio: TV/radio broadcast\n- Microwave: cooking, satellite\n- Infrared: heat, remote control\n- Visible: sight\n- UV: sterilisation, suntan\n- X-ray: medical imaging\n- Gamma: cancer radiotherapy",
          },
        ],
        keyFormulas: [
          { name: "EM speed", statement: "$c = 3 \\times 10^8\\ \\text{m/s}$" },
          { name: "Wave equation", statement: "$c = f\\lambda$" },
        ],
        workedExample: {
          figure: emSpectrumFigure({ caption: "f = c/λ." }),
          problem: "An EM wave has wavelength 0.5 m. Find frequency.",
          solution: "f = c/λ = 3×10⁸/0.5 = 6×10⁸ Hz (radio wave region).",
        },
      },
      questions: [
        {
          id: "olphys-u4-em-spectrum-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which EM wave has the highest frequency?",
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
          id: "olphys-u4-em-spectrum-q2",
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
          id: "olphys-u4-em-spectrum-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An EM wave has wavelength 300 nm. Find frequency. (c=3×10⁸ m/s)",
          figure: emSpectrumFigure({ caption: "λ = 300 nm is ultraviolet." }),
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
          id: "olphys-u4-em-spectrum-q4",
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
          id: "olphys-u4-em-spectrum-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of electromagnetic wave has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "X-ray" },
              { id: "b", text: "Radio" },
              { id: "c", text: "Ultraviolet" },
              { id: "d", text: "Gamma" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement: "Radio longest λ, lowest f.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radio} \\Rightarrow \\lambda_{\\max}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Radio",
            commonErrors: ["Confusing wavelength order with frequency order."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "An electromagnetic wave has frequency 5×10¹⁴ Hz. Calculate its wavelength. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "wavelength", answer: 6e-7, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "c = fλ → λ = c/f." },
            ],
            steps: [
              {
                reasoning: "λ = c/f = 3×10⁸/5×10¹⁴.",
                working: "\\lambda = \\frac{3 \\times 10^8}{5 \\times 10^{14}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6×10⁻⁷ m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "6×10⁻⁷ m",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the speed of all electromagnetic waves in a vacuum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM speed",
                statement: "c = 3×10⁸ m/s for all EM waves.",
              },
            ],
            steps: [
              { reasoning: "State value.", marks: 1, markCode: "M" },
              {
                reasoning: "Mention same for all frequencies.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "All electromagnetic waves travel at 3×10⁸ m/s in a vacuum, regardless of frequency or wavelength.",
            commonErrors: [
              "Saying different regions travel at different speeds.",
            ],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Microwaves are mainly used for...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sunbathing" },
              { id: "b", text: "Cooking and satellite communication" },
              { id: "c", text: "Medical X-ray imaging" },
              { id: "d", text: "Gamma radiotherapy" },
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
                working: "\\text{microwave} \\to \\text{cooking}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Cooking and satellite communication",
            commonErrors: ["Confusing with radio or infrared uses."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A radio wave has wavelength 3 m. Calculate its frequency. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "frequency", answer: 1e8, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "f = c/λ." },
            ],
            steps: [
              { reasoning: "f = 3×10⁸/3.", marks: 1, markCode: "M" },
              { reasoning: "= 10⁸ Hz.", marks: 1, markCode: "A" },
              { reasoning: "Unit Hz.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "10⁸ Hz",
            commonErrors: ["Not converting — 3 m is already in metres."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why ultraviolet and X-ray radiation are more harmful to living tissue than radio waves.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM energy",
                statement:
                  "Higher frequency → higher photon energy → ionising.",
              },
            ],
            steps: [
              {
                reasoning: "UV/X-rays have much higher frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher frequency = higher energy per photon.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Can ionise atoms/damage cells → harmful.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "UV and X-rays have much higher frequencies (and photon energies) than radio waves; they are ionising radiation that can damage living cells, whereas radio waves have too little energy to do so.",
            commonErrors: ["Saying radio waves are dangerous too."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which region of the EM spectrum is used for medical imaging of bones?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Infrared" },
              { id: "b", text: "Radio waves" },
              { id: "c", text: "X-rays" },
              { id: "d", text: "Microwaves" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "X-rays",
                statement: "Medical imaging.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{X-ray} \\to \\text{bones}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** X-rays",
            commonErrors: ["Confusing X-rays with gamma uses."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An electromagnetic wave has frequency 6×10¹⁴ Hz. Calculate its wavelength in nanometres in a vacuum. (c = 3×10⁸ m/s, 1 nm = 10⁻⁹ m)",
          figure: emSpectrumFigure({
            caption: "f = 6×10¹⁴ Hz lies in the visible region.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "wavelength", answer: 500, unit: "nm" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = c/f." },
            ],
            steps: [
              {
                reasoning: "λ = 3×10⁸/6×10¹⁴ = 5×10⁻⁷ m.",
                working: "\\lambda = \\frac{3 \\times 10^8}{6 \\times 10^{14}}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to nm: 5×10⁻⁷ m = 500 nm.",
                working: "5 \\times 10^{-7} \\text{ m} = 500 \\text{ nm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer 500 nm — visible region.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "500 nm",
            commonErrors: ["Forgetting to convert metres to nanometres."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe one use and one hazard of ultraviolet radiation and of gamma radiation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "UV/Gamma",
                statement:
                  "UV: sterilisation/suntan; hazard: skin damage. Gamma: radiotherapy; hazard: cell damage.",
              },
            ],
            steps: [
              {
                reasoning: "UV use: sterilisation/suntan detection.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "UV hazard: sunburn/skin damage.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gamma use: cancer radiotherapy/sterilisation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Gamma hazard: damages living tissue/cells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "UV: used for sterilisation and suntan detection; hazard — causes sunburn and skin damage. Gamma: used for cancer radiotherapy and sterilising equipment; hazard — can damage living cells and cause radiation sickness.",
            commonErrors: ["Giving only uses without hazards or vice versa."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "As you move from radio waves to gamma rays along the EM spectrum, the frequency...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decreases" },
              { id: "b", text: "Stays constant" },
              { id: "c", text: "Increases" },
              { id: "d", text: "Becomes zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Spectrum",
                statement:
                  "Radio→gamma: frequency increases, wavelength decreases.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "f \\uparrow, \\lambda \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Increases",
            commonErrors: ["Reversing the order."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Two EM waves travel in a vacuum: wave A has wavelength 10⁻³ m and wave B has wavelength 10⁻⁹ m. Wave B has the shorter wavelength. Calculate the frequency of wave B. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "frequency of B", answer: 3e17, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave",
                statement: "f = c/λ; shorter λ → higher f.",
              },
            ],
            steps: [
              {
                reasoning: "B has shorter wavelength → higher frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "f = 3×10⁸/10⁻⁹.",
                working: "f = \\frac{3 \\times 10^8}{10^{-9}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3×10¹⁷ Hz.", marks: 1, markCode: "A" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "3×10¹⁷ Hz",
            commonErrors: ["Confusing wavelength with frequency."],
          },
        },
        {
          id: "olphys-u4-em-spectrum-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "The electromagnetic spectrum.",
          parts: [
            {
              label: "a",
              prompt:
                "Write the regions of the EM spectrum in order of increasing frequency.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State the speed of EM waves in a vacuum.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Give one use for each of three different regions.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "EM spectrum",
                statement:
                  "Radio→microwave→IR→visible→UV→X-ray→gamma; c=3×10⁸.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Correct order stated.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Low to high frequency.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "3×10⁸ m/s.", marks: 1, markCode: "M" },
              {
                part: "b",
                reasoning: "Same for all regions.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any three valid uses with regions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Correct matching.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) radio→gamma order (b) 3×10⁸ m/s (c) uses e.g. radio broadcast, IR remote, X-ray imaging",
            commonErrors: ["In (a) wrong order."],
          },
        },
      ],
    },
    {
      id: "olphys-u4-light-waves",
      title: "Light wave properties",
      skill: "Describe light as EM wave and its properties.",
      lesson: {
        sections: [
          {
            heading: "Light nature",
            figure: transverseWaveFigure({
              caption: "Light behaves as an electromagnetic wave.",
            }),
            body: "Visible light = EM waves 400-700 nm. Transverse wave, travels at 3×10⁸ m/s in vacuum.\n\nBehaves as wave (interference, diffraction) and particle (photons) — wave-particle duality.",
          },
          {
            heading: "Colour",
            figure: emSpectrumFigure({
              caption: "White light contains many wavelengths.",
            }),
            body: "White light = all colours. Prism splits into spectrum: red→violet.\n\n- Red: longest λ, lowest freq\n- Violet: shortest λ, highest freq\n- Each colour has characteristic wavelength",
          },
          {
            heading: "Light interactions",
            figure: mirrorFigure({
              thetaI: 35,
              caption:
                "Light interactions include reflection, refraction and absorption.",
            }),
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
          figure: graphFigure({
            x: [0, 1.5e11],
            y: [0, 600],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [1.5e11, 500],
                ],
                label: "distance-time",
              },
            ],
            caption: "Light travel time to the Sun.",
          }),
          problem: "Light travels 1.5×10¹¹ m to Sun. Time?",
          solution: "t = d/v = 1.5×10¹¹/3×10⁸ = 500 s ≈ 8.3 min.",
        },
      },
      questions: [
        {
          id: "olphys-u4-light-waves-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is white light made of?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only blue" },
              { id: "b", text: "All colours combined" },
              { id: "c", text: "No colours" },
              { id: "d", text: "Only red" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** All colours combined",
            commonErrors: ["White is not absence of colour."],
          },
        },
        {
          id: "olphys-u4-light-waves-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What happens when white light passes through a prism?",
          figure: prismFigure({
            caption: "White light disperses into a spectrum.",
          }),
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
          id: "olphys-u4-light-waves-q3",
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
          id: "olphys-u4-light-waves-q4",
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
          id: "olphys-u4-light-waves-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Light is best described as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A sound wave" },
              { id: "b", text: "A stream of particles only" },
              { id: "c", text: "A longitudinal wave" },
              { id: "d", text: "A transverse electromagnetic wave" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Light",
                statement: "EM transverse wave.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{EM transverse}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A transverse electromagnetic wave",
            commonErrors: ["Saying longitudinal — light is transverse."],
          },
        },
        {
          id: "olphys-u4-light-waves-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Light travels the 3.8×10⁸ m from the Sun to Earth. Calculate the time taken. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [
              { label: "time", answer: 1.27, unit: "s", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Light", statement: "t = d/c." },
            ],
            steps: [
              {
                reasoning: "t = 3.8×10⁸/3×10⁸.",
                working: "t = \\frac{3.8 \\times 10^8}{3 \\times 10^8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.27 s.", marks: 1, markCode: "A" },
              { reasoning: "Unit s.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "1.27 s",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u4-light-waves-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is meant by dispersion of light?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dispersion",
                statement:
                  "White light splits into colours by wavelength-dependent refraction.",
              },
            ],
            steps: [
              {
                reasoning: "White light enters a prism/medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Different wavelengths refract differently → spectrum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Dispersion is the separation of white light into its constituent colours because each wavelength refracts by a slightly different amount when passing through a medium such as a prism.",
            commonErrors: ["Saying light is absorbed — it is refracted."],
          },
        },
        {
          id: "olphys-u4-light-waves-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which colour of visible light has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Violet" },
              { id: "b", text: "Blue" },
              { id: "c", text: "Green" },
              { id: "d", text: "Red" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Colour",
                statement: "Red longest λ, violet shortest.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{red} \\Rightarrow \\lambda_{\\max}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Red",
            commonErrors: ["Reversing — violet has shortest wavelength."],
          },
        },
        {
          id: "olphys-u4-light-waves-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A light wave has frequency 5×10¹⁴ Hz in a vacuum. Calculate its wavelength. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [{ label: "wavelength", answer: 6e-7, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = c/f." },
            ],
            steps: [
              {
                reasoning: "λ = 3×10⁸/5×10¹⁴.",
                working: "\\lambda = \\frac{3 \\times 10^8}{5 \\times 10^{14}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6×10⁻⁷ m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "6×10⁻⁷ m",
            commonErrors: ["Multiplying frequency and speed."],
          },
        },
        {
          id: "olphys-u4-light-waves-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the two laws of reflection of light.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement:
                  "Angle of incidence = angle of reflection; incident, reflected ray and normal coplanar.",
              },
            ],
            steps: [
              {
                reasoning: "Angle of incidence equals angle of reflection.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both measured from the normal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Incident ray, reflected ray and normal lie in same plane.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The angle of incidence equals the angle of reflection (both measured from the normal), and the incident ray, reflected ray and normal all lie in the same plane.",
            commonErrors: ["Measuring angles from the surface not the normal."],
          },
        },
        {
          id: "olphys-u4-light-waves-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When light passes from air into glass, it...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stops completely" },
              { id: "b", text: "Slows down and bends toward the normal" },
              { id: "c", text: "Speeds up and bends away from the normal" },
              { id: "d", text: "Does not change direction" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement: "Slower in denser medium → bends toward normal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v \\downarrow \\Rightarrow \\text{toward normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Slows down and bends toward the normal",
            commonErrors: ["Reversing the bending direction."],
          },
        },
        {
          id: "olphys-u4-light-waves-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Sunlight takes about 500 s to reach Earth. (a) Calculate the Earth–Sun distance. (b) Express this in astronomical units, given 1 AU ≈ 1.5×10¹¹ m. (c = 3×10⁸ m/s)",
          response: {
            type: "numeric",
            parts: [
              { label: "distance", answer: 1.5e11, unit: "m" },
              { label: "distance in AU", answer: 1, unit: "AU" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Light",
                statement: "d = ct; AU conversion.",
              },
            ],
            steps: [
              {
                reasoning: "d = 3×10⁸ × 500.",
                working: "d = ct = 3 \\times 10^8 \\times 500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.5×10¹¹ m.", marks: 1, markCode: "A" },
              {
                reasoning: "1.5×10¹¹/1.5×10¹¹ = 1 AU.",
                working: "\\frac{1.5 \\times 10^{11}}{1.5 \\times 10^{11}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1 AU.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1.5×10¹¹ m (b) 1 AU",
            commonErrors: ["Forgetting c=3×10⁸ m/s."],
          },
        },
        {
          id: "olphys-u4-light-waves-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the wave–particle duality of light.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Duality",
                statement:
                  "Light shows wave behaviour (interference/diffraction) and particle behaviour (photons).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wave evidence: interference, diffraction, refraction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particle evidence: photoelectric effect, photons.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both descriptions needed depending on experiment.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude duality.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Light behaves as a wave — producing interference and diffraction — and as a stream of particles called photons, as shown by the photoelectric effect; which description applies depends on the experiment.",
            commonErrors: ["Saying it is only a wave or only particles."],
          },
        },
        {
          id: "olphys-u4-light-waves-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A rainbow forms because sunlight is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Scattered without colour separation" },
              { id: "b", text: "Reflected only" },
              { id: "c", text: "Dispersed into colours by water droplets" },
              { id: "d", text: "Absorbed by clouds" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rainbow",
                statement: "Dispersion + internal reflection in droplets.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{dispersion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Dispersed into colours by water droplets",
            commonErrors: ["Saying it's just reflection."],
          },
        },
        {
          id: "olphys-u4-light-waves-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A light wave has wavelength 6×10⁻⁷ m in a vacuum. (a) Calculate its frequency. (b) Calculate its speed. (c = 3×10⁸ m/s)",
          figure: emSpectrumFigure({ caption: "λ = 600 nm visible light." }),
          response: {
            type: "numeric",
            parts: [
              { label: "frequency", answer: 5e14, unit: "Hz" },
              { label: "speed", answer: 3e8, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "f = c/λ; c = fλ." },
            ],
            steps: [
              {
                reasoning: "f = 3×10⁸/6×10⁻⁷.",
                working: "f = \\frac{3 \\times 10^8}{6 \\times 10^{-7}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5×10¹⁴ Hz.", marks: 1, markCode: "A" },
              {
                reasoning: "Speed in vacuum = 3×10⁸ m/s.",
                working: "c = 3 \\times 10^8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5×10¹⁴ Hz (b) 3×10⁸ m/s",
            commonErrors: ["Forgetting light speed is constant in vacuum."],
          },
        },
        {
          id: "olphys-u4-light-waves-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Properties of light as a wave.",
          parts: [
            {
              label: "a",
              prompt:
                "State what type of wave light is and its speed in a vacuum.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain what happens when white light passes through a prism.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the order of colours from red to violet in terms of wavelength.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Light",
                statement: "EM transverse wave; dispersion; red longest λ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Transverse EM wave.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Speed 3×10⁸ m/s in vacuum.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Dispersion splits into spectrum.",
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
              {
                part: "c",
                reasoning:
                  "Red → orange → yellow → green → blue → indigo → violet.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Wavelength decreases along order.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) EM transverse, 3×10⁸ m/s (b) dispersion into spectrum (c) red→violet, λ decreases",
            commonErrors: ["In (c) wrong colour order."],
          },
        },
        {
          id: "cieolp-u4-light-waves-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The graph shows the relationship between frequency and wavelength for EM waves in a vacuum. (a) Calculate the frequency of a wave of wavelength 600 nm. (b) State the speed used. (c) Explain why all EM waves have the same speed in a vacuum.",
          figure: graphFigure({
            x: [0, 1e-6],
            y: [0, 3e15],
            series: [
              {
                kind: "points",
                points: [
                  [1e-7, 3e15],
                  [6e-7, 5e14],
                  [1e-6, 3e14],
                ],
                label: "f=c/λ",
              },
            ],
            points: [{ at: [6e-7, 5e14], label: "600 nm" }],
            caption: "Frequency versus wavelength for EM waves.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "EM wave",
                statement: "$c=f\\lambda$ with $c=3\\times10^8$ m/s in vacuum.",
              },
            ],
            steps: [
              {
                reasoning: "Convert wavelength to metres.",
                working:
                  "\\lambda = 600 \\times 10^{-9} = 6 \\times 10^{-7}\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $f=c/\\lambda$.",
                working:
                  "f = \\frac{3 \\times 10^8}{6 \\times 10^{-7}} = 5 \\times 10^{14}\\ \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Explain that c is constant for all EM waves in vacuum.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $5 \\times 10^{14}$ Hz (b) $3 \\times 10^8$ m/s (c) c is constant",
            commonErrors: [
              "Using 600 nm directly without converting to metres.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u4-light-notes",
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

import type { Lesson } from "../../../types.ts";
import {
  diffractionFigure,
  echoFigure,
  longitudinalWaveFigure,
  mirrorFigure,
  refractionFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lessonp41: Lesson = {
  id: "olphys-u4-lesson-4-1",
  code: "4-1",
  title: "Waves: Properties and Behaviour",
  goal: "I CAN describe wave properties, reflection, refraction and diffraction.",
  standards: ["5054 4.1", "5054 4.2", "5054 4.3"],
  vocabulary: [
    {
      term: "Wave",
      definition:
        "Disturbance transferring energy without transferring matter.",
    },
    {
      term: "Amplitude",
      definition: "Maximum displacement from equilibrium (m).",
    },
    {
      term: "Wavelength",
      definition: "Distance between adjacent crests/troughs (m).",
    },
    { term: "Frequency", definition: "Number of waves per second (Hz)." },
    { term: "Period", definition: "Time for one complete wave (s)." },
    { term: "Wave speed", definition: "v = fλ." },
    {
      term: "Transverse wave",
      definition: "Vibrations perpendicular to direction (light, water).",
    },
    {
      term: "Longitudinal wave",
      definition: "Vibrations parallel to direction (sound, seismic P).",
    },
  ],
  concepts: [
    {
      id: "olphys-u4-wave-properties",
      title: "Wave properties",
      skill:
        "Calculate wave speed and describe transverse and longitudinal waves.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            figure: transverseWaveFigure({
              wavelength: 4,
              caption: "v = fλ for a transverse wave.",
            }),
            body: "**v = fλ** (speed = frequency × wavelength).\n- f in Hz, λ in m, v in m/s.\n- Period T = 1/f.",
          },
          {
            heading: "Transverse vs longitudinal",
            figure: longitudinalWaveFigure({
              caption: "Longitudinal waves have compressions and rarefactions.",
            }),
            body: "| | Transverse | Longitudinal |\n|---|---|---|\n| Vibration | ⊥ to travel | ∥ to travel |\n| Examples | light, water, EM | sound, seismic P |\n| Features | crests/troughs | compressions/rarefactions |",
          },
          {
            heading: "Sound",
            figure: longitudinalWaveFigure({
              caption: "Sound travels by particle vibrations in a medium.",
            }),
            body: "Longitudinal pressure wave needing medium. Speed depends on medium density/elasticity — fastest in solids, slowest in gases.",
          },
        ],
        keyFormulas: [
          { name: "Wave speed", statement: "$v = f\\lambda$" },
          { name: "Period", statement: "$T = \\dfrac{1}{f}$" },
        ],
        workedExample: {
          figure: transverseWaveFigure({ wavelength: 2, caption: "v = fλ." }),
          problem:
            "A wave has frequency 5 Hz and wavelength 2 m. Calculate speed.",
          solution: "v = fλ = 5 × 2 = 10 m/s.",
        },
      },
      questions: [
        {
          id: "olphys-u4-wave-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the relationship between wave speed, frequency and wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = λ/f" },
              { id: "b", text: "v = f/λ" },
              { id: "c", text: "v = fλ" },
              { id: "d", text: "v = f + λ" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave equation", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v = f\\lambda",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** v = fλ",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has speed 340 m/s and frequency 170 Hz. Calculate wavelength.",
          figure: transverseWaveFigure({
            wavelength: 2,
            caption: "v = 340 m/s and f = 170 Hz.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "λ = v/f",
                statement: "λ = 340/170 = 2 m.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange v=fλ.",
                working: "\\lambda = \\frac{v}{f}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "\\lambda = \\frac{340}{170} = 2 \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between transverse and longitudinal waves with examples.",
          figure: longitudinalWaveFigure({
            caption: "Transverse vs longitudinal particle motion.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Wave types",
                statement:
                  "Transverse: ⊥ vibration; longitudinal: ∥ vibration.",
              },
            ],
            steps: [
              {
                reasoning: "Transverse definition + example.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Light/water waves.", marks: 1, markCode: "M" },
              {
                reasoning: "Longitudinal definition + example.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Sound/seismic P waves.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Transverse: vibrations perpendicular (light, water); longitudinal: parallel (sound, seismic P).",
            commonErrors: ["Only one type described."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A wave has period 0.02 s. Calculate frequency, and if wavelength is 5 m, calculate speed.",
          parts: [
            {
              label: "a",
              prompt: "Calculate frequency from period.",
              marks: 3,
            },
            { label: "b", prompt: "Calculate wave speed.", marks: 3 },
            { label: "c", prompt: "State the wave equation used.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave eq", statement: "f=1/T; v=fλ." },
            ],
            steps: [
              {
                part: "a",
                reasoning: "f = 1/T.",
                working: "f = \\frac{1}{0.02}",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 50 Hz.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "v = fλ = 50×5.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 250 m/s.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "c", reasoning: "v = fλ.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "State equation.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 50 Hz (b) 250 m/s (c) v=fλ",
            commonErrors: ["In (a) using T=f instead of f=1/T."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is meant by the period of a wave?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The maximum displacement from equilibrium" },
              { id: "b", text: "The time for one complete oscillation" },
              { id: "c", text: "The number of waves per second" },
              { id: "d", text: "The distance between two crests" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Period",
                statement: "T = time for one complete wave.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T = \\frac{1}{f}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The time for one complete oscillation",
            commonErrors: ["Confusing period with frequency."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the SI units of frequency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "metres (m)" },
              { id: "b", text: "hertz (Hz)" },
              { id: "c", text: "seconds (s)" },
              { id: "d", text: "metres per second (m/s)" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Frequency",
                statement: "Number of waves per second, unit Hz.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Hz} = \\text{s}^{-1}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** hertz (Hz)",
            commonErrors: ["Confusing with wavelength units."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave travels at $340\\ \\text{m/s}$ with wavelength $1.7\\ \\text{m}$. Calculate its frequency.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "f = v/λ",
                statement: "f = 340/1.7 = 200 Hz.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange v = fλ.",
                working: "f = \\frac{v}{\\lambda}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "f = \\frac{340}{1.7} = 200 \\text{Hz}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "200 Hz",
            commonErrors: ["Multiplying v and λ instead of dividing."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Define amplitude and state its unit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amplitude",
                statement: "Maximum displacement from equilibrium position.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Unit is metres.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Amplitude is the maximum displacement of a particle from its equilibrium position; unit: metre (m).",
            commonErrors: ["Giving wavelength definition instead."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why sound cannot travel through a vacuum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound needs a medium",
                statement:
                  "Sound is a longitudinal wave needing particles to vibrate.",
              },
            ],
            steps: [
              {
                reasoning: "Sound is a mechanical/longitudinal wave.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It needs particles to carry vibrations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vacuum has no particles, so no sound.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sound is a longitudinal wave that needs particles in a medium to vibrate; a vacuum contains no particles, so sound cannot travel through it.",
            commonErrors: ["Saying sound 'runs out of energy' in vacuum."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which of the following is a longitudinal wave?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Light" },
              { id: "b", text: "Radio waves" },
              { id: "c", text: "Sound" },
              { id: "d", text: "Water waves" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Longitudinal wave",
                statement: "Vibrations parallel to direction of travel.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{sound} \\parallel \\text{travel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sound",
            commonErrors: ["Picking an electromagnetic wave."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has frequency $500\\ \\text{Hz}$ and wavelength $0.68\\ \\text{m}$. Calculate its speed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = fλ",
                statement: "v = 500 × 0.68 = 340 m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Apply v = fλ.",
                working: "v = f\\lambda = 500 \\times 0.68",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate.",
                working: "v = 340 \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "340 m/s",
            commonErrors: ["Using T instead of f."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The frequency of a wave is doubled while its speed stays the same. What happens to its wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It doubles" },
              { id: "b", text: "It quarters" },
              { id: "c", text: "It halves" },
              { id: "d", text: "It stays the same" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "λ = v/f",
                statement: "λ inversely proportional to f when v constant.",
              },
            ],
            steps: [
              {
                reasoning: "v = fλ, v fixed → fλ constant.",
                working: "\\lambda = \\frac{v}{f}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** It halves",
            commonErrors: ["Thinking wavelength is independent of frequency."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why waves transfer energy but do not transfer matter.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Wave energy transfer",
                statement:
                  "Particles oscillate about fixed positions; energy passes through.",
              },
            ],
            steps: [
              {
                reasoning: "Particles oscillate about equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They do not travel with the wave.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy is transferred via particle vibrations.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude energy transferred, matter not.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Particles in the medium oscillate about their equilibrium positions and pass energy to neighbouring particles; the particles themselves return to their original positions, so energy is transferred but matter is not.",
            commonErrors: ["Saying particles move forward with the wave."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q14",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A water wave has wavelength $2\\ \\text{m}$ and travels at $3\\ \\text{m/s}$.",
          parts: [
            { label: "a", prompt: "Calculate the frequency.", marks: 3 },
            { label: "b", prompt: "Calculate the period.", marks: 3 },
            {
              label: "c",
              prompt:
                "State whether this is a transverse or longitudinal wave, giving a reason.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave eq",
                statement: "f = v/λ; T = 1/f.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "f = v/λ.",
                working: "f = \\frac{v}{\\lambda}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "= 3/2 = 1.5 Hz.",
                marks: 1,
                markCode: "A",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "T = 1/f.",
                working: "T = \\frac{1}{1.5}",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 0.67 s.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Water waves are transverse.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Vibrations perpendicular to travel.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 1.5 Hz (b) 0.67 s (c) transverse — vibrations perpendicular to direction of travel",
            commonErrors: ["In (b) using T = f instead of T = 1/f."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Compare the speed of sound in solids, liquids and gases, explaining why.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sound speed",
                statement: "Fastest in solids, slowest in gases.",
              },
            ],
            steps: [
              {
                reasoning: "Order: solids > liquids > gases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles closer/stronger forces in solids.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude with reason.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Sound travels fastest in solids, slower in liquids and slowest in gases, because particles in solids are closer together with stronger intermolecular forces, so vibrations pass on more quickly.",
            commonErrors: ["Reversing the order."],
          },
        },
        {
          id: "olphys-u4-wave-properties-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A wave on a string has frequency $4\\ \\text{Hz}$ and wavelength $0.5\\ \\text{m}$.",
          parts: [
            { label: "a", prompt: "Calculate the wave speed.", marks: 3 },
            {
              label: "b",
              prompt: "Calculate the period of the wave.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State what happens to the speed if the frequency is halved but the wavelength is unchanged.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave eq",
                statement: "v = fλ; T = 1/f; v ∝ f when λ fixed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "v = fλ = 4 × 0.5.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 2 m/s.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "T = 1/f = 1/4.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 0.25 s.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "v = fλ, λ constant → v halves.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "New speed = 1 m/s.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) 2 m/s (b) 0.25 s (c) speed halves to 1 m/s",
            commonErrors: ["In (c) saying speed unchanged — v = fλ."],
          },
        },
      ],
    },
    {
      id: "olphys-u4-wave-behaviour",
      title: "Reflection, refraction and diffraction",
      skill:
        "Describe and explain wave reflection, refraction and diffraction.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 40,
              caption: "Reflection follows the laws of reflection.",
            }),
            body: "Angle of incidence = angle of reflection (measured from normal). Applies to light and sound.",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 30,
              caption: "Refraction changes direction at a boundary.",
            }),
            body: "Wave changes speed entering different medium → bends (changes direction). Light slows in denser medium → bends toward normal entering glass/water.",
          },
          {
            heading: "Diffraction",
            figure: diffractionFigure({
              caption: "Waves spread after passing through a gap.",
            }),
            body: "Waves spread out when passing through gap or around obstacle — more when gap ≈ wavelength. Explains why we hear around corners but can't see around them.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 35,
            caption: "Ray bends towards normal in glass.",
          }),
          problem: "Why does light bend when entering glass?",
          solution:
            "Light slows in glass → refraction bends it toward the normal.",
        },
      },
      questions: [
        {
          id: "olphys-u4-wave-behaviour-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the law of reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Angle of incidence > reflection" },
              { id: "b", text: "Angle of incidence = angle of reflection" },
              { id: "c", text: "Reflection depends on colour" },
              { id: "d", text: "All waves reflect equally" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "i = r (from normal).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "i = r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Angle of incidence = angle of reflection",
            commonErrors: ["Measured from surface not normal."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define diffraction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffraction",
                statement: "Waves spread out through gaps/around obstacles.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The spreading out of waves when they pass through a gap or around an obstacle.",
            commonErrors: ["Confusing with refraction."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why sound is heard around corners but light is not.",
          figure: diffractionFigure({
            caption:
              "Sound spreads around obstacles; light does not noticeably diffract.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffraction",
                statement: "More diffraction when λ ≈ gap size.",
              },
            ],
            steps: [
              {
                reasoning: "Sound wavelength ~1m comparable to doorways.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Light wavelength tiny vs gaps.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sound diffracts significantly, light doesn't.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Sound wavelengths (~1 m) are similar to doorway sizes so they diffract significantly around corners; light wavelengths are microscopic so they barely diffract — can't see around corners.",
            commonErrors: [
              "Saying 'sound travels through walls' — it's diffraction.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the three wave behaviours: reflection, refraction and diffraction.",
          parts: [
            {
              label: "a",
              prompt: "Define reflection and state the law.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Define refraction and explain the cause.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Define diffraction and give a factor affecting it.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Wave behaviours",
                statement:
                  "Reflection i=r; refraction speed change; diffraction gap spreading.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Bouncing back.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "i = r from normal.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Bending at boundary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Due to speed change.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Spreading through gap.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More when λ≈gap.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) bounce back, i=r (b) bend, speed change (c) spread, λ≈gap",
            commonErrors: [
              "In (b) saying 'reflection causes refraction' — different phenomena.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the law of reflection, both angles are measured from which line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mirror surface" },
              { id: "b", text: "The incident ray" },
              { id: "c", text: "The normal" },
              { id: "d", text: "The reflected ray" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "Angles measured from the normal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "i, r \\text{ from normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** The normal",
            commonErrors: ["Measuring from the surface."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State what happens to the direction of a light ray when it enters a denser medium such as glass.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement:
                  "Light slows in denser medium and bends toward the normal.",
              },
            ],
            steps: [
              {
                reasoning: "Light slows down in glass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It bends toward the normal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The light ray slows down and bends toward the normal as it enters the denser medium.",
            commonErrors: ["Saying it bends away from the normal."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the cause of refraction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The wave gains energy in the new medium" },
              { id: "b", text: "The wave changes speed in the new medium" },
              { id: "c", text: "The wavelength becomes zero" },
              { id: "d", text: "The wave is absorbed at the boundary" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction cause",
                statement: "Speed change at boundary causes bending.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v_{\\text{changes}} \\Rightarrow \\text{bend}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** The wave changes speed in the new medium",
            commonErrors: ["Saying reflection causes it."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ray of light strikes a mirror at an angle of incidence of $35^\\circ$. Calculate the angle of reflection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "law", name: "Reflection", statement: "i = r." },
            ],
            steps: [
              {
                reasoning: "Apply i = r.",
                working: "r = i = 35^\\circ",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "35°",
            commonErrors: [
              "Subtracting from 90° — angles are from the normal, not the surface.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a wave diffracts more when passing through a gap that is similar in size to its wavelength.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffraction",
                statement: "Diffraction greatest when gap ≈ wavelength.",
              },
            ],
            steps: [
              {
                reasoning: "State the condition λ ≈ gap.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each part of wavefront acts as source.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude maximum spreading.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When the gap width is similar to the wavelength, each section of the wavefront spreads out significantly, so the wave diffracts the most — maximum spreading into the region behind the gap.",
            commonErrors: [
              "Saying smaller gaps always give more diffraction regardless of wavelength.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which wave behaviour causes a pencil to appear bent when viewed through a glass of water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dispersion" },
              { id: "b", text: "Diffraction" },
              { id: "c", text: "Reflection" },
              { id: "d", text: "Refraction" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement: "Bending due to speed change at boundary.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bend} = \\text{refraction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Refraction",
            commonErrors: ["Choosing diffraction."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ray of light hits a plane mirror. The angle between the incident ray and the mirror surface is $60^\\circ$. Calculate the angle of incidence.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement:
                  "Angles measured from normal; 90° − angle to surface.",
              },
            ],
            steps: [
              {
                reasoning: "Angle to normal = 90° − 60°.",
                working: "i = 90^\\circ - 60^\\circ",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "30°",
            commonErrors: ["Using 60° directly as angle of incidence."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about diffraction is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It happens when waves pass through gaps or around obstacles",
              },
              { id: "b", text: "It requires waves to change speed" },
              { id: "c", text: "It only happens to light waves" },
              {
                id: "d",
                text: "It only happens when the gap is much larger than the wavelength",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffraction",
                statement: "Spreading through gaps/around obstacles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{diffraction} = \\text{spreading}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It happens when waves pass through gaps or around obstacles",
            commonErrors: ["Confusing diffraction with refraction."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student observes that radio waves bend around tall buildings but light waves do not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffraction",
                statement: "More diffraction when λ ≈ obstacle size.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radio wavelengths are metres — comparable to buildings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Light wavelengths are ~10⁻⁷ m — tiny vs buildings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Radio diffracts strongly, light negligibly.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Radio waves have wavelengths of metres, similar to building sizes, so they diffract significantly around buildings; light wavelengths are about $10^{-7}$ m, far smaller than buildings, so diffraction is negligible.",
            commonErrors: ["Saying radio waves 'pass through' buildings."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q14",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A light ray travels from air into a glass block and emerges into air again.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe what happens to the ray at the air–glass boundary.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe what happens at the glass–air boundary.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "State the overall effect on the direction of the emergent ray compared with the incident ray.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement:
                  "Bends toward normal entering denser medium, away leaving.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Slows in glass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Bends toward normal.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Speeds up leaving glass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Bends away from normal.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Emergent ray parallel to incident.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "But displaced sideways.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "(a) slows and bends toward normal (b) speeds up and bends away from normal (c) emergent ray is parallel to incident ray but displaced",
            commonErrors: [
              "Saying emergent ray is bent at a different angle to incident.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why echoes are examples of reflection and why they are heard after the original sound.",
          figure: echoFigure({
            distance: 50,
            speed: 340,
            time: 0.3,
            caption: "Echoes are reflected sound.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "Sound reflects off surfaces with i = r.",
              },
            ],
            steps: [
              {
                reasoning: "Sound reflects from hard surfaces.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Takes time to travel to surface and back.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Arrives later → heard as echo.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sound reflects off hard surfaces (i = r); the reflected sound travels an extra distance to the surface and back, so it arrives later and is heard as an echo.",
            commonErrors: ["Saying echoes are caused by diffraction."],
          },
        },
        {
          id: "olphys-u4-wave-behaviour-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Waves pass through a narrow slit of width $1\\ \\text{m}$. Sound of wavelength $0.5\\ \\text{m}$ and light of wavelength $5 \\times 10^{-7}\\ \\text{m}$ both reach the slit.",
          parts: [
            {
              label: "a",
              prompt:
                "State what happens to the sound wave as it passes the slit.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State what happens to the light wave as it passes the slit.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain the difference in terms of wavelength and gap size.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffraction",
                statement: "Significant when λ ≈ gap width.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sound λ = 0.5 m, gap = 1 m — comparable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Sound diffracts/spreads significantly.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Light λ tiny vs 1 m gap.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Light travels almost straight through.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Diffraction depends on λ/gap ratio.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sound λ ≈ gap; light λ << gap.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) sound diffracts and spreads out (λ comparable to gap) (b) light passes through almost straight (λ << gap) (c) diffraction is significant only when wavelength ≈ gap size",
            commonErrors: ["Saying both waves diffract equally."],
          },
        },
        {
          id: "cieolp-u4-wave-behaviour-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a wave passing through a narrow gap. (a) State what is meant by diffraction. (b) Explain why the wavelength affects the amount of spreading. (c) State one condition for maximum diffraction.",
          figure: diffractionFigure({
            caption: "Gap width is comparable with λ.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffraction",
                statement:
                  "Waves spread out after passing through a gap or around an obstacle.",
              },
            ],
            steps: [
              { reasoning: "Define diffraction.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Explain that spreading is greatest when gap width ≈ wavelength.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State maximum diffraction when aperture ≈ λ.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Diffraction is spreading through a gap; maximum when gap ≈ λ.",
            commonErrors: ["Confusing diffraction with refraction."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u4-waves-notes",
      title: "Waves — revision notes",
      summary:
        "v=fλ, transverse/longitudinal, reflection i=r, refraction, diffraction.",
      sections: [
        {
          heading: "Key facts",
          body: "v=fλ, T=1/f. Transverse ⊥ (light), longitudinal ∥ (sound). Reflection: i=r. Refraction: speed change → bend. Diffraction: gap spreading, more when λ≈gap.",
        },
        {
          heading: "Exam technique",
          body: "- Sound diffracts (λ~m), light doesn't (λ~nm).\n- Always measure angles from normal.",
        },
      ],
    },
  ],
};

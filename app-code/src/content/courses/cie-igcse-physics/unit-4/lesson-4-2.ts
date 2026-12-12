import type { Lesson } from "../../../types.ts";
import {
  echoFigure,
  longitudinalWaveFigure,
  transverseWaveFigure,
  emSpectrumFigure,
  graphFigure,
} from "../figures.ts";

export const lessonp42: Lesson = {
  id: "ciep-u4-lesson-4-2",
  code: "4-2",
  title: "Sound Waves",
  goal: "I CAN explain sound production, transmission and properties of sound waves.",
  standards: ["0655 4.2"],
  vocabulary: [
    {
      term: "Sound",
      definition: "Longitudinal wave produced by vibrating objects.",
    },
    {
      term: "Vibration",
      definition: "Rapid back-and-forth motion producing sound.",
    },
    {
      term: "Frequency",
      definition: "Number of oscillations per second (Hz) — determines pitch.",
    },
    {
      term: "Amplitude",
      definition: "Maximum displacement — determines loudness.",
    },
    { term: "Ultrasound", definition: "Sound above human hearing (>20 kHz)." },
    { term: "Echo", definition: "Reflected sound wave." },
    {
      term: "Sonar",
      definition: "Sound navigation and ranging — uses echoes.",
    },
    {
      term: "Compression",
      definition: "High-pressure region in longitudinal wave.",
    },
  ],
  concepts: [
    {
      id: "ciep-u4-sound",
      title: "Sound waves",
      skill: "Explain sound production, transmission and properties.",
      lesson: {
        sections: [
          {
            heading: "Production",
            figure: longitudinalWaveFigure({
              caption:
                "Sound is produced by vibrating sources — longitudinal pressure waves in air.",
            }),
            body: "Sound produced by **vibrating objects** — guitar strings, vocal cords, speaker cone.\n\nVibration → compressions and rarefactions in air → longitudinal wave travels.",
          },
          {
            heading: "Properties",
            figure: transverseWaveFigure({
              wavelength: 4,
              caption:
                "Sound shares wave properties: reflection, refraction, diffraction — plus pitch/loudness.",
            }),
            body: "- **Pitch**: frequency (higher freq = higher pitch)\n- **Loudness**: amplitude (larger amplitude = louder)\n- **Speed**: ~330 m/s in air, faster in solids/liquids\n- Needs medium — cannot travel in vacuum",
          },
          {
            heading: "Ultrasound and echoes",
            figure: echoFigure({
              caption: "$d = vt/2$ — the echo travels to the wall and back.",
            }),
            body: "Ultrasound (>20 kHz) used for:\n- Medical imaging (pregnancy scans)\n- Sonar (ships, bats)\n- Cleaning delicate objects\n\nEcho: sound reflected from surface. Distance = (speed × time)/2.",
          },
        ],
        keyFormulas: [
          { name: "Echo distance", statement: "$d = \\dfrac{v \\times t}{2}$" },
          { name: "Wave speed", statement: "$v = f \\times \\lambda$" },
        ],
        workedExample: {
          problem:
            "Echo returns after 0.4 s. Speed of sound = 330 m/s. Distance to wall?",
          figure: echoFigure({
            caption:
              "Round trip time 0.4 s → one-way distance $d = 330 \\times 0.2$ = 66 m.",
          }),
          solution: "d = (330 × 0.4)/2 = 132/2 = 66 m.",
        },
      },
      questions: [
        {
          id: "ciep-u4-sound-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What produces sound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Static electricity" },
              { id: "b", text: "Vibrating objects" },
              { id: "c", text: "Light" },
              { id: "d", text: "Heat" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound",
                statement: "Vibration produces sound.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{vibration} \\to \\text{sound}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Vibrating objects",
            commonErrors: ["Sound needs vibration not heat."],
          },
        },
        {
          id: "ciep-u4-sound-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What determines the pitch of a sound?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pitch",
                statement: "Higher frequency = higher pitch.",
              },
            ],
            steps: [
              {
                reasoning: "Frequency determines pitch.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Frequency — higher frequency gives higher pitch.",
            commonErrors: ["Confusing with amplitude (loudness)."],
          },
        },
        {
          id: "ciep-u4-sound-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An echo returns after 0.5 s. Speed of sound 340 m/s. Calculate distance to reflecting surface.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Echo", statement: "d = vt/2." },
            ],
            steps: [
              { reasoning: "d = (340 × 0.5)/2.", marks: 1, markCode: "M" },
              { reasoning: "= 170/2.", marks: 1, markCode: "M" },
              { reasoning: "= 85 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "85 m",
            commonErrors: ["Forgetting to halve for round trip."],
          },
        },
        {
          id: "ciep-u4-sound-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain properties and uses of sound waves.",
          parts: [
            { label: "a", prompt: "How is sound produced?", marks: 3 },
            {
              label: "b",
              prompt: "What determines pitch and loudness?",
              marks: 3,
            },
            { label: "c", prompt: "Give two uses of ultrasound.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound",
                statement:
                  "Vibration; freq→pitch, amp→loudness; ultrasound uses.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Vibrating object.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Compressional wave.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Pitch=frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Loudness=amplitude.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Medical imaging.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sonar/cleaning.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) vibration→compressions (b) pitch=freq, loudness=amp (c) imaging, sonar",
            commonErrors: ["In (b) swapping pitch/loudness factors."],
          },
        },
        {
          id: "ciep-u4-sound-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The pitch of a sound is determined by its:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed" },
              { id: "b", text: "Amplitude" },
              { id: "c", text: "Wavelength only" },
              { id: "d", text: "Frequency" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pitch",
                statement: "Higher frequency = higher pitch.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pitch} \\propto f",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Frequency",
            commonErrors: ["Confusing pitch with loudness (amplitude)."],
          },
        },
        {
          id: "ciep-u4-sound-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The loudness of a sound is determined by its:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Period" },
              { id: "b", text: "Frequency" },
              { id: "c", text: "Wavelength" },
              { id: "d", text: "Amplitude" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Loudness",
                statement: "Larger amplitude = louder sound.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{loudness} \\propto A",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Amplitude",
            commonErrors: ["Confusing loudness with pitch."],
          },
        },
        {
          id: "ciep-u4-sound-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "An echo returns from a wall after 0.6 s. The speed of sound is 340 m/s. Calculate the distance to the wall.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 102, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Echo", statement: "d = vt/2." },
            ],
            steps: [
              {
                reasoning: "d = (340 × 0.6)/2.",
                working: "d = \\frac{340 \\times 0.6}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 204/2 = 102 m.", marks: 1, markCode: "A" },
              {
                reasoning: "Halved for round trip; unit m.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "102 m",
            commonErrors: ["Forgetting to halve the total distance."],
          },
        },
        {
          id: "ciep-u4-sound-q8",
          difficulty: "core",
          totalMarks: 3,
          stem: "A sound wave has frequency 200 Hz and travels at 340 m/s. Calculate its wavelength.",
          response: {
            type: "numeric",
            parts: [{ label: "Wavelength", answer: 1.7, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              {
                reasoning: "λ = 340/200.",
                working: "\\lambda = \\frac{340}{200}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.7 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "1.7 m",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u4-sound-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Sound with a frequency above which value is called ultrasound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "20 kHz" },
              { id: "b", text: "20 Hz" },
              { id: "c", text: "20 MHz" },
              { id: "d", text: "200 Hz" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ultrasound",
                statement: "Above human hearing range, >20 kHz.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "f > 20\\ \\text{kHz}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 20 kHz",
            commonErrors: ["Confusing with infrasonic (below hearing)."],
          },
        },
        {
          id: "ciep-u4-sound-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why sound cannot travel through a vacuum.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound",
                statement: "Needs a medium of particles to transmit.",
              },
            ],
            steps: [
              {
                reasoning: "Sound is a mechanical wave.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vacuum has no particles to vibrate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Therefore no compressions/rarefactions can form.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sound is a longitudinal mechanical wave needing particles to vibrate; a vacuum contains no particles, so compressions and rarefactions cannot form and sound cannot travel.",
            commonErrors: [
              "Saying sound is 'absorbed' by vacuum rather than needs a medium.",
            ],
          },
        },
        {
          id: "ciep-u4-sound-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In which medium does sound travel fastest?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air" },
              { id: "b", text: "Vacuum" },
              { id: "c", text: "Steel" },
              { id: "d", text: "Water" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sound speed",
                statement: "Solids > liquids > gases.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{steel} \\sim 5000\\ \\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Steel",
            commonErrors: ["Thinking air is fastest because we hear it there."],
          },
        },
        {
          id: "ciep-u4-sound-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ship uses sonar and receives an echo from the seabed after 3.0 s. The speed of sound in sea water is 1500 m/s. Calculate the depth of the seabed.",
          response: {
            type: "numeric",
            parts: [{ label: "Depth", answer: 2250, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Echo", statement: "d = vt/2." },
            ],
            steps: [
              {
                reasoning: "Total distance = v × t = 1500 × 3 = 4500 m.",
                working: "1500 \\times 3 = 4500",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve for one-way distance.",
                working: "\\frac{4500}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2250 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2250 m",
            commonErrors: ["Answering 4500 m — forgetting the echo returns."],
          },
        },
        {
          id: "ciep-u4-sound-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Sound travels at 340 m/s in air. How far does it travel in 2.5 s?",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 850, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Speed", statement: "d = vt." },
            ],
            steps: [
              {
                reasoning: "d = 340 × 2.5 = 850 m.",
                working: "340 \\times 2.5 = 850",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Unit m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "850 m",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u4-sound-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a use of ultrasound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cooking food in a microwave" },
              { id: "b", text: "Medical imaging of a foetus" },
              { id: "c", text: "Heating with infrared" },
              { id: "d", text: "Broadcasting radio" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ultrasound",
                statement: "Medical scans, sonar, cleaning.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ultrasound imaging}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Medical imaging of a foetus",
            commonErrors: ["Microwaves are EM waves, not ultrasound."],
          },
        },
        {
          id: "ciep-u4-sound-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Define an echo.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Echo",
                statement: "Reflected sound wave.",
              },
            ],
            steps: [
              {
                reasoning: "Sound reflected from surface.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Returns to source.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "An echo is a sound wave that is reflected from a surface and returns to the listener.",
            commonErrors: ["Confusing echo with refraction of sound."],
          },
        },
        {
          id: "ciep-u4-sound-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a longitudinal sound wave, a compression is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A high-pressure region" },
              { id: "b", text: "A point of zero displacement" },
              { id: "c", text: "The equilibrium position" },
              { id: "d", text: "A low-pressure region" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compression",
                statement: "High-pressure region.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{compression} = \\text{high pressure}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A high-pressure region",
            commonErrors: ["Confusing compression with rarefaction."],
          },
        },
      ],
    },
    {
      id: "ciep-u4-wave-calculations",
      title: "Wave properties and calculations",
      skill: "Apply wave equation and describe wave behaviour.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            figure: graphFigure({
              x: [0, 8],
              y: [0, 40],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 10],
                    [8, 30],
                  ],
                  color: "#2563eb",
                },
              ],
              caption:
                "$v = f\\lambda$ applies to **all** waves, sound and EM alike.",
            }),
            body: "**v = fλ** — wave speed = frequency × wavelength.\n\n- v in m/s, f in Hz, λ in m\n- Same wave: if f increases, λ decreases (v constant in same medium)",
          },
          {
            heading: "Wave behaviour",
            figure: transverseWaveFigure({
              caption:
                "All waves reflect, refract and diffract — behaviour depends on wavelength vs obstacle size.",
            }),
            body: "- **Reflection**: bounce off surface (echo, mirror)\n- **Refraction**: bend entering different medium (speed change)\n- **Diffraction**: spread through gap/wavelength comparable",
          },
          {
            heading: "Electromagnetic waves",
            figure: emSpectrumFigure(),
            body: "Light, radio, X-rays — travel through vacuum at 3×10⁸ m/s.\n\nSpectrum: radio → microwave → infrared → visible → UV → X-ray → gamma.",
          },
        ],
        keyFormulas: [{ name: "Wave equation", statement: "$v = f \\lambda$" }],
        workedExample: {
          problem:
            "A wave has frequency 500 Hz and wavelength 0.68 m. Find speed.",
          figure: transverseWaveFigure({
            wavelength: 0.68,
            caption: "$v = f\\lambda = 500 \\times 0.68 = 340$ m/s.",
          }),
          solution: "v = fλ = 500 × 0.68 = 340 m/s (speed of sound in air).",
        },
      },
      questions: [
        {
          id: "ciep-u4-wave-calculations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the wave equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = f + λ" },
              { id: "b", text: "v = fλ" },
              { id: "c", text: "v = f/λ" },
              { id: "d", text: "v = f²λ" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v = f\\lambda",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** v = fλ",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate wave speed if f = 1000 Hz and λ = 0.34 m.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "v = 1000 × 0.34.",
                working: "1000 \\times 0.34",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 340 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "340 m/s",
            commonErrors: ["Unit errors — Hz×m = m/s."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sound wave has speed 340 m/s and frequency 680 Hz. Find wavelength.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              { reasoning: "λ = 340/680.", marks: 1, markCode: "M" },
              { reasoning: "= 0.5 m.", marks: 1, markCode: "A" },
              { reasoning: "Correct.", marks: 1, markCode: "B" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "0.5 m",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Apply the wave equation and describe wave behaviours.",
          parts: [
            { label: "a", prompt: "v=fλ calculation.", marks: 3 },
            { label: "b", prompt: "Describe reflection.", marks: 3 },
            {
              label: "c",
              prompt: "Describe refraction and diffraction.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave",
                statement: "v=fλ; reflection/refraction/diffraction.",
              },
            ],
            steps: [
              { part: "a", reasoning: "v=fλ.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Correct calc.",
                marks: 1,
                markCode: "A",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "Bounce off surface.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Angle in=angle out.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Refraction: bend at boundary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Diffraction: spread through gap.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) v=fλ (b) reflection (c) refraction/diffraction",
            commonErrors: ["In (c) confusing refraction with diffraction."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Rearranging $v = f\\lambda$ to find frequency gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f = v\\lambda$" },
              { id: "b", text: "$f = v + \\lambda$" },
              { id: "c", text: "$f = \\dfrac{v}{\\lambda}$" },
              { id: "d", text: "$f = \\dfrac{\\lambda}{v}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave",
                statement: "$f = \\dfrac{v}{\\lambda}$",
              },
            ],
            steps: [
              {
                reasoning: "Divide both sides by λ.",
                working: "f = \\frac{v}{\\lambda}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $f = \\dfrac{v}{\\lambda}$",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A sound wave travels at $340\\ \\text{m/s}$ with a frequency of $1700\\ \\text{Hz}$. Calculate its wavelength.",
          response: {
            type: "numeric",
            parts: [{ label: "Wavelength", answer: 0.2, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              {
                reasoning: "λ = v/f = 340/1700.",
                working: "\\lambda = \\frac{340}{1700}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.2 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "0.2 m",
            commonErrors: ["Multiplying v and f instead of dividing."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When light passes from air into glass, its speed…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "decreases" },
              { id: "b", text: "increases" },
              { id: "c", text: "becomes zero" },
              { id: "d", text: "stays the same" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement:
                  "Speed changes entering a new medium; frequency stays constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v_{\\text{glass}} < v_{\\text{air}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** decreases",
            commonErrors: ["Thinking light always travels at the same speed."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An electromagnetic wave in a vacuum has wavelength $0.02\\ \\text{m}$ and travels at $3.0 \\times 10^{8}\\ \\text{m/s}$. Calculate its frequency.",
          response: {
            type: "numeric",
            parts: [{ label: "Frequency", answer: 15000000000, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave",
                statement:
                  "$f = \\dfrac{v}{\\lambda}$; $v = c = 3 \\times 10^{8}\\ \\text{m/s}$ in vacuum.",
              },
            ],
            steps: [
              {
                reasoning: "f = v/λ = $3.0 \\times 10^{8} / 0.02$.",
                working: "f = \\frac{3.0 \\times 10^{8}}{0.02}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= $1.5 \\times 10^{10}$ Hz.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Unit Hz.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "$1.5 \\times 10^{10}$ Hz",
            commonErrors: [
              "Forgetting that EM waves all travel at $3 \\times 10^{8}\\ \\text{m/s}$ in a vacuum.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain what happens to a wave when it passes from one medium into a different medium, in terms of its speed, wavelength and frequency.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement:
                  "Speed changes → wavelength changes; frequency stays the same.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wave speed changes because the new medium has different properties.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Frequency stays constant — set by the source.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since v = fλ and v and f determine λ, wavelength changes proportionally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "If speed decreases, wavelength decreases (and direction may change — refraction).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The wave's speed changes in the new medium; frequency stays constant; wavelength changes so that v = fλ still holds, and the wave may change direction (refraction).",
            commonErrors: [
              "Claiming frequency changes when the wave enters a new medium.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Diffraction of a wave through a gap is greatest when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the wave has zero amplitude" },
              {
                id: "b",
                text: "the gap width is about the same as the wavelength",
              },
              { id: "c", text: "the gap is much larger than the wavelength" },
              { id: "d", text: "the wave is travelling in a vacuum" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diffraction",
                statement: "Greatest when gap ≈ wavelength.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{gap} \\approx \\lambda",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** the gap width is about the same as the wavelength",
            commonErrors: [
              "Thinking diffraction only happens through tiny gaps.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which electromagnetic wave has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radio waves" },
              { id: "b", text: "Gamma rays" },
              { id: "c", text: "Visible light" },
              { id: "d", text: "X-rays" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM spectrum",
                statement:
                  "Radio → microwave → IR → visible → UV → X-ray → gamma (wavelength decreases).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\lambda_{\\text{radio}} \\text{ largest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Radio waves",
            commonErrors: ["Reversing the spectrum order."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has a period of $0.002\\ \\text{s}$. Calculate its frequency.",
          response: {
            type: "numeric",
            parts: [{ label: "Frequency", answer: 500, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Frequency",
                statement: "$f = \\dfrac{1}{T}$",
              },
            ],
            steps: [
              {
                reasoning: "f = 1/T = 1/0.002.",
                working: "f = \\frac{1}{0.002}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 Hz.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "500 Hz",
            commonErrors: [
              "Multiplying by period instead of taking reciprocal.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A wave keeps the same speed in a medium but its frequency doubles. Its wavelength…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "stays the same" },
              { id: "b", text: "becomes zero" },
              { id: "c", text: "doubles" },
              { id: "d", text: "halves" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave",
                statement:
                  "$\\lambda = \\dfrac{v}{f}$ — v constant, f doubles → λ halves.",
              },
            ],
            steps: [
              {
                reasoning: "Apply v = fλ.",
                working:
                  "f \\uparrow 2\\times \\Rightarrow \\lambda \\downarrow 2\\times",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** halves",
            commonErrors: ["Thinking wavelength follows frequency directly."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q14",
          difficulty: "core",
          totalMarks: 3,
          stem: "Sound travels at $5000\\ \\text{m/s}$ in steel. A sound wave in steel has frequency $2500\\ \\text{Hz}$. Calculate its wavelength.",
          response: {
            type: "numeric",
            parts: [{ label: "Wavelength", answer: 2, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              {
                reasoning: "λ = v/f = 5000/2500.",
                working: "\\lambda = \\frac{5000}{2500}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m.", marks: 1, markCode: "A" },
              { reasoning: "Unit m.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "2 m",
            commonErrors: ["Using the speed of sound in air instead of steel."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When a wave is reflected, the angle of reflection is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "always 90°" },
              { id: "b", text: "half the angle of incidence" },
              { id: "c", text: "zero" },
              { id: "d", text: "equal to the angle of incidence" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reflection",
                statement: "Angle of incidence = angle of reflection.",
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
            finalAnswer: "**(d)** equal to the angle of incidence",
            commonErrors: ["Confusing reflection with refraction."],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "All electromagnetic waves travel at $3 \\times 10^{8}\\ \\text{m/s}$ in a vacuum, but sound waves travel at different speeds in air, water and steel. Explain this difference.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Waves",
                statement:
                  "EM = electromagnetic (no medium); sound = mechanical (needs medium).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Electromagnetic waves do not need a medium — they are self-propagating fields.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All EM waves therefore have the same speed $c$ in a vacuum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sound is a mechanical wave — it travels by particles vibrating and colliding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Particle spacing/bonding differs between air, water and steel, so sound speed differs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "EM waves need no medium and all travel at $3 \\times 10^{8}\\ \\text{m/s}$ in a vacuum; sound needs a medium and its speed depends on how easily particles in that medium transmit vibrations.",
            commonErrors: [
              "Saying light slows down in a vacuum or that sound can travel through space.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-calculations-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The echo diagram shows a ship sending a sonar pulse to the seabed and receiving the echo 0.8 s later. The speed of sound in water is 1500 m/s. (a) Calculate the depth of the seabed below the ship. (b) State why the pulse travels twice the depth.",
          figure: echoFigure({
            caption:
              "Pulse goes down $d$, reflects, returns up $d$ — total path $2d$.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "Depth", answer: 600, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Echo ranging",
                statement: "$d = vt/2$ — divide by 2 for the return journey.",
              },
            ],
            steps: [
              {
                reasoning: "Total distance = speed × time = 1500 × 0.8.",
                working: "d_{total} = 1500 \\times 0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1200 m travelled there and back.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Depth = 1200/2 = 600 m.",
                working: "d = \\frac{1200}{2}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 600 m (b) the pulse travels down to the seabed and back up to the ship",
            commonErrors: [
              "Forgetting to halve — 1200 m is the round-trip distance.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u4-sound-notes",
      title: "Sound and wave properties — revision notes",
      summary: "Sound=vibration, pitch=freq, loudness=amp, v=fλ.",
      sections: [
        {
          heading: "Key facts",
          body: "Sound=longitudinal from vibration. Pitch=frequency, loudness=amplitude. v=fλ universal. Echo distance=vt/2. Ultrasound>20kHz.",
        },
        {
          heading: "Exam technique",
          body: "- v=fλ rearrange for any variable.\n- Echo: halve total distance.\n- EM waves: same speed all frequencies.",
        },
      ],
    },
  ],
};

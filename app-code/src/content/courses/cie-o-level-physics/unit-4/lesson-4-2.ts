import type { Lesson } from "../../../types.ts";
import {
  echoFigure,
  longitudinalWaveFigure,
  refractionFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lessonp42: Lesson = {
  id: "olphys-u4-lesson-4-2",
  code: "4-2",
  title: "Sound Waves",
  goal: "I CAN explain sound production, transmission and properties of sound waves.",
  standards: ["5054 4.2"],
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
      id: "olphys-u4-sound",
      title: "Sound waves",
      skill: "Explain sound production, transmission and properties.",
      lesson: {
        sections: [
          {
            heading: "Production",
            figure: longitudinalWaveFigure({
              caption: "Sound is produced by vibrating sources.",
            }),
            body: "Sound produced by **vibrating objects** — guitar strings, vocal cords, speaker cone.\n\nVibration → compressions and rarefactions in air → longitudinal wave travels.",
          },
          {
            heading: "Properties",
            figure: transverseWaveFigure({
              caption:
                "Frequency determines pitch; amplitude determines loudness.",
            }),
            body: "- **Pitch**: frequency (higher freq = higher pitch)\n- **Loudness**: amplitude (larger amplitude = louder)\n- **Speed**: ~330 m/s in air, faster in solids/liquids\n- Needs medium — cannot travel in vacuum",
          },
          {
            heading: "Ultrasound and echoes",
            figure: echoFigure({
              distance: 66,
              speed: 330,
              time: 0.4,
              caption: "Ultrasound echoes locate objects.",
            }),
            body: "Ultrasound (>20 kHz) used for:\n- Medical imaging (pregnancy scans)\n- Sonar (ships, bats)\n- Cleaning delicate objects\n\nEcho: sound reflected from surface. Distance = (speed × time)/2.",
          },
        ],
        keyFormulas: [
          { name: "Echo distance", statement: "$d = \\dfrac{v \\times t}{2}$" },
          { name: "Wave speed", statement: "$v = f \\times \\lambda$" },
        ],
        workedExample: {
          figure: echoFigure({
            distance: 66,
            speed: 330,
            time: 0.4,
            caption: "d = vt/2.",
          }),
          problem:
            "Echo returns after 0.4 s. Speed of sound = 330 m/s. Distance to wall?",
          solution: "d = (330 × 0.4)/2 = 132/2 = 66 m.",
        },
      },
      questions: [
        {
          id: "olphys-u4-sound-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What produces sound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Light" },
              { id: "b", text: "Static electricity" },
              { id: "c", text: "Vibrating objects" },
              { id: "d", text: "Heat" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Vibrating objects",
            commonErrors: ["Sound needs vibration not heat."],
          },
        },
        {
          id: "olphys-u4-sound-q2",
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
          id: "olphys-u4-sound-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An echo returns after 0.5 s. Speed of sound 340 m/s. Calculate distance to reflecting surface.",
          figure: echoFigure({
            distance: 66,
            speed: 340,
            time: 0.39,
            caption: "Echo returns after 0.5 s.",
          }),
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
          id: "olphys-u4-sound-q4",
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
          id: "olphys-u4-sound-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What determines the loudness of a sound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its wavelength" },
              { id: "b", text: "Its amplitude" },
              { id: "c", text: "Its frequency" },
              { id: "d", text: "Its speed" },
            ],
            correctChoiceId: "b",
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
                working: "\\text{loudness} \\propto \\text{amplitude}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Its amplitude",
            commonErrors: ["Confusing loudness with pitch."],
          },
        },
        {
          id: "olphys-u4-sound-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is ultrasound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sound above 20 kHz" },
              { id: "b", text: "Silent sound waves" },
              { id: "c", text: "Sound in a vacuum" },
              { id: "d", text: "Sound below 20 Hz" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ultrasound",
                statement: "Sound above human hearing range (>20 kHz).",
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
            finalAnswer: "**(a)** Sound above 20 kHz",
            commonErrors: ["Confusing with infrasound."],
          },
        },
        {
          id: "olphys-u4-sound-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Define an echo.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Echo",
                statement: "Reflected sound heard after original.",
              },
            ],
            steps: [
              {
                reasoning: "Sound reflected from surface.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Heard later as echo.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "An echo is sound that has been reflected from a surface and is heard after the original sound.",
            commonErrors: [
              "Saying echo is a new sound produced by the surface.",
            ],
          },
        },
        {
          id: "olphys-u4-sound-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ringing bell is placed inside a jar and the air is pumped out. Explain what happens to the sound heard.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound medium",
                statement: "Sound needs particles to transmit vibrations.",
              },
            ],
            steps: [
              { reasoning: "Bell still vibrates.", marks: 1, markCode: "M" },
              {
                reasoning: "No air particles → sound cannot travel out.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The bell keeps vibrating, but as the air is removed there are no particles to carry the compressions and rarefactions, so the sound fades and finally cannot be heard.",
            commonErrors: ["Saying the bell stops vibrating."],
          },
        },
        {
          id: "olphys-u4-sound-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "An echo returns to a ship after $0.8\\ \\text{s}$. The speed of sound in air is $340\\ \\text{m/s}$. Calculate the distance to the reflecting surface.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Echo distance",
                statement: "d = vt/2.",
              },
            ],
            steps: [
              {
                reasoning: "Total distance = v × t = 340 × 0.8.",
                working: "340 \\times 0.8 = 272 \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve for one-way distance.",
                working: "d = \\frac{272}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 136 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "136 m",
            commonErrors: ["Forgetting to divide by 2 for the round trip."],
          },
        },
        {
          id: "olphys-u4-sound-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between pitch and loudness of sound, stating what determines each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pitch & loudness",
                statement: "Pitch = frequency; loudness = amplitude.",
              },
            ],
            steps: [
              { reasoning: "Pitch defined.", marks: 1, markCode: "M" },
              {
                reasoning: "Determined by frequency.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Loudness defined.", marks: 1, markCode: "M" },
              {
                reasoning: "Determined by amplitude.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pitch is how high or low a sound seems and is determined by frequency (higher frequency = higher pitch); loudness is how loud a sound seems and is determined by amplitude (larger amplitude = louder).",
            commonErrors: ["Swapping the two factors."],
          },
        },
        {
          id: "olphys-u4-sound-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a longitudinal sound wave, what is a compression?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A region of high pressure" },
              { id: "b", text: "A region with no particles" },
              { id: "c", text: "The equilibrium position" },
              { id: "d", text: "A region of low pressure" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compression",
                statement:
                  "Region where particles are crowded — high pressure.",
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
            finalAnswer: "**(a)** A region of high pressure",
            commonErrors: ["Confusing compression with rarefaction."],
          },
        },
        {
          id: "olphys-u4-sound-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does sonar use to detect objects underwater?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Echoes of sound" },
              { id: "b", text: "Reflected light" },
              { id: "c", text: "Radio waves" },
              { id: "d", text: "X-rays" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sonar",
                statement: "Sound navigation and ranging uses echoes.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{sonar} \\to \\text{echoes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Echoes of sound",
            commonErrors: [
              "Saying light, which does not travel well in water.",
            ],
          },
        },
        {
          id: "olphys-u4-sound-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "State two uses of ultrasound in medicine or technology.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ultrasound uses",
                statement: "Imaging, sonar, cleaning.",
              },
            ],
            steps: [
              {
                reasoning: "Medical imaging / pregnancy scan.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second valid use (sonar, cleaning, breaking kidney stones).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Any two of: medical imaging (e.g. scanning a baby before birth), sonar for ships/bats, cleaning delicate objects, breaking up kidney stones.",
            commonErrors: ["Listing uses of audible sound only."],
          },
        },
        {
          id: "olphys-u4-sound-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sound wave has frequency $850\\ \\text{Hz}$ and wavelength $0.4\\ \\text{m}$. Calculate its speed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "v = fλ",
                statement: "v = 850 × 0.4 = 340 m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Apply v = fλ.",
                working: "v = f\\lambda = 850 \\times 0.4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 340 m/s.", marks: 1, markCode: "A" },
              { reasoning: "Correct units.", marks: 1, markCode: "B" },
              { reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "340 m/s",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u4-sound-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A student investigates sound using a loudspeaker and a microphone.",
          parts: [
            {
              label: "a",
              prompt: "Explain how the loudspeaker produces sound.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "State what happens to pitch and loudness if the frequency is increased while amplitude stays the same.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "An echo returns after $0.6\\ \\text{s}$ at $340\\ \\text{m/s}$. Calculate the distance.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound",
                statement: "Vibration; pitch=freq, loudness=amp; d=vt/2.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cone vibrates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Creates compressions/rarefactions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Pitch increases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Loudness unchanged.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "d = (340 × 0.6)/2.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 102 m.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer:
              "(a) cone vibrates → compressions/rarefactions (b) pitch rises, loudness same (c) 102 m",
            commonErrors: ["In (c) forgetting the ÷2 for the return journey."],
          },
        },
        {
          id: "olphys-u4-sound-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why thunder is heard after the lightning flash is seen, even though both are produced at the same time.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Wave speeds",
                statement: "Light ~3×10⁸ m/s; sound ~340 m/s.",
              },
            ],
            steps: [
              {
                reasoning: "Light travels much faster than sound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Flash arrives almost instantly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sound takes seconds → heard later.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Light travels at about $3 \\times 10^8$ m/s while sound travels at about $340$ m/s, so the flash reaches the observer almost instantly while the sound arrives seconds later.",
            commonErrors: ["Saying thunder is produced after lightning."],
          },
        },
      ],
    },
    {
      id: "olphys-u4-wave-calculations",
      title: "Wave properties and calculations",
      skill: "Apply wave equation and describe wave behaviour.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            figure: transverseWaveFigure({
              wavelength: 0.68,
              caption: "v = fλ for wave calculations.",
            }),
            body: "**v = fλ** — wave speed = frequency × wavelength.\n\n- v in m/s, f in Hz, λ in m\n- Same wave: if f increases, λ decreases (v constant in same medium)",
          },
          {
            heading: "Wave behaviour",
            figure: refractionFigure({
              n1: 1,
              n2: 1.33,
              theta1Deg: 40,
              caption: "Sound and light waves can be reflected and refracted.",
            }),
            body: "- **Reflection**: bounce off surface (echo, mirror)\n- **Refraction**: bend entering different medium (speed change)\n- **Diffraction**: spread through gap/wavelength comparable",
          },
          {
            heading: "Electromagnetic waves",
            figure: transverseWaveFigure({
              wavelength: 0.5,
              caption: "Electromagnetic waves do not need a medium.",
            }),
            body: "Light, radio, X-rays — travel through vacuum at 3×10⁸ m/s.\n\nSpectrum: radio → microwave → infrared → visible → UV → X-ray → gamma.",
          },
        ],
        keyFormulas: [{ name: "Wave equation", statement: "$v = f \\lambda$" }],
        workedExample: {
          figure: transverseWaveFigure({
            wavelength: 0.68,
            caption: "v = fλ.",
          }),
          problem:
            "A wave has frequency 500 Hz and wavelength 0.68 m. Find speed.",
          solution: "v = fλ = 500 × 0.68 = 340 m/s (speed of sound in air).",
        },
      },
      questions: [
        {
          id: "olphys-u4-wave-calculations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the wave equation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = f/λ" },
              { id: "b", text: "v = f + λ" },
              { id: "c", text: "v = f²λ" },
              { id: "d", text: "v = fλ" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** v = fλ",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate wave speed if f = 1000 Hz and λ = 0.34 m.",
          figure: transverseWaveFigure({
            wavelength: 0.34,
            caption: "f = 1000 Hz.",
          }),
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
          id: "olphys-u4-wave-calculations-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A sound wave has speed 340 m/s and frequency 680 Hz. Find wavelength.",
          figure: transverseWaveFigure({
            wavelength: 0.5,
            caption: "v = 340 m/s, f = 680 Hz.",
          }),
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
          id: "olphys-u4-wave-calculations-q4",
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
          id: "olphys-u4-wave-calculations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the correct rearrangement of $v = f\\lambda$ for frequency $f$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f = \\dfrac{v}{\\lambda}$" },
              { id: "b", text: "$f = v + \\lambda$" },
              { id: "c", text: "$f = \\dfrac{\\lambda}{v}$" },
              { id: "d", text: "$f = v\\lambda$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "v = fλ → f = v/λ." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "f = \\frac{v}{\\lambda}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $f = \\dfrac{v}{\\lambda}$",
            commonErrors: [
              "Rearranging incorrectly — dividing by λ not multiplying.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Electromagnetic waves travelling through a vacuum do so at",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3 \\times 10^{8}\\ \\text{m/s}$" },
              { id: "b", text: "zero speed" },
              { id: "c", text: "$1500\\ \\text{m/s}$" },
              { id: "d", text: "$340\\ \\text{m/s}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM waves",
                statement: "All EM waves travel at 3×10⁸ m/s in vacuum.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "c = 3 \\times 10^{8}\\ \\text{m/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $3 \\times 10^{8}\\ \\text{m/s}$",
            commonErrors: [
              "Using the speed of sound — that applies to sound waves in air.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has frequency $250\\ \\text{Hz}$ and wavelength $1.36\\ \\text{m}$. Calculate its speed.",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 340, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "v = 250 × 1.36.",
                working: "v = 250 \\times 1.36",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 340 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "340 m/s",
            commonErrors: ["Unit errors — Hz × m = m/s."],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A light wave has frequency $6.0 \\times 10^{14}\\ \\text{Hz}$ and wavelength $5.0 \\times 10^{-7}\\ \\text{m}$. Calculate its speed.",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 3e8, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "v = (6.0×10¹⁴)(5.0×10⁻⁷).",
                working: "v = 6.0 \\times 10^{14} \\times 5.0 \\times 10^{-7}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 3.0×10⁸ m/s.",
                working: "= 3.0 \\times 10^{8}\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3.0 \\times 10^{8}\\ \\text{m/s}$",
            commonErrors: ["Power-of-ten errors when multiplying."],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe what happens to a wave when it passes from air into water (refraction).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement: "Wave bends at boundary when speed changes.",
              },
            ],
            steps: [
              {
                reasoning: "Wave speed changes in the new medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Wave changes direction (bends towards normal entering slower medium).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The wave slows down as it enters water and changes direction, bending towards the normal at the boundary; its frequency stays the same while wavelength and speed change.",
            commonErrors: [
              "Confusing refraction (bending) with reflection (bouncing back).",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Diffraction of waves is greatest when",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the frequency is very high" },
              { id: "b", text: "the wave speed is zero" },
              {
                id: "c",
                text: "the gap is about the same size as the wavelength",
              },
              { id: "d", text: "the gap is much larger than the wavelength" },
            ],
            correctChoiceId: "c",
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
              "**(c)** The gap is about the same size as the wavelength",
            commonErrors: [
              "Thinking diffraction only happens through small holes — any gap comparable to λ works.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which electromagnetic wave has the longest wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ultraviolet" },
              { id: "b", text: "Gamma rays" },
              { id: "c", text: "Radio waves" },
              { id: "d", text: "X-rays" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "EM spectrum",
                statement:
                  "Radio → microwave → IR → visible → UV → X-ray → gamma.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{radio} = \\lambda_{\\max}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Radio waves",
            commonErrors: [
              "Gamma rays have the shortest wavelength, not the longest.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A wave travels at $340\\ \\text{m/s}$ with a frequency of $2.5\\ \\text{kHz}$. Calculate its wavelength.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "wavelength",
                answer: 0.136,
                tolerance: 0.001,
                unit: "m",
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              {
                reasoning: "Convert kHz to Hz.",
                working: "2.5\\ \\text{kHz} = 2500\\ \\text{Hz}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "λ = 340/2500.",
                working: "\\lambda = \\frac{340}{2500}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.136 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.136 m",
            commonErrors: ["Using 2.5 instead of 2500 for frequency."],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why the wavelength of a wave changes when it enters a different medium but its frequency does not.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Wave behaviour",
                statement:
                  "Frequency set by source; v = fλ links speed and wavelength.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Frequency is determined by the source and stays the same.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wave speed changes in the new medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Since v = fλ with f constant, λ must change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The frequency is fixed by whatever produced the wave, so it cannot change at the boundary; the wave speed changes in the new medium, and because v = fλ the wavelength must adjust to keep the product equal to the new speed.",
            commonErrors: [
              "Saying frequency changes — only speed and wavelength change.",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An echo is an example of",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "absorption" },
              { id: "b", text: "diffraction" },
              { id: "c", text: "reflection" },
              { id: "d", text: "refraction" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Echo",
                statement: "Sound reflected from a surface.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{echo} = \\text{reflection}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Reflection",
            commonErrors: [
              "Confusing echo (sound bouncing back) with refraction (bending).",
            ],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate (a) the wavelength of a sound wave with speed $340\\ \\text{m/s}$ and frequency $170\\ \\text{Hz}$, and (b) the wavelength of a radio wave with speed $3 \\times 10^{8}\\ \\text{m/s}$ and frequency $1 \\times 10^{8}\\ \\text{Hz}$.",
          figure: transverseWaveFigure({
            wavelength: 2,
            caption: "Compare sound and radio wavelengths.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "sound wavelength", answer: 2, unit: "m" },
              { label: "radio wavelength", answer: 3, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f." },
            ],
            steps: [
              {
                reasoning: "Sound: λ = 340/170.",
                working: "\\lambda = \\frac{340}{170}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m.", marks: 1, markCode: "A" },
              {
                reasoning: "Radio: λ = 3×10⁸/1×10⁸ = 3 m.",
                working:
                  "\\lambda = \\frac{3 \\times 10^{8}}{1 \\times 10^{8}} = 3\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m and 3 m",
            commonErrors: ["Multiplying v by f instead of dividing."],
          },
        },
        {
          id: "olphys-u4-wave-calculations-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe diffraction of waves and give an example of where it is useful.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Diffraction",
                statement: "Waves spread out after passing through a gap.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Waves spread out after passing through a gap or around an obstacle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Effect greatest when gap size ≈ wavelength.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Example: radio waves diffract around hills/buildings to reach receivers.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Diffraction is the spreading of waves as they pass through a gap or around an obstacle; it is most noticeable when the gap is about the same size as the wavelength. A useful example is radio reception — long-wavelength radio waves diffract around hills and buildings so signals can still be received behind them.",
            commonErrors: [
              "Confusing diffraction with refraction — diffraction is spreading, refraction is bending at a boundary.",
            ],
          },
        },
        {
          id: "cieolp-u4-wave-calculations-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a sonar pulse travelling to the seabed and back. The pulse takes 0.8 s for the return journey and the speed of sound in water is 1500 m/s. (a) Calculate the depth of the seabed. (b) Calculate the time for a pulse to reach an object 3000 m below the ship. (c) State why the factor of two is needed.",
          figure: echoFigure({
            distance: 600,
            time: 0.8,
            speed: 1500,
            caption: "Sonar pulse travels down and back.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Echo",
                statement:
                  "$d=\\frac{vt}{2}$ because the pulse travels to the reflector and back.",
              },
            ],
            steps: [
              {
                reasoning: "Use total distance = v t.",
                working: "d = \\frac{1500 \\times 0.8}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate depth.",
                working: "d = 600\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate one-way time to 3000 m.",
                working: "t = \\frac{3000}{1500} = 2\\ \\text{s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Explain the return journey doubles the measured time.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $600$ m (b) $2$ s (c) pulse travels there and back",
            commonErrors: ["Forgetting to divide by 2."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u4-sound-notes",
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

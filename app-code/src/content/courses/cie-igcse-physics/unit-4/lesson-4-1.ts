import type { Lesson } from "../../../types.ts";
import {
  diffractionFigure,
  longitudinalWaveFigure,
  mirrorFigure,
  refractionFigure,
  transverseWaveFigure,
} from "../figures.ts";

export const lessonp41: Lesson = {
  id: "ciep-u4-lesson-4-1",
  code: "4-1",
  title: "Waves: Properties and Behaviour",
  goal: "I CAN describe wave properties, reflection, refraction and diffraction.",
  standards: ["0655 4.1", "0655 4.2", "0655 4.3"],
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
      id: "ciep-u4-wave-properties",
      title: "Wave properties",
      skill:
        "Calculate wave speed and describe transverse and longitudinal waves.",
      lesson: {
        sections: [
          {
            heading: "Wave equation",
            figure: transverseWaveFigure({
              wavelength: 4,
              caption: "$v = f\\lambda$ — speed = frequency × wavelength.",
            }),
            body: "**v = fλ** (speed = frequency × wavelength).\n- f in Hz, λ in m, v in m/s.\n- Period T = 1/f.",
          },
          {
            heading: "Transverse vs longitudinal",
            figure: transverseWaveFigure({
              caption:
                "Transverse: oscillations perpendicular to travel (e.g. light). Compare with longitudinal below.",
            }),
            body: "| | Transverse | Longitudinal |\n|---|---|---|\n| Vibration | ⊥ to travel | ∥ to travel |\n| Examples | light, water, EM | sound, seismic P |\n| Features | crests/troughs | compressions/rarefactions |",
          },
          {
            heading: "Sound",
            figure: longitudinalWaveFigure({
              caption:
                "Sound is a longitudinal wave — compressions and rarefactions in air.",
            }),
            body: "Longitudinal pressure wave needing medium. Speed depends on medium density/elasticity — fastest in solids, slowest in gases.",
          },
        ],
        keyFormulas: [
          { name: "Wave speed", statement: "$v = f\\lambda$" },
          { name: "Period", statement: "$T = \\dfrac{1}{f}$" },
        ],
        workedExample: {
          problem:
            "A wave has frequency 5 Hz and wavelength 2 m. Calculate speed.",
          figure: transverseWaveFigure({
            wavelength: 2,
            caption: "$v = f\\lambda = 5 \\times 2 = 10$ m/s.",
          }),
          solution: "v = fλ = 5 × 2 = 10 m/s.",
        },
      },
      questions: [
        {
          id: "ciep-u4-wave-properties-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the relationship between wave speed, frequency and wavelength?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "v = fλ" },
              { id: "b", text: "v = f + λ" },
              { id: "c", text: "v = f/λ" },
              { id: "d", text: "v = λ/f" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** v = fλ",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has speed 340 m/s and frequency 170 Hz. Calculate wavelength.",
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
          id: "ciep-u4-wave-properties-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Distinguish between transverse and longitudinal waves with examples.",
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
          id: "ciep-u4-wave-properties-q4",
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
          id: "ciep-u4-wave-properties-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In which type of wave do the vibrations travel parallel to the direction of wave travel?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Electromagnetic" },
              { id: "b", text: "Transverse" },
              { id: "c", text: "Longitudinal" },
              { id: "d", text: "Surface" },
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
                working: "\\parallel \\text{ to travel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Longitudinal",
            commonErrors: ["Confusing with transverse (perpendicular)."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The period of a wave is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "T = f" },
              { id: "b", text: "T = v/f²" },
              { id: "c", text: "T = fλ" },
              { id: "d", text: "T = 1/f" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Period", statement: "T = 1/f." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T = \\frac{1}{f}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** T = 1/f",
            commonErrors: ["Writing T = f instead of reciprocal."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave has frequency 250 Hz and wavelength 0.8 m. Calculate its speed.",
          response: {
            type: "numeric",
            parts: [{ label: "Speed", answer: 200, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave equation", statement: "v = fλ." },
            ],
            steps: [
              {
                reasoning: "v = 250 × 0.8.",
                working: "v = 250 \\times 0.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "200 m/s",
            commonErrors: ["Multiplying instead of applying v = fλ correctly."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A wave travels at 340 m/s and has wavelength 4 m. Calculate its frequency.",
          response: {
            type: "numeric",
            parts: [{ label: "Frequency", answer: 85, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Frequency", statement: "f = v/λ." },
            ],
            steps: [
              {
                reasoning: "f = 340/4.",
                working: "f = \\frac{340}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 85 Hz.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "85 Hz",
            commonErrors: ["Multiplying v × λ instead of dividing."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does the amplitude of a wave represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed of the wave" },
              { id: "b", text: "Number of waves per second" },
              { id: "c", text: "Maximum displacement from equilibrium" },
              { id: "d", text: "Distance between crests" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amplitude",
                statement: "Maximum displacement from equilibrium position.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "A = \\text{max displacement}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Maximum displacement from equilibrium",
            commonErrors: ["Confusing amplitude with wavelength."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the features of a transverse wave.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Transverse wave",
                statement: "Vibrations perpendicular; crests/troughs.",
              },
            ],
            steps: [
              {
                reasoning: "Vibrations perpendicular to travel.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Has crests and troughs.", marks: 1, markCode: "M" },
              {
                reasoning: "Example: light or water wave.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Vibrations perpendicular to direction of travel, producing crests and troughs — e.g. light or water waves.",
            commonErrors: [
              "Describing compressions instead of crests/troughs.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-properties-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these waves cannot travel through a vacuum?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Radio" },
              { id: "b", text: "Light" },
              { id: "c", text: "X-rays" },
              { id: "d", text: "Sound" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Sound",
                statement: "Needs a medium to travel.",
              },
            ],
            steps: [
              {
                reasoning: "Sound needs particles.",
                working: "\\text{sound needs medium}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Sound",
            commonErrors: ["EM waves all travel through vacuum."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A wave has frequency 250 Hz and wavelength 3 m. (a) Calculate the period. (b) Calculate the wave speed.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Period", answer: 0.004, unit: "s" },
              { label: "(b) Speed", answer: 750, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "T = 1/f; v = fλ." },
            ],
            steps: [
              {
                reasoning: "T = 1/f = 1/250.",
                working: "T = \\frac{1}{250}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "T = 0.004 s.", marks: 1, markCode: "A" },
              {
                reasoning: "v = fλ = 250 × 3 = 750 m/s.",
                working: "v = 250 \\times 3 = 750",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 750 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 0.004 s (b) 750 m/s",
            commonErrors: ["Using T = f instead of T = 1/f in (a)."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "A wave travels at 12 m/s and has wavelength 3 m. Calculate its frequency.",
          response: {
            type: "numeric",
            parts: [{ label: "Frequency", answer: 4, unit: "Hz" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Frequency", statement: "f = v/λ." },
            ],
            steps: [
              {
                reasoning: "f = v/λ = 12/3.",
                working: "f = \\frac{12}{3}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4 Hz.", marks: 1, markCode: "A" },
              { reasoning: "Unit Hz.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "4 Hz",
            commonErrors: ["Dividing λ by v instead of v by λ."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Sound travels fastest in which state of matter?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gas" },
              { id: "b", text: "Vacuum" },
              { id: "c", text: "Solid" },
              { id: "d", text: "Liquid" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Sound speed",
                statement: "Fastest in solids.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{solids fastest}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Solid",
            commonErrors: ["Vacuum cannot carry sound."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Define wavelength and frequency of a wave.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Wavelength/frequency",
                statement: "λ = crest spacing; f = waves per second.",
              },
            ],
            steps: [
              {
                reasoning: "Wavelength definition + unit.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Frequency definition + unit.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Wavelength: distance between adjacent crests/troughs (m). Frequency: number of waves passing a point per second (Hz).",
            commonErrors: ["Swapping the two definitions."],
          },
        },
        {
          id: "ciep-u4-wave-properties-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A wave's frequency doubles while it stays in the same medium. What happens to its wavelength and speed?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wavelength doubles, speed doubles" },
              { id: "b", text: "Wavelength stays the same, speed doubles" },
              { id: "c", text: "Wavelength halves, speed stays the same" },
              { id: "d", text: "Both wavelength and speed halve" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Wave equation",
                statement: "v constant in same medium; v = fλ.",
              },
            ],
            steps: [
              {
                reasoning: "f doubles → λ halves to keep v = fλ constant.",
                working:
                  "v = f\\lambda \\Rightarrow \\lambda \\propto \\frac{1}{f}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Wavelength halves, speed stays the same",
            commonErrors: [
              "Thinking speed must change — speed depends on medium only.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u4-wave-behaviour",
      title: "Reflection, refraction and diffraction",
      skill:
        "Describe and explain wave reflection, refraction and diffraction.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 45,
              caption:
                "Reflection: angle of incidence = angle of reflection, both measured from the normal.",
            }),
            body: "Angle of incidence = angle of reflection (measured from normal). Applies to light and sound.",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 40,
              caption:
                "Wave slows in the denser medium and bends **towards** the normal: $\\sin i = n \\sin r$.",
            }),
            body: "Wave changes speed entering different medium → bends (changes direction). Light slows in denser medium → bends toward normal entering glass/water.",
          },
          {
            heading: "Diffraction",
            figure: diffractionFigure({
              caption:
                "Waves spread out after passing through a gap — most noticeable when gap ≈ wavelength.",
            }),
            body: "Waves spread out when passing through gap or around obstacle — more when gap ≈ wavelength. Explains why we hear around corners but can't see around them.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does light bend when entering glass?",
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 45,
            caption: "Light slows in glass → refracts towards the normal.",
          }),
          solution:
            "Light slows in glass → refraction bends it toward the normal.",
        },
      },
      questions: [
        {
          id: "ciep-u4-wave-behaviour-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the law of reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Angle of incidence > reflection" },
              { id: "b", text: "Angle of incidence = angle of reflection" },
              { id: "c", text: "All waves reflect equally" },
              { id: "d", text: "Reflection depends on colour" },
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
          id: "ciep-u4-wave-behaviour-q2",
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
          id: "ciep-u4-wave-behaviour-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why sound is heard around corners but light is not.",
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
          id: "ciep-u4-wave-behaviour-q4",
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
          id: "ciep-u4-wave-behaviour-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Angles of incidence and reflection are measured from which line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The normal" },
              { id: "b", text: "The surface" },
              { id: "c", text: "The incident ray" },
              { id: "d", text: "The reflected ray" },
            ],
            correctChoiceId: "a",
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
                working: "\\text{from normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The normal",
            commonErrors: ["Measuring from the surface instead."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "What causes a wave to refract when it enters a different medium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A change in frequency" },
              { id: "b", text: "A change in wavelength only" },
              { id: "c", text: "A change in amplitude" },
              { id: "d", text: "A change in wave speed" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement: "Speed change causes bending.",
              },
            ],
            steps: [
              {
                reasoning: "Speed changes at boundary.",
                working: "\\Delta v \\to \\text{bend}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A change in wave speed",
            commonErrors: ["Frequency stays the same across the boundary."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ray strikes a mirror at an angle of incidence of 40°. Calculate the angle between the incident ray and the reflected ray.",
          response: {
            type: "numeric",
            parts: [{ label: "Angle between rays", answer: 80, unit: "°" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "i = r; angle between rays = i + r.",
              },
            ],
            steps: [
              {
                reasoning: "r = i = 40°.",
                working: "r = 40^{\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Angle between rays = 40 + 40 = 80°.",
                working: "40 + 40 = 80^{\\circ}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80°",
            commonErrors: [
              "Giving 40° — that is the angle to the normal, not between the rays.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ray of light meets a surface at an angle of 50° to the surface. What is its angle of incidence?",
          response: {
            type: "numeric",
            parts: [{ label: "Angle of incidence", answer: 40, unit: "°" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Angle of incidence",
                statement: "Measured from the normal.",
              },
            ],
            steps: [
              {
                reasoning: "Incidence is measured from normal: 90 − 50.",
                working: "90 - 50",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 40°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "40°",
            commonErrors: ["Answering 50° — that is the angle to the surface."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Diffraction of waves is greatest when the gap width is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Zero" },
              { id: "b", text: "Independent of wavelength" },
              { id: "c", text: "Similar to the wavelength" },
              { id: "d", text: "Much larger than the wavelength" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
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
            finalAnswer: "**(c)** Similar to the wavelength",
            commonErrors: ["Thinking bigger gaps diffract more."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a ray of light bends towards the normal when it enters a block of glass from air.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement:
                  "Light slows in denser medium → bends toward normal.",
              },
            ],
            steps: [
              {
                reasoning: "Light slows down in glass.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Wavefront turns at boundary.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result: bends toward normal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Light travels slower in glass than in air; the wavefront changes direction at the boundary so the ray bends towards the normal.",
            commonErrors: [
              "Saying light 'attracts' to glass instead of explaining speed change.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The spreading out of waves when they pass through a narrow gap is called:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reflection" },
              { id: "b", text: "Refraction" },
              { id: "c", text: "Dispersion" },
              { id: "d", text: "Diffraction" },
            ],
            correctChoiceId: "d",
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
                working: "\\text{diffraction}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Diffraction",
            commonErrors: ["Confusing with refraction."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An echo from a cliff returns to a ship after 0.8 s. The speed of sound is 330 m/s. Calculate the distance to the cliff.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 132, unit: "m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Echo", statement: "d = vt/2." },
            ],
            steps: [
              {
                reasoning: "d = (330 × 0.8)/2.",
                working: "d = \\frac{330 \\times 0.8}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 264/2 = 132 m.", marks: 1, markCode: "A" },
              {
                reasoning: "Halved for round trip; unit m.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "132 m",
            commonErrors: ["Forgetting to divide by 2 for the return journey."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A wave has speed 4 m/s and frequency 2 Hz. A gap in a barrier is 6 m wide. How many wavelengths fit across the gap?",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Wavelengths across gap",
                answer: 3,
                unit: "wavelengths",
              },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Wave", statement: "λ = v/f; gap/λ." },
            ],
            steps: [
              {
                reasoning: "λ = v/f = 4/2 = 2 m.",
                working: "\\lambda = \\frac{4}{2} = 2 \\text{m}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Gap/λ = 6/2.", marks: 1, markCode: "M" },
              { reasoning: "= 3 wavelengths.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
            commonErrors: ["Dividing gap by frequency instead of wavelength."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "We can hear someone talking around a corner because sound waves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diffract around the corner" },
              { id: "b", text: "Reflect off the walls" },
              { id: "c", text: "Travel faster than light" },
              { id: "d", text: "Refract around the corner" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Diffraction",
                statement:
                  "Sound wavelength ≈ doorway size → strong diffraction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\lambda \\approx \\text{gap}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Diffract around the corner",
            commonErrors: [
              "Saying reflection — sound bends around via diffraction.",
            ],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "State the law of reflection.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "i = r from normal.",
              },
            ],
            steps: [
              {
                reasoning: "Angle of incidence = angle of reflection.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Measured from the normal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The angle of incidence equals the angle of reflection, both measured from the normal.",
            commonErrors: ["Not mentioning angles measured from normal."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Light entering a denser medium bends towards the normal because its speed:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Becomes zero" },
              { id: "b", text: "Decreases" },
              { id: "c", text: "Stays the same" },
              { id: "d", text: "Increases" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement: "Denser medium → slower → toward normal.",
              },
            ],
            steps: [
              {
                reasoning: "Speed decreases in denser medium.",
                working: "v \\downarrow \\Rightarrow \\text{toward normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Decreases",
            commonErrors: ["Reversing — light speeds up leaving dense media."],
          },
        },
        {
          id: "ciep-u4-wave-behaviour-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows plane wavefronts approaching a barrier with a single gap, then spreading out beyond it. (a) Name the wave phenomenon shown. (b) State the condition on the gap size for the spreading to be noticeable. (c) Explain why sound is heard around corners much more than light.",
          figure: diffractionFigure({
            caption: "Plane wavefronts → gap → circular wavefronts.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Diffraction",
                statement:
                  "Waves spread after passing through a gap comparable to their wavelength.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The spreading of waves through/around an obstacle is diffraction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Most noticeable when gap width ≈ wavelength.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Sound wavelength (~metres) is comparable to doorway sizes; light wavelength (~10⁻⁷ m) is tiny → negligible diffraction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) diffraction (b) gap ≈ wavelength (c) sound has much longer wavelength, so it diffracts noticeably through doorways",
            commonErrors: [
              "Confusing diffraction with refraction; saying light never diffracts.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u4-waves-notes",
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

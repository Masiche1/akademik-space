import type { Lesson } from "../../../types.ts";
import {
  concaveLensFigure,
  convexLensFigure,
  labeledFigure,
  line,
  mirrorFigure,
  refractionFigure,
} from "../figures.ts";

export const lessonp52: Lesson = {
  id: "olphys-u5-lesson-5-2",
  code: "5-2",
  title: "Reflection and Refraction",
  goal: "I CAN apply laws of reflection and refraction including Snell's law calculations.",
  standards: ["5054 5.2"],
  vocabulary: [
    {
      term: "Law of reflection",
      definition: "Angle of incidence = angle of reflection.",
    },
    {
      term: "Normal",
      definition: "Line perpendicular to surface at point of incidence.",
    },
    {
      term: "Refraction",
      definition: "Bending of light entering different medium.",
    },
    {
      term: "Refractive index",
      definition: "n = sin i / sin r — measures bending.",
    },
    {
      term: "Critical angle",
      definition: "Angle of incidence where refraction becomes 90°.",
    },
    {
      term: "Total internal reflection",
      definition: "All light reflected when i > critical angle.",
    },
    {
      term: "Optical fibre",
      definition: "Glass fibre using TIR to transmit light.",
    },
    { term: "Snell's law", definition: "n₁ sin i = n₂ sin r." },
  ],
  concepts: [
    {
      id: "olphys-u5-optics-laws",
      title: "Reflection and refraction laws",
      skill: "Apply laws of reflection and refraction with Snell's law.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 40,
              caption: "Laws of reflection.",
            }),
            body: "**Angle of incidence = angle of reflection** (measured from normal).\n\n- Incident ray, reflected ray, normal all in same plane\n- Flat mirror: image same size, upright, virtual",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 40,
              caption: "Snell's law for refraction.",
            }),
            body: "Light bends when entering different medium (speed changes).\n\n- Toward normal entering denser medium (slower)\n- Away from normal entering less dense (faster)\n- **Snell's law**: n₁ sin i = n₂ sin r\n- Refractive index n = c/v",
          },
          {
            heading: "Critical angle and TIR",
            figure: refractionFigure({
              n1: 1.5,
              n2: 1,
              theta1Deg: 50,
              tir: true,
              caption: "Total internal reflection beyond critical angle.",
            }),
            body: "When light goes dense→less dense, angle increases. At critical angle r=90°.\n\nBeyond critical angle: **total internal reflection** — all light reflected.\n\nUses: optical fibres, diamonds, endoscopes.",
          },
        ],
        keyFormulas: [
          { name: "Snell's law", statement: "$n_1 \\sin i = n_2 \\sin r$" },
          { name: "Critical angle", statement: "$\\sin c = \\dfrac{1}{n}$" },
        ],
        workedExample: {
          figure: refractionFigure({
            n1: 1,
            n2: 1.33,
            theta1Deg: 50,
            caption: "Air to water refraction.",
          }),
          problem:
            "Light enters glass (n=1.5) at 30°. Find refracted angle (air n=1).",
          solution:
            "1×sin30 = 1.5×sin r → sin r = 0.5/1.5 = 0.333 → r ≈ 19.5°.",
        },
      },
      questions: [
        {
          id: "olphys-u5-optics-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State the law of reflection.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "i = r" },
              { id: "b", text: "i = 2r" },
              { id: "c", text: "i = r/2" },
              { id: "d", text: "i + r = 90°" },
            ],
            correctChoiceId: "a",
          },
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
                reasoning: "Recall.",
                working: "i = r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** i = r",
            commonErrors: ["Measuring from surface not normal."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light enters glass at 40° and refracts at 25°. Is glass denser or less dense than air?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement: "Bends toward normal = denser.",
              },
            ],
            steps: [
              {
                reasoning: "r < i means toward normal.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Denser medium.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Glass is denser — light bends toward the normal when entering a denser medium.",
            commonErrors: ["Wrong direction interpretation."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Light in air (n=1) enters water (n=1.33) at 50°. Calculate sin r using n₁sin i = n₂sin r.",
          figure: refractionFigure({
            n1: 1,
            n2: 1.33,
            theta1Deg: 50,
            caption: "Air to water.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell",
                statement: "n₁sin i = n₂sin r.",
              },
            ],
            steps: [
              { reasoning: "1×sin50 = 1.33×sin r.", marks: 1, markCode: "M" },
              {
                reasoning: "sin r = 0.766/1.33 = 0.576.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "r = sin⁻¹(0.576) ≈ 35.2°.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Unit degrees.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "r ≈ 35°",
            commonErrors: ["Forgetting to use degrees for sin⁻¹."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain reflection, refraction and total internal reflection.",
          parts: [
            { label: "a", prompt: "State law of reflection.", marks: 2 },
            { label: "b", prompt: "Explain refraction direction.", marks: 3 },
            { label: "c", prompt: "Explain TIR and its use.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Optics",
                statement: "i=r; refraction toward normal dense; TIR>critical.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "i = r from normal.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Bends entering different medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Toward normal if denser.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "i > critical angle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "All light reflected.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Optical fibres.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) i=r (b) toward normal dense (c) TIR>critical, fibres",
            commonErrors: ["In (c) saying 'partial reflection'."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For the law of reflection, which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "The reflected ray is always perpendicular to the incident ray",
              },
              {
                id: "b",
                text: "The incident ray, reflected ray and normal all lie in the same plane",
              },
              {
                id: "c",
                text: "The angle of incidence is always twice the angle of reflection",
              },
              { id: "d", text: "The normal lies along the mirror surface" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "i = r; rays and normal in same plane.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{same plane},\\ i = r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** The incident ray, reflected ray and normal all lie in the same plane",
            commonErrors: ["Confusing i = r with i = 2r."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light passes from air ($n_1 = 1$) into water ($n_2 = 1.33$) at an angle of incidence of $40^\\circ$. Calculate the angle of refraction. ($\\sin 40^\\circ = 0.643$)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "angle of refraction",
                answer: 28.9,
                tolerance: 0.1,
                unit: "°",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "n₁ sin i = n₂ sin r.",
              },
            ],
            steps: [
              {
                reasoning: "sin r = n₁ sin i / n₂ = 0.643 / 1.33 = 0.483.",
                working: "\\sin r = \\frac{1 \\times 0.643}{1.33} = 0.483",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "r = sin⁻¹(0.483) = 28.9°.",
                working: "r = \\sin^{-1}(0.483) = 28.9^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28.9°",
            commonErrors: ["Multiplying by n₂ instead of dividing."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "When light travels from a less dense medium into a denser medium, the angle of refraction is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "smaller than the angle of incidence" },
              { id: "b", text: "greater than the angle of incidence" },
              { id: "c", text: "always $90^\\circ$" },
              { id: "d", text: "equal to the angle of incidence" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement:
                  "Bends toward normal entering denser medium → r < i.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{denser} \\Rightarrow r < i",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Smaller than the angle of incidence",
            commonErrors: ["Reversing the rule for less dense to denser."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is NOT a use of total internal reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex lenses correcting long sight" },
              { id: "b", text: "Periscopes" },
              { id: "c", text: "The sparkle of diamonds" },
              { id: "d", text: "Optical fibres" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "TIR uses",
                statement: "Fibres, diamonds, periscopes.",
              },
            ],
            steps: [
              {
                reasoning: "Recall TIR applications.",
                working: "\\text{fibres, diamonds, periscopes}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Convex lenses correcting long sight",
            commonErrors: ["Choosing optical fibres — that IS a use."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Light enters a medium of refractive index 1.8 at an angle of incidence of $35^\\circ$. Given $\\sin 35^\\circ = 0.574$, calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "angle of refraction",
                answer: 18.6,
                tolerance: 0.1,
                unit: "°",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "sin i / sin r = n.",
              },
            ],
            steps: [
              {
                reasoning: "sin r = 0.574 / 1.8 = 0.319.",
                working: "\\sin r = \\frac{0.574}{1.8} = 0.319",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "r = sin⁻¹(0.319) = 18.6°.",
                working: "r = \\sin^{-1}(0.319) = 18.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "18.6°",
            commonErrors: ["Multiplying sin i by n."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A diamond sparkles brilliantly even in ordinary light. Explain this observation.",
          parts: [
            {
              label: "a",
              prompt: "State the conditions for total internal reflection.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how these conditions produce the sparkle.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement: "Dense to less dense, i > critical → all reflected.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Light must travel from denser to less dense medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Angle of incidence must exceed the critical angle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Diamond's high refractive index gives a small critical angle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Facets trap light by TIR and reflect it out — intense sparkle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) dense→less dense, i > critical (b) facets cause TIR, trapping and reflecting light strongly",
            commonErrors: [
              "Saying the diamond 'creates' light — it only reflects it.",
            ],
          },
        },
        {
          id: "olphys-u5-optics-laws-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The critical angle for a medium is $42^\\circ$. Calculate its refractive index. ($\\sin 42^\\circ = 0.669$)",
          response: {
            type: "numeric",
            parts: [
              { label: "refractive index", answer: 1.49, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Critical angle",
                statement: "sin c = 1/n → n = 1/sin c.",
              },
            ],
            steps: [
              {
                reasoning: "n = 1 / sin 42° = 1 / 0.669.",
                working: "n = \\frac{1}{0.669}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "n ≈ 1.49 ≈ 1.5.",
                working: "n = 1.49",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.49",
            commonErrors: ["Using n = sin c instead of n = 1/sin c."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light travels through glass of refractive index 1.5. (a) Calculate the speed of light in the glass ($c = 3.0 \\times 10^{8}$ m/s). (b) Calculate the critical angle for the glass.",
          figure: refractionFigure({
            n1: 1.5,
            n2: 1,
            theta1Deg: 42,
            tir: true,
            caption: "Critical angle for n=1.5.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "speed", answer: 2.0e8, unit: "m/s" },
              {
                label: "critical angle",
                answer: 41.8,
                tolerance: 0.1,
                unit: "°",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "n = c/v; sin c = 1/n",
                statement: "v = c/n; c_angle = sin⁻¹(1/n).",
              },
            ],
            steps: [
              {
                reasoning: "v = c/n = 3.0 × 10⁸ / 1.5.",
                working: "v = \\frac{3.0 \\times 10^{8}}{1.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v = 2.0 × 10⁸ m/s.",
                working: "v = 2.0 \\times 10^{8} \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "sin c = 1/1.5 = 0.667 → c = 41.8°.",
                working:
                  "\\sin c = \\frac{1}{1.5} = 0.667;\\ c = \\sin^{-1}(0.667) = 41.8^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "v = $2.0 \\times 10^{8}$ m/s, critical angle = 41.8°",
            commonErrors: ["Confusing speed of light with critical angle."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between reflection and refraction of light.",
          parts: [
            { label: "a", prompt: "Describe reflection.", marks: 2 },
            { label: "b", prompt: "Describe refraction.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optics",
                statement:
                  "Reflection: bounce, same medium, i=r. Refraction: bend, speed change, different medium.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Light bounces off a surface staying in the same medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Angle of incidence equals angle of reflection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Light changes speed entering a different medium and bends.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Bends toward normal entering denser, away leaving.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bounce off surface, i=r, same medium (b) bend due to speed change, different medium",
            commonErrors: ["Saying refraction is reflection at a boundary."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The normal at a point of incidence is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the reflected ray" },
              { id: "b", text: "the line along the mirror surface" },
              { id: "c", text: "the line of greatest intensity of light" },
              {
                id: "d",
                text: "the line perpendicular to the surface at the point of incidence",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Normal",
                statement: "Perpendicular to surface at point of incidence.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{perpendicular to surface}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The line perpendicular to the surface at the point of incidence",
            commonErrors: ["Confusing normal with the mirror surface."],
          },
        },
        {
          id: "olphys-u5-optics-laws-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "A ray of light in air is incident on water ($n = 1.33$) at an angle of incidence of $60^\\circ$. Given $\\sin 60^\\circ = 0.866$, calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "angle of refraction",
                answer: 40.6,
                tolerance: 0.1,
                unit: "°",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "sin i / sin r = n.",
              },
            ],
            steps: [
              {
                reasoning: "sin r = 0.866 / 1.33 = 0.651.",
                working: "\\sin r = \\frac{0.866}{1.33} = 0.651",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "r = sin⁻¹(0.651) = 40.6°.",
                working: "r = \\sin^{-1}(0.651) = 40.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40.6°",
            commonErrors: [
              "Forgetting n = 1 for air is already included — sin r = sin i / n.",
            ],
          },
        },
        {
          id: "olphys-u5-optics-laws-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why an optical fibre can transmit light around bends without losing the signal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement:
                  "Light totally reflected at core–cladding boundary regardless of bend.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Core is denser than cladding; light travels core → cladding.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Angle at boundary exceeds critical angle even around bends.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All light is totally internally reflected, so no signal escapes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Light in the denser core strikes the cladding at angles above the critical angle, so it is totally internally reflected and stays inside even around bends.",
            commonErrors: ["Saying light is 'guided' by mirrors — it is TIR."],
          },
        },
      ],
    },
    {
      id: "olphys-u5-lens-images",
      title: "Lenses and image formation",
      skill: "Describe convex/concave lenses and image properties.",
      lesson: {
        sections: [
          {
            heading: "Lens types",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              h: 1.6,
              caption: "Convex lens converging.",
            }),
            body: "- **Convex (converging)**: thicker middle — converges rays, magnifies\n- **Concave (diverging)**: thinner middle — diverges rays, always virtual upright smaller image",
          },
          {
            heading: "Image formation",
            figure: concaveLensFigure({
              f: 2,
              u: 5,
              h: 1.6,
              caption: "Concave lens diverging.",
            }),
            body: "Use ray diagram:\n1. Ray parallel to axis → through focal point (convex)\n2. Ray through centre → straight\n3. Image where rays cross (real) or appear to (virtual)",
          },
          {
            heading: "Magnification",
            figure: convexLensFigure({
              f: 2,
              u: 6,
              h: 1.4,
              caption: "Real inverted image when u > f.",
            }),
            body: "**m = image height / object height = image distance / object distance**\n\n- Real image: inverted, can be projected\n- Virtual image: upright, cannot project",
          },
        ],
        keyFormulas: [
          {
            name: "Magnification",
            statement: "$m = \\dfrac{h_i}{h_o} = \\dfrac{d_i}{d_o}$",
          },
        ],
        workedExample: {
          figure: convexLensFigure({
            f: 2,
            u: 5,
            h: 2,
            caption: "m = 5/2 = 2.5×.",
          }),
          problem:
            "Object 2 cm tall, 10 cm from lens. Image 5 cm tall. Find magnification.",
          solution: "m = 5/2 = 2.5× magnification.",
        },
      },
      questions: [
        {
          id: "olphys-u5-lens-images-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which lens converges light rays?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plano" },
              { id: "b", text: "None" },
              { id: "c", text: "Concave" },
              { id: "d", text: "Convex" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lens",
                statement: "Convex converges.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{convex converges}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Convex",
            commonErrors: ["Reversed lens types."],
          },
        },
        {
          id: "olphys-u5-lens-images-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What type of image does a concave lens always produce?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concave",
                statement: "Virtual, upright, smaller.",
              },
            ],
            steps: [
              {
                reasoning: "Virtual upright smaller.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A virtual, upright, diminished (smaller) image.",
            commonErrors: ["Saying real/inverted."],
          },
        },
        {
          id: "olphys-u5-lens-images-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object 3 cm tall produces image 9 cm tall. Calculate magnification.",
          figure: labeledFigure({
            width: 420,
            height: 200,
            shapes: [
              {
                t: "path",
                d: "M190 40 L150 170 L230 170 Z",
                fill: "#e0f2fe",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(70, 150, 330, 150, "#334155", 2),
            ],
            labels: [
              { text: "object 3 cm", at: [80, 130], target: [110, 145] },
              { text: "image 9 cm", at: [350, 130], target: [310, 145] },
            ],
            caption: "Magnification = image/object.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = hi/ho.",
              },
            ],
            steps: [
              { reasoning: "m = 9/3.", marks: 1, markCode: "M" },
              { reasoning: "= 3.", marks: 1, markCode: "A" },
              { reasoning: "Magnified 3×.", marks: 1, markCode: "A" },
              { reasoning: "Correct.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "m = 3 (3× magnification)",
            commonErrors: ["Inverting ratio."],
          },
        },
        {
          id: "olphys-u5-lens-images-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare convex and concave lenses.",
          parts: [
            { label: "a", prompt: "Shape and effect on rays.", marks: 3 },
            { label: "b", prompt: "Image types produced.", marks: 3 },
            { label: "c", prompt: "Applications.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Lenses",
                statement:
                  "Convex converges, concave diverges; different images.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Convex thicker middle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Concave thinner middle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Converge/diverge.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Convex: real/virtual.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Concave: virtual only.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Convex: magnifying glass.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Concave: glasses for shortsighted.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) convex converges/concave diverges (b) convex real+virtual, concave virtual (c) applications",
            commonErrors: ["In (b) saying concave makes real image."],
          },
        },
        {
          id: "olphys-u5-lens-images-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A concave lens is also called a...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "objective lens" },
              { id: "b", text: "diverging lens" },
              { id: "c", text: "condenser lens" },
              { id: "d", text: "converging lens" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lens",
                statement: "Concave = diverging.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{concave} = \\text{diverging}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Diverging lens",
            commonErrors: ["Confusing concave with convex."],
          },
        },
        {
          id: "olphys-u5-lens-images-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A real image formed by a lens can be...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "formed by a concave lens" },
              { id: "b", text: "seen but never projected" },
              { id: "c", text: "only upright" },
              { id: "d", text: "projected onto a screen" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Real image",
                statement: "Rays actually converge → can be projected.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{real} \\Rightarrow \\text{projectable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Projected onto a screen",
            commonErrors: [
              "Saying real images cannot be projected — that is virtual.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what is meant by the magnification of a lens.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Magnification",
                statement:
                  "m = image height / object height = image distance / object distance.",
              },
            ],
            steps: [
              {
                reasoning: "Ratio of image size to object size.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Can be expressed as h_i/h_o or d_i/d_o.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Magnification is the ratio of image height to object height (equivalently image distance to object distance).",
            commonErrors: [
              "Defining it as object/image instead of image/object.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 4.0 cm tall forms an image 10 cm tall using a convex lens. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [{ label: "magnification", answer: 2.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = h_i / h_o.",
              },
            ],
            steps: [
              {
                reasoning: "m = 10 / 4.0.",
                working: "m = \\frac{10}{4.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 2.5×.",
                working: "m = 2.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2.5",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olphys-u5-lens-images-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "An object 2.0 cm tall is placed 10 cm from a convex lens. A real image is formed 30 cm from the lens on the other side. (a) Calculate the magnification using distances. (b) Calculate the height of the image.",
          response: {
            type: "numeric",
            parts: [
              { label: "magnification", answer: 3 },
              { label: "image height", answer: 6, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = d_i / d_o = h_i / h_o.",
              },
            ],
            steps: [
              {
                reasoning: "m = 30 / 10.",
                working: "m = \\frac{30}{10}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m = 3.",
                working: "m = 3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "h_i = m × h_o = 3 × 2.0 = 6 cm.",
                working: "h_i = 3 \\times 2.0 = 6 \\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "m = 3, image height = 6 cm",
            commonErrors: ["Using h_i/d_o instead of m × h_o."],
          },
        },
        {
          id: "olphys-u5-lens-images-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A convex lens forms a diminished, real, inverted image when the object is placed...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "inside the focal length" },
              { id: "b", text: "at the focal point" },
              { id: "c", text: "between F and 2F" },
              { id: "d", text: "beyond 2F" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement: "Beyond 2F → real, inverted, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "u > 2f \\Rightarrow \\text{diminished real}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Beyond 2F",
            commonErrors: [
              "Confusing with between F and 2F which gives a magnified image.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the image formed by a convex lens when the object is beyond 2F.",
          parts: [
            {
              label: "a",
              prompt: "State the properties of the image.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the ray diagram used to find it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement:
                  "Beyond 2F → real, inverted, diminished between F and 2F.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Real and inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Diminished, formed between F and 2F.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Ray parallel to axis passes through far focal point.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Ray through optical centre undeviated; rays cross between F and 2F.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) real, inverted, diminished, between F and 2F (b) two rays cross between F and 2F",
            commonErrors: [
              "Placing the image beyond 2F instead of between F and 2F.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q12",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A convex lens produces an image three times as tall as its object. The object is 2.0 cm tall and is placed 15 cm from the lens. (a) Calculate the height of the image. (b) Calculate the image distance from the lens. ($m = d_i / d_o$)",
          figure: labeledFigure({
            width: 430,
            height: 210,
            shapes: [
              {
                t: "path",
                d: "M210 40 L165 180 L255 180 Z",
                fill: "#e0f2fe",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(80, 140, 340, 140, "#334155", 2),
            ],
            labels: [
              { text: "object 2 cm", at: [90, 120], target: [130, 136] },
              { text: "image 6 cm", at: [350, 120], target: [300, 136] },
              {
                text: "u=15 cm",
                at: [220, 205],
                target: [220, 182],
                anchor: "middle",
              },
            ],
            caption: "Image three times object height.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "image height", answer: 6, unit: "cm" },
              { label: "image distance", answer: 45, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = h_i / h_o = d_i / d_o.",
              },
            ],
            steps: [
              {
                reasoning: "h_i = 3 × 2.0 = 6 cm.",
                working: "h_i = 3 \\times 2.0 = 6 \\text{ cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "d_i = m × d_o = 3 × 15.",
                working: "d_i = 3 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "d_i = 45 cm.",
                working: "d_i = 45 \\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "image height = 6 cm, image distance = 45 cm",
            commonErrors: ["Dividing by m instead of multiplying."],
          },
        },
        {
          id: "olphys-u5-lens-images-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "In a ray diagram for a convex lens, a ray travelling parallel to the principal axis...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "passes through the optical centre undeviated" },
              { id: "b", text: "emerges parallel to the axis" },
              {
                id: "c",
                text: "passes through the far focal point after refraction",
              },
              { id: "d", text: "is reflected back along its path" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ray rule",
                statement: "Parallel ray → through far focal point (convex).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{parallel} \\rightarrow \\text{far } F",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Passes through the far focal point after refraction",
            commonErrors: [
              "Confusing with the ray through the optical centre.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a concave lens cannot form a real image.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Concave lens",
                statement: "Diverging lens — refracted rays always diverge.",
              },
            ],
            steps: [
              {
                reasoning: "A concave lens diverges parallel rays.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The refracted rays always spread apart and never meet.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They only appear to come from a point on the object side.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without rays actually converging, only a virtual image forms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A concave lens diverges rays so they never actually converge — only a virtual image can form.",
            commonErrors: [
              "Saying concave lenses 'cannot focus' — they form virtual images.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about a virtual image is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is formed where rays actually cross" },
              {
                id: "b",
                text: "It is upright and cannot be projected on a screen",
              },
              { id: "c", text: "It is always inverted" },
              { id: "d", text: "It can be projected on a screen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Virtual image",
                statement: "Upright, rays appear to diverge from image point.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{virtual} \\Rightarrow \\text{upright, not projectable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** It is upright and cannot be projected on a screen",
            commonErrors: [
              "Saying virtual images can be projected — that is real.",
            ],
          },
        },
        {
          id: "olphys-u5-lens-images-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The image seen through a magnifying glass is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "virtual, inverted and diminished" },
              { id: "b", text: "real, inverted and diminished" },
              { id: "c", text: "real, upright and magnified" },
              { id: "d", text: "virtual, upright and magnified" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Magnifying glass",
                statement:
                  "Convex lens, object inside F → virtual, upright, magnified.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "u < f \\Rightarrow \\text{virtual upright magnified}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Virtual, upright and magnified",
            commonErrors: ["Saying real — the image cannot be projected."],
          },
        },
        {
          id: "cieolp-u5-lens-images-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a convex lens of focal length 10 cm with an object placed 30 cm away. The object is 4 cm tall. (a) Use the lens formula to calculate the image distance. (b) Calculate the image height. (c) State whether the image is real or virtual. (d) State whether it is upright or inverted.",
          figure: convexLensFigure({
            f: 10,
            u: 30,
            h: 4,
            caption: "f=10 cm, u=30 cm, object height=4 cm.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Thin lens",
                statement:
                  "$\\frac{1}{f}=\\frac{1}{u}+\\frac{1}{v}$; $m=\\frac{v}{u}$.",
              },
            ],
            steps: [
              {
                reasoning: "Use the lens formula.",
                working:
                  "\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate image distance.",
                working: "v = 15\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate magnification and image height.",
                working:
                  "m = \\frac{15}{30} = 0.5,\\ h_i = 0.5 \\times 4 = 2\\ \\text{cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State real and inverted because u > f and v > 0.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $15$ cm (b) $2$ cm (c) real (d) inverted",
            commonErrors: ["Using u=f instead of the lens formula."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u5-reflection-notes",
      title: "Reflection, refraction and lenses — revision notes",
      summary: "i=r, Snell's law, TIR, convex/concave lenses.",
      sections: [
        {
          heading: "Key facts",
          body: "i=r reflection. Snell: n₁sin i=n₂sin r. TIR when i>critical. Convex converges; concave diverges.",
        },
        {
          heading: "Exam technique",
          body: "- Angles from NORMAL not surface.\n- Light bends toward normal entering denser.\n- Concave always virtual upright.",
        },
      ],
    },
  ],
};

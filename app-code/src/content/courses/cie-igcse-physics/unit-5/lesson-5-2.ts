import type { Lesson } from "../../../types.ts";
import {
  concaveLensFigure,
  convexLensFigure,
  mirrorFigure,
  refractionFigure,
} from "../figures.ts";

export const lessonp52: Lesson = {
  id: "ciep-u5-lesson-5-2",
  code: "5-2",
  title: "Reflection and Refraction",
  goal: "I CAN apply laws of reflection and refraction including Snell's law calculations.",
  standards: ["0655 5.2"],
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
      id: "ciep-u5-optics-laws",
      title: "Reflection and refraction laws",
      skill: "Apply laws of reflection and refraction with Snell's law.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 50,
              caption: "Specular reflection: $i = r$ measured from the normal.",
            }),
            body: "**Angle of incidence = angle of reflection** (measured from normal).\n\n- Incident ray, reflected ray, normal all in same plane\n- Flat mirror: image same size, upright, virtual",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1.5,
              n2: 1,
              theta1Deg: 35,
              caption:
                "Leaving glass → bends away from normal; use $n_1\\sin i = n_2\\sin r$.",
            }),
            body: "Light bends when entering different medium (speed changes).\n\n- Toward normal entering denser medium (slower)\n- Away from normal entering less dense (faster)\n- **Snell's law**: n₁ sin i = n₂ sin r\n- Refractive index n = c/v",
          },
          {
            heading: "Critical angle and TIR",
            figure: refractionFigure({
              n1: 1.5,
              n2: 1,
              theta1Deg: 42,
              tir: true,
              caption:
                "Beyond the critical angle there is **no** refracted ray — total internal reflection.",
            }),
            body: "When light goes dense→less dense, angle increases. At critical angle r=90°.\n\nBeyond critical angle: **total internal reflection** — all light reflected.\n\nUses: optical fibres, diamonds, endoscopes.",
          },
        ],
        keyFormulas: [
          { name: "Snell's law", statement: "$n_1 \\sin i = n_2 \\sin r$" },
          { name: "Critical angle", statement: "$\\sin c = \\dfrac{1}{n}$" },
        ],
        workedExample: {
          problem:
            "Light enters glass (n=1.5) at 30°. Find refracted angle (air n=1).",
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 30,
            caption:
              "$\\sin r = \\sin 30°/1.5 \\approx 0.333$ → $r \\approx 19.5°$.",
          }),
          solution:
            "1×sin30 = 1.5×sin r → sin r = 0.5/1.5 = 0.333 → r ≈ 19.5°.",
        },
      },
      questions: [
        {
          id: "ciep-u5-optics-laws-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State the law of reflection.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "i + r = 90°" },
              { id: "b", text: "i = r" },
              { id: "c", text: "i = 2r" },
              { id: "d", text: "i = r/2" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** i = r",
            commonErrors: ["Measuring from surface not normal."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q2",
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
          id: "ciep-u5-optics-laws-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Light in air (n=1) enters water (n=1.33) at 50°. Calculate sin r using n₁sin i = n₂sin r.",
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
          id: "ciep-u5-optics-laws-q4",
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
          id: "ciep-u5-optics-laws-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which equation is Snell's law for refraction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$n_1\\sin i = n_2\\sin r$" },
              { id: "b", text: "$n = \\sin r / \\sin i$" },
              { id: "c", text: "$n_1\\sin r = n_2\\sin i$" },
              { id: "d", text: "$i = r + 90^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "$n_1\\sin i = n_2\\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Recall the refraction relationship.",
                working: "n_1\\sin i = n_2\\sin r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $n_1\\sin i = n_2\\sin r$",
            commonErrors: ["Swapping the incidence and refraction angles."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Light in air enters water of refractive index 1.33 at $60^\\circ$. Given $\\sin 60^\\circ = 0.866$, calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle of refraction",
                answer: 40.6,
                tolerance: 0.1,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "$1\\sin i = n\\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\sin r = \\sin i / n$.",
                working: "\\sin r = 0.866/1.33 = 0.651",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "r = \\sin^{-1}(0.651)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the angle in degrees.",
                working: "r = 40.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$40.6^\\circ$",
            commonErrors: [
              "Using degrees directly in the sine calculation without checking the value.",
            ],
          },
        },
        {
          id: "ciep-u5-optics-laws-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In the law of reflection, the incident ray, reflected ray and normal must be:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perpendicular to each other" },
              { id: "b", text: "At right angles to the mirror" },
              { id: "c", text: "Parallel to the surface" },
              { id: "d", text: "In the same plane" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "Rays and normal are coplanar.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the plane condition.",
                working: "\\text{same plane}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** In the same plane",
            commonErrors: ["Confusing ray direction with ray plane."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A transparent material has refractive index 1.4. Calculate its critical angle.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Critical angle",
                answer: 45.6,
                tolerance: 0.1,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Critical angle",
                statement: "$\\sin c = 1/n$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $n = 1.4$.",
                working: "\\sin c = 1/1.4 = 0.714",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "c = \\sin^{-1}(0.714)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the angle in degrees.",
                working: "c = 45.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$45.6^\\circ$",
            commonErrors: ["Using $\\sin c = n$ instead of $1/n$."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Refractive index is related to the speed of light by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$n = c - v$" },
              { id: "b", text: "$n = c/v$" },
              { id: "c", text: "$n = v/c$" },
              { id: "d", text: "$n = cv$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Refractive index",
                statement: "$n = c/v$",
              },
            ],
            steps: [
              {
                reasoning: "Recall the speed relationship.",
                working: "n = c/v",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $n = c/v$",
            commonErrors: ["Inverting the ratio and giving $n=v/c$."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For total internal reflection, the light must travel:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Along the normal only" },
              {
                id: "b",
                text: "From a denser to a less dense medium above the critical angle",
              },
              { id: "c", text: "From less dense to denser medium" },
              { id: "d", text: "From air into glass below the critical angle" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement: "Denser to less dense, $i>c$.",
              },
            ],
            steps: [
              {
                reasoning: "Recall both TIR conditions.",
                working: "\\text{denser to less dense, } i > c",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** From a denser to a less dense medium above the critical angle",
            commonErrors: ["Mentioning only one of the two conditions."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light travels at $2.0 \\times 10^{8}$ m/s in a medium. Taking $c = 3.0 \\times 10^{8}$ m/s, calculate the refractive index.",
          response: {
            type: "numeric",
            parts: [{ label: "Refractive index", answer: 1.5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Refractive index",
                statement: "$n = c/v$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into $n = c/v$.",
                working: "n = 3.0 \\times 10^{8}/2.0 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the index.",
                working: "n = 1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$n = 1.5$",
            commonErrors: ["Dividing speed by $c$ instead of $c$ by speed."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ray of light travels from glass into air. It bends:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Away from the normal" },
              { id: "b", text: "Back along the incident ray" },
              { id: "c", text: "Toward the normal" },
              { id: "d", text: "Into the glass" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction direction",
                statement: "Away from normal entering less dense medium.",
              },
            ],
            steps: [
              {
                reasoning: "Air is less dense than glass.",
                working: "\\text{away from normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Away from the normal",
            commonErrors: [
              "Using the entering-glass direction instead of leaving glass.",
            ],
          },
        },
        {
          id: "ciep-u5-optics-laws-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light in air enters glass of refractive index 1.5 at $30^\\circ$. Given $\\sin 30^\\circ = 0.5$, calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle of refraction",
                answer: 19.5,
                tolerance: 0.1,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "$\\sin i = n\\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\sin r = \\sin i/n$.",
                working: "\\sin r = 0.5/1.5 = 0.333",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "r = \\sin^{-1}(0.333)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the angle in degrees.",
                working: "r = 19.5^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$19.5^\\circ$",
            commonErrors: ["Multiplying $\\sin i$ by the refractive index."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For specular reflection from a flat mirror:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$i > r$" },
              { id: "b", text: "$i = r$" },
              { id: "c", text: "$i + r = 90^\\circ$" },
              { id: "d", text: "$i < r$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "$i = r$ measured from normal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the reflection law.",
                working: "i = r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $i = r$",
            commonErrors: ["Measuring angles from the mirror surface."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light travels from glass of refractive index 1.5 into air. The angle of refraction is $20^\\circ$ and $\\sin 20^\\circ = 0.342$. Calculate the angle of incidence in glass.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle of incidence",
                answer: 13.2,
                tolerance: 0.1,
                unit: "degrees",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "$n_1\\sin i = n_2\\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Write $1.5\\sin i = \\sin 20^\\circ$.",
                working: "1.5\\sin i = 0.342",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find $\\sin i$.",
                working: "\\sin i = 0.342/1.5 = 0.228",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "i = \\sin^{-1}(0.228) = 13.2^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$13.2^\\circ$",
            commonErrors: ["Multiplying by 1.5 instead of dividing."],
          },
        },
        {
          id: "ciep-u5-optics-laws-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Apply the laws of reflection and refraction to a ray diagram problem.",
          parts: [
            {
              label: "a",
              prompt:
                "State the law of reflection and identify where angles are measured.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use Snell's law to find the refracted angle when light enters a denser medium.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give one use of total internal reflection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optics laws",
                statement: "i=r from normal; Snell's law; TIR in fibres.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Angle of incidence equals angle of reflection.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both are measured from the normal.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Use $n_1\\sin i = n_2\\sin r$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "The ray bends toward the normal in a denser medium.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Optical fibres transmit signals by TIR.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid TIR application is acceptable.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $i=r$ from normal (b) Snell's law gives bending toward normal in denser media (c) optical fibres",
            commonErrors: ["Measuring refraction angles from the surface."],
          },
        },
      ],
    },
    {
      id: "ciep-u5-lens-images",
      title: "Lenses and image formation",
      skill: "Describe convex/concave lenses and image properties.",
      lesson: {
        sections: [
          {
            heading: "Lens types",
            figure: convexLensFigure({
              caption:
                "Convex = converging (positive power); concave = diverging (negative power).",
            }),
            body: "- **Convex (converging)**: thicker middle — converges rays, magnifies\n- **Concave (diverging)**: thinner middle — diverges rays, always virtual upright smaller image",
          },
          {
            heading: "Image formation",
            figure: concaveLensFigure({
              caption:
                "Ray diagram: image position found where refracted rays (or their extensions) meet.",
            }),
            body: "Use ray diagram:\n1. Ray parallel to axis → through focal point (convex)\n2. Ray through centre → straight\n3. Image where rays cross (real) or appear to (virtual)",
          },
          {
            heading: "Magnification",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              h: 1.4,
              caption:
                "$m = \\frac{\\text{image height}}{\\text{object height}} = \\frac{v}{u}$ — negative means inverted.",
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
          problem:
            "Object 2 cm tall, 10 cm from lens. Image 5 cm tall. Find magnification.",
          figure: convexLensFigure({
            f: 4,
            u: 5,
            h: 1.2,
            caption: "$m = 5/2 = 2.5\\times$ — image larger than object.",
          }),
          solution: "m = 5/2 = 2.5× magnification.",
        },
      },
      questions: [
        {
          id: "ciep-u5-lens-images-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which lens converges light rays?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex" },
              { id: "b", text: "Concave" },
              { id: "c", text: "Plano" },
              { id: "d", text: "None" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Convex",
            commonErrors: ["Reversed lens types."],
          },
        },
        {
          id: "ciep-u5-lens-images-q2",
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
          id: "ciep-u5-lens-images-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object 3 cm tall produces image 9 cm tall. Calculate magnification.",
          figure: convexLensFigure({
            f: 4,
            u: 5,
            h: 1.2,
            caption:
              "Image three times taller than the object → magnification $m=3$.",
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
          id: "ciep-u5-lens-images-q4",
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
          id: "ciep-u5-lens-images-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Magnification is calculated as:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$d_o/d_i$" },
              { id: "b", text: "$h_o/h_i$" },
              { id: "c", text: "$d_i+d_o$" },
              { id: "d", text: "$h_i/h_o$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$m = h_i/h_o = d_i/d_o$",
              },
            ],
            steps: [
              {
                reasoning: "Recall the magnification definition.",
                working: "m = h_i/h_o",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $h_i/h_o$",
            commonErrors: ["Inverting the height ratio."],
          },
        },
        {
          id: "ciep-u5-lens-images-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A lens forms an image 18 cm from the lens when the object is 6 cm away. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [{ label: "Magnification", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$m = d_i/d_o$",
              },
            ],
            steps: [
              {
                reasoning: "Use image distance divided by object distance.",
                working: "m = 18/6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the magnification.",
                working: "m = 3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$m = 3$",
            commonErrors: ["Using object distance divided by image distance."],
          },
        },
        {
          id: "ciep-u5-lens-images-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A concave lens always forms an image that is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Virtual and inverted" },
              { id: "b", text: "Real and inverted" },
              { id: "c", text: "Real and magnified" },
              { id: "d", text: "Virtual, upright and diminished" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concave lens",
                statement: "Always virtual, upright, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Recall concave-lens behaviour.",
                working: "\\text{virtual, upright, diminished}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Virtual, upright and diminished",
            commonErrors: ["Assuming concave lenses can form real images."],
          },
        },
        {
          id: "ciep-u5-lens-images-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 4 cm high has magnification 2.5. Calculate the image height.",
          response: {
            type: "numeric",
            parts: [{ label: "Image height", answer: 10, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$h_i = m h_o$",
              },
            ],
            steps: [
              {
                reasoning: "Use $h_i = m h_o$.",
                working: "h_i = 2.5 \\times 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the image height.",
                working: "h_i = 10\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$ cm",
            commonErrors: ["Dividing the object height by magnification."],
          },
        },
        {
          id: "ciep-u5-lens-images-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A real image formed by a lens:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Is always virtual" },
              { id: "b", text: "Is formed where rays actually meet" },
              { id: "c", text: "Is always upright" },
              { id: "d", text: "Cannot be projected on a screen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Real image",
                statement: "Rays actually converge.",
              },
            ],
            steps: [
              {
                reasoning: "Recall real-image formation.",
                working: "\\text{rays actually meet}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Is formed where rays actually meet",
            commonErrors: ["Confusing real and virtual images."],
          },
        },
        {
          id: "ciep-u5-lens-images-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which lens converges parallel rays to a focal point?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Concave" },
              { id: "b", text: "Plane" },
              { id: "c", text: "Prism" },
              { id: "d", text: "Convex" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Convex lens",
                statement: "Converging lens.",
              },
            ],
            steps: [
              {
                reasoning: "Recall lens types.",
                working: "\\text{convex converges}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Convex",
            commonErrors: ["Reversing converging and diverging lenses."],
          },
        },
        {
          id: "ciep-u5-lens-images-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 8 cm high forms an image 4 cm high. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [{ label: "Magnification", answer: 0.5, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$m = h_i/h_o$",
              },
            ],
            steps: [
              {
                reasoning: "Divide image height by object height.",
                working: "m = 4/8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the magnification.",
                working: "m = 0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$m = 0.5$",
            commonErrors: ["Reporting 2 instead of 0.5."],
          },
        },
        {
          id: "ciep-u5-lens-images-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For a convex lens, an object inside the focal length produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A diminished real image" },
              { id: "b", text: "A virtual upright magnified image" },
              { id: "c", text: "No image" },
              { id: "d", text: "A real inverted image" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Inside F",
                statement: "Virtual, upright, magnified.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the inside-F case.",
                working: "\\text{virtual, upright, magnified}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A virtual upright magnified image",
            commonErrors: ["Forgetting the magnifying-glass case."],
          },
        },
        {
          id: "ciep-u5-lens-images-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A lens has magnification 0.5 and the object is 30 cm away. Calculate the image distance.",
          response: {
            type: "numeric",
            parts: [{ label: "Image distance", answer: 15, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$m = d_i/d_o$",
              },
            ],
            steps: [
              {
                reasoning: "Use $d_i = m d_o$.",
                working: "d_i = 0.5 \\times 30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the image distance.",
                working: "d_i = 15\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15$ cm",
            commonErrors: ["Dividing the object distance by magnification."],
          },
        },
        {
          id: "ciep-u5-lens-images-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Magnification greater than 1 means the image is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Virtual only" },
              { id: "b", text: "Larger than the object" },
              { id: "c", text: "Smaller than the object" },
              { id: "d", text: "The same size as the object" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Magnification",
                statement: "$m>1$ means enlarged image.",
              },
            ],
            steps: [
              {
                reasoning: "Interpret the magnification value.",
                working: "m > 1 \\to \\text{larger}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Larger than the object",
            commonErrors: ["Thinking magnification is a percentage."],
          },
        },
        {
          id: "ciep-u5-lens-images-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "A convex lens has magnification 3 and the object is 12 cm from the lens. Calculate the image distance.",
          response: {
            type: "numeric",
            parts: [{ label: "Image distance", answer: 36, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$m = d_i/d_o$",
              },
            ],
            steps: [
              {
                reasoning: "Use $d_i = m d_o$.",
                working: "d_i = 3 \\times 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the image distance.",
                working: "d_i = 36\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$36$ cm",
            commonErrors: ["Using $m = d_o/d_i$ and obtaining 4 cm."],
          },
        },
        {
          id: "ciep-u5-lens-images-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare convex and concave lenses for image formation.",
          parts: [
            {
              label: "a",
              prompt: "Describe how each lens affects parallel rays.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Compare the possible image types.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give one application of each lens type.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Lenses",
                statement:
                  "Convex converges and can form real or virtual images; concave diverges and forms virtual images.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Convex lens converges parallel rays to a focal point.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Concave lens diverges parallel rays as if from a focal point.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Convex can form real or virtual images depending on object distance.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Concave always forms a virtual upright diminished image.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Convex used in magnifying glasses or cameras.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Concave used in glasses for short-sighted people.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) convex converges, concave diverges (b) convex real/virtual, concave virtual only (c) magnifier/camera and short-sight glasses",
            commonErrors: ["Saying a concave lens can form a real image."],
          },
        },
        {
          id: "ciep-u5-lens-images-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The ray diagram shows an object placed beyond twice the focal length of a convex lens. Using the diagram: (a) State whether the image is real or virtual. (b) State whether the image is upright or inverted. (c) State whether the image is magnified or diminished compared with the object.",
          figure: convexLensFigure({
            f: 2,
            u: 6,
            h: 1.4,
            caption:
              "Object beyond $2F$ → image forms between $F$ and $2F$ on the far side.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens image (u > 2f)",
                statement: "Real, inverted, diminished image between F and 2F.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Refracted rays actually cross on the far side → real image.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The image arrow points downward → inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Image height is smaller than object height → diminished (m < 1).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Real, inverted, diminished",
            commonErrors: [
              "Confusing this case with u between f and 2f (which gives a magnified image); saying the image is on the same side as the object.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u5-reflection-notes",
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

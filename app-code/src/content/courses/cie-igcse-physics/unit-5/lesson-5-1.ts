import type { Lesson } from "../../../types.ts";
import {
  concaveLensFigure,
  convexLensFigure,
  mirrorFigure,
  refractionFigure,
  tirPrismFigure,
} from "../figures.ts";

export const lessonp51: Lesson = {
  id: "ciep-u5-lesson-5-1",
  code: "5-1",
  title: "Light: Reflection and Refraction",
  goal: "I CAN explain reflection, refraction, lenses and mirrors using ray diagrams.",
  standards: ["0655 5.1", "0655 5.2"],
  vocabulary: [
    { term: "Reflection", definition: "Light bouncing off a surface; i = r." },
    {
      term: "Refraction",
      definition: "Bending of light entering different medium (speed change).",
    },
    {
      term: "Refractive index",
      definition: "n = sin i / sin r; speed of light in medium.",
    },
    {
      term: "Critical angle",
      definition: "Angle beyond which light totally internally reflects.",
    },
    {
      term: "Total internal reflection",
      definition: "All light reflected when i > critical angle.",
    },
    { term: "Convex lens", definition: "Converging lens — thicker in middle." },
    { term: "Concave lens", definition: "Diverging lens — thinner in middle." },
    {
      term: "Focal length",
      definition: "Distance from lens/mirror to focal point.",
    },
  ],
  concepts: [
    {
      id: "ciep-u5-reflection-refraction",
      title: "Reflection and refraction of light",
      skill:
        "Apply laws of reflection and refraction, explain total internal reflection.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 35,
              caption:
                "Law of reflection: angle of incidence = angle of reflection, measured from the normal.",
            }),
            body: "Law of reflection: **angle of incidence = angle of reflection** (from normal). Plane mirror: virtual, upright, same size image.",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 40,
              caption:
                "Light slows in the denser medium and bends towards the normal.",
            }),
            body: "Light slows in denser medium → bends toward normal entering, away leaving. **Snell's law**: sin i / sin r = n (refractive index). n = c/v.",
          },
          {
            heading: "Total internal reflection",
            figure: tirPrismFigure({
              caption:
                "Beyond the critical angle, all light reflects inside the denser medium — used in optical fibres.",
            }),
            body: "When light goes dense→less dense and i > critical angle → all reflected, none refracted. Critical angle: sin c = 1/n. Uses: optical fibres, diamonds, periscopes.",
          },
        ],
        keyFormulas: [
          { name: "Snell's law", statement: "$\\dfrac{\\sin i}{\\sin r} = n$" },
          { name: "Critical angle", statement: "$\\sin c = \\dfrac{1}{n}$" },
        ],
        workedExample: {
          problem:
            "Light enters glass (n=1.5) at 30°. Find refracted angle if sin r = sin 30/1.5.",
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 30,
            caption:
              "$\\sin r = \\sin 30°/1.5 \\approx 0.333$ → $r \\approx 19.5°$.",
          }),
          solution:
            "sin r = 0.5/1.5 = 0.333 → r ≈ 19.5° — bends toward normal.",
        },
      },
      questions: [
        {
          id: "ciep-u5-reflection-refraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the law of reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "i < r" },
              { id: "b", text: "i + r = 90°" },
              { id: "c", text: "i = r" },
              { id: "d", text: "i > r" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "law", name: "Reflection", statement: "i = r." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "i = r",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** i = r",
            commonErrors: ["Angles measured from surface."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what happens to light entering a denser medium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Refraction",
                statement: "Slows down, bends toward normal.",
              },
            ],
            steps: [
              { reasoning: "Speed decreases.", marks: 1, markCode: "M" },
              { reasoning: "Bends toward normal.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Light slows down and bends toward the normal.",
            commonErrors: ["Bends away — that's exiting to less dense."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain total internal reflection and give one use.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement: "Dense→less dense, i>critical → all reflected.",
              },
            ],
            steps: [
              {
                reasoning: "Conditions: dense to less dense.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "i > critical angle.", marks: 1, markCode: "M" },
              { reasoning: "All light reflected.", marks: 1, markCode: "M" },
              {
                reasoning: "Use: optical fibres/diamonds.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "When light travels from denser to less dense medium at angle > critical angle, all light reflects internally — used in optical fibres and diamonds.",
            commonErrors: ["Not specifying direction of travel."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain refraction using the particle/wave model of light.",
          parts: [
            {
              label: "a",
              prompt: "State what happens to light speed in denser medium.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why light bends toward normal entering glass.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "State what happens when light exits glass.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement:
                  "Speed change → bend; toward normal entering, away exiting.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Slows in denser medium.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "One side of wavefront slows first.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Wavefront turns → bends.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Toward normal entering.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Complete explanation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Speeds up exiting.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Bends away from normal.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) slows (b) wavefront turns toward normal (c) speeds up, away from normal",
            commonErrors: [
              "In (b) saying 'light attracts to glass' — it's wavefront bending.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Angles of incidence and reflection are measured from which line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The incident ray" },
              { id: "b", text: "The reflected ray" },
              { id: "c", text: "The surface" },
              { id: "d", text: "The normal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Angles",
                statement: "Measured from the normal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the convention.",
                working: "\\text{from normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The normal",
            commonErrors: ["Measuring from the surface instead of the normal."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "Light in air enters glass of refractive index 1.5 at $40^\\circ$. Given $\\sin 40^\\circ = 0.643$, calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle of refraction",
                answer: 25.4,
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
                statement: "$\\sin i / \\sin r = n$",
              },
            ],
            steps: [
              {
                reasoning: "Use $\\sin r = \\sin i / n$.",
                working: "\\sin r = 0.643 / 1.5 = 0.429",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "r = \\sin^{-1}(0.429)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the angle in degrees.",
                working: "r = 25.4^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$25.4^\\circ$",
            commonErrors: [
              "Multiplying by the refractive index instead of dividing.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Total internal reflection can occur only when light travels from which media?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Air to glass" },
              { id: "b", text: "Water to air at any angle" },
              { id: "c", text: "Glass to air" },
              { id: "d", text: "Air to water" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR direction",
                statement: "Denser to less dense medium.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the direction condition.",
                working: "\\text{denser} \\to \\text{less dense}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Glass to air",
            commonErrors: [
              "Choosing a direction from less dense to denser medium.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Glass has refractive index 1.5. Calculate its critical angle.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Critical angle",
                answer: 41.8,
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
                reasoning: "Substitute $n = 1.5$.",
                working: "\\sin c = 1/1.5 = 0.667",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "c = \\sin^{-1}(0.667)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the angle in degrees.",
                working: "c = 41.8^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$41.8^\\circ$",
            commonErrors: [
              "Forgetting that the critical angle is measured in the denser medium.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which application relies on total internal reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An optical fibre" },
              { id: "b", text: "A concave mirror" },
              { id: "c", text: "A thermometer" },
              { id: "d", text: "A plane mirror" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "TIR uses",
                statement: "Optical fibres and diamonds.",
              },
            ],
            steps: [
              {
                reasoning: "Recall a TIR application.",
                working: "\\text{optical fibre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** An optical fibre",
            commonErrors: ["Choosing a device based only on reflection."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The image formed by a plane mirror is always:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Real and diminished" },
              { id: "b", text: "Virtual and magnified" },
              { id: "c", text: "Virtual, upright and the same size" },
              { id: "d", text: "Real and inverted" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Plane mirror",
                statement: "Virtual, upright, same size.",
              },
            ],
            steps: [
              {
                reasoning: "Recall mirror image properties.",
                working: "\\text{virtual, upright, same size}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Virtual, upright and the same size",
            commonErrors: ["Describing the image as real."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light passes from air into a material. The angle of incidence is $53^\\circ$ with $\\sin i = 0.80$, and the angle of refraction has $\\sin r = 0.50$. Calculate the refractive index of the material.",
          response: {
            type: "numeric",
            parts: [{ label: "Refractive index", answer: 1.6, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Refractive index",
                statement: "$n = \\sin i / \\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute the sine values.",
                working: "n = 0.80 / 0.50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the index.",
                working: "n = 1.6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$n = 1.6$",
            commonErrors: [
              "Dividing $\\sin r$ by $\\sin i$ and obtaining 0.625.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ray of light travels from air into water. Which way does it bend?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Away from the normal" },
              { id: "b", text: "Parallel to the surface" },
              { id: "c", text: "It does not bend" },
              { id: "d", text: "Toward the normal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction direction",
                statement: "Toward normal entering a denser medium.",
              },
            ],
            steps: [
              {
                reasoning: "Water is denser than air.",
                working: "\\text{toward normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Toward the normal",
            commonErrors: ["Describing the direction for light leaving water."],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light travels through a medium of refractive index 1.33. Calculate its speed in the medium, taking the speed of light in air as $3.0 \\times 10^{8}$ m/s.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Speed",
                answer: 226000000,
                tolerance: 1000000,
                unit: "m/s",
              },
            ],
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
                reasoning: "Rearrange to $v = c/n$.",
                working: "v = 3.0 \\times 10^{8} / 1.33",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the speed.",
                working: "v = 2.26 \\times 10^{8}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value in m/s.",
                working: "2.26 \\times 10^{8}\\ \\text{m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.26 \\times 10^{8}$ m/s",
            commonErrors: [
              "Multiplying by the refractive index instead of dividing.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which situation produces total internal reflection?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Light leaving glass into air at an angle greater than the critical angle",
              },
              { id: "b", text: "Light entering glass from air at $30^\\circ$" },
              { id: "c", text: "Light passing straight through a window" },
              { id: "d", text: "Light reflecting from a plane mirror" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR conditions",
                statement: "Denser to less dense and $i > c$.",
              },
            ],
            steps: [
              {
                reasoning: "Check both TIR conditions.",
                working: "\\text{denser to less dense and } i > c",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Light leaving glass into air beyond the critical angle",
            commonErrors: [
              "Forgetting the angle must exceed the critical angle.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Light travels from glass of refractive index 1.5 into air. The angle of refraction is $30^\\circ$. Calculate the angle of incidence in the glass.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Angle of incidence",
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
                statement: "$n_1\\sin i = n_2\\sin r$",
              },
            ],
            steps: [
              {
                reasoning: "Write $1.5\\sin i = 1\\times\\sin 30^\\circ$.",
                working: "1.5\\sin i = 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "So $\\sin i = 0.333$.",
                working: "\\sin i = 0.5/1.5 = 0.333",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "i = \\sin^{-1}(0.333) = 19.5^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$19.5^\\circ$",
            commonErrors: [
              "Using the glass index on the wrong side of the equation.",
            ],
          },
        },
        {
          id: "ciep-u5-reflection-refraction-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare reflection, refraction and total internal reflection.",
          parts: [
            {
              label: "a",
              prompt:
                "State the law of reflection and one image property of a plane mirror.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how refraction depends on the two media.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "State the conditions for total internal reflection.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Optics comparison",
                statement:
                  "i=r; refraction from speed change; TIR from critical angle.",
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
                reasoning: "Image is virtual, upright and same size.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Light changes speed in different media.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "It bends toward the normal entering denser media.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Light must travel from denser to less dense medium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "The angle of incidence must exceed the critical angle.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $i=r$; plane mirror image is virtual, upright and same size (b) speed change causes bending toward the normal in denser media (c) denser to less dense medium with $i>c$",
            commonErrors: [
              "Omitting one of the two conditions for total internal reflection.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u5-lenses",
      title: "Lenses and image formation",
      skill: "Describe image formation by convex and concave lenses.",
      lesson: {
        sections: [
          {
            heading: "Convex (converging) lens",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              h: 1.4,
              caption:
                "Convex lens converges rays — real inverted image when $u > f$.",
            }),
            body: "Object beyond F → real, inverted image (smaller if far, larger if near).\nObject at F → no image (rays parallel).\nObject inside F → virtual, upright, magnified image (magnifying glass).",
          },
          {
            heading: "Concave (diverging) lens",
            figure: concaveLensFigure({
              f: 2,
              u: 5,
              h: 1.4,
              caption:
                "Concave lens diverges rays — always forms a virtual, upright, diminished image.",
            }),
            body: "Always forms **virtual, upright, diminished** image regardless of object position.",
          },
          {
            heading: "Ray rules",
            figure: convexLensFigure({
              f: 2,
              u: 4.5,
              h: 1.3,
              caption:
                "Three principal rays: parallel→through F; through F→parallel; through O undeviated.",
            }),
            body: "1. Ray parallel to axis → through far focal point (convex) / appears from near F (concave).\n2. Ray through optical centre → straight through.\n3. Ray through near F → emerges parallel (convex).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "What type of image does a convex lens form when object is inside focal length?",
          figure: convexLensFigure({
            f: 3,
            u: 2,
            h: 1.2,
            caption:
              "Object inside $f$ → rays diverge on the far side; virtual image forms on the object side (magnifying glass).",
          }),
          solution: "Virtual, upright, magnified — used in magnifying glasses.",
        },
      },
      questions: [
        {
          id: "ciep-u5-lenses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What type of lens is a magnifying glass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex" },
              { id: "b", text: "Prism" },
              { id: "c", text: "Concave" },
              { id: "d", text: "Plane" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Magnifying glass",
                statement: "Convex lens, object inside F.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{convex}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Convex",
            commonErrors: ["Concave always diminishes."],
          },
        },
        {
          id: "ciep-u5-lenses-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the image formed by a concave lens.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concave lens",
                statement: "Virtual, upright, diminished.",
              },
            ],
            steps: [
              { reasoning: "Type.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Virtual, upright and diminished image.",
            commonErrors: ["Saying real/inverted — concave always virtual."],
          },
        },
        {
          id: "ciep-u5-lenses-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a convex lens can produce both real and virtual images.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convex lens",
                statement: "Real when rays converge; virtual when diverge.",
              },
            ],
            steps: [
              {
                reasoning: "Object beyond F → rays converge → real.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Object inside F → rays diverge → virtual.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Depends on object distance.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "When object is beyond focal point, refracted rays converge forming real image; when inside F, rays diverge appearing to come from virtual image.",
            commonErrors: ["Not linking to object position."],
          },
        },
        {
          id: "ciep-u5-lenses-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe image formation by a convex lens for an object beyond 2F.",
          parts: [
            { label: "a", prompt: "State the image properties.", marks: 3 },
            { label: "b", prompt: "Describe the ray diagram.", marks: 3 },
            { label: "c", prompt: "Explain a practical use.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement: "Beyond 2F → real, inverted, diminished.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Real.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Inverted.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Diminished.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Ray parallel → through far F.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ray through centre → straight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rays cross at image point.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Camera/eye focusing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Real image on sensor/retina.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) real,inverted,diminished (b) 2 rays cross (c) camera/eye",
            commonErrors: [
              "In (a) saying magnified — beyond 2F is diminished.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ray passing through the optical centre of a thin lens is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Absorbed" },
              { id: "b", text: "Reflected back" },
              { id: "c", text: "Deviated strongly" },
              { id: "d", text: "Undeviated" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Ray rule",
                statement:
                  "Ray through optical centre passes straight through.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the central-ray rule.",
                working: "\\text{undeviated}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Undeviated",
            commonErrors: ["Applying the focal-point rule to the centre ray."],
          },
        },
        {
          id: "ciep-u5-lenses-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object of height 1.5 cm produces an image 4.5 cm high. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [{ label: "Magnification", answer: 3, unit: "" }],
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
                reasoning: "Use image height divided by object height.",
                working: "m = 4.5/1.5",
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
            commonErrors: ["Dividing the object height by the image height."],
          },
        },
        {
          id: "ciep-u5-lenses-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "For a convex lens, an object placed exactly at the focal point produces:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No image because rays emerge parallel" },
              { id: "b", text: "A diminished real image" },
              { id: "c", text: "A real inverted image" },
              { id: "d", text: "A virtual upright image" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Object at F",
                statement: "Emergent rays are parallel.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the focal-point case.",
                working: "\\text{parallel rays, no image}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** No image because rays emerge parallel",
            commonErrors: ["Assuming every object position forms an image."],
          },
        },
        {
          id: "ciep-u5-lenses-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A convex lens forms an image with magnification 2. The object is 15 cm from the lens. Calculate the image distance.",
          response: {
            type: "numeric",
            parts: [{ label: "Image distance", answer: 30, unit: "cm" }],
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
                reasoning: "Use $m = d_i/d_o$.",
                working: "2 = d_i/15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rearrange for image distance.",
                working: "d_i = 2 \\times 15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the distance in cm.",
                working: "d_i = 30\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30$ cm",
            commonErrors: ["Using the inverse magnification ratio."],
          },
        },
        {
          id: "ciep-u5-lenses-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A concave lens always produces an image that is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Virtual, upright and diminished" },
              { id: "b", text: "Virtual and inverted" },
              { id: "c", text: "Real and magnified" },
              { id: "d", text: "Real and inverted" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concave lens",
                statement: "Virtual, upright, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Recall concave-lens image properties.",
                working: "\\text{virtual, upright, diminished}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Virtual, upright and diminished",
            commonErrors: ["Treating a concave lens as converging."],
          },
        },
        {
          id: "ciep-u5-lenses-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about a virtual image is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is always inverted" },
              { id: "b", text: "It cannot be projected on a screen" },
              { id: "c", text: "It is formed where rays actually meet" },
              { id: "d", text: "It can always be projected on a screen" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Virtual image",
                statement: "Rays only appear to come from it.",
              },
            ],
            steps: [
              {
                reasoning: "Recall that virtual images cannot be projected.",
                working: "\\text{cannot be projected}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It cannot be projected on a screen",
            commonErrors: ["Confusing virtual images with real images."],
          },
        },
        {
          id: "ciep-u5-lenses-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "A lens has magnification 0.5 and the object height is 6 cm. Calculate the image height.",
          response: {
            type: "numeric",
            parts: [{ label: "Image height", answer: 3, unit: "cm" }],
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
                reasoning: "Rearrange to $h_i = m h_o$.",
                working: "h_i = 0.5 \\times 6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the image height.",
                working: "h_i = 3\\ \\text{cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ cm",
            commonErrors: [
              "Dividing by the magnification instead of multiplying.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For a convex lens, which object position gives a real, inverted, magnified image?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "At F" },
              { id: "b", text: "Between F and 2F" },
              { id: "c", text: "Inside F" },
              { id: "d", text: "Beyond 2F" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement:
                  "Between F and 2F gives real inverted magnified image.",
              },
            ],
            steps: [
              {
                reasoning: "Recall image cases for a convex lens.",
                working: "F < u < 2F",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Between F and 2F",
            commonErrors: [
              "Choosing beyond 2F, which gives a diminished image.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 5 cm high forms an image 2.5 cm high. Calculate the magnification.",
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
                working: "m = 2.5/5",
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
            commonErrors: [
              "Reporting 2 instead of 0.5 by inverting the ratio.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When an object is beyond 2F for a convex lens, the image is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Real, inverted and diminished" },
              { id: "b", text: "Virtual, upright and diminished" },
              { id: "c", text: "Real, inverted and magnified" },
              { id: "d", text: "Virtual, upright and magnified" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Beyond 2F",
                statement: "Real, inverted, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the beyond-2F image case.",
                working: "\\text{real, inverted, diminished}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Real, inverted and diminished",
            commonErrors: [
              "Confusing the beyond-2F and between-F-and-2F cases.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "A lens forms an image 20 cm from the lens when the object is 10 cm away. Calculate the magnification using $m = d_i/d_o$.",
          response: {
            type: "numeric",
            parts: [{ label: "Magnification", answer: 2, unit: "" }],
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
                reasoning: "Substitute the distances.",
                working: "m = 20/10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the magnification.",
                working: "m = 2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$m = 2$",
            commonErrors: ["Using object distance divided by image distance."],
          },
        },
        {
          id: "ciep-u5-lenses-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe the image formed by a convex lens for three object positions.",
          parts: [
            { label: "a", prompt: "Object beyond 2F.", marks: 2 },
            { label: "b", prompt: "Object between F and 2F.", marks: 2 },
            { label: "c", prompt: "Object inside F.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens cases",
                statement:
                  "Beyond 2F: real inverted diminished; F-2F: real inverted magnified; inside F: virtual upright magnified.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Image is real and inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Image is diminished.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Image is real and inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Image is magnified.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Image is virtual and upright.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Image is magnified, as in a magnifying glass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) real, inverted, diminished (b) real, inverted, magnified (c) virtual, upright, magnified",
            commonErrors: [
              "Giving the same image type for every object position.",
            ],
          },
        },
        {
          id: "ciep-u5-lenses-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The ray diagram shows an object placed between F and 2F of a convex lens. Using the diagram: (a) State whether the image is real or virtual. (b) State whether the image is upright or inverted. (c) State whether the image is magnified or diminished.",
          figure: convexLensFigure({
            f: 2,
            u: 3,
            h: 1.2,
            caption:
              "Object between $F$ and $2F$ → rays cross beyond $2F$ on the far side.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens image (F < u < 2f)",
                statement: "Real, inverted, magnified image beyond 2F.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Refracted rays cross on the far side of the lens → real image.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The image arrow points downward → inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Image height exceeds object height → magnified.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Real, inverted, magnified",
            commonErrors: [
              "Confusing this case with u > 2f (diminished); saying the image is on the same side as the object.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u5-light-notes",
      title: "Light — revision notes",
      summary: "i=r, Snell's law, TIR, convex/concave lens images.",
      sections: [
        {
          heading: "Key facts",
          body: "Reflection: i=r. Refraction: sin i/sin r = n; slows in denser → toward normal. TIR: dense→less dense, i>critical. Convex: real if beyond F, virtual if inside. Concave: always virtual/upright/diminished.",
        },
        {
          heading: "Exam technique",
          body: "- Convex inside F = magnifying glass (virtual).\n- Concave always virtual — never real.",
        },
      ],
    },
  ],
};

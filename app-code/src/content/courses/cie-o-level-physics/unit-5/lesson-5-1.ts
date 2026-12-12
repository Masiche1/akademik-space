import type { Lesson } from "../../../types.ts";
import {
  concaveLensFigure,
  convexLensFigure,
  mirrorFigure,
  refractionFigure,
} from "../figures.ts";

export const lessonp51: Lesson = {
  id: "olphys-u5-lesson-5-1",
  code: "5-1",
  title: "Light: Reflection and Refraction",
  goal: "I CAN explain reflection, refraction, lenses and mirrors using ray diagrams.",
  standards: ["5054 5.1", "5054 5.2"],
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
      id: "olphys-u5-reflection-refraction",
      title: "Reflection and refraction of light",
      skill:
        "Apply laws of reflection and refraction, explain total internal reflection.",
      lesson: {
        sections: [
          {
            heading: "Reflection",
            figure: mirrorFigure({
              thetaI: 45,
              caption: "Angle of incidence equals angle of reflection.",
            }),
            body: "Law of reflection: **angle of incidence = angle of reflection** (from normal). Plane mirror: virtual, upright, same size image.",
          },
          {
            heading: "Refraction",
            figure: refractionFigure({
              n1: 1,
              n2: 1.5,
              theta1Deg: 35,
              caption:
                "Light bends towards the normal entering a denser medium.",
            }),
            body: "Light slows in denser medium → bends toward normal entering, away leaving. **Snell's law**: sin i / sin r = n (refractive index). n = c/v.",
          },
          {
            heading: "Total internal reflection",
            figure: refractionFigure({
              n1: 1.5,
              n2: 1,
              theta1Deg: 50,
              tir: true,
              caption:
                "Total internal reflection occurs beyond the critical angle.",
            }),
            body: "When light goes dense→less dense and i > critical angle → all reflected, none refracted. Critical angle: sin c = 1/n. Uses: optical fibres, diamonds, periscopes.",
          },
        ],
        keyFormulas: [
          { name: "Snell's law", statement: "$\\dfrac{\\sin i}{\\sin r} = n$" },
          { name: "Critical angle", statement: "$\\sin c = \\dfrac{1}{n}$" },
        ],
        workedExample: {
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 40,
            caption: "Refraction at air-glass boundary.",
          }),
          problem:
            "Light enters glass (n=1.5) at 30°. Find refracted angle if sin r = sin 30/1.5.",
          solution:
            "sin r = 0.5/1.5 = 0.333 → r ≈ 19.5° — bends toward normal.",
        },
      },
      questions: [
        {
          id: "olphys-u5-reflection-refraction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the law of reflection?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "i + r = 90°" },
              { id: "b", text: "i = r" },
              { id: "c", text: "i > r" },
              { id: "d", text: "i < r" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** i = r",
            commonErrors: ["Angles measured from surface."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q2",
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
          id: "olphys-u5-reflection-refraction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain total internal reflection and give one use.",
          figure: refractionFigure({
            n1: 1.5,
            n2: 1,
            theta1Deg: 48,
            tir: true,
            caption: "Critical angle and TIR.",
          }),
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
          id: "olphys-u5-reflection-refraction-q4",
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
          id: "olphys-u5-reflection-refraction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A ray of light strikes a plane mirror at an angle of incidence of $35^\\circ$. What is the angle between the incident ray and the reflected ray?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$35^\\circ$" },
              { id: "b", text: "$70^\\circ$" },
              { id: "c", text: "$90^\\circ$" },
              { id: "d", text: "$55^\\circ$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Reflection",
                statement: "i = r; angle between rays = i + r = 2i.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Angle between incident and reflected rays is i + r = 2i.",
                working: "2 \\times 35^\\circ = 70^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $70^\\circ$",
            commonErrors: [
              "Answering $35^\\circ$ — that is only the angle of incidence.",
            ],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light in air enters a block of glass of refractive index 1.5 at an angle of incidence of $30^\\circ$. Calculate the angle of refraction.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "angle of refraction",
                answer: 19.5,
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
                reasoning: "Apply Snell's law to find sin r.",
                working:
                  "\\sin r = \\frac{\\sin 30^\\circ}{1.5} = \\frac{0.5}{1.5} = 0.333",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse sine.",
                working: "r = \\sin^{-1}(0.333) = 19.5^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "19.5°",
            commonErrors: [
              "Assuming the refracted angle equals the angle of incidence.",
            ],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Total internal reflection occurs when light travels...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "from air into glass at any angle" },
              { id: "b", text: "from a less dense medium to a denser medium" },
              { id: "c", text: "parallel to the boundary between two media" },
              {
                id: "d",
                text: "from a denser medium to a less dense medium at an angle greater than the critical angle",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement: "Dense to less dense, i > critical angle.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the conditions for TIR.",
                working:
                  "\\text{dense} \\rightarrow \\text{less dense},\\ i > c",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** From a denser medium to a less dense medium at an angle greater than the critical angle",
            commonErrors: ["Reversing the direction of travel."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Light enters a denser medium such as glass. Which statement is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It speeds up and bends toward the normal" },
              { id: "b", text: "It speeds up and bends away from the normal" },
              { id: "c", text: "Its speed is unchanged and it does not bend" },
              { id: "d", text: "It slows down and bends toward the normal" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement: "Slower in denser medium → bends toward normal.",
              },
            ],
            steps: [
              {
                reasoning: "Recall speed change and bending direction.",
                working: "v \\downarrow \\Rightarrow \\text{toward normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It slows down and bends toward the normal",
            commonErrors: [
              "Confusing entry into denser medium with exit into less dense.",
            ],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the critical angle for glass of refractive index 1.5. ($\\sin c = 1/n$)",
          response: {
            type: "numeric",
            parts: [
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
                name: "Critical angle",
                statement: "sin c = 1/n.",
              },
            ],
            steps: [
              {
                reasoning: "sin c = 1/1.5 = 0.667.",
                working: "\\sin c = \\frac{1}{1.5} = 0.667",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "c = sin⁻¹(0.667) ≈ 41.8°.",
                working: "c = \\sin^{-1}(0.667) = 41.8^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "41.8°",
            commonErrors: [
              "Forgetting the inverse sine — sin c is not the critical angle.",
            ],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Optical fibres transmit signals as pulses of light over long distances. Explain how total internal reflection makes this possible.",
          parts: [
            {
              label: "a",
              prompt:
                "State the two conditions needed for total internal reflection.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why the light signal stays inside the fibre.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "TIR",
                statement:
                  "Dense core to less dense cladding, angle > critical → all light reflected.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Light travels from denser medium (core) to less dense medium (cladding).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Angle of incidence greater than the critical angle.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "All light is reflected at the core–cladding boundary.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "No light escapes, so the signal is carried with little loss.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) denser to less dense medium, i > critical angle (b) light totally reflected at boundary, stays inside fibre",
            commonErrors: ["Saying light is 'absorbed' by the cladding."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The refractive index $n$ of a medium is defined as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$n = \\sin i \\times \\sin r$" },
              { id: "b", text: "$n = \\dfrac{c}{v}$" },
              { id: "c", text: "$n = \\dfrac{v}{c}$" },
              { id: "d", text: "$n = \\dfrac{\\sin r}{\\sin i}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Refractive index",
                statement: "n = c/v = sin i / sin r.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the definition.",
                working: "n = \\frac{c}{v}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $n = \\dfrac{c}{v}$",
            commonErrors: ["Inverting the ratio — n > 1 requires c/v."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Light travels through a block of glass of refractive index 1.5. Calculate the speed of light in the glass. (The speed of light in a vacuum is $c = 3.0 \\times 10^{8}$ m/s.)",
          response: {
            type: "numeric",
            parts: [{ label: "speed", answer: 2e8, unit: "m/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Refractive index",
                statement: "n = c/v → v = c/n.",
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
                reasoning: "= 2.0 × 10⁸ m/s.",
                working: "v = 2.0 \\times 10^{8} \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.0 \\times 10^{8}$ m/s",
            commonErrors: ["Multiplying by n instead of dividing."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A coin lying at the bottom of a bowl of water appears to be nearer the surface than it really is. Explain this observation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Refraction",
                statement:
                  "Light bends away from normal exiting water → apparent position raised.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Light from the coin refracts as it passes from water into air.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It bends away from the normal when leaving the denser medium.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The refracted rays reaching the eye appear to come from a higher point.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The brain interprets the image as nearer the surface.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Light from the coin bends away from the normal as it exits the water, so the rays appear to come from a point nearer the surface — the coin looks raised.",
            commonErrors: [
              "Saying light 'bends toward' the normal on exiting.",
            ],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Angles of incidence and reflection are measured from...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the reflected ray" },
              { id: "b", text: "the incident ray" },
              { id: "c", text: "the mirror surface" },
              { id: "d", text: "the normal" },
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
                reasoning: "Recall.",
                working: "\\text{from normal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** The normal",
            commonErrors: ["Measuring from the mirror surface."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A ray of light in air strikes a block of glass of refractive index 1.5 at an angle of incidence of $40^\\circ$. (a) Calculate the angle of refraction. (b) Calculate the speed of light in the glass. Take $c = 3.0 \\times 10^{8}$ m/s and $\\sin 40^\\circ = 0.643$.",
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 40,
            caption: "Air to glass refraction.",
          }),
          response: {
            type: "numeric",
            parts: [
              {
                label: "angle of refraction",
                answer: 25.4,
                tolerance: 0.1,
                unit: "°",
              },
              { label: "speed", answer: 2.0e8, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell + n=c/v",
                statement: "sin i / sin r = n; v = c/n.",
              },
            ],
            steps: [
              {
                reasoning: "sin r = sin i / n = 0.643 / 1.5 = 0.429.",
                working: "\\sin r = \\frac{0.643}{1.5} = 0.429",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "r = sin⁻¹(0.429) = 25.4°.",
                working: "r = \\sin^{-1}(0.429) = 25.4^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "v = c/n = 3.0 × 10⁸ / 1.5 = 2.0 × 10⁸ m/s.",
                working:
                  "v = \\frac{3.0 \\times 10^{8}}{1.5} = 2.0 \\times 10^{8} \\text{ m/s}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "r = 25.4°, v = $2.0 \\times 10^{8}$ m/s",
            commonErrors: ["Using n = 1.5 in the wrong direction for speed."],
          },
        },
        {
          id: "olphys-u5-reflection-refraction-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student investigates refraction by directing a ray of light at a glass block and measuring the angles of incidence and refraction. Describe how the student can use these measurements to determine the refractive index of the glass.",
          parts: [
            {
              label: "a",
              prompt: "State the equation the student should use.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Describe how the measurements should be taken.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Explain how a graph of $\\sin i$ against $\\sin r$ can be used.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Snell's law",
                statement: "n = sin i / sin r = gradient of sin i vs sin r.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "sin i / sin r = n.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Measure i and r with a protractor at the point of incidence on the block face.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Repeat for several different angles of incidence.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Gradient of sin i against sin r equals n.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) n = sin i / sin r (b) measure i and r at several angles (c) gradient = n",
            commonErrors: [
              "Plotting angles in degrees instead of sine values.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u5-lenses",
      title: "Lenses and image formation",
      skill: "Describe image formation by convex and concave lenses.",
      lesson: {
        sections: [
          {
            heading: "Convex (converging) lens",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              h: 1.6,
              caption: "Convex lens converges rays to a real image.",
            }),
            body: "Object beyond F → real, inverted image (smaller if far, larger if near).\nObject at F → no image (rays parallel).\nObject inside F → virtual, upright, magnified image (magnifying glass).",
          },
          {
            heading: "Concave (diverging) lens",
            figure: concaveLensFigure({
              f: 2,
              u: 5,
              h: 1.6,
              caption: "Concave lens diverges rays; image is virtual.",
            }),
            body: "Always forms **virtual, upright, diminished** image regardless of object position.",
          },
          {
            heading: "Ray rules",
            figure: convexLensFigure({
              f: 2,
              u: 6,
              h: 1.4,
              caption: "Three principal rays locate the image.",
            }),
            body: "1. Ray parallel to axis → through far focal point (convex) / appears from near F (concave).\n2. Ray through optical centre → straight through.\n3. Ray through near F → emerges parallel (convex).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: concaveLensFigure({
            f: 2,
            u: 4,
            h: 1.4,
            caption: "Virtual upright magnified image.",
          }),
          problem:
            "What type of image does a convex lens form when object is inside focal length?",
          solution: "Virtual, upright, magnified — used in magnifying glasses.",
        },
      },
      questions: [
        {
          id: "olphys-u5-lenses-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What type of lens is a magnifying glass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex" },
              { id: "b", text: "Plane" },
              { id: "c", text: "Concave" },
              { id: "d", text: "Prism" },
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
          id: "olphys-u5-lenses-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the image formed by a concave lens.",
          figure: concaveLensFigure({
            caption: "Concave lens image properties.",
          }),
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
          id: "olphys-u5-lenses-q3",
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
          id: "olphys-u5-lenses-q4",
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
          id: "olphys-u5-lenses-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which type of lens is used as a magnifying glass?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex" },
              { id: "b", text: "Concave" },
              { id: "c", text: "Prism" },
              { id: "d", text: "Plane" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Magnifying glass",
                statement: "Convex lens with object inside F.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{convex lens}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Convex",
            commonErrors: ["Concave always produces a diminished image."],
          },
        },
        {
          id: "olphys-u5-lenses-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "An object is placed exactly at the focal point of a convex lens. What happens to the refracted rays?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "They emerge parallel to each other, so no image is formed",
              },
              { id: "b", text: "They converge to form a real image" },
              { id: "c", text: "They are reflected back toward the object" },
              { id: "d", text: "They diverge as if from a virtual image" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement: "Object at F → refracted rays parallel → no image.",
              },
            ],
            steps: [
              {
                reasoning: "Recall ray behaviour at F.",
                working: "u = f \\Rightarrow \\text{parallel rays}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** They emerge parallel, so no image is formed",
            commonErrors: [
              "Thinking an image forms at infinity — the rays are parallel.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what is meant by a virtual image.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Virtual image",
                statement:
                  "Image where rays only appear to come from; cannot be projected.",
              },
            ],
            steps: [
              {
                reasoning: "Rays do not actually meet at the image point.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They appear to diverge from the image; cannot be projected on a screen.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An image formed where the refracted rays only appear to come from; it cannot be projected onto a screen.",
            commonErrors: [
              "Confusing virtual with real — virtual rays never actually converge.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 2.0 cm tall forms an image 8.0 cm tall using a convex lens. Calculate the magnification of the image.",
          response: {
            type: "numeric",
            parts: [{ label: "magnification", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = image height / object height.",
              },
            ],
            steps: [
              {
                reasoning: "m = 8.0 / 2.0.",
                working: "m = \\frac{8.0}{2.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4 (image four times taller).",
                working: "m = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Inverting the ratio to get 0.25."],
          },
        },
        {
          id: "olphys-u5-lenses-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "A ray of light passing through the optical centre of a thin lens...",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "is deviated so that it passes through the focal point",
              },
              { id: "b", text: "passes through without changing direction" },
              { id: "c", text: "is reflected back toward the source" },
              { id: "d", text: "is absorbed by the lens" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Optical centre",
                statement: "Ray through optical centre is undeviated.",
              },
            ],
            steps: [
              {
                reasoning: "Recall ray rule.",
                working: "\\text{centre ray undeviated}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Passes through without changing direction",
            commonErrors: ["Confusing with the ray through the focal point."],
          },
        },
        {
          id: "olphys-u5-lenses-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An object is placed between F and 2F of a convex lens. Describe the image formed.",
          parts: [
            {
              label: "a",
              prompt: "Describe the paths of two rays used in the ray diagram.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the position and nature of the image.",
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
                  "Object between F and 2F → real, inverted, magnified image beyond 2F.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Ray parallel to axis passes through far focal point after the lens.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Ray through optical centre passes straight; rays cross beyond 2F.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Image is real and inverted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Magnified, formed beyond 2F on the other side.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) two rays cross beyond 2F (b) real, inverted, magnified image beyond 2F",
            commonErrors: ["Placing the image between F and 2F."],
          },
        },
        {
          id: "olphys-u5-lenses-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An object of height 4.0 cm is placed 12 cm from a convex lens. The image is formed 24 cm from the lens on the opposite side. (a) Calculate the magnification. (b) Calculate the height of the image.",
          response: {
            type: "numeric",
            parts: [
              { label: "magnification", answer: 2 },
              { label: "image height", answer: 8, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement:
                  "m = image distance / object distance = image height / object height.",
              },
            ],
            steps: [
              {
                reasoning: "m = d_i / d_o = 24 / 12 = 2.",
                working: "m = \\frac{24}{12} = 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "h_i = m × h_o = 2 × 4.0 = 8 cm.",
                working: "h_i = 2 \\times 4.0 = 8 \\text{ cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both answers with units where needed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "m = 2, image height = 8 cm",
            commonErrors: [
              "Using object distance in place of image distance for magnification.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which statement about a concave (diverging) lens is always correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It converges parallel rays to a focal point" },
              { id: "b", text: "It forms a real, inverted image" },
              {
                id: "c",
                text: "It forms a virtual, upright, diminished image",
              },
              {
                id: "d",
                text: "It can form a magnified image of a near object",
              },
            ],
            correctChoiceId: "c",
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
                reasoning: "Recall.",
                working: "\\text{virtual, upright, diminished}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** It forms a virtual, upright, diminished image",
            commonErrors: ["Treating concave like a converging lens."],
          },
        },
        {
          id: "olphys-u5-lenses-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a virtual image cannot be projected onto a screen.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Virtual image",
                statement:
                  "Rays only appear to come from image; they actually diverge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The image is formed where refracted rays only appear to originate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "After passing the lens the rays actually diverge.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A screen needs rays to actually converge on it to form a picture.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since the rays never meet, no image can be projected.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Virtual image rays only appear to come from a point — they actually diverge after the lens, so they never converge on a screen.",
            commonErrors: [
              "Saying virtual images are 'too faint' rather than geometrically impossible.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "An object 3.0 cm tall forms an image 1.0 cm tall using a lens. Calculate the magnification of the image.",
          response: {
            type: "numeric",
            parts: [{ label: "magnification", answer: 0.33, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "m = image height / object height.",
              },
            ],
            steps: [
              {
                reasoning: "m = 1.0 / 3.0.",
                working: "m = \\frac{1.0}{3.0}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m ≈ 0.33 — the image is diminished.",
                working: "m = 0.33",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0.33",
            commonErrors: [
              "Leaving the answer as 3 instead of the fraction 1/3.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "A convex lens produces a magnified virtual image when the object is placed...",
          figure: convexLensFigure({
            f: 2,
            u: 5,
            h: 1.6,
            caption: "Object inside focal length gives virtual image.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "inside the focal length" },
              { id: "b", text: "beyond 2F" },
              { id: "c", text: "exactly at 2F" },
              { id: "d", text: "between F and 2F" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Convex lens",
                statement: "Object inside F → virtual, upright, magnified.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "u < f \\Rightarrow \\text{virtual magnified}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Inside the focal length",
            commonErrors: [
              "Confusing with the region between F and 2F which gives a real magnified image.",
            ],
          },
        },
        {
          id: "olphys-u5-lenses-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A convex lens forms an image 5 cm tall from an object 2 cm tall. If the object is placed 10 cm from the lens, calculate the distance of the image from the lens. ($m = d_i / d_o$)",
          response: {
            type: "numeric",
            parts: [{ label: "image distance", answer: 25, unit: "cm" }],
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
                reasoning: "m = 5 / 2 = 2.5, so d_i = m × d_o = 2.5 × 10.",
                working: "m = \\frac{5}{2} = 2.5;\\ d_i = 2.5 \\times 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 25 cm.",
                working: "d_i = 25 \\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 cm",
            commonErrors: ["Using m = d_o / d_i instead of d_i / d_o."],
          },
        },
        {
          id: "cieolp-u5-reflection-refraction-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a ray entering glass of refractive index 1.5 from air at 30°. (a) State whether the ray bends towards or away from the normal. (b) Use sin i = n sin r to calculate sin r. (c) Calculate the critical angle for glass. (d) Explain one application of total internal reflection.",
          figure: refractionFigure({
            n1: 1,
            n2: 1.5,
            theta1Deg: 30,
            caption: "Air (n=1) to glass (n=1.5).",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Refraction",
                statement: "$\\sin i=n\\sin r$; critical angle $\\sin C=1/n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Light enters denser glass, so it bends towards the normal.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate sin r.",
                working:
                  "\\sin r = \\frac{\\sin 30^\\circ}{1.5} = \\frac{0.5}{1.5} = 0.333",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate critical angle.",
                working: "\\sin C = \\frac{1}{1.5} = 0.667,\\ C = 41.8^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Give an application such as optical fibres or prisms.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) towards normal (b) $\\sin r=0.333$ (c) $41.8^\\circ$ (d) optical fibres",
            commonErrors: ["Using n in the wrong place in Snell's law."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u5-light-notes",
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

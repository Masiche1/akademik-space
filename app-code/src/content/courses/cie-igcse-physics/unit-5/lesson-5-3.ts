import type { Lesson } from "../../../types.ts";
import { concaveLensFigure, convexLensFigure, eyeFigure } from "../figures.ts";

export const lessonp53: Lesson = {
  id: "ciep-u5-lesson-5-3",
  code: "5-3",
  title: "The Human Eye",
  goal: "I CAN describe eye structure, image formation and vision defects.",
  standards: ["0655 5.3"],
  vocabulary: [
    { term: "Cornea", definition: "Transparent front — first refraction." },
    { term: "Iris", definition: "Coloured ring controlling pupil size." },
    {
      term: "Pupil",
      definition: "Hole letting light into eye — adjusts size.",
    },
    { term: "Lens", definition: "Changes shape to focus (accommodation)." },
    { term: "Retina", definition: "Light-sensitive layer at back." },
    { term: "Optic nerve", definition: "Carries signals to brain." },
    { term: "Fovea", definition: "Central retina — sharpest vision." },
    {
      term: "Accommodation",
      definition: "Lens shape change for near/far focus.",
    },
  ],
  concepts: [
    {
      id: "ciep-u5-eye-structure",
      title: "Eye structure and function",
      skill: "Describe eye parts and image formation.",
      lesson: {
        sections: [
          {
            heading: "Eye parts",
            figure: eyeFigure({
              caption:
                "Light enters the cornea, passes the iris-controlled pupil, is focused by the lens onto the retina.",
            }),
            body: "Light path: cornea → pupil → lens → retina → optic nerve → brain.\n\n- Cornea: fixed refraction\n- Iris/pupil: controls light amount\n- Lens: variable focus (accommodation)\n- Retina: rods/cones detect light\n- Optic nerve: to brain",
          },
          {
            heading: "Accommodation",
            figure: convexLensFigure({
              f: 3,
              u: 5,
              h: 1.3,
              caption:
                "Ciliary muscles change the lens shape — thicker for near objects, thinner for distant.",
            }),
            body: "Ciliary muscles change lens shape: near → thicker (more converging); far → thinner.\n\nPupil also adjusts: bright → small; dim → large.",
          },
          {
            heading: "Image formation",
            figure: eyeFigure({
              caption:
                "The lens forms a **real, inverted** image on the retina; the brain interprets it as upright.",
            }),
            body: "Real, inverted, diminished image on retina. Brain processes and interprets as upright — we 'see' correctly despite inversion.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does image on retina appear upside down?",
          figure: eyeFigure({
            caption:
              "The converging lens inverts the image on the retina — the brain corrects the orientation.",
          }),
          solution:
            "Lens forms real inverted image on retina; brain processes it as upright.",
        },
      },
      questions: [
        {
          id: "ciep-u5-eye-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What controls the amount of light entering the eye?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Iris/pupil" },
              { id: "b", text: "Retina" },
              { id: "c", text: "Lens" },
              { id: "d", text: "Cornea" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pupil",
                statement: "Controls light entry.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{iris/pupil}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Iris/pupil",
            commonErrors: ["Confusing with lens (focus)."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What type of image forms on the retina?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Retina",
                statement: "Real, inverted, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Real inverted diminished.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A real, inverted, diminished image.",
            commonErrors: ["Saying virtual/upright."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain accommodation — how does the eye focus on near vs far objects?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Accommodation",
                statement: "Ciliary muscles change lens shape.",
              },
            ],
            steps: [
              {
                reasoning: "Ciliary muscles contract/relax.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Near: lens thicker.", marks: 1, markCode: "M" },
              { reasoning: "Far: lens thinner.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Ciliary muscles change lens shape: contract for near (thicker, more converging), relax for far (thinner).",
            commonErrors: ["Reversed near/far lens states."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe eye structure and image formation.",
          parts: [
            { label: "a", prompt: "Trace light path through eye.", marks: 3 },
            { label: "b", prompt: "Explain accommodation.", marks: 3 },
            { label: "c", prompt: "Describe image on retina.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eye",
                statement:
                  "Cornea→pupil→lens→retina; accommodation; real image.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cornea first refraction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Pupil controls light.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Lens focuses to retina.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Ciliary muscles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Lens shape changes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Near/far difference.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Real inverted diminished.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "On retina.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Brain interprets.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) cornea→pupil→lens→retina (b) ciliary muscles/lens shape (c) real inverted on retina",
            commonErrors: ["In (c) saying upright image."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which structure is the first to refract light entering the eye?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The cornea" },
              { id: "b", text: "The lens" },
              { id: "c", text: "The optic nerve" },
              { id: "d", text: "The retina" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cornea",
                statement:
                  "Transparent front surface causing first refraction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the light path.",
                working: "\\text{cornea first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The cornea",
            commonErrors: ["Naming the lens as the first refracting surface."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In bright light the pupil diameter decreases from 6 mm to 2 mm. By what factor does the pupil diameter decrease?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pupil",
                statement: "Diameter controls light entry.",
              },
            ],
            steps: [
              {
                reasoning: "Divide the original diameter by the new diameter.",
                working: "6/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Subtracting diameters instead of finding the ratio.",
            ],
          },
        },
        {
          id: "ciep-u5-eye-structure-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which muscles change the shape of the eye lens during accommodation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cardiac muscles" },
              { id: "b", text: "Skeletal muscles" },
              { id: "c", text: "Smooth muscles in the iris only" },
              { id: "d", text: "Ciliary muscles" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accommodation",
                statement: "Ciliary muscles alter lens shape.",
              },
            ],
            steps: [
              {
                reasoning: "Recall which muscles act on the lens.",
                working: "\\text{ciliary muscles}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Ciliary muscles",
            commonErrors: ["Confusing iris muscles with lens muscles."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A retinal image is 100 times smaller than the object. An object is 30 cm high. Calculate the image height in millimetres.",
          response: {
            type: "numeric",
            parts: [{ label: "Image height", answer: 3, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnification",
                statement: "$h_i = h_o/100$",
              },
            ],
            steps: [
              {
                reasoning: "Convert 30 cm to 300 mm.",
                working: "30\\ \\text{cm} = 300\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 100.",
                working: "300/100 = 3\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$ mm",
            commonErrors: ["Forgetting to convert centimetres to millimetres."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "When looking at a near object, the eye lens becomes:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Concave" },
              { id: "b", text: "Unchanged" },
              { id: "c", text: "Thicker and more converging" },
              { id: "d", text: "Thinner" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Accommodation",
                statement: "Near vision requires a thicker lens.",
              },
            ],
            steps: [
              {
                reasoning: "Recall near-focus accommodation.",
                working: "\\text{thicker, more converging}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Thicker and more converging",
            commonErrors: ["Reversing near and distant focusing."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The pupil becomes larger in which condition?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Looking at a distant object" },
              { id: "b", text: "Bright light" },
              { id: "c", text: "When the lens is relaxed" },
              { id: "d", text: "Dim light" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pupil",
                statement: "Dilates in dim light.",
              },
            ],
            steps: [
              {
                reasoning: "Recall pupil response to light level.",
                working: "\\text{larger in dim light}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Dim light",
            commonErrors: ["Thinking the pupil controls focus."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The pupil diameter increases from 2 mm to 6 mm in dim light. By what factor does the diameter increase?",
          response: {
            type: "numeric",
            parts: [{ label: "Factor", answer: 3, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pupil",
                statement: "Diameter controls light entry.",
              },
            ],
            steps: [
              {
                reasoning: "Divide new diameter by original diameter.",
                working: "6/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the factor.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3$",
            commonErrors: [
              "Using the area ratio when the question asks for diameter.",
            ],
          },
        },
        {
          id: "ciep-u5-eye-structure-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Compared with the object, the image on the retina is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Inverted and magnified" },
              { id: "b", text: "Inverted and diminished" },
              { id: "c", text: "Upright and diminished" },
              { id: "d", text: "Upright and magnified" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Retinal image",
                statement: "Real, inverted, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Recall retinal image properties.",
                working: "\\text{inverted, diminished}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Inverted and diminished",
            commonErrors: ["Forgetting that the brain corrects the inversion."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 20 cm object forms an image 2 mm high on the retina. Calculate the magnification.",
          response: {
            type: "numeric",
            parts: [{ label: "Magnification", answer: 0.01, unit: "" }],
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
                reasoning: "Convert 20 cm to 200 mm.",
                working: "20\\ \\text{cm} = 200\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $m = h_i/h_o$.",
                working: "m = 2/200",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the magnification.",
                working: "m = 0.01",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$m = 0.01$",
            commonErrors: ["Mixing centimetres and millimetres."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which structure carries nerve signals from the retina to the brain?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Optic nerve" },
              { id: "b", text: "Cornea" },
              { id: "c", text: "Iris" },
              { id: "d", text: "Ciliary muscle" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Optic nerve",
                statement: "Transmits visual signals.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the signal pathway.",
                working: "\\text{optic nerve}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Optic nerve",
            commonErrors: ["Naming the lens as the signal carrier."],
          },
        },
        {
          id: "ciep-u5-eye-structure-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "The pupil diameter decreases from 6 mm to 2 mm. By what factor does the pupil area change? Assume the pupil is circular.",
          response: {
            type: "numeric",
            parts: [{ label: "Area factor", answer: 9, unit: "" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Pupil area",
                statement: "Area scales as diameter squared.",
              },
            ],
            steps: [
              {
                reasoning: "Area ratio is $(6/2)^2$.",
                working: "(3)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate the factor.",
                working: "9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Using the diameter ratio instead of the area ratio.",
            ],
          },
        },
        {
          id: "ciep-u5-eye-structure-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Describe how the eye forms an image and adjusts to light and distance.",
          parts: [
            {
              label: "a",
              prompt:
                "Trace the path of light through the main eye structures.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how the pupil responds to brightness.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain accommodation for near and distant objects.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eye function",
                statement:
                  "Cornea→pupil→lens→retina; pupil controls light; lens accommodates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Light passes through cornea, pupil and lens to retina.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Signals then travel via the optic nerve to the brain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The pupil becomes smaller in bright light.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It becomes larger in dim light to admit more light.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Ciliary muscles change lens shape for focusing.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Near objects need a thicker lens; distant objects a thinner lens.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) cornea→pupil→lens→retina→optic nerve (b) smaller in bright, larger in dim light (c) thicker for near, thinner for far",
            commonErrors: [
              "Confusing pupil control of light with lens control of focus.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u5-vision-defects",
      title: "Vision defects and correction",
      skill: "Describe long/short sightedness and lens correction.",
      lesson: {
        sections: [
          {
            heading: "Short sightedness (myopia)",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              h: 1.4,
              caption:
                "Myopia: image forms **before** the retina — corrected with a concave (diverging) lens.",
            }),
            body: "Eye too long or lens too powerful — image forms **before retina**.\n\nSees near clearly, distant blurred.\n\n**Correction**: concave (diverging) lens spreads rays.",
          },
          {
            heading: "Long sightedness (hypermetropia)",
            figure: convexLensFigure({
              f: 3,
              u: 6,
              h: 1.3,
              caption:
                "Hypermetropia: image would form **behind** the retina — corrected with a convex (converging) lens.",
            }),
            body: "Eye too short or lens too weak — image would form **behind retina**.\n\nSees distant clearly, near blurred.\n\n**Correction**: convex (converging) lens focuses earlier.",
          },
          {
            heading: "Presbyopia",
            figure: concaveLensFigure({
              caption:
                "Presbyopia: lens loses flexibility with age — reading glasses add converging power.",
            }),
            body: "Ageing — lens loses flexibility, can't accommodate for near. Reading glasses (convex) correct it.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "A person can't see distant objects clearly. What defect and correction?",
          figure: convexLensFigure({
            f: 2,
            u: 6,
            h: 1.4,
            caption:
              "Distant object → image focuses in front of the retina (myopia).",
          }),
          solution:
            "Short sightedness — image before retina. Corrected with concave lens.",
        },
      },
      questions: [
        {
          id: "ciep-u5-vision-defects-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where does image form in short sightedness?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Before retina" },
              { id: "b", text: "On retina" },
              { id: "c", text: "Behind retina" },
              { id: "d", text: "In lens" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Myopia",
                statement: "Image before retina.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{before retina}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Before retina",
            commonErrors: ["Confusing with long sight."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which lens corrects short sightedness?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Concave for myopia.",
              },
            ],
            steps: [
              { reasoning: "Concave lens.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "A concave (diverging) lens.",
            commonErrors: ["Using convex — that's for long sight."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a concave lens corrects short sightedness.",
          figure: concaveLensFigure({
            caption:
              "The concave (diverging) lens spreads rays so the image moves back onto the retina.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Concave diverges rays before eye.",
              },
            ],
            steps: [
              { reasoning: "Concave spreads rays.", marks: 1, markCode: "M" },
              {
                reasoning: "Image moves back to retina.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete explanation.", marks: 1, markCode: "A" },
              { reasoning: "Clear distant vision.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The concave lens diverges light rays before they enter the eye, reducing convergence so the image forms on the retina instead of before it.",
            commonErrors: ["Not explaining mechanism."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Compare short and long sightedness.",
          parts: [
            { label: "a", prompt: "Image position for each.", marks: 3 },
            { label: "b", prompt: "What each person sees clearly.", marks: 3 },
            { label: "c", prompt: "Lens correction for each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vision",
                statement:
                  "Myopia: before retina+concave; hyperopia: behind+convex.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Short: before retina.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Long: behind retina.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Short: near clear.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Long: far clear.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Short: concave.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Long: convex.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) before vs behind (b) near vs far clear (c) concave vs convex",
            commonErrors: ["Swapping corrections."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In long sightedness, the image of a near object would form:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Before the retina" },
              { id: "b", text: "On the retina" },
              { id: "c", text: "Behind the retina" },
              { id: "d", text: "Inside the lens" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hypermetropia",
                statement: "Image would form behind retina.",
              },
            ],
            steps: [
              {
                reasoning: "Recall long-sighted image position.",
                working: "\\text{behind retina}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Behind the retina",
            commonErrors: ["Confusing long sight with short sight."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A short-sighted person can see objects clearly only up to 2.0 m away. What is the far point distance?",
          response: {
            type: "numeric",
            parts: [{ label: "Far point", answer: 2, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Far point",
                statement: "Furthest distance seen clearly.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the stated clear-vision limit.",
                working: "2.0\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the far point.",
                working: "2.0\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2.0$ m",
            commonErrors: [
              "Describing the near point instead of the far point.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Presbyopia is caused mainly by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Loss of flexibility of the lens with age" },
              { id: "b", text: "Damage to the optic nerve" },
              { id: "c", text: "An eyeball that is too long" },
              { id: "d", text: "A fixed dilated pupil" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Presbyopia",
                statement: "Age-related loss of accommodation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the cause of presbyopia.",
                working: "\\text{lens loses flexibility}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Loss of flexibility of the lens with age",
            commonErrors: [
              "Confusing presbyopia with myopia or hypermetropia.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q8",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A long-sighted person cannot focus on objects closer than 50 cm. What is the near point distance in metres?",
          response: {
            type: "numeric",
            parts: [{ label: "Near point", answer: 0.5, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Near point",
                statement: "Closest distance seen clearly.",
              },
            ],
            steps: [
              {
                reasoning: "Convert 50 cm to metres.",
                working: "50\\ \\text{cm} = 0.5\\ \\text{m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the near point.",
                working: "0.5\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.5$ m",
            commonErrors: [
              "Leaving the answer in centimetres when metres are requested.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which corrective lens is used for long sightedness?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convex" },
              { id: "b", text: "Concave" },
              { id: "c", text: "Cylindrical" },
              { id: "d", text: "Prism" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Convex lens for hypermetropia.",
              },
            ],
            steps: [
              {
                reasoning: "Recall long-sight correction.",
                working: "\\text{convex}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Convex",
            commonErrors: ["Using a concave lens, which is for short sight."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A person with short sightedness usually has difficulty seeing:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Colour" },
              { id: "b", text: "Distant objects" },
              { id: "c", text: "Moving objects only" },
              { id: "d", text: "Near objects" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Myopia",
                statement: "Distant vision blurred.",
              },
            ],
            steps: [
              {
                reasoning: "Recall the symptom of myopia.",
                working: "\\text{distant objects blurred}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Distant objects",
            commonErrors: [
              "Reversing the symptoms of myopia and hypermetropia.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In uncorrected short sightedness the image forms 4 mm in front of the retina. How far in front of the retina is the image?",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 4, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Myopia",
                statement: "Image forms before retina.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the stated displacement.",
                working: "4\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the distance.",
                working: "4\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$4$ mm",
            commonErrors: ["Describing the displacement as behind the retina."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A person with long sightedness usually sees:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Distant objects clearly but near objects blurred",
              },
              { id: "b", text: "All distances clearly" },
              {
                id: "c",
                text: "Near objects clearly but distant objects blurred",
              },
              { id: "d", text: "Only moving objects" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hypermetropia",
                statement: "Distant vision clearer than near vision.",
              },
            ],
            steps: [
              {
                reasoning: "Recall hypermetropia symptoms.",
                working: "\\text{near blurred}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Distant objects clearly but near objects blurred",
            commonErrors: ["Confusing hypermetropia with myopia."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q13",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In uncorrected long sightedness the image forms 6 mm behind the retina. How far behind the retina is the image?",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 6, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hypermetropia",
                statement: "Image forms behind retina.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the stated displacement.",
                working: "6\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the distance.",
                working: "6\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$6$ mm",
            commonErrors: ["Describing the displacement as before the retina."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Reading glasses for presbyopia usually contain:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cylindrical lenses" },
              { id: "b", text: "Concave lenses" },
              { id: "c", text: "Convex lenses" },
              { id: "d", text: "No lenses" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Presbyopia correction",
                statement: "Convex lenses add convergence for near vision.",
              },
            ],
            steps: [
              {
                reasoning: "Recall reading-glass correction.",
                working: "\\text{convex}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Convex lenses",
            commonErrors: ["Using a concave lens for near vision."],
          },
        },
        {
          id: "ciep-u5-vision-defects-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A long-sighted person needs a convex lens to form the image on the retina instead of 8 mm behind it. By how much must the image be moved forward?",
          response: {
            type: "numeric",
            parts: [{ label: "Distance", answer: 8, unit: "mm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Lens must move image onto retina.",
              },
            ],
            steps: [
              {
                reasoning: "The image is 8 mm too far back.",
                working: "8\\ \\text{mm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the required shift.",
                working: "8\\ \\text{mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$8$ mm",
            commonErrors: [
              "Answering with the distance behind the retina rather than the correction needed.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q16",
          difficulty: "challenge",
          totalMarks: 6,
          stem: "Compare short sightedness, long sightedness and presbyopia.",
          parts: [
            {
              label: "a",
              prompt: "State the image position or cause for each defect.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Describe the visual symptoms of each defect.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give the corrective lens for each defect.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Vision defects",
                statement:
                  "Myopia: before retina/concave; hypermetropia: behind retina/convex; presbyopia: age-related near blur/convex.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Short sight forms before retina; long sight behind retina.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Presbyopia is caused by loss of lens flexibility with age.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Short sight blurs distant objects; long sight blurs near objects.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Presbyopia mainly blurs near objects such as reading.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Short sight is corrected with a concave lens.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Long sight and presbyopia are corrected with convex lenses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) myopia before retina, hypermetropia behind retina, presbyopia age-related (b) distant/near/near blur respectively (c) concave, convex, convex",
            commonErrors: [
              "Swapping the corrective lenses for myopia and hypermetropia.",
            ],
          },
        },
        {
          id: "ciep-u5-vision-defects-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows a myopic eye where the uncorrected image forms in front of the retina. (a) State where the image forms without correction. (b) Name the type of lens placed in front of the eye to correct this. (c) Describe how the correcting lens changes the rays entering the eye. (d) State where the image now forms.",
          figure: eyeFigure({
            caption:
              "Myopia: the eye's lens is too powerful or the eyeball too long, so the image forms before the retina.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Myopia correction",
                statement:
                  "Image before retina; concave lens diverges rays to move image back.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without correction the image forms in front of (before) the retina.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A concave (diverging) lens is used.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It spreads the rays out before they enter the eye, reducing convergence.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "The image is moved back to form on the retina.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Image before retina; concave lens diverges rays so the image moves back onto the retina.",
            commonErrors: [
              "Recommending a convex lens; forgetting to state that the image must land on the retina.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u5-eye-notes",
      title: "The human eye and vision defects — revision notes",
      summary: "Eye structure, accommodation, myopia/hyperopia correction.",
      sections: [
        {
          heading: "Key facts",
          body: "Light: cornea→pupil→lens→retina. Accommodation: ciliary muscles. Image: real inverted. Myopia=before retina+concave. Hyperopia=behind+convex.",
        },
        {
          heading: "Exam technique",
          body: "- Iris controls light, lens controls focus.\n- Concave diverges (myopia); convex converges (hyperopia).\n- Image always inverted on retina.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  concaveLensFigure,
  convexLensFigure,
  eyeFigure,
  pupilFigure,
} from "../figures.ts";

export const lessonp53: Lesson = {
  id: "olphys-u5-lesson-5-3",
  code: "5-3",
  title: "The Human Eye",
  goal: "I CAN describe eye structure, image formation and vision defects.",
  standards: ["5054 5.3"],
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
      id: "olphys-u5-eye-structure",
      title: "Eye structure and function",
      skill: "Describe eye parts and image formation.",
      lesson: {
        sections: [
          {
            heading: "Eye parts",
            figure: eyeFigure({ caption: "Main parts of the human eye." }),
            body: "Light path: cornea → pupil → lens → retina → optic nerve → brain.\n\n- Cornea: fixed refraction\n- Iris/pupil: controls light amount\n- Lens: variable focus (accommodation)\n- Retina: rods/cones detect light\n- Optic nerve: to brain",
          },
          {
            heading: "Accommodation",
            figure: eyeFigure({
              caption: "Lens changes shape to focus near and far objects.",
            }),
            body: "Ciliary muscles change lens shape: near → thicker (more converging); far → thinner.\n\nPupil also adjusts: bright → small; dim → large.",
          },
          {
            heading: "Image formation",
            figure: eyeFigure({
              caption: "A real inverted image forms on the retina.",
            }),
            body: "Real, inverted, diminished image on retina. Brain processes and interprets as upright — we 'see' correctly despite inversion.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: eyeFigure({ caption: "Light converges on the retina." }),
          problem: "Why does image on retina appear upside down?",
          solution:
            "Lens forms real inverted image on retina; brain processes it as upright.",
        },
      },
      questions: [
        {
          id: "olphys-u5-eye-structure-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What controls the amount of light entering the eye?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Retina" },
              { id: "b", text: "Lens" },
              { id: "c", text: "Cornea" },
              { id: "d", text: "Iris/pupil" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Iris/pupil",
            commonErrors: ["Confusing with lens (focus)."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What type of image forms on the retina?",
          figure: eyeFigure({ caption: "Image on the retina." }),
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
          id: "olphys-u5-eye-structure-q3",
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
          id: "olphys-u5-eye-structure-q4",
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
          id: "olphys-u5-eye-structure-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which part of the eye is light-sensitive and forms the image?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Retina" },
              { id: "b", text: "Lens" },
              { id: "c", text: "Iris" },
              { id: "d", text: "Cornea" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Retina",
                statement: "Light-sensitive layer at back of eye.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{retina}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Retina",
            commonErrors: [
              "Confusing retina with the lens which focuses light.",
            ],
          },
        },
        {
          id: "olphys-u5-eye-structure-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Light first enters the eye through the...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "optic nerve" },
              { id: "b", text: "lens" },
              { id: "c", text: "retina" },
              { id: "d", text: "cornea" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cornea",
                statement: "Transparent front of eye — first refraction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall light path.",
                working: "\\text{cornea first}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Cornea",
            commonErrors: [
              "Saying pupil — pupil is the hole, cornea is the surface.",
            ],
          },
        },
        {
          id: "olphys-u5-eye-structure-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the function of the iris in the eye.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Iris",
                statement: "Controls pupil size → amount of light entering.",
              },
            ],
            steps: [
              {
                reasoning: "Iris adjusts pupil size.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Controls how much light enters the eye.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The iris controls the size of the pupil, regulating the amount of light entering the eye.",
            commonErrors: ["Saying iris focuses light — that is the lens."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The image formed on the retina is inverted, yet we see the world the right way up. Explain this.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vision",
                statement:
                  "Lens forms real inverted image; brain interprets it as upright.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The eye lens forms a real, inverted image on the retina.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Signals from retina pass along optic nerve to brain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The brain processes and interprets the image as upright.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The retina receives an inverted real image; the brain interprets the signals so we perceive the scene upright.",
            commonErrors: ["Saying the image on the retina is upright."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "The fovea is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the muscle that changes lens shape" },
              { id: "b", text: "the hole through which light enters" },
              {
                id: "c",
                text: "the central part of the retina where vision is sharpest",
              },
              { id: "d", text: "the coloured part of the eye" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fovea",
                statement: "Central retina — sharpest vision.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fovea = sharp central vision}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The central part of the retina where vision is sharpest",
            commonErrors: ["Confusing fovea with pupil or iris."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A person walks from bright sunlight into a dark room. Explain how their eyes adjust.",
          parts: [
            {
              label: "a",
              prompt: "Describe the change in the pupil.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Describe how the retina responds to the lower light level.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eye adjustment",
                statement: "Pupil dilates; rods take over for dim light.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Iris muscles relax so the pupil dilates (gets larger).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More light enters the eye.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Rods (more light-sensitive than cones) become more important.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Vision becomes less sharp but more sensitive in dim light.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) pupil dilates to admit more light (b) rods dominate, giving sensitive but less sharp vision",
            commonErrors: ["Saying the pupil shrinks in the dark."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Accommodation in the eye refers to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the movement of the eyeball" },
              { id: "b", text: "the production of tears" },
              {
                id: "c",
                text: "the changing shape of the lens by the ciliary muscles",
              },
              { id: "d", text: "the changing size of the pupil" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Accommodation",
                statement: "Ciliary muscles change lens shape for focusing.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lens shape change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** The changing shape of the lens by the ciliary muscles",
            commonErrors: ["Confusing with pupil adjustment."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "In bright light the pupil has diameter 2.0 mm; in dim light it dilates to 4.0 mm. By what factor does the area of the pupil increase?",
          figure: pupilFigure({
            smallDiameter: 2,
            largeDiameter: 4,
            caption: "Pupil diameters in bright and dim light.",
          }),
          response: {
            type: "numeric",
            parts: [{ label: "area factor", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Area",
                statement: "Area scales as diameter squared.",
              },
            ],
            steps: [
              {
                reasoning: "Area ratio = (4.0/2.0)².",
                working: "\\left(\\frac{4.0}{2.0}\\right)^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 4 — area increases fourfold.",
                working: "2^2 = 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering 2 — area depends on diameter squared."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An object 1.0 m tall is viewed from 4.0 m away. The image forms on the retina 17 mm behind the eye lens. Estimate the height of the image on the retina. ($m = d_i / d_o = h_i / h_o$)",
          response: {
            type: "numeric",
            parts: [
              {
                label: "image height",
                answer: 4.25,
                tolerance: 0.1,
                unit: "mm",
              },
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
                reasoning: "m = 17 mm / 4000 mm = 0.00425.",
                working: "m = \\frac{17}{4000} = 0.00425",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "h_i = m × h_o = 0.00425 × 1000 mm.",
                working: "h_i = 0.00425 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "h_i ≈ 4.25 mm.",
                working: "h_i = 4.25 \\text{ mm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4.25 mm",
            commonErrors: ["Forgetting to convert metres to millimetres."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "In dim light a person's pupil has diameter 6.0 mm. Calculate the area of the pupil. (radius $r = 3.0$ mm; $A = \\pi r^2$; use $\\pi = 3.14$)",
          response: {
            type: "numeric",
            parts: [
              { label: "area", answer: 28.3, tolerance: 0.2, unit: "mm²" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of circle",
                statement: "A = π r².",
              },
            ],
            steps: [
              {
                reasoning: "A = 3.14 × 3.0² = 3.14 × 9.",
                working: "A = 3.14 \\times 3.0^2 = 28.3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A = 28.3 mm².",
                working: "A = 28.3 \\text{ mm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "28.3 mm²",
            commonErrors: ["Using diameter instead of radius in A = πr²."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sequence correctly traces the path of light through the eye?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "cornea → pupil → lens → retina" },
              { id: "b", text: "retina → lens → pupil → cornea" },
              { id: "c", text: "lens → cornea → retina → pupil" },
              { id: "d", text: "pupil → cornea → retina → lens" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Light path",
                statement: "Cornea → pupil → lens → retina.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{cornea} \\rightarrow \\text{pupil} \\rightarrow \\text{lens} \\rightarrow \\text{retina}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Cornea → pupil → lens → retina",
            commonErrors: ["Reversing the path direction."],
          },
        },
        {
          id: "olphys-u5-eye-structure-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the function of the optic nerve.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Optic nerve",
                statement: "Carries signals from retina to brain.",
              },
            ],
            steps: [
              {
                reasoning: "Connects retina to brain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Transmits light/image signals as electrical impulses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The optic nerve carries signals from the retina to the brain, which interprets them as vision.",
            commonErrors: [
              "Saying optic nerve forms the image — it only transmits signals.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u5-vision-defects",
      title: "Vision defects and correction",
      skill: "Describe long/short sightedness and lens correction.",
      lesson: {
        sections: [
          {
            heading: "Short sightedness (myopia)",
            figure: concaveLensFigure({
              caption: "Short sightedness: image forms before retina.",
            }),
            body: "Eye too long or lens too powerful — image forms **before retina**.\n\nSees near clearly, distant blurred.\n\n**Correction**: concave (diverging) lens spreads rays.",
          },
          {
            heading: "Long sightedness (hypermetropia)",
            figure: convexLensFigure({
              caption: "Long sightedness: image would form behind retina.",
            }),
            body: "Eye too short or lens too weak — image would form **behind retina**.\n\nSees distant clearly, near blurred.\n\n**Correction**: convex (converging) lens focuses earlier.",
          },
          {
            heading: "Presbyopia",
            figure: eyeFigure({
              caption: "Presbyopia is loss of near focusing ability.",
            }),
            body: "Ageing — lens loses flexibility, can't accommodate for near. Reading glasses (convex) correct it.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: concaveLensFigure({ caption: "Correction for myopia." }),
          problem:
            "A person can't see distant objects clearly. What defect and correction?",
          solution:
            "Short sightedness — image before retina. Corrected with concave lens.",
        },
      },
      questions: [
        {
          id: "olphys-u5-vision-defects-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where does image form in short sightedness?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Behind retina" },
              { id: "b", text: "On retina" },
              { id: "c", text: "In lens" },
              { id: "d", text: "Before retina" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Before retina",
            commonErrors: ["Confusing with long sight."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which lens corrects short sightedness?",
          figure: concaveLensFigure({
            caption: "Concave lens for short sightedness.",
          }),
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
          id: "olphys-u5-vision-defects-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a concave lens corrects short sightedness.",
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
          id: "olphys-u5-vision-defects-q4",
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
          id: "olphys-u5-vision-defects-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Short sightedness is also called...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "myopia" },
              { id: "b", text: "hypermetropia" },
              { id: "c", text: "astigmatism" },
              { id: "d", text: "presbyopia" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Myopia",
                statement: "Short sightedness = myopia.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{myopia}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Myopia",
            commonErrors: ["Confusing myopia with hypermetropia."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Long sightedness is corrected using which type of lens?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cylindrical" },
              { id: "b", text: "No lens — surgery only" },
              { id: "c", text: "Convex" },
              { id: "d", text: "Concave" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Convex lens for long sightedness.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{convex for hyperopia}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Convex",
            commonErrors: ["Using concave — that is for short sight."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State one cause of short sightedness.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Myopia",
                statement: "Eyeball too long or lens too powerful.",
              },
            ],
            steps: [
              {
                reasoning: "Eyeball too long OR lens too powerful/refractive.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Image forms before the retina.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The eyeball is too long or the lens is too powerful, so the image forms before the retina.",
            commonErrors: [
              "Saying image forms behind retina — that is long sight.",
            ],
          },
        },
        {
          id: "olphys-u5-vision-defects-q8",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how a convex lens corrects long sightedness.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement:
                  "Convex lens adds convergence so image forms on retina.",
              },
            ],
            steps: [
              {
                reasoning:
                  "In long sight the lens is too weak / eyeball too short.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Convex lens converges rays more before they enter the eye.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Image is brought forward onto the retina.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The convex lens adds extra convergence so the image forms on the retina instead of behind it.",
            commonErrors: [
              "Saying convex lens 'pushes image back' — it moves it forward.",
            ],
          },
        },
        {
          id: "olphys-u5-vision-defects-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "In long sightedness, the image of a near object would form...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "behind the retina" },
              { id: "b", text: "on the retina" },
              { id: "c", text: "in front of the cornea" },
              { id: "d", text: "before the retina" },
            ],
            correctChoiceId: "a",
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
                reasoning: "Recall.",
                working: "\\text{behind retina}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Behind the retina",
            commonErrors: ["Confusing with short sightedness."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is presbyopia and what corrects it?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Presbyopia",
                statement:
                  "Ageing loss of lens flexibility; corrected by convex reading glasses.",
              },
            ],
            steps: [
              {
                reasoning: "Lens loses ability to change shape with age.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convex (reading) glasses correct near vision.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Presbyopia is loss of accommodation with age; corrected with convex reading glasses.",
            commonErrors: ["Saying presbyopia is caused by eyeball length."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A long-sighted person has a near point of 50 cm, while a person with normal vision has a near point of 25 cm. Calculate how much farther away the long-sighted person must hold reading material.",
          response: {
            type: "numeric",
            parts: [{ label: "difference", answer: 25, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Near point",
                statement:
                  "Difference between near points gives extra distance.",
              },
            ],
            steps: [
              {
                reasoning: "50 − 25.",
                working: "50 - 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 25 cm farther.",
                working: "= 25 \\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "25 cm",
            commonErrors: ["Dividing instead of subtracting."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A person can see distant objects clearly but cannot read close text. Which lens would help?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A mirror" },
              { id: "b", text: "Convex" },
              { id: "c", text: "No lens helps" },
              { id: "d", text: "Concave" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Long sight → convex lens.",
              },
            ],
            steps: [
              {
                reasoning: "Symptom = long sightedness.",
                working: "\\text{long sight} \\rightarrow \\text{convex}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Convex",
            commonErrors: [
              "Choosing concave — symptoms match long sight, not short.",
            ],
          },
        },
        {
          id: "olphys-u5-vision-defects-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare the causes of short sightedness and long sightedness.",
          parts: [
            { label: "a", prompt: "State the cause of each defect.", marks: 2 },
            {
              label: "b",
              prompt: "State where the image forms for each defect.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Vision defects",
                statement:
                  "Myopia: too long/strong → before retina. Hyperopia: too short/weak → behind retina.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Short sight: eyeball too long or lens too powerful.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Long sight: eyeball too short or lens too weak.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Short sight: image forms before retina.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Long sight: image would form behind retina.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) myopia: too long/strong; hyperopia: too short/weak (b) before vs behind retina",
            commonErrors: ["Swapping causes between the two defects."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A long-sighted person's near point is 80 cm instead of the normal 25 cm. Calculate the extra distance the person must hold reading material.",
          response: {
            type: "numeric",
            parts: [{ label: "extra distance", answer: 55, unit: "cm" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Near point",
                statement:
                  "Extra distance = actual near point − normal near point.",
              },
            ],
            steps: [
              {
                reasoning: "80 − 25.",
                working: "80 - 25",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 55 cm.",
                working: "= 55 \\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "55 cm",
            commonErrors: ["Giving 80 cm — need the difference from normal."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which defect is corrected by a concave (diverging) lens?",
          figure: concaveLensFigure({ caption: "Diverging correction." }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Short sightedness" },
              { id: "b", text: "Long sightedness" },
              { id: "c", text: "Presbyopia only" },
              { id: "d", text: "Colour blindness" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement: "Concave lens for short sightedness.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{concave for myopia}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Short sightedness",
            commonErrors: ["Swapping with convex correction."],
          },
        },
        {
          id: "olphys-u5-vision-defects-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how corrective lenses work for both short sightedness and long sightedness.",
          parts: [
            {
              label: "a",
              prompt: "Explain the correction for short sightedness.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain the correction for long sightedness.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Correction",
                statement:
                  "Concave diverges for myopia; convex converges for hyperopia.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Concave lens diverges rays before they enter the eye.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Image moves back onto the retina.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Convex lens converges rays before they enter the eye.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Image moves forward onto the retina.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) concave diverges rays, image moves back to retina (b) convex converges rays, image moves forward to retina",
            commonErrors: [
              "Describing the lenses without explaining the image movement.",
            ],
          },
        },
        {
          id: "cieolp-u5-vision-defects-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure compares pupil diameter in bright and dim light. (a) Calculate the factor by which the pupil area increases. (b) Explain why more light enters in dim conditions. (c) State one other way the eye controls brightness.",
          figure: pupilFigure({
            smallDiameter: 2,
            largeDiameter: 4,
            caption: "Pupil diameter: 2 mm bright, 4 mm dim.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area",
                statement: "$A=\\pi r^2$; area scales as $d^2$.",
              },
            ],
            steps: [
              {
                reasoning: "Area ratio = (4/2)^2.",
                working: "\\left(\\frac{4}{2}\\right)^2 = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State area increases fourfold.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Explain larger pupil admits more light; mention iris or exposure.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $4$ times (b) larger pupil admits more light (c) iris adjusts pupil",
            commonErrors: [
              "Answering 2 instead of 4 — area depends on diameter squared.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u5-eye-notes",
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

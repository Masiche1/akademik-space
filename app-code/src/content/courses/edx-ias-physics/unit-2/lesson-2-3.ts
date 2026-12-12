import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  concaveLensFigure,
  convexLensFigure,
  labeledFigure,
  mirrorFigure,
} from "../figures.ts";

export const lesson23: Lesson = {
  id: "ediasphys-u2-lesson-2-3",
  code: "2-3",
  title: "Geometric Optics",
  goal: "I CAN describe reflection, refraction at surfaces and image formation by lenses and mirrors.",
  standards: ["P2 Waves and optics", "Geometric optics"],
  vocabulary: [
    {
      term: "Focal length (f)",
      definition: "Distance from lens/mirror to focal point.",
    },
    {
      term: "Principal axis",
      definition:
        "Line through optical centre of lens or centre of curvature of mirror.",
    },
    {
      term: "Real / virtual image",
      definition: "Light actually converges / appears to diverge.",
    },
    {
      term: "Magnification (m)",
      definition:
        "Image height/object height = image distance/object distance.",
    },
  ],
  concepts: [
    {
      id: "ediasphys-u2-lenses",
      title: "Lenses and image formation",
      skill:
        "Apply the thin lens equation and describe image types for converging/diverging lenses.",
      lesson: {
        sections: [
          {
            heading: "Converging (convex) lens",
            body: "Parallel rays converge at focal point F on far side. Object beyond 2F → real, inverted, diminished image between F and 2F. Object between F and 2F → real, inverted, magnified beyond 2F. Object inside F → virtual, upright, magnified on same side (magnifying glass).",
            figure: convexLensFigure({
              f: 2,
              u: 5,
              caption:
                "Convex (converging) lens: object beyond $2F$ gives a real, inverted, diminished image between $F$ and $2F$.",
            }),
          },
          {
            heading: "Diverging (concave) lens",
            body: "Parallel rays diverge as if from focal point on near side. Always forms virtual, upright, diminished image regardless of object position.",
            figure: concaveLensFigure({
              f: 2,
              u: 5,
              caption:
                "Concave (diverging) lens: rays spread out as if from the near-side focal point — image always virtual, upright, diminished.",
            }),
          },
          {
            heading: "Thin lens equation",
            body: "1/f = 1/u + 1/v (real-is-positive convention: u negative for object left of lens in some conventions; use consistent signs). Magnification m = v/u = hᵢ/hₒ. Power P = 1/f (dioptres).",
            figure: acctTable(
              ["Object position", "Image", "Use"],
              [
                ["$u > 2F$", "Real, inverted, diminished (between $F$ and $2F$)", "Camera"],
                ["$u = 2F$", "Real, inverted, same size (at $2F$)", "Copying"],
                ["$F < u < 2F$", "Real, inverted, magnified (beyond $2F$)", "Projector"],
                ["$u = F$", "Image at infinity", "—"],
                ["$u < F$", "Virtual, upright, magnified (same side)", "Magnifying glass"],
              ],
              {
                caption:
                  "Image formed by a converging lens depends on object distance $u$ relative to focal length $f$.",
              },
            ),
          },
        ],
        keyFormulas: [
          { name: "Key formula", statement: "1/f = 1/u + 1/v" },
          { name: "Key formula", statement: "m = v/u" },
          { name: "Key formula", statement: "P = 1/f" },
        ],
        workedExample: {
          problem:
            "A converging lens f = 10 cm, object at u = 30 cm. Find image position.",
          solution:
            "1/v = 1/f − 1/u = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 → v = 15 cm (real image, beyond F).",
          figure: convexLensFigure({
            f: 1,
            u: 3,
            caption:
              "$f = 10\\ \\text{cm}$, $u = 30\\ \\text{cm}$: $\\dfrac{1}{v} = \\dfrac{1}{10} - \\dfrac{1}{30} = \\dfrac{2}{30}$ → $v = 15\\ \\text{cm}$ (real image beyond $F$).",
          }),
        },
      },
      questions: [
        {
          id: "ediasphys-lens-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A converging lens always produces which image for a distant object?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Virtual, upright" },
              { id: "b", text: "Virtual, inverted" },
              { id: "c", text: "Real, upright" },
              { id: "d", text: "Real, inverted" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Converging lens",
                statement: "Distant object → real inverted image.",
              },
            ],
            steps: [
              {
                reasoning: "Rays converge at focal plane.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Real, inverted",
          },
        },
        {
          id: "ediasphys-lens-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "An object is placed inside the focal length of a converging lens. Describe the image.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Lens",
                statement: "u < f → virtual magnified image.",
              },
            ],
            steps: [
              { reasoning: "Image is virtual.", marks: 1, markCode: "M" },
              { reasoning: "Upright and magnified.", marks: 1, markCode: "M" },
              {
                reasoning: "On same side as object (magnifying glass).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Virtual, upright, magnified (same side)",
            commonErrors: ["Saying real image."],
          },
        },
        {
          id: "ediasphys-lens-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate the image distance for f = 15 cm, u = 45 cm.",
          response: {
            type: "numeric",
            parts: [
              { label: "Answer", answer: 22.5, tolerance: 0.1, unit: "cm" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Thin lens",
                statement: "1/f = 1/u + 1/v.",
              },
            ],
            steps: [
              {
                reasoning: "1/v = 1/15 − 1/45 = 3/45 − 1/45 = 2/45.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 45/2 = 22.5 cm.", marks: 1, markCode: "M" },
              { reasoning: "Real image beyond F.", marks: 1, markCode: "A" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "22.5 cm",
            commonErrors: ["Adding instead of subtracting."],
          },
        },
        {
          id: "ediasphys-lens-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe image formation by a converging lens for different object positions.",
          parts: [
            { label: "a", prompt: "Object beyond 2F.", marks: 3 },
            { label: "b", prompt: "Object between F and 2F.", marks: 3 },
            { label: "c", prompt: "Object inside F.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Lens images",
                statement: "Position determines image type.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Real, inverted, diminished image between F and 2F.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Use two principal rays (parallel→F, through centre→straight).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Example: camera.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Real, inverted, magnified image beyond 2F.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Rays converge after lens.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Example: projector.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Virtual, upright, magnified image same side as object.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Rays diverge after lens; extensions meet.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cannot be projected on screen.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Example: magnifying glass.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "u>2F: small real; F<u<2F: large real; u<f: virtual magnified",
            commonErrors: ["Saying all converging lens images are real."],
          },
        },
      ],
    },
    {
      id: "ediasphys-u2-mirrors",
      title: "Mirrors and reflection",
      skill: "Describe image formation by plane, concave and convex mirrors.",
      lesson: {
        sections: [
          {
            heading: "Plane mirror",
            body: "Image: virtual, upright, same size, same distance behind mirror as object in front. Lateral inversion only. Used for full-length mirrors, periscopes.",
            figure: mirrorFigure({
              thetaI: 40,
              caption:
                "Plane mirror: angle of incidence = angle of reflection; image is virtual, upright, same size, same distance behind the mirror.",
            }),
          },
          {
            heading: "Concave (converging) mirror",
            body: "Curved inward. Parallel rays reflect through focal point. Object beyond C → real inverted diminished between F and C. Object between F and C → real inverted magnified beyond C. Object inside F → virtual upright magnified (shaving mirror).",
            figure: labeledFigure({
              width: 400,
              height: 240,
              shapes: [
                // principal axis
                { t: "line", x1: 20, y1: 130, x2: 380, y2: 130, stroke: "#64748b", strokeWidth: 1.5 },
                // concave mirror arc (dish opens left, vertex ~x=275)
                { t: "path", d: "M 300 50 Q 265 130 300 210", stroke: "#334155", strokeWidth: 4, fill: "none" },
                // focal point F and centre of curvature C
                { t: "circle", cx: 215, cy: 130, r: 5, fill: "#dc2626" },
                { t: "circle", cx: 150, cy: 130, r: 5, fill: "#2563eb" },
                // parallel ray → reflects through F
                { t: "line", x1: 20, y1: 60, x2: 272, y2: 60, stroke: "#2563eb", strokeWidth: 2 },
                { t: "line", x1: 272, y1: 60, x2: 215, y2: 122, stroke: "#2563eb", strokeWidth: 2 },
                // ray through C → retraces
                { t: "line", x1: 20, y1: 95, x2: 152, y2: 124, stroke: "#16a34a", strokeWidth: 2 },
                { t: "line", x1: 152, y1: 124, x2: 268, y2: 92, stroke: "#16a34a", strokeWidth: 2 },
                { t: "line", x1: 268, y1: 92, x2: 290, y2: 100, stroke: "#16a34a", strokeWidth: 2 },
              ],
              labels: [
                { text: "F", at: [215, 155], target: [215, 135] },
                { text: "C", at: [150, 155], target: [150, 135] },
                { text: "concave mirror", at: [330, 200], target: [285, 190] },
                { text: "parallel ray", at: [80, 45], target: [100, 60] },
                { text: "through C", at: [60, 85], target: [80, 95] },
              ],
              caption:
                "Concave (converging) mirror: parallel rays reflect through the focal point $F$; $C$ is the centre of curvature.",
            }),
          },
          {
            heading: "Convex (diverging) mirror",
            body: "Curved outward. Parallel rays diverge as if from focal point behind. Always virtual, upright, diminished — wide field of view. Used for car wing mirrors, security.",
            figure: labeledFigure({
              width: 400,
              height: 240,
              shapes: [
                { t: "line", x1: 20, y1: 130, x2: 380, y2: 130, stroke: "#64748b", strokeWidth: 1.5 },
                // convex mirror arc (bulges right, vertex ~x=290)
                { t: "path", d: "M 300 50 Q 340 130 300 210", stroke: "#334155", strokeWidth: 4, fill: "none" },
                // virtual focal point behind mirror
                { t: "circle", cx: 350, cy: 130, r: 5, fill: "none", stroke: "#dc2626", strokeWidth: 2 },
                // parallel ray → diverges; dashed extension back to virtual F
                { t: "line", x1: 20, y1: 60, x2: 292, y2: 60, stroke: "#2563eb", strokeWidth: 2 },
                { t: "line", x1: 292, y1: 60, x2: 360, y2: 95, stroke: "#2563eb", strokeWidth: 2 },
                { t: "line", x1: 350, y1: 130, x2: 360, y2: 95, stroke: "#dc2626", strokeWidth: 1.5, dashed: true },
                { t: "line", x1: 20, y1: 100, x2: 292, y2: 100, stroke: "#16a34a", strokeWidth: 2 },
                { t: "line", x1: 292, y1: 100, x2: 355, y2: 122, stroke: "#16a34a", strokeWidth: 2 },
                { t: "line", x1: 350, y1: 130, x2: 355, y2: 122, stroke: "#dc2626", strokeWidth: 1.5, dashed: true },
              ],
              labels: [
                { text: "virtual $F$", at: [350, 155], target: [350, 135] },
                { text: "convex mirror", at: [310, 200], target: [305, 195] },
                { text: "diverging rays", at: [370, 80], target: [350, 95] },
              ],
              caption:
                "Convex (diverging) mirror: reflected rays spread as if from the virtual focal point behind the mirror — always upright, diminished images.",
            }),
          },
        ],
        keyFormulas: [
          { name: "Mirror equation", statement: "1/f = 1/u + 1/v" },
          { name: "Key formula", statement: "m = −v/u" },
        ],
        workedExample: {
          problem: "Why do convex mirrors show a wider field of view?",
          solution:
            "Diverging rays make objects appear smaller and farther → more of the scene fits in the reflected image.",
          figure: compareTables(
            {
              title: "Concave mirror",
              columns: ["Property", "Value"],
              rows: [
                ["Ray effect", "Converges to real $F$"],
                ["Image", "Depends on $u$: real or virtual"],
                ["Use", "Shaving mirror, telescope, headlight"],
              ],
            },
            {
              title: "Convex mirror",
              columns: ["Property", "Value"],
              rows: [
                ["Ray effect", "Diverges from virtual $F$"],
                ["Image", "Always virtual, upright, diminished"],
                ["Use", "Wing mirror, security mirror"],
              ],
            },
            {
              caption:
                "Diverging rays let a convex mirror capture a wider scene — objects look smaller and farther away.",
            },
          ),
        },
      },
      questions: [
        {
          id: "ediasphys-mirror-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A plane mirror produces an image that is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Real, inverted" },
              { id: "b", text: "Virtual, inverted" },
              { id: "c", text: "Virtual, upright, same size" },
              { id: "d", text: "Real, upright" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Plane mirror",
                statement: "Virtual upright same size.",
              },
            ],
            steps: [
              {
                reasoning: "Image behind mirror, same distance.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Virtual, upright, same size",
          },
        },
        {
          id: "ediasphys-mirror-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the image formed by a convex mirror.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Convex mirror",
                statement: "Always virtual, upright, diminished.",
              },
            ],
            steps: [
              {
                reasoning: "Image is virtual (behind mirror).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Upright and diminished.", marks: 1, markCode: "M" },
              {
                reasoning: "Wide field of view — car wing mirrors.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Virtual, upright, diminished; wide view",
            commonErrors: ["Saying convex mirrors give magnified images."],
          },
        },
        {
          id: "ediasphys-mirror-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a concave mirror is used in a shaving mirror.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Concave mirror",
                statement: "u < f → virtual magnified upright.",
              },
            ],
            steps: [
              {
                reasoning: "Face placed inside focal length (u < f).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Image formed behind mirror: virtual, upright, magnified.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Larger image makes shaving easier.",
                marks: 1,
                markCode: "A",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "u<f → virtual magnified upright image",
            commonErrors: ["Saying image is real."],
          },
        },
        {
          id: "ediasphys-mirror-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Compare concave and convex mirrors.",
          parts: [
            {
              label: "a",
              prompt: "Shape and effect on parallel rays.",
              marks: 3,
            },
            { label: "b", prompt: "Image properties.", marks: 4 },
            { label: "c", prompt: "Two uses of each.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Concave vs convex",
                statement: "Converging vs diverging.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Concave: curves inward; converges parallel rays to real focus.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Convex: curves outward; diverges rays from virtual focus.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Different curvature direction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Concave: can produce real (inverted) or virtual (upright) images depending on u.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Convex: always virtual, upright, diminished.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Concave used for magnification/telescopes.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Convex gives wide field of view.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Concave: shaving mirror, telescope primary, headlights.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Convex: car wing mirror, security mirror, traffic mirror.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Concave: converging, variable image; convex: diverging, always small upright",
            commonErrors: ["Reversing uses."],
          },
        },
        {
          id: "ediasphys-mirror-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The figure shows a concave mirror with focal length $f = 20\\ \\text{cm}$ forming an image of an object placed at $u = 60\\ \\text{cm}$. (a) State whether the image is real or virtual. (b) Calculate the image distance $v$. (c) State the magnification sign convention result for $m = -v/u$.",
          figure: labeledFigure({
            width: 380,
            height: 220,
            shapes: [
              { t: "line", x1: 20, y1: 120, x2: 360, y2: 120, stroke: "#64748b", strokeWidth: 1.5 },
              { t: "path", d: "M 300 45 Q 262 120 300 195", stroke: "#334155", strokeWidth: 4, fill: "none" },
              { t: "circle", cx: 220, cy: 120, r: 5, fill: "#dc2626" },
              { t: "circle", cx: 110, cy: 120, r: 6, fill: "#16a34a" },
              { t: "line", x1: 110, y1: 120, x2: 292, y2: 120, stroke: "#16a34a", strokeWidth: 1.5, dashed: true },
              { t: "line", x1: 220, y1: 120, x2: 292, y2: 120, stroke: "#dc2626", strokeWidth: 1.5, dashed: true },
            ],
            labels: [
              { text: "object $u = 60\\ \\text{cm}$", at: [110, 150], target: [110, 127] },
              { text: "$f = 20\\ \\text{cm}$", at: [255, 148], target: [240, 122] },
              { text: "concave mirror", at: [325, 195], target: [295, 185] },
            ],
            caption:
              "Concave mirror, $f = 20\\ \\text{cm}$, object at $u = 60\\ \\text{cm}$ — use $\\dfrac{1}{f} = \\dfrac{1}{u} + \\dfrac{1}{v}$.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Mirror equation",
                statement: "$\\dfrac{1}{f} = \\dfrac{1}{u} + \\dfrac{1}{v}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$u = 60\\ \\text{cm} > 2f = 40\\ \\text{cm}$ → real, inverted, diminished image.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{60} = \\dfrac{3 - 1}{60} = \\dfrac{2}{60}$",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v = 30\\ \\text{cm}$ (real image, between $F$ and $C$).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$m = -v/u = -30/60 = -0.5$ — negative = inverted, $|m| < 1$ diminished.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Real image; $v = 30\\ \\text{cm}$; $m = -0.5$",
            commonErrors: [
              "Using $1/v = 1/u + 1/f$ instead of subtracting.",
              "Forgetting the negative sign in $m$.",
            ],
          },
        },
      ],
    },
  ],
};

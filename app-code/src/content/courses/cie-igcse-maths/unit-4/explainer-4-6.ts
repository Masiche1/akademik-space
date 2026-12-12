import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-6
 * "Congruence and Similarity". Spec v2.
 */
export const lesson46Explainer: ExplainerSpecInput = {
  sourceHash: "b618eae9",
  title: "Congruence and Similarity — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Congruence and Similarity",
      subtitle:
        "Triangle congruence conditions and scale factors for lengths, areas and volumes.",
      badges: ["0580", "4.6", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on congruence and similarity. Congruent triangles are identical; similar ones are the same shape scaled. Five congruence conditions and three scale-factor rules cover the whole topic. Let's begin.",
          caption: "Congruent = identical · Similar = same shape, scaled.",
        },
      ],
    },
    {
      kind: "concept",
      title: "The five congruence conditions",
      body: "Two triangles are congruent if one of these conditions holds:\n\n- **SSS** — three pairs of equal sides\n- **SAS** — two equal sides with the **included** angle equal\n- **ASA** — two equal angles with the **included** side equal\n- **AAS** — two equal angles and one equal corresponding side\n- **RHS** — right angle, equal hypotenuse, one equal side (right-angled only)",
      keyFormulas: [
        { name: "SSS", statement: "3 equal sides" },
        { name: "SAS", statement: "2 sides + included angle" },
        { name: "ASA", statement: "2 angles + included side" },
        { name: "AAS", statement: "2 angles + 1 side" },
        { name: "RHS", statement: "Right angle + hypotenuse + side" },
      ],
      beats: [
        {
          narration:
            "Congruent triangles are identical in every way. Five conditions are enough to prove it — learn them as a checklist.",
          caption: "Five ways to prove triangles congruent.",
        },
        {
          narration:
            "S S S: all three pairs of sides equal. S A S: two sides equal AND the angle between them — the included angle — equal. The word included is doing heavy lifting here.",
          caption: "SSS: three sides · SAS: two sides + included angle.",
        },
        {
          narration:
            "A S A: two angles equal with the side between them equal. A A S: two angles equal plus any corresponding side — it works even when the side is not included, because two angles fix the third.",
          caption: "ASA: included side · AAS: any corresponding side.",
        },
        {
          narration:
            "And R H S — right angle, hypotenuse, one side — works only for right-angled triangles, and it is the one condition where you do not need the included angle.",
          caption: "RHS: right angle + hypotenuse + one side.",
        },
        {
          narration:
            "The classic trap is S S A — two sides and a non-included angle. That can build two different triangles, so it is never a valid condition. Always check whether the angle is included.",
          caption: "SSA is invalid — the angle must be included.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "SSS and SAS in pictures",
      body: "Tick marks show equal sides; matching angle arcs show equal angles. **SSS** needs all three side-pairs equal. **SAS** needs two side-pairs equal AND the angle between them — the included angle — equal.",
      diagram: {
        kind: "geometry",
        view: { x: [-9, 9], y: [-6.5, 6] },
        elements: [
          // SSS pair (top row)
          {
            t: "polygon",
            points: [
              [-8, 2],
              [-4, 2],
              [-6, 5],
            ],
            step: 1,
          },
          {
            t: "polygon",
            points: [
              [-0.5, 2],
              [3.5, 2],
              [1.5, 5],
            ],
            step: 1,
          },
          {
            t: "ticks",
            on: [
              [-8, 2],
              [-4, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-4, 2],
              [-6, 5],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-6, 5],
              [-8, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-0.5, 2],
              [3.5, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [3.5, 2],
              [1.5, 5],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [1.5, 5],
              [-0.5, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "label",
            at: [-4, 0.9],
            text: "SSS — three pairs of equal sides",
            step: 2,
          },
          // SAS pair (bottom row)
          {
            t: "polygon",
            points: [
              [-8, -2],
              [-4, -2],
              [-6, -5.2],
            ],
            step: 3,
          },
          {
            t: "polygon",
            points: [
              [-0.5, -2],
              [3.5, -2],
              [1.5, -5.2],
            ],
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [-8, -2],
              [-4, -2],
            ],
            count: 2,
            step: 4,
          },
          {
            t: "ticks",
            on: [
              [-8, -2],
              [-6, -5.2],
            ],
            count: 2,
            step: 4,
          },
          {
            t: "ticks",
            on: [
              [-0.5, -2],
              [3.5, -2],
            ],
            count: 2,
            step: 4,
          },
          {
            t: "ticks",
            on: [
              [-0.5, -2],
              [1.5, -5.2],
            ],
            count: 2,
            step: 4,
          },
          {
            t: "angle",
            at: [-8, -2],
            from: [-4, -2],
            to: [-6, -5.2],
            radius: 1.0,
            label: "θ",
            step: 4,
          },
          {
            t: "angle",
            at: [-0.5, -2],
            from: [3.5, -2],
            to: [1.5, -5.2],
            radius: 1.0,
            label: "θ",
            step: 4,
          },
          {
            t: "label",
            at: [-4, -6.2],
            text: "SAS — two sides + the INCLUDED angle",
            step: 4,
          },
        ],
        steps: [
          {
            title: "SSS triangles",
            detail: "Two triangles ready for comparison.",
          },
          {
            title: "SSS marks",
            detail: "Every side carries a single tick — all three pairs equal.",
          },
          {
            title: "SAS triangles",
            detail: "A second pair of triangles below.",
          },
          {
            title: "SAS marks",
            detail: "Double ticks on two sides; θ marks the included angle.",
          },
        ],
        caption: "SSS: three equal sides · SAS: two sides + included angle.",
      },
      beats: [
        {
          narration:
            "Here are the first two conditions in pictures. For S S S, every side of one triangle matches a side of the other — see the single tick on all three sides of each triangle.",
          caption: "SSS: all three side-pairs equal.",
          diagramStep: 2,
        },
        {
          narration:
            "For S A S, two pairs of sides are equal — double ticks — and the angle BETWEEN those two sides is equal too. That angle is called the included angle, marked theta here.",
          caption: "SAS: two sides + the included angle.",
          diagramStep: 4,
        },
        {
          narration:
            "The included detail is everything — the angle must sit between the two equal sides, not anywhere else on the triangle.",
          caption: "The angle must be between the two equal sides.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "ASA and AAS in pictures",
      body: "**ASA** needs two equal angles with the side between them equal — the included side. **AAS** needs two equal angles and any corresponding side; it works because two angles already fix the third.",
      diagram: {
        kind: "geometry",
        view: { x: [-9, 9], y: [-6.5, 6] },
        elements: [
          // ASA pair (top row): angles at the two bottom vertices, tick on the included bottom side
          {
            t: "polygon",
            points: [
              [-8, 2],
              [-4, 2],
              [-6, 5],
            ],
            step: 1,
          },
          {
            t: "polygon",
            points: [
              [-0.5, 2],
              [3.5, 2],
              [1.5, 5],
            ],
            step: 1,
          },
          {
            t: "angle",
            at: [-8, 2],
            from: [-4, 2],
            to: [-6, 5],
            radius: 0.9,
            label: "θ",
            step: 2,
          },
          {
            t: "angle",
            at: [-4, 2],
            from: [-8, 2],
            to: [-6, 5],
            radius: 0.9,
            label: "φ",
            step: 2,
          },
          {
            t: "angle",
            at: [-0.5, 2],
            from: [3.5, 2],
            to: [1.5, 5],
            radius: 0.9,
            label: "θ",
            step: 2,
          },
          {
            t: "angle",
            at: [3.5, 2],
            from: [-0.5, 2],
            to: [1.5, 5],
            radius: 0.9,
            label: "φ",
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-8, 2],
              [-4, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-0.5, 2],
              [3.5, 2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "label",
            at: [-4, 0.9],
            text: "ASA — two angles + the INCLUDED side",
            step: 2,
          },
          // AAS pair (bottom row): angles at bottom-left and top, tick on a non-included side
          {
            t: "polygon",
            points: [
              [-8, -2],
              [-4, -2],
              [-6, -5.2],
            ],
            step: 3,
          },
          {
            t: "polygon",
            points: [
              [-0.5, -2],
              [3.5, -2],
              [1.5, -5.2],
            ],
            step: 3,
          },
          {
            t: "angle",
            at: [-8, -2],
            from: [-4, -2],
            to: [-6, -5.2],
            radius: 0.9,
            label: "θ",
            step: 4,
          },
          {
            t: "angle",
            at: [-6, -5.2],
            from: [-8, -2],
            to: [-4, -2],
            radius: 0.9,
            label: "φ",
            step: 4,
          },
          {
            t: "angle",
            at: [-0.5, -2],
            from: [3.5, -2],
            to: [1.5, -5.2],
            radius: 0.9,
            label: "θ",
            step: 4,
          },
          {
            t: "angle",
            at: [1.5, -5.2],
            from: [-0.5, -2],
            to: [3.5, -2],
            radius: 0.9,
            label: "φ",
            step: 4,
          },
          {
            t: "ticks",
            on: [
              [-8, -2],
              [-4, -2],
            ],
            count: 1,
            step: 4,
          },
          {
            t: "ticks",
            on: [
              [-0.5, -2],
              [3.5, -2],
            ],
            count: 1,
            step: 4,
          },
          {
            t: "label",
            at: [-4, -6.2],
            text: "AAS — two angles + ANY corresponding side",
            step: 4,
          },
        ],
        steps: [
          {
            title: "ASA triangles",
            detail: "Two triangles for the ASA check.",
          },
          {
            title: "ASA marks",
            detail: "θ and φ match; the ticked side sits BETWEEN the angles.",
          },
          { title: "AAS triangles", detail: "A second pair below." },
          {
            title: "AAS marks",
            detail:
              "θ and φ match; the ticked side is NOT between them — still valid.",
          },
        ],
        caption: "ASA: included side · AAS: any corresponding side.",
      },
      beats: [
        {
          narration:
            "A S A needs two equal angles — theta and phi here — plus the side BETWEEN them equal, the included side, marked with a tick on the bottom.",
          caption: "ASA: two angles + the included side.",
          diagramStep: 2,
        },
        {
          narration:
            "A A S is more relaxed: two equal angles and ANY corresponding side — here the ticked side is not between the angles, and it still works. Why? Because two equal angles already force the third angle to match.",
          caption: "AAS: two angles + any corresponding side.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "diagram",
      title: "RHS — the right-angled condition",
      body: "**RHS** applies only to right-angled triangles: the right angles match, the hypotenuses are equal (double ticks), and one pair of legs is equal (single ticks).",
      diagram: {
        kind: "geometry",
        view: { x: [-9, 9], y: [-3, 6] },
        elements: [
          {
            t: "polygon",
            points: [
              [-7, -1],
              [1, -1],
              [-7, 3],
            ],
            step: 1,
          },
          {
            t: "polygon",
            points: [
              [-0.5, -1],
              [6.5, -1],
              [-0.5, 3],
            ],
            step: 1,
          },
          {
            t: "rightAngle",
            at: [-7, -1],
            from: [1, -1],
            to: [-7, 3],
            size: 0.6,
            step: 2,
          },
          {
            t: "rightAngle",
            at: [-0.5, -1],
            from: [6.5, -1],
            to: [-0.5, 3],
            size: 0.6,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [1, -1],
              [-7, 3],
            ],
            count: 2,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [6.5, -1],
              [-0.5, 3],
            ],
            count: 2,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [-7, -1],
              [-7, 3],
            ],
            count: 1,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [-0.5, -1],
              [-0.5, 3],
            ],
            count: 1,
            step: 3,
          },
          {
            t: "label",
            at: [-3, 4.6],
            text: "RHS — right angle + Hypotenuse + Side",
            step: 4,
          },
          {
            t: "label",
            at: [-3, -2.6],
            text: "right-angled triangles only",
            step: 4,
          },
        ],
        steps: [
          {
            title: "Two right triangles",
            detail: "Both have a right angle — square markers.",
          },
          {
            title: "Right angles match",
            detail: "The right angle is given equal.",
          },
          {
            title: "Hypotenuse + side",
            detail:
              "Double ticks on the hypotenuses; single ticks on one pair of legs.",
          },
          {
            title: "RHS",
            detail:
              "Right angle, Hypotenuse, Side — valid only for right-angled triangles.",
          },
        ],
        caption: "RHS: right angle + hypotenuse + one side.",
      },
      beats: [
        {
          narration:
            "The last condition is R H S — it works only for right-angled triangles. The right angles match, the hypotenuses are equal — double ticks — and one pair of legs is equal — single ticks.",
          caption: "RHS: right angle + hypotenuse + side.",
          diagramStep: 3,
        },
        {
          narration:
            "Notice what is NOT needed: no included angle. For right-angled triangles, the hypotenuse and one side are enough — that is why R H S gets its own rule.",
          caption: "No included angle needed — right-angled only.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "concept",
      title: "Similar triangles and scale factors",
      body: "Similar triangles have equal corresponding angles and sides in a constant ratio — the **scale factor** $k$. Lengths scale by $k$, areas by $k^2$, volumes by $k^3$.",
      keyFormulas: [
        { name: "Lengths", statement: "$\\times k$" },
        { name: "Areas", statement: "$\\times k^2$" },
        { name: "Volumes", statement: "$\\times k^3$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-8, 8], y: [-3, 7] },
        elements: [
          {
            t: "polygon",
            points: [
              [-7, 0],
              [-3, 0],
              [-5, 4],
            ],
            step: 1,
          },
          {
            t: "polygon",
            points: [
              [1, 0],
              [7, 0],
              [4, 6],
            ],
            step: 2,
          },
          { t: "label", at: [-5, -1.2], text: "small", step: 1 },
          {
            t: "label",
            at: [4, -1.2],
            text: "large — scale factor k",
            step: 2,
          },
          { t: "segment", from: [-7, 0], to: [-3, 0], step: 3 },
          { t: "segment", from: [1, 0], to: [7, 0], step: 3 },
          {
            t: "label",
            at: [-5, 5.6],
            text: "same angles · sides × k",
            step: 4,
          },
        ],
        steps: [
          { title: "The small triangle", detail: "Original figure." },
          { title: "The image", detail: "Enlarged by scale factor k." },
          {
            title: "Corresponding sides",
            detail: "Each side is multiplied by k.",
          },
          { title: "Same shape", detail: "Corresponding angles stay equal." },
        ],
        caption: "Similar figures: sides $\\times k$, angles unchanged.",
      },
      beats: [
        {
          narration:
            "Similar triangles are the same shape at a different size — every corresponding angle is equal, and every corresponding side is multiplied by the same scale factor k.",
          caption: "Similar: equal angles, sides in ratio k.",
          diagramStep: 2,
        },
        {
          narration:
            "Find k from one known pair of corresponding sides, then apply it to every other length. It is just a ratio problem wearing a geometry costume.",
          caption: "Find k from one pair of sides.",
        },
        {
          narration:
            "Now the part students always mix up: lengths scale by k, but areas scale by k squared — because area is two-dimensional. And volumes scale by k cubed.",
          caption:
            "Lengths $\\times k$ · areas $\\times k^2$ · volumes $\\times k^3$.",
        },
        {
          narration:
            "Surface area counts as two-dimensional, so it uses k squared. Only genuine volumes get k cubed. When in doubt, ask: is this a length, an area, or a volume?",
          caption: "Surface area $\\times k^2$ · volume $\\times k^3$.",
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — SAS congruence",
      problem:
        "In triangles $ABC$ and $DEF$, $AB=DE$, $BC=EF$ and angle $B=$ angle $E$. Are the triangles congruent?",
      steps: [
        {
          working: "AB=DE,\\ BC=EF,\\ \\angle B=\\angle E",
          reasoning:
            "List what is given: two pairs of equal sides and one pair of equal angles.",
        },
        {
          working: "\\angle B \\text{ is between } AB \\text{ and } BC",
          reasoning:
            "Check the critical detail: is the equal angle included between the two equal sides? Yes — angle B sits between sides AB and BC.",
        },
        {
          working: "\\Rightarrow \\text{SAS condition met}",
          reasoning:
            "Two sides and the included angle equal is exactly the SAS condition.",
        },
        {
          working: "\\triangle ABC \\cong \\triangle DEF",
          reasoning:
            "Once congruence is proven, all corresponding parts are equal.",
        },
      ],
      finalAnswer: "Yes — congruent by SAS",
      commonErrors: [
        "Answering without checking the angle is INCLUDED — if it were not, the condition would be invalid SSA.",
        "Writing the congruence statement with vertices in the wrong order.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-8, 8], y: [-3, 6] },
        elements: [
          {
            t: "polygon",
            points: [
              [-6, -1],
              [-1, -1],
              [-3.5, 3],
            ],
            step: 1,
          },
          {
            t: "polygon",
            points: [
              [1, -1],
              [6, -1],
              [3.5, 3],
            ],
            step: 1,
          },
          {
            t: "point",
            at: [-6, -1],
            label: "A",
            labelOffset: [-0.5, -0.6],
            step: 1,
          },
          {
            t: "point",
            at: [-1, -1],
            label: "B",
            labelOffset: [0.5, -0.6],
            step: 1,
          },
          {
            t: "point",
            at: [-3.5, 3],
            label: "C",
            labelOffset: [0, 0.6],
            step: 1,
          },
          {
            t: "point",
            at: [1, -1],
            label: "D",
            labelOffset: [-0.5, -0.6],
            step: 1,
          },
          {
            t: "point",
            at: [6, -1],
            label: "E",
            labelOffset: [0.5, -0.6],
            step: 1,
          },
          {
            t: "point",
            at: [3.5, 3],
            label: "F",
            labelOffset: [0, 0.6],
            step: 1,
          },
          {
            t: "ticks",
            on: [
              [-6, -1],
              [-1, -1],
            ],
            count: 2,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-1, -1],
              [-3.5, 3],
            ],
            count: 2,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [1, -1],
              [6, -1],
            ],
            count: 2,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [6, -1],
              [3.5, 3],
            ],
            count: 2,
            step: 2,
          },
          {
            t: "angle",
            at: [-1, -1],
            from: [-6, -1],
            to: [-3.5, 3],
            radius: 1.0,
            label: "θ",
            step: 3,
          },
          {
            t: "angle",
            at: [6, -1],
            from: [1, -1],
            to: [3.5, 3],
            radius: 1.0,
            label: "θ",
            step: 3,
          },
          {
            t: "label",
            at: [0, -2.4],
            text: "AB = DE · BC = EF · angle B = angle E",
            step: 3,
          },
        ],
        steps: [
          {
            title: "The two triangles",
            detail: "ABC and DEF with labelled vertices.",
          },
          {
            title: "Equal sides",
            detail: "Double ticks mark AB = DE and BC = EF.",
          },
          {
            title: "The angle",
            detail: "θ marks angle B = angle E — the included angle.",
          },
        ],
        caption: "$AB=DE$, $BC=EF$, $\\angle B=\\angle E$ — congruent?",
      },
      beats: [
        {
          narration:
            "Here is the worked example: triangles A B C and D E F have A B equal D E, B C equal E F, and angle B equal angle E. Are they congruent? The diagram shows both triangles with the equal sides ticked.",
          caption: "$AB=DE$, $BC=EF$, $\\angle B=\\angle E$ — congruent?",
          diagramStep: 2,
        },
        {
          narration:
            "Step one: two pairs of equal sides and one pair of equal angles. Now the key question — is the angle included between the two sides? Angle B sits between A B and B C, so yes.",
          caption:
            "Is the angle included? Yes — $\\angle B$ is between $AB$ and $BC$.",
          diagramStep: 3,
          workingStep: 2,
        },
        {
          narration:
            "Step two: two sides plus the included angle is the S A S condition — satisfied.",
          caption: "SAS condition met.",
          workingStep: 3,
        },
        {
          narration:
            "Step three: the triangles are congruent — write it as triangle A B C congruent triangle D E F, matching the vertices in order.",
          caption: "$\\triangle ABC \\cong \\triangle DEF$",
          workingStep: 4,
        },
        {
          narration:
            "Yes — congruent by S A S. The included-angle check is what turns a guess into a proof.",
          caption: "Final answer: congruent by SAS",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Congruence conditions: SSS, SAS, ASA, AAS, RHS — always state which one you use.",
        "For SAS and ASA the angle or side must be INCLUDED; SSA is never valid.",
        "Similar figures: equal corresponding angles, sides in ratio k.",
        "Scale factors: lengths $\\times k$, areas $\\times k^2$, volumes $\\times k^3$.",
      ],
      keyFormulas: [
        { name: "Congruence", statement: "SSS · SAS · ASA · AAS · RHS" },
        { name: "Scale factors", statement: "$k$ · $k^2$ · $k^3$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. Five congruence conditions — S S S, S A S, A S A, A A S and R H S — and always name the one you use.",
          caption: "SSS · SAS · ASA · AAS · RHS.",
          items: 1,
        },
        {
          narration:
            "For S A S and A S A the angle or side must be included — and S S A is never valid.",
          caption: "Included angle/side required.",
          items: 2,
        },
        {
          narration:
            "Similar figures keep equal angles with sides in ratio k — find k from one pair of sides.",
          caption: "Similar: angles equal, sides $\\times k$.",
          items: 3,
        },
        {
          narration:
            "And the scale factors: lengths by k, areas by k squared, volumes by k cubed. Two-dimensional gets squared, three-dimensional gets cubed.",
          caption: "Lengths $k$ · areas $k^2$ · volumes $k^3$.",
          items: 4,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Congruent",
          definition:
            "Identical in shape and size; all corresponding sides and angles are equal.",
        },
        {
          term: "Similar",
          definition:
            "Same shape but not necessarily the same size; sides in the same ratio.",
        },
        {
          term: "Corresponding sides",
          definition:
            "Sides in the same position in two similar or congruent figures.",
        },
        {
          term: "Scale factor",
          definition: "The ratio of an image length to the original length.",
        },
        {
          term: "RHS condition",
          definition:
            "Right angle, Hypotenuse and one Side — for right-angled triangles.",
        },
      ],
      beats: [
        {
          narration:
            "Vocabulary: congruent means identical; similar means same shape scaled; corresponding sides occupy matching positions; the scale factor is the ratio between them; and R H S is the right-angled-triangle condition.",
          caption: "Congruent · similar · corresponding · scale factor · RHS",
          items: 5,
        },
      ],
    },
  ],
};

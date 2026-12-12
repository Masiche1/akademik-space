import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-7
 * "Circle Theorems". Spec v2.
 */
export const lesson47Explainer: ExplainerSpecInput = {
  sourceHash: "87f077ac",
  title: "Circle Theorems — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Circle Theorems",
      subtitle:
        "Centre vs circumference angles, segments, cyclic quadrilaterals, tangents and inscribed triangles.",
      badges: ["0580", "4.7", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on circle theorems. The core theorems: the centre angle is double the circumference angle, same-segment angles are equal while opposite segments are supplementary, cyclic quadrilateral opposites sum to one eighty, and the tangent meets the radius at ninety degrees. We'll also cover tangent-chord angles and angles in semicircles. Let's begin.",
          caption: "Circle theorems: centre, segments, cyclic quads, tangents.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Angle at the centre = twice the angle at the circumference",
      body: "For the **same arc** $AB$: the angle at the centre is twice the angle at the circumference.",
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-6.8, 6.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 5, step: 1 },
          { t: "point", at: [0, 0], label: "O", step: 1 },
          { t: "segment", from: [-2.5, 4.33], to: [2.5, 4.33], step: 2 },
          {
            t: "point",
            at: [-2.5, 4.33],
            label: "A",
            labelOffset: [-0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [2.5, 4.33],
            label: "B",
            labelOffset: [0.6, 0.5],
            step: 2,
          },
          { t: "segment", from: [0, 0], to: [-2.5, 4.33], step: 3 },
          { t: "segment", from: [0, 0], to: [2.5, 4.33], step: 3 },
          {
            t: "angle",
            at: [0, 0],
            from: [-2.5, 4.33],
            to: [2.5, 4.33],
            radius: 1.4,
            label: "2θ",
            step: 4,
          },
          {
            t: "point",
            at: [0, -5],
            label: "C",
            labelOffset: [0.7, -0.3],
            step: 5,
          },
          { t: "segment", from: [-2.5, 4.33], to: [0, -5], step: 5 },
          { t: "segment", from: [2.5, 4.33], to: [0, -5], step: 5 },
          {
            t: "angle",
            at: [0, -5],
            from: [-2.5, 4.33],
            to: [2.5, 4.33],
            radius: 1.5,
            label: "θ",
            step: 6,
          },
          {
            t: "label",
            at: [0, -6.3],
            text: "same arc AB → centre angle = 2 × circumference angle",
            step: 6,
          },
        ],
        steps: [
          { title: "The circle", detail: "Centre O, chord AB near the top." },
          {
            title: "Chord AB",
            detail: "The arc AB is what the angles stand on.",
          },
          { title: "Centre angle", detail: "Angle AOB at the centre." },
          { title: "Double angle", detail: "The centre angle is 2θ." },
          {
            title: "Circumference angle",
            detail: "A point C on the circumference sees the same arc.",
          },
          {
            title: "Half angle",
            detail: "The circumference angle is θ — half the centre angle.",
          },
        ],
        caption: "Centre angle $=2\\times$ circumference angle (same arc).",
      },
      beats: [
        {
          narration:
            "The first theorem: for the same arc, the angle at the centre is exactly double the angle at the circumference. Watch — chord A B defines the arc.",
          caption: "Same arc $AB$ — centre vs circumference.",
          diagramStep: 2,
        },
        {
          narration:
            "From the centre, the angle looking at A B is two theta — twice as wide as from any point on the circumference.",
          caption: "Centre angle $=2\\theta$.",
          diagramStep: 4,
        },
        {
          narration:
            "From point C on the circumference, the same arc A B looks smaller — the angle is just theta, half the centre angle.",
          caption: "Circumference angle $=\\theta$.",
          diagramStep: 6,
        },
        {
          narration:
            "The condition that trips people up: both angles must stand on the SAME arc. Check which arc each angle opens onto before doubling or halving.",
          caption: "Must be the same arc — check carefully.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Same segment and cyclic quadrilaterals",
      body: "Angles subtended by the same chord from the **same segment** are equal. Opposite angles of a **cyclic quadrilateral** (all vertices on a circle) sum to $180^\\circ$.",
      keyFormulas: [
        {
          name: "Same segment",
          statement: "Angles subtended by same chord are equal",
        },
        {
          name: "Cyclic quadrilateral",
          statement: "Opposite angles $=180^\\circ$",
        },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-6.8, 6.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 5, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [0.5, 0.5],
            step: 1,
          },
          { t: "segment", from: [-3, 4], to: [3, 4], step: 2 },
          {
            t: "point",
            at: [-3, 4],
            label: "A",
            labelOffset: [-0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [3, 4],
            label: "B",
            labelOffset: [0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [0, -5],
            label: "P",
            labelOffset: [0.7, -0.4],
            step: 3,
          },
          { t: "segment", from: [-3, 4], to: [0, -5], step: 3 },
          { t: "segment", from: [3, 4], to: [0, -5], step: 3 },
          {
            t: "angle",
            at: [0, -5],
            from: [-3, 4],
            to: [3, 4],
            radius: 1.5,
            label: "α",
            step: 4,
          },
          {
            t: "point",
            at: [-4, -3],
            label: "Q",
            labelOffset: [-0.7, -0.4],
            step: 5,
          },
          { t: "segment", from: [-3, 4], to: [-4, -3], step: 5 },
          { t: "segment", from: [3, 4], to: [-4, -3], step: 5 },
          {
            t: "angle",
            at: [-4, -3],
            from: [-3, 4],
            to: [3, 4],
            radius: 1.1,
            label: "α",
            step: 6,
          },
          {
            t: "label",
            at: [0, -6.3],
            text: "same chord AB, same segment → equal angles",
            step: 6,
          },
        ],
        steps: [
          {
            title: "The circle",
            detail: "Chord AB divides the circumference into two segments.",
          },
          { title: "Chord AB", detail: "The chord every angle stands on." },
          { title: "First angle", detail: "Point P in the lower segment." },
          { title: "Angle α", detail: "The angle subtended at P." },
          { title: "Second point", detail: "Point Q in the SAME segment." },
          {
            title: "Equal angles",
            detail: "Angle at Q is also α — same chord, same segment.",
          },
        ],
        caption: "Same chord + same segment ⇒ equal angles.",
      },
      beats: [
        {
          narration:
            "Theorem two: angles subtended by the same chord from the same segment are equal. Chord A B splits the circle — points in the same segment see it under the same angle alpha.",
          caption: "Same chord, same segment → equal.",
          diagramStep: 4,
        },
        {
          narration:
            "Move to another point in the same segment and the angle does not change — still alpha. But cross to the opposite segment and the angles become supplementary instead.",
          caption: "Opposite segment → supplementary.",
          diagramStep: 6,
        },
        {
          narration:
            "Theorem three: opposite angles of a cyclic quadrilateral — four points on a circle — sum to one hundred and eighty degrees. It is the co-interior rule wearing a circle.",
          caption: "Cyclic quadrilateral: opposite angles sum to $180^\\circ$.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Opposite segments — supplementary angles",
      body: "Same chord $AB$, but the two angles stand in **opposite segments**: one below the chord, one above. They are supplementary — they add to $180^\\circ$.",
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-6.8, 6.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 5, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [0.5, 0.5],
            step: 1,
          },
          { t: "segment", from: [-3, 4], to: [3, 4], step: 2 },
          {
            t: "point",
            at: [-3, 4],
            label: "A",
            labelOffset: [-0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [3, 4],
            label: "B",
            labelOffset: [0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [0, -5],
            label: "P",
            labelOffset: [0.7, -0.4],
            step: 3,
          },
          { t: "segment", from: [-3, 4], to: [0, -5], step: 3 },
          { t: "segment", from: [3, 4], to: [0, -5], step: 3 },
          {
            t: "angle",
            at: [0, -5],
            from: [-3, 4],
            to: [3, 4],
            radius: 1.5,
            label: "α",
            step: 4,
          },
          {
            t: "point",
            at: [0, 5],
            label: "R",
            labelOffset: [0.7, 0.4],
            step: 5,
          },
          { t: "segment", from: [-3, 4], to: [0, 5], step: 5 },
          { t: "segment", from: [3, 4], to: [0, 5], step: 5 },
          {
            t: "angle",
            at: [0, 5],
            from: [-3, 4],
            to: [3, 4],
            radius: 1.3,
            label: "180° − α",
            step: 6,
          },
          {
            t: "label",
            at: [0, -6.3],
            text: "opposite segments → α + (180° − α) = 180°",
            step: 6,
          },
        ],
        steps: [
          {
            title: "The circle",
            detail: "Chord AB splits the circle into two segments.",
          },
          { title: "Chord AB", detail: "The chord both angles stand on." },
          {
            title: "Angle in the lower segment",
            detail: "Point P sees chord AB under angle α.",
          },
          { title: "The α angle", detail: "Marked at P below the chord." },
          {
            title: "Opposite segment",
            detail: "Point R sits in the OTHER segment, above the chord.",
          },
          {
            title: "Supplementary",
            detail: "The angle at R is 180° − α — the two sum to 180°.",
          },
        ],
        caption: "Opposite segments ⇒ supplementary angles.",
      },
      beats: [
        {
          narration:
            "Now the flip side. Keep the same chord A B, but put the second angle in the OPPOSITE segment — point R above the chord while P stays below.",
          caption: "Same chord, opposite segments.",
          diagramStep: 3,
        },
        {
          narration:
            "The angle at P is alpha. The angle at R is one hundred and eighty minus alpha — the two are supplementary. Same chord, opposite segments, angles that add to one eighty.",
          caption: "Opposite segments: supplementary.",
          diagramStep: 6,
        },
      ],
    },
    {
      kind: "concept",
      title: "Tangents",
      body: "A **tangent** touches the circle at exactly one point and is perpendicular to the radius there. Two tangents from the same external point are equal in length.",
      keyFormulas: [
        {
          name: "Tangent ⊥ radius",
          statement: "$90^\\circ$ at point of contact",
        },
        { name: "Two tangents", statement: "$PA=PB$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-6, 6] },
        elements: [
          { t: "circle", center: [0, 0], r: 4, step: 1 },
          { t: "point", at: [0, 0], label: "O", step: 1 },
          { t: "point", at: [4, 0], label: "T", step: 2 },
          { t: "segment", from: [0, 0], to: [4, 0], step: 2 },
          {
            t: "line",
            through: [
              [4, -3],
              [4, 3],
            ],
            step: 3,
          },
          {
            t: "rightAngle",
            at: [4, 0],
            from: [0, 0],
            to: [4, 3],
            size: 0.8,
            step: 4,
          },
          { t: "label", at: [4.8, 2.4], text: "tangent", step: 3 },
          { t: "label", at: [-1, -5.4], text: "radius ⊥ tangent", step: 4 },
        ],
        steps: [
          { title: "The circle", detail: "Centre O." },
          { title: "Point of contact", detail: "Tangent touches at T." },
          {
            title: "The tangent",
            detail: "A line touching at exactly one point.",
          },
          {
            title: "Right angle",
            detail: "The radius OT is perpendicular to the tangent.",
          },
        ],
        caption: "Tangent $\\perp$ radius at the point of contact.",
      },
      beats: [
        {
          narration:
            "Tangents: a tangent touches the circle at exactly one point — here, T. The moment you see a tangent, draw the radius to the contact point.",
          caption: "Tangent touches at one point — draw the radius.",
          diagramStep: 2,
        },
        {
          narration:
            "The radius and tangent meet at ninety degrees — always. That right angle unlocks Pythagoras in almost every tangent problem.",
          caption: "Radius $\\perp$ tangent: $90^\\circ$.",
          diagramStep: 4,
        },
        {
          narration:
            "And when two tangents come from the same external point, they are equal in length — the classic PA equals P B.",
          caption: "Two tangents from one point are equal.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Two tangents from an external point",
      body: "From external point $P$, two tangents touch the circle at $A$ and $B$. Then $PA=PB$, and $OP$ bisects both angle $APB$ and angle $AOB$.",
      diagram: {
        kind: "geometry",
        view: { x: [-5, 9], y: [-5.5, 5.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 4, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [-0.5, -0.5],
            step: 1,
          },
          {
            t: "point",
            at: [8, 0],
            label: "P",
            labelOffset: [0.6, -0.5],
            step: 2,
          },
          { t: "segment", from: [0, 0], to: [2, 3.46], step: 3 },
          { t: "segment", from: [0, 0], to: [2, -3.46], step: 3 },
          {
            t: "point",
            at: [2, 3.46],
            label: "A",
            labelOffset: [0.6, 0.4],
            step: 3,
          },
          {
            t: "point",
            at: [2, -3.46],
            label: "B",
            labelOffset: [0.6, -0.4],
            step: 3,
          },
          { t: "segment", from: [8, 0], to: [0.68, 4.22], step: 4 },
          { t: "segment", from: [8, 0], to: [0.68, -4.22], step: 4 },
          {
            t: "rightAngle",
            at: [2, 3.46],
            from: [0, 0],
            to: [8, 0],
            size: 0.7,
            step: 5,
          },
          {
            t: "rightAngle",
            at: [2, -3.46],
            from: [0, 0],
            to: [8, 0],
            size: 0.7,
            step: 5,
          },
          {
            t: "ticks",
            on: [
              [8, 0],
              [2, 3.46],
            ],
            count: 1,
            step: 6,
          },
          {
            t: "ticks",
            on: [
              [8, 0],
              [2, -3.46],
            ],
            count: 1,
            step: 6,
          },
          {
            t: "angle",
            at: [8, 0],
            from: [2, 3.46],
            to: [2, -3.46],
            radius: 1.3,
            label: "2φ",
            step: 6,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [2, 3.46],
            to: [2, -3.46],
            radius: 1.6,
            label: "2ψ",
            step: 6,
          },
          {
            t: "label",
            at: [4.2, 5],
            text: "PA = PB — the two tangents are equal",
            step: 6,
          },
        ],
        steps: [
          { title: "The circle", detail: "Centre O, radius 4 units here." },
          { title: "External point", detail: "P sits outside the circle." },
          {
            title: "Two tangent points",
            detail: "Tangents from P touch at A and B; radii OA and OB drawn.",
          },
          {
            title: "The tangents",
            detail: "PA and PB each meet the radius at 90°.",
          },
          {
            title: "Right angles",
            detail: "Angle OAP = angle OBP = 90° — Pythagoras territory.",
          },
          {
            title: "Equal tangents",
            detail:
              "PA = PB (matching ticks), and OP bisects both marked angles.",
          },
        ],
        caption: "Two tangents from $P$: $PA=PB$, right angles at $A$ and $B$.",
      },
      beats: [
        {
          narration:
            "Now the classic configuration: from an external point P, two tangents touch the circle at A and B. The radii to the contact points are always drawn first.",
          caption: "Tangents from $P$ touch at $A$ and $B$.",
          diagramStep: 3,
        },
        {
          narration:
            "Each tangent meets its radius at ninety degrees — both marked here — so triangles O A P and O B P are right-angled and congruent. That is why P A equals P B.",
          caption: "Right angles at $A$ and $B$ ⇒ $PA=PB$.",
          diagramStep: 6,
        },
        {
          narration:
            "Line O P also bisects angle A P B and angle A O B — the dashed symmetry axis of the figure. With Pythagoras you can find any missing length.",
          caption: "OP bisects both angles.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Tangent–chord angles",
      body: "The angle between a **tangent** and a **chord** through the contact point equals the angle in the **alternate segment** — the segment on the other side of the chord.",
      diagram: {
        kind: "geometry",
        view: { x: [-5, 5], y: [-4.8, 5] },
        elements: [
          { t: "circle", center: [0, 0], r: 4, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [-0.5, -0.5],
            step: 1,
          },
          {
            t: "point",
            at: [4, 0],
            label: "T",
            labelOffset: [0.6, -0.5],
            step: 2,
          },
          { t: "segment", from: [0, 0], to: [4, 0], step: 2 },
          { t: "segment", from: [4, -3.6], to: [4, 3.6], step: 3 },
          {
            t: "label",
            at: [4.35, 3.3],
            text: "tangent",
            anchor: "end",
            step: 3,
          },
          {
            t: "rightAngle",
            at: [4, 0],
            from: [0, 0],
            to: [4, 3.5],
            size: 0.7,
            step: 3,
          },
          { t: "segment", from: [4, 0], to: [-2, -3.46], step: 4 },
          {
            t: "point",
            at: [-2, -3.46],
            label: "C",
            labelOffset: [-0.6, -0.5],
            step: 4,
          },
          {
            t: "point",
            at: [-2, 3.46],
            label: "D",
            labelOffset: [-0.6, 0.5],
            step: 5,
          },
          { t: "segment", from: [-2, 3.46], to: [4, 0], step: 5 },
          { t: "segment", from: [-2, 3.46], to: [-2, -3.46], step: 5 },
          {
            t: "angle",
            at: [4, 0],
            from: [4, -3.6],
            to: [-2, -3.46],
            radius: 0.9,
            label: "x",
            step: 6,
          },
          {
            t: "angle",
            at: [-2, 3.46],
            from: [4, 0],
            to: [-2, -3.46],
            radius: 1.0,
            label: "x",
            step: 6,
          },
          {
            t: "label",
            at: [0, -4.5],
            text: "tangent–chord angle = angle in the alternate segment",
            step: 6,
          },
        ],
        steps: [
          { title: "The circle", detail: "Centre O; tangent touches at T." },
          {
            title: "Radius and tangent",
            detail: "OT is perpendicular to the tangent at T.",
          },
          {
            title: "The tangent line",
            detail: "Vertical line touching only at T.",
          },
          {
            title: "The chord",
            detail: "Chord TC cuts across to point C on the circumference.",
          },
          {
            title: "The alternate segment",
            detail:
              "Chord TC splits the circle; D sits in the alternate segment.",
          },
          {
            title: "Equal angles",
            detail: "The tangent–chord angle x equals the angle x at D.",
          },
        ],
        caption: "Tangent–chord angle = angle in the alternate segment.",
      },
      beats: [
        {
          narration:
            "Here is a powerful angle theorem. Draw a tangent at T and a chord T C through the contact point. The angle between the tangent and the chord is marked x.",
          caption: "Tangent at $T$, chord $TC$ — angle $x$.",
          diagramStep: 4,
        },
        {
          narration:
            "Now find any point D in the alternate segment — the segment on the other side of the chord — and draw angles to T and C. The angle at D is also x.",
          caption: "Angle in the alternate segment is also $x$.",
          diagramStep: 6,
        },
        {
          narration:
            "That is the alternate segment theorem: tangent-chord angle equals the angle in the alternate segment. It turns tangent problems into ordinary circle-angle problems.",
          caption: "Alternate segment theorem.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Angles in triangles inscribed in circles",
      body: "When one side of an inscribed triangle is a **diameter**, the angle opposite it — at the circumference — is always $90^\\circ$ (angle in a semicircle).",
      diagram: {
        kind: "geometry",
        view: { x: [-5.5, 5.5], y: [-5, 5.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 4, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [0.5, 0.5],
            step: 1,
          },
          { t: "segment", from: [-4, 0], to: [4, 0], step: 2 },
          { t: "label", at: [0, -0.8], text: "diameter", step: 2 },
          {
            t: "point",
            at: [-4, 0],
            label: "A",
            labelOffset: [-0.6, -0.5],
            step: 2,
          },
          {
            t: "point",
            at: [4, 0],
            label: "B",
            labelOffset: [0.6, -0.5],
            step: 2,
          },
          {
            t: "point",
            at: [0, 4],
            label: "C",
            labelOffset: [0.6, 0.5],
            step: 3,
          },
          { t: "segment", from: [-4, 0], to: [0, 4], step: 3 },
          { t: "segment", from: [4, 0], to: [0, 4], step: 3 },
          {
            t: "rightAngle",
            at: [0, 4],
            from: [-4, 0],
            to: [4, 0],
            size: 0.8,
            step: 4,
          },
          {
            t: "angle",
            at: [-4, 0],
            from: [0, 4],
            to: [4, 0],
            radius: 1.0,
            label: "α",
            step: 4,
          },
          {
            t: "angle",
            at: [4, 0],
            from: [-4, 0],
            to: [0, 4],
            radius: 1.0,
            label: "β",
            step: 4,
          },
          {
            t: "label",
            at: [0, -4.6],
            text: "angle in a semicircle = 90°",
            step: 5,
          },
        ],
        steps: [
          { title: "The circle", detail: "Centre O." },
          {
            title: "The diameter",
            detail: "AB passes through the centre — it is a diameter.",
          },
          {
            title: "Point C on the circumference",
            detail: "Triangle ABC is inscribed in the circle.",
          },
          {
            title: "The right angle",
            detail: "Angle ACB is always 90°, whatever C is.",
          },
          {
            title: "The rule",
            detail: "Angle in a semicircle = 90°; α + β = 90° too.",
          },
        ],
        caption: "Angle in a semicircle $=90^\\circ$.",
      },
      beats: [
        {
          narration:
            "One more inscribed-triangle result. When a triangle inside a circle has the DIAMETER as one side — A B passes through the centre — the angle at C on the circumference is always ninety degrees.",
          caption: "Diameter as one side ⇒ angle at $C$ is $90^\\circ$.",
          diagramStep: 3,
        },
        {
          narration:
            "Move C anywhere on the circumference and the right angle never breaks — that is the angle-in-a-semicircle theorem. The other two angles alpha and beta must then add to ninety as well.",
          caption: "Angle in a semicircle $=90^\\circ$.",
          diagramStep: 5,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — centre vs circumference",
      problem:
        "Chord $AB$ subtends an angle of $48^\\circ$ at a point $C$ on the major arc. Find the angle subtended at the centre.",
      steps: [
        {
          working: "\\angle ACB = 48^\\circ \\text{ at circumference}",
          reasoning:
            "Identify what is given: the circumference angle standing on arc $AB$.",
        },
        {
          working: "\\angle AOB = 2 \\times 48^\\circ",
          reasoning:
            "Centre angle = twice the circumference angle for the same arc.",
        },
        {
          working: "=96^\\circ",
          reasoning:
            "Compute — and check: the centre angle must be larger, and $96^\\circ$ is double $48^\\circ$ ✓",
        },
      ],
      finalAnswer: "$96^\\circ$",
      commonErrors: [
        "Halving instead of doubling — the centre angle is the DOUBLE of the circumference angle.",
        "Using an angle that stands on a different arc — check the arc first.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-6.8, 6.5] },
        elements: [
          { t: "circle", center: [0, 0], r: 5, step: 1 },
          {
            t: "point",
            at: [0, 0],
            label: "O",
            labelOffset: [0.5, 0.5],
            step: 1,
          },
          { t: "segment", from: [-2.5, 4.33], to: [2.5, 4.33], step: 2 },
          {
            t: "point",
            at: [-2.5, 4.33],
            label: "A",
            labelOffset: [-0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [2.5, 4.33],
            label: "B",
            labelOffset: [0.6, 0.5],
            step: 2,
          },
          {
            t: "point",
            at: [0, -5],
            label: "C",
            labelOffset: [0.7, -0.4],
            step: 3,
          },
          { t: "segment", from: [-2.5, 4.33], to: [0, -5], step: 3 },
          { t: "segment", from: [2.5, 4.33], to: [0, -5], step: 3 },
          {
            t: "angle",
            at: [0, -5],
            from: [-2.5, 4.33],
            to: [2.5, 4.33],
            radius: 1.5,
            label: "48°",
            step: 3,
          },
          { t: "segment", from: [0, 0], to: [-2.5, 4.33], step: 4 },
          { t: "segment", from: [0, 0], to: [2.5, 4.33], step: 4 },
          {
            t: "angle",
            at: [0, 0],
            from: [-2.5, 4.33],
            to: [2.5, 4.33],
            radius: 1.4,
            label: "?",
            step: 4,
          },
          {
            t: "label",
            at: [0, -6.3],
            text: "same arc AB — centre angle is twice the circumference angle",
            step: 4,
          },
        ],
        steps: [
          {
            title: "The circle",
            detail: "Chord AB with point C on the major arc.",
          },
          {
            title: "The chord",
            detail: "AB defines the arc both angles stand on.",
          },
          {
            title: "Circumference angle",
            detail: "Angle ACB = 48° at point C.",
          },
          { title: "The centre angle", detail: "Angle AOB at O — find it." },
        ],
        caption: "Circumference angle $=48^\\circ$ — find the centre angle.",
      },
      beats: [
        {
          narration:
            "Here is the worked example: chord A B subtends forty-eight degrees at point C on the circumference. Find the angle at the centre. The diagram shows both angles standing on the same arc A B.",
          caption: "Circumference angle $=48^\\circ$ — find the centre angle.",
          diagramStep: 3,
        },
        {
          narration:
            "Step one: we have the circumference angle on arc A B — forty-eight degrees.",
          caption: "Given: $\\angle ACB=48^\\circ$.",
          workingStep: 1,
        },
        {
          narration:
            "Step two: the centre angle is twice the circumference angle for the same arc — double forty-eight.",
          caption: "Centre angle $=2\\times48^\\circ$.",
          diagramStep: 4,
          workingStep: 2,
        },
        {
          narration:
            "Step three: ninety-six degrees. Sanity check — the centre angle must be bigger, and it is exactly double.",
          caption: "$=96^\\circ$",
          workingStep: 3,
        },
        {
          narration:
            "The angle at the centre is ninety-six degrees — double the circumference angle, as the theorem demands.",
          caption: "Final answer: $96^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Angle at centre = $2\\times$ angle at circumference — same arc.",
        "Same chord + same segment → equal angles; opposite segments → supplementary.",
        "Cyclic quadrilateral opposite angles sum to $180^\\circ$.",
        "Tangent $\\perp$ radius ($90^\\circ$); two tangents from a point are equal — then use Pythagoras.",
        "Tangent–chord angle = angle in the alternate segment; angle in a semicircle = $90^\\circ$.",
      ],
      keyFormulas: [
        { name: "Centre : circumference", statement: "$2:1$" },
        { name: "Cyclic quad", statement: "$180^\\circ$" },
        { name: "Tangent", statement: "$\\perp$ radius" },
        { name: "Semicircle", statement: "$90^\\circ$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. The centre angle is double the circumference angle for the same arc — check the arc before you double or halve.",
          caption: "Centre $=2\\times$ circumference.",
          items: 1,
        },
        {
          narration:
            "Same chord and same segment give equal angles; opposite segments give supplementary ones.",
          caption: "Same segment → equal.",
          items: 2,
        },
        {
          narration:
            "Opposite angles of a cyclic quadrilateral sum to one eighty — the co-interior rule in disguise.",
          caption: "Cyclic quadrilateral: $180^\\circ$.",
          items: 3,
        },
        {
          narration:
            "And for tangents: radius meets tangent at ninety degrees, two tangents from a point are equal, and Pythagoras usually finishes the job.",
          caption: "Tangent $\\perp$ radius · $PA=PB$.",
          items: 4,
        },
        {
          narration:
            "Two bonus theorems round it out: the tangent-chord angle equals the angle in the alternate segment, and an angle in a semicircle is always ninety degrees.",
          caption: "Alternate segment · semicircle $=90^\\circ$.",
          items: 5,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Circumference",
          definition: "The curved boundary of a circle.",
        },
        {
          term: "Chord",
          definition:
            "A straight line joining two points on the circumference.",
        },
        {
          term: "Tangent",
          definition:
            "A line touching the circle at exactly one point; perpendicular to the radius.",
        },
        {
          term: "Segment",
          definition: "The region between a chord and the circumference.",
        },
        {
          term: "Cyclic quadrilateral",
          definition: "A quadrilateral whose vertices all lie on a circle.",
        },
        {
          term: "Alternate segment",
          definition:
            "The segment of a circle on the opposite side of a chord from a given angle; angles in it equal the tangent–chord angle.",
        },
        {
          term: "Angle in a semicircle",
          definition:
            "The angle subtended by a diameter at any point on the circumference; always $90^\\circ$.",
        },
      ],
      beats: [
        {
          narration:
            "Vocabulary: the circumference is the curved edge; a chord joins two points on it; a tangent touches at one point; a segment is the region a chord cuts off; a cyclic quadrilateral has all four vertices on the circle; the alternate segment sits opposite a chord angle; and the angle in a semicircle is always ninety degrees.",
          caption:
            "Circumference · chord · tangent · segment · cyclic · alternate · semicircle",
          items: 7,
        },
      ],
    },
  ],
};

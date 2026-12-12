import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-3
 * "Angles in Triangles". Spec v2: narrated beats drive reveals.
 */
export const lesson43Explainer: ExplainerSpecInput = {
  sourceHash: "fab9c06f",
  title: "Angles in Triangles — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Angles in Triangles",
      subtitle:
        "The $180^\\circ$ rule, exterior angles and finding missing angles.",
      badges: ["0580", "4.3", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on angles in triangles. Three rules cover nearly every question: the angles add to one hundred and eighty, an exterior angle equals the two opposite interiors, and the base angles of an isosceles triangle are equal. Let's begin.",
          caption:
            "Three rules: $180^\\circ$ total, exterior = sum of opposite interiors, isosceles angles equal.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Angles in a triangle sum to $180^\\circ$",
      body: "The three interior angles of any triangle add to $180^\\circ$. Tear off the corners and they fit along a straight line.",
      keyFormulas: [{ name: "Triangle sum", statement: "$a+b+c=180^\\circ$" }],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-3, 7] },
        elements: [
          {
            t: "polygon",
            points: [
              [0, 6],
              [-5, 0],
              [5, 0],
            ],
            step: 1,
          },
          {
            t: "angle",
            at: [0, 6],
            from: [-5, 0],
            to: [5, 0],
            radius: 1.1,
            label: "a",
            step: 2,
          },
          {
            t: "angle",
            at: [-5, 0],
            from: [0, 6],
            to: [5, 0],
            radius: 1.0,
            label: "b",
            step: 2,
          },
          {
            t: "angle",
            at: [5, 0],
            from: [-5, 0],
            to: [0, 6],
            radius: 1.0,
            label: "c",
            step: 2,
          },
          { t: "label", at: [0, -2.2], text: "a + b + c = 180°", step: 3 },
        ],
        steps: [
          {
            title: "The triangle",
            detail: "Any triangle — the rule never changes.",
          },
          {
            title: "Three interior angles",
            detail: "Angles a, b and c sit at the three vertices.",
          },
          {
            title: "The total",
            detail: "$a+b+c=180^\\circ$ for every triangle.",
          },
        ],
        caption: "Angles in a triangle sum to $180^\\circ$.",
      },
      beats: [
        {
          narration:
            "The most important angle rule: the three interior angles of any triangle — big or small, any shape — always add to one hundred and eighty degrees.",
          caption: "Every triangle: $a+b+c=180^\\circ$.",
          diagramStep: 2,
        },
        {
          narration:
            "Picture it physically: tear off the three corners of a paper triangle and slide them together — they line up perfectly along a straight edge.",
          caption: "The corners fit along a straight line.",
        },
        {
          narration:
            "So given two angles, the third is one hundred and eighty minus the other two. If all three are unknown but two are equal — like in an isosceles triangle — set them equal to each other and solve.",
          caption: "Third angle $=180^\\circ-(\\text{the other two})$.",
          diagramStep: 3,
        },
      ],
    },
    {
      kind: "concept",
      title: "Exterior angles of a triangle",
      body: "An **exterior angle** is formed by extending one side. It equals the sum of the two **opposite interior angles** — the ones it does not touch.",
      keyFormulas: [
        { name: "Exterior angle", statement: "$e=a+b$ (opposite interiors)" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-4, 7] },
        elements: [
          {
            t: "polygon",
            points: [
              [-5, 0],
              [5, 0],
              [0, 6],
            ],
            step: 1,
          },
          { t: "ray", from: [5, 0], through: [7.5, -3], dashed: true, step: 2 },
          { t: "point", at: [5, 0], step: 2 },
          {
            t: "angle",
            at: [0, 6],
            from: [-5, 0],
            to: [5, 0],
            radius: 0.9,
            label: "a",
            step: 3,
          },
          {
            t: "angle",
            at: [-5, 0],
            from: [0, 6],
            to: [5, 0],
            radius: 0.9,
            label: "b",
            step: 3,
          },
          {
            t: "angle",
            at: [5, 0],
            from: [7.5, -3],
            to: [-5, 0],
            radius: 1.6,
            label: "e",
            step: 4,
          },
          { t: "label", at: [0, -2], text: "e = a + b", step: 4 },
        ],
        steps: [
          { title: "The triangle", detail: "Triangle with vertices A, B, C." },
          {
            title: "Extend a side",
            detail:
              "Side CB is extended beyond C (dashed ray) — that creates the exterior angle e.",
          },
          {
            title: "Opposite interiors",
            detail:
              "a and b are the interior angles the exterior angle does not touch.",
          },
          {
            title: "The rule",
            detail: "$e=a+b$ — the exterior angle equals their sum.",
          },
        ],
        caption: "Exterior angle = sum of the opposite interior angles.",
      },
      beats: [
        {
          narration:
            "Extend one side of the triangle and you create an exterior angle — here, marked e at vertex C.",
          caption: "Extending a side makes an exterior angle.",
          diagramStep: 2,
        },
        {
          narration:
            "Here is the beautiful shortcut: the exterior angle equals the sum of the two interior angles it does NOT touch — a plus b.",
          caption: "Exterior angle $e=a+b$.",
          diagramStep: 4,
        },
        {
          narration:
            "Why? Because e and the interior angle at C are supplementary — they add to one eighty — and the three interior angles also add to one eighty. The one eighty cancels, leaving e equals a plus b.",
          caption: "Proof: $e+c=180$ and $a+b+c=180$ ⇒ $e=a+b$.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Isosceles triangles",
      body: "In an **isosceles** triangle the two equal sides force the two **base angles** to be equal.",
      keyFormulas: [{ name: "Isosceles", statement: "Base angles are equal." }],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-3, 7] },
        elements: [
          {
            t: "polygon",
            points: [
              [-4, 0],
              [4, 0],
              [0, 6],
            ],
            step: 1,
          },
          {
            t: "ticks",
            on: [
              [0, 6],
              [-4, 0],
            ],
            count: 1,
            step: 1,
          },
          {
            t: "ticks",
            on: [
              [0, 6],
              [4, 0],
            ],
            count: 1,
            step: 1,
          },
          {
            t: "angle",
            at: [-4, 0],
            from: [0, 6],
            to: [4, 0],
            radius: 1.0,
            label: "θ",
            step: 2,
          },
          {
            t: "angle",
            at: [4, 0],
            from: [-4, 0],
            to: [0, 6],
            radius: 1.0,
            label: "θ",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 6],
            from: [-4, 0],
            to: [4, 0],
            radius: 1.0,
            label: "φ",
            step: 3,
          },
          { t: "label", at: [0, -2], text: "θ + θ + φ = 180°", step: 3 },
        ],
        steps: [
          {
            title: "Equal sides",
            detail: "The tick marks show two equal sides.",
          },
          {
            title: "Equal base angles",
            detail: "The angles opposite the equal sides are equal — both θ.",
          },
          { title: "Find the vertex", detail: "If θ is known, φ = 180° − 2θ." },
        ],
        caption:
          "Isosceles: base angles equal, vertex angle $=180^\\circ-2\\theta$.",
      },
      beats: [
        {
          narration:
            "An isosceles triangle has two equal sides — the tick marks — and that forces the two base angles to be equal.",
          caption: "Equal sides ⇒ equal base angles.",
          diagramStep: 2,
        },
        {
          narration:
            "So if one base angle is theta, both are theta — and the vertex angle is one hundred and eighty minus two theta.",
          caption: "$\\phi=180^\\circ-2\\theta$.",
          diagramStep: 3,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — find a missing angle",
      problem:
        "In triangle $ABC$, angle $A = 52^\\circ$ and angle $B = 61^\\circ$. Angle $C$ is extended to form exterior angle $e$. Find angle $C$ and the exterior angle $e$.",
      steps: [
        {
          working: "C = 180^\\circ - 52^\\circ - 61^\\circ",
          reasoning:
            "The interior angles of a triangle sum to $180^\\circ$, so subtract the two known angles.",
        },
        {
          working: "C = 67^\\circ",
          reasoning: "Compute $180 - 52 - 61$.",
        },
        {
          working: "e = 52^\\circ + 61^\\circ = 113^\\circ",
          reasoning:
            "The exterior angle equals the sum of the two opposite interior angles — or simply $180^\\circ - 67^\\circ$. Both give $113^\\circ$ ✓",
        },
      ],
      finalAnswer: "$C=67^\\circ$, $e=113^\\circ$",
      commonErrors: [
        "Forgetting that the exterior angle uses the OPPOSITE interior angles, not the adjacent one.",
        "Adding angles instead of subtracting from $180^\\circ$.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-6, 6], y: [-3, 8] },
        elements: [
          {
            t: "polygon",
            points: [
              [-4, -1],
              [4, -1],
              [0, 4],
            ],
            step: 1,
          },
          { t: "ray", from: [0, 4], through: [-2, 6.5], dashed: true, step: 1 },
          { t: "point", at: [0, 4], step: 1 },
          {
            t: "angle",
            at: [-4, -1],
            from: [0, 4],
            to: [4, -1],
            radius: 1.0,
            label: "52°",
            step: 2,
          },
          {
            t: "angle",
            at: [4, -1],
            from: [-4, -1],
            to: [0, 4],
            radius: 1.0,
            label: "61°",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 4],
            from: [-4, -1],
            to: [4, -1],
            radius: 1.1,
            label: "C",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 4],
            from: [-2, 6.5],
            to: [4, -1],
            radius: 1.7,
            label: "e",
            step: 3,
          },
          {
            t: "label",
            at: [0, -2.4],
            text: "A = 52° · B = 61° — find C and e",
            step: 3,
          },
        ],
        steps: [
          {
            title: "The triangle",
            detail: "Triangle ABC with side BC extended beyond C.",
          },
          {
            title: "Known angles",
            detail: "A = 52° and B = 61° are given; C is unknown.",
          },
          {
            title: "What we need",
            detail: "Find interior angle C, then exterior angle e.",
          },
        ],
        caption:
          "$A=52^\\circ$, $B=61^\\circ$ — find $C$ and the exterior angle $e$.",
      },
      beats: [
        {
          narration:
            "Here is a worked example. In triangle A B C, angle A is fifty-two degrees and angle B is sixty-one. Angle C is extended to make an exterior angle e. Find both. Look at the diagram — side B C is extended beyond C.",
          caption: "$A=52^\\circ$, $B=61^\\circ$ — find $C$ and $e$.",
          diagramStep: 1,
        },
        {
          narration:
            "Step one: the interior angles sum to one hundred and eighty, so C is one eighty minus fifty-two minus sixty-one.",
          caption: "$C=180^\\circ-52^\\circ-61^\\circ$",
          diagramStep: 2,
          workingStep: 1,
        },
        {
          narration:
            "Step two: that gives sixty-seven degrees for the interior angle C.",
          caption: "$C=67^\\circ$",
          workingStep: 2,
        },
        {
          narration:
            "Step three: the exterior angle equals the two opposite interior angles — fifty-two plus sixty-one — which is one hundred and thirteen degrees. Check it the other way: one eighty minus sixty-seven is also one hundred and thirteen.",
          caption: "$e=52^\\circ+61^\\circ=113^\\circ$",
          diagramStep: 3,
          workingStep: 3,
        },
        {
          narration:
            "So C is sixty-seven degrees and the exterior angle is one hundred and thirteen — and both methods agree, which is exactly what you want to see.",
          caption: "$C=67^\\circ$ · $e=113^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Angles in a triangle sum to $180^\\circ$ — use it to find any missing angle.",
        "An exterior angle equals the sum of the two opposite interior angles.",
        "In an isosceles triangle the base angles are equal.",
      ],
      keyFormulas: [
        { name: "Triangle sum", statement: "$a+b+c=180^\\circ$" },
        { name: "Exterior angle", statement: "$e=a+b$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. Every triangle's interior angles add to one hundred and eighty degrees.",
          caption: "Triangle sum: $180^\\circ$.",
          items: 1,
        },
        {
          narration:
            "An exterior angle equals the sum of the two opposite interior angles — a shortcut that saves working.",
          caption: "Exterior angle $=a+b$.",
          items: 2,
        },
        {
          narration:
            "And in an isosceles triangle, equal sides mean equal base angles. Three rules, and you can crack almost any triangle angle question.",
          caption: "Isosceles base angles are equal.",
          items: 3,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Interior angle",
          definition: "An angle inside a shape, at a vertex.",
        },
        {
          term: "Exterior angle",
          definition:
            "The angle between an extended side and the adjacent side of a polygon.",
        },
        {
          term: "Isosceles triangle",
          definition:
            "A triangle with two equal sides and two equal base angles.",
        },
        {
          term: "Base angles",
          definition:
            "The two equal angles at the base of an isosceles triangle.",
        },
      ],
      beats: [
        {
          narration:
            "Vocabulary check: interior angles sit inside the triangle; an exterior angle forms when you extend a side; isosceles means two equal sides, and its base angles are the equal pair.",
          caption: "Interior · exterior · isosceles · base angles",
          items: 4,
        },
      ],
    },
  ],
};

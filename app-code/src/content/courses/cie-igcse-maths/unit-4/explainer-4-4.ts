import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-4
 * "Angles in Quadrilaterals". Spec v2: narrated beats drive reveals.
 */
export const lesson44Explainer: ExplainerSpecInput = {
  sourceHash: "d005b731",
  title: "Angles in Quadrilaterals — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Angles in Quadrilaterals",
      subtitle:
        "The $360^\\circ$ rule and the angle properties of special quadrilaterals.",
      badges: ["0580", "4.4", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on angles in quadrilaterals. Every quadrilateral's angles add to three hundred and sixty — and special shapes like parallelograms, rectangles and trapeziums add their own shortcuts. Let's begin.",
          caption: "Every quadrilateral sums to $360^\\circ$.",
        },
      ],
    },
    {
      kind: "concept",
      title: "The quadrilateral angle sum",
      body: "Split any quadrilateral into two triangles — its interior angles sum to $2\\times180^\\circ=360^\\circ$. Given three angles, the fourth is $360^\\circ$ minus their sum.",
      keyFormulas: [
        { name: "Quadrilateral sum", statement: "$a+b+c+d=360^\\circ$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-3, 7] },
        elements: [
          {
            t: "polygon",
            points: [
              [-5, 0],
              [5, 0],
              [3, 5],
              [-3, 5],
            ],
            step: 1,
          },
          { t: "segment", from: [-5, 0], to: [3, 5], dashed: true, step: 2 },
          {
            t: "angle",
            at: [-5, 0],
            from: [-3, 5],
            to: [5, 0],
            radius: 0.9,
            label: "a",
            step: 3,
          },
          {
            t: "angle",
            at: [5, 0],
            from: [-5, 0],
            to: [3, 5],
            radius: 0.9,
            label: "b",
            step: 3,
          },
          {
            t: "angle",
            at: [3, 5],
            from: [5, 0],
            to: [-3, 5],
            radius: 0.9,
            label: "c",
            step: 3,
          },
          {
            t: "angle",
            at: [-3, 5],
            from: [-5, 0],
            to: [3, 5],
            radius: 0.9,
            label: "d",
            step: 3,
          },
          { t: "label", at: [0, -2.2], text: "a + b + c + d = 360°", step: 4 },
        ],
        steps: [
          {
            title: "The quadrilateral",
            detail: "Four sides, four interior angles.",
          },
          {
            title: "Split into triangles",
            detail: "A diagonal divides it into two triangles.",
          },
          { title: "Four angles", detail: "a + b + c + d around the shape." },
          { title: "The total", detail: "$2\\times180^\\circ=360^\\circ$." },
        ],
        caption: "Quadrilateral angles sum to $360^\\circ$.",
      },
      beats: [
        {
          narration:
            "Any quadrilateral — a random four-sided shape — has interior angles that add to three hundred and sixty degrees. Why? Draw one diagonal and it splits into two triangles, and each triangle sums to one hundred and eighty.",
          caption: "Two triangles ⇒ $360^\\circ$ total.",
          diagramStep: 2,
        },
        {
          narration:
            "So given three of the four angles, the fourth is simply three sixty minus the sum of the other three.",
          caption: "Fourth angle $=360^\\circ-(a+b+c)$.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "diagram",
      title: "Parallelograms: opposite equal, consecutive supplementary",
      body: "In a **parallelogram**, opposite angles are equal and consecutive angles add to $180^\\circ$ — they behave like angles in parallel lines.",
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-5, 5] },
        elements: [
          {
            t: "polygon",
            points: [
              [-4, -2.5],
              [4, -2.5],
              [5.5, 2.5],
              [-2.5, 2.5],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-3.5, -2.5],
              [3.5, -2.5],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-2, 2.5],
              [5, 2.5],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "angle",
            at: [-4, -2.5],
            from: [-2.5, 2.5],
            to: [4, -2.5],
            radius: 0.9,
            label: "A",
            step: 2,
          },
          {
            t: "angle",
            at: [4, -2.5],
            from: [-4, -2.5],
            to: [5.5, 2.5],
            radius: 0.9,
            label: "B",
            step: 2,
          },
          {
            t: "angle",
            at: [5.5, 2.5],
            from: [4, -2.5],
            to: [-2.5, 2.5],
            radius: 0.9,
            label: "A",
            step: 3,
          },
          {
            t: "angle",
            at: [-2.5, 2.5],
            from: [-4, -2.5],
            to: [5.5, 2.5],
            radius: 0.9,
            label: "B",
            step: 3,
          },
          {
            t: "label",
            at: [0.5, -4.2],
            text: "A = A (opposite)   ·   A + B = 180° (consecutive)",
            step: 4,
          },
        ],
        steps: [
          {
            title: "Two pairs of parallel sides",
            detail: "Arrow marks show both pairs.",
          },
          {
            title: "Label two adjacent angles",
            detail: "A and B share a side.",
          },
          {
            title: "Opposite angles match",
            detail:
              "The angles opposite each other are equal — both A, both B.",
          },
          {
            title: "Consecutive angles",
            detail: "Adjacent angles are supplementary.",
          },
        ],
        caption: "Opposite equal · consecutive supplementary.",
      },
      beats: [
        {
          narration:
            "Now the parallelogram — two pairs of parallel sides, marked with arrows. Its angles follow two rules: opposite angles are equal, and consecutive angles — ones sharing a side — are supplementary.",
          caption:
            "Parallelogram: opposite $=$ equal, consecutive sum to $180^\\circ$.",
          diagramStep: 2,
        },
        {
          narration:
            "See the pair marked A at opposite corners — they are equal. Same for the two B angles. This is just the corresponding-angles rule from parallel lines applied twice.",
          caption: "Opposite angles are equal.",
          diagramStep: 3,
        },
        {
          narration:
            "And any two angles that share a side — like A and B — sit on a straight line formed by a side of the parallelogram, so they add to one hundred and eighty.",
          caption: "Consecutive: $A+B=180^\\circ$.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "diagram",
      title: "Rectangles, rhombuses, kites and trapeziums",
      body: "Special quadrilaterals inherit and add rules:\n\n- **Rectangle**: all four angles are $90^\\circ$.\n- **Rhombus**: opposite angles equal (parallelogram rule).\n- **Kite**: one pair of opposite angles equal; the angles between the unequal sides are equal.\n- **Trapezium**: one pair of parallel sides; angles on the same leg are supplementary.",
      diagram: {
        kind: "geometry",
        view: { x: [-9, 9], y: [-5.5, 5] },
        elements: [
          // Rectangle
          {
            t: "polygon",
            points: [
              [-8, -4],
              [-4, -4],
              [-4, 0],
              [-8, 0],
            ],
            step: 1,
          },
          {
            t: "rightAngle",
            at: [-4, 0],
            from: [-8, 0],
            to: [-4, -4],
            size: 0.5,
            step: 1,
          },
          { t: "label", at: [-6, -4.9], text: "rectangle", step: 1 },
          // Rhombus (tilted square, all sides equal)
          {
            t: "polygon",
            points: [
              [-3, -4],
              [-1, -2],
              [-3, 0],
              [-5, -2],
            ],
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-3, -4],
              [-1, -2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-1, -2],
              [-3, 0],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-3, 0],
              [-5, -2],
            ],
            count: 1,
            step: 2,
          },
          {
            t: "ticks",
            on: [
              [-5, -2],
              [-3, -4],
            ],
            count: 1,
            step: 2,
          },
          { t: "label", at: [-3, -4.9], text: "rhombus", step: 2 },
          // Kite (two pairs of adjacent equal sides)
          {
            t: "polygon",
            points: [
              [2, -4],
              [4, -2],
              [1, 0],
              [-0.5, -2],
            ],
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [2, -4],
              [4, -2],
            ],
            count: 1,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [-0.5, -2],
              [2, -4],
            ],
            count: 1,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [4, -2],
              [1, 0],
            ],
            count: 2,
            step: 3,
          },
          {
            t: "ticks",
            on: [
              [1, 0],
              [-0.5, -2],
            ],
            count: 2,
            step: 3,
          },
          { t: "label", at: [1.5, -4.9], text: "kite", step: 3 },
          // Trapezium (one pair of parallel sides)
          {
            t: "polygon",
            points: [
              [5, -4],
              [8, -4],
              [7, -1],
              [6, -1],
            ],
            step: 4,
          },
          {
            t: "parallels",
            on: [
              [5, -4],
              [8, -4],
            ],
            arrows: 1,
            step: 4,
          },
          {
            t: "parallels",
            on: [
              [6, -1],
              [7, -1],
            ],
            arrows: 1,
            step: 4,
          },
          { t: "label", at: [6.5, -4.9], text: "trapezium", step: 4 },
        ],
        steps: [
          {
            title: "Rectangle",
            detail: "A parallelogram with all angles $90^\\circ$.",
          },
          {
            title: "Rhombus",
            detail:
              "A parallelogram with all four sides equal — opposite angles still equal.",
          },
          {
            title: "Kite",
            detail:
              "Two pairs of adjacent equal sides; one pair of opposite angles is equal.",
          },
          {
            title: "Trapezium",
            detail:
              "Exactly one pair of parallel sides; same-leg angles are supplementary.",
          },
        ],
        caption: "Each special quadrilateral carries its own angle rules.",
      },
      beats: [
        {
          narration:
            "The other special quadrilaterals each bring their own rules. First the rectangle — a parallelogram where every angle is a right angle.",
          caption: "Rectangle: all angles $90^\\circ$.",
          diagramStep: 1,
        },
        {
          narration:
            "Next the rhombus — look at the tick marks: all four sides are equal. It keeps the parallelogram angle rules, so opposite angles are equal and consecutive angles are supplementary, even though its sides are tilted.",
          caption: "Rhombus: all sides equal, opposite angles equal.",
          diagramStep: 2,
        },
        {
          narration:
            "The kite has two pairs of adjacent equal sides — single ticks on one pair, double on the other — and one pair of opposite angles is equal.",
          caption: "Kite: adjacent equal sides, one equal opposite pair.",
          diagramStep: 3,
        },
        {
          narration:
            "Finally the trapezium: exactly one pair of parallel sides, marked with arrows. The angles on the same leg are co-interior, so they add to one hundred and eighty — the same rule as parallel lines.",
          caption: "Trapezium: same-leg angles sum to $180^\\circ$.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — parallelogram angles",
      problem:
        "In parallelogram $ABCD$, angle $A$ is $72^\\circ$. Find the size of angle $B$.",
      steps: [
        {
          working: "\\angle A + \\angle B = 180^\\circ",
          reasoning:
            "First identify the pair: $A$ and $B$ share side $AB$, so they are consecutive angles of the parallelogram — supplementary.",
        },
        {
          working: "72^\\circ + \\angle B = 180^\\circ",
          reasoning: "Substitute the known angle.",
        },
        {
          working: "\\angle B = 180^\\circ - 72^\\circ = 108^\\circ",
          reasoning: "Subtract from $180^\\circ$.",
        },
      ],
      finalAnswer: "$\\angle B = 108^\\circ$",
      commonErrors: [
        "Answering $72^\\circ$ — that is angle $D$, the opposite angle. Check whether the pair is opposite or consecutive.",
        "Using the $360^\\circ$ quadrilateral sum when the parallelogram rule is quicker.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7, 8], y: [-5, 5] },
        elements: [
          {
            t: "polygon",
            points: [
              [-4, -2.5],
              [3, -2.5],
              [5, 2.5],
              [-2, 2.5],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-3.5, -2.5],
              [2.5, -2.5],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-1.5, 2.5],
              [4.5, 2.5],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "point",
            at: [-4, -2.5],
            label: "A",
            labelOffset: [-0.5, -0.7],
            step: 1,
          },
          {
            t: "point",
            at: [3, -2.5],
            label: "B",
            labelOffset: [0.5, -0.7],
            step: 1,
          },
          {
            t: "point",
            at: [5, 2.5],
            label: "C",
            labelOffset: [0.6, 0.2],
            step: 1,
          },
          {
            t: "point",
            at: [-2, 2.5],
            label: "D",
            labelOffset: [-0.6, 0.2],
            step: 1,
          },
          {
            t: "angle",
            at: [-4, -2.5],
            from: [-2, 2.5],
            to: [3, -2.5],
            radius: 1.1,
            label: "72°",
            step: 2,
          },
          {
            t: "angle",
            at: [3, -2.5],
            from: [-4, -2.5],
            to: [5, 2.5],
            radius: 1.1,
            label: "?",
            step: 2,
          },
          {
            t: "label",
            at: [0.5, -4.3],
            text: "A and B are consecutive — supplementary",
            step: 3,
          },
        ],
        steps: [
          {
            title: "The parallelogram",
            detail: "ABCD with both pairs of sides parallel.",
          },
          { title: "The pair", detail: "A = 72°; B shares side AB with A." },
          {
            title: "The rule",
            detail: "Consecutive angles sum to $180^\\circ$.",
          },
        ],
        caption: "$\\angle A=72^\\circ$ — find $\\angle B$.",
      },
      beats: [
        {
          narration:
            "Here is the worked example. In parallelogram A B C D, angle A is seventy-two degrees. Find angle B. Look at the diagram — A and B share the side A B.",
          caption: "$\\angle A=72^\\circ$ — find $\\angle B$.",
          diagramStep: 1,
        },
        {
          narration:
            "Step one: A and B share a side, so they are consecutive angles — supplementary. Write A plus B equals one eighty.",
          caption: "Consecutive angles: $A+B=180^\\circ$.",
          diagramStep: 2,
          workingStep: 1,
        },
        {
          narration:
            "Step two: substitute — seventy-two plus B equals one eighty.",
          caption: "$72^\\circ+\\angle B=180^\\circ$",
          diagramStep: 3,
          workingStep: 2,
        },
        {
          narration:
            "Step three: B is one eighty minus seventy-two — one hundred and eight degrees.",
          caption: "$\\angle B=108^\\circ$",
          workingStep: 3,
        },
        {
          narration:
            "Angle B is one hundred and eight degrees. The trap would be answering seventy-two — that's the opposite angle D. Always check: opposite or consecutive?",
          caption: "$\\angle B=108^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Any quadrilateral's angles sum to $360^\\circ$.",
        "Parallelogram: opposite angles equal, consecutive angles supplementary.",
        "Rectangle: all $90^\\circ$; rhombus: opposite equal; kite: one equal opposite pair; trapezium: same-leg angles supplementary.",
        "Identify the quadrilateral type before choosing a rule.",
      ],
      keyFormulas: [
        { name: "Quad sum", statement: "$360^\\circ$" },
        { name: "Consecutive", statement: "$=180^\\circ$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. Every quadrilateral's angles add to three hundred and sixty degrees.",
          caption: "Quadrilateral sum: $360^\\circ$.",
          items: 1,
        },
        {
          narration:
            "In a parallelogram, opposite angles are equal and consecutive angles are supplementary — the workhorse rules.",
          caption: "Parallelogram: opposite equal, consecutive supplementary.",
          items: 2,
        },
        {
          narration:
            "Rectangles have all right angles; rhombuses keep opposite angles equal; kites have one equal opposite pair; and trapezium leg angles sum to one eighty.",
          caption: "Each special quadrilateral has its own rules.",
          items: 3,
        },
        {
          narration:
            "The golden rule: identify the shape first — opposite versus consecutive decides everything.",
          caption: "Name the shape, then pick the rule.",
          items: 4,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Quadrilateral",
          definition:
            "A four-sided polygon; interior angles sum to $360^\\circ$.",
        },
        {
          term: "Parallelogram",
          definition: "A quadrilateral with two pairs of parallel sides.",
        },
        {
          term: "Consecutive angles",
          definition: "Angles that share a side in a polygon.",
        },
        {
          term: "Trapezium",
          definition: "A quadrilateral with one pair of parallel sides.",
        },
      ],
      beats: [
        {
          narration:
            "Vocabulary: a quadrilateral has four sides and angles summing to three sixty; a parallelogram has two pairs of parallel sides; consecutive angles share a side; and a trapezium has just one pair of parallels.",
          caption: "Quadrilateral · parallelogram · consecutive · trapezium",
          items: 4,
        },
      ],
    },
  ],
};

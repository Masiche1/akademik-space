import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-5
 * "Interior and Exterior Angles of Polygons". Spec v2.
 */
export const lesson45Explainer: ExplainerSpecInput = {
  sourceHash: "8e8efa2f",
  title: "Interior and Exterior Angles of Polygons — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Interior and Exterior Angles of Polygons",
      subtitle:
        "The $(n-2)\\times180^\\circ$ interior sum and the $360^\\circ$ exterior sum.",
      badges: ["0580", "4.5", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on polygon angles. Two formulas do the work: the interior angles sum to n minus two times one hundred and eighty, and the exterior angles always sum to three hundred and sixty. Let's begin.",
          caption:
            "Interior: $(n-2)\\times180^\\circ$ · Exterior: $360^\\circ$.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Interior angles of polygons",
      body: "A polygon with $n$ sides splits into $n-2$ triangles, so the interior angle sum is $(n-2)\\times180^\\circ$. For a **regular** polygon each interior angle is $\\frac{(n-2)\\times180^\\circ}{n}$.",
      keyFormulas: [
        { name: "Interior sum", statement: "$(n-2)\\times180^\\circ$" },
        {
          name: "Regular interior",
          statement: "$\\frac{(n-2)\\times180^\\circ}{n}$",
        },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7.5, 7.5], y: [-6, 8] },
        elements: [
          {
            t: "polygon",
            points: [
              [0, 6],
              [-5.3, 1.2],
              [-3.3, -4.2],
              [3.3, -4.2],
              [5.3, 1.2],
            ],
            step: 1,
          },
          {
            t: "segment",
            from: [0, 6],
            to: [-3.3, -4.2],
            dashed: true,
            step: 2,
          },
          {
            t: "segment",
            from: [0, 6],
            to: [3.3, -4.2],
            dashed: true,
            step: 2,
          },
          { t: "label", at: [0, -0.8], text: "3 triangles", step: 2 },
          {
            t: "angle",
            at: [0, 6],
            from: [-5.3, 1.2],
            to: [5.3, 1.2],
            radius: 0.9,
            label: "a",
            step: 3,
          },
          {
            t: "angle",
            at: [-3.3, -4.2],
            from: [-5.3, 1.2],
            to: [3.3, -4.2],
            radius: 0.9,
            label: "b",
            step: 3,
          },
          {
            t: "angle",
            at: [5.3, 1.2],
            from: [3.3, -4.2],
            to: [0, 6],
            radius: 0.9,
            label: "c",
            step: 3,
          },
          { t: "label", at: [0, -5.6], text: "(n − 2) × 180°", step: 4 },
        ],
        steps: [
          {
            title: "n sides",
            detail: "A pentagon here — $n=5$ sides and 5 interior angles.",
          },
          {
            title: "Split into triangles",
            detail: "Diagonals from one vertex make $n-2=3$ triangles.",
          },
          {
            title: "The angles",
            detail: "Each triangle contributes $180^\\circ$ to the total.",
          },
          {
            title: "The formula",
            detail:
              "Interior sum $=(n-2)\\times180^\\circ$ — here $3\\times180^\\circ=540^\\circ$.",
          },
        ],
        caption: "Interior angle sum $=(n-2)\\times180^\\circ$.",
      },
      beats: [
        {
          narration:
            "For interior angles, count the sides first — call it n. The trick: draw diagonals from one vertex and the polygon splits into n minus two triangles.",
          caption: "n sides → $n-2$ triangles.",
          diagramStep: 2,
        },
        {
          narration:
            "Each triangle contributes one hundred and eighty degrees, so the interior sum is n minus two, times one hundred and eighty.",
          caption: "Interior sum $=(n-2)\\times180^\\circ$.",
          diagramStep: 4,
        },
        {
          narration:
            "For a regular polygon every angle is equal, so divide the sum by n. Given an angle sum, solve for n — but remember the answer is n, not n minus two.",
          caption:
            "Regular interior angle $=\\frac{(n-2)\\times180^\\circ}{n}$.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Exterior angles of polygons",
      body: "Each exterior angle is $180^\\circ-$ the interior angle at that vertex, and the exterior angles of **any** polygon sum to $360^\\circ$. For a regular polygon: exterior angle $=\\frac{360^\\circ}{n}$.",
      keyFormulas: [
        { name: "Exterior sum", statement: "$360^\\circ$" },
        { name: "Regular exterior", statement: "$\\frac{360^\\circ}{n}$" },
        { name: "Interior + exterior", statement: "$=180^\\circ$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-8, 8], y: [-7.5, 8.5] },
        elements: [
          {
            t: "polygon",
            points: [
              [0, 6],
              [-5.3, 1.2],
              [-3.3, -4.2],
              [3.3, -4.2],
              [5.3, 1.2],
            ],
            step: 1,
          },
          // Extend side V4V0 beyond V0 — the ray continues the side's direction
          {
            t: "ray",
            from: [0, 6],
            through: [-1.9, 7.7],
            dashed: true,
            step: 2,
          },
          // Extend side V1V2 beyond V2
          {
            t: "ray",
            from: [-3.3, -4.2],
            through: [-2.7, -5.8],
            dashed: true,
            step: 2,
          },
          {
            t: "angle",
            at: [0, 6],
            from: [-1.9, 7.7],
            to: [-5.3, 1.2],
            radius: 1.1,
            label: "e",
            step: 3,
          },
          {
            t: "angle",
            at: [-3.3, -4.2],
            from: [-2.7, -5.8],
            to: [3.3, -4.2],
            radius: 0.9,
            label: "e",
            step: 4,
          },
          {
            t: "label",
            at: [0, -5.7],
            text: "interior + exterior = 180° at each vertex",
            step: 5,
          },
          {
            t: "label",
            at: [0, -6.9],
            text: "sum of all exterior angles = 360°",
            step: 6,
          },
        ],
        steps: [
          {
            title: "The polygon",
            detail: "Sides are extended beyond the vertices (dashed).",
          },
          {
            title: "Exterior angles",
            detail:
              "One exterior angle e at each vertex — here at the top and bottom-left vertices.",
          },
          {
            title: "At one vertex",
            detail: "Interior + exterior $=180^\\circ$.",
          },
          {
            title: "More exterior angles",
            detail: "Each vertex contributes one exterior angle.",
          },
          {
            title: "Interior + exterior",
            detail: "At every vertex they sum to $180^\\circ$.",
          },
          {
            title: "Around the polygon",
            detail: "All exterior angles sum to $360^\\circ$.",
          },
        ],
        caption: "Exterior angles sum to $360^\\circ$.",
      },
      beats: [
        {
          narration:
            "Exterior angles are easier. Extend each side and the exterior angles — one per vertex — always sum to three hundred and sixty degrees, for any polygon.",
          caption: "Exterior angles always sum to $360^\\circ$.",
          diagramStep: 2,
        },
        {
          narration:
            "At each vertex, the interior and exterior angles sit on a straight line, so they add to one hundred and eighty. That is your conversion tool.",
          caption: "Interior + exterior $=180^\\circ$ at each vertex.",
          diagramStep: 5,
        },
        {
          narration:
            "For a regular polygon, each exterior angle is three sixty divided by n — which makes finding the number of sides a one-step division.",
          caption: "Regular exterior angle $=\\frac{360^\\circ}{n}$.",
          diagramStep: 6,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — regular pentagon",
      problem: "Find the interior angle of a regular pentagon.",
      steps: [
        {
          working: "\\text{Interior sum} = (5-2)\\times180^\\circ = 540^\\circ",
          reasoning:
            "A pentagon has $n=5$ sides, so use $(n-2)\\times180^\\circ$ for the total.",
        },
        {
          working: "\\text{Each angle} = \\frac{540^\\circ}{5}",
          reasoning:
            "A regular polygon has equal angles — divide the sum by $n$.",
        },
        {
          working: "=108^\\circ",
          reasoning:
            "Check via exterior: $\\frac{360^\\circ}{5}=72^\\circ$, and $180^\\circ-72^\\circ=108^\\circ$ ✓",
        },
      ],
      finalAnswer: "$108^\\circ$",
      commonErrors: [
        "Giving the interior sum $540^\\circ$ instead of each angle — divide by $n$ for a regular polygon.",
        "Using $n\\times180^\\circ$ instead of $(n-2)\\times180^\\circ$.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-7.5, 7.5], y: [-6, 8] },
        elements: [
          {
            t: "polygon",
            points: [
              [0, 6],
              [-5.3, 1.2],
              [-3.3, -4.2],
              [3.3, -4.2],
              [5.3, 1.2],
            ],
            step: 1,
          },
          {
            t: "angle",
            at: [0, 6],
            from: [-5.3, 1.2],
            to: [5.3, 1.2],
            radius: 1.0,
            label: "x",
            step: 2,
          },
          {
            t: "angle",
            at: [-3.3, -4.2],
            from: [-5.3, 1.2],
            to: [3.3, -4.2],
            radius: 0.9,
            label: "x",
            step: 2,
          },
          {
            t: "angle",
            at: [5.3, 1.2],
            from: [3.3, -4.2],
            to: [0, 6],
            radius: 0.9,
            label: "x",
            step: 2,
          },
          {
            t: "label",
            at: [0, -5.6],
            text: "regular pentagon — all 5 angles equal",
            step: 3,
          },
        ],
        steps: [
          {
            title: "Regular pentagon",
            detail: "Five equal sides, five equal angles — find one.",
          },
          {
            title: "Equal angles",
            detail: "Every interior angle is the same.",
          },
          {
            title: "The target",
            detail: "Find the size of each interior angle.",
          },
        ],
        caption: "Regular pentagon — find each interior angle.",
      },
      beats: [
        {
          narration:
            "Here is the worked example: find each interior angle of a regular pentagon. Look at the diagram — all five angles are equal, marked with the same arc.",
          caption: "Regular pentagon — find each interior angle.",
          diagramStep: 1,
        },
        {
          narration:
            "Step one: the interior sum is n minus two times one eighty — five minus two is three, times one eighty gives five forty.",
          caption: "Interior sum $=(5-2)\\times180^\\circ=540^\\circ$.",
          diagramStep: 2,
          workingStep: 1,
        },
        {
          narration:
            "Step two: regular means equal angles, so divide by five — one hundred and eight degrees each.",
          caption: "Each angle $=\\frac{540^\\circ}{5}$.",
          diagramStep: 3,
          workingStep: 2,
        },
        {
          narration:
            "Step three: one hundred and eight degrees. Check it the exterior way: three sixty over five is seventy-two, and one eighty minus seventy-two is one hundred and eight — they agree.",
          caption: "$=108^\\circ$ — verified via exterior angle.",
          workingStep: 3,
        },
        {
          narration:
            "Each interior angle of a regular pentagon is one hundred and eight degrees — and the exterior-angle check confirms it.",
          caption: "Final answer: $108^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Interior angle sum $=(n-2)\\times180^\\circ$; regular interior angle $=\\frac{(n-2)\\times180^\\circ}{n}$.",
        "Exterior angles of any polygon sum to $360^\\circ$; regular exterior angle $=\\frac{360^\\circ}{n}$.",
        "Interior + exterior $=180^\\circ$ at each vertex — convert between them freely.",
        "For 'find n' questions, the exterior angle route is fastest: $n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
      ],
      keyFormulas: [
        { name: "Interior sum", statement: "$(n-2)\\times180^\\circ$" },
        { name: "Exterior sum", statement: "$360^\\circ$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. Interior angles sum to n minus two times one eighty; each regular interior angle divides that by n.",
          caption: "Interior: $(n-2)\\times180^\\circ$.",
          items: 1,
        },
        {
          narration:
            "Exterior angles always sum to three sixty — and for a regular polygon each is three sixty over n.",
          caption: "Exterior: $360^\\circ$ total.",
          items: 2,
        },
        {
          narration:
            "Interior plus exterior is one eighty at every vertex, so you can convert between the two forms freely.",
          caption: "Interior + exterior $=180^\\circ$.",
          items: 3,
        },
        {
          narration:
            "And when a question asks for the number of sides, use the exterior angle — three sixty divided by it gives n directly.",
          caption: "$n=\\frac{360^\\circ}{\\text{exterior angle}}$.",
          items: 4,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Interior angle",
          definition: "The angle inside a polygon at one vertex.",
        },
        {
          term: "Exterior angle",
          definition:
            "The angle between one side and the extension of an adjacent side.",
        },
        {
          term: "Regular polygon",
          definition: "A polygon with all sides equal and all angles equal.",
        },
        {
          term: "Polygon",
          definition:
            "A closed shape with straight sides; an n-sided polygon has n vertices.",
        },
      ],
      beats: [
        {
          narration:
            "Vocabulary: interior angles sit inside at each vertex; exterior angles form between a side and its extension; a regular polygon has all equal sides and angles; and n sides means n vertices.",
          caption: "Interior · exterior · regular · n-sided",
          items: 4,
        },
      ],
    },
  ],
};

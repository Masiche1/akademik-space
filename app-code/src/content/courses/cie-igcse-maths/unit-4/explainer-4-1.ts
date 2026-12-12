import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-1
 * "Angles on a Straight Line and at a Point". Spec v2: narrated beats drive
 * progressive reveals in sync with speech.
 */
export const lesson41Explainer: ExplainerSpecInput = {
  sourceHash: "ec04b472",
  title: "Angles on a Straight Line and at a Point — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Angles on a Straight Line and at a Point",
      subtitle:
        "The $180^\\circ$ and $360^\\circ$ rules, vertically opposite angles and supplementary pairs.",
      badges: ["0580", "4.1", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on angles at a point and on a straight line. Two simple totals — one hundred and eighty, and three hundred and sixty — solve most angle questions you will meet. Let's begin.",
          caption:
            "Two rules do most of the work: $180^\\circ$ on a line, $360^\\circ$ at a point.",
        },
      ],
    },
    {
      kind: "concept",
      title: "Angles on a straight line",
      body: "Angles on a straight line sum to $180^\\circ$. Adjacent angles sharing a vertex on the line are **supplementary** — they add to $180^\\circ$.",
      keyFormulas: [
        { name: "Angles on a line", statement: "$a+b=180^\\circ$" },
        { name: "Supplementary", statement: "$a+b=180^\\circ$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-6, 6], y: [-3, 3] },
        elements: [
          {
            t: "line",
            through: [
              [-6, 0],
              [6, 0],
            ],
            step: 1,
          },
          { t: "point", at: [0, 0], label: "O", step: 1 },
          { t: "ray", from: [0, 0], through: [2.4, 2.6], step: 2 },
          {
            t: "angle",
            at: [0, 0],
            from: [-4, 0],
            to: [2.4, 2.6],
            radius: 1.0,
            label: "x",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [2.4, 2.6],
            to: [4, 0],
            radius: 1.3,
            label: "y",
            step: 3,
          },
          { t: "label", at: [0, -1.6], text: "x + y = 180°", step: 3 },
        ],
        steps: [
          {
            title: "The straight line",
            detail: "A straight line is a $180^\\circ$ angle.",
          },
          {
            title: "Split by a ray",
            detail: "The ray at O divides the line into two adjacent angles.",
          },
          {
            title: "Supplementary pair",
            detail: "x and y add to $180^\\circ$.",
          },
        ],
        caption: "Angles on a straight line sum to $180^\\circ$.",
      },
      beats: [
        {
          narration:
            "First, angles on a straight line. A straight line is itself a straight angle of one hundred and eighty degrees — so any angles that sit on it must add to one hundred and eighty.",
          caption: "Angles on a straight line sum to $180^\\circ$.",
          diagramStep: 1,
        },
        {
          narration:
            "Here a ray leaves point O and splits the line into two angles, x and y. Because they share the straight line, x plus y equals one hundred and eighty degrees — they are supplementary.",
          caption: "Adjacent angles on a line: $x+y=180^\\circ$.",
          diagramStep: 2,
        },
        {
          narration:
            "So if a question gives you one of the pair, subtract it from one hundred and eighty to get the other. That is the whole trick for this rule.",
          caption: "Given one angle: $y=180^\\circ-x$.",
          diagramStep: 3,
        },
      ],
    },
    {
      kind: "concept",
      title: "Angles around a point",
      body: "Angles around a point sum to $360^\\circ$ — they make one full turn.",
      keyFormulas: [
        { name: "Angles at a point", statement: "$a+b+c+\\dots=360^\\circ$" },
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-6, 6], y: [-5, 5] },
        elements: [
          { t: "point", at: [0, 0], label: "O", step: 1 },
          { t: "ray", from: [0, 0], through: [4, 0], step: 1 },
          { t: "ray", from: [0, 0], through: [-1.5, 3.5], step: 2 },
          { t: "ray", from: [0, 0], through: [-3, -2.5], step: 3 },
          {
            t: "angle",
            at: [0, 0],
            from: [4, 0],
            to: [-1.5, 3.5],
            radius: 1.2,
            label: "a",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [-1.5, 3.5],
            to: [-3, -2.5],
            radius: 1.4,
            label: "b",
            step: 3,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [-3, -2.5],
            to: [4, 0],
            radius: 1.6,
            label: "c",
            step: 4,
          },
          { t: "label", at: [0, 4.3], text: "a + b + c = 360°", step: 4 },
        ],
        steps: [
          {
            title: "The point",
            detail: "Point O is the centre of a full turn.",
          },
          {
            title: "First two angles",
            detail: "Rays divide the turn into sectors.",
          },
          {
            title: "Three sectors",
            detail: "Angles a, b and c fill the whole turn.",
          },
          { title: "The total", detail: "a + b + c = $360^\\circ$." },
        ],
        caption: "Angles around a point sum to $360^\\circ$.",
      },
      beats: [
        {
          narration:
            "Now angles around a point. A point with rays drawn from it makes one complete turn — and a complete turn is three hundred and sixty degrees.",
          caption: "Angles around a point sum to $360^\\circ$.",
          diagramStep: 1,
        },
        {
          narration:
            "Watch the sectors appear: each ray adds another angle — a, then b, then c — until they fill the whole turn.",
          caption: "Every sector around O is an angle.",
          diagramStep: 3,
        },
        {
          narration:
            "Whatever the number of angles around the point, they always add to three hundred and sixty degrees. Count them carefully — this is the most common place to lose a mark.",
          caption: "$a+b+c+\\dots=360^\\circ$.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "diagram",
      title: "Vertically opposite angles",
      body: "When two straight lines cross, the angles opposite each other at the intersection — the **vertically opposite** pair — are equal.",
      diagram: {
        kind: "geometry",
        view: { x: [-7, 7], y: [-5, 5] },
        elements: [
          {
            t: "line",
            through: [
              [-6, 0],
              [6, 0],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-5, -5],
              [5, 5],
            ],
            step: 1,
          },
          { t: "point", at: [0, 0], label: "O", step: 1 },
          {
            t: "angle",
            at: [0, 0],
            from: [3, 0],
            to: [2, 2],
            radius: 0.9,
            label: "x",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [-3, 0],
            to: [-2, -2],
            radius: 0.9,
            label: "x",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [3, 0],
            to: [-2, -2],
            radius: 1.2,
            label: "y",
            step: 3,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [-3, 0],
            to: [2, 2],
            radius: 1.2,
            label: "y",
            step: 3,
          },
          {
            t: "label",
            at: [0, -4.2],
            text: "x = x (opposite)   ·   x + y = 180° (adjacent)",
            step: 3,
          },
        ],
        steps: [
          {
            title: "Two intersecting lines",
            detail: "They make four angles at O.",
          },
          {
            title: "Vertically opposite",
            detail: "The two angles marked x are equal.",
          },
          {
            title: "Adjacent pairs",
            detail:
              "x and y sit on the same straight line, so they are supplementary.",
          },
        ],
        caption:
          "Vertically opposite angles are equal; adjacent angles sum to $180^\\circ$.",
      },
      beats: [
        {
          narration:
            "When two straight lines cross, four angles appear at the intersection. Look at the pair marked x — they sit directly opposite each other.",
          caption: "Vertically opposite angles are equal.",
          diagramStep: 2,
        },
        {
          narration:
            "Those opposite angles are always equal — whatever size one is, the one across the intersection matches it exactly.",
          caption: "x = x.",
        },
        {
          narration:
            "Now the pair marked y. These are adjacent — they share an arm and lie on the same straight line — so together they must make a straight angle of one hundred and eighty degrees.",
          caption: "Adjacent angles are supplementary: $x+y=180^\\circ$.",
          diagramStep: 3,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — intersecting lines",
      problem:
        "Two lines intersect. One angle is $4x$ and the adjacent angle on the same line is $(2x+30)^\\circ$. Find $x$ and the size of the vertically opposite angle to the $4x$ angle.",
      steps: [
        {
          working: "4x+(2x+30)=180^\\circ",
          reasoning:
            "The two adjacent angles sit on a straight line, so they are supplementary — they sum to $180^\\circ$.",
        },
        {
          working: "6x+30=180^\\circ",
          reasoning: "Collect the $x$ terms on the left.",
        },
        {
          working: "6x=150^\\circ \\Rightarrow x=25",
          reasoning: "Subtract $30$, then divide by $6$.",
        },
        {
          working: "4x=4\\times25=100^\\circ",
          reasoning:
            "Vertically opposite angles are equal, so the angle opposite $4x$ is also $100^\\circ$.",
        },
      ],
      finalAnswer: "$x=25$, vertically opposite angle $=100^\\circ$",
      commonErrors: [
        "Using $360^\\circ$ instead of $180^\\circ$ for the adjacent pair.",
        "Stopping at $x=25$ without finding the angle actually asked for.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-6, 6], y: [-4, 6] },
        elements: [
          {
            t: "line",
            through: [
              [-5, 0],
              [5, 0],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-4, -4],
              [4, 4],
            ],
            step: 1,
          },
          { t: "point", at: [0, 0], step: 1 },
          {
            t: "angle",
            at: [0, 0],
            from: [4, 0],
            to: [2.8, 2.8],
            radius: 1.0,
            label: "4x",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [2.8, 2.8],
            to: [-4, 0],
            radius: 1.2,
            label: "(2x+30)°",
            step: 2,
          },
          {
            t: "angle",
            at: [0, 0],
            from: [-4, 0],
            to: [-2.8, -2.8],
            radius: 1.4,
            label: "4x",
            step: 3,
          },
          {
            t: "label",
            at: [0, -3.4],
            text: "vertically opposite angles are equal",
            step: 3,
          },
        ],
        steps: [
          { title: "Intersecting lines", detail: "Two lines cross at O." },
          {
            title: "Adjacent pair",
            detail: "4x and (2x + 30)° sit on the same straight line.",
          },
          {
            title: "Vertically opposite",
            detail: "The angle opposite 4x is also 4x.",
          },
        ],
        caption:
          "Adjacent angles are supplementary; vertically opposite angles are equal.",
      },
      beats: [
        {
          narration:
            "Here is a worked example combining both rules. Look at the diagram: two lines intersect; one angle is four x, and the adjacent angle on the same line is two x plus thirty degrees.",
          caption: "One angle $=4x$, adjacent angle $=(2x+30)^\\circ$.",
          diagramStep: 1,
        },
        {
          narration:
            "Step one: the adjacent pair sits on a straight line, so they are supplementary — write four x plus two x plus thirty equals one eighty.",
          caption: "$4x+(2x+30)=180^\\circ$",
          diagramStep: 2,
          workingStep: 1,
        },
        {
          narration:
            "Step two: collect the x terms — six x plus thirty equals one eighty.",
          caption: "$6x+30=180^\\circ$",
          workingStep: 2,
        },
        {
          narration:
            "Step three: subtract thirty, divide by six — x is twenty five.",
          caption: "$x=25$",
          workingStep: 3,
        },
        {
          narration:
            "Step four: vertically opposite angles are equal, so the angle opposite four x is four times twenty five — one hundred degrees.",
          caption: "Vertically opposite $=4x=100^\\circ$",
          diagramStep: 3,
          workingStep: 4,
        },
        {
          narration:
            "So x is twenty five, and the vertically opposite angle is one hundred degrees. We used both rules in one question — supplementary on the line, equal opposite.",
          caption: "$x=25$ · vertically opposite angle $=100^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "Angles on a straight line sum to $180^\\circ$; angles around a point sum to $360^\\circ$.",
        "Adjacent angles on a line are supplementary; vertically opposite angles are equal.",
        "Name the angle pair before choosing a rule — on a line use $180^\\circ$, at a point use $360^\\circ$.",
      ],
      keyFormulas: [
        { name: "On a line", statement: "$180^\\circ$" },
        { name: "At a point", statement: "$360^\\circ$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. Angles on a straight line add to one hundred and eighty degrees; angles around a point add to three hundred and sixty.",
          caption: "$180^\\circ$ on a line · $360^\\circ$ at a point",
          items: 1,
        },
        {
          narration:
            "Adjacent angles on a line are supplementary, and vertically opposite angles at an intersection are equal.",
          caption: "Supplementary on a line · equal opposite",
          items: 2,
        },
        {
          narration:
            "The golden rule: name the pair first. On a line, use one eighty. At a point, use three sixty. You are ready for the practice questions.",
          caption: "Name the pair, then pick the rule.",
          items: 3,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Vertically opposite angles",
          definition:
            "The two equal angles formed when two straight lines intersect.",
        },
        {
          term: "Supplementary angles",
          definition: "Two angles that add to $180^\\circ$.",
        },
        {
          term: "Adjacent angles",
          definition: "Angles that share a common vertex and arm.",
        },
      ],
      beats: [
        {
          narration:
            "Finally, the vocabulary: vertically opposite angles are the equal pair at an intersection; supplementary angles add to one hundred and eighty; adjacent angles share a vertex and an arm.",
          caption: "Vertically opposite · supplementary · adjacent",
          items: 3,
        },
      ],
    },
  ],
};

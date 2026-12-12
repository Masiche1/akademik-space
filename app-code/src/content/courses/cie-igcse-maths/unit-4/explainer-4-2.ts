import type { ExplainerSpecInput } from "../../../../explainer/schema.ts";

/**
 * Guided explainer for CIE IGCSE Maths 0580 — Lesson 4-2
 * "Angles in Parallel Lines". Spec v2: narrated beats drive reveals.
 */
export const lesson42Explainer: ExplainerSpecInput = {
  sourceHash: "6f1c8e58",
  title: "Angles in Parallel Lines — visual explainer",
  scenes: [
    {
      kind: "intro",
      title: "Angles in Parallel Lines",
      subtitle:
        "Corresponding, alternate and co-interior angles formed by a transversal.",
      badges: ["0580", "4.2", "Geometry"],
      beats: [
        {
          narration:
            "Welcome to this visual explainer on angles in parallel lines. When a transversal crosses two parallel lines it creates eight angles — and three pairs of rules decide every one of them. Let's begin.",
          caption: "One transversal, eight angles, three rules.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "The setup: parallels and a transversal",
      body: "The arrow marks tell you the two lines are **parallel**. The slanted line crossing them is the **transversal**.",
      diagram: {
        kind: "geometry",
        view: { x: [-9, 9], y: [-6, 7] },
        elements: [
          {
            t: "line",
            through: [
              [-9, 3],
              [9, 3],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-9, -3],
              [9, -3],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-7, 3],
              [7, 3],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-7, -3],
              [7, -3],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "line",
            through: [
              [-2, -6],
              [2, 6],
            ],
            step: 2,
          },
          { t: "label", at: [0, 6.2], text: "transversal", step: 2 },
        ],
        steps: [
          {
            title: "Parallel lines",
            detail: "The arrow marks show the lines never meet.",
          },
          {
            title: "The transversal",
            detail: "One straight line cuts across both parallels.",
          },
        ],
        caption: "Parallel lines + transversal = eight angles.",
      },
      beats: [
        {
          narration:
            "Here are two parallel lines — the arrow marks are the giveaway — and a transversal slicing across both of them.",
          caption: "Parallel lines cut by a transversal.",
          diagramStep: 1,
        },
        {
          narration:
            "The crossing line is called a transversal. It meets each parallel at a different point, and at each crossing it makes four angles — eight in total.",
          caption: "A transversal creates eight angles.",
          diagramStep: 2,
        },
      ],
    },
    {
      kind: "diagram",
      title: "Corresponding and alternate angles are equal",
      body: "**Corresponding angles** sit in the same position at each crossing — the pair marked $a$. **Alternate angles** lie between the parallels on opposite sides of the transversal — the pair marked $b$. Both pairs are equal.",
      diagram: {
        kind: "geometry",
        view: { x: [-8, 8], y: [-6, 6] },
        elements: [
          {
            t: "line",
            through: [
              [-8, 2],
              [8, 2],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-8, -2],
              [8, -2],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-6, 2],
              [6, 2],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-6, -2],
              [6, -2],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "line",
            through: [
              [0, -5],
              [0, 5],
            ],
            step: 2,
          },
          {
            t: "angle",
            at: [0, 2],
            from: [3, 2],
            to: [0, 4],
            radius: 0.9,
            label: "a",
            step: 3,
          },
          {
            t: "angle",
            at: [0, -2],
            from: [3, -2],
            to: [0, 0],
            radius: 0.9,
            label: "a",
            step: 3,
          },
          {
            t: "angle",
            at: [0, 2],
            from: [3, 2],
            to: [0, 0],
            radius: 1.2,
            label: "b",
            step: 4,
          },
          {
            t: "angle",
            at: [0, -2],
            from: [-3, -2],
            to: [0, 0],
            radius: 1.2,
            label: "b",
            step: 4,
          },
          { t: "label", at: [4.6, 3.4], text: "corresponding", step: 3 },
          { t: "label", at: [-4.6, -0.6], text: "alternate", step: 4 },
        ],
        steps: [
          {
            title: "Parallel lines",
            detail: "Two horizontal parallels with arrow marks.",
          },
          { title: "Transversal", detail: "A vertical line crosses both." },
          {
            title: "Corresponding angles",
            detail:
              "The pair marked a occupy the same position at each crossing — they are equal.",
          },
          {
            title: "Alternate angles",
            detail:
              "The pair marked b sit between the parallels on opposite sides of the transversal — they are equal too.",
          },
        ],
        caption: "Corresponding and alternate angles are equal.",
      },
      beats: [
        {
          narration:
            "Now the first two rules. Corresponding angles sit in the same position at each crossing — like the pair marked a, one above each parallel on the same side of the transversal.",
          caption: "Corresponding angles: same position → equal.",
          diagramStep: 3,
        },
        {
          narration:
            "Slide one crossing onto the other and the corresponding angles land exactly on top of each other — that is why they are always equal.",
          caption: "Corresponding: $a=a$.",
        },
        {
          narration:
            "Alternate angles are different: they are trapped between the parallels but on opposite sides of the transversal — the Z pattern marked b.",
          caption: "Alternate angles: opposite sides → equal.",
          diagramStep: 4,
        },
        {
          narration:
            "Follow the Z shape — in at the top, across, out at the bottom — and you have the alternate pair. Equal again.",
          caption: "Alternate: $b=b$.",
        },
      ],
    },
    {
      kind: "diagram",
      title: "Co-interior angles are supplementary",
      body: "**Co-interior angles** lie between the parallels on the **same** side of the transversal — the pair marked $y$. They add to $180^\\circ$.",
      diagram: {
        kind: "geometry",
        view: { x: [-8, 8], y: [-6, 6] },
        elements: [
          {
            t: "line",
            through: [
              [-8, 2],
              [8, 2],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-8, -2],
              [8, -2],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-6, 2],
              [6, 2],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-6, -2],
              [6, -2],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "line",
            through: [
              [0, -5],
              [0, 5],
            ],
            step: 2,
          },
          {
            t: "angle",
            at: [0, 2],
            from: [3, 2],
            to: [0, 0],
            radius: 1.1,
            label: "y",
            step: 3,
          },
          {
            t: "angle",
            at: [0, -2],
            from: [3, -2],
            to: [0, 0],
            radius: 1.1,
            label: "y",
            step: 3,
          },
          { t: "label", at: [4.4, 0.9], text: "co-interior", step: 3 },
          { t: "label", at: [0, -3.4], text: "y + y = 180°", step: 4 },
        ],
        steps: [
          {
            title: "Parallel lines",
            detail: "Two horizontal parallels with arrow marks.",
          },
          { title: "Transversal", detail: "A vertical line crosses both." },
          {
            title: "Co-interior pair",
            detail:
              "The pair marked y sits between the parallels on the same side — supplementary.",
          },
          { title: "The total", detail: "$y_1+y_2=180^\\circ$." },
        ],
        caption: "Co-interior angles sum to $180^\\circ$.",
      },
      beats: [
        {
          narration:
            "The third pair is the trap. Co-interior angles are also between the parallels — but on the SAME side of the transversal, like the pair marked y on the right.",
          caption: "Co-interior: between the parallels, same side.",
          diagramStep: 3,
        },
        {
          narration:
            "These two are supplementary, not equal: together they make one hundred and eighty degrees. Compare them with the alternate pair — same region, opposite sides of the transversal.",
          caption: "Co-interior: $y_1+y_2=180^\\circ$.",
          diagramStep: 4,
        },
      ],
    },
    {
      kind: "steps",
      title: "Worked example — co-interior angles",
      problem:
        "A transversal cuts two parallel lines. One interior angle on a given side is $65^\\circ$. Find the co-interior angle on the same side.",
      steps: [
        {
          working: "\\text{co-interior angles are supplementary}",
          reasoning:
            "First name the pair. The two angles are between the parallel lines and on the same side of the transversal — that makes them co-interior, so they must add to $180^\\circ$.",
        },
        {
          working: "180^\\circ - 65^\\circ",
          reasoning:
            "Subtract the known angle from a straight-angle total of $180^\\circ$.",
        },
        {
          working: "= 115^\\circ",
          reasoning:
            "The co-interior angle is $115^\\circ$. Check: $65^\\circ + 115^\\circ = 180^\\circ$ ✓",
        },
      ],
      finalAnswer: "$115^\\circ$",
      commonErrors: [
        "Using the corresponding-angles rule and answering $65^\\circ$ — check which pair you actually have.",
        "Subtracting from $360^\\circ$ instead of $180^\\circ$.",
      ],
      diagram: {
        kind: "geometry",
        view: { x: [-5, 5], y: [-5, 5] },
        elements: [
          {
            t: "line",
            through: [
              [-5, 2],
              [5, 2],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [-5, -2],
              [5, -2],
            ],
            step: 1,
          },
          {
            t: "line",
            through: [
              [0, -5],
              [0, 5],
            ],
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-5, 2],
              [5, 2],
            ],
            arrows: 1,
            step: 1,
          },
          {
            t: "parallels",
            on: [
              [-5, -2],
              [5, -2],
            ],
            arrows: 1,
            step: 1,
          },
          { t: "point", at: [0, 0], step: 1 },
          {
            t: "angle",
            at: [0, 2],
            from: [3, 2],
            to: [0, 0],
            radius: 1.1,
            label: "65°",
            step: 2,
          },
          {
            t: "angle",
            at: [0, -2],
            from: [3, -2],
            to: [0, 0],
            radius: 1.1,
            label: "?",
            step: 2,
          },
          {
            t: "label",
            at: [2.4, -3.4],
            text: "co-interior: same side, between the parallels",
            step: 3,
          },
        ],
        steps: [
          {
            title: "The setup",
            detail: "A transversal crosses two parallel lines.",
          },
          {
            title: "The pair",
            detail: "65° and the unknown are co-interior angles.",
          },
          {
            title: "The rule",
            detail: "Co-interior angles are supplementary.",
          },
        ],
        caption: "Co-interior angles sum to $180^\\circ$.",
      },
      beats: [
        {
          narration:
            "Here is a typical exam question. A transversal cuts two parallel lines, and one interior angle on a given side is sixty-five degrees. Find the co-interior angle on the same side.",
          caption: "Interior angle $=65^\\circ$ — find the co-interior angle.",
          diagramStep: 1,
        },
        {
          narration:
            "Step one: name the pair. The angles are between the parallels on the same side of the transversal — co-interior — so they are supplementary.",
          caption: "Co-interior angles are supplementary.",
          diagramStep: 2,
          workingStep: 1,
        },
        {
          narration: "Step two: subtract from one hundred and eighty.",
          caption: "$180^\\circ-65^\\circ$",
          diagramStep: 3,
          workingStep: 2,
        },
        {
          narration:
            "Step three: the answer is one hundred and fifteen degrees. Always check that your two angles add to one hundred and eighty.",
          caption: "$=115^\\circ$ — and $65+115=180$ ✓",
          workingStep: 3,
        },
        {
          narration:
            "One hundred and fifteen degrees — and the check confirms it: sixty-five plus one hundred and fifteen is one hundred and eighty.",
          caption: "Final answer: $115^\\circ$",
          answer: true,
        },
      ],
    },
    {
      kind: "summary",
      title: "Summary",
      points: [
        "A transversal crossing parallel lines makes eight angles.",
        "Corresponding and alternate angles are **equal**.",
        "Co-interior angles on the same side are **supplementary** — they sum to $180^\\circ$.",
        "Always name the pair before choosing a rule.",
      ],
      keyFormulas: [
        { name: "Corresponding", statement: "$=$" },
        { name: "Alternate", statement: "$=$" },
        { name: "Co-interior", statement: "$=180^\\circ$" },
      ],
      beats: [
        {
          narration:
            "Let's recap. A transversal across parallel lines makes eight angles, governed by three rules.",
          caption: "Eight angles, three rules.",
          items: 1,
        },
        {
          narration:
            "Corresponding and alternate angles are equal — same position, or the Z pattern on opposite sides.",
          caption: "Corresponding and alternate: equal.",
          items: 3,
        },
        {
          narration:
            "Co-interior angles sit on the same side between the parallels, so they add to one hundred and eighty. Name the pair first — that decides everything.",
          caption: "Co-interior: supplementary.",
          items: 4,
        },
      ],
    },
    {
      kind: "vocab",
      title: "Key vocabulary",
      terms: [
        {
          term: "Transversal",
          definition: "A straight line that crosses two or more other lines.",
        },
        {
          term: "Corresponding angles",
          definition:
            "Angles in the same position at each intersection of a transversal with parallel lines; they are equal.",
        },
        {
          term: "Alternate angles",
          definition:
            "Angles between the parallel lines on opposite sides of the transversal; they are equal.",
        },
        {
          term: "Co-interior angles",
          definition:
            "Angles between the parallel lines on the same side of the transversal; they add to $180^\\circ$.",
        },
      ],
      beats: [
        {
          narration:
            "Lock in the vocabulary: a transversal crosses the parallels; corresponding and alternate angles are equal; co-interior angles are supplementary. Knowing the names is half the battle.",
          caption: "Transversal · corresponding · alternate · co-interior",
          items: 4,
        },
      ],
    },
  ],
};

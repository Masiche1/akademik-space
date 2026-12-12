import type { Lesson } from "../../../types.ts";
import { lesson42Explainer } from "./explainer-4-2.ts";
import { parallelTransversal } from "./figures.ts";

export const lesson42: Lesson = {
  id: "ciem-u4-lesson-4-2",
  code: "4-2",
  title: "Angles in Parallel Lines",
  goal: "I CAN identify and use corresponding, alternate and co-interior angles formed when a transversal crosses two parallel lines.",
  standards: ["0580 4.2"],
  vocabulary: [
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
  concepts: [
    {
      id: "ciem-u4-parallel-angles",
      title: "Angles formed by a transversal",
      skill:
        "Name the angle pair first, then apply the correct rule: corresponding and alternate angles are equal, co-interior angles are supplementary.",
      lesson: {
        sections: [
          {
            heading: "The setup",
            body: "A **transversal** is a line crossing two parallel lines, making eight angles. Mark the parallels with arrow marks. Every angle at the top intersection has a partner at the bottom intersection.",
            figure: parallelTransversal(
              { tSW: "a", tSE: "b", bNW: "c", bNE: "d" },
              "The four **interior** angles lie between the parallels.",
            ),
          },
          {
            heading: "Equal pairs",
            body: "- **Corresponding angles** sit in the same position at each crossing (e.g. top-left at both) — they are **equal**.\n- **Alternate angles** lie between the parallels on opposite sides of the transversal — they are **equal**.",
            figure: parallelTransversal(
              { tNW: "y", bNW: "y", tSW: "x", bNE: "x" },
              "Corresponding ($y$) and alternate ($x$) angles are equal.",
            ),
          },
          {
            heading: "Supplementary pairs",
            body: "**Co-interior (allied) angles** lie between the parallels on the same side of the transversal — they add to $180^\\circ$. Always name the pair before choosing a rule.",
            figure: parallelTransversal(
              { tSE: "p", bNE: "q" },
              "Co-interior angles on the same side: $p+q=180^\\circ$.",
            ),
          },
        ],
        keyFormulas: [
          { name: "Corresponding", statement: "$=$ (equal)" },
          { name: "Alternate", statement: "$=$ (equal)" },
          { name: "Co-interior", statement: "$a+b=180^\\circ$" },
        ],
        workedExample: {
          problem:
            "A transversal cuts two parallel lines. One interior angle on a given side is $65^\\circ$. Find the co-interior angle on the same side.",
          solution:
            "Co-interior angles are supplementary: $180^\\circ-65^\\circ=115^\\circ$.",
          figure: parallelTransversal({ tSE: "65°", bNE: "?" }),
        },
      },
      questions: [
        {
          id: "ciem-u4-angle-properties-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "A transversal cuts two parallel lines, forming an angle of $58^\\circ$. What is the size of the corresponding angle on the other parallel line?",
          figure: parallelTransversal({ tSW: "58°", bSW: "?" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$58^\\circ$" },
              { id: "b", text: "$32^\\circ$" },
              { id: "c", text: "$122^\\circ$" },
              { id: "d", text: "$116^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Corresponding angles",
                statement:
                  "Corresponding angles formed by a transversal with parallel lines are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Corresponding angles are equal.",
                working: "58^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $58^\\circ$",
            commonErrors: ["Using supplementary instead of equal angles."],
          },
        },
        {
          id: "ciem-u4-parallel-angles-q19",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A transversal crosses two parallel lines. An angle of $48^\\circ$ is marked. What is the size of the alternate angle?",
          figure: parallelTransversal({ tSE: "48°", bNW: "?" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$48^\\circ$" },
              { id: "b", text: "$42^\\circ$" },
              { id: "c", text: "$132^\\circ$" },
              { id: "d", text: "$96^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alternate angles",
                statement:
                  "Alternate angles formed by a transversal with parallel lines are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Alternate angles are equal.",
                working: "48^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(a)** $48^\\circ$",
            commonErrors: [
              "Subtracting from $180^\\circ$ — that gives the co-interior angle, not the alternate angle.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two parallel lines are cut by a transversal. An interior angle on one line is $72^\\circ$. What is the size of the co-interior angle on the same side of the transversal?",
          figure: parallelTransversal({ tSE: "72°", bNE: "?" }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$72^\\circ$" },
              { id: "b", text: "$252^\\circ$" },
              { id: "c", text: "$18^\\circ$" },
              { id: "d", text: "$108^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Co-interior angles",
                statement:
                  "Co-interior (allied) angles formed by a transversal with parallel lines sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Co-interior angles are supplementary.",
                working: "180-72=108^\\circ",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** $108^\\circ$",
            commonErrors: [
              "Assuming the angle is equal rather than supplementary.",
            ],
          },
        },
        {
          id: "ciem-u4-parallel-angles-q20",
          difficulty: "core",
          totalMarks: 2,
          stem: "A transversal cuts two parallel lines. The corresponding angle to an angle of $(2x+10)^\\circ$ is $70^\\circ$. Find $x$.",
          figure: parallelTransversal({ tSW: "2x+10°", bSW: "70°" }),
          response: { type: "numeric", parts: [{ label: "x", answer: 30 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Corresponding angles",
                statement:
                  "Corresponding angles formed by a transversal with parallel lines are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Corresponding angles are equal, so $2x+10=70$.",
                working: "2x+10=70",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $x$.",
                working: "2x=60 \\Rightarrow x=30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=30$",
            commonErrors: [
              "Setting $2x+10+70=180$ — that would be for co-interior angles.",
            ],
          },
        },
        {
          id: "ciem-u4-angle-properties-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Two parallel lines are intersected by a transversal. One angle is $110^\\circ$.",
          figure: parallelTransversal({ tSE: "110°" }),
          parts: [
            {
              label: "a",
              prompt:
                "Find the size of the corresponding angle on the other parallel line.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the size of the alternate angle.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the size of the co-interior angle on the same side as the given angle.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why the co-interior angle is supplementary to the given angle.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallel line angles",
                statement:
                  "Corresponding and alternate angles are equal; co-interior angles sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Corresponding angles are equal.",
                working: "110^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Alternate angles are equal.",
                working: "110^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the answer.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Co-interior angles are supplementary.",
                working: "180^\\circ-110^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compute.",
                working: "=70^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "State the reason: the two angles lie between the parallels on the same side of the transversal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Explain: the transversal acts as a straight line, so the two angles together form a straight angle with the corresponding pair.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Conclude they are supplementary.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $110^\\circ$ (b) $110^\\circ$ (c) $70^\\circ$ (d) explained — co-interior angles sum to $180^\\circ$",
            commonErrors: [
              "In (d) just restating the answer without geometric justification.",
            ],
            examinerNote:
              "Part (d) requires a reason, not just the value — 'co-interior angles are supplementary' alone earns at most 1 mark.",
          },
        },
        {
          id: "ciem-u4-angle-properties-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A transversal cuts two parallel lines. One of the angles formed is $3x^\\circ$, and the alternate angle on the other parallel line is $(5x-20)^\\circ$.",
          figure: parallelTransversal({ tSW: "3x°", bNE: "(5x-20)°" }),
          parts: [
            { label: "a", prompt: "Find the value of $x$.", marks: 3 },
            {
              label: "b",
              prompt: "Find the size of each of these two angles.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the size of the co-interior angle on the same side as the $3x^\\circ$ angle, and state its relationship to the $30^\\circ$ angle.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Alternate angles",
                statement:
                  "Alternate angles formed by a transversal with parallel lines are equal.",
              },
              {
                kind: "property",
                name: "Co-interior angles",
                statement:
                  "Co-interior angles formed by a transversal with parallel lines sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alternate angles are equal.",
                working: "3x=5x-20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Rearrange.",
                working: "2x=20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve.",
                working: "x=10",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Substitute $x=10$ into $3x$.",
                working: "3\\times10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the angle.",
                working: "=30^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Co-interior angles are supplementary: subtract from $180^\\circ$.",
                working: "180^\\circ-30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Compute.",
                working: "=150^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State the relationship.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Conclude: $150^\\circ$ and $30^\\circ$ are supplementary (co-interior angles sum to $180^\\circ$).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=10$ (b) $30^\\circ$ (c) $150^\\circ$ — supplementary to $30^\\circ$",
            commonErrors: [
              "In (a) using the co-interior rule (adding to $180^\\circ$) instead of equality for alternate angles.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciem-u4-parallel-angles-notes",
      title: "Angles in parallel lines — revision notes",
      summary:
        "Corresponding, alternate and co-interior angles formed by a transversal.",
      sections: [
        {
          heading: "The three pairs",
          body: "- Corresponding: same position at each crossing — equal\n- Alternate: between the parallels, opposite sides of the transversal — equal\n- Co-interior: between the parallels, same side of the transversal — sum to $180^\\circ$\n\n**Worked example.** Given $110^\\circ$: corresponding $=110^\\circ$, alternate $=110^\\circ$, co-interior $=70^\\circ$.",
        },
        {
          heading: "Exam technique",
          body: "- Name the pair before using a rule — most lost marks come from using the wrong pair.\n- Draw the parallel-line arrow marks on the diagram if they are not shown.\n- For 'explain' parts, give the geometric reason: 'co-interior angles are supplementary because they lie between the parallels on the same side of the transversal.'",
        },
      ],
    },
  ],
  explainer: lesson42Explainer,
};

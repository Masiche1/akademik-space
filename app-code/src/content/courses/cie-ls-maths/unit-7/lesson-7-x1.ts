import type { Lesson } from "../../../types.ts";

export const exam71: Lesson = {
  id: "cilm-u7-exam1",
  code: "7-X1",
  title: "Exam Practice 1: Transformations",
  goal: "I CAN answer transformations exam-style questions under timed conditions.",
  standards: ["0862: Transformations"],

  vocabulary: [
    {
      term: "Place value",
      definition: "The value of a digit depends on its position in the number.",
    },
    {
      term: "Perimeter",
      definition: "The total distance around the edge of a shape.",
    },
    {
      term: "Mean",
      definition: "The average: sum of values divided by how many there are.",
    },
  ],
  concepts: [
    {
      id: "cilm-u7-exam1-concept",
      title: "Transformations — exam practice",
      skill: "Apply transformations techniques to exam-style questions.",
      lesson: {
        sections: [
          {
            heading: "Checkpoint technique",
            body: "Cambridge Lower Secondary Mathematics checkpoint questions on transformations. Write answers clearly, show working in a logical order, and check units on every measurement answer.",
            figure: {
              kind: "geometry",
              view: { x: [-5, 5], y: [-4, 5] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "line",
                  through: [
                    [0, -4],
                    [0, 5],
                  ],
                  dashed: true,
                  label: "mirror",
                },
                {
                  t: "polygon",
                  points: [
                    [1, 1],
                    [3, 1],
                    [2, 3],
                  ],
                  label: "object",
                },
                {
                  t: "polygon",
                  points: [
                    [-1, 1],
                    [-3, 1],
                    [-2, 3],
                  ],
                  label: "image",
                  dashed: true,
                },
              ],
              caption:
                "Key facts: translation adds a vector, reflection mirrors, rotation turns about a centre, enlargement scales from a centre.",
            },
          },
        ],
        keyFormulas: [],
      },
      questions: [
        {
          id: "cilm-u7-x1-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows a square and its image after a transformation. Describe the single transformation that maps the object onto the image.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 5], y: [-4, 4] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [3, 1],
                  [3, 3],
                  [1, 3],
                ],
                label: "object",
              },
              {
                t: "polygon",
                points: [
                  [-1, 1],
                  [-3, 1],
                  [-3, 3],
                  [-1, 3],
                ],
                label: "image",
                dashed: true,
              },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflection",
                statement:
                  "Mirrored across the $y$-axis with reversed orientation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Image is the object reflected in the $y$-axis: $(x,y) \\to (-x,y)$.",
                working: "reflection, y-axis",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State type and mirror line.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Reflection in the $y$-axis",
            commonErrors: ["Omitting the mirror line from the description."],
          },
        },
        {
          id: "cilm-u7-x1-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows point $A$ and its image $A'$ after a translation. Work out the translation vector.",
          figure: {
            kind: "geometry",
            view: { x: [-2, 6], y: [-2, 6] },
            grid: true,
            axes: true,
            elements: [
              { t: "point", at: [1, 2], label: "$A$" },
              { t: "point", at: [4, 5], label: "$A'$" },
              {
                t: "segment",
                from: [1, 2],
                to: [4, 5],
                arrow: true,
                dashed: true,
              },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Translation vector",
                statement: "Vector = image − object.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta x = 4-1 = 3$; $\\Delta y = 5-2 = 3$.",
                working: "(3,3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Vector $\\begin{pmatrix}3\\\\3\\end{pmatrix}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\begin{pmatrix}3\\\\3\\end{pmatrix}$",
            commonErrors: ["Reversing the subtraction."],
          },
        },
        {
          id: "cilm-u7-x1-q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "A cyclist covers 240 km in 3 hours. Work out the average speed in km/h.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 80 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance-speed-time",
                statement: "$s=d/t$",
              },
            ],
            steps: [
              {
                reasoning: "Speed = distance / time.",
                working: "240/3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "80 km/h",
          },
        },
        {
          id: "cilm-u7-x1-q2",
          difficulty: "core",
          totalMarks: 1,
          stem: "A card is chosen at random from a standard pack of 52 playing cards. Work out the probability of choosing a king. Give your answer as a fraction in its lowest terms.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Answer",
                answer: 0.07692307692307693,
                tolerance: 0.0001,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Probability",
                statement: "$P=\\frac{\\text{favourable}}{\\text{total}}$",
              },
            ],
            steps: [
              {
                reasoning: "4 favourable cards out of 52.",
                working: "4/52",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4/52",
          },
        },
        {
          id: "cilm-u7-x1-q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The following numbers are the scores in a game: 6, 13, 24, 25, 27, 29. Work out the median score.",
          response: {
            type: "numeric",
            parts: [{ label: "Answer", answer: 24.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Median",
                statement:
                  "Median = middle value of ordered data (average of two middle values if even count).",
              },
            ],
            steps: [
              {
                reasoning: "Average the two middle values.",
                working: "6,13,24,25,27,29",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "24.5",
          },
        },
        {
          id: "cilm-u7-x1-q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Point $(2, 3)$ is translated by vector $\\begin{pmatrix}4\\\\-1\\end{pmatrix}$. Work out the $x$-coordinate of the image.",
          response: {
            type: "numeric",
            parts: [{ label: "x-coordinate", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Translation",
                statement: "Add vector to coordinates.",
              },
            ],
            steps: [
              {
                reasoning: "$x = 2+4 = 6$.",
                working: "6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["$-2$ — subtracted the component."],
          },
        },
        {
          id: "cilm-u7-x1-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A shape slides 4 units right keeping the same orientation. What transformation is this?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Enlargement" },
              { id: "b", text: "Translation" },
              { id: "c", text: "Rotation" },
              { id: "d", text: "Reflection" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Translation",
                statement: "Slide without turning/flipping = translation.",
              },
            ],
            steps: [
              {
                reasoning: "Uniform shift, same orientation → translation.",
                working: "translation",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Translation",
            commonErrors: ["Choosing (b) — no turning occurred."],
          },
        },
        {
          id: "cilm-u7-x1-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Point $(3, -2)$ is reflected in the y-axis. Work out the $x$-coordinate of the image.",
          response: {
            type: "numeric",
            parts: [{ label: "x-coordinate", answer: -3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "y-axis reflection",
                statement: "$(x,y)\\to(-x,y)$.",
              },
            ],
            steps: [
              {
                reasoning: "$x = -3$.",
                working: "-3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "-3",
            commonErrors: ["$3$ — sign must flip."],
          },
        },
        {
          id: "cilm-u7-x1-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Point $(3, 4)$ is enlarged by scale factor $2$ about the origin. Work out the image coordinates.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Enlargement",
                statement: "Multiply both coordinates by SF.",
              },
            ],
            steps: [
              {
                reasoning: "$(3,4)\\times2 = (6,8)$.",
                working: "(6,8)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Image is $(6,8)$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(6, 8)$",
            commonErrors: ["$(5,6)$ — added instead of multiplied."],
          },
        },
        {
          id: "cilm-u7-x1-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two reflections in parallel lines are together equivalent to a...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Translation" },
              { id: "b", text: "Single reflection" },
              { id: "c", text: "Rotation" },
              { id: "d", text: "Enlargement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equivalent transformations",
                statement: "Parallel reflections combine to a translation.",
              },
            ],
            steps: [
              {
                reasoning: "Two reflections in parallel lines = translation.",
                working: "translation",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Translation",
            commonErrors: [
              "Choosing (d) — two reflections don't give one reflection.",
            ],
          },
        },
        {
          id: "cilm-u7-x1-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Point $(4, 1)$ is rotated $90°$ clockwise about the origin. Work out the $x$-coordinate of the image.",
          response: {
            type: "numeric",
            parts: [{ label: "x-coordinate", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "90° clockwise",
                statement: "$(x,y)\\to(y,-x)$.",
              },
            ],
            steps: [
              {
                reasoning: "$(4,1)\\to(1,-4)$; $x$-coordinate $=1$.",
                working: "1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
            commonErrors: ["$4$ — coordinates weren't swapped."],
          },
        },
        {
          id: "cilm-u7-x1-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Point $(2, 3)$ is translated by $\\begin{pmatrix}1\\\\0\\end{pmatrix}$, then reflected in the x-axis. Work out the final position.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sequence",
                statement: "Apply in order: translate then reflect.",
              },
            ],
            steps: [
              {
                reasoning: "Translate: $(3,3)$; reflect x-axis: $(3,-3)$.",
                working: "(3,-3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Final position $(3,-3)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct order applied.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(3, -3)$",
            commonErrors: ["Reflecting first — order matters."],
          },
        },
        {
          id: "cilm-u7-x1-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Point $(3, -4)$ is rotated $180°$ about the origin. What is the image?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(4, -3)$" },
              { id: "b", text: "$(-3, 4)$" },
              { id: "c", text: "$(3, 4)$" },
              { id: "d", text: "$(-3, -4)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "180° rotation",
                statement: "$(x,y)\\to(-x,-y)$.",
              },
            ],
            steps: [
              {
                reasoning: "$(3,-4)\\to(-3,4)$.",
                working: "(-3,4)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $(-3, 4)$",
            commonErrors: ["Choosing (b) — only negated $x$."],
          },
        },
        {
          id: "cilm-u7-x1-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A repeating pattern has motifs at $x = 2, 6, 10$. At what $x$-value is the next motif?",
          response: {
            type: "numeric",
            parts: [{ label: "x-value", answer: 14 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Translation pattern",
                statement: "Interval $4$ → next at $14$.",
              },
            ],
            steps: [
              {
                reasoning: "$10+4 = 14$.",
                working: "14",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$x = 14$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x = 14$",
            commonErrors: ["$12$ — used interval $2$."],
          },
        },
        {
          id: "cilm-u7-x1-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A shape and its mirror image have the same size but opposite orientation. The transformation is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Translation" },
              { id: "b", text: "Rotation of $90°$" },
              { id: "c", text: "Enlargement" },
              { id: "d", text: "Reflection" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflection",
                statement: "Mirror flip reverses orientation, preserves size.",
              },
            ],
            steps: [
              {
                reasoning: "Mirror image → reflection.",
                working: "reflection",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Reflection",
            commonErrors: ["Choosing (c) — rotation preserves orientation."],
          },
        },
        {
          id: "cilm-u7-x1-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Point $P(2, 1)$ is reflected in the y-axis, then translated by $\\begin{pmatrix}3\\\\0\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sequence",
                statement: "Apply in order: reflect then translate.",
              },
            ],
            steps: [
              {
                reasoning: "Reflect y-axis: $(-2,1)$; translate: $(1,1)$.",
                working: "(1,1)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Final position $(1,1)$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "For $Q(4,3)$: reflect $(-4,3)$, translate $(-1,3)$.",
                working: "(-1,3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sequence applied correctly to both points.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P \\to (1,1)$; $Q \\to (-1,3)$",
            commonErrors: ["Translating before reflecting — wrong order."],
          },
        },
        {
          id: "cilm-u7-x1-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A glide reflection is a combination of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two reflections only" },
              { id: "b", text: "An enlargement and translation" },
              { id: "c", text: "Two rotations" },
              { id: "d", text: "A reflection and a translation" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Glide reflection",
                statement:
                  "Reflection followed by translation along the mirror line.",
              },
            ],
            steps: [
              {
                reasoning: "Glide reflection = reflection + translation.",
                working: "reflect+translate",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** A reflection and a translation",
            commonErrors: [
              "Choosing (d) — two reflections give translation or rotation, not glide.",
            ],
          },
        },
        {
          id: "cilm-u7-x1-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A point moves from $(0, 0)$ to $(3, 0)$, then from $(3, 0)$ to $(3, 3)$. Describe the two transformations used.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Describing movement",
                statement:
                  "Each leg of the journey is a translation by a vector.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First leg: translation by $\\begin{pmatrix}3\\\\0\\end{pmatrix}$ (3 right).",
                working: "(3,0)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second leg: translation by $\\begin{pmatrix}0\\\\3\\end{pmatrix}$ (3 up).",
                working: "(0,3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Two perpendicular translations described correctly.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Translation $(3,0)$ then translation $(0,3)$",
            commonErrors: [
              "Describing as one diagonal translation only — question asks for both steps.",
            ],
          },
        },
      ],
    },
  ],
};

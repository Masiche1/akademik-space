import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "cialfm-u6-lesson-6-1",
  code: "6-1",
  title: "Vectors in three dimensions",
  goal: "I CAN work with 3D vectors, dot and cross products.",
  standards: ["9231 P1: vectors"],
  vocabulary: [
    {
      term: "Vector",
      definition:
        "Quantity with magnitude and direction, written $\\mathbf{a} = \\begin{pmatrix}a_1\\\\a_2\\\\a_3\\end{pmatrix}$.",
    },
    {
      term: "Scalar product",
      definition:
        "$\\mathbf{a}\\cdot\\mathbf{b} = a_1b_1+a_2b_2+a_3b_3 = |a||b|\\cos\\theta$.",
    },
    {
      term: "Vector product",
      definition:
        "$\\mathbf{a}\\times\\mathbf{b}$ gives vector perpendicular to both.",
    },
    {
      term: "Magnitude",
      definition: "$|\\mathbf{a}| = \\sqrt{a_1^2+a_2^2+a_3^2}$.",
    },
    {
      term: "Unit vector",
      definition:
        "Vector of length 1: $\\hat{\\mathbf{a}} = \\mathbf{a}/|\\mathbf{a}|$.",
    },
  ],
  concepts: [
    {
      id: "cialfm-u6-s1-3d",
      title: "3D vector arithmetic",
      skill: "Add, subtract and find magnitudes of 3D vectors.",
      lesson: {
        sections: [
          {
            heading: "Notation",
            body: "$\\mathbf{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}$ or column vector. Add/subtract component-wise.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 6], y: [-1, 4.5] },
              elements: [
                { t: "segment", from: [0, 0], to: [3, 0] },
                { t: "segment", from: [0, 0], to: [1.5, 2.6] },
                { t: "segment", from: [3, 0], to: [4.5, 2.6] },
                { t: "segment", from: [1.5, 2.6], to: [4.5, 2.6] },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
                {
                  t: "point",
                  at: [3, 0],
                  label: "$\\mathbf{a}$",
                  labelOffset: [0.2, -0.5],
                },
                {
                  t: "point",
                  at: [1.5, 2.6],
                  label: "$\\mathbf{b}$",
                  labelOffset: [-0.9, 0.2],
                },
                {
                  t: "point",
                  at: [4.5, 2.6],
                  label: "$\\mathbf{a}+\\mathbf{b}$",
                  labelOffset: [0.2, 0.3],
                },
              ],
              caption:
                "Vectors add component-wise — the parallelogram law holds in any dimension.",
            },
          },
          {
            heading: "Magnitude",
            body: "$|\\mathbf{a}| = \\sqrt{a_1^2+a_2^2+a_3^2}$. Distance between points $A, B$: $|\\overrightarrow{AB}|$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title:
                    "Magnitude of $\\mathbf{a}=\\begin{pmatrix}a_1\\\\a_2\\\\a_3\\end{pmatrix}$",
                  columns: ["Step", "Working"],
                  rows: [
                    ["Square each component", "$a_1^2,\\ a_2^2,\\ a_3^2$"],
                    ["Add", "$a_1^2+a_2^2+a_3^2$"],
                    [
                      "Square root",
                      "$|\\mathbf{a}|=\\sqrt{a_1^2+a_2^2+a_3^2}$",
                    ],
                  ],
                },
                {
                  title:
                    "Example: $\\mathbf{a}=\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}$",
                  columns: [
                    "$1^2$",
                    "$2^2$",
                    "$2^2$",
                    "Sum",
                    "$|\\mathbf{a}|$",
                  ],
                  rows: [["1", "4", "4", "9", "3"]],
                },
              ],
              caption:
                "Pythagoras in 3D — three squared components under one root.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Magnitude",
            statement: "$|\\mathbf{a}| = \\sqrt{a_1^2+a_2^2+a_3^2}$",
          },
        ],
        workedExample: {
          problem:
            "Find $|\\mathbf{a}|$ for $\\mathbf{a} = \\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}$.",
          solution: "$\\sqrt{1+4+4} = 3$.",
          figure: {
            kind: "table",
            panels: [
              {
                title:
                  "$|\\mathbf{a}|$ for $\\mathbf{a}=\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}$",
                columns: ["$1^2$", "$2^2$", "$2^2$", "Sum", "Root"],
                rows: [["1", "4", "4", "9", "3"]],
              },
            ],
            caption: "$|\\mathbf{a}|=\\sqrt{1+4+4}=\\sqrt9=3$.",
          },
        },
      },
      questions: [
        {
          id: "cialfm-u6-s1-3d-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The magnitude of $\\begin{pmatrix}3\\\\4\\\\0\\end{pmatrix}$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "5" },
              { id: "c", text: "12" },
              { id: "d", text: "25" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$\\sqrt{\\sum a_i^2}$.",
              },
            ],
            steps: [
              { reasoning: "$\\sqrt{9+16} = 5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\mathbf{a}+\\mathbf{b}$ for $\\mathbf{a}=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$, $\\mathbf{b}=\\begin{pmatrix}4\\\\5\\\\6\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vector addition",
                statement: "Component-wise.",
              },
            ],
            steps: [
              {
                reasoning: "$= \\begin{pmatrix}5\\\\7\\\\9\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\begin{pmatrix}5\\\\7\\\\9\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the distance between $A(1,0,0)$ and $B(4,4,2)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Distance",
                statement: "$|\\overrightarrow{AB}|$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\overrightarrow{AB} = \\begin{pmatrix}3\\\\4\\\\2\\end{pmatrix}$; $|AB| = \\sqrt{9+16+4} = \\sqrt{29}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $\\sqrt{29}$.", marks: 1, markCode: "M" },
              { reasoning: "Check components.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt{29}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the unit vector in the direction of $\\mathbf{a} = \\begin{pmatrix}2\\\\0\\\\0\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Unit vector",
                statement: "$\\hat{a} = a/|a|$.",
              },
            ],
            steps: [
              { reasoning: "$|a| = 2$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "$\\hat{a} = \\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              { reasoning: "Check magnitude = 1. ✓", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The magnitude of $\\begin{pmatrix}2\\\\-2\\\\1\\end{pmatrix}$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "9" },
              { id: "b", text: "5" },
              { id: "c", text: "3" },
              { id: "d", text: "$\\sqrt{5}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$\\sqrt{\\sum a_i^2}$.",
              },
            ],
            steps: [
              { reasoning: "$\\sqrt{4+4+1} = 3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the magnitude of $\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}-\\begin{pmatrix}-1\\\\0\\\\1\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vector subtraction",
                statement: "Component-wise then magnitude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Difference $= \\begin{pmatrix}2\\\\2\\\\1\\end{pmatrix}$; $|\\cdot| = \\sqrt{4+4+1} = 3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $2\\mathbf{a}-\\mathbf{b}$ for $\\mathbf{a}=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$, $\\mathbf{b}=\\begin{pmatrix}4\\\\1\\\\0\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Linear combination",
                statement: "Scalar multiply then subtract.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2\\mathbf{a} = \\begin{pmatrix}2\\\\4\\\\6\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$2\\mathbf{a}-\\mathbf{b} = \\begin{pmatrix}-2\\\\3\\\\6\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\begin{pmatrix}-2\\\\3\\\\6\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The distance between the origin and the point $(1,2,2)$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sqrt{5}$" },
              { id: "b", text: "3" },
              { id: "c", text: "$\\sqrt{6}$" },
              { id: "d", text: "9" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "Magnitude of position vector.",
              },
            ],
            steps: [
              { reasoning: "$\\sqrt{1+4+4} = 3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q9",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $|\\mathbf{a}|$ for $\\mathbf{a}=\\begin{pmatrix}2\\\\3\\\\6\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$\\sqrt{a_1^2+a_2^2+a_3^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sqrt{4+9+36} = \\sqrt{49} = 7$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 7.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "7",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the midpoint of the line segment joining $A(1,2,3)$ and $B(3,4,5)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Midpoint",
                statement: "Average of coordinates.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x = \\frac{1+3}{2} = 2$, $y = \\frac{2+4}{2} = 3$, $z = \\frac{3+5}{2} = 4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Midpoint $= (2,3,4)$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Check it lies halfway along $\\overrightarrow{AB}$. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(2,3,4)$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of the following is a unit vector?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\begin{pmatrix}2\\\\0\\\\0\\end{pmatrix}$" },
              { id: "b", text: "$\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}$" },
              {
                id: "c",
                text: "$\\begin{pmatrix}1/3\\\\2/3\\\\2/3\\end{pmatrix}$",
              },
              {
                id: "d",
                text: "$\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$ scaled by 2",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unit vector",
                statement: "Magnitude = 1.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sqrt{1/9+4/9+4/9} = 1$ for choice (a) only.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\begin{pmatrix}1/3\\\\2/3\\\\2/3\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the magnitude of $\\begin{pmatrix}3\\\\4\\\\12\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 13 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Magnitude",
                statement: "$\\sqrt{\\sum a_i^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$\\sqrt{9+16+144} = \\sqrt{169} = 13$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 13.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "13",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Express $\\begin{pmatrix}4\\\\-2\\\\6\\end{pmatrix}$ as a scalar multiple of $\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Scalar multiple",
                statement: "Check each component ratio.",
              },
            ],
            steps: [
              {
                reasoning: "$4/2 = -2/-1 = 6/3 = 2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "All ratios equal 2, so it is $2\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$2\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "If $\\mathbf{a}=\\begin{pmatrix}2\\\\3\\\\c\\end{pmatrix}$ and $|\\mathbf{a}|=7$, find the possible values of $c$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "-6" },
              { id: "b", text: "6" },
              { id: "c", text: "36" },
              { id: "d", text: "$\\pm 6$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Magnitude equation",
                statement: "Solve $\\sum a_i^2 = |a|^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$4+9+c^2 = 49 \\Rightarrow c^2 = 36 \\Rightarrow c = \\pm 6$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $\\pm 6$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$c = \\pm 6$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the distance between $A(1,1,1)$ and $B(4,5,1)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Distance",
                statement: "$|\\overrightarrow{AB}|$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\overrightarrow{AB} = \\begin{pmatrix}3\\\\4\\\\0\\end{pmatrix}$; $|AB| = \\sqrt{9+16} = 5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q16",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "For $\\mathbf{a}=\\begin{pmatrix}1\\\\-2\\\\2\\end{pmatrix}$ and $\\mathbf{b}=\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$, find $|\\mathbf{a}-\\mathbf{b}|$ and $|\\mathbf{a}+\\mathbf{b}|$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sum and difference",
                statement: "Component-wise then magnitude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}-\\mathbf{b} = \\begin{pmatrix}-1\\\\-3\\\\3\\end{pmatrix}$, so $|\\mathbf{a}-\\mathbf{b}| = \\sqrt{1+9+9} = \\sqrt{19}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\mathbf{a}+\\mathbf{b} = \\begin{pmatrix}3\\\\-1\\\\1\\end{pmatrix}$, so $|\\mathbf{a}+\\mathbf{b}| = \\sqrt{9+1+1} = \\sqrt{11}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both magnitudes computed correctly.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check arithmetic of both vectors. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answers stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt{19}$ and $\\sqrt{11}$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows the position vectors of points $A$ and $B$. Using the table, find the distance $AB$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Position vectors",
                columns: ["Point", "$x$", "$y$", "$z$"],
                rows: [
                  ["$A$", "1", "0", "0"],
                  ["$B$", "4", "4", "2"],
                ],
              },
            ],
            caption:
              "$\\overrightarrow{AB} = \\overrightarrow{OB}-\\overrightarrow{OA}$, then take the magnitude.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5.385, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Distance in 3D",
                statement:
                  "$|\\overrightarrow{AB}|=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\overrightarrow{AB} = \\begin{pmatrix}3\\4\\2\\end{pmatrix}$ from the table's coordinates.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$|AB| = \\sqrt{9+16+4} = \\sqrt{29} \\approx 5.385$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $5.385$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt{29} \\approx 5.385$",
          },
        },
        {
          id: "cialfm-u6-s1-3d-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the diagram, $\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OB}=\\mathbf{b}$, and $OACB$ is a parallelogram. Which vector does $\\overrightarrow{OC}$ represent?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1, 4.5] },
            elements: [
              { t: "segment", from: [0, 0], to: [3, 0] },
              { t: "segment", from: [0, 0], to: [1.5, 2.6] },
              { t: "segment", from: [3, 0], to: [4.5, 2.6] },
              { t: "segment", from: [1.5, 2.6], to: [4.5, 2.6] },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
              {
                t: "point",
                at: [3, 0],
                label: "$A$",
                labelOffset: [0.2, -0.5],
              },
              {
                t: "point",
                at: [1.5, 2.6],
                label: "$B$",
                labelOffset: [-0.9, 0.2],
              },
              {
                t: "point",
                at: [4.5, 2.6],
                label: "$C$",
                labelOffset: [0.2, 0.3],
              },
              {
                t: "label",
                at: [1.5, -0.4],
                text: "$\\mathbf{a}$",
                offset: [0, 0],
              },
              {
                t: "label",
                at: [0.6, 1.5],
                text: "$\\mathbf{b}$",
                offset: [0, 0],
              },
            ],
            caption:
              "In parallelogram $OACB$, the diagonal $OC$ is the sum of the two side vectors.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\mathbf{a}-\\mathbf{b}$" },
              { id: "b", text: "$\\mathbf{b}-\\mathbf{a}$" },
              { id: "c", text: "$\\mathbf{a}+\\mathbf{b}$" },
              { id: "d", text: "$2\\mathbf{a}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parallelogram law",
                statement: "Diagonal $=$ sum of adjacent sides.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Going $O \\to A \\to C$ gives $\\mathbf{a} + \\overrightarrow{AC}$; since $\\overrightarrow{AC}=\\mathbf{b}$ (parallel to $OB$), $\\overrightarrow{OC}=\\mathbf{a}+\\mathbf{b}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\mathbf{a}+\\mathbf{b}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathbf{a}+\\mathbf{b}$",
          },
        },
      ],
    },
    {
      id: "cialfm-u6-s1-dot",
      title: "Scalar and vector products",
      skill: "Use dot and cross products at A Level.",
      lesson: {
        sections: [
          {
            heading: "Scalar product",
            body: "$\\mathbf{a}\\cdot\\mathbf{b} = a_1b_1+a_2b_2+a_3b_3$. Also $=|a||b|\\cos\\theta$. Perpendicular vectors have $\\mathbf{a}\\cdot\\mathbf{b}=0$.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-1, 5] },
              elements: [
                { t: "segment", from: [0, 0], to: [6, 0] },
                { t: "segment", from: [0, 0], to: [4.2, 2.8] },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [6, 0],
                  to: [4.2, 2.8],
                  radius: 1.4,
                  label: "$\\theta$",
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
                {
                  t: "point",
                  at: [6, 0],
                  label: "$\\mathbf{a}$",
                  labelOffset: [0.2, -0.5],
                },
                {
                  t: "point",
                  at: [4.2, 2.8],
                  label: "$\\mathbf{b}$",
                  labelOffset: [0.2, 0.3],
                },
              ],
              caption:
                "$\\mathbf{a}\\cdot\\mathbf{b}=|\\mathbf{a}||\\mathbf{b}|\\cos\\theta$ — the angle $\\theta$ is what the dot product measures.",
            },
          },
          {
            heading: "Vector product",
            body: "$\\mathbf{a}\\times\\mathbf{b} = \\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}$. Result is perpendicular to both; $|a\\times b| = |a||b|\\sin\\theta$ = area of parallelogram.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-1, 5] },
              elements: [
                { t: "segment", from: [0, 0], to: [5.5, 0] },
                { t: "segment", from: [0, 0], to: [2, 3] },
                { t: "segment", from: [5.5, 0], to: [7.5, 3] },
                { t: "segment", from: [2, 3], to: [7.5, 3] },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
                {
                  t: "point",
                  at: [5.5, 0],
                  label: "$\\mathbf{a}$",
                  labelOffset: [0.2, -0.5],
                },
                {
                  t: "point",
                  at: [2, 3],
                  label: "$\\mathbf{b}$",
                  labelOffset: [-0.8, 0.2],
                },
                {
                  t: "label",
                  at: [3.4, 1.5],
                  text: "$|\\mathbf{a}\\times\\mathbf{b}|$ = area",
                  offset: [0, 0],
                },
              ],
              caption:
                "The cross product is perpendicular to the plane of $\\mathbf{a}$ and $\\mathbf{b}$; its magnitude is the shaded parallelogram's area.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Dot product",
            statement: "$\\mathbf{a}\\cdot\\mathbf{b}=\\sum a_ib_i$",
          },
          {
            name: "Cross product",
            statement: "$\\mathbf{a}\\times\\mathbf{b}$ perpendicular to both",
          },
        ],
        workedExample: {
          problem: "Find $\\mathbf{i}\\times\\mathbf{j}$.",
          solution: "$\\mathbf{i}\\times\\mathbf{j} = \\mathbf{k}$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Cyclic cross products of unit vectors",
                columns: ["Product", "Result", "Product", "Result"],
                rows: [
                  [
                    "$\\mathbf{i}\\times\\mathbf{j}$",
                    "$\\mathbf{k}$",
                    "$\\mathbf{j}\\times\\mathbf{i}$",
                    "$-\\mathbf{k}$",
                  ],
                  [
                    "$\\mathbf{j}\\times\\mathbf{k}$",
                    "$\\mathbf{i}$",
                    "$\\mathbf{k}\\times\\mathbf{j}$",
                    "$-\\mathbf{i}$",
                  ],
                  [
                    "$\\mathbf{k}\\times\\mathbf{i}$",
                    "$\\mathbf{j}$",
                    "$\\mathbf{i}\\times\\mathbf{k}$",
                    "$-\\mathbf{j}$",
                  ],
                ],
              },
            ],
            caption:
              "Cyclic order $\\mathbf{i}\\to\\mathbf{j}\\to\\mathbf{k}\\to\\mathbf{i}$ gives $+\\mathbf{k}$; reversing gives the negative.",
          },
        },
      },
      questions: [
        {
          id: "cialfm-u6-s1-do-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\mathbf{i}\\cdot\\mathbf{j}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "-1" },
              { id: "b", text: "1" },
              { id: "c", text: "0" },
              { id: "d", text: "$\\mathbf{k}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dot product",
                statement: "Perpendicular → 0.",
              },
            ],
            steps: [
              {
                reasoning: "$\\mathbf{i}\\perp\\mathbf{j}$ → dot = 0.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0",
          },
        },
        {
          id: "cialfm-u6-s1-do-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}\\cdot\\begin{pmatrix}4\\\\5\\\\6\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 32 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dot product",
                statement: "Sum of products.",
              },
            ],
            steps: [
              {
                reasoning: "$1\\cdot4+2\\cdot5+3\\cdot6 = 4+10+18 = 32$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 32.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "32",
          },
        },
        {
          id: "cialfm-u6-s1-do-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find $\\mathbf{i}\\times\\mathbf{j}$ and $\\mathbf{j}\\times\\mathbf{k}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product",
                statement: "Cyclic rule.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{i}\\times\\mathbf{j} = \\mathbf{k}$; $\\mathbf{j}\\times\\mathbf{k} = \\mathbf{i}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Pattern: $\\mathbf{i}\\to\\mathbf{j}\\to\\mathbf{k}\\to\\mathbf{i}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\mathbf{k}$ and $\\mathbf{i}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find $\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}\\times\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product",
                statement: "Compute components.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$= \\begin{pmatrix}0\\cdot0-0\\cdot1\\\\0\\cdot0-1\\cdot0\\\\1\\cdot1-0\\cdot0\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $\\mathbf{k}$ direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check perpendicular to both. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Final answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}\\cdot\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "0" },
              { id: "b", text: "-1" },
              { id: "c", text: "2" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dot product",
                statement: "Sum of component products.",
              },
            ],
            steps: [
              {
                reasoning: "$1\\cdot0+1\\cdot1+0\\cdot1 = 1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1",
          },
        },
        {
          id: "cialfm-u6-s1-do-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find $\\begin{pmatrix}2\\\\-1\\\\3\\end{pmatrix}\\cdot\\begin{pmatrix}1\\\\4\\\\-1\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dot product",
                statement: "$\\sum a_ib_i$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2\\cdot1 + (-1)\\cdot4 + 3\\cdot(-1) = 2-4-3 = -5$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -5.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-5",
          },
        },
        {
          id: "cialfm-u6-s1-do-q7",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the angle between $\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$ and $\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle",
                statement:
                  "$\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}\\cdot\\mathbf{b} = 1$; $|\\mathbf{a}| = 1$, $|\\mathbf{b}| = \\sqrt{2}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\cos\\theta = \\frac{1}{\\sqrt{2}}$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$\\theta = 45^\\circ$.", marks: 1, markCode: "M" },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$45^\\circ$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q8",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}\\times\\begin{pmatrix}0\\\\0\\\\1\\end{pmatrix}$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\begin{pmatrix}0\\\\0\\\\-1\\end{pmatrix}$" },
              { id: "b", text: "$\\begin{pmatrix}0\\\\-1\\\\0\\end{pmatrix}$" },
              { id: "c", text: "$\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}$" },
              { id: "d", text: "$\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product",
                statement: "Component formula.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$= \\begin{pmatrix}0\\cdot1-0\\cdot0\\\\0\\cdot0-1\\cdot1\\\\1\\cdot0-0\\cdot0\\end{pmatrix} = \\begin{pmatrix}0\\\\-1\\\\0\\end{pmatrix}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\begin{pmatrix}0\\\\-1\\\\0\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the area of the parallelogram with adjacent sides $\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}$ and $\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.732, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Area",
                statement: "Area $= |\\mathbf{a}\\times\\mathbf{b}|$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}\\times\\mathbf{b} = \\begin{pmatrix}1\\\\-1\\\\1\\end{pmatrix}$, so area $= \\sqrt{3} \\approx 1.732$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $\\sqrt{3}$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt{3}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find a vector perpendicular to both $\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}$ and $\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product",
                statement: "Perpendicular to both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{n} = \\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}\\times\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix} = \\begin{pmatrix}1\\\\-1\\\\-1\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $\\mathbf{n}\\cdot\\mathbf{a} = 1-1+0 = 0$ and $\\mathbf{n}\\cdot\\mathbf{b} = 1+0-1 = 0$. ✓",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\begin{pmatrix}1\\\\-1\\\\-1\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If $\\mathbf{a}\\cdot\\mathbf{b}=0$ for non-zero vectors, then $\\mathbf{a}$ and $\\mathbf{b}$ are…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Perpendicular" },
              { id: "b", text: "Opposite" },
              { id: "c", text: "Equal" },
              { id: "d", text: "Parallel" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dot product",
                statement: "$\\cos\\theta=0$ when dot = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Zero dot product means $\\theta = 90^\\circ$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Perpendicular",
          },
        },
        {
          id: "cialfm-u6-s1-do-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\left|\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}\\times\\begin{pmatrix}0\\\\2\\\\0\\end{pmatrix}\\right|$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product magnitude",
                statement: "Compute then magnitude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}\\times\\begin{pmatrix}0\\\\2\\\\0\\end{pmatrix} = \\begin{pmatrix}0\\\\0\\\\2\\end{pmatrix}$; magnitude $= 2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cialfm-u6-s1-do-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Show that $\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$ and $\\begin{pmatrix}2\\\\-1\\\\0\\end{pmatrix}$ are perpendicular.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Perpendicular test",
                statement: "Dot product = 0.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}\\cdot\\mathbf{b} = 1\\cdot2 + 2\\cdot(-1) + 3\\cdot0$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$= 2 - 2 + 0 = 0$.", marks: 1, markCode: "M" },
              {
                reasoning: "Zero dot product ⇒ perpendicular. QED.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Perpendicular",
          },
        },
        {
          id: "cialfm-u6-s1-do-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "$|\\mathbf{a}\\times\\mathbf{b}|$ equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dot product $\\mathbf{a}\\cdot\\mathbf{b}$" },
              { id: "b", text: "Scalar product only" },
              { id: "c", text: "Magnitude of $\\mathbf{a}+\\mathbf{b}$" },
              {
                id: "d",
                text: "Area of parallelogram formed by $\\mathbf{a}$ and $\\mathbf{b}$",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Cross product magnitude",
                statement: "$|a\\times b| = |a||b|\\sin\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "It equals the parallelogram area.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Parallelogram area",
          },
        },
        {
          id: "cialfm-u6-s1-do-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find $\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}\\cdot\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -1 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dot product",
                statement: "$\\sum a_ib_i$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2\\cdot1 + 1\\cdot(-1) + (-1)\\cdot2 = 2-1-2 = -1$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: -1.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "-1",
          },
        },
        {
          id: "cialfm-u6-s1-do-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find $\\mathbf{a}\\times\\mathbf{b}$ for $\\mathbf{a}=\\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix}$, $\\mathbf{b}=\\begin{pmatrix}1\\\\0\\\\3\\end{pmatrix}$, and verify it is perpendicular to both.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cross product",
                statement: "Component formula; result perpendicular to both.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}\\times\\mathbf{b} = \\begin{pmatrix}3\\\\2\\\\-1\\end{pmatrix}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$(\\mathbf{a}\\times\\mathbf{b})\\cdot\\mathbf{a} = 0+2-2 = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$(\\mathbf{a}\\times\\mathbf{b})\\cdot\\mathbf{b} = 3+0-3 = 0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both zero ⇒ perpendicular; answer shown.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\begin{pmatrix}3\\\\2\\\\-1\\end{pmatrix}$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The diagram shows vectors $\\mathbf{a}=3\\mathbf{i}$ and $\\mathbf{b}=\\mathbf{i}+2\\mathbf{j}$ from the origin. Using the diagram's angle $\\theta$, find the angle between $\\mathbf{a}$ and $\\mathbf{b}$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-1, 5] },
            elements: [
              { t: "segment", from: [0, 0], to: [6, 0] },
              { t: "segment", from: [0, 0], to: [2.4, 4.8] },
              {
                t: "angle",
                at: [0, 0],
                from: [6, 0],
                to: [2.4, 4.8],
                radius: 1.3,
                label: "$\\theta$",
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
              {
                t: "point",
                at: [6, 0],
                label: "$\\mathbf{a}=3\\mathbf{i}$",
                labelOffset: [0.2, -0.5],
              },
              {
                t: "point",
                at: [2.4, 4.8],
                label: "$\\mathbf{b}=\\mathbf{i}+2\\mathbf{j}$",
                labelOffset: [-2.6, 0.3],
              },
            ],
            caption:
              "Use $\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$ with the labelled vectors.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 63.43, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Angle between vectors",
                statement:
                  "$\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\mathbf{a}\\cdot\\mathbf{b} = 3\\cdot1 + 0\\cdot2 = 3$; $|\\mathbf{a}|=3$, $|\\mathbf{b}|=\\sqrt{1+4}=\\sqrt5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\cos\\theta = \\frac{3}{3\\sqrt5} = \\frac{1}{\\sqrt5}$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\theta = \\cos^{-1}\\frac{1}{\\sqrt5} \\approx 63.43^\\circ$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $63.43^\\circ$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$63.43^\\circ$",
          },
        },
        {
          id: "cialfm-u6-s1-do-q18",
          difficulty: "core",
          totalMarks: 2,
          stem: "The table gives $\\mathbf{a}\\times\\mathbf{b}$ for two vectors. Using the table, find $|\\mathbf{a}\\times\\mathbf{b}|$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Cross product result",
                columns: ["Vector", "$x$", "$y$", "$z$"],
                rows: [["$\\mathbf{a}\\times\\mathbf{b}$", "1", "-1", "-1"]],
              },
            ],
            caption:
              "Magnitude of a vector = square root of the sum of squared components.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.732, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Magnitude",
                statement: "$|\\mathbf{v}|=\\sqrt{v_1^2+v_2^2+v_3^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$|\\mathbf{a}\\times\\mathbf{b}| = \\sqrt{1+1+1} = \\sqrt3 \\approx 1.732$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $1.732$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\sqrt3 \\approx 1.732$",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cialfm-u6-s1-vec-notes",
      title: "3D vectors — revision notes",
      summary: "Arithmetic, dot and cross products.",
      sections: [
        {
          heading: "Dot",
          body: "$\\mathbf{a}\\cdot\\mathbf{b}=\\sum a_ib_i=|a||b|\\cos\\theta$. Zero → perpendicular.",
        },
        {
          heading: "Cross",
          body: "$\\mathbf{a}\\times\\mathbf{b}$ perpendicular to both; magnitude = area of parallelogram.",
        },
      ],
    },
  ],
};

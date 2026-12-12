import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "edm8-u3-lesson-3-3",
  code: "3-3",
  title: "Transformations and Constructions",
  goal: "I CAN transform shapes on a coordinate grid, use bearings and scale drawings, and describe constructions.",
  standards: ["Y8 Geometry and Measures"],
  vocabulary: [
    {
      term: "Reflection",
      definition:
        "A transformation that flips a shape in a mirror line; each point is the same distance from the mirror line as its image.",
    },
    {
      term: "Rotation",
      definition:
        "A turn about a fixed point (the centre) through a given angle and direction.",
    },
    {
      term: "Translation",
      definition:
        "A transformation that slides every point by the same column vector $\\begin{pmatrix}x\\\\y\\end{pmatrix}$ without turning.",
    },
    {
      term: "Enlargement",
      definition:
        "A transformation that changes the size of a shape by a scale factor from a centre of enlargement.",
    },
    {
      term: "Bearing",
      definition:
        "A direction measured clockwise from north, written with three figures, for example $045^\\circ$.",
    },
    {
      term: "Scale",
      definition:
        "The ratio between a length on a drawing or map and the real length, for example $1:50\\,000$.",
    },
    {
      term: "Perpendicular bisector",
      definition: "A line that cuts a line segment in half at right angles.",
    },
  ],
  concepts: [
    {
      id: "edm8-u3-transformations",
      title: "Reflection, rotation, translation and enlargement",
      skill:
        "Carry out reflections, rotations, translations and enlargements on a coordinate grid.",
      lesson: {
        sections: [
          {
            heading: "Reflection and translation",
            body: "Reflection in the $y$-axis changes $(x,y)$ to $(-x,y)$. Reflection in the $x$-axis changes $(x,y)$ to $(x,-y)$. A translation by $\\begin{pmatrix}a\\\\b\\end{pmatrix}$ moves each point $a$ units right and $b$ units up (negative values mean left and down). Reflections and translations keep the shape the same size.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-4, 6] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [1, 1],
                    [3, 1],
                    [3, 3],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [-1, 1],
                    [-3, 1],
                    [-3, 3],
                  ],
                  fill: "none",
                  dashed: true,
                },
                {
                  t: "point",
                  at: [1, 1],
                  label: "A",
                  labelOffset: [-0.4, -0.4],
                },
                {
                  t: "point",
                  at: [3, 1],
                  label: "B",
                  labelOffset: [0.4, -0.4],
                },
                { t: "point", at: [3, 3], label: "C", labelOffset: [0.4, 0.3] },
                {
                  t: "point",
                  at: [-1, 1],
                  label: "A′",
                  labelOffset: [-0.7, -0.4],
                },
                {
                  t: "point",
                  at: [-3, 1],
                  label: "B′",
                  labelOffset: [-0.8, -0.4],
                },
                {
                  t: "point",
                  at: [-3, 3],
                  label: "C′",
                  labelOffset: [-0.8, 0.3],
                },
                {
                  t: "label",
                  at: [-0.4, 5.3],
                  text: "reflection in the $y$-axis",
                  anchor: "middle",
                },
              ],
              caption:
                "Each point keeps the same $y$-coordinate; the $x$-coordinate changes sign.",
            },
          },
          {
            heading: "Rotation",
            body: "To describe or carry out a rotation you need the centre, the angle and the direction. About the origin, a $90^\\circ$ clockwise turn changes $(x,y)$ to $(y,-x)$ and a $90^\\circ$ anticlockwise turn changes $(x,y)$ to $(-y,x)$. A $180^\\circ$ turn changes $(x,y)$ to $(-x,-y)$. Tracing paper helps.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-6, 6] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [1, 2],
                    [3, 2],
                    [2, 4],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [-2, 1],
                    [-2, 3],
                    [-4, 2],
                  ],
                  fill: "none",
                  dashed: true,
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.4, -0.5],
                },
                {
                  t: "label",
                  at: [-3.2, 4.6],
                  text: "original",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-1.2, -5.3],
                  text: "$90^\\circ$ anticlockwise about $O$",
                  anchor: "middle",
                },
              ],
              caption:
                "A $90^\\circ$ anticlockwise turn about $O$ maps $(x,y)$ to $(-y,x)$.",
            },
          },
          {
            heading: "Enlargement",
            body: "An enlargement with scale factor $k$ and centre $C$ multiplies the distance of every point from $C$ by $k$. All lengths are multiplied by $k$ and angles stay the same. The area is multiplied by $k^2$. A scale factor between $0$ and $1$ makes the shape smaller.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-1, 6] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0.5, 0.5],
                    [2, 0.5],
                    [2, 1.5],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "polygon",
                  points: [
                    [1, 1],
                    [4, 1],
                    [4, 3],
                  ],
                  fill: "none",
                  dashed: true,
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "C",
                  labelOffset: [0.4, -0.5],
                },
                { t: "segment", from: [0, 0], to: [4, 3] },
                {
                  t: "label",
                  at: [3.4, 4.6],
                  text: "scale factor $k=2$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [1.4, -0.7],
                  text: "original",
                  anchor: "middle",
                },
                { t: "label", at: [2.9, 0.5], text: "image", anchor: "middle" },
              ],
              caption:
                "Each point moves to $k$ times its distance from $C$; area multiplies by $k^2$.",
            },
          },
        ],
        keyFormulas: [
          { name: "Reflection in the y-axis", statement: "$(x,y)\\to(-x,y)$" },
          {
            name: "Rotation 90 degrees clockwise about O",
            statement: "$(x,y)\\to(y,-x)$",
          },
          {
            name: "Area after enlargement",
            statement: "Area scale factor $=k^2$",
          },
        ],
        workedExample: {
          problem:
            "Point $P(4,1)$ is translated by $\\begin{pmatrix}-3\\\\5\\end{pmatrix}$. Find the image of $P$.",
          solution: "Add the vector to the coordinates: $(4-3,\\;1+5)=(1,6)$.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 6], y: [-3, 7] },
            grid: true,
            axes: true,
            elements: [
              { t: "point", at: [4, 1], label: "P", labelOffset: [0.5, -0.5] },
              { t: "point", at: [1, 6], label: "P′", labelOffset: [-0.6, 0.4] },
              { t: "segment", from: [4, 1], to: [1, 6], dashed: true },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.4, -0.5] },
              {
                t: "label",
                at: [2.4, 4.2],
                text: "$\\begin{pmatrix}-3\\\\5\\end{pmatrix}$",
                anchor: "middle",
              },
            ],
            caption: "Translation slides $P$ left $3$ and up $5$.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-transformations-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The point $A(3,2)$ is reflected in the $y$-axis. What are the coordinates of the image of $A$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(-3,-2)$" },
              { id: "b", text: "$(3,-2)$" },
              { id: "c", text: "$(2,3)$" },
              { id: "d", text: "$(-3,2)$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reflection",
                statement:
                  "Reflection in the $y$-axis changes the sign of the $x$-coordinate only.",
              },
            ],
            steps: [
              {
                reasoning: "Change the sign of the $x$-coordinate.",
                working: "(3,2)\\to(-3,2)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $(-3,2)$",
            commonErrors: [
              "Reflecting in the $x$-axis, giving $(3,-2)$.",
              "Swapping the coordinates (reflection in $y=x$).",
            ],
          },
        },
        {
          id: "edm8-u3-transformations-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "The point $B(2,1)$ is rotated $90^\\circ$ clockwise about the origin $O$. Write down the coordinates of the image of $B$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 1 },
              { label: "$y$-coordinate", answer: -2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rotation about the origin",
                statement:
                  "A $90^\\circ$ clockwise turn about $O$ maps $(x,y)$ to $(y,-x)$.",
              },
            ],
            steps: [
              {
                reasoning: "Apply $(x,y)\\to(y,-x)$ with $x=2$, $y=1$.",
                working: "(2,1)\\to(1,-2)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coordinates.",
                working: "(1,-2)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,-2)$",
            commonErrors: [
              "Turning anticlockwise, giving $(-1,2)$.",
              "Turning through $180^\\circ$, giving $(-2,-1)$.",
            ],
            examinerNote:
              "Award M1 for a correct rotation of $90^\\circ$ in either direction or the correct pattern, oe.",
          },
        },
        {
          id: "edm8-u3-transformations-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The point $P(3,2)$ is enlarged with scale factor $3$ about the centre of enlargement $(1,1)$. Work out the coordinates of the image of $P$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 7 },
              { label: "$y$-coordinate", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Enlargement",
                statement:
                  "Each point moves to $k$ times its distance from the centre, along the line from the centre through the point.",
              },
            ],
            steps: [
              {
                reasoning: "Find the vector from the centre to $P$.",
                working: "(3-1,\\;2-1)=(2,1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by the scale factor $3$.",
                working: "3\\times(2,1)=(6,3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add to the centre.",
                working: "(1+6,\\;1+3)=(7,4)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(7,4)$",
            commonErrors: [
              "Multiplying the coordinates of $P$ by $3$ and ignoring the centre, giving $(9,6)$.",
            ],
          },
        },
        {
          id: "edm8-u3-transformations-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Triangle $T$ has vertices $A(1,1)$, $B(3,1)$ and $C(3,4)$. It has a right angle at $B$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 6], y: [-1, 6] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "polygon",
                points: [
                  [1, 1],
                  [3, 1],
                  [3, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "point", at: [1, 1], label: "A", labelOffset: [-0.4, -0.4] },
              { t: "point", at: [3, 1], label: "B", labelOffset: [0.4, -0.4] },
              { t: "point", at: [3, 4], label: "C", labelOffset: [0.4, 0.4] },
              { t: "rightAngle", at: [3, 1], from: [1, 1], to: [3, 4] },
            ],
            caption: "Right angle at $B$: base $AB=2$, height $BC=3$.",
          },
          parts: [
            {
              label: "a",
              prompt:
                "$T$ is translated by $\\begin{pmatrix}-4\\\\2\\end{pmatrix}$. Write down the coordinates of the image of $C$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "$T$ is reflected in the $x$-axis. Write down the coordinates of the image of $C$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "$T$ is enlarged with scale factor $2$ about the origin. Write down the coordinates of the image of $C$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Work out the area of $T$ and the area of the enlarged triangle from part (c). Hence write down how many times larger the area is, and explain how this relates to the scale factor.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Translation",
                statement:
                  "A translation by $\\begin{pmatrix}a\\\\b\\end{pmatrix}$ adds $a$ to $x$ and $b$ to $y$.",
              },
              {
                kind: "property",
                name: "Enlargement and area",
                statement:
                  "Lengths multiply by $k$ and area multiplies by $k^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the vector to $C(3,4)$.",
                working: "(3-4,\\;4+2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the image.",
                working: "(-1,6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Reflection in the $x$-axis changes the sign of $y$.",
                working: "(3,4)\\to(3,-4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the image.",
                working: "(3,-4)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Multiply each coordinate by $2$ (centre is the origin).",
                working: "(2\\times3,\\;2\\times4)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the image.",
                working: "(6,8)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "$T$ has base $AB=2$ and height $BC=3$.",
                working: "\\tfrac12\\times2\\times3=3",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "The enlarged triangle has base $4$ and height $6$.",
                working: "\\tfrac12\\times4\\times6=12",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Compare the areas.",
                working: "12\\div3=4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The area is multiplied by $4=2^2$, the square of the scale factor.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $(-1,6)$ (b) $(3,-4)$ (c) $(6,8)$ (d) areas $3$ and $12$, so $4$ times larger $=2^2$",
            commonErrors: [
              "Subtracting the vector instead of adding.",
              "Saying the area is multiplied by $2$.",
            ],
          },
        },
        {
          id: "edm8-u3-transformations-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The point $D(-2,3)$ is reflected in the $x$-axis. What are the coordinates of the image of $D$?",
          figure: {
            kind: "geometry",
            view: { x: [-4, 4], y: [-5, 5] },
            grid: true,
            axes: true,
            elements: [
              { t: "point", at: [-2, 3], label: "D", labelOffset: [-0.5, 0.4] },
              {
                t: "point",
                at: [-2, -3],
                label: "D′",
                labelOffset: [-0.6, -0.5],
              },
              { t: "segment", from: [-2, 3], to: [-2, -3], dashed: true },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.4, -0.5] },
            ],
            caption: "Reflection in the $x$-axis flips the sign of $y$ only.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(2,3)$" },
              { id: "b", text: "$(-2,-3)$" },
              { id: "c", text: "$(2,-3)$" },
              { id: "d", text: "$(-3,-2)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Reflection in the x-axis",
                statement: "$(x,y)\\to(x,-y)$",
              },
            ],
            steps: [
              {
                reasoning: "Change the sign of the $y$-coordinate.",
                working: "(-2,3)\\to(-2,-3)",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $(-2,-3)$",
            commonErrors: [
              "Changing both signs (reflection in the origin).",
              "Swapping coordinates (reflection in $y=x$).",
            ],
          },
        },
        {
          id: "edm8-u3-transformations-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "The point $E(1,-4)$ is enlarged with scale factor $2$ about the centre of enlargement $C(1,-1)$. Work out the coordinates of the image of $E$.",
          figure: {
            kind: "geometry",
            view: { x: [-5, 6], y: [-7, 3] },
            grid: true,
            axes: true,
            elements: [
              { t: "point", at: [1, -1], label: "C", labelOffset: [0.5, 0.4] },
              { t: "point", at: [1, -4], label: "E", labelOffset: [0.5, -0.5] },
              {
                t: "point",
                at: [1, -7],
                label: "E′",
                labelOffset: [0.6, -0.5],
              },
              { t: "segment", from: [1, -1], to: [1, -4] },
              { t: "segment", from: [1, -4], to: [1, -7] },
            ],
            caption:
              "The centre $C$ is directly above $E$; the image is twice as far from $C$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "$x$-coordinate", answer: 1 },
              { label: "$y$-coordinate", answer: -7 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Enlargement",
                statement:
                  "Each point moves to $k$ times its distance from the centre.",
              },
            ],
            steps: [
              {
                reasoning: "Vector from $C$ to $E$.",
                working: "(1-1,\\;-4-(-1))=(0,-3)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Multiply by the scale factor $2$.",
                working: "2\\times(0,-3)=(0,-6)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add to the centre.",
                working: "(1+0,\\;-1-6)=(1,-7)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(1,-7)$",
            commonErrors: [
              "Multiplying the coordinates of $E$ by $2$ and ignoring the centre, giving $(2,-8)$.",
            ],
          },
        },
      ],
    },
    {
      id: "edm8-u3-bearings-scale-constructions",
      title: "Bearings, scale drawings and constructions",
      skill:
        "Use bearings and scales, and describe the standard ruler-and-compass constructions.",
      lesson: {
        sections: [
          {
            heading: "Bearings",
            body: "A bearing is an angle measured clockwise from north and always written with three figures, such as $045^\\circ$ or $270^\\circ$. To find the bearing of B from A, stand at A, face north and turn clockwise until you face B. The back bearing is found by adding or subtracting $180^\\circ$: if B is on a bearing of $070^\\circ$ from A, then A is on a bearing of $250^\\circ$ from B.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 7], y: [-5.5, 6] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "point",
                  at: [0, 0],
                  label: "A",
                  labelOffset: [-0.5, -0.5],
                },
                { t: "point", at: [4, 3], label: "B", labelOffset: [0.5, 0.4] },
                { t: "segment", from: [0, 0], to: [4, 3], dashed: true },
                { t: "ray", from: [0, 0], to: [0, 5], label: "N" },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [0, 5],
                  to: [4, 3],
                  label: "$070^\\circ$",
                },
                {
                  t: "label",
                  at: [3.6, -1.2],
                  text: "clockwise from north",
                  anchor: "middle",
                },
              ],
              caption:
                "The bearing of $B$ from $A$ is measured clockwise from the north line at $A$.",
            },
          },
          {
            heading: "Scale drawings",
            body: "A scale such as $1:50\\,000$ means $1$ cm on the map represents $50\\,000$ cm in real life, which is $0.5$ km. To find a real distance multiply the map distance by the scale; to draw, divide the real distance by the scale. Convert units carefully: $100\\,000$ cm $=1$ km.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Scale $1:50\\,000$",
                  columns: ["On the map", "In real life"],
                  rows: [
                    ["$1$ cm", "$50\\,000$ cm $=0.5$ km"],
                    ["$4.2$ cm", "$2.1$ km"],
                    ["$10$ cm", "$5$ km"],
                  ],
                  strongRows: [1],
                },
              ],
              caption: "Real distance $=$ map distance $\\times$ scale.",
            },
          },
          {
            heading: "Constructions",
            body: "Use a pair of compasses and a ruler, and leave your construction arcs showing. To construct the perpendicular bisector of $AB$, draw arcs of the same radius (more than half of $AB$) from $A$ and from $B$, then join the two crossing points. To bisect an angle, draw an arc across both arms from the vertex, draw equal arcs from those two points, then join the vertex to where the arcs cross.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-5.5, 5.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [-4, 0], to: [4, 0] },
                { t: "point", at: [-4, 0], label: "A", labelOffset: [0, -0.5] },
                { t: "point", at: [4, 0], label: "B", labelOffset: [0, -0.5] },
                {
                  t: "point",
                  at: [0, 0],
                  label: "M",
                  labelOffset: [0.4, -0.5],
                },
                { t: "circle", center: [-4, 0], r: 5.4, dashed: true },
                { t: "circle", center: [4, 0], r: 5.4, dashed: true },
                { t: "segment", from: [0, -5], to: [0, 5], dashed: true },
                { t: "rightAngle", at: [0, 0], from: [-4, 0], to: [0, 5] },
                {
                  t: "label",
                  at: [0, 6],
                  text: "perpendicular bisector of $AB$",
                  anchor: "middle",
                },
              ],
              caption:
                "Equal arcs from $A$ and $B$ cross at two points; joining them gives the perpendicular bisector.",
            },
          },
        ],
        keyFormulas: [
          { name: "Back bearing", statement: "Add or subtract $180^\\circ$" },
          {
            name: "Real distance",
            statement: "Real distance $=$ map distance $\\times$ scale",
          },
        ],
        workedExample: {
          problem:
            "A map has scale $1:50\\,000$. Two villages are $4.2$ cm apart on the map. Work out the real distance in km.",
          solution: "$4.2\\times50\\,000=210\\,000$ cm $=2100$ m $=2.1$ km.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 7], y: [-2.5, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 0],
                label: "village $A$",
                labelOffset: [-0.8, -0.5],
              },
              {
                t: "point",
                at: [4.2, 0],
                label: "village $B$",
                labelOffset: [0.4, -0.6],
              },
              { t: "segment", from: [0, 0], to: [4.2, 0] },
              {
                t: "label",
                at: [2.1, 0.7],
                text: "$4.2$ cm on the map",
                anchor: "middle",
              },
              {
                t: "label",
                at: [2.1, -1.6],
                text: "scale $1:50\\,000$",
                anchor: "middle",
              },
            ],
            caption: "Real distance $=4.2\\times50\\,000$ cm.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-bearings-scale-constructions-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bearing of $B$ from $A$ is $070^\\circ$. What is the bearing of $A$ from $B$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$290^\\circ$" },
              { id: "b", text: "$110^\\circ$" },
              { id: "c", text: "$070^\\circ$" },
              { id: "d", text: "$250^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Back bearing",
                statement: "The back bearing differs by $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Add $180^\\circ$ to $70^\\circ$.",
                working: "70+180=250",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $250^\\circ$",
            commonErrors: [
              "Subtracting from $180^\\circ$, giving $110^\\circ$.",
              "Subtracting from $360^\\circ$, giving $290^\\circ$.",
            ],
          },
        },
        {
          id: "edm8-u3-bearings-scale-constructions-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A map has a scale of $1:50\\,000$. A lake is $3.4$ cm long on the map. Work out the real length of the lake in km.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Real length",
                answer: 1.7,
                tolerance: 0.01,
                unit: "km",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Scale",
                statement:
                  "$1$ cm on the map represents $50\\,000$ cm in real life.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by the scale.",
                working: "3.4\\times50000=170000\\text{ cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to km: $100\\,000$ cm $=1$ km.",
                working: "1.7\\text{ km}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.7$ km",
            commonErrors: [
              "Dividing by $100$ and $1000$ instead of $100\\,000$.",
              "Dividing by the scale instead of multiplying.",
            ],
          },
        },
        {
          id: "edm8-u3-bearings-scale-constructions-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ship sails $8$ km due east and then $6$ km due south. Work out (i) the distance of the ship from its starting point and (ii) the bearing of the ship from its starting point. Give the bearing to 1 decimal place.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 10], y: [-8, 3] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 0],
                label: "Start",
                labelOffset: [-1.4, 0.5],
              },
              {
                t: "point",
                at: [8, 0],
                label: "after east leg",
                labelOffset: [0, -0.6],
              },
              {
                t: "point",
                at: [8, -6],
                label: "Ship",
                labelOffset: [0.5, -0.6],
              },
              { t: "segment", from: [0, 0], to: [8, 0] },
              { t: "segment", from: [8, 0], to: [8, -6] },
              { t: "segment", from: [0, 0], to: [8, -6], dashed: true },
              { t: "ray", from: [0, 0], to: [0, 2], label: "N" },
              { t: "rightAngle", at: [8, 0], from: [0, 0], to: [8, -6] },
              { t: "label", at: [4, 0.6], text: "$8$ km", anchor: "middle" },
              { t: "label", at: [8.9, -3], text: "$6$ km", anchor: "middle" },
            ],
            caption:
              "The ship's final position is due south-east of the start.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(i) Distance (km)", answer: 10 },
              {
                label: "(ii) Bearing (degrees)",
                answer: 126.9,
                tolerance: 0.1,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras' theorem",
                statement: "$a^2+b^2=c^2$ in a right-angled triangle.",
              },
              {
                kind: "principle",
                name: "Bearings",
                statement: "Bearings are measured clockwise from north.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Use Pythagoras' theorem for the straight-line distance.",
                working: "\\sqrt{8^2+6^2}=\\sqrt{100}=10\\text{ km}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find the angle south of east using $\\tan$.",
                working:
                  "\\tan^{-1}\\!\\left(\\tfrac{6}{8}\\right)=36.87^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The bearing is $90^\\circ$ (east) plus this angle turned towards south.",
                working: "90+36.87",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Round.",
                working: "126.9^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(i) $10$ km (ii) $126.9^\\circ$ (written $126.9^\\circ$)",
            commonErrors: [
              "Giving the angle $36.9^\\circ$ without adding $90^\\circ$.",
              "Using $\\tan^{-1}(8/6)$.",
            ],
          },
        },
        {
          id: "edm8-u3-bearings-scale-constructions-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A boat leaves harbour $A$ and sails $15$ km due east to buoy $B$. It then sails $20$ km due north to a lighthouse $C$. Angle $ABC$ is a right angle.",
          parts: [
            {
              label: "a",
              prompt: "Work out the direct distance $AC$ in km.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Work out the bearing of $C$ from $A$, correct to 1 decimal place.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Work out the bearing of $A$ from $C$, correct to 1 decimal place.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Anna makes a scale drawing using the scale $1$ cm to $5$ km. Work out the lengths, in cm, of $AB$ and $BC$ on her drawing.",
              marks: 2,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $AC$ (km)", answer: 25 },
              {
                label: "(b) Bearing of $C$ from $A$ (degrees)",
                answer: 36.9,
                tolerance: 0.1,
              },
              {
                label: "(c) Bearing of $A$ from $C$ (degrees)",
                answer: 216.9,
                tolerance: 0.1,
              },
              { label: "(d) $AB$ on drawing (cm)", answer: 3 },
              { label: "(d) $BC$ on drawing (cm)", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras' theorem",
                statement: "$AC^2=AB^2+BC^2$",
              },
              {
                kind: "principle",
                name: "Bearings",
                statement:
                  "Measured clockwise from north; back bearing differs by $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Use Pythagoras' theorem.",
                working: "AC^2=15^2+20^2=225+400=625",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Take the square root.",
                working: "AC=25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State the unit.",
                working: "25\\text{ km}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "The angle at $A$ between east and $AC$ is found with tan: $\\tan^{-1}(20/15)=53.13^\\circ$.",
                working:
                  "\\tan^{-1}\\!\\left(\\tfrac{20}{15}\\right)=53.13^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "North is $90^\\circ$ anticlockwise from east, so the bearing is $90^\\circ$ minus this angle.",
                working: "90-53.13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Round.",
                working: "36.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add $180^\\circ$ to the bearing from $A$ to $C$.",
                working: "36.87+180",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Round.",
                working: "216.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Divide the real distance by $5$.",
                working: "15\\div5=3\\text{ cm}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "Same for $BC$.",
                working: "20\\div5=4\\text{ cm}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $25$ km (b) $036.9^\\circ$ (c) $216.9^\\circ$ (d) $AB=3$ cm, $BC=4$ cm",
            commonErrors: [
              "Using $53.1^\\circ$ as the bearing.",
              "Subtracting $180^\\circ$ for part (c), giving a negative value.",
            ],
          },
        },
        {
          id: "edm8-u3-bearings-scale-constructions-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The bearing of $B$ from $A$ is $215^\\circ$. What is the bearing of $A$ from $B$?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 7], y: [-6, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 0],
                label: "$A$",
                labelOffset: [-0.5, -0.5],
              },
              {
                t: "point",
                at: [5, -3],
                label: "$B$",
                labelOffset: [0.5, -0.5],
              },
              { t: "segment", from: [0, 0], to: [5, -3], dashed: true },
              { t: "ray", from: [0, 0], to: [0, 5], label: "N" },
              {
                t: "angle",
                at: [0, 0],
                from: [0, 5],
                to: [5, -3],
                label: "$215^\\circ$",
              },
              { t: "ray", from: [5, -3], to: [5, 1.6], label: "N" },
              {
                t: "label",
                at: [3, -5.4],
                text: "back bearing $=215^\\circ-180^\\circ$",
                anchor: "middle",
              },
            ],
            caption: "The back bearing is measured from the north line at $B$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$035^\\circ$" },
              { id: "b", text: "$145^\\circ$" },
              { id: "c", text: "$215^\\circ$" },
              { id: "d", text: "$325^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Back bearing",
                statement:
                  "The bearing of $A$ from $B$ differs by $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract $180^\\circ$ from $215^\\circ$.",
                working: "215-180=35",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $035^\\circ$",
            commonErrors: [
              "Adding $180^\\circ$, giving $395^\\circ$ then $035^\\circ$ incorrectly reversed.",
              "Forgetting the three-figure form.",
            ],
          },
        },
        {
          id: "edm8-u3-bearings-scale-constructions-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A map has a scale of $1:25\\,000$. On the map, the distance between two towns is $6$ cm. Work out (i) the real distance between the towns in km and (ii) the distance between the towns on a second map with scale $1:100\\,000$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Map comparison",
                columns: ["Scale", "Map distance", "Real distance"],
                rows: [
                  ["$1:25\\,000$", "$6$ cm", "$1.5$ km"],
                  ["$1:100\\,000$", "? cm", "$1.5$ km"],
                ],
                strongRows: [0],
              },
            ],
            caption: "$1$ cm on a $1:100\\,000$ map is $1$ km.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "(i) Real distance (km)", answer: 1.5 },
              { label: "(ii) Map distance on second map (cm)", answer: 1.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Scale",
                statement: "Real $=$ map $\\times$ scale; draw by dividing.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by the first scale.",
                working: "6\\times25\\,000=150\\,000\\text{ cm}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to km.",
                working: "$1.5$ km",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Divide the real distance by $100\\,000$ cm per cm on the new map.",
                working: "$150\\,000\\div100\\,000=1.5$ cm",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(i) $1.5$ km (ii) $1.5$ cm",
            commonErrors: [
              "Multiplying by $100\\,000$ when converting cm to km.",
              "Dividing by $25\\,000$ instead of $100\\,000$ for the second map.",
            ],
          },
        },
      ],
    },
  ],
};

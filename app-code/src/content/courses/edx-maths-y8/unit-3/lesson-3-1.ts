import type { Lesson } from "../../../types.ts";

export const lesson31: Lesson = {
  id: "edm8-u3-lesson-3-1",
  code: "3-1",
  title: "Angles",
  goal: "I CAN use angle facts, parallel line rules and polygon angle sums to find missing angles and give reasons.",
  standards: ["Y8 Geometry and Measures"],
  vocabulary: [
    {
      term: "Alternate angles",
      definition:
        "Equal angles on opposite sides of a transversal, between two parallel lines (they form a Z shape).",
    },
    {
      term: "Corresponding angles",
      definition:
        "Equal angles in matching positions where a transversal crosses two parallel lines (they form an F shape).",
    },
    {
      term: "Co-interior angles",
      definition:
        "Angles between two parallel lines on the same side of a transversal; they add up to $180^\\circ$ (a C or U shape).",
    },
    {
      term: "Vertically opposite angles",
      definition:
        "The equal angles opposite each other where two straight lines cross.",
    },
    {
      term: "Interior angle",
      definition: "An angle inside a polygon at one of its vertices.",
    },
    {
      term: "Exterior angle",
      definition:
        "The angle between one side of a polygon and the extension of the adjacent side; interior + exterior = $180^\\circ$.",
    },
    {
      term: "Regular polygon",
      definition: "A polygon with all sides equal and all angles equal.",
    },
  ],
  concepts: [
    {
      id: "edm8-u3-angle-facts-parallel",
      title: "Angle facts and parallel lines",
      skill:
        "Use angle facts and the rules for parallel lines to find missing angles, giving reasons.",
      lesson: {
        sections: [
          {
            heading: "Basic angle facts",
            body: "Angles on a straight line add up to $180^\\circ$. Angles around a point add up to $360^\\circ$. Angles in a triangle add up to $180^\\circ$. Vertically opposite angles are equal. An exterior angle of a triangle equals the sum of the two opposite interior angles.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 8], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [0, 0],
                    [6, 0],
                    [1.5, 3.8],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [6, 0],
                  to: [1.5, 3.8],
                  radius: 0.8,
                  label: "$a$",
                },
                {
                  t: "angle",
                  at: [6, 0],
                  from: [0, 0],
                  to: [1.5, 3.8],
                  radius: 0.8,
                  label: "$b$",
                },
                {
                  t: "angle",
                  at: [1.5, 3.8],
                  from: [0, 0],
                  to: [6, 0],
                  radius: 0.8,
                  label: "$c$",
                },
                {
                  t: "label",
                  at: [3, -0.9],
                  text: "$a+b+c=180^\\circ$",
                  anchor: "middle",
                },
              ],
              caption:
                "The three interior angles of any triangle sum to $180^\\circ$.",
            },
          },
          {
            heading: "Parallel lines",
            body: "When a straight line (a transversal) crosses two parallel lines, three rules apply: alternate angles are equal, corresponding angles are equal, and co-interior angles add up to $180^\\circ$. In an exam, always write the reason next to each angle you find, for example 'alternate angles'.",
            figure: {
              kind: "geometry",
              view: { x: [-6, 6], y: [-1.5, 5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "line",
                  through: [
                    [-5, 3.5],
                    [5, 3.5],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [-5, 0.5],
                    [5, 0.5],
                  ],
                },
                {
                  t: "line",
                  through: [
                    [-4, -1],
                    [4, 5],
                  ],
                },
                {
                  t: "parallels",
                  on: [
                    [-5, 3.5],
                    [5, 3.5],
                  ],
                },
                {
                  t: "parallels",
                  on: [
                    [-5, 0.5],
                    [5, 0.5],
                  ],
                },
                {
                  t: "label",
                  at: [-5.2, 4.1],
                  text: "parallel",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-5.2, 1.1],
                  text: "parallel",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [4.6, 4.8],
                  text: "transversal",
                  anchor: "middle",
                },
                {
                  t: "angle",
                  at: [2, 3.5],
                  from: [-5, 3.5],
                  to: [-4, -1],
                  radius: 0.7,
                  label: "a",
                },
                {
                  t: "angle",
                  at: [-2, 0.5],
                  from: [5, 0.5],
                  to: [4, 5],
                  radius: 0.7,
                  label: "a",
                },
                {
                  t: "angle",
                  at: [-2, 0.5],
                  from: [-5, 0.5],
                  to: [4, 5],
                  radius: 0.7,
                  label: "b",
                },
              ],
              caption:
                "The two $a$ angles are alternate angles (equal); $a$ and $b$ are co-interior, so $a+b=180^\\circ$.",
            },
          },
          {
            heading: "Setting up equations",
            body: "Sometimes angles are written as expressions such as $3x+20$. Use the correct angle rule to write an equation, solve it, and then substitute back to find the angle. Check by making sure both angles agree.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Solving an angle equation",
                  columns: ["Step", "Working"],
                  rows: [
                    ["Angle rule", "$3x+20=5x-30$ (alternate angles)"],
                    ["Collect terms", "$50=2x$"],
                    ["Solve", "$x=25$"],
                    ["Substitute", "$3(25)+20=95^\\circ$"],
                  ],
                  strongRows: [3],
                },
              ],
              caption:
                "Always substitute back to find the actual angle, not just $x$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Straight line",
            statement: "Angles on a straight line sum to $180^\\circ$",
          },
          {
            name: "Triangle",
            statement: "Angles in a triangle sum to $180^\\circ$",
          },
          {
            name: "Parallel lines",
            statement:
              "Alternate = equal, corresponding = equal, co-interior sum to $180^\\circ$",
          },
        ],
        workedExample: {
          problem:
            "Two parallel lines are crossed by a transversal. One angle is $65^\\circ$. A co-interior angle is $y$. Work out $y$.",
          solution:
            "Co-interior angles add up to $180^\\circ$, so $y=180-65=115^\\circ$.",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-1.5, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-5, 3.5],
                  [5, 3.5],
                ],
              },
              {
                t: "line",
                through: [
                  [-5, 0.5],
                  [5, 0.5],
                ],
              },
              {
                t: "line",
                through: [
                  [-4, -1],
                  [4, 5],
                ],
              },
              {
                t: "parallels",
                on: [
                  [-5, 3.5],
                  [5, 3.5],
                ],
              },
              {
                t: "parallels",
                on: [
                  [-5, 0.5],
                  [5, 0.5],
                ],
              },
              {
                t: "angle",
                at: [2, 3.5],
                from: [-5, 3.5],
                to: [-4, -1],
                radius: 0.7,
                label: "$65^\\circ$",
              },
              {
                t: "angle",
                at: [-2, 0.5],
                from: [-5, 0.5],
                to: [4, 5],
                radius: 0.7,
                label: "$y$",
              },
            ],
            caption:
              "The marked angles are co-interior: they lie between the parallels on the same side of the transversal.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-angle-facts-parallel-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Two angles lie on a straight line. One angle is $118^\\circ$. Work out the other angle.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$72^\\circ$" },
              { id: "b", text: "$242^\\circ$" },
              { id: "c", text: "$62^\\circ$" },
              { id: "d", text: "$52^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Angles on a straight line",
                statement: "Angles on a straight line add up to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the known angle from $180^\\circ$.",
                working: "180-118=62",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $62^\\circ$",
            commonErrors: [
              "Subtracting from $360^\\circ$ giving $242^\\circ$.",
              "Arithmetic slips in $180-118$.",
            ],
          },
        },
        {
          id: "edm8-u3-angle-facts-parallel-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "In triangle $PQR$, angle $P=52^\\circ$ and angle $Q=74^\\circ$. The side $QR$ is extended to a point $S$ so that $QRS$ is a straight line. Work out the size of angle $PRS$.",
          response: {
            type: "numeric",
            parts: [{ label: "Angle $PRS$", answer: 126, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Angles in a triangle",
                statement: "Angles in a triangle add up to $180^\\circ$.",
              },
              {
                kind: "law",
                name: "Angles on a straight line",
                statement: "Angles on a straight line add up to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find the interior angle at $R$ using the angle sum of a triangle.",
                working: "\\angle PRQ = 180-52-74 = 54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Angle $PRS$ is on a straight line with angle $PRQ$.",
                working: "\\angle PRS = 180-54",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "126^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$126^\\circ$",
            commonErrors: [
              "Giving $54^\\circ$, the interior angle, instead of the exterior angle.",
              "Not using the fact that an exterior angle equals $52+74$.",
            ],
            examinerNote:
              "Award full marks for $52+74=126$ using the exterior angle property (oe).",
          },
        },
        {
          id: "edm8-u3-angle-facts-parallel-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The lines $AB$ and $CD$ are parallel. A straight line crosses $AB$ at $G$ and $CD$ at $H$, with $G$ above $H$. Angle $AGH$ lies below $AB$ and to the left of the crossing line, and measures $(3x+20)^\\circ$. Angle $GHD$ lies above $CD$ and to the right of the crossing line, and measures $(5x-30)^\\circ$. These two angles are alternate angles.\n\nWork out the value of $x$ and the size of angle $AGH$.",
          response: {
            type: "numeric",
            parts: [
              { label: "Value of $x$", answer: 25 },
              { label: "Angle $AGH$", answer: 95, unit: "degrees" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Alternate angles",
                statement: "Alternate angles between parallel lines are equal.",
              },
            ],
            steps: [
              {
                reasoning: "Alternate angles are equal, so form an equation.",
                working: "3x+20=5x-30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collect terms: $50=2x$.",
                working: "x=25",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute back into one expression.",
                working: "3(25)+20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check with the other expression: $5(25)-30=95$.",
                working: "95^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=25$, angle $AGH=95^\\circ$",
            commonErrors: [
              "Using $180^\\circ$ as if the angles were co-interior.",
              "Solving for $x$ but not substituting to find the angle.",
            ],
          },
        },
        {
          id: "edm8-u3-angle-facts-parallel-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Triangle $ABC$ is isosceles with $AB=AC$ and angle $BAC=40^\\circ$. A straight line $DAE$ is drawn through $A$ parallel to $BC$, with $D$ on the same side as $B$ and $E$ on the same side as $C$.",
          parts: [
            {
              label: "a",
              prompt: "Work out the size of angle $ABC$.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write down the size of angle $DAB$. Give a reason for your answer.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Show that angle $DAB$ + angle $BAC$ + angle $CAE = 180^\\circ$, and explain how this proves that the angles in any triangle add up to $180^\\circ$.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Isosceles triangle",
                statement:
                  "The base angles of an isosceles triangle are equal.",
              },
              {
                kind: "law",
                name: "Alternate angles",
                statement: "Alternate angles between parallel lines are equal.",
              },
              {
                kind: "law",
                name: "Angles on a straight line",
                statement: "Angles on a straight line add up to $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Base angles are equal, so share out the remaining $140^\\circ$.",
                working: "(180-40)\\div 2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "70^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$DAB$ and $ABC$ are alternate angles between parallel lines $DE$ and $BC$.",
                working: "70^\\circ",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "The reason must be stated: alternate angles are equal.",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning:
                  "Angle $CAE=70^\\circ$ by alternate angles with angle $ACB=70^\\circ$.",
                working: "\\angle CAE = 70",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Add the three angles at $A$.",
                working: "70+40+70",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "They make a straight line, so the total is $180^\\circ$.",
                working: "=180",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Angles $DAB$ and $CAE$ equal the other two angles of the triangle (alternate angles), so the three angles of any triangle fill a straight line and sum to $180^\\circ$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) $70^\\circ$ (b) $70^\\circ$, alternate angles (c) $70+40+70=180^\\circ$, angles on a straight line",
            commonErrors: [
              "Calculating $180-40=140$ and forgetting to halve.",
              "Stating the angle without a reason.",
            ],
          },
        },
        {
          id: "edm8-u3-angle-facts-parallel-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The diagram shows two parallel lines crossed by a transversal. What is the size of the angle marked $?$?",
          figure: {
            kind: "geometry",
            view: { x: [-6, 6], y: [-1.5, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "line",
                through: [
                  [-5, 3.5],
                  [5, 3.5],
                ],
              },
              {
                t: "line",
                through: [
                  [-5, 0.5],
                  [5, 0.5],
                ],
              },
              {
                t: "line",
                through: [
                  [-4, -1],
                  [4, 5],
                ],
              },
              {
                t: "parallels",
                on: [
                  [-5, 3.5],
                  [5, 3.5],
                ],
              },
              {
                t: "parallels",
                on: [
                  [-5, 0.5],
                  [5, 0.5],
                ],
              },
              {
                t: "angle",
                at: [2, 3.5],
                from: [-5, 3.5],
                to: [-4, -1],
                radius: 0.7,
                label: "$48^\\circ$",
              },
              {
                t: "angle",
                at: [-2, 0.5],
                from: [5, 0.5],
                to: [4, 5],
                radius: 0.7,
                label: "$?$",
              },
            ],
            caption:
              "The marked angles are alternate angles between the parallel lines.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$48^\\circ$" },
              { id: "b", text: "$132^\\circ$" },
              { id: "c", text: "$42^\\circ$" },
              { id: "d", text: "$96^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Alternate angles",
                statement: "Alternate angles between parallel lines are equal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The marked angles are alternate angles, so they are equal: $?=48^\\circ$.",
                working: "48^\\circ",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $48^\\circ$",
            commonErrors: [
              "Subtracting from $180^\\circ$ to get $132^\\circ$ — that is the co-interior angle, not the alternate angle.",
            ],
          },
        },
        {
          id: "edm8-u3-angle-facts-parallel-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In the triangle shown, two angles are $35^\\circ$ and $72^\\circ$. Work out the size of the third angle.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-1.5, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [6, 0],
                  [1.5, 3.8],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [6, 0],
                to: [1.5, 3.8],
                radius: 0.8,
                label: "$35^\\circ$",
              },
              {
                t: "angle",
                at: [6, 0],
                from: [0, 0],
                to: [1.5, 3.8],
                radius: 0.8,
                label: "$72^\\circ$",
              },
              {
                t: "angle",
                at: [1.5, 3.8],
                from: [0, 0],
                to: [6, 0],
                radius: 0.8,
                label: "$?$",
              },
            ],
            caption: "Angles in a triangle sum to $180^\\circ$.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Third angle", answer: 73, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Angles in a triangle",
                statement: "Angles in a triangle sum to $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the two known angles from $180^\\circ$.",
                working: "180-35-72",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "73^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$73^\\circ$",
            commonErrors: [
              "Adding the two angles to get 107 and stopping.",
              "Subtracting only one angle.",
            ],
          },
        },
      ],
    },
    {
      id: "edm8-u3-polygon-angles",
      title: "Interior and exterior angles of polygons",
      skill:
        "Calculate interior and exterior angles of regular and irregular polygons.",
      lesson: {
        sections: [
          {
            heading: "Sum of interior angles",
            body: "A polygon with $n$ sides can be split into $n-2$ triangles from one vertex, so the interior angles add up to $(n-2)\\times 180^\\circ$. For example, a hexagon ($n=6$) has angle sum $4\\times180=720^\\circ$.",
            figure: {
              kind: "geometry",
              view: { x: [-4.5, 4.5], y: [-3.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [3, 0],
                    [1.5, 2.6],
                    [-1.5, 2.6],
                    [-3, 0],
                    [-1.5, -2.6],
                    [1.5, -2.6],
                  ],
                  fill: "url(#g-blue)",
                  dashed: true,
                },
                { t: "segment", from: [3, 0], to: [-1.5, 2.6] },
                { t: "segment", from: [3, 0], to: [-3, 0] },
                { t: "segment", from: [3, 0], to: [-1.5, -2.6] },
                {
                  t: "label",
                  at: [0, 3.4],
                  text: "hexagon split into $6-2=4$ triangles",
                  anchor: "middle",
                },
              ],
              caption:
                "A hexagon divides into 4 triangles, so its interior angles sum to $4\\times180^\\circ=720^\\circ$.",
            },
          },
          {
            heading: "Exterior angles",
            body: "The exterior angles of any polygon add up to $360^\\circ$. At each vertex, interior angle + exterior angle = $180^\\circ$. For a regular polygon with $n$ sides, each exterior angle is $360^\\circ\\div n$.",
            figure: {
              kind: "geometry",
              view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [2.85, 0.93],
                    [0, 3],
                    [-2.85, 0.93],
                    [-1.76, -2.43],
                    [1.76, -2.43],
                  ],
                  fill: "url(#g-green)",
                },
                { t: "segment", from: [1.76, -2.43], to: [3.6, -2.43] },
                {
                  t: "angle",
                  at: [1.76, -2.43],
                  from: [3.6, -2.43],
                  to: [2.85, 0.93],
                  radius: 0.7,
                  label: "ext.",
                },
                {
                  t: "label",
                  at: [0, -4],
                  text: "each exterior angle $=\\frac{360^\\circ}{n}$",
                  anchor: "middle",
                },
              ],
              caption:
                "Regular pentagon: each exterior angle is $360^\\circ\\div5=72^\\circ$; each interior angle is $180^\\circ-72^\\circ=108^\\circ$.",
            },
          },
          {
            heading: "Working backwards",
            body: "If you know the exterior angle of a regular polygon you can find $n$ using $n=360\\div\\text{exterior angle}$. The answer must be a whole number. For an interior angle, first subtract it from $180^\\circ$ to get the exterior angle.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Working backwards from an angle",
                  columns: ["Given", "Step", "Result"],
                  rows: [
                    [
                      "Exterior $=72^\\circ$",
                      "$n=360\\div72$",
                      "$n=5$ (pentagon)",
                    ],
                    [
                      "Interior $=108^\\circ$",
                      "$180-108=72$, then $360\\div72$",
                      "$n=5$",
                    ],
                    [
                      "Interior $=156^\\circ$",
                      "$180-156=24$, then $360\\div24$",
                      "$n=15$",
                    ],
                  ],
                  strongRows: [0, 2],
                },
              ],
              caption: "The number of sides must come out as a whole number.",
            },
          },
        ],
        keyFormulas: [
          { name: "Interior angle sum", statement: "$(n-2)\\times180^\\circ$" },
          {
            name: "Exterior angle of regular polygon",
            statement: "$\\dfrac{360^\\circ}{n}$",
          },
        ],
        workedExample: {
          problem:
            "Work out the size of each interior angle of a regular pentagon.",
          solution:
            "Exterior angle $=360\\div5=72^\\circ$. Interior angle $=180-72=108^\\circ$. Check: $3\\times180\\div5=108^\\circ$.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-4.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [2.85, 0.93],
                  [0, 3],
                  [-2.85, 0.93],
                  [-1.76, -2.43],
                  [1.76, -2.43],
                ],
                fill: "url(#g-green)",
              },
              { t: "segment", from: [1.76, -2.43], to: [3.6, -2.43] },
              {
                t: "angle",
                at: [1.76, -2.43],
                from: [3.6, -2.43],
                to: [2.85, 0.93],
                radius: 0.7,
                label: "$72^\\circ$",
              },
              {
                t: "label",
                at: [0, -4],
                text: "regular pentagon ($n=5$)",
                anchor: "middle",
              },
            ],
            caption:
              "Exterior $=360^\\circ\\div5=72^\\circ$; interior $=180^\\circ-72^\\circ=108^\\circ$.",
          },
        },
      },
      questions: [
        {
          id: "edm8-u3-polygon-angles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the sum of the interior angles of a hexagon?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$630^\\circ$" },
              { id: "b", text: "$540^\\circ$" },
              { id: "c", text: "$720^\\circ$" },
              { id: "d", text: "$360^\\circ$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
            ],
            steps: [
              {
                reasoning: "A hexagon has $6$ sides.",
                working: "(6-2)\\times180=720",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $720^\\circ$",
            commonErrors: [
              "Using $n-1$ triangles giving $900^\\circ$ or using a pentagon's $540^\\circ$.",
              "Using the exterior angle sum $360^\\circ$.",
            ],
          },
        },
        {
          id: "edm8-u3-polygon-angles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Work out the size of one interior angle of a regular octagon.",
          response: {
            type: "numeric",
            parts: [{ label: "Interior angle", answer: 135, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angles",
                statement:
                  "Exterior angles of a polygon sum to $360^\\circ$; interior + exterior = $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each exterior angle of a regular octagon is $360\\div8$.",
                working: "360\\div 8=45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interior angle $=180-45$.",
                working: "135^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$135^\\circ$",
            commonErrors: ["Stopping at $45^\\circ$, the exterior angle."],
            examinerNote: "Accept $6\\times180\\div8=135$ (oe).",
          },
        },
        {
          id: "edm8-u3-polygon-angles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Each interior angle of a regular polygon is $156^\\circ$. Work out the number of sides of the polygon.",
          response: {
            type: "numeric",
            parts: [{ label: "Number of sides", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angles",
                statement:
                  "Interior + exterior $=180^\\circ$ and the exterior angles of a polygon sum to $360^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning: "Find the exterior angle.",
                working: "180-156",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "24^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Number of sides $=360\\div$ exterior angle.",
                working: "360\\div24",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "15",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$15$ sides",
            commonErrors: [
              "Dividing $360$ by the interior angle $156$.",
              "Using $180\\div156$.",
            ],
          },
        },
        {
          id: "edm8-u3-polygon-angles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "$ABCDE$ is an irregular pentagon. Angle $A=100^\\circ$, angle $B=110^\\circ$, angle $C=120^\\circ$, angle $D=x^\\circ$ and angle $E=2x^\\circ$.",
          parts: [
            {
              label: "a",
              prompt: "Work out the sum of the interior angles of a pentagon.",
              marks: 2,
            },
            { label: "b", prompt: "Work out the value of $x$.", marks: 3 },
            {
              label: "c",
              prompt:
                "Work out the size of one exterior angle and one interior angle of a regular decagon (10 sides).",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain why a regular polygon cannot have an exterior angle of $25^\\circ$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement: "$(n-2)\\times180^\\circ$",
              },
              {
                kind: "property",
                name: "Exterior angles",
                statement:
                  "The exterior angles of a regular $n$-sided polygon are each $360^\\circ\\div n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A pentagon has $5$ sides.",
                working: "(5-2)\\times180",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "540^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Set the sum of all five angles equal to $540$.",
                working: "100+110+120+x+2x=540",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Simplify: $330+3x=540$.",
                working: "3x=210",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Divide by $3$.",
                working: "x=70",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Exterior angle $=360\\div10$.",
                working: "36^\\circ",
                marks: 1,
                markCode: "B",
              },
              {
                part: "c",
                reasoning: "Interior angle $=180-36$.",
                working: "144^\\circ",
                marks: 1,
                markCode: "B",
              },
              {
                part: "d",
                reasoning: "The number of sides would be $360\\div25$.",
                working: "360\\div25=14.4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "The number of sides must be a whole number, and $14.4$ is not.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $540^\\circ$ (b) $x=70$ (c) exterior $36^\\circ$, interior $144^\\circ$ (d) $360\\div25=14.4$ is not a whole number",
            commonErrors: [
              "Using $5\\times180$ for the angle sum.",
              "Forgetting that angle $E$ is $2x$, not $x$.",
            ],
          },
        },
        {
          id: "edm8-u3-polygon-angles-q5",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The diagram shows a regular hexagon. Work out the size of each interior angle.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-3.5, 3.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [3, 0],
                  [1.5, 2.6],
                  [-1.5, 2.6],
                  [-3, 0],
                  [-1.5, -2.6],
                  [1.5, -2.6],
                ],
                fill: "url(#g-blue)",
              },
              {
                t: "label",
                at: [0, 3.6],
                text: "regular hexagon",
                anchor: "middle",
              },
            ],
            caption: "Regular polygon: all sides and all angles are equal.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Interior angle", answer: 120, unit: "degrees" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Exterior angles",
                statement:
                  "Each exterior angle of a regular $n$-gon is $360^\\circ\\div n$; interior $=180^\\circ-$ exterior.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each exterior angle is $360^\\circ\\div6=60^\\circ$.",
                working: "360\\div6=60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Interior angle $=180-60=120^\\circ$.",
                working: "120^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$120^\\circ$",
            commonErrors: [
              "Stopping at $60^\\circ$, the exterior angle.",
              "Using $720\\div6=120$ incorrectly as interior without checking — the answer is the same here but the method matters.",
            ],
          },
        },
        {
          id: "edm8-u3-polygon-angles-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "The pentagon $ABCDE$ shown has angles $A=100^\\circ$, $B=110^\\circ$, $C=120^\\circ$, $D=x^\\circ$ and $E=2x^\\circ$. Work out the value of $x$.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-4, 5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 3.6],
                  [-3.2, 0.8],
                  [-1.9, -3],
                  [1.9, -3],
                  [3.2, 0.8],
                ],
                fill: "url(#g-amber)",
              },
              { t: "label", at: [0, 4.4], text: "A", anchor: "middle" },
              { t: "label", at: [-4, 1.2], text: "B", anchor: "middle" },
              { t: "label", at: [-2.4, -3.8], text: "C", anchor: "middle" },
              { t: "label", at: [2.4, -3.8], text: "D", anchor: "middle" },
              { t: "label", at: [4, 1.2], text: "E", anchor: "middle" },
              {
                t: "angle",
                at: [0, 3.6],
                from: [-3.2, 0.8],
                to: [3.2, 0.8],
                radius: 0.8,
                label: "$100^\\circ$",
              },
              {
                t: "angle",
                at: [-3.2, 0.8],
                from: [0, 3.6],
                to: [-1.9, -3],
                radius: 0.8,
                label: "$110^\\circ$",
              },
              {
                t: "angle",
                at: [-1.9, -3],
                from: [-3.2, 0.8],
                to: [1.9, -3],
                radius: 0.8,
                label: "$120^\\circ$",
              },
              {
                t: "angle",
                at: [1.9, -3],
                from: [-1.9, -3],
                to: [3.2, 0.8],
                radius: 0.8,
                label: "$x^\\circ$",
              },
              {
                t: "angle",
                at: [3.2, 0.8],
                from: [1.9, -3],
                to: [0, 3.6],
                radius: 0.8,
                label: "$2x^\\circ$",
              },
            ],
            caption:
              "Interior angles of a pentagon sum to $(5-2)\\times180^\\circ=540^\\circ$.",
          },
          response: { type: "numeric", parts: [{ label: "x", answer: 70 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Interior angle sum",
                statement:
                  "A pentagon's interior angles sum to $(5-2)\\times180^\\circ=540^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Set the sum of the five angles equal to $540^\\circ$.",
                working: "100+110+120+x+2x=540",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify: $330+3x=540$, so $3x=210$.",
                working: "3x=210",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Divide by 3.",
                working: "x=70",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=70$",
            commonErrors: [
              "Writing $x+x$ instead of $x+2x$ for angles $D$ and $E$.",
              "Using $5\\times180=900$ as the angle sum.",
            ],
          },
        },
      ],
    },
  ],
};

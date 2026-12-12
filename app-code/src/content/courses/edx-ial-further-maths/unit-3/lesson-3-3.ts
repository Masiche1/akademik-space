import type { Lesson } from "../../../types.ts";

export const lesson33: Lesson = {
  id: "edialfm-u3-lesson-3-3",
  code: "3-3",
  title: "Vector Geometry and Modulus-Argument Loci",
  goal: "I CAN find intersections of lines and planes, compute shortest distances, and solve complex problems involving modulus and argument.",
  standards: ["WFM03 FP3", "Vector geometry"],
  vocabulary: [
    {
      term: "Vector equation of a line",
      definition:
        "$\\mathbf{r}=\\mathbf{a}+t\\mathbf{d}$ where $\\mathbf{a}$ is a point and $\\mathbf{d}$ the direction.",
    },
    {
      term: "Vector equation of a plane",
      definition:
        "$\\mathbf{r}\\cdot\\mathbf{n}=p$ (scalar product form) or $n_1x+n_2y+n_3z=d$ (Cartesian).",
    },
    {
      term: "Shortest distance",
      definition:
        "Perpendicular distance from a point to a line/plane; line-plane distance uses $\\frac{|\\mathbf{n}\\cdot(\\mathbf{a}-\\mathbf{p})|}{|\\mathbf{n}|}$.",
    },
    {
      term: "Argument condition",
      definition:
        "$\\arg(z-a)=\\theta$ gives a ray; combined with $|z-a|=r$ gives points on that ray.",
    },
  ],
  concepts: [
    {
      id: "edialfm-u3-line-plane",
      title: "Intersections and distances",
      skill:
        "Find where a line meets a plane, where two lines meet, and perpendicular distances.",
      lesson: {
        sections: [
          {
            heading: "Line meets plane",
            body: "Substitute $\\mathbf{r}=\\mathbf{a}+t\\mathbf{d}$ into the plane equation $\\mathbf{r}\\cdot\\mathbf{n}=p$ and solve for $t$; the point is $\\mathbf{a}+t\\mathbf{d}$. If $\\mathbf{d}\\cdot\\mathbf{n}=0$ the line is parallel to the plane (no intersection unless it lies in it).",
            figure: {
              kind: "geometry",
              view: { x: [-3, 3], y: [-2, 4] },
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [-2.5, 0],
                    [2.5, 0],
                    [1.5, 2],
                    [-1.5, 2],
                  ],
                  fill: "url(#g-blue)",
                  opacity: 0.35,
                },
                {
                  t: "label",
                  at: [0, -0.4],
                  text: "plane $\\Pi$",
                  anchor: "middle",
                },
                { t: "segment", from: [-0.5, -1.5], to: [1.5, 3], arrow: true },
                {
                  t: "point",
                  at: [0.35, 0.55],
                  label: "P",
                  labelOffset: [0.35, 0.3],
                },
                {
                  t: "label",
                  at: [-1.4, 1.6],
                  text: "$\\mathbf{r}=\\mathbf{a}+t\\mathbf{d}$",
                  anchor: "middle",
                },
              ],
              caption:
                "Solving for $t$ finds the parameter of the intersection point $P$.",
            },
          },
          {
            heading: "Two lines",
            body: "Equate $\\mathbf{a}_1+t\\mathbf{d}_1=\\mathbf{a}_2+s\\mathbf{d}_2$ componentwise to get three equations in $t,s$; solve any two and check the third. If inconsistent, lines are skew.",
          },
          {
            heading: "Shortest distance point-to-plane",
            body: "$d=\\frac{|n_1x_0+n_2y_0+n_3z_0-d|}{\\sqrt{n_1^2+n_2^2+n_3^2}}$. For point-to-line, minimise $|\\mathbf{a}+t\\mathbf{d}-\\mathbf{p}|^2$ or use the cross-product formula.",
            figure: {
              kind: "geometry",
              view: { x: [-3, 4], y: [-1, 5] },
              axes: false,
              elements: [
                {
                  t: "polygon",
                  points: [
                    [-1, 0.5],
                    [3, 0],
                    [4, 2.5],
                    [0, 3],
                  ],
                  fill: "url(#g-blue)",
                  opacity: 0.35,
                },
                {
                  t: "label",
                  at: [1.5, 1.6],
                  text: "plane $\\Pi$",
                  anchor: "middle",
                },
                {
                  t: "point",
                  at: [2.5, 3.8],
                  label: "P",
                  labelOffset: [0.3, 0.3],
                },
                {
                  t: "segment",
                  from: [2.5, 3.8],
                  to: [1.8, 2.1],
                  dashed: true,
                  arrow: true,
                },
                {
                  t: "point",
                  at: [1.8, 2.1],
                  label: "F",
                  labelOffset: [0.4, -0.5],
                },
                { t: "label", at: [2.5, 2.9], text: "$d$", anchor: "middle" },
              ],
              caption:
                "The shortest distance from $P$ to $\\Pi$ is the length of the perpendicular $PF$.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Line-plane intersection",
            statement:
              "$t=\\frac{p-\\mathbf{a}\\cdot\\mathbf{n}}{\\mathbf{d}\\cdot\\mathbf{n}}$",
          },
          {
            name: "Point-plane distance",
            statement:
              "$\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{|\\mathbf{n}|}$",
          },
        ],
        workedExample: {
          problem:
            "Find where the line $\\mathbf{r}=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}+t\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}$ meets the plane $x+y+z=3$.",
          solution:
            "$(1+t)+(t)+(t)=3\\Rightarrow1+3t=3\\Rightarrow t=\\frac23$; point $(\\frac53,\\frac23,\\frac23)$.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 3], y: [-2, 4] },
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [-2.5, 0],
                  [2.5, 0],
                  [1.5, 2],
                  [-1.5, 2],
                ],
                fill: "url(#g-blue)",
                opacity: 0.35,
              },
              {
                t: "label",
                at: [0, -0.4],
                text: "$x+y+z=3$",
                anchor: "middle",
              },
              { t: "segment", from: [-0.5, -1.5], to: [1.5, 3], arrow: true },
              {
                t: "point",
                at: [0.6, 1.3],
                label: "$P(\\frac53,\\frac23,\\frac23)$",
                labelOffset: [0.5, -0.4],
              },
              { t: "point", at: [-0.5, -0.9], label: "", labelOffset: [0, 0] },
            ],
            caption:
              "Substituting the line into the plane gives $t=\\frac23$ and the intersection point $P$.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-lp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A line meets a plane when substituting $\\mathbf{r}=\\mathbf{a}+t\\mathbf{d}$ gives:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$t=0$ always" },
              { id: "b", text: "No value of $t$" },
              { id: "c", text: "Infinitely many $t$" },
              { id: "d", text: "A unique value of $t$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Intersection",
                statement:
                  "Linear equation in $t$ gives unique solution unless parallel.",
              },
            ],
            steps: [
              {
                reasoning: "Plane equation linear in $t$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** unique $t$",
          },
        },
        {
          id: "edialfm-lp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the distance from the point $(1,2,3)$ to the plane $2x-y+2z=5$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Distance",
                statement: "$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Numerator: $|2(1)-2+2(3)-5|=|2-2+6-5|=1$.",
                working: "1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Denominator: $\\sqrt{4+1+4}=3$.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Distance $=\\frac13$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\frac13$",
            commonErrors: ["Forgetting absolute value or square root."],
          },
        },
        {
          id: "edialfm-lp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the point of intersection of the line $\\mathbf{r}=\\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix}+t\\begin{pmatrix}1\\\\-1\\\\2\\end{pmatrix}$ and the plane $x+2y-z=1$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Line-plane",
                statement: "Substitute parametric form.",
              },
            ],
            steps: [
              {
                reasoning: "Point on line: $(2+t,1-t,2t)$.",
                working: "point",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Substitute: $(2+t)+2(1-t)-(2t)=1\\Rightarrow2+t+2-2t-2t=1\\Rightarrow4-3t=1\\Rightarrow t=1$.",
                working: "t=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Point: $(3,0,2)$.",
                working: "(3,0,2)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State intersection.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(3,0,2)$",
            commonErrors: ["Substitution errors."],
          },
        },
        {
          id: "edialfm-lp-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Line $L_1$: $\\mathbf{r}=\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}+t\\begin{pmatrix}1\\\\1\\\\0\\end{pmatrix}$; plane $\\Pi$: $x-y+z=2$.",
          parts: [
            { label: "a", prompt: "Find where $L_1$ meets $\\Pi$.", marks: 3 },
            {
              label: "b",
              prompt: "Find the angle between $L_1$ and $\\Pi$.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Find the distance from $(0,0,0)$ to $\\Pi$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Line-plane angle",
                statement:
                  "$\\sin\\theta=\\frac{|\\mathbf{d}\\cdot\\mathbf{n}|}{|\\mathbf{d}||\\mathbf{n}|}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Point $(1+t,t,1)$; substitute: $(1+t)-t+1=2\\Rightarrow2=2$ — identically true! Line lies in plane? Check: $x-y+z=(1+t)-t+1=2$ for all $t$, so $L_1$ lies entirely in $\\Pi$.",
                working: "in plane",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "No unique intersection — line contained in plane.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State result.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Since line lies in plane, angle $=0$.",
                working: "0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Alternatively $\\mathbf{d}\\cdot\\mathbf{n}=1-1+0=0$ confirms parallel/in-plane.",
                working: "d.n=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State angle $0$.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Conclude.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning:
                  "$d=\\frac{|0-0+0-2|}{\\sqrt{1+1+1}}=\\frac{2}{\\sqrt3}=\\frac{2\\sqrt3}{3}$.",
                working: "2sqrt3/3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State distance.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) line lies in plane (b) angle $0$ (c) $\\frac{2\\sqrt3}{3}$",
            commonErrors: ["Not checking if line is contained in plane."],
            examinerNote:
              "The line-plane containment is the key insight tested.",
          },
        },
        {
          id: "edialfm-lp-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows a point $P(1,2,2)$ and its perpendicular distance $d$ to the plane $\\Pi$: $x+2y+2z=3$. Find $d$.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 4], y: [-1, 5] },
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [-1, 0.5],
                  [3, 0],
                  [4, 2.5],
                  [0, 3],
                ],
                fill: "url(#g-blue)",
                opacity: 0.35,
              },
              {
                t: "label",
                at: [1.5, 1.6],
                text: "$\\Pi: x+2y+2z=3$",
                anchor: "middle",
              },
              {
                t: "point",
                at: [2.5, 3.8],
                label: "$P(1,2,2)$",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "segment",
                from: [2.5, 3.8],
                to: [1.8, 2.1],
                dashed: true,
                arrow: true,
              },
              {
                t: "point",
                at: [1.8, 2.1],
                label: "F",
                labelOffset: [0.4, -0.5],
              },
              { t: "label", at: [2.5, 2.9], text: "$d$", anchor: "middle" },
            ],
            caption: "The shortest distance is the perpendicular length $PF$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Point-plane distance",
                statement:
                  "$d=\\frac{|ax_0+by_0+cz_0-d_0|}{\\sqrt{a^2+b^2+c^2}}$.",
              },
            ],
            steps: [
              {
                reasoning: "Numerator: $|1+2(2)+2(2)-3|=|1+4+4-3|=6$.",
                working: "6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Denominator: $\\sqrt{1^2+2^2+2^2}=\\sqrt9=3$.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$d=\\frac{6}{3}=2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$d=2$",
            commonErrors: [
              "Sign error in the numerator; forgetting the square root.",
            ],
          },
        },
      ],
    },
    {
      id: "edialfm-u3-modarg",
      title: "Modulus-Argument Problems",
      skill:
        "Solve complex equations and locus problems combining modulus and argument conditions.",
      lesson: {
        sections: [
          {
            heading: "Combined conditions",
            body: "$|z-a|=r$ gives a circle; $\\arg(z-a)=\\theta$ gives a ray from $a$. Their intersection is a single point (or segment). Problems like $|z|=|z-2|$ with $\\arg z=\\frac{\\pi}{4}$ require solving simultaneously.",
            figure: {
              kind: "geometry",
              view: { x: [-3, 3], y: [-3, 3] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "circle",
                  centre: [1, 0],
                  r: 1,
                  fill: "url(#g-blue)",
                  opacity: 0.15,
                },
                { t: "segment", from: [0, -2.4], to: [0, 2.4], arrow: true },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, -0.4],
                },
                {
                  t: "label",
                  at: [-0.4, 1.9],
                  text: "$\\arg z=\\frac{\\pi}{2}$",
                  anchor: "end",
                },
                {
                  t: "label",
                  at: [1.4, 0.4],
                  text: "$|z-1|=1$",
                  anchor: "start",
                },
                { t: "point", at: [2, 0], label: "", labelOffset: [0, 0] },
              ],
              caption:
                "The circle $|z-1|=1$ and the ray $\\arg z=\\frac{\\pi}{2}$ touch only at the origin — where $\\arg z$ is undefined — so there is no valid intersection.",
            },
          },
          {
            heading: "Algebraic approach",
            body: "Write $z=x+iy$; modulus conditions become circle equations, argument conditions give $\\frac{y-y_0}{x-x_0}=\\tan\\theta$ (with quadrant check). Solve the resulting linear/circular system.",
          },
          {
            heading: "Loci intersections",
            body: "Common exam task: find $z$ satisfying two locus conditions, e.g. intersection of a circle and perpendicular bisector — solve geometrically then convert back to $z=x+iy$.",
          },
        ],
        keyFormulas: [
          {
            name: "Argument as slope",
            statement:
              "$\\arg(z-a)=\\theta\\iff\\frac{y-y_0}{x-x_0}=\\tan\\theta$",
          },
        ],
        workedExample: {
          problem: "Find $z$ with $|z|=2$ and $\\arg z=\\frac{\\pi}{6}$.",
          solution:
            "$z=2\\text{cis}\\frac{\\pi}{6}=2(\\frac{\\sqrt3}{2}+\\frac{i}{2})=\\sqrt3+i$.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 3], y: [-1, 3] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "circle",
                centre: [0, 0],
                r: 2,
                fill: "url(#g-blue)",
                opacity: 0.12,
              },
              { t: "segment", from: [0, 0], to: [2.2, 1.3], arrow: true },
              {
                t: "label",
                at: [2.4, 0.8],
                text: "$\\arg z=\\frac{\\pi}{6}$",
                anchor: "start",
              },
              {
                t: "point",
                at: [1.732, 1],
                label: "$\\sqrt3+i$",
                labelOffset: [0.5, 0.4],
              },
              { t: "label", at: [0, -1.4], text: "$|z|=2$", anchor: "middle" },
            ],
            caption:
              "The ray at $30°$ meets the circle $|z|=2$ at $z=\\sqrt3+i$.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-ma-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The locus $\\arg z=\\frac{\\pi}{2}$ is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The positive imaginary axis" },
              { id: "b", text: "The negative imaginary axis" },
              { id: "c", text: "A circle" },
              { id: "d", text: "The positive real axis" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Argument locus",
                statement: "$\\arg z=\\theta$ is a ray from origin.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{\\pi}{2}$ is straight up — positive imaginary axis.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** positive imaginary axis",
          },
        },
        {
          id: "edialfm-ma-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Determine whether any complex number $z$ satisfies both $|z-1|=1$ and $\\arg z=\\frac{\\pi}{2}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Intersection",
                statement: "Circle meets imaginary axis.",
              },
            ],
            steps: [
              {
                reasoning: "$\\arg z=\\frac{\\pi}{2}$ means $z=iy$, $y>0$.",
                working: "z=iy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$|iy-1|=1\\Rightarrow1+y^2=1\\Rightarrow y=0$ — only origin, but $y>0$ excludes it; no intersection? Check: $|iy-1|=\\sqrt{1+y^2}=1\\Rightarrow y=0$.",
                working: "y=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So no point satisfies both (origin has undefined argument).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "No solution",
            commonErrors: ["Accepting $y=0$ which fails $\\arg$ condition."],
          },
        },
        {
          id: "edialfm-ma-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the complex number $z$ such that $|z|=\\sqrt2$ and $\\arg z=\\frac{3\\pi}{4}$, giving exact form.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polar form",
                statement: "$z=r\\text{cis}\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$z=\\sqrt2\\left(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4}\\right)=\\sqrt2\\left(-\\frac{\\sqrt2}{2}+\\frac{i\\sqrt2}{2}\\right)=-1+i$.",
                working: "-1+i",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check $|z|=\\sqrt{1+1}=\\sqrt2$ ✓.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check $\\arg(-1+i)=\\frac{3\\pi}{4}$ (second quadrant) ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State $z=-1+i$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$z=-1+i$",
            commonErrors: ["Wrong quadrant for argument."],
          },
        },
        {
          id: "edialfm-ma-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Find all complex numbers $z$ such that $|z-1|=|z+1|$ and $|z-i|=\\sqrt2$.",
          parts: [
            {
              label: "a",
              prompt: "Identify the locus $|z-1|=|z+1|$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Write the Cartesian equation of $|z-i|=\\sqrt2$.",
              marks: 3,
            },
            { label: "c", prompt: "Find the intersection points.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bisector",
                statement:
                  "$|z-1|=|z+1|$ is perpendicular bisector of $-1$ and $1$ → imaginary axis.",
              },
              {
                kind: "technique",
                name: "Circle equation",
                statement: "$|z-i|=\\sqrt2\\Rightarrow x^2+(y-1)^2=2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Equidistant from $1$ and $-1$: perpendicular bisector of segment on real axis — the imaginary axis $x=0$.",
                working: "x=0",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State locus.", marks: 1, markCode: "A" },
              {
                part: "a",
                reasoning: "Verify: $|iy-1|=|iy+1|=\\sqrt{1+y^2}$ ✓.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "$z=x+iy$: $x^2+(y-1)^2=2$.",
                working: "circle eq",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Centre $(0,1)$ radius $\\sqrt2$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "State equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set $x=0$: $(y-1)^2=2\\Rightarrow y=1\\pm\\sqrt2$.",
                working: "y values",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Points: $z=i(1+\\sqrt2)$ and $z=i(1-\\sqrt2)$.",
                working: "z values",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State both solutions.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer: "$z=i(1+\\sqrt2)$ and $z=i(1-\\sqrt2)$",
            commonErrors: ["Missing one intersection; wrong centre."],
          },
        },
        {
          id: "edialfm-ma-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows the circle $|z-2i|=2$ and the ray $\\arg z=\\frac{\\pi}{4}$. Find all complex numbers $z$ satisfying both conditions.",
          figure: {
            kind: "geometry",
            view: { x: [-3, 3], y: [-2, 5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "circle",
                centre: [0, 2],
                r: 2,
                fill: "url(#g-blue)",
                opacity: 0.12,
              },
              { t: "segment", from: [0, 0], to: [3, 3], arrow: true },
              {
                t: "label",
                at: [3.1, 3.1],
                text: "$\\arg z=\\frac{\\pi}{4}$",
                anchor: "start",
              },
              {
                t: "point",
                at: [0, 2],
                label: "$2i$",
                labelOffset: [0.4, 0.3],
              },
              {
                t: "point",
                at: [2, 2],
                label: "$2+2i$",
                labelOffset: [0.5, 0.4],
              },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0.3, -0.4] },
              {
                t: "label",
                at: [1, 4.2],
                text: "$|z-2i|=2$",
                anchor: "middle",
              },
            ],
            caption:
              "The ray meets the circle at the origin and at $z=2+2i$; the origin is excluded because $\\arg 0$ is undefined.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Circle-ray intersection",
                statement:
                  "Parametrise the ray and substitute into the circle equation.",
              },
            ],
            steps: [
              {
                reasoning: "$\\arg z=\\frac{\\pi}{4}$ gives $z=t(1+i)$, $t>0$.",
                working: "z=t(1+i)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$|z-2i|=2\\Rightarrow|t+ti-2i|^2=4\\Rightarrow t^2+(t-2)^2=4\\Rightarrow2t^2-4t=0\\Rightarrow t=0$ or $t=2$.",
                working: "t=0,2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$t=0$ gives $z=0$, but $\\arg 0$ is undefined — reject. $t=2$ gives $z=2+2i$.",
                working: "2+2i",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $z=2+2i$ (only solution).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$z=2+2i$",
            commonErrors: [
              "Forgetting that the origin has no defined argument.",
            ],
          },
        },
      ],
    },
  ],
};

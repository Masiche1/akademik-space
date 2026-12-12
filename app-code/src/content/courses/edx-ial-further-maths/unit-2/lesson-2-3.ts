import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "edialfm-u2-lesson-2-3",
  code: "2-3",
  title: "Areas and Arc Lengths in Polar Form",
  goal: "I CAN find areas enclosed by polar curves and the lengths of polar arcs using integration.",
  standards: ["WFM02 FP2", "Polar integration"],
  vocabulary: [
    {
      term: "Polar area element",
      definition:
        "The area swept by the radius vector as $\\theta$ increases by $d\\theta$ is $\\frac12r^2d\\theta$; area $=\\frac12\\int_\\alpha^\\beta r^2\\,d\\theta$.",
    },
    {
      term: "Area between curves",
      definition:
        "For $r_1>r_2$ over a range, area $=\\frac12\\int(r_1^2-r_2^2)\\,d\\theta$.",
    },
    {
      term: "Arc length element",
      definition:
        "Length of polar arc $=\\int\\sqrt{r^2+\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$.",
    },
    {
      term: "Full loop",
      definition:
        "A complete traversal of a polar curve; find $\\theta$-range giving one loop before integrating.",
    },
  ],
  concepts: [
    {
      id: "edialfm-u2-polar-areas",
      title: "Areas enclosed by polar curves",
      skill:
        "Apply $A=\\frac12\\int r^2\\,d\\theta$ to standard curves and regions between curves.",
      lesson: {
        sections: [
          {
            heading: "The sector formula",
            body: "The area of a sector with radius $r$ and angle $d\\theta$ is $\\frac12r^2d\\theta$. For a polar curve $r=f(\\theta)$, the area swept from $\\theta=\\alpha$ to $\\beta$ is $A=\\frac12\\int_\\alpha^\\beta [f(\\theta)]^2\\,d\\theta$. Determine the correct $\\theta$-range first (e.g. $0$ to $2\\pi$ for a full curve, or the range of one petal/loop).",
            figure: {
              kind: "geometry",
              view: { x: [-0.5, 2.5], y: [-0.5, 2.5] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "region",
                  points: [
                    [0, 0],
                    [2, 0],
                    [1.41, 1.41],
                    [0, 2],
                  ],
                  fill: "url(#g-blue)",
                },
                {
                  t: "curve",
                  smooth: true,
                  points: [
                    [2, 0],
                    [1.85, 0.77],
                    [1.41, 1.41],
                    [0.77, 1.85],
                    [0, 2],
                  ],
                },
                { t: "segment", from: [0, 0], to: [2, 0] },
                { t: "segment", from: [0, 0], to: [0, 2] },
                {
                  t: "point",
                  at: [0, 0],
                  label: "pole $O$",
                  labelOffset: [0.4, -0.4],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [2, 0],
                  to: [0, 2],
                  radius: 0.7,
                  label: "$\\theta$",
                },
                {
                  t: "label",
                  at: [1.2, 0.8],
                  text: "$dA=\\frac12r^2d\\theta$",
                  anchor: "middle",
                },
              ],
              caption:
                "The shaded sector swept by the radius vector contributes area $\\frac12r^2d\\theta$.",
            },
          },
          {
            heading: "Areas between two curves",
            body: "If $r_1\\ge r_2$ on $[\\alpha,\\beta]$, the area between them is $\\frac12\\int_\\alpha^\\beta(r_1^2-r_2^2)\\,d\\theta$. Find intersection $\\theta$ values to set the limits.",
          },
          {
            heading: "Worked pattern",
            body: "For $r=a\\cos\\theta$ (circle through pole), the curve is traced as $\\theta$ runs $-\\frac{\\pi}{2}$ to $\\frac{\\pi}{2}$; area $=\\frac12\\int_{-\\pi/2}^{\\pi/2}a^2\\cos^2\\theta\\,d\\theta=\\frac{\\pi a^2}{4}$ — half the circle's area $\\pi a^2$? Check: circle radius $\\frac{a}{2}$? $r=a\\cos\\theta$ is circle diameter $a$ radius $\\frac{a}{2}$, area $\\frac{\\pi a^2}{4}$ ✓.",
          },
        ],
        keyFormulas: [
          {
            name: "Area",
            statement: "$A=\\frac12\\int_\\alpha^\\beta r^2\\,d\\theta$",
          },
          {
            name: "Between curves",
            statement:
              "$A=\\frac12\\int_\\alpha^\\beta(r_1^2-r_2^2)\\,d\\theta$",
          },
        ],
        workedExample: {
          problem: "Find the area enclosed by $r=a\\sin2\\theta$ (one petal).",
          solution:
            "Petal occurs for $\\theta\\in[0,\\frac{\\pi}{2}]$ where $\\sin2\\theta\\ge0$. $A=\\frac12\\int_0^{\\pi/2}a^2\\sin^22\\theta\\,d\\theta=\\frac{a^2}{2}\\cdot\\frac{\\pi}{4}=\\frac{\\pi a^2}{8}$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 1.5], y: [-0.5, 1.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [0.65, 0.27],
                  [0.71, 0.71],
                  [0.27, 0.65],
                  [0, 1],
                ],
                fill: "url(#g-violet)",
              },
              {
                t: "curve",
                smooth: true,
                points: [
                  [0, 0],
                  [0.65, 0.27],
                  [0.71, 0.71],
                  [0.27, 0.65],
                  [0, 1],
                ],
              },
              {
                t: "point",
                at: [0, 0],
                label: "pole",
                labelOffset: [0.4, -0.4],
              },
              { t: "point", at: [0, 1], label: "", labelOffset: [-0.4, 0.3] },
              {
                t: "label",
                at: [0.55, 0.45],
                text: "one petal",
                anchor: "middle",
              },
            ],
            caption:
              "One petal of $r=a\\sin2\\theta$ ($a=1$ shown), traced for $\\theta\\in[0,\\frac{\\pi}{2}]$.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-pola2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The area swept out by the radius vector of a polar curve is given by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac12\\int r^2\\,d\\theta$" },
              { id: "b", text: "$\\int r\\,d\\theta$" },
              { id: "c", text: "$\\int r^2\\,d\\theta$" },
              { id: "d", text: "$\\frac12\\int r\\,d\\theta$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polar area",
                statement: "$A=\\frac12\\int r^2\\,d\\theta$.",
              },
            ],
            steps: [
              {
                reasoning: "Sector area $\\frac12r^2d\\theta$ integrated.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $\\frac12\\int r^2\\,d\\theta$",
          },
        },
        {
          id: "edialfm-pola2-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the area enclosed by the circle $r=2a\\cos\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area",
                statement:
                  "$A=\\frac12\\int_{-\\pi/2}^{\\pi/2}4a^2\\cos^2\\theta\\,d\\theta=\\pi a^2$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Curve traced for $\\theta\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$; circle radius $a$ so area $=\\pi a^2$.",
                working: "pi a^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Verify: $\\frac12\\cdot4a^2\\cdot\\frac{\\pi}{2}=\\pi a^2$ ✓.",
                working: "check",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State area $\\pi a^2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\pi a^2$",
            commonErrors: ["Using $0$ to $2\\pi$ which doubles the area."],
          },
        },
        {
          id: "edialfm-pola2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the area common to $r=a\\cos\\theta$ and $r=a\\sin\\theta$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Intersection limits",
                statement:
                  "Curves meet at $\\theta=\\frac{\\pi}{4}$; common region is the smaller sector.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Curves meet at $\\theta=\\frac{\\pi}{4}$ and at the pole; by symmetry there are two congruent lens-shaped regions, each bounded by arcs of both circles.",
                working: "two regions",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Each circle has radius $\\frac{a}{2}$ with centres $(\\frac{a}{2},0)$ and $(0,\\frac{a}{2})$, distance $d=\\frac{a}{\\sqrt2}$ apart. Lens area $=2r^2\\cos^{-1}\\frac{d}{2r}-\\frac{d}{2}\\sqrt{4r^2-d^2}=\\frac{a^2}{2}\\cdot\\frac{\\pi}{4}-\\frac{a}{2\\sqrt2}\\cdot\\frac{a}{\\sqrt2}=\\frac{\\pi a^2}{8}-\\frac{a^2}{4}$.",
                working: "pi a^2/8 - a^2/4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total common area $=\\frac{a^2}{4}\\left(\\frac{\\pi}{2}-1\\right)\\approx0.143a^2$.",
                working: "0.143a^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "$\\frac{a^2}{4}\\left(\\frac{\\pi}{2}-1\\right)\\approx0.143a^2$",
            commonErrors: ["Wrong limits; forgetting factor $\\frac12$."],
            examinerNote:
              "Accept equivalent forms; method marks for correct setup.",
          },
        },
        {
          id: "edialfm-pola2-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Find the area enclosed by one loop of the four-petalled rose $r=a\\cos2\\theta$.",
          parts: [
            {
              label: "a",
              prompt: "Determine the $\\theta$-range for one petal.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Set up and evaluate the area integral for one petal.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Hence find the total area of the rose.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Petal range",
                statement:
                  "Petals where $\\cos2\\theta$ has constant sign; use symmetry.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "One petal: $\\theta\\in[-\\frac{\\pi}{4},\\frac{\\pi}{4}]$ where $\\cos2\\theta\\ge0$.",
                working: "[-pi/4,pi/4]",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Four petals total by symmetry.",
                marks: 1,
                markCode: "A",
              },
              { part: "a", reasoning: "State range.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning:
                  "$A_{\\text{petal}}=\\frac12\\int_{-\\pi/4}^{\\pi/4}a^2\\cos^22\\theta\\,d\\theta$.",
                working: "integral",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "$\\cos^22\\theta=\\frac{1+\\cos4\\theta}{2}$; integral $=\\frac{a^2}{2}\\left[\\frac{\\theta}{2}+\\frac{\\sin4\\theta}{8}\\right]_{-\\pi/4}^{\\pi/4}=\\frac{a^2}{2}\\cdot\\frac{\\pi}{4}=\\frac{\\pi a^2}{8}$.",
                working: "pi a^2/8",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State petal area.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Double-check limits/even integrand.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Total $=4\\times\\frac{\\pi a^2}{8}=\\frac{\\pi a^2}{2}$.",
                working: "pi a^2/2",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State total.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "Petal $\\frac{\\pi a^2}{8}$; total $\\frac{\\pi a^2}{2}$",
            commonErrors: [
              "Using full $0$ to $2\\pi$ range incorrectly.",
              "Factor of $\\frac12$ omitted.",
            ],
          },
        },
        {
          id: "edialfm-pola2-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows one petal of the curve $r=2\\sin2\\theta$, traced for $\\theta\\in[0,\\frac{\\pi}{2}]$. Find the area of the shaded petal.",
          figure: {
            kind: "geometry",
            view: { x: [-0.5, 2.5], y: [-0.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "region",
                points: [
                  [0, 0],
                  [1.31, 0.54],
                  [1.41, 1.41],
                  [0.54, 1.31],
                  [0, 2],
                ],
                fill: "url(#g-violet)",
              },
              {
                t: "curve",
                smooth: true,
                points: [
                  [0, 0],
                  [1.31, 0.54],
                  [1.41, 1.41],
                  [0.54, 1.31],
                  [0, 2],
                ],
              },
              {
                t: "point",
                at: [0, 0],
                label: "pole",
                labelOffset: [0.4, -0.4],
              },
              { t: "label", at: [0.95, 0.95], text: "petal", anchor: "middle" },
            ],
            caption: "One petal of $r=2\\sin2\\theta$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Polar area",
                statement:
                  "$A=\\frac12\\int_\\alpha^\\beta r^2\\,d\\theta$ over one petal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Petal range $\\theta\\in[0,\\frac{\\pi}{2}]$ where $\\sin2\\theta\\ge0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$A=\\frac12\\int_0^{\\pi/2}4\\sin^22\\theta\\,d\\theta=2\\cdot\\frac{\\pi}{4}=\\frac{\\pi}{2}$.",
                working: "pi/2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State area $\\frac{\\pi}{2}\\approx1.571$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\frac{\\pi}{2}\\approx1.571$",
            commonErrors: [
              "Using $0$ to $2\\pi$ — that gives all four petals.",
              "Forgetting the $\\frac12$ factor.",
            ],
          },
        },
      ],
    },
    {
      id: "edialfm-u2-polar-arclen",
      title: "Arc length in polar form",
      skill:
        "Apply $L=\\int\\sqrt{r^2+r'^2}\\,d\\theta$ to find lengths of polar curves.",
      lesson: {
        sections: [
          {
            heading: "The arc length formula",
            body: "An infinitesimal arc has Cartesian displacement $ds=\\sqrt{(\\frac{dx}{d\\theta})^2+(\\frac{dy}{d\\theta})^2}\\,d\\theta=\\sqrt{r^2+\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$. Integrate over the appropriate $\\theta$-range for the required arc.",
          },
          {
            heading: "Choosing limits",
            body: "The curve $r=a\\cos\\theta$ is traced once for $\\theta\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$; a full circle $r=a$ needs $0$ to $2\\pi$. Check for retracing when $r$ changes sign.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 3], y: [-2, 2] },
              grid: true,
              axes: true,
              elements: [
                { t: "circle", center: [1, 0], r: 1 },
                {
                  t: "point",
                  at: [0, 0],
                  label: "pole",
                  labelOffset: [0.4, -0.5],
                },
                { t: "point", at: [2, 0], label: "", labelOffset: [0.3, -0.4] },
                { t: "segment", from: [0, 0], to: [0.5, 0.87] },
                { t: "segment", from: [0, 0], to: [0.5, -0.87] },
                {
                  t: "label",
                  at: [1.4, 1.3],
                  text: "$\\theta\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$",
                  anchor: "middle",
                },
              ],
              caption:
                "For $r=2\\cos\\theta$ the whole circle is traced as $\\theta$ runs from $-\\frac{\\pi}{2}$ to $\\frac{\\pi}{2}$ — integrating over $0$ to $2\\pi$ would double-count.",
            },
          },
          {
            heading: "Typical integrals",
            body: "For circles $r=a$: $L=\\int_0^{2\\pi}a\\,d\\theta=2\\pi a$ — recovers circumference. For spirals the integrand rarely simplifies; leave in exact form or evaluate numerically.",
          },
        ],
        keyFormulas: [
          {
            name: "Arc length",
            statement:
              "$L=\\int_\\alpha^\\beta\\sqrt{r^2+\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$",
          },
        ],
        workedExample: {
          problem: "Find the length of the curve $r=a\\cos\\theta$.",
          solution:
            "$r'=-a\\sin\\theta$; integrand $\\sqrt{a^2\\cos^2\\theta+a^2\\sin^2\\theta}=a$. $L=a\\int_{-\\pi/2}^{\\pi/2}d\\theta=\\pi a$ — the circumference of circle radius $\\frac{a}{2}$ is $\\pi a$ ✓.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 3], y: [-2, 2] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [1, 0], r: 1 },
              {
                t: "point",
                at: [0, 0],
                label: "pole",
                labelOffset: [0.4, -0.5],
              },
              { t: "point", at: [1, 1], label: "", labelOffset: [0.4, 0.3] },
              { t: "point", at: [1, -1], label: "", labelOffset: [0.4, -0.5] },
              { t: "segment", from: [0, 0], to: [1, 1] },
              { t: "segment", from: [0, 0], to: [1, -1] },
              {
                t: "label",
                at: [1.6, -1.4],
                text: "$L=\\pi a$ (shown $a=2$)",
                anchor: "middle",
              },
            ],
            caption:
              "The full curve $r=a\\cos\\theta$ is a circle of radius $\\frac{a}{2}$; its length is $\\pi a$.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-arcl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The arc length element in polar form is:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$\\sqrt{r^2-\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$",
              },
              {
                id: "b",
                text: "$\\sqrt{r^2+\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta$",
              },
              { id: "c", text: "$r\\,d\\theta$" },
              { id: "d", text: "$\\frac{dr}{d\\theta}\\,d\\theta$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$ds=\\sqrt{r^2+r'^2}\\,d\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $x=r\\cos\\theta,y=r\\sin\\theta$ differentiation.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $\\sqrt{r^2+r'^2}\\,d\\theta$",
          },
        },
        {
          id: "edialfm-arcl-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the length of the circle $r=a$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement:
                  "$L=\\int_0^{2\\pi}\\sqrt{a^2+0}\\,d\\theta=2\\pi a$.",
              },
            ],
            steps: [
              {
                reasoning: "$r'=0$, integrand $=a$.",
                working: "integrand=a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$L=a\\int_0^{2\\pi}d\\theta=2\\pi a$.",
                working: "2 pi a",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $2\\pi a$ — matches circumference.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$2\\pi a$",
            commonErrors: ["Wrong $\\theta$ range."],
          },
        },
        {
          id: "edialfm-arcl-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Show that the length of one petal of $r=a\\sin2\\theta$ is $\\int_{-\\pi/4}^{\\pi/4}\\sqrt{a^2\\sin^22\\theta+4a^2\\cos^22\\theta}\\,d\\theta$ and evaluate the integrand at $\\theta=0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement: "$L=\\int\\sqrt{r^2+r'^2}\\,d\\theta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r=a\\sin2\\theta$, $r'=2a\\cos2\\theta$; integrand $\\sqrt{a^2\\sin^22\\theta+4a^2\\cos^22\\theta}$.",
                working: "integrand",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Petal range $\\theta\\in[-\\frac{\\pi}{4},\\frac{\\pi}{4}]$.",
                working: "range",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "At $\\theta=0$: integrand $=\\sqrt{0+4a^2}=2a$.",
                working: "2a",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State setup and value.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "At $\\theta=0$ integrand $=2a$; integral as stated",
            commonErrors: ["Wrong derivative $r'$."],
          },
        },
        {
          id: "edialfm-arcl-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Find the total length of the cardioid $r=a(1+\\cos\\theta)$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find $\\frac{dr}{d\\theta}$ and write down the arc length integrand.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Simplify the integrand using a half-angle identity.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Evaluate the integral to find the total length.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cardioid length",
                statement: "Use $1+\\cos\\theta=2\\cos^2\\frac{\\theta}{2}$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$r'=-a\\sin\\theta$.",
                working: "r'=-asin(t)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Integrand: $\\sqrt{a^2(1+\\cos\\theta)^2+a^2\\sin^2\\theta}=a\\sqrt{1+2\\cos\\theta+\\cos^2\\theta+\\sin^2\\theta}=a\\sqrt{2+2\\cos\\theta}$.",
                working: "a sqrt(2+2cos t)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State integrand.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$2+2\\cos\\theta=4\\cos^2\\frac{\\theta}{2}$, so integrand $=2a\\left|\\cos\\frac{\\theta}{2}\\right|$.",
                working: "2a cos(t/2)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $\\theta\\in[0,2\\pi]$, $\\cos\\frac{\\theta}{2}\\ge0$ so absolute value can be dropped.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State simplified form.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Verify algebra.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$L=2a\\int_0^{2\\pi}\\cos\\frac{\\theta}{2}\\,d\\theta=2a\\left[2\\sin\\frac{\\theta}{2}\\right]_0^{2\\pi}=2a(2-0)=8a$.",
                working: "8a",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State length.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Conclude $L=8a$.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "$L=8a$",
            commonErrors: [
              "Sign of absolute value; wrong half-angle identity.",
            ],
          },
        },
        {
          id: "edialfm-arcl-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows the curve $r=2\\cos\\theta$ with the arc corresponding to $-\\frac{\\pi}{4}\\le\\theta\\le\\frac{\\pi}{4}$ highlighted. Find the length of this arc.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 3], y: [-2, 2] },
            grid: true,
            axes: true,
            elements: [
              { t: "circle", center: [1, 0], r: 1 },
              {
                t: "point",
                at: [0, 0],
                label: "pole",
                labelOffset: [0.4, -0.5],
              },
              {
                t: "curve",
                smooth: true,
                points: [
                  [1, -1],
                  [1.5, -0.87],
                  [1.87, -0.5],
                  [2, 0],
                  [1.87, 0.5],
                  [1.5, 0.87],
                  [1, 1],
                ],
              },
              { t: "point", at: [1, 1], label: "", labelOffset: [0.4, 0.3] },
              { t: "point", at: [1, -1], label: "", labelOffset: [0.4, -0.5] },
              {
                t: "label",
                at: [2.2, 0],
                text: "highlighted arc",
                anchor: "start",
              },
            ],
            caption:
              "The highlighted arc is a semicircle of the circle $x^2+y^2=2x$ (radius $1$).",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Arc length",
                statement:
                  "$L=\\int\\sqrt{r^2+r'^2}\\,d\\theta$; for $r=2\\cos\\theta$ the integrand is $2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$r'= -2\\sin\\theta$, so $\\sqrt{r^2+r'^2}=\\sqrt{4\\cos^2\\theta+4\\sin^2\\theta}=2$.",
                working: "integrand=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$L=2\\int_{-\\pi/4}^{\\pi/4}d\\theta=2\\cdot\\frac{\\pi}{2}=\\pi$.",
                working: "L=pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State $L=\\pi\\approx3.142$ — matches the semicircle of radius $1$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\pi\\approx3.142$",
            commonErrors: [
              "Wrong $\\theta$ limits; integrating over the whole curve.",
            ],
          },
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { triangleRuleFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson31: Lesson = {
  id: "aasl-u3-lesson-3-1",
  code: "3-1",
  title: "Solids and Triangle Trigonometry",
  goal: "I CAN work in three dimensions, find volumes, surface areas and angles, and use the sine rule, cosine rule, area formula and bearings.",
  standards: ["SL 3.1", "SL 3.2", "SL 3.3"],
  vocabulary: [
    {
      term: "Right pyramid",
      definition:
        "A pyramid whose apex lies vertically above the centre of its base.",
    },
    {
      term: "Slant height",
      definition:
        "The height of a sloping face of a cone or pyramid, measured along the face.",
    },
    {
      term: "Angle between a line and a plane",
      definition:
        "The angle between the line and its projection onto the plane.",
    },
    {
      term: "Sine rule",
      definition: "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$.",
    },
    { term: "Cosine rule", definition: "$c^2=a^2+b^2-2ab\\cos C$." },
    {
      term: "Bearing",
      definition:
        "A direction measured clockwise from north, written with three digits, e.g. $070^\\circ$.",
    },
  ],
  concepts: [
    {
      id: "aasl-u3-solids",
      title: "Three-dimensional geometry",
      skill:
        "Use 3D distance and midpoint, volume and surface area formulae, and angles between lines and planes.",
      lesson: {
        sections: [
          {
            heading: "Distance, midpoint, solids",
            body: "In three dimensions, $AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$ and the midpoint is $\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$. Volumes: pyramid and cone $\\frac13Ah$, sphere $\\frac43\\pi r^3$, cylinder $\\pi r^2h$. Curved surface areas: cone $\\pi rl$ ($l$ the slant height), sphere $4\\pi r^2$.",
          },
          {
            heading: "Angles with a plane",
            body: "To find the angle between a line and a plane, draw a right-angled triangle containing the line, its projection onto the plane, and the perpendicular to the plane. For a right pyramid with apex $V$ above the centre $O$ of the base, the angle between an edge $VA$ and the base is angle $VAO$, with $\\tan(VAO)=\\frac{VO}{AO}$. Always sketch the triangle and label known lengths.",
          },
        ],
        keyFormulas: [
          {
            name: "3D distance",
            statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
          },
          { name: "Pyramid / cone volume", statement: "$V=\\frac13Ah$" },
        ],
        workedExample: {
          problem: "Find the volume of a cone of radius $3$ and height $4$.",
          solution: "$V=\\frac13\\pi(3)^2(4)=12\\pi$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5], y: [-1.5, 6] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [3, 0],
                  [0, 4],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [0, 0], from: [3, 0], to: [0, 4] },
              { t: "label", at: [1.5, -0.7], text: "$r=3$" },
              { t: "label", at: [-0.7, 2], text: "$h=4$" },
              { t: "label", at: [1.3, 2.3], text: "$l=5$" },
            ],
            caption:
              "The axial cross-section of the cone is a right triangle with $l=\\sqrt{3^2+4^2}=5$.",
          },
        },
      },
      questions: [
        {
          id: "aasl-u3-solids-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The points $A(1,2,3)$ and $B(4,6,15)$ are given. Find the distance $AB$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sqrt{25}$" },
              { id: "b", text: "$169$" },
              { id: "c", text: "$13$" },
              { id: "d", text: "$19$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "3D distance",
                statement: "$d=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$",
              },
            ],
            steps: [
              {
                reasoning: "Find the coordinate differences: $3$, $4$, $12$.",
                working: "AB=\\sqrt{3^2+4^2+12^2}=\\sqrt{9+16+144}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\sqrt{169}=13",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $13$",
            commonErrors: [
              "Adding the differences ($19$) instead of using Pythagoras.",
              "Forgetting the square root ($169$).",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A cone has base radius $6$ cm and vertical height $8$ cm. Find (a) its slant height, (b) its volume in terms of $\\pi$. Enter the slant height and the coefficient of $\\pi$ in the volume.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Slant height (cm)", answer: 10 },
              { label: "(b) Volume coefficient of $\\pi$", answer: 96 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$l^2=r^2+h^2$",
              },
              {
                kind: "formula",
                name: "Cone volume",
                statement: "$V=\\frac13\\pi r^2h$",
              },
            ],
            steps: [
              {
                reasoning: "Apply Pythagoras.",
                working: "l=\\sqrt{36+64}=10",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the volume formula.",
                working: "V=\\frac13\\pi(6^2)(8)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=96\\pi\\ \\text{cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $10$ cm (b) $96\\pi$ cm$^3$",
            commonErrors: [
              "Using the slant height instead of the vertical height in the volume.",
              "Omitting the factor $\\frac13$.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A right pyramid has a square base of side $6$ cm and vertical height $4$ cm. Its apex is directly above the centre of the base. Find the angle between a sloping edge and the base. Give your answer in degrees correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Angle ($^\\circ$)", answer: 43.3, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Angle between line and plane",
                statement:
                  "The angle between a line and a plane is the angle between the line and its projection onto the plane.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The projection of the edge onto the base is half the diagonal.",
                working:
                  "\\text{diagonal}=6\\sqrt2,\\quad \\text{half}=3\\sqrt2=4.243",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "In the right triangle with height $4$: use tangent.",
                working: "\\tan\\theta=\\frac{4}{3\\sqrt2}=0.9428",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse tangent.",
                working: "\\theta=43.31^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "\\theta=43.3^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$43.3^\\circ$",
            commonErrors: [
              "Using half the side ($3$) instead of half the diagonal.",
              "Using the full diagonal.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "$VABCD$ is a right pyramid. The base $ABCD$ is a square of side $10$ cm and the centre of the base is $O$. The apex $V$ is directly above $O$ with $VO=12$ cm. Let $M$ be the midpoint of $AB$.",
          parts: [
            { label: "a", prompt: "Show that $AO=5\\sqrt2$ cm.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the length of the sloping edge $VA$, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find the angle between $VA$ and the base, correct to 3 significant figures.",
              marks: 2,
            },
            { label: "d", prompt: "Find the volume of the pyramid.", marks: 2 },
            {
              label: "e",
              prompt: "Find the exact total surface area of the pyramid.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$a^2+b^2=c^2$ in a right-angled triangle.",
              },
              {
                kind: "formula",
                name: "Pyramid volume",
                statement: "$V=\\frac13Ah$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The diagonal $AC$ of a square of side $10$.",
                working: "AC=\\sqrt{10^2+10^2}=10\\sqrt2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$O$ is the midpoint of $AC$ (AG).",
                working: "AO=5\\sqrt2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Triangle $VOA$ is right-angled at $O$.",
                working: "VA=\\sqrt{12^2+(5\\sqrt2)^2}=\\sqrt{144+50}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "VA=\\sqrt{194}=13.9\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use tangent in triangle $VOA$.",
                working: "\\tan\\theta=\\frac{12}{5\\sqrt2}=1.697",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "\\theta=59.5^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use the pyramid volume formula with base area $100$.",
                working: "V=\\frac13(100)(12)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "V=400\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Slant height of a face: $OM=5$ and triangle $VOM$ is right-angled.",
                working: "VM=\\sqrt{12^2+5^2}=13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Area of the four triangular faces.",
                working: "4\\times\\frac12\\times10\\times13=260",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Add the base.",
                working: "260+100=360\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $13.9$ cm (c) $59.5^\\circ$ (d) $400$ cm$^3$ (e) $360$ cm$^2$",
            commonErrors: [
              "Using $VA$ as the slant height of a face.",
              "Forgetting the base in the total surface area.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The points $A(2,-1,4)$ and $B(8,3,-2)$ are given. Find the coordinates of the midpoint $M$ of $AB$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(4,1,1)$" },
              { id: "b", text: "$(5,1,1)$" },
              { id: "c", text: "$(6,2,-1)$" },
              { id: "d", text: "$(5,1,-1)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Midpoint",
                statement:
                  "$M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$",
              },
            ],
            steps: [
              {
                reasoning: "Average the coordinates of $A$ and $B$.",
                working:
                  "M=\\left(\\frac{2+8}{2},\\frac{-1+3}{2},\\frac{4-2}{2}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate each coordinate.",
                working: "M=(5,1,1)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $(5,1,1)$",
            commonErrors: [
              "Adding the coordinates instead of averaging.",
              "Forgetting to halve the $z$-coordinate sum.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A sphere has radius $6$ cm. Find its volume in terms of $\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$72\\pi$ cm$^3$" },
              { id: "b", text: "$144\\pi$ cm$^3$" },
              { id: "c", text: "$288\\pi$ cm$^3$" },
              { id: "d", text: "$864\\pi$ cm$^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sphere volume",
                statement: "$V=\\frac43\\pi r^3$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $r=6$ into the formula.",
                working: "V=\\frac43\\pi(6)^3=\\frac43\\pi(216)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=288\\pi\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $288\\pi$ cm$^3$",
            commonErrors: [
              "Using $\\frac43\\pi r^2$ or forgetting to cube the radius.",
              "Writing $4\\pi r^3$ (surface area formula) instead.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Find the distance between the points $P(0,1,2)$ and $Q(3,5,6)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$5\\sqrt2$" },
              { id: "c", text: "$\\sqrt{41}$" },
              { id: "d", text: "$\\sqrt{33}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "3D distance",
                statement: "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$",
              },
            ],
            steps: [
              {
                reasoning: "Find the coordinate differences $3$, $4$, $4$.",
                working: "PQ=\\sqrt{3^2+4^2+4^2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "PQ=\\sqrt{9+16+16}=\\sqrt{41}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\sqrt{41}$",
            commonErrors: [
              "Adding the differences ($11$) instead of using Pythagoras.",
              "Squaring only two of the differences.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q8",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A cylinder has radius $5$ cm and height $8$ cm. Find its volume in terms of $\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$80\\pi$ cm$^3$" },
              { id: "b", text: "$100\\pi$ cm$^3$" },
              { id: "c", text: "$200\\pi$ cm$^3$" },
              { id: "d", text: "$400\\pi$ cm$^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cylinder volume",
                statement: "$V=\\pi r^2h$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute into the volume formula.",
                working: "V=\\pi(5^2)(8)=\\pi(25)(8)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=200\\pi\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $200\\pi$ cm$^3$",
            commonErrors: [
              "Using $2\\pi rh$ (surface area) instead of $\\pi r^2h$.",
              "Halving the result (confusing with a cone).",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A cone has base radius $3$ cm and vertical height $4$ cm. Find the angle between the slant edge and the base, in degrees correct to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$41.8^\\circ$" },
              { id: "b", text: "$36.9^\\circ$" },
              { id: "c", text: "$48.6^\\circ$" },
              { id: "d", text: "$53.1^\\circ$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Angle between line and plane",
                statement:
                  "The angle between a line and a plane is the angle between the line and its projection onto the plane.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The projection of the slant edge is the radius, so the triangle has opposite $4$ and adjacent $3$.",
                working: "\\tan\\theta=\\frac{4}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\theta=53.1^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $53.1^\\circ$",
            commonErrors: [
              "Taking $\\tan\\theta=\\frac{3}{4}$ (giving $36.9^\\circ$), which is the angle with the vertical.",
              "Using the slant height instead of the height.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q10",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A right pyramid has a square base of side $6$ cm and vertical height $4$ cm. Find its volume.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$96$ cm$^3$" },
              { id: "b", text: "$24$ cm$^3$" },
              { id: "c", text: "$48$ cm$^3$" },
              { id: "d", text: "$144$ cm$^3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pyramid volume",
                statement: "$V=\\frac13Ah$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Base area is $6^2=36$; substitute into the formula.",
                working: "V=\\frac13(36)(4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=48\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $48$ cm$^3$",
            commonErrors: [
              "Omitting the factor $\\frac13$ (gives $144$).",
              "Using the slant height of a face instead of the vertical height.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A cone has base radius $5$ cm and vertical height $12$ cm. Find (a) its slant height (b) its volume, giving the coefficient of $\\pi$ in your answer.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Slant height (cm)", answer: 13 },
              { label: "(b) Coefficient of $\\pi$ in volume", answer: 100 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$l^2=r^2+h^2$",
              },
              {
                kind: "formula",
                name: "Cone volume",
                statement: "$V=\\frac13\\pi r^2h$",
              },
            ],
            steps: [
              {
                reasoning: "Apply Pythagoras in the vertical cross-section.",
                working: "l=\\sqrt{5^2+12^2}=\\sqrt{169}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate the slant height.",
                working: "l=13\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute into the volume formula.",
                working: "V=\\frac13\\pi(5^2)(12)=\\frac13\\pi(300)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=100\\pi\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $13$ cm (b) $100\\pi$ cm$^3$",
            commonErrors: [
              "Using the slant height $13$ instead of the vertical height $12$ in the volume formula.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A right pyramid has a square base of side $10$ cm and vertical height $8$ cm, with the apex directly above the centre of the base. Find the angle between a sloping edge and the base, in degrees correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "Angle ($^\\circ$)", answer: 48.6, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Angle between line and plane",
                statement:
                  "The angle between a line and a plane is the angle between the line and its projection onto the plane.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The projection of the edge onto the base runs from the centre to a corner: half the diagonal.",
                working:
                  "\\text{half-diagonal}=\\frac{10\\sqrt2}{2}=5\\sqrt2\\approx7.071",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use tangent in the right triangle with height $8$.",
                working: "\\tan\\theta=\\frac{8}{5\\sqrt2}=1.1314",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the inverse tangent.",
                working: "\\theta=48.59^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "\\theta=48.6^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$48.6^\\circ$",
            commonErrors: [
              "Using half the side ($5$) instead of half the diagonal.",
              "Using the slant height of a face instead of the edge length.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q13",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A sphere has volume $288\\pi$ cm$^3$. Find (a) its radius (b) its total surface area, giving the coefficient of $\\pi$ in your answer.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Radius (cm)", answer: 6 },
              {
                label: "(b) Coefficient of $\\pi$ in surface area",
                answer: 144,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sphere volume",
                statement: "$V=\\frac43\\pi r^3$",
              },
              {
                kind: "formula",
                name: "Sphere surface area",
                statement: "$A=4\\pi r^2$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the volume equation and simplify.",
                working: "\\frac43\\pi r^3=288\\pi\\Rightarrow r^3=216",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the cube root (radius positive).",
                working: "r=6\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the surface area formula.",
                working: "A=4\\pi(6^2)=144\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coefficient.",
                working: "144",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $6$ cm (b) $144\\pi$ cm$^2$",
            commonErrors: [
              "Using $r^2=216$ instead of $r^3=216$.",
              "Writing the curved area only and forgetting the factor $4$.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q14",
          difficulty: "core",
          paper: "1",
          totalMarks: 4,
          stem: "A cylinder has radius $4$ cm and height $10$ cm. Find (a) the coefficient of $\\pi$ in its curved surface area (b) the coefficient of $\\pi$ in its total surface area.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Curved surface coefficient of $\\pi$", answer: 80 },
              { label: "(b) Total surface coefficient of $\\pi$", answer: 112 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cylinder surface areas",
                statement:
                  "Curved area $=2\\pi rh$; total area $=2\\pi rh+2\\pi r^2$",
              },
            ],
            steps: [
              {
                reasoning: "Curved surface area of a cylinder.",
                working: "2\\pi rh=2\\pi(4)(10)=80\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coefficient.",
                working: "80",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Add the two circular ends.",
                working: "A=80\\pi+2\\pi(16)=80\\pi+32\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the coefficient.",
                working: "112",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $80\\pi$ cm$^2$ (b) $112\\pi$ cm$^2$",
            commonErrors: [
              "Forgetting the two circular ends in the total surface area.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "A right circular cylinder has radius $6$ cm and height $8$ cm. A right circular cone has the same base radius $6$ cm and the same vertical height $8$ cm.",
          parts: [
            {
              label: "a",
              prompt: "Find the volume of the cylinder, in terms of $\\pi$.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find the volume of the cone, in terms of $\\pi$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the slant height of the cone.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the curved surface area of the cone, in terms of $\\pi$.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find the angle between the slant edge of the cone and its base, in degrees correct to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cylinder and cone volumes",
                statement:
                  "$V_{\\text{cyl}}=\\pi r^2h$, $V_{\\text{cone}}=\\frac13\\pi r^2h$",
              },
              {
                kind: "formula",
                name: "Cone curved surface",
                statement: "$A=\\pi rl$ where $l$ is the slant height",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Cylinder volume with $r=6$, $h=8$.",
                working: "V=\\pi(6^2)(8)=288\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the answer.",
                working: "288\\pi\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Cone volume is one third of the cylinder's.",
                working: "V=\\frac13\\pi(6^2)(8)=96\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the answer.",
                working: "96\\pi\\text{ cm}^3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Pythagoras in the vertical cross-section.",
                working: "l=\\sqrt{6^2+8^2}=\\sqrt{100}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "l=10\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Curved surface area $\\pi rl$.",
                working: "A=\\pi(6)(10)=60\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the answer.",
                working: "60\\pi\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The projection of the slant edge onto the base is the radius.",
                working: "\\tan\\theta=\\frac{8}{6}=1.3333",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate and round.",
                working: "\\theta=53.13^\\circ\\approx53.1^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $288\\pi$ cm$^3$ (b) $96\\pi$ cm$^3$ (c) $10$ cm (d) $60\\pi$ cm$^2$ (e) $53.1^\\circ$",
            commonErrors: [
              "Using the vertical height $8$ instead of the slant height in the curved surface area.",
              "Omitting the factor $\\frac13$ in the cone volume.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "The points $A(1,2,3)$, $B(5,6,9)$ and $C(-1,0,2)$ are given.",
          parts: [
            {
              label: "a",
              prompt: "Find the coordinates of the midpoint $M$ of $AB$.",
              marks: 2,
            },
            { label: "b", prompt: "Find the length $AB$.", marks: 2 },
            { label: "c", prompt: "Find the length $AM$.", marks: 2 },
            { label: "d", prompt: "Find the length $MC$.", marks: 2 },
            {
              label: "e",
              prompt: "Find the distance of $M$ from the origin $O$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "3D distance and midpoint",
                statement:
                  "$d=\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$ and $M=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2},\\frac{z_1+z_2}{2}\\right)$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Average the coordinates of $A$ and $B$.",
                working:
                  "M=\\left(\\frac{1+5}{2},\\frac{2+6}{2},\\frac{3+9}{2}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "M=(3,4,6)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the distance formula.",
                working: "AB=\\sqrt{4^2+4^2+6^2}=\\sqrt{68}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "AB=2\\sqrt{17}\\approx8.25",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$M$ is the midpoint so $AM=\\frac12AB$; equivalently use the distance formula on $A(1,2,3)$ and $M(3,4,6)$.",
                working: "AM=\\sqrt{2^2+2^2+3^2}=\\sqrt{17}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "AM=\\sqrt{17}\\approx4.12",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Distance from $M(3,4,6)$ to $C(-1,0,2)$.",
                working: "MC=\\sqrt{4^2+4^2+4^2}=\\sqrt{48}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "MC=4\\sqrt3\\approx6.93",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Distance from $M(3,4,6)$ to the origin.",
                working: "OM=\\sqrt{3^2+4^2+6^2}=\\sqrt{61}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "Evaluate.",
                working: "OM=\\sqrt{61}\\approx7.81",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $(3,4,6)$ (b) $2\\sqrt{17}\\approx8.25$ (c) $\\sqrt{17}\\approx4.12$ (d) $4\\sqrt3\\approx6.93$ (e) $\\sqrt{61}\\approx7.81$",
            commonErrors: [
              "Forgetting to square each difference in the distance formula.",
              "Using $B$ instead of $M$ when finding $AM$.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The diagram shows the axial cross-section of a cone with radius $6$ and perpendicular height $8$. Find the volume of the cone.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 8], y: [-1.5, 10] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [6, 0],
                  [0, 8],
                ],
                fill: "url(#g-blue)",
              },
              { t: "rightAngle", at: [0, 0], from: [6, 0], to: [0, 8] },
              { t: "label", at: [3, -0.8], text: "$r=6$" },
              { t: "label", at: [-0.8, 4], text: "$h=8$" },
              { t: "label", at: [2.4, 4.4], text: "$l=10$" },
            ],
            caption: "The cross-section is a $6$-$8$-$10$ right triangle.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$96\\pi$" },
              { id: "b", text: "$288\\pi$" },
              { id: "c", text: "$48\\pi$" },
              { id: "d", text: "$192\\pi$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Volume of a cone",
                statement: "$V=\\frac13\\pi r^2h$",
              },
            ],
            steps: [
              {
                reasoning: "Read $r=6$ and $h=8$ from the diagram.",
                working: "V=\\frac13\\pi(6)^2(8)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "V=\\frac13\\pi\\times288=96\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $96\\pi$",
            commonErrors: [
              "Using $\\frac12$ instead of $\\frac13$ (cylinder-like), giving $288\\pi$.",
            ],
          },
        },
        {
          id: "aasl-u3-solids-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The diagram shows a vertical cross-section of a right pyramid through its apex $V$ and the centre $O$ of the square base. $O$ lies on the base, $A$ is a vertex of the base, $AO=5$ and the perpendicular height $VO=12$. Find the angle $\\theta$ between the edge $VA$ and the base, correct to 1 decimal place.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 8], y: [-1.5, 14] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "polygon",
                points: [
                  [0, 0],
                  [5, 0],
                  [0, 12],
                ],
                fill: "url(#g-green)",
              },
              { t: "rightAngle", at: [0, 0], from: [5, 0], to: [0, 12] },
              {
                t: "angle",
                at: [5, 0],
                from: [0, 0],
                to: [0, 12],
                radius: 1,
                label: "$\\theta$",
              },
              { t: "label", at: [0, 0], text: "O", offset: [-0.5, -0.5] },
              { t: "label", at: [5, 0], text: "A", offset: [0.4, -0.5] },
              { t: "label", at: [0, 12], text: "V", offset: [-0.5, 0.3] },
              { t: "label", at: [2.5, -0.7], text: "$AO=5$" },
              { t: "label", at: [-0.9, 6], text: "$VO=12$" },
            ],
            caption:
              "The angle between $VA$ and the base is the angle $VAO$ in this right triangle.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "$\\theta$ ($^\\circ$)", answer: 67.4, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Angle between line and plane",
                statement:
                  "Use the right triangle formed by the line, its projection on the plane, and the perpendicular to the plane.",
              },
              {
                kind: "formula",
                name: "Tangent ratio",
                statement:
                  "$\\tan\\theta=\\frac{\\text{opposite}}{\\text{adjacent}}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "In right triangle $VOA$, $\\tan\\theta=\\frac{VO}{AO}=\\frac{12}{5}$.",
                working: "\\tan\\theta=\\frac{12}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate with inverse tangent.",
                working: "\\theta=\\tan^{-1}(2.4)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Give the answer to 1 d.p.",
                working: "\\theta=67.4^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\theta=67.4^\\circ$",
            commonErrors: [
              "Using $\\tan^{-1}(\\frac{5}{12})=22.6^\\circ$ — the complement, measured from the plane instead of from the perpendicular.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u3-triangles",
      title: "Sine rule, cosine rule, area and bearings",
      skill:
        "Solve triangles with the sine and cosine rules, including the ambiguous case, find areas, and solve bearing problems.",
      lesson: {
        sections: [
          {
            heading: "Choosing the rule",
            body: "Use the sine rule $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}$ when you know an angle and its opposite side. Use the cosine rule $c^2=a^2+b^2-2ab\\cos C$ when you know two sides and the included angle (or three sides). The area of a triangle is $\\frac12ab\\sin C$.",
          },
          {
            heading: "Ambiguous case and bearings",
            body: "Given two sides and a non-included angle, the sine rule can give two angles: $\\theta$ and $180^\\circ-\\theta$. Accept both when each gives a valid triangle (angle sum below $180^\\circ$). Bearings are measured clockwise from north using three figures. The back bearing differs by $180^\\circ$. Draw a diagram with a north line at each point and use parallel lines: co-interior angles sum to $180^\\circ$.",
          },
        ],
        keyFormulas: [
          {
            name: "Sine rule",
            statement:
              "$\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$",
          },
          { name: "Cosine rule", statement: "$c^2=a^2+b^2-2ab\\cos C$" },
          { name: "Area", statement: "$A=\\frac12ab\\sin C$" },
        ],
        workedExample: {
          problem: "In triangle $ABC$, $a=3$, $b=5$, $C=60^\\circ$. Find $c$.",
          solution:
            "$c^2=9+25-2(3)(5)\\cos60^\\circ=34-15=19$, so $c=\\sqrt{19}\\approx4.36$.",
          figure: triangleRuleFigure({
            sideBC: "$a=3$",
            sideCA: "$b=5$",
            angleC: "$60^\\circ$",
            caption: "Two sides and the included angle: use the cosine rule.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u3-triangles-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In triangle $ABC$, $A=30^\\circ$, $B=45^\\circ$ and $BC=5$. Find the exact length of $AC$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5\\sqrt3$" },
              { id: "b", text: "$\\dfrac52$" },
              { id: "c", text: "$\\dfrac{5\\sqrt2}{2}$" },
              { id: "d", text: "$5\\sqrt2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{AC}{\\sin B}=\\frac{BC}{\\sin A}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Side $BC$ is opposite $A$ and $AC$ is opposite $B$.",
                working: "\\frac{AC}{\\sin45^\\circ}=\\frac{5}{\\sin30^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute exact values.",
                working:
                  "AC=\\frac{5\\times\\frac{\\sqrt2}{2}}{\\frac12}=5\\sqrt2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $5\\sqrt2$",
            commonErrors: [
              "Swapping the sines (using $\\sin30^\\circ$ for $AC$'s opposite angle).",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q2",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "A ship leaves port $P$ and sails $12$ km on a bearing of $040^\\circ$. It then sails $9$ km on a bearing of $130^\\circ$ to reach point $Q$. Find (a) the distance $PQ$ in km, (b) the bearing of $P$ from $Q$, correct to the nearest degree.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $PQ$ (km)", answer: 15 },
              {
                label: "(b) Bearing of $P$ from $Q$ ($^\\circ$)",
                answer: 257,
                tolerance: 0.5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$c^2=a^2+b^2$",
              },
              {
                kind: "principle",
                name: "Back bearing",
                statement:
                  "The bearing of $P$ from $Q$ differs from the bearing of $Q$ from $P$ by $180^\\circ$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The two legs differ in bearing by $130^\\circ-40^\\circ=90^\\circ$, so the path has a right angle at the turning point.",
                working: "PQ=\\sqrt{12^2+9^2}=\\sqrt{225}=15",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Distance.",
                working: "PQ=15\\text{ km}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Angle between $PQ$ and the first leg at $P$.",
                working:
                  "\\tan\\alpha=\\frac{9}{12}\\Rightarrow\\alpha=36.87^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Bearing of $Q$ from $P$ is $40^\\circ+36.87^\\circ=76.87^\\circ$; the back bearing adds $180^\\circ$.",
                working:
                  "76.87^\\circ+180^\\circ=256.87^\\circ\\approx257^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $15$ km (b) $257^\\circ$",
            commonErrors: [
              "Giving the bearing of $Q$ from $P$ ($077^\\circ$) instead of $P$ from $Q$.",
              "Subtracting $\\alpha$ from $40^\\circ$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "In triangle $ABC$, $AB=8$ cm, $AC=6$ cm and the area is $12\\sqrt3$ cm$^2$. Angle $A$ is obtuse. Find (a) angle $A$ in degrees, (b) the length of $BC$, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Angle $A$ ($^\\circ$)", answer: 120 },
              { label: "(b) $BC$ (cm)", answer: 12.2, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a triangle",
                statement: "$\\frac12ab\\sin C$",
              },
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$a^2=b^2+c^2-2bc\\cos A$",
              },
            ],
            steps: [
              {
                reasoning: "Set up the area formula and solve for $\\sin A$.",
                working:
                  "\\tfrac12(8)(6)\\sin A=12\\sqrt3\\Rightarrow\\sin A=\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$A$ is obtuse.",
                working: "A=120^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Apply the cosine rule.",
                working: "BC^2=64+36-2(8)(6)\\cos120^\\circ=100+48",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "BC=\\sqrt{148}=2\\sqrt{37}=12.2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $120^\\circ$ (b) $BC=2\\sqrt{37}\\approx12.2$ cm",
            commonErrors: [
              "Giving $A=60^\\circ$ despite being told it is obtuse.",
              "Using $\\cos120^\\circ=+\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "In triangle $ABC$, angle $A=40^\\circ$, $AB=10$ cm and $BC=7$ cm. There are two possible triangles. Give lengths and angles to 3 significant figures.",
          parts: [
            {
              label: "a",
              prompt: "Find the two possible sizes of angle $C$.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Hence find the two possible lengths of $AC$.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the area of the larger of the two triangles.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Show that no triangle exists if $BC=6$ cm instead.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{\\sin C}{c}=\\frac{\\sin A}{a}$",
              },
              {
                kind: "principle",
                name: "Ambiguous case",
                statement:
                  "$\\sin\\theta=\\sin(180^\\circ-\\theta)$, so two angles may be possible.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply the sine rule.",
                working:
                  "\\frac{\\sin C}{10}=\\frac{\\sin40^\\circ}{7}\\Rightarrow\\sin C=0.9183",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Acute solution.",
                working: "C=66.7^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Obtuse solution $180^\\circ-66.7^\\circ$.",
                working: "C=113.3^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Angle $B$ in the first triangle: $180^\\circ-40^\\circ-66.67^\\circ=73.33^\\circ$; apply the sine rule.",
                working:
                  "AC=\\frac{7\\sin73.33^\\circ}{\\sin40^\\circ}=10.4\\text{ cm}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Angle $B$ in the second triangle: $180^\\circ-40^\\circ-113.33^\\circ=26.67^\\circ$.",
                working: "AC=\\frac{7\\sin26.67^\\circ}{\\sin40^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "AC=4.89\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "The larger triangle has $AC=10.4$; use the area formula with angle $A$.",
                working: "\\tfrac12(10)(10.43)\\sin40^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "33.5\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "With $BC=6$, the sine rule gives $\\sin C=\\frac{10\\sin40^\\circ}{6}$.",
                working: "\\sin C=1.071",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "This exceeds $1$, which is impossible, so no triangle exists.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $66.7^\\circ$ or $113^\\circ$ (113.3) (b) $AC=10.4$ cm or $4.89$ cm (c) $33.5$ cm$^2$ (d) $\\sin C>1$",
            commonErrors: [
              "Giving only the acute solution.",
              "Using the wrong angle pairing in the sine rule.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q5",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In triangle $ABC$, $a=5$, $b=7$ and $C=60^\\circ$. Find the length of $c$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sqrt{39}$" },
              { id: "b", text: "$\\sqrt{59}$" },
              { id: "c", text: "$2\\sqrt{39}$" },
              { id: "d", text: "$\\sqrt{89}$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$c^2=a^2+b^2-2ab\\cos C$",
              },
            ],
            steps: [
              {
                reasoning: "Substitute the two sides and the included angle.",
                working: "c^2=25+49-2(5)(7)\\cos60^\\circ=74-35",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "c=\\sqrt{39}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\sqrt{39}$",
            commonErrors: [
              "Adding the squares ($\\sqrt{89}$) and ignoring the $-2ab\\cos C$ term.",
              "Using $\\cos60^\\circ=1$ instead of $\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Two sides of a triangle are $8$ cm and $10$ cm and the included angle is $30^\\circ$. Find the area of the triangle.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$40$ cm$^2$" },
              { id: "b", text: "$20$ cm$^2$" },
              { id: "c", text: "$80$ cm$^2$" },
              { id: "d", text: "$10\\sqrt3$ cm$^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a triangle",
                statement: "$A=\\frac12ab\\sin C$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the area formula with the included angle.",
                working: "A=\\frac12(8)(10)\\sin30^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "A=40\\times\\frac12=20\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $20$ cm$^2$",
            commonErrors: [
              "Using $\\sin30^\\circ=1$ or omitting it entirely.",
              "Forgetting the factor $\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In triangle $ABC$, $BC=12$, $AC=9$ and angle $A=50^\\circ$. Angle $B$ is acute. Find angle $B$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$35.1^\\circ$" },
              { id: "b", text: "$144.9^\\circ$" },
              { id: "c", text: "$41.8^\\circ$" },
              { id: "d", text: "$54.9^\\circ$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{b}{\\sin B}=\\frac{a}{\\sin A}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Side $AC=b$ is opposite $B$ and $BC=a$ is opposite $A$.",
                working:
                  "\\frac{\\sin B}{9}=\\frac{\\sin50^\\circ}{12}\\Rightarrow\\sin B=0.5752",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$B$ is acute, so take the acute solution.",
                working: "B=35.1^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $35.1^\\circ$",
            commonErrors: [
              "Giving the obtuse solution $144.9^\\circ$ although $B$ is stated to be acute.",
              "Pairing the wrong side with the wrong angle.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A ship sails $10$ km from $P$ on a bearing of $060^\\circ$ to $Q$, then $8$ km on a bearing of $150^\\circ$ to $R$. Find the distance $PR$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\sqrt{41}$ km" },
              { id: "b", text: "$\\sqrt{200}$ km" },
              { id: "c", text: "$18$ km" },
              { id: "d", text: "$2\\sqrt{29}$ km" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$c^2=a^2+b^2$",
              },
            ],
            steps: [
              {
                reasoning:
                  "The change in bearing is $150^\\circ-60^\\circ=90^\\circ$, so the two legs of the journey are perpendicular.",
                working: "PQ\\perp QR",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Apply Pythagoras to triangle $PQR$ (right-angled at $Q$).",
                working: "PR=\\sqrt{10^2+8^2}=\\sqrt{164}=2\\sqrt{41}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $2\\sqrt{41}$ km ($\\approx12.8$ km)",
            commonErrors: [
              "Adding the distances ($18$ km).",
              "Using the cosine rule with the wrong included angle.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "In triangle $ABC$, $a=7$, $b=9$ and $C=120^\\circ$. Find the length of $c$, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$c$ (3 s.f.)", answer: 13.9, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$c^2=a^2+b^2-2ab\\cos C$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Substitute into the cosine rule, noting $\\cos120^\\circ=-\\frac12$.",
                working: "c^2=49+81-2(7)(9)\\cos120^\\circ=130+63",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "c=\\sqrt{193}=13.892",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Round to 3 s.f.",
                working: "c=13.9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$c=13.9$",
            commonErrors: [
              "Using $\\cos120^\\circ=+\\frac12$ and getting $c^2=67$.",
              "Forgetting to take the square root.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q10",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "In triangle $ABC$, $AB=6$, $BC=7$ and $AC=8$. Find the area of the triangle, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Area (3 s.f.)", answer: 20.3, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$\\cos A=\\frac{b^2+c^2-a^2}{2bc}$",
              },
              {
                kind: "formula",
                name: "Area of a triangle",
                statement: "$A=\\frac12ab\\sin C$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Find $\\cos A$ with the cosine rule, where $a=BC=7$ is opposite $A$.",
                working:
                  "\\cos A=\\frac{6^2+8^2-7^2}{2(6)(8)}=\\frac{51}{96}=0.5313",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate angle $A$.",
                working: "A=57.91^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Apply the area formula using the two sides enclosing $A$.",
                working: "\\text{Area}=\\frac12(6)(8)\\sin57.91^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\text{Area}=20.3\\text{ (3 s.f.)}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$20.3$ (units$^2$)",
            commonErrors: [
              "Pairing the wrong side as opposite $A$.",
              "Using degrees on a calculator set to radians for $\\sin A$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q11",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "In triangle $ABC$, $BC=6$ cm, $AB=8$ cm and angle $A=35^\\circ$. Find the two possible values of angle $C$, correct to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [
              {
                label: "Solution 1 ($^\\circ$)",
                answer: 49.9,
                tolerance: 0.05,
              },
              {
                label: "Solution 2 ($^\\circ$)",
                answer: 130.1,
                tolerance: 0.05,
              },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{\\sin C}{c}=\\frac{\\sin A}{a}$",
              },
              {
                kind: "principle",
                name: "Ambiguous case",
                statement:
                  "$\\sin\\theta=\\sin(180^\\circ-\\theta)$, so two angles may be possible.",
              },
            ],
            steps: [
              {
                reasoning: "Apply the sine rule with $a=BC=6$ and $c=AB=8$.",
                working:
                  "\\frac{\\sin C}{8}=\\frac{\\sin35^\\circ}{6}\\Rightarrow\\sin C=0.7648",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Find the acute solution.",
                working: "C=49.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "The obtuse solution is $180^\\circ-49.9^\\circ$; check it is valid since $35^\\circ+130.1^\\circ<180^\\circ$.",
                working: "C=130.1^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Both triangles are valid, so give both values.",
                working: "C=49.9^\\circ\\text{ or }130.1^\\circ",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$C=49.9^\\circ$ or $C=130.1^\\circ$",
            commonErrors: [
              "Giving only the acute solution.",
              "Rejecting the obtuse solution without checking $A+C<180^\\circ$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q12",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 5,
          stem: "From a point $P$, a ship sails $14$ km on a bearing of $050^\\circ$ to $Q$ and then $9$ km on a bearing of $120^\\circ$ to $R$.",
          parts: [
            { label: "a", prompt: "Find angle $PQR$.", marks: 2 },
            {
              label: "b",
              prompt:
                "Find the distance $PR$ in km, correct to 3 significant figures.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Angle $PQR$ ($^\\circ$)", answer: 110 },
              { label: "(b) $PR$ (km)", answer: 19.1, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Back bearing",
                statement:
                  "The bearing of $P$ from $Q$ differs from the bearing of $Q$ from $P$ by $180^\\circ$.",
              },
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$c^2=a^2+b^2-2ab\\cos C$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The bearing of $P$ from $Q$ is the reverse of $050^\\circ$, namely $230^\\circ$.",
                working: "050^\\circ+180^\\circ=230^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Angle $PQR$ is the difference between $230^\\circ$ and $120^\\circ$.",
                working: "\\angle PQR=230^\\circ-120^\\circ=110^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Apply the cosine rule in triangle $PQR$ with the included angle $110^\\circ$.",
                working: "PR^2=14^2+9^2-2(14)(9)\\cos110^\\circ=277+86.2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "PR^2=363.2,\\quad PR=19.06",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Round to 3 s.f.",
                working: "PR=19.1\\text{ km}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $110^\\circ$ (b) $19.1$ km",
            commonErrors: [
              "Using $120^\\circ-50^\\circ=70^\\circ$ as the included angle.",
              "Subtracting $180^\\circ$ in the wrong direction for the reverse bearing.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "In triangle $ABC$, $BC=7$ cm, $CA=9$ cm and $AB=11$ cm. Give lengths and angles to 3 significant figures.",
          parts: [
            { label: "a", prompt: "Find angle $ACB$.", marks: 3 },
            { label: "b", prompt: "Find angle $BAC$.", marks: 3 },
            { label: "c", prompt: "Find angle $CBA$.", marks: 1 },
            { label: "d", prompt: "Find the area of the triangle.", marks: 2 },
            {
              label: "e",
              prompt: "Find the perimeter of the triangle.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$\\cos C=\\frac{a^2+b^2-c^2}{2ab}$",
              },
              {
                kind: "formula",
                name: "Area of a triangle",
                statement: "$A=\\frac12ab\\sin C$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the cosine rule for angle $C$, opposite the longest side $AB=11$.",
                working: "\\cos C=\\frac{7^2+9^2-11^2}{2(7)(9)}=\\frac{9}{126}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Simplify.",
                working: "\\cos C=\\frac1{14}=0.07143",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Evaluate.",
                working: "C=85.9^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the cosine rule for angle $A$.",
                working:
                  "\\cos A=\\frac{9^2+11^2-7^2}{2(9)(11)}=\\frac{153}{198}=0.7727",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "A=39.4^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Round.",
                working: "A=39.4^\\circ\\text{ (3 s.f.)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Use the angle sum.",
                working: "B=180^\\circ-85.9^\\circ-39.4^\\circ=54.7^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Use the area formula with sides $7$ and $9$ enclosing angle $C$.",
                working:
                  "\\text{Area}=\\frac12(7)(9)\\sin85.9^\\circ=31.5(0.9973)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "\\text{Area}=31.4\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Add the three sides.",
                working: "7+9+11=27\\text{ cm}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $85.9^\\circ$ (b) $39.4^\\circ$ (c) $54.7^\\circ$ (d) $31.4$ cm$^2$ (e) $27$ cm",
            commonErrors: [
              "Pairing the wrong side as opposite each angle.",
              "Finding angle $B$ with a second cosine rule instead of the angle sum.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 8,
          stem: "Two ships leave a port $P$. Ship $A$ sails $20$ km on a bearing of $070^\\circ$ to point $Q$, and ship $B$ sails $25$ km on a bearing of $160^\\circ$ to point $R$.",
          parts: [
            {
              label: "a",
              prompt: "Show that angle $QPR=90^\\circ$.",
              marks: 1,
            },
            { label: "b", prompt: "Find the distance $QR$.", marks: 2 },
            {
              label: "c",
              prompt: "Find the bearing of $P$ from $Q$.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Find the bearing of $R$ from $Q$, correct to the nearest degree.",
              marks: 3,
            },
            {
              label: "e",
              prompt: "Find the area of triangle $PQR$.",
              marks: 1,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Pythagoras",
                statement: "$c^2=a^2+b^2$",
              },
              {
                kind: "principle",
                name: "Back bearing",
                statement:
                  "The bearing of $P$ from $Q$ differs from the bearing of $Q$ from $P$ by $180^\\circ$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The two bearings differ by $160^\\circ-70^\\circ=90^\\circ$, so $PQ\\perp PR$ (AG).",
                working: "160^\\circ-70^\\circ=90^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Apply Pythagoras in the right-angled triangle $PQR$.",
                working: "QR=\\sqrt{20^2+25^2}=\\sqrt{1025}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "QR=32.0\\text{ km (3 s.f.)}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Add $180^\\circ$ to the bearing of $Q$ from $P$.",
                working: "070^\\circ+180^\\circ=250^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Find angle $RQP$: $\\tan(RQP)=\\frac{PR}{PQ}=\\frac{25}{20}$.",
                working: "\\angle RQP=51.3^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "$R$ lies clockwise from the direction $P$ as seen from $Q$, so subtract the angle from $250^\\circ$.",
                working: "250^\\circ-51.3^\\circ=198.7^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Round to the nearest degree.",
                working: "199^\\circ",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Use half the product of the perpendicular sides.",
                working: "\\text{Area}=\\frac12(20)(25)=250\\text{ km}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $32.0$ km (c) $250^\\circ$ (d) $199^\\circ$ (e) $250$ km$^2$",
            commonErrors: [
              "Adding $51.3^\\circ$ to $250^\\circ$ instead of subtracting.",
              "Using $\\frac12ab\\sin C$ with a non-included angle pairing.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q15",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "In triangle $ABC$, $a=14$, $A=65^\\circ$ and $B=45^\\circ$. Find the length of $b$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$13.1$" },
              { id: "b", text: "$11.4$" },
              { id: "c", text: "$9.82$" },
              { id: "d", text: "$10.9$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{b}{\\sin B}=\\frac{a}{\\sin A}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the sine rule.",
                working: "b=\\frac{14\\sin45^\\circ}{\\sin65^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "b=\\frac{14(0.7071)}{0.9063}=10.9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $10.9$",
            commonErrors: [
              "Inverting the ratio to get $b=\\frac{14\\sin65^\\circ}{\\sin45^\\circ}\\approx18.0$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q16",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Two sides of a triangle are $12$ cm and $15$ cm and the included angle is $120^\\circ$. Find the area of the triangle.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$90$ cm$^2$" },
              { id: "b", text: "$45\\sqrt3$ cm$^2$" },
              { id: "c", text: "$45\\sqrt2$ cm$^2$" },
              { id: "d", text: "$22.5\\sqrt3$ cm$^2$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Area of a triangle",
                statement: "$A=\\frac12ab\\sin C$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the area formula.",
                working:
                  "A=\\frac12(12)(15)\\sin120^\\circ=90\\times\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Simplify.",
                working: "A=45\\sqrt3\\text{ cm}^2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $45\\sqrt3$ cm$^2$",
            commonErrors: [
              "Using $\\sin120^\\circ=\\frac12$ (that is $\\sin30^\\circ$) and getting $45$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "In the triangle shown, $A=40^\\circ$, $B=60^\\circ$ and $BC=6$. Find the length $CA$.",
          figure: triangleRuleFigure({
            sideBC: "$6$",
            angleA: "$40^\\circ$",
            angleB: "$60^\\circ$",
            caption:
              "Side $BC$ is opposite angle $A$; side $CA$ is opposite angle $B$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$8.08$" },
              { id: "b", text: "$5.51$" },
              { id: "c", text: "$9.33$" },
              { id: "d", text: "$6.62$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Sine rule",
                statement: "$\\frac{CA}{\\sin B}=\\frac{BC}{\\sin A}$",
              },
            ],
            steps: [
              {
                reasoning: "Apply the sine rule with the opposite sides.",
                working: "\\frac{CA}{\\sin60^\\circ}=\\frac{6}{\\sin40^\\circ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "CA=\\frac{6\\sin60^\\circ}{\\sin40^\\circ}=8.08",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $CA=8.08$",
            commonErrors: [
              "Using $\\frac{6\\sin40^\\circ}{\\sin60^\\circ}$ (swapping sines), giving $5.51$.",
            ],
          },
        },
        {
          id: "aasl-u3-triangles-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "In triangle $ABC$, $AB=7$, $BC=10$ and angle $ABC=120^\\circ$, as shown. (a) Find $AC$, correct to 3 significant figures. (b) Find the area of the triangle.",
          figure: triangleRuleFigure({
            sideAB: "$7$",
            sideBC: "$10$",
            angleB: "$120^\\circ$",
            caption: "Two sides and the included angle at $B$.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $AC$", answer: 14.8, tolerance: 0.05 },
              { label: "(b) Area", answer: 30.3, tolerance: 0.05 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Cosine rule",
                statement: "$AC^2=AB^2+BC^2-2(AB)(BC)\\cos B$",
              },
              {
                kind: "formula",
                name: "Area",
                statement: "$A=\\frac12ab\\sin C$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the cosine rule for the side opposite the given angle.",
                working: "AC^2=49+100-140\\cos120^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Evaluate: $\\cos120^\\circ=-\\frac12$.",
                working: "AC^2=149+70=219\\Rightarrow AC=14.8",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply the area formula with the included angle.",
                working:
                  "A=\\frac12(7)(10)\\sin120^\\circ=35\\times\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Evaluate.",
                working: "A=30.3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $AC=14.8$ (b) $30.3$",
            commonErrors: [
              "Using $\\cos120^\\circ=+\\frac12$ and getting $AC=\\sqrt{79}=8.89$.",
              "Using $\\frac12ab\\cos C$ for the area.",
            ],
          },
        },
      ],
    },
  ],
};

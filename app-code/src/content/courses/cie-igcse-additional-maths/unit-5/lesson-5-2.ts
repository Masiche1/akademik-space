import type { Lesson } from "../../../types.ts";

export const lesson52: Lesson = {
  id: "ciam-u5-lesson-5-2",
  code: "1-6",
  title: "Tangents and Line-Circle Intersections",
  goal: "I CAN find tangents to circles and intersections of lines with circles.",
  standards: ["0606: coordinate geometry of circles"],
  vocabulary: [
    {
      term: "Tangent",
      definition:
        "Line touching circle at exactly one point; perpendicular to radius at that point.",
    },
    { term: "Point of contact", definition: "Where tangent meets circle." },
    {
      term: "Discriminant test",
      definition:
        "Substituting line into circle gives quadratic; $\\Delta$ tells number of intersections.",
    },
    { term: "Chord", definition: "Line segment joining two points on circle." },
  ],
  concepts: [
    {
      id: "ciam-u5-s2-tangent",
      title: "Tangents to circles",
      skill: "Find equations of tangents at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "The perpendicularity trick",
            body: "A tangent to a circle is perpendicular to the radius at the point of contact. So the recipe is: find the gradient of the radius from centre to the contact point, take its negative reciprocal for the tangent's gradient, then use $y-y_1=m(x-x_1)$ with the contact point. For a circle centred at the origin this is especially clean — e.g. tangent to $x^2+y^2=r^2$ at $(x_1,y_1)$ has gradient $-\\frac{x_1}{y_1}$.",
            figure: {
              kind: "geometry",
              view: {
                x: [-3, 8],
                y: [-1, 9],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 5,
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 4],
                },
                {
                  t: "line",
                  through: [
                    [7, 1],
                    [-1, 7],
                  ],
                },
                {
                  t: "rightAngle",
                  at: [3, 4],
                  from: [0, 0],
                  to: [7, 1],
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "O",
                  labelOffset: [0.3, 0.3],
                },
                {
                  t: "point",
                  at: [3, 4],
                  label: "P",
                },
              ],
              caption:
                "The tangent at $P$ is perpendicular to the radius $OP$.",
            },
          },
          {
            heading: "Tangent from external point",
            body: "If the question gives an external point and asks for tangents to a circle, first find the points of contact: the tangent length satisfies $T^2=d^2-r^2$ where $d$ is distance from external point to centre. Alternatively, write the tangent equation with unknown contact point $(x_1,y_1)$ on the circle, impose perpendicularity to the radius, and solve. At IGCSE level, most questions give you the contact point directly or use the perpendicularity shortcut.",
          },
        ],
        keyFormulas: [
          {
            name: "Tangent gradient",
            statement:
              "$m_{\\text{tangent}}=-\\frac{x_1-a}{y_1-b}$ for centre $(a,b)$",
          },
          { name: "Tangent length", statement: "$T=\\sqrt{d^2-r^2}$" },
        ],
        workedExample: {
          problem: "Find the tangent to $x^2+y^2=25$ at $(3,4)$.",
          solution:
            "Radius gradient: $\\frac{4}{3}$, so tangent gradient $=-\\frac43$. Equation: $y-4=-\\frac43(x-3)$ → $4x+3y=25$. Check: $(3,4)$ satisfies $12+12=24$? No — $4(3)+3(4)=24\\neq25$. Recompute: $y-4=-\\frac43(x-3)$ → $4(y-4)=-3(x-3)$ → $4y-16=-3x+9$ → $3x+4y=25$. Check: $9+16=25$ ✓.",
          figure: {
            kind: "geometry",
            view: {
              x: [-3, 8],
              y: [-1, 9],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 5,
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 4],
              },
              {
                t: "line",
                through: [
                  [7, 1],
                  [-1, 7],
                ],
              },
              {
                t: "rightAngle",
                at: [3, 4],
                from: [0, 0],
                to: [7, 1],
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "point",
                at: [3, 4],
                label: "P(3,4)",
              },
            ],
            caption:
              "Tangent at $P(3,4)$: perpendicular to $OP$, gradient $-\\frac34$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u5-s2-ta-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows the circle $x^2+y^2=13$ with centre $O$. The tangent at $P(3,2)$ has equation $3x+2y=13$. Find the $y$-intercept of the tangent.",
          figure: {
            kind: "geometry",
            view: {
              x: [-3, 7],
              y: [-3, 7],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 3.606,
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 2],
              },
              {
                t: "line",
                through: [
                  [5, -1],
                  [1, 5],
                ],
              },
              {
                t: "rightAngle",
                at: [3, 2],
                from: [0, 0],
                to: [5, -1],
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "point",
                at: [3, 2],
                label: "P(3,2)",
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "y-intercept", answer: 6.5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Intercept from equation",
                statement: "Set $x=0$ in $3x+2y=13$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2y=13 \\Rightarrow y=6.5$; the tangent crosses the y-axis at $(0,6.5)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check on diagram: the tangent passes above the circle's top.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$y$-intercept $=6.5$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6.5",
            commonErrors: [
              "Setting $y=0$ instead — that gives the x-intercept $\\frac{13}{3}$.",
            ],
          },
        },
        {
          id: "ciam-u5-s2-ta-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The tangent to a circle at a point is perpendicular to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The x-axis" },
              { id: "b", text: "The tangent at another point" },
              { id: "c", text: "The radius at that point" },
              { id: "d", text: "The centre" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Tangent property",
                statement: "Perpendicular to radius.",
              },
            ],
            steps: [
              {
                reasoning: "Standard result: tangent ⊥ radius at contact.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Radius at that point",
          },
        },
        {
          id: "ciam-u5-s2-ta-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the tangent to $x^2+y^2=16$ at $(4,0)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Radius gradient → perpendicular.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius from $(0,0)$ to $(4,0)$ is horizontal, gradient 0 → tangent vertical: $x=4$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $x=4$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x=4$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the tangent to $x^2+y^2=20$ at $(2,4)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Negative reciprocal gradient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius gradient $=\\frac42=2$ → tangent gradient $-\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y-4=-\\frac12(x-2)$ → $x+2y=10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Check: $2+8=10$ ✓; point on circle: $4+16=20$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x+2y=10$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the length of the tangent from $(6,8)$ to the circle $x^2+y^2=25$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent length",
                statement: "$T=\\sqrt{d^2-r^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "Distance from origin: $d=\\sqrt{36+64}=10$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T=\\sqrt{d^2-r^2}=\\sqrt{100-25}=\\sqrt{75}=5\\sqrt3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $5\\sqrt3\\approx8.66$ units.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: tangent, radius, centre form right triangle. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$5\\sqrt3$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The point where a tangent touches a circle must lie…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "On the x-axis" },
              { id: "b", text: "At the centre" },
              { id: "c", text: "Outside the circle" },
              { id: "d", text: "On the circle" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point of contact",
                statement: "On the circle.",
              },
            ],
            steps: [
              {
                reasoning: "Definition of point of contact.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "On the circle",
          },
        },
        {
          id: "ciam-u5-s2-ta-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The radius of the circle $x^2+y^2=36$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6" },
              { id: "b", text: "18" },
              { id: "c", text: "36" },
              { id: "d", text: "$\\sqrt{36}$ only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Radius",
                statement: "$r=\\sqrt{\\text{RHS}}$.",
              },
            ],
            steps: [
              { reasoning: "$r=\\sqrt{36}=6$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6",
          },
        },
        {
          id: "ciam-u5-s2-ta-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the tangent to $x^2+y^2=9$ at $(0,3)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Radius gradient → perpendicular.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius from $(0,0)$ to $(0,3)$ is vertical → tangent horizontal: $y=3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $y=3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y=3$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The gradient of the tangent to $x^2+y^2=25$ at $(3,4)$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-\\frac34$" },
              { id: "b", text: "$\\frac43$" },
              { id: "c", text: "3" },
              { id: "d", text: "$-\\frac34$ only if radius is $\\frac43$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent gradient",
                statement: "Negative reciprocal of radius gradient.",
              },
            ],
            steps: [
              {
                reasoning: "Radius gradient $\\frac43$ → tangent $-\\frac34$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$-\\frac34$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the length of the tangent from $(8,0)$ to the circle $x^2+y^2=16$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 6.93, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent length",
                statement: "$T=\\sqrt{d^2-r^2}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$d=8$, $r=4$ → $T=\\sqrt{64-16}=\\sqrt{48}=4\\sqrt3\\approx6.93$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answer: $4\\sqrt3\\approx6.93$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4\\sqrt3$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the tangent to $(x-1)^2+(y-2)^2=25$ at the point $(4,6)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Centre-relative radius gradient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius gradient $=\\frac{6-2}{4-1}=\\frac43$ → tangent gradient $-\\frac34$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y-6=-\\frac34(x-4)$ → $3x+4y=36$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $(4,6)$: $12+24=36$ ✓; on circle: $9+16=25$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3x+4y=36$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "The length $T$ of the tangent from an external point a distance $d$ from the centre of a circle radius $r$ is given by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\sqrt{d^2+r^2}$" },
              { id: "b", text: "$\\sqrt{d^2-r^2}$" },
              { id: "c", text: "$d-r$" },
              { id: "d", text: "$d+r$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Tangent length",
                statement: "Pythagoras on tangent-radius-centre.",
              },
            ],
            steps: [{ reasoning: "$T^2=d^2-r^2$.", marks: 1, markCode: "A" }],
            finalAnswer: "$\\sqrt{d^2-r^2}$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the equation of the tangent to $x^2+y^2=25$ at $(-4,3)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Negative reciprocal gradient.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius gradient $=\\frac{3}{-4}=-\\frac34$ → tangent gradient $\\frac43$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y-3=\\frac43(x+4)$ → $3y-9=4x+16$ → $4x-3y+25=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $(-4,3)$: $-16-9+25=0$ ✓; on circle: $16+9=25$ ✓.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$4x-3y+25=0$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Find the length of the tangent from $(7,24)$ to the circle $x^2+y^2=25$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 24.49, tolerance: 0.01 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent length",
                statement: "$T=\\sqrt{d^2-r^2}$.",
              },
            ],
            steps: [
              {
                reasoning: "$d=\\sqrt{49+576}=\\sqrt{625}=25$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T=\\sqrt{625-25}=\\sqrt{600}=10\\sqrt6\\approx24.49$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$10\\sqrt6$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the tangent to the circle with centre $(1,1)$ and radius 5 at the point $(4,5)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent",
                statement: "Centre-relative perpendicular.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check point: $(4-1)^2+(5-1)^2=9+16=25$ ✓ on circle.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Radius gradient $=\\frac{5-1}{4-1}=\\frac43$ → tangent $-\\frac34$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y-5=-\\frac34(x-4)$ → $3x+4y=32$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$3x+4y=32$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is the tangent to $x^2+y^2=25$ at $(3,4)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x+y=25$" },
              { id: "b", text: "$3x-4y=25$" },
              { id: "c", text: "$3x+4y=25$" },
              { id: "d", text: "$4x+3y=25$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent form",
                statement: "$xx_1+yy_1=r^2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$3x+4y=3(3)+4(4)=25$ ✓ passes through point with correct gradient.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$3x+4y=25$",
          },
        },
        {
          id: "ciam-u5-s2-ta-q16",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the gradient of the tangent to $x^2+y^2=20$ at $(-2,-4)$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -0.5 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangent gradient",
                statement: "Negative reciprocal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radius gradient $=\\frac{-4}{-2}=2$ → tangent $-\\frac12$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $-\\frac12$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-\\frac12$",
          },
        },
      ],
    },
    {
      id: "ciam-u5-s2-intersection",
      title: "Line-circle intersections",
      skill:
        "Determine intersections using substitution and discriminant at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "Substitution method",
            body: "To find where a line meets a circle, substitute the line's equation into the circle's equation. This produces a quadratic in one variable — its discriminant tells you everything: $\\Delta>0$ two intersection points (secant), $\\Delta=0$ one point (tangent), $\\Delta<0$ no intersection. The solutions give the x-coordinates; substitute back into the line to get the y-coordinates.",
            figure: {
              kind: "geometry",
              view: {
                x: [-6, 6],
                y: [-6, 7],
              },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 5,
                },
                {
                  t: "line",
                  through: [
                    [-6, -1],
                    [1, 6],
                  ],
                },
                {
                  t: "point",
                  at: [0, 5],
                  label: "A",
                },
                {
                  t: "point",
                  at: [-5, 0],
                  label: "B",
                },
              ],
              caption:
                "Substituting $y=x+5$ into $x^2+y^2=25$ gives the intersection points.",
            },
          },
          {
            heading: "Worked pattern",
            body: "For $x^2+y^2=25$ and $y=x+1$: substitute to get $x^2+(x+1)^2=25$ → $2x^2+2x-24=0$ → $x^2+x-12=0$ → $(x+4)(x-3)=0$ → $x=-4$ or $3$, giving points $(-4,-3)$ and $(3,4)$. Always verify each point satisfies BOTH equations — substitution can introduce no errors here but checking is cheap insurance.",
          },
        ],
        keyFormulas: [
          {
            name: "Intersection",
            statement: "Substitute line into circle → quadratic → discriminant",
          },
        ],
        workedExample: {
          problem: "Does $y=x+5$ intersect $x^2+y^2=25$?",
          solution:
            "$x^2+(x+5)^2=25$ → $2x^2+10x=0$ → $x(x+5)=0$ → $x=0$ or $-5$. Points $(0,5)$ and $(-5,0)$ — two intersections (secant).",
          figure: {
            kind: "geometry",
            view: {
              x: [-6, 6],
              y: [-6, 7],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 5,
              },
              {
                t: "line",
                through: [
                  [-6, -1],
                  [1, 6],
                ],
              },
              {
                t: "point",
                at: [0, 5],
                label: "$(0,5)$",
              },
              {
                t: "point",
                at: [-5, 0],
                label: "$(-5,0)$",
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, 0.3],
              },
            ],
            caption: "$y=x+5$ meets $x^2+y^2=25$ at $(0,5)$ and $(-5,0)$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u5-s2-in-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows the circle $x^2+y^2=25$ and the line $y=-x+5$. Write down the coordinates of the points of intersection.",
          figure: {
            kind: "geometry",
            view: {
              x: [-2, 7],
              y: [-2, 7],
            },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 5,
              },
              {
                t: "line",
                through: [
                  [-1, 6],
                  [6, -1],
                ],
              },
              {
                t: "point",
                at: [0, 5],
                label: "A",
              },
              {
                t: "point",
                at: [5, 0],
                label: "B",
              },
              {
                t: "point",
                at: [0, 0],
                label: "O",
                labelOffset: [0.3, 0.3],
              },
            ],
            caption: "The line cuts the circle at $A$ and $B$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(0,5)$ and $(5,0)$" },
              { id: "b", text: "$(5,0)$ and $(-5,0)$" },
              { id: "c", text: "$(0,5)$ and $(0,-5)$" },
              { id: "d", text: "$(1,4)$ and $(4,1)$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Read intersections",
                statement:
                  "Substitute $y=-x+5$ into $x^2+y^2=25$: $x^2+(-x+5)^2=25$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x^2-10x=0 \\Rightarrow x=0$ or $x=5$; points $(0,5)$ and $(5,0)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Matches the diagram.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(0,5)$ and $(5,0)$",
            commonErrors: [
              "Reading $(1,4)$ and $(4,1)$ — those do not lie on $y=-x+5$.",
            ],
          },
        },
        {
          id: "ciam-u5-s2-in-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Substituting a line equation into a circle equation gives…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A linear equation" },
              {
                id: "b",
                text: "A quadratic whose discriminant gives intersection count",
              },
              { id: "c", text: "A cubic" },
              { id: "d", text: "The radius" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Quadratic in one variable.",
              },
            ],
            steps: [{ reasoning: "Standard method.", marks: 1, markCode: "A" }],
            finalAnswer: "Quadratic; discriminant classifies",
          },
        },
        {
          id: "ciam-u5-s2-in-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find intersections of $x^2+y^2=9$ and $y=0$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Simple case.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+0=9$ → $x=\\pm3$ → points $(3,0)$ and $(-3,0)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$(3,0)$ and $(-3,0)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find where $y=x+1$ meets $x^2+y^2=25$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Solve quadratic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+(x+1)^2=25$ → $2x^2+2x-24=0$ → $x^2+x-12=0$ → $(x+4)(x-3)=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x=-4$ → $y=-3$; $x=3$ → $y=4$. Points $(-4,-3),(3,4)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both satisfy circle equation. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(-4,-3)$ and $(3,4)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Show that $y=3x+10$ is tangent to $x^2+y^2=10$ and find the point of contact.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangency via discriminant",
                statement: "$\\Delta=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+(3x+10)^2=10$ → $x^2+9x^2+60x+100=10$ → $10x^2+60x+90=0$ → $x^2+6x+9=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$(x+3)^2=0$ → $x=-3$ (repeated) → $\\Delta=0$, tangent confirmed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y=3(-3)+10=1$ → contact point $(-3,1)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $9+1=10$ ✓ on circle; gradient of radius $-\\frac13$ ⊥ tangent gradient 3. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tangent at $(-3,1)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If substituting a line into a circle gives a quadratic with discriminant $\\Delta<0$, the line…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cuts the circle twice" },
              { id: "b", text: "Passes through the centre" },
              { id: "c", text: "Is a tangent" },
              { id: "d", text: "Does not intersect the circle" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discriminant",
                statement: "Sign of $\\Delta$ classifies intersections.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta<0$ → no real roots → no intersection.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "No intersection",
          },
        },
        {
          id: "ciam-u5-s2-in-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the positive x-coordinate of the intersections of $y=x$ with $x^2+y^2=8$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Solve quadratic.",
              },
            ],
            steps: [
              {
                reasoning: "$x^2+x^2=8$ → $2x^2=8$ → $x=\\pm2$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Positive value: 2.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u5-s2-in-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Find the points of intersection of $x^2+y^2=25$ and $y=x-5$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Solve quadratic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+(x-5)^2=25$ → $2x^2-10x=0$ → $x(x-5)=0$ → $x=0$ or $5$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$x=0$ → $y=-5$; $x=5$ → $y=0$. Points $(0,-5)$ and $(5,0)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both satisfy circle equation. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(0,-5)$ and $(5,0)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The line $y=5$ meets the circle $x^2+y^2=25$ in…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Two points" },
              { id: "b", text: "Infinitely many points" },
              { id: "c", text: "No points" },
              { id: "d", text: "One point (tangent)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangency",
                statement: "$x^2+25=25$ → $x=0$ repeated.",
              },
            ],
            steps: [
              {
                reasoning: "$x=0$ only → tangent at $(0,5)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "One point",
          },
        },
        {
          id: "ciam-u5-s2-in-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many points of intersection does $y=3$ have with $x^2+y^2=10$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2" },
              { id: "b", text: "4" },
              { id: "c", text: "0" },
              { id: "d", text: "1" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Count real solutions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+9=10$ → $x=\\pm1$ → two points $(-1,3),(1,3)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u5-s2-in-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the x-coordinates of the intersections of $y=2x$ with $x^2+y^2=20$.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: -2 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Solve quadratic.",
              },
            ],
            steps: [
              {
                reasoning: "$x^2+4x^2=20$ → $5x^2=20$ → $x=\\pm2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Points $(2,4)$ and $(-2,-4)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Answers: $x=2$ and $x=-2$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=\\pm2$",
          },
        },
        {
          id: "ciam-u5-s2-in-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A line is tangent to a circle when the discriminant of the substituted quadratic equals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1" },
              { id: "b", text: "A negative number" },
              { id: "c", text: "0" },
              { id: "d", text: "A positive number" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discriminant",
                statement: "Repeated root = tangent.",
              },
            ],
            steps: [
              {
                reasoning: "$\\Delta=0$ gives one repeated root → tangent.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "0",
          },
        },
        {
          id: "ciam-u5-s2-in-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the x-coordinate of the point where $y=3x+10$ touches $x^2+y^2=10$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -3 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangency",
                statement: "Repeated root.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+(3x+10)^2=10$ → $x^2+6x+9=0$ → $(x+3)^2=0$ → $x=-3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $-3$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-3$",
          },
        },
        {
          id: "ciam-u5-s2-in-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Show that $y=-3x+10$ is a tangent to $x^2+y^2=10$ and find the point of contact.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tangency via discriminant",
                statement: "$\\Delta=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$x^2+(-3x+10)^2=10$ → $10x^2-60x+90=0$ → $x^2-6x+9=0$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$(x-3)^2=0$ → $x=3$ repeated → tangent confirmed.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$y=-3(3)+10=1$ → contact $(3,1)$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check: $9+1=10$ ✓; gradients $-3$ and $\\frac13$ multiply to $-1$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Tangent at $(3,1)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q14",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the number of points of intersection of $y=x+8$ with $x^2+y^2=25$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discriminant",
                statement: "Sign of $\\Delta$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$2x^2+16x+39=0$; $\\Delta=256-312=-56<0$ → no intersections.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: 0.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0",
          },
        },
        {
          id: "ciam-u5-s2-in-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Find the points of intersection of $y=x$ and $x^2+y^2=18$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Substitution",
                statement: "Solve quadratic.",
              },
            ],
            steps: [
              {
                reasoning: "$x^2+x^2=18$ → $2x^2=18$ → $x=\\pm3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$x=3$ → $y=3$; $x=-3$ → $y=-3$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Check: $9+9=18$ ✓.", marks: 1, markCode: "M" },
              {
                reasoning: "Points $(3,3)$ and $(-3,-3)$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(3,3)$ and $(-3,-3)$",
          },
        },
        {
          id: "ciam-u5-s2-in-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Substituting $y=x+1$ into $x^2+y^2=25$ gives $x^2+x-12=0$, which has two real roots. The line therefore…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Misses the circle" },
              { id: "b", text: "Cuts the circle at two points" },
              { id: "c", text: "Passes through the centre" },
              { id: "d", text: "Is tangent to the circle" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Discriminant",
                statement: "Two roots = secant.",
              },
            ],
            steps: [
              {
                reasoning: "Two distinct real roots → two intersection points.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Two intersection points",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u5-s2-circ-notes",
      title: "Tangents and intersections — notes",
      summary: "Perpendicularity and discriminant methods.",
      sections: [
        {
          heading: "Tangent",
          body: "Tangent ⊥ radius at contact. Gradient of tangent = negative reciprocal of radius gradient.",
        },
        {
          heading: "Intersection",
          body: "Substitute line into circle → quadratic → discriminant: >0 two points, =0 tangent, <0 none.",
        },
      ],
    },
  ],
};

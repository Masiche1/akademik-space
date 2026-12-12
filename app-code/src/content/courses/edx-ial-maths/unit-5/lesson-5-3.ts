import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "edial-maths-u5-lesson-5-3",
  code: "5-3",
  title: "Statics and Moments",
  goal: "I CAN resolve forces for equilibrium of a particle and take moments about a point to solve rigid-body problems.",
  standards: ["WME01 M1", "Statics of a particle", "Moments"],
  vocabulary: [
    {
      term: "Equilibrium",
      definition:
        "A state where the resultant force and resultant moment are both zero — the body has no tendency to accelerate or rotate.",
    },
    {
      term: "Resolution of forces",
      definition:
        "Splitting a force into perpendicular components, e.g. $F\\cos\\theta$ and $F\\sin\\theta$.",
    },
    {
      term: "Tension",
      definition:
        "The pulling force in a string, cable or rod; it acts along the string towards the support.",
    },
    {
      term: "Normal reaction",
      definition:
        "The perpendicular contact force exerted by a surface on a body.",
    },
    {
      term: "Moment",
      definition:
        "The turning effect of a force: moment $=$ force $\\times$ perpendicular distance from the pivot ($M=F\\times d$).",
    },
    {
      term: "Centre of mass",
      definition:
        "The point where the whole weight of a body may be considered to act.",
    },
  ],
  concepts: [
    {
      id: "edial-maths-u5-statics",
      title: "Equilibrium of a particle",
      skill:
        "Resolve coplanar forces and apply the conditions for equilibrium to particles suspended by strings or on surfaces.",
      lesson: {
        sections: [
          {
            heading: "Conditions for equilibrium",
            body: "A particle is in equilibrium when the vector sum of forces is zero — equivalently, the sum of horizontal components is zero AND the sum of vertical components is zero. Resolve every force into perpendicular components before summing.",
          },
          {
            heading: "Suspended particles",
            body: "For a particle hung from two strings, draw the three forces: weight $mg$ vertically down, and tensions along each string. Resolve tensions horizontally and vertically; use $\\sum F_x=0$ and $\\sum F_y=0$. If the strings make angles $\\alpha$ and $\\beta$ with the horizontal, the horizontal equation gives $T_1\\cos\\alpha=T_2\\cos\\beta$ and the vertical gives $T_1\\sin\\alpha+T_2\\sin\\beta=mg$.",
            figure: {
              kind: "geometry",
              view: { x: [-4.5, 4.5], y: [-2.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [-3.4, 3.4], to: [0, 0], dashed: true },
                { t: "segment", from: [3.4, 3.4], to: [0, 0], dashed: true },
                {
                  t: "segment",
                  from: [-3.4, 3.4],
                  to: [-4.4, 3.4],
                  dashed: true,
                },
                {
                  t: "segment",
                  from: [3.4, 3.4],
                  to: [4.4, 3.4],
                  dashed: true,
                },
                {
                  t: "point",
                  at: [-3.4, 3.4],
                  label: "A",
                  labelOffset: [-0.3, 0.3],
                },
                {
                  t: "point",
                  at: [3.4, 3.4],
                  label: "B",
                  labelOffset: [0.3, 0.3],
                },
                {
                  t: "angle",
                  at: [-3.4, 3.4],
                  from: [-4.4, 3.4],
                  to: [0, 0],
                  radius: 0.8,
                  label: "$\\alpha$",
                },
                {
                  t: "angle",
                  at: [3.4, 3.4],
                  from: [4.4, 3.4],
                  to: [0, 0],
                  radius: 0.8,
                  label: "$\\beta$",
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [-2.7, 2.7],
                  arrow: true,
                  label: "$T_1$",
                  labelOffset: [-0.9, 0.5],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [2.7, 2.7],
                  arrow: true,
                  label: "$T_2$",
                  labelOffset: [0.9, 0.5],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [0, -1.7],
                  arrow: true,
                  label: "$mg$",
                  labelOffset: [0.4, 0],
                },
                {
                  t: "point",
                  at: [0, 0],
                  label: "P",
                  labelOffset: [0.3, -0.4],
                },
              ],
              caption:
                "Three forces on the particle: two tensions along the strings and the weight vertically downward.",
            },
          },
          {
            heading: "Particles on rough surfaces",
            body: "On a rough surface include friction $F=\\mu R$ acting up the plane (opposing tendency to slide). The normal reaction balances the component of weight into the plane.",
          },
        ],
        keyFormulas: [
          { name: "Equilibrium", statement: "$\\sum F_x=0$ and $\\sum F_y=0$" },
          {
            name: "Resolution",
            statement: "$F\\cos\\theta$ horizontal, $F\\sin\\theta$ vertical",
          },
          { name: "Friction", statement: "$F=\\mu R$" },
        ],
        workedExample: {
          problem:
            "A particle of mass $3$ kg hangs in equilibrium from two strings at $30^\\circ$ and $45^\\circ$ to the horizontal. Find the tensions ($g=9.8$).",
          solution:
            "Vertical: $T_1\\sin30^\\circ+T_2\\sin45^\\circ=29.4$. Horizontal: $T_1\\cos30^\\circ=T_2\\cos45^\\circ$. From horizontal, $T_2=T_1\\frac{\\cos30^\\circ}{\\cos45^\\circ}=T_1\\frac{\\sqrt3/2}{\\sqrt2/2}=T_1\\frac{\\sqrt3}{\\sqrt2}$. Substitute and solve numerically: $T_1\\approx21.5$ N, $T_2\\approx26.3$ N.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-2.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-3.6, 3.4], to: [0, 0], dashed: true },
              { t: "segment", from: [3.1, 3.6], to: [0, 0], dashed: true },
              {
                t: "point",
                at: [-3.6, 3.4],
                label: "A",
                labelOffset: [-0.3, 0.3],
              },
              {
                t: "point",
                at: [3.1, 3.6],
                label: "B",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-4, 0],
                to: [-3.6, 3.4],
                radius: 1.1,
                label: "$30^\\circ$",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [4, 0],
                to: [3.1, 3.6],
                radius: 1.1,
                label: "$45^\\circ$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [-2.9, 2.8],
                arrow: true,
                label: "$T_1$",
                labelOffset: [-1.0, 0.4],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [2.5, 2.9],
                arrow: true,
                label: "$T_2$",
                labelOffset: [1.0, 0.4],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, -1.9],
                arrow: true,
                label: "$29.4$ N",
                labelOffset: [0.5, 0],
              },
              { t: "point", at: [0, 0], label: "P", labelOffset: [0.3, -0.4] },
            ],
            caption:
              "Weight $29.4$ N balanced by tensions $T_1$ at $30^\\circ$ and $T_2$ at $45^\\circ$ to the horizontal.",
          },
        },
      },
      questions: [
        {
          id: "edial-maths-u5-stat-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A particle is in equilibrium under three forces. Two forces are $10$ N east and $10$ N north. What must the third force be?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$10\\sqrt2$ N south-west" },
              { id: "b", text: "$10$ N south" },
              { id: "c", text: "$0$ N" },
              { id: "d", text: "$20$ N west" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement: "The vector sum of forces must be zero.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The third force must cancel the resultant of the first two: $\\sqrt{10^2+10^2}=10\\sqrt2$ N directed north-east, so the third force is $10\\sqrt2$ N south-west.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $10\\sqrt2$ N south-west",
            commonErrors: [
              "Adding the magnitudes instead of using Pythagoras.",
              "Wrong direction — the third force opposes the resultant.",
            ],
          },
        },
        {
          id: "edial-maths-u5-stat-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A particle of mass $2$ kg hangs in equilibrium from a single string. What is the tension in the string? ($g=9.8$)",
          response: {
            type: "numeric",
            parts: [{ label: "tension", answer: 19.6, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement: "$\\sum F=0$; the tension balances the weight.",
              },
            ],
            steps: [
              {
                reasoning: "Weight $=mg=2\\times9.8=19.6$ N downward.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "For equilibrium the tension equals the weight.",
                working: "T=19.6\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the tension.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T=19.6$ N",
            commonErrors: ["Using $g=10$ when the question says $9.8$."],
          },
        },
        {
          id: "edial-maths-u5-stat-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A particle of mass $4$ kg is held in equilibrium on a rough plane inclined at $30^\\circ$ to the horizontal by a force of $P$ N acting up the plane. The coefficient of friction is $0.2$. Take $g=9.8$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium on an incline",
                statement:
                  "$P+F=mg\\sin30^\\circ$ up the plane; $R=mg\\cos30^\\circ$; $F=\\mu R$ down the plane if sliding down is prevented.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Resolve the weight: component down the plane $mg\\sin30^\\circ=4\\times9.8\\times0.5=19.6$ N.",
                working: "mg\\sin30^\\circ=19.6\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Normal reaction $R=mg\\cos30^\\circ=4\\times9.8\\times\\frac{\\sqrt3}{2}\\approx33.95$ N.",
                working: "R\\approx33.95\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Friction $F=0.2\\times33.95\\approx6.79$ N acting up the plane (the particle tends to slide down).",
                working: "F\\approx6.79\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium: $P+F=19.6$, so $P=19.6-6.79=12.81$ N.",
                working: "P\\approx12.8\\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$P\\approx12.8$ N",
            commonErrors: [
              "Wrong direction for friction — it opposes the tendency to slide down, so it acts up the plane here.",
              "Using $R=mg$ instead of $mg\\cos30^\\circ$.",
            ],
          },
        },
        {
          id: "edial-maths-u5-stat-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A particle of mass $5$ kg is suspended in equilibrium by two light inextensible strings. One string is horizontal and the other makes an angle of $40^\\circ$ with the horizontal. Take $g=9.8$.",
          parts: [
            {
              label: "a",
              prompt:
                "Draw a force diagram and label the three forces acting on the particle.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Resolve the forces horizontally and vertically.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the tension in each string.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement: "$\\sum F_x=0$ and $\\sum F_y=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Weight $49$ N vertically downward; horizontal tension $T_H$; angled tension $T_A$ at $40^\\circ$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Label all three forces correctly with directions.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Horizontal: $T_H=T_A\\cos40^\\circ$.",
                working: "T_H=T_A\\cos40^\\circ",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Vertical: $T_A\\sin40^\\circ=49$.",
                working: "T_A\\sin40^\\circ=5\\times9.8=49",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the two equations.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Solve the vertical equation.",
                working:
                  "T_A=\\frac{49}{\\sin40^\\circ}=\\frac{49}{0.6428}\\approx76.2\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve the horizontal equation.",
                working:
                  "T_H=76.2\\times\\cos40^\\circ=76.2\\times0.7660\\approx58.4\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State $T_A$.",
                working: "T_A\\approx76.2\\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State $T_H$.",
                working: "T_H\\approx58.4\\text{ N}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Check: resultant of tensions balances weight.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) three forces labelled (b) $T_H=T_A\\cos40^\\circ$, $T_A\\sin40^\\circ=49$ (c) $T_A\\approx76.2$ N, $T_H\\approx58.4$ N",
            commonErrors: [
              "Swapping sine and cosine.",
              "Using $mg=50$ instead of $49$.",
              "Only finding one tension.",
            ],
            examinerNote:
              "Accept $76$ N and $58$ N; exact forms $\\frac{49}{\\sin40^\\circ}$ and $49\\cot40^\\circ$ also score full marks.",
          },
        },
        {
          id: "edial-maths-u5-stat-q5",
          difficulty: "core",
          totalMarks: 1,
          stem: "The diagram shows a particle $P$ of weight $W$ N in equilibrium, suspended by two strings $PA$ and $PB$ making angles of $30^\\circ$ and $60^\\circ$ with the horizontal. Which pair of equations must be satisfied?",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-3.6, 3.2], to: [0, 0], dashed: true },
              { t: "segment", from: [2.1, 3.6], to: [0, 0], dashed: true },
              {
                t: "point",
                at: [-3.6, 3.2],
                label: "A",
                labelOffset: [-0.3, 0.3],
              },
              {
                t: "point",
                at: [2.1, 3.6],
                label: "B",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [-4.2, 0],
                to: [-3.6, 3.2],
                radius: 1.1,
                label: "$30^\\circ$",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [4.2, 0],
                to: [2.1, 3.6],
                radius: 1.1,
                label: "$60^\\circ$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [-2.9, 2.6],
                arrow: true,
                label: "$T_A$",
                labelOffset: [-0.9, 0.4],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [1.7, 2.9],
                arrow: true,
                label: "$T_B$",
                labelOffset: [0.9, 0.3],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, -1.4],
                arrow: true,
                label: "$W$",
                labelOffset: [0.4, 0],
              },
              { t: "point", at: [0, 0], label: "P", labelOffset: [0.3, -0.4] },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$T_A\\cos30^\\circ+T_B\\cos60^\\circ=0$ and $T_A\\sin30^\\circ+T_B\\sin60^\\circ=W$",
              },
              {
                id: "b",
                text: "$T_A\\sin30^\\circ+T_B\\sin60^\\circ=0$ and $T_A\\cos30^\\circ+T_B\\cos60^\\circ=W$",
              },
              {
                id: "c",
                text: "$T_A\\cos30^\\circ=T_B\\cos60^\\circ$ and $T_A\\sin30^\\circ+T_B\\sin60^\\circ=W$",
              },
              {
                id: "d",
                text: "$T_A\\sin30^\\circ+T_B\\sin60^\\circ=W$ and $T_A\\cos30^\\circ-T_B\\cos60^\\circ=0$",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement:
                  "$\\sum F_x=0$ and $\\sum F_y=0$; resolve each tension into horizontal ($T\\cos\\theta$) and vertical ($T\\sin\\theta$) components.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Horizontal components act in opposite directions and cancel: $T_A\\cos30^\\circ=T_B\\cos60^\\circ$. Vertical components together balance the weight: $T_A\\sin30^\\circ+T_B\\sin60^\\circ=W$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** $T_A\\cos30^\\circ=T_B\\cos60^\\circ$ and $T_A\\sin30^\\circ+T_B\\sin60^\\circ=W$",
            commonErrors: [
              "Adding the horizontal components to $W$ instead of equating them to zero.",
              "Using $\\sin$ for the horizontal balance and $\\cos$ for the vertical.",
            ],
          },
        },
        {
          id: "edial-maths-u5-stat-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A particle is held in equilibrium by a horizontal string with tension $T$ and a second string making an angle of $60^\\circ$ with the horizontal with tension $S$, as shown. The particle weighs $30$ N. Find $S$.",
          figure: {
            kind: "geometry",
            view: { x: [-4.5, 4.5], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [-3.8, 0], to: [0, 0], dashed: true },
              { t: "segment", from: [1.7, 3.4], to: [0, 0], dashed: true },
              {
                t: "point",
                at: [-3.8, 0],
                label: "A",
                labelOffset: [-0.3, -0.4],
              },
              {
                t: "point",
                at: [1.7, 3.4],
                label: "B",
                labelOffset: [0.3, 0.3],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [3, 0],
                to: [1.7, 3.4],
                radius: 1.1,
                label: "$60^\\circ$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [-2.8, 0],
                arrow: true,
                label: "$T$",
                labelOffset: [0, -0.5],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [1.4, 2.8],
                arrow: true,
                label: "$S$",
                labelOffset: [0.9, 1.4],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [0, -1.6],
                arrow: true,
                label: "$30$ N",
                labelOffset: [0.4, 0],
              },
              { t: "point", at: [0, 0], label: "P", labelOffset: [0.3, -0.4] },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "S", answer: 34.641, tolerance: 0.01, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement:
                  "Vertical components balance the weight: $S\\sin60^\\circ=30$ (the horizontal tension $T$ has no vertical component).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only $S$ has a vertical component, so $S\\sin60^\\circ=30$.",
                working: "S\\sin60^\\circ=30",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $S$.",
                working:
                  "S=\\frac{30}{\\sin60^\\circ}=\\frac{30}{0.8660}=34.64\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $S$ to 3 significant figures.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$S\\approx34.6$ N",
            commonErrors: [
              "Using $\\cos60^\\circ$ instead of $\\sin60^\\circ$.",
              "Including the horizontal tension $T$ in the vertical equation — it has no vertical component.",
            ],
            examinerNote: "Accept $34.64$ N or exact form $20\\sqrt3$ N.",
          },
        },
      ],
    },
    {
      id: "edial-maths-u5-moments",
      title: "Moments and rigid bodies",
      skill:
        "Take moments about a point, use centres of mass and solve equilibrium problems for rods and beams.",
      lesson: {
        sections: [
          {
            heading: "Moments",
            body: "The **moment** of a force about a point (the pivot) is $M=F\\times d$, where $d$ is the **perpendicular distance** from the pivot to the line of action of the force. Moments are signed: clockwise positive, anticlockwise negative (choose one convention). A body is in rotational equilibrium when the sum of moments about any point is zero.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-3, 3] },
              grid: false,
              axes: false,
              elements: [
                { t: "segment", from: [0, 0], to: [6, 0] },
                { t: "point", at: [2, 0], label: "O", labelOffset: [0, -0.6] },
                {
                  t: "segment",
                  from: [5, 0],
                  to: [5, -2.4],
                  arrow: true,
                  label: "$F$",
                  labelOffset: [0.5, 0],
                },
                { t: "segment", from: [5, 0], to: [2, 0], dashed: true },
                { t: "segment", from: [2, -0.4], to: [5, -0.4], dashed: true },
                { t: "label", at: [3.5, -0.9], text: "$d$" },
                {
                  t: "label",
                  at: [2, -1.8],
                  text: "clockwise moment $=F\\times d$",
                },
              ],
              caption:
                "Moment about the pivot O: only the perpendicular distance $d$ matters, not the position along the rod.",
            },
          },
          {
            heading: "Choosing the pivot",
            body: "Take moments about a point where an unknown force acts — that force then has zero moment and drops out of the equation. This is the standard strategy for beam problems with reactions at both ends.",
          },
          {
            heading: "Centres of mass",
            body: "The weight of a uniform rod of length $L$ acts at its midpoint. For a non-uniform rod, the centre of mass may be given or calculated from moments. A ladder or beam problem combines weight moments with reaction forces.",
          },
        ],
        keyFormulas: [
          {
            name: "Moment",
            statement: "$M=F\\times d$ ($d$ = perpendicular distance)",
          },
          {
            name: "Rotational equilibrium",
            statement: "$\\sum M=0$ about any point",
          },
          { name: "Uniform rod", statement: "Weight acts at the midpoint" },
        ],
        workedExample: {
          problem:
            "A uniform rod of length $4$ m and mass $10$ kg is supported horizontally by two vertical forces at its ends. Find the forces if a $50$ N weight is placed $1$ m from the left end.",
          solution:
            "Weight of rod $=98$ N at $2$ m from left. Take moments about left end: $R_R\\times4=98\\times2+50\\times1=246$, so $R_R=61.5$ N. Then $R_L=98+50-61.5=86.5$ N.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 4.6], y: [-4.2, 1.6] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [4, 0] },
              {
                t: "segment",
                from: [0, 0],
                to: [0, 1.1],
                arrow: true,
                label: "$R_L$",
                labelOffset: [-0.7, 0.2],
              },
              {
                t: "segment",
                from: [4, 0],
                to: [4, 1.1],
                arrow: true,
                label: "$R_R$",
                labelOffset: [0.6, 0.2],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [2, -1.8],
                arrow: true,
                label: "$98$ N",
                labelOffset: [0.4, 0],
              },
              {
                t: "segment",
                from: [1, 0],
                to: [1, -1.5],
                arrow: true,
                label: "$50$ N",
                labelOffset: [0.4, 0],
              },
              { t: "label", at: [0, 0.55], text: "A", offset: [0, 0.3] },
              { t: "label", at: [4, 0.55], text: "B", offset: [0, 0.3] },
              { t: "label", at: [0.5, -0.45], text: "$1$ m" },
              { t: "label", at: [2, -0.45], text: "$2$ m" },
              { t: "label", at: [3.5, -0.45], text: "$1$ m" },
            ],
            caption:
              "Reactions $R_L$, $R_R$ at the ends; rod weight $98$ N at the midpoint ($2$ m) and a $50$ N load $1$ m from A.",
          },
        },
      },
      questions: [
        {
          id: "edial-maths-u5-eq-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A force of $20$ N acts perpendicular to a rod at a point $0.5$ m from a pivot. What is the moment about the pivot?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$40$ N m" },
              { id: "b", text: "$10$ N m" },
              { id: "c", text: "$0.025$ N m" },
              { id: "d", text: "$10.5$ N m" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M=F\\times d$ with $d$ the perpendicular distance.",
              },
            ],
            steps: [
              {
                reasoning: "$M=20\\times0.5=10$ N m.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $10$ N m",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "edial-maths-u5-eq-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A uniform rod of length $3$ m and mass $6$ kg is supported at both ends. A $20$ N weight is placed $1$ m from the left end. Find the upward force at the right end ($g=9.8$).",
          response: {
            type: "numeric",
            parts: [
              {
                label: "right force",
                answer: 36.0667,
                tolerance: 0.01,
                unit: "N",
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M=Fd$; take moments about the left end to eliminate the left reaction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Rod weight $=6\\times9.8=58.8$ N acting at $1.5$ m; $20$ N weight at $1$ m.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moments about left end: $R_R\\times3=58.8\\times1.5+20\\times1$.",
                working: "3R_R=88.2+20=108.2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "R_R=\\frac{108.2}{3}=36.07\\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R_R\\approx36.1$ N",
            commonErrors: [
              "Using the wrong lever arm for the rod's weight.",
              "Taking moments about the wrong point.",
            ],
          },
        },
        {
          id: "edial-maths-u5-eq-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A non-uniform rod of length $5$ m is supported at both ends. Its centre of mass is $2$ m from the left end. The rod weighs $80$ N and a $30$ N load is placed at the right end.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "$M=Fd$ about a chosen pivot.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Take moments about the left end to find the right reaction $R_R$.",
                working: "R_R\\times5=80\\times2+30\\times5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "5R_R=160+150=310\\Rightarrow R_R=62\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use vertical equilibrium for the left reaction.",
                working: "R_L+62=80+30=110\\Rightarrow R_L=48\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both reactions.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$R_L=48$ N, $R_R=62$ N",
            commonErrors: [
              "Using $2.5$ m for the centre of mass — it is $2$ m from the left, not the midpoint.",
              "Sign errors in moment directions.",
            ],
          },
        },
        {
          id: "edial-maths-u5-eq-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A uniform ladder of length $5$ m and mass $20$ kg rests with its foot on rough horizontal ground and its top against a smooth vertical wall. The ladder makes an angle of $60^\\circ$ with the ground. Take $g=9.8$.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the three forces acting on the ladder and their directions.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Resolve the reaction at the wall into components and state the horizontal reaction at the ground.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Take moments about the foot of the ladder and find the reaction at the wall.",
              marks: 5,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Equilibrium",
                statement:
                  "Forces balance ($\\sum F=0$) and moments balance ($\\sum M=0$).",
              },
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M=F\\times d$ with $d$ the perpendicular distance.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Weight $196$ N vertically downward at the midpoint; normal reaction at the wall (horizontal, since wall is smooth); reaction at ground with horizontal (friction) and vertical components.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Label the three forces correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The wall is smooth, so its reaction $R_W$ is horizontal only.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "At the ground, friction $F$ acts horizontally and normal reaction $R_G$ vertically.",
                working: "R_G\\text{ vertical},\\ F\\text{ horizontal}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "State that the horizontal ground reaction equals $R_W$ by $\\sum F_x=0$.",
                working: "F=R_W",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Weight acts at the midpoint, $2.5$ m along the ladder; perpendicular distance from foot to weight's line of action is $2.5\\cos60^\\circ=1.25$ m.",
                working: "d=2.5\\cos60^\\circ=1.25\\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Moment of weight about foot: $196\\times1.25=245$ N m clockwise.",
                working: "M_{\\text{weight}}=196\\times1.25=245",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Wall reaction $R_W$ is horizontal at height $5\\sin60^\\circ=4.33$ m; its moment about the foot is $R_W\\times4.33$ anticlockwise.",
                working: "d=5\\sin60^\\circ=4.33\\text{ m}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Set moments equal: $R_W\\times4.33=245$.",
                working: "R_W=\\frac{245}{4.33}\\approx56.6\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the wall reaction.",
                working: "R_W\\approx56.6\\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) weight down, wall reaction horizontal, ground reaction with friction (b) wall reaction horizontal $R_W$; ground friction $F=R_W$ (c) $R_W\\approx56.6$ N",
            commonErrors: [
              "Using the ladder length instead of the perpendicular distance for the moment arm.",
              "Forgetting the ladder's own weight.",
              "Using $5\\cos60^\\circ$ for the height.",
            ],
            examinerNote:
              "Accept $R_W=\\frac{196\\times1.25}{5\\sin60^\\circ}=\\frac{245}{4.330}=56.6$ N; check $\\tan60^\\circ$ alternative gives same.",
          },
        },
        {
          id: "edial-maths-u5-eq-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The diagram shows a uniform beam pivoted at $O$. A force of $12$ N acts vertically downward at a perpendicular distance of $3$ m from $O$. What is the moment of the force about $O$?",
          figure: {
            kind: "geometry",
            view: { x: [-1, 5], y: [-3, 1.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [4, 0] },
              { t: "point", at: [0, 0], label: "O", labelOffset: [0, -0.6] },
              {
                t: "segment",
                from: [3, 0],
                to: [3, -1.9],
                arrow: true,
                label: "$12$ N",
                labelOffset: [0.5, 0],
              },
              { t: "segment", from: [0, -0.4], to: [3, -0.4], dashed: true },
              { t: "label", at: [1.5, -0.9], text: "$3$ m" },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$36$ N m" },
              { id: "b", text: "$4$ N m" },
              { id: "c", text: "$15$ N m" },
              { id: "d", text: "$9$ N m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M=F\\times d$ where $d$ is the perpendicular distance from the pivot.",
              },
            ],
            steps: [
              {
                reasoning: "$M=12\\times3=36$ N m.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $36$ N m",
            commonErrors: [
              "Dividing $12$ by $3$ instead of multiplying — the moment is force $\\times$ perpendicular distance.",
            ],
          },
        },
        {
          id: "edial-maths-u5-eq-q6",
          difficulty: "core",
          totalMarks: 4,
          stem: "The diagram shows a uniform beam $AB$ of length $4$ m and weight $48$ N, supported by vertical reactions $R_A$ and $R_B$ at its ends. A load of $32$ N hangs from the beam $1$ m from $A$. Find $R_B$.",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 4.6], y: [-4, 1.6] },
            grid: false,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [4, 0] },
              {
                t: "segment",
                from: [0, 0],
                to: [0, 1.0],
                arrow: true,
                label: "$R_A$",
                labelOffset: [-0.6, 0.2],
              },
              {
                t: "segment",
                from: [4, 0],
                to: [4, 1.0],
                arrow: true,
                label: "$R_B$",
                labelOffset: [0.6, 0.2],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [2, -1.6],
                arrow: true,
                label: "$48$ N",
                labelOffset: [0.4, 0],
              },
              {
                t: "segment",
                from: [1, 0],
                to: [1, -1.5],
                arrow: true,
                label: "$32$ N",
                labelOffset: [0.4, 0],
              },
              { t: "label", at: [0, 0.5], text: "A", offset: [0, 0.3] },
              { t: "label", at: [4, 0.5], text: "B", offset: [0, 0.3] },
              { t: "label", at: [0.5, -0.45], text: "$1$ m" },
              { t: "label", at: [2, -0.45], text: "$2$ m" },
              { t: "label", at: [3.5, -0.45], text: "$1$ m" },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "R_B", answer: 32, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement:
                  "$M=Fd$; take moments about $A$ so $R_A$ drops out of the equation.",
              },
              {
                kind: "law",
                name: "Equilibrium",
                statement:
                  "$\\sum M=0$ and $\\sum F=0$ for a body in equilibrium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The beam's weight $48$ N acts at its midpoint, $2$ m from $A$; the load $32$ N acts $1$ m from $A$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Moments about $A$: $R_B\\times4=48\\times2+32\\times1$.",
                working: "4R_B=96+32=128",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve for $R_B$.",
                working: "R_B=\\frac{128}{4}=32\\text{ N}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $R_B$ (check: $R_A=80-32=48$ N).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$R_B=32$ N",
            commonErrors: [
              "Taking moments about the midpoint instead of an end, leaving two unknowns.",
              "Using $4$ m as the lever arm for the beam's weight — it acts at $2$ m.",
            ],
          },
        },
      ],
    },
  ],
};

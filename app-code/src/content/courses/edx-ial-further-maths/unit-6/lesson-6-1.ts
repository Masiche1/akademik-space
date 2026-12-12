import type { Lesson } from "../../../types.ts";

export const lesson61: Lesson = {
  id: "edialfm-u6-lesson-6-1",
  code: "6-1",
  title: "Circular Motion",
  goal: "I CAN analyse motion in a horizontal and vertical circle, including tension, normal reaction and conditions for completing the circle.",
  standards: ["WME03 M3", "Circular motion"],
  vocabulary: [
    {
      term: "Angular velocity",
      definition: "$\\omega=\\frac{d\\theta}{dt}$ rad/s; $v=r\\omega$.",
    },
    {
      term: "Centripetal acceleration",
      definition: "$a=\\frac{v^2}{r}=r\\omega^2$ directed toward the centre.",
    },
    {
      term: "Centripetal force",
      definition:
        "The net force required: $F=\\frac{mv^2}{r}=mr\\omega^2$ toward the centre.",
    },
    {
      term: "Vertical circle",
      definition:
        "Circle in a vertical plane; tension varies with position; minimum speed at top for completing circle is $\\sqrt{gr}$.",
    },
  ],
  concepts: [
    {
      id: "edialfm-u6-circ-basics",
      title: "Horizontal and vertical circles",
      skill:
        "Apply $F=\\frac{mv^2}{r}$ to conical pendulums, banked tracks and vertical circles.",
      lesson: {
        sections: [
          {
            heading: "The centripetal requirement",
            body: "Any circular motion needs a net force $\\frac{mv^2}{r}$ toward the centre. Identify which forces provide it: tension (string), normal reaction (banked track), friction, or gravity component. At the top of a vertical circle, both tension and weight act downward.",
          },
          {
            heading: "Vertical circle condition",
            body: "For a particle on a string of length $r$ to just complete the circle, tension at top $=0$ and gravity alone provides centripetal force: $mg=\\frac{mv^2}{r}\\Rightarrow v_{\\min}=\\sqrt{gr}$. For a rod, the condition is $v>0$ at top (rod can push).",
            figure: {
              kind: "geometry",
              view: { x: [-2.6, 2.6], y: [-3.4, 3.4] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 2,
                  label: "",
                },
                { t: "point", at: [0, 2], label: "top" },
                { t: "point", at: [0, -2], label: "bottom" },
                {
                  t: "segment",
                  from: [0, 2],
                  to: [0, 0.6],
                  arrow: true,
                  label: "$T+mg$",
                  labelOffset: [0.4, 0.8],
                },
                {
                  t: "segment",
                  from: [0, -2],
                  to: [0, -2.9],
                  arrow: true,
                  label: "$T-mg$",
                  labelOffset: [0.4, -0.4],
                },
                {
                  t: "label",
                  at: [0, 2.55],
                  text: "$T=0$, $v=\\sqrt{gr}$",
                  anchor: "middle",
                },
              ],
              caption:
                "At the top of a just-complete circle the string is slack: $mg$ alone supplies $\\frac{mv^2}{r}$. At the bottom tension must support weight and provide centripetal force.",
            },
          },
          {
            heading: "Energy in vertical circle",
            body: "Speed varies: fastest at bottom, slowest at top. Use energy conservation $\\frac12mv^2+mgh=$ const between positions, combined with force equations at each point.",
          },
        ],
        keyFormulas: [
          {
            name: "Centripetal force",
            statement: "$F=\\frac{mv^2}{r}=mr\\omega^2$",
          },
          {
            name: "Min speed top",
            statement: "$v_{\\min}=\\sqrt{gr}$ (string)",
          },
        ],
        workedExample: {
          problem:
            "A conical pendulum bob of mass $m$ moves in a horizontal circle of radius $r$ with angular speed $\\omega$. Find tension.",
          solution:
            "Vertical: $T\\cos\\theta=mg$; horizontal: $T\\sin\\theta=mr\\omega^2$. Divide: $\\tan\\theta=\\frac{r\\omega^2}{g}$; $T=\\frac{mg}{\\cos\\theta}=m\\sqrt{g^2+r^2\\omega^4}$? State $T=\\frac{mg}{\\cos\\theta}$ with $\\cos\\theta=\\frac{g}{\\sqrt{g^2+r^2\\omega^4}}$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-0.5, 5.5] },
            grid: true,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 4],
                label: "pivot",
                labelOffset: [-0.9, 0.4],
              },
              {
                t: "point",
                at: [3, 1],
                label: "bob",
                labelOffset: [0.4, -0.5],
              },
              {
                t: "segment",
                from: [0, 4],
                to: [3, 1],
                arrow: true,
                label: "$T$",
                labelOffset: [-0.6, 1.1],
              },
              {
                t: "segment",
                from: [0, 4],
                to: [0, 0.4],
                dashed: true,
                label: "vertical",
                labelOffset: [-0.7, 1.6],
              },
              {
                t: "angle",
                at: [0, 4],
                from: [0, 0.4],
                to: [3, 1],
                label: "$\\theta$",
              },
              {
                t: "segment",
                from: [3, 1],
                to: [3, 0.1],
                arrow: true,
                label: "$mg$",
                labelOffset: [0.4, 0.2],
              },
              {
                t: "curve",
                points: [
                  [3, 1],
                  [2.4, 0.4],
                  [1.5, 0.2],
                  [0.6, 0.1],
                  [-0.2, 0.05],
                ],
                dashed: true,
              },
              {
                t: "label",
                at: [1.6, 0.1],
                text: "radius $r$",
                anchor: "middle",
              },
            ],
            caption:
              "Conical pendulum: tension balances weight vertically and supplies $mr\\omega^2$ horizontally.",
          },
        },
      },
      questions: [
        {
          id: "edialfm-cm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Centripetal acceleration is directed:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tangentially" },
              { id: "b", text: "Away from centre" },
              { id: "c", text: "Vertically" },
              { id: "d", text: "Toward the centre" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Centripetal",
                statement: "Acceleration toward centre.",
              },
            ],
            steps: [{ reasoning: "Definition.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** toward centre",
          },
        },
        {
          id: "edialfm-cm-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $0.5$ kg mass on a $1$ m string moves in a horizontal circle with angular speed $2$ rad/s. Find tension if the string is horizontal? (Interpret as conical pendulum: find tension given $\\tan\\theta=\\frac{r\\omega^2}{g}$.)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Conical pendulum",
                statement: "$T\\sin\\theta=mr\\omega^2$, $T\\cos\\theta=mg$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\tan\\theta=\\frac{r\\omega^2}{g}=\\frac{1\\times4}{9.8}=\\frac{4}{9.8}$.",
                working: "tan",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T=\\frac{mg}{\\cos\\theta}=\\frac{0.5\\times9.8}{\\cos\\theta}=\\frac{4.9}{\\cos\\theta}$; $\\cos\\theta=\\frac{1}{\\sqrt{1+\\tan^2\\theta}}=\\frac{9.8}{\\sqrt{9.8^2+16}}\\approx0.925$.",
                working: "cos",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$T\\approx5.3$ N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T\\approx5.3$ N",
            commonErrors: ["Wrong trig ratio."],
          },
        },
        {
          id: "edialfm-cm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A particle on a string of length $r$ just completes a vertical circle. Show that its speed at the top is $\\sqrt{gr}$ and its speed at the bottom is $\\sqrt{5gr}$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vertical circle",
                statement: "At top: $T=0$, $mg=\\frac{mv^2}{r}$.",
              },
              {
                kind: "technique",
                name: "Energy",
                statement: "KE top + $2mgr$ = KE bottom.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At top, minimum condition $T=0$: $mg=\\frac{mv_{\\text{top}}^2}{r}\\Rightarrow v_{\\text{top}}=\\sqrt{gr}$.",
                working: "sqrt(gr)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Energy: $\\frac12mv_{\\text{bot}}^2=\\frac12mv_{\\text{top}}^2+2mgr=\\frac12mgr+2mgr=\\frac52mgr$.",
                working: "energy",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v_{\\text{bot}}=\\sqrt{5gr}$.",
                working: "sqrt(5gr)",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both speeds.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "$v_{\\text{top}}=\\sqrt{gr}$, $v_{\\text{bot}}=\\sqrt{5gr}$",
            commonErrors: ["Height difference is $2r$ not $r$."],
          },
        },
        {
          id: "edialfm-cm-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A particle of mass $m$ on a light inextensible string of length $r$ moves in a vertical circle. At the lowest point its speed is $u$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find its speed at angle $\\theta$ above the downward vertical.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the tension at angle $\\theta$.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find the minimum $u$ for the particle to reach the highest point.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Energy",
                statement: "$\\frac12mv^2=mgh+\\frac12mv_{\\text{top}}^2$.",
              },
              {
                kind: "technique",
                name: "Radial equation",
                statement:
                  "$T-mg\\cos\\theta=\\frac{mv^2}{r}$ (θ from downward vertical).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Height risen: $h=r(1-\\cos\\theta)$? If $\\theta$ measured from downward vertical, height $=r(1-\\cos\\theta)$.",
                working: "h",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$\\frac12mv^2=\\frac12mu^2-mgr(1-\\cos\\theta)$, so $v^2=u^2-2gr(1-\\cos\\theta)$.",
                working: "v^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State speed squared.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Radial forces toward centre: $T-mg\\cos\\theta=\\frac{mv^2}{r}$ (weight component along string is $mg\\cos\\theta$ outward when $\\theta$ from downward).",
                working: "equation",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "$T=\\frac{mv^2}{r}+mg\\cos\\theta=\\frac{m}{r}[u^2-2gr(1-\\cos\\theta)]+mg\\cos\\theta=\\frac{mu^2}{r}-2mg+3mg\\cos\\theta$.",
                working: "T=",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State tension expression.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Check at $\\theta=0$: $T=\\frac{mu^2}{r}+mg$ ✓.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "To just reach top need $v_{\\text{top}}\\ge\\sqrt{gr}$: $u^2-2gr(1-\\cos\\pi)=u^2-4gr\\ge gr\\Rightarrow u^2\\ge5gr$.",
                working: "u>=sqrt(5gr)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "$u_{\\min}=\\sqrt{5gr}$.",
                working: "u_min",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State minimum.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $v^2=u^2-2gr(1-\\cos\\theta)$ (b) $T=\\frac{mu^2}{r}-2mg+3mg\\cos\\theta$ (c) $u_{\\min}=\\sqrt{5gr}$",
            commonErrors: [
              "Angle convention errors; height $r(1-\\cos\\theta)$.",
            ],
          },
        },
        {
          id: "edialfm-cm-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows a particle of mass $0.5$ kg on a string of length $2$ m moving in a vertical circle. At the highest point of the circle its speed is $6$ m/s. Find the tension in the string at this instant ($g=9.8$ m/s²).",
          figure: {
            kind: "geometry",
            view: { x: [-2.6, 2.6], y: [-3.4, 3.4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 2,
              },
              { t: "point", at: [0, 2], label: "particle" },
              {
                t: "segment",
                from: [0, 2],
                to: [0, 0.6],
                arrow: true,
                label: "$T$",
                labelOffset: [0.4, 0.8],
              },
              {
                t: "segment",
                from: [0, 2],
                to: [0, 3],
                arrow: true,
                label: "$mg$",
                labelOffset: [-1.3, 0.5],
              },
              {
                t: "label",
                at: [0, -2.45],
                text: "centre $O$",
                anchor: "middle",
              },
              {
                t: "label",
                at: [2.35, 0],
                text: "$r=2$",
                anchor: "middle",
              },
            ],
            caption:
              "At the top, both tension and weight act toward the centre.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "tension", answer: 4.1, unit: "N", tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vertical circle",
                statement: "$T+mg=\\frac{mv^2}{r}$ at the top.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Radial equation at top: $T+mg=\\frac{mv^2}{r}=\\frac{0.5\\times36}{2}=9$ N.",
                working: "T+4.9=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T=9-0.5\\times9.8=9-4.9=4.1$ N.",
                working: "T=4.1",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State $T=4.1$ N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$T=4.1$ N",
            commonErrors: [
              "Subtracting $mg$ instead of adding — at the top weight helps the centripetal force.",
              "Using $v^2/r$ without multiplying by $m$.",
            ],
          },
        },
      ],
    },
    {
      id: "edialfm-u6-circ-adv",
      title: "Conical pendulum and banked curves",
      skill: "Analyse conical pendulums, banked tracks and vehicles on curves.",
      lesson: {
        sections: [
          {
            heading: "Conical pendulum",
            body: "Bob on string sweeps horizontal circle at fixed angle $\\theta$. Vertical: $T\\cos\\theta=mg$; horizontal: $T\\sin\\theta=mr\\omega^2$ with $r=L\\sin\\theta$ ($L$ string length). Eliminate $T$ to relate $\\omega$ and $\\theta$.",
          },
          {
            heading: "Banked track",
            body: "On a banked curve angle $\\theta$, normal reaction provides centripetal force: $N\\sin\\theta=\\frac{mv^2}{r}$, $N\\cos\\theta=mg$. Ideal speed $v=\\sqrt{gr\\tan\\theta}$ — no friction needed.",
            figure: {
              kind: "geometry",
              view: { x: [-0.8, 5.6], y: [-0.8, 3.6] },
              grid: true,
              axes: false,
              elements: [
                { t: "segment", from: [0, 0], to: [5, 0], label: "horizontal" },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [4.4, 1.8],
                  label: "bank $\\theta$",
                  labelOffset: [0.4, 0.6],
                },
                {
                  t: "point",
                  at: [3.3, 1.35],
                  label: "car",
                  labelOffset: [0.3, 0.4],
                },
                {
                  t: "segment",
                  from: [3.3, 1.35],
                  to: [3.3, 2.35],
                  arrow: true,
                  label: "$N$",
                  labelOffset: [0.35, 0.5],
                },
                {
                  t: "segment",
                  from: [3.3, 1.35],
                  to: [3.3, 0.1],
                  arrow: true,
                  label: "$mg$",
                  labelOffset: [-1.5, 0.4],
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [5, 0],
                  to: [4.4, 1.8],
                  label: "$\\theta$",
                },
                {
                  t: "label",
                  at: [1.2, 1.0],
                  text: "into page: radius $r$",
                  anchor: "middle",
                },
              ],
              caption:
                "Cross-section of a banked curve: $N$ is perpendicular to the surface; its horizontal component supplies the centripetal force.",
            },
          },
          {
            heading: "Friction on level curves",
            body: "On unbanked level curve, friction provides centripetal force up to $\\mu mg$; max speed $v_{\\max}=\\sqrt{\\mu gr}$.",
          },
        ],
        keyFormulas: [
          { name: "Banked ideal", statement: "$v=\\sqrt{gr\\tan\\theta}$" },
          { name: "Max unbanked", statement: "$v_{\\max}=\\sqrt{\\mu gr}$" },
        ],
        workedExample: {
          problem:
            "Find the angle of banking for a curve of radius $100$ m designed for $20$ m/s.",
          solution:
            "$\\tan\\theta=\\frac{v^2}{gr}=\\frac{400}{980}=0.408$, $\\theta=\\tan^{-1}(0.408)\\approx22.2°$.",
        },
      },
      questions: [
        {
          id: "edialfm-ca-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an ideally banked curve, the centripetal force is provided by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Engine force" },
              { id: "b", text: "Friction" },
              { id: "c", text: "The horizontal component of normal reaction" },
              { id: "d", text: "Gravity" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Banked curve",
                statement: "$N\\sin\\theta$ provides centripetal force.",
              },
            ],
            steps: [
              {
                reasoning: "Normal reaction component.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** normal reaction",
          },
        },
        {
          id: "edialfm-ca-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A car rounds an unbanked curve of radius $50$ m with coefficient of friction $0.4$. Find maximum safe speed ($g=9.8$).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Max speed",
                statement: "$v_{\\max}=\\sqrt{\\mu gr}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v_{\\max}=\\sqrt{0.4\\times9.8\\times50}=\\sqrt{196}=14$ m/s.",
                working: "14",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State 14 m/s.", marks: 1, markCode: "M" },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$14$ m/s",
            commonErrors: ["Wrong formula."],
          },
        },
        {
          id: "edialfm-ca-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A conical pendulum has string length $L$ and bob moves in circle radius $r$. Given $\\omega$, find the angle the string makes with the vertical.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Conical pendulum",
                statement: "$\\tan\\theta=\\frac{r\\omega^2}{g}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "From $T\\cos\\theta=mg$, $T\\sin\\theta=mr\\omega^2$: divide to get $\\tan\\theta=\\frac{r\\omega^2}{g}$.",
                working: "tan",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\theta=\\tan^{-1}\\left(\\frac{r\\omega^2}{g}\\right)$.",
                working: "theta",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State angle.", marks: 1, markCode: "A" },
              {
                reasoning: "Note $r=L\\sin\\theta$ if needed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$\\theta=\\tan^{-1}\\left(\\frac{r\\omega^2}{g}\\right)$",
            commonErrors: ["Wrong ratio."],
          },
        },
        {
          id: "edialfm-ca-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A car of mass $m$ travels at speed $v$ around a curve of radius $r$ banked at angle $\\theta$ with coefficient of friction $\\mu$.",
          parts: [
            {
              label: "a",
              prompt: "Resolve forces vertically and horizontally.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find the range of speeds for which the car does not slip.",
              marks: 4,
            },
            {
              label: "c",
              prompt: "Find the ideal (frictionless) speed.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Banked with friction",
                statement: "Friction acts up or down slope depending on speed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Vertical: $N\\cos\\theta+F_f\\sin\\theta=mg$ (friction direction depends); horizontal: $N\\sin\\theta\\pm F_f\\cos\\theta=\\frac{mv^2}{r}$.",
                working: "equations",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "State both equations with friction sign convention.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Note friction $\\le\\mu N$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Too fast: friction acts down slope; limiting: $N(\\sin\\theta+\\mu\\cos\\theta)=\\frac{mv_{\\max}^2}{r}$, $N(\\cos\\theta-\\mu\\sin\\theta)=mg$.",
                working: "max eq",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Divide: $v_{\\max}^2=\\frac{gr(\\tan\\theta+\\mu)}{1-\\mu\\tan\\theta}$.",
                working: "vmax^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Too slow: friction up slope: $v_{\\min}^2=\\frac{gr(\\tan\\theta-\\mu)}{1+\\mu\\tan\\theta}$.",
                working: "vmin^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State range $v_{\\min}\\le v\\le v_{\\max}$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Set $\\mu=0$: $v^2=gr\\tan\\theta$, $v=\\sqrt{gr\\tan\\theta}$.",
                working: "ideal v",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State ideal speed.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) resolved equations (b) $\\sqrt{\\frac{gr(\\tan\\theta-\\mu)}{1+\\mu\\tan\\theta}}\\le v\\le\\sqrt{\\frac{gr(\\tan\\theta+\\mu)}{1-\\mu\\tan\\theta}}$ (c) $\\sqrt{gr\\tan\\theta}$",
            commonErrors: ["Friction direction errors; algebra slips."],
          },
        },
        {
          id: "edialfm-ca-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows the cross-section of a race track banked at an angle of $30°$. A car travels around a curve of radius $80$ m on this track. Assuming the banking is ideal (no friction needed), find the speed of the car ($g=9.8$ m/s²).",
          figure: {
            kind: "geometry",
            view: { x: [-0.8, 5.6], y: [-0.8, 3.6] },
            grid: true,
            axes: false,
            elements: [
              { t: "segment", from: [0, 0], to: [5, 0], label: "horizontal" },
              {
                t: "segment",
                from: [0, 0],
                to: [4.4, 1.8],
                label: "bank $30°$",
                labelOffset: [0.4, 0.6],
              },
              {
                t: "point",
                at: [3.3, 1.35],
                label: "car",
                labelOffset: [0.3, 0.4],
              },
              {
                t: "segment",
                from: [3.3, 1.35],
                to: [3.3, 2.35],
                arrow: true,
                label: "$N$",
                labelOffset: [0.35, 0.5],
              },
              {
                t: "segment",
                from: [3.3, 1.35],
                to: [3.3, 0.1],
                arrow: true,
                label: "$mg$",
                labelOffset: [-1.5, 0.4],
              },
              {
                t: "angle",
                at: [0, 0],
                from: [5, 0],
                to: [4.4, 1.8],
                label: "$30°$",
              },
              {
                t: "label",
                at: [1.2, 1.0],
                text: "radius $r=80$ m",
                anchor: "middle",
              },
            ],
            caption:
              "Ideal banking: $v=\\sqrt{gr\\tan\\theta}$ with $\\theta=30°$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "speed", answer: 21.3, unit: "m/s", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ideal banked speed",
                statement: "$v=\\sqrt{gr\\tan\\theta}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$v=\\sqrt{9.8\\times80\\times\\tan30°}=\\sqrt{784\\times0.5774}=\\sqrt{452.6}$.",
                working: "v^2=452.6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$v\\approx21.3$ m/s.",
                working: "21.3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the speed.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$v\\approx21.3$ m/s",
            commonErrors: [
              "Using $\\sin30°$ instead of $\\tan30°$.",
              "Forgetting to take the square root.",
            ],
          },
        },
      ],
    },
  ],
};

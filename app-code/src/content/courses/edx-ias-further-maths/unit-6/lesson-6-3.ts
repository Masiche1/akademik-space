import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "edxifm-u6-lesson-6-3",
  code: "6-3",
  title: "Moments of Inertia and Equilibrium of Strings",
  goal: "I CAN use moments of inertia for rotational motion and analyse equilibrium problems involving strings, springs and pulleys.",
  standards: ["WME03 M3", "Rotation and equilibrium"],
  vocabulary: [
    {
      term: "Moment of inertia",
      definition:
        "$I=\\sum mr^2$ for particles; continuous bodies use integration or standard results.",
    },
    {
      term: "Angular acceleration",
      definition: "$\\alpha=\\frac{d\\omega}{dt}$; torque $\\tau=I\\alpha$.",
    },
    {
      term: "Pulley system",
      definition:
        "Strings over pulleys transmit tension; massless frictionless pulleys have equal tension on both sides.",
    },
    {
      term: "Limiting equilibrium",
      definition:
        "Equilibrium on the point of slipping; friction at its maximum $\\mu R$.",
    },
  ],
  concepts: [
    {
      id: "edxifm-u6-inertia",
      title: "Moments of inertia and rotation",
      skill: "Apply $\\tau=I\\alpha$ and energy methods to rotating bodies.",
      lesson: {
        sections: [
          {
            heading: "Moment of inertia",
            body: "For a point mass $I=mr^2$ about an axis. For a hoop $I=MR^2$, solid disc $I=\\frac12MR^2$, rod about centre $\\frac13ML^2$. Parallel axis theorem: $I=I_{cm}+Md^2$.",
          },
          {
            heading: "Rotational dynamics",
            body: "Torque $\\tau=Fr\\sin\\theta$; $\\tau=I\\alpha$; kinetic energy of rotation $=\\frac12I\\omega^2$. For a mass on a string unwinding, relate $v=r\\omega$.",
            figure: {
              kind: "geometry",
              view: { x: [-2.5, 3.5], y: [-2.5, 2.5] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "circle",
                  center: [0, 0],
                  r: 1.8,
                  label: "disc, $I=\\frac12MR^2$",
                },
                { t: "point", at: [0, 0], label: "centre" },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [1.8, 0],
                  label: "$R$",
                },
                {
                  t: "segment",
                  from: [1.8, 0],
                  to: [1.8, -1.2],
                  arrow: true,
                  label: "$F$",
                },
                {
                  t: "label",
                  at: [0, 2.2],
                  text: "torque $\\tau=FR$",
                  anchor: "middle",
                },
                {
                  t: "label",
                  at: [-1, -2],
                  text: "angular acceleration $\\alpha$",
                  anchor: "middle",
                },
              ],
              caption:
                "Torque about the centre: $\\tau=I\\alpha$, with $\\tau=FR\\sin\\theta$.",
            },
          },
          {
            heading: "Rolling and falling",
            body: "A disc rolling without slipping has both translational KE $\\frac12Mv^2$ and rotational KE $\\frac12I\\omega^2$ with $\\omega=v/R$.",
          },
        ],
        keyFormulas: [
          { name: "Torque equation", statement: "$\\tau=I\\alpha$" },
          { name: "Rotational KE", statement: "$E=\\frac12I\\omega^2$" },
          { name: "Parallel axis", statement: "$I=I_{cm}+Md^2$" },
        ],
        workedExample: {
          problem:
            "A disc of mass $M$, radius $R$, $I=\\frac12MR^2$ rolls down an incline. Find acceleration.",
          solution:
            "$Mg\\sin\\theta-f=Ma$, $fR=I\\alpha=\\frac12MR^2\\cdot\\frac{a}{R}=\\frac12MRa$. Solve: $a=\\frac{2g\\sin\\theta}{3}$.",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-2, 6] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "segment",
                from: [0, 0],
                to: [6, 3],
                label: "incline",
              },
              { t: "point", at: [3.6, 1.8], label: "disc" },
              {
                t: "circle",
                center: [3.6, 1.8],
                r: 0.7,
                label: "$I=\\frac12MR^2$",
              },
              {
                t: "segment",
                from: [3.6, 2.5],
                to: [3.6, 3.4],
                arrow: true,
                label: "$Mg\\sin\\theta$",
              },
              {
                t: "segment",
                from: [3.6, 2.5],
                to: [2.8, 1.3],
                arrow: true,
                label: "$f$",
              },
              {
                t: "label",
                at: [4.8, 1.2],
                text: "$\\theta$",
                anchor: "middle",
              },
            ],
            caption:
              "Rolling without slipping: $a=R\\alpha$ links translation and rotation.",
          },
        },
      },
      questions: [
        {
          id: "edxifm-mi-q5",
          difficulty: "core",
          totalMarks: 4,
          stem: "The diagram shows a solid disc of mass $M$ and radius $R$ rotating about an axis through its rim (perpendicular to the disc). Its moment of inertia about its centre is $\\frac12MR^2$. Find the moment of inertia about the rim axis.",
          figure: {
            kind: "geometry",
            view: { x: [-3.5, 3.5], y: [-2.5, 2.5] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "circle",
                center: [0, 0],
                r: 1.8,
                label: "disc, $I_{cm}=\\frac12MR^2$",
              },
              {
                t: "point",
                at: [1.8, 0],
                label: "rim axis",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [1.8, 0],
                dashed: true,
                label: "$d=R$",
              },
              {
                t: "label",
                at: [0, -2.2],
                text: "parallel axis theorem: $I=I_{cm}+Md^2$",
                anchor: "middle",
              },
            ],
            caption:
              "The axis is parallel to the central axis but displaced by $R$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Parallel axis",
                statement: "$I=I_{cm}+Md^2$ with $d=R$.",
              },
            ],
            steps: [
              {
                reasoning: "Distance from centre to rim axis is $d=R$.",
                working: "d=R",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$I=\\frac12MR^2+MR^2=\\frac32MR^2$.",
                working: "I=3/2 MR^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the combined expression.",
                working: "\\frac32MR^2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State final answer.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$I=\\frac32MR^2$",
            commonErrors: ["Using $d=2R$ or forgetting to add $Md^2$."],
          },
        },
        {
          id: "edxifm-mi-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The moment of inertia of a point mass $m$ at distance $r$ from an axis is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$mr^2$" },
              { id: "b", text: "$\\frac12mr^2$" },
              { id: "c", text: "$mr$" },
              { id: "d", text: "$m/r$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Moment of inertia",
                statement: "$I=mr^2$.",
              },
            ],
            steps: [{ reasoning: "Definition.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** $mr^2$",
          },
        },
        {
          id: "edxifm-mi-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A solid disc ($I=\\frac12MR^2$) rolls without slipping down an incline. Express $\\omega$ in terms of $v$ and $R$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rolling",
                statement: "No slip: $v=R\\omega$.",
              },
            ],
            steps: [
              {
                reasoning: "Rolling constraint $v=R\\omega$.",
                working: "v=Rw",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\omega=\\frac{v}{R}$.",
                working: "w=v/R",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State relation.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\omega=\\frac{v}{R}$",
            commonErrors: ["Confusing $v$ and $\\omega$."],
          },
        },
        {
          id: "edxifm-mi-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A pulley of mass $M$, radius $R$, moment of inertia $\\frac12MR^2$ has a light inextensible string over it with masses $m_1>m_2$ hanging. Find angular acceleration $\\alpha$ in terms of $m_1,m_2,M,g$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pulley dynamics",
                statement:
                  "Tensions differ; net torque $=(T_1-T_2)R=I\\alpha$.",
              },
            ],
            steps: [
              {
                reasoning: "$m_1g-T_1=m_1a$, $T_2-m_2g=m_2a$, $a=R\\alpha$.",
                working: "equations",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$(T_1-T_2)R=\\frac12MR^2\\alpha=\\frac12MRa\\Rightarrow T_1-T_2=\\frac12Ma$.",
                working: "torque",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Subtract: $(m_1-m_2)g-(T_1-T_2)=(m_1+m_2)a\\Rightarrow(m_1-m_2)g-\\frac12Ma=(m_1+m_2)a$.",
                working: "combine",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$a=\\frac{(m_1-m_2)g}{m_1+m_2+\\frac{M}{2}}$, so $\\alpha=\\frac{a}{R}=\\frac{2(m_1-m_2)g}{R(2m_1+2m_2+M)}$.",
                working: "alpha",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\alpha=\\frac{2(m_1-m_2)g}{R(2m_1+2m_2+M)}$",
            commonErrors: ["Ignoring pulley inertia; tension equality."],
          },
        },
        {
          id: "edxifm-mi-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A rod of mass $M$ and length $L$ rotates about a perpendicular axis through its centre with angular velocity $\\omega$.",
          parts: [
            {
              label: "a",
              prompt:
                "State the moment of inertia of a uniform rod about its centre.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use the parallel axis theorem to find $I$ about one end.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Find the rotational kinetic energy.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A torque $\\tau$ is applied; find angular acceleration about the end.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment of inertia",
                statement:
                  "Rod centre $\\frac13ML^2$; end $\\frac13ML^2$ via parallel axis.",
              },
              {
                kind: "formula",
                name: "Parallel axis",
                statement: "$I=I_{cm}+Md^2$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$I_{cm}=\\frac{1}{12}ML^2$ for a uniform rod about centre.",
                working: "ML^2/12",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "State value.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning:
                  "Distance centre to end $=\\frac{L}{2}$; $I_{end}=\\frac{ML^2}{12}+M\\left(\\frac{L}{2}\\right)^2=\\frac{ML^2}{12}+\\frac{ML^2}{4}=\\frac{ML^2}{3}$.",
                working: "ML^2/3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State end inertia.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Verify via direct integration acceptable.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$E=\\frac12I_{cm}\\omega^2=\\frac{ML^2\\omega^2}{24}$ about centre.",
                working: "E",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "State KE.", marks: 1, markCode: "A" },
              {
                part: "d",
                reasoning:
                  "$\\tau=I_{end}\\alpha\\Rightarrow\\alpha=\\frac{\\tau}{ML^2/3}=\\frac{3\\tau}{ML^2}$.",
                working: "alpha",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State $\\alpha$.",
                marks: 1,
                markCode: "A",
              },
              { part: "d", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) $\\frac{ML^2}{12}$ (b) $\\frac{ML^2}{3}$ (c) $\\frac{ML^2\\omega^2}{24}$ (d) $\\alpha=\\frac{3\\tau}{ML^2}$",
            commonErrors: ["Parallel axis distance; KE factor."],
          },
        },
      ],
    },
    {
      id: "edxifm-u6-strings",
      title: "Equilibrium of Strings, Springs and Pulleys",
      skill:
        "Analyse static equilibrium problems with strings over pulleys, springs and friction.",
      lesson: {
        sections: [
          {
            heading: "Tension and pulley rules",
            body: "A light inextensible string has the same tension throughout. Over a smooth pulley, tension is continuous. For a pulley with friction or mass, tensions differ. Each body in equilibrium: net force zero and net moment zero.",
          },
          {
            heading: "Inclined planes with friction",
            body: "On a rough incline angle $\\theta$: component of weight down plane $mg\\sin\\theta$, friction $\\le\\mu mg\\cos\\theta$. Limiting equilibrium when friction is at max and motion is impending.",
            figure: {
              kind: "geometry",
              view: { x: [-1, 7], y: [-3, 5] },
              grid: true,
              axes: true,
              elements: [
                {
                  t: "segment",
                  from: [0, 0],
                  to: [5, 3],
                  label: "incline $\\theta$",
                },
                { t: "point", at: [3, 1.8], label: "block $m$" },
                {
                  t: "segment",
                  from: [3, 1.8],
                  to: [3.9, 3.6],
                  arrow: true,
                  label: "$T$",
                },
                {
                  t: "segment",
                  from: [3, 1.8],
                  to: [3, 0.6],
                  arrow: true,
                  label: "$mg$",
                },
                {
                  t: "segment",
                  from: [3, 1.8],
                  to: [1.8, 0.9],
                  arrow: true,
                  label: "$\\mu R$",
                },
                {
                  t: "angle",
                  at: [0, 0],
                  from: [5, 0],
                  to: [5, 3],
                  radius: 1.2,
                  label: "$\\theta$",
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [5, 0],
                  dashed: true,
                },
              ],
              caption:
                "Limiting equilibrium: $T\\cos\\theta=\\mu R$ and $R+T\\sin\\theta=mg$ when pulled up the plane.",
            },
          },
          {
            heading: "Springs in equilibrium",
            body: "Spring tension $T=\\frac{\\lambda x}{l}$; combine with weight/normal forces in equilibrium equations. Two springs in series/parallel have effective moduli rules.",
          },
        ],
        keyFormulas: [
          {
            name: "Friction limit",
            statement: "$F\\le\\mu R$; limiting when equal",
          },
          { name: "Spring tension", statement: "$T=\\frac{\\lambda x}{l}$" },
        ],
        workedExample: {
          problem:
            "A $5$ kg box on a rough horizontal table ($\\mu=0.3$) is pulled by a horizontal string. Find the minimum tension to move it ($g=9.8$).",
          solution:
            "Limiting friction: $T=\\mu mg=0.3\\times5\\times9.8=14.7$ N.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Minimum tension",
                columns: ["Quantity", "Value"],
                rows: [
                  ["Normal reaction $R$", "$mg=49$ N"],
                  ["Limiting friction $\\mu R$", "$0.3\\times49$"],
                  ["Minimum tension $T$", "$14.7$ N"],
                ],
                strongRows: [2],
              },
            ],
            caption:
              "Motion is impending when applied force equals limiting friction.",
          },
        },
      },
      questions: [
        {
          id: "edxifm-str-q5",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "The diagram shows a block of mass $4$ kg on a rough plane inclined at $30°$ to the horizontal. The coefficient of friction is $0.2$. A light string pulls the block up the plane. Find the minimum tension needed to move the block up the plane ($g=9.8$).",
          figure: {
            kind: "geometry",
            view: { x: [-1, 8], y: [-2, 6] },
            grid: true,
            axes: true,
            elements: [
              {
                t: "segment",
                from: [0, 0],
                to: [6, 3.46],
                label: "plane $30°$",
              },
              { t: "point", at: [3.6, 2.08], label: "block $4$ kg" },
              {
                t: "segment",
                from: [3.6, 2.08],
                to: [4.7, 3.75],
                arrow: true,
                label: "$T$",
              },
              {
                t: "segment",
                from: [3.6, 2.08],
                to: [3.6, 0.9],
                arrow: true,
                label: "$mg$",
              },
              {
                t: "segment",
                from: [3.6, 2.08],
                to: [2.1, 1.0],
                arrow: true,
                label: "$\\mu R$",
              },
              {
                t: "angle",
                at: [0, 0],
                from: [6, 0],
                to: [6, 3.46],
                radius: 1.3,
                label: "$30°$",
              },
              {
                t: "segment",
                from: [0, 0],
                to: [6, 0],
                dashed: true,
              },
            ],
            caption:
              "Along plane: $T=mg\\sin30°+\\mu R$; perpendicular: $R=mg\\cos30°$.",
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Inclined equilibrium",
                statement: "$R=mg\\cos\\theta$, $T=mg\\sin\\theta+\\mu R$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Perpendicular to plane: $R=mg\\cos30°=4\\times9.8\\times\\frac{\\sqrt3}{2}=19.6\\sqrt3\\approx33.9$ N.",
                working: "R=33.9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Friction $\\mu R=0.2\\times33.9=6.79$ N; component down plane $mg\\sin30°=4\\times9.8\\times0.5=19.6$ N.",
                working: "friction + component",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$T=19.6+6.79=26.4$ N.",
                working: "T=26.4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Round to 3 s.f.", marks: 1, markCode: "A" },
              {
                reasoning: "State minimum tension.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$T_{\\min}\\approx26.4$ N",
            commonErrors: [
              "Using $mg\\cos30°$ for the down-plane component.",
              "Subtracting friction instead of adding it (motion up the plane).",
            ],
          },
        },
        {
          id: "edxifm-str-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A light inextensible string passing over a smooth pulley has:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Different tensions" },
              { id: "b", text: "Zero tension" },
              { id: "c", text: "The same tension on both sides" },
              { id: "d", text: "Variable tension" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "String",
                statement: "Tension uniform in light inextensible string.",
              },
            ],
            steps: [{ reasoning: "Standard.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** same tension",
          },
        },
        {
          id: "edxifm-str-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A $3$ kg mass hangs from a spring of natural length $0.4$ m, modulus $30$ N. Find the extension in equilibrium ($g=9.8$).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Equilibrium",
                statement: "$T=mg$; $T=\\frac{\\lambda x}{l}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$\\frac{30x}{0.4}=3\\times9.8\\Rightarrow75x=29.4\\Rightarrow x=0.392$ m.",
                working: "0.392",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State extension.", marks: 1, markCode: "M" },
              { reasoning: "State answer.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$x=0.392$ m",
            commonErrors: ["Modulus formula errors."],
          },
        },
        {
          id: "edxifm-str-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A block of mass $m$ rests on a rough horizontal table ($\\mu$) pulled by a string at angle $\\theta$ above horizontal. Find the minimum tension to move it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Limiting friction",
                statement:
                  "Vertical: $R+T\\sin\\theta=mg$; horizontal: $T\\cos\\theta=\\mu R$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "$R=mg-T\\sin\\theta$; limiting: $T\\cos\\theta=\\mu(mg-T\\sin\\theta)$.",
                working: "equations",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T(\\cos\\theta+\\mu\\sin\\theta)=\\mu mg\\Rightarrow T=\\frac{\\mu mg}{\\cos\\theta+\\mu\\sin\\theta}$.",
                working: "T=",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State minimum tension.", marks: 1, markCode: "A" },
              {
                reasoning: "Check $\\theta=0$: $T=\\mu mg$ ✓.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$T_{\\min}=\\frac{\\mu mg}{\\cos\\theta+\\mu\\sin\\theta}$",
            commonErrors: ["Sign of $T\\sin\\theta$ in $R$."],
          },
        },
        {
          id: "edxifm-str-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Two masses $m_1$ and $m_2$ hang vertically over a smooth pulley, connected by a light inextensible string.",
          parts: [
            {
              label: "a",
              prompt:
                "If released from rest with $m_1>m_2$, find acceleration $a$.",
              marks: 3,
            },
            { label: "b", prompt: "Find tension $T$.", marks: 3 },
            {
              label: "c",
              prompt: "Find the velocity after time $t$.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Atwood machine",
                statement: "Newton's second law each mass; tension equal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$m_1g-T=m_1a$; $T-m_2g=m_2a$; add: $(m_1-m_2)g=(m_1+m_2)a$.",
                working: "a=",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "$a=\\frac{(m_1-m_2)g}{m_1+m_2}$.",
                working: "a",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State acceleration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "$T=m_2g+m_2a=m_2g\\left(1+\\frac{m_1-m_2}{m_1+m_2}\\right)=\\frac{2m_1m_2g}{m_1+m_2}$.",
                working: "T=",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State tension.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Verify with $m_1$ equation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "$v=at=\\frac{(m_1-m_2)gt}{m_1+m_2}$.",
                working: "v=",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State velocity.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Distance $s=\\frac12at^2$ if needed.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "R" },
            ],
            finalAnswer:
              "(a) $a=\\frac{(m_1-m_2)g}{m_1+m_2}$ (b) $T=\\frac{2m_1m_2g}{m_1+m_2}$ (c) $v=\\frac{(m_1-m_2)gt}{m_1+m_2}$",
            commonErrors: ["Sign errors; tension equality."],
          },
        },
      ],
    },
  ],
};

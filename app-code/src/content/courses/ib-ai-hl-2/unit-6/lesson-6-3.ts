import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "aihl-u6-lesson-6-3",
  code: "6-3",
  title: "Kinematics and Differential Equations",
  goal: "I CAN model motion with variable acceleration, solve separable differential equations, and analyse equations using slope fields, Euler's method and coupled linear systems.",
  standards: [
    "AHL 5.13",
    "AHL 5.14",
    "AHL 5.15",
    "AHL 5.16",
    "AHL 5.17",
    "AHL 5.18",
  ],
  vocabulary: [
    {
      term: "Differential equation",
      definition:
        "An equation involving a function and its derivatives. A solution is a function that satisfies it.",
    },
    {
      term: "Separable equation",
      definition:
        "An equation of the form $\\frac{dy}{dx}=f(x)g(y)$, solved by writing $\\int\\frac{1}{g(y)}dy=\\int f(x)\\,dx$.",
    },
    {
      term: "Slope field",
      definition:
        "A diagram of short line segments whose gradient at each point $(x,y)$ equals $\\frac{dy}{dx}$ there.",
    },
    {
      term: "Euler's method",
      definition:
        "A numerical method: $x_{n+1}=x_n+h$ and $y_{n+1}=y_n+h\\,f(x_n,y_n)$ with step size $h$.",
    },
    {
      term: "Coupled system",
      definition:
        "Two differential equations $\\frac{dx}{dt}$ and $\\frac{dy}{dt}$ in which each depends on both $x$ and $y$.",
    },
    {
      term: "Phase portrait",
      definition:
        "A diagram of the trajectories of $(x(t),y(t))$ in the $xy$-plane. The equilibrium type follows from the eigenvalues of the system matrix.",
    },
    {
      term: "Terminal velocity",
      definition:
        "The limiting velocity at which acceleration is zero because resistance balances the driving force.",
    },
  ],
  concepts: [
    {
      id: "aihl-u6-variable-acceleration",
      title: "Variable acceleration and separable equations",
      skill:
        "Set up and solve separable differential equations arising from motion and other contexts.",
      lesson: {
        sections: [
          {
            heading: "Kinematics with calculus",
            body: "Velocity is $v=\\frac{ds}{dt}$ and acceleration is $a=\\frac{dv}{dt}$. When $a$ depends on $v$ (for example a resistance force proportional to speed), the equation $\\frac{dv}{dt}=f(v)$ is separable. Displacement is $\\int v\\,dt$ and distance travelled is $\\int|v|\\,dt$.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Kinematics with calculus",
                  columns: ["Quantity", "Relation"],
                  rows: [
                    ["Velocity", "$v=\\dfrac{ds}{dt}$"],
                    ["Acceleration", "$a=\\dfrac{dv}{dt}=v\\dfrac{dv}{ds}$"],
                    ["Displacement", "$s=\\displaystyle\\int v\\,dt$"],
                    ["Distance travelled", "$\\displaystyle\\int |v|\\,dt$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Separating variables",
            body: "For $\\frac{dy}{dx}=f(x)g(y)$: move all $y$ terms to one side and all $x$ terms to the other, integrate both sides, include **one** constant, then use the initial condition to find it. Solve for $y$ explicitly when possible.",
            figure: {
              kind: "process",
              layout: "row",
              stages: [
                {
                  title: "Separate variables",
                  detail: "All y terms on one side, all x terms on the other",
                  icon: "git-branch",
                },
                {
                  title: "Integrate both sides",
                  detail: "Include one constant of integration",
                  icon: "calculator",
                },
                {
                  title: "Apply initial condition",
                  detail: "Find the constant",
                  icon: "check-circle",
                },
                {
                  title: "Solve for y",
                  detail: "Check it satisfies the original equation",
                  icon: "arrow-right",
                },
              ],
              caption: "Steps for solving a separable differential equation.",
            },
          },
          {
            heading: "Interpreting solutions",
            body: "Check your solution satisfies the initial condition and the original equation. Describe the long-term behaviour as $t\\to\\infty$ in context, for example a velocity decaying to zero or approaching a limit.",
          },
        ],
        keyFormulas: [
          {
            name: "Separation",
            statement:
              "$\\dfrac{dy}{dx}=f(x)g(y)\\Rightarrow\\displaystyle\\int\\dfrac{dy}{g(y)}=\\displaystyle\\int f(x)\\,dx$",
          },
          {
            name: "Kinematics",
            statement:
              "$v=\\dfrac{ds}{dt},\\quad a=\\dfrac{dv}{dt}=v\\dfrac{dv}{ds}$",
          },
        ],
        workedExample: {
          problem: "Solve $\\frac{dy}{dx}=2xy$ with $y=1$ when $x=0$.",
          solution:
            "Separate: $\\int\\frac1y\\,dy=\\int2x\\,dx$, so $\\ln y=x^2+c$. At $(0,1)$, $c=0$. Hence $y=e^{x^2}$.",
          figure: {
            kind: "graph",
            x: [-1.5, 1.5],
            y: [0, 10],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [-1, 2.72],
                  [-0.5, 1.28],
                  [0, 1],
                  [0.5, 1.28],
                  [1, 2.72],
                ],
                label: "$y=e^{x^2}$",
              },
            ],
            points: [{ at: [0, 1], label: "$(0,1)$" }],
            caption:
              "The solution curve passes through the initial point $(0,1)$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-variable-acceleration-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A particle moves in a straight line with velocity $v=3t^2-2t$ m/s at time $t$ seconds. Find its acceleration at $t=2$.",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "$t^3-t^2$ evaluated at 2, i.e. $4\\ \\text{m s}^{-2}$",
              },
              { id: "b", text: "$12\\ \\text{m s}^{-2}$" },
              { id: "c", text: "$8\\ \\text{m s}^{-2}$" },
              { id: "d", text: "$10\\ \\text{m s}^{-2}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Acceleration",
                statement: "$a=\\frac{dv}{dt}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate $v$ then substitute $t=2$.",
                working: "a=6t-2=6(2)-2=10",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $10\\ \\text{m s}^{-2}$",
            commonErrors: [
              "Integrating instead of differentiating (option d).",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve the differential equation $\\dfrac{dy}{dx}=2xy$, given that $y=1$ when $x=0$. Hence find $y$ when $x=1$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(1)$", answer: 2.72, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int\\frac{dy}{g(y)}=\\int f(x)dx$.",
              },
            ],
            steps: [
              {
                reasoning: "Separate and integrate.",
                working:
                  "\\int\\frac1y\\,dy=\\int2x\\,dx\\ \\Rightarrow\\ \\ln y=x^2+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Use $(0,1)$ to get $c=0$.",
                working: "y=e^{x^2}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=1$.",
                working: "y=e=2.72",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=e^{x^2}$; $y(1)=2.72$",
            commonErrors: [
              "Omitting the constant of integration.",
              "Writing $y=x^2+c$.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A boat moves in a straight line. When its engine is switched off at $t=0$ its speed is $20\\ \\text{m s}^{-1}$. Water resistance gives acceleration $\\dfrac{dv}{dt}=-0.5v$.\n\n(a) Find the speed at $t=4$ seconds, to 3 significant figures.\n\n(b) Find the total distance the boat travels as $t\\to\\infty$, in metres.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $v(4)$ (m/s)", answer: 2.71, tolerance: 0.005 },
              { label: "(b) Total distance (m)", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int\\frac{dv}{v}=\\int-0.5\\,dt$.",
              },
              {
                kind: "definition",
                name: "Displacement",
                statement: "$s=\\int v\\,dt$.",
              },
            ],
            steps: [
              {
                reasoning: "Separate and integrate, then apply $v(0)=20$.",
                working: "\\ln v=-0.5t+c,\\ v=20e^{-0.5t}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $t=4$.",
                working: "v(4)=20e^{-2}=2.71",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Integrate velocity from 0 to a general $T$.",
                working: "\\int_0^T20e^{-0.5t}dt=40(1-e^{-0.5T})",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Let $T\\to\\infty$.",
                working: "40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2.71 m/s (b) 40 m",
            commonErrors: [
              "Using $v=20-0.5t$ (constant acceleration).",
              "Using the rounded 2.71 to find the distance.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Motion with air resistance.** A skydiver falls from rest. Taking downwards as positive, her velocity $v\\ \\text{m s}^{-1}$ at time $t$ seconds satisfies\n\n$$\\frac{dv}{dt}=10-0.5v,\\qquad v(0)=0.$$",
          parts: [
            {
              label: "a",
              prompt:
                "Find the terminal velocity, that is the value of $v$ at which the acceleration is zero.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Solve the differential equation to show that $v=20\\left(1-e^{-0.5t}\\right)$.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find the time at which she reaches 90% of her terminal velocity, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the distance fallen in the first 5 seconds, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "For the general equation $\\frac{dv}{dt}=g-kv$ with $v(0)=0$ and $g,k>0$, show that $v=\\dfrac gk\\left(1-e^{-kt}\\right)$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int\\frac{dv}{g(v)}=\\int dt$.",
              },
              {
                kind: "definition",
                name: "Terminal velocity",
                statement: "The value of $v$ at which $\\frac{dv}{dt}=0$.",
              },
              {
                kind: "definition",
                name: "Distance",
                statement: "$s=\\int_0^Tv\\,dt$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set the acceleration to zero.",
                working: "10-0.5v=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve.",
                working: "v=20",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Separate the variables.",
                working: "\\int\\frac{dv}{10-0.5v}=\\int dt",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Integrate (the inner derivative is $-0.5$, giving a factor $-2$).",
                working: "-2\\ln|10-0.5v|=t+c",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Apply $v(0)=0$.",
                working: "c=-2\\ln10",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Rearrange: $\\ln\\left(\\frac{10-0.5v}{10}\\right)=-0.5t$ so $10-0.5v=10e^{-0.5t}$ (AG).",
                working: "v=20\\left(1-e^{-0.5t}\\right)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Set $v=18$.",
                working: "20(1-e^{-0.5t})=18\\ \\Rightarrow\\ e^{-0.5t}=0.1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Solve for $t$.",
                working: "t=2\\ln10=4.61",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Integrate the velocity from 0 to 5.",
                working:
                  "s=\\int_0^5 20\\left(1-e^{-0.5t}\\right)dt=20\\left[t+2e^{-0.5t}\\right]_0^5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Evaluate.",
                working: "20\\left(5+2e^{-2.5}-2\\right)=63.3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Separate and integrate, then apply $v(0)=0$.",
                working: "-\\tfrac1k\\ln(g-kv)=t-\\tfrac1k\\ln g",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Rearrange: $\\ln\\left(\\frac{g-kv}{g}\\right)=-kt$ so $v=\\frac gk(1-e^{-kt})$ (AG).",
                working: "v=\\frac gk\\left(1-e^{-kt}\\right)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20 m/s (b) shown (c) 4.61 s (d) 63.3 m (e) shown",
            commonErrors: [
              "Forgetting the factor $-2$ when integrating $\\frac1{10-0.5v}$.",
              "Treating the acceleration as constant.",
            ],
            examinerNote:
              "In (e), terminal velocity $\\frac gk$ agrees with (a): $\\frac{10}{0.5}=20$.",
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A particle moves in a straight line with displacement $s=t^3-6t^2+9t+2$ metres at time $t$ seconds. Find its velocity at $t=1$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$12\\ \\text{m s}^{-1}$" },
              { id: "b", text: "$-6\\ \\text{m s}^{-1}$" },
              { id: "c", text: "$6\\ \\text{m s}^{-1}$" },
              { id: "d", text: "$0\\ \\text{m s}^{-1}$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Velocity",
                statement: "$v=\\frac{ds}{dt}$.",
              },
            ],
            steps: [
              {
                reasoning: "Differentiate $s$ with respect to $t$.",
                working: "v=3t^2-12t+9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $t=1$.",
                working: "v(1)=3-12+9=0",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $0\\ \\text{m s}^{-1}$",
            commonErrors: [
              "Evaluating $s(1)$ instead of differentiating first.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following differential equations is separable?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\frac{dy}{dx}=x^2+y^2$" },
              { id: "b", text: "$\\frac{dy}{dx}=x+y$" },
              { id: "c", text: "$\\frac{dy}{dx}=x^2y$" },
              { id: "d", text: "$\\frac{dy}{dx}=e^{x+y}$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Separable equation",
                statement:
                  "$\\frac{dy}{dx}=f(x)g(y)$ can be separated into $\\int\\frac{dy}{g(y)}=\\int f(x)dx$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only $x^2y$ is a product of a function of $x$ and a function of $y$.",
                working: "\\frac{dy}{dx}=x^2\\cdot y",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The others mix $x$ and $y$ inside a single function and cannot be separated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)**",
            commonErrors: ["Thinking $x+y$ or $e^{x+y}$ can be separated."],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\frac{dy}{dx}=y$ with $y(0)=2$, and hence find $y(1)$. Which value is correct?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2.72$" },
              { id: "b", text: "$7.39$" },
              { id: "c", text: "$2.00$" },
              { id: "d", text: "$5.44$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int\\frac{dy}{y}=\\int dx$ gives $\\ln y=x+c$.",
              },
            ],
            steps: [
              {
                reasoning: "Separate and apply $y(0)=2$ to get $y=2e^x$.",
                working: "y(1)=2e",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "2e=5.44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $5.44$",
            commonErrors: [
              "Writing $y=e^x$ and forgetting the initial condition factor 2.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A particle has acceleration $\\frac{dv}{dt}=-2v$ and initial velocity $v(0)=10\\ \\text{m s}^{-1}$. Which is the value of $v(1)$ to 3 significant figures?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$3.68$" },
              { id: "b", text: "$1.35$" },
              { id: "c", text: "$0.135$" },
              { id: "d", text: "$8.20$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement:
                  "$\\int\\frac{dv}{v}=-2\\int dt$ gives $v=10e^{-2t}$.",
              },
            ],
            steps: [
              {
                reasoning: "Solve the differential equation with $v(0)=10$.",
                working: "v(t)=10e^{-2t}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substitute $t=1$.",
                working: "v(1)=10e^{-2}=1.35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $1.35\\ \\text{m s}^{-1}$",
            commonErrors: [
              "Treating the acceleration as constant and using $v=10-2t$.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "A curve satisfies $\\frac{dy}{dx}=\\frac{2x}{y}$ with $y(0)=3$. What is the value of $y$ when $x=2$? Give your answer to 3 significant figures.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5.83$" },
              { id: "b", text: "$4.50$" },
              { id: "c", text: "$4.12$" },
              { id: "d", text: "$3.61$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int y\\,dy=\\int 2x\\,dx$ gives $y^2=x^2+c$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Separate, integrate and apply $(0,3)$: $y^2=2x^2+9$.",
                working: "y^2=4(2)+9=17",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Take the positive root and evaluate.",
                working: "y=\\sqrt{17}=4.12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $4.12$",
            commonErrors: [
              "Writing $y^2=2x^2+9$ as $y=\\sqrt{2}x+3$.",
              "Forgetting to apply the initial condition.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $\\dfrac{dy}{dx}=3x^2y$, given that $y=2$ when $x=0$. Hence find $y$ when $x=1$, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(1)$", answer: 5.44, tolerance: 0.005 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement:
                  "$\\int\\frac{dy}{y}=\\int3x^2dx$ gives $\\ln y=x^3+c$.",
              },
            ],
            steps: [
              {
                reasoning: "Separate and integrate.",
                working: "\\ln y=x^3+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply $y(0)=2$ to get $c=\\ln2$, so $y=2e^{x^3}$.",
                working: "y=2e^{x^3}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=1$.",
                working: "y(1)=2e=5.44",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=2e^{x^3}$; $y(1)=5.44$",
            commonErrors: [
              "Writing $\\ln y=3x^3+c$ by failing to integrate $3x^2$ correctly.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A particle moves in a straight line with velocity $v=6t-t^2\\ \\text{m s}^{-1}$ at time $t$ seconds, for $0\\le t\\le4$. Find the total distance travelled in this time interval, to 3 significant figures.",
          response: {
            type: "numeric",
            parts: [{ label: "Distance (m)", answer: 26.7, tolerance: 0.05 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Displacement and distance",
                statement: "$s=\\int v\\,dt$; distance is $\\int|v|dt$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check the sign of $v$ on $[0,4]$: $v=t(6-t)>0$ throughout, so distance equals displacement.",
                working: "v>0\\ \\text{on }[0,4]",
                marks: 1,
                markCode: "R",
              },
              {
                reasoning: "Integrate the velocity.",
                working:
                  "\\int_0^4(6t-t^2)dt=\\left[3t^2-\\frac{t^3}{3}\\right]_0^4=48-\\frac{64}{3}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "\\frac{80}{3}=26.7",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$26.7\\ \\text{m}$",
            commonErrors: [
              "Using $\\int|v|dt$ incorrectly, or stopping at displacement without checking the sign of $v$.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $\\dfrac{dy}{dx}=y^2$, given that $y=1$ when $x=0$. Find $y$ when $x=\\frac12$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(1/2)$", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int y^{-2}dy=\\int dx$ gives $-\\frac1y=x+c$.",
              },
            ],
            steps: [
              {
                reasoning: "Separate and integrate.",
                working: "-\\frac1y=x+c",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Apply $y(0)=1$ to get $c=-1$, so $y=\\frac{1}{1-x}$.",
                working: "y=\\frac{1}{1-x}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Substitute $x=\\frac12$.",
                working: "y=\\frac{1}{1/2}=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=2$",
            commonErrors: [
              "Integrating $y^{-2}$ as $\\ln y$ or $2y^{-1}$ with the wrong sign.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q13",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A vehicle moving in a straight line has velocity $v\\ \\text{m s}^{-1}$ at time $t$ seconds. When the engine is switched off, $v$ satisfies $\\dfrac{dv}{dt}=-0.2v$ and $v(0)=8$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the velocity at $t=5$ seconds, to 3 significant figures.",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Find the total distance travelled as $t\\to\\infty$, in metres.",
              marks: 3,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "(a) $v(5)$ (m/s)", answer: 2.94, tolerance: 0.005 },
              { label: "(b) Total distance (m)", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$v=8e^{-0.2t}$.",
              },
              {
                kind: "definition",
                name: "Distance",
                statement: "$s=\\int_0^\\infty v\\,dt$ when $v>0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Solve the differential equation: $v(t)=8e^{-0.2t}$, so $v(5)=8e^{-1}$.",
                working: "v(5)=8e^{-1}=2.94",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Integrate $v$ from 0 to a general time $T$.",
                working: "\\int_0^T 8e^{-0.2t}dt=40\\left(1-e^{-0.2T}\\right)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Let $T\\to\\infty$; the exponential term vanishes.",
                working: "s_{\\max}=40",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the total distance with units.",
                working: "40\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2.94\\ \\text{m s}^{-1}$ (b) $40\\ \\text{m}$",
            commonErrors: [
              "Using $v=8-0.2t$ (constant deceleration).",
              "Stopping the integral at $t=5$ instead of $t\\to\\infty$.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "A curve satisfies $\\dfrac{dy}{dx}=\\dfrac{x}{y}$ with $y=3$ when $x=2$.",
          parts: [
            {
              label: "a",
              prompt: "Separate the variables and integrate both sides.",
              marks: 2,
            },
            { label: "b", prompt: "Find the equation of the curve.", marks: 2 },
            {
              label: "c",
              prompt:
                "Find the value of $y$ when $x=-3$, to 3 significant figures.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int y\\,dy=\\int x\\,dx$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Move all $y$ terms to one side and all $x$ terms to the other.",
                working: "\\int y\\,dy=\\int x\\,dx",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Integrate both sides.",
                working: "\\frac{y^2}{2}=\\frac{x^2}{2}+c",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Apply the condition $y=3$ when $x=2$: $\\frac92=2+c$, so $c=\\frac52$.",
                working: "y^2=x^2+5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Solve for $y$, taking the positive root since $y(2)=3>0$.",
                working: "y=\\sqrt{x^2+5}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=-3$.",
                working: "y=\\sqrt{9+5}=\\sqrt{14}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "3.74",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $\\frac{y^2}{2}=\\frac{x^2}{2}+c$ (b) $y=\\sqrt{x^2+5}$ (c) $3.74$",
            commonErrors: [
              "Using the negative root and contradicting $y(2)=3$.",
              "Forgetting the constant of integration.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A particle moves in a straight line. Its displacement from a fixed point is $s$ metres and its velocity is $v$ m s$^{-1}$. Its acceleration is $a=-4s$.",
          parts: [
            {
              label: "a",
              prompt:
                "Use the chain rule to write $a$ in terms of $v$ and $s$.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Given that $v=6$ when $s=0$, show that $v^2=36-4s^2$.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Find the velocity when $s=2$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the maximum displacement of the particle from the origin.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Chain rule for acceleration",
                statement:
                  "$a=\\frac{dv}{dt}=\\frac{dv}{ds}\\frac{ds}{dt}=v\\frac{dv}{ds}$.",
              },
              {
                kind: "definition",
                name: "Turning point",
                statement: "Maximum displacement occurs where $v=0$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Apply the chain rule with $s$ as the intermediate variable.",
                working: "a=v\\frac{dv}{ds}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Equate and separate: $v\\,dv=-4s\\,ds$.",
                working: "v\\,dv=-4s\\,ds",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Integrate and apply $v=6$ when $s=0$: $\\frac{v^2}{2}=-2s^2+18$ (AG).",
                working: "v^2=36-4s^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $s=2$.",
                working: "v^2=36-16=20",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate, taking the positive root.",
                working: "v=\\sqrt{20}=4.47",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "At maximum displacement $v=0$, so $36-4s^2=0$.",
                working: "s^2=9",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve for $s$.",
                working: "s=3\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $a=v\\frac{dv}{ds}$ (b) shown (c) $4.47\\ \\text{m s}^{-1}$ (d) $3\\ \\text{m}$",
            commonErrors: [
              "Writing $a=v\\frac{dv}{ds}$ but then integrating with respect to $t$.",
              "Taking the negative root for $v$ in (c).",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 11,
          stem: "**Cooling coffee.** A cup of coffee at $90^\\circ\\text{C}$ cools in a room at $20^\\circ\\text{C}$. The rate of cooling is proportional to the temperature difference:\n\n$$\\frac{dT}{dt}=-k(T-20),\\qquad T(0)=90,$$\n\nwhere $T$ is in $^\\circ$C and $t$ is in minutes.",
          parts: [
            {
              label: "a",
              prompt: "Separate the variables and integrate both sides.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Hence show that $T=20+70e^{-kt}$.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Given that $T=60$ when $t=5$, find $k$ to 3 significant figures.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Find the time at which the coffee reaches $40^\\circ\\text{C}$, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Find $\\frac{dT}{dt}$ when $T=40$, and interpret the sign of your answer.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Separation of variables",
                statement: "$\\int\\frac{dT}{T-20}=-k\\int dt$.",
              },
              {
                kind: "definition",
                name: "Newton's law of cooling",
                statement:
                  "Rate of cooling proportional to temperature difference from the surroundings.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Separate the variables.",
                working: "\\int\\frac{dT}{T-20}=-k\\int dt",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Integrate both sides.",
                working: "\\ln|T-20|=-kt+c",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Apply $T(0)=90$: $\\ln70=c$.",
                working: "\\ln(T-20)=-kt+\\ln70",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Exponentiate and rearrange (AG).",
                working: "T-20=70e^{-kt}\\Rightarrow T=20+70e^{-kt}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "c",
                reasoning: "Substitute $T=60$, $t=5$.",
                working: "40=70e^{-5k}\\Rightarrow e^{-5k}=\\frac47",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Take logarithms and solve for $k$.",
                working: "k=-\\frac15\\ln\\frac47=\\frac{\\ln(7/4)}{5}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "k=0.112",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set $T=40$ and solve for $t$.",
                working: "20=70e^{-kt}\\Rightarrow e^{-kt}=\\frac27",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "Solve: $t=\\frac{\\ln(7/2)}{k}$.",
                working: "t=11.2\\ \\text{min}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Substitute $T=40$ into the differential equation.",
                working: "\\frac{dT}{dt}=-0.112(40-20)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning:
                  "Evaluate and interpret: negative means the coffee is still cooling at about 2.24 degrees Celsius per minute.",
                working: "-2.24\\ \\text{degrees Celsius per minute}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\ln(T-20)=-kt+\\ln70$ (b) shown (c) $k=0.112$ (d) $11.2$ min (e) $-2.24\\ ^{\\circ}\\text{C min}^{-1}$, still cooling",
            commonErrors: [
              "Using $T$ instead of $T-20$ when separating variables.",
              "Forgetting that $k$ must be found before part (d).",
            ],
            examinerNote:
              "Check (d): $t=\\ln(3.5)/0.1119=1.2528/0.1119=11.19$ min.",
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The graph shows the velocity $v(t)$ of a particle moving in a straight line, in m/s, for $0\\le t\\le4$. Find the displacement of the particle from $t=0$ to $t=4$.",
          figure: {
            kind: "graph",
            x: [-0.5, 4.5],
            y: [0, 9],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [2, 4],
                  [4, 8],
                ],
                label: "$v(t)=2t$",
              },
            ],
            points: [{ at: [4, 8], label: "$(4,8)$" }],
            caption: "Displacement is the area under the velocity–time graph.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "Displacement (m)", answer: 16 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Displacement",
                statement:
                  "$s=\\displaystyle\\int_0^4 v(t)\\,dt$ — the area under the $v$–$t$ graph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The graph is a triangle with base 4 and height 8; area $=\\frac12\\times4\\times8$.",
                working: "\\frac12(4)(8)=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Equivalently, $v(t)=2t$ so $s=\\int_0^4 2t\\,dt=[t^2]_0^4=16$.",
                working: "s=16",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the displacement with units.",
                working: "16\\ \\text{m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$16$ m",
            commonErrors: [
              "Using the area of a rectangle $4\\times8=32$ instead of the triangle.",
            ],
          },
        },
        {
          id: "aihl-u6-variable-acceleration-q18",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "The table shows the first steps of Euler's method with step $h=0.5$ applied to $\\frac{dy}{dx}=y$ with $y(0)=1$. Find the next value $y_3$ at $x=1.5$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Euler's method for $\\frac{dy}{dx}=y$, $h=0.5$",
                columns: ["$n$", "$x_n$", "$y_n$", "$f(x_n,y_n)=y_n$"],
                rows: [
                  ["0", "$0$", "$1$", "$1$"],
                  ["1", "$0.5$", "$1.5$", "$1.5$"],
                  ["2", "$1$", "$2.25$", "$2.25$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "$y_3$", answer: 3.375, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the table, at $n=2$: $x_2=1$, $y_2=2.25$ and $f=y_2=2.25$.",
                working: "y_3=2.25+0.5(2.25)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply Euler's formula.",
                working: "y_3=2.25+1.125=3.375",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value at $x=1.5$.",
                working: "y_3=3.375",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Note $x_3=1+0.5=1.5$ confirms the step.",
                working: "x_3=1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y_3=3.375$ at $x=1.5$",
            commonErrors: [
              "Using $f(x_2,y_2)=x_2+y_2$ instead of $f=y$ for this equation.",
            ],
          },
        },
      ],
    },
    {
      id: "aihl-u6-numerical-systems",
      title: "Slope fields, Euler's method and coupled systems",
      skill:
        "Read slope fields, apply Euler's method, and classify equilibria of coupled linear systems using eigenvalues.",
      lesson: {
        sections: [
          {
            heading: "Slope fields",
            body: "At each point $(x,y)$ draw a short segment of gradient $f(x,y)$. Solution curves follow the segments. Points where $f=0$ show horizontal tangents, and the field lets you sketch a solution through any starting point without solving.",
            figure: {
              kind: "geometry",
              view: { x: [-0.6, 2.6], y: [-0.6, 2.6] },
              grid: true,
              axes: true,
              elements: [
                { t: "segment", from: [-0.45, 0], to: [0.45, 0] },
                { t: "segment", from: [0.68, -0.32], to: [1.32, 0.32] },
                { t: "segment", from: [-0.32, 0.68], to: [0.32, 1.32] },
                { t: "segment", from: [0.55, 1], to: [1.45, 1] },
                { t: "segment", from: [1.8, -0.4], to: [2.2, 0.4] },
                { t: "segment", from: [-0.2, 1.6], to: [0.2, 2.4] },
                { t: "segment", from: [1.55, 2], to: [2.45, 2] },
                { t: "segment", from: [1.68, 0.68], to: [2.32, 1.32] },
                { t: "segment", from: [0.68, 1.68], to: [1.32, 2.32] },
                { t: "point", at: [0, 0], label: "(0,0)" },
                { t: "point", at: [1, 1], label: "(1,1)" },
                { t: "point", at: [2, 1], label: "(2,1)" },
              ],
              caption:
                "Slope field for $\\frac{dy}{dx}=x-y$: each segment's gradient equals $x-y$ at its point.",
            },
          },
          {
            heading: "Euler's method",
            body: "Starting from $(x_0,y_0)$ with step $h$: $y_{n+1}=y_n+h\\,f(x_n,y_n)$ and $x_{n+1}=x_n+h$. Smaller $h$ gives better accuracy. For coupled systems update both variables using the **old** values: $x_{n+1}=x_n+h\\,\\frac{dx}{dt}$ and $y_{n+1}=y_n+h\\,\\frac{dy}{dt}$.",
          },
          {
            heading: "Coupled linear systems",
            body: "Write the system as $\\frac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$. Eigenvalues $\\lambda_1,\\lambda_2$ and eigenvectors $\\boldsymbol{v}_1,\\boldsymbol{v}_2$ give $\\boldsymbol{x}=c_1e^{\\lambda_1t}\\boldsymbol{v}_1+c_2e^{\\lambda_2t}\\boldsymbol{v}_2$. Both negative real: stable node. Both positive: unstable node. Opposite signs: saddle. Complex with negative real part: stable spiral.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Equilibrium type from eigenvalues",
                  columns: ["Eigenvalues", "Equilibrium"],
                  rows: [
                    ["Both negative real", "Stable node"],
                    ["Both positive real", "Unstable node"],
                    ["Opposite signs (real)", "Saddle"],
                    ["Complex, negative real part", "Stable spiral"],
                    ["Complex, positive real part", "Unstable spiral"],
                  ],
                },
              ],
            },
          },
        ],
        keyFormulas: [
          { name: "Euler's method", statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$" },
          {
            name: "General solution",
            statement:
              "$\\boldsymbol{x}=c_1e^{\\lambda_1t}\\boldsymbol{v}_1+c_2e^{\\lambda_2t}\\boldsymbol{v}_2$",
          },
        ],
        workedExample: {
          problem:
            "Use Euler's method with $h=0.1$ for $\\frac{dy}{dx}=x+y$, $y(0)=1$, to estimate $y(0.2)$.",
          solution:
            "$y_1=1+0.1(0+1)=1.1$. $y_2=1.1+0.1(0.1+1.1)=1.22$. So $y(0.2)\\approx1.22$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Euler's method, $h=0.1$",
                columns: ["$n$", "$x_n$", "$y_n$", "$f(x_n,y_n)=x_n+y_n$"],
                rows: [
                  ["0", "$0$", "$1$", "$1$"],
                  ["1", "$0.1$", "$1.1$", "$1.2$"],
                  ["2", "$0.2$", "$1.22$", "$1.42$"],
                ],
              },
            ],
            caption: "Each row applies $y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
          },
        },
      },
      questions: [
        {
          id: "aihl-u6-numerical-systems-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "A slope field is drawn for $\\dfrac{dy}{dx}=x-y$. What is the gradient of the line segment drawn at the point $(1,3)$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-2$" },
              { id: "b", text: "$4$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slope field",
                statement:
                  "The segment at $(x,y)$ has gradient $\\frac{dy}{dx}$ evaluated there.",
              },
            ],
            steps: [
              {
                reasoning: "Substitute $x=1$, $y=3$.",
                working: "1-3=-2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $-2$",
            commonErrors: ["Subtracting in the wrong order to get 2."],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use Euler's method with step size $h=0.1$ to estimate $y(0.2)$ for the differential equation $\\dfrac{dy}{dx}=x+y$ with $y(0)=1$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(0.2)$", answer: 1.22, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                reasoning: "First step from $(0,1)$.",
                working: "y_1=1+0.1(0+1)=1.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second step from $(0.1,1.1)$.",
                working: "y_2=1.1+0.1(0.1+1.1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "1.22",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "1.22",
            commonErrors: [
              "Using $x_1=0$ in the second step.",
              "Taking one step of size 0.2.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q3",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 4,
          stem: "A coupled system is given by $\\dfrac{dx}{dt}=x+2y$ and $\\dfrac{dy}{dt}=2x+y$.\n\nWrite down the system matrix, find its eigenvalues, and hence state the nature of the equilibrium point at the origin. Enter the two eigenvalues in any order.",
          response: {
            type: "numeric",
            parts: [
              { label: "Eigenvalue 1", answer: 3 },
              { label: "Eigenvalue 2", answer: -1 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(A-\\lambda I)=0$.",
              },
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Real eigenvalues of opposite sign give a saddle point.",
              },
            ],
            steps: [
              {
                reasoning: "Matrix of the system.",
                working: "A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Characteristic equation.",
                working: "(1-\\lambda)^2-4=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve.",
                working: "\\lambda=3,\\ \\lambda=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Opposite signs mean a saddle: unstable, with solutions approaching the origin along the eigenvector for $-1$ only.",
                working: "\\text{saddle point}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Eigenvalues $3$ and $-1$; saddle point (unstable).",
            commonErrors: [
              "Calling the equilibrium a node.",
              "Solving $(1-\\lambda)^2=4$ as $\\lambda=\\pm2$.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q4",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 12,
          stem: "**Two connected tanks.** Salt solution flows between two tanks. The mass of salt, in kg, in tank $X$ and tank $Y$ at time $t$ minutes is $x$ and $y$, with\n\n$$\\frac{dx}{dt}=-2x+y,\\qquad \\frac{dy}{dt}=x-2y.$$\n\nInitially $x=10$ and $y=0$.",
          parts: [
            {
              label: "a",
              prompt:
                "Write the system as $\\dfrac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$ and find the eigenvalues of $A$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Find an eigenvector for each eigenvalue and write down the general solution.",
              marks: 3,
            },
            { label: "c", prompt: "Hence find $x(t)$ and $y(t)$.", marks: 2 },
            {
              label: "d",
              prompt:
                "Use Euler's method with a single step $h=0.5$ to estimate $x(0.5)$ and $y(0.5)$. Compare with the exact values, to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Describe the long-term behaviour, naming the type of equilibrium and the direction along which trajectories approach it.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(A-\\lambda I)=0$.",
              },
              {
                kind: "theorem",
                name: "General solution",
                statement:
                  "$\\boldsymbol{x}=c_1e^{\\lambda_1t}\\boldsymbol{v}_1+c_2e^{\\lambda_2t}\\boldsymbol{v}_2$.",
              },
              {
                kind: "formula",
                name: "Euler's method",
                statement:
                  "$\\boldsymbol{x}_{n+1}=\\boldsymbol{x}_n+h\\,A\\boldsymbol{x}_n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "System matrix.",
                working: "A=\\begin{pmatrix}-2&1\\\\1&-2\\end{pmatrix}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Characteristic equation.",
                working: "(-2-\\lambda)^2-1=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Solve: $-2-\\lambda=\\pm1$.",
                working: "\\lambda=-1,\\ \\lambda=-3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=-1$: $-x+y=0$ so $\\boldsymbol{v}_1=(1,1)^T$.",
                working:
                  "\\boldsymbol{v}_1=\\begin{pmatrix}1\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=-3$: $x+y=0$ so $\\boldsymbol{v}_2=(1,-1)^T$.",
                working:
                  "\\boldsymbol{v}_2=\\begin{pmatrix}1\\\\-1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Combine.",
                working:
                  "\\begin{pmatrix}x\\\\y\\end{pmatrix}=c_1e^{-t}\\begin{pmatrix}1\\\\1\\end{pmatrix}+c_2e^{-3t}\\begin{pmatrix}1\\\\-1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "At $t=0$: $c_1+c_2=10$ and $c_1-c_2=0$, so $c_1=c_2=5$.",
                working: "c_1=c_2=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Substitute.",
                working: "x=5e^{-t}+5e^{-3t},\\quad y=5e^{-t}-5e^{-3t}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Rates at $(10,0)$: $\\frac{dx}{dt}=-20$, $\\frac{dy}{dt}=10$. One step gives $x=10+0.5(-20)=0$ and $y=0+0.5(10)=5$.",
                working: "(x,y)\\approx(0,5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Exact values at $t=0.5$ are $x=4.15$, $y=1.92$; Euler is very inaccurate for this large step (it even overshoots so that $y>x$).",
                working: "x(0.5)=4.15,\\ y(0.5)=1.92",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "Both eigenvalues are negative real, so the origin is a stable node and $x,y\\to0$ (all the salt is eventually washed out).",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "The $e^{-t}$ term decays more slowly, so trajectories approach tangent to the eigenvector $(1,1)$, the line $y=x$.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\lambda=-1,-3$ (b) $(1,1)^T$ and $(1,-1)^T$ (c) $x=5e^{-t}+5e^{-3t}$, $y=5e^{-t}-5e^{-3t}$ (d) Euler $(0,5)$ vs exact $(4.15,1.92)$ (e) stable node, approached along $y=x$.",
            commonErrors: [
              "Using updated $x$ when computing $y$ in the Euler step.",
              "Choosing the eigenvector of the larger-magnitude eigenvalue as the long-term direction.",
            ],
            examinerNote:
              "Check: exact $x(0.5)=5(0.6065)+5(0.2231)=4.148$ and $y=3.033-1.116=1.917$.",
          },
        },
        {
          id: "aihl-u6-numerical-systems-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "A slope field is drawn for $\\frac{dy}{dx}=x+y$. At which point is the line segment horizontal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$(2,\\ 2)$" },
              { id: "b", text: "$(1,\\ -1)$" },
              { id: "c", text: "$(1,\\ 1)$" },
              { id: "d", text: "$(0,\\ 1)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slope field",
                statement: "Segments are horizontal where $\\frac{dy}{dx}=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Set $x+y=0$, i.e. $y=-x$.",
                working: "x+y=0\\Rightarrow y=-x",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only $(1,-1)$ lies on $y=-x$.",
                working: "(1,-1)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)**",
            commonErrors: ["Testing $x-y=0$ instead of $x+y=0$."],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Use Euler's method with step size $h=0.1$ to estimate $y(0.1)$ for $\\frac{dy}{dx}=y$ with $y(0)=1$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1.01$" },
              { id: "b", text: "$2.0$" },
              { id: "c", text: "$1.105$" },
              { id: "d", text: "$1.1$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                reasoning: "One step from $(0,1)$ with $f(x,y)=y$.",
                working: "y_1=1+0.1(1)=1.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the estimate.",
                working: "y(0.1)\\approx1.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $1.1$",
            commonErrors: [
              "Using the exact value $e^{0.1}\\approx1.105$ instead of the Euler estimate.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Use Euler's method with step size $h=0.5$ to estimate $y(0.5)$ for $\\frac{dy}{dx}=-y$ with $y(0)=2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "$1.5$" },
              { id: "c", text: "$2.5$" },
              { id: "d", text: "$0.5$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                reasoning: "One step from $(0,2)$ with $f(x,y)=-y$.",
                working: "y_1=2+0.5(-2)=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the estimate.",
                working: "y(0.5)\\approx1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $1$",
            commonErrors: [
              "Using $f=+y$ and getting 3, or taking two half-steps.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "A linear system has eigenvalues $\\lambda_1=2$ and $\\lambda_2=5$. What is the nature of the equilibrium point at the origin?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Saddle point" },
              { id: "b", text: "Stable node" },
              { id: "c", text: "Unstable node" },
              { id: "d", text: "Stable spiral" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Both eigenvalues real and positive give an unstable node.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Both eigenvalues are real and positive, so solutions grow away from the origin in every direction.",
                working:
                  "\\lambda_1,\\lambda_2>0\\Rightarrow\\text{unstable node}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the classification.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** Unstable node",
            commonErrors: [
              "Calling it a stable node because both eigenvalues are positive.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q9",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "For the system $\\frac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$ with $A=\\begin{pmatrix}0&1\\\\-2&-3\\end{pmatrix}$, the characteristic equation is $\\lambda^2+3\\lambda+2=0$. What is the nature of the equilibrium at the origin?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Unstable node" },
              { id: "b", text: "Stable node" },
              { id: "c", text: "Saddle point" },
              { id: "d", text: "Stable spiral" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Eigenvalues $-1$ and $-2$ are both negative real, giving a stable node.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Solve $\\lambda^2+3\\lambda+2=(\\lambda+1)(\\lambda+2)=0$.",
                working: "\\lambda=-1,\\ -2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both negative real eigenvalues mean trajectories approach the origin: a stable node.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** Stable node",
            commonErrors: ["Thinking negative eigenvalues give instability."],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Use Euler's method with step size $h=0.5$ to estimate $y(1)$ for $\\frac{dy}{dx}=2x$ with $y(0)=1$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(1)$", answer: 1.5, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                reasoning: "First step from $(0,1)$: $f(0,1)=0$.",
                working: "y_1=1+0.5(0)=1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second step from $(0.5,1)$: $f(0.5,1)=1$.",
                working: "y_2=1+0.5(1)=1.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State the estimate (the exact value is $y=x^2+1=2$).",
                working: "y(1)\\approx1.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.5$",
            commonErrors: [
              "Evaluating $f$ as the constant $2$ instead of $2x$ at $x=0.5$.",
              "Taking one step of size 1.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q11",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "A coupled system is $\\frac{dx}{dt}=-y$ and $\\frac{dy}{dt}=x$, starting from $(x,y)=(1,0)$. Use Euler's method with a single step $h=0.5$ to estimate $(x,y)$ at $t=0.5$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$x(0.5)$", answer: 1 },
              { label: "$y(0.5)$", answer: 0.5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method for systems",
                statement:
                  "Update both variables using the old values: $\\boldsymbol{x}_{n+1}=\\boldsymbol{x}_n+h\\,A\\boldsymbol{x}_n$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Evaluate the rates at $(1,0)$: $\\frac{dx}{dt}=-0=0$ and $\\frac{dy}{dt}=1$.",
                working: "\\left(\\frac{dx}{dt},\\frac{dy}{dt}\\right)=(0,1)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply one Euler step of size 0.5.",
                working: "x_1=1+0.5(0)=1,\\quad y_1=0+0.5(1)=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the estimates.",
                working: "(x,y)\\approx(1,\\ 0.5)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$(x,y)\\approx(1,\\ 0.5)$",
            commonErrors: ["Using the updated $x$ when computing the new $y$."],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Find the eigenvalues of $A=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$. Enter the two values; order does not matter.",
          response: {
            type: "numeric",
            parts: [
              { label: "Eigenvalue 1", answer: 4 },
              { label: "Eigenvalue 2", answer: 2 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(A-\\lambda I)=0$.",
              },
            ],
            steps: [
              {
                reasoning: "Form the characteristic equation.",
                working: "(3-\\lambda)^2-1=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Solve: $3-\\lambda=\\pm1$.",
                working: "\\lambda=4,\\ \\lambda=2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State both eigenvalues.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$\\lambda=4$ and $\\lambda=2$",
            commonErrors: ["Solving $(3-\\lambda)^2=1$ as $\\lambda=\\pm1$."],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Use Euler's method with step size $h=0.1$ to estimate $y(0.2)$ for $\\frac{dy}{dx}=x+y^2$ with $y(0)=1$.",
          response: {
            type: "numeric",
            parts: [{ label: "$y(0.2)$", answer: 1.23, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                reasoning: "First step from $(0,1)$: $f(0,1)=0+1=1$.",
                working: "y_1=1+0.1(1)=1.1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second step from $(0.1,1.1)$: $f(0.1,1.1)=0.1+1.21=1.31$.",
                working: "y_2=1.1+0.1(1.31)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "y_2=1.231\\approx1.23",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$1.23$",
            commonErrors: [
              "Using $f(0.1,y_1)=0.1+1.1$ instead of $0.1+1.1^2$.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q14",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 6,
          stem: "Consider the differential equation $\\frac{dy}{dx}=x^2-y$ with $y(0)=1$.",
          parts: [
            {
              label: "a",
              prompt:
                "Find the $y$-coordinates of the points where the slope field has horizontal segments.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Use Euler's method with step size $h=0.5$ to estimate $y(0.5)$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "The exact solution is $y=x^2-2x+2-e^{-x}$. Find the exact value of $y(0.5)$ to 3 significant figures and comment on the accuracy of the Euler estimate.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Slope field",
                statement:
                  "Horizontal segments occur where $\\frac{dy}{dx}=0$.",
              },
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Set the derivative equal to zero.",
                working: "x^2-y=0\\Rightarrow y=x^2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "State that segments are horizontal along the parabola $y=x^2$.",
                working: "y=x^2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Evaluate $f(0,1)=0-1=-1$ and take one step.",
                working: "y_1=1+0.5(-1)=0.5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the estimate.",
                working: "y(0.5)\\approx0.5",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $x=0.5$ into the exact solution.",
                working: "y(0.5)=0.25-1+2-e^{-0.5}=1.25-0.6065",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Evaluate and compare: Euler underestimates because a single large step cannot follow the curve's curvature.",
                working: "0.644\\ \\text{vs}\\ 0.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $y=x^2$ (b) $0.5$ (c) $0.644$; Euler underestimates",
            commonErrors: [
              "Setting $x^2-y=0$ and solving for $x$ instead of $y$.",
              "Comparing the estimate to the exact value without comment.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 7,
          stem: "A coupled linear system is given by $\\frac{dx}{dt}=2x+y$ and $\\frac{dy}{dt}=x+2y$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the system matrix and find its eigenvalues.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Find an eigenvector for each eigenvalue.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "State the nature of the equilibrium point at the origin.",
              marks: 1,
            },
            {
              label: "d",
              prompt:
                "Describe the direction along which trajectories leave the origin as $t\\to\\infty$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(A-\\lambda I)=0$.",
              },
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Both eigenvalues positive real give an unstable node; the slowest-growing direction dominates as $t\\to-\\infty$ and the fastest as $t\\to\\infty$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Write the system as $\\frac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$.",
                working: "A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning: "Form and solve the characteristic equation.",
                working: "(2-\\lambda)^2-1=0\\Rightarrow \\lambda=3,\\ 1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=3$: $(A-3I)\\boldsymbol{v}=0$ gives $-v_1+v_2=0$.",
                working:
                  "\\boldsymbol{v}_1=\\begin{pmatrix}1\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=1$: $(A-I)\\boldsymbol{v}=0$ gives $v_1+v_2=0$.",
                working:
                  "\\boldsymbol{v}_2=\\begin{pmatrix}1\\\\-1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Both eigenvalues are positive real.",
                working: "\\text{unstable node}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "As $t\\to\\infty$ the $e^{3t}$ term dominates, so trajectories leave along the eigenvector for $\\lambda=3$.",
                working: "y=x",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "State the direction.",
                working:
                  "\\text{along }\\boldsymbol{v}_1=(1,1)^T,\\ \\text{the line }y=x",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, $\\lambda=3,1$ (b) $(1,1)^T$, $(1,-1)^T$ (c) unstable node (d) along $y=x$",
            commonErrors: [
              "Swapping the eigenvectors.",
              "Saying trajectories leave along the eigenvector of the smaller eigenvalue.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q16",
          difficulty: "challenge",
          paper: "3",
          totalMarks: 11,
          stem: "**A linear system.** Consider the system\n\n$$\\frac{dx}{dt}=x,\\qquad \\frac{dy}{dt}=x-y,$$\n\nwith $\\frac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$ where $\\boldsymbol{x}=\\begin{pmatrix}x\\\\y\\end{pmatrix}$.",
          parts: [
            {
              label: "a",
              prompt: "Write down the matrix $A$ and find its eigenvalues.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Find an eigenvector for each eigenvalue and write down the general solution.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Hence find $x(t)$ and $y(t)$ given $x(0)=2$ and $y(0)=1$.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Use Euler's method with a single step $h=0.5$ to estimate $(x,y)$ at $t=0.5$, and compare with the exact values to 3 significant figures.",
              marks: 2,
            },
            {
              label: "e",
              prompt:
                "Classify the equilibrium point at the origin and describe the direction along which trajectories approach it as $t\\to-\\infty$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eigenvalues",
                statement: "Roots of $\\det(A-\\lambda I)=0$.",
              },
              {
                kind: "theorem",
                name: "General solution",
                statement:
                  "$\\boldsymbol{x}=c_1e^{\\lambda_1t}\\boldsymbol{v}_1+c_2e^{\\lambda_2t}\\boldsymbol{v}_2$.",
              },
              {
                kind: "principle",
                name: "Classification",
                statement:
                  "Real eigenvalues of opposite sign give a saddle point.",
              },
              {
                kind: "formula",
                name: "Euler's method",
                statement:
                  "$\\boldsymbol{x}_{n+1}=\\boldsymbol{x}_n+h\\,A\\boldsymbol{x}_n$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Write the system matrix.",
                working: "A=\\begin{pmatrix}1&0\\\\1&-1\\end{pmatrix}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "a",
                reasoning:
                  "The characteristic equation is $(1-\\lambda)(-1-\\lambda)=0$.",
                working: "\\lambda=1,\\ \\lambda=-1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=1$: $(A-I)\\boldsymbol{v}=0$ gives $v_1=2v_2$.",
                working:
                  "\\boldsymbol{v}_1=\\begin{pmatrix}2\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "For $\\lambda=-1$: $(A+I)\\boldsymbol{v}=0$ gives $v_1=0$.",
                working:
                  "\\boldsymbol{v}_2=\\begin{pmatrix}0\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Combine into the general solution.",
                working:
                  "\\begin{pmatrix}x\\\\y\\end{pmatrix}=c_1e^{t}\\begin{pmatrix}2\\\\1\\end{pmatrix}+c_2e^{-t}\\begin{pmatrix}0\\\\1\\end{pmatrix}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "At $t=0$: $2c_1=2$ and $c_1+c_2=1$, so $c_1=1$, $c_2=0$.",
                working: "c_1=1,\\ c_2=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Substitute.",
                working: "x=2e^{t},\\quad y=e^{t}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "At $(2,1)$ the rates are $\\frac{dx}{dt}=2$ and $\\frac{dy}{dt}=1$, so one step gives $(3,\\ 1.5)$.",
                working: "(x,y)\\approx(3,\\ 1.5)",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "Exact values: $x(0.5)=2e^{0.5}=3.30$ and $y(0.5)=e^{0.5}=1.65$; Euler underestimates.",
                working: "(3.30,\\ 1.65)",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The eigenvalues $1$ and $-1$ have opposite signs.",
                working: "\\text{saddle point}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "e",
                reasoning:
                  "As $t\\to-\\infty$ the $e^{-t}$ term dominates, so trajectories approach along the stable eigenvector $(0,1)$, the $y$-axis.",
                working: "\\text{along the }y\\text{-axis}",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $\\lambda=1,-1$ (b) $(2,1)^T$, $(0,1)^T$ (c) $x=2e^t$, $y=e^t$ (d) Euler $(3,1.5)$ vs exact $(3.30,1.65)$ (e) saddle, approached along the $y$-axis",
            commonErrors: [
              "Using updated $x$ when computing $y$ in the Euler step.",
              "Identifying the eigenvector of $\\lambda=-1$ incorrectly.",
            ],
            examinerNote: "Check: $2e^{0.5}=3.297$ and $e^{0.5}=1.649$.",
          },
        },
        {
          id: "aihl-u6-numerical-systems-q17",
          difficulty: "core",
          paper: "2",
          totalMarks: 3,
          stem: "The table shows the first three steps of Euler's method with step $h=0.25$ applied to $\\frac{dy}{dx}=x+y$ with $y(0)=1$. Find the next value $y_3$ at $x=0.75$.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Euler's method for $\\frac{dy}{dx}=x+y$, $h=0.25$",
                columns: ["$n$", "$x_n$", "$y_n$", "$f(x_n,y_n)=x_n+y_n$"],
                rows: [
                  ["0", "$0$", "$1$", "$1$"],
                  ["1", "$0.25$", "$1.25$", "$1.5$"],
                  ["2", "$0.5$", "$1.625$", "$2.125$"],
                ],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "$y_3$", answer: 2.156, tolerance: 0.001 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Euler's method",
                statement: "$y_{n+1}=y_n+h\\,f(x_n,y_n)$",
              },
            ],
            steps: [
              {
                reasoning:
                  "From the table at $n=2$: $x_2=0.5$, $y_2=1.625$, $f=2.125$.",
                working: "y_3=1.625+0.25(2.125)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply Euler's formula.",
                working: "y_3=1.625+0.53125=2.15625",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the value (and $x_3=0.75$).",
                working: "y_3\\approx2.156",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y_3\\approx2.156$ at $x=0.75$",
            commonErrors: [
              "Using $y_2$ instead of $f(x_2,y_2)=x_2+y_2$ in the update.",
            ],
          },
        },
        {
          id: "aihl-u6-numerical-systems-q18",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The table shows the eigenvalues of the matrix $A$ for a coupled linear system $\\frac{d\\boldsymbol{x}}{dt}=A\\boldsymbol{x}$. Classify the equilibrium at the origin.",
          figure: {
            kind: "table",
            panels: [
              {
                title: "Eigenvalues of $A$",
                columns: ["Eigenvalue", "Type"],
                rows: [
                  ["$-1+2i$", "complex"],
                  ["$-1-2i$", "complex"],
                ],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stable node" },
              { id: "b", text: "Unstable node" },
              { id: "c", text: "Saddle" },
              { id: "d", text: "Stable spiral" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Equilibrium classification",
                statement:
                  "Complex eigenvalues with negative real part give a stable spiral.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The eigenvalues are complex conjugates with real part $-1<0$.",
                working: "\\operatorname{Re}\\lambda=-1<0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Complex eigenvalues with negative real part $\\Rightarrow$ stable spiral; therefore choice (d).",
                working: "\\text{stable spiral}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** Stable spiral",
            commonErrors: [
              "Choosing saddle because the eigenvalues are not both negative real numbers.",
            ],
          },
        },
      ],
    },
  ],
};

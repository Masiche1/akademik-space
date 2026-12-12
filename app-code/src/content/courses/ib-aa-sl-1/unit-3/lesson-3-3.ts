import type { Lesson } from "../../../types.ts";
import { graphFigure } from "../../cie-igcse-maths/figures.ts";

export const lesson33: Lesson = {
  id: "aasl-u3-lesson-3-3",
  code: "3-3",
  title: "Trigonometric Functions and Equations",
  goal: "I CAN interpret and model with sinusoidal functions, and solve trigonometric equations on a given interval.",
  standards: ["SL 3.7", "SL 3.8"],
  vocabulary: [
    {
      term: "Amplitude",
      definition:
        "Half the difference between the maximum and minimum values of a sinusoidal function; $|a|$ in $a\\sin(b(x+c))+d$.",
    },
    {
      term: "Period",
      definition:
        "The length of one complete cycle; $\\frac{2\\pi}{b}$ for $\\sin(bx)$ and $\\cos(bx)$ (in radians).",
    },
    {
      term: "Principal axis",
      definition:
        "The horizontal line $y=d$ midway between the maximum and minimum values.",
    },
    {
      term: "Phase shift",
      definition:
        "The horizontal translation of a sinusoidal graph, $-c$ in $a\\sin(b(x+c))+d$.",
    },
    {
      term: "General solution set",
      definition:
        "All solutions of a trigonometric equation; on a finite interval, find them using symmetry of the graph or unit circle.",
    },
    {
      term: "Quadratic in sine",
      definition:
        "An equation such as $2\\sin^2x-\\sin x-1=0$, solved by treating $\\sin x$ as the unknown.",
    },
  ],
  concepts: [
    {
      id: "aasl-u3-sinusoidal",
      title: "Sinusoidal functions and models",
      skill:
        "Read amplitude, period, phase shift and principal axis from $a\\sin(b(x+c))+d$ and build and use sinusoidal models.",
      lesson: {
        sections: [
          {
            heading: "Parameters",
            body: "For $f(x)=a\\sin(b(x+c))+d$: the amplitude is $|a|$, the period is $\\frac{2\\pi}{b}$, the graph is translated $c$ units left (so $-c$ is the shift to the right), and $y=d$ is the principal axis. The maximum is $d+|a|$ and the minimum is $d-|a|$. The same holds for cosine, which is sine shifted $\\frac\\pi2$ to the left.",
          },
          {
            heading: "Building a model",
            body: "Given the maximum $M$ and minimum $m$: $a=\\frac{M-m}{2}$ and $d=\\frac{M+m}{2}$. Given the period $T$: $b=\\frac{2\\pi}{T}$. Use a known point to fix the phase shift. To find when the model exceeds a given value, solve the equality on the interval (with the GDC in radian mode) and use the shape of the graph to write the inequality.",
          },
        ],
        keyFormulas: [
          { name: "Period", statement: "$T=\\frac{2\\pi}{b}$" },
          {
            name: "Amplitude and axis",
            statement: "$a=\\frac{M-m}2,\\quad d=\\frac{M+m}2$",
          },
        ],
        workedExample: {
          problem:
            "For $f(x)=2\\sin(3x)+1$ state the amplitude, period, and range.",
          solution:
            "Amplitude $2$; period $\\frac{2\\pi}{3}$; range $-1\\le f(x)\\le3$.",
          figure: graphFigure({
            x: [0, 6.5],
            y: [-2, 4],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1],
                  [0.52, 3],
                  [1.05, 1],
                  [1.57, -1],
                  [2.09, 1],
                  [2.62, 3],
                  [3.14, 1],
                  [3.67, -1],
                  [4.19, 1],
                  [4.71, 3],
                  [5.24, 1],
                  [5.76, -1],
                  [6.28, 1],
                ],
                label: "$y=2\\sin(3x)+1$",
              },
              {
                kind: "points",
                points: [
                  [0, 1],
                  [6.5, 1],
                ],
                label: "$y=1$ (principal axis)",
                dashed: true,
              },
            ],
            caption:
              "Amplitude $2$ about the principal axis $y=1$, so the range is $-1\\le y\\le3$ and the period is $\\frac{2\\pi}{3}$.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u3-sinusoidal-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 1,
          stem: "State the range of $f(x)=3\\sin x+2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$-1\\le f(x)\\le3$" },
              { id: "b", text: "$2\\le f(x)\\le5$" },
              { id: "c", text: "$-1\\le f(x)\\le5$" },
              { id: "d", text: "$-3\\le f(x)\\le3$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of a sinusoid",
                statement: "$d-|a|\\le f\\le d+|a|$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Axis $2$, amplitude $3$ gives min $2-3=-1$ and max $2+3=5$.",
                working: "-1\\le f(x)\\le5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $-1\\le f(x)\\le5$",
            commonErrors: ["Ignoring the vertical shift $+2$."],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Consider the function $f(x)=3\\cos\\left(\\dfrac{\\pi x}{4}\\right)-1$. Write down (a) the amplitude, (b) the equation of the principal axis ($y=\\dots$, enter the constant), (c) the period.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Amplitude", answer: 3 },
              { label: "(b) Principal axis $y=$", answer: -1 },
              { label: "(c) Period", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Period",
                statement: "$T=\\frac{2\\pi}{b}$",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude is the coefficient of cosine.",
                working: "3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis is the constant term.",
                working: "y=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Period with $b=\\frac\\pi4$.",
                working: "T=\\frac{2\\pi}{\\pi/4}=8",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $3$ (b) $y=-1$ (c) $8$",
            commonErrors: [
              "Using $T=\\frac{\\pi}{4}$ or $2\\pi\\times\\frac\\pi4$.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A function $h(t)=a\\sin(bt)+d$, with $a>0$, has maximum value $10$, minimum value $2$ and period $12$. Find $a$, $d$, and the value of $\\dfrac{b}{\\pi}$ (give it as a decimal to 3 decimal places).",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 4 },
              { label: "$d$", answer: 6 },
              { label: "$b/\\pi$", answer: 0.167, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amplitude and axis",
                statement: "$a=\\frac{M-m}2$, $d=\\frac{M+m}2$",
              },
              {
                kind: "formula",
                name: "Period",
                statement: "$b=\\frac{2\\pi}{T}$",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude.",
                working: "a=\\frac{10-2}{2}=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis.",
                working: "d=\\frac{10+2}{2}=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use $b=\\frac{2\\pi}{12}$.",
                working: "b=\\frac{\\pi}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hence $\\frac b\\pi=\\frac16=0.167$.",
                working: "\\frac b\\pi=0.167",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$a=4$, $d=6$, $b=\\frac\\pi6$ so $\\frac b\\pi=0.167$",
            commonErrors: ["Taking $a=8$ (the full range).", "Using $b=12$."],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q4",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "The depth of water, $D$ metres, in a harbour is modelled by $D(t)=3\\sin\\left(\\dfrac{\\pi}{6}(t-2)\\right)+7$, where $t$ is the time in hours after midnight, $0\\le t\\le24$. Set your GDC to radian mode.",
          parts: [
            {
              label: "a",
              prompt: "Write down the maximum and minimum depth of water.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write down the period of the model.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Find the depth of water at $4$ am, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A boat can enter the harbour only when the depth is at least $8$ m. Find the times between $t=0$ and $t=12$ when the depth is exactly $8$ m, correct to 3 significant figures, and hence the length of time the boat can enter during this period.",
              marks: 4,
            },
            {
              label: "e",
              prompt:
                "Write down the times between $t=12$ and $t=24$ when the boat can first and last enter the harbour.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sinusoidal model",
                statement:
                  "Max $=d+|a|$, min $=d-|a|$, period $=\\frac{2\\pi}{b}$.",
              },
              {
                kind: "principle",
                name: "Symmetry of sine",
                statement:
                  "If $\\sin u=k$ then $u=\\arcsin k$ or $\\pi-\\arcsin k$ (plus multiples of $2\\pi$).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum is $7+3$.",
                working: "10\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Minimum is $7-3$.",
                working: "4\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Period $=\\frac{2\\pi}{\\pi/6}$.",
                working: "12\\text{ hours}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $t=4$.",
                working: "D(4)=3\\sin\\frac{\\pi}{3}+7",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "D=9.598\\approx9.60\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set $D=8$ and rearrange.",
                working:
                  "3\\sin\\left(\\frac\\pi6(t-2)\\right)=1\\Rightarrow\\sin u=\\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning:
                  "First solution (GDC or $u=0.3398$, $t=2+\\frac{6u}{\\pi}$).",
                working: "t=2.65",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Second solution (using $u=\\pi-0.3398$).",
                working: "t=7.35",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Depth is at least $8$ between the two times (the graph is above $8$ between them).",
                working: "7.351-2.649=4.70\\text{ hours}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "The period is $12$, so add $12$ to each time.",
                working: "t=14.65",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning: "Second time.",
                working: "t=19.35",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $10$ m, $4$ m (b) $12$ hours (c) $9.60$ m (d) $t=2.65$ and $7.35$; $4.70$ hours (e) $14.65$ to $19.35$",
            commonErrors: [
              "GDC in degree mode.",
              "Giving only one solution of the equation.",
            ],
            examinerNote:
              "Accept $t=14.6$ and $t=19.4$ if working shows $14.65$ and $19.35$ rounded.",
          },
        },
        {
          id: "aasl-u3-sinusoidal-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the amplitude of $f(x)=4\\cos(2x)-3$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$7$" },
              { id: "b", text: "$-3$" },
              { id: "c", text: "$2$" },
              { id: "d", text: "$4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Amplitude",
                statement: "The amplitude is $|a|$ in $a\\cos(bx)+d$.",
              },
            ],
            steps: [
              {
                reasoning: "The coefficient of $\\cos$ is $4$.",
                working: "a=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "The amplitude is the absolute value.",
                working: "|a|=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $4$",
            commonErrors: [
              "Using $-3$ (the vertical shift) or $2$ (the value of $b$).",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the period of $f(x)=\\sin(4x)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$4\\pi$" },
              { id: "b", text: "$\\dfrac{\\pi}{2}$" },
              { id: "c", text: "$2\\pi$" },
              { id: "d", text: "$\\dfrac{\\pi}{4}$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Period",
                statement: "$T=\\frac{2\\pi}{b}$",
              },
            ],
            steps: [
              {
                reasoning: "Identify $b=4$.",
                working: "b=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Apply the period formula.",
                working: "T=\\frac{2\\pi}{4}=\\frac\\pi2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\frac\\pi2$",
            commonErrors: [
              "Using $T=\\frac{\\pi}{b}$ or forgetting to multiply by $2\\pi$.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Describe the horizontal translation that transforms the graph of $y=\\sin(2x)$ into the graph of $y=\\sin\\left(2\\left(x-\\dfrac{\\pi}{4}\\right)\\right)$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$\\dfrac{\\pi}{4}$ units to the left" },
              { id: "b", text: "$\\dfrac{\\pi}{8}$ units to the right" },
              { id: "c", text: "$\\dfrac{\\pi}{2}$ units to the right" },
              { id: "d", text: "$\\dfrac{\\pi}{4}$ units to the right" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Phase shift",
                statement:
                  "$f(x)=\\sin(b(x-h))$ is $\\sin(bx)$ translated $h$ units to the right.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compare $\\sin(2(x-\\frac\\pi4))$ with $\\sin(2(x-h))$ to find $h$.",
                working: "2h=2\\times\\frac\\pi4\\Rightarrow h=\\frac\\pi4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State the direction.",
                working: "A minus sign inside shifts the graph to the right.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac\\pi4$ units to the right",
            commonErrors: [
              "Dividing the shift by $b$ twice (giving $\\frac\\pi8$).",
              "Giving the shift to the left.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the maximum value of $f(x)=3\\sin x-2$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$5$" },
              { id: "b", text: "$1$" },
              { id: "c", text: "$-5$" },
              { id: "d", text: "$-1$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of a sinusoid",
                statement: "Maximum $=d+|a|$, minimum $=d-|a|$.",
              },
            ],
            steps: [
              {
                reasoning: "Maximum occurs when $\\sin x=1$.",
                working: "f_{\\max}=3(1)-2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Evaluate.",
                working: "f_{\\max}=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $1$",
            commonErrors: [
              "Giving $-5$, which is the minimum value.",
              "Ignoring the vertical shift.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q9",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 3,
          stem: "Consider the function $f(x)=5\\cos\\left(\\dfrac{\\pi x}{2}\\right)+3$. Write down (a) the amplitude, (b) the equation of the principal axis (enter the constant), (c) the period.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Amplitude", answer: 5 },
              { label: "(b) Principal axis $y=$", answer: 3 },
              { label: "(c) Period", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Period",
                statement: "$T=\\frac{2\\pi}{b}$",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude is the coefficient of cosine.",
                working: "5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis is the constant term.",
                working: "y=3",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Period with $b=\\frac\\pi2$.",
                working: "T=\\frac{2\\pi}{\\pi/2}=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $5$ (b) $y=3$ (c) $4$",
            commonErrors: [
              "Using $T=\\frac{\\pi}{2}$ or treating the period as $2\\pi$.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Consider the function $g(x)=-2\\sin(3x)+4$. Write down (a) the amplitude, (b) the equation of the principal axis (enter the constant), (c) the maximum value of $g$.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Amplitude", answer: 2 },
              { label: "(b) Principal axis $y=$", answer: 4 },
              { label: "(c) Maximum value", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range of a sinusoid",
                statement: "Maximum $=d+|a|$, minimum $=d-|a|$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Amplitude is the absolute value of the coefficient.",
                working: "|-2|=2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis is the constant term.",
                working: "y=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Maximum is axis plus amplitude.",
                working: "4+2=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) $2$ (b) $y=4$ (c) $6$",
            commonErrors: [
              "Giving amplitude $-2$ instead of $2$.",
              "Giving the minimum $2$ as the maximum.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A sinusoidal function $h(t)=a\\sin(bt)+d$, with $a>0$, has maximum value $15$, minimum value $3$ and period $8$. Find $a$, $d$, and the value of $\\dfrac{b}{\\pi}$ (give it as a decimal to 3 decimal places).",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 6 },
              { label: "$d$", answer: 9 },
              { label: "$b/\\pi$", answer: 0.25, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amplitude and axis",
                statement: "$a=\\frac{M-m}2$, $d=\\frac{M+m}2$",
              },
              {
                kind: "formula",
                name: "Period",
                statement: "$b=\\frac{2\\pi}{T}$",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude.",
                working: "a=\\frac{15-3}{2}=6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis.",
                working: "d=\\frac{15+3}{2}=9",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use $b=\\frac{2\\pi}{8}$.",
                working: "b=\\frac{\\pi}{4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Hence $\\frac b\\pi=\\frac14=0.25$.",
                working: "\\frac b\\pi=0.25",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a=6$, $d=9$, $b=\\frac\\pi4$ so $\\frac b\\pi=0.25$",
            commonErrors: ["Taking $a=12$ (the full range).", "Using $b=8$."],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "A function $p(x)=a\\sin(bx)+d$, with $a>0$, has maximum value $9$, minimum value $1$ and period $\\pi$. Find $a$, $d$ and $b$.",
          response: {
            type: "numeric",
            parts: [
              { label: "$a$", answer: 4 },
              { label: "$d$", answer: 5 },
              { label: "$b$", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amplitude and axis",
                statement: "$a=\\frac{M-m}2$, $d=\\frac{M+m}2$",
              },
              {
                kind: "formula",
                name: "Period",
                statement: "$b=\\frac{2\\pi}{T}$",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude.",
                working: "a=\\frac{9-1}{2}=4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Principal axis.",
                working: "d=\\frac{9+1}{2}=5",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use $b=\\frac{2\\pi}{T}$ with $T=\\pi$.",
                working: "b=\\frac{2\\pi}{\\pi}=2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State $b$.",
                working: "b=2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$a=4$, $d=5$, $b=2$",
            commonErrors: ["Using $b=\\pi$ for the period.", "Taking $a=8$."],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Which of the following functions has period $\\pi$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$f(x)=\\cos(3x)$" },
              { id: "b", text: "$f(x)=\\sin(2x)$" },
              { id: "c", text: "$f(x)=\\sin\\dfrac{x}{2}$" },
              { id: "d", text: "$f(x)=\\sin x$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Period",
                statement: "$T=\\frac{2\\pi}{b}$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compute each period: $\\sin x$ has $2\\pi$, $\\cos 3x$ has $\\frac{2\\pi}3$, $\\sin\\frac x2$ has $4\\pi$.",
                working: "T=\\frac{2\\pi}{2}=\\pi\\text{ for }\\sin(2x)",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Select the function with period $\\pi$.",
                working: "f(x)=\\sin(2x)",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $\\sin(2x)$",
            commonErrors: [
              "Choosing $\\sin x$ without checking the coefficient $b$.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Write down the equation of the principal axis of $f(x)=4\\cos(2x)-1$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=-1$" },
              { id: "b", text: "$y=1$" },
              { id: "c", text: "$y=4$" },
              { id: "d", text: "$y=0$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Principal axis",
                statement: "The principal axis is $y=d$, the constant term.",
              },
            ],
            steps: [
              {
                reasoning: "Identify the vertical shift.",
                working: "d=-1",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State the equation of the axis.",
                working: "y=-1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $y=-1$",
            commonErrors: [
              "Choosing $y=4$ (the amplitude) or $y=1$ (sign error).",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 11,
          stem: "A point $P$ on the rim of a water wheel of radius $3$ m has its height $h$ metres above the water modelled by $h(t)=3\\sin\\left(\\dfrac{\\pi t}{10}\\right)+4$, where $t$ is the time in seconds, $0\\le t\\le40$. Set your GDC to radian mode.",
          parts: [
            {
              label: "a",
              prompt:
                "Write down the maximum and minimum height of $P$ above the water.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write down the period of the model.",
              marks: 1,
            },
            {
              label: "c",
              prompt:
                "Find the height of $P$ at $t=5$ seconds, correct to 3 significant figures.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Find the times during the first period, $0\\le t\\le20$, when $h(t)=6$, correct to 3 significant figures.",
              marks: 4,
            },
            {
              label: "e",
              prompt:
                "Hence write down the times during the first period when $h(t)>6$.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sinusoidal model",
                statement:
                  "Max $=d+|a|$, min $=d-|a|$, period $=\\frac{2\\pi}{b}$.",
              },
              {
                kind: "principle",
                name: "Solving sinusoidal equations",
                statement:
                  "Use the GDC in radian mode, or $\\sin u=k$ symmetry, to find the times.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum is $4+3$.",
                working: "7\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Minimum is $4-3$.",
                working: "1\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Period $=\\frac{2\\pi}{\\pi/10}$.",
                working: "20\\text{ seconds}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Substitute $t=5$.",
                working: "h(5)=3\\sin\\frac\\pi2+4=3+4",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Evaluate.",
                working: "h=7.00\\text{ m}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Set $h=6$ and rearrange.",
                working:
                  "3\\sin\\left(\\frac{\\pi t}{10}\\right)=2\\Rightarrow\\sin u=\\frac23",
                marks: 1,
                markCode: "M",
              },
              {
                part: "d",
                reasoning: "First solution (GDC or $u=0.7297$).",
                working: "t=\\frac{10}{\\pi}(0.7297)=2.32",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Second solution ($u=\\pi-0.7297=2.412$).",
                working: "t=\\frac{10}{\\pi}(2.412)=7.68",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "No further solutions in $0\\le t\\le20$ since $\\sin u=\\frac23$ has only two solutions per period.",
                working: "t=2.32\\text{ and }7.68",
                marks: 1,
                markCode: "A",
              },
              {
                part: "e",
                reasoning:
                  "The graph is above $6$ between the two solutions within the first period.",
                working: "2.32<t<7.68",
                marks: 1,
                markCode: "M",
              },
              {
                part: "e",
                reasoning: "State the interval.",
                working: "2.32<t<7.68\\text{ seconds}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $7$ m and $1$ m (b) $20$ seconds (c) $7.00$ m (d) $t=2.32$ and $t=7.68$ (e) $2.32<t<7.68$",
            commonErrors: [
              "GDC in degree mode.",
              "Forgetting that the period is $20$, not $40$, for the first-period parts.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the function $f(x)=2\\sin x+1$ for $0\\le x\\le2\\pi$. Set your GDC to radian mode.",
          parts: [
            {
              label: "a",
              prompt:
                "Find all solutions of $f(x)=2$ on the given interval, correct to 3 significant figures.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Hence write down the set of values of $x$ for which $f(x)>2$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Find all solutions of $f(x)=0$ on the given interval, correct to 3 significant figures.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solving sinusoidal equations",
                statement:
                  "$f(x)=k$ reduces to $\\sin x=\\frac{k-d}{a}$; use the GDC or symmetry.",
              },
              {
                kind: "principle",
                name: "Inequality from the graph",
                statement:
                  "Between consecutive solutions of $f(x)=k$, the sign of $f(x)-k$ is constant.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Rearrange: $2\\sin x+1=2$ gives $\\sin x=\\frac12$.",
                working: "\\sin x=\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "First solution.",
                working: "x=0.524",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Second solution by symmetry ($\\pi-\\frac\\pi6$).",
                working: "x=2.62",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "No other solutions on $0\\le x\\le2\\pi$.",
                working: "x=0.524,\\ 2.62",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The sine curve is above $\\frac12$ between the two solutions.",
                working: "0.524<x<2.62",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the interval.",
                working: "0.524<x<2.62",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Rearrange: $2\\sin x+1=0$ gives $\\sin x=-\\frac12$.",
                working: "\\sin x=-\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Third-quadrant solution ($\\pi+\\frac\\pi6$).",
                working: "x=3.67",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Fourth-quadrant solution ($2\\pi-\\frac\\pi6$).",
                working: "x=5.76",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "State both solutions.",
                working: "x=3.67,\\ 5.76",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=0.524,\\ 2.62$ (b) $0.524<x<2.62$ (c) $x=3.67,\\ 5.76$",
            commonErrors: [
              "GDC in degree mode.",
              "Giving $x>2.62$ or $x<0.524$ for the inequality (the inequality direction is reversed).",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=\\sin(2x)+1$ for $0\\le x\\le2\\pi$. State the amplitude and the period of the function.",
          figure: graphFigure({
            x: [0, 6.5],
            y: [-0.5, 2.5],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1],
                  [0.79, 2],
                  [1.57, 1],
                  [2.36, 0],
                  [3.14, 1],
                  [3.93, 2],
                  [4.71, 1],
                  [5.5, 0],
                  [6.28, 1],
                ],
                label: "$y=\\sin(2x)+1$",
              },
              {
                kind: "points",
                points: [
                  [0, 1],
                  [6.5, 1],
                ],
                label: "$y=1$",
                dashed: true,
              },
            ],
            caption: "The curve oscillates between $0$ and $2$ about $y=1$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Amplitude $1$, period $\\pi$" },
              { id: "b", text: "Amplitude $2$, period $2\\pi$" },
              { id: "c", text: "Amplitude $1$, period $2\\pi$" },
              { id: "d", text: "Amplitude $2$, period $\\pi$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amplitude",
                statement:
                  "Amplitude $=|a|$; here the curve goes $1$ unit above and below $y=1$.",
              },
              {
                kind: "formula",
                name: "Period",
                statement: "$T=\\frac{2\\pi}{b}$ with $b=2$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the amplitude from the graph: max $2$, min $0$, axis $y=1$.",
                working: "\\text{amplitude}=1",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Compute the period from $b=2$.",
                working: "T=\\frac{2\\pi}{2}=\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** Amplitude $1$, period $\\pi$",
            commonErrors: [
              "Reading the amplitude as $2$ (the maximum value) instead of $1$.",
            ],
          },
        },
        {
          id: "aasl-u3-sinusoidal-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The depth of water $d$ metres at a harbour is modelled by $d(t)=1.5+0.8\\sin\\left(\\frac{\\pi t}{6}\\right)$, where $t$ is the number of hours after midnight, for $0\\le t<24$. The graph is shown. (a) Write down the maximum depth. (b) Find the first time after midnight at which $d=1.9$.",
          figure: graphFigure({
            x: [0, 24],
            y: [0, 3],
            series: [
              {
                kind: "points",
                points: [
                  [0, 1.5],
                  [1, 1.9],
                  [3, 2.3],
                  [6, 1.5],
                  [9, 0.7],
                  [12, 1.5],
                  [15, 1.9],
                  [18, 2.3],
                  [21, 1.5],
                  [24, 1.5],
                ],
                label: "$d(t)$",
              },
              {
                kind: "points",
                points: [
                  [0, 1.9],
                  [24, 1.9],
                ],
                label: "$d=1.9$",
                dashed: true,
              },
            ],
            caption: "Two high tides per day: the model has period $12$ hours.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Maximum depth (m)", answer: 2.3 },
              { label: "(b) First time (hours)", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Sinusoidal model",
                statement: "$d(t)=d_0+a\\sin(bt)$: max $=d_0+|a|$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Maximum occurs when $\\sin=1$: $1.5+0.8=2.3$.",
                working: "d_{\\max}=2.3\\text{ m}",
                marks: 1,
                markCode: "B",
              },
              {
                part: "b",
                reasoning:
                  "Solve $1.5+0.8\\sin\\left(\\frac{\\pi t}{6}\\right)=1.9$: $\\sin\\left(\\frac{\\pi t}{6}\\right)=0.5$.",
                working:
                  "\\frac{\\pi t}{6}=\\frac{\\pi}{6}\\ \\text{or}\\ \\frac{5\\pi}{6}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "The first solution is $t=1$.",
                working: "t=1\\text{ h}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Check against the graph: the curve first reaches $1.9$ at $t=1$.",
                working: "t=1",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "(a) $2.3$ m (b) $t=1$ hour",
            commonErrors: [
              "Giving $t=5$ (the second crossing) instead of the first.",
              "Solving for $\\sin=0.4$ by dividing incorrectly.",
            ],
          },
        },
      ],
    },
    {
      id: "aasl-u3-trig-equations",
      title: "Solving trigonometric equations",
      skill:
        "Solve trigonometric equations on an interval, including those that are quadratic in $\\sin x$ or $\\cos x$.",
      lesson: {
        sections: [
          {
            heading: "Basic equations",
            body: "To solve $\\sin x=k$ on $0\\le x\\le2\\pi$ find the reference angle $\\alpha=\\arcsin|k|$ and use symmetry: for positive $k$, $x=\\alpha$ and $\\pi-\\alpha$; for negative $k$, $x=\\pi+\\alpha$ and $2\\pi-\\alpha$. For $\\cos x=k$ use $\\alpha$ and $2\\pi-\\alpha$ (positive $k$) or $\\pi\\mp\\alpha$ (negative $k$). Equations with $\\sin2x$ need solutions for $2x$ over the extended interval $0\\le2x\\le4\\pi$.",
          },
          {
            heading: "Quadratic equations",
            body: "If an equation contains both $\\sin^2x$ and $\\cos x$ (or vice versa), use $\\sin^2x+\\cos^2x=1$ to write it in a single function, then factorise as a quadratic. Always reject values with $|\\sin x|>1$. Never divide both sides by a trig function (you lose solutions): factorise instead. For $\\sin2x$, use $\\sin2x=2\\sin x\\cos x$.",
          },
        ],
        keyFormulas: [
          { name: "Identity", statement: "$\\sin^2x+\\cos^2x=1$" },
          { name: "Double angle", statement: "$\\sin2x=2\\sin x\\cos x$" },
        ],
        workedExample: {
          problem: "Solve $2\\sin x=1$ for $0\\le x\\le2\\pi$.",
          solution:
            "$\\sin x=\\frac12$, so $x=\\frac\\pi6$ or $x=\\pi-\\frac\\pi6=\\frac{5\\pi}6$.",
          figure: graphFigure({
            x: [-0.5, 7],
            y: [-1.5, 1.5],
            series: [
              {
                kind: "fn",
                fn: { name: "sin", a: 1, b: 1, c: 0 },
                label: "$y=\\sin x$",
              },
              {
                kind: "points",
                points: [
                  [-0.5, 0.5],
                  [7, 0.5],
                ],
                label: "$y=\\frac12$",
                dashed: true,
              },
            ],
            points: [
              {
                at: [1.05, 0.5],
                label: "$\\frac\\pi6$",
                labelOffset: [0, 0.4],
              },
              {
                at: [2.62, 0.5],
                label: "$\\frac{5\\pi}6$",
                labelOffset: [0, 0.4],
              },
            ],
            caption:
              "The intersections of $y=\\sin x$ and $y=\\frac12$ give the two solutions.",
          }),
        },
      },
      questions: [
        {
          id: "aasl-u3-trig-equations-q1",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\sin x=\\dfrac12$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\dfrac\\pi6,\\ \\dfrac{5\\pi}6$" },
              { id: "b", text: "$x=\\dfrac\\pi6$ only" },
              { id: "c", text: "$x=\\dfrac\\pi6,\\ \\dfrac{7\\pi}6$" },
              { id: "d", text: "$x=\\dfrac\\pi3,\\ \\dfrac{2\\pi}3$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of sine",
                statement: "$\\sin(\\pi-x)=\\sin x$",
              },
            ],
            steps: [
              {
                reasoning: "Principal value.",
                working: "x=\\frac\\pi6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Second solution from symmetry.",
                working: "x=\\pi-\\frac\\pi6=\\frac{5\\pi}6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac\\pi6,\\ \\frac{5\\pi}6$",
            commonErrors: [
              "Using $\\pi+\\alpha$ (the cosine/tangent pattern) for the second solution.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q2",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $2\\cos x=-\\sqrt2$ for $0\\le x\\le2\\pi$. Enter the two solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 2.356, tolerance: 0.002 },
              { label: "Solution 2", answer: 3.927, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of cosine",
                statement: "$\\cos(2\\pi-x)=\\cos x$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange.",
                working: "\\cos x=-\\frac{\\sqrt2}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Reference angle $\\frac\\pi4$; cosine is negative in quadrants 2 and 3.",
                working: "x=\\pi-\\frac\\pi4=\\frac{3\\pi}4",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Second solution.",
                working: "x=\\pi+\\frac\\pi4=\\frac{5\\pi}4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=\\frac{3\\pi}4\\ (2.356)$ or $x=\\frac{5\\pi}4\\ (3.927)$",
            commonErrors: [
              "Solving $\\cos x=\\frac{\\sqrt2}2$ and missing the negative sign.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q3",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve $2\\sin^2x-\\sin x-1=0$ for $0\\le x\\le2\\pi$. Enter the three solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 1.571, tolerance: 0.002 },
              { label: "Solution 2", answer: 3.665, tolerance: 0.002 },
              { label: "Solution 3", answer: 5.76, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Quadratic in sine",
                statement: "Treat $\\sin x$ as the unknown and factorise.",
              },
            ],
            steps: [
              {
                reasoning: "Factorise as a quadratic in $\\sin x$.",
                working: "(2\\sin x+1)(\\sin x-1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "From $\\sin x=1$.",
                working: "x=\\frac\\pi2",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "From $\\sin x=-\\frac12$: reference angle $\\frac\\pi6$, third and fourth quadrants.",
                working: "x=\\frac{7\\pi}6",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Fourth quadrant solution.",
                working: "x=\\frac{11\\pi}6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=\\frac\\pi2,\\ \\frac{7\\pi}6,\\ \\frac{11\\pi}6$",
            commonErrors: [
              "Missing the solution $\\frac\\pi2$.",
              "Giving $\\frac{5\\pi}6$ for $\\sin x=-\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q4",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 11,
          stem: "Consider the equation $2\\cos^2x+3\\sin x=3$, for $0\\le x\\le2\\pi$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the equation can be written as $2\\sin^2x-3\\sin x+1=0$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Hence solve the equation, giving your answers as exact multiples of $\\pi$.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Solve $\\sin2x=\\cos x$ for $0\\le x\\le2\\pi$, giving exact answers.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\cos^2x=1-\\sin^2x$",
              },
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\sin2x=2\\sin x\\cos x$",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Replace $\\cos^2x$ using the identity.",
                working: "2(1-\\sin^2x)+3\\sin x=3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Expand and move everything to one side.",
                working: "2-2\\sin^2x+3\\sin x-3=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Multiply by $-1$ and simplify (AG).",
                working: "2\\sin^2x-3\\sin x+1=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Factorise.",
                working: "(2\\sin x-1)(\\sin x-1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "From $\\sin x=\\frac12$.",
                working: "x=\\frac\\pi6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Second solution by symmetry.",
                working: "x=\\frac{5\\pi}6",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "From $\\sin x=1$.",
                working: "x=\\frac\\pi2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Use the double angle identity and rearrange; do not divide by $\\cos x$.",
                working: "2\\sin x\\cos x-\\cos x=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Factorise.",
                working: "\\cos x(2\\sin x-1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "From $\\cos x=0$.",
                working: "x=\\frac\\pi2,\\ \\frac{3\\pi}2",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "From $\\sin x=\\frac12$.",
                working: "x=\\frac\\pi6,\\ \\frac{5\\pi}6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $x=\\frac\\pi6,\\ \\frac\\pi2,\\ \\frac{5\\pi}6$ (c) $x=\\frac\\pi6,\\ \\frac\\pi2,\\ \\frac{5\\pi}6,\\ \\frac{3\\pi}2$",
            commonErrors: [
              "Dividing by $\\cos x$ and losing the solutions from $\\cos x=0$.",
              "Forgetting $\\sin x=1$ in (b).",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q5",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\sin x=\\dfrac{\\sqrt3}{2}$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\dfrac\\pi3,\\ \\dfrac{2\\pi}3$" },
              { id: "b", text: "$x=\\dfrac\\pi3,\\ \\dfrac\\pi2$" },
              { id: "c", text: "$x=\\dfrac\\pi4,\\ \\dfrac{3\\pi}4$" },
              { id: "d", text: "$x=\\dfrac\\pi6,\\ \\dfrac{5\\pi}6$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of sine",
                statement: "$\\sin(\\pi-x)=\\sin x$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle is $\\frac\\pi3$; sine is positive in quadrants 1 and 2.",
                working: "x=\\frac\\pi3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second solution by symmetry.",
                working: "x=\\pi-\\frac\\pi3=\\frac{2\\pi}3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(a)** $\\frac\\pi3,\\ \\frac{2\\pi}3$",
            commonErrors: [
              "Using the reference angle $\\frac\\pi6$ (that is $\\sin\\frac\\pi6=\\frac12$).",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q6",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\cos x=\\dfrac12$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\dfrac\\pi3,\\ \\dfrac{2\\pi}3$" },
              { id: "b", text: "$x=\\dfrac{2\\pi}3,\\ \\dfrac{4\\pi}3$" },
              { id: "c", text: "$x=\\dfrac\\pi3,\\ \\dfrac{5\\pi}3$" },
              { id: "d", text: "$x=\\dfrac\\pi6,\\ \\dfrac{11\\pi}6$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of cosine",
                statement: "$\\cos(2\\pi-x)=\\cos x$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle is $\\frac\\pi3$; cosine is positive in quadrants 1 and 4.",
                working: "x=\\frac\\pi3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second solution by symmetry.",
                working: "x=2\\pi-\\frac\\pi3=\\frac{5\\pi}3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $\\frac\\pi3,\\ \\frac{5\\pi}3$",
            commonErrors: [
              "Using the sine symmetry $\\pi-\\alpha$ for the second solution.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q7",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\tan x=1$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=0,\\ \\pi$" },
              { id: "b", text: "$x=\\dfrac\\pi4$ only" },
              { id: "c", text: "$x=\\dfrac\\pi4,\\ \\dfrac{3\\pi}4$" },
              { id: "d", text: "$x=\\dfrac\\pi4,\\ \\dfrac{5\\pi}4$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Period of tangent",
                statement:
                  "$\\tan$ has period $\\pi$, so there is one solution per $\\pi$ interval.",
              },
            ],
            steps: [
              {
                reasoning: "Principal solution is $\\frac\\pi4$.",
                working: "x=\\frac\\pi4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Add one period to find the second solution.",
                working: "x=\\frac\\pi4+\\pi=\\frac{5\\pi}4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac\\pi4,\\ \\frac{5\\pi}4$",
            commonErrors: [
              "Using sine/cosine symmetry instead of adding $\\pi$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q8",
          difficulty: "core",
          paper: "1",
          totalMarks: 2,
          stem: "How many solutions does $\\sin x=\\dfrac12$ have for $0\\le x\\le4\\pi$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$6$" },
              { id: "b", text: "$3$" },
              { id: "c", text: "$4$" },
              { id: "d", text: "$2$" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Periodicity",
                statement:
                  "Sine has period $2\\pi$, and $\\sin x=\\frac12$ has two solutions per period.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The interval $0\\le x\\le4\\pi$ covers two full periods.",
                working: "4\\pi=2\\times2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Two solutions per period.",
                working: "2\\times2=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(c)** $4$",
            commonErrors: [
              "Counting only the solutions on $0\\le x\\le2\\pi$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q9",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $2\\sin x=\\sqrt3$ for $0\\le x\\le2\\pi$. Enter the two solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 1.047, tolerance: 0.002 },
              { label: "Solution 2", answer: 2.094, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of sine",
                statement: "$\\sin(\\pi-x)=\\sin x$",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange.",
                working: "\\sin x=\\frac{\\sqrt3}{2}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "First solution ($\\frac\\pi3$).",
                working: "x=1.047",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Second solution ($\\pi-\\frac\\pi3=\\frac{2\\pi}3$).",
                working: "x=2.094",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=\\frac\\pi3\\ (1.047)$ or $x=\\frac{2\\pi}3\\ (2.094)$",
            commonErrors: [
              "Solving $\\sin x=\\sqrt3$ and rejecting it, instead of halving first.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q10",
          difficulty: "core",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $\\cos x=-\\dfrac12$ for $0\\le x\\le2\\pi$. Enter the two solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 2.094, tolerance: 0.002 },
              { label: "Solution 2", answer: 4.189, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of cosine",
                statement: "$\\cos(2\\pi-x)=\\cos x$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle is $\\frac\\pi3$; cosine is negative in quadrants 2 and 3.",
                working: "\\alpha=\\frac\\pi3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second-quadrant solution ($\\pi-\\frac\\pi3$).",
                working: "x=\\frac{2\\pi}3=2.094",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Third-quadrant solution ($\\pi+\\frac\\pi3$).",
                working: "x=\\frac{4\\pi}3=4.189",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=\\frac{2\\pi}3\\ (2.094)$ or $x=\\frac{4\\pi}3\\ (4.189)$",
            commonErrors: [
              "Giving the solutions for $\\cos x=\\frac12$ (forgetting the negative sign).",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q11",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 3,
          stem: "Solve $\\sin 2x=1$ for $0\\le x\\le2\\pi$. Enter the two solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 0.785, tolerance: 0.002 },
              { label: "Solution 2", answer: 3.927, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Extended interval",
                statement:
                  "For $\\sin 2x$, let $u=2x$ range over $0\\le u\\le4\\pi$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "With $u=2x$, $\\sin u=1$ gives $u=\\frac\\pi2$ or $u=\\frac{5\\pi}2$ on $0\\le u\\le4\\pi$.",
                working: "u=\\frac\\pi2,\\ \\frac{5\\pi}2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Halve to find $x$.",
                working: "x=\\frac\\pi4=0.785",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Second solution.",
                working: "x=\\frac{5\\pi}4=3.927",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=\\frac\\pi4\\ (0.785)$ or $x=\\frac{5\\pi}4\\ (3.927)$",
            commonErrors: [
              "Solving only $0\\le2x\\le2\\pi$ and missing $x=\\frac{5\\pi}4$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q12",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 4,
          stem: "Solve $2\\cos^2x-\\cos x-1=0$ for $0\\le x\\le2\\pi$. Enter the three solutions as decimals (radians) to 3 decimal places.",
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 0, tolerance: 0.002 },
              { label: "Solution 2", answer: 2.094, tolerance: 0.002 },
              { label: "Solution 3", answer: 4.189, tolerance: 0.002 },
            ],
            unordered: true,
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Quadratic in cosine",
                statement: "Treat $\\cos x$ as the unknown and factorise.",
              },
            ],
            steps: [
              {
                reasoning: "Factorise the quadratic in $\\cos x$.",
                working: "(2\\cos x+1)(\\cos x-1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "From $\\cos x=1$.",
                working: "x=0",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "From $\\cos x=-\\frac12$: reference angle $\\frac\\pi3$, quadrants 2 and 3.",
                working: "x=\\frac{2\\pi}3=2.094",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Third-quadrant solution.",
                working: "x=\\frac{4\\pi}3=4.189",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "$x=0,\\ \\frac{2\\pi}3\\ (2.094),\\ \\frac{4\\pi}3\\ (4.189)$",
            commonErrors: [
              "Missing $x=0$ from $\\cos x=1$.",
              "Giving only one solution for $\\cos x=-\\frac12$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q13",
          difficulty: "challenge",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\tan x=\\sqrt3$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\dfrac\\pi3$ only" },
              { id: "b", text: "$x=\\dfrac\\pi3,\\ \\dfrac{2\\pi}3$" },
              { id: "c", text: "$x=\\dfrac\\pi6,\\ \\dfrac{7\\pi}6$" },
              { id: "d", text: "$x=\\dfrac\\pi3,\\ \\dfrac{4\\pi}3$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Period of tangent",
                statement: "$\\tan$ has period $\\pi$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Principal solution is $\\frac\\pi3$; add one period for the second.",
                working: "x=\\frac\\pi3,\\ \\frac\\pi3+\\pi=\\frac{4\\pi}3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State both solutions.",
                working: "x=\\frac\\pi3,\\ \\frac{4\\pi}3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac\\pi3,\\ \\frac{4\\pi}3$",
            commonErrors: [
              "Using $\\frac{2\\pi}3$ (sine symmetry) as the second solution.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q14",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "Solve $\\cos x=0$ for $0\\le x\\le2\\pi$.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\dfrac\\pi2$ only" },
              { id: "b", text: "$x=0,\\ \\pi$" },
              { id: "c", text: "$x=\\pi,\\ \\dfrac{3\\pi}2$" },
              { id: "d", text: "$x=\\dfrac\\pi2,\\ \\dfrac{3\\pi}2$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Unit circle",
                statement:
                  "$\\cos x=0$ where the $x$-coordinate of the point on the unit circle is $0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cosine is zero at the top and bottom of the unit circle.",
                working: "x=\\frac\\pi2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Second solution.",
                working: "x=\\frac{3\\pi}2",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(d)** $\\frac\\pi2,\\ \\frac{3\\pi}2$",
            commonErrors: [
              "Confusing with $\\sin x=0$ (which gives $0$ and $\\pi$).",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q15",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the equation $2\\sin^2x+\\cos x=1$.",
          parts: [
            {
              label: "a",
              prompt:
                "Show that the equation can be written as $2\\cos^2x-\\cos x-1=0$.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Hence solve the equation for $0\\le x\\le2\\pi$, giving exact answers.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "Find all solutions of the equation for $-2\\pi\\le x\\le2\\pi$.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pythagorean identity",
                statement: "$\\sin^2x=1-\\cos^2x$",
              },
              {
                kind: "property",
                name: "Periodicity",
                statement:
                  "Cosine has period $2\\pi$, so solutions repeat every $2\\pi$.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Replace $\\sin^2x$ using the identity.",
                working: "2(1-\\cos^2x)+\\cos x=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Expand and move all terms to one side.",
                working: "2-2\\cos^2x+\\cos x-1=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Simplify and multiply by $-1$ (AG).",
                working: "2\\cos^2x-\\cos x-1=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Factorise.",
                working: "(2\\cos x+1)(\\cos x-1)=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "From $\\cos x=1$.",
                working: "x=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "From $\\cos x=-\\frac12$: second quadrant.",
                working: "x=\\frac{2\\pi}3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Third quadrant.",
                working: "x=\\frac{4\\pi}3",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "$\\cos x=1$ gives $x=0,\\ \\pm2\\pi$ on the extended interval.",
                working: "x=-2\\pi,\\ 0,\\ 2\\pi",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$\\cos x=-\\frac12$ gives four more solutions by symmetry about the origin.",
                working: "x=\\pm\\frac{2\\pi}3,\\ \\pm\\frac{4\\pi}3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "List all seven solutions.",
                working:
                  "x=-2\\pi,-\\frac{4\\pi}3,-\\frac{2\\pi}3,0,\\frac{2\\pi}3,\\frac{4\\pi}3,2\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) shown (b) $x=0,\\ \\frac{2\\pi}3,\\ \\frac{4\\pi}3$ (c) $x=-2\\pi,-\\frac{4\\pi}3,-\\frac{2\\pi}3,0,\\frac{2\\pi}3,\\frac{4\\pi}3,2\\pi$",
            commonErrors: [
              "Forgetting $x=0$ (or $\\pm2\\pi$) in part (c).",
              "Missing the negative-angle solutions in part (c).",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q16",
          difficulty: "challenge",
          paper: "2",
          totalMarks: 10,
          stem: "Consider the equation $\\sin x+\\cos x=1$ for $0\\le x\\le2\\pi$. Set your GDC to radian mode.",
          parts: [
            {
              label: "a",
              prompt:
                "Use your GDC to find all solutions of the equation, correct to 3 significant figures.",
              marks: 4,
            },
            {
              label: "b",
              prompt:
                "Hence write down the set of values of $x$ for which $\\sin x+\\cos x>1$.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Verify your solutions algebraically by squaring both sides and using $\\sin2x=2\\sin x\\cos x$, explaining why any extra candidate solutions must be rejected.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Double angle",
                statement: "$\\sin2x=2\\sin x\\cos x$",
              },
              {
                kind: "principle",
                name: "Squaring introduces extraneous solutions",
                statement:
                  "$A=B$ implies $A^2=B^2$, but the converse is not always true.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "GDC intersection of $y=\\sin x+\\cos x$ and $y=1$ (radian mode).",
                working: "x=0,\\ 1.57,\\ 6.28",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "State the first solution.",
                working: "x=0",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State the middle solution ($\\frac\\pi2$).",
                working: "x=\\frac\\pi2=1.57",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State the endpoint solution ($2\\pi$).",
                working: "x=2\\pi=6.28",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The curve is above $1$ strictly between $0$ and $\\frac\\pi2$.",
                working: "0<x<\\frac\\pi2",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the interval.",
                working: "0<x<1.57",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Square both sides.",
                working: "\\sin^2x+2\\sin x\\cos x+\\cos^2x=1",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Use $\\sin^2x+\\cos^2x=1$ and the double angle identity.",
                working: "1+\\sin2x=1\\Rightarrow\\sin2x=0",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Candidate solutions $x=\\frac{k\\pi}2$ include $x=\\pi$ and $x=\\frac{3\\pi}2$, which give $\\sin x+\\cos x=-1\\neq1$.",
                working:
                  "x=0,\\ \\frac\\pi2,\\ \\pi,\\ \\frac{3\\pi}2,\\ 2\\pi",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Reject the extraneous solutions and confirm the valid ones.",
                working: "x=0,\\ \\frac\\pi2,\\ 2\\pi",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) $x=0,\\ 1.57,\\ 6.28$ (b) $0<x<1.57$ (c) $x=0,\\ \\frac\\pi2,\\ 2\\pi$ after rejecting $\\pi$ and $\\frac{3\\pi}2$",
            commonErrors: [
              "GDC in degree mode.",
              "Forgetting to check candidates after squaring, keeping $x=\\pi$ and $x=\\frac{3\\pi}2$.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q17",
          difficulty: "foundation",
          paper: "1",
          totalMarks: 2,
          stem: "The graph shows $y=\\cos x$ and the line $y=-\\frac12$ for $0\\le x\\le2\\pi$. The graphs intersect at two points. Write down the $x$-coordinates of these points.",
          figure: graphFigure({
            x: [-0.5, 7],
            y: [-1.5, 1.5],
            series: [
              {
                kind: "fn",
                fn: { name: "cos", a: 1, b: 1, c: 0 },
                label: "$y=\\cos x$",
              },
              {
                kind: "points",
                points: [
                  [-0.5, -0.5],
                  [7, -0.5],
                ],
                label: "$y=-\\frac12$",
                dashed: true,
              },
            ],
            points: [
              {
                at: [2.09, -0.5],
                label: "$\\frac{2\\pi}3$",
                labelOffset: [0, -0.5],
              },
              {
                at: [4.19, -0.5],
                label: "$\\frac{4\\pi}3$",
                labelOffset: [0, -0.5],
              },
            ],
            caption: "The intersections solve $\\cos x=-\\frac12$.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=\\frac\\pi3,\\ \\frac{5\\pi}3$" },
              { id: "b", text: "$x=\\frac{2\\pi}3,\\ \\frac{4\\pi}3$" },
              { id: "c", text: "$x=\\frac\\pi3,\\ \\frac{2\\pi}3$" },
              { id: "d", text: "$x=\\frac{2\\pi}3$ only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Symmetry of cosine",
                statement: "$\\cos(2\\pi-x)=\\cos x$",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reference angle $\\alpha=\\arccos\\frac12=\\frac\\pi3$; for negative cosine the solutions are $\\pi\\mp\\alpha$.",
                working:
                  "x=\\pi-\\frac\\pi3=\\frac{2\\pi}3,\\quad x=\\pi+\\frac\\pi3=\\frac{4\\pi}3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both lie in $[0,2\\pi]$.",
                working: "x=\\frac{2\\pi}3,\\ \\frac{4\\pi}3",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "**(b)** $x=\\frac{2\\pi}3,\\ \\frac{4\\pi}3$",
            commonErrors: [
              "Using the sine pattern $\\alpha,\\pi-\\alpha$ and getting $\\frac\\pi3,\\frac{5\\pi}3`.",
            ],
          },
        },
        {
          id: "aasl-u3-trig-equations-q18",
          difficulty: "core",
          paper: "2",
          totalMarks: 4,
          stem: "The graph shows $y=2\\sin^2x-\\sin x-1$ for $0\\le x\\le2\\pi$. The graph meets the $x$-axis at three points. Write down the three solutions of $2\\sin^2x-\\sin x-1=0$ in $0\\le x\\le2\\pi$, each correct to 3 significant figures.",
          figure: graphFigure({
            x: [0, 6.5],
            y: [-1.5, 2],
            series: [
              {
                kind: "points",
                points: [
                  [0, -1],
                  [0.3, -1.12],
                  [0.6, -0.93],
                  [1.0, -0.43],
                  [1.5, 0],
                  [2.0, -0.26],
                  [2.5, -0.88],
                  [3.0, -1.1],
                  [3.5, -0.4],
                  [4.0, 0.9],
                  [4.5, 1.89],
                  [5.0, 1.8],
                  [5.5, 0.7],
                  [6.0, -0.57],
                  [6.28, -1],
                ],
                label: "$y=2\\sin^2x-\\sin x-1$",
              },
            ],
            caption:
              "The three $x$-intercepts are the solutions of the equation.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "Solution 1", answer: 1.57, tolerance: 0.01 },
              { label: "Solution 2", answer: 3.67, tolerance: 0.01 },
              { label: "Solution 3", answer: 5.76, tolerance: 0.01 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Quadratic in sine",
                statement:
                  "Treat $\\sin x$ as the unknown: $(2\\sin x+1)(\\sin x-1)=0$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Factorise: $2s^2-s-1=(2s+1)(s-1)=0$ with $s=\\sin x$.",
                working: "\\sin x=1\\ \\text{or}\\ \\sin x=-\\frac12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\sin x=1$ gives $x=\\frac\\pi2$; $\\sin x=-\\frac12$ gives reference angle $\\frac\\pi6$ in quadrants III and IV.",
                working: "x=\\frac\\pi2,\\ \\frac{7\\pi}6,\\ \\frac{11\\pi}6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Convert to decimals and check against the graph's three intercepts.",
                working: "x=1.57,\\ 3.67,\\ 5.76",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "All three lie in $[0,2\\pi]$ and match the intercepts shown.",
                working: "3\\text{ solutions}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=1.57,\\ 3.67,\\ 5.76$",
            commonErrors: [
              "Missing $\\sin x=1$ (dividing by $\\sin x-1$ or similar).",
              "Only finding $\\frac{7\\pi}6$ and forgetting $\\frac{11\\pi}6`.",
            ],
          },
        },
      ],
    },
  ],
};

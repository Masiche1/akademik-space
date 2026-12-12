import type { Lesson } from "../../../types.ts";

export const lesson34: Lesson = {
  id: "ciam-u3-lesson-3-4",
  code: "3-4",
  title: "Trigonometric Graphs",
  goal: "I CAN sketch and interpret trigonometric graphs.",
  standards: ["0606: trigonometric graphs"],
  vocabulary: [
    { term: "Amplitude", definition: "Height of wave from centre line." },
    { term: "Period", definition: "Horizontal length of one complete cycle." },
    { term: "Phase shift", definition: "Horizontal displacement of graph." },
    { term: "Translations", definition: "Shifts: $y=a\\sin(bx)+c$ etc." },
  ],
  concepts: [
    {
      id: "ciam-u3-s4-basics",
      title: "Basic trig graphs",
      skill: "Sketch $y=\\sin x$, $y=\\cos x$, $y=\\tan x$ at IGCSE level.",
      lesson: {
        sections: [
          {
            heading: "The three basic curves",
            body: "$y=\\sin x$ starts at the origin, rises to a maximum of 1 at $x=90°$, returns through 0 at $180°$, reaches minimum $-1$ at $270°$, and completes the cycle at $360°$. $y=\\cos x$ has the same shape but starts at its maximum — it is $\\sin x$ shifted $90°$ left. $y=\\tan x$ is different: it has period $180°$, vertical asymptotes at $x=90°,270°$, and its range is all real numbers. All three oscillate forever, which is why real-world models (waves, tides, seasons) use them.",
            figure: {
              kind: "graph",
              x: [-6.5, 6.5],
              y: [-1.6, 1.6],
              series: [
                {
                  kind: "fn",
                  fn: {
                    name: "sin",
                    a: 1,
                    b: 1,
                    c: 0,
                  },
                  label: "$y=\\sin x$",
                },
                {
                  kind: "fn",
                  fn: {
                    name: "cos",
                    a: 1,
                    b: 1,
                    c: 0,
                  },
                  label: "$y=\\cos x$",
                },
              ],
              caption:
                "One full period is $2\\pi$ for both $\\sin$ and $\\cos$.",
            },
          },
          {
            heading: "Reading the graph",
            body: "For $y=\\sin x$ and $y=\\cos x$: period is $360°$ (or $2\\pi$ rad), amplitude is 1 (half the peak-to-peak distance), and range is $[-1,1]$. Key points to memorise for sine: $(0,0),(90,1),(180,0),(270,-1),(360,0)$. These anchor points let you sketch the curve accurately and read off solutions to equations like $\\sin x=k$ directly from the graph.",
          },
        ],
        keyFormulas: [
          { name: "Periods", statement: "sin/cos: $360°$; tan: $180°$" },
          {
            name: "Key points",
            statement: "$\\sin$: $(0,0),(90,1),(180,0),(270,-1),(360,0)$",
          },
        ],
        workedExample: {
          problem: "State period and amplitude of $y=3\\sin(2x)$.",
          solution:
            "Write in standard form $y=a\\sin(bx)$: $a=3$ gives amplitude 3; $b=2$ gives period $\\frac{360°}{2}=180°$. The graph oscillates between $-3$ and $3$ with one full cycle every $180°$.",
          figure: {
            kind: "graph",
            x: [-3.5, 3.5],
            y: [-4.2, 4.2],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "sin",
                  a: 3,
                  b: 2,
                  c: 0,
                },
                label: "$y=3\\sin 2x$",
              },
            ],
            caption:
              "Amplitude $3$, period $\\pi$ — two full cycles in $-\\pi \\le x \\le \\pi$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s4-ba-q17",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The graph shows $y=\\sin x$ for $-2\\pi\\leq x\\leq2\\pi$. Write down the period of the curve.",
          figure: {
            kind: "graph",
            x: [-6.5, 6.5],
            y: [-1.6, 1.6],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "sin",
                  a: 1,
                  b: 1,
                  c: 0,
                },
                label: "$y=\\sin x$",
              },
            ],
            caption: "One full cycle from $0$ to $2\\pi$.",
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2\\pi$" },
              { id: "b", text: "$\\pi$" },
              { id: "c", text: "$\\frac{\\pi}{2}$" },
              { id: "d", text: "$360^\\circ$ only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Period of sine",
                statement:
                  "The period of $y=\\sin x$ is $2\\pi$ radians (or $360^\\circ$).",
              },
            ],
            steps: [
              {
                reasoning:
                  "The pattern repeats every $2\\pi$, so the period is $2\\pi$.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "$2\\pi$",
            commonErrors: ["Reading half a cycle ($\\pi$) as the period."],
          },
        },
        {
          id: "ciam-u3-s4-ba-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The period of $y=\\sin x$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$720°$" },
              { id: "b", text: "$180°$" },
              { id: "c", text: "$90°$" },
              { id: "d", text: "$360°$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Trig period",
                statement: "sin/cos period.",
              },
            ],
            steps: [{ reasoning: "$360°$.", marks: 1, markCode: "A" }],
            finalAnswer: "$360°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The amplitude of $y=4\\cos x$ is…",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amplitude",
                statement: "Coefficient of trig.",
              },
            ],
            steps: [
              { reasoning: "Amplitude = 4.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s4-ba-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Find the period of $y=\\tan(3x)$ in degrees.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period scaling",
                statement: "Divide by $b$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "tan period $180°$; $b=3$ → period $\\frac{180}{3}=60°$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer: $60°$.", marks: 1, markCode: "M" },
              {
                reasoning:
                  "Check: $\\tan(3(x+20°))=\\tan(3x+60°)=\\tan(3x)$ since tan period $180°$ and $3\\times20=60$... verify: period of $y=\\tan(bx)$ is $\\frac{180}{b}$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$60°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Sketch $y=2\\sin x+1$ for $0°\\leq x\\leq360°$, stating max and min values.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Vertical transform",
                statement: "Scale + shift.",
              },
            ],
            steps: [
              {
                reasoning: "Amplitude 2, vertical shift +1 → range $[-1,3]$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Max 3 at $x=90°$; min $-1$ at $x=270°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Passes through $(0,1),(180,1),(360,1)$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Correct sketch shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Max 3, min $-1$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The period of $y=\\tan x$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$180°$" },
              { id: "b", text: "$45°$" },
              { id: "c", text: "$90°$" },
              { id: "d", text: "$360°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Trig period",
                statement: "Tangent period.",
              },
            ],
            steps: [{ reasoning: "$180°$.", marks: 1, markCode: "A" }],
            finalAnswer: "$180°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the period of $y=\\sin(5x)$ in degrees.",
          response: { type: "numeric", parts: [{ label: "a", answer: 72 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period scaling",
                statement: "Divide $360°$ by $b$.",
              },
            ],
            steps: [
              { reasoning: "$\\frac{360}{5}=72°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 72°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$72°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Find the period of $y=\\cos(6x)$ in degrees.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period scaling",
                statement: "Divide by $b$.",
              },
            ],
            steps: [
              { reasoning: "$\\frac{360}{6}=60°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "M" },
              { reasoning: "Final: $60°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$60°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The range of $y=2\\sin x-1$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$[-3,1]$" },
              { id: "b", text: "$[-1,1]$" },
              { id: "c", text: "$[-2,2]$" },
              { id: "d", text: "$[-1,3]$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range",
                statement: "Amplitude plus shift.",
              },
            ],
            steps: [
              {
                reasoning: "$2\\sin x\\in[-2,2]$; minus 1 → $[-3,1]$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$[-3,1]$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the maximum value of $y=4\\cos x+2$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Maximum",
                statement: "Amplitude plus shift.",
              },
            ],
            steps: [
              { reasoning: "Max $=4+2=6$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 6.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6",
          },
        },
        {
          id: "ciam-u3-s4-ba-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the transformation from $y=\\sin x$ to $y=\\sin x+2$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertical shift",
                statement: "Add to y.",
              },
            ],
            steps: [
              {
                reasoning: "Translation up by 2 units.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amplitude and period unchanged.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Vertical translation up 2",
          },
        },
        {
          id: "ciam-u3-s4-ba-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "$y=\\tan x$ has vertical asymptotes at…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$x=0°,180°$" },
              { id: "b", text: "$x=90°,270°$" },
              { id: "c", text: "$x=45°,225°$" },
              { id: "d", text: "No asymptotes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Tangent asymptotes",
                statement: "Where cos=0.",
              },
            ],
            steps: [
              {
                reasoning: "$\\tan x$ undefined when $\\cos x=0$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$x=90°,270°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the period of $y=\\tan(4x)$ in degrees.",
          response: { type: "numeric", parts: [{ label: "a", answer: 45 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period scaling",
                statement: "$180°/b$.",
              },
            ],
            steps: [
              { reasoning: "$\\frac{180}{4}=45°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 45°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$45°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the value of $y=\\cos x$ at $x=0°$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Key point",
                statement: "Cosine starts at max.",
              },
            ],
            steps: [
              { reasoning: "$\\cos0°=1$.", marks: 1, markCode: "M" },
              { reasoning: "Point $(0,1)$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y=1$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The amplitude of $y=-2\\cos x$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "-2" },
              { id: "b", text: "2" },
              { id: "c", text: "1" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amplitude",
                statement: "Absolute value.",
              },
            ],
            steps: [
              { reasoning: "Amplitude $=|-2|=2$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "ciam-u3-s4-ba-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the period of $y=\\cos(3x)$ in degrees.",
          response: { type: "numeric", parts: [{ label: "a", answer: 120 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period scaling",
                statement: "Divide by $b$.",
              },
            ],
            steps: [
              { reasoning: "$\\frac{360}{3}=120°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 120°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$120°$",
          },
        },
        {
          id: "ciam-u3-s4-ba-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which graph has period $90°$?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$y=\\tan(4x)$" },
              { id: "b", text: "$y=\\sin(4x)$" },
              { id: "c", text: "$y=\\sin(2x)$" },
              { id: "d", text: "$y=\\cos(2x)$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "technique", name: "Period", statement: "Compute each." },
            ],
            steps: [
              {
                reasoning: "$y=\\sin(4x)$ period $\\frac{360}{4}=90°$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=\\sin(4x)$",
          },
        },
      ],
    },
    {
      id: "ciam-u3-s4-transforms",
      title: "Transformations of trig graphs",
      skill: "Interpret $y=a\\sin(b(x-c))+d$ transformations.",
      lesson: {
        sections: [
          {
            heading: "The four parameters",
            body: "In $y=a\\sin(b(x-c))+d$ (and similarly for cos/tan): $a$ controls amplitude and vertical stretch (with sign flip if negative); $b$ controls the period, which becomes $\\frac{360°}{b}$ for sin/cos and $\\frac{180°}{b}$ for tan; $c$ shifts the graph horizontally; $d$ shifts it vertically. A positive $c$ moves the graph right. When $b$ multiplies $(x-c)$ rather than just $x$, the shift is still $c$ — be careful not to divide by $b$ again.",
            figure: {
              kind: "table",
              panels: [
                {
                  title: "Reading $y=a\\sin(bx)+d$",
                  columns: ["Parameter", "Effect on $y=a\\sin(bx)+d$"],
                  rows: [
                    ["$a$", "amplitude $=|a|$ (vertical stretch)"],
                    ["$b$", "period $=\\frac{2\\pi}{b}$ (horizontal stretch)"],
                    ["$d$", "vertical shift; midline $y=d$"],
                    ["phase $c$ in $\\sin(b(x-c))$", "horizontal shift by $c$"],
                  ],
                },
              ],
            },
          },
          {
            heading: "Building equations",
            body: "To construct a trig equation from a description: amplitude gives $|a|$, period gives $b=\\frac{360}{\\text{period}}$, a point on the curve fixes $c$ and $d$. For example, amplitude 3, period $120°$, through the origin: $a=3$, $b=\\frac{360}{120}=3$, and since it passes through $(0,0)$ there is no shift → $y=3\\sin(3x)$. Sketching these curves accurately requires plotting the five key points scaled by amplitude and compressed by period.",
          },
        ],
        keyFormulas: [
          { name: "General form", statement: "$y=a\\sin(b(x-c))+d$" },
          {
            name: "Period",
            statement: "$\\frac{360°}{b}$ (sin/cos), $\\frac{180°}{b}$ (tan)",
          },
        ],
        workedExample: {
          problem: "State amplitude, period, shift of $y=4\\cos(3x)-2$.",
          solution:
            "Amplitude $|a|=4$; period $\\frac{360}{3}=120°$; vertical shift $d=-2$ moves the midline to $y=-2$, so range is $[-6,2]$; no horizontal shift ($c=0$). Max value 2 at $x=0$, min $-6$ at $x=60°$.",
          figure: {
            kind: "graph",
            x: [-2.4, 2.4],
            y: [-7.2, 3.2],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "cos",
                  a: 4,
                  b: 3,
                  c: -2,
                },
                label: "$y=4\\cos 3x-2$",
              },
            ],
            caption:
              "Amplitude $4$, period $\\frac{2\\pi}{3}$, midline $y=-2$.",
          },
        },
      },
      questions: [
        {
          id: "ciam-u3-s4-tr-q17",
          difficulty: "core",
          totalMarks: 2,
          stem: "The graph shows $y=2\\cos 2x+1$. Write down the amplitude and the period.",
          figure: {
            kind: "graph",
            x: [-3.5, 3.5],
            y: [-2.2, 4.2],
            series: [
              {
                kind: "fn",
                fn: {
                  name: "cos",
                  a: 2,
                  b: 2,
                  c: 1,
                },
                label: "$y=2\\cos 2x+1$",
              },
            ],
            caption: "Amplitude $2$, midline $y=1$, period $\\pi$.",
          },
          response: {
            type: "numeric",
            parts: [
              { label: "Amplitude", answer: 2 },
              { label: "Period", answer: 3.1416, tolerance: 0.001 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Parameters",
                statement:
                  "For $y=a\\cos(bx)+d$: amplitude $=|a|$, period $=\\frac{2\\pi}{b}$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Amplitude $=|2|=2$; period $=\\frac{2\\pi}{2}=\\pi\\approx3.14$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both values correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Amplitude $2$, period $\\pi$",
            commonErrors: [
              "Using period $=\\frac{2\\pi}{a}$ or forgetting the factor $b=2$.",
            ],
          },
        },
        {
          id: "ciam-u3-s4-tr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In $y=5\\sin(2x)+3$, the amplitude is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "2" },
              { id: "b", text: "5" },
              { id: "c", text: "10" },
              { id: "d", text: "3" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amplitude",
                statement: "Coefficient of sin.",
              },
            ],
            steps: [{ reasoning: "$a=5$.", marks: 1, markCode: "A" }],
            finalAnswer: "5",
          },
        },
        {
          id: "ciam-u3-s4-tr-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "The period of $y=\\cos(4x)$ is…",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Period",
                statement: "$\\frac{360}{b}$.",
              },
            ],
            steps: [
              { reasoning: "$\\frac{360}{4}=90°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$90°$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the transformation from $y=\\sin x$ to $y=\\sin(x-45°)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Phase shift",
                statement: "Horizontal translation.",
              },
            ],
            steps: [
              { reasoning: "Shift right by $45°$.", marks: 1, markCode: "M" },
              {
                reasoning: "Amplitude, period unchanged.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Translation right 45°",
          },
        },
        {
          id: "ciam-u3-s4-tr-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the equation of a sine curve with amplitude 3, period $120°$, passing through origin.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Construct equation",
                statement: "Match parameters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Amplitude 3 → $a=3$; period $120°$ → $b=\\frac{360}{120}=3$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Through origin, no shift → $c=0$, $d=0$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$y=3\\sin(3x)$.", marks: 1, markCode: "M" },
              {
                reasoning: "Verify: at $x=0$, $y=0$. ✓",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$y=3\\sin(3x)$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The period of $y=2\\sin(5x)$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$72°$" },
              { id: "b", text: "$36°$" },
              { id: "c", text: "$360°$" },
              { id: "d", text: "$180°$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "technique", name: "Period", statement: "$360/b$." },
            ],
            steps: [
              { reasoning: "$\\frac{360}{5}=72°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$72°$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Find the amplitude of $y=4\\cos x-1$.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Amplitude",
                statement: "Absolute coefficient.",
              },
            ],
            steps: [
              { reasoning: "Amplitude $=|4|=4$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 4.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "ciam-u3-s4-tr-q7",
          difficulty: "foundation",
          totalMarks: 3,
          stem: "Describe the transformation from $y=\\cos x$ to $y=\\cos(x+30°)$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal shift",
                statement: "Sign determines direction.",
              },
            ],
            steps: [
              {
                reasoning: "$x+30°$ means shift left by $30°$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Amplitude and period unchanged.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Translation left 30°",
          },
        },
        {
          id: "ciam-u3-s4-tr-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In $y=2\\sin(3(x-10°))+1$, the vertical translation is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Right 1" },
              { id: "b", text: "Up 1" },
              { id: "c", text: "Down 1" },
              { id: "d", text: "Left 1" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertical shift",
                statement: "$+d$ moves up.",
              },
            ],
            steps: [{ reasoning: "$d=1$ → up 1.", marks: 1, markCode: "A" }],
            finalAnswer: "Up 1",
          },
        },
        {
          id: "ciam-u3-s4-tr-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "Find the period of $y=\\tan(6x)$ in degrees.",
          response: { type: "numeric", parts: [{ label: "a", answer: 30 }] },
          markscheme: {
            principles: [
              { kind: "technique", name: "Period", statement: "$180/b$." },
            ],
            steps: [
              { reasoning: "$\\frac{180}{6}=30°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 30°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$30°$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q10",
          difficulty: "core",
          totalMarks: 4,
          stem: "State the range of $y=3\\sin x+2$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Range",
                statement: "Amplitude plus shift.",
              },
            ],
            steps: [
              { reasoning: "$3\\sin x\\in[-3,3]$.", marks: 1, markCode: "M" },
              { reasoning: "Add 2 → $[-1,5]$.", marks: 1, markCode: "M" },
              { reasoning: "Range stated.", marks: 1, markCode: "M" },
              { reasoning: "Answer: $[-1,5]$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$[-1,5]$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The period of $y=4\\sin(2x)$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$720°$" },
              { id: "b", text: "$180°$" },
              { id: "c", text: "$90°$" },
              { id: "d", text: "$360°$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "technique", name: "Period", statement: "$360/b$." },
            ],
            steps: [
              { reasoning: "$\\frac{360}{2}=180°$.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$180°$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Find the period of $y=\\cos(8x)$ in degrees.",
          response: { type: "numeric", parts: [{ label: "a", answer: 45 }] },
          markscheme: {
            principles: [
              { kind: "technique", name: "Period", statement: "$360/b$." },
            ],
            steps: [
              { reasoning: "$\\frac{360}{8}=45°$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: 45°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$45°$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q13",
          difficulty: "core",
          totalMarks: 4,
          stem: "Find the equation of a sine curve with amplitude 2, period $90°$, passing through the origin.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Construct equation",
                statement: "Match parameters.",
              },
            ],
            steps: [
              {
                reasoning: "$a=2$; period $90°$ → $b=\\frac{360}{90}=4$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Through origin → $c=d=0$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "$y=2\\sin(4x)$.", marks: 1, markCode: "M" },
              { reasoning: "Answer shown.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$y=2\\sin(4x)$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The horizontal shift of $y=\\sin(2(x-30°))$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Right 30°" },
              { id: "b", text: "Right 60°" },
              { id: "c", text: "Left 30°" },
              { id: "d", text: "Left 60°" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Horizontal shift",
                statement: "$c$ in $(x-c)$.",
              },
            ],
            steps: [
              { reasoning: "$c=30°$ → right 30°.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Right 30°",
          },
        },
        {
          id: "ciam-u3-s4-tr-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the value of $d$ in $y=5\\cos(4x)-3$.",
          response: { type: "numeric", parts: [{ label: "a", answer: -3 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Vertical shift",
                statement: "Constant term.",
              },
            ],
            steps: [
              { reasoning: "$d=-3$.", marks: 1, markCode: "M" },
              { reasoning: "Answer: -3.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "$-3$",
          },
        },
        {
          id: "ciam-u3-s4-tr-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The maximum value of $y=2\\cos(3x)+4$ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "4" },
              { id: "b", text: "8" },
              { id: "c", text: "2" },
              { id: "d", text: "6" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Maximum",
                statement: "Amplitude plus shift.",
              },
            ],
            steps: [{ reasoning: "$2+4=6$.", marks: 1, markCode: "A" }],
            finalAnswer: "6",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciam-u3-s4-graph-notes",
      title: "Trig graphs — notes",
      summary: "Periods, amplitudes, transformations.",
      sections: [
        {
          heading: "Basic",
          body: "sin/cos period $360°$, tan $180°$. Amplitude = coefficient.",
        },
        {
          heading: "Transforms",
          body: "$y=a\\sin(b(x-c))+d$: amplitude $|a|$, period $\\frac{360}{b}$, shift right $c$, up $d$.",
        },
      ],
    },
  ],
};

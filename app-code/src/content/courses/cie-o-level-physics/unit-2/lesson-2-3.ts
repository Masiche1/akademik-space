import type { Lesson } from "../../../types.ts";
import { hydraulicFigure, leverFigure, stabilityFigure } from "../figures.ts";

export const lessonp23: Lesson = {
  id: "olphys-u2-lesson-2-3",
  code: "2-3",
  title: "Moments and Turning Effects",
  goal: "I CAN calculate moments and describe the principle of moments and centre of gravity.",
  standards: ["5054 2.3"],
  vocabulary: [
    {
      term: "Moment",
      definition:
        "Turning effect of force: M = F × d (force × perpendicular distance).",
    },
    { term: "Pivot", definition: "Point about which object turns." },
    { term: "Lever", definition: "Rigid bar pivoted to multiply force." },
    {
      term: "Principle of moments",
      definition:
        "For equilibrium: sum of clockwise moments = sum of anticlockwise.",
    },
    {
      term: "Centre of gravity",
      definition: "Point where weight appears to act.",
    },
    { term: "Stability", definition: "Wide base + low CoG = more stable." },
    {
      term: "Gears",
      definition:
        "Wheels with teeth transmitting rotation; gear ratio = teeth ratio.",
    },
    {
      term: "Hydraulic system",
      definition: "Pressure transmitted through fluid — Pascal's principle.",
    },
  ],
  concepts: [
    {
      id: "olphys-u2-moments",
      title: "Moments and levers",
      skill: "Calculate moments and apply the principle of moments.",
      lesson: {
        sections: [
          {
            heading: "Moment",
            figure: leverFigure({
              leftDist: 2,
              rightDist: 1,
              caption: "Moment = force × perpendicular distance from pivot.",
            }),
            body: "**M = F × d** where d = perpendicular distance from pivot to force line.\n\nUnit: newton-metre (N m). Larger force or larger distance → larger moment.",
          },
          {
            heading: "Principle of moments",
            figure: leverFigure({
              leftDist: 3,
              rightDist: 1.5,
              caption:
                "For balance, anticlockwise moment equals clockwise moment.",
            }),
            body: "For a balanced (equilibrium) object:\n**Σ clockwise moments = Σ anticlockwise moments**\n\nExample: see-saw with 30 N at 2 m left = 60 Nm needs 60 Nm right.",
          },
          {
            heading: "Levers",
            figure: leverFigure({
              leftDist: 4,
              rightDist: 2,
              caption: "A lever multiplies force by the ratio of distances.",
            }),
            body: "Levers multiply force: effort × effort arm = load × load arm.\n- Longer effort arm → less effort needed\n- Examples: crowbar, wheelbarrow, scissors",
          },
        ],
        keyFormulas: [
          { name: "Moment", statement: "$M = Fd$" },
          {
            name: "Equilibrium",
            statement: "$\\sum M_{clockwise} = \\sum M_{anticlockwise}$",
          },
        ],
        workedExample: {
          figure: leverFigure({
            leftDist: 1,
            rightDist: 0.5,
            caption: "M = 10 × 0.5 = 5 N m.",
          }),
          problem: "A force of 10 N acts at 0.5 m from pivot. Find moment.",
          solution: "M = Fd = 10 × 0.5 = 5 N m.",
        },
      },
      questions: [
        {
          id: "olphys-u2-moments-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the moment of a force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force × perpendicular distance" },
              { id: "b", text: "Mass × velocity" },
              { id: "c", text: "Force × mass" },
              { id: "d", text: "Force × time" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moment", statement: "M = Fd." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "M = Fd",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Force × perpendicular distance",
            commonErrors: ["Using parallel distance not perpendicular."],
          },
        },
        {
          id: "olphys-u2-moments-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 20 N force acts at 0.3 m from pivot. Calculate moment.",
          figure: leverFigure({
            leftDist: 1,
            rightDist: 0.3,
            caption: "20 N at 0.3 m from pivot.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moment", statement: "M = Fd." },
            ],
            steps: [
              {
                reasoning: "M = 20 × 0.3.",
                working: "M = 20 \\times 0.3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6 N m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 N m",
            commonErrors: ["Unit error — N m not N."],
          },
        },
        {
          id: "olphys-u2-moments-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A see-saw has 40 N at 1.5 m on one side. What force at 2 m on other side balances it?",
          figure: leverFigure({
            leftDist: 1.5,
            rightDist: 2,
            caption: "Balance the see-saw moments.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "Clockwise = anticlockwise.",
              },
            ],
            steps: [
              {
                reasoning: "Moment left = 40 × 1.5 = 60 Nm.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Need 60 Nm right.", marks: 1, markCode: "M" },
              { reasoning: "F = 60/2 = 30 N.", marks: 1, markCode: "A" },
              { reasoning: "Unit N.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "30 N",
            commonErrors: ["Not equating moments."],
          },
        },
        {
          id: "olphys-u2-moments-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the principle of moments and levers.",
          parts: [
            { label: "a", prompt: "Define moment.", marks: 2 },
            { label: "b", prompt: "State principle of moments.", marks: 3 },
            {
              label: "c",
              prompt: "Explain how levers multiply force.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "M=Fd; balanced when moments equal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "F × perpendicular distance.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "CW = ACW moments.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "For equilibrium.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Effort arm > load arm.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less effort needed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Examples: crowbar.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) F×d (b) CW=ACW (c) longer effort arm→less force",
            commonErrors: ["In (c) saying 'no effort' — reduced effort."],
          },
        },
        {
          id: "olphys-u2-moments-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of a moment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Newton-metre (N m)" },
              { id: "c", text: "Pascal" },
              { id: "d", text: "Joule" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Moment unit",
                statement: "M = Fd → N m.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{N m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Newton-metre (N m)",
            commonErrors: [
              "Confusing with joule — N m and J are dimensionally same but moment uses N m.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 15 N force acts at a perpendicular distance of 0.4 m from a pivot. Calculate the moment.",
          response: {
            type: "numeric",
            parts: [{ label: "moment", answer: 6, unit: "N m" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moment", statement: "M = Fd." },
            ],
            steps: [
              {
                reasoning: "M = 15 × 0.4.",
                working: "M = 15 \\times 0.4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 6 N m.",
                working: "M = 6 \\text{ N m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "6 N m",
            commonErrors: ["Unit N instead of N m."],
          },
        },
        {
          id: "olphys-u2-moments-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the principle of moments.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Principle of moments",
                statement:
                  "For equilibrium, clockwise moments equal anticlockwise moments.",
              },
            ],
            steps: [
              { reasoning: "State principle.", marks: 1, markCode: "M" },
              {
                reasoning: "Mention equilibrium condition.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "For an object in equilibrium, the sum of clockwise moments about a pivot equals the sum of anticlockwise moments.",
            commonErrors: [
              "Omitting that it applies to equilibrium/balanced objects.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which produces the largest moment about a pivot?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "5 N at 2 m" },
              { id: "b", text: "10 N at 0.5 m" },
              { id: "c", text: "20 N at 0.2 m" },
              { id: "d", text: "8 N at 1 m" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = Fd; compute each.",
              },
            ],
            steps: [
              {
                reasoning: "a)5, b)10, c)4, d)8 N m — b largest.",
                working: "M = Fd",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 5 N at 2 m",
            commonErrors: [
              "Choosing biggest force without considering distance.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "A see-saw is balanced with a 50 N child sitting 1 m from the pivot. At what distance on the other side must a 25 N child sit to balance it?",
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 2, unit: "m" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "Clockwise moment = anticlockwise moment.",
              },
            ],
            steps: [
              {
                reasoning: "Moment one side = 50 × 1 = 50 N m.",
                working: "M = 50 \\times 1",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "25 × d = 50.",
                working: "25d = 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "d = 2 m.",
                working: "d = 2 \\text{ m}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2 m",
            commonErrors: [
              "Doubling instead of halving — smaller force needs larger distance.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how a lever makes it easier to lift a heavy load.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Lever",
                statement: "Effort × effort arm = load × load arm.",
              },
            ],
            steps: [
              {
                reasoning: "Lever pivots about a fulcrum.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Effort arm longer than load arm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Smaller effort force produces same moment as larger load.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A lever multiplies force: the effort is applied at a greater distance from the pivot than the load, so a smaller effort creates the same moment needed to lift the larger load.",
            commonErrors: [
              "Saying the lever creates energy — it only redistributes force.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "To increase the moment of a force without changing the force, you should...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Apply it parallel to the bar" },
              { id: "b", text: "Move it closer to the pivot" },
              {
                id: "c",
                text: "Increase the perpendicular distance from the pivot",
              },
              { id: "d", text: "Reduce the force" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = Fd; M increases with d.",
              },
            ],
            steps: [
              {
                reasoning: "M proportional to d.",
                working: "M \\propto d",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Increase the perpendicular distance from the pivot",
            commonErrors: ["Using distance along the bar not perpendicular."],
          },
        },
        {
          id: "olphys-u2-moments-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A wheelbarrow carries a load of 180 N whose centre of mass is 0.5 m from the wheel (pivot). The handles are 1.5 m from the wheel. (a) Calculate the load moment. (b) Calculate the upward force needed on the handles.",
          response: {
            type: "numeric",
            parts: [
              { label: "load moment", answer: 90, unit: "N m" },
              { label: "effort force", answer: 60, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "Effort moment = load moment.",
              },
            ],
            steps: [
              {
                reasoning: "Load moment = 180 × 0.5.",
                working: "M = 180 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 90 N m.",
                working: "M = 90 \\text{ N m}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F × 1.5 = 90.",
                working: "F = \\frac{90}{1.5}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 60 N.",
                working: "F = 60 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 90 N m (b) 60 N",
            commonErrors: [
              "Forgetting the wheelbarrow also has its own weight — ignored here.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a longer spanner makes it easier to loosen a tight nut.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moment",
                statement:
                  "M = Fd — larger d gives larger moment for same force.",
              },
            ],
            steps: [
              {
                reasoning: "Same turning force applied by hand.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Longer spanner = larger perpendicular distance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "M = Fd larger → greater turning effect on nut.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conclude easier to loosen.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A longer spanner increases the perpendicular distance from the pivot (the nut), so the same hand force produces a larger moment and a greater turning effect, making the nut easier to loosen.",
            commonErrors: [
              "Saying the spanner increases the force — it increases the moment.",
            ],
          },
        },
        {
          id: "olphys-u2-moments-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The moment of a force about a pivot depends on...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The mass of the object" },
              { id: "b", text: "The magnitude of the force only" },
              {
                id: "c",
                text: "The perpendicular distance from the pivot only",
              },
              {
                id: "d",
                text: "Both the force and its perpendicular distance from the pivot",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = Fd — depends on both.",
              },
            ],
            steps: [
              {
                reasoning: "M = F×d.",
                working: "M = Fd",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Both the force and its perpendicular distance from the pivot",
            commonErrors: ["Thinking moment depends on mass."],
          },
        },
        {
          id: "olphys-u2-moments-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A light bar pivoted at its centre has a 30 N force applied at 0.8 m on one side (clockwise) and a 20 N force at 1.2 m on the other side (anticlockwise). (a) Calculate the clockwise moment. (b) Calculate the net moment and state whether the bar is balanced.",
          response: {
            type: "numeric",
            parts: [
              { label: "clockwise moment", answer: 24, unit: "N m" },
              { label: "net moment", answer: 0, unit: "N m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "CW = 30×0.8 = 24; ACW = 20×1.2 = 24; balanced.",
              },
            ],
            steps: [
              {
                reasoning: "CW = 30 × 0.8.",
                working: "M_{CW} = 30 \\times 0.8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 24 N m.",
                working: "M_{CW} = 24",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "ACW = 20 × 1.2 = 24 N m; net = 0.",
                working: "24 - 24 = 0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Balanced (equal moments).",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 24 N m (b) net moment = 0 N m — balanced",
            commonErrors: ["Computing only one side and assuming imbalance."],
          },
        },
        {
          id: "olphys-u2-moments-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A uniform metre rule is pivoted at the 50 cm mark. A 2 N weight hangs at the 20 cm mark and a 4 N weight hangs at the 80 cm mark.",
          parts: [
            {
              label: "a",
              prompt: "Calculate the anticlockwise moment (20 cm mark).",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the clockwise moment (80 cm mark).",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State whether the rule is balanced and why.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "M = Fd about pivot; distances: 30 cm = 0.3 m.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Distance = 50−20 = 30 cm = 0.3 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "M = 2 × 0.3 = 0.6 N m.",
                marks: 1,
                markCode: "A",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "Distance = 80−50 = 30 cm = 0.3 m.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "M = 4 × 0.3 = 1.2 N m.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Not balanced — moments unequal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Clockwise moment larger → rotates clockwise.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) 0.6 N m anticlockwise (b) 1.2 N m clockwise (c) not balanced — net 0.6 N m clockwise",
            commonErrors: [
              "Using 20 cm and 80 cm as distances from pivot instead of 30 cm.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u2-centre-gravity",
      title: "Centre of gravity and stability",
      skill: "Describe centre of gravity, stability and hydraulic systems.",
      lesson: {
        sections: [
          {
            heading: "Centre of gravity",
            figure: stabilityFigure({
              caption:
                "Stable when the vertical through the centre of gravity stays within the base.",
            }),
            body: "Point where object's weight appears to act. Regular objects: at geometric centre. Irregular: find by balancing.",
          },
          {
            heading: "Stability",
            figure: stabilityFigure({
              caption:
                "Lower centre of gravity and wider base improve stability.",
            }),
            body: "Object stable when vertical line through CoG falls **within base**.\n- Wider base → more stable\n- Lower CoG → more stable\n- Racing cars: low CoG prevents tipping",
          },
          {
            heading: "Hydraulic systems",
            figure: hydraulicFigure({
              caption: "Pressure is transmitted equally through the fluid.",
            }),
            body: "Pascal's principle: pressure applied to enclosed fluid transmitted equally. F₁/A₁ = F₂/A₂.\n\nUsed in brakes, lifts, jacks — small force on small piston → large force on large piston.",
          },
        ],
        keyFormulas: [
          {
            name: "Hydraulic",
            statement: "$\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}$",
          },
        ],
        workedExample: {
          figure: hydraulicFigure({
            caption: "Equal pressure: F₂ = 50 × (0.01/0.001) = 500 N.",
          }),
          problem:
            "A hydraulic jack has small piston area 0.001 m² and large 0.01 m². Force on small = 50 N. Force on large?",
          solution: "P = F/A equal: F₂ = 50 × (0.01/0.001) = 500 N.",
        },
      },
      questions: [
        {
          id: "olphys-u2-centre-gravity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the centre of gravity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Geometric centre always" },
              { id: "b", text: "Point where weight appears to act" },
              { id: "c", text: "Heaviest point" },
              { id: "d", text: "Middle of object" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CoG",
                statement: "Weight acts here.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{weight point}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Point where weight appears to act",
            commonErrors: ["Only geometric centre for regular shapes."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two factors affecting stability.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stability",
                statement: "Base width and CoG height.",
              },
            ],
            steps: [
              { reasoning: "Wide base.", marks: 1, markCode: "M" },
              { reasoning: "Low CoG.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Width of base (wider = more stable) and height of centre of gravity (lower = more stable).",
            commonErrors: ["Only giving one factor."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a wide-based object is more stable.",
          figure: stabilityFigure({
            caption: "Wide base and low centre of gravity improve stability.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Vertical through CoG stays in base.",
              },
            ],
            steps: [
              {
                reasoning: "Wide base = larger angle before tipping.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "CoG line stays within base longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More force needed to tip.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A wider base means the vertical line through the centre of gravity must move further before it falls outside the base — more force/tilt needed to tip the object.",
            commonErrors: ["Saying 'heavier is stable' — it's base/CoG."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain centre of gravity, stability and hydraulic systems.",
          parts: [
            { label: "a", prompt: "Define CoG.", marks: 2 },
            { label: "b", prompt: "Explain stability factors.", marks: 3 },
            { label: "c", prompt: "Explain hydraulic principle.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CoG/stability/hydraulics",
                statement:
                  "CoG=weight point; stability=base+CoG; Pascal F/A equal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Weight acts here.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Wide base stable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Low CoG stable.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Pressure transmitted equally.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "F₁/A₁=F₂/A₂.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Small force→large force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Applications.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) weight point (b) base+CoG (c) Pascal equal pressure",
            commonErrors: ["In (c) wrong formula direction."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where is the centre of gravity of a uniform rectangular block?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "At the geometric centre" },
              { id: "b", text: "At one corner" },
              { id: "c", text: "At the heaviest point" },
              { id: "d", text: "At the base" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CoG",
                statement: "Regular uniform objects: CoG at geometric centre.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{geometric centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** At the geometric centre",
            commonErrors: [
              "For irregular objects CoG is not at geometric centre.",
            ],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "In a hydraulic system a force of 100 N acts on a piston of area 0.01 m². Calculate the pressure in the fluid.",
          response: {
            type: "numeric",
            parts: [{ label: "pressure", answer: 10000, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pascal",
                statement: "P = F/A transmitted equally.",
              },
            ],
            steps: [
              {
                reasoning: "P = 100/0.01.",
                working: "P = \\frac{100}{0.01}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10000 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "Same everywhere in fluid.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "10000 Pa",
            commonErrors: ["Thinking pressure differs between pistons."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Pascal's principle for hydraulic systems.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pascal",
                statement:
                  "Pressure applied to enclosed fluid is transmitted equally throughout.",
              },
            ],
            steps: [
              { reasoning: "State principle.", marks: 1, markCode: "M" },
              {
                reasoning: "Mention enclosed fluid/equal pressure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pressure applied to an enclosed fluid is transmitted equally to every point in the fluid — so F₁/A₁ = F₂/A₂.",
            commonErrors: ["Confusing with Archimedes' principle."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "An object is most stable when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is very heavy" },
              { id: "b", text: "Its base is narrow and CoG is high" },
              { id: "c", text: "It has a pointed base" },
              { id: "d", text: "Its base is wide and CoG is low" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stability",
                statement: "Wide base + low CoG = stable.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{wide base, low CoG}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Its base is wide and CoG is low",
            commonErrors: ["Thinking heavy always means stable."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "In a hydraulic jack, a force of 40 N on a small piston of area 0.002 m² produces a force on a large piston of area 0.02 m². Calculate the force on the large piston.",
          response: {
            type: "numeric",
            parts: [{ label: "force", answer: 400, unit: "N" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydraulic",
                statement: "F₁/A₁ = F₂/A₂.",
              },
            ],
            steps: [
              {
                reasoning: "P = 40/0.002 = 20000 Pa; F₂ = 20000×0.02.",
                working: "F_2 = \\frac{40}{0.002} \\times 0.02",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Or ratio: 40 × (0.02/0.002).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "400 N",
            commonErrors: ["Inverting the area ratio."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why racing cars are designed to sit low to the ground.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Lower CoG → harder to tip.",
              },
            ],
            steps: [
              {
                reasoning: "Low body lowers centre of gravity.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Vertical line through CoG stays within base longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More stable in corners; less likely to roll over.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A low car has a lower centre of gravity, so the vertical line through the CoG remains within the base even when cornering, making it more stable and less likely to tip.",
            commonErrors: [
              "Saying it reduces friction — it's about stability.",
            ],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A tall stack of boxes tips over more easily than a short one mainly because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its centre of gravity is higher" },
              { id: "b", text: "It is heavier" },
              { id: "c", text: "It has a wider base" },
              { id: "d", text: "It has more boxes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Higher CoG → easier to tip.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{high CoG} \\Rightarrow \\text{unstable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Its centre of gravity is higher",
            commonErrors: ["Thinking weight alone determines stability."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A hydraulic jack has an input piston of area 0.004 m² and an output piston of area 0.08 m². (a) A force of 80 N is applied to the input piston. Calculate the pressure. (b) Calculate the force produced on the output piston.",
          figure: hydraulicFigure({
            caption:
              "Input 80 N on a small piston; pressure is transmitted to the large piston.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "pressure", answer: 20000, unit: "Pa" },
              { label: "output force", answer: 1600, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydraulic",
                statement: "P = F/A equal; F₂ = P×A₂.",
              },
            ],
            steps: [
              {
                reasoning: "P = 80/0.004.",
                working: "P = \\frac{80}{0.004}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 20000 Pa.",
                working: "P = 20000 \\text{ Pa}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "F₂ = 20000 × 0.08.",
                working: "F_2 = 20000 \\times 0.08",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 1600 N.",
                working: "F_2 = 1600 \\text{ N}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 20000 Pa (b) 1600 N",
            commonErrors: [
              "Multiplying force by area ratio instead of dividing.",
            ],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a hydraulic brake in a car works.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pascal",
                statement:
                  "Pressure transmitted equally → force multiplied by area ratio.",
              },
            ],
            steps: [
              {
                reasoning: "Driver pushes small piston with modest force.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pressure transmitted equally through brake fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Large output piston area → much larger force on brake pads.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Pads clamp discs → braking force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The driver's foot pushes a small piston in the master cylinder; Pascal's principle transmits the pressure equally through the brake fluid to larger pistons at the wheels, multiplying the force so the brake pads can clamp the discs with enough force to stop the car.",
            commonErrors: [
              "Saying the fluid is compressed like a solid — it's pressure transmission.",
            ],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An object topples over when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It moves faster" },
              { id: "b", text: "Its weight increases" },
              { id: "c", text: "Its base is wider" },
              {
                id: "d",
                text: "The vertical line through its CoG falls outside its base",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Tipping when CoG line exits base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{CoG line outside base} \\Rightarrow \\text{tips}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The vertical line through its CoG falls outside its base",
            commonErrors: [
              "Thinking it tips when CoG is high regardless of base.",
            ],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A rectangular block has density 800 kg/m³ and volume 0.5 m³. (a) Calculate its mass. (b) Calculate its weight. (g = 10 N/kg)",
          response: {
            type: "numeric",
            parts: [
              { label: "mass", answer: 400, unit: "kg" },
              { label: "weight", answer: 4000, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Density/weight",
                statement: "m = ρV; W = mg.",
              },
            ],
            steps: [
              {
                reasoning: "m = 800 × 0.5.",
                working: "m = \\rho V = 800 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 kg.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 400 × 10.",
                working: "W = mg = 400 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 4000 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 400 kg (b) 4000 N",
            commonErrors: ["Confusing mass with weight units."],
          },
        },
        {
          id: "olphys-u2-centre-gravity-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Consider the centre of gravity, stability and hydraulic systems.",
          parts: [
            { label: "a", prompt: "Define centre of gravity.", marks: 3 },
            {
              label: "b",
              prompt: "Explain two factors that affect stability.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain how a hydraulic system multiplies force, with the formula.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CoG/stability/Pascal",
                statement:
                  "CoG=weight point; wide base+low CoG stable; F/A equal.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Point where weight appears to act.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "For regular objects at geometric centre.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Wide base → more stable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Low CoG → more stable.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both explained.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Pressure equal throughout fluid.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "F₁/A₁ = F₂/A₂; larger A₂ → larger F₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude force multiplication.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) weight point (b) wide base, low CoG (c) Pascal: F/A equal, larger area larger force",
            commonErrors: ["In (c) inverting the ratio."],
          },
        },
        {
          id: "cieolp-u2-centre-gravity-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The figure shows a light bar pivoted at its centre. A 40 N force acts at 2 m on one side. (a) Calculate the moment of the 40 N force. (b) Calculate the force needed at 4 m on the other side to balance it. (c) State the condition for equilibrium.",
          figure: leverFigure({
            leftDist: 2,
            rightDist: 4,
            caption: "Pivoted bar: F₁ = 40 N at d₁ = 2 m; find F₂ at d₂ = 4 m.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moments",
                statement:
                  "$M=Fd$; equilibrium when clockwise moment = anticlockwise moment.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate the applied moment.",
                working: "M = 40 \\times 2 = 80\\ \\text{N m}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Set opposing moment equal to 80 N m.",
                working: "F_2 = \\frac{80}{4} = 20\\ \\text{N}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "State equal and opposite moments about the pivot.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) $80$ N m (b) $20$ N (c) moments balance",
            commonErrors: ["Using force ratio instead of moment ratio."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u2-moments-cog-notes",
      title: "Moments, centre of gravity and hydraulics — revision notes",
      summary:
        "M=Fd, principle of moments, CoG, stability, Pascal's principle.",
      sections: [
        {
          heading: "Key facts",
          body: "Moment=Fd (perpendicular distance). Equilibrium: CW=ACW. CoG=weight point. Stable: wide base+low CoG. Hydraulic: F/A equal.",
        },
        {
          heading: "Exam technique",
          body: "- Use perpendicular distance for moments.\n- Lever: effort arm × effort = load arm × load.\n- Hydraulic: larger area→larger force.",
        },
      ],
    },
  ],
};

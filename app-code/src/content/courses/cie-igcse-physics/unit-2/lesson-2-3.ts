import type { Lesson } from "../../../types.ts";
import { hydraulicFigure, leverFigure, stabilityFigure } from "../figures.ts";

export const lessonp23: Lesson = {
  id: "ciep-u2-lesson-2-3",
  code: "2-3",
  title: "Moments and Turning Effects",
  goal: "I CAN calculate moments and describe the principle of moments and centre of gravity.",
  standards: ["0655 2.3"],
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
      id: "ciep-u2-moments",
      title: "Moments and levers",
      skill: "Calculate moments and apply the principle of moments.",
      lesson: {
        sections: [
          {
            heading: "Moment",
            figure: leverFigure({
              caption:
                "Moment $M = Fd$ — turning effect depends on force AND perpendicular distance.",
            }),
            body: "**M = F × d** where d = perpendicular distance from pivot to force line.\n\nUnit: newton-metre (N m). Larger force or larger distance → larger moment.",
          },
          {
            heading: "Principle of moments",
            figure: leverFigure({
              caption:
                "Balanced lever: anticlockwise moment = clockwise moment, $F_1d_1 = F_2d_2$.",
            }),
            body: "For a balanced (equilibrium) object:\n**Σ clockwise moments = Σ anticlockwise moments**\n\nExample: see-saw with 30 N at 2 m left = 60 Nm needs 60 Nm right.",
          },
          {
            heading: "Levers",
            figure: leverFigure({
              caption:
                "Lever classes: force and load on same side (2nd) or opposite sides (1st/3rd) of the pivot.",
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
          problem: "A force of 10 N acts at 0.5 m from pivot. Find moment.",
          figure: leverFigure({
            caption: "$M = Fd = 10 \\times 0.5 = 5\\ \\text{N m}$",
          }),
          solution: "M = Fd = 10 × 0.5 = 5 N m.",
        },
      },
      questions: [
        {
          id: "ciep-u2-moments-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the moment of a force?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Force × time" },
              { id: "b", text: "Force × perpendicular distance" },
              { id: "c", text: "Force × mass" },
              { id: "d", text: "Mass × velocity" },
            ],
            correctChoiceId: "b",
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
            finalAnswer: "**(b)** Force × perpendicular distance",
            commonErrors: ["Using parallel distance not perpendicular."],
          },
        },
        {
          id: "ciep-u2-moments-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 20 N force acts at 0.3 m from pivot. Calculate moment.",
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
          id: "ciep-u2-moments-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A see-saw has 40 N at 1.5 m on one side. What force at 2 m on other side balances it?",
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
          id: "ciep-u2-moments-q4",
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
          id: "ciep-u2-moments-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of moment is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "J" },
              { id: "b", text: "N" },
              { id: "c", text: "N m" },
              { id: "d", text: "Pa" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Moment unit",
                statement: "Newton-metre (N m).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "M = Fd \\Rightarrow \\text{N m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** N m",
            commonErrors: ["N m is not the same as J in this context."],
          },
        },
        {
          id: "ciep-u2-moments-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 15 N acts at a perpendicular distance of 0.4 m from a pivot. Calculate the moment.",
          response: {
            type: "numeric",
            parts: [{ label: "Moment", answer: 6, unit: "N m" }],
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
              { reasoning: "= 6 N m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "6 N m",
            commonErrors: ["Using N instead of N m."],
          },
        },
        {
          id: "ciep-u2-moments-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "When calculating a moment, the distance $d$ must be measured…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "along the force" },
              { id: "b", text: "from the centre of mass only" },
              { id: "c", text: "in any direction" },
              { id: "d", text: "perpendicular to the force" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = F × perpendicular distance.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "d \\perp F",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** perpendicular to the force",
            commonErrors: ["Using distance along the force line."],
          },
        },
        {
          id: "ciep-u2-moments-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Find the moment of a 25 N force acting at 0.8 m from a pivot. (b) What force at 1.5 m from the pivot produces a moment of 30 N m?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Moment", answer: 20, unit: "N m" },
              { label: "(b) Force", answer: 20, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = Fd; F = M/d.",
              },
            ],
            steps: [
              {
                reasoning: "M = 25 × 0.8.",
                working: "M = 25 \\times 0.8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N m.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 30/1.5.",
                working: "F = \\frac{30}{1.5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 20 N m (b) 20 N",
            commonErrors: ["In (b) multiplying M × d instead of dividing."],
          },
        },
        {
          id: "ciep-u2-moments-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the principle of moments.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement:
                  "For equilibrium, clockwise moments = anticlockwise moments.",
              },
            ],
            steps: [
              {
                reasoning: "State equilibrium condition.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Σ clockwise = Σ anticlockwise.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "For an object in equilibrium, the sum of the clockwise moments about the pivot equals the sum of the anticlockwise moments.",
            commonErrors: ["Forgetting it applies only in equilibrium."],
          },
        },
        {
          id: "ciep-u2-moments-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "On a see-saw, a person sits twice as far from the pivot as their friend. Compared to the friend, the person can weigh…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "twice as much" },
              { id: "b", text: "the same" },
              { id: "c", text: "four times as much" },
              { id: "d", text: "half as much" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "M = Fd — larger d needs smaller F.",
              },
            ],
            steps: [
              {
                reasoning: "Double distance → half force for same moment.",
                working: "2d \\times F = d \\times 2F",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** half as much",
            commonErrors: ["Inverting the relationship."],
          },
        },
        {
          id: "ciep-u2-moments-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A force of 50 N acts at 2 m clockwise from a pivot — find the clockwise moment. (b) What force at 4 m anticlockwise balances it?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Clockwise moment", answer: 100, unit: "N m" },
              { label: "(b) Balancing force", answer: 25, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "CW = ACW; M = Fd.",
              },
            ],
            steps: [
              {
                reasoning: "M = 50 × 2.",
                working: "M = 50 \\times 2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 100 N m.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 100/4.",
                working: "F = \\frac{100}{4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 25 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 100 N m (b) 25 N",
            commonErrors: ["Not equating clockwise and anticlockwise moments."],
          },
        },
        {
          id: "ciep-u2-moments-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A lever makes a force easier to apply because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the load becomes weightless" },
              { id: "b", text: "it removes friction" },
              {
                id: "c",
                text: "a longer effort arm means a smaller effort force is needed",
              },
              { id: "d", text: "it creates energy" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Levers",
                statement: "Effort × effort arm = load × load arm.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "F_{effort} \\times d_{effort} = F_{load} \\times d_{load}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** a longer effort arm means a smaller effort force is needed",
            commonErrors: ["Levers multiply force but not energy."],
          },
        },
        {
          id: "ciep-u2-moments-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how a lever can reduce the force needed to lift a load.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Levers",
                statement: "Longer effort arm → smaller effort.",
              },
            ],
            steps: [
              {
                reasoning: "Pivot placed between load and effort.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Effort arm longer than load arm.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Smaller effort force balances larger load.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "In a lever, the effort is applied at a greater distance from the pivot than the load; since effort × effort arm = load × load arm, the longer effort arm means a smaller effort force is needed to balance the load.",
            commonErrors: [
              "Claiming the lever does work for free — effort moves further.",
            ],
          },
        },
        {
          id: "ciep-u2-moments-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The pivot of a lever is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the heaviest point" },
              { id: "b", text: "where the load sits" },
              { id: "c", text: "the middle of the lever always" },
              { id: "d", text: "the fixed point about which the lever turns" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Pivot",
                statement: "Point about which object turns.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{pivot}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** the fixed point about which the lever turns",
            commonErrors: ["Pivot need not be at the centre."],
          },
        },
        {
          id: "ciep-u2-moments-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A wheelbarrow carries a 60 N load with its centre of mass 0.5 m from the wheel (pivot); the handles are 1.5 m from the wheel.",
          parts: [
            {
              label: "a",
              prompt: "Define moment and state its unit.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the moment of the load about the wheel.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the upward force needed at the handles to balance the load.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Moments",
                statement: "M=Fd; CW=ACW for equilibrium.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Moment = force × perpendicular distance.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Unit N m.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "M = 60 × 0.5.",
                working: "M = 60 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 30 N m.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit N m.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "F × 1.5 = 30.",
                working: "F = \\frac{30}{1.5}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 20 N.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Force less than load — lever advantage.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "(a) F×d, N m (b) 30 N m (c) 20 N",
            commonErrors: ["In (c) using 0.5 m instead of 1.5 m."],
          },
        },
        {
          id: "ciep-u2-moments-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Find the moment of a 60 N force acting at 0.5 m from a pivot. (b) A 45 N force at 2 m produces a moment of 90 N m — what force at 3 m produces the same moment?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Moment", answer: 30, unit: "N m" },
              { label: "(b) Force", answer: 30, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moment",
                statement: "M = Fd; F = M/d.",
              },
            ],
            steps: [
              {
                reasoning: "M = 60 × 0.5.",
                working: "M = 60 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30 N m.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 90/3.",
                working: "F = \\frac{90}{3}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 30 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 30 N m (b) 30 N",
            commonErrors: [
              "Check that (b)'s given moment is consistent: 45 × 2 = 90 ✓.",
            ],
          },
        },
      ],
    },
    {
      id: "ciep-u2-centre-gravity",
      title: "Centre of gravity and stability",
      skill: "Describe centre of gravity, stability and hydraulic systems.",
      lesson: {
        sections: [
          {
            heading: "Centre of gravity",
            figure: stabilityFigure({
              caption:
                "The centre of gravity (CG) is the point where weight effectively acts.",
            }),
            body: "Point where object's weight appears to act. Regular objects: at geometric centre. Irregular: find by balancing.",
          },
          {
            heading: "Stability",
            figure: stabilityFigure({
              caption:
                "An object topples when the vertical through the CG falls outside its base.",
            }),
            body: "Object stable when vertical line through CoG falls **within base**.\n- Wider base → more stable\n- Lower CoG → more stable\n- Racing cars: low CoG prevents tipping",
          },
          {
            heading: "Hydraulic systems",
            figure: hydraulicFigure(),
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
          problem:
            "A hydraulic jack has small piston area 0.001 m² and large 0.01 m². Force on small = 50 N. Force on large?",
          figure: hydraulicFigure({
            caption:
              "$P = F_1/A_1 = F_2/A_2$ — force is multiplied by the area ratio.",
          }),
          solution: "P = F/A equal: F₂ = 50 × (0.01/0.001) = 500 N.",
        },
      },
      questions: [
        {
          id: "ciep-u2-centre-gravity-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the centre of gravity?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Point where weight appears to act" },
              { id: "b", text: "Geometric centre always" },
              { id: "c", text: "Middle of object" },
              { id: "d", text: "Heaviest point" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Point where weight appears to act",
            commonErrors: ["Only geometric centre for regular shapes."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q2",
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
          id: "ciep-u2-centre-gravity-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a wide-based object is more stable.",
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
          id: "ciep-u2-centre-gravity-q4",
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
          id: "ciep-u2-centre-gravity-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The centre of gravity of a regular, uniform object is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "outside the object" },
              { id: "b", text: "at its geometric centre" },
              { id: "c", text: "at one end" },
              { id: "d", text: "at the heaviest point" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CoG",
                statement: "Regular objects: geometric centre.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{regular} \\Rightarrow \\text{centre}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** at its geometric centre",
            commonErrors: ["Only true for uniform regular shapes."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a hydraulic system, a force of 40 N acts on a piston of area 0.002 m². Calculate the pressure transmitted through the fluid.",
          response: {
            type: "numeric",
            parts: [{ label: "Pressure", answer: 20000, unit: "Pa" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pascal",
                statement: "P = F/A — transmitted equally.",
              },
            ],
            steps: [
              {
                reasoning: "P = 40/0.002.",
                working: "P = \\frac{40}{0.002}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20,000 Pa.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20,000 Pa",
            commonErrors: ["Decimal division errors."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "An object is stable (will not tip) when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "its base is narrow" },
              { id: "b", text: "it is very heavy" },
              {
                id: "c",
                text: "the vertical line through its CoG falls within its base",
              },
              { id: "d", text: "its centre of gravity is as high as possible" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Vertical through CoG must stay within base.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CoG line within base}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** the vertical line through its CoG falls within its base",
            commonErrors: ["High CoG makes objects LESS stable."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A hydraulic jack has pistons of area 0.001 m² and 0.01 m²; a force of 30 N on the small piston produces pressure P. Find the force on the large piston. (b) What force on an area of 0.01 m² produces a pressure of 5000 Pa?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Force on large piston", answer: 300, unit: "N" },
              { label: "(b) Force", answer: 50, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydraulic",
                statement: "F₁/A₁ = F₂/A₂; F = PA.",
              },
            ],
            steps: [
              {
                reasoning: "F₂ = 30 × (0.01/0.001).",
                working: "F_2 = 30 \\times \\frac{0.01}{0.001}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 300 N.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 5000 × 0.01.",
                working: "F = 5000 \\times 0.01",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 50 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 300 N (b) 50 N",
            commonErrors: ["In (a) inverting the area ratio."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "State two ways to make an object more stable.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Wider base; lower CoG.",
              },
            ],
            steps: [
              { reasoning: "Widen the base.", marks: 1, markCode: "M" },
              {
                reasoning: "Lower the centre of gravity.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Two valid ways stated.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increase the width of the base, and/or lower the centre of gravity (e.g. keep heavy items low).",
            commonErrors: ["Raising the CoG — that reduces stability."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Racing cars have a very low centre of gravity mainly to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "improve fuel efficiency only" },
              { id: "b", text: "reduce the chance of tipping over on bends" },
              { id: "c", text: "reduce their weight" },
              { id: "d", text: "increase their speed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Stability",
                statement: "Low CoG → harder to tip.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{low CoG} \\Rightarrow \\text{stable}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** reduce the chance of tipping over on bends",
            commonErrors: ["Low CoG affects stability not weight."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A force of 100 N acts on a piston of area 0.01 m² in a hydraulic system — find the pressure. (b) Find the force produced on a piston of area 0.05 m² by the same pressure.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pressure", answer: 10000, unit: "Pa" },
              { label: "(b) Force", answer: 500, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydraulic",
                statement: "P = F/A; F = PA.",
              },
            ],
            steps: [
              {
                reasoning: "P = 100/0.01.",
                working: "P = \\frac{100}{0.01}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10,000 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 10,000 × 0.05.",
                working: "F = 10000 \\times 0.05",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 10,000 Pa (b) 500 N",
            commonErrors: ["Larger piston → larger force output."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Hydraulic brakes in cars work because…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "pressure applied to fluid is transmitted equally to all parts",
              },
              { id: "b", text: "fluid compresses easily" },
              { id: "c", text: "air pressure pushes the brakes" },
              { id: "d", text: "the brake fluid is very heavy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pascal",
                statement:
                  "Pressure transmitted equally through enclosed fluid.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P_{transmitted} = P_{applied}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** pressure applied to fluid is transmitted equally to all parts",
            commonErrors: ["Pascal's principle is about pressure not force."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain Pascal's principle and how a hydraulic lift uses it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pascal",
                statement: "Pressure transmitted equally; F₁/A₁ = F₂/A₂.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure applied to enclosed fluid transmitted equally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Small force on small piston → pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Same pressure on large piston → larger force.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Pascal's principle states that pressure applied to an enclosed fluid is transmitted equally throughout. In a lift, a small force on a small-area piston creates pressure that acts on a large-area piston, producing a much larger force.",
            commonErrors: ["Saying force is transmitted — pressure is."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The centre of gravity of an irregular object can be found by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "weighing it" },
              { id: "b", text: "measuring its height" },
              { id: "c", text: "balancing it on a point" },
              { id: "d", text: "measuring its volume" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CoG",
                statement: "Irregular objects: find by balancing.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{balance point} = \\text{CoG}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** balancing it on a point",
            commonErrors: ["Geometric centre only works for regular shapes."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A tall bookcase is loaded with heavy books on the top shelf.",
          parts: [
            { label: "a", prompt: "Define centre of gravity.", marks: 2 },
            {
              label: "b",
              prompt:
                "Explain why this bookcase is less stable than if books were on the bottom.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how a hydraulic car jack multiplies force.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "CoG/hydraulics",
                statement:
                  "CoG=weight point; high CoG less stable; Pascal F/A.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Point where weight appears to act.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Heavy books raise CoG.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Higher CoG → easier to tip.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Vertical line exits base sooner.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Small piston force → pressure.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Pressure transmitted equally.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Large piston → larger force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "F₁/A₁ = F₂/A₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) weight point (b) high CoG → tips easily (c) Pascal equal pressure, area ratio",
            commonErrors: [
              "In (b) saying mass changes — position changes CoG.",
            ],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A force of 25 N acts on a piston of area 0.002 m² — find the pressure. (b) Find the force on a piston of area 0.008 m² at the same pressure.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Pressure", answer: 12500, unit: "Pa" },
              { label: "(b) Force", answer: 100, unit: "N" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Hydraulic",
                statement: "P = F/A; F = PA.",
              },
            ],
            steps: [
              {
                reasoning: "P = 25/0.002.",
                working: "P = \\frac{25}{0.002}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 12,500 Pa.", marks: 1, markCode: "A" },
              {
                reasoning: "F = 12,500 × 0.008.",
                working: "F = 12500 \\times 0.008",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 100 N.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 12,500 Pa (b) 100 N",
            commonErrors: ["Area ratio: 0.008/0.002 = 4 → force ×4 = 100 N ✓."],
          },
        },
        {
          id: "ciep-u2-centre-gravity-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The lever diagram shows a plank balanced on a pivot. A 60 N load acts 0.8 m to the left of the pivot and a force $F$ acts 2.4 m to the right. (a) State the principle of moments. (b) Calculate $F$ for the plank to be balanced. (c) Explain what would happen if the load were moved closer to the pivot while $F$ stayed the same.",
          figure: leverFigure({
            pivotX: 0,
            leftDist: 3.2,
            rightDist: 1.6,
            caption:
              "Distances in the diagram are proportional to the real lever arms.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Principle of moments",
                statement:
                  "For equilibrium: anticlockwise moments = clockwise moments.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Moments balance about the pivot: $F_1d_1 = F_2d_2$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$60 \\times 0.8 = F \\times 2.4$ → $F = 48/2.4$.",
                working: "60 \\times 0.8 = F \\times 2.4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 N.", marks: 1, markCode: "A" },
              {
                reasoning:
                  "Moving the load closer reduces its moment → anticlockwise moment decreases → plank tips clockwise (right side goes down).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) clockwise moment = anticlockwise moment (b) 20 N (c) plank rotates clockwise — load's moment too small to balance",
            commonErrors: [
              "Using the wrong lever arm; forgetting moments balance only when forces are on opposite sides.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u2-moments-cog-notes",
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

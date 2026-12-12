import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  forceDiagram,
  pendulumFigure,
  processFigure,
  vectorFigure,
} from "../figures.ts";

export const lessonp32: Lesson = {
  id: "ciep-u3-lesson-3-2",
  code: "3-2",
  title: "Kinetic and Potential Energy",
  goal: "I CAN calculate kinetic and potential energy and apply conservation of energy.",
  standards: ["0655 3.2"],
  vocabulary: [
    { term: "Kinetic energy (KE)", definition: "Energy of motion: KE = ½mv²." },
    {
      term: "Gravitational PE (GPE)",
      definition: "Energy from height: GPE = mgh.",
    },
    {
      term: "Elastic PE",
      definition: "Energy stored in stretched/compressed objects (springs).",
    },
    {
      term: "Conservation of energy",
      definition: "Energy cannot be created/destroyed — only transferred.",
    },
    { term: "g", definition: "9.8 m/s² — gravitational field strength." },
    { term: "h", definition: "Height above reference point (m)." },
    { term: "Work done", definition: "Energy transferred by force: W = Fd." },
    { term: "Power", definition: "Rate of energy transfer: P = W/t = E/t." },
  ],
  concepts: [
    {
      id: "ciep-u3-ke-gpe",
      title: "KE and GPE calculations",
      skill: "Calculate kinetic and gravitational potential energy.",
      lesson: {
        sections: [
          {
            heading: "Kinetic energy",
            figure: vectorFigure({
              vectors: [{ label: "$v$ — KE grows with $v^2$", deg: 0, len: 3 }],
              caption:
                "$KE = \\frac12 mv^2$ — doubling speed quadruples kinetic energy.",
            }),
            body: "**KE = ½mv²** — depends on mass and speed squared.\n\n- Faster → much more KE (v²)\n- Units: joules (J)\n- Car at 30 m/s has 4× KE of car at 15 m/s (same mass)",
          },
          {
            heading: "Gravitational PE",
            figure: forceDiagram({
              body: { w: 1.6, h: 1.2, label: "mass $m$ at height $h$" },
              forces: [{ label: "$W = mg$", deg: -90, len: 2.4 }],
              caption:
                "$GPE = mgh$ — energy stored by position in Earth's gravitational field.",
            }),
            body: "**GPE = mgh** — depends on mass, g and height.\n\n- Higher → more GPE\n- Units: joules (J)\n- Reference point arbitrary — usually ground",
          },
          {
            heading: "Energy transfers",
            figure: processFigure(
              [
                {
                  title: "GPE lost",
                  subtitle: "$mgh$ as object falls",
                  icon: "arrow-right",
                },
                {
                  title: "KE gained",
                  subtitle: "$\\frac12 mv^2$",
                  icon: "zap",
                },
                {
                  title: "Thermal + sound",
                  subtitle: "small losses to surroundings",
                  icon: "thermometer",
                },
              ],
              {
                caption: "Energy transfers between stores; total is conserved.",
              },
            ),
            body: "Object falling: GPE → KE (speed increases). Object thrown up: KE → GPE (slows). At top of throw: all GPE, zero KE momentarily.",
          },
        ],
        keyFormulas: [
          { name: "Kinetic energy", statement: "$KE = \\tfrac{1}{2}mv^2$" },
          { name: "Gravitational PE", statement: "$GPE = mgh$" },
        ],
        workedExample: {
          problem: "Calculate KE of 1000 kg car at 20 m/s.",
          figure: vectorFigure({
            vectors: [
              {
                label: "$v = 20\\ \\text{m/s}$, $m = 1000$ kg",
                deg: 0,
                len: 3,
              },
            ],
            caption: "$KE = \\frac12 mv^2$.",
          }),
          solution: "KE = ½ × 1000 × 20² = ½ × 1000 × 400 = 200,000 J.",
        },
      },
      questions: [
        {
          id: "ciep-u3-ke-gpe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mv²" },
              { id: "b", text: "mgh" },
              { id: "c", text: "½mv²" },
              { id: "d", text: "mv" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "KE = \\frac{1}{2}mv^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** ½mv²",
            commonErrors: ["Missing ½ factor."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate GPE of 2 kg mass at 5 m height. (g=9.8)",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "GPE", statement: "GPE = mgh." },
            ],
            steps: [
              {
                reasoning: "GPE = 2 × 9.8 × 5.",
                working: "2 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 98 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "98 J",
            commonErrors: ["Using g=10 without noting."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate KE of 500 kg mass moving at 10 m/s.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              { reasoning: "KE = ½ × 500 × 10².", marks: 1, markCode: "M" },
              { reasoning: "= ½ × 500 × 100.", marks: 1, markCode: "M" },
              { reasoning: "= 25,000 J.", marks: 1, markCode: "A" },
              { reasoning: "Unit J.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "25,000 J (25 kJ)",
            commonErrors: ["Not squaring v."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Calculate and compare KE and GPE.",
          parts: [
            { label: "a", prompt: "KE of 1000 kg at 30 m/s.", marks: 3 },
            { label: "b", prompt: "GPE of 1000 kg at 10 m.", marks: 3 },
            { label: "c", prompt: "Which is larger and why?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "KE=½mv²; GPE=mgh.",
              },
            ],
            steps: [
              { part: "a", reasoning: "½×1000×900.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "= 450,000 J.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "b", reasoning: "1000×9.8×10.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "= 98,000 J.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "c", reasoning: "KE larger.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "v² makes KE grow fast.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 450 kJ (b) 98 kJ (c) KE larger—v² effect",
            commonErrors: ["In (c) not comparing magnitudes."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for gravitational potential energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$mgh$" },
              { id: "b", text: "$mv$" },
              { id: "c", text: "$Fd$" },
              { id: "d", text: "$\\tfrac{1}{2}mv^2$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "GPE", statement: "GPE = mgh." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE = mgh",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $mgh$",
            commonErrors: ["½mv² is kinetic energy."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the kinetic energy of a 4 kg mass moving at 3 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "KE", answer: 18, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              {
                reasoning: "KE = ½ × 4 × 3².",
                working: "KE = \\tfrac{1}{2} \\times 4 \\times 9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 18 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "18 J",
            commonErrors: ["Forgetting to square v or the ½."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "If the speed of an object doubles, its kinetic energy becomes…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "four times as large" },
              { id: "b", text: "half as large" },
              { id: "c", text: "twice as large" },
              { id: "d", text: "unchanged" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE ∝ v²." },
            ],
            steps: [
              {
                reasoning: "v → 2v gives v² → 4v².",
                working: "\\frac{1}{2}m(2v)^2 = 4 \\times \\frac{1}{2}mv^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** four times as large",
            commonErrors: ["KE depends on v² not v."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the GPE of a 3 kg mass at a height of 4 m (g = 9.8 N/kg). (b) Calculate the KE of a 2 kg mass moving at 5 m/s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) GPE", answer: 117.6, unit: "J" },
              { label: "(b) KE", answer: 25, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "GPE/KE",
                statement: "GPE = mgh; KE = ½mv².",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 3 × 9.8 × 4.",
                working: "GPE = 3 \\times 9.8 \\times 4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 117.6 J.", marks: 1, markCode: "A" },
              {
                reasoning: "KE = ½ × 2 × 25.",
                working: "KE = \\tfrac{1}{2} \\times 2 \\times 5^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 25 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 117.6 J (b) 25 J",
            commonErrors: ["Squaring errors in (b)."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the energy transfer as an object falls from a height.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfer",
                statement: "GPE → KE as object falls.",
              },
            ],
            steps: [
              {
                reasoning: "GPE decreases as height decreases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "KE increases as speed increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total mechanical energy constant (no air resistance).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "As the object falls, its height and hence GPE decrease, while its speed and hence KE increase — energy is transferred from the gravitational potential energy store to the kinetic energy store.",
            commonErrors: ["Saying energy is destroyed — it transfers."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "At the highest point of a vertically thrown ball's flight, its kinetic energy is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "equal to its GPE" },
              { id: "b", text: "maximum" },
              { id: "c", text: "infinite" },
              { id: "d", text: "zero" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy",
                statement: "At top: v = 0 → KE = 0; all energy is GPE.",
              },
            ],
            steps: [
              {
                reasoning: "v = 0 at top → KE = ½mv² = 0.",
                working: "v = 0 \\Rightarrow KE = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** zero",
            commonErrors: [
              "Forgetting velocity is momentarily zero at the top.",
            ],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the KE of a 1000 kg car moving at 10 m/s. (b) Calculate the GPE of the same car at a height of 5 m (g = 9.8 N/kg).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) KE", answer: 50000, unit: "J" },
              { label: "(b) GPE", answer: 49000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "KE = ½mv²; GPE = mgh.",
              },
            ],
            steps: [
              {
                reasoning: "KE = ½ × 1000 × 100.",
                working: "KE = \\tfrac{1}{2} \\times 1000 \\times 10^2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 50,000 J.", marks: 1, markCode: "A" },
              {
                reasoning: "GPE = 1000 × 9.8 × 5.",
                working: "GPE = 1000 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 49,000 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 50,000 J (b) 49,000 J",
            commonErrors: ["Not squaring v in (a)."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Two objects have the same mass, but one moves at twice the speed of the other. Its kinetic energy is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "four times as great" },
              { id: "b", text: "twice as great" },
              { id: "c", text: "the same" },
              { id: "d", text: "half as great" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE ∝ v²." },
            ],
            steps: [
              {
                reasoning: "v doubled → v² quadrupled.",
                working: "(2v)^2 = 4v^2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** four times as great",
            commonErrors: ["KE scales with v²."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why kinetic energy depends on the square of velocity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "KE",
                statement: "KE = work done accelerating mass → ½mv².",
              },
            ],
            steps: [
              {
                reasoning: "KE equals work done to reach speed v.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Work = force × distance; distance grows with v.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Result: KE = ½mv² — quadratic in v.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Kinetic energy is the work done to accelerate the mass to speed v; combining F = ma with s = ½at² gives KE = ½mv², so energy grows with the square of velocity — doubling speed quadruples KE.",
            commonErrors: [
              "Saying it's just a formula — explain the v² dependence.",
            ],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of energy is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "joule" },
              { id: "b", text: "pascal" },
              { id: "c", text: "newton" },
              { id: "d", text: "watt" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy unit",
                statement: "Joule (J).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "1\\ \\text{J} = 1\\ \\text{N m}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** joule",
            commonErrors: ["Watt is power."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 0.5 kg ball is thrown vertically upwards and reaches a maximum height of 5 m (g = 9.8 N/kg, ignore air resistance).",
          parts: [
            {
              label: "a",
              prompt: "State the formulas for KE and GPE.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Calculate the GPE at the maximum height.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Calculate the KE just after the throw and the launch speed.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "KE=½mv²; GPE=mgh; at top KE=0.",
              },
            ],
            steps: [
              { part: "a", reasoning: "KE = ½mv².", marks: 1, markCode: "M" },
              { part: "a", reasoning: "GPE = mgh.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "GPE = 0.5 × 9.8 × 5.",
                working: "GPE = 0.5 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 24.5 J.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit J.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "At launch all GPE→KE = 24.5 J.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "½mv² = 24.5 → v² = 98.",
                working: "v^2 = \\frac{2 \\times 24.5}{0.5}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "v ≈ 9.9 m/s.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Units consistent.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) KE=½mv², GPE=mgh (b) 24.5 J (c) KE=24.5 J, v≈9.9 m/s",
            commonErrors: ["In (c) forgetting KE at launch equals GPE at top."],
          },
        },
        {
          id: "ciep-u3-ke-gpe-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A 2 kg object has KE = 64 J — find its speed. (b) A 5 kg mass has GPE = 98 J — find its height (g = 9.8 N/kg).",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Speed", answer: 8, unit: "m/s" },
              { label: "(b) Height", answer: 2, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "v = √(2KE/m); h = GPE/mg.",
              },
            ],
            steps: [
              {
                reasoning: "v² = 2×64/2 = 64.",
                working: "v = \\sqrt{\\frac{2 \\times 64}{2}}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 8 m/s.", marks: 1, markCode: "A" },
              {
                reasoning: "h = 98/(5×9.8).",
                working: "h = \\frac{98}{5 \\times 9.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 2 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 8 m/s (b) 2 m",
            commonErrors: ["Forgetting to square-root in (a)."],
          },
        },
      ],
    },
    {
      id: "ciep-u3-energy-conservation",
      title: "Energy conservation and transfers",
      skill:
        "Apply conservation of energy to falling objects and energy transfers.",
      lesson: {
        sections: [
          {
            heading: "Conservation",
            figure: processFigure(
              [
                {
                  title: "Before",
                  subtitle: "GPE = $mgh$, KE ≈ 0",
                  icon: "arrow-right",
                },
                {
                  title: "During fall",
                  subtitle: "GPE → KE continuously",
                  icon: "repeat",
                },
                {
                  title: "At ground",
                  subtitle: "GPE = 0, KE = $mgh$ (ideal)",
                  icon: "check-circle",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "In the absence of air resistance, $mgh = \\frac12 mv^2$ exactly.",
              },
            ),
            body: "Total energy stays constant — only transfers between stores.\n\nFalling object: GPE decreases as KE increases (ignoring air resistance).\n\nAt any point: KE + GPE = constant (mechanical energy).",
          },
          {
            heading: "Energy stores and transfers",
            figure: acctTable(
              ["Store", "Examples"],
              [
                ["kinetic", "moving objects"],
                ["gravitational PE", "lifted masses"],
                ["elastic PE", "stretched springs"],
                ["thermal", "hot objects"],
                ["chemical", "fuels, food"],
                ["nuclear", "radioactive materials"],
              ],
              {
                caption:
                  "Energy moves between stores via transfers (mechanical work, heating, radiation…).",
              },
            ),
            body: "Stores: kinetic, gravitational PE, elastic, thermal, chemical, nuclear, sound, electrical.\n\nTransfers: mechanical work, heating, electrical current, radiation.",
          },
          {
            heading: "Efficiency",
            figure: pendulumFigure({
              caption:
                "Real systems lose energy to heat/sound — efficiency < 100%.",
            }),
            body: "Not all energy becomes useful — some dissipated as waste heat/sound. Efficiency = useful output/total input × 100%.",
          },
        ],
        keyFormulas: [
          { name: "KE+GPE", statement: "$KE + GPE = \\text{constant}$" },
          {
            name: "Efficiency",
            statement:
              "$\\eta = \\dfrac{\\text{useful output}}{\\text{total input}} \\times 100\\%$",
          },
        ],
        workedExample: {
          problem:
            "A 2 kg mass falls from 10 m. Find speed at ground (g=9.8, ignore air).",
          figure: forceDiagram({
            body: { w: 1.6, h: 1.2, label: "$m = 2$ kg, $h = 10$ m" },
            forces: [{ label: "$W = mg$", deg: -90, len: 2.4 }],
            caption: "GPE lost = KE gained: $mgh = \\frac12 mv^2$.",
          }),
          solution:
            "GPE lost = mgh = 2×9.8×10 = 196 J = KE gained. ½mv²=196 → v²=196 → v=14 m/s.",
        },
      },
      questions: [
        {
          id: "ciep-u3-energy-conservation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to GPE as an object falls?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays same" },
              { id: "b", text: "Increases" },
              { id: "c", text: "Decreases, converting to KE" },
              { id: "d", text: "Becomes zero instantly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "GPE→KE on falling.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE \\downarrow \\to KE \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Decreases, converting to KE",
            commonErrors: ["Energy destroyed — it transfers."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the law of conservation of energy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation",
                statement: "Energy not created/destroyed.",
              },
            ],
            steps: [
              { reasoning: "State law.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Energy cannot be created or destroyed — it can only be transferred from one store to another or dissipated.",
            commonErrors: ["Saying 'used up' — transferred."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1 kg mass falls from 20 m. Find KE at ground. (g=9.8)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement: "KE = GPE lost = mgh.",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 1 × 9.8 × 20 = 196 J.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "KE at bottom = 196 J.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit J.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "196 J",
            commonErrors: ["Including initial KE — starts from rest."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain energy transfers in a falling object.",
          parts: [
            { label: "a", prompt: "Describe GPE→KE transfer.", marks: 3 },
            { label: "b", prompt: "State conservation principle.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why real objects differ.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy",
                statement: "GPE→KE; conserved; air resistance dissipates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE decreases as falls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "KE increases as speeds up.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Total constant.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Energy conserved.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Transfers only.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Air resistance→heat/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not all GPE→KE.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Lower final speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) GPE→KE (b) conserved (c) air resistance dissipates",
            commonErrors: ["In (c) ignoring air resistance."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The total energy of a system…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "depends on the speed" },
              { id: "b", text: "is always decreasing" },
              { id: "c", text: "is always increasing" },
              { id: "d", text: "stays constant — it is only transferred" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation",
                statement: "Energy is conserved — transfers only.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_{total} = \\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** stays constant — it is only transferred",
            commonErrors: ["Energy is not 'used up'."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 3 kg mass falls from rest through a height of 5 m (g = 9.8 N/kg). Calculate the kinetic energy just before it lands, assuming no air resistance.",
          response: {
            type: "numeric",
            parts: [{ label: "KE", answer: 147, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "KE at bottom = GPE lost = mgh.",
              },
            ],
            steps: [
              {
                reasoning: "KE = 3 × 9.8 × 5.",
                working: "KE = 3 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 147 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "147 J",
            commonErrors: ["Adding initial KE — object starts from rest."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "As an object falls freely, the sum of its kinetic and gravitational potential energies…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "increases" },
              { id: "b", text: "stays constant" },
              { id: "c", text: "decreases" },
              { id: "d", text: "becomes zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Mechanical energy",
                statement: "KE + GPE = constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "KE + GPE = \\text{constant}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** stays constant",
            commonErrors: ["Each energy changes but the sum is constant."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A 1 kg mass falls from rest through 10 m (g = 9.8 N/kg) — find the KE gained. (b) Find its speed just before landing.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) KE gained", answer: 98, unit: "J" },
              { label: "(b) Speed", answer: 14, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "KE = mgh; v = √(2gh).",
              },
            ],
            steps: [
              {
                reasoning: "KE = 1 × 9.8 × 10.",
                working: "KE = 9.8 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 98 J.", marks: 1, markCode: "A" },
              {
                reasoning: "½v² = 98 → v² = 196.",
                working: "v = \\sqrt{2 \\times 9.8 \\times 10}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 14 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 98 J (b) 14 m/s",
            commonErrors: ["Forgetting to square-root v²."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Name four energy stores and give an example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy stores",
                statement:
                  "Kinetic, GPE, elastic, thermal, chemical, nuclear, sound, electrical.",
              },
            ],
            steps: [
              { reasoning: "Any four stores named.", marks: 1, markCode: "M" },
              { reasoning: "Examples for each.", marks: 1, markCode: "M" },
              { reasoning: "Complete list.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "e.g. kinetic (moving car), gravitational PE (book on shelf), elastic (stretched spring), thermal (hot drink), chemical (food/fuel), nuclear (atomic nuclei).",
            commonErrors: ["Confusing stores with transfers."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A real falling object (with air resistance) hits the ground slower than predicted by energy conservation because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "gravity is weaker in air" },
              {
                id: "b",
                text: "some GPE is transferred to thermal energy and sound",
              },
              { id: "c", text: "mass is lost" },
              { id: "d", text: "KE is destroyed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissipation",
                statement: "Air resistance transfers energy to thermal/sound.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_{useful} < E_{total}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** some GPE is transferred to thermal energy and sound",
            commonErrors: ["Energy is conserved — some goes to heat/sound."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the GPE of a 2 kg mass at a height of 10 m (g = 9.8 N/kg). (b) Find its speed just before hitting the ground assuming no air resistance.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) GPE", answer: 196, unit: "J" },
              { label: "(b) Speed", answer: 14, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "GPE lost = KE gained = ½mv².",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 2 × 9.8 × 10.",
                working: "GPE = 2 \\times 9.8 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 196 J.", marks: 1, markCode: "A" },
              {
                reasoning: "½×2×v² = 196 → v² = 196.",
                working: "v^2 = \\frac{2 \\times 196}{2}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v = 14 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 196 J (b) 14 m/s",
            commonErrors: [
              "Using GPE = mgh wrong or v² = KE/m forgetting factor 2.",
            ],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When a ball bounces on the ground and comes back up lower than before, energy has been…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "destroyed" },
              { id: "b", text: "created" },
              {
                id: "c",
                text: "transferred to thermal energy and sound in the surroundings",
              },
              { id: "d", text: "converted to mass" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissipation",
                statement: "Energy transfers to surroundings as heat/sound.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_{mech} \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** transferred to thermal energy and sound in the surroundings",
            commonErrors: ["Energy is conserved, not destroyed."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a feather and a stone dropped from the same height in air do not land together, even though energy is conserved.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Air resistance",
                statement: "Drag transfers energy away from KE.",
              },
            ],
            steps: [
              {
                reasoning: "Air resistance does work on both.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Feather: large surface, small weight → drag significant early.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Energy goes to thermal/sound → less KE → lower speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Air resistance does negative work on the falling objects, transferring some GPE to thermal energy and sound instead of KE. The feather has a large surface area relative to its weight, so a greater fraction of its energy is dissipated and it reaches a lower terminal velocity.",
            commonErrors: [
              "Saying energy is not conserved — it is, just distributed differently.",
            ],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When an object falls, the main energy transfer is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "GPE → KE" },
              { id: "b", text: "electrical → sound" },
              { id: "c", text: "KE → GPE" },
              { id: "d", text: "chemical → thermal" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy transfer",
                statement: "Falling: GPE → KE.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE \\downarrow \\to KE \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** GPE → KE",
            commonErrors: ["Reversed — that's for an object thrown upward."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 2 kg mass is dropped from rest at a height of 20 m (g = 9.8 N/kg, ignore air resistance).",
          parts: [
            {
              label: "a",
              prompt: "State the law of conservation of energy.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the KE just before it hits the ground.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why a real dropped object would hit the ground slower than this calculation predicts.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "Energy conserved; air resistance dissipates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Energy cannot be created/destroyed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Only transferred between stores.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "KE = 2 × 9.8 × 20.",
                working: "KE = 2 \\times 9.8 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 392 J.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit J.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Air resistance does work.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Some energy → thermal/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less KE → lower final speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) conserved/transfers only (b) 392 J (c) air resistance dissipates energy",
            commonErrors: ["In (c) saying energy is lost — it's dissipated."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A 1 kg mass is dropped from 20 m — find the KE just before landing (g = 9.8). (b) Find its speed at that point.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) KE", answer: 196, unit: "J" },
              { label: "(b) Speed", answer: 19.8, tolerance: 0.1, unit: "m/s" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "KE = mgh; v = √(2gh).",
              },
            ],
            steps: [
              {
                reasoning: "KE = 1 × 9.8 × 20.",
                working: "KE = 9.8 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 196 J.", marks: 1, markCode: "A" },
              {
                reasoning: "v = √(2×9.8×20) = √392.",
                working: "v = \\sqrt{2 \\times 9.8 \\times 20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ 19.8 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 196 J (b) ≈ 19.8 m/s",
            commonErrors: ["Check: v = √392 ≈ 19.8, not 14."],
          },
        },
        {
          id: "ciep-u3-energy-conservation-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The energy-transfer diagram shows a 3 kg trolley released from rest at the top of a 2 m high slope. (a) State the energy store holding all the energy at release. (b) Calculate that energy (g = 10). (c) State the energy store holding all the energy at the bottom if friction is ignored. (d) State the two energy stores involved if friction acts.",
          figure: processFigure(
            [
              {
                title: "Top of slope",
                subtitle: "GPE = $mgh$ only",
                icon: "arrow-right",
              },
              {
                title: "Rolling down",
                subtitle: "GPE → KE (+ thermal if friction)",
                icon: "repeat",
              },
              {
                title: "Bottom",
                subtitle: "KE max (ideal) or KE + thermal",
                icon: "check-circle",
              },
            ],
            { caption: "Track the energy through each store." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy conservation",
                statement:
                  "GPE = mgh converts to KE = ½mv²; friction adds thermal store.",
              },
            ],
            steps: [
              {
                reasoning:
                  "At release the trolley is stationary at height → all gravitational PE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "GPE = 3 × 10 × 2 = 60 J.",
                working: "mgh = 3 \\times 10 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Without friction: all 60 J becomes KE at the bottom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With friction: thermal energy (of trolley + track) also gains energy; KE is less.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) gravitational PE (b) 60 J (c) kinetic energy (d) kinetic + thermal",
            commonErrors: [
              "Forgetting friction creates a thermal energy store; using wrong g value.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u3-ke-gpe-notes",
      title: "KE, GPE and energy conservation — revision notes",
      summary: "KE=½mv², GPE=mgh, energy transfers, conservation.",
      sections: [
        {
          heading: "Key facts",
          body: "KE=½mv²; GPE=mgh. Falling: GPE→KE. Conservation: total constant. Air resistance dissipates energy as heat.",
        },
        {
          heading: "Exam technique",
          body: "- v² in KE makes speed very important.\n- GPE→KE when falling.\n- Real: not all energy useful.",
        },
      ],
    },
  ],
};

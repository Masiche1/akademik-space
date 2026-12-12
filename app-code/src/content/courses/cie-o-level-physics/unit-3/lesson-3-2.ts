import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  inclinedPlaneFigure,
  pendulumFigure,
  processFigure,
} from "../figures.ts";

export const lessonp32: Lesson = {
  id: "olphys-u3-lesson-3-2",
  code: "3-2",
  title: "Kinetic and Potential Energy",
  goal: "I CAN calculate kinetic and potential energy and apply conservation of energy.",
  standards: ["5054 3.2"],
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
      id: "olphys-u3-ke-gpe",
      title: "KE and GPE calculations",
      skill: "Calculate kinetic and gravitational potential energy.",
      lesson: {
        sections: [
          {
            heading: "Kinetic energy",
            figure: graphFigure({
              x: [0, 20],
              y: [0, 200000],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [10, 50000],
                    [20, 200000],
                  ],
                  label: "KE vs v for m=1000 kg",
                },
              ],
              caption: "KE = ½mv² is quadratic in speed.",
            }),
            body: "**KE = ½mv²** — depends on mass and speed squared.\n\n- Faster → much more KE (v²)\n- Units: joules (J)\n- Car at 30 m/s has 4× KE of car at 15 m/s (same mass)",
          },
          {
            heading: "Gravitational PE",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 100],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [5, 49],
                    [10, 98],
                  ],
                  label: "GPE vs h for m=2 kg",
                },
              ],
              caption: "GPE = mgh increases linearly with height.",
            }),
            body: "**GPE = mgh** — depends on mass, g and height.\n\n- Higher → more GPE\n- Units: joules (J)\n- Reference point arbitrary — usually ground",
          },
          {
            heading: "Energy transfers",
            figure: processFigure(
              [
                { title: "GPE store" },
                { title: "KE store" },
                { title: "Thermal store" },
              ],
              {
                layout: "row",
                caption:
                  "Energy transfers between stores but total is conserved.",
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
          figure: graphFigure({
            x: [0, 20],
            y: [0, 200000],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [20, 200000],
                ],
                label: "KE",
              },
            ],
            points: [{ at: [20, 200000], label: "200000 J" }],
            caption: "KE = ½mv².",
          }),
          problem: "Calculate KE of 1000 kg car at 20 m/s.",
          solution: "KE = ½ × 1000 × 20² = ½ × 1000 × 400 = 200,000 J.",
        },
      },
      questions: [
        {
          id: "olphys-u3-ke-gpe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for kinetic energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "½mv²" },
              { id: "b", text: "mv²" },
              { id: "c", text: "mv" },
              { id: "d", text: "mgh" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** ½mv²",
            commonErrors: ["Missing ½ factor."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate GPE of 2 kg mass at 5 m height. (g=9.8)",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 100],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [5, 49],
                ],
                label: "GPE",
              },
            ],
            caption: "GPE = mgh for a 2 kg mass.",
          }),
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
          id: "olphys-u3-ke-gpe-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Calculate KE of 500 kg mass moving at 10 m/s.",
          figure: graphFigure({
            x: [0, 10],
            y: [0, 50000],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [10, 50000],
                ],
                label: "KE",
              },
            ],
            caption: "KE = ½mv² for a 500 kg mass.",
          }),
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
          id: "olphys-u3-ke-gpe-q4",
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
          id: "olphys-u3-ke-gpe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for gravitational potential energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "mv" },
              { id: "b", text: "$\\frac{1}{2}mv^2$" },
              { id: "c", text: "mg" },
              { id: "d", text: "mgh" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** mgh",
            commonErrors: ["Confusing with KE formula."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate the kinetic energy of a 2 kg object moving at 3 m/s.",
          response: {
            type: "numeric",
            parts: [{ label: "kinetic energy", answer: 9, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "KE", statement: "KE = ½mv²." },
            ],
            steps: [
              {
                reasoning: "KE = ½ × 2 × 3².",
                working: "KE = \\tfrac{1}{2} \\times 2 \\times 9",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 9 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "9 J",
            commonErrors: ["Using mv not ½mv²."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "If the speed of an object doubles (mass unchanged), what happens to its kinetic energy?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "KE",
                statement: "KE ∝ v² — doubling v quadruples KE.",
              },
            ],
            steps: [
              {
                reasoning: "KE = ½mv², v is squared.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2² = 4 → KE becomes 4× larger.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The kinetic energy becomes four times larger, because KE depends on v².",
            commonErrors: ["Saying it doubles — v² effect."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 5 kg mass is held 4 m above the ground. Taking g = 10 N/kg, what is its GPE?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "200 J" },
              { id: "b", text: "2000 J" },
              { id: "c", text: "20 J" },
              { id: "d", text: "50 J" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "GPE",
                statement: "GPE = mgh = 5×10×4 = 200 J.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate.",
                working: "GPE = 5 \\times 10 \\times 4 = 200",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** 200 J",
            commonErrors: ["Forgetting to include g."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Calculate the gravitational potential energy of a 0.5 kg mass at a height of 20 m. (g = 9.8 N/kg)",
          response: {
            type: "numeric",
            parts: [{ label: "GPE", answer: 98, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "GPE", statement: "GPE = mgh." },
            ],
            steps: [
              { reasoning: "GPE = 0.5 × 9.8 × 20.", marks: 1, markCode: "M" },
              { reasoning: "= 98 J.", marks: 1, markCode: "A" },
              { reasoning: "Unit J.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "98 J",
            commonErrors: ["Using g=10 without noting."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain, using KE = ½mv², why braking distance increases rapidly with speed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE",
                statement:
                  "KE ∝ v² — doubling speed quadruples KE to be removed.",
              },
            ],
            steps: [
              {
                reasoning: "KE depends on v squared.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher speed → much larger KE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Brakes must remove more energy → longer stopping distance.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Because KE = ½mv², kinetic energy rises with the square of speed; a car at twice the speed has four times the KE, so brakes must do four times the work and the stopping distance is much greater.",
            commonErrors: ["Saying distance doubles with speed."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "An object thrown vertically upward has zero kinetic energy at...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Launch" },
              { id: "b", text: "Landing" },
              { id: "c", text: "Half way up" },
              { id: "d", text: "Maximum height" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Throw",
                statement: "v = 0 at top → KE = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "v = 0 \\Rightarrow KE = 0",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Maximum height",
            commonErrors: ["Forgetting KE depends on speed not height."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 3 kg mass falls freely from rest through 10 m. Take g = 9.8 N/kg and ignore air resistance. (a) Calculate the GPE lost. (b) Calculate the KE gained at the bottom.",
          response: {
            type: "numeric",
            parts: [
              { label: "GPE lost", answer: 294, unit: "J" },
              { label: "KE gained", answer: 294, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "GPE lost = KE gained (no losses).",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 3 × 9.8 × 10.",
                working: "GPE = 3 \\times 9.8 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 294 J.", marks: 1, markCode: "A" },
              {
                reasoning: "KE gained = GPE lost = 294 J.",
                working: "KE = 294 \\text{ J}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 294 J (b) 294 J",
            commonErrors: ["Adding initial KE — object starts from rest."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A ball is dropped from a height of 5 m. Calculate its speed just before hitting the ground. (g = 9.8 N/kg, ignore air resistance)",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "mgh = ½mv² → v = √(2gh).",
              },
            ],
            steps: [
              {
                reasoning: "GPE lost = KE gained: mgh = ½mv².",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "v² = 2gh = 2×9.8×5.",
                working: "v^2 = 2 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "v² = 98.", marks: 1, markCode: "M" },
              {
                reasoning: "v = 9.9 m/s.",
                working: "v = \\sqrt{98} \\approx 9.9",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "v ≈ 9.9 m/s",
            commonErrors: ["Forgetting to take the square root."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "As an object falls, which energy store increases?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Elastic PE" },
              { id: "b", text: "Gravitational PE" },
              { id: "c", text: "Chemical energy" },
              { id: "d", text: "Kinetic energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Falling",
                statement: "KE increases as GPE decreases.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "KE \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Kinetic energy",
            commonErrors: ["Thinking GPE increases as it falls."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 0.5 kg ball is thrown vertically upward at 12 m/s. Take g = 10 N/kg. (a) Calculate its KE at launch. (b) Calculate the maximum height reached (assume all KE converts to GPE).",
          response: {
            type: "numeric",
            parts: [
              { label: "KE at launch", answer: 36, unit: "J" },
              { label: "max height", answer: 7.2, unit: "m" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "KE/GPE",
                statement: "KE=½mv²; h=KE/mg.",
              },
            ],
            steps: [
              {
                reasoning: "KE = ½ × 0.5 × 12².",
                working: "KE = \\tfrac{1}{2} \\times 0.5 \\times 144",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 36 J.", marks: 1, markCode: "A" },
              {
                reasoning: "h = 36/(0.5×10) = 36/5.",
                working: "h = \\frac{36}{5}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 7.2 m.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 36 J (b) 7.2 m",
            commonErrors: ["Forgetting the ½ factor in KE."],
          },
        },
        {
          id: "olphys-u3-ke-gpe-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A 2 kg mass is dropped from rest at a height of 8 m. Take g = 9.8 N/kg and ignore air resistance.",
          parts: [
            { label: "a", prompt: "Calculate the GPE at the top.", marks: 3 },
            { label: "b", prompt: "Calculate the KE at the bottom.", marks: 3 },
            {
              label: "c",
              prompt: "Calculate the speed at the bottom.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "GPE=mgh; KE=GPE lost; v=√(2gh).",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "GPE = 2 × 9.8 × 8.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "= 156.8 J.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "b",
                reasoning: "KE = GPE lost = 156.8 J.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct by conservation.",
                marks: 1,
                markCode: "A",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "½mv² = 156.8 → v² = 156.8.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "v = √156.8 ≈ 12.5 m/s.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) 156.8 J (b) 156.8 J (c) ≈ 12.5 m/s",
            commonErrors: ["In (c) forgetting to divide by m."],
          },
        },
      ],
    },
    {
      id: "olphys-u3-energy-conservation",
      title: "Energy conservation and transfers",
      skill:
        "Apply conservation of energy to falling objects and energy transfers.",
      lesson: {
        sections: [
          {
            heading: "Conservation",
            figure: pendulumFigure({
              caption:
                "At the highest point GPE is greatest; at the lowest point KE is greatest.",
            }),
            body: "Total energy stays constant — only transfers between stores.\n\nFalling object: GPE decreases as KE increases (ignoring air resistance).\n\nAt any point: KE + GPE = constant (mechanical energy).",
          },
          {
            heading: "Energy stores and transfers",
            figure: processFigure(
              [
                { title: "Chemical" },
                { title: "Kinetic" },
                { title: "Thermal" },
                { title: "Radiation" },
              ],
              {
                layout: "row",
                caption: "Energy can be stored or transferred between stores.",
              },
            ),
            body: "Stores: kinetic, gravitational PE, elastic, thermal, chemical, nuclear, sound, electrical.\n\nTransfers: mechanical work, heating, electrical current, radiation.",
          },
          {
            heading: "Efficiency",
            figure: acctTable(
              ["Store", "Energy J"],
              [
                ["Input", "500"],
                ["Useful", "400"],
                ["Wasted", "100"],
              ],
              { title: "Energy budget", caption: "Efficiency = useful/input." },
            ),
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
          figure: pendulumFigure({
            caption: "GPE converts to KE and back with negligible loss.",
          }),
          problem:
            "A 2 kg mass falls from 10 m. Find speed at ground (g=9.8, ignore air).",
          solution:
            "GPE lost = mgh = 2×9.8×10 = 196 J = KE gained. ½mv²=196 → v²=196 → v=14 m/s.",
        },
      },
      questions: [
        {
          id: "olphys-u3-energy-conservation-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens to GPE as an object falls?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Becomes zero instantly" },
              { id: "b", text: "Stays same" },
              { id: "c", text: "Increases" },
              { id: "d", text: "Decreases, converting to KE" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Decreases, converting to KE",
            commonErrors: ["Energy destroyed — it transfers."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q2",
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
          id: "olphys-u3-energy-conservation-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 1 kg mass falls from 20 m. Find KE at ground. (g=9.8)",
          figure: inclinedPlaneFigure({
            angleDeg: 25,
            caption: "Mass falls through 20 m: GPE converts to KE.",
          }),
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
          id: "olphys-u3-energy-conservation-q4",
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
          id: "olphys-u3-energy-conservation-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to conservation of energy, the total energy of a system...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Can be created by machines" },
              { id: "b", text: "Always decreases" },
              { id: "c", text: "Depends on speed" },
              { id: "d", text: "Stays constant — energy is only transferred" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation",
                statement: "Energy not created or destroyed.",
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
            finalAnswer: "**(d)** Stays constant — energy is only transferred",
            commonErrors: ["Thinking energy can be created."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q6",
          difficulty: "core",
          totalMarks: 3,
          stem: "A 4 kg mass falls freely from rest through 5 m. Take g = 9.8 N/kg and ignore air resistance. Calculate its kinetic energy at the bottom.",
          response: {
            type: "numeric",
            parts: [{ label: "kinetic energy", answer: 196, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "KE = GPE lost = mgh.",
              },
            ],
            steps: [
              {
                reasoning: "KE = mgh = 4 × 9.8 × 5.",
                working: "KE = 4 \\times 9.8 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 196 J.", marks: 1, markCode: "A" },
              { reasoning: "Unit J.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "196 J",
            commonErrors: ["Including initial KE — starts from rest."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two energy stores that energy can be transferred between.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy stores",
                statement:
                  "Kinetic, GPE, thermal, chemical, elastic, nuclear, electrical.",
              },
            ],
            steps: [
              { reasoning: "Any valid store.", marks: 1, markCode: "M" },
              { reasoning: "Second valid store.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Any two of: kinetic, gravitational potential, elastic potential, thermal, chemical, nuclear, electrical, sound.",
            commonErrors: ["Naming 'energy' itself rather than a store."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A falling object speeds up because...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Gravity increases with height" },
              { id: "b", text: "It gains mass" },
              { id: "c", text: "Air pushes it down" },
              { id: "d", text: "GPE is converted to KE" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "GPE → KE on falling.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "GPE \\to KE",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** GPE is converted to KE",
            commonErrors: ["Saying energy is created."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A ball of mass 0.2 kg is thrown vertically upward at 10 m/s. Take g = 10 N/kg. (a) Calculate the maximum height reached. (b) Calculate its KE just before it hits the ground on return.",
          response: {
            type: "numeric",
            parts: [
              { label: "max height", answer: 5, unit: "m" },
              { label: "KE at ground", answer: 10, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "½mv² = mgh; KE returns to original.",
              },
            ],
            steps: [
              {
                reasoning: "½v² = gh → h = v²/2g = 100/20.",
                working: "h = \\frac{10^2}{2 \\times 10}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 5 m.", marks: 1, markCode: "A" },
              {
                reasoning: "KE at launch = ½×0.2×100 = 10 J; same on return.",
                working: "KE = \\tfrac{1}{2} \\times 0.2 \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 5 m (b) 10 J",
            commonErrors: ["Ignoring mass in height calculation — it cancels."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why a falling object with air resistance reaches the ground with lower speed than one without.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "Some GPE transfers to thermal/sound instead of KE.",
              },
            ],
            steps: [
              {
                reasoning: "Air resistance does work on the object.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Energy dissipated as heat/sound to surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less GPE → KE, so lower final speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Air resistance transfers some of the gravitational PE to thermal energy and sound in the surroundings instead of kinetic energy, so less energy becomes KE and the object reaches the ground with lower speed.",
            commonErrors: ["Saying energy is destroyed by air resistance."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "At the top of a vertical throw, the object's energy is mainly stored as...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Thermal energy" },
              { id: "b", text: "Kinetic energy" },
              { id: "c", text: "Elastic PE" },
              { id: "d", text: "Gravitational PE" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Throw",
                statement: "At top: max height, v=0 → all GPE.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{top} \\Rightarrow \\text{GPE}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Gravitational PE",
            commonErrors: ["Saying KE is maximum at top."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 2 kg mass slides from rest down a frictionless slope through a vertical height of 8 m. Take g = 9.8 N/kg. (a) Calculate the GPE lost. (b) Calculate its speed at the bottom.",
          figure: inclinedPlaneFigure({
            angleDeg: 20,
            caption: "Frictionless slope through a vertical height of 8 m.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "GPE lost", answer: 156.8, unit: "J" },
              { label: "speed", answer: 12.5, unit: "m/s", tolerance: 0.1 },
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
                reasoning: "GPE = 2 × 9.8 × 8.",
                working: "GPE = 2 \\times 9.8 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 156.8 J.", marks: 1, markCode: "A" },
              {
                reasoning: "v² = 2×9.8×8 = 156.8 → v = √156.8.",
                working: "v = \\sqrt{156.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "≈ 12.5 m/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 156.8 J (b) ≈ 12.5 m/s",
            commonErrors: ["Using slope length instead of vertical height."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy transfers in a hydroelectric power station, from stored water to electrical output.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Hydro",
                statement: "GPE → KE → electrical.",
              },
            ],
            steps: [
              {
                reasoning: "Water behind dam stores GPE.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Falling water gains KE, spins turbine.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Generator → electrical energy; some lost as heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conservation maintained.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Water stored at height has gravitational PE; as it falls this converts to kinetic energy which spins a turbine; the generator converts mechanical energy to electrical energy, with some energy dissipated as heat and sound.",
            commonErrors: ["Saying energy is created by the generator."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these is NOT an energy store?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Work" },
              { id: "b", text: "Thermal energy" },
              { id: "c", text: "Kinetic energy" },
              { id: "d", text: "Gravitational PE" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy store",
                statement: "Stores hold energy; work is a transfer.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{work} \\neq \\text{store}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Work",
            commonErrors: ["Confusing energy transfer with energy store."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A pendulum bob of mass 0.5 kg is released from rest at a height of 0.4 m above its lowest point. Take g = 9.8 N/kg. (a) Calculate its GPE at release. (b) Calculate its KE at the lowest point.",
          response: {
            type: "numeric",
            parts: [
              { label: "GPE at release", answer: 1.96, unit: "J" },
              { label: "KE at lowest point", answer: 1.96, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Conservation",
                statement: "GPE = mgh; at bottom all GPE → KE.",
              },
            ],
            steps: [
              {
                reasoning: "GPE = 0.5 × 9.8 × 0.4.",
                working: "GPE = 0.5 \\times 9.8 \\times 0.4",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1.96 J.", marks: 1, markCode: "A" },
              {
                reasoning: "KE at bottom = GPE lost = 1.96 J.",
                working: "KE = 1.96 \\text{ J}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1.96 J (b) 1.96 J",
            commonErrors: ["Including KE at release — starts from rest."],
          },
        },
        {
          id: "olphys-u3-energy-conservation-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Energy conservation applied to falling objects.",
          parts: [
            {
              label: "a",
              prompt: "State the law of conservation of energy.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Describe the energy transfers as an object falls from rest.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain why a real falling object does not reach the speed predicted by ideal calculation.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Conservation",
                statement:
                  "Energy conserved; GPE→KE; air resistance dissipates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Not created/destroyed.",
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
                reasoning: "GPE decreases as height falls.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "KE increases as speed grows.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Total mechanical energy constant.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Air resistance transfers energy to heat/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not all GPE becomes KE.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Lower final KE → lower speed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) energy conserved (b) GPE→KE (c) air resistance dissipates energy",
            commonErrors: ["In (c) ignoring air resistance."],
          },
        },
        {
          id: "cieolp-u3-energy-conservation-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table gives the energy changes for a 2 kg mass falling from rest through 8 m. Take g = 9.8 N/kg. (a) Verify that the GPE lost equals 156.8 J. (b) Calculate the KE gained at the bottom. (c) Calculate the speed at the bottom. (d) State the principle illustrated.",
          figure: acctTable(
            ["Energy change", "J"],
            [
              ["GPE lost", "156.8"],
              ["KE gained", "156.8"],
              ["Thermal", "0"],
            ],
            { title: "Energy changes", caption: "Total energy is conserved." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy",
                statement:
                  "$GPE=mgh$; $KE=\\frac{1}{2}mv^2$; energy is conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Check GPE lost.",
                working: "mgh = 2 \\times 9.8 \\times 8 = 156.8\\ \\text{J}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Conservation gives KE gained.",
                working: "KE = 156.8\\ \\text{J}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Use $KE=\\frac12mv^2$.",
                working:
                  "v = \\sqrt{\\frac{2 \\times 156.8}{2}} = 12.5\\ \\text{m/s}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State conservation of energy.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $156.8$ J (b) $156.8$ J (c) $12.5$ m/s (d) conservation of energy",
            commonErrors: [
              "Forgetting to square-root twice the KE divided by mass.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u3-ke-gpe-notes",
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

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  graphFigure,
  labeledFigure,
  line,
  processFigure,
} from "../figures.ts";

export const lessonp33: Lesson = {
  id: "olphys-u3-lesson-3-3",
  code: "3-3",
  title: "Work, Power and Efficiency",
  goal: "I CAN calculate work done, power and efficiency of energy transfers.",
  standards: ["5054 3.3"],
  vocabulary: [
    {
      term: "Work done",
      definition: "Energy transferred by force: W = Fd (force × distance).",
    },
    {
      term: "Power",
      definition: "Rate of doing work/energy transfer: P = W/t = Fv.",
    },
    { term: "Efficiency", definition: "Useful output/total input × 100%." },
    { term: "Joule (J)", definition: "SI unit of energy/work: 1 J = 1 N m." },
    { term: "Watt (W)", definition: "SI unit of power: 1 W = 1 J/s." },
    { term: "Useful energy", definition: "Energy in desired form/output." },
    {
      term: "Wasted energy",
      definition: "Energy dissipated as heat/sound — not useful.",
    },
    {
      term: "kWh",
      definition: "Kilowatt-hour = 3.6 MJ — electricity billing unit.",
    },
  ],
  concepts: [
    {
      id: "olphys-u3-work-power",
      title: "Work and power calculations",
      skill: "Calculate work done, power and relate to energy.",
      lesson: {
        sections: [
          {
            heading: "Work done",
            figure: graphFigure({
              x: [0, 10],
              y: [0, 600],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [10, 600],
                  ],
                  label: "W=Fs",
                },
              ],
              caption: "Work = force × distance in the force direction.",
            }),
            body: "**W = Fd** — work = force × distance moved in force direction.\n\n- Units: joules (J) = N m\n- No distance → no work even if force applied\n- Lifting: work = mgh (force × height)",
          },
          {
            heading: "Power",
            figure: graphFigure({
              x: [0, 30],
              y: [0, 600],
              series: [
                {
                  kind: "points",
                  points: [
                    [0, 0],
                    [30, 600],
                  ],
                  label: "P=W/t",
                },
              ],
              caption: "Power = work ÷ time.",
            }),
            body: "**P = W/t** — power = work/time.\n\nAlso: P = Fv (force × velocity).\n\n- Units: watts (W) = J/s\n- 1 kW = 1000 W; 1 MW = 10⁶ W",
          },
          {
            heading: "kWh",
            figure: acctTable(
              ["Device", "Power", "Time h", "Energy kWh"],
              [
                ["Heater", "1 kW", "2", "2"],
                ["Lamp", "0.1 kW", "10", "1"],
                ["Total", "", "", "3"],
              ],
              { title: "Energy use", caption: "1 kWh = 1000 Wh = 3.6 MJ." },
            ),
            body: "1 kWh = 1000 W × 3600 s = 3.6 MJ.\n\nElectricity bills in kWh — a 2 kW heater for 1 hour = 2 kWh.",
          },
        ],
        keyFormulas: [
          { name: "Work", statement: "$W = Fd$" },
          { name: "Power", statement: "$P = \\dfrac{W}{t} = Fv$" },
          { name: "kWh", statement: "$1\\ \\text{kWh} = 3.6\\ \\text{MJ}$" },
        ],
        workedExample: {
          figure: labeledFigure({
            width: 430,
            height: 210,
            shapes: [
              {
                t: "rect",
                x: 80,
                y: 80,
                w: 170,
                h: 55,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(70, 108, 330, 108, "#16a34a", 3),
            ],
            labels: [
              { text: "F=50 N", at: [350, 90], target: [335, 105] },
              {
                text: "s=10 m",
                at: [165, 175],
                target: [165, 138],
                anchor: "middle",
              },
            ],
            caption: "W = Fs.",
          }),
          problem: "A 50 N force moves an object 10 m. Work done?",
          solution: "W = Fd = 50 × 10 = 500 J.",
        },
      },
      questions: [
        {
          id: "olphys-u3-work-power-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for work done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "W = Fd" },
              { id: "b", text: "W = mv" },
              { id: "c", text: "W = Ft" },
              { id: "d", text: "W = Fv" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Work", statement: "W = Fd." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "W = Fd",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** W = Fd",
            commonErrors: ["Confusing with power P=W/t."],
          },
        },
        {
          id: "olphys-u3-work-power-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate power if 600 J of work is done in 30 s.",
          figure: graphFigure({
            x: [0, 30],
            y: [0, 600],
            series: [
              {
                kind: "points",
                points: [
                  [0, 0],
                  [30, 600],
                ],
                label: "W",
              },
            ],
            caption: "Work done versus time.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = W/t." },
            ],
            steps: [
              {
                reasoning: "P = 600/30.",
                working: "P = \\frac{600}{30}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 W.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20 W",
            commonErrors: ["Inverting W/t."],
          },
        },
        {
          id: "olphys-u3-work-power-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A crane lifts 500 kg through 20 m in 50 s. Calculate power. (g=9.8)",
          figure: labeledFigure({
            width: 430,
            height: 210,
            shapes: [
              {
                t: "rect",
                x: 90,
                y: 85,
                w: 170,
                h: 55,
                rx: 8,
                fill: "url(#g-blue)",
                stroke: "#334155",
                strokeWidth: 2.5,
              },
              line(80, 113, 330, 113, "#16a34a", 3),
            ],
            labels: [
              { text: "load 500 kg", at: [175, 50], anchor: "middle" },
              { text: "h=20 m", at: [355, 113], target: [262, 113] },
            ],
            caption: "Power = work/time for the crane.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "W=mgh; P=W/t." },
            ],
            steps: [
              {
                reasoning: "W = 500 × 9.8 × 20 = 98,000 J.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "P = 98,000/50.", marks: 1, markCode: "M" },
              { reasoning: "= 1960 W.", marks: 1, markCode: "A" },
              { reasoning: "≈ 2 kW.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "1960 W (≈ 2 kW)",
            commonErrors: ["Forgetting g in weight."],
          },
        },
        {
          id: "olphys-u3-work-power-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Calculate work and power in a lifting scenario.",
          parts: [
            {
              label: "a",
              prompt: "Work done lifting 10 kg through 5 m.",
              marks: 3,
            },
            { label: "b", prompt: "Power if done in 4 s.", marks: 3 },
            {
              label: "c",
              prompt: "Energy in kWh for 1 kW for 3 hours.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/power",
                statement: "W=Fd=mgh; P=W/t; kWh=W×h.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "W = 10×9.8×5 = 490 J.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "A" },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "B" },
              { part: "b", reasoning: "P = 490/4.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "= 122.5 W.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "1 kW × 3 h = 3 kWh.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 10.8 MJ.", marks: 1, markCode: "M" },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 490 J (b) 122.5 W (c) 3 kWh = 10.8 MJ",
            commonErrors: ["In (c) forgetting kWh = kW×hours."],
          },
        },
        {
          id: "olphys-u3-work-power-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the SI unit of power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Newton" },
              { id: "b", text: "Watt" },
              { id: "c", text: "Joule" },
              { id: "d", text: "Pascal" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Power unit",
                statement: "P = W/t → W = J/s.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{W}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Watt",
            commonErrors: ["Joule is energy/work."],
          },
        },
        {
          id: "olphys-u3-work-power-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 80 N moves an object 5 m in the direction of the force. Calculate the work done.",
          response: {
            type: "numeric",
            parts: [{ label: "work done", answer: 400, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Work", statement: "W = Fd." },
            ],
            steps: [
              {
                reasoning: "W = 80 × 5.",
                working: "W = 80 \\times 5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 400 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "400 J",
            commonErrors: ["Using time instead of distance."],
          },
        },
        {
          id: "olphys-u3-work-power-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the formula for power.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "P = W/t (also P = Fv).",
              },
            ],
            steps: [
              { reasoning: "P = work/time.", marks: 1, markCode: "M" },
              { reasoning: "Units W = J/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Power = work done ÷ time taken, P = W/t (equivalently P = Fv), measured in watts.",
            commonErrors: ["Confusing with work formula W=Fd."],
          },
        },
        {
          id: "olphys-u3-work-power-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Two machines each do 100 J of work. Machine A takes 5 s, machine B takes 10 s. Which has greater power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Machine B" },
              { id: "b", text: "Cannot tell" },
              { id: "c", text: "Machine A" },
              { id: "d", text: "Both equal" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "P = W/t — same W, less t → more P.",
              },
            ],
            steps: [
              {
                reasoning: "A: 20 W vs B: 10 W.",
                working: "P_A = \\frac{100}{5} > P_B = \\frac{100}{10}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Machine A",
            commonErrors: ["Thinking same work means same power."],
          },
        },
        {
          id: "olphys-u3-work-power-q9",
          difficulty: "core",
          totalMarks: 4,
          stem: "A 60 kg person climbs a staircase through a vertical height of 3 m in 20 s. Take g = 9.8 N/kg. Calculate the power developed.",
          response: {
            type: "numeric",
            parts: [
              { label: "power", answer: 88.2, unit: "W", tolerance: 0.1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power",
                statement: "W = mgh; P = W/t.",
              },
            ],
            steps: [
              {
                reasoning: "W = 60 × 9.8 × 3.",
                working: "W = 60 \\times 9.8 \\times 3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1764 J.", marks: 1, markCode: "A" },
              {
                reasoning: "P = 1764/20.",
                working: "P = \\frac{1764}{20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 88.2 W.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "88.2 W",
            commonErrors: ["Forgetting g in weight."],
          },
        },
        {
          id: "olphys-u3-work-power-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why no work is done when a person holds a heavy object stationary above the ground.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work",
                statement: "W = Fd; d = 0 → W = 0.",
              },
            ],
            steps: [
              {
                reasoning: "Force is applied (supporting weight).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "But object does not move — displacement = 0.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "W = Fd = 0; muscles still tire from internal forces.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Work requires displacement in the direction of the force; holding the object stationary means d = 0, so W = Fd = 0 J even though a force is exerted.",
            commonErrors: ["Saying work is done because effort is felt."],
          },
        },
        {
          id: "olphys-u3-work-power-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "1 kWh of electrical energy is equal to...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "360 J" },
              { id: "b", text: "3.6 MJ" },
              { id: "c", text: "1000 J" },
              { id: "d", text: "1 MJ" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "kWh",
                statement: "1 kWh = 1000 W × 3600 s = 3.6 MJ.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "1\\text{ kWh} = 3.6\\text{ MJ}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 3.6 MJ",
            commonErrors: ["Confusing kWh with kW."],
          },
        },
        {
          id: "olphys-u3-work-power-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A motor does 1200 J of work in 15 s. (a) Calculate its power. (b) Calculate the work it does in the next 10 s at the same power.",
          response: {
            type: "numeric",
            parts: [
              { label: "power", answer: 80, unit: "W" },
              { label: "work", answer: 800, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = W/t; W = Pt." },
            ],
            steps: [
              {
                reasoning: "P = 1200/15.",
                working: "P = \\frac{1200}{15}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 80 W.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 80 × 10.",
                working: "W = Pt = 80 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 800 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 80 W (b) 800 J",
            commonErrors: ["In (b) dividing by time again."],
          },
        },
        {
          id: "olphys-u3-work-power-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A 2 kW electric heater runs for 3 hours. (a) Calculate the energy used in kWh. (b) Convert this to MJ.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "kWh",
                statement: "E = Pt; 1 kWh = 3.6 MJ.",
              },
            ],
            steps: [
              {
                reasoning: "E = 2 × 3 = 6 kWh.",
                working: "E = Pt = 2 \\times 3",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 6 kWh.", marks: 1, markCode: "A" },
              {
                reasoning: "6 × 3.6 = 21.6 MJ.",
                working: "6 \\times 3.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 21.6 MJ.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 6 kWh (b) 21.6 MJ",
            commonErrors: ["Using seconds instead of hours for kWh."],
          },
        },
        {
          id: "olphys-u3-work-power-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The formula P = Fv is most useful for calculating the power of...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A chemical reaction" },
              { id: "b", text: "A moving vehicle or machine" },
              { id: "c", text: "A stationary object" },
              { id: "d", text: "A charged particle at rest" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "P=Fv",
                statement: "Useful when force and velocity known.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = Fv",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** A moving vehicle or machine",
            commonErrors: ["Using P=Fv when v=0."],
          },
        },
        {
          id: "olphys-u3-work-power-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A car experiences a driving force of 500 N and moves at a steady 20 m/s. (a) Calculate the power output using P = Fv. (b) Calculate the work done in 30 s.",
          response: {
            type: "numeric",
            parts: [
              { label: "power", answer: 10000, unit: "W" },
              { label: "work", answer: 300000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = Fv; W = Pt." },
            ],
            steps: [
              {
                reasoning: "P = 500 × 20.",
                working: "P = Fv = 500 \\times 20",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10000 W (10 kW).", marks: 1, markCode: "A" },
              {
                reasoning: "W = 10000 × 30.",
                working: "W = Pt = 10000 \\times 30",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 300000 J (300 kJ).", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 10000 W (b) 300000 J",
            commonErrors: ["In (b) using force not power."],
          },
        },
        {
          id: "olphys-u3-work-power-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Work, power and energy units.",
          parts: [
            {
              label: "a",
              prompt: "Define work done and state its formula and unit.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Define power and state its formula and unit.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State the relationship between kWh and MJ.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/power/kWh",
                statement: "W=Fd (J); P=W/t (W); 1 kWh=3.6 MJ.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Energy transferred by force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "W = Fd; unit joule.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Rate of energy transfer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "P = W/t; unit watt.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "1 kWh = 1000 W × 3600 s.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 3.6 MJ.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) W=Fd, J (b) P=W/t, W (c) 1 kWh = 3.6 MJ",
            commonErrors: ["Confusing work and power units."],
          },
        },
      ],
    },
    {
      id: "olphys-u3-efficiency",
      title: "Efficiency of energy transfers",
      skill: "Calculate efficiency and describe energy dissipation.",
      lesson: {
        sections: [
          {
            heading: "Efficiency",
            figure: labeledFigure({
              width: 440,
              height: 220,
              shapes: [
                {
                  t: "rect",
                  x: 60,
                  y: 80,
                  w: 320,
                  h: 70,
                  rx: 10,
                  fill: "#dbeafe",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                line(70, 145, 430, 145, "#16a34a", 3),
                line(450, 145, 500, 145, "#f59e0b", 3),
              ],
              labels: [
                { text: "useful output", at: [220, 60], anchor: "middle" },
                { text: "wasted energy", at: [470, 125], target: [455, 142] },
              ],
              caption: "Efficiency = useful output ÷ input.",
            }),
            body: "**η = useful output / total input × 100%**\n\nNo machine is 100% efficient — some energy always wasted as heat/sound/friction.",
          },
          {
            heading: "Energy dissipation",
            figure: labeledFigure({
              width: 440,
              height: 210,
              shapes: [
                {
                  t: "rect",
                  x: 70,
                  y: 75,
                  w: 300,
                  h: 60,
                  rx: 10,
                  fill: "url(#g-amber)",
                  stroke: "#334155",
                  strokeWidth: 2.5,
                },
                line(60, 105, 390, 105, "#dc2626", 3),
                line(410, 105, 460, 105, "#f59e0b", 3),
              ],
              labels: [
                { text: "input work", at: [220, 55], anchor: "middle" },
                {
                  text: "heat and sound lost",
                  at: [430, 85],
                  target: [415, 102],
                },
              ],
              caption: "Some input energy is always dissipated.",
            }),
            body: "Wasted energy ends as thermal energy in surroundings — cannot be fully recovered. This is why perpetual motion impossible.",
          },
          {
            heading: "Improving efficiency",
            figure: processFigure(
              [
                { title: "Reduce friction" },
                { title: "Insulate heat loss" },
                { title: "Maintain parts" },
                { title: "Higher efficiency" },
              ],
              {
                layout: "row",
                caption: "Machines are improved by reducing energy losses.",
              },
            ),
            body: "- Reduce friction (lubricants)\n- Insulate to reduce heat loss\n- Streamline to reduce drag\n- Use better materials",
          },
        ],
        keyFormulas: [
          {
            name: "Efficiency",
            statement:
              "$\\eta = \\dfrac{\\text{useful output}}{\\text{total input}} \\times 100\\%$",
          },
        ],
        workedExample: {
          figure: acctTable(
            ["Quantity", "J"],
            [
              ["Useful", "400"],
              ["Input", "500"],
            ],
            { caption: "η = useful/input." },
          ),
          problem:
            "A motor uses 500 J to produce 400 J useful work. Efficiency?",
          solution: "η = 400/500 × 100% = 80%.",
        },
      },
      questions: [
        {
          id: "olphys-u3-efficiency-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Power output" },
              { id: "b", text: "Total energy used" },
              { id: "c", text: "Speed of machine" },
              { id: "d", text: "Useful output ÷ total input × 100%" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "Useful/total ×100%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\eta = \\frac{\\text{useful}}{\\text{total}}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Useful output ÷ total input × 100%",
            commonErrors: ["Using power not energy."],
          },
        },
        {
          id: "olphys-u3-efficiency-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A device uses 800 J input to give 600 J useful output. Calculate efficiency.",
          figure: acctTable(
            ["Energy", "J"],
            [
              ["Input", "800"],
              ["Useful", "600"],
            ],
            { title: "Efficiency", caption: "η = useful/input." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/total ×100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 600/800 × 100.",
                working: "\\frac{600}{800} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 75%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "75%",
            commonErrors: ["Inverting ratio."],
          },
        },
        {
          id: "olphys-u3-efficiency-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why can no machine be 100% efficient?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Energy dissipated as heat/sound.",
              },
            ],
            steps: [
              {
                reasoning: "Friction generates heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Some energy always wasted.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cannot recover all.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Friction, air resistance and electrical resistance dissipate some energy as heat/sound — this energy cannot be fully recovered, so efficiency is always less than 100%.",
            commonErrors: ["Saying 'machines are imperfect' — it's physics."],
          },
        },
        {
          id: "olphys-u3-efficiency-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain efficiency of energy transfers.",
          parts: [
            { label: "a", prompt: "Define efficiency.", marks: 2 },
            { label: "b", prompt: "Calculate example.", marks: 3 },
            {
              label: "c",
              prompt: "Explain why <100% and improvement.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Useful/total; always <100% due to dissipation.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Useful output/total input.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "×100%.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Example calc.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Correct %.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Heat/sound wasted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Cannot recover.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reduce friction/insulate.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) useful/total×100% (b) example (c) dissipation<100%, reduce friction",
            commonErrors: ["In (c) not explaining physically."],
          },
        },
        {
          id: "olphys-u3-efficiency-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The efficiency of any real machine is always...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Greater than 100%" },
              { id: "b", text: "Less than 100%" },
              { id: "c", text: "100%" },
              { id: "d", text: "Exactly 50%" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Always < 100% due to losses.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\eta < 100\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Less than 100%",
            commonErrors: ["Thinking perfect machines exist."],
          },
        },
        {
          id: "olphys-u3-efficiency-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An electric bulb uses 100 J of electrical energy and produces 15 J of light energy. Calculate its efficiency.",
          response: {
            type: "numeric",
            parts: [{ label: "efficiency", answer: 15, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/input × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 15/100 × 100.",
                working: "\\frac{15}{100} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 15%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "15%",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "olphys-u3-efficiency-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two forms in which wasted energy is usually dissipated.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Dissipation",
                statement: "Heat and sound mainly.",
              },
            ],
            steps: [
              { reasoning: "Thermal energy (heat).", marks: 1, markCode: "M" },
              {
                reasoning: "Sound energy (also vibration).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Mainly as thermal energy (heat) and sound energy into the surroundings.",
            commonErrors: ["Saying energy is destroyed."],
          },
        },
        {
          id: "olphys-u3-efficiency-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which device typically has the LOWEST efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Incandescent filament bulb" },
              { id: "b", text: "Modern transformer" },
              { id: "c", text: "Electric motor" },
              { id: "d", text: "LED bulb" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Efficiency",
                statement: "Filament bulbs waste most energy as heat.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{filament} \\Rightarrow \\text{low} \\eta",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Incandescent filament bulb",
            commonErrors: ["Thinking all bulbs have same efficiency."],
          },
        },
        {
          id: "olphys-u3-efficiency-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "An electric motor is 80% efficient. How much energy input is needed to deliver 400 J of useful work?",
          response: {
            type: "numeric",
            parts: [{ label: "input energy", answer: 500, unit: "J" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "Input = useful/efficiency.",
              },
            ],
            steps: [
              {
                reasoning: "Input = 400/0.80.",
                working: "\\frac{400}{0.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 J.", marks: 1, markCode: "A" },
              {
                reasoning: "Check: 80% of 500 = 400.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "500 J",
            commonErrors: ["Multiplying by 0.8 instead of dividing."],
          },
        },
        {
          id: "olphys-u3-efficiency-q10",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how lubrication improves the efficiency of a machine.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Less friction → less energy wasted as heat.",
              },
            ],
            steps: [
              {
                reasoning: "Lubricant reduces friction between moving parts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less friction → less heat generated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More input energy becomes useful output → higher efficiency.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Lubrication reduces friction between moving parts, so less energy is wasted as heat; a greater fraction of the input energy becomes useful output, increasing efficiency.",
            commonErrors: [
              "Saying lubrication increases power — it increases efficiency.",
            ],
          },
        },
        {
          id: "olphys-u3-efficiency-q11",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If a machine's efficiency increases from 50% to 75% for the same input energy, the useful output...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stays the same" },
              { id: "b", text: "Decreases" },
              { id: "c", text: "Becomes zero" },
              { id: "d", text: "Increases" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "Useful = η × input.",
              },
            ],
            steps: [
              {
                reasoning: "Higher η, same input.",
                working:
                  "\\eta \\uparrow \\Rightarrow \\text{useful} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Increases",
            commonErrors: ["Confusing efficiency with total energy."],
          },
        },
        {
          id: "olphys-u3-efficiency-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A power station receives 1000 J of energy from fuel and delivers 350 J of electrical energy. (a) Calculate the efficiency. (b) Calculate the wasted energy.",
          figure: acctTable(
            ["Energy", "J"],
            [
              ["Input", "1000"],
              ["Useful", "350"],
              ["Wasted", "650"],
            ],
            { title: "Power station", caption: "Efficiency = useful ÷ input." },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "efficiency", answer: 35, unit: "%" },
              { label: "wasted energy", answer: 650, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/input; wasted = input − useful.",
              },
            ],
            steps: [
              {
                reasoning: "η = 350/1000 × 100.",
                working: "\\frac{350}{1000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 35%.", marks: 1, markCode: "A" },
              {
                reasoning: "Wasted = 1000 − 350 = 650 J.",
                working: "1000 - 350",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 35% (b) 650 J",
            commonErrors: ["Inverting useful and total."],
          },
        },
        {
          id: "olphys-u3-efficiency-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a perpetual motion machine is impossible, using the idea of energy dissipation.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissipation",
                statement:
                  "Some energy always lost as heat → efficiency < 100%.",
              },
            ],
            steps: [
              {
                reasoning: "All machines have friction/resistance.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Friction dissipates energy as heat/sound.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cannot recover dissipated energy fully.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "So output always less than input — perpetual motion impossible.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Every real machine dissipates some energy as heat and sound through friction and resistance; since this energy cannot be fully recovered, the useful output is always less than the input, so a machine that produces more energy than it uses is impossible.",
            commonErrors: [
              "Saying it's just engineering — it's a law of physics.",
            ],
          },
        },
        {
          id: "olphys-u3-efficiency-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which change would most improve the efficiency of an electric kettle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding insulation to reduce heat loss" },
              { id: "b", text: "Using a larger volume of water" },
              { id: "c", text: "Using a thinner element" },
              { id: "d", text: "Increasing the power rating" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Reduce heat loss → higher efficiency.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{insulation} \\Rightarrow \\text{less loss}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Adding insulation to reduce heat loss",
            commonErrors: ["Thinking higher power means higher efficiency."],
          },
        },
        {
          id: "olphys-u3-efficiency-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A device has an efficiency of 60%. (a) Calculate the useful output from an input of 2500 J. (b) Calculate the wasted energy.",
          response: {
            type: "numeric",
            parts: [
              { label: "useful output", answer: 1500, unit: "J" },
              { label: "wasted energy", answer: 1000, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "Useful = η×input; wasted = input − useful.",
              },
            ],
            steps: [
              {
                reasoning: "Useful = 0.60 × 2500.",
                working: "0.6 \\times 2500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1500 J.", marks: 1, markCode: "A" },
              {
                reasoning: "Wasted = 2500 − 1500 = 1000 J.",
                working: "2500 - 1500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1500 J (b) 1000 J",
            commonErrors: ["In (b) calculating 60% of input again."],
          },
        },
        {
          id: "olphys-u3-efficiency-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Efficiency of energy transfers.",
          parts: [
            {
              label: "a",
              prompt: "Define efficiency and give its formula.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Calculate the efficiency of a device using 800 J input and 480 J useful output.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain two ways to improve a machine's efficiency.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "η = useful/input ×100%; improve by reducing losses.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Useful output ÷ total input.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "× 100%; formula stated.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "η = 480/800 × 100.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 60%.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Reduce friction (lubrication).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Insulate/reduce heat loss.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Any valid method.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) useful/input×100% (b) 60% (c) lubricate/insulate",
            commonErrors: ["In (b) inverting the ratio."],
          },
        },
        {
          id: "cieolp-u3-efficiency-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The table shows the energy transfers for a machine operating for 25 s. (a) Calculate its efficiency. (b) Calculate the useful power output. (c) Calculate the wasted energy per second. (d) State one reason efficiency cannot be 100%.",
          figure: acctTable(
            ["Energy", "J"],
            [
              ["Input", "2000"],
              ["Useful output", "1200"],
              ["Wasted", "800"],
            ],
            { title: "Machine energy budget", caption: "Time = 25 s." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency and power",
                statement:
                  "$\\eta=\\frac{\\text{useful}}{\\text{input}}$; $P=\\frac{W}{t}$.",
              },
            ],
            steps: [
              {
                reasoning: "Calculate efficiency.",
                working: "\\eta = \\frac{1200}{2000} \\times 100\\% = 60\\%",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Calculate useful power.",
                working: "P = \\frac{1200}{25} = 48\\ \\text{W}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate wasted power.",
                working: "P_{waste} = \\frac{800}{25} = 32\\ \\text{W}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "State that some energy is always dissipated as heat/sound.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "(a) $60$% (b) $48$ W (c) $32$ W (d) energy is dissipated",
            commonErrors: [
              "Using input energy instead of useful energy for power.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u3-work-efficiency-notes",
      title: "Work, power and efficiency — revision notes",
      summary: "W=Fd, P=W/t=Fv, efficiency %, kWh.",
      sections: [
        {
          heading: "Key facts",
          body: "W=Fd (J=N m). P=W/t (W=J/s). η=useful/total×100%. 1 kWh=3.6 MJ. No machine 100% efficient.",
        },
        {
          heading: "Exam technique",
          body: "- Lifting: W=mgh.\n- P=Fv useful for vehicles.\n- Efficiency <100% always.",
        },
      ],
    },
  ],
};

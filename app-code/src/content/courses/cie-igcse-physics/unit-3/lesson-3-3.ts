import type { Lesson } from "../../../types.ts";
import { acctTable, forceDiagram, processFigure } from "../figures.ts";

export const lessonp33: Lesson = {
  id: "ciep-u3-lesson-3-3",
  code: "3-3",
  title: "Work, Power and Efficiency",
  goal: "I CAN calculate work done, power and efficiency of energy transfers.",
  standards: ["0655 3.3"],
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
      id: "ciep-u3-work-power",
      title: "Work and power calculations",
      skill: "Calculate work done, power and relate to energy.",
      lesson: {
        sections: [
          {
            heading: "Work done",
            figure: forceDiagram({
              body: { w: 3, h: 1.2, label: "object moved $s$" },
              forces: [{ label: "$F$", deg: 0, len: 3 }],
              caption:
                "$W = Fs\\cos\\theta$ — only the component along the motion does work.",
            }),
            body: "**W = Fd** — work = force × distance moved in force direction.\n\n- Units: joules (J) = N m\n- No distance → no work even if force applied\n- Lifting: work = mgh (force × height)",
          },
          {
            heading: "Power",
            figure: processFigure(
              [
                { title: "Work done", subtitle: "$W = Fs$", icon: "ruler" },
                { title: "Time taken", subtitle: "$t$", icon: "clock" },
                { title: "Power", subtitle: "$P = W/t$ (watts)", icon: "zap" },
              ],
              {
                caption:
                  "Power = rate of doing work — how quickly energy is transferred.",
              },
            ),
            body: "**P = W/t** — power = work/time.\n\nAlso: P = Fv (force × velocity).\n\n- Units: watts (W) = J/s\n- 1 kW = 1000 W; 1 MW = 10⁶ W",
          },
          {
            heading: "kWh",
            figure: acctTable(
              ["Unit", "Equals", "Use"],
              [
                ["1 Wh", "$3600$ J", "small appliances"],
                ["1 kWh", "$3.6 \\times 10^6$ J", "electricity bills"],
                ["1 J", "1 N m", "work / energy"],
              ],
              { caption: "Bills use kWh — energy = power × time." },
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
          problem: "A 50 N force moves an object 10 m. Work done?",
          figure: forceDiagram({
            body: { w: 3, h: 1.2, label: "object" },
            forces: [{ label: "$F = 50$ N", deg: 0, len: 2.8 }],
            caption: "$W = Fs = 50 \\times 10 = 500$ J.",
          }),
          solution: "W = Fd = 50 × 10 = 500 J.",
        },
      },
      questions: [
        {
          id: "ciep-u3-work-power-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for work done?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "W = Fd" },
              { id: "b", text: "W = Ft" },
              { id: "c", text: "W = Fv" },
              { id: "d", text: "W = mv" },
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
          id: "ciep-u3-work-power-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Calculate power if 600 J of work is done in 30 s.",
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
          id: "ciep-u3-work-power-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A crane lifts 500 kg through 20 m in 50 s. Calculate power. (g=9.8)",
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
          id: "ciep-u3-work-power-q4",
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
          id: "ciep-u3-work-power-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the formula for power?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = \\dfrac{W}{t}$" },
              { id: "b", text: "$P = mv$" },
              { id: "c", text: "$P = Fd$" },
              { id: "d", text: "$P = Wt$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = W/t." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = \\frac{W}{t}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $P = \\dfrac{W}{t}$",
            commonErrors: ["Inverting W/t."],
          },
        },
        {
          id: "ciep-u3-work-power-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A force of 40 N moves an object 7 m in the direction of the force. Calculate the work done.",
          response: {
            type: "numeric",
            parts: [{ label: "Work done", answer: 280, unit: "J" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Work", statement: "W = Fd." },
            ],
            steps: [
              {
                reasoning: "W = 40 × 7.",
                working: "W = 40 \\times 7",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 280 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "280 J",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciep-u3-work-power-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "One watt is equivalent to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1 kg m/s" },
              { id: "b", text: "1 J m" },
              { id: "c", text: "1 N m" },
              { id: "d", text: "1 J/s" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Watt", statement: "1 W = 1 J/s." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "1\\ \\text{W} = 1\\ \\text{J/s}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** 1 J/s",
            commonErrors: ["N m is a joule, not a watt."],
          },
        },
        {
          id: "ciep-u3-work-power-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) Calculate the power if 1200 J of work is done in 60 s. (b) Calculate the work done by a 25 N force moving an object 8 m.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Power", answer: 20, unit: "W" },
              { label: "(b) Work done", answer: 200, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power/Work",
                statement: "P = W/t; W = Fd.",
              },
            ],
            steps: [
              {
                reasoning: "P = 1200/60.",
                working: "P = \\frac{1200}{60}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 W.", marks: 1, markCode: "A" },
              {
                reasoning: "W = 25 × 8.",
                working: "W = 25 \\times 8",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 200 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 20 W (b) 200 J",
            commonErrors: ["Units swapped between (a) and (b)."],
          },
        },
        {
          id: "ciep-u3-work-power-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "State the conditions required for work to be done on an object.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Work",
                statement:
                  "W = Fd — force and displacement in force direction.",
              },
            ],
            steps: [
              {
                reasoning: "A force must be applied.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Object must move.", marks: 1, markCode: "M" },
              {
                reasoning: "Displacement in direction of force component.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Work is done only when a force causes the object to move in the direction of the force — both a force and a displacement in its direction are required.",
            commonErrors: ["Force alone does no work without movement."],
          },
        },
        {
          id: "ciep-u3-work-power-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For a vehicle moving at constant velocity, power can also be calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$P = Fv$" },
              { id: "b", text: "$P = Fd$" },
              { id: "c", text: "$P = F/t$" },
              { id: "d", text: "$P = mv$" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Power", statement: "P = W/t = Fv." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = \\frac{Fd}{t} = Fv",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** $P = Fv$",
            commonErrors: ["Fv requires constant velocity."],
          },
        },
        {
          id: "ciep-u3-work-power-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) Calculate the work done lifting a 20 kg mass through 10 m (g = 9.8 N/kg). (b) Calculate the power if this is done in 20 s.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Work done", answer: 1960, unit: "J" },
              { label: "(b) Power", answer: 98, unit: "W" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/Power",
                statement: "W = mgh; P = W/t.",
              },
            ],
            steps: [
              {
                reasoning: "W = 20 × 9.8 × 10.",
                working: "W = 20 \\times 9.8 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1960 J.", marks: 1, markCode: "A" },
              {
                reasoning: "P = 1960/20.",
                working: "P = \\frac{1960}{20}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 98 W.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1960 J (b) 98 W",
            commonErrors: ["Forgetting g in weight."],
          },
        },
        {
          id: "ciep-u3-work-power-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "One kilowatt-hour (1 kWh) is equal to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "1000 J" },
              { id: "b", text: "3.6 MJ" },
              { id: "c", text: "1 MJ" },
              { id: "d", text: "3600 J" },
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
                working: "1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 3.6 MJ",
            commonErrors: ["kWh is energy not power."],
          },
        },
        {
          id: "ciep-u3-work-power-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what a kilowatt-hour measures and how it is used in electricity bills.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "kWh",
                statement: "Energy unit = power × time.",
              },
            ],
            steps: [
              {
                reasoning: "kWh = 1000 W used for 1 hour.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Energy = power × time.", marks: 1, markCode: "M" },
              {
                reasoning: "Bills charge per kWh consumed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A kilowatt-hour is the energy used when a 1 kW appliance runs for 1 hour (3.6 MJ); electricity bills measure total energy consumed in kWh and charge per unit.",
            commonErrors: ["Saying kWh measures power — it measures energy."],
          },
        },
        {
          id: "ciep-u3-work-power-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The SI unit of power is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "pascal" },
              { id: "b", text: "newton" },
              { id: "c", text: "watt" },
              { id: "d", text: "joule" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Power unit", statement: "Watt (W)." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "P = W/t \\Rightarrow \\text{W}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** watt",
            commonErrors: ["Joule is energy."],
          },
        },
        {
          id: "ciep-u3-work-power-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A hoist lifts a 50 kg crate through 12 m in 30 s (g = 9.8 N/kg).",
          parts: [
            {
              label: "a",
              prompt: "Define work done and give its formula.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Calculate the work done lifting the crate.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Calculate the power of the hoist.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Work/Power",
                statement: "W=Fd=mgh; P=W/t.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Energy transferred by force.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "W = Fd.", marks: 1, markCode: "M" },
              { part: "a", reasoning: "Unit J.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "W = 50 × 9.8 × 12.",
                working: "W = 50 \\times 9.8 \\times 12",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 5880 J.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit J.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "P = 5880/30.",
                working: "P = \\frac{5880}{30}",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "= 196 W.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Unit W.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "(a) W=Fd energy transfer (b) 5880 J (c) 196 W",
            commonErrors: ["Forgetting g in (b)."],
          },
        },
        {
          id: "ciep-u3-work-power-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A heater uses 3 kWh of energy — express this in MJ. (b) A 2 kW appliance runs for 1.5 hours — calculate the energy used in kWh.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Energy in MJ", answer: 10.8, unit: "MJ" },
              { label: "(b) Energy in kWh", answer: 3, unit: "kWh" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "kWh",
                statement: "1 kWh = 3.6 MJ; kWh = kW × h.",
              },
            ],
            steps: [
              {
                reasoning: "3 × 3.6.",
                working: "3 \\times 3.6",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 10.8 MJ.", marks: 1, markCode: "A" },
              {
                reasoning: "kWh = 2 × 1.5.",
                working: "E = 2 \\times 1.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 3 kWh.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 10.8 MJ (b) 3 kWh",
            commonErrors: ["kWh = power × time, not power ÷ time."],
          },
        },
      ],
    },
    {
      id: "ciep-u3-efficiency",
      title: "Efficiency of energy transfers",
      skill: "Calculate efficiency and describe energy dissipation.",
      lesson: {
        sections: [
          {
            heading: "Efficiency",
            figure: processFigure(
              [
                {
                  title: "Total input energy",
                  subtitle: "$E_{in}$",
                  icon: "zap",
                },
                {
                  title: "Useful output",
                  subtitle: "$E_{useful}$",
                  icon: "check-circle",
                },
                {
                  title: "Wasted",
                  subtitle: "heat, sound, friction",
                  icon: "thermometer",
                },
              ],
              {
                caption:
                  "$\\eta = \\frac{E_{useful}}{E_{in}} \\times 100\\%$ — always less than 100%.",
              },
            ),
            body: "**η = useful output / total input × 100%**\n\nNo machine is 100% efficient — some energy always wasted as heat/sound/friction.",
          },
          {
            heading: "Energy dissipation",
            figure: processFigure(
              [
                {
                  title: "Useful work",
                  subtitle: "what we want",
                  icon: "check-circle",
                },
                {
                  title: "Heat",
                  subtitle: "friction warms parts",
                  icon: "thermometer",
                },
                {
                  title: "Sound",
                  subtitle: "vibration leaks to air",
                  icon: "book-open",
                },
              ],
              {
                caption:
                  "Dissipated energy spreads to surroundings and cannot be fully recovered.",
              },
            ),
            body: "Wasted energy ends as thermal energy in surroundings — cannot be fully recovered. This is why perpetual motion impossible.",
          },
          {
            heading: "Improving efficiency",
            figure: processFigure(
              [
                {
                  title: "Reduce friction",
                  subtitle: "lubrication, bearings",
                  icon: "repeat",
                },
                {
                  title: "Reduce air resistance",
                  subtitle: "streamlining",
                  icon: "arrow-right",
                },
                {
                  title: "Capture waste heat",
                  subtitle: "insulation, heat exchangers",
                  icon: "thermometer",
                },
              ],
              { caption: "Every joule of waste reduced raises efficiency." },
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
          problem:
            "A motor uses 500 J to produce 400 J useful work. Efficiency?",
          figure: processFigure(
            [
              {
                title: "Input 500 J",
                subtitle: "electrical energy",
                icon: "zap",
              },
              {
                title: "Useful 400 J",
                subtitle: "mechanical work",
                icon: "check-circle",
              },
              {
                title: "Wasted 100 J",
                subtitle: "heat + sound",
                icon: "thermometer",
              },
            ],
            { caption: "$\\eta = 400/500 = 80\\%$" },
          ),
          solution: "η = 400/500 × 100% = 80%.",
        },
      },
      questions: [
        {
          id: "ciep-u3-efficiency-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is efficiency?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Useful output ÷ total input × 100%" },
              { id: "b", text: "Power output" },
              { id: "c", text: "Total energy used" },
              { id: "d", text: "Speed of machine" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Useful output ÷ total input × 100%",
            commonErrors: ["Using power not energy."],
          },
        },
        {
          id: "ciep-u3-efficiency-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "A device uses 800 J input to give 600 J useful output. Calculate efficiency.",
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
          id: "ciep-u3-efficiency-q3",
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
          id: "ciep-u3-efficiency-q4",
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
          id: "ciep-u3-efficiency-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Efficiency is calculated as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "total input ÷ useful output" },
              { id: "b", text: "output power ÷ input power only" },
              { id: "c", text: "wasted energy ÷ useful energy" },
              { id: "d", text: "useful output ÷ total input × 100%" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\eta = \\frac{\\text{useful}}{\\text{total}} \\times 100\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** useful output ÷ total input × 100%",
            commonErrors: ["Inverting the ratio."],
          },
        },
        {
          id: "ciep-u3-efficiency-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A device uses 500 J of input energy to produce 300 J of useful output. Calculate its efficiency.",
          response: {
            type: "numeric",
            parts: [{ label: "Efficiency", answer: 60, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "η = 300/500 × 100.",
                working: "\\eta = \\frac{300}{500} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 60%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "60%",
            commonErrors: ["Forgetting × 100 — answer as decimal."],
          },
        },
        {
          id: "ciep-u3-efficiency-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The efficiency of any real machine is always…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "greater than 100%" },
              { id: "b", text: "exactly 100%" },
              { id: "c", text: "less than 100%" },
              { id: "d", text: "zero" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Some energy always dissipated.",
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
            finalAnswer: "**(c)** less than 100%",
            commonErrors: ["Perpetual motion impossible."],
          },
        },
        {
          id: "ciep-u3-efficiency-q8",
          difficulty: "core",
          totalMarks: 4,
          stem: "(a) A motor has an efficiency of 80% — calculate the useful output from 2000 J of input energy. (b) Calculate the efficiency of a device giving 240 J useful from 300 J input.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Useful output", answer: 1600, unit: "J" },
              { label: "(b) Efficiency", answer: 80, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "useful = η × input; η = useful/input.",
              },
            ],
            steps: [
              {
                reasoning: "useful = 0.8 × 2000.",
                working: "0.8 \\times 2000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 1600 J.", marks: 1, markCode: "A" },
              {
                reasoning: "η = 240/300 × 100.",
                working: "\\frac{240}{300} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 80%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1600 J (b) 80%",
            commonErrors: ["In (a) multiplying by 80 not 0.8."],
          },
        },
        {
          id: "ciep-u3-efficiency-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why some energy is always wasted in energy transfers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissipation",
                statement: "Friction/resistance → heat and sound.",
              },
            ],
            steps: [
              {
                reasoning: "Friction between moving parts.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Electrical resistance → heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cannot recover all → efficiency < 100%.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Friction, air resistance and electrical resistance transfer some energy to thermal energy (and sound) in the surroundings; this dissipated energy cannot be recovered as useful output, so efficiency is always below 100%.",
            commonErrors: [
              "Saying machines are 'imperfect' — it's a physical limitation.",
            ],
          },
        },
        {
          id: "ciep-u3-efficiency-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which method improves the efficiency of a machine?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "increasing friction" },
              { id: "b", text: "using more energy" },
              { id: "c", text: "running it faster always" },
              { id: "d", text: "using lubricants and reducing heat loss" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "Reduce dissipation → higher efficiency.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\eta \\uparrow \\text{ if waste} \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** using lubricants and reducing heat loss",
            commonErrors: ["More input doesn't mean more efficiency."],
          },
        },
        {
          id: "ciep-u3-efficiency-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A lamp uses 60 J of electrical energy and produces 45 J of light. (a) Calculate its efficiency. (b) Calculate the energy wasted as heat.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Efficiency", answer: 75, unit: "%" },
              { label: "(b) Wasted energy", answer: 15, unit: "J" },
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
                reasoning: "η = 45/60 × 100.",
                working: "\\eta = \\frac{45}{60} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 75%.", marks: 1, markCode: "A" },
              {
                reasoning: "wasted = 60 − 45.",
                working: "60 - 45",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 15 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 75% (b) 15 J",
            commonErrors: ["Wasted = input − useful, not useful × fraction."],
          },
        },
        {
          id: "ciep-u3-efficiency-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A motor with 80% efficiency uses 5000 J of input energy. How much useful energy is produced?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "6250 J" },
              { id: "b", text: "4000 J" },
              { id: "c", text: "1000 J" },
              { id: "d", text: "400 J" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "useful = η × input = 0.8 × 5000.",
              },
            ],
            steps: [
              {
                reasoning: "0.8 × 5000 = 4000.",
                working: "0.8 \\times 5000",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** 4000 J",
            commonErrors: ["4000 J useful; 1000 J wasted."],
          },
        },
        {
          id: "ciep-u3-efficiency-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens to the wasted energy in an inefficient machine.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dissipation",
                statement: "Wasted energy → thermal energy of surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Friction → heat in parts/surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Electrical resistance → heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Cannot be fully recovered.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The wasted energy is dissipated mainly as thermal energy (heat) — and sometimes sound — into the surroundings; it cannot be recovered to do useful work, which is why efficiency is always below 100%.",
            commonErrors: ["Saying it's 'lost' — it spreads to surroundings."],
          },
        },
        {
          id: "ciep-u3-efficiency-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Efficiency is expressed as a…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "fraction" },
              { id: "b", text: "decimal only" },
              { id: "c", text: "percentage" },
              { id: "d", text: "ratio of forces" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Efficiency",
                statement: "η = useful/total × 100%.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\eta = \\ldots \\times 100\\%",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** percentage",
            commonErrors: ["Must multiply by 100 for %."],
          },
        },
        {
          id: "ciep-u3-efficiency-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "A power station converts fuel energy into electricity with an efficiency of 40%.",
          parts: [
            { label: "a", prompt: "Define efficiency.", marks: 2 },
            {
              label: "b",
              prompt:
                "Calculate the useful electrical energy from 10 MJ of fuel energy.",
              marks: 3,
            },
            {
              label: "c",
              prompt:
                "Explain two reasons why efficiency is not 100% and how it could be improved.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Efficiency",
                statement: "η=useful/total; dissipation reduces it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Useful output ÷ total input.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "× 100%.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "useful = 0.4 × 10.",
                working: "0.4 \\times 10",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "= 4 MJ.", marks: 1, markCode: "A" },
              { part: "b", reasoning: "Unit MJ.", marks: 1, markCode: "B" },
              {
                part: "c",
                reasoning: "Heat/sound/friction losses.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Insulation/better design.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reduced friction.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) useful/total×100% (b) 4 MJ (c) heat/sound losses; insulation, better design",
            commonErrors: ["In (b) answering 6 MJ — that's the wasted energy."],
          },
        },
        {
          id: "ciep-u3-efficiency-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "(a) A device produces 350 J of useful energy from 700 J input — find its efficiency. (b) What input energy is needed for 400 J of useful output at 80% efficiency?",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) Efficiency", answer: 50, unit: "%" },
              { label: "(b) Input energy", answer: 500, unit: "J" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement: "η = useful/input; input = useful/η.",
              },
            ],
            steps: [
              {
                reasoning: "η = 350/700 × 100.",
                working: "\\eta = \\frac{350}{700} \\times 100",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 50%.", marks: 1, markCode: "A" },
              {
                reasoning: "input = 400/0.8.",
                working: "\\text{input} = \\frac{400}{0.8}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 500 J.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 50% (b) 500 J",
            commonErrors: ["In (b) dividing by 80 instead of 0.8."],
          },
        },
        {
          id: "ciep-u3-efficiency-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The energy-flow diagram shows a heater: 2000 J of electrical energy enters; 1600 J warms the room; 300 J warms the casing; 100 J is lost as sound. (a) Identify the useful energy output. (b) Calculate the efficiency. (c) Suggest one change that would increase the efficiency.",
          figure: processFigure(
            [
              { title: "Input 2000 J", subtitle: "electrical", icon: "zap" },
              {
                title: "Useful 1600 J",
                subtitle: "room heating",
                icon: "check-circle",
              },
              {
                title: "Wasted 400 J",
                subtitle: "casing heat + sound",
                icon: "thermometer",
              },
            ],
            {
              caption:
                "Only the energy that does the intended job counts as useful.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Efficiency",
                statement:
                  "$\\eta = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%$",
              },
            ],
            steps: [
              {
                reasoning: "Useful output = energy warming the room = 1600 J.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\eta = 1600/2000 \\times 100 = 80\\%$.",
                working: "\\eta = \\frac{1600}{2000} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Any valid improvement: insulate casing (reduce casing heat), quiet fan (reduce sound), better element design.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) 1600 J (b) 80% (c) e.g. insulate the casing to reduce heat loss",
            commonErrors: [
              "Counting casing heat as useful; forgetting to multiply by 100 for %.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciep-u3-work-efficiency-notes",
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

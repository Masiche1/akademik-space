import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, energyProfileFigure } from "../figures.ts";

export const lesson153: Lesson = {
  id: "ciecy-u5-lesson-5-3",
  code: "5-3",
  title: "Energy Profiles and Applications",
  goal: "I CAN interpret energy profile diagrams and explain everyday exothermic/endothermic processes.",
  standards: ["0654 5.3"],
  vocabulary: [
    {
      term: "Energy profile diagram",
      definition:
        "Graph of energy vs reaction progress showing activation energy and ΔH.",
    },
    {
      term: "Activation energy (Ea)",
      definition: "Minimum energy needed for reaction to start.",
    },
    {
      term: "Catalyst",
      definition: "Substance that lowers Ea without being consumed.",
    },
    {
      term: "Transition state",
      definition: "High-energy intermediate at peak of profile diagram.",
    },
    {
      term: "Hand warmer",
      definition:
        "Exothermic oxidation of iron filings — practical heat source.",
    },
    {
      term: "Self-heating can",
      definition: "Exothermic reaction (e.g. CaO + H₂O) heats drink.",
    },
    {
      term: "Cold pack",
      definition: "Endothermic dissolution/ammonium nitrate absorbs heat.",
    },
    {
      term: "Thermal decomposition",
      definition: "Endothermic breakdown of compound by heat.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u5-energy-profiles",
      title: "Energy profile diagrams",
      skill:
        "Interpret energy profile diagrams for exothermic and endothermic reactions.",
      lesson: {
        sections: [
          {
            heading: "Reading the diagram",
            figure: energyProfileFigure({
              exo: true,
              caption: "Ea = reactants to peak; ΔH = reactants to products.",
            }),
            body: "Y-axis = energy, X-axis = reaction progress.\n- **Peak** = transition state; height above reactants = Ea\n- **ΔH** = energy difference products − reactants\n- Exothermic: products lower than reactants (ΔH < 0)\n- Endothermic: products higher (ΔH > 0)",
          },
          {
            heading: "Catalyst effect",
            figure: energyProfileFigure({
              exo: true,
              catalyst: true,
              caption: "Catalyst lowers Ea only — ΔH unchanged.",
            }),
            body: "A catalyst provides an alternative pathway with **lower Ea** — the peak is lower but ΔH is unchanged. More particles have sufficient energy → faster reaction.",
          },
          {
            heading: "Everyday examples",
            figure: compareTables(
              {
                title: "Exothermic",
                columns: ["", ""],
                rows: [
                  ["Hand warmers", "Oxidation of iron"],
                  ["Self-heating cans", "CaO + water"],
                  ["Respiration", "Glucose + O₂ → CO₂ + H₂O + energy"],
                ],
              },
              {
                title: "Endothermic",
                columns: ["", ""],
                rows: [
                  ["Instant cold packs", "NH₄NO₃ dissolving"],
                  ["Photosynthesis", "CO₂ + H₂O + light → glucose"],
                  ["Thermal decomposition", "CaCO₃ → CaO + CO₂"],
                ],
              },
            ),
            body: "Exothermic: combustion, respiration, neutralisation, hand warmers (Fe oxidation), self-heating cans (CaO+H₂O).\nEndothermic: thermal decomposition, photosynthesis, cold packs (NH₄NO₃ dissolving), instant ice packs.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Sketch the energy profile for an exothermic reaction with and without catalyst.",
          figure: energyProfileFigure({ exo: true, catalyst: true }),
          solution:
            "Reactants higher than products; peak above reactants = Ea; catalyst curve has lower peak, same ΔH.",
        },
      },
      questions: [
        {
          id: "ciecy-u5-energy-profiles-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an energy profile diagram, what does the peak represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Transition state / activation energy" },
              { id: "b", text: "ΔH" },
              { id: "c", text: "Products" },
              { id: "d", text: "Reactants" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ea",
                statement: "Peak = transition state; height = Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{peak} = E_a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Transition state / activation energy",
            commonErrors: ["Confusing peak height with ΔH."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does a catalyst affect an energy profile diagram?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lowers Ea, not ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Lowers activation energy (lower peak).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "ΔH unchanged.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A catalyst provides a pathway with lower activation energy (lower peak) but does not change ΔH.",
            commonErrors: ["Saying catalyst changes ΔH — it doesn't."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a hand warmer feels hot using energy profile ideas.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "Products lower energy → heat released.",
              },
            ],
            steps: [
              {
                reasoning: "Iron oxidation is exothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH negative → energy released as heat.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Heat warms contents.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "The oxidation of iron in the hand warmer is exothermic (ΔH < 0); the energy released heats the contents, so it feels warm.",
            commonErrors: [
              "Saying 'creates heat' — energy is released from chemical stores.",
            ],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Interpret an energy profile diagram for an exothermic reaction.",
          parts: [
            {
              label: "a",
              prompt: "Identify reactants, products, Ea and ΔH.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Explain the effect of a catalyst.",
              marks: 3,
            },
            { label: "c", prompt: "Give an everyday example.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement:
                  "Peak=Ea, level difference=ΔH, catalyst lowers peak.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Reactants start level; products end lower.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Peak = Ea above reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "ΔH = products − reactants < 0.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Correct labels.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lower peak = lower Ea.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Same ΔH.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any exothermic example.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) labels correct (b) lower Ea, same ΔH, faster (c) e.g. combustion",
            commonErrors: ["In (b) saying ΔH becomes more negative."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On an energy profile diagram, what does the highest point represent?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reactants" },
              { id: "b", text: "Transition state" },
              { id: "c", text: "Products" },
              { id: "d", text: "Catalyst" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy profile",
                statement:
                  "Peak is transition state; height above reactants is Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Peak corresponds to transition state.",
                working: "\\text{peak} = \\text{transition state}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Transition state",
            commonErrors: ["Calling the peak products."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "On a profile, reactants are at $50\\ \\text{kJ}$ and products at $10\\ \\text{kJ}$. Calculate $\\Delta H$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -40, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "ΔH",
                statement: "$\\Delta H = E_{products} - E_{reactants}$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract reactants from products.",
                working: "\\Delta H = 10 - 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -40\\ \\text{kJ}$.",
                working: "\\Delta H = -40",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -40\\ \\text{kJ}$",
            commonErrors: ["Reversing subtraction to get $+40$."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the energy profile for an exothermic reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement: "Products lower than reactants; peak is Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Reactants begin at higher energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Curve rises to a peak then falls to lower products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Drop is $\\Delta H < 0$, exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Reactants high, products low, peak = activation energy; exothermic $\\Delta H<0$.",
            commonErrors: ["Drawing products above reactants."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How does a catalyst appear on an energy profile diagram?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It changes product energy" },
              { id: "b", text: "It removes the peak" },
              { id: "c", text: "It raises the peak" },
              { id: "d", text: "It lowers the peak" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Lower Ea means lower peak.",
              },
            ],
            steps: [
              {
                reasoning: "Catalyst gives lower activation-energy peak.",
                working: "E_a \\downarrow \\to \\text{lower peak}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** It lowers the peak",
            commonErrors: ["Saying catalyst removes activation energy."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Reactants are at $20\\ \\text{kJ}$ and the transition-state peak is at $100\\ \\text{kJ}$. Calculate activation energy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 80, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activation energy",
                statement: "$E_a = E_{peak} - E_{reactants}$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract reactant energy from peak.",
                working: "E_a = 100 - 20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E_a = 80\\ \\text{kJ}$.",
                working: "E_a = 80",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E_a = 80\\ \\text{kJ}$",
            commonErrors: ["Measuring to products instead of reactants."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a catalyst speeds up a reaction without changing $\\Delta H$.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement:
                  "Lowers Ea only; reactant/product energies unchanged.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Catalyst provides alternative pathway with lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More particles have sufficient energy to react.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactants and products energies are unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore $\\Delta H$ stays the same while rate increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Catalyst lowers Ea so more particles react per second, but reactant/product energies are unchanged so $\\Delta H$ is unchanged.",
            commonErrors: ["Saying catalyst changes overall energy released."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an endothermic reaction on an energy profile, products are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lower than reactants" },
              { id: "b", text: "Higher than reactants" },
              { id: "c", text: "At the peak" },
              { id: "d", text: "Equal to reactants" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "$\\Delta H > 0$, products higher.",
              },
            ],
            steps: [
              {
                reasoning: "Endothermic absorbs energy, products higher.",
                working: "E_{products} > E_{reactants}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Higher than reactants",
            commonErrors: ["Reversing exo/endo."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Uncatalysed Ea is $90\\ \\text{kJ}$ and catalysed Ea is $60\\ \\text{kJ}$. Calculate the reduction in activation energy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 30, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Activation energy",
                statement: "Reduction = uncatalysed − catalysed.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract catalysed from uncatalysed.",
                working: "90 - 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reduction = $30\\ \\text{kJ}$.",
                working: "\\Delta E_a = 30",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$30\\ \\text{kJ}$",
            commonErrors: ["Adding instead of subtracting."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe how an energy profile changes when a catalyst is added to an exothermic reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst on profile",
                statement: "Lower peak, same ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Original peak represents higher Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Catalysed curve has a lower peak.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Start and end energies remain unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Therefore $\\Delta H$ is unchanged but rate increases.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Catalyst lowers the peak (lower Ea) while keeping reactant/product energies and $\\Delta H$ unchanged.",
            commonErrors: ["Changing the product energy level."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is plotted on the x-axis of an energy profile diagram?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time only" },
              { id: "b", text: "Energy" },
              { id: "c", text: "Reaction progress" },
              { id: "d", text: "Temperature" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Energy profile",
                statement: "X-axis = reaction progress; Y-axis = energy.",
              },
            ],
            steps: [
              {
                reasoning: "Progress goes from reactants to products.",
                working: "x = \\text{progress}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Reaction progress",
            commonErrors: ["Putting energy on x-axis."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Reactants are at $10\\ \\text{kJ}$ and the peak is at $70\\ \\text{kJ}$. Calculate activation energy.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 60, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activation energy",
                statement: "$E_a = E_{peak} - E_{reactants}$.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract reactants from peak.",
                working: "70 - 10",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$E_a = 60\\ \\text{kJ}$.",
                working: "E_a = 60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$E_a = 60\\ \\text{kJ}$",
            commonErrors: ["Using products instead of reactants."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Describe the energy profile for an endothermic reaction and explain what $\\Delta H$ represents.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic profile",
                statement: "Products higher than reactants; $\\Delta H > 0$.",
              },
            ],
            steps: [
              {
                reasoning: "Reactants begin at lower energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Curve rises to a peak then falls to higher products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$\\Delta H$ is the vertical difference products − reactants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Positive $\\Delta H$ means energy absorbed, endothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Products are higher than reactants; $\\Delta H = E_{products}-E_{reactants} > 0$, so energy is absorbed.",
            commonErrors: ["Making products lower than reactants."],
          },
        },
      ],
    },
    {
      id: "ciecy-u5-applications",
      title: "Everyday energy changes",
      skill: "Classify everyday processes as exothermic or endothermic.",
      lesson: {
        sections: [
          {
            heading: "Classification",
            figure: compareTables(
              {
                title: "Exothermic uses",
                columns: ["", ""],
                rows: [
                  ["Combustion engines", "Release heat → motion"],
                  ["Hand warmers", "Slow oxidation releases heat"],
                ],
              },
              {
                title: "Endothermic uses",
                columns: ["", ""],
                rows: [
                  ["Cold packs", "Dissolution absorbs heat"],
                  ["Refrigeration", "Evaporation absorbs heat"],
                ],
              },
            ),
            body: "| Exothermic (ΔH<0) | Endothermic (ΔH>0) |\n|---|---|\n| Combustion | Thermal decomposition |\n| Respiration | Photosynthesis |\n| Neutralisation | Dissolving NH₄NO₃ |\n| Hand warmers | Cold packs |\n| CaO + H₂O | Electrolysis |",
          },
          {
            heading: "Practical uses",
            figure: acctTable(
              ["Application", "Energy type", "How it works"],
              [
                [
                  "Hand warmer",
                  "Exothermic",
                  "Iron oxidises slowly, releasing heat",
                ],
                ["Cold pack", "Endothermic", "Salt dissolves, absorbing heat"],
                ["Self-heating meal", "Exothermic", "CaO + H₂O releases heat"],
              ],
              {
                caption:
                  "The same chemistry powers everyday heating and cooling devices.",
              },
            ),
            body: "- Hand warmers: Fe oxidation releases heat\n- Self-heating cans: CaO + H₂O → Ca(OH)₂ exothermic\n- Cold packs: NH₄NO₃ dissolves endothermically\n- Thermal decomposition: CaCO₃ → CaO + CO₂ needs heat",
          },
          {
            heading: "Key idea",
            body: "Exothermic = feels warm, ΔH negative. Endothermic = feels cold, ΔH positive. Always check: does the process release or absorb heat?",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Is dissolving ammonium nitrate in water exothermic or endothermic?",
          figure: energyProfileFigure({
            exo: false,
            reactantsLabel: "NH₄NO₃(s) + H₂O",
            productsLabel: "solution",
            caption:
              "Endothermic: the solution gets colder — energy absorbed from surroundings.",
          }),
          solution:
            "Endothermic — the solution gets cold because heat is absorbed from surroundings.",
        },
      },
      questions: [
        {
          id: "ciecy-u5-applications-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combustion" },
              { id: "b", text: "Photosynthesis" },
              { id: "c", text: "Respiration" },
              { id: "d", text: "Neutralisation" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Endothermic",
                statement: "Absorbs heat: photosynthesis, decomposition.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{photosynthesis}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Photosynthesis",
            commonErrors: ["Respiration is exothermic (releases energy)."],
          },
        },
        {
          id: "ciecy-u5-applications-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a cold pack feel cold?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Endothermic",
                statement: "Absorbs heat from surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolution is endothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Absorbs heat from skin/surroundings.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The dissolving reaction inside the cold pack is endothermic — it absorbs heat from your skin and surroundings, so it feels cold.",
            commonErrors: ["Saying 'creates cold' — heat is absorbed."],
          },
        },
        {
          id: "ciecy-u5-applications-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why CaO + H₂O is used in self-heating cans.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Exothermic",
                statement: "CaO + H₂O releases heat.",
              },
            ],
            steps: [
              { reasoning: "Reaction is exothermic.", marks: 1, markCode: "M" },
              { reasoning: "Releases heat energy.", marks: 1, markCode: "M" },
              { reasoning: "Heats drink contents.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "CaO + H₂O → Ca(OH)₂ is strongly exothermic; the heat released warms the drink without external heating.",
            commonErrors: ["Not identifying it as exothermic."],
          },
        },
        {
          id: "ciecy-u5-applications-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Classify processes and explain the energy changes.",
          parts: [
            {
              label: "a",
              prompt: "Classify combustion, photosynthesis, neutralisation.",
              marks: 3,
            },
            { label: "b", prompt: "Explain an endothermic example.", marks: 3 },
            { label: "c", prompt: "Explain an exothermic example.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy changes",
                statement: "Exo: releases heat; endo: absorbs heat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Combustion exo.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Photosynthesis endo.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Neutralisation exo.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Any endothermic example.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Absorbs heat → surroundings cool.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "ΔH positive.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Any exothermic example.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Releases heat → surroundings warm.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "ΔH negative.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) exo/endo/exo (b) absorbs heat, ΔH>0 (c) releases heat, ΔH<0",
            commonErrors: ["In (a) mixing up photosynthesis and respiration."],
          },
        },
        {
          id: "ciecy-u5-applications-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Photosynthesis" },
              { id: "b", text: "Respiration" },
              { id: "c", text: "Combustion" },
              { id: "d", text: "Neutralisation" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Photosynthesis",
                statement: "Absorbs light energy; $\\Delta H>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Photosynthesis stores energy in glucose.",
                working: "\\text{photosynthesis} \\to \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Photosynthesis",
            commonErrors: ["Confusing with respiration."],
          },
        },
        {
          id: "ciecy-u5-applications-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A cold pack causes the temperature to fall by $5\\ \\text{°C}$. State the sign and value of $\\Delta T$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -5, unit: "°C" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Temperature change",
                statement:
                  "$\\Delta T = T_{final} - T_{initial}$; falling temperature is negative.",
              },
            ],
            steps: [
              {
                reasoning: "Temperature decreases, so $\\Delta T$ is negative.",
                working: "\\Delta T = -5\\ \\text{°C}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State signed value.",
                working: "\\Delta T = -5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta T = -5\\ \\text{°C}$",
            commonErrors: ["Giving $+5\\ \\text{°C}."],
          },
        },
        {
          id: "ciecy-u5-applications-q7",
          difficulty: "core",
          totalMarks: 3,
          stem: "Classify combustion, respiration and neutralisation as exothermic or endothermic.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Classification",
                statement: "All three release heat to surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Combustion releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Respiration releases energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Neutralisation releases energy; all are exothermic.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "All three are exothermic.",
            commonErrors: ["Classifying respiration as endothermic."],
          },
        },
        {
          id: "ciecy-u5-applications-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why does a self-heating can warm a drink?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The reaction is endothermic" },
              { id: "b", text: "It absorbs heat from the drink" },
              { id: "c", text: "CaO + H₂O is exothermic" },
              { id: "d", text: "The can is heated externally" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Self-heating cans",
                statement: "CaO + H₂O → Ca(OH)₂ releases heat.",
              },
            ],
            steps: [
              {
                reasoning: "Reaction is exothermic.",
                working: "CaO + H_2O \\to \\text{heat}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** CaO + H₂O is exothermic",
            commonErrors: ["Saying it absorbs heat."],
          },
        },
        {
          id: "ciecy-u5-applications-q9",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A hand warmer releases $1\\ \\text{kJ}$ of heat. State $\\Delta H$ for the reaction inside.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -1, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Enthalpy sign",
                statement: "Released heat gives negative $\\Delta H$.",
              },
            ],
            steps: [
              {
                reasoning: "Exothermic releases heat.",
                working: "\\Delta H = -1\\ \\text{kJ}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State negative value.",
                working: "\\Delta H = -1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -1\\ \\text{kJ}$",
            commonErrors: ["Giving $+1\\ \\text{kJ}."],
          },
        },
        {
          id: "ciecy-u5-applications-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why dissolving ammonium nitrate in water is used in cold packs.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Cold packs",
                statement:
                  "Endothermic dissolution absorbs heat from surroundings.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolving NH₄NO₃ is endothermic.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It absorbs heat from the pack and surroundings.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Temperature falls, so the pack feels cold.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H > 0$ for the process.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NH₄NO₃ dissolves endothermically, absorbing heat and cooling the pack; $\\Delta H>0$.",
            commonErrors: ["Saying it releases cold rather than absorbs heat."],
          },
        },
        {
          id: "ciecy-u5-applications-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which process is endothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combustion" },
              { id: "b", text: "Hand warmer" },
              { id: "c", text: "Electrolysis" },
              { id: "d", text: "CaO + H₂O" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electrolysis",
                statement: "Electrolysis requires electrical energy input.",
              },
            ],
            steps: [
              {
                reasoning: "Electrolysis is driven by electrical energy.",
                working: "\\text{electrolysis} \\to \\text{endo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Electrolysis",
            commonErrors: ["Classifying electrolysis as exothermic."],
          },
        },
        {
          id: "ciecy-u5-applications-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Thermal decomposition of calcium carbonate absorbs $178\\ \\text{kJ}$ per mole. State $\\Delta H$.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 178, unit: "kJ/mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Thermal decomposition",
                statement: "Endothermic; $\\Delta H>0$.",
              },
            ],
            steps: [
              {
                reasoning: "Absorbed energy gives positive $\\Delta H$.",
                working: "\\Delta H = +178\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State positive value.",
                working: "+178\\ \\text{kJ/mol}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = +178\\ \\text{kJ/mol}$",
            commonErrors: ["Giving negative sign."],
          },
        },
        {
          id: "ciecy-u5-applications-q13",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Compare hand warmers and cold packs in terms of energy changes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Energy applications",
                statement: "Hand warmers exothermic; cold packs endothermic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hand warmers use oxidation of iron, an exothermic reaction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "They release heat, warming the user.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cold packs use endothermic dissolution of ammonium nitrate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They absorb heat, cooling the user; opposite $\\Delta H$ signs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Hand warmers are exothermic ($\\Delta H<0$) releasing heat; cold packs are endothermic ($\\Delta H>0$) absorbing heat.",
            commonErrors: ["Reversing which is exothermic."],
          },
        },
        {
          id: "ciecy-u5-applications-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which process is exothermic?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cold pack" },
              { id: "b", text: "Respiration" },
              { id: "c", text: "Thermal decomposition" },
              { id: "d", text: "Photosynthesis" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Respiration",
                statement: "Releases energy from food.",
              },
            ],
            steps: [
              {
                reasoning: "Respiration releases energy.",
                working: "\\text{respiration} \\to \\text{exo}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Respiration",
            commonErrors: ["Confusing with photosynthesis."],
          },
        },
        {
          id: "ciecy-u5-applications-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Neutralisation releases $57\\ \\text{kJ}$ per mole of water. Calculate $\\Delta H$ for $0.5\\ \\text{mol}$ of water formed.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: -28.5, unit: "kJ" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Enthalpy change",
                statement:
                  "$\\Delta H = -57 \\times n$ for exothermic neutralisation.",
              },
            ],
            steps: [
              {
                reasoning: "Multiply by moles: $-57 \\times 0.5$.",
                working: "-57 \\times 0.5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$\\Delta H = -28.5\\ \\text{kJ}$.",
                working: "\\Delta H = -28.5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$\\Delta H = -28.5\\ \\text{kJ}$",
            commonErrors: ["Giving positive sign."],
          },
        },
        {
          id: "ciecy-u5-applications-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Give two everyday uses of exothermic and two of endothermic processes.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Applications",
                statement: "Exothermic warms; endothermic cools.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Name two exothermic uses, e.g. hand warmers, self-heating cans.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explain they release heat.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Name two endothermic uses, e.g. cold packs, thermal decomposition.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Explain they absorb heat/cool.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic: hand warmers, self-heating cans; endothermic: cold packs, thermal decomposition.",
            commonErrors: ["Listing only one type."],
          },
        },
        {
          id: "ciecy-u5-energy-profiles-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the energy profile for a reaction. Curve A is uncatalysed and curve B is catalysed. Answer the questions using the profile.",
          figure: energyProfileFigure({ exo: true, catalyst: true }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Energy profile",
                statement:
                  "Peak height = activation energy; product level below reactants = exothermic (ΔH < 0).",
              },
            ],
            steps: [
              {
                reasoning:
                  "Products are lower in energy than reactants → exothermic, ΔH negative.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Curve B has a lower peak → catalyst provides an alternative pathway with lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both curves end at the same product level → ΔH unchanged by the catalyst.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Exothermic reaction (ΔH < 0); the catalyst lowers activation energy but does not change ΔH.",
            commonErrors: [
              "Saying the catalyst changes ΔH — it only changes Ea.",
              "Calling the reaction endothermic because the peak is above the reactants — compare products to reactants.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u5-profiles-apps-notes",
      title: "Energy profiles and applications — revision notes",
      summary:
        "Energy profile diagrams, catalysts, everyday exo/endo processes.",
      sections: [
        {
          heading: "Key facts",
          body: "Peak=Ea, level difference=ΔH. Catalyst lowers Ea not ΔH. Exothermic: combustion, respiration, neutralisation, hand warmers. Endothermic: photosynthesis, decomposition, cold packs.",
        },
        {
          heading: "Exam technique",
          body: "- Exothermic ΔH<0, products lower on diagram.\n- Endothermic ΔH>0, products higher.\n- Catalyst: lower peak, same ΔH.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { acctTable, collisionFigure } from "../figures.ts";

export const lesson161: Lesson = {
  id: "ciecy-u6-lesson-6-1",
  code: "6-1",
  title: "Reaction Rates and Equilibrium",
  goal: "I CAN explain factors affecting reaction rate and describe reversible reactions and equilibrium.",
  standards: ["0654 6.1", "0654 6.2"],
  vocabulary: [
    {
      term: "Rate of reaction",
      definition: "How quickly reactants are used up / products formed.",
    },
    {
      term: "Collision theory",
      definition:
        "Reactions occur when particles collide with sufficient energy (≥Ea) and correct orientation.",
    },
    {
      term: "Catalyst",
      definition:
        "Substance that speeds reaction by lowering Ea; unchanged at end.",
    },
    {
      term: "Reversible reaction",
      definition: "Can proceed in both directions (⇌).",
    },
    {
      term: "Dynamic equilibrium",
      definition:
        "Forward and reverse rates equal; concentrations constant but reactions continue.",
    },
    {
      term: "Le Chatelier's principle",
      definition:
        "System at equilibrium shifts to oppose any change in conditions.",
    },
    {
      term: "Surface area",
      definition: "More exposed surface → more collisions → faster rate.",
    },
    {
      term: "Concentration",
      definition:
        "Higher concentration → more frequent collisions → faster rate.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u6-rates",
      title: "Factors affecting rate",
      skill:
        "Explain how temperature, concentration, surface area and catalysts affect rate using collision theory.",
      lesson: {
        sections: [
          {
            heading: "Collision theory",
            figure: collisionFigure(),
            body: "A reaction happens when particles **collide with enough energy (≥ activation energy)** and **correct orientation**. Rate depends on collision frequency and success fraction.",
          },
          {
            heading: "Factors",
            figure: acctTable(
              ["Factor", "Effect on rate", "Why"],
              [
                [
                  "Concentration",
                  "Increases",
                  "More particles → more collisions",
                ],
                [
                  "Pressure (gases)",
                  "Increases",
                  "Particles closer → more collisions",
                ],
                ["Surface area", "Increases", "More area exposed to collide"],
                [
                  "Temperature",
                  "Increases greatly",
                  "Particles move faster + more have Ea",
                ],
              ],
              {
                caption:
                  "All four factors work by increasing the frequency of successful collisions.",
              },
            ),
            body: "| Factor | Effect | Why |\n|---|---|---|\n| Temperature ↑ | faster | more KE → more collisions exceed Ea |\n| Concentration ↑ | faster | more particles → more collisions |\n| Surface area ↑ | faster | more exposed particles |\n| Catalyst | faster | lowers Ea → higher success fraction |",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does powdered calcium carbonate react faster with acid than lumps?",
          figure: collisionFigure({
            caption:
              "Powder has far more surface area → many more particles exposed to the acid.",
          }),
          solution:
            "Powder has greater surface area → more particles exposed → more frequent collisions → faster rate.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-rates-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to collision theory, what must particles have to react?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "High temperature only" },
              {
                id: "b",
                text: "Collision with energy ≥ Ea and correct orientation",
              },
              { id: "c", text: "Any collision" },
              { id: "d", text: "A catalyst present" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collision theory",
                statement: "Need sufficient energy + correct orientation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{energy + orientation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Collision with energy ≥ Ea and correct orientation",
            commonErrors: ["Thinking any collision works."],
          },
        },
        {
          id: "ciecy-u6-rates-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways to increase the rate of a reaction between a solid and a solution.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rate factors",
                statement:
                  "Surface area, concentration, temperature, catalyst.",
              },
            ],
            steps: [
              {
                reasoning: "Increase surface area (powder).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increase concentration or temperature.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Powder the solid (more surface area) and increase concentration or temperature of the solution.",
            commonErrors: ["Only one method — need two."],
          },
        },
        {
          id: "ciecy-u6-rates-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why increasing temperature increases reaction rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement: "Higher T → more KE → more successful collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Particles gain kinetic energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More collisions exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collision frequency also increases.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude faster rate.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Higher temperature gives particles more kinetic energy, so a greater proportion of collisions exceed activation energy and collision frequency rises — both increasing rate.",
            commonErrors: [
              "Only citing 'more collisions' without energy aspect.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Use collision theory to explain how a catalyst increases rate.",
          parts: [
            {
              label: "a",
              prompt: "Describe what a catalyst does to activation energy.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain the effect on collision success.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State two properties of a catalyst.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalysis",
                statement:
                  "Lower Ea → more successful collisions; catalyst unchanged.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Provides alternative pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Lower Ea than uncatalysed.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "More particles have E ≥ Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Higher fraction of successful collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Conclude faster rate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Not consumed / unchanged at end.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Specific to reaction.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "(a) lowers Ea via alternative path (b) more collisions exceed Ea (c) not consumed, specific",
            commonErrors: ["In (c) saying catalyst is 'used up'."],
          },
        },
        {
          id: "ciecy-u6-rates-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which factor does NOT affect the rate of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Colour of the mixture" },
              { id: "b", text: "Surface area" },
              { id: "c", text: "Concentration" },
              { id: "d", text: "Temperature" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rate factors",
                statement:
                  "Temperature, concentration, surface area, catalyst.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{colour has no effect}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Colour of the mixture",
            commonErrors: ["Thinking any visible property affects rate."],
          },
        },
        {
          id: "ciecy-u6-rates-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does powdered calcium carbonate react faster with dilute acid than large lumps?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acid reacts only with powder" },
              { id: "b", text: "Powder is hotter" },
              { id: "c", text: "Powder has a catalyst" },
              { id: "d", text: "Greater surface area exposed to acid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Surface area",
                statement: "More exposed particles → more collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{surface area} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Greater surface area exposed to acid",
            commonErrors: [
              "Thinking particle size affects energy per collision.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A reaction produces product at a rate of 0.04 mol/s. Calculate the amount of product formed in 25 s.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 1.0, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "amount = rate \\times time.",
              },
            ],
            steps: [
              {
                reasoning: "amount = rate \\times t.",
                working: "n = 0.04 \\times 25",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "n = 1.0 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.0 mol",
            commonErrors: ["Dividing by time instead of multiplying."],
          },
        },
        {
          id: "ciecy-u6-rates-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A reaction takes 80 s at 25 °C. If the rate doubles for every 10 °C rise, calculate the time taken at 45 °C.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 20, unit: "s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature and rate",
                statement:
                  "Rate \\propto 2^{\\Delta T/10}; time is inversely proportional.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Temperature rises 20 °C → rate increases by factor 4.",
                working: "2^{20/10} = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Time = 80 \\div 4 = 20 s.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 s",
            commonErrors: [
              "Halving the time instead of quartering for a 20 °C rise.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Particles collide 600 times per second and 4% of collisions are effective. (a) Calculate the number of effective collisions per second. (b) A catalyst doubles the fraction of effective collisions; calculate the new number of effective collisions per second.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 24 },
              { label: "b", answer: 48 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Effective collisions",
                statement:
                  "effective collisions/s = total collisions \\times fraction.",
              },
            ],
            steps: [
              {
                reasoning: "0.04 \\times 600 = 24 effective collisions/s.",
                working: "0.04 \\times 600",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Fraction doubles to 8%.", marks: 1, markCode: "M" },
              {
                reasoning: "0.08 \\times 600 = 48.",
                working: "0.08 \\times 600",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 24 (b) 48",
            commonErrors: [
              "Doubling the collision frequency instead of the fraction.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The rate of a reaction is 0.025 mol/s at 30 °C and 0.10 mol/s at 50 °C. Calculate the factor by which the rate increased and the percentage increase.",
          response: {
            type: "numeric",
            parts: [
              { label: "factor", answer: 4 },
              { label: "percentage increase", answer: 300, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate ratio",
                statement:
                  "factor = rate2/rate1; percentage increase = (factor - 1) \\times 100.",
              },
            ],
            steps: [
              {
                reasoning: "factor = 0.10 \\div 0.025 = 4.",
                working: "0.10 / 0.025",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Increase = (4 - 1) \\times 100 = 300%.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both answers correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Factor 4; 300% increase",
            commonErrors: [
              "Quoting 400% as the increase — that is the final percentage of the original.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two economic advantages of using a catalyst in an industrial process.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst benefits",
                statement:
                  "Faster rate at lower temperature saves energy and time.",
              },
            ],
            steps: [
              {
                reasoning: "Lower Ea allows lower operating temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Saves energy cost / increases production rate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Catalysts allow the process to run at a lower temperature (saving energy) and give a faster rate, increasing production.",
            commonErrors: [
              "Claiming a catalyst increases the yield of product.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why increasing the surface area of a solid reactant increases the rate of reaction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Surface area",
                statement: "More exposed particles → more frequent collisions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Smaller pieces expose more particles to the other reactant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collision frequency increases.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rate increases (more effective collisions per second).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Breaking a solid into smaller pieces exposes more particles to the reactant, so collisions occur more frequently and the rate increases.",
            commonErrors: [
              "Saying particles move faster — speed is unchanged.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which change would NOT increase the rate of reaction between two gases?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decreasing the volume" },
              { id: "b", text: "Adding a catalyst" },
              { id: "c", text: "Increasing temperature" },
              { id: "d", text: "Increasing pressure" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas rate factors",
                statement:
                  "Pressure/temperature/catalyst increase rate; lower volume raises pressure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Decreasing volume increases pressure → faster, not slower.",
                working: "\\text{V} \\downarrow \\Rightarrow P \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Decreasing the volume (it raises pressure, increasing rate)",
            commonErrors: [
              "Thinking lower volume means fewer collisions — concentration rises.",
            ],
          },
        },
        {
          id: "ciecy-u6-rates-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Use collision theory to explain factors affecting rate.",
          parts: [
            {
              label: "a",
              prompt: "Explain how concentration affects rate.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain how temperature affects rate.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain how a catalyst affects rate.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collision theory",
                statement:
                  "Rate depends on frequency and success of effective collisions.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Higher concentration → more particles per volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More frequent collisions → faster rate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Higher T → particles move faster.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More collisions and more exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Biggest effect on rate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Lowers Ea via alternative pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher fraction of collisions succeed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Catalyst unchanged at end.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) more particles→more collisions (b) faster+more exceed Ea (c) lower Ea→more successes",
            commonErrors: ["In (b) ignoring the energy aspect of temperature."],
          },
        },
        {
          id: "ciecy-u6-rates-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A collision is 'effective' only if particles have:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "High speed only" },
              { id: "b", text: "A catalyst nearby" },
              { id: "c", text: "Energy ≥ Ea and correct orientation" },
              { id: "d", text: "Low mass only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Effective collision",
                statement: "Energy + orientation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E \\geq E_a + \\text{orientation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Energy ≥ Ea and correct orientation",
            commonErrors: ["Speed alone is not sufficient."],
          },
        },
        {
          id: "ciecy-u6-rates-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Increasing the concentration of a reactant in solution increases the rate because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "More collisions occur per second" },
              { id: "b", text: "Particles move faster" },
              { id: "c", text: "Particles become larger" },
              { id: "d", text: "Activation energy falls" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Concentration",
                statement: "More particles per volume → more collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{collisions/s} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** More collisions occur per second",
            commonErrors: [
              "Concentration does not change particle speed or Ea.",
            ],
          },
        },
      ],
    },
    {
      id: "ciecy-u6-equilibrium",
      title: "Reversible reactions and equilibrium",
      skill:
        "Describe reversible reactions, dynamic equilibrium and Le Chatelier's principle.",
      lesson: {
        sections: [
          {
            heading: "Reversible reactions",
            figure: acctTable(
              ["Feature", "Detail"],
              [
                ["Symbol", "⇌ instead of →"],
                ["Forward rate", "Decreases as reactants are used up"],
                ["Reverse rate", "Increases as products build up"],
                ["Equilibrium", "Forward and reverse rates equal"],
              ],
              {
                caption:
                  "Reactions never truly stop — they reach dynamic equilibrium.",
              },
            ),
            body: "Written with **⇌** — products can react back to reactants. At **dynamic equilibrium**: forward rate = reverse rate, concentrations constant (but reactions continue). Closed system required.",
          },
          {
            heading: "Le Chatelier's principle",
            figure: acctTable(
              ["Change", "Equilibrium shifts"],
              [
                ["Concentration of reactant increased", "Forward (right)"],
                ["Concentration of product increased", "Reverse (left)"],
                [
                  "Pressure increased (fewer gas molecules side)",
                  "Towards fewer moles of gas",
                ],
                ["Temperature increased", "In endothermic direction"],
              ],
              { caption: "The system opposes the change applied." },
            ),
            body: "System at equilibrium **opposes** any imposed change:\n- **Concentration ↑** of a reactant → shifts right (more product).\n- **Pressure ↑** (gases) → shifts to fewer gas molecules.\n- **Temperature ↑** → shifts in endothermic direction.",
          },
          {
            heading: "Industrial example",
            figure: acctTable(
              ["Condition", "Haber process choice", "Reason"],
              [
                ["Pressure", "200 atm", "Favours fewer gas molecules (4→2)"],
                ["Temperature", "450°C", "Compromise: fast rate vs yield"],
                ["Catalyst", "Iron", "Speeds reaction without being used up"],
              ],
              { caption: "Industrial conditions balance rate against yield." },
            ),
            body: "Haber process: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure (4 gases→2), moderate temp (rate vs yield trade-off), iron catalyst.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "For N₂ + 3H₂ ⇌ 2NH₃, predict the effect of increasing pressure.",
          figure: acctTable(
            ["Species", "Gas moles"],
            [
              ["Reactants: N₂ + 3H₂", "4 mol gas"],
              ["Product: 2NH₃", "2 mol gas"],
              ["Pressure ↑", "Shifts right → more NH₃"],
            ],
            {
              caption:
                "Higher pressure favours the side with fewer gas molecules.",
            },
          ),
          solution:
            "4 gas molecules → 2, so higher pressure shifts equilibrium right, favouring NH₃ production.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-equilibrium-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At dynamic equilibrium, what is true about the forward and reverse reaction rates?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are equal" },
              { id: "b", text: "Reverse is faster" },
              { id: "c", text: "Both are zero" },
              { id: "d", text: "Forward is faster" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Rates equal, concentrations constant.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{rates equal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** They are equal",
            commonErrors: [
              "Thinking reactions stop — they continue at equal rates.",
            ],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Le Chatelier's principle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "Equilibrium shifts to oppose changes.",
              },
            ],
            steps: [
              { reasoning: "State principle.", marks: 1, markCode: "M" },
              { reasoning: "Give example of shift.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "If a system at equilibrium is disturbed, it shifts position to oppose the change (e.g. adding reactant shifts toward products).",
            commonErrors: [
              "Saying equilibrium 'returns to original' — it shifts to a new position.",
            ],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For 2SO₂ + O₂ ⇌ 2SO₃ (exothermic), predict the effect of increasing temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement: "↑T shifts toward endothermic direction.",
              },
            ],
            steps: [
              { reasoning: "Forward is exothermic.", marks: 1, markCode: "M" },
              {
                reasoning: "↑T favours endothermic = reverse.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium shifts left, less SO₃.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increasing temperature shifts equilibrium left (toward reactants/endothermic direction), decreasing SO₃ yield — though rate increases.",
            commonErrors: [
              "Saying more product — exothermic reactions favour reactants when heated.",
            ],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain dynamic equilibrium in a reversible reaction.",
          parts: [
            {
              label: "a",
              prompt: "Define reversible reaction and give an example.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe what happens at dynamic equilibrium.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State the conditions needed for equilibrium.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement:
                  "⇌ reaction, equal rates, closed system, constant concentrations.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Proceeds both directions ⇌.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Example: Haber/Contact process.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Forward rate = reverse rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Concentrations constant but reactions continue.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Closed system (no mass loss).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Constant temperature.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Complete conditions.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ⇌ both directions, e.g. Haber (b) equal rates, constant conc., reactions continue (c) closed system, constant temp",
            commonErrors: ["In (c) forgetting closed system requirement."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which symbol shows a reversible reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "⇌" },
              { id: "b", text: "=" },
              { id: "c", text: "←" },
              { id: "d", text: "→" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Reversible arrow",
                statement: "⇌ means reaction proceeds both ways.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\rightleftharpoons",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** ⇌",
            commonErrors: ["Using → which implies one direction only."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "For N₂ + 3H₂ ⇌ 2NH₃, increasing the pressure shifts the equilibrium:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Right, toward NH₃" },
              { id: "b", text: "Left, toward reactants" },
              { id: "c", text: "No change" },
              { id: "d", text: "Depends on temperature" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure effect",
                statement: "Higher P favours fewer gas molecules.",
              },
            ],
            steps: [
              {
                reasoning: "4 mol gas → 2 mol gas.",
                working: "4 \\to 2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Right, toward NH₃",
            commonErrors: ["Counting atoms instead of gas molecules."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A closed system at equilibrium contains 0.50 mol of product. The forward reaction rate equals the reverse rate. State the concentration of reactants compared with products and justify in one word.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Concentrations remain constant.",
              },
            ],
            steps: [
              {
                reasoning: "Concentrations stay constant.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "They do not have to be equal — 'constant' is the key word.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Constant — concentrations remain unchanged because forward and reverse rates are equal.",
            commonErrors: ["Saying concentrations must be equal."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For the exothermic reaction N₂ + 3H₂ ⇌ 2NH₃, state the effect on equilibrium position of (a) increasing temperature, (b) decreasing temperature.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement: "Shift favours endothermic direction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Increasing T favours reverse (endothermic) → shifts left.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) Decreasing T favours forward (exothermic) → shifts right.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) shifts left, less NH₃ (b) shifts right, more NH₃",
            commonErrors: [
              "Reversing the temperature effect for an exothermic reaction.",
            ],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "For 2SO₂ + O₂ ⇌ 2SO₃, predict the effect of increasing pressure and explain the reasoning.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure effect",
                statement: "P↑ favours fewer moles of gas.",
              },
            ],
            steps: [
              {
                reasoning: "Count gas molecules: 3 left, 2 right.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Higher pressure favours fewer molecules → right.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "More SO₃ formed.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Shifts right — 3 mol gas → 2 mol gas, so higher pressure favours SO₃.",
            commonErrors: ["Forgetting O₂ is a gas in the count."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why a catalyst does not change the position of equilibrium, only the rate at which equilibrium is reached.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst and equilibrium",
                statement: "Lowers Ea for both directions equally.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Catalyst lowers Ea for forward AND reverse equally.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both rates increase equally → equilibrium position unchanged.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Equilibrium reached faster.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A catalyst speeds up both forward and reverse reactions equally, so equilibrium is reached faster but the position (concentrations) is unchanged.",
            commonErrors: [
              "Claiming a catalyst shifts equilibrium toward products.",
            ],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must a system be closed for dynamic equilibrium to be established?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Closed system",
                statement: "No matter loss → constant concentrations.",
              },
            ],
            steps: [
              {
                reasoning: "Open system loses reactants/products.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Concentrations cannot stay constant without closed system.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "In an open system matter escapes, so concentrations keep changing and equilibrium cannot be maintained.",
            commonErrors: ["Confusing 'closed' with 'no heat exchange'."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "For the reaction 4NH₃ + 5O₂ ⇌ 4NO + 6H₂O, predict the effect of increasing pressure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure effect",
                statement: "P↑ favours fewer gas moles.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Left: 4 + 5 = 9 mol gas; right: 4 + 6 = 10 mol gas.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fewer moles on left → pressure increase shifts left.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fewer NO and H₂O produced.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Shifts left — 9 mol gas reactants vs 10 mol gas products, so higher pressure favours the reactants.",
            commonErrors: ["Miscalculating total gas moles on one side."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "At dynamic equilibrium, the concentrations of reactants and products are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Still changing" },
              { id: "b", text: "Zero" },
              { id: "c", text: "Constant but not necessarily equal" },
              { id: "d", text: "Equal to each other" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Constant concentrations.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant} \\neq \\text{equal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Constant but not necessarily equal",
            commonErrors: ["Confusing 'constant' with 'equal'."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Apply Le Chatelier's principle to N₂ + 3H₂ ⇌ 2NH₃ (exothermic).",
          parts: [
            { label: "a", prompt: "Effect of increasing pressure.", marks: 2 },
            {
              label: "b",
              prompt: "Effect of decreasing temperature.",
              marks: 2,
            },
            { label: "c", prompt: "Effect of adding a catalyst.", marks: 2 },
            {
              label: "d",
              prompt: "Effect of removing NH₃ as it forms.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "System opposes imposed changes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "P↑ → fewer gas moles (4→2) → shifts right.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "More NH₃.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "T↓ → exothermic direction → shifts right.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "No shift — faster equilibrium only.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "d",
                reasoning: "Removing product → shifts right to replace it.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) right (b) right (c) no shift (d) right",
            commonErrors: ["In (c) claiming catalyst shifts equilibrium."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which condition is essential for dynamic equilibrium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very high temperature" },
              { id: "b", text: "Closed system" },
              { id: "c", text: "Open container" },
              { id: "d", text: "A catalyst" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Equilibrium conditions",
                statement: "Closed system, constant temperature.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{closed system}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Closed system",
            commonErrors: ["Thinking equilibrium needs a catalyst."],
          },
        },
        {
          id: "ciecy-u6-equilibrium-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "For an exothermic reversible reaction, increasing the temperature shifts the equilibrium:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Depends on pressure" },
              { id: "b", text: "No change" },
              { id: "c", text: "Toward reactants" },
              { id: "d", text: "Toward products" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature effect",
                statement: "T↑ favours endothermic direction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{T} \\uparrow \\to \\text{reverse}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Toward reactants",
            commonErrors: ["Thinking heat always favours products."],
          },
        },
        {
          id: "ciecy-u6-rates-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows particles colliding. Only collisions with energy greater than the activation energy and correct orientation lead to reaction. A student heats the mixture. Explain, using collision theory, why the rate increases — and why it increases more than proportionally.",
          figure: collisionFigure({
            caption:
              "Heated particles move faster → more frequent AND more energetic collisions.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Collision theory",
                statement:
                  "Reactions occur when particles collide with sufficient energy (≥ Ea) and correct orientation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Higher temperature → particles move faster → collision frequency rises.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "A larger fraction of particles now has energy ≥ Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both effects multiply → rate increases disproportionately.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heating raises particle speed and energy: collisions become more frequent and a greater proportion exceed Ea, so the rate rises sharply.",
            commonErrors: [
              "Saying only 'more collisions' — must also mention more particles exceed Ea.",
              "Claiming temperature changes Ea — Ea is unchanged; more particles simply have enough energy.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u6-rates-equilibrium-notes",
      title: "Reaction rates and equilibrium — revision notes",
      summary:
        "Collision theory, rate factors, reversible reactions, Le Chatelier's principle.",
      sections: [
        {
          heading: "Key facts",
          body: "Collision theory: need E≥Ea + correct orientation. Rate ↑ with temperature, concentration, surface area, catalyst (lower Ea). Equilibrium: equal forward/reverse rates, constant concentrations, closed system. Le Chatelier: system opposes change.",
        },
        {
          heading: "Exam technique",
          body: "- For temperature changes: exothermic forward → heating shifts LEFT.\n- For pressure: count gas molecules on each side.",
        },
      ],
    },
  ],
};

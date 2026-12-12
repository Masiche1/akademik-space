import type { Lesson } from "../../../types.ts";
import { acctTable, collisionFigure, processFigure } from "../figures.ts";

const RATE_FACTORS_TABLE = acctTable(
  ["Factor", "Change", "Effect on rate", "Why (collision theory)"],
  [
    [
      "Temperature",
      "increased",
      "much faster",
      "particles gain KE — collide more often and more exceed Ea",
    ],
    [
      "Concentration",
      "increased",
      "faster",
      "more particles per volume — more frequent collisions",
    ],
    [
      "Surface area",
      "increased (powder)",
      "faster",
      "more particles exposed — more collisions per second",
    ],
    [
      "Catalyst",
      "added",
      "faster",
      "alternative pathway lowers Ea — higher success fraction",
    ],
  ],
  {
    title: "Factors affecting reaction rate",
    caption:
      "Rate ∝ number of effective collisions per second — each factor increases collision frequency or the fraction that succeed.",
  },
);

const EQ_CYCLE = processFigure(
  [
    { title: "Reactants", subtitle: "forward reaction →", icon: "arrow-right" },
    { title: "Products", subtitle: "← reverse reaction", icon: "repeat" },
  ],
  {
    layout: "cycle",
    caption:
      "At dynamic equilibrium the forward and reverse reactions continue at equal rates — the system keeps cycling with constant concentrations.",
  },
);

const LE_CHATELIER_TABLE = acctTable(
  ["Change imposed", "Equilibrium shifts", "Example"],
  [
    [
      "Concentration of a reactant increased",
      "toward products",
      "add N₂ to Haber mixture",
    ],
    [
      "Pressure increased (gases)",
      "toward fewer gas molecules",
      "4 mol gas → 2 mol gas",
    ],
    [
      "Temperature increased",
      "toward endothermic direction",
      "heat shifts exothermic forward reaction left",
    ],
    ["Catalyst added", "no shift — faster both ways", "Fe in Haber process"],
  ],
  {
    title: "Le Chatelier's principle",
    caption:
      "A system at equilibrium shifts position to oppose any imposed change.",
  },
);

const HABER_PROCESS = processFigure(
  [
    {
      title: "N₂ + 3H₂",
      subtitle: "nitrogen + hydrogen gas",
      icon: "atom",
    },
    {
      title: "Fe catalyst",
      subtitle: "~450 °C, ~200 atm",
      icon: "zap",
    },
    {
      title: "2NH₃",
      subtitle: "ammonia product",
      icon: "check-circle",
    },
  ],
  {
    layout: "row",
    caption:
      "Haber process: N₂ + 3H₂ ⇌ 2NH₃ — high pressure favours fewer gas molecules, moderate temperature balances yield and rate, Fe catalyst speeds attainment of equilibrium.",
  },
);

const HABER_MOLES = acctTable(
  ["Species", "Gas moles"],
  [
    ["N₂", "1"],
    ["H₂", "3"],
    ["Total reactants", "4"],
    ["NH₃", "2"],
  ],
  {
    title: "N₂ + 3H₂ ⇌ 2NH₃ — counting gas molecules",
    caption:
      "4 mol gas on the reactant side vs 2 mol on the product side — higher pressure shifts equilibrium right.",
  },
);

const CONTACT_MOLES = acctTable(
  ["Species", "Gas moles"],
  [
    ["SO₂", "2"],
    ["O₂", "1"],
    ["Total reactants", "3"],
    ["SO₃", "2"],
  ],
  {
    title: "2SO₂ + O₂ ⇌ 2SO₃ — counting gas molecules",
    caption:
      "3 mol gas on the reactant side vs 2 mol on the product side — higher pressure shifts equilibrium right.",
  },
);

export const lesson161: Lesson = {
  id: "olchem-u6-lesson-6-1",
  code: "6-1",
  title: "Reaction Rates and Equilibrium",
  goal: "I CAN explain factors affecting reaction rate and describe reversible reactions and equilibrium.",
  standards: ["5070 6.1", "5070 6.2"],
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
      id: "olchem-u6-rates",
      title: "Factors affecting rate",
      skill:
        "Explain how temperature, concentration, surface area and catalysts affect rate using collision theory.",
      lesson: {
        sections: [
          {
            heading: "Collision theory",
            body: "A reaction happens when particles **collide with enough energy (≥ activation energy)** and **correct orientation**. Rate depends on collision frequency and success fraction.",
            figure: collisionFigure({
              caption:
                "Collision theory: rate depends on how often particles collide and what fraction of collisions have energy ≥ Ea and the correct orientation.",
            }),
          },
          {
            heading: "Factors",
            body: "| Factor | Effect | Why |\n|---|---|---|\n| Temperature ↑ | faster | more KE → more collisions exceed Ea |\n| Concentration ↑ | faster | more particles → more collisions |\n| Surface area ↑ | faster | more exposed particles |\n| Catalyst | faster | lowers Ea → higher success fraction |",
            figure: RATE_FACTORS_TABLE,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does powdered calcium carbonate react faster with acid than lumps?",
          solution:
            "Powder has greater surface area → more particles exposed → more frequent collisions → faster rate.",
          figure: collisionFigure({
            caption:
              "Powdered CaCO₃ exposes far more surface area, so acid particles collide with carbonate particles more often per second.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u6-rates-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "According to collision theory, what must particles have to react?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A catalyst present" },
              { id: "b", text: "High temperature only" },
              {
                id: "c",
                text: "Collision with energy ≥ Ea and correct orientation",
              },
              { id: "d", text: "Any collision" },
            ],
            correctChoiceId: "c",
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
              "**(c)** Collision with energy ≥ Ea and correct orientation",
            commonErrors: ["Thinking any collision works."],
          },
        },
        {
          id: "olchem-u6-rates-q2",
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
          id: "olchem-u6-rates-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why increasing temperature increases reaction rate.",
          figure: collisionFigure({
            caption:
              "Higher temperature → particles move faster and more collisions exceed Ea → more effective collisions per second.",
          }),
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
          id: "olchem-u6-rates-q4",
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
          id: "olchem-u6-rates-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Increasing the concentration of a reactant generally:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Slows the reaction" },
              { id: "b", text: "Increases the rate" },
              { id: "c", text: "Stops the reaction" },
              { id: "d", text: "Has no effect" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Concentration",
                statement: "Higher concentration → more collisions → faster.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{conc} \\uparrow \\Rightarrow \\text{rate} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Increases the rate",
            commonErrors: ["Thinking concentration affects only yield."],
          },
        },
        {
          id: "olchem-u6-rates-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A catalyst increases reaction rate by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Changing ΔH" },
              { id: "b", text: "Increasing concentration" },
              { id: "c", text: "Increasing temperature" },
              { id: "d", text: "Lowering activation energy" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lowers Ea → more successful collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{lower } E_a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Lowering activation energy",
            commonErrors: ["Saying catalyst changes ΔH."],
          },
        },
        {
          id: "olchem-u6-rates-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does powdered calcium carbonate react faster with acid than large lumps?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Surface area",
                statement: "More exposed surface → more collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Powder has greater surface area.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More particles exposed → more frequent collisions → faster.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Powdered CaCO₃ has a much larger surface area, so more particles are exposed to the acid and collisions occur more frequently — faster rate.",
            commonErrors: [
              "Saying powder 'reacts more' — same total amount, just faster.",
            ],
          },
        },
        {
          id: "olchem-u6-rates-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A reaction produces 0.6 g of gas in 30 s. (a) Find the rate in g/s. (b) Find the mass produced in 100 s at the same rate.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.02, unit: "g/s" },
              { label: "b", answer: 2, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate = amount ÷ time.",
              },
            ],
            steps: [
              {
                reasoning: "rate = 0.6 ÷ 30 = 0.02 g/s.",
                working: "\\text{rate} = \\frac{0.6}{30}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "mass = 0.02 × 100 = 2 g.",
                working: "0.02 \\times 100",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 0.02 g/s (b) 2 g",
            commonErrors: ["In (b) dividing by 100 instead of multiplying."],
          },
        },
        {
          id: "olchem-u6-rates-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Raising the temperature of a reaction mixture increases the rate mainly because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Concentration increases" },
              { id: "b", text: "More particles have energy ≥ Ea" },
              { id: "c", text: "Activation energy decreases" },
              {
                id: "d",
                text: "Particles move faster so collide more often only",
              },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature",
                statement:
                  "Higher KE → greater fraction of collisions exceed Ea.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E \\geq E_a \\text{ fraction} \\uparrow",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(b)** More particles have energy ≥ Ea",
            commonErrors: ["Ea does not change with temperature."],
          },
        },
        {
          id: "olchem-u6-rates-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain, using collision theory, why increasing surface area increases reaction rate.",
          figure: collisionFigure({
            caption:
              "Smaller pieces expose more particles at the surface — more collisions per second with reactant particles.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Surface area",
                statement:
                  "More exposed particles → more collisions per second.",
              },
            ],
            steps: [
              {
                reasoning: "Smaller pieces expose more surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More particles available to collide.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collision frequency increases.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude faster rate.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Powdering a solid exposes more particles at the surface, so more collisions with reactant particles occur per second — increasing the rate.",
            commonErrors: ["Ignoring the collision-theory explanation."],
          },
        },
        {
          id: "olchem-u6-rates-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which factor does NOT affect the rate of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Concentration" },
              { id: "b", text: "Colour of the solution" },
              { id: "c", text: "Temperature" },
              { id: "d", text: "Surface area" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rate factors",
                statement: "Temp, conc, surface area, catalyst affect rate.",
              },
            ],
            steps: [
              {
                reasoning: "Colour is not a rate factor.",
                working: "\\text{colour} \\neq \\text{rate}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Colour of the solution",
            commonErrors: ["Choosing a real factor — all others affect rate."],
          },
        },
        {
          id: "olchem-u6-rates-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A reaction produces 2.4 g of CO₂ in 60 s. What is the rate of production?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.04, unit: "g/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate = amount ÷ time.",
              },
            ],
            steps: [
              {
                reasoning: "rate = 2.4 ÷ 60.",
                working: "\\text{rate} = \\frac{2.4}{60}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "0.04 g/s",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u6-rates-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Use collision theory to explain the factors affecting reaction rate.",
          figure: RATE_FACTORS_TABLE,
          parts: [
            {
              label: "a",
              prompt: "State what is needed for a successful collision.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain the effect of temperature.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the effect of a catalyst.",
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
                  "E≥Ea + correct orientation; factors change collision success.",
              },
            ],
            steps: [
              { part: "a", reasoning: "Energy ≥ Ea.", marks: 1, markCode: "M" },
              {
                part: "a",
                reasoning: "Correct orientation.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "More KE at higher T.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More collisions exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Frequency also rises.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Lowers Ea.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "More successful collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Not consumed.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) E≥Ea + orientation (b) ↑T → more successful collisions (c) ↓Ea → faster, not consumed",
            commonErrors: ["In (c) saying catalyst is used up."],
          },
        },
        {
          id: "olchem-u6-rates-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "At the end of a catalysed reaction, the catalyst is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Doubled in mass" },
              { id: "b", text: "Converted to product" },
              { id: "c", text: "Consumed completely" },
              { id: "d", text: "Unchanged chemically" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst",
                statement: "Regenerated unchanged.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{catalyst unchanged}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Unchanged chemically",
            commonErrors: ["Thinking catalyst is a reactant."],
          },
        },
        {
          id: "olchem-u6-rates-q15",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "At 20°C a reaction has rate 0.5 mol/min; at 30°C the rate is 1.0 mol/min. How many times faster is it at 30°C?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate ∝ amount/time; compare ratio.",
              },
            ],
            steps: [
              {
                reasoning: "1.0 ÷ 0.5 = 2.",
                working: "\\frac{1.0}{0.5} = 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 times faster",
            commonErrors: ["Subtracting rates instead of dividing."],
          },
        },
        {
          id: "olchem-u6-rates-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which set of conditions gives the fastest reaction rate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "High temperature, dilute, large lumps" },
              { id: "b", text: "Low temperature, dilute, large lumps" },
              { id: "c", text: "Low temperature, concentrated, powder" },
              {
                id: "d",
                text: "High temperature, concentrated, powder, catalyst",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rate factors",
                statement: "All favourable factors together give max rate.",
              },
            ],
            steps: [
              {
                reasoning: "Each favourable condition increases rate.",
                working: "\\text{all factors favourable}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer:
              "**(d)** High temperature, concentrated, powder, catalyst",
            commonErrors: ["Missing one favourable factor."],
          },
        },
      ],
    },
    {
      id: "olchem-u6-equilibrium",
      title: "Reversible reactions and equilibrium",
      skill:
        "Describe reversible reactions, dynamic equilibrium and Le Chatelier's principle.",
      lesson: {
        sections: [
          {
            heading: "Reversible reactions",
            body: "Written with **⇌** — products can react back to reactants. At **dynamic equilibrium**: forward rate = reverse rate, concentrations constant (but reactions continue). Closed system required.",
            figure: EQ_CYCLE,
          },
          {
            heading: "Le Chatelier's principle",
            body: "System at equilibrium **opposes** any imposed change:\n- **Concentration ↑** of a reactant → shifts right (more product).\n- **Pressure ↑** (gases) → shifts to fewer gas molecules.\n- **Temperature ↑** → shifts in endothermic direction.",
            figure: LE_CHATELIER_TABLE,
          },
          {
            heading: "Industrial example",
            body: "Haber process: N₂ + 3H₂ ⇌ 2NH₃ (exothermic). High pressure (4 gases→2), moderate temp (rate vs yield trade-off), iron catalyst.",
            figure: HABER_PROCESS,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "For N₂ + 3H₂ ⇌ 2NH₃, predict the effect of increasing pressure.",
          solution:
            "4 gas molecules → 2, so higher pressure shifts equilibrium right, favouring NH₃ production.",
          figure: HABER_MOLES,
        },
      },
      questions: [
        {
          id: "olchem-u6-equilibrium-q1",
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
          id: "olchem-u6-equilibrium-q2",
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
          id: "olchem-u6-equilibrium-q3",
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
          id: "olchem-u6-equilibrium-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain dynamic equilibrium in a reversible reaction.",
          figure: EQ_CYCLE,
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
          id: "olchem-u6-equilibrium-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A reversible reaction is represented by which symbol?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "←" },
              { id: "b", text: "⇌" },
              { id: "c", text: "=" },
              { id: "d", text: "→" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reversible reaction",
                statement: "Written with ⇌ — proceeds both ways.",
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
            finalAnswer: "**(b)** ⇌",
            commonErrors: ["→ implies irreversible only."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "At dynamic equilibrium, the concentrations of reactants and products are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Equal to each other" },
              { id: "b", text: "Constant but not necessarily equal" },
              { id: "c", text: "Still changing rapidly" },
              { id: "d", text: "Zero" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dynamic equilibrium",
                statement: "Constant concentrations; reactions continue.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{constant, not equal}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Constant but not necessarily equal",
            commonErrors: ["Thinking equilibrium means equal amounts."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two conditions needed for a reaction to reach equilibrium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium conditions",
                statement:
                  "Closed system, constant temperature, reversible reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Closed system (no mass loss).",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Constant temperature.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "A closed system and constant temperature (with a reversible reaction).",
            commonErrors: [
              "Saying open system is fine — products escape otherwise.",
            ],
          },
        },
        {
          id: "olchem-u6-equilibrium-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "For N₂ + 3H₂ ⇌ 2NH₃: (a) total moles of gas on the reactant side, (b) total moles of gas on the product side.",
          figure: HABER_MOLES,
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas moles",
                statement: "Count gas molecules each side for Le Chatelier.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 3 = 4 mol gas reactants.",
                working: "1 + 3 = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol gas product.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 4 (b) 2",
            commonErrors: [
              "In (b) counting 2NH₃ as 4 atoms — count molecules.",
            ],
          },
        },
        {
          id: "olchem-u6-equilibrium-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "According to Le Chatelier's principle, increasing pressure on a gaseous equilibrium shifts it toward:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No change ever" },
              { id: "b", text: "The endothermic side always" },
              { id: "c", text: "More gas molecules" },
              { id: "d", text: "Fewer gas molecules" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "↑P shifts to fewer gas molecules.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fewer gas molecules}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(d)** Fewer gas molecules",
            commonErrors: ["Thinking pressure affects only solids/liquids."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For N₂ + 3H₂ ⇌ 2NH₃, predict the effect of adding more nitrogen gas to the equilibrium mixture.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement: "↑ reactant concentration shifts toward products.",
              },
            ],
            steps: [
              {
                reasoning: "Adding N₂ increases reactant concentration.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "System opposes change → shifts right.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "More NH₃ formed.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Adding N₂ shifts equilibrium right, producing more NH₃ until a new equilibrium is reached.",
            commonErrors: [
              "Saying equilibrium position returns to original — it shifts to a new position.",
            ],
          },
        },
        {
          id: "olchem-u6-equilibrium-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does a catalyst have on the position of equilibrium?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "No effect on position — speeds both directions equally",
              },
              { id: "b", text: "Stops the reaction" },
              { id: "c", text: "Shifts it right" },
              { id: "d", text: "Shifts it left" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst & equilibrium",
                statement: "Lowers Ea for both directions; position unchanged.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{position unchanged}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** No effect on position — speeds both directions equally",
            commonErrors: ["Thinking catalyst shifts equilibrium."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "For 2SO₂ + O₂ ⇌ 2SO₃: (a) moles of gas on the reactant side, (b) moles of gas on the product side.",
          figure: CONTACT_MOLES,
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Gas moles",
                statement: "Count gas molecules for pressure shifts.",
              },
            ],
            steps: [
              {
                reasoning: "2 + 1 = 3 mol gas reactants.",
                working: "2 + 1 = 3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "2 mol gas product.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) 3 (b) 2",
            commonErrors: ["Counting atoms instead of molecules."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q13",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain how the Haber process conditions relate to Le Chatelier's principle for N₂ + 3H₂ ⇌ 2NH₃.",
          figure: HABER_PROCESS,
          parts: [
            {
              label: "a",
              prompt: "Explain the effect of high pressure.",
              marks: 3,
            },
            {
              label: "b",
              prompt:
                "Explain the compromise on temperature (reaction is exothermic).",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain the role of the iron catalyst.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement:
                  "Shifts oppose changes; catalyst speeds without shifting.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "4 gas mol → 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "High P shifts right.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "More NH₃.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Exothermic → low T favours NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "But low T slows rate.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Moderate T compromise.",
                marks: 1,
                markCode: "A",
              },
              { part: "c", reasoning: "Lowers Ea.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Faster attainment of equilibrium.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Position unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) high P → right (fewer gas mol) (b) moderate T compromise rate vs yield (c) catalyst speeds, no shift",
            commonErrors: [
              "In (b) saying high temperature for yield — exothermic favours low T.",
            ],
          },
        },
        {
          id: "olchem-u6-equilibrium-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "For an exothermic reversible reaction, increasing temperature shifts equilibrium:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Right — more product" },
              { id: "b", text: "No effect" },
              { id: "c", text: "Left — toward reactants" },
              { id: "d", text: "Depends on catalyst" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Le Chatelier",
                statement:
                  "↑T shifts toward endothermic direction = reverse for exothermic.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{endo direction} = \\text{reverse}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "**(c)** Left — toward reactants",
            commonErrors: ["Thinking heat always favours products."],
          },
        },
        {
          id: "olchem-u6-equilibrium-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why dynamic equilibrium is described as 'dynamic' rather than static.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Dynamic equilibrium",
                statement:
                  "Reactions continue at equal rates; concentrations constant.",
              },
            ],
            steps: [
              {
                reasoning: "Forward and reverse reactions continue.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Rates are equal.", marks: 1, markCode: "M" },
              {
                reasoning: "Net concentrations stay constant.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Conclude 'dynamic'.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Although concentrations appear constant, both forward and reverse reactions continue at equal rates — the system is active, hence 'dynamic'.",
            commonErrors: [
              "Saying reactions stop — that would be static/completion.",
            ],
          },
        },
        {
          id: "olchem-u6-equilibrium-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Equilibrium requires a closed system because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Catalysts need sealing" },
              { id: "b", text: "Temperature must rise" },
              {
                id: "c",
                text: "No substances can enter or leave, so concentrations can stabilise",
              },
              { id: "d", text: "Products must escape" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Equilibrium",
                statement: "Closed system keeps amounts constant.",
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
            finalAnswer:
              "**(c)** No substances can enter or leave, so concentrations can stabilise",
            commonErrors: ["Thinking open systems reach equilibrium."],
          },
        },
        {
          id: "cieolc-u6-equilibrium-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "For the equilibrium A + B ⇌ C, the equilibrium constant is Kc = [C] ÷ ([A][B]) = 2.0 dm³ mol⁻¹. At equilibrium [A] = 0.20 mol/dm³ and [B] = 0.10 mol/dm³. Calculate the equilibrium concentration of C.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Kc", "2.0 dm³ mol⁻¹"],
              ["[A]", "0.20 mol/dm³"],
              ["[B]", "0.10 mol/dm³"],
            ],
            {
              title: "Equilibrium data — A + B ⇌ C",
              caption:
                "Kc = [C] ÷ ([A][B]) — rearrange to find [C] = Kc × [A] × [B].",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.04, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Equilibrium constant",
                statement: "Kc = [C] ÷ ([A][B]) for A + B ⇌ C.",
              },
            ],
            steps: [
              {
                reasoning: "Rearrange: [C] = Kc × [A] × [B].",
                working: "[C] = K_c \\times [A] \\times [B]",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[C] = 2.0 × 0.20 × 0.10.",
                working: "2.0 \\times 0.20 \\times 0.10 = 0.040",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "[C] = 0.040 mol/dm³.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "[C] = 0.040 mol/dm³",
            commonErrors: [
              "Dividing by the reactant concentrations instead of multiplying.",
              "Forgetting the units — Kc carries dm³ mol⁻¹ here.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u6-rates-equilibrium-notes",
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

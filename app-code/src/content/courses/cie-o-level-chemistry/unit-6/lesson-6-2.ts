import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  collisionFigure,
  energyProfileFigure,
  processFigure,
  xyFigure,
} from "../figures.ts";

const COLLISION_FACTORS_TABLE = acctTable(
  ["Factor", "Change", "Effect on rate", "Collision-theory reason"],
  [
    [
      "Concentration",
      "increased",
      "faster",
      "more particles per volume → more frequent collisions",
    ],
    [
      "Pressure (gas)",
      "increased",
      "faster",
      "same as concentration — particles packed closer",
    ],
    [
      "Temperature",
      "increased",
      "much faster",
      "faster particles collide more often AND more exceed Ea",
    ],
    [
      "Surface area",
      "increased (powder)",
      "faster",
      "more particles exposed to collide",
    ],
  ],
  {
    title: "Factors affecting rate",
    caption:
      "Rate ∝ effective collisions per second — temperature has the biggest effect because it changes both frequency and energy.",
  },
);

const TEMP_RATE_CURVE = xyFigure({
  view: { x: [-0.6, 5.4], y: [-1.2, 3.6] },
  curves: [
    {
      points: [
        [0, 0.2],
        [1, 0.4],
        [2, 0.8],
        [3, 1.6],
        [4, 3.2],
      ],
      smooth: true,
      label: "rate",
    },
  ],
  elements: [
    { t: "label", at: [4.8, -0.9], text: "temperature", offset: [0, -0.4] },
    { t: "label", at: [-0.4, 3.4], text: "rate", offset: [0, 0] },
    {
      t: "label",
      at: [2.6, 2.6],
      text: "roughly doubles per 10 °C",
      offset: [0, 0],
    },
  ],
  caption:
    "Rate roughly doubles for every 10 °C rise — both collision frequency and the fraction of collisions exceeding Ea increase.",
});

const CATALYST_TYPES_TABLE = acctTable(
  ["Type", "Phase relationship", "Example"],
  [
    [
      "Heterogeneous",
      "different phase from reactants",
      "Fe in Haber; Pt in Contact",
    ],
    [
      "Homogeneous",
      "same phase as reactants",
      "acid catalyst in esterification",
    ],
    ["Enzyme", "biological (protein)", "very specific; optimum pH/temperature"],
  ],
  {
    title: "Types of catalyst",
    caption:
      "All catalysts lower Ea via an alternative pathway and are regenerated unchanged.",
  },
);

const CATALYST_USES = processFigure(
  [
    {
      title: "Haber process",
      subtitle: "Fe catalyst → NH₃",
      icon: "zap",
    },
    {
      title: "Contact process",
      subtitle: "V₂O₅ catalyst → H₂SO₄",
      icon: "flask-conical",
    },
    {
      title: "Catalytic converters",
      subtitle: "Pt/Pd/Rh → cleaner exhaust",
      icon: "leaf",
    },
    {
      title: "Cracking",
      subtitle: "zeolites → smaller hydrocarbons",
      icon: "git-branch",
    },
  ],
  {
    layout: "row",
    caption:
      "Industrial catalysts lower Ea so reactions run fast enough at economical temperatures.",
  },
);

const CATALYST_PROFILE = energyProfileFigure({
  exo: true,
  catalyst: true,
  reactantsLabel: "reactants",
  productsLabel: "products",
  caption:
    "Catalyst effect on an energy profile: the dashed catalysed pathway has a lower Ea peak; reactant and product levels — and hence ΔH — are unchanged.",
});

export const lesson162: Lesson = {
  id: "olchem-u6-lesson-6-2",
  code: "6-2",
  title: "Collision Theory and Catalysts",
  goal: "I CAN explain reaction rates using collision theory and describe catalyst action.",
  standards: ["5070 6.2"],
  vocabulary: [
    {
      term: "Collision theory",
      definition:
        "Reactions occur when particles collide with sufficient energy and correct orientation.",
    },
    {
      term: "Activation energy",
      definition: "Minimum energy particles need in collision to react.",
    },
    {
      term: "Effective collision",
      definition:
        "Collision with enough energy and correct orientation to react.",
    },
    {
      term: "Catalyst",
      definition:
        "Substance that increases rate by lowering Ea, unchanged at end.",
    },
    {
      term: "Enzyme",
      definition: "Biological catalyst (protein) — very specific.",
    },
    {
      term: "Surface area",
      definition:
        "Smaller particles → more surface → more collisions per second.",
    },
    {
      term: "Concentration",
      definition: "More particles per volume → more frequent collisions.",
    },
    {
      term: "Temperature",
      definition: "Higher T → faster particles → more energetic collisions.",
    },
  ],
  concepts: [
    {
      id: "olchem-u6-collision-theory",
      title: "Collision theory",
      skill: "Explain rate changes using collision theory.",
      lesson: {
        sections: [
          {
            heading: "The theory",
            body: "For a reaction to occur, particles must collide with:\n1. **Sufficient energy** (≥ Ea)\n2. **Correct orientation**\n\nOnly effective collisions lead to products. Rate ∝ number of effective collisions per second.",
            figure: collisionFigure({
              caption:
                "An effective collision needs energy ≥ Ea AND the correct orientation — most collisions fail at least one condition.",
            }),
          },
          {
            heading: "Factors",
            body: "| Factor | Effect | Reason |\n|---|---|---|\n| Concentration ↑ | faster | more particles → more collisions |\n| Pressure ↑ (gas) | faster | same effect as concentration |\n| Temperature ↑ | much faster | faster + more energetic particles |\n| Surface area ↑ | faster | more particles exposed |",
            figure: COLLISION_FACTORS_TABLE,
          },
          {
            heading: "Temperature detail",
            body: "Temperature has the biggest effect — a 10°C rise can double rate because:\n- Particles move faster → collide more often\n- More particles exceed Ea → more effective collisions",
            figure: TEMP_RATE_CURVE,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does powdered calcium carbonate react faster with acid than large lumps?",
          solution:
            "Powder has greater surface area → more particles exposed to acid → more frequent effective collisions per second.",
          figure: collisionFigure({
            caption:
              "Powdered CaCO₃: far more surface particles are exposed to the acid, so effective collisions happen more often per second.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u6-collision-theory-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What two conditions must a collision meet for reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sufficient energy and correct orientation" },
              { id: "b", text: "High pressure and temperature" },
              { id: "c", text: "Large particles and high concentration" },
              { id: "d", text: "Catalyst present and light" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Effective collision",
                statement: "Enough energy + correct orientation.",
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
            finalAnswer: "**(a)** Sufficient energy and correct orientation",
            commonErrors: ["Only mentioning energy — orientation also needed."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why increasing temperature increases reaction rate more than increasing concentration.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Temperature",
                statement: "Affects both collision frequency AND energy.",
              },
            ],
            steps: [
              {
                reasoning: "Faster particles → more collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More exceed Ea → bigger effect than concentration alone.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Temperature increases both collision frequency and the proportion of particles with energy ≥ Ea — concentration only increases frequency, so temperature has a greater effect.",
            commonErrors: ["Saying 'temperature makes particles bigger'."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a catalyst speeds up a reaction using collision theory.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lowers Ea → more effective collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Provides alternative pathway.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Lower Ea needed.", marks: 1, markCode: "M" },
              {
                reasoning: "More collisions exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rate increases; catalyst unchanged.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A catalyst provides an alternative reaction pathway with lower activation energy, so more collisions have sufficient energy to react — rate increases without the catalyst being consumed.",
            commonErrors: ["Saying catalyst is 'used up'."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Use collision theory to explain how each factor affects reaction rate.",
          parts: [
            { label: "a", prompt: "Explain concentration effect.", marks: 3 },
            { label: "b", prompt: "Explain surface area effect.", marks: 3 },
            { label: "c", prompt: "Explain temperature effect.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collision theory",
                statement: "Rate ∝ effective collisions/s.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "More particles per volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More frequent collisions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Smaller particles → more surface.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More particles exposed to collide.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Faster particles → more collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "More have energy ≥ Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Much faster rate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) more particles→more collisions (b) more surface→more exposure (c) faster+energetic→more effective",
            commonErrors: ["In (c) only mentioning speed, not energy."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is activation energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Energy released when bonds form" },
              { id: "b", text: "Energy needed to melt the reactants" },
              {
                id: "c",
                text: "Minimum energy needed for an effective collision",
              },
              { id: "d", text: "Total energy of the products" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Activation energy",
                statement: "Minimum energy for an effective collision.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a = \\text{min energy}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Minimum energy needed for an effective collision",
            commonErrors: ["Confusing Ea with enthalpy change."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which change would NOT increase the rate of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Decreasing the temperature" },
              { id: "b", text: "Increasing the surface area" },
              { id: "c", text: "Adding a catalyst" },
              { id: "d", text: "Increasing the concentration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rate factors",
                statement: "Higher T increases rate.",
              },
            ],
            steps: [
              {
                reasoning: "Lower T slows particles.",
                working: "T \\downarrow \\Rightarrow \\text{rate} \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Decreasing the temperature",
            commonErrors: ["Thinking lower temperature speeds reactions."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A reaction produces $24.0$ cm³ of gas in $60$ s. Calculate the rate in cm³ s⁻¹.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate = volume / time",
              },
            ],
            steps: [
              {
                reasoning: "$24.0 / 60 = 0.4$.",
                working: "\\text{rate} = \\frac{24.0}{60} = 0.4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.4$ cm³ s⁻¹",
            commonErrors: ["Inverting the calculation."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "The rate of a reaction is $0.050$ mol dm⁻³ s⁻¹. Calculate the amount, in moles, of reactant that reacts in $200$ cm³ of solution in $10$ s.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.1 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Amount",
                statement: "$n = c \\times V \\times t$ for rate $c$",
              },
            ],
            steps: [
              {
                reasoning: "Convert volume: $200\\text{ cm}^3 = 0.200$ dm³.",
                working: "V = 0.200 \\text{ dm}^3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "$n = 0.050 \\times 0.200 \\times 10 = 0.100$ mol.",
                working: "n = 0.050 \\times 0.200 \\times 10 = 0.1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$0.10$ mol",
            commonErrors: ["Using $200$ cm³ without converting to dm³."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does powdered calcium carbonate react faster with acid than large lumps?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The powder is hotter" },
              { id: "b", text: "The powder has a lower activation energy" },
              { id: "c", text: "More collisions have the correct orientation" },
              { id: "d", text: "Greater surface area is exposed to the acid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface area",
                statement: "More surface → more collisions per second.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{surface} \\uparrow \\Rightarrow \\text{collisions} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Greater surface area is exposed to the acid",
            commonErrors: ["Saying activation energy changes — it does not."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The rate of a reaction doubles for every $10$°C rise. At $20$°C the rate is $0.30$ mol s⁻¹. Calculate the rate at $40$°C.",
          figure: TEMP_RATE_CURVE,
          response: { type: "numeric", parts: [{ label: "a", answer: 1.2 }] },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Temperature",
                statement: "Rate doubles per $10$°C rise.",
              },
            ],
            steps: [
              {
                reasoning: "Two doublings: $0.30 \\times 2 \\times 2 = 1.2$.",
                working: "0.30 \\times 2^2 = 1.2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$1.2$ mol s⁻¹",
            commonErrors: ["Doubling only once for a $20$°C rise."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which factor has the greatest effect on the rate of a reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Surface area" },
              { id: "b", text: "Concentration" },
              { id: "c", text: "Temperature" },
              { id: "d", text: "Amount of catalyst" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Rate factors",
                statement: "Temperature affects frequency AND energy.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\uparrow \\Rightarrow \\text{biggest effect}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Temperature",
            commonErrors: [
              "Choosing concentration — temperature has a bigger effect.",
            ],
          },
        },
        {
          id: "olchem-u6-collision-theory-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why most collisions between reacting particles do not lead to products.",
          figure: collisionFigure({
            caption:
              "Only collisions with energy ≥ Ea AND correct orientation are effective — most collisions fail one or both conditions.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Effective collision",
                statement: "Needs energy ≥ Ea AND correct orientation.",
              },
            ],
            steps: [
              {
                reasoning: "Collision must have sufficient energy (≥ Ea).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Collision must have correct orientation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Most collisions fail one or both conditions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only effective collisions form products.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Most collisions lack either sufficient energy or the correct orientation, so only a small fraction are effective collisions that produce products.",
            commonErrors: [
              "Saying particles 'never collide effectively' — some do.",
            ],
          },
        },
        {
          id: "olchem-u6-collision-theory-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an effective collision?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Any collision between particles" },
              { id: "b", text: "A collision involving a catalyst" },
              {
                id: "c",
                text: "A collision with sufficient energy and correct orientation",
              },
              { id: "d", text: "A collision at high pressure" },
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
                working: "\\text{energy + orientation}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** A collision with sufficient energy and correct orientation",
            commonErrors: ["Any collision is not necessarily effective."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "A reaction produces $0.60$ mol of product in $4.0$ minutes. Calculate the rate in mol min⁻¹.",
          response: { type: "numeric", parts: [{ label: "a", answer: 0.15 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate = amount / time",
              },
            ],
            steps: [
              {
                reasoning: "$0.60 / 4.0 = 0.15$.",
                working: "\\text{rate} = \\frac{0.60}{4.0} = 0.15",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$0.15$ mol min⁻¹",
            commonErrors: ["Multiplying instead of dividing."],
          },
        },
        {
          id: "olchem-u6-collision-theory-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why increasing the pressure of a gas increases the rate of reaction.",
          figure: collisionFigure({
            caption:
              "Higher pressure packs more particles into the same volume — collisions become more frequent.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "More particles per volume → more collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Higher pressure = more particles per unit volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Particles collide more frequently.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More effective collisions per second → faster rate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Increasing gas pressure packs more particles into the same volume, so they collide more frequently; the rate of effective collisions per second increases, speeding up the reaction.",
            commonErrors: [
              "Saying particles move faster — pressure does not change particle speed.",
            ],
          },
        },
        {
          id: "olchem-u6-collision-theory-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Compare the effects of increasing concentration and increasing temperature on reaction rate.",
          parts: [
            {
              label: "a",
              prompt: "Explain the effect of increasing concentration.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Explain the effect of increasing temperature.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why temperature has the greater effect.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Collision theory",
                statement: "Rate ∝ effective collisions per second.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "More particles per unit volume.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More frequent collisions.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Particles move faster → more collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More particles have energy ≥ Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Much faster rate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Temperature affects frequency AND energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Concentration only affects frequency.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) more particles→more collisions (b) faster+energetic→more effective (c) T affects frequency and energy",
            commonErrors: [
              "In (c) claiming temperature only increases collision frequency.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u6-catalysts",
      title: "Catalysts in detail",
      skill: "Describe catalyst action, types and industrial uses.",
      lesson: {
        sections: [
          {
            heading: "How catalysts work",
            body: "Catalyst provides alternative pathway with lower Ea. It is regenerated unchanged — not consumed.\n\nOn energy profile: lower peak, same ΔH, faster rate.",
            figure: CATALYST_PROFILE,
          },
          {
            heading: "Types",
            body: "- **Heterogeneous**: different phase (e.g. Fe in Haber, Pt in Contact)\n- **Homogeneous**: same phase (e.g. acid in esterification)\n- **Enzymes**: biological catalysts, highly specific, optimum pH/temp",
            figure: CATALYST_TYPES_TABLE,
          },
          {
            heading: "Industrial uses",
            body: "- Haber process: Fe catalyst for NH₃\n- Contact process: V₂O₅ for H₂SO₄\n- Catalytic converters: Pt/Pd/Rh for car exhaust\n- Cracking: zeolites for hydrocarbons",
            figure: CATALYST_USES,
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does a catalyst not appear in the overall equation?",
          solution:
            "It participates but is regenerated unchanged — same amount at start and end, so not consumed.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            reactantsLabel: "reactants",
            productsLabel: "products",
            caption:
              "The catalyst (dashed pathway) is regenerated unchanged — it lowers Ea but is not consumed, so it does not appear in the overall equation.",
          }),
        },
      },
      questions: [
        {
          id: "olchem-u6-catalysts-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a catalyst do to activation energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increases it" },
              { id: "b", text: "Eliminates it" },
              { id: "c", text: "Lowers it" },
              { id: "d", text: "No effect" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Catalyst", statement: "Lowers Ea." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Lowers it",
            commonErrors: [
              "Saying 'no effect' — it doesn't change ΔH but lowers Ea.",
            ],
          },
        },
        {
          id: "olchem-u6-catalysts-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is a catalyst not included in the overall chemical equation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Catalyst",
                statement: "Regenerated unchanged.",
              },
            ],
            steps: [
              {
                reasoning: "Catalyst is regenerated.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Not consumed → same before/after.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A catalyst is regenerated unchanged at the end of the reaction — it is not consumed, so it does not appear in the overall equation.",
            commonErrors: [
              "Saying 'it's not a reactant' — it is, temporarily.",
            ],
          },
        },
        {
          id: "olchem-u6-catalysts-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why enzymes are described as specific catalysts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzyme specificity",
                statement: "Active site fits one substrate.",
              },
            ],
            steps: [
              {
                reasoning: "Enzyme has specific active site.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only complementary substrate fits.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Like lock and key.", marks: 1, markCode: "M" },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Enzymes have a specific active site shape that only fits its complementary substrate — like a lock and key — so each enzyme catalyses only one type of reaction.",
            commonErrors: ["Saying enzymes are 'general catalysts'."],
          },
        },
        {
          id: "olchem-u6-catalysts-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the role of catalysts in industrial processes.",
          parts: [
            { label: "a", prompt: "Explain how catalysts work.", marks: 3 },
            { label: "b", prompt: "Give two industrial examples.", marks: 3 },
            {
              label: "c",
              prompt: "State why catalysts are economically important.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Industrial catalysts",
                statement: "Lower Ea → faster rate at lower T → cheaper.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Lower Ea pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More effective collisions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Faster rate, unchanged catalyst.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Haber: Fe for NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Contact: V₂O₅ for H₂SO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct examples.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Allows lower temperatures.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Saves energy cost.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Higher yield/faster production.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) lower Ea→faster (b) Haber Fe/Contact V₂O₅ (c) lower T saves energy",
            commonErrors: ["In (b) only one example given."],
          },
        },
        {
          id: "olchem-u6-catalysts-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a catalyst?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A substance that lowers the enthalpy change" },
              {
                id: "b",
                text: "A substance that speeds up a reaction and is unchanged at the end",
              },
              { id: "c", text: "A product of the reaction" },
              { id: "d", text: "A reactant that is consumed" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Catalyst",
                statement: "Speeds rate, unchanged at end.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{rate} \\uparrow,\\ \\text{unchanged}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** A substance that speeds up a reaction and is unchanged at the end",
            commonErrors: ["Saying catalyst is consumed — it is regenerated."],
          },
        },
        {
          id: "olchem-u6-catalysts-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a heterogeneous catalyst?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acid in esterification" },
              { id: "b", text: "V₂O₅ in the Contact process" },
              { id: "c", text: "Enzyme in digestion" },
              { id: "d", text: "None of these" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heterogeneous",
                statement: "Different phase from reactants.",
              },
            ],
            steps: [
              {
                reasoning: "V₂O₅ is solid, reactants are gases.",
                working: "\\text{solid} \\neq \\text{gas}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** V₂O₅ in the Contact process",
            commonErrors: [
              "Choosing the acid — it is homogeneous (same phase).",
            ],
          },
        },
        {
          id: "olchem-u6-catalysts-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A catalyst lowers the activation energy of a reaction from $80$ kJ mol⁻¹ to $40$ kJ mol⁻¹. Calculate the percentage decrease.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            caption:
              "Uncatalysed Ea = 80 kJ/mol; catalysed Ea = 40 kJ/mol — a 50% decrease in activation energy.",
          }),
          response: { type: "numeric", parts: [{ label: "a", answer: 50 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "$\\frac{\\text{change}}{\\text{original}} \\times 100$",
              },
            ],
            steps: [
              {
                reasoning: "$\\frac{80-40}{80} \\times 100 = 50\\%$.",
                working: "\\frac{40}{80} \\times 100 = 50",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$50$%",
            commonErrors: [
              "Dividing by the new value instead of the original.",
            ],
          },
        },
        {
          id: "olchem-u6-catalysts-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A reaction takes $40$ s without a catalyst and $8.0$ s with a catalyst. Calculate the factor by which the rate increases.",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate",
                statement: "rate ∝ 1/time for same amount",
              },
            ],
            steps: [
              {
                reasoning: "Rate ratio = time ratio inverted: $40/8.0 = 5$.",
                working: "\\text{factor} = \\frac{40}{8.0} = 5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$5$ times faster",
            commonErrors: ["Dividing $8/40$ instead of $40/8$."],
          },
        },
        {
          id: "olchem-u6-catalysts-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does a catalyst have on the position of equilibrium?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Shifts equilibrium to the right" },
              { id: "b", text: "Shifts equilibrium to the left" },
              { id: "c", text: "Stops both forward and reverse reactions" },
              {
                id: "d",
                text: "No effect on position — only changes the rate",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst and equilibrium",
                statement: "No shift in position.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{no shift}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** No effect on position — only changes the rate",
            commonErrors: ["Thinking catalysts shift equilibrium."],
          },
        },
        {
          id: "olchem-u6-catalysts-q10",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Without a catalyst a reaction needs activation energy $95$ kJ mol⁻¹. With a catalyst the activation energy is $55$ kJ mol⁻¹. Calculate the reduction in activation energy.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            caption:
              "Uncatalysed Ea = 95 kJ/mol; catalysed Ea = 55 kJ/mol — reduction = 95 − 55 = 40 kJ/mol.",
          }),
          response: { type: "numeric", parts: [{ label: "a", answer: 40 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ea reduction",
                statement: "$E_a(\\text{uncat}) - E_a(\\text{cat})$",
              },
            ],
            steps: [
              {
                reasoning: "$95 - 55 = 40$ kJ mol⁻¹.",
                working: "95 - 55 = 40",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$40$ kJ mol⁻¹",
            commonErrors: ["Dividing instead of subtracting."],
          },
        },
        {
          id: "olchem-u6-catalysts-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a biological catalyst?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Platinum" },
              { id: "b", text: "Enzyme" },
              { id: "c", text: "Zeolite" },
              { id: "d", text: "Iron" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Enzyme",
                statement: "Biological catalyst (protein).",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{enzyme}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Enzyme",
            commonErrors: ["Metals are inorganic catalysts, not biological."],
          },
        },
        {
          id: "olchem-u6-catalysts-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a catalyst affects an energy profile diagram.",
          figure: CATALYST_PROFILE,
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Energy profile",
                statement: "Catalyst lowers peak Ea, not ΔH.",
              },
            ],
            steps: [
              {
                reasoning: "Provides an alternative reaction pathway.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Lower peak = lower activation energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "ΔH unchanged — same energy difference.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "More collisions exceed Ea → faster rate; catalyst regenerated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A catalyst provides an alternative pathway with a lower activation energy (lower peak) but the same enthalpy change, so more collisions are effective and the rate increases while the catalyst is regenerated unchanged.",
            commonErrors: ["Saying the catalyst lowers ΔH — it does not."],
          },
        },
        {
          id: "olchem-u6-catalysts-q13",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which industrial process uses an iron catalyst?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cracking of hydrocarbons" },
              { id: "b", text: "Electrolysis of aluminium" },
              { id: "c", text: "Contact process" },
              { id: "d", text: "Haber process" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber process",
                statement: "Uses Fe catalyst.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{Haber} = \\text{Fe}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Haber process",
            commonErrors: ["V₂O₅ is the Contact process catalyst."],
          },
        },
        {
          id: "olchem-u6-catalysts-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "With a catalyst the rate of a reaction is $0.24$ mol dm⁻³ s⁻¹; without it the rate is $0.060$ mol dm⁻³ s⁻¹. Calculate the factor increase.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate ratio",
                statement: "factor = catalysed / uncatalysed",
              },
            ],
            steps: [
              {
                reasoning: "$0.24 / 0.060 = 4$.",
                working: "\\frac{0.24}{0.060} = 4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "$4$ times faster",
            commonErrors: ["Subtracting rates instead of dividing."],
          },
        },
        {
          id: "olchem-u6-catalysts-q15",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give two examples of catalysts used in industry and state the process each catalyses.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Industrial catalysts",
                statement: "Fe→NH₃, V₂O₅→H₂SO₄, Pt→exhaust.",
              },
            ],
            steps: [
              {
                reasoning: "Iron catalyses the Haber process for ammonia.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "V₂O₅ catalyses the Contact process for sulphuric acid.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both correct examples given.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Iron in the Haber process (ammonia) and V₂O₅ in the Contact process (sulphuric acid) — also Pt/Pd/Rh in catalytic converters.",
            commonErrors: ["Giving only one example."],
          },
        },
        {
          id: "olchem-u6-catalysts-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the role of catalysts in industry.",
          parts: [
            { label: "a", prompt: "Explain how catalysts work.", marks: 3 },
            {
              label: "b",
              prompt:
                "Distinguish homogeneous and heterogeneous catalysts with examples.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Explain why catalysts are economically important.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Industrial catalysts",
                statement: "Lower Ea → faster rate at lower T → cheaper.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Provide alternative pathway with lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More effective collisions per second.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Catalyst regenerated unchanged.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Heterogeneous: different phase, e.g. Fe/V₂O₅.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Homogeneous: same phase, e.g. acid catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Correct examples for both.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Allow lower operating temperatures.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Save energy/fuel cost → cheaper production.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) lower Ea→faster (b) hetero=diff phase/homo=same phase (c) lower T saves energy",
            commonErrors: ["In (b) confusing homogeneous and heterogeneous."],
          },
        },
        {
          id: "cieolc-u6-catalysts-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An energy profile for a reaction shows reactants at 50 kJ/mol and products at 20 kJ/mol. Without a catalyst the activation energy is 120 kJ/mol; with a catalyst it is 75 kJ/mol. Calculate: (a) ΔH for the reaction; (b) the reduction in activation energy; (c) the percentage decrease in activation energy.",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            reactantsLabel: "reactants = 50 kJ/mol",
            productsLabel: "products = 20 kJ/mol",
            caption:
              "Uncatalysed Ea = 120 kJ/mol; catalysed Ea = 75 kJ/mol — the catalysed peak is lower but the energy levels (and ΔH) are unchanged.",
          }),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: -30, unit: "kJ/mol" },
              { label: "b", answer: 45, unit: "kJ/mol" },
              { label: "c", answer: 37.5, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Energy profile",
                statement:
                  "ΔH = products − reactants; % decrease = change ÷ original × 100.",
              },
            ],
            steps: [
              {
                reasoning: "ΔH = 20 − 50 = −30 kJ/mol.",
                working: "\\Delta H = 20 - 50",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ea reduction = 120 − 75 = 45 kJ/mol.",
                working: "120 - 75 = 45",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "% decrease = 45 ÷ 120 × 100.",
                working: "\\frac{45}{120} \\times 100",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 37.5% — catalyst lowers Ea but not ΔH.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) ΔH = −30 kJ/mol (b) 45 kJ/mol (c) 37.5%",
            commonErrors: [
              "Computing ΔH from the Ea values instead of the reactant/product levels.",
              "Dividing the Ea reduction by the catalysed value instead of the original.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u6-collision-notes",
      title: "Collision theory and catalysts — revision notes",
      summary: "Effective collisions, rate factors, catalyst action and uses.",
      sections: [
        {
          heading: "Key facts",
          body: "Effective collision = enough energy + correct orientation. Factors: concentration, pressure, temperature, surface area. Catalyst lowers Ea, not ΔH, not consumed. Enzymes specific.",
        },
        {
          heading: "Exam technique",
          body: "- Temperature has biggest effect (frequency + energy).\n- Catalyst: lower peak on profile, same ΔH.\n- Industrial: Haber Fe, Contact V₂O₅, converters Pt.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { acctTable, collisionFigure, energyProfileFigure } from "../figures.ts";

export const lesson162: Lesson = {
  id: "ciecy-u6-lesson-6-2",
  code: "6-2",
  title: "Collision Theory and Catalysts",
  goal: "I CAN explain reaction rates using collision theory and describe catalyst action.",
  standards: ["0654 6.2"],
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
      id: "ciecy-u6-collision-theory",
      title: "Collision theory",
      skill: "Explain rate changes using collision theory.",
      lesson: {
        sections: [
          {
            heading: "The theory",
            figure: collisionFigure(),
            body: "For a reaction to occur, particles must collide with:\n1. **Sufficient energy** (≥ Ea)\n2. **Correct orientation**\n\nOnly effective collisions lead to products. Rate ∝ number of effective collisions per second.",
          },
          {
            heading: "Factors",
            figure: acctTable(
              ["Factor", "Collision effect", "Rate effect"],
              [
                [
                  "Concentration / pressure",
                  "More frequent collisions",
                  "Faster",
                ],
                ["Surface area", "More exposed particles", "Faster"],
                ["Temperature", "Faster + more energetic", "Much faster"],
              ],
              {
                caption:
                  "Rate depends on how often successful collisions occur.",
              },
            ),
            body: "| Factor | Effect | Reason |\n|---|---|---|\n| Concentration ↑ | faster | more particles → more collisions |\n| Pressure ↑ (gas) | faster | same effect as concentration |\n| Temperature ↑ | much faster | faster + more energetic particles |\n| Surface area ↑ | faster | more particles exposed |",
          },
          {
            heading: "Temperature detail",
            body: "Temperature has the biggest effect — a 10°C rise can double rate because:\n- Particles move faster → collide more often\n- More particles exceed Ea → more effective collisions",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Why does powdered calcium carbonate react faster with acid than large lumps?",
          figure: collisionFigure({
            caption:
              "Powder exposes far more surface area to the acid particles.",
          }),
          solution:
            "Powder has greater surface area → more particles exposed to acid → more frequent effective collisions per second.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-collision-theory-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What two conditions must a collision meet for reaction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Catalyst present and light" },
              { id: "b", text: "High pressure and temperature" },
              { id: "c", text: "Large particles and high concentration" },
              { id: "d", text: "Sufficient energy and correct orientation" },
            ],
            correctChoiceId: "d",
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
            finalAnswer: "**(d)** Sufficient energy and correct orientation",
            commonErrors: ["Only mentioning energy — orientation also needed."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q2",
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
          id: "ciecy-u6-collision-theory-q3",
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
          id: "ciecy-u6-collision-theory-q4",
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
          id: "ciecy-u6-collision-theory-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'effective collision' is one where particles:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Have energy ≥ Ea and correct orientation" },
              { id: "b", text: "Meet a catalyst" },
              { id: "c", text: "Collide at any speed" },
              { id: "d", text: "Are large particles" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Effective collision",
                statement: "Energy ≥ Ea + correct orientation.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E \\geq E_a",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Have energy ≥ Ea and correct orientation",
            commonErrors: ["Any collision is not effective."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which factor has the greatest effect on reaction rate?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adding more solvent" },
              { id: "b", text: "Increasing temperature" },
              { id: "c", text: "Increasing surface area" },
              { id: "d", text: "Increasing concentration" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Temperature",
                statement: "Affects both frequency and energy of collisions.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "T \\text{ biggest effect}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Increasing temperature",
            commonErrors: ["Concentration only affects frequency."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "In a reaction vessel, particles collide 400 times per second. If 5% of collisions are effective, calculate the number of effective collisions per second.",
          response: { type: "numeric", parts: [{ label: "a", answer: 20 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Effective collisions",
                statement: "effective = total \\times fraction.",
              },
            ],
            steps: [
              {
                reasoning: "effective = 400 \\times 0.05.",
                working: "400 \\times 0.05",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 20 per second.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "20",
            commonErrors: ["Using 5 instead of 0.05."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A gas reaction has rate 0.12 mol/s at pressure 100 kPa. Assuming rate is proportional to pressure, calculate the rate at 250 kPa.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.3, unit: "mol/s" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Pressure and rate",
                statement: "rate \\propto P for gases.",
              },
            ],
            steps: [
              {
                reasoning: "rate2 = 0.12 \\times (250/100).",
                working: "0.12 \\times 2.5",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "= 0.30 mol/s.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.30 mol/s",
            commonErrors: ["Adding pressures instead of scaling."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Temperature is raised from 20 °C to 40 °C and the rate increases fourfold. (a) Calculate the number of times the rate doubles over this rise. (b) State the assumed doubling rule used.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 10, unit: "°C" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Rule of thumb",
                statement: "Rate approximately doubles per 10 °C.",
              },
            ],
            steps: [
              {
                reasoning: "4 = 2^2 → two doublings.",
                working: "2^2 = 4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Each doubling corresponds to ~10 °C.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answers: 2 and 10 °C.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 2 (b) 10 °C",
            commonErrors: [
              "Quoting the temperature rise (20 °C) as the doubling interval.",
            ],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A reactant is ground from lumps into powder. Its total surface area increases by a factor of 8 and the rate increases by a factor of 6. Calculate the rate per unit increase in surface area factor and comment on whether rate is directly proportional.",
          response: {
            type: "numeric",
            parts: [{ label: "rate per surface factor", answer: 0.75 }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate vs surface",
                statement: "rate increase / surface increase = 6/8 = 0.75.",
              },
            ],
            steps: [
              {
                reasoning: "ratio = 6 \\div 8 = 0.75.",
                working: "6 / 8",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Not directly proportional (would be 8 if it were).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Rate increases but less than proportionally.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "0.75 — rate increases less than proportionally to surface area",
            commonErrors: ["Assuming perfect proportionality."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why increasing the pressure of a gas mixture increases the reaction rate.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pressure",
                statement: "Higher P = higher concentration = more collisions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pressure increase = more particles per unit volume.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "More frequent collisions → faster rate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Higher pressure packs more gas particles into the same volume, so collisions occur more frequently and the rate increases.",
            commonErrors: [
              "Saying particles move faster — pressure affects frequency mainly.",
            ],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the two requirements for an effective collision.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Effective collision",
                statement: "Energy and orientation.",
              },
            ],
            steps: [
              {
                reasoning: "Kinetic energy ≥ activation energy Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Correct orientation of particles.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Both needed for reaction.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Particles must collide with energy at least equal to the activation energy AND in the correct orientation for bonds to break and products to form.",
            commonErrors: ["Listing only one requirement."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A catalyst increases reaction rate by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Changing ΔH" },
              { id: "b", text: "Lowering activation energy" },
              { id: "c", text: "Increasing concentration" },
              { id: "d", text: "Raising particle temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "principle", name: "Catalyst", statement: "Lowers Ea." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Lowering activation energy",
            commonErrors: ["Thinking it changes enthalpy change."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Use collision theory to compare temperature and concentration effects.",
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
              prompt: "State why temperature has the larger effect.",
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
                  "Temperature affects frequency AND energy; concentration only frequency.",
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
                reasoning: "More collisions per second.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Faster particles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "More exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both effects combine.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Concentration only raises frequency.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Temperature raises frequency AND success fraction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Therefore larger effect.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) freq↑ (b) freq↑+energy↑ (c) both effects vs one",
            commonErrors: ["Treating the two factors as equivalent."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Only collisions with sufficient energy and correct orientation are:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Slow" },
              { id: "b", text: "Catalysed" },
              { id: "c", text: "Effective" },
              { id: "d", text: "Frequent" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Effective collision",
                statement: "Successful collision.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Effective",
            commonErrors: ["Confusing frequency with effectiveness."],
          },
        },
        {
          id: "ciecy-u6-collision-theory-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Grinding a solid into powder increases rate mainly because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increases surface area" },
              { id: "b", text: "Raises temperature" },
              { id: "c", text: "Adds a catalyst" },
              { id: "d", text: "Lowers activation energy" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Surface area",
                statement: "Powder = more exposed particles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{surface} \\uparrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Increases surface area",
            commonErrors: ["Powdering does not change Ea or temperature."],
          },
        },
      ],
    },
    {
      id: "ciecy-u6-catalysts",
      title: "Catalysts in detail",
      skill: "Describe catalyst action, types and industrial uses.",
      lesson: {
        sections: [
          {
            heading: "How catalysts work",
            figure: energyProfileFigure({
              exo: true,
              catalyst: true,
              caption:
                "Catalyst provides a lower-Ea pathway; it is unchanged at the end.",
            }),
            body: "Catalyst provides alternative pathway with lower Ea. It is regenerated unchanged — not consumed.\n\nOn energy profile: lower peak, same ΔH, faster rate.",
          },
          {
            heading: "Types",
            figure: acctTable(
              ["Type", "Example", "Use"],
              [
                [
                  "Heterogeneous",
                  "Fe in Haber process",
                  "Surface provides active sites",
                ],
                ["Homogeneous", "Enzymes", "Same phase as reactants"],
                ["Enzymes", "Catalase, amylase", "Biological catalysts"],
              ],
              {
                caption:
                  "Catalysts are not consumed — they speed both forward and reverse reactions equally.",
              },
            ),
            body: "- **Heterogeneous**: different phase (e.g. Fe in Haber, Pt in Contact)\n- **Homogeneous**: same phase (e.g. acid in esterification)\n- **Enzymes**: biological catalysts, highly specific, optimum pH/temp",
          },
          {
            heading: "Industrial uses",
            figure: acctTable(
              ["Process", "Catalyst", "Product"],
              [
                ["Haber process", "Iron", "Ammonia"],
                ["Contact process", "V₂O₅", "Sulfuric acid"],
                ["Cracking", "Zeolites", "Smaller hydrocarbons"],
              ],
              {
                caption:
                  "Catalysts let industry run at lower temperatures, saving energy.",
              },
            ),
            body: "- Haber process: Fe catalyst for NH₃\n- Contact process: V₂O₅ for H₂SO₄\n- Catalytic converters: Pt/Pd/Rh for car exhaust\n- Cracking: zeolites for hydrocarbons",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does a catalyst not appear in the overall equation?",
          figure: energyProfileFigure({
            exo: true,
            catalyst: true,
            caption:
              "The catalyst is regenerated — it speeds the reaction but is unchanged.",
          }),
          solution:
            "It participates but is regenerated unchanged — same amount at start and end, so not consumed.",
        },
      },
      questions: [
        {
          id: "ciecy-u6-catalysts-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does a catalyst do to activation energy?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increases it" },
              { id: "b", text: "No effect" },
              { id: "c", text: "Lowers it" },
              { id: "d", text: "Eliminates it" },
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
          id: "ciecy-u6-catalysts-q2",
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
          id: "ciecy-u6-catalysts-q3",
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
          id: "ciecy-u6-catalysts-q4",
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
          id: "ciecy-u6-catalysts-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A catalyst speeds up a reaction by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Being consumed" },
              { id: "b", text: "Lowering activation energy" },
              { id: "c", text: "Changing the products" },
              { id: "d", text: "Raising temperature" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalyst",
                statement: "Lowers Ea, unchanged at end.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "E_a \\downarrow",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Lowering activation energy",
            commonErrors: ["Catalysts are not consumed."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a heterogeneous catalyst used in the Haber process?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fe (iron)" },
              { id: "b", text: "V₂O₅" },
              { id: "c", text: "Pt" },
              { id: "d", text: "Enzyme" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Haber catalyst",
                statement: "Fe, solid catalyst for gaseous reactants.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Fe (iron)",
            commonErrors: ["V₂O₅ is for the Contact process."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A catalysed reaction reaches equilibrium in 40 s. The uncatalysed reaction takes 10 minutes. Calculate the factor by which the catalyst speeds up the attainment of equilibrium.",
          response: { type: "numeric", parts: [{ label: "a", answer: 15 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Rate factor",
                statement: "factor = uncatalysed time / catalysed time.",
              },
            ],
            steps: [
              {
                reasoning: "10 min = 600 s; factor = 600 \\div 40 = 15.",
                working: "600 / 40",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 15.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "15",
            commonErrors: [
              "Comparing 40 s with 10 min without converting units.",
            ],
          },
        },
        {
          id: "ciecy-u6-catalysts-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A catalyst lowers the activation energy of a reaction from 120 kJ/mol to 80 kJ/mol. Calculate the reduction in activation energy and express it as a percentage of the original value.",
          response: {
            type: "numeric",
            parts: [
              { label: "reduction", answer: 40, unit: "kJ/mol" },
              { label: "percentage", answer: 33.3, unit: "%" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage change",
                statement:
                  "reduction = Ea(old) - Ea(new); % = reduction/old \\times 100.",
              },
            ],
            steps: [
              {
                reasoning: "Reduction = 120 - 80 = 40 kJ/mol.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Percentage = 40/120 \\times 100 = 33.3%.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "40 kJ/mol; 33.3%",
            commonErrors: [
              "Dividing by the new value instead of the original.",
            ],
          },
        },
        {
          id: "ciecy-u6-catalysts-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "In a reaction, 2.4 \\times 10⁶ collisions per second occur without a catalyst, of which 0.5% are effective. With a catalyst, the same number of collisions occur but 2% are effective. (a) Calculate effective collisions per second without catalyst. (b) With catalyst.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 12000 },
              { label: "b", answer: 48000 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Effective collisions",
                statement: "effective = total \\times fraction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) 2.4 \\times 10^6 \\times 0.005 = 1.2 \\times 10^4.",
                working: "2.4 \\times 10^6 \\times 0.005",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(b) 2.4 \\times 10^6 \\times 0.02 = 4.8 \\times 10^4.",
                working: "2.4 \\times 10^6 \\times 0.02",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both answers correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 12000 (b) 48000",
            commonErrors: ["Using 0.5 and 2 instead of decimals."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "On an energy profile diagram, a catalyst lowers the peak. If the uncatalysed Ea is 150 kJ/mol and the catalysed Ea is 90 kJ/mol, while ΔH remains -60 kJ/mol, calculate the activation energy of the reverse reaction in both cases (forward Ea minus ΔH magnitude relationship: Ea(reverse) = Ea(forward) - ΔH).",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 210, unit: "kJ/mol" },
              { label: "b", answer: 150, unit: "kJ/mol" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Reverse Ea",
                statement:
                  "Ea(reverse) = Ea(forward) - \\Delta H (for exothermic).",
              },
            ],
            steps: [
              {
                reasoning: "(a) 150 - (-60) = 210 kJ/mol.",
                working: "150 + 60",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) 90 + 60 = 150 kJ/mol.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 210 kJ/mol (b) 150 kJ/mol",
            commonErrors: ["Subtracting ΔH instead of adding for exothermic."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "Distinguish between a homogeneous and a heterogeneous catalyst, giving one example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Catalyst types",
                statement: "Same phase vs different phase.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Heterogeneous: different phase (Fe in Haber, V₂O₅ in Contact).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Homogeneous: same phase (acid in esterification).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Heterogeneous catalysts are in a different phase from reactants (e.g. Fe for NH₃); homogeneous catalysts are in the same phase (e.g. H₂SO₄ in esterification).",
            commonErrors: ["Swapping the definitions."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why enzymes are effective biological catalysts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enzymes",
                statement: "Specific active site lowers Ea for one reaction.",
              },
            ],
            steps: [
              {
                reasoning: "Enzyme has a specific active site.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Substrate fits → Ea lowered.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Enzyme unchanged/regenerated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Enzymes have an active site complementary to one substrate; binding lowers Ea so the reaction is fast at body temperature, and the enzyme is released unchanged.",
            commonErrors: ["Saying enzymes work on any substrate."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which industrial process uses V₂O₅ as a catalyst?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blast furnace" },
              { id: "b", text: "Ostwald process only" },
              { id: "c", text: "Contact process" },
              { id: "d", text: "Haber process" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Contact process",
                statement: "V₂O₅ catalyst for H₂SO₄.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Contact process",
            commonErrors: ["Fe is for Haber."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe catalyst action in detail.",
          parts: [
            {
              label: "a",
              prompt: "Explain how a catalyst increases rate.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "State two properties of catalysts.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give two industrial uses with catalysts.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Catalysis",
                statement: "Lower Ea, unchanged, specific.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Alternative pathway lower Ea.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More collisions exceed Ea.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Faster rate.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Not consumed.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Specific to reaction.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Haber Fe / Contact V₂O₅.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Second example (converter Pt, zeolites).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) lower Ea→more successes (b) unchanged/specific (c) Haber Fe, Contact V₂O₅",
            commonErrors: ["In (c) naming catalyst without process."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A catalyst is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Used up in the reaction" },
              { id: "b", text: "Always a metal" },
              { id: "c", text: "Regenerated unchanged at the end" },
              { id: "d", text: "A reactant" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Catalyst",
                statement: "Unchanged at end.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Regenerated unchanged at the end",
            commonErrors: ["Thinking catalyst appears in overall equation."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Catalytic converters in car exhausts use metals such as Pt, Pd and Rh to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Convert CO and NOₓ to less harmful gases" },
              { id: "b", text: "Increase CO₂ output" },
              { id: "c", text: "Cool the engine" },
              { id: "d", text: "Increase fuel consumption" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalytic converter",
                statement: "Reduces CO/NOₓ.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Convert CO and NOₓ to less harmful gases",
            commonErrors: ["They reduce pollutants, not increase them."],
          },
        },
        {
          id: "ciecy-u6-catalysts-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure compares the energy profiles of a reaction with and without a catalyst. Using the figure, explain why the catalysed reaction is faster yet produces the same amount of product.",
          figure: energyProfileFigure({ exo: true, catalyst: true }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Catalyst action",
                statement:
                  "A catalyst lowers activation energy by providing an alternative pathway; it does not change ΔH or the position of equilibrium.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The catalysed curve has a lower peak → lower Ea → more particles have sufficient energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Higher proportion of successful collisions per second → faster rate.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both curves end at the same product energy → same ΔH and same equilibrium yield; the catalyst is regenerated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The catalyst lowers Ea so the reaction reaches equilibrium faster, but ΔH and the equilibrium position are unchanged — the same product amount forms, just sooner.",
            commonErrors: [
              "Claiming a catalyst increases yield — it only changes the rate.",
              "Saying the catalyst is used up — it is regenerated unchanged.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u6-collision-notes",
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

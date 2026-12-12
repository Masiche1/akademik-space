import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables } from "../figures.ts";

export const lesson192: Lesson = {
  id: "ciecy-u9-lesson-9-2",
  code: "9-2",
  title: "The Nitrogen Cycle",
  goal: "I CAN describe how nitrogen cycles through the atmosphere, soil and living organisms.",
  standards: ["0654 9.2"],
  vocabulary: [
    {
      term: "Nitrogen fixation",
      definition:
        "Converting atmospheric N₂ to usable compounds (nitrates/ammonium).",
    },
    {
      term: "Nitrogen-fixing bacteria",
      definition: "Bacteria converting N₂ → ammonia/nitrates (e.g. Rhizobium).",
    },
    {
      term: "Lightning fixation",
      definition: "N₂ + O₂ → NOx during storms — natural fixation.",
    },
    {
      term: "Nitrification",
      definition: "Bacteria oxidising ammonia → nitrite → nitrate.",
    },
    {
      term: "Denitrification",
      definition: "Bacteria converting nitrates → N₂ gas (anaerobic).",
    },
    {
      term: "Assimilation",
      definition: "Plants absorb nitrates → amino acids/proteins.",
    },
    {
      term: "Ammonification",
      definition: "Decomposers converting proteins → ammonia.",
    },
    {
      term: "Haber process",
      definition: "Industrial nitrogen fixation for fertilisers.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u9-nitrogen-cycle",
      title: "Nitrogen cycle processes",
      skill:
        "Describe fixation, nitrification, assimilation, ammonification and denitrification.",
      lesson: {
        sections: [
          {
            heading: "The cycle",
            figure: acctTable(
              ["Process", "Nitrogen form changed"],
              [
                [
                  "Nitrogen fixation",
                  "N₂ → nitrates/nitrites (bacteria, lightning, Haber)",
                ],
                ["Nitrification", "NH₃/NH₄⁺ → NO₂⁻ → NO₃⁻"],
                ["Assimilation", "Plants take up NO₃⁻ → proteins"],
                ["Denitrification", "NO₃⁻ → N₂ (bacteria in waterlogged soil)"],
              ],
              {
                caption:
                  "Nitrogen cycles between the atmosphere and living things via microbes.",
              },
            ),
            body: "**Fixation**: N₂ → nitrates/ammonia (bacteria, lightning, Haber)\n**Nitrification**: NH₃ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter)\n**Assimilation**: plants absorb NO₃⁻/NH₄⁺ → proteins\n**Ammonification**: decomposers → proteins to NH₃\n**Denitrification**: NO₃⁻ → N₂ (Pseudomonas, anaerobic)",
          },
          {
            heading: "Why it matters",
            figure: acctTable(
              ["Stage", "Importance"],
              [
                ["Fixation", "Converts inert N₂ into usable nutrients"],
                [
                  "Nitrification",
                  "Converts ammonia to plant-available nitrate",
                ],
                ["Denitrification", "Returns N₂ to the atmosphere"],
              ],
              { caption: "Without microbes the nitrogen cycle would stall." },
            ),
            body: "Plants need nitrogen for proteins/chlorophyll/DNA but cannot use N₂ gas directly. The cycle converts atmospheric N₂ into usable forms. Fertilisers (Haber) add extra nitrogen.",
          },
          {
            heading: "Human impact",
            figure: compareTables(
              {
                title: "Artificial fixation",
                columns: ["", ""],
                rows: [
                  ["Haber process", "N₂ + 3H₂ → 2NH₃"],
                  ["Effect", "Huge increase in fixed nitrogen"],
                ],
              },
              {
                title: "Consequences",
                columns: ["", ""],
                rows: [
                  ["Fertilisers", "Boost crop yields"],
                  ["Runoff", "Eutrophication of waterways"],
                ],
              },
            ),
            body: "Excess fertiliser runoff → eutrophication of water bodies (algal blooms → deoxygenation).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why can't plants use atmospheric nitrogen directly?",
          figure: acctTable(
            ["Nitrogen form", "Plant usable?"],
            [
              ["N₂(g) — 78% of air", "No — triple bond too strong"],
              ["NO₃⁻ / NH₄⁺", "Yes — ions absorbed by roots"],
              ["How fixed", "Bacteria, lightning, Haber process"],
            ],
            {
              caption:
                "Plants need fixed nitrogen (nitrates/ammonium), not N₂.",
            },
          ),
          solution:
            "N₂ has a strong triple bond — plants lack enzymes to break it; they need nitrates/ammonium ions absorbed from soil.",
        },
      },
      questions: [
        {
          id: "ciecy-u9-nitrogen-cycle-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is nitrogen fixation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plants absorbing nitrogen" },
              { id: "b", text: "Bacteria dying" },
              { id: "c", text: "Removing nitrogen from soil" },
              { id: "d", text: "Converting N₂ gas to usable compounds" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen fixation",
                statement: "N₂ → usable compounds.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "N_2 \\to \\text{nitrates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Converting N₂ gas to usable compounds",
            commonErrors: ["Confusing with denitrification (reverse)."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is denitrification?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denitrification",
                statement: "Nitrates → N₂ gas.",
              },
            ],
            steps: [
              { reasoning: "Definition.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Denitrification is the conversion of nitrates/nitrites back to nitrogen gas by bacteria (e.g. Pseudomonas) in anaerobic conditions — returning N₂ to atmosphere.",
            commonErrors: [
              "Saying 'removes nitrogen' — returns to atmosphere.",
            ],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why plants cannot use atmospheric nitrogen directly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "N₂ stability",
                statement: "Triple bond too strong to break.",
              },
            ],
            steps: [
              { reasoning: "N₂ has triple bond.", marks: 1, markCode: "M" },
              { reasoning: "Very stable/strong.", marks: 1, markCode: "M" },
              {
                reasoning: "Plants lack enzymes to break it.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Need nitrates instead.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Atmospheric N₂ has a strong triple bond that plants cannot break — they lack the enzymes; nitrogen must first be fixed into nitrates/ammonium ions by bacteria or industrially.",
            commonErrors: ["Saying 'N₂ is poisonous' — it's inert/stable."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the nitrogen cycle processes.",
          parts: [
            { label: "a", prompt: "Describe nitrogen fixation.", marks: 3 },
            {
              label: "b",
              prompt: "Describe nitrification and assimilation.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe ammonification and denitrification.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Nitrogen cycle",
                statement:
                  "Fixation→nitrification→assimilation→ammonification→denitrification.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "N₂→nitrates/ammonia.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "By bacteria/lightning/Haber.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "NH₃→NO₂⁻→NO₃⁻ nitrification.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Plants absorb NO₃⁻→proteins.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Decomposers→NH₃ ammonification.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "NO₃⁻→N₂ denitrification.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) N₂→usable (b) nitrification+assimilation (c) ammonification+denitrification",
            commonErrors: [
              "In (c) mixing up ammonification and denitrification.",
            ],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Nitrification is the conversion of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Proteins → NH₃" },
              { id: "b", text: "NH₃ → NO₂⁻ → NO₃⁻" },
              { id: "c", text: "NO₃⁻ → N₂" },
              { id: "d", text: "N₂ → NH₃" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrification",
                statement: "NH₃ → nitrite → nitrate.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** NH₃ → NO₂⁻ → NO₃⁻",
            commonErrors: ["Denitrification is reverse."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which process returns nitrogen gas to the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrification" },
              { id: "b", text: "Nitrogen fixation" },
              { id: "c", text: "Assimilation" },
              { id: "d", text: "Denitrification" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denitrification",
                statement: "NO₃⁻ → N₂.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Denitrification",
            commonErrors: ["Fixation is opposite."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Atmospheric nitrogen is ~78% of air. Calculate the mass of nitrogen in 500 g of air (approximation by mass).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 390, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "m = 0.78 \\times 500 = 390 g.",
                working: "0.78 \\times 500",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 390 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "390 g",
            commonErrors: ["Using 21%."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "The Haber process fixes nitrogen: N₂ + 3H₂ → 2NH₃. Calculate moles of NH₃ from 2.0 mol N₂.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "mol" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Mole ratio",
                statement: "1 N₂ : 2 NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "n(NH₃) = 2 \\times 2.0 = 4.0 mol.",
                working: "2 \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 4 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 mol",
            commonErrors: ["1:1 ratio assumed."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the role of nitrogen-fixing bacteria in the nitrogen cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Fixation",
                statement: "N₂ → ammonia/nitrates.",
              },
            ],
            steps: [
              { reasoning: "Convert atmospheric N₂.", marks: 1, markCode: "M" },
              {
                reasoning: "To ammonia/nitrates usable by plants.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "e.g. Rhizobium in legumes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nitrogen-fixing bacteria (e.g. Rhizobium in root nodules) convert inert N₂ gas into ammonia/ammonium ions that plants can absorb — the first step making nitrogen available to living things.",
            commonErrors: ["Saying they denitrify."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Calculate the mass of NH₃ (Mᵣ = 17) produced from 28 g of N₂ (Aᵣ = 14) via N₂ + 3H₂ → 2NH₃.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 34, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Moles",
                statement: "1 N₂ : 2 NH₃; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning: "n(N₂) = 28/28 = 1.0 mol → n(NH₃) = 2.0 mol.",
                working: "28 / 28 \\times 2",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "m(NH₃) = 2.0 \\times 17 = 34 g.",
                working: "2.0 \\times 17",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 34 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "34 g",
            commonErrors: ["Mᵣ N₂ = 28 used for NH₃."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is assimilation in the nitrogen cycle?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assimilation",
                statement: "Plants absorb nitrates → proteins.",
              },
            ],
            steps: [
              {
                reasoning: "Plants take up NO₃⁻/NH₄⁺.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert to amino acids/proteins.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Assimilation is when plants absorb nitrate/ammonium ions from soil and incorporate the nitrogen into amino acids and proteins for growth.",
            commonErrors: ["Confusing with fixation."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the role of decomposers in the nitrogen cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Decomposers",
                statement: "Proteins → ammonia (ammonification).",
              },
            ],
            steps: [
              {
                reasoning: "Break down dead organisms/proteins.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Release ammonia/ammonium ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Returns N to soil for reuse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Decomposers break down proteins in dead organisms and waste into ammonia/ammonium compounds (ammonification), returning nitrogen to the soil for plants to reuse.",
            commonErrors: ["Saying they fix N₂."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Lightning contributes to the nitrogen cycle by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fixing N₂ to nitrogen oxides" },
              { id: "b", text: "Killing bacteria" },
              { id: "c", text: "Denitrifying soil" },
              { id: "d", text: "Producing ammonia directly" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Lightning",
                statement: "N₂ + O₂ → NOₓ.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Fixing N₂ to nitrogen oxides",
            commonErrors: ["It fixes N₂ not produces NH₃."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe the main processes of the nitrogen cycle.",
          parts: [
            { label: "a", prompt: "Nitrogen fixation.", marks: 2 },
            { label: "b", prompt: "Nitrification and assimilation.", marks: 3 },
            {
              label: "c",
              prompt: "Ammonification and denitrification.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Nitrogen cycle",
                statement: "Fix→nitrify→assimilate→ammonify→denitrify.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "N₂→usable by bacteria/lightning/Haber.",
                marks: 2,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "NH₃→NO₂⁻→NO₃⁻; plants absorb.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Decomposers→NH₃; bacteria→N₂.",
                marks: 3,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) fixation (b) nitrification+assimilation (c) ammonification+denitrification",
            commonErrors: ["Mixing up processes."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Plants cannot use atmospheric nitrogen directly because:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "N₂ has a strong triple bond" },
              { id: "b", text: "N₂ is too heavy" },
              { id: "c", text: "N₂ is a gas" },
              { id: "d", text: "N₂ is poisonous" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "N₂ stability",
                statement: "Triple bond too strong.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** N₂ has a strong triple bond",
            commonErrors: ["It's inert not poisonous."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Denitrification occurs under:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Aerobic conditions" },
              { id: "b", text: "Sunlight" },
              { id: "c", text: "Anaerobic conditions" },
              { id: "d", text: "High temperature" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Denitrification",
                statement: "Anaerobic bacteria.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Anaerobic conditions",
            commonErrors: ["Nitrification is aerobic."],
          },
        },
      ],
    },
    {
      id: "ciecy-u9-nitrogen-human",
      title: "Human impact on nitrogen cycle",
      skill: "Explain fertiliser use, eutrophication and solutions.",
      lesson: {
        sections: [
          {
            heading: "Fertilisers",
            figure: acctTable(
              ["Fertiliser", "Provides"],
              [
                ["Ammonium nitrate NH₄NO₃", "N (and some O)"],
                ["Ammonium phosphate", "N + P"],
                ["Potassium compounds", "K"],
              ],
              {
                caption: "NPK fertilisers replace what crops remove from soil.",
              },
            ),
            body: "Haber process makes NH₃ → fertilisers (NH₄NO₃, (NH₄)₂SO₄, urea). Boost crop yields but excess runoff causes problems.",
          },
          {
            heading: "Eutrophication",
            figure: acctTable(
              ["Step", "What happens"],
              [
                ["1", "Nitrate fertiliser washes into rivers/lakes"],
                ["2", "Algae grow rapidly (algal bloom)"],
                ["3", "Algae die and decompose"],
                ["4", "Bacteria use up dissolved oxygen"],
                ["5", "Fish and other organisms suffocate"],
              ],
              { caption: "Excess nutrients → oxygen depletion → dead zones." },
            ),
            body: "Excess nitrates/phosphates in water → algal bloom → algae die → decomposers use O₂ → fish die from deoxygenation.",
          },
          {
            heading: "Solutions",
            figure: acctTable(
              ["Solution", "How it helps"],
              [
                ["Buffer strips", "Plants absorb runoff nitrate"],
                ["Precision farming", "Apply only needed fertiliser"],
                ["Sewage treatment", "Remove nutrients before discharge"],
              ],
              { caption: "Reducing nutrient runoff prevents eutrophication." },
            ),
            body: "- Controlled fertiliser application\n- Buffer strips along waterways\n- Sewage treatment removing nitrates\n- Precision farming",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how fertiliser runoff causes fish deaths.",
          figure: acctTable(
            ["Stage", "Cause"],
            [
              ["Runoff", "Nitrates enter waterway"],
              ["Bloom", "Algae multiply explosively"],
              ["Decay", "Decomposers consume O₂"],
              ["Result", "Fish suffocate — eutrophication"],
            ],
            { caption: "More nutrients → more algae → less oxygen for fish." },
          ),
          solution:
            "Nitrates → algal bloom → algae die → bacteria decompose using O₂ → dissolved O₂ falls → fish suffocate.",
        },
      },
      questions: [
        {
          id: "ciecy-u9-nitrogen-human-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes eutrophication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Excess nitrates/phosphates" },
              { id: "b", text: "Oil spills" },
              { id: "c", text: "Plastics" },
              { id: "d", text: "Acid rain" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eutrophication",
                statement: "Excess nutrients → algal bloom.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{nitrates/phosphates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Excess nitrates/phosphates",
            commonErrors: ["Oil spills cause different problems."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is the role of decomposers in eutrophication?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement: "Decomposers use O₂ breaking down dead algae.",
              },
            ],
            steps: [
              { reasoning: "Decompose dead algae.", marks: 1, markCode: "M" },
              { reasoning: "Consume dissolved O₂.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Decomposers break down the dead algal bloom using oxygen for respiration, depleting dissolved oxygen so fish and other aquatic life suffocate.",
            commonErrors: ["Saying 'algae use the oxygen' — decomposers do."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the sequence of events in eutrophication.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Eutrophication",
                statement: "Nutrients→bloom→decompose→O₂ depleted.",
              },
            ],
            steps: [
              {
                reasoning: "Excess nitrates enter water.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Algal bloom forms.", marks: 1, markCode: "M" },
              {
                reasoning: "Algae die→decomposers use O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fish die from lack of O₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Excess nitrates → rapid algal growth (bloom) → algae die → decomposers consume dissolved oxygen → oxygen depleted → fish and aquatic life die.",
            commonErrors: ["Order wrong — bloom before death/decomposition."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the human impact on the nitrogen cycle and solutions.",
          parts: [
            {
              label: "a",
              prompt: "Describe fertiliser use and problem.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe eutrophication mechanism.",
              marks: 3,
            },
            { label: "c", prompt: "State two solutions.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nitrogen pollution",
                statement: "Fertilisers→eutrophication→solutions needed.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Haber fertilisers boost crops.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Runoff carries excess nitrates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Problem stated.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Nitrates→bloom.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Decomposers deplete O₂.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "Fish die.", marks: 1, markCode: "A" },
              {
                part: "c",
                reasoning: "Controlled application.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Sewage treatment/buffer strips.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) fertilisers→runoff (b) bloom→decompose→O₂↓ (c) control application/treatment",
            commonErrors: ["In (c) only one solution."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Eutrophication is caused by excess of which nutrients in water?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sodium and potassium" },
              { id: "b", text: "Chlorine" },
              { id: "c", text: "Calcium and magnesium" },
              { id: "d", text: "Nitrates and phosphates" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Eutrophication",
                statement: "Excess NO₃⁻/PO₄³⁻.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Nitrates and phosphates",
            commonErrors: ["Ca/Mg relate to hardness."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The first stage of eutrophication is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Algal bloom" },
              { id: "b", text: "Fish death" },
              { id: "c", text: "Decomposition" },
              { id: "d", text: "Oxygen increase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement: "Nutrients → bloom first.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Algal bloom",
            commonErrors: ["Bloom precedes death."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A farmer applies fertiliser at 50 kg/ha. Calculate the mass applied to a 4.0 ha field.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 200, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Application rate",
                statement: "mass = rate × area.",
              },
            ],
            steps: [
              {
                reasoning: "m = 50 \\times 4.0 = 200 kg.",
                working: "50 \\times 4.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 200 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "200 kg",
            commonErrors: ["Dividing instead of multiplying."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "If a lake receives 15 kg of nitrate fertiliser runoff and 20% reaches the water, calculate the mass entering the lake.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "mass = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "m = 0.20 \\times 15 = 3 kg.",
                working: "0.20 \\times 15",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 3 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "3 kg",
            commonErrors: ["Using 80% instead of 20%."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how excess fertiliser causes eutrophication.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement: "Nutrients → bloom → O₂ depletion.",
              },
            ],
            steps: [
              {
                reasoning: "Nitrates enter water via runoff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Algae grow rapidly (bloom).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Decomposers deplete O₂ → fish die.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Excess nitrates from fertiliser runoff enter water bodies, causing rapid algal growth; when algae die, decomposers consume dissolved oxygen, suffocating fish and other aquatic life.",
            commonErrors: ["Missing decomposer step."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A river has dissolved oxygen of 8.0 mg/dm³. After an algal bloom and decomposition, oxygen falls by 75%. Calculate the final dissolved oxygen concentration.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "mg/dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "final = 25% × initial.",
              },
            ],
            steps: [
              {
                reasoning: "final = 0.25 \\times 8.0 = 2.0 mg/dm³.",
                working: "0.25 \\times 8.0",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 2 mg/dm³.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "2 mg/dm³",
            commonErrors: ["Calculating the drop not the remainder."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "NH₄NO₃ fertiliser contains 35% nitrogen by mass. A crop requires 140 kg of nitrogen. Calculate the mass of NH₄NO₃ fertiliser needed.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 400, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "fertiliser mass = N required / 0.35.",
              },
            ],
            steps: [
              {
                reasoning: "mass = 140/0.35 = 400 kg.",
                working: "140 / 0.35",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 400 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "400 kg",
            commonErrors: ["Multiplying by 0.35 instead of dividing."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe two ways to reduce fertiliser pollution of waterways.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Solutions",
                statement:
                  "Controlled application, buffer strips, sewage treatment.",
              },
            ],
            steps: [
              {
                reasoning: "Apply fertiliser only as needed/precision farming.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Buffer strips along rivers absorb runoff.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sewage treatment removes nitrates.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Apply fertilisers precisely (only what crops need), plant buffer strips along waterways to trap runoff, and treat sewage to remove nitrates before discharge.",
            commonErrors: ["Only one method given."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is NOT a consequence of eutrophication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen depletion" },
              { id: "b", text: "Algal bloom" },
              { id: "c", text: "Fish deaths" },
              { id: "d", text: "Increased biodiversity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eutrophication",
                statement: "Decreases biodiversity.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Increased biodiversity",
            commonErrors: ["Eutrophication reduces biodiversity."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the impact of fertiliser use on the nitrogen cycle.",
          parts: [
            {
              label: "a",
              prompt: "How fertilisers affect the cycle.",
              marks: 3,
            },
            { label: "b", prompt: "Mechanism of eutrophication.", marks: 3 },
            { label: "c", prompt: "One solution.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Nitrogen pollution",
                statement: "Excess N → eutrophication.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Adds extra N beyond natural cycle.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Nutrients→bloom→decompose→O₂↓.",
                marks: 3,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Controlled application/treatment.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) excess N (b) bloom→O₂ depletion (c) solution",
            commonErrors: ["Missing decomposer step."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An algal bloom in a lake is caused by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cold water" },
              { id: "b", text: "High oxygen" },
              { id: "c", text: "Too little light" },
              { id: "d", text: "Excess nutrients" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Bloom",
                statement: "Nutrient-driven growth.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Excess nutrients",
            commonErrors: ["Not light/cold."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-human-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Buffer strips help reduce eutrophication by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Increasing oxygen" },
              { id: "b", text: "Killing algae directly" },
              { id: "c", text: "Trapping fertiliser runoff" },
              { id: "d", text: "Adding fertiliser" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Buffer strips",
                statement: "Absorb runoff nutrients.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Trapping fertiliser runoff",
            commonErrors: ["They prevent nutrients reaching water."],
          },
        },
        {
          id: "ciecy-u9-nitrogen-cycle-q17",
          difficulty: "core",
          totalMarks: 4,
          stem: "The table describes stages of the nitrogen cycle. A farmer adds ammonium nitrate fertiliser to a field next to a lake. Trace the nitrogen through the cycle and explain how it could contribute to fish deaths in the lake.",
          figure: acctTable(
            ["Process", "Nitrogen change"],
            [
              ["Fixation", "N₂ → nitrates (bacteria/lightning/Haber)"],
              ["Nitrification", "NH₄⁺ → NO₂⁻ → NO₃⁻"],
              ["Assimilation", "NO₃⁻ → plant protein"],
              ["Denitrification", "NO₃⁻ → N₂"],
            ],
            {
              caption:
                "Fertiliser adds fixed nitrogen that can wash into water.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrogen cycle",
                statement:
                  "Bacteria convert N₂ to usable forms; plants absorb nitrates; excess returns to water causing eutrophication.",
              },
            ],
            steps: [
              {
                reasoning:
                  "NH₄NO₃ dissolves → NH₄⁺ and NO₃⁻ in soil; nitrification converts NH₄⁺ to NO₃⁻.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Rain washes NO₃⁻ into the lake → nutrient overload.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Algae bloom → die → decomposers consume dissolved O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Oxygen falls below survival level → fish die (eutrophication).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Fertiliser nitrate washes into the lake, causing an algal bloom; decomposition depletes oxygen and kills fish — eutrophication.",
            commonErrors: [
              "Stopping at 'algae grow' — must complete the chain to oxygen depletion.",
              "Thinking fertiliser nitrogen is 'used up' — unused nitrate leaches into water.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u9-nitrogen-notes",
      title: "Nitrogen cycle — revision notes",
      summary:
        "Fixation, nitrification, assimilation, ammonification, denitrification, eutrophication.",
      sections: [
        {
          heading: "Key facts",
          body: "Fixation: N₂→nitrates (bacteria/lightning/Haber). Nitrification: NH₃→NO₂⁻→NO₃⁻. Assimilation: plants absorb. Ammonification: decomposers→NH₃. Denitrification: →N₂. Eutrophication: excess nutrients→bloom→O₂ depletion.",
        },
        {
          heading: "Exam technique",
          body: "- Plants can't use N₂ (triple bond too strong).\n- Eutrophication sequence: nutrients→bloom→death→decompose→O₂↓.\n- Solutions: controlled fertilisers, sewage treatment.",
        },
      ],
    },
  ],
};

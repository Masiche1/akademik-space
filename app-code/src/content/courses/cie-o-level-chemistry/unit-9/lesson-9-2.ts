import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, processFigure } from "../figures.ts";

export const lesson192: Lesson = {
  id: "olchem-u9-lesson-9-2",
  code: "9-2",
  title: "The Nitrogen Cycle",
  goal: "I CAN describe how nitrogen cycles through the atmosphere, soil and living organisms.",
  standards: ["5070 9.2"],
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
      id: "olchem-u9-nitrogen-cycle",
      title: "Nitrogen cycle processes",
      skill:
        "Describe fixation, nitrification, assimilation, ammonification and denitrification.",
      lesson: {
        sections: [
          {
            heading: "The cycle",
            figure: processFigure(
              [
                {
                  title: "Fixation",
                  subtitle:
                    "N₂ → nitrates/ammonia (bacteria, lightning, Haber)",
                  icon: "zap",
                },
                {
                  title: "Nitrification",
                  subtitle: "NH₃ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter)",
                  icon: "arrow-right",
                },
                {
                  title: "Assimilation",
                  subtitle: "plants absorb NO₃⁻/NH₄⁺ → proteins",
                  icon: "leaf",
                },
                {
                  title: "Ammonification",
                  subtitle: "decomposers → proteins to NH₃",
                  icon: "repeat",
                },
                {
                  title: "Denitrification",
                  subtitle: "NO₃⁻ → N₂ (Pseudomonas, anaerobic)",
                  icon: "circle-dot",
                },
              ],
              {
                layout: "cycle",
                loop: true,
                caption:
                  "The nitrogen cycle — atmospheric N₂ is converted to usable forms and returned to the air.",
              },
            ),
            body: "**Fixation**: N₂ → nitrates/ammonia (bacteria, lightning, Haber)\n**Nitrification**: NH₃ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter)\n**Assimilation**: plants absorb NO₃⁻/NH₄⁺ → proteins\n**Ammonification**: decomposers → proteins to NH₃\n**Denitrification**: NO₃⁻ → N₂ (Pseudomonas, anaerobic)",
          },
          {
            heading: "Why it matters",
            figure: compareTables(
              {
                title: "Atmospheric nitrogen",
                columns: ["Form", "Can plants use it?"],
                rows: [
                  ["N₂ gas (78% of air)", "No — strong triple bond"],
                  ["Nitrates NO₃⁻ / ammonium NH₄⁺", "Yes — absorbed by roots"],
                ],
              },
              {
                title: "What plants need it for",
                columns: ["Use", "Role of nitrogen"],
                rows: [
                  ["Proteins", "amino acids contain N"],
                  ["Chlorophyll", "needed for photosynthesis"],
                  ["DNA / nucleic acids", "nitrogenous bases"],
                ],
              },
              {
                caption:
                  "The cycle's job is to convert unusable N₂ gas into ions plants can absorb.",
              },
            ),
            body: "Plants need nitrogen for proteins/chlorophyll/DNA but cannot use N₂ gas directly. The cycle converts atmospheric N₂ into usable forms. Fertilisers (Haber) add extra nitrogen.",
          },
          {
            heading: "Human impact",
            figure: processFigure(
              [
                {
                  title: "Excess fertiliser",
                  subtitle: "runoff into rivers and lakes",
                  icon: "droplets",
                },
                {
                  title: "Algal bloom",
                  subtitle: "nitrates feed rapid growth",
                  icon: "leaf",
                },
                {
                  title: "Deoxygenation",
                  subtitle: "decomposers use up dissolved O₂",
                  icon: "x-circle",
                },
                {
                  title: "Fish deaths",
                  subtitle: "aquatic life suffocates",
                  icon: "x-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Eutrophication — the chain from fertiliser runoff to dead fish.",
              },
            ),
            body: "Excess fertiliser runoff → eutrophication of water bodies (algal blooms → deoxygenation).",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why can't plants use atmospheric nitrogen directly?",
          figure: acctTable(
            ["Nitrogen form", "Formula", "Plant-usable?"],
            [
              ["Nitrogen gas", "N₂", "No — inert triple bond"],
              ["Nitrate ion", "NO₃⁻", "Yes — absorbed by roots"],
              ["Ammonium ion", "NH₄⁺", "Yes — absorbed by roots"],
            ],
            {
              caption:
                "Plants need the cycle (or fertilisers) to convert N₂ gas into ions they can take up.",
            },
          ),
          solution:
            "N₂ has a strong triple bond — plants lack enzymes to break it; they need nitrates/ammonium ions absorbed from soil.",
        },
      },
      questions: [
        {
          id: "olchem-u9-nitrogen-cycle-q1",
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
          id: "olchem-u9-nitrogen-cycle-q2",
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
          id: "olchem-u9-nitrogen-cycle-q3",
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
          id: "olchem-u9-nitrogen-cycle-q4",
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
          id: "olchem-u9-nitrogen-cycle-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Nitrification is the process in which…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrates become N₂ gas" },
              {
                id: "b",
                text: "Bacteria oxidise ammonia to nitrite then nitrate",
              },
              { id: "c", text: "Bacteria convert N₂ to ammonia" },
              { id: "d", text: "Plants absorb nitrates" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrification",
                statement: "NH₃ → NO₂⁻ → NO₃⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NH}_3 \\rightarrow \\text{NO}_3^-",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Bacteria oxidise ammonia to nitrite then nitrate",
            commonErrors: ["Confusing with nitrogen fixation (N₂→compounds)."],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the role of Rhizobium bacteria in the nitrogen cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They absorb nitrates for plants" },
              { id: "b", text: "They decompose proteins" },
              {
                id: "c",
                text: "They fix atmospheric N₂ in legume root nodules",
              },
              { id: "d", text: "They denitrify soil" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rhizobium",
                statement: "Nitrogen-fixing bacteria in root nodules.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{N}_2 \\rightarrow \\text{NH}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** They fix atmospheric N₂ in legume root nodules",
            commonErrors: [
              "Rhizobium fixes nitrogen; decomposers do ammonification.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Assimilation in the nitrogen cycle refers to…",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Plants absorbing nitrates/ammonium to make proteins",
              },
              { id: "b", text: "Decomposers releasing ammonia" },
              { id: "c", text: "Bacteria converting N₂ to ammonia" },
              { id: "d", text: "Nitrates returning to the atmosphere" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assimilation",
                statement: "Plants take up NO₃⁻/NH₄⁺ → proteins.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{plants absorb N}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Plants absorbing nitrates/ammonium to make proteins",
            commonErrors: [
              "Assimilation is uptake by organisms, not bacterial conversion.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "In ammonification, ammonia is produced when…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lightning strikes the atmosphere" },
              {
                id: "b",
                text: "Decomposers break down proteins in dead organisms",
              },
              { id: "c", text: "Bacteria oxidise nitrite" },
              { id: "d", text: "Plants absorb nitrates" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ammonification",
                statement: "Proteins → NH₃ by decomposers.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{decomposers} \\rightarrow \\text{NH}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** Decomposers break down proteins in dead organisms",
            commonErrors: [
              "Ammonification releases ammonia from dead organic matter.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which process in the nitrogen cycle returns nitrogen gas to the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Assimilation" },
              { id: "b", text: "Nitrogen fixation" },
              { id: "c", text: "Denitrification" },
              { id: "d", text: "Nitrification" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Denitrification",
                statement: "NO₃⁻ → N₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NO}_3^- \\rightarrow \\text{N}_2",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Denitrification",
            commonErrors: [
              "Fixation removes N₂ from the atmosphere — opposite direction.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the oxidation state of nitrogen in the nitrate ion, NO₃⁻?",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxidation state",
                statement: "N + 3(−2) = −1 → N = +5.",
              },
            ],
            steps: [
              {
                reasoning: "Solve for N.",
                working: "x - 6 = -1 \\Rightarrow x = +5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "+5",
            commonErrors: ["Forgetting the overall −1 charge of the ion."],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the oxidation state of nitrogen in ammonia, NH₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: -3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Oxidation state",
                statement: "N + 3(+1) = 0 → N = −3.",
              },
            ],
            steps: [
              {
                reasoning: "Solve for N.",
                working: "x + 3 = 0 \\Rightarrow x = -3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "-3",
            commonErrors: ["Hydrogen is +1 with non-metals."],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many nitrogen atoms are in one molecule of ammonium nitrate, NH₄NO₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₄NO₃",
                statement: "One N in NH₄⁺, one in NO₃⁻.",
              },
            ],
            steps: [
              {
                reasoning: "Count N atoms.",
                working: "1 + 1 = 2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Missing the nitrogen inside NO₃⁻."],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In the Haber process, N₂ + 3H₂ → 2NH₃. How many moles of NH₃ are formed from 3 mol of H₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Haber process",
                statement:
                  "$\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$",
              },
            ],
            steps: [
              {
                reasoning: "3 mol H₂ is one 'lot' → 2 mol NH₃.",
                working: "3 \\text{ mol H}_2 \\rightarrow 2 \\text{ mol NH}_3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — the ratio is 3:2, not 1:1."],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Describe the process of nitrification.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Nitrification",
                statement: "NH₃ → NO₂⁻ → NO₃⁻ by bacteria.",
              },
            ],
            steps: [
              {
                reasoning: "Ammonia oxidised to nitrite.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Nitrite oxidised to nitrate.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nitrification is the bacterial oxidation of ammonia to nitrite ions, which are then oxidised to nitrate ions (NH₃ → NO₂⁻ → NO₃⁻).",
            commonErrors: [
              "Saying it produces N₂ gas — that's denitrification.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain the role of decomposers in the nitrogen cycle.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ammonification",
                statement: "Decomposers convert proteins → NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "Decompose dead organisms/waste.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Break down proteins.", marks: 1, markCode: "M" },
              {
                reasoning: "Release ammonia/ammonium ions.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Returns nitrogen to soil for reuse.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Decomposers break down proteins in dead organisms and waste, releasing ammonia/ammonium ions (ammonification) which return nitrogen to the soil for plants to use again.",
            commonErrors: [
              "Confusing decomposers' role with nitrogen fixation.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-cycle-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the ways in which atmospheric nitrogen is fixed into usable compounds.",
          figure: processFigure(
            [
              {
                title: "Lightning",
                subtitle: "N₂ + O₂ → NOₓ → nitrates",
                icon: "zap",
              },
              {
                title: "Rhizobium bacteria",
                subtitle: "in legume root nodules",
                icon: "leaf",
              },
              {
                title: "Free-living bacteria",
                subtitle: "e.g. Azotobacter in soil",
                icon: "atom",
              },
              {
                title: "Haber process",
                subtitle: "N₂ + 3H₂ → 2NH₃ industrially",
                icon: "flask-conical",
              },
            ],
            {
              layout: "row",
              caption:
                "Four routes by which N₂ gas is 'fixed' into usable nitrogen compounds.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe fixation by bacteria.", marks: 3 },
            { label: "b", prompt: "Describe fixation by lightning.", marks: 3 },
            {
              label: "c",
              prompt: "Describe fixation by the Haber process.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Nitrogen fixation",
                statement: "Bacteria, lightning and Haber all convert N₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Bacteria (e.g. Rhizobium).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "N₂ → ammonia/nitrates.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "In root nodules/soil.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Lightning energy.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "N₂ + O₂ → NOx.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Forms nitrates in rain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "N₂ + H₂ → NH₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "High pressure/temperature catalyst.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "NH₃ → fertilisers.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) bacteria fix N₂→NH₃/nitrates (b) lightning→NOx→nitrates (c) Haber N₂+3H₂→2NH₃",
            commonErrors: [
              "In (b) saying lightning 'burns' nitrogen — it provides energy for reaction.",
            ],
          },
        },
      ],
    },
    {
      id: "olchem-u9-nitrogen-human",
      title: "Human impact on nitrogen cycle",
      skill: "Explain fertiliser use, eutrophication and solutions.",
      lesson: {
        sections: [
          {
            heading: "Fertilisers",
            figure: acctTable(
              ["Fertiliser", "Formula", "Source of nitrogen"],
              [
                ["Ammonium nitrate", "NH₄NO₃", "Haber process NH₃"],
                ["Ammonium sulphate", "(NH₄)₂SO₄", "Haber process NH₃"],
                ["Urea", "CO(NH₂)₂", "Haber process NH₃"],
              ],
              {
                caption:
                  "All common nitrogen fertilisers trace back to ammonia made by the Haber process.",
              },
            ),
            body: "Haber process makes NH₃ → fertilisers (NH₄NO₃, (NH₄)₂SO₄, urea). Boost crop yields but excess runoff causes problems.",
          },
          {
            heading: "Eutrophication",
            figure: processFigure(
              [
                {
                  title: "Nitrates enter water",
                  subtitle: "fertiliser runoff / sewage",
                  icon: "droplets",
                },
                {
                  title: "Algal bloom",
                  subtitle: "algae multiply rapidly",
                  icon: "leaf",
                },
                {
                  title: "Algae die",
                  subtitle: "limited light / nutrients",
                  icon: "x-circle",
                },
                {
                  title: "Decomposers respire",
                  subtitle: "bacteria use dissolved O₂",
                  icon: "repeat",
                },
                {
                  title: "Fish die",
                  subtitle: "dissolved oxygen falls too low",
                  icon: "x-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Eutrophication sequence — oxygen depletion kills aquatic life.",
              },
            ),
            body: "Excess nitrates/phosphates in water → algal bloom → algae die → decomposers use O₂ → fish die from deoxygenation.",
          },
          {
            heading: "Solutions",
            figure: processFigure(
              [
                {
                  title: "Controlled application",
                  subtitle: "apply only what crops need",
                  icon: "check-circle",
                },
                {
                  title: "Buffer strips",
                  subtitle: "vegetation absorbs runoff nutrients",
                  icon: "leaf",
                },
                {
                  title: "Sewage treatment",
                  subtitle: "remove nitrates before discharge",
                  icon: "flask",
                },
                {
                  title: "Precision farming",
                  subtitle: "GPS-targeted fertiliser use",
                  icon: "map",
                },
              ],
              {
                layout: "row",
                caption: "Four ways to reduce nutrient pollution of waterways.",
              },
            ),
            body: "- Controlled fertiliser application\n- Buffer strips along waterways\n- Sewage treatment removing nitrates\n- Precision farming",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how fertiliser runoff causes fish deaths.",
          figure: processFigure(
            [
              {
                title: "Nitrate runoff",
                subtitle: "excess fertiliser reaches lake",
                icon: "droplets",
              },
              {
                title: "Algal bloom",
                subtitle: "rapid growth of algae",
                icon: "leaf",
              },
              {
                title: "Decomposition",
                subtitle: "bacteria consume O₂ respiring",
                icon: "repeat",
              },
              {
                title: "Fish die",
                subtitle: "dissolved O₂ too low to survive",
                icon: "x-circle",
              },
            ],
            {
              layout: "row",
              caption:
                "The eutrophication chain — each step follows from the last.",
            },
          ),
          solution:
            "Nitrates → algal bloom → algae die → bacteria decompose using O₂ → dissolved O₂ falls → fish suffocate.",
        },
      },
      questions: [
        {
          id: "olchem-u9-nitrogen-human-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes eutrophication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acid rain" },
              { id: "b", text: "Plastics" },
              { id: "c", text: "Excess nitrates/phosphates" },
              { id: "d", text: "Oil spills" },
            ],
            correctChoiceId: "c",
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
            finalAnswer: "**(c)** Excess nitrates/phosphates",
            commonErrors: ["Oil spills cause different problems."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q2",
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
          id: "olchem-u9-nitrogen-human-q3",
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
          id: "olchem-u9-nitrogen-human-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the human impact on the nitrogen cycle and solutions.",
          figure: compareTables(
            {
              title: "Impact",
              columns: ["Human activity", "Effect on nitrogen cycle"],
              rows: [
                ["Haber fertilisers", "adds excess nitrates to soil and water"],
                ["Sewage discharge", "extra nitrates reach rivers"],
                ["Result", "eutrophication — algal blooms, dead fish"],
              ],
            },
            {
              title: "Solutions",
              columns: ["Solution", "How it helps"],
              rows: [
                ["Controlled fertiliser use", "less nitrate runoff"],
                ["Sewage treatment", "nitrates removed before discharge"],
                ["Buffer strips", "absorb nutrients at field edges"],
              ],
            },
            {
              caption:
                "Human activity adds nitrogen to waterways; the solutions reduce or remove that input.",
            },
          ),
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
          id: "olchem-u9-nitrogen-human-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The Haber process produces which compound used to make fertilisers?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nitrates only" },
              { id: "b", text: "N₂ gas" },
              { id: "c", text: "Ammonia (NH₃)" },
              { id: "d", text: "Urea directly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Haber process",
                statement: "N₂ + 3H₂ → 2NH₃.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NH}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ammonia (NH₃)",
            commonErrors: [
              "Haber makes ammonia; fertilisers are made from it.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does excess fertiliser cause problems in rivers and lakes?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "It runs off into water bodies causing eutrophication",
              },
              { id: "b", text: "It turns water acidic" },
              { id: "c", text: "It evaporates into the air" },
              { id: "d", text: "It kills soil bacteria directly" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fertiliser runoff",
                statement: "Nitrates enter water → eutrophication.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{runoff} \\rightarrow \\text{eutrophication}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** It runs off into water bodies causing eutrophication",
            commonErrors: [
              "The problem is nutrient enrichment of water, not evaporation.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the purpose of buffer strips planted along river banks?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To provide shade for fish" },
              {
                id: "b",
                text: "To absorb nitrates before they reach the water",
              },
              { id: "c", text: "To increase fertiliser use" },
              { id: "d", text: "To aerate the water" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Buffer strips",
                statement: "Absorb nutrients, reduce runoff.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{absorb nitrates}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To absorb nitrates before they reach the water",
            commonErrors: [
              "Buffer strips reduce runoff, they don't aerate water.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q8",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which of these does NOT cause eutrophication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oil spills" },
              { id: "b", text: "Fertiliser runoff" },
              { id: "c", text: "Sewage discharge" },
              { id: "d", text: "Phosphate detergents" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Eutrophication",
                statement: "Excess nitrates/phosphates.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{oil} \\neq \\text{nutrients}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Oil spills",
            commonErrors: [
              "Oil causes different pollution — not nutrient enrichment.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "After excess nitrates enter a lake, what is the immediate next stage in eutrophication?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fish die immediately" },
              { id: "b", text: "Decomposers release ammonia" },
              { id: "c", text: "Rapid algal growth (algal bloom)" },
              { id: "d", text: "Water becomes acidic" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Eutrophication sequence",
                statement: "Nutrients → bloom → death → O₂ depletion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{bloom}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Rapid algal growth (algal bloom)",
            commonErrors: ["Fish die last, after oxygen is depleted."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in one molecule of ammonia, NH₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "NH₃", statement: "One N + three H." },
            ],
            steps: [
              {
                reasoning: "Subscript 3 on H.",
                working: "3 \\text{ H atoms}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Reading the formula incorrectly."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the Haber process (N₂ + 3H₂ → 2NH₃), how many moles of NH₃ are formed from 6 mol of H₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Haber process",
                statement:
                  "$\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$",
              },
            ],
            steps: [
              {
                reasoning: "6 mol H₂ = 2 lots → 4 mol NH₃.",
                working:
                  "6 \\div 3 = 2 \\text{ lots} \\times 2 = 4 \\text{ mol NH}_3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering 2 — ratio is 3 H₂ : 2 NH₃."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many nitrogen atoms are in one molecule of urea, CO(NH₂)₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Urea",
                statement: "CO(NH₂)₂ has two NH₂ groups.",
              },
            ],
            steps: [
              {
                reasoning: "Count N atoms.",
                working: "2 \\text{ NH}_2 \\text{ groups} = 2 \\text{ N}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Urea is a fertiliser with two nitrogen atoms."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "How many hydrogen atoms are in one formula unit of ammonium nitrate, NH₄NO₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NH₄NO₃",
                statement: "All four H are in NH₄⁺.",
              },
            ],
            steps: [
              {
                reasoning: "Count H atoms.",
                working: "4 \\text{ H in NH}_4^+ \\text{, none in NO}_3^-",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Counting N instead of H, or adding H to NO₃⁻."],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain how controlled fertiliser application helps prevent eutrophication.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Controlled fertiliser use",
                statement: "Apply only what crops need.",
              },
            ],
            steps: [
              {
                reasoning: "Use correct amount for crop.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Less excess runs off to water.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Applying fertiliser only in the amounts the crop needs reduces the excess nitrates that would otherwise run off into rivers and lakes, preventing eutrophication.",
            commonErrors: [
              "Saying it kills algae — it prevents the excess nutrients.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain why fish die during eutrophication.",
          figure: processFigure(
            [
              {
                title: "Nutrient input",
                subtitle: "nitrates enter the water",
                icon: "droplets",
              },
              {
                title: "Algal bloom",
                subtitle: "algae multiply rapidly",
                icon: "leaf",
              },
              {
                title: "Algae die",
                subtitle: "sink and decompose",
                icon: "x-circle",
              },
              {
                title: "O₂ used up",
                subtitle: "decomposing bacteria respire",
                icon: "repeat",
              },
              {
                title: "Fish die",
                subtitle: "dissolved oxygen too low",
                icon: "x-circle",
              },
            ],
            {
              layout: "row",
              caption: "Eutrophication — why fish suffocate.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Eutrophication",
                statement: "Decomposers deplete dissolved O₂.",
              },
            ],
            steps: [
              {
                reasoning: "Nitrates cause algal bloom.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Algae die and decompose.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Decomposers use dissolved O₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Fish suffocate from low O₂.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Algae bloom then die; decomposers break them down using dissolved oxygen, so oxygen levels fall and fish and other aquatic organisms suffocate.",
            commonErrors: [
              "Saying algae directly poison fish — it's oxygen depletion.",
            ],
          },
        },
        {
          id: "olchem-u9-nitrogen-human-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the solutions to the problem of eutrophication.",
          figure: compareTables(
            {
              title: "Solution",
              columns: ["Solution", "How it reduces eutrophication"],
              rows: [
                [
                  "Controlled fertiliser use",
                  "less nitrate applied and lost to runoff",
                ],
                [
                  "Sewage treatment",
                  "nitrates removed before water is discharged",
                ],
                ["Buffer strips", "vegetation traps nutrients at field edges"],
                [
                  "Precision farming",
                  "fertiliser placed only where crops need it",
                ],
              ],
            },
            {
              title: "Goal",
              columns: ["Target", "Why"],
              rows: [
                ["Reduce nitrate input", "stops algal blooms"],
                ["Protect waterways", "keeps dissolved oxygen up"],
              ],
            },
            {
              caption:
                "All solutions work by reducing the amount of nutrient reaching rivers and lakes.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Describe controlled fertiliser use.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe improved sewage treatment.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe buffer strips and precision farming.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Eutrophication solutions",
                statement: "Reduce nutrient runoff.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Apply only needed amount.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Avoid over-application.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Less runoff.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Remove nitrates from sewage.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Treat before discharge.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Prevents nutrient input.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Buffer strips absorb nutrients.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Precision farming targets application.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Two valid methods.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) controlled application (b) nitrate removal in sewage (c) buffer strips/precision farming",
            commonErrors: ["Listing solutions unrelated to nutrient runoff."],
          },
        },
        {
          id: "cieolc-u9-nitrogen-human-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In the Haber process $N_2 + 3H_2 \\rightarrow 2NH_3$, a reactor is supplied with $28.0$ g of nitrogen gas (Mr N₂ = 28) and excess hydrogen. (a) Calculate the moles of N₂ used. (b) Calculate the moles of NH₃ formed. (c) Calculate the mass of NH₃ produced (Mr NH₃ = 17). (d) Calculate the mass of hydrogen needed for complete reaction (Ar H = 1).",
          figure: acctTable(
            ["Species", "Formula", "Mr", "Role in equation"],
            [
              ["Nitrogen", "N₂", "28", "1 mol → 2 mol NH₃"],
              ["Hydrogen", "H₂", "2", "3 mol per 1 mol N₂"],
              ["Ammonia", "NH₃", "17", "2 mol per 1 mol N₂"],
            ],
            {
              title: "Haber process data",
              caption:
                "Read the mole ratio straight from the balanced equation: 1 : 3 : 2.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1 },
              { label: "b", answer: 2 },
              { label: "c", answer: 34, unit: "g" },
              { label: "d", answer: 6, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Haber stoichiometry",
                statement: "N₂ + 3H₂ → 2NH₃; n = m ÷ Mr; ratio 1 : 3 : 2.",
              },
            ],
            steps: [
              {
                reasoning: "Moles N₂ = 28.0 ÷ 28.",
                working: "n(N_2) = \\frac{28.0}{28} = 1.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1 mol N₂ → 2 mol NH₃.",
                working: "n(NH_3) = 1.0 \\times 2 = 2.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass NH₃ = 2.0 × 17 g.",
                working: "m = 2.0 \\times 17 = 34\\ \\text{g}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "H₂ needed = 3 mol → 3 × 2 g.",
                working:
                  "n(H_2) = 3.0\\ \\text{mol};\\ m = 3.0 \\times 2 = 6\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1.0 mol (b) 2.0 mol (c) 34 g (d) 6 g",
            commonErrors: [
              "Using a 1 : 1 ratio instead of 1 : 3 : 2 from the balanced equation.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u9-nitrogen-notes",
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

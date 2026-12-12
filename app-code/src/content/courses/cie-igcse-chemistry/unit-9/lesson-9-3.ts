import type { Lesson } from "../../../types.ts";
import { acctTable, compareTables, greenhouseFigure } from "../figures.ts";

export const lesson193: Lesson = {
  id: "ciecy-u9-lesson-9-3",
  code: "9-3",
  title: "Air Pollution: Greenhouse Effect, Acid Rain and Ozone",
  goal: "I CAN explain the causes and effects of major air pollutants and their solutions.",
  standards: ["0654 9.3"],
  vocabulary: [
    {
      term: "Greenhouse effect",
      definition: "Atmosphere traps infrared radiation → warming.",
    },
    {
      term: "Greenhouse gases",
      definition: "CO₂, methane, water vapour — absorb IR.",
    },
    {
      term: "Global warming",
      definition: "Long-term temperature rise from enhanced greenhouse effect.",
    },
    {
      term: "Acid rain",
      definition: "Rain with pH <5.5 from SO₂ and NOx dissolving.",
    },
    {
      term: "Sulphur dioxide (SO₂)",
      definition: "From burning sulphur-containing fuels — causes acid rain.",
    },
    {
      term: "Nitrogen oxides (NOx)",
      definition: "From high-temperature combustion — acid rain + smog.",
    },
    {
      term: "Ozone depletion",
      definition: "CFCs destroy stratospheric ozone layer.",
    },
    {
      term: "Smog",
      definition: "Fog + smoke + pollutants — respiratory problems.",
    },
  ],
  concepts: [
    {
      id: "ciecy-u9-greenhouse-acid",
      title: "Greenhouse effect and acid rain",
      skill: "Explain greenhouse mechanism and acid rain formation/effects.",
      lesson: {
        sections: [
          {
            heading: "Greenhouse effect",
            figure: greenhouseFigure(),
            body: "Sunlight passes through atmosphere → warms Earth → Earth emits IR → greenhouse gases (CO₂, CH₄, H₂O) absorb IR → re-emit → warms atmosphere. Natural effect; enhanced by fossil fuels → global warming.",
          },
          {
            heading: "Acid rain formation",
            figure: acctTable(
              ["Step", "Reaction / process"],
              [
                ["Emissions", "SO₂ and NOₓ from burning fuels"],
                [
                  "Oxidation",
                  "$2SO_2 + O_2 \\rightarrow 2SO_3$; $2NO + O_2 \\rightarrow 2NO_2$",
                ],
                [
                  "Dissolution",
                  "$SO_3 + H_2O \\rightarrow H_2SO_4$; $3NO_2 + H_2O \\rightarrow 2HNO_3 + NO$",
                ],
                ["Fallout", "Acid rain pH < 5.6 damages ecosystems"],
              ],
              {
                caption:
                  "Acid rain forms when SO₂/NOₓ oxidise and dissolve in rain.",
              },
            ),
            body: "SO₂ + NOx from burning fossil fuels → dissolve in water:\nSO₂ + H₂O → H₂SO₃; further oxidation → H₂SO₄\n2NO₂ + H₂O → HNO₃ + HNO₂\n\nEffects: pH<5.5, corrodes buildings/metal, acidifies lakes, damages forests/soil.",
          },
          {
            heading: "Solutions",
            figure: acctTable(
              ["Solution", "Target"],
              [
                ["Catalytic converters", "NOₓ → N₂"],
                ["Flue gas desulfurisation", "SO₂ scrubbed out"],
                ["Low-sulfur fuels", "Less SO₂ formed"],
                ["Renewables", "Less CO₂ emitted"],
              ],
              { caption: "Reduce emissions at source or remove pollutants." },
            ),
            body: "- Scrubbers remove SO₂ from flue gases\n- Catalytic converters reduce NOx\n- Low-sulphur fuels\n- Renewable energy reduces CO₂",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how burning coal causes acid rain.",
          figure: acctTable(
            ["Stage", "Chemistry"],
            [
              ["Coal burned", "SO₂ released (sulfur impurity)"],
              ["In air", "$SO_2$ oxidises to $SO_3$"],
              ["In rain", "$SO_3 + H_2O \\rightarrow H_2SO_4$"],
              ["Result", "Acid rain corrodes buildings, acidifies lakes"],
            ],
            { caption: "Sulfur in fuel → SO₂ → sulfuric acid in rain." },
          ),
          solution:
            "Coal contains sulphur → SO₂ released → dissolves in atmospheric water → forms sulphuric acid → falls as acid rain.",
        },
      },
      questions: [
        {
          id: "ciecy-u9-greenhouse-acid-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gas is NOT a major greenhouse gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CO₂" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Water vapour" },
              { id: "d", text: "Methane" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Greenhouse gases",
                statement: "CO₂, CH₄, H₂O — not O₂.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{O}_2 \\text{ not GHG}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Oxygen",
            commonErrors: ["O₂ is essential but not a GHG."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What pH defines acid rain?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "property", name: "Acid rain", statement: "pH < 5.5." },
            ],
            steps: [
              { reasoning: "State threshold.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Acid rain has pH below 5.5 (normal rain ~5.6).",
            commonErrors: [
              "Saying pH<7 — that's any acid, not 'acid rain' specifically.",
            ],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the formation of acid rain from SO₂.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Acid rain",
                statement: "SO₂→H₂SO₃→H₂SO₄→rain.",
              },
            ],
            steps: [
              {
                reasoning: "SO₂ from burning sulphur fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Dissolves in water → H₂SO₃.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Oxidises → H₂SO₄.", marks: 1, markCode: "M" },
              { reasoning: "Falls as acid rain.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "SO₂ released from burning fossil fuels dissolves in atmospheric water forming sulphurous acid, which oxidises to sulphuric acid — falling as acid rain with pH < 5.5.",
            commonErrors: ["Skipping the oxidation step to H₂SO₄."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain the enhanced greenhouse effect and acid rain.",
          parts: [
            { label: "a", prompt: "Explain greenhouse mechanism.", marks: 4 },
            { label: "b", prompt: "Explain acid rain formation.", marks: 3 },
            { label: "c", prompt: "State one effect of each.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pollution",
                statement: "GHG traps IR; SO₂/NOx→acid rain.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sunlight warms Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Earth emits IR.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "GHG absorbs/re-emits IR.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More GHG→more warming.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "SO₂/NOx released.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Dissolve→acids.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Fall as acid rain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Global warming effect.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Corrosion/ecosystem damage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) IR trapped by GHG (b) SO₂/NOx→acids→rain (c) warming/corrosion",
            commonErrors: [
              "In (a) saying 'CO₂ reflects sunlight' — it absorbs IR.",
            ],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Greenhouse gases trap which type of radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Infrared" },
              { id: "b", text: "X-rays" },
              { id: "c", text: "Visible light" },
              { id: "d", text: "Ultraviolet" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Greenhouse effect",
                statement: "GHG absorb IR.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Infrared",
            commonErrors: ["Sunlight is visible; Earth emits IR."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Acid rain is defined as rain with pH below:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "7" },
              { id: "b", text: "5.5" },
              { id: "c", text: "2" },
              { id: "d", text: "4" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Acid rain", statement: "pH < 5.5." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(b)** 5.5",
            commonErrors: ["Normal rain ~5.6."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A fuel contains 2.0% sulphur. Calculate the mass of SO₂ (Mᵣ = 64) potentially produced per 100 kg fuel, assuming all S → SO₂ (S + O₂ → SO₂, Aᵣ S = 32).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 4, unit: "kg" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Stoichiometry",
                statement: "1 S → 1 SO₂; m = nMᵣ.",
              },
            ],
            steps: [
              {
                reasoning:
                  "m(S) = 0.02 \\times 100 = 2 kg = 2000 g; n(S) = 2000/32 = 62.5 mol; n(SO₂) = 62.5 mol; m = 62.5 \\times 64 = 4000 g = 4 kg.",
                working: "2 \\times 64/32",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 4 kg.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "4 kg",
            commonErrors: ["Using mass of S directly as SO₂."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "If atmospheric CO₂ is 0.04% by volume and total air volume is 1000 dm³, calculate the volume of CO₂.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.4, unit: "dm³" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "V = % × total.",
              },
            ],
            steps: [
              {
                reasoning: "V = 0.0004 \\times 1000 = 0.4 dm³.",
                working: "0.0004 \\times 1000",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.4 dm³.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.4 dm³",
            commonErrors: ["Using 0.04 instead of 0.0004."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the greenhouse effect mechanism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse",
                statement: "GHG absorb/re-emit IR.",
              },
            ],
            steps: [
              {
                reasoning: "Sunlight passes through, warms Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Earth emits IR radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "GHG absorbs IR → re-emits → warming.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Solar radiation warms the Earth's surface, which emits infrared radiation; greenhouse gases (CO₂, CH₄, H₂O) absorb this IR and re-emit it in all directions, warming the atmosphere.",
            commonErrors: ["GHG reflects sunlight — wrong radiation."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Acid rain has pH 4.0. Calculate the hydrogen ion concentration [H⁺] in mol/dm³ (pH = -log[H⁺]).",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.0001, unit: "mol/dm³" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "pH", statement: "[H⁺] = 10^{-pH}." },
            ],
            steps: [
              {
                reasoning: "[H⁺] = 10^{-4.0} = 1.0 \\times 10^{-4} mol/dm³.",
                working: "10^{-4}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.0001 mol/dm³.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "1.0 \\times 10^{-4} mol/dm³",
            commonErrors: ["Using pH directly as concentration."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Normal rain has pH 5.6 and acid rain has pH 4.0. [H⁺] = 10^{-pH}. (a) Calculate [H⁺] in acid rain. (b) Calculate the ratio of [H⁺] in acid rain to normal rain.",
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 0.0001, unit: "mol/dm³" },
              { label: "b", answer: 39.8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "pH",
                statement: "[H⁺] = 10^{-pH}; ratio = 10^{ΔpH}.",
              },
            ],
            steps: [
              {
                reasoning: "(a) [H⁺] = 10^{-4} = 1.0 \\times 10^{-4} mol/dm³.",
                working: "10^{-4}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) ratio = 10^{-4}/10^{-5.6} = 10^{1.6} = 39.8.",
                working: "10^{1.6}",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) 1.0 \\times 10^{-4} mol/dm³ (b) ~40 times",
            commonErrors: ["Subtracting pH values directly."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe two ways to reduce acid rain.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Acid rain solutions",
                statement: "Scrubbers, low-sulphur fuels, converters.",
              },
            ],
            steps: [
              {
                reasoning: "Flue gas scrubbers remove SO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Low-sulphur fuels reduce SO₂ at source.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Catalytic converters reduce NOₓ.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Use low-sulphur fuels to reduce SO₂ emissions, install flue gas scrubbers to remove SO₂, and fit catalytic converters to reduce NOₓ from vehicles.",
            commonErrors: ["Only one method."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which is the main cause of the enhanced greenhouse effect?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Acid rain" },
              { id: "b", text: "Ozone depletion" },
              { id: "c", text: "Smog" },
              { id: "d", text: "Increased greenhouse gas emissions" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Enhanced greenhouse",
                statement: "More GHG → more warming.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Increased greenhouse gas emissions",
            commonErrors: ["Ozone depletion is separate issue."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Explain the enhanced greenhouse effect and acid rain formation.",
          parts: [
            { label: "a", prompt: "Greenhouse mechanism.", marks: 3 },
            { label: "b", prompt: "Acid rain formation from SO₂.", marks: 3 },
            { label: "c", prompt: "One effect of each.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Pollution",
                statement: "GHG trap IR; SO₂→acid.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sunlight warms Earth.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "IR emitted, absorbed by GHG.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Re-emitted → warming.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "SO₂ from fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "→ H₂SO₃ → H₂SO₄.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Falls as acid rain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Global warming / corrosion.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) IR trapping (b) SO₂→acids (c) effects",
            commonErrors: ["CO₂ reflects sunlight — wrong."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The natural greenhouse effect is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Essential for life on Earth" },
              { id: "b", text: "Only from CO₂" },
              { id: "c", text: "Harmful and should be eliminated" },
              { id: "d", text: "Caused only by pollution" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse effect",
                statement: "Natural and essential.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** Essential for life on Earth",
            commonErrors: ["Enhanced effect is the problem."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "NOₓ gases contribute to acid rain by forming:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hydrochloric acid" },
              { id: "b", text: "Sulphuric acid" },
              { id: "c", text: "Carbonic acid only" },
              { id: "d", text: "Nitric acid" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "NOₓ", statement: "→ HNO₃." },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** Nitric acid",
            commonErrors: ["SO₂ → sulphuric acid."],
          },
        },
      ],
    },
    {
      id: "ciecy-u9-ozone-smog",
      title: "Ozone depletion and smog",
      skill: "Explain ozone layer destruction and smog formation/solutions.",
      lesson: {
        sections: [
          {
            heading: "Ozone layer",
            figure: acctTable(
              ["Aspect", "Detail"],
              [
                ["Formula", "O₃ — absorbs harmful UV"],
                ["Location", "Stratosphere"],
                ["Threat", "CFCs and other halocarbons destroy it"],
                ["Hole", "Over Antarctica each spring"],
              ],
              { caption: "Ozone shields life from UV-B radiation." },
            ),
            body: "Stratospheric ozone (O₃) absorbs harmful UV radiation. CFCs (from aerosols, refrigerants) rise to stratosphere → UV breaks them → chlorine radicals destroy O₃.\n\nOzone hole over Antarctica → increased UV → skin cancer, crop damage.",
          },
          {
            heading: "Smog",
            figure: compareTables(
              {
                title: "Classic smog",
                columns: ["", ""],
                rows: [
                  ["Cause", "Coal smoke + SO₂ + fog"],
                  ["Season", "Winter"],
                  ["Main harm", "SO₂ → acid, particulates"],
                ],
              },
              {
                title: "Photochemical smog",
                columns: ["", ""],
                rows: [
                  ["Cause", "Vehicle emissions + sunlight"],
                  ["Season", "Summer"],
                  ["Main harm", "O₃, NO₂ — eye/respiratory irritation"],
                ],
              },
            ),
            body: "Fog + smoke + pollutants (NOx, SO₂, particulates) → respiratory problems. Photochemical smog: NOx + VOCs + sunlight → ozone at ground level (harmful).",
          },
          {
            heading: "Solutions",
            figure: acctTable(
              ["Problem", "Solution"],
              [
                ["CFCs → ozone loss", "Ban CFCs (Montreal Protocol)"],
                ["Vehicle smog", "Catalytic converters, unleaded petrol"],
                ["Acid rain", "Desulfurisation, low-sulfur fuels"],
              ],
              {
                caption:
                  "International agreements phased out ozone-depleting substances.",
              },
            ),
            body: "- CFC phase-out (Montreal Protocol)\n- Catalytic converters reduce NOx/CO\n- Low-sulphur fuels\n- Congestion charging, public transport",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How do CFCs destroy ozone?",
          figure: acctTable(
            ["Step", "Process"],
            [
              ["Release", "CFCs rise to stratosphere, broken by UV"],
              ["Radicals", "Cl• atoms released — each destroys ~100,000 O₃"],
              [
                "Cycle",
                "$Cl• + O_3 \\rightarrow ClO• + O_2$; $ClO• + O \\rightarrow Cl• + O_2$",
              ],
              ["Net", "O₃ destroyed, Cl• regenerated"],
            ],
            { caption: "Chlorine radicals catalyse ozone destruction." },
          ),
          solution:
            "UV breaks CFC → releases Cl radical → Cl + O₃ → ClO + O₂ → ClO + O → Cl + O₂; Cl regenerated → chain reaction destroying many O₃.",
        },
      },
      questions: [
        {
          id: "ciecy-u9-ozone-smog-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What protects Earth from harmful UV radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Clouds" },
              { id: "b", text: "Nitrogen" },
              { id: "c", text: "Ozone layer" },
              { id: "d", text: "CO₂ layer" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "property", name: "Ozone", statement: "Absorbs UV." },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{O}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Ozone layer",
            commonErrors: ["CO₂ traps heat not UV."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What causes ozone depletion?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ozone depletion",
                statement: "CFCs release Cl radicals.",
              },
            ],
            steps: [
              { reasoning: "CFCs break down in UV.", marks: 1, markCode: "M" },
              {
                reasoning: "Cl destroys O₃ catalytically.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "CFCs release chlorine radicals in the stratosphere that catalytically destroy ozone molecules — one Cl atom can destroy thousands of O₃ molecules.",
            commonErrors: [
              "Saying 'CFCs react with ozone directly' — it's catalytic chain.",
            ],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how CFCs cause ozone depletion.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ozone depletion",
                statement: "CFC→Cl→chain destruction of O₃.",
              },
            ],
            steps: [
              {
                reasoning: "UV breaks CFC → Cl radical.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cl + O₃ → ClO + O₂.", marks: 1, markCode: "M" },
              {
                reasoning: "Cl regenerated → chain continues.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Ozone depleted.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "UV radiation breaks down CFCs releasing chlorine radicals; each Cl atom reacts with O₃ forming ClO, then ClO reacts with O atoms regenerating Cl — a catalytic chain destroying many ozone molecules.",
            commonErrors: ["Not mentioning catalytic regeneration."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe air pollution problems and solutions.",
          parts: [
            { label: "a", prompt: "Describe ozone depletion.", marks: 3 },
            { label: "b", prompt: "Describe smog formation.", marks: 3 },
            {
              label: "c",
              prompt: "State two solutions for air pollution.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Air pollution",
                statement: "CFCs→ozone hole; NOx/VOC→smog.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CFCs→Cl radicals.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Destroy O₃ layer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More UV reaches Earth.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "NOx+VOCs+sunlight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Form ground-level ozone/smog.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Respiratory problems.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Catalytic converters.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "CFC phase-out/low-sulphur.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) CFC→Cl→O₃ destroyed (b) NOx+VOCs→smog (c) converters/CFC phase-out",
            commonErrors: ["In (c) solutions unrelated to pollution."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The ozone layer is found in which part of the atmosphere?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Mesosphere only" },
              { id: "b", text: "Troposphere" },
              { id: "c", text: "Stratosphere" },
              { id: "d", text: "Ground level" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone layer",
                statement: "Stratosphere.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Stratosphere",
            commonErrors: ["Ground-level ozone is smog."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which chemical causes ozone depletion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "CO₂" },
              { id: "b", text: "N₂" },
              { id: "c", text: "O₂" },
              { id: "d", text: "CFCs" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "CFCs",
                statement: "Destroy O₃ via Cl radicals.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** CFCs",
            commonErrors: ["CO₂ is greenhouse gas."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Calculate the percentage of UV radiation blocked if the ozone layer absorbs 97% of harmful UV.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 97, unit: "%" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone",
                statement: "Absorbs most UV.",
              },
            ],
            steps: [
              { reasoning: "Directly stated as 97%.", marks: 1, markCode: "M" },
              { reasoning: "Answer 97%.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "97%",
            commonErrors: ["Confusing with visible light."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A catalytic converter removes 90% of NOₓ from exhaust. If exhaust contains 0.50 g NOₓ per litre and 1000 litres are emitted, calculate total NOₓ emitted after conversion.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 50, unit: "g" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Percentage",
                statement: "remaining = 10% × total.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Initial = 0.50 × 1000 = 500 g; remaining = 0.10 × 500 = 50 g.",
                working: "0.50 \\times 1000 \\times 0.10",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 50 g.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "50 g",
            commonErrors: ["Using 90% remaining instead of 10%."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain how CFCs destroy ozone.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Ozone depletion",
                statement: "CFC→Cl→chain reaction.",
              },
            ],
            steps: [
              {
                reasoning: "UV breaks CFC → Cl radical.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cl + O₃ → ClO + O₂.", marks: 1, markCode: "M" },
              {
                reasoning: "Cl regenerated → destroys many O₃.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "UV radiation breaks down CFCs releasing chlorine radicals; each Cl atom reacts with O₃ forming ClO, which reacts with O atoms to regenerate Cl — a catalytic chain reaction destroying many ozone molecules.",
            commonErrors: ["Not mentioning catalytic regeneration."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Smog forms when NOₓ and VOCs react in sunlight. If NOₓ concentration is 0.020 mol/dm³ and VOCs are in excess, and the reaction is 1:1, calculate moles of smog-forming products from 2.0 dm³ of air mixture.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 0.04, unit: "mol" }],
          },
          markscheme: {
            principles: [
              { kind: "formula", name: "Moles", statement: "n = cV." },
            ],
            steps: [
              {
                reasoning: "n(NOₓ) = 0.020 \\times 2.0 = 0.040 mol.",
                working: "0.020 \\times 2.0",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "1:1 → n(products) = 0.040 mol.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Answer 0.040 mol.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "0.040 mol",
            commonErrors: ["Wrong volume units."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q11",
          difficulty: "core",
          totalMarks: 2,
          stem: "State the function of the ozone layer.",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "property", name: "Ozone", statement: "Absorbs UV." },
            ],
            steps: [
              {
                reasoning: "Absorbs harmful UV radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Protects living organisms.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The stratospheric ozone layer absorbs harmful ultraviolet (UV) radiation from the Sun, protecting living organisms from skin cancer, eye damage and crop harm.",
            commonErrors: ["Confusing with ground-level ozone."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the formation of photochemical smog.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Smog",
                statement: "NOₓ + VOCs + sunlight → ground ozone.",
              },
            ],
            steps: [
              {
                reasoning: "Vehicle exhaust emits NOₓ and VOCs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sunlight drives reactions forming ozone.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Ground-level ozone + particulates = smog.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nitrogen oxides and volatile organic compounds from vehicle exhaust react in sunlight to form ground-level ozone and other pollutants, creating photochemical smog that causes respiratory problems.",
            commonErrors: ["Saying smog is only fog+smoke."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The Montreal Protocol was created to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stop acid rain" },
              { id: "b", text: "Reduce CO₂ emissions" },
              { id: "c", text: "Phase out CFCs" },
              { id: "d", text: "Reduce smog only" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Montreal Protocol",
                statement: "CFC phase-out.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** Phase out CFCs",
            commonErrors: ["It targets ozone-depleting substances."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q14",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "Describe air pollution problems and solutions.",
          parts: [
            { label: "a", prompt: "Ozone depletion mechanism.", marks: 3 },
            { label: "b", prompt: "Smog formation.", marks: 3 },
            { label: "c", prompt: "Two solutions.", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Air pollution",
                statement: "CFC→O₃; NOₓ/VOC→smog.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CFCs→Cl radicals.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Destroy O₃ catalytically.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ozone hole/UV increase.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "NOₓ+VOCs+sunlight.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Ground ozone/smog.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Respiratory harm.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CFC phase-out / converters.",
                marks: 2,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) CFC→Cl→O₃↓ (b) smog formation (c) solutions",
            commonErrors: ["Confusing stratospheric vs ground ozone."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Ground-level ozone is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Beneficial" },
              { id: "b", text: "The ozone layer" },
              { id: "c", text: "A harmful component of smog" },
              { id: "d", text: "Inert" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ground ozone",
                statement: "Pollutant in smog.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(c)** A harmful component of smog",
            commonErrors: ["Stratospheric O₃ good; ground-level bad."],
          },
        },
        {
          id: "ciecy-u9-ozone-smog-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Catalytic converters help reduce smog by lowering emissions of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "O₂" },
              { id: "b", text: "N₂" },
              { id: "c", text: "CO₂ only" },
              { id: "d", text: "NOₓ and CO" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic converter",
                statement: "Reduces NOₓ/CO.",
              },
            ],
            steps: [{ reasoning: "Recall.", marks: 1, markCode: "B" }],
            finalAnswer: "**(d)** NOₓ and CO",
            commonErrors: ["Not CO₂ specifically."],
          },
        },
        {
          id: "ciecy-u9-greenhouse-acid-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows the greenhouse effect. Explain the role of each labelled part and describe one human activity that increases the effect and one consequence.",
          figure: greenhouseFigure(),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Greenhouse effect",
                statement:
                  "Greenhouse gases trap outgoing infrared radiation, warming the Earth's surface.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Short-wave solar radiation passes through atmosphere and warms the surface.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Surface emits infrared; greenhouse gases (CO₂, CH₄, water vapour) absorb and re-radiate it back.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Burning fossil fuels raises CO₂ → enhanced greenhouse effect → global warming/climate change.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Greenhouse gases trap heat; burning fossil fuels adds CO₂, enhancing warming and causing climate change.",
            commonErrors: [
              "Confusing the natural greenhouse effect (essential for life) with the enhanced effect from extra CO₂.",
              "Saying greenhouse gases 'create' heat — they trap outgoing infrared.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "ciecy-u9-pollution-notes",
      title: "Air pollution — revision notes",
      summary:
        "Greenhouse effect, acid rain, ozone depletion, smog, solutions.",
      sections: [
        {
          heading: "Key facts",
          body: "GHG (CO₂,CH₄,H₂O) trap IR→warming. SO₂+NOx→acids→pH<5.5 acid rain. CFCs→Cl→destroy O₃. Smog=NOx+VOCs+sunlight. Solutions: scrubbers, converters, renewables.",
        },
        {
          heading: "Exam technique",
          body: "- Acid rain pH<5.5.\n- Ozone: stratospheric good, ground-level bad.\n- Match pollutant to effect.",
        },
      ],
    },
  ],
};

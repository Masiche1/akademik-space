import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
  greenhouseFigure,
} from "../figures.ts";

export const lesson193: Lesson = {
  id: "olchem-u9-lesson-9-3",
  code: "9-3",
  title: "Air Pollution: Greenhouse Effect, Acid Rain and Ozone",
  goal: "I CAN explain the causes and effects of major air pollutants and their solutions.",
  standards: ["5070 9.3"],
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
      id: "olchem-u9-greenhouse-acid",
      title: "Greenhouse effect and acid rain",
      skill: "Explain greenhouse mechanism and acid rain formation/effects.",
      lesson: {
        sections: [
          {
            heading: "Greenhouse effect",
            figure: greenhouseFigure({
              caption:
                "Solar radiation warms the Earth; infrared re-radiated by the surface is absorbed by greenhouse gases and re-emitted, warming the atmosphere.",
            }),
            body: "Sunlight passes through atmosphere → warms Earth → Earth emits IR → greenhouse gases (CO₂, CH₄, H₂O) absorb IR → re-emit → warms atmosphere. Natural effect; enhanced by fossil fuels → global warming.",
          },
          {
            heading: "Acid rain formation",
            figure: processFigure(
              [
                {
                  title: "SO₂ + NOₓ released",
                  subtitle: "burning fossil fuels",
                  icon: "flask-conical",
                },
                {
                  title: "Dissolve in water",
                  subtitle: "SO₂ + H₂O → H₂SO₃; 2NO₂ + H₂O → HNO₃ + HNO₂",
                  icon: "droplets",
                },
                {
                  title: "Further oxidation",
                  subtitle: "H₂SO₃ → H₂SO₄",
                  icon: "zap",
                },
                {
                  title: "Acid rain (pH < 5.5)",
                  subtitle: "corrodes buildings, acidifies lakes",
                  icon: "x-circle",
                },
              ],
              {
                layout: "row",
                caption: "How SO₂ and NOₓ from combustion become acid rain.",
              },
            ),
            body: "SO₂ + NOx from burning fossil fuels → dissolve in water:\nSO₂ + H₂O → H₂SO₃; further oxidation → H₂SO₄\n2NO₂ + H₂O → HNO₃ + HNO₂\n\nEffects: pH<5.5, corrodes buildings/metal, acidifies lakes, damages forests/soil.",
          },
          {
            heading: "Solutions",
            figure: compareTables(
              {
                title: "Pollutant",
                columns: ["Pollutant", "Solution"],
                rows: [
                  ["SO₂", "scrubbers in flue gases; low-sulphur fuels"],
                  ["NOₓ", "catalytic converters"],
                  ["CO₂", "renewable energy; carbon capture"],
                ],
              },
              {
                title: "How it works",
                columns: ["Method", "Action"],
                rows: [
                  ["Scrubber", "reacts SO₂ before it escapes"],
                  ["Catalytic converter", "NOₓ and CO → less harmful gases"],
                  ["Renewables", "less fossil fuel burned → less CO₂"],
                ],
              },
              {
                caption:
                  "Each solution targets a specific pollutant before or at the point of release.",
              },
            ),
            body: "- Scrubbers remove SO₂ from flue gases\n- Catalytic converters reduce NOx\n- Low-sulphur fuels\n- Renewable energy reduces CO₂",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Explain how burning coal causes acid rain.",
          figure: processFigure(
            [
              {
                title: "S in coal",
                subtitle: "burning releases SO₂",
                icon: "flask-conical",
              },
              {
                title: "Dissolves in air moisture",
                subtitle: "forms H₂SO₃ then H₂SO₄",
                icon: "droplets",
              },
              {
                title: "Acid rain",
                subtitle: "pH < 5.5 falls on land and water",
                icon: "x-circle",
              },
            ],
            {
              layout: "row",
              caption: "Chain from coal combustion to acid rain.",
            },
          ),
          solution:
            "Coal contains sulphur → SO₂ released → dissolves in atmospheric water → forms sulphuric acid → falls as acid rain.",
        },
      },
      questions: [
        {
          id: "olchem-u9-greenhouse-acid-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gas is NOT a major greenhouse gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Oxygen" },
              { id: "b", text: "Water vapour" },
              { id: "c", text: "Methane" },
              { id: "d", text: "CO₂" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Oxygen",
            commonErrors: ["O₂ is essential but not a GHG."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q2",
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
          id: "olchem-u9-greenhouse-acid-q3",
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
          id: "olchem-u9-greenhouse-acid-q4",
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
          id: "olchem-u9-greenhouse-acid-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a greenhouse gas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Methane" },
              { id: "b", text: "Oxygen" },
              { id: "c", text: "Argon" },
              { id: "d", text: "Nitrogen" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Greenhouse gases",
                statement: "CO₂, CH₄, H₂O absorb IR.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{CH}_4 \\text{ is GHG}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Methane",
            commonErrors: [
              "O₂, Ar and N₂ are major air components but not greenhouse gases.",
            ],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The main human source of increased atmospheric CO₂ is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Burning fossil fuels" },
              { id: "b", text: "Volcanic eruptions" },
              { id: "c", text: "Photosynthesis" },
              { id: "d", text: "Respiration in plants" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CO₂ source",
                statement: "Fossil fuel combustion.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{fossil fuels}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Burning fossil fuels",
            commonErrors: ["Photosynthesis removes CO₂, not adds it."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is an effect of acid rain on the environment?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It destroys the ozone layer" },
              { id: "b", text: "It acidifies lakes and damages forests" },
              { id: "c", text: "It produces carbon monoxide" },
              { id: "d", text: "It causes global warming" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acid rain effects",
                statement:
                  "Corrodes buildings, acidifies lakes, damages ecosystems.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{ecosystem damage}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** It acidifies lakes and damages forests",
            commonErrors: [
              "Acid rain is separate from ozone depletion and warming.",
            ],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which pollutant from vehicle exhaust causes both acid rain and photochemical smog?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Water vapour" },
              { id: "b", text: "Carbon dioxide" },
              { id: "c", text: "Nitrogen oxides (NOx)" },
              { id: "d", text: "Oxygen" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "NOx",
                statement: "Acid rain + smog precursor.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{NO}_x",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Nitrogen oxides (NOx)",
            commonErrors: ["CO₂ causes the greenhouse effect, not smog."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "When SO₂ first dissolves in water in the atmosphere, the acid initially formed is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sulphuric acid (H₂SO₄)" },
              { id: "b", text: "Hydrochloric acid (HCl)" },
              { id: "c", text: "Nitric acid (HNO₃)" },
              { id: "d", text: "Sulphurous acid (H₂SO₃)" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acid rain formation",
                statement: "SO₂ + H₂O → H₂SO₃ → H₂SO₄.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{H}_2\\text{SO}_3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Sulphurous acid (H₂SO₃)",
            commonErrors: [
              "H₂SO₄ forms after further oxidation — H₂SO₃ is first.",
            ],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many moles of sulphuric acid can form from 2 mol of SO₂ (assuming complete oxidation)?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Acid rain formation",
                statement:
                  "$\\text{SO}_2 \\rightarrow \\text{H}_2\\text{SO}_4$, 1:1 ratio.",
              },
            ],
            steps: [
              {
                reasoning: "One S per SO₂ and per H₂SO₄.",
                working:
                  "2 \\text{ mol SO}_2 \\rightarrow 2 \\text{ mol H}_2\\text{SO}_4",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 1 — each SO₂ gives one acid molecule."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Rain is classified as acid rain when its pH is below what value?",
          response: { type: "numeric", parts: [{ label: "a", answer: 5.5 }] },
          markscheme: {
            principles: [
              { kind: "property", name: "Acid rain", statement: "pH < 5.5." },
            ],
            steps: [
              {
                reasoning: "Recall threshold.",
                working: "\\text{pH} < 5.5",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "5.5",
            commonErrors: ["pH 7 is neutral — acid rain is much lower."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many oxygen atoms are in one molecule of sulphur dioxide, SO₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "SO₂", statement: "One S + two O." },
            ],
            steps: [
              {
                reasoning: "Subscript 2 on O.",
                working: "2 \\text{ O atoms}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Reading the formula incorrectly."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In the reaction 2NO₂ + H₂O → HNO₃ + HNO₂, how many moles of HNO₃ form from 4 mol of NO₂?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "NOx + water",
                statement:
                  "$2\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{HNO}_3 + \\text{HNO}_2$",
              },
            ],
            steps: [
              {
                reasoning: "2 mol NO₂ → 1 mol HNO₃; 4 mol → 2 mol.",
                working: "4 \\div 2 = 2 \\text{ mol HNO}_3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: ["Answering 4 — only half the NO₂ becomes HNO₃."],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Briefly describe the mechanism of the natural greenhouse effect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Greenhouse effect",
                statement: "GHGs absorb and re-emit IR.",
              },
            ],
            steps: [
              { reasoning: "Sunlight warms Earth.", marks: 1, markCode: "M" },
              {
                reasoning: "GHGs trap infrared radiation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Sunlight passes through the atmosphere and warms the Earth; the Earth emits infrared radiation which is absorbed and re-emitted by greenhouse gases, warming the atmosphere.",
            commonErrors: [
              "Saying greenhouse gases reflect sunlight — they absorb infrared.",
            ],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Describe the effects of acid rain on the environment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Acid rain effects",
                statement: "Corrosion, acidified lakes, damaged ecosystems.",
              },
            ],
            steps: [
              {
                reasoning: "Corrodes limestone buildings/metals.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Acidifies lakes and soil.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Kills aquatic life/plants.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Damages forests.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Acid rain corrodes limestone buildings and metal structures, acidifies lakes and soil killing aquatic life and plants, and damages forests.",
            commonErrors: [
              "Only mentioning building damage — ecosystems also suffer.",
            ],
          },
        },
        {
          id: "olchem-u9-greenhouse-acid-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the methods used to reduce air pollution from acid rain and greenhouse gases.",
          figure: compareTables(
            {
              title: "Acid rain pollutants",
              columns: ["Pollutant", "Reduction method"],
              rows: [
                ["SO₂", "flue-gas scrubbers; low-sulphur fuels"],
                ["NOₓ", "catalytic converters on vehicles"],
              ],
            },
            {
              title: "Greenhouse gases",
              columns: ["Gas", "Reduction method"],
              rows: [
                ["CO₂", "renewable energy; carbon capture"],
                ["CH₄", "better waste management"],
              ],
            },
            {
              caption:
                "Match each pollutant with the technology or policy that reduces it.",
            },
          ),
          parts: [
            { label: "a", prompt: "Describe the use of scrubbers.", marks: 3 },
            {
              label: "b",
              prompt: "Describe catalytic converters and low-sulphur fuels.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Describe the use of renewable energy.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pollution solutions",
                statement: "Remove SO₂/NOx, reduce CO₂.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Scrubbers in flue gases.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Remove SO₂ before release.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Reduces acid rain.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Converters reduce NOx/CO.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Low-sulphur fuels reduce SO₂.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both reduce pollutants.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Solar/wind instead of fossil fuels.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Less CO₂ emitted.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Reduces warming.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) scrubbers remove SO₂ (b) converters/low-S fuels cut NOx/SO₂ (c) renewables cut CO₂",
            commonErrors: ["Saying scrubbers remove CO₂ — they target SO₂."],
          },
        },
      ],
    },
    {
      id: "olchem-u9-ozone-smog",
      title: "Ozone depletion and smog",
      skill: "Explain ozone layer destruction and smog formation/solutions.",
      lesson: {
        sections: [
          {
            heading: "Ozone layer",
            figure: processFigure(
              [
                {
                  title: "CFC released",
                  subtitle: "aerosols, refrigerants at ground level",
                  icon: "flask",
                },
                {
                  title: "Rises to stratosphere",
                  subtitle: "UV radiation breaks C–Cl bond",
                  icon: "arrow-right",
                },
                {
                  title: "Cl radical released",
                  subtitle: "starts a chain reaction",
                  icon: "zap",
                },
                {
                  title: "Cl + O₃ → ClO + O₂",
                  subtitle: "then ClO + O → Cl + O₂ — Cl regenerated",
                  icon: "repeat",
                },
                {
                  title: "O₃ destroyed",
                  subtitle: "one Cl can destroy thousands of O₃",
                  icon: "x-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "How CFCs destroy stratospheric ozone via a chlorine radical chain.",
              },
            ),
            body: "Stratospheric ozone (O₃) absorbs harmful UV radiation. CFCs (from aerosols, refrigerants) rise to stratosphere → UV breaks them → chlorine radicals destroy O₃.\n\nOzone hole over Antarctica → increased UV → skin cancer, crop damage.",
          },
          {
            heading: "Smog",
            figure: compareTables(
              {
                title: "Classic smog",
                columns: ["Feature", "Detail"],
                rows: [
                  [
                    "Composition",
                    "fog + smoke + pollutants (SO₂, particulates)",
                  ],
                  ["Effect", "breathing problems, airway irritation"],
                ],
              },
              {
                title: "Photochemical smog",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Formation", "NOₓ + VOCs + sunlight → ground-level ozone"],
                  ["Effect", "harmful ozone at breathing height"],
                ],
              },
              {
                caption: "Two different kinds of smog with different causes.",
              },
            ),
            body: "Fog + smoke + pollutants (NOx, SO₂, particulates) → respiratory problems. Photochemical smog: NOx + VOCs + sunlight → ozone at ground level (harmful).",
          },
          {
            heading: "Solutions",
            figure: processFigure(
              [
                {
                  title: "CFC phase-out",
                  subtitle: "Montreal Protocol banned CFCs",
                  icon: "check-circle",
                },
                {
                  title: "Catalytic converters",
                  subtitle: "reduce NOₓ and CO from vehicles",
                  icon: "zap",
                },
                {
                  title: "Low-sulphur fuels",
                  subtitle: "less SO₂ released",
                  icon: "flask",
                },
                {
                  title: "Congestion charging & public transport",
                  subtitle: "fewer vehicle emissions",
                  icon: "map",
                },
              ],
              {
                layout: "row",
                caption:
                  "Policies and technologies that reduce ozone-depleting and smog-forming emissions.",
              },
            ),
            body: "- CFC phase-out (Montreal Protocol)\n- Catalytic converters reduce NOx/CO\n- Low-sulphur fuels\n- Congestion charging, public transport",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "How do CFCs destroy ozone?",
          figure: processFigure(
            [
              {
                title: "CFC + UV",
                subtitle: "UV breaks C–Cl bond → Cl radical",
                icon: "zap",
              },
              {
                title: "Cl + O₃ → ClO + O₂",
                subtitle: "chlorine takes an oxygen atom",
                icon: "arrow-right",
              },
              {
                title: "ClO + O → Cl + O₂",
                subtitle: "Cl atom regenerated",
                icon: "repeat",
              },
              {
                title: "Chain reaction",
                subtitle: "each Cl destroys many O₃ molecules",
                icon: "x-circle",
              },
            ],
            {
              layout: "cycle",
              loop: true,
              caption:
                "Catalytic destruction of ozone — the Cl radical is regenerated each cycle.",
            },
          ),
          solution:
            "UV breaks CFC → releases Cl radical → Cl + O₃ → ClO + O₂ → ClO + O → Cl + O₂; Cl regenerated → chain reaction destroying many O₃.",
        },
      },
      questions: [
        {
          id: "olchem-u9-ozone-smog-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What protects Earth from harmful UV radiation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Ozone layer" },
              { id: "b", text: "Nitrogen" },
              { id: "c", text: "CO₂ layer" },
              { id: "d", text: "Clouds" },
            ],
            correctChoiceId: "a",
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
            finalAnswer: "**(a)** Ozone layer",
            commonErrors: ["CO₂ traps heat not UV."],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q2",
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
          id: "olchem-u9-ozone-smog-q3",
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
          id: "olchem-u9-ozone-smog-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe air pollution problems and solutions.",
          figure: processFigure(
            [
              {
                title: "Pollutants emitted",
                subtitle: "CO₂, SO₂, NOₓ, particulates",
                icon: "flask-conical",
              },
              {
                title: "Environmental effects",
                subtitle: "global warming, acid rain, smog",
                icon: "globe",
              },
              {
                title: "Solutions applied",
                subtitle: "scrubbers, converters, renewables",
                icon: "check-circle",
              },
              {
                title: "Cleaner air",
                subtitle: "reduced emissions and impacts",
                icon: "leaf",
              },
            ],
            {
              layout: "row",
              caption: "Pollution problem → impact → solution → result.",
            },
          ),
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
          id: "olchem-u9-ozone-smog-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where is the ozone layer located?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stratosphere" },
              { id: "b", text: "Troposphere" },
              { id: "c", text: "Mesosphere" },
              { id: "d", text: "Ground level" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone layer",
                statement: "Stratospheric O₃ absorbs UV.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{stratosphere}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Stratosphere",
            commonErrors: [
              "Ground-level ozone is a pollutant, not the protective layer.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "CFCs (chlorofluorocarbons) were used in which products?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fertilisers" },
              { id: "b", text: "Petrol only" },
              { id: "c", text: "Soap" },
              { id: "d", text: "Aerosols and refrigerants" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "CFCs",
                statement: "Aerosols, refrigerants, solvents.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{aerosols/refrigerants}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Aerosols and refrigerants",
            commonErrors: [
              "CFCs are not fuels — they are solvents/propellants.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a consequence of ozone depletion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Less acid rain" },
              { id: "b", text: "Increased skin cancer rates from more UV" },
              { id: "c", text: "More oxygen in air" },
              { id: "d", text: "Lower global temperatures" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone depletion",
                statement: "More UV → skin cancer, crop damage.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{UV} \\uparrow \\rightarrow \\text{cancer}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Increased skin cancer rates from more UV",
            commonErrors: [
              "Ozone depletion increases UV, it does not cool Earth.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Photochemical smog forms when NOx and volatile organic compounds react in the presence of…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Wind alone" },
              { id: "b", text: "Rain" },
              { id: "c", text: "Sunlight" },
              { id: "d", text: "Snow" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Photochemical smog",
                statement: "NOx + VOCs + sunlight.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{sunlight}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Sunlight",
            commonErrors: ["'Photo' in photochemical means light-driven."],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q9",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement about ozone is correct?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Stratospheric ozone is beneficial but ground-level ozone is a pollutant",
              },
              { id: "b", text: "All ozone is harmful" },
              { id: "c", text: "Ozone is a greenhouse gas" },
              { id: "d", text: "Ozone causes acid rain" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone",
                statement: "Good in stratosphere, bad at ground level.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{location matters}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(a)** Stratospheric ozone is beneficial but ground-level ozone is a pollutant",
            commonErrors: [
              "Same molecule, different effects depending on altitude.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many oxygen atoms are in one molecule of ozone, O₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              { kind: "formula", name: "O₃", statement: "Three oxygen atoms." },
            ],
            steps: [
              {
                reasoning: "Subscript 3.",
                working: "3 \\text{ O atoms}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["O₃ is triatomic oxygen, not three molecules."],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the reaction 2O₃ → 3O₂, how many moles of O₂ form from 2 mol of O₃?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Ozone decomposition",
                statement: "$2\\text{O}_3 \\rightarrow 3\\text{O}_2$",
              },
            ],
            steps: [
              {
                reasoning: "Ratio 2:3.",
                working: "2 \\text{ mol O}_3 \\rightarrow 3 \\text{ mol O}_2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Atoms balance: 6 O atoms in both sides."],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "In the reaction Cl + O₃ → ClO + O₂, how many oxygen atoms appear in the products per chlorine atom?",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Cl + O₃",
                statement: "ClO has 1 O; O₂ has 2 O → 3 total.",
              },
            ],
            steps: [
              {
                reasoning: "Count O in products.",
                working: "1 \\text{ (ClO)} + 2 \\text{ (O}_2\\text{)} = 3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
            commonErrors: ["Counting only O₂ — ClO also contains oxygen."],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In the catalytic destruction of ozone by chlorine, how many reaction steps occur before the Cl atom is regenerated?",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Catalytic cycle",
                statement: "Cl + O₃ → ClO + O₂; ClO + O → Cl + O₂.",
              },
            ],
            steps: [
              {
                reasoning: "Two steps regenerate Cl.",
                working:
                  "\\text{Cl} \\rightarrow \\text{ClO} \\rightarrow \\text{Cl}",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "One Cl atom cycles through two steps to destroy many O₃.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why the stratospheric ozone layer is essential for life on Earth.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Ozone layer",
                statement: "Absorbs harmful UV.",
              },
            ],
            steps: [
              {
                reasoning: "O₃ absorbs UV radiation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Protects organisms from UV damage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The stratospheric ozone layer absorbs harmful ultraviolet radiation from the Sun, protecting living organisms from damage such as skin cancer.",
            commonErrors: [
              "Saying it produces oxygen we breathe — it absorbs UV.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q15",
          difficulty: "core",
          totalMarks: 4,
          stem: "Explain how photochemical smog is formed.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Photochemical smog",
                statement: "NOx + VOCs + sunlight → ground-level O₃.",
              },
            ],
            steps: [
              {
                reasoning: "NOx and VOCs released (vehicles).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sunlight provides energy.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Reactions form ground-level ozone.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Causes respiratory problems.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "NOx and volatile organic compounds from vehicle exhaust react in sunlight to form ground-level ozone and other pollutants, creating photochemical smog that irritates the respiratory system.",
            commonErrors: [
              "Confusing with the beneficial stratospheric ozone layer.",
            ],
          },
        },
        {
          id: "olchem-u9-ozone-smog-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe the problems caused by ozone depletion and smog, and their solutions.",
          figure: compareTables(
            {
              title: "Problem",
              columns: ["Problem", "Cause"],
              rows: [
                ["Ozone depletion", "CFCs release Cl radicals that destroy O₃"],
                [
                  "Photochemical smog",
                  "NOₓ + VOCs + sunlight → ground-level O₃",
                ],
                ["Classic smog", "fog + smoke + SO₂/particulates"],
              ],
            },
            {
              title: "Solution",
              columns: ["Solution", "Targets"],
              rows: [
                ["CFC phase-out (Montreal Protocol)", "ozone depletion"],
                ["Catalytic converters", "NOₓ and CO → smog"],
                ["Low-sulphur fuels", "SO₂ → classic smog/acid rain"],
                ["Public transport", "fewer vehicle emissions"],
              ],
            },
            {
              caption:
                "Each solution reduces a specific emission that drives one of the problems.",
            },
          ),
          parts: [
            {
              label: "a",
              prompt: "Describe the effects of ozone depletion.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Describe how smog affects health.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State two solutions to air pollution.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ozone and smog",
                statement: "UV damage; respiratory harm.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CFCs destroy O₃.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ozone hole/thinner layer.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "More UV → skin cancer/crop damage.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Smog = fog+smoke+pollutants.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Irritates airways/lungs.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Breathing problems/asthma.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "CFC phase-out (Montreal Protocol).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Catalytic converters/renewables.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Two valid.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "(a) UV damage/cancer (b) respiratory problems (c) CFC ban/converters",
            commonErrors: [
              "In (b) claiming smog causes ozone depletion — separate issues.",
            ],
          },
        },
        {
          id: "cieolc-u9-ozone-smog-q17",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Chlorine radicals destroy ozone in two steps: $\\text{Cl} + \\text{O}_3 \\rightarrow \\text{ClO} + \\text{O}_2$ and $\\text{ClO} + \\text{O} \\rightarrow \\text{Cl} + \\text{O}_2$. Suppose $4.0$ mol of Cl atoms enter this cycle. (a) Calculate the moles of O₂ formed in the first step. (b) Calculate the moles of Cl atoms regenerated after the second step. (c) Calculate the total moles of O₂ formed from both steps. (d) Calculate the mass of O₂ produced (Mr O₂ = 32).",
          figure: acctTable(
            ["Step", "Equation", "Mole ratio (per mol Cl)"],
            [
              ["1", "Cl + O₃ → ClO + O₂", "1 mol O₂ per mol Cl"],
              ["2", "ClO + O → Cl + O₂", "1 mol O₂ per mol Cl; Cl regenerated"],
            ],
            {
              title: "Chlorine-catalysed ozone destruction",
              caption:
                "The Cl atom is a catalyst — it is regenerated, so one Cl destroys many O₃.",
            },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 4 },
              { label: "c", answer: 8 },
              { label: "d", answer: 256, unit: "g" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Catalytic cycle mole ratios",
                statement:
                  "Each step gives 1 mol O₂ per mol Cl; Cl is regenerated.",
              },
            ],
            steps: [
              {
                reasoning: "Step 1: 4 mol Cl → 4 mol O₂.",
                working: "n(O_2) = 4.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Step 2 regenerates all 4 mol Cl.",
                working: "n(Cl) = 4.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total O₂ = 4 + 4 = 8 mol.",
                working: "n(O_2)_{tot} = 4.0 + 4.0 = 8.0\\ \\text{mol}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Mass O₂ = 8.0 × 32 g.",
                working: "m = 8.0 \\times 32 = 256\\ \\text{g}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 mol (b) 4 mol (c) 8 mol (d) 256 g",
            commonErrors: [
              "Forgetting that Cl is regenerated — it is a catalyst, not consumed.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olchem-u9-pollution-notes",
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

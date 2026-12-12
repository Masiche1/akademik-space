import type { Lesson } from "../../../types.ts";

export const lesson123: Lesson = {
  id: "cie-ol-fl-lesson-2-3",
  code: "2-3",
  title: "Poetry response and essay writing",
  goal: "I CAN write structured responses comparing and analysing poems.",
  standards: ["1119 Reading: poetry response"],
  vocabulary: [
    {
      term: "Comparative analysis",
      definition: "Analysing similarities/differences between poems.",
    },
    { term: "Theme", definition: "Central idea explored in poem." },
    { term: "Context", definition: "Historical/social background." },
    {
      term: "Personal response",
      definition: "Individual interpretation supported by evidence.",
    },
    { term: "Evaluation", definition: "Assessing effectiveness of poem." },
    { term: "Integrated quotation", definition: "Quote woven into analysis." },
  ],
  concepts: [
    {
      id: "cie-ol-fl-comparative-poetry",
      title: "Comparative poetry analysis",
      skill: "Compare poems effectively — similarities and differences.",
      lesson: {
        sections: [
          {
            heading: "Comparison structure",
            body: "Point-by-point: analyse aspect in Poem A, then same aspect in Poem B, then compare. Or thematic: group by theme, compare treatments.",
          },
          {
            heading: "What to compare",
            body: "Themes, tone, imagery, structure, context, technique, effect on reader. Don't just describe each separately.",
          },
          {
            heading: "Linking words",
            body: "Use comparative language: 'similarly', 'in contrast', 'whereas', 'both', 'unlike'. Shows analytical thinking.",
          },
        ],
        keyFormulas: [
          {
            name: "Comparative analysis",
            statement:
              "Same aspect→Poem A→Poem B→compare. Link with comparative language.",
          },
        ],
        workedExample: {
          problem: "Compare how two poems treat loss.",
          solution:
            "Theme: both address loss. Poem A: bitter tone, harsh imagery. Poem B: acceptance, gentle imagery. Contrast in treatment.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-cp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'comparative analysis'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Comparing similarities/differences" },
              { id: "b", text: "Listing techniques" },
              { id: "c", text: "Describing one poem" },
              { id: "d", text: "Summarising plot" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Comparative analysis",
                statement:
                  "Analysing similarities and differences between texts.",
              },
            ],
            steps: [
              {
                reasoning: "Comparative = similarities+differences.",
                working: "compare",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Comparing similarities/differences",
            commonErrors: ["Choosing (b) — that's single analysis."],
          },
        },
        {
          id: "cie-ol-fl-cp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What should you compare between poems?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comparison aspects",
                statement:
                  "Themes, tone, imagery, structure, context, technique.",
              },
            ],
            steps: [
              {
                reasoning: "Any two valid aspects.",
                working: "aspects",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Themes, tone, imagery, structure, context, technique (any two).",
            commonErrors: ["Comparing only surface features."],
          },
        },
        {
          id: "cie-ol-fl-cp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to structure a comparative essay?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparative structure",
                statement: "Point-by-point or thematic — always link poems.",
              },
            ],
            steps: [
              {
                reasoning: "Choose point-by-point or thematic structure.",
                working: "structure",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Analyse same aspect in both poems.",
                working: "aspect",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Always compare — don't just describe separately.",
                working: "compare",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Point-by-point/thematic+same aspect both poems+always compare.",
            commonErrors: ["Two separate descriptions — no comparison."],
          },
        },
        {
          id: "cie-ol-fl-cp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Comparative analysis.",
          parts: [
            { label: "a", prompt: "Define comparative analysis.", marks: 1 },
            { label: "b", prompt: "What to compare?", marks: 2 },
            { label: "c", prompt: "Essay structure?", marks: 3 },
            { label: "d", prompt: "Linking language?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparison",
                statement: "Definition, aspects, structure, linking language.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Similarities and differences.",
                working: "comparative",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Themes, tone, imagery, structure, context.",
                working: "aspects",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Two+ valid.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Point-by-point/thematic+same aspect+always compare.",
                working: "structure",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple elements.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning: "Similarly, whereas, both, unlike, in contrast.",
                working: "linking",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple valid.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) similarities/differences (b) themes/tone/imagery (c) point-by-point+compare (d) similarly/whereas/both",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two aspects.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "One.", part: "b" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Structure clear.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Language listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Describing poems separately without comparing."],
          },
        },
        {
          id: "cie-ol-fl-cp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'point-by-point' comparison means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Listing techniques only" },
              { id: "b", text: "Analysing the same aspect in both poems" },
              { id: "c", text: "Summarising both plots" },
              { id: "d", text: "Describing each poem fully" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Point-by-point",
                statement:
                  "Analyse one aspect in Poem A then the same in Poem B, then compare.",
              },
            ],
            steps: [
              {
                reasoning: "Point-by-point = same aspect both poems.",
                working: "aspect",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Analysing the same aspect in both poems",
            commonErrors: ["Confusing with thematic structure."],
          },
        },
        {
          id: "cie-ol-fl-cp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why use comparative linking words like 'whereas' and 'similarly'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comparative language",
                statement:
                  "Linking words signal analytical comparison explicitly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "They make the comparison relationship clear to the reader.",
                working: "clear",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "They show analytical thinking rather than description.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Linking words make comparisons explicit and demonstrate analytical thinking.",
            commonErrors: [
              "Writing two descriptions with no linking language.",
            ],
          },
        },
        {
          id: "cie-ol-fl-cp-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a 'thematic' comparison structure?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Thematic structure",
                statement: "Group by theme — compare how each poem treats it.",
              },
            ],
            steps: [
              {
                reasoning: "Organise paragraphs by theme rather than by poem.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Each paragraph compares both poems' treatment of that theme.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Thematic structure groups by theme, comparing both poems' treatment of each.",
            commonErrors: ["Confusing with point-by-point structure."],
          },
        },
        {
          id: "cie-ol-fl-cp-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you avoid writing two separate descriptions instead of a comparison?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "True comparison",
                statement:
                  "Every paragraph should explicitly relate the two poems.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Analyse the same aspect in both poems within each paragraph.",
                working: "aspect",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use comparative connectives to signal relationships.",
                working: "connectives",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Make a judgement about similarities or differences.",
                working: "judgement",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Technique explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Analyse the same aspect in both poems, use connectives, and make explicit judgements.",
            commonErrors: ["Writing a paragraph on Poem A then one on Poem B."],
          },
        },
        {
          id: "cie-ol-fl-cp-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The word 'whereas' is used in comparison to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "List techniques" },
              { id: "b", text: "Contrast two poems" },
              { id: "c", text: "Define a term" },
              { id: "d", text: "Summarise a plot" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "'Whereas'",
                statement: "Signals contrast between two elements.",
              },
            ],
            steps: [
              {
                reasoning: "'Whereas' = contrast.",
                working: "contrast",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Contrast two poems",
            commonErrors: ["Confusing 'whereas' with 'similarly'."],
          },
        },
        {
          id: "cie-ol-fl-cp-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can the contexts of two poems differ and affect comparison?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Contextual difference",
                statement:
                  "Different eras or settings produce different attitudes to the same theme.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Different contexts shape how each poem treats shared themes.",
                working: "context",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Comparing contexts explains differences in treatment.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Different contexts shape each poem's treatment of shared themes — explaining differences.",
            commonErrors: ["Ignoring context when comparing."],
          },
        },
        {
          id: "cie-ol-fl-cp-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A strong comparative response always:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Avoids judgement" },
              { id: "b", text: "Describes each fully" },
              { id: "c", text: "Quotes only one poem" },
              { id: "d", text: "Links both poems explicitly" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Explicit comparison",
                statement: "Both poems must be linked within the analysis.",
              },
            ],
            steps: [
              {
                reasoning: "Link both = comparison.",
                working: "link",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Links both poems explicitly",
            commonErrors: ["Covering only one poem in depth."],
          },
        },
        {
          id: "cie-ol-fl-cp-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do you compare the tones of two poems?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comparing tone",
                statement:
                  "Identify each speaker's attitude then contrast them.",
              },
            ],
            steps: [
              {
                reasoning: "Establish each poem's tone with evidence.",
                working: "tone",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Contrast the attitudes — e.g. bitter vs accepting.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Establish each tone with evidence, then contrast the speakers' attitudes.",
            commonErrors: ["Describing one tone without the other."],
          },
        },
        {
          id: "cie-ol-fl-cp-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can you evaluate which poem treats a theme more effectively?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparative evaluation",
                statement:
                  "Weigh each poem's techniques and impact on the shared theme.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Assess how effectively each poem's techniques serve the theme.",
                working: "techniques",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Compare emotional impact and originality.",
                working: "impact",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Reach a supported judgement on relative effectiveness.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Compare techniques, impact and originality to judge which treats the theme more effectively.",
            commonErrors: ["Declaring a winner without evidence."],
          },
        },
        {
          id: "cie-ol-fl-cp-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The word 'similarly' signals that two poems:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Are unrelated" },
              { id: "b", text: "Have different themes" },
              { id: "c", text: "Share a feature" },
              { id: "d", text: "Are opposites" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "'Similarly'",
                statement: "Signals shared features between texts.",
              },
            ],
            steps: [
              {
                reasoning: "'Similarly' = shared feature.",
                working: "shared",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Share a feature",
            commonErrors: ["Confusing with contrast markers."],
          },
        },
        {
          id: "cie-ol-fl-cp-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you balance coverage of both poems in a comparative essay?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Balanced coverage",
                statement:
                  "Both poems need roughly equal analytical attention.",
              },
            ],
            steps: [
              {
                reasoning: "Give each poem comparable space within paragraphs.",
                working: "space",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Alternate or interweave evidence from both.",
                working: "interweave",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Ensure neither poem dominates the argument.",
                working: "balance",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Balance explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Give each poem comparable space, interweave evidence, and avoid favouring one.",
            commonErrors: [
              "Over-analysing one poem while neglecting the other.",
            ],
          },
        },
        {
          id: "cie-ol-fl-cp-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The weakest comparative response is one that:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Notes differences" },
              { id: "b", text: "Uses quotations" },
              { id: "c", text: "Describes each poem in isolation" },
              { id: "d", text: "Compares themes" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Comparison requirement",
                statement: "Isolated description is not comparison.",
              },
            ],
            steps: [
              {
                reasoning: "Isolation = no comparison.",
                working: "isolation",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Describes each poem in isolation",
            commonErrors: ["Writing two mini-essays instead of comparing."],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-poetry-context",
      title: "Context and poetry",
      skill: "Consider historical and social context in poetry.",
      lesson: {
        sections: [
          {
            heading: "Historical context",
            body: "When was poem written? Wars, movements, political climate shape themes and attitudes.",
          },
          {
            heading: "Social context",
            body: "Values, class, gender roles of era — reflected in speaker's perspective and subject matter.",
          },
          {
            heading: "Using context",
            body: "Context adds depth but don't force it — support interpretation with textual evidence. Context should illuminate, not replace analysis.",
          },
        ],
        keyFormulas: [
          {
            name: "Context",
            statement:
              "Historical+social context adds depth; support with textual evidence.",
          },
        ],
        workedExample: {
          problem: "WWI poem uses 'futility' language — why?",
          solution:
            "Historical context: war's pointless destruction shaped speaker's attitude — context explains tone.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-ctx2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'historical context' in poetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Time period when written" },
              { id: "b", text: "Speaker's age" },
              { id: "c", text: "Poem's length" },
              { id: "d", text: "Rhyme scheme" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Historical context",
                statement: "Time period when poem was written.",
              },
            ],
            steps: [
              {
                reasoning: "Historical = time period.",
                working: "time",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Time period when written",
            commonErrors: ["Choosing (d) — that's speaker, not context."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does context affect poem interpretation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Context effect",
                statement:
                  "Explains attitudes/themes; shouldn't replace textual analysis.",
              },
            ],
            steps: [
              {
                reasoning: "Context explains attitudes.",
                working: "explains",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Context explains attitudes/themes; support with textual evidence.",
            commonErrors: ["Forcing context without evidence."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why shouldn't context replace textual analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context vs analysis",
                statement:
                  "Poem stands alone; context illuminates but evidence comes from text.",
              },
            ],
            steps: [
              {
                reasoning: "Poem's meaning exists independent of context.",
                working: "independent",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Context should illuminate, not substitute.",
                working: "illuminate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Evidence must come from poem itself.",
                working: "evidence",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Poem stands alone; context illuminates; evidence from text.",
            commonErrors: ["Writing about context without analysing poem."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Context in poetry.",
          parts: [
            { label: "a", prompt: "Define historical context.", marks: 1 },
            {
              label: "b",
              prompt: "How context affects interpretation?",
              marks: 2,
            },
            { label: "c", prompt: "Why not replace analysis?", marks: 3 },
            { label: "d", prompt: "How to use context?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context",
                statement: "Definition, effects, limitations, usage.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Time period when written.",
                working: "historical",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Explains attitudes; support with evidence.",
                working: "effect",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning:
                  "Poem independent; context illuminates; evidence from text.",
                working: "limitation",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple aspects.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Use to explain attitudes; always link back to textual evidence.",
                working: "usage",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Clear link.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) time period (b) explains attitudes (c) illuminates not replaces (d) link to evidence",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Limitation clear.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Usage clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Context without textual analysis."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Social context' in poetry refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The rhyme scheme" },
              { id: "b", text: "The publisher" },
              { id: "c", text: "The values and conditions of the era" },
              { id: "d", text: "The poem's length" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Social context",
                statement:
                  "Values, class and social conditions of the poem's time.",
              },
            ],
            steps: [
              {
                reasoning: "Social context = era's values/conditions.",
                working: "values",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The values and conditions of the era",
            commonErrors: ["Confusing with historical context."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can historical events shape a poem's themes?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Historical influence",
                statement:
                  "Wars, movements and crises shape what poets write about.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Major events generate shared anxieties and concerns.",
                working: "anxieties",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "These become themes — loss, duty, protest, hope.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Historical events generate anxieties and concerns that become the poem's themes.",
            commonErrors: ["Ignoring the era in which a poem was written."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must contextual claims be supported by textual evidence?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Context-evidence link",
                statement:
                  "Context illuminates only when tied to words in the poem.",
              },
            ],
            steps: [
              {
                reasoning: "Context alone is general knowledge, not analysis.",
                working: "knowledge",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Linking context to specific words proves the connection.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Context must be anchored to textual evidence to prove it illuminates the poem.",
            commonErrors: [
              "Writing historical background without tying it to the poem.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can the same theme be treated differently in different eras?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Era and theme",
                statement:
                  "Attitudes toward universal themes shift with social values.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Themes like love or death are universal but attitudes change.",
                working: "universal",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Different eras bring different moral and social frameworks.",
                working: "frameworks",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The same subject can be celebrated, mourned or criticised depending on era.",
                working: "attitude",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Universal themes are treated differently as eras bring different values and frameworks.",
            commonErrors: ["Assuming themes mean the same thing across time."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A poem written during a war likely reflects:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No context at all" },
              { id: "b", text: "Modern technology" },
              { id: "c", text: "The era's anxieties and attitudes" },
              { id: "d", text: "Only nature imagery" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "War poetry",
                statement: "War shapes themes of loss, duty and disillusion.",
              },
            ],
            steps: [
              {
                reasoning: "War context = era's anxieties.",
                working: "anxieties",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The era's anxieties and attitudes",
            commonErrors: ["Ignoring the historical setting."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do gender roles in a society affect a poem's speaker?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Gender context",
                statement:
                  "Expected roles shape what the speaker can say or feel.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Social expectations constrain or enable the speaker's expression.",
                working: "expectations",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "This can create tension between speaker and society.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Gender expectations constrain the speaker, often creating tension between self and society.",
            commonErrors: ["Ignoring social constraints on the speaker."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Context should be used to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Replace analysis entirely" },
              { id: "b", text: "Fill space in essays" },
              { id: "c", text: "Illuminate interpretation, not replace it" },
              { id: "d", text: "Avoid quoting" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Context function",
                statement:
                  "Context illuminates but never substitutes for textual analysis.",
              },
            ],
            steps: [
              {
                reasoning: "Context illuminates, not replaces.",
                working: "illuminate",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Illuminate interpretation, not replace it",
            commonErrors: ["Writing context essays instead of analysis."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can class or social position shape a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Class context",
                statement:
                  "Social position shapes perspective, vocabulary and concerns.",
              },
            ],
            steps: [
              {
                reasoning: "Class shapes the speaker's viewpoint and concerns.",
                working: "viewpoint",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It influences diction, subject matter and attitude.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Class shapes perspective, diction and subject matter of a poem.",
            commonErrors: ["Treating all speakers as socially neutral."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How do you use context without turning your answer into a history essay?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context discipline",
                statement:
                  "Context should be brief, relevant and always tied to the poem.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Keep contextual references brief and directly relevant.",
                working: "brief",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Immediately link each contextual point to a textual detail.",
                working: "link",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The poem, not history, must remain the focus.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Use brief relevant context always tied back to textual evidence — never let history dominate.",
            commonErrors: [
              "Writing long historical summaries unrelated to the poem.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'political climate' of an era is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Rhyme scheme" },
              { id: "b", text: "Historical context" },
              { id: "c", text: "Literal meaning" },
              { id: "d", text: "Tone" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Political climate",
                statement:
                  "The political conditions of the time — part of historical context.",
              },
            ],
            steps: [
              {
                reasoning: "Political climate = historical context.",
                working: "historical",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Historical context",
            commonErrors: ["Confusing context with poetic technique."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can comparing the contexts of two poems deepen analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparative context",
                statement:
                  "Different eras explain different treatments of shared themes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify each poem's historical and social setting.",
                working: "setting",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Relate each context to the poem's attitudes and themes.",
                working: "attitudes",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain how context differences produce different treatments.",
                working: "treatments",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Depth explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Comparing contexts explains why each poem treats shared themes differently.",
            commonErrors: ["Listing contexts without linking to treatment."],
          },
        },
        {
          id: "cie-ol-fl-ctx2-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A contextual assertion is strongest when it is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Linked to specific words in the poem" },
              { id: "b", text: "Purely biographical" },
              { id: "c", text: "Unrelated to the text" },
              { id: "d", text: "Very long and detailed" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Context-text link",
                statement:
                  "Context claims need textual anchors to be convincing.",
              },
            ],
            steps: [
              {
                reasoning: "Textual link = strong context.",
                working: "link",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Linked to specific words in the poem",
            commonErrors: ["Asserting context without evidence."],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-poetry-evaluation",
      title: "Evaluating poems",
      skill: "Assess effectiveness of poetic techniques and overall quality.",
      lesson: {
        sections: [
          {
            heading: "Effectiveness criteria",
            body: "Does poem achieve its purpose? Are techniques effective? Does imagery resonate? Is structure purposeful?",
          },
          {
            heading: "Strengths and weaknesses",
            body: "Strengths: powerful imagery, innovative structure, emotional impact. Weaknesses: clichéd language, unclear meaning, forced rhyme.",
          },
          {
            heading: "Balanced judgement",
            body: "Weigh strengths against weaknesses — form overall opinion supported by evidence.",
          },
        ],
        keyFormulas: [
          {
            name: "Evaluation",
            statement: "Strengths+weaknesses+evidence=balanced judgement.",
          },
        ],
        workedExample: {
          problem: "Evaluate a poem with strong imagery but forced rhyme.",
          solution:
            "Strength: vivid imagery creates emotional impact. Weakness: forced rhyme distracts. Overall: imagery compensates for technical weakness.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-pe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What makes a poem effective?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Powerful imagery and purpose" },
              { id: "b", text: "Perfect rhyme" },
              { id: "c", text: "Long length" },
              { id: "d", text: "Complex words" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Effectiveness",
                statement: "Achieves purpose through effective techniques.",
              },
            ],
            steps: [
              {
                reasoning: "Imagery+purpose=effective.",
                working: "imagery",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Powerful imagery and purpose",
            commonErrors: [
              "Choosing (d) — rhyme alone doesn't make effective.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pe-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two weaknesses in poetry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Weaknesses",
                statement: "Clichéd language, unclear meaning, forced rhyme.",
              },
            ],
            steps: [
              {
                reasoning: "Any two valid.",
                working: "weaknesses",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Clichéd language, unclear meaning, forced rhyme, weak imagery (any two).",
            commonErrors: ["Only one — need multiple."],
          },
        },
        {
          id: "cie-ol-fl-pe-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to write a balanced evaluation of a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Balanced evaluation",
                statement: "Strengths+weaknesses+evidence=judgement.",
              },
            ],
            steps: [
              {
                reasoning: "Identify strengths with examples.",
                working: "strengths",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Identify weaknesses with examples.",
                working: "weaknesses",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Weigh both for overall judgement.",
                working: "judgement",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Strengths+weaknesses+evidence=balanced judgement.",
            commonErrors: ["One-sided evaluation."],
          },
        },
        {
          id: "cie-ol-fl-pe-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Poetry evaluation.",
          parts: [
            { label: "a", prompt: "What makes poem effective?", marks: 1 },
            { label: "b", prompt: "Name weaknesses.", marks: 2 },
            {
              label: "c",
              prompt: "How to write balanced evaluation?",
              marks: 3,
            },
            { label: "d", prompt: "What evidence to use?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Evaluation",
                statement: "Effectiveness, weaknesses, balance, evidence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Powerful imagery, purpose, effective techniques.",
                working: "effective",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Clichéd language, unclear meaning, forced rhyme.",
                working: "weaknesses",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Two+ valid.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Strengths+weaknesses+evidence=judgement.",
                working: "balance",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple elements.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning: "Quote lines, reference techniques, explain impact.",
                working: "evidence",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple elements.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) imagery+purpose (b) clichés/unclear/forced (c) strengths+weaknesses (d) quote+techniques+impact",
            levels: [
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Correct.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Two weaknesses.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "One.", part: "b" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Balance clear.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Evidence clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Evaluation without evidence."],
          },
        },
        {
          id: "cie-ol-fl-pe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Clichéd' language is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Overused, unoriginal phrasing" },
              { id: "b", text: "Perfect rhyme" },
              { id: "c", text: "Complex vocabulary" },
              { id: "d", text: "Highly original imagery" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cliché",
                statement: "Overused phrase that lacks freshness.",
              },
            ],
            steps: [
              {
                reasoning: "Cliché = overused/unoriginal.",
                working: "overused",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Overused, unoriginal phrasing",
            commonErrors: ["Thinking clichés are strengths."],
          },
        },
        {
          id: "cie-ol-fl-pe-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What counts as a 'strength' when evaluating a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Strengths",
                statement:
                  "Effective techniques, emotional impact and purposeful structure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Powerful imagery, sound or structure are strengths.",
                working: "techniques",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Emotional resonance and clear purpose also count.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Effective techniques, emotional impact and purposeful structure are strengths.",
            commonErrors: ["Listing features without judging effectiveness."],
          },
        },
        {
          id: "cie-ol-fl-pe-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does originality affect the evaluation of a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Originality",
                statement:
                  "Fresh language and ideas distinguish strong poetry.",
              },
            ],
            steps: [
              {
                reasoning: "Original imagery and phrasing impress and engage.",
                working: "fresh",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clichés and predictability weaken evaluation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Originality strengthens evaluation; clichés and predictability weaken it.",
            commonErrors: ["Ignoring freshness of language."],
          },
        },
        {
          id: "cie-ol-fl-pe-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you judge whether a poem achieves its purpose?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Purpose judgement",
                statement:
                  "Assess whether techniques deliver the intended effect.",
              },
            ],
            steps: [
              {
                reasoning: "Identify what the poem seems trying to do.",
                working: "purpose",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Check whether techniques actually achieve that effect.",
                working: "achieve",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Consider the reader's likely response.",
                working: "response",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Judgement explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Identify the purpose, check if techniques achieve it, and consider reader response.",
            commonErrors: [
              "Describing techniques without judging their success.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pe-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Forced rhyme is considered a weakness because it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Links ideas" },
              { id: "b", text: "Distorts natural expression" },
              { id: "c", text: "Creates rhythm" },
              { id: "d", text: "Adds musicality" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Forced rhyme",
                statement: "Rhyme achieved at the cost of natural phrasing.",
              },
            ],
            steps: [
              {
                reasoning: "Forced rhyme distorts expression.",
                working: "distorts",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Distorts natural expression",
            commonErrors: ["Thinking all rhyme is beneficial."],
          },
        },
        {
          id: "cie-ol-fl-pe-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does emotional impact factor into evaluating a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Emotional impact",
                statement: "A poem's power to move readers is a key quality.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Strong emotional response indicates effective techniques.",
                working: "response",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "But impact should be linked to how it is achieved.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Emotional impact signals effectiveness but should be linked to the techniques achieving it.",
            commonErrors: [
              "Claiming impact without explaining how it is created.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pe-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A poem with vivid imagery but unclear meaning is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Partially effective" },
              { id: "b", text: "Perfect" },
              { id: "c", text: "Fully effective" },
              { id: "d", text: "Completely ineffective" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Mixed effectiveness",
                statement: "Strengths and weaknesses coexist in most poems.",
              },
            ],
            steps: [
              {
                reasoning: "Strength + weakness = partial.",
                working: "partial",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Partially effective",
            commonErrors: ["One-sided judgement ignoring either aspect."],
          },
        },
        {
          id: "cie-ol-fl-pe-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must an evaluation of a poem be balanced?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Balanced judgement",
                statement:
                  "Weighing strengths and weaknesses gives a fair assessment.",
              },
            ],
            steps: [
              {
                reasoning: "One-sided praise or criticism is unconvincing.",
                working: "one-sided",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Weighing both gives a credible overall judgement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Balance makes judgement credible — weighing strengths against weaknesses.",
            commonErrors: ["Purely positive or purely negative reviews."],
          },
        },
        {
          id: "cie-ol-fl-pe-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How do you evaluate a poem's structure and form?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Form evaluation",
                statement: "Judge whether structure serves the poem's purpose.",
              },
            ],
            steps: [
              {
                reasoning: "Assess whether the chosen form suits the subject.",
                working: "suits",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Check whether structure creates effective progression or emphasis.",
                working: "progression",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Judge whether formal choices enhance or hinder meaning.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Judge whether form suits subject and whether structure enhances meaning effectively.",
            commonErrors: [
              "Describing structure without evaluating its success.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pe-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'overall judgement' in evaluation should be:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Supported by evidence from the poem" },
              { id: "b", text: "A quotation only" },
              { id: "c", text: "A guess" },
              { id: "d", text: "The longest paragraph" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Judgement evidence",
                statement:
                  "Overall judgements must be earned through evidence.",
              },
            ],
            steps: [
              {
                reasoning: "Judgement needs evidence.",
                working: "evidence",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Supported by evidence from the poem",
            commonErrors: ["Unsupported assertions of quality."],
          },
        },
        {
          id: "cie-ol-fl-pe-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you compare the effectiveness of two poems on the same theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Comparative evaluation",
                statement:
                  "Weigh each poem's techniques and impact on the shared theme.",
              },
            ],
            steps: [
              {
                reasoning: "Assess how effectively each treats the theme.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Compare technique, imagery and emotional impact.",
                working: "techniques",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Weigh strengths and weaknesses of each.",
                working: "weigh",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reach a supported comparative judgement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Compare each poem's treatment of the theme, techniques and impact for a supported judgement.",
            commonErrors: ["Evaluating poems separately without comparing."],
          },
        },
        {
          id: "cie-ol-fl-pe-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The best evaluations of poems weigh:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only rhyme" },
              { id: "b", text: "Strengths and weaknesses fairly" },
              { id: "c", text: "Personal taste alone" },
              { id: "d", text: "Only length" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Fair evaluation",
                statement: "Fair weighing of strengths and weaknesses.",
              },
            ],
            steps: [
              {
                reasoning: "Fair weighing = balanced.",
                working: "balance",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Strengths and weaknesses fairly",
            commonErrors: ["Judging on a single feature."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cie-ol-fl-poetry-notes-3",
      title: "Poetry response — revision notes",
      summary: "Comparison, context, evaluation.",
      sections: [
        {
          heading: "Poetry response",
          body: "Comparative: same aspect→both poems→compare. Context: illuminates not replaces. Evaluation: strengths+weaknesses+evidence.",
        },
      ],
    },
  ],
};

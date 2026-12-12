import type { Lesson } from "../../../types.ts";

export const lesson113: Lesson = {
  id: "cie-ol-fl-lesson-1-3",
  code: "1-3",
  title: "Analysing prose extracts",
  goal: "I CAN write structured analytical responses to prose extracts.",
  standards: ["1119 Reading: analytical response"],
  vocabulary: [
    { term: "Extract analysis", definition: "Close reading of a passage." },
    { term: "Evidence", definition: "Quotations supporting analysis." },
    { term: "Interpretation", definition: "Explaining meaning/effect." },
    { term: "Tone", definition: "Writer's attitude toward subject." },
    { term: "Structure", definition: "How extract is organised." },
    { term: "Judgement", definition: "Overall assessment of extract." },
  ],
  concepts: [
    {
      id: "cie-ol-fl-extract-analysis",
      title: "Close analysis of extracts",
      skill: "Read extracts closely and analyse language and structure.",
      lesson: {
        sections: [
          {
            heading: "First reading",
            body: "Read for gist — what's happening? Note tone, mood, key images. Then re-read for detail — specific word choices, structural features.",
          },
          {
            heading: "Analysing language",
            body: "Identify techniques: imagery, symbolism, diction, syntax, figurative language. For each, explain effect — don't just name.",
          },
          {
            heading: "Analysing structure",
            body: "Consider: where in text does extract appear? How does it build toward/away from climax? Sentence variety, paragraph breaks, pacing.",
          },
        ],
        keyFormulas: [
          {
            name: "Extract analysis",
            statement: "Gist→language→structure→effect→judgement.",
          },
        ],
        workedExample: {
          problem: "Analyse an extract describing a character's fear.",
          solution:
            "Gist: character alone at night. Language: short sentences create tension; 'shadows' imagery. Structure: isolated setting. Effect: reader feels fear with character.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-ea-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What should you do on first reading of an extract?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Write essay immediately" },
              { id: "b", text: "Understand gist and tone" },
              { id: "c", text: "Analyse every word" },
              { id: "d", text: "Skip to questions" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "First reading",
                statement:
                  "Understand gist, tone, mood before detailed analysis.",
              },
            ],
            steps: [
              {
                reasoning: "Gist first, then detail.",
                working: "gist",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Understand gist and tone",
            commonErrors: ["Choosing (b) — too detailed too soon."],
          },
        },
        {
          id: "cie-ol-fl-ea-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is structure important in extract analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Structure",
                statement:
                  "Shows how extract functions within whole text — builds tension, reveals meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Structure shows function in whole text.",
                working: "function",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Shows how extract functions in whole text — builds tension/reveals meaning.",
            commonErrors: ["Ignoring structural position."],
          },
        },
        {
          id: "cie-ol-fl-ea-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to write a strong extract analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Extract response",
                statement: "Gist→evidence→technique→effect→judgement.",
              },
            ],
            steps: [
              {
                reasoning: "Start with gist/context of extract.",
                working: "gist",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Quote evidence for each point.",
                working: "evidence",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explain technique AND effect.",
                working: "effect",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Conclude with judgement on extract's role.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Gist→evidence→technique+effect→judgement.",
            commonErrors: ["Listing techniques without effects."],
          },
        },
        {
          id: "cie-ol-fl-ea-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Extract analysis skills.",
          parts: [
            { label: "a", prompt: "First reading approach?", marks: 1 },
            { label: "b", prompt: "Why structure matters?", marks: 2 },
            { label: "c", prompt: "How to write strong analysis?", marks: 3 },
            { label: "d", prompt: "What evidence to use?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Extract analysis",
                statement: "Reading, structure, response, evidence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Gist, tone, mood first.",
                working: "first",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Shows function in whole text.",
                working: "structure",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Gist→evidence→technique+effect→judgement.",
                working: "response",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple steps.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Short quotes, reference position, explain significance.",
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
              "(a) gist first (b) function in text (c) gist→evidence→effect→judgement (d) short quotes+significance",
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
                descriptor: "Steps clear.",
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
            commonErrors: ["Analysis without textual evidence."],
          },
        },
        {
          id: "cie-ol-fl-ea-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "On your second reading of an extract you should focus on:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The number of pages" },
              { id: "b", text: "The chapter title" },
              { id: "c", text: "The overall plot only" },
              { id: "d", text: "Language and structure in detail" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Second reading",
                statement:
                  "Re-read for detailed language and structural features after grasping gist.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Second reading = detailed analysis of language/structure.",
                working: "detail",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Language and structure in detail",
            commonErrors: ["Choosing (b) — plot belongs to the first reading."],
          },
        },
        {
          id: "cie-ol-fl-ea-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should quotations in extract analysis be short and selective?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Quotations",
                statement:
                  "Brief embedded quotes keep focus on analysis rather than the text itself.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Short quotes integrate smoothly into analytical sentences.",
                working: "integrate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Selectivity shows you chose the most significant details.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Short selective quotes integrate into analysis and demonstrate judgement about significance.",
            commonErrors: [
              "Quoting long passages and leaving them unanalysed.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ea-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does knowing where an extract sits within the whole text help your analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Extract position",
                statement:
                  "Position reveals whether the extract builds tension, marks a turn, or resolves events.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Position shows whether the extract advances or concludes the plot.",
                working: "position",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Allows you to judge its structural function within the whole.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Position reveals the extract's structural function — building tension, marking a turn, or resolving events.",
            commonErrors: ["Analysing the extract in isolation from the text."],
          },
        },
        {
          id: "cie-ol-fl-ea-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How should you balance language analysis with structural analysis in a response?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Balanced analysis",
                statement:
                  "Both dimensions matter — language creates effects, structure organises them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Language analysis identifies techniques and their immediate effects.",
                working: "language",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Structural analysis shows how the extract functions in the whole text.",
                working: "structure",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Weaving both gives a fuller judgement of the extract.",
                working: "weave",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Balance explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Combine language effects with structural function for a fuller judgement of the extract.",
            commonErrors: [
              "Covering only one dimension — language or structure.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ea-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In extract analysis, a 'judgement' refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A list of techniques" },
              {
                id: "b",
                text: "An overall assessment of the extract's effectiveness",
              },
              { id: "c", text: "A summary of the plot" },
              { id: "d", text: "The word count" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Judgement",
                statement:
                  "An overall assessment of how effective or significant an extract is.",
              },
            ],
            steps: [
              {
                reasoning: "Judgement = evaluative conclusion.",
                working: "evaluate",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** An overall assessment of the extract's effectiveness",
            commonErrors: [
              "Choosing (c) — a list of techniques is not a judgement.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ea-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do you analyse a writer's tone in an extract?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tone in extract",
                statement:
                  "Tone is revealed through word choice, imagery and punctuation.",
              },
            ],
            steps: [
              {
                reasoning: "Identify connotations of key words and images.",
                working: "connotation",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Link tone to effect on the reader and the extract's purpose.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Analyse connotations, imagery and punctuation to establish tone, then link it to effect.",
            commonErrors: ["Naming a tone without quoting evidence."],
          },
        },
        {
          id: "cie-ol-fl-ea-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the most useful evidence in an extract response?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A list of every technique" },
              {
                id: "b",
                text: "A short precise quotation embedded in analysis",
              },
              { id: "c", text: "The extract's title" },
              { id: "d", text: "A retelling of the whole passage" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Evidence quality",
                statement:
                  "Brief embedded quotes allow close analysis of specific choices.",
              },
            ],
            steps: [
              {
                reasoning: "Embedded short quotes = best evidence.",
                working: "embedded",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** A short precise quotation embedded in analysis",
            commonErrors: [
              "Choosing (b) — retelling is summary, not analysis.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ea-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do paragraph breaks within an extract affect its pacing?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph breaks",
                statement:
                  "Breaks create pauses that control pace and signal shifts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Breaks slow the reader and mark changes of focus or time.",
                working: "pause",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Short paragraphs can create tension; longer ones allow flow.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Paragraph breaks control pacing — signalling shifts and creating tension or flow.",
            commonErrors: ["Ignoring paragraphing as a structural feature."],
          },
        },
        {
          id: "cie-ol-fl-ea-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How do you move from identifying a technique to explaining its effect?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Technique to effect",
                statement:
                  "Naming a device earns little; explaining its effect earns the marks.",
              },
            ],
            steps: [
              {
                reasoning: "Quote the specific words that show the technique.",
                working: "quote",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain what the technique does to meaning or mood.",
                working: "effect",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Link the effect to the extract's wider purpose.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Quote the technique, explain its effect on meaning/mood, and link to the extract's purpose.",
            commonErrors: ["Listing techniques without explaining effects."],
          },
        },
        {
          id: "cie-ol-fl-ea-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Gist' means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every word's definition" },
              { id: "b", text: "The main idea or general meaning" },
              { id: "c", text: "The author's biography" },
              { id: "d", text: "The rhyme scheme" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gist",
                statement: "The general main idea of a passage.",
              },
            ],
            steps: [
              {
                reasoning: "Gist = main idea.",
                working: "main",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** The main idea or general meaning",
            commonErrors: ["Confusing gist with detailed analysis."],
          },
        },
        {
          id: "cie-ol-fl-ea-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can you evaluate an extract's contribution to the whole text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Extract contribution",
                statement:
                  "Judge how the extract advances plot, develops character or builds theme.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Assess what the extract adds to plot or character development.",
                working: "plot",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Consider its role in building or resolving tension.",
                working: "tension",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Judge its contribution to the text's themes.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reach a supported judgement.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Evaluate the extract's role in plot, tension and theme to judge its contribution to the whole.",
            commonErrors: [
              "Analysing the extract without relating it to the whole text.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ea-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The strongest extract responses always:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Combine quotation with analysis of effect" },
              { id: "b", text: "List every technique used" },
              { id: "c", text: "Quote as much text as possible" },
              { id: "d", text: "Avoid any judgement" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Strong response",
                statement:
                  "Best responses pair precise evidence with explanation of effect.",
              },
            ],
            steps: [
              {
                reasoning: "Evidence + effect analysis = strong response.",
                working: "effect",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Combine quotation with analysis of effect",
            commonErrors: [
              "Choosing (b) — quantity of quotation does not equal quality of analysis.",
            ],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-essay-writing",
      title: "Writing analytical essays",
      skill: "Structure and write effective literary essays.",
      lesson: {
        sections: [
          {
            heading: "Essay structure",
            body: "Introduction: context + thesis. Body: one idea per paragraph — evidence + analysis. Conclusion: summary + significance.",
          },
          {
            heading: "Paragraph structure",
            body: "Topic sentence → evidence → analysis → link to thesis. Each paragraph develops one point.",
          },
          {
            heading: "Academic style",
            body: "Formal register, precise vocabulary, analytical (not narrative) focus. Present tense for literary analysis.",
          },
        ],
        keyFormulas: [
          {
            name: "Essay structure",
            statement:
              "Intro+thesis→evidence paragraphs→conclusion+significance.",
          },
        ],
        workedExample: {
          problem: "Write essay on 'the role of women' in a novel.",
          solution:
            "Intro: thesis on portrayal. Body 1: character evidence. Body 2: societal context. Conclusion: significance to theme.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-ew-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a 'thesis' in a literary essay?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Evidence quote" },
              { id: "b", text: "First paragraph" },
              { id: "c", text: "Plot summary" },
              { id: "d", text: "Main argument" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Thesis",
                statement: "Main argument/central claim of essay.",
              },
            ],
            steps: [
              {
                reasoning: "Thesis = main argument.",
                working: "argument",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Main argument",
            commonErrors: ["Choosing (d) — that's summary."],
          },
        },
        {
          id: "cie-ol-fl-ew-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What tense should literary analysis use?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense",
                statement:
                  "Present tense for literary analysis — 'the character represents'.",
              },
            ],
            steps: [
              {
                reasoning: "Present tense is convention.",
                working: "present",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Present tense — analysis describes text as it exists.",
            commonErrors: ["Past tense — treat literary works as timeless."],
          },
        },
        {
          id: "cie-ol-fl-ew-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to avoid plot summary in essays?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Analysis vs summary",
                statement: "Focus on how/why — techniques, effects, meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Ask 'how' and 'why' not 'what'.",
                working: "how/why",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Analyse techniques and effects.",
                working: "techniques",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Link details to thesis/theme.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "How/why+techniques+effects+theme — not plot summary.",
            commonErrors: ["Retelling story instead of analysing."],
          },
        },
        {
          id: "cie-ol-fl-ew-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Essay writing skills.",
          parts: [
            { label: "a", prompt: "Define thesis.", marks: 1 },
            { label: "b", prompt: "Correct tense?", marks: 1 },
            { label: "c", prompt: "How to avoid plot summary?", marks: 3 },
            { label: "d", prompt: "Paragraph structure?", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Essay",
                statement:
                  "Thesis, tense, analysis vs summary, paragraph structure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Main argument.",
                working: "thesis",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Present tense.",
                working: "present",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "How/why, techniques, effects, theme.",
                working: "analysis",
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
                reasoning: "Topic sentence→evidence→analysis→link.",
                working: "paragraph",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple elements.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "One idea per paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) main argument (b) present tense (c) how/why not what (d) topic→evidence→analysis→link",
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
                marks: "1",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong tense.",
                part: "b",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Analysis clear.",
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
                marks: "3-4",
                descriptor: "Structure clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Plot summary instead of analysis."],
          },
        },
        {
          id: "cie-ol-fl-ew-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An introduction to a literary essay should primarily:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Provide context and state the thesis" },
              { id: "b", text: "Summarise the entire plot" },
              { id: "c", text: "Quote the whole extract" },
              { id: "d", text: "List all characters" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Introduction",
                statement:
                  "Introduction gives brief context and states the central argument.",
              },
            ],
            steps: [
              {
                reasoning: "Intro = context + thesis.",
                working: "thesis",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Provide context and state the thesis",
            commonErrors: [
              "Choosing (b) — plot summary wastes the introduction.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ew-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the present tense used in literary analysis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Present tense",
                statement:
                  "Literary works exist as texts now — analysis treats them as timeless.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The text exists as an object of study in the present.",
                working: "timeless",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Present tense keeps analysis immediate and authoritative.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Present tense treats the literary work as a timeless text being analysed now.",
            commonErrors: ["Using past tense as if the work no longer exists."],
          },
        },
        {
          id: "cie-ol-fl-ew-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What makes a strong topic sentence?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Topic sentence",
                statement:
                  "A topic sentence states the paragraph's main analytical point and links to the thesis.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It states one clear analytical point, not a plot event.",
                working: "point",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It connects to the essay's overall argument.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A strong topic sentence states one clear analytical point linked to the thesis.",
            commonErrors: ["Topic sentences that merely narrate events."],
          },
        },
        {
          id: "cie-ol-fl-ew-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How should a conclusion differ from a plot summary?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Conclusion",
                statement:
                  "A conclusion synthesises argument and assesses significance, not retells events.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A conclusion draws together the essay's key analytical points.",
                working: "synthesise",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It assesses the significance of findings to the thesis.",
                working: "significance",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It may note limitations or broader implications.",
                working: "implications",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Distinction explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A conclusion synthesises analysis and judges significance; a summary merely retells events.",
            commonErrors: ["Ending with plot summary instead of evaluation."],
          },
        },
        {
          id: "cie-ol-fl-ew-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Each body paragraph in a literary essay should:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repeat the introduction" },
              { id: "b", text: "Quote without comment" },
              { id: "c", text: "Cover several unrelated points" },
              { id: "d", text: "Develop one idea with evidence and analysis" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph unity",
                statement:
                  "One idea per paragraph, developed with evidence and analysis.",
              },
            ],
            steps: [
              {
                reasoning: "One idea + evidence + analysis per paragraph.",
                working: "unity",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Develop one idea with evidence and analysis",
            commonErrors: ["Choosing (b) — mixed ideas weaken paragraphs."],
          },
        },
        {
          id: "cie-ol-fl-ew-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How should quotations be integrated into an essay?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Integrated quotation",
                statement:
                  "Quotes should be embedded in analytical sentences, not dropped in isolation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Introduce or embed the quote within your own sentence.",
                working: "embed",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Follow every quote with analysis of its significance.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Embed short quotes in analytical sentences and always follow with analysis.",
            commonErrors: ["Dropping quotations in without comment."],
          },
        },
        {
          id: "cie-ol-fl-ew-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which register is most appropriate for literary analysis?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Emotive and personal" },
              { id: "b", text: "Humorous and informal" },
              { id: "c", text: "Formal and analytical" },
              { id: "d", text: "Casual and conversational" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Academic style",
                statement:
                  "Literary analysis uses formal, precise, analytical language.",
              },
            ],
            steps: [
              {
                reasoning: "Formal analytical register is required.",
                working: "formal",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Formal and analytical",
            commonErrors: [
              "Choosing (c) — personal emotion undermines analysis.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ew-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should first person generally be avoided in literary essays?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "First person",
                statement:
                  "Academic analysis focuses on the text, not the writer's feelings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First person shifts focus from text to writer's opinion.",
                working: "focus",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Objective phrasing makes analysis more authoritative.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "First person distracts from the text and weakens objectivity; focus on the work itself.",
            commonErrors: [
              "Writing 'I think' throughout instead of analysing.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ew-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can you ensure every paragraph links back to the thesis?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Coherence",
                statement:
                  "Each paragraph should advance or support the central argument.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each topic sentence should echo an aspect of the thesis.",
                working: "topic",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Concluding sentences should connect the point back to the argument.",
                working: "link",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Check that removing any paragraph would weaken the essay.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Align topic sentences with the thesis and end paragraphs with links back to the argument.",
            commonErrors: [
              "Paragraphs that develop unrelated or tangential points.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ew-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'topic sentence' states:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The essay's conclusion" },
              { id: "b", text: "The plot summary" },
              { id: "c", text: "A quotation" },
              { id: "d", text: "The paragraph's main point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement: "States the main point of a paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Topic sentence = paragraph's main point.",
                working: "point",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** The paragraph's main point",
            commonErrors: [
              "Confusing with thesis, which governs the whole essay.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ew-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you balance description, analysis and judgement in an essay?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Essay balance",
                statement:
                  "Description sets context; analysis interprets; judgement evaluates.",
              },
            ],
            steps: [
              {
                reasoning: "Brief description or quotation provides evidence.",
                working: "describe",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Analysis explains technique and effect.",
                working: "analyse",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Judgement assesses significance or effectiveness.",
                working: "judge",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Weights explained — analysis should dominate.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Use description for evidence, analysis for interpretation, judgement for evaluation — analysis should dominate.",
            commonErrors: ["Over-describing scenes with little analysis."],
          },
        },
        {
          id: "cie-ol-fl-ew-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The strongest literary essays typically end with:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "A conclusion assessing the text's significance",
              },
              { id: "b", text: "A new quotation" },
              { id: "c", text: "A personal anecdote" },
              { id: "d", text: "A plot summary" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Conclusion",
                statement: "Conclusions synthesise and judge significance.",
              },
            ],
            steps: [
              {
                reasoning: "Conclusion assesses significance.",
                working: "significance",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** A conclusion assessing the text's significance",
            commonErrors: [
              "Choosing (c) — summary belongs in the body, not the ending.",
            ],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-argument-evaluation",
      title: "Evaluating arguments in texts",
      skill: "Assess arguments, biases and evidence quality.",
      lesson: {
        sections: [
          {
            heading: "Identifying arguments",
            body: "Claim + evidence + reasoning. Look for persuasive techniques: emotive language, rhetorical questions, statistics, anecdotes.",
          },
          {
            heading: "Assessing evidence",
            body: "Is evidence relevant? Sufficient? From reliable sources? Statistics vs anecdotes — which is stronger?",
          },
          {
            heading: "Bias and perspective",
            body: "Every text has perspective. Identify whose view is represented, what's omitted, whose interests are served.",
          },
        ],
        keyFormulas: [
          {
            name: "Argument evaluation",
            statement:
              "Claim+evidence+reasoning; assess relevance, reliability, bias.",
          },
        ],
        workedExample: {
          problem: "Article uses only emotional language, no data.",
          solution:
            "Weak argument — emotive appeals without evidence. Persuasive but not well-supported.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-ae-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What makes an argument persuasive?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Statistics and evidence" },
              { id: "b", text: "Long sentences" },
              { id: "c", text: "Emotive language" },
              { id: "d", text: "Complex words" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Persuasion",
                statement:
                  "Evidence-based arguments persuade better than emotion alone.",
              },
            ],
            steps: [
              {
                reasoning: "Evidence persuades.",
                working: "evidence",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Statistics and evidence",
            commonErrors: ["Choosing (a) — emotion alone is weak persuasion."],
          },
        },
        {
          id: "cie-ol-fl-ae-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is 'bias' in a text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Bias",
                statement: "One-sided perspective favouring particular view.",
              },
            ],
            steps: [
              {
                reasoning: "One-sided view.",
                working: "one-sided",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "One-sided perspective favouring a particular view.",
            commonErrors: ["Thinking bias = wrong — it's about perspective."],
          },
        },
        {
          id: "cie-ol-fl-ae-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to evaluate quality of evidence?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Evidence evaluation",
                statement: "Check relevance, reliability, sufficiency, source.",
              },
            ],
            steps: [
              {
                reasoning: "Is evidence relevant to claim?",
                working: "relevant",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Is source reliable? Statistics > anecdotes.",
                working: "reliable",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Is there enough evidence?",
                working: "sufficient",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Criteria explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Relevant+reliable+sufficient+source quality.",
            commonErrors: ["Accepting any evidence without checking."],
          },
        },
        {
          id: "cie-ol-fl-ae-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Argument evaluation.",
          parts: [
            { label: "a", prompt: "What persuades effectively?", marks: 1 },
            { label: "b", prompt: "Define bias.", marks: 2 },
            { label: "c", prompt: "How to evaluate evidence?", marks: 3 },
            { label: "d", prompt: "Persuasive techniques?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Arguments",
                statement: "Persuasion, bias, evidence, techniques.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Statistics and evidence.",
                working: "persuade",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "One-sided perspective.",
                working: "bias",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Relevant, reliable, sufficient, source.",
                working: "evidence",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple criteria.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Emotive language, rhetorical questions, statistics, anecdotes, repetition.",
                working: "techniques",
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
              "(a) evidence (b) one-sided view (c) relevant+reliable+sufficient (d) emotive/rhetorical/stats",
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
                descriptor: "Criteria clear.",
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
                descriptor: "Techniques listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Not identifying bias in sources."],
          },
        },
        {
          id: "cie-ol-fl-ae-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In argument analysis, a 'claim' is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A piece of evidence" },
              { id: "b", text: "A rhetorical device" },
              { id: "c", text: "The main point being argued" },
              { id: "d", text: "The author's biography" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Claim",
                statement: "The central assertion an argument seeks to prove.",
              },
            ],
            steps: [
              {
                reasoning: "Claim = main point being argued.",
                working: "point",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The main point being argued",
            commonErrors: ["Confusing claim with evidence."],
          },
        },
        {
          id: "cie-ol-fl-ae-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a rhetorical question and why is it persuasive?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Rhetorical question",
                statement:
                  "A question asked for effect, not answer — it involves the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It prompts the reader to supply the obvious answer, creating agreement.",
                working: "agreement",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It also creates emphasis and direct address.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A rhetorical question invites the reader to agree by supplying the answer themselves.",
            commonErrors: [
              "Treating rhetorical questions as genuine requests for information.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ae-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do statistics strengthen an argument?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Statistics",
                statement:
                  "Quantitative data appears objective and verifiable.",
              },
            ],
            steps: [
              {
                reasoning: "Figures suggest measurable, checkable support.",
                working: "measurable",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "They lend authority and scale to the claim.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Statistics appear objective and verifiable, lending authority and scale to the claim.",
            commonErrors: [
              "Accepting statistics without checking their source or relevance.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ae-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can you detect bias in a newspaper article?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Detecting bias",
                statement:
                  "Bias shows in word choice, selection of evidence and whose voice is represented.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Check diction — loaded or emotive adjectives favour one side.",
                working: "diction",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Note which evidence is included or omitted.",
                working: "selection",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Consider whose perspective dominates and whose is silenced.",
                working: "perspective",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Assessment explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Detect bias through loaded diction, selective evidence and the dominance of one perspective.",
            commonErrors: [
              "Assuming newspapers are neutral or that bias is only obvious lies.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ae-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'anecdote' used in an argument is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A citation" },
              { id: "b", text: "A personal story offered as evidence" },
              { id: "c", text: "A formal definition" },
              { id: "d", text: "A statistical figure" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Anecdote",
                statement: "A personal or illustrative story used as evidence.",
              },
            ],
            steps: [
              {
                reasoning: "Anecdote = illustrative story.",
                working: "story",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** A personal story offered as evidence",
            commonErrors: ["Confusing anecdote with statistical evidence."],
          },
        },
        {
          id: "cie-ol-fl-ae-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "What makes evidence 'relevant' to a claim?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Relevance",
                statement:
                  "Evidence must directly support the specific claim being made.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It must bear directly on the claim, not a related topic.",
                working: "direct",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Tangential evidence weakens rather than supports the argument.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Evidence is relevant when it directly supports the specific claim being argued.",
            commonErrors: ["Accepting interesting but unrelated evidence."],
          },
        },
        {
          id: "cie-ol-fl-ae-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is generally the stronger evidence in an argument?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A single personal anecdote" },
              { id: "b", text: "An emotional appeal" },
              { id: "c", text: "An unverified rumour" },
              { id: "d", text: "Verifiable statistics from a reliable source" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Evidence strength",
                statement:
                  "Verifiable data outranks anecdote and emotion for proving claims.",
              },
            ],
            steps: [
              {
                reasoning: "Statistics = stronger evidence.",
                working: "stats",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Verifiable statistics from a reliable source",
            commonErrors: [
              "Choosing (b) — anecdotes are illustrative but weak proof.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ae-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does emotive language persuade without proving?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Emotive language",
                statement:
                  "Words triggering feeling can sway opinion independent of evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It bypasses reasoning by targeting emotion directly.",
                working: "emotion",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Skilled readers should notice persuasion without proof.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Emotive language sways through feeling rather than evidence — persuasive but not necessarily proven.",
            commonErrors: ["Equating emotional impact with a sound argument."],
          },
        },
        {
          id: "cie-ol-fl-ae-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How do you evaluate whether an argument is well-supported?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Support evaluation",
                statement:
                  "Check quantity, quality, relevance and reliability of evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Is there enough evidence for the scope of the claim?",
                working: "quantity",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Is the evidence relevant and from reliable sources?",
                working: "quality",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Are counter-arguments acknowledged?",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Evaluate quantity, relevance, reliability of evidence and whether counter-arguments are addressed.",
            commonErrors: ["Judging support by length rather than quality."],
          },
        },
        {
          id: "cie-ol-fl-ae-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Emotive language primarily appeals to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Statistical proof" },
              { id: "b", text: "The reader's logic" },
              { id: "c", text: "The reader's feelings" },
              { id: "d", text: "The author's authority" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Emotive language",
                statement: "Language designed to trigger emotional response.",
              },
            ],
            steps: [
              {
                reasoning: "Emotive = feelings.",
                working: "feelings",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The reader's feelings",
            commonErrors: ["Thinking emotive language provides logical proof."],
          },
        },
        {
          id: "cie-ol-fl-ae-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can you compare the reliability of different sources in an argument?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Source reliability",
                statement: "Sources vary in authority, bias and verifiability.",
              },
            ],
            steps: [
              {
                reasoning: "Assess the authority and expertise of each source.",
                working: "authority",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Consider potential bias or vested interest.",
                working: "bias",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Check whether claims are independently verifiable.",
                working: "verifiable",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Comparison explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Compare sources by authority, bias and verifiability to judge reliability.",
            commonErrors: ["Treating all sources as equally reliable."],
          },
        },
        {
          id: "cie-ol-fl-ae-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A well-evaluated argument should note:",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Both strengths and weaknesses of the evidence",
              },
              { id: "b", text: "The word count" },
              { id: "c", text: "The publication date only" },
              { id: "d", text: "Only the author's intention" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Evaluation balance",
                statement:
                  "Balanced evaluation weighs strengths and weaknesses of evidence.",
              },
            ],
            steps: [
              {
                reasoning: "Balance = strengths + weaknesses.",
                working: "balance",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** Both strengths and weaknesses of the evidence",
            commonErrors: ["One-sided evaluation ignoring weaknesses."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cie-ol-fl-analysis-notes-1",
      title: "Prose analysis — revision notes",
      summary: "Extract analysis, essay writing, argument evaluation.",
      sections: [
        {
          heading: "Analysis",
          body: "Extract: gist→evidence→technique+effect→judgement. Essay: thesis→evidence paragraphs→conclusion. Arguments: claim+evidence+reasoning; assess bias and reliability.",
        },
      ],
    },
  ],
};

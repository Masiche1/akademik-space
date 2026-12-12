import type { Lesson } from "../../../types.ts";

export const lesson122: Lesson = {
  id: "cie-ol-fl-lesson-2-2",
  code: "2-2",
  title: "Poetry interpretation",
  goal: "I CAN interpret meaning and themes in poems.",
  standards: ["1119 Reading: poetry interpretation"],
  vocabulary: [
    { term: "Literal meaning", definition: "Surface meaning of poem." },
    { term: "Deeper meaning", definition: "Underlying themes and messages." },
    { term: "Speaker", definition: "Voice/narrator of poem." },
    { term: "Ambiguity", definition: "Multiple possible interpretations." },
    { term: "Tone", definition: "Speaker's attitude toward subject." },
    { term: "Mood", definition: "Feeling created for reader." },
  ],
  concepts: [
    {
      id: "cie-ol-fl-poetry-interpretation",
      title: "Interpreting poetic meaning",
      skill: "Extract literal and deeper meanings from poems.",
      lesson: {
        sections: [
          {
            heading: "Literal vs deeper",
            body: "Literal: what poem describes/says. Deeper: themes, symbolism, speaker's message — what it suggests about life, human nature, society.",
          },
          {
            heading: "Identifying themes",
            body: "Look for: recurring images, key symbols, emotional patterns, structural shifts (volta), title significance.",
          },
          {
            heading: "Speaker vs poet",
            body: "Speaker is the voice in poem — may differ from poet. Consider speaker's perspective, reliability, attitude.",
          },
        ],
        keyFormulas: [
          {
            name: "Interpretation",
            statement:
              "Literal→deeper meaning; themes via imagery/symbols; speaker≠poet.",
          },
        ],
        workedExample: {
          problem: "Poem describes autumn leaves falling — deeper meaning?",
          solution:
            "Literal: seasonal description. Deeper: mortality, cycles of life, time passing — depends on context and tone.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-pi2-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'literal meaning' in poetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Author's message" },
              { id: "b", text: "Symbolic meaning" },
              { id: "c", text: "Surface meaning" },
              { id: "d", text: "Hidden meaning" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Literal meaning",
                statement: "Surface meaning — what poem describes.",
              },
            ],
            steps: [
              {
                reasoning: "Literal = surface.",
                working: "surface",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Surface meaning",
            commonErrors: ["Choosing (b) — that's deeper meaning."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How to identify themes in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Theme identification",
                statement:
                  "Recurring images, symbols, emotional patterns, title.",
              },
            ],
            steps: [
              {
                reasoning: "Look for recurring patterns.",
                working: "patterns",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Recurring images, symbols, emotional patterns, title.",
            commonErrors: ["Guessing theme without evidence."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does ambiguity affect poem interpretation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Ambiguity",
                statement:
                  "Multiple interpretations possible — reader brings own perspective.",
              },
            ],
            steps: [
              {
                reasoning: "Ambiguity allows multiple readings.",
                working: "multiple",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reader's experience shapes interpretation.",
                working: "experience",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Skilled readers justify interpretations with evidence.",
                working: "evidence",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Multiple readings+reader perspective+evidence justification.",
            commonErrors: ["Thinking there's only one 'right' answer."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Poetry interpretation.",
          parts: [
            { label: "a", prompt: "Literal vs deeper meaning?", marks: 2 },
            { label: "b", prompt: "How to identify themes?", marks: 2 },
            { label: "c", prompt: "Ambiguity effect?", marks: 2 },
            { label: "d", prompt: "Speaker vs poet?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interpretation",
                statement: "Literal/deeper, themes, ambiguity, speaker.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Literal=surface; deeper=themes/messages.",
                working: "meanings",
                marks: 1,
                markCode: "AO2",
              },
              { part: "a", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "b",
                reasoning: "Recurring images, symbols, patterns, title.",
                working: "themes",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Multiple readings, reader perspective.",
                working: "ambiguity",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning: "Speaker=voice in poem; poet=author — may differ.",
                working: "speaker",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Consider speaker's reliability/attitude.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) surface vs themes (b) patterns+symbols+title (c) multiple readings (d) speaker≠poet",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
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
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Distinction clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Ignoring speaker's perspective."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Deeper meaning' in a poem refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The surface description" },
              { id: "b", text: "The rhyme scheme" },
              { id: "c", text: "The word count" },
              { id: "d", text: "Underlying themes and messages" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Deeper meaning",
                statement:
                  "Underlying themes, symbols and messages beneath the surface.",
              },
            ],
            steps: [
              {
                reasoning: "Deeper = themes/messages.",
                working: "themes",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Underlying themes and messages",
            commonErrors: ["Confusing with literal meaning."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is the poem's title worth examining?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Title significance",
                statement:
                  "Titles often frame or complicate the poem's meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Titles can hint at theme or set expectations.",
                working: "theme",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "They may create irony if the poem subverts them.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Titles frame meaning — hinting at theme or creating irony when subverted.",
            commonErrors: ["Ignoring the title entirely."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can the speaker's reliability affect interpretation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Speaker reliability",
                statement:
                  "An unreliable speaker's account may be ironic or distorted.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If the speaker seems biased or deluded, their account may be unreliable.",
                working: "unreliable",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "This can signal irony or invite readers to question the view.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "An unreliable speaker may signal irony — readers should question rather than accept their view.",
            commonErrors: [
              "Assuming the speaker always represents the poet's view.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi2-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do you support an interpretation of a poem with evidence?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Evidence-based interpretation",
                statement:
                  "Interpretations must be anchored in specific textual details.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Quote specific words, images or structural features.",
                working: "quote",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explain how each detail supports your reading.",
                working: "explain",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Acknowledge alternative readings where ambiguity exists.",
                working: "alternative",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Justification explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Support interpretations with specific quotations, explanation and acknowledgement of alternatives.",
            commonErrors: ["Asserting interpretations without textual proof."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'speaker' of a poem is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always the poet themselves" },
              { id: "b", text: "The reader" },
              { id: "c", text: "The poem's title" },
              { id: "d", text: "The voice narrating the poem" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Speaker",
                statement:
                  "The voice or persona through which the poem speaks.",
              },
            ],
            steps: [
              {
                reasoning: "Speaker = the poem's voice.",
                working: "voice",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** The voice narrating the poem",
            commonErrors: ["Assuming speaker = poet."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can a volta signal a change in meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Volta function",
                statement: "A turn shifts argument, tone or perspective.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The volta marks a shift in what the poem is saying.",
                working: "shift",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It can reverse or complicate the earlier meaning.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A volta shifts argument or tone, complicating or reversing earlier meaning.",
            commonErrors: ["Treating the volta as a mere pause."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Ambiguity' in a poem means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No meaning at all" },
              { id: "b", text: "A spelling error" },
              { id: "c", text: "Multiple possible interpretations" },
              { id: "d", text: "Only one correct meaning" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Ambiguity",
                statement: "Openness to more than one interpretation.",
              },
            ],
            steps: [
              {
                reasoning: "Ambiguity = multiple readings.",
                working: "multiple",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Multiple possible interpretations",
            commonErrors: ["Thinking ambiguity means the poem is meaningless."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does the reader's own experience shape interpretation?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Reader response",
                statement:
                  "Readers bring personal associations to ambiguous texts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Personal experience colours emotional responses to images.",
                working: "experience",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Yet strong interpretations still require textual evidence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Reader experience shapes response, but interpretation must still be grounded in the text.",
            commonErrors: [
              "Purely subjective readings with no textual support.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi2-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can you distinguish the poet's views from the speaker's?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Poet vs speaker",
                statement:
                  "The speaker is a constructed voice; the poet is the author.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Consider whether the speaker seems ironic or unreliable.",
                working: "irony",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Look for signals — tone, context — that distance speaker from poet.",
                working: "signals",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Avoid assuming the speaker speaks for the poet.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The speaker may be ironic or unreliable; look for signals distancing them from the poet.",
            commonErrors: ["Confusing speaker's views with the poet's own."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Themes in a poem are best identified through:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Recurring images and patterns" },
              { id: "b", text: "The page count" },
              { id: "c", text: "The first line only" },
              { id: "d", text: "The poet's name" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Theme identification",
                statement:
                  "Recurring images and patterns reveal central themes.",
              },
            ],
            steps: [
              {
                reasoning: "Patterns/images reveal themes.",
                working: "patterns",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Recurring images and patterns",
            commonErrors: ["Guessing theme from a single line."],
          },
        },
        {
          id: "cie-ol-fl-pi2-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do literal and deeper meanings work together in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Literal-deeper link",
                statement:
                  "The surface description carries the deeper meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Literal meaning describes what happens or is said.",
                working: "literal",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Deeper meaning is carried by that surface through symbols and tone.",
                working: "deeper",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Neither works alone — the literal carries the symbolic.",
                working: "carry",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Relationship explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Literal surface carries deeper meaning through symbols and tone — they work together.",
            commonErrors: [
              "Separating literal and deeper meaning as unrelated.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi2-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The strongest interpretations of a poem:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only use personal feeling" },
              { id: "b", text: "Guess the poet's biography" },
              { id: "c", text: "Are supported by textual evidence" },
              { id: "d", text: "Ignore the text" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Evidence-based reading",
                statement: "Strong interpretations are anchored in the text.",
              },
            ],
            steps: [
              {
                reasoning: "Evidence supports interpretation.",
                working: "evidence",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Are supported by textual evidence",
            commonErrors: ["Choosing (c) — feeling alone is not analysis."],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-tone-mood",
      title: "Tone and mood in poetry",
      skill: "Analyse speaker's attitude and reader's emotional response.",
      lesson: {
        sections: [
          {
            heading: "Tone",
            body: "Speaker's attitude toward subject — joyful, bitter, nostalgic, ironic, reverent. Revealed through word choice, imagery, punctuation.",
          },
          {
            heading: "Mood",
            body: "Feeling created for reader — may differ from tone. Dark imagery creates ominous mood even if speaker is calm.",
          },
          {
            heading: "Identifying tone",
            body: "Look for connotations, imagery associations, sentence types, punctuation (!, ?, ...), shifts in tone.",
          },
        ],
        keyFormulas: [
          {
            name: "Tone vs mood",
            statement: "Tone=speaker's attitude; mood=reader's feeling.",
          },
        ],
        workedExample: {
          problem: "Poem uses 'cruel winter', 'bitter cold' — tone?",
          solution:
            "Negative connotations suggest speaker's sadness/despair or critical attitude toward winter.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-tm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'tone' in poetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Poem length" },
              { id: "b", text: "Speaker's attitude" },
              { id: "c", text: "Rhyme pattern" },
              { id: "d", text: "Reader's feeling" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Tone",
                statement: "Speaker's attitude toward subject.",
              },
            ],
            steps: [
              {
                reasoning: "Tone = speaker's attitude.",
                working: "attitude",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Speaker's attitude",
            commonErrors: ["Choosing (b) — that's mood."],
          },
        },
        {
          id: "cie-ol-fl-tm-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does tone differ from mood?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tone vs mood",
                statement:
                  "Tone=speaker's attitude; mood=reader's emotional response.",
              },
            ],
            steps: [
              {
                reasoning: "Tone is speaker's; mood is reader's.",
                working: "distinction",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Tone=speaker's attitude; mood=reader's feeling.",
            commonErrors: ["Using terms interchangeably."],
          },
        },
        {
          id: "cie-ol-fl-tm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How to identify tone in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Tone identification",
                statement: "Word choice, imagery, punctuation, connotations.",
              },
            ],
            steps: [
              {
                reasoning: "Word choice — positive/negative connotations.",
                working: "words",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Imagery associations suggest attitude.",
                working: "imagery",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation reveals emotion (!, ?, ...).",
                working: "punctuation",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Word choice+imagery+punctuation+connotations.",
            commonErrors: ["Guessing tone without textual evidence."],
          },
        },
        {
          id: "cie-ol-fl-tm-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Tone and mood analysis.",
          parts: [
            { label: "a", prompt: "Define tone.", marks: 1 },
            { label: "b", prompt: "Tone vs mood?", marks: 2 },
            { label: "c", prompt: "How to identify tone?", marks: 3 },
            { label: "d", prompt: "Tone types?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Tone/mood",
                statement: "Tone, mood, identification, types.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Speaker's attitude.",
                working: "tone",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Tone=speaker's; mood=reader's.",
                working: "distinction",
                marks: 1,
                markCode: "AO2",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Word choice, imagery, punctuation, connotations.",
                working: "identify",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple methods.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Joyful, bitter, nostalgic, ironic, reverent, ominous.",
                working: "types",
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
              "(a) speaker's attitude (b) tone=speaker/mood=reader (c) words+imagery+punctuation (d) joyful/bitter/ironic",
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
                descriptor: "Methods clear.",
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
                descriptor: "Types listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Confusing tone and mood."],
          },
        },
        {
          id: "cie-ol-fl-tm-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Mood' in a poem refers to:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The speaker's attitude" },
              { id: "b", text: "The rhyme pattern" },
              { id: "c", text: "The feeling created for the reader" },
              { id: "d", text: "The stanza count" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Mood",
                statement:
                  "The emotional atmosphere experienced by the reader.",
              },
            ],
            steps: [
              {
                reasoning: "Mood = reader's feeling.",
                working: "reader",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The feeling created for the reader",
            commonErrors: ["Choosing (b) — that is tone."],
          },
        },
        {
          id: "cie-ol-fl-tm-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does connotation reveal a speaker's tone?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Connotation and tone",
                statement:
                  "Positive or negative associations signal the speaker's attitude.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Words with negative connotations suggest critical or sad tone.",
                working: "negative",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Positive connotations suggest warmth or admiration.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Connotation signals tone — negative associations imply criticism, positive imply warmth.",
            commonErrors: ["Not noticing subtle word associations."],
          },
        },
        {
          id: "cie-ol-fl-tm-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can punctuation signal tone in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Punctuation and tone",
                statement: "Punctuation marks convey emotional delivery.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Exclamation marks suggest excitement; question marks uncertainty.",
                working: "marks",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Ellipses and dashes create hesitation or trailing emotion.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Exclamation shows excitement, questions uncertainty, ellipses hesitation — punctuation conveys delivery.",
            commonErrors: ["Ignoring punctuation as a tonal signal."],
          },
        },
        {
          id: "cie-ol-fl-tm-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How might tone shift during a poem and why?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Shifting tone",
                statement:
                  "Tone can change at a volta or as the speaker's feelings develop.",
              },
            ],
            steps: [
              {
                reasoning: "Tone often shifts at a volta or turning point.",
                working: "volta",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It may reflect the speaker's changing realisation or emotion.",
                working: "realisation",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The shift can create dramatic contrast or irony.",
                working: "contrast",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Tone shifts at turning points, reflecting changed emotion or realisation and creating contrast.",
            commonErrors: ["Assuming tone stays constant throughout."],
          },
        },
        {
          id: "cie-ol-fl-tm-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'ironic' tone means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Saying one thing while meaning another" },
              { id: "b", text: "Being formal" },
              { id: "c", text: "Being completely sincere" },
              { id: "d", text: "Being angry" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Irony",
                statement: "Contrast between what is said and what is meant.",
              },
            ],
            steps: [
              {
                reasoning: "Irony = said vs meant.",
                working: "contrast",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Saying one thing while meaning another",
            commonErrors: ["Confusing irony with simple sarcasm only."],
          },
        },
        {
          id: "cie-ol-fl-tm-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does imagery create mood for the reader?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Imagery and mood",
                statement:
                  "Sensory images carry emotional associations that shape mood.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dark images create ominous mood; bright images create warmth.",
                working: "associations",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The reader's emotional response is thus guided by imagery.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Imagery's emotional associations guide the reader's mood — dark images unsettle, bright images warm.",
            commonErrors: ["Describing images without linking to mood."],
          },
        },
        {
          id: "cie-ol-fl-tm-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A speaker describing winter as 'cruel' and 'bitter' displays a:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Humorous tone" },
              { id: "b", text: "Neutral tone" },
              { id: "c", text: "Negative or despairing tone" },
              { id: "d", text: "Joyful tone" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Negative diction",
                statement: "Harsh adjectives signal negative attitude.",
              },
            ],
            steps: [
              {
                reasoning: "'Cruel', 'bitter' = negative tone.",
                working: "negative",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Negative or despairing tone",
            commonErrors: ["Missing the negative connotation."],
          },
        },
        {
          id: "cie-ol-fl-tm-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why can tone and mood differ in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tone-mood gap",
                statement:
                  "Tone is the speaker's attitude; mood is the reader's feeling — they can diverge.",
              },
            ],
            steps: [
              {
                reasoning: "A calm speaker can describe disturbing events.",
                working: "calm",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The reader may feel fear while the speaker remains detached.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Tone (speaker's attitude) and mood (reader's feeling) can diverge — e.g. calm narration of horror.",
            commonErrors: ["Assuming tone and mood are always the same."],
          },
        },
        {
          id: "cie-ol-fl-tm-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How do you describe a complex or shifting tone in an answer?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Complex tone",
                statement:
                  "Use precise tone labels and note shifts with evidence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Name the dominant tone precisely — e.g. 'wistful', 'bitter-sweet'.",
                working: "precise",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Identify where tone shifts and what triggers it.",
                working: "shifts",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Support each tonal claim with a quotation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Name tones precisely, identify shifts, and support each with evidence.",
            commonErrors: [
              "Using vague labels like 'sad' without nuance or evidence.",
            ],
          },
        },
        {
          id: "cie-ol-fl-tm-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'reverent' tone suggests the speaker feels:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fear" },
              { id: "b", text: "Indifference" },
              { id: "c", text: "Respect or admiration" },
              { id: "d", text: "Contempt" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reverent",
                statement: "Tone showing deep respect or awe.",
              },
            ],
            steps: [
              {
                reasoning: "Reverent = respect/admiration.",
                working: "respect",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Respect or admiration",
            commonErrors: ["Confusing with critical or fearful tones."],
          },
        },
        {
          id: "cie-ol-fl-tm-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do tone and mood together shape a reader's response?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Tone-mood response",
                statement:
                  "Speaker's attitude and reader's feeling combine to create full effect.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Tone establishes the speaker's relationship to the subject.",
                working: "tone",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Mood determines how the reader emotionally receives it.",
                working: "mood",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Together they create sympathy, distance or unease.",
                working: "effect",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Combined effect explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Tone sets the speaker's stance; mood shapes the reader's feeling — together they create the full response.",
            commonErrors: [
              "Analysing tone and mood separately without combining them.",
            ],
          },
        },
        {
          id: "cie-ol-fl-tm-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Frequent exclamation marks in a poem often signal:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Formal distance" },
              { id: "b", text: "Calm reflection" },
              { id: "c", text: "Irony only" },
              { id: "d", text: "Heightened emotion or urgency" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Exclamation marks",
                statement: "They convey excitement, urgency or strong feeling.",
              },
            ],
            steps: [
              {
                reasoning: "'!' = heightened emotion.",
                working: "emotion",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Heightened emotion or urgency",
            commonErrors: ["Ignoring punctuation as emotional signal."],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-poetry-structure-analysis",
      title: "Structural analysis in poetry",
      skill: "Analyse how poem structure creates meaning.",
      lesson: {
        sections: [
          {
            heading: "Stanza function",
            body: "Each stanza often develops one idea — shifts between stanzas signal progression or change.",
          },
          {
            heading: "Line breaks and pacing",
            body: "End-stopped lines create pauses; enjambment creates flow. Line length affects emphasis and rhythm.",
          },
          {
            heading: "Volta and turns",
            body: "Shift in argument/tone — often at stanza break or marked by 'but', 'yet', 'however'. Dramatic effect.",
          },
        ],
        keyFormulas: [
          {
            name: "Structure",
            statement:
              "Stanzas+line breaks+volta=create progression and emphasis.",
          },
        ],
        workedExample: {
          problem: "Poem's final stanza shifts from hope to despair.",
          solution:
            "Structural volta — turn signals changed meaning; final lines carry weight after buildup.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-psa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a 'volta' in poetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stanza break" },
              { id: "b", text: "Poem title" },
              { id: "c", text: "Turn/shift in argument" },
              { id: "d", text: "Rhyme scheme" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Volta",
                statement: "Turn or shift in poem's argument/tone.",
              },
            ],
            steps: [
              {
                reasoning: "Volta = turn.",
                working: "turn",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Turn/shift in argument",
            commonErrors: ["Choosing (c) — that's stanza break."],
          },
        },
        {
          id: "cie-ol-fl-psa-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do stanza breaks affect meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Stanza breaks",
                statement:
                  "Signal shifts — new idea, change in tone, emphasis.",
              },
            ],
            steps: [
              {
                reasoning: "Breaks signal shifts/pauses.",
                working: "shifts",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Signal shifts — new idea, tone change, emphasis.",
            commonErrors: ["Treating stanzas as just formatting."],
          },
        },
        {
          id: "cie-ol-fl-psa-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does line length affect poetic effect?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Line length",
                statement:
                  "Short=emphasis/urgency; long=flow/complexity; variation creates rhythm.",
              },
            ],
            steps: [
              {
                reasoning: "Short lines create emphasis/punch.",
                working: "short",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Long lines create flow/complexity.",
                working: "long",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Variation prevents monotony.",
                working: "variation",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Short=emphasis; long=flow; variation creates rhythm.",
            commonErrors: ["Ignoring line length effects."],
          },
        },
        {
          id: "cie-ol-fl-psa-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Structural analysis.",
          parts: [
            { label: "a", prompt: "Define volta.", marks: 1 },
            { label: "b", prompt: "Stanza break effects?", marks: 2 },
            { label: "c", prompt: "Line length effects?", marks: 3 },
            { label: "d", prompt: "How structure creates meaning?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure",
                statement: "Volta, stanza breaks, line length, meaning.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Turn/shift in argument.",
                working: "volta",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Shifts, pauses, emphasis.",
                working: "breaks",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Short=emphasis, long=flow, variation=rhythm.",
                working: "length",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple effects.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "Structure guides reader through progression — creates emphasis, tension, resolution.",
                working: "meaning",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Multiple aspects.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) turn (b) shifts+pauses (c) short/long/variation (d) progression+emphasis+tension",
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
                descriptor: "Effects clear.",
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
                descriptor: "Meaning clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Analysing content without structure."],
          },
        },
        {
          id: "cie-ol-fl-psa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'end-stopped' line is one that:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Has no words" },
              { id: "b", text: "Rhyme with the title" },
              { id: "c", text: "Completes a thought at the line break" },
              { id: "d", text: "Runs on into the next line" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "End-stopped",
                statement: "Line where the grammatical unit ends at the break.",
              },
            ],
            steps: [
              {
                reasoning: "End-stopped = thought ends at break.",
                working: "pause",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Completes a thought at the line break",
            commonErrors: ["Confusing with enjambment."],
          },
        },
        {
          id: "cie-ol-fl-psa-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does enjambment affect the pace of a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Enjambment pace",
                statement: "Running lines create flow and momentum.",
              },
            ],
            steps: [
              {
                reasoning: "Enjambment pulls the reader forward without pause.",
                working: "flow",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It can create urgency, continuity or breathlessness.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Enjambment creates flow and momentum — pulling the reader forward without pause.",
            commonErrors: ["Not linking enjambment to pace."],
          },
        },
        {
          id: "cie-ol-fl-psa-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does each stanza in a poem typically do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Stanza function",
                statement:
                  "Stanzas often develop one idea or stage of the poem.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each stanza usually develops a single idea or step.",
                working: "idea",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Shifts between stanzas mark progression or change.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Each stanza typically develops one idea; shifts between stanzas signal progression.",
            commonErrors: ["Seeing stanzas as arbitrary groupings."],
          },
        },
        {
          id: "cie-ol-fl-psa-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does the final stanza of a poem often function differently?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Final stanza",
                statement:
                  "The last stanza often resolves, twists or leaves the poem open.",
              },
            ],
            steps: [
              {
                reasoning: "It may resolve earlier tension or questions.",
                working: "resolve",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Or deliver a volta/twist that reframes everything.",
                working: "twist",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Or end ambiguously, inviting reflection.",
                working: "ambiguous",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Functions explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The final stanza often resolves, twists or leaves meaning open — carrying the poem's weight.",
            commonErrors: ["Treating the final stanza like any other."],
          },
        },
        {
          id: "cie-ol-fl-psa-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'turn' in a poem is typically marked by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Words like 'but', 'yet' or a shift in tone" },
              { id: "b", text: "A capital letter" },
              { id: "c", text: "A rhyme only" },
              { id: "d", text: "A longer line" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Turn signals",
                statement:
                  "Conjunctions like 'but'/'yet' or tonal shifts mark turns.",
              },
            ],
            steps: [
              {
                reasoning: "Turn = contrast words/tone shift.",
                working: "turn",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Words like 'but', 'yet' or a shift in tone",
            commonErrors: ["Missing subtle tonal turns."],
          },
        },
        {
          id: "cie-ol-fl-psa-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does line length create emphasis in poetry?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Line length emphasis",
                statement: "Isolated short lines stand out and carry weight.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Short isolated lines draw the eye and emphasise key words.",
                working: "emphasise",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Long lines can bury or flow through ideas.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Short lines emphasise; long lines flow — variation directs reader attention.",
            commonErrors: ["Ignoring how line length directs focus."],
          },
        },
        {
          id: "cie-ol-fl-psa-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A series of very short lines most often creates:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Formal distance" },
              { id: "b", text: "Punchy emphasis or tension" },
              { id: "c", text: "Leisurely flow" },
              { id: "d", text: "Nostalgia" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Short lines",
                statement:
                  "Short lines create emphasis, tension or abruptness.",
              },
            ],
            steps: [
              {
                reasoning: "Short lines = punch/tension.",
                working: "punch",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Punchy emphasis or tension",
            commonErrors: ["Confusing with long-line effects."],
          },
        },
        {
          id: "cie-ol-fl-psa-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why might a poet repeat a structure or refrain?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Repetition",
                statement:
                  "Repeated structures create rhythm and emphasise key ideas.",
              },
            ],
            steps: [
              {
                reasoning: "Repetition creates rhythm and memorability.",
                working: "rhythm",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It emphasises key phrases and can show obsession or cyclical time.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Repetition creates rhythm and emphasises key ideas — often suggesting obsession or cycles.",
            commonErrors: ["Noticing repetition without its function."],
          },
        },
        {
          id: "cie-ol-fl-psa-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How does structure guide the reader's emotional journey through a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structural journey",
                statement:
                  "Structure controls the order and pace of emotional development.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Stanzas sequence ideas in a deliberate emotional order.",
                working: "order",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Pacing through line breaks controls tension and release.",
                working: "pacing",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Turns and endings deliver emotional payoff.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Structure sequences emotion — stanza order, pacing and turns guide the reader's journey.",
            commonErrors: ["Analysing content without considering sequence."],
          },
        },
        {
          id: "cie-ol-fl-psa-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A stanza break usually signals:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A title" },
              { id: "b", text: "A shift or pause in thought" },
              { id: "c", text: "A rhyme" },
              { id: "d", text: "End of poem" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Stanza break",
                statement: "Breaks mark shifts in idea, tone or time.",
              },
            ],
            steps: [
              {
                reasoning: "Break = shift/pause.",
                working: "shift",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** A shift or pause in thought",
            commonErrors: ["Ignoring stanza breaks as meaningful."],
          },
        },
        {
          id: "cie-ol-fl-psa-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can structural features mirror a poem's theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure-theme",
                statement: "Form can enact what the poem is about.",
              },
            ],
            steps: [
              {
                reasoning: "A volta can mirror a thematic turning point.",
                working: "volta",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Circular structure can mirror cyclical themes.",
                working: "circular",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Fragmented structure can mirror chaos or disorder.",
                working: "chaos",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Structure can enact theme — volta mirrors change, circular form cycles, fragmentation mirrors chaos.",
            commonErrors: ["Analysing structure without linking to theme."],
          },
        },
        {
          id: "cie-ol-fl-psa-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The volta is most powerful when it:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Contrasts sharply with the earlier tone" },
              { id: "b", text: "Repeats the opening" },
              { id: "c", text: "Ends the poem" },
              { id: "d", text: "Is hidden completely" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Volta power",
                statement:
                  "Sharp contrast maximises the turn's dramatic effect.",
              },
            ],
            steps: [
              {
                reasoning: "Sharp contrast = powerful volta.",
                working: "contrast",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Contrasts sharply with the earlier tone",
            commonErrors: ["Missing subtle or abrupt turns."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cie-ol-fl-poetry-notes-2",
      title: "Poetry interpretation — revision notes",
      summary: "Meaning, tone, mood, structure.",
      sections: [
        {
          heading: "Interpretation",
          body: "Literal→deeper meaning. Tone=speaker's attitude; mood=reader's feeling. Structure: stanza breaks, line length, volta create progression and emphasis.",
        },
      ],
    },
  ],
};

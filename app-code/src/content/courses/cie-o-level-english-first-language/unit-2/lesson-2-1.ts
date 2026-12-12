import type { Lesson } from "../../../types.ts";

export const lesson121: Lesson = {
  id: "cie-ol-fl-lesson-2-1",
  code: "2-1",
  title: "Poetry: form and structure",
  goal: "I CAN analyse poetic form, structure and sound.",
  standards: ["1119 Reading: poetry"],
  vocabulary: [
    { term: "Stanza", definition: "Group of lines in a poem." },
    { term: "Rhyme scheme", definition: "Pattern of rhymes — ABAB etc." },
    {
      term: "Meter",
      definition: "Rhythmic pattern of stressed/unstressed syllables.",
    },
    { term: "Free verse", definition: "Poem without regular rhyme/meter." },
    { term: "Sonnet", definition: "14-line poem with fixed structure." },
    { term: "Volta", definition: "Turn/shift in a poem's argument." },
  ],
  concepts: [
    {
      id: "cie-ol-fl-poetry-form",
      title: "Poetic form and structure",
      skill: "Analyse rhyme, meter, stanza and poetic forms.",
      lesson: {
        sections: [
          {
            heading: "Structure elements",
            body: "Stanzas, line length, rhyme scheme, meter — all shape meaning. Enjambment (running lines) vs end-stopped lines.",
          },
          {
            heading: "Traditional forms",
            body: "Sonnet (14 lines, often volta), ballad (narrative song), haiku (5-7-5), villanelle (repeating refrains).",
          },
          {
            heading: "Free verse",
            body: "No regular rhyme/meter — freedom allows organic expression but still uses rhythm, imagery, line breaks deliberately.",
          },
        ],
        keyFormulas: [
          {
            name: "Poetic form",
            statement: "Stanza+rhyme+meter+form=create structure and meaning.",
          },
        ],
        workedExample: {
          problem: "Why might a poet use irregular line lengths?",
          solution:
            "To mirror natural speech, create emphasis on key lines, or reflect emotional chaos.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-pf-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'enjambment'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sentence continues across lines" },
              { id: "b", text: "End of stanza" },
              { id: "c", text: "Poem title" },
              { id: "d", text: "Rhyme pattern" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Enjambment",
                statement:
                  "Sentence continues without pause across line breaks.",
              },
            ],
            steps: [
              {
                reasoning: "Enjambment = run-on lines.",
                working: "run-on",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Sentence continues across lines",
            commonErrors: ["Choosing (b) — that's stanza break."],
          },
        },
        {
          id: "cie-ol-fl-pf-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does rhyme scheme affect a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Rhyme scheme",
                statement:
                  "Creates musicality, links ideas, signals structure.",
              },
            ],
            steps: [
              {
                reasoning: "Creates musicality and links ideas.",
                working: "musicality",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Creates musicality, links ideas, signals structure.",
            commonErrors: ["Thinking rhyme is only decorative."],
          },
        },
        {
          id: "cie-ol-fl-pf-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why do poets use fixed forms like sonnets?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Fixed forms",
                statement:
                  "Constraints create focus; tradition carries meaning; volta provides structure.",
              },
            ],
            steps: [
              {
                reasoning: "Constraints force concision and focus.",
                working: "constraints",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Tradition adds weight — sonnet expectations.",
                working: "tradition",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Volta provides dramatic turn/structure.",
                working: "volta",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Reasons explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Constraints+tradition+volta structure=create focused meaning.",
            commonErrors: ["Thinking forms are arbitrary."],
          },
        },
        {
          id: "cie-ol-fl-pf-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Poetic form analysis.",
          parts: [
            { label: "a", prompt: "Define enjambment.", marks: 1 },
            { label: "b", prompt: "Rhyme scheme effects?", marks: 2 },
            { label: "c", prompt: "Why fixed forms?", marks: 3 },
            { label: "d", prompt: "Free verse characteristics?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Poetic form",
                statement: "Enjambment, rhyme, fixed forms, free verse.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sentence continues across lines.",
                working: "enjambment",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Musicality, links ideas, structure.",
                working: "rhyme",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Constraints, tradition, volta.",
                working: "forms",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Multiple reasons.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "c", reasoning: "Accurate.", marks: 1, markCode: "AO3" },
              {
                part: "d",
                reasoning:
                  "No regular rhyme/meter; deliberate rhythm, imagery, line breaks.",
                working: "free",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple features.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) run-on lines (b) musicality+links (c) constraints+tradition+volta (d) no rhyme/meter",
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
                descriptor: "Reasons clear.",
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
                descriptor: "Features clear.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: ["Free verse = no craft — still deliberate."],
          },
        },
        {
          id: "cie-ol-fl-pf-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'stanza' is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A single word" },
              { id: "b", text: "A grouped set of lines in a poem" },
              { id: "c", text: "The poem's title" },
              { id: "d", text: "A punctuation mark" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stanza",
                statement: "A grouped set of lines, often with a pattern.",
              },
            ],
            steps: [
              {
                reasoning: "Stanza = group of lines.",
                working: "group",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** A grouped set of lines in a poem",
            commonErrors: ["Confusing stanza with a single line."],
          },
        },
        {
          id: "cie-ol-fl-pf-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is 'meter' in poetry?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Meter",
                statement:
                  "The rhythmic pattern of stressed and unstressed syllables.",
              },
            ],
            steps: [
              {
                reasoning: "Meter = pattern of stressed/unstressed syllables.",
                working: "pattern",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It creates the poem's underlying beat or rhythm.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Meter is the rhythmic pattern of stressed and unstressed syllables.",
            commonErrors: ["Confusing meter with rhyme."],
          },
        },
        {
          id: "cie-ol-fl-pf-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does an end-stopped line differ from an enjambed line?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "End-stopped vs enjambed",
                statement:
                  "End-stopped lines complete a thought; enjambed lines run on.",
              },
            ],
            steps: [
              {
                reasoning:
                  "End-stopped = pause at line end; enjambment = continuation.",
                working: "pause vs flow",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each creates different pacing and emphasis.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "End-stopped lines pause; enjambed lines flow on — controlling pace and emphasis.",
            commonErrors: ["Treating all line breaks as equal pauses."],
          },
        },
        {
          id: "cie-ol-fl-pf-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does a sonnet's volta structure its argument?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Volta in sonnet",
                statement:
                  "The volta marks a turn from problem/setup to resolution or counter-argument.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Early lines typically establish a question or tension.",
                working: "setup",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The volta turns the argument — often introduced by 'but' or 'yet'.",
                working: "turn",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Final lines deliver resolution, insight or surprise.",
                working: "resolution",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Structure explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The volta turns the sonnet from problem to resolution, structuring a dramatic argument.",
            commonErrors: ["Ignoring the volta's structural role."],
          },
        },
        {
          id: "cie-ol-fl-pf-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'Free verse' means:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Poetry with perfect rhyme" },
              { id: "b", text: "A fixed 14-line form" },
              { id: "c", text: "Poetry without regular rhyme or meter" },
              { id: "d", text: "Prose written as verse" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Free verse",
                statement: "Poetry lacking regular rhyme scheme and meter.",
              },
            ],
            steps: [
              {
                reasoning: "Free verse = no fixed rhyme/meter.",
                working: "free",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Poetry without regular rhyme or meter",
            commonErrors: [
              "Thinking free verse means no craft — it still uses rhythm deliberately.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pf-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does an ABAB rhyme scheme affect a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "ABAB rhyme",
                statement:
                  "Alternating rhyme creates a predictable musical pattern.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alternating rhyme gives a steady, song-like quality.",
                working: "steady",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It can create expectation or lull the reader before a break.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "ABAB creates a steady musical pattern that can lull or set up contrast.",
            commonErrors: ["Describing the pattern without its effect."],
          },
        },
        {
          id: "cie-ol-fl-pf-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "A traditional haiku is structured around:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Fourteen lines" },
              { id: "b", text: "A volta" },
              { id: "c", text: "No line limits" },
              { id: "d", text: "A 5-7-5 syllable pattern" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Haiku",
                statement: "Japanese form of three lines with 5-7-5 syllables.",
              },
            ],
            steps: [
              {
                reasoning: "Haiku = 5-7-5 syllables.",
                working: "5-7-5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A 5-7-5 syllable pattern",
            commonErrors: ["Confusing haiku with sonnet or free verse."],
          },
        },
        {
          id: "cie-ol-fl-pf-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why might a poet vary stanza lengths within a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Stanza variation",
                statement:
                  "Changing stanza lengths signals shifts in focus or development.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Longer stanzas develop ideas; shorter ones punctuate or emphasise.",
                working: "develop",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Variation prevents monotony and mirrors emotional shifts.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Varying stanza lengths signals shifts in focus and mirrors the poem's emotional development.",
            commonErrors: ["Treating stanza length as purely decorative."],
          },
        },
        {
          id: "cie-ol-fl-pf-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How does a fixed form both constrain and liberate a poet?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Constraint and freedom",
                statement:
                  "Rules limit options but force creative concentration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fixed rules restrict choices, forcing concision and focus.",
                working: "focus",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Within constraints the poet finds inventive solutions.",
                working: "inventive",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Tradition also lends the poem cultural resonance.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Fixed forms constrain choices but force focus and invention, while tradition adds resonance.",
            commonErrors: ["Seeing fixed form as purely limiting."],
          },
        },
        {
          id: "cie-ol-fl-pf-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'ballad' is traditionally:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A 14-line love poem" },
              { id: "b", text: "A three-line nature poem" },
              { id: "c", text: "Free verse" },
              { id: "d", text: "A narrative poem often meant to be sung" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Ballad",
                statement: "Narrative poem, often in song-like form.",
              },
            ],
            steps: [
              {
                reasoning: "Ballad = narrative song-poem.",
                working: "narrative",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A narrative poem often meant to be sung",
            commonErrors: ["Confusing ballad with sonnet."],
          },
        },
        {
          id: "cie-ol-fl-pf-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can the choice of poetic form reflect a poem's subject?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Form-subject link",
                statement: "Form often mirrors or comments on content.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A sonnet's volta can enact a shift in the speaker's view.",
                working: "volta",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Free verse may suit chaotic or modern subjects.",
                working: "free",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Formal constraints can mirror societal order or restriction.",
                working: "order",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Form often mirrors subject — volta enacts change, free verse suits chaos, constraints mirror order.",
            commonErrors: ["Describing form without linking it to meaning."],
          },
        },
        {
          id: "cie-ol-fl-pf-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 'villanelle' is characterised by:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Five-line stanzas only" },
              { id: "b", text: "Repeating refrains and a fixed rhyme scheme" },
              { id: "c", text: "Spoken-word rhythm" },
              { id: "d", text: "No set structure" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Villanelle",
                statement:
                  "Fixed form with repeating refrains (e.g. 'Do not go gentle').",
              },
            ],
            steps: [
              {
                reasoning: "Villanelle = refrains + fixed rhyme.",
                working: "refrain",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Repeating refrains and a fixed rhyme scheme",
            commonErrors: ["Confusing villanelle with free verse."],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-poetry-sound",
      title: "Sound devices in poetry",
      skill: "Identify and analyse sound techniques.",
      lesson: {
        sections: [
          {
            heading: "Alliteration and assonance",
            body: "Alliteration: repeated initial consonants ('slippery snake'). Assonance: repeated vowel sounds ('rain in Spain').",
          },
          {
            heading: "Onomatopoeia and consonance",
            body: "Onomatopoeia: words sounding like their meaning ('buzz', 'crash'). Consonance: repeated consonant sounds within words.",
          },
          {
            heading: "Effect of sound",
            body: "Sound creates music, mood, emphasis. Harsh sounds (k, t) for anger; soft sounds (s, l) for calm.",
          },
        ],
        keyFormulas: [
          {
            name: "Sound devices",
            statement:
              "Alliteration+assonance+onomatopoeia+consonance=create music/mood.",
          },
        ],
        workedExample: {
          problem: "'The fair breeze blew' — technique?",
          solution:
            "Alliteration (f/b) + assonance (ee sound) — creates light, pleasant musicality.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-ps-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'assonance'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sound words" },
              { id: "b", text: "Repeated vowel sounds" },
              { id: "c", text: "Repeated initial consonants" },
              { id: "d", text: "Rhyme scheme" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assonance",
                statement: "Repeated vowel sounds within words.",
              },
            ],
            steps: [
              {
                reasoning: "Assonance = vowel sounds.",
                working: "vowel",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Repeated vowel sounds",
            commonErrors: ["Choosing (b) — that's alliteration."],
          },
        },
        {
          id: "cie-ol-fl-ps-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is 'onomatopoeia'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Onomatopoeia",
                statement: "Words that sound like their meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Word sounds like meaning.",
                working: "sounds",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Words sounding like their meaning — 'buzz', 'crash'.",
            commonErrors: ["Confusing with alliteration."],
          },
        },
        {
          id: "cie-ol-fl-ps-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does sound create mood in poetry?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sound-mood",
                statement:
                  "Harsh sounds=anger/tension; soft sounds=calm/peace.",
              },
            ],
            steps: [
              {
                reasoning: "Harsh consonants (k,t,g) create tension.",
                working: "harsh",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Soft sounds (s,l,m) create calm.",
                working: "soft",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Rhythm/pacing affects mood.",
                working: "rhythm",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Harsh sounds=tension; soft sounds=calm; rhythm affects mood.",
            commonErrors: ["Identifying sound without linking to mood."],
          },
        },
        {
          id: "cie-ol-fl-ps-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Sound device analysis.",
          parts: [
            { label: "a", prompt: "Define assonance.", marks: 1 },
            { label: "b", prompt: "Define onomatopoeia.", marks: 1 },
            { label: "c", prompt: "How sound creates mood?", marks: 3 },
            { label: "d", prompt: "Name sound devices.", marks: 4 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sound",
                statement: "Assonance, onomatopoeia, mood, devices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Repeated vowel sounds.",
                working: "assonance",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Words sounding like meaning.",
                working: "onomatopoeia",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Harsh=tension, soft=calm, rhythm affects mood.",
                working: "mood",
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
                reasoning: "Alliteration, assonance, onomatopoeia, consonance.",
                working: "devices",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "d",
                reasoning: "Multiple valid.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "d", reasoning: "All four.", marks: 1, markCode: "AO2" },
              { part: "d", reasoning: "Clear.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "(a) vowel sounds (b) sound-meaning (c) harsh/soft/rhythm (d) alliteration/assonance/ono/consonance",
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
                marks: "3-4",
                descriptor: "All devices.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Some.",
                part: "d",
              },
            ],
            commonErrors: ["Confusing alliteration and assonance."],
          },
        },
        {
          id: "cie-ol-fl-ps-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Alliteration is:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repetition of vowel sounds" },
              { id: "b", text: "Words sounding like their meaning" },
              { id: "c", text: "End-of-line rhymes" },
              { id: "d", text: "Repetition of initial consonant sounds" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Alliteration",
                statement: "Repeated initial consonant sounds.",
              },
            ],
            steps: [
              {
                reasoning: "Alliteration = initial consonants.",
                working: "consonant",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Repetition of initial consonant sounds",
            commonErrors: ["Choosing (b) — that is assonance."],
          },
        },
        {
          id: "cie-ol-fl-ps-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give an example of onomatopoeia and explain its effect.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Onomatopoeia effect",
                statement:
                  "Sound-imitating words make scenes audible and immediate.",
              },
            ],
            steps: [
              {
                reasoning: "E.g. 'buzz', 'crash' imitate the sound described.",
                working: "imitate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Creates vividness and immerses the reader in the scene.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Onomatopoeia like 'buzz' imitates sound, making scenes vivid and immersive.",
            commonErrors: ["Identifying the word without explaining effect."],
          },
        },
        {
          id: "cie-ol-fl-ps-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does consonance differ from alliteration?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Consonance vs alliteration",
                statement:
                  "Consonance repeats consonant sounds anywhere; alliteration repeats them at word starts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Alliteration = initial consonants; consonance = internal/final consonants.",
                working: "position",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Both create musical texture but at different positions.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Alliteration repeats initial consonants; consonance repeats consonant sounds within or at word ends.",
            commonErrors: ["Treating the two as identical."],
          },
        },
        {
          id: "cie-ol-fl-ps-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can sound devices reinforce a poem's theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sound-theme link",
                statement:
                  "Sound qualities can echo the poem's subject and emotions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Harsh sounds can mirror conflict; soft sounds can mirror peace.",
                working: "mirror",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Sound patterns can imitate the subject — e.g. ticking for time.",
                working: "imitate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Recurring sound motifs can reinforce key ideas.",
                working: "motif",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Sound qualities and patterns can mirror or imitate the subject, reinforcing the poem's theme.",
            commonErrors: [
              "Identifying sound devices without linking to theme.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ps-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Assonance involves:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repeated initial consonants" },
              { id: "b", text: "Sound-imitating words" },
              { id: "c", text: "End rhymes only" },
              { id: "d", text: "Repeated vowel sounds" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Assonance",
                statement: "Repeated vowel sounds within words.",
              },
            ],
            steps: [
              {
                reasoning: "Assonance = vowel sounds.",
                working: "vowel",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Repeated vowel sounds",
            commonErrors: ["Confusing with alliteration."],
          },
        },
        {
          id: "cie-ol-fl-ps-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why might a poet choose harsh consonant sounds?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Harsh sounds",
                statement: "Sounds like k, t, g create tension or aggression.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Harsh consonants produce sharp, percussive effects.",
                working: "sharp",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "They can mirror anger, violence or urgency.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Harsh consonants create percussive tension that can mirror anger, violence or urgency.",
            commonErrors: ["Not linking sound quality to mood."],
          },
        },
        {
          id: "cie-ol-fl-ps-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Slippery snake slides slowly' demonstrates:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Onomatopoeia" },
              { id: "b", text: "Hyperbole" },
              { id: "c", text: "Metaphor" },
              { id: "d", text: "Alliteration" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Alliteration",
                statement: "Repeated initial consonant sounds.",
              },
            ],
            steps: [
              {
                reasoning: "Repeated 's' sounds = alliteration.",
                working: "s-sound",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Alliteration",
            commonErrors: ["Choosing (b) — no sound-imitating words are used."],
          },
        },
        {
          id: "cie-ol-fl-ps-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does the rhythm of a poem affect the reader's experience?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Rhythm",
                statement:
                  "Rhythm controls pace and can create calm, urgency or excitement.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Regular rhythm soothes; irregular rhythm unsettles or excites.",
                working: "pace",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Rhythm can mirror the poem's subject or emotional arc.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Rhythm controls pace — regular soothes, irregular excites — often mirroring the subject.",
            commonErrors: [
              "Describing rhythm without its effect on the reader.",
            ],
          },
        },
        {
          id: "cie-ol-fl-ps-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can a poet use sound to mimic a subject?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sound imitation",
                statement: "Sound patterns can enact what they describe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Onomatopoeia directly imitates sounds like 'buzz' or 'hiss'.",
                working: "ono",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Consonant clusters can mimic harshness; sibilance can mimic whispering or snakes.",
                working: "clusters",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Rhythm can imitate motion — galloping, ticking, rushing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Onomatopoeia, consonant choice and rhythm can all mimic sounds, textures and movements.",
            commonErrors: ["Listing devices without explaining the imitation."],
          },
        },
        {
          id: "cie-ol-fl-ps-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Soft sounds such as 's' and 'l' often create a feeling of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Speed" },
              { id: "b", text: "Chaos" },
              { id: "c", text: "Violence" },
              { id: "d", text: "Calm or serenity" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Soft sounds",
                statement:
                  "Sibilants and liquids create gentle, soothing effects.",
              },
            ],
            steps: [
              {
                reasoning: "Soft sounds = calm.",
                working: "calm",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Calm or serenity",
            commonErrors: ["Confusing with harsh consonant effects."],
          },
        },
        {
          id: "cie-ol-fl-ps-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do sound devices interact with imagery to create mood?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sound-imagery mood",
                statement:
                  "What is described and how it sounds reinforce each other.",
              },
            ],
            steps: [
              {
                reasoning: "Imagery supplies the visual/emotional content.",
                working: "imagery",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Sound reinforces the imagery's emotional quality.",
                working: "sound",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Together they create a unified mood greater than either alone.",
                working: "unified",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Interaction explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Sound reinforces the emotional quality of imagery, creating a unified mood.",
            commonErrors: ["Analysing sound and imagery in isolation."],
          },
        },
        {
          id: "cie-ol-fl-ps-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The line 'crash, bang, wallop' primarily uses:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Enjambment" },
              { id: "b", text: "Personification" },
              { id: "c", text: "Assonance" },
              { id: "d", text: "Onomatopoeia" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Onomatopoeia",
                statement: "Words imitating the sounds they describe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Crash', 'bang', 'wallop' imitate sounds — onomatopoeia.",
                working: "imitate",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Onomatopoeia",
            commonErrors: [
              "Choosing (b) — the key feature is sound imitation.",
            ],
          },
        },
      ],
    },
    {
      id: "cie-ol-fl-poetry-imagery",
      title: "Imagery and symbolism in poetry",
      skill: "Analyse poetic imagery and deeper meaning.",
      lesson: {
        sections: [
          {
            heading: "Sensory imagery",
            body: "Visual, auditory, tactile, olfactory, gustatory — poems create vivid mental pictures through senses.",
          },
          {
            heading: "Figurative language",
            body: "Simile (like/as), metaphor (direct comparison), personification (human qualities), hyperbole (exaggeration).",
          },
          {
            heading: "Symbolism",
            body: "Recurring images carry meaning — dove=peace, rose=love, journey=self-discovery. Interpretation depends on context.",
          },
        ],
        keyFormulas: [
          {
            name: "Poetic imagery",
            statement: "Sensory+figurative+symbolic=create layered meaning.",
          },
        ],
        workedExample: {
          problem: "'Hope is the thing with feathers' — technique?",
          solution:
            "Metaphor — hope compared to bird; personification — 'perches', 'sings'. Suggests hope is fragile but persistent.",
        },
      },
      questions: [
        {
          id: "cie-ol-fl-pi-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'personification' in poetry?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sound repetition" },
              { id: "b", text: "Exaggeration" },
              { id: "c", text: "Comparing with 'like'" },
              { id: "d", text: "Giving human qualities to non-human" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Personification",
                statement: "Non-human given human qualities/actions.",
              },
            ],
            steps: [
              {
                reasoning: "Personification = human qualities.",
                working: "human",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Giving human qualities to non-human",
            commonErrors: ["Choosing (b) — that's simile."],
          },
        },
        {
          id: "cie-ol-fl-pi-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does metaphor differ from simile?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Metaphor vs simile",
                statement: "Metaphor=direct; simile=like/as comparison.",
              },
            ],
            steps: [
              {
                reasoning: "Metaphor states directly; simile uses like/as.",
                working: "direct vs like",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Metaphor=direct comparison; simile=like/as.",
            commonErrors: ["Confusing the two."],
          },
        },
        {
          id: "cie-ol-fl-pi-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How does imagery create meaning in poetry?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Poetic imagery",
                statement:
                  "Sensory images create emotional response and symbolic meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Sensory images create mental pictures.",
                working: "pictures",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Images carry emotional associations.",
                working: "emotional",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Recurring images become symbolic.",
                working: "symbolic",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Pictures+emotional associations+symbolism=create meaning.",
            commonErrors: ["Describing images without analysing effect."],
          },
        },
        {
          id: "cie-ol-fl-pi-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Poetic imagery analysis.",
          parts: [
            { label: "a", prompt: "Define personification.", marks: 1 },
            { label: "b", prompt: "Metaphor vs simile?", marks: 2 },
            { label: "c", prompt: "How imagery creates meaning?", marks: 3 },
            { label: "d", prompt: "Name figurative devices.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Imagery",
                statement:
                  "Personification, metaphor/simile, meaning, devices.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Human qualities to non-human.",
                working: "personification",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Metaphor=direct; simile=like/as.",
                working: "comparison",
                marks: 1,
                markCode: "AO1",
              },
              { part: "b", reasoning: "Correct.", marks: 1, markCode: "AO3" },
              {
                part: "c",
                reasoning: "Pictures, emotions, symbolism.",
                working: "imagery",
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
                reasoning: "Simile, metaphor, personification, hyperbole.",
                working: "devices",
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
              "(a) human qualities (b) direct vs like (c) pictures+emotions+symbolism (d) figurative devices",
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
                descriptor: "Meaning clear.",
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
                descriptor: "Devices listed.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Few.", part: "d" },
            ],
            commonErrors: ["Imagery without symbolic interpretation."],
          },
        },
        {
          id: "cie-ol-fl-pi-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A simile compares two things using:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Direct equation" },
              { id: "b", text: "Sound repetition" },
              { id: "c", text: "'like' or 'as'" },
              { id: "d", text: "Exaggeration" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Simile",
                statement: "Comparison using 'like' or 'as'.",
              },
            ],
            steps: [
              {
                reasoning: "Simile = like/as.",
                working: "like/as",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** 'like' or 'as'",
            commonErrors: ["Confusing simile with metaphor."],
          },
        },
        {
          id: "cie-ol-fl-pi-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is hyperbole and why might a poet use it?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hyperbole",
                statement: "Deliberate exaggeration for emphasis or effect.",
              },
            ],
            steps: [
              {
                reasoning: "Hyperbole exaggerates beyond literal truth.",
                working: "exaggerate",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Emphasises intensity of feeling or scale of experience.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Hyperbole is deliberate exaggeration used to emphasise intensity.",
            commonErrors: ["Reading hyperbole literally."],
          },
        },
        {
          id: "cie-ol-fl-pi-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does visual imagery differ from auditory imagery?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Imagery senses",
                statement:
                  "Different senses create different kinds of mental experience.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Visual imagery creates mental pictures; auditory creates sounds.",
                working: "senses",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Each evokes different emotional responses in the reader.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Visual imagery creates pictures; auditory imagery creates sounds — different sensory experiences.",
            commonErrors: ["Treating all imagery as visual only."],
          },
        },
        {
          id: "cie-ol-fl-pi-q8",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How can personification reveal a speaker's attitude?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Personification attitude",
                statement:
                  "How non-human things are described reveals the speaker's feelings toward them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Positive human qualities suggest affection or admiration.",
                working: "positive",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Negative qualities suggest fear, anger or contempt.",
                working: "negative",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The choice of human attributes mirrors the speaker's inner state.",
                working: "mirror",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Link explained.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The human qualities attributed reveal the speaker's attitude — affection, fear or contempt.",
            commonErrors: [
              "Identifying personification without reading attitude into it.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi-q9",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A metaphor states:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One thing IS another — a direct comparison" },
              { id: "b", text: "A sound pattern" },
              { id: "c", text: "A comparison using 'like'" },
              { id: "d", text: "An exaggeration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Metaphor",
                statement: "Direct comparison — one thing stated as another.",
              },
            ],
            steps: [
              {
                reasoning: "Metaphor = direct equation.",
                working: "direct",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** One thing IS another — a direct comparison",
            commonErrors: ["Confusing with simile."],
          },
        },
        {
          id: "cie-ol-fl-pi-q10",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is context needed to interpret symbolism in a poem?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Symbol context",
                statement:
                  "Symbolic meaning is fixed by the poem's own imagery and setting.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Symbols carry conventional meanings but context determines which applies.",
                working: "conventional",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The poem's surrounding images establish what a symbol signifies here.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Context determines which conventional meaning a symbol carries within the poem.",
            commonErrors: [
              "Assigning a fixed meaning to a symbol regardless of context.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "'Life is a journey' is an example of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Metaphor" },
              { id: "b", text: "Onomatopoeia" },
              { id: "c", text: "Simile" },
              { id: "d", text: "Alliteration" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Metaphor",
                statement: "Direct comparison without 'like' or 'as'.",
              },
            ],
            steps: [
              {
                reasoning: "Life stated as journey — direct metaphor.",
                working: "direct",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Metaphor",
            commonErrors: ["Choosing (b) — no 'like' or 'as' present."],
          },
        },
        {
          id: "cie-ol-fl-pi-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can olfactory imagery create emotional response?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Olfactory imagery",
                statement: "Smell strongly triggers memory and emotion.",
              },
            ],
            steps: [
              {
                reasoning: "Smells are closely linked to memory and emotion.",
                working: "memory",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A familiar or foreign smell can evoke nostalgia or unease.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Smell triggers memory and emotion — familiar smells evoke nostalgia, others unease.",
            commonErrors: [
              "Describing the smell without its emotional effect.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "How can a single image carry multiple layers of meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Layered imagery",
                statement:
                  "One image can be literal, symbolic and emotional simultaneously.",
              },
            ],
            steps: [
              {
                reasoning: "The image has a literal sensory presence.",
                working: "literal",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It can also symbolise an abstract idea.",
                working: "symbolic",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "And carry emotional associations for the reader.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "An image can be literal, symbolic and emotional at once — creating layered meaning.",
            commonErrors: ["Explaining only one level of an image's meaning."],
          },
        },
        {
          id: "cie-ol-fl-pi-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Gustatory imagery appeals to the sense of:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Taste" },
              { id: "b", text: "Touch" },
              { id: "c", text: "Smell" },
              { id: "d", text: "Hearing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Gustatory imagery",
                statement: "Description appealing to taste.",
              },
            ],
            steps: [
              {
                reasoning: "Gustatory = taste.",
                working: "taste",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Taste",
            commonErrors: ["Confusing with olfactory (smell)."],
          },
        },
        {
          id: "cie-ol-fl-pi-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "How do figurative devices work together to develop a theme?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Figurative theme",
                statement:
                  "Different devices reinforce and extend a central idea.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Metaphors state the theme's core comparison directly.",
                working: "metaphor",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Imagery makes the theme vivid and sensory.",
                working: "imagery",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Personification and symbolism extend the theme to wider meaning.",
                working: "extend",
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
              "Figurative devices reinforce each other — metaphor states, imagery vividises, symbolism extends the theme.",
            commonErrors: [
              "Analysing devices separately without showing combined effect.",
            ],
          },
        },
        {
          id: "cie-ol-fl-pi-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Recurring symbols are powerful because they:",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Replace the need for imagery" },
              { id: "b", text: "Create patterns that reinforce meaning" },
              { id: "c", text: "Are always literal" },
              { id: "d", text: "Make poems longer" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Recurring symbols",
                statement:
                  "Repeated symbols build patterns that accumulate meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Recurring symbols = reinforcing patterns.",
                working: "patterns",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Create patterns that reinforce meaning",
            commonErrors: ["Thinking symbols appear only once."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cie-ol-fl-poetry-notes-1",
      title: "Poetry — revision notes",
      summary: "Form, sound, imagery in poetry.",
      sections: [
        {
          heading: "Poetry",
          body: "Form: stanza, rhyme, meter, enjambment, volta, sonnet/free verse. Sound: alliteration, assonance, onomatopoeia. Imagery: sensory, figurative (simile/metaphor/personification), symbolic.",
        },
      ],
    },
  ],
};

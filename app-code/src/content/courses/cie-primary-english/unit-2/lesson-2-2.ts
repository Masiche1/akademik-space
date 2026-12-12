import type { Lesson } from "../../../types.ts";

export const lesson22: Lesson = {
  id: "cipe-u2-lesson-2-2",
  code: "2-2",
  title: "Stage 5 — Narrative and Descriptive Writing",
  goal: "I CAN write a short narrative with description and dialogue.",
  standards: [
    "Cambridge Primary English 0058 Stage 5: writing",
    "Cambridge Primary English 0058 framework substrands: 5Wc, 5Ws, 5Wv",
  ],
  stage: 5,
  vocabulary: [
    {
      term: "Narrative",
      definition: "A story with a beginning, middle and end.",
    },
    {
      term: "Dialogue",
      definition: "Speech between characters, shown in inverted commas.",
    },
    {
      term: "Adverb",
      definition:
        "A word that describes how an action happens, often ending in -ly.",
    },
    { term: "Setting", definition: "Where and when the story happens." },
    {
      term: "Cliffhanger",
      definition:
        "A moment that makes the reader want to know what happens next.",
    },
  ],
  concepts: [
    {
      id: "cipe-u2-s5-narrative",
      title: "Writing narratives",
      skill: "Plan and write short narratives at Stage 5 level.",
      lesson: {
        sections: [
          {
            heading: "Story structure",
            body: "A narrative needs a beginning (introduce characters and setting), a middle (the problem and events), and an end (the resolution).",
          },
          {
            heading: "Dialogue",
            body: "Use inverted commas for speech: 'Come here,' said Tom. Each new speaker starts a new line or paragraph.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Plan a narrative about finding a lost cat.",
          solution:
            "Beginning: character hears about the lost cat. Middle: searches and finds clues. End: returns the cat to its owner.",
        },
      },
      questions: [
        {
          id: "cipe-u2-s5-na-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are the three parts of a narrative?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Title, middle, end" },
              { id: "b", text: "Characters, setting, title" },
              { id: "c", text: "Beginning, middle, end" },
              { id: "d", text: "Start, problem, title" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Narrative structure",
                statement: "Beginning, middle and end.",
              },
            ],
            steps: [
              {
                reasoning: "Every story has a beginning, middle and end.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Beginning, middle, end",
          },
        },
        {
          id: "cipe-u2-s5-na-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence uses dialogue correctly?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: '"Come here," said Tom.' },
              { id: "b", text: "Come here said Tom." },
              { id: "c", text: "Come here. said Tom." },
              { id: "d", text: '"Come here said Tom."' },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue punctuation",
                statement: "Speech goes in inverted commas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Speech needs inverted commas and a comma before the reporting clause.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: '"Come here," said Tom.',
          },
        },
        {
          id: "cipe-u2-s5-na-q3",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write the opening sentence of a story about a mysterious letter.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Narrative opening",
                statement: "Hook the reader with character or setting.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence introduces a character or setting.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It hints at mystery or interest.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Capital letter and full stop correct.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "One engaging opening sentence",
          },
        },
        {
          id: "cipe-u2-s5-na-q4",
          difficulty: "core",
          totalMarks: 5,
          stem: "Write two sentences of dialogue between two characters meeting for the first time.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Dialogue writing",
                statement: "Use inverted commas and new speakers on new lines.",
              },
            ],
            steps: [
              {
                reasoning: "Speech is in inverted commas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each speaker has a different line.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation inside and outside quotes is correct.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The dialogue sounds natural.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "Two lines of dialogue",
          },
        },
        {
          id: "cipe-u2-s5-na-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is 'dialogue' in a story?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The words characters say to each other" },
              { id: "b", text: "The description of the setting" },
              { id: "c", text: "The title page" },
              { id: "d", text: "The list of characters" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Dialogue",
                statement: "Speech between characters.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Dialogue is what characters say, shown in inverted commas.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "The words characters say",
          },
        },
        {
          id: "cipe-u2-s5-na-q6",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many parts does a narrative have: beginning, middle and end? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Narrative structure",
                statement: "Beginning, middle, end.",
              },
            ],
            steps: [
              { reasoning: "Three parts.", marks: 1, markCode: "AO2" },
              { reasoning: "Answer: 3.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cipe-u2-s5-na-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many sentences are in this story opening: 'It was a dark night. A strange noise came from the garden.'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sentence counting",
                statement: "Each full stop ends a sentence.",
              },
            ],
            steps: [
              {
                reasoning: "Two full stops = two sentences.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cipe-u2-s5-na-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best opening line for a mystery story?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A letter arrived with no name on it." },
              { id: "b", text: "I like pizza." },
              { id: "c", text: "The end." },
              { id: "d", text: "Once upon a time there was a boring day." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Narrative opening",
                statement: "Hook the reader with intrigue.",
              },
            ],
            steps: [
              {
                reasoning: "An unsigned letter creates mystery and interest.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "A letter arrived with no name on it.",
          },
        },
        {
          id: "cipe-u2-s5-na-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "When a new character starts speaking in dialogue, what should you do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Remove the inverted commas" },
              { id: "b", text: "Keep writing on the same line" },
              { id: "c", text: "Use a full stop inside the quotes only" },
              { id: "d", text: "Put their words on a new line or paragraph" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue punctuation",
                statement: "New speakers start new lines.",
              },
            ],
            steps: [
              {
                reasoning: "Each new speaker begins a new line or paragraph.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Put their words on a new line or paragraph",
          },
        },
        {
          id: "cipe-u2-s5-na-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write one line of dialogue spoken by a character who has just found a treasure map.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue",
                statement: "Speech in inverted commas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The line shows excitement or surprise about the map.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Inverted commas used correctly.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "e.g. 'Look! A treasure map!'",
          },
        },
        {
          id: "cipe-u2-s5-na-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the MIDDLE of a story about a girl who gets lost in a forest. Include the problem she faces.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Narrative middle",
                statement: "Events and problem.",
              },
            ],
            steps: [
              {
                reasoning: "The middle develops the problem (being lost).",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning:
                  "At least one event or attempt to solve it is described.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Complete sentences with correct punctuation.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'Lily could not find the path home. She heard a bird calling and followed its song deeper into the trees.'",
          },
        },
        {
          id: "cipe-u2-s5-na-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many lines of speech are there in this dialogue: \"'Hello,' said Ana. 'Hi,' said Ben.\"? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Dialogue counting",
                statement: "Each quoted speech is a line.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Ana speaks once and Ben speaks once = 2 lines of speech.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cipe-u2-s5-na-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why is it good to vary how your sentences start in a story?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is a spelling rule" },
              { id: "b", text: "It uses fewer words" },
              { id: "c", text: "It makes the writing boring" },
              { id: "d", text: "It keeps the reader interested" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Varied sentences",
                statement: "Different starters keep interest.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Varied sentence starters stop the writing feeling repetitive.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "It keeps the reader interested",
          },
        },
        {
          id: "cipe-u2-s5-na-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which sentence correctly punctuates dialogue?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: '"Sit down said the teacher."' },
              { id: "b", text: "Sit down said the teacher." },
              { id: "c", text: '"Sit down" said the teacher.' },
              { id: "d", text: '"Sit down," said the teacher.' },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue punctuation",
                statement: "Comma inside quotes before reporting clause.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The comma goes inside the inverted commas before 'said the teacher'.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: '"Sit down," said the teacher.',
          },
        },
        {
          id: "cipe-u2-s5-na-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Write a short narrative about discovering a hidden door. Include a beginning, a middle and an end.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Narrative writing",
                statement: "Structure plus description and punctuation.",
              },
            ],
            steps: [
              {
                reasoning: "Beginning introduces character and setting.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Middle contains the problem or events.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "End resolves the story.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Varied sentence starters used.",
                marks: 1,
                markCode: "AO4",
              },
              {
                reasoning: "Punctuation and spelling accurate.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. Beginning: a boy finds a door; Middle: he opens it and sees stairs; End: he explores the secret room.",
          },
        },
        {
          id: "cipe-u2-s5-na-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Add two lines of dialogue to this story moment: 'The two friends stood at the edge of the dark cave.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Adding dialogue",
                statement: "Speech fits the moment and is punctuated.",
              },
            ],
            steps: [
              {
                reasoning: "Two lines of dialogue written in inverted commas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The speech fits the tense situation.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "New speaker starts a new line.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. \"'Should we go in?' whispered Jo. 'Yes — together,' replied Max.\"",
          },
        },
      ],
    },
    {
      id: "cipe-u2-s5-description",
      title: "Descriptive writing",
      skill: "Use senses and varied sentences to describe at Stage 5 level.",
      lesson: {
        sections: [
          {
            heading: "The five senses",
            body: "Describe what you see, hear, smell, taste and touch. 'The air smelled of rain' uses smell. 'The soup was warm' uses touch/temperature.",
          },
          {
            heading: "Varied sentences",
            body: "Do not start every sentence the same way. Use different sentence lengths and sentence starters like 'Suddenly', 'Meanwhile' and 'At last'.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Describe a beach using two senses.",
          solution:
            "'The waves crashed loudly against the shore. The salty air filled my lungs.' — sound and smell.",
        },
      },
      questions: [
        {
          id: "cipe-u2-s5-de-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence uses the sense of sound?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The thunder crashed loudly." },
              { id: "b", text: "The flowers smelled sweet." },
              { id: "c", text: "The soup was hot." },
              { id: "d", text: "The blanket was soft." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sensory description",
                statement: "Use words for sight, sound, smell, taste, touch.",
              },
            ],
            steps: [
              {
                reasoning: "'Thunder crashed loudly' describes a sound.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "The thunder crashed loudly.",
          },
        },
        {
          id: "cipe-u2-s5-de-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write a sentence describing a rainy day using a describing word.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Descriptive writing",
                statement: "Use adjectives and senses.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence describes the weather.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It uses a describing word like grey, cold, wet.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "One descriptive sentence",
          },
        },
        {
          id: "cipe-u2-s5-de-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write a sentence describing what a crowded market smells and sounds like.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sensory description",
                statement: "Use smell and sound words.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence describes smells or sounds.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It uses specific words like 'spices', 'noise', 'voices'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "One sensory sentence",
          },
        },
        {
          id: "cipe-u2-s5-de-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write two sentences describing a forest using different senses.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sensory description",
                statement: "Two different senses used.",
              },
            ],
            steps: [
              {
                reasoning: "Each sentence uses a different sense.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Describing words are used effectively.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both sentences are complete and punctuated.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "Two sensory sentences",
          },
        },
        {
          id: "cipe-u2-s5-de-q5",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many senses can writers use to describe? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 5 }] },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Five senses",
                statement: "Sight, sound, smell, taste, touch.",
              },
            ],
            steps: [
              {
                reasoning: "There are five senses.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 5.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cipe-u2-s5-de-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sense does the sentence 'The soup was warm and tasty' mainly use?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Taste and touch" },
              { id: "b", text: "Sight" },
              { id: "c", text: "Hearing" },
              { id: "d", text: "Smell" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sensory description",
                statement: "Use words for the five senses.",
              },
            ],
            steps: [
              {
                reasoning: "'Warm' is touch/temperature; 'tasty' is taste.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Taste and touch",
          },
        },
        {
          id: "cipe-u2-s5-de-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence describes a smell?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The sunset was orange." },
              { id: "b", text: "The ice was cold." },
              { id: "c", text: "The bells rang loudly." },
              { id: "d", text: "The flowers smelled sweet." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sensory description",
                statement: "Smell words describe odours.",
              },
            ],
            steps: [
              {
                reasoning: "'Smelled sweet' describes a smell.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "The flowers smelled sweet.",
          },
        },
        {
          id: "cipe-u2-s5-de-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many adjectives (describing words) are in 'The cold, wet wind blew through the dark forest'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Spotting adjectives",
                statement: "Describing words tell what something is like.",
              },
            ],
            steps: [
              {
                reasoning: "'cold', 'wet' and 'dark' describe = 3.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cipe-u2-s5-de-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the most effective description?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The food smelled spicy and delicious." },
              { id: "b", text: "The food was nice." },
              { id: "c", text: "I ate food." },
              { id: "d", text: "Food is a thing." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Specific description",
                statement: "Precise sensory words are stronger.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Spicy and delicious' gives specific sensory detail.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "The food smelled spicy and delicious.",
          },
        },
        {
          id: "cipe-u2-s5-de-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write a sentence describing a sound you can hear right now (or imagine), e.g. rain, birds or a bell.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Sound description",
                statement: "Use sound words like crash, hum, chirp.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence describes a sound.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It uses a sound word or onomatopoeia.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "e.g. 'The rain tapped softly on the window.'",
          },
        },
        {
          id: "cipe-u2-s5-de-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why should writers vary the way they start sentences?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To use fewer describing words" },
              { id: "b", text: "To make the text longer" },
              { id: "c", text: "To keep the writing interesting and flowing" },
              { id: "d", text: "To make every sentence the same length" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Varied sentences",
                statement: "Different starters and lengths.",
              },
            ],
            steps: [
              {
                reasoning: "Varied sentences keep the reader engaged.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "To keep the writing interesting and flowing",
          },
        },
        {
          id: "cipe-u2-s5-de-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write two sentences describing a park using two different senses (e.g. sight and sound).",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sensory description",
                statement: "Use different senses effectively.",
              },
            ],
            steps: [
              {
                reasoning: "Two sentences describe the park.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each uses a different sense.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Describing words are specific and accurate.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'The park was full of bright green trees. Birds chirped loudly in the branches.'",
          },
        },
        {
          id: "cipe-u2-s5-de-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many sentences are in this description: 'The beach stretched for miles. Waves sparkled in the sun. The air smelled of salt.'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sentence counting",
                statement: "Each full stop ends a sentence.",
              },
            ],
            steps: [
              {
                reasoning: "Three full stops = three sentences.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cipe-u2-s5-de-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What does 'show, don't tell' mean in descriptive writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Say 'she was happy' instead of showing it" },
              { id: "b", text: "Write everything in capital letters" },
              { id: "c", text: "Never describe anything" },
              {
                id: "d",
                text: "Use actions and senses so the reader can picture it, e.g. 'she smiled and clapped'",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Show don't tell",
                statement: "Actions and senses beat direct statements.",
              },
            ],
            steps: [
              {
                reasoning: "Showing through actions and senses is more vivid.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Use actions and senses so the reader can picture it",
          },
        },
        {
          id: "cipe-u2-s5-de-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Write a short descriptive paragraph about your bedroom using at least three different senses.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Descriptive paragraph",
                statement: "Senses, varied sentences, punctuation.",
              },
            ],
            steps: [
              {
                reasoning: "At least three sentences describing the room.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning:
                  "Three different senses used (e.g. sight, smell, sound/touch).",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Sentence starters varied.",
                marks: 1,
                markCode: "AO4",
              },
              {
                reasoning: "Describing words are specific.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation and spelling accurate.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'My bedroom is small and cosy. The blue curtains smelled of washing powder. Outside, birds sang at dawn.'",
          },
        },
        {
          id: "cipe-u2-s5-de-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this dull sentence with sensory description: 'The garden was nice.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Improving description",
                statement: "Replace vague words with sensory detail.",
              },
            ],
            steps: [
              {
                reasoning: "'Nice' is replaced with specific sensory words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "At least one sense is used (sight, smell, sound, etc.).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The improved sentence is given in full.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'The garden was full of bright flowers that smelled sweet.'",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cipe-u2-s5-narr-notes",
      title: "Stage 5 narrative and description — revision notes",
      summary:
        "Story structure, dialogue, sensory description, varied sentences.",
      sections: [
        {
          heading: "Narratives",
          body: "Plan beginning, middle and end. Use dialogue in inverted commas. Vary your sentence starters.",
        },
        {
          heading: "Description",
          body: "Use all five senses. Be specific: 'the spicy smell of curry' is better than 'a nice smell'.",
        },
      ],
    },
  ],
};

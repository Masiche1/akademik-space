import type { Lesson } from "../../../types.ts";

export const lesson12: Lesson = {
  id: "oles-u1-lesson-1-2",
  code: "1-2",
  title: "Vocabulary in context and text structure",
  goal: "I CAN use context to understand new words and recognise how a text is organised.",
  standards: ["1120 Reading: vocabulary and structure"],
  vocabulary: [
    {
      term: "Context clues",
      definition: "Words around an unknown word that reveal its meaning.",
    },
    { term: "Synonym", definition: "A word with the same or similar meaning." },
    { term: "Antonym", definition: "A word with the opposite meaning." },
    {
      term: "Paragraph",
      definition: "A group of sentences developing one idea.",
    },
    {
      term: "Connective",
      definition:
        "A linking word such as 'however', 'therefore', 'for example'.",
    },
  ],
  concepts: [
    {
      id: "oles-u1-context",
      title: "Context clues",
      skill: "Deduce the meaning of unfamiliar words from surrounding text.",
      lesson: {
        sections: [
          {
            heading: "Types of clues",
            body: "Unknown words are usually explained by the sentence around them. Look for: a definition after a comma or dash, an example introduced by 'such as' or 'for example', a synonym or antonym nearby, or the general situation of the text.",
          },
          {
            heading: "What not to do",
            body: "Do not panic and do not translate word-by-word from your first language. The whole sentence usually carries the meaning. If a word appears several times, later sentences often clarify it.",
          },
        ],
        keyFormulas: [
          {
            name: "Context strategy",
            statement:
              "Read the whole sentence → find clues → test the guessed meaning in the sentence.",
          },
        ],
        workedExample: {
          problem:
            "'The arid desert received almost no rain for years.' What does 'arid' mean?",
          solution:
            "The clue 'no rain' tells us the desert is very dry. Arid means extremely dry.",
        },
      },
      questions: [
        {
          id: "oles-u1-ctx-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What are context clues?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Words in your own language" },
              { id: "b", text: "The first paragraph only" },
              { id: "c", text: "The title of the text" },
              {
                id: "d",
                text: "Surrounding words that help you understand an unknown word",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Context clues",
                statement: "Nearby words revealing meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Context = the words around the unknown word.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Surrounding words that reveal meaning",
          },
        },
        {
          id: "oles-u1-ctx-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "In 'The drought — a long period without rain — ruined the crops', how is 'drought' explained?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Definition clue",
                statement: "A phrase after a dash defines the word.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The dash introduces the definition: a long period without rain.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "So drought means a long period without rain.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Drought = a long period without rain, given by the appositive definition.",
          },
        },
        {
          id: "oles-u1-ctx-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain three types of context clue with an example of each.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Clue types",
                statement: "Definition, example, synonym/antonym, situation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Definition: 'Photosynthesis, the process by which plants make food, needs light.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Example: 'Some birds, such as eagles and hawks, are predators.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Synonym/antonym: 'Unlike her timid brother, Mina was bold.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All three clue types named with correct examples.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Definition, example and synonym/antonym clues, each illustrated.",
          },
        },
        {
          id: "oles-u1-ctx-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Context clue strategies.",
          parts: [
            { label: "a", prompt: "What are context clues?", marks: 2 },
            { label: "b", prompt: "Name three clue types.", marks: 3 },
            {
              label: "c",
              prompt: "How do you test a guessed meaning?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why is word-by-word translation risky?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context clues",
                statement:
                  "Nearby words reveal meaning; test guesses in the sentence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Context clues are the words around an unknown word that reveal its meaning.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Any three: definition, example, synonym, antonym, situation, later clarification.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid types.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "All named correctly.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Put the guessed meaning back into the sentence — it must make sense.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct test method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Word-by-word translation ignores sentence meaning and English word order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains the risk.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) surrounding clues (b) three types (c) test in sentence (d) ignores sentence meaning",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three valid types.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Two types only.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct test.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Risk explained.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u1-ctx-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In 'The trek was arduous, taking two full days to finish', the word 'arduous' most likely means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very short" },
              { id: "b", text: "Expensive" },
              { id: "c", text: "Easy and pleasant" },
              { id: "d", text: "Extremely difficult and tiring" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context clues",
                statement: "Two days to finish → arduous = very hard.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The clue 'two full days' suggests the trek was extremely difficult.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(d)** Extremely difficult and tiring",
          },
        },
        {
          id: "oles-u1-ctx-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "'She was famished, so she ate three plates of rice.' What does 'famished' mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Very sick" },
              { id: "b", text: "Very polite" },
              { id: "c", text: "Very hungry" },
              { id: "d", text: "Very full" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context clues",
                statement: "Eating three plates → famished = starving.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The eating behaviour reveals the meaning: extremely hungry.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Very hungry",
          },
        },
        {
          id: "oles-u1-ctx-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What should you do when you meet an unknown word in a comprehension text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Unknown words",
                statement: "Use context, not panic.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Read the whole sentence and surrounding sentences for clues.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Guess a meaning and test it by reading it back into the sentence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Look for context clues and test your guess in the sentence.",
          },
        },
        {
          id: "oles-u1-ctx-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In 'Unlike his quiet sister, Daniel was very talkative', what clue helps you understand 'talkative'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Antonym clue",
                statement: "'Unlike' + opposite word reveals meaning.",
              },
            ],
            steps: [
              {
                reasoning: "'Unlike' signals contrast with 'quiet sister'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The opposite of quiet is talkative — one who speaks a lot.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The contrast with 'quiet' — talkative means speaking a lot.",
          },
        },
        {
          id: "oles-u1-ctx-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "In 'The museum displayed ancient artefacts, such as clay pots and bronze tools', how does the text explain 'artefacts'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Example clue",
                statement: "'Such as' gives examples of the word.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Such as' introduces examples: clay pots and bronze tools.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both are old human-made objects.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "So artefacts means objects made by people in the past.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Examples show artefacts are old human-made objects.",
          },
        },
        {
          id: "oles-u1-ctx-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why reading only the sentence with the unknown word can sometimes mislead you.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Broader context",
                statement: "Clues can sit in nearby sentences.",
              },
            ],
            steps: [
              {
                reasoning: "The clue may be in the sentence before or after.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A single sentence may lack enough information to decide.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The wider paragraph often clarifies the situation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reading broadly avoids a wrong guess.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Clues may lie outside the sentence; read the surrounding context.",
          },
        },
        {
          id: "oles-u1-ctx-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which phrase usually introduces an example that explains a word?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In conclusion" },
              { id: "b", text: "However" },
              { id: "c", text: "Therefore" },
              { id: "d", text: "Such as" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Example signals",
                statement: "'Such as', 'for example' introduce illustrations.",
              },
            ],
            steps: [
              {
                reasoning: "'Such as' introduces examples.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Such as",
          },
        },
        {
          id: "oles-u1-ctx-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is it risky to guess a word's meaning from its first two letters?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Avoid false friends",
                statement: "Similar spellings can hide different meanings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "English words can look like words in your language but mean something else.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The sentence context is the reliable guide, not the spelling.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "False friends and spelling guesses mislead; context decides.",
          },
        },
        {
          id: "oles-u1-ctx-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the 'test in the sentence' method for checking a guessed meaning.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Testing guesses",
                statement:
                  "Replace the word and see if the sentence still makes sense.",
              },
            ],
            steps: [
              {
                reasoning: "Choose the most likely meaning from the clues.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Put that meaning into the sentence in place of the word.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "If the sentence reads naturally and logically, the guess is probably right.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Substitute the guess; a sensible sentence confirms it.",
          },
        },
        {
          id: "oles-u1-ctx-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In 'The village had no electricity, no clean water and frequent illness', the word 'frequent' most likely means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Never happening" },
              { id: "b", text: "Happening often" },
              { id: "c", text: "Causing happiness" },
              { id: "d", text: "Happening once" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context clues",
                statement: "The situation of hardship supports 'often'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The listed deprivations suggest illness occurred regularly.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Happening often",
          },
        },
        {
          id: "oles-u1-ctx-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What is the advantage of the whole sentence over a single word when decoding meaning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sentence context",
                statement:
                  "The sentence carries more clues than the word alone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Surrounding words give examples, contrasts or definitions.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The sentence shows how the word is used.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The sentence supplies the clues that reveal the meaning.",
          },
        },
        {
          id: "oles-u1-ctx-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Context clue strategies review.",
          parts: [
            { label: "a", prompt: "What are context clues?", marks: 2 },
            { label: "b", prompt: "Name three clue types.", marks: 3 },
            {
              label: "c",
              prompt: "How do you check a guessed meaning?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why read beyond the single sentence?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Context clues",
                statement:
                  "Nearby words reveal meaning; test guesses in the sentence.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Words around an unknown word that reveal its meaning.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Any three: definition, example, synonym, antonym, situation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid types.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "All named correctly.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Substitute the guess into the sentence — it must make sense.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct test method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Clues may sit in earlier or later sentences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Broader reading prevents wrong guesses.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) surrounding clues (b) three types (c) test in sentence (d) clues can be nearby",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "a",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three valid types.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Two types only.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct test.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct reason.",
                part: "d",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "d",
              },
            ],
          },
        },
      ],
    },
    {
      id: "oles-u1-structure",
      title: "Recognising text structure",
      skill: "Identify how a passage is organised to locate information fast.",
      lesson: {
        sections: [
          {
            heading: "Common structures",
            body: "Texts are usually organised in one of these ways: chronological order (time), cause and effect, compare and contrast, problem and solution, or general to specific. The structure tells you where to look for answers.",
          },
          {
            heading: "Signpost words",
            body: "Connectives signal structure: 'first, then, finally' (sequence); 'because, so, therefore' (cause/effect); 'however, on the other hand' (contrast); 'for example, such as' (illustration); 'in conclusion' (summary).",
          },
        ],
        keyFormulas: [
          {
            name: "Signposts",
            statement:
              "Sequence: first/then/finally. Cause: because/so. Contrast: however/on the other hand.",
          },
        ],
        workedExample: {
          problem:
            "A text begins 'Many cities face traffic problems. One cause is the growing number of cars.' What structure is developing?",
          solution:
            "Problem and solution / cause and effect: the text names a problem (traffic) and begins explaining causes.",
        },
      },
      questions: [
        {
          id: "oles-u1-str-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The word 'however' usually signals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A cause" },
              { id: "b", text: "A conclusion" },
              { id: "c", text: "A contrast" },
              { id: "d", text: "An example" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Signpost words",
                statement: "'However' = contrast.",
              },
            ],
            steps: [
              {
                reasoning: "However introduces an opposite idea.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** A contrast",
          },
        },
        {
          id: "oles-u1-str-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two common ways a text can be organised.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Text structures",
                statement:
                  "Chronological, cause/effect, compare/contrast, problem/solution.",
              },
            ],
            steps: [
              {
                reasoning: "Any two valid structures.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct and distinct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Any two: chronological, cause/effect, compare/contrast, problem/solution.",
          },
        },
        {
          id: "oles-u1-str-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how knowing the structure of a text helps you answer questions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure use",
                statement: "Structure predicts where information sits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Structure shows the order ideas appear — you can predict where an answer will be.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Signpost words tell you when a new point or contrast begins.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "This speeds up scanning and reduces wrong-paragraph answers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear explanation of the benefit.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Structure predicts location of answers and signposts mark idea changes.",
          },
        },
        {
          id: "oles-u1-str-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Text organisation review.",
          parts: [
            { label: "a", prompt: "Name three text structures.", marks: 3 },
            {
              label: "b",
              prompt: "What does 'first, then, finally' signal?",
              marks: 2,
            },
            { label: "c", prompt: "What does 'because' signal?", marks: 2 },
            { label: "d", prompt: "How do signposts help readers?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure and signposts",
                statement:
                  "Connectives reveal organisation and guide the reader.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any three: chronological, cause/effect, compare/contrast, problem/solution, general-to-specific.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Three valid structures.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "All correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Sequence or chronological order.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct signal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Cause and effect / reason.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct signal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Signposts mark idea changes so readers can follow and locate information.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains reader benefit.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) three structures (b) sequence (c) cause (d) marks idea changes",
            levels: [
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three valid structures.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Two only.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong signal.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong signal.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Benefit explained.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
          },
        },
        {
          id: "oles-u1-str-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The words 'first, then, finally' signal that the text is organised by…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Contrast" },
              { id: "b", text: "Time order" },
              { id: "c", text: "Opinion" },
              { id: "d", text: "Cause and effect" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Signposts",
                statement: "Sequence words mark chronological order.",
              },
            ],
            steps: [
              {
                reasoning: "'First, then, finally' mark steps in time.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Time order",
          },
        },
        {
          id: "oles-u1-str-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "'For example' and 'such as' usually signal…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A conclusion" },
              { id: "b", text: "A contrast" },
              { id: "c", text: "An illustration of a point" },
              { id: "d", text: "A question" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Signposts",
                statement: "'For example' introduces illustration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "These phrases introduce examples supporting a point.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** An illustration of a point",
          },
        },
        {
          id: "oles-u1-str-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "What does chronological order mean?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chronological order",
                statement: "Events in time order.",
              },
            ],
            steps: [
              {
                reasoning: "Events are arranged in the order they happened.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Usually signalled by 'first, then, next, finally'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Events arranged in the order they occurred in time.",
          },
        },
        {
          id: "oles-u1-str-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "A text says: 'Flooding damaged the village. As a result, families had to leave their homes.' What structure is this?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure spotting",
                statement: "Cause → effect signals cause/effect structure.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'As a result' links flooding (cause) to leaving homes (effect).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "So the structure is cause and effect.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Cause and effect.",
          },
        },
        {
          id: "oles-u1-str-q9",
          difficulty: "core",
          totalMarks: 3,
          stem: "How can signpost words help you find the answer to a question quickly?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Signposts for scanning",
                statement: "Connectives mark where ideas begin and change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Signposts announce new points, contrasts or examples.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "They let you jump to the paragraph likely to hold the answer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "This speeds up scanning and reduces wrong answers.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Signposts mark idea changes, guiding you to the right paragraph.",
          },
        },
        {
          id: "oles-u1-str-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A paragraph begins 'While trains are fast, they are often expensive.' What structure does the sentence set up?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Contrast structure",
                statement: "'While' sets up compare/contrast.",
              },
            ],
            steps: [
              {
                reasoning: "'While' introduces an opposing idea.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The sentence compares speed (positive) with cost (negative).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "So the paragraph is organised as compare and contrast.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Identifies the structure correctly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Compare and contrast.",
          },
        },
        {
          id: "oles-u1-str-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "'In conclusion' usually signals that the writer is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Starting a new topic" },
              { id: "b", text: "Giving an example" },
              { id: "c", text: "Summarising the main points" },
              { id: "d", text: "Asking a question" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Signposts",
                statement: "'In conclusion' marks the summary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conclusion signposts introduce a summary of the text.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Summarising the main points",
          },
        },
        {
          id: "oles-u1-str-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does a text's structure matter when answering 'where' or 'when' questions?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure and location",
                statement: "Structure predicts where information sits.",
              },
            ],
            steps: [
              {
                reasoning:
                  "If the text is chronological, events appear in time order.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Knowing this lets you scan in the right place for answers.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Structure tells you where to look, making answers faster to find.",
          },
        },
        {
          id: "oles-u1-str-q13",
          difficulty: "core",
          totalMarks: 3,
          stem: "A text describes a problem with traffic, then lists solutions, then gives a recommendation. Name its overall structure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Problem-solution",
                statement: "Problem → solutions → recommendation.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: traffic difficulties are described first.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Solutions and a recommendation follow.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Overall structure: problem and solution.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Problem and solution structure.",
          },
        },
        {
          id: "oles-u1-str-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which connective most likely signals a contrast between two ideas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "For instance" },
              { id: "b", text: "On the other hand" },
              { id: "c", text: "As a result" },
              { id: "d", text: "In addition" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Contrast signals",
                statement: "'On the other hand' marks opposition.",
              },
            ],
            steps: [
              {
                reasoning:
                  "This phrase introduces an opposing or contrasting point.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** On the other hand",
          },
        },
        {
          id: "oles-u1-str-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Why is 'general to specific' a useful text structure?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "General to specific",
                statement: "Broad idea first, then supporting detail.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It states the main idea before giving examples and evidence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Readers know the point early and details support it.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "It gives the main idea first, then supports it with detail.",
          },
        },
        {
          id: "oles-u1-str-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Text structure review.",
          parts: [
            { label: "a", prompt: "Name three text structures.", marks: 3 },
            { label: "b", prompt: "What does 'however' signal?", marks: 2 },
            { label: "c", prompt: "What does 'therefore' signal?", marks: 2 },
            {
              label: "d",
              prompt: "How does structure speed up question answering?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Structure",
                statement:
                  "Connectives reveal organisation and predict answer location.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any three: chronological, cause/effect, compare/contrast, problem/solution, general-to-specific.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Three valid structures.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "All correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Contrast between ideas.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct signal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Result or conclusion — cause leading to effect.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "c",
                reasoning: "Correct signal.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Structure predicts which paragraph holds the answer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Signposts mark where to scan.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) three structures (b) contrast (c) result/conclusion (d) predicts answer location",
            levels: [
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three valid structures.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Two only.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong signal.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong signal.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Benefit explained.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u1-1-2-notes",
      title: "Vocabulary and text structure — notes",
      summary: "Context clues and signpost words for faster reading.",
      sections: [
        {
          heading: "Context clues",
          body: "Use definitions, examples, synonyms/antonyms and the situation to decode unknown words. Test any guess by reading it back into the sentence.",
        },
        {
          heading: "Signposts",
          body: "however = contrast; because/so = cause; first/then/finally = sequence; for example = illustration; in conclusion = summary.",
        },
      ],
    },
  ],
};

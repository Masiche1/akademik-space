import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "cipe-u1-lesson-1-3",
  code: "1-3",
  title: "Stage 3 — Reading Stories and Writing Sentences",
  goal: "I CAN read short stories and write about what happens.",
  standards: [
    "Cambridge Primary English 0058 Stage 3: reading and writing",
    "Cambridge Primary English 0058 framework substrands: 3Ri, 3Wc, 3Ws",
  ],
  stage: 3,
  vocabulary: [
    {
      term: "Story",
      definition: "A telling of events, often with characters and a problem.",
    },
    { term: "Character", definition: "A person or animal in a story." },
    { term: "Setting", definition: "Where and when a story happens." },
    {
      term: "Retell",
      definition: "Say what happened in the story in your own words.",
    },
    { term: "Paragraph", definition: "A group of sentences about one idea." },
  ],
  concepts: [
    {
      id: "cipe-u1-s3-stories",
      title: "Understanding stories",
      skill:
        "Identify characters, settings and events in stories at Stage 3 level.",
      lesson: {
        sections: [
          {
            heading: "Story parts",
            body: "Every story has characters (who), a setting (where and when), and events (what happens). The problem is what the character must solve.",
          },
          {
            heading: "Retelling",
            body: "To retell a story, say what happened at the start, middle and end. Use the characters' names and key events.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem:
            "Story: 'A fox lost his tail in the forest.' What is the problem?",
          solution:
            "The fox lost his tail — that is the problem he needs to solve.",
        },
      },
      questions: [
        {
          id: "cipe-u1-s3-st-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a story, who is the character?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The title" },
              { id: "b", text: "The ending" },
              { id: "c", text: "The place where it happens" },
              { id: "d", text: "The person or animal in the story" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Character",
                statement: "Person or animal in a story.",
              },
            ],
            steps: [
              {
                reasoning: "Characters are the people or animals in the story.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Person or animal",
          },
        },
        {
          id: "cipe-u1-s3-st-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Read: 'Sara put on her boots and went outside.' What did Sara do first?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sequencing",
                statement: "Identify the order of events.",
              },
            ],
            steps: [
              {
                reasoning: "The text says Sara put on her boots first.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Then she went outside.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Put on her boots",
          },
        },
        {
          id: "cipe-u1-s3-st-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Read: 'Tom found a box in the garden. Inside was a tiny bird.' Where did Tom find the box?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Literal comprehension",
                statement: "Find the place in the text.",
              },
            ],
            steps: [
              {
                reasoning: "The text says Tom found the box in the garden.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Quote or refer to 'in the garden'.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Answer: in the garden.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "In the garden",
          },
        },
        {
          id: "cipe-u1-s3-st-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write a sentence about what a character in your favourite story does.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Story response",
                statement: "Use story knowledge in a clear sentence.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence names the character.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "It describes an action the character does.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Capital letter and full stop used correctly.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "One clear sentence",
          },
        },
        {
          id: "cipe-u1-s3-st-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the 'setting' of a story?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Where and when the story happens" },
              { id: "b", text: "The title" },
              { id: "c", text: "The ending" },
              { id: "d", text: "The person in the story" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Setting",
                statement: "Where and when a story happens.",
              },
            ],
            steps: [
              {
                reasoning: "Setting tells the place and time.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Where and when it happens",
          },
        },
        {
          id: "cipe-u1-s3-st-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a story, what is the 'problem'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "What the character must solve" },
              { id: "b", text: "The last word" },
              { id: "c", text: "The title of the book" },
              { id: "d", text: "The number of pages" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Problem",
                statement: "What the character must solve.",
              },
            ],
            steps: [
              {
                reasoning: "The problem is the challenge the character faces.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "What the character must solve",
          },
        },
        {
          id: "cipe-u1-s3-st-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A story has three key parts to spot: characters, setting and events. How many key parts is that? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Story parts",
                statement: "Characters, setting, events.",
              },
            ],
            steps: [
              {
                reasoning: "Characters + setting + events = 3.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cipe-u1-s3-st-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many words are in the sentence 'The fox ran fast'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 4 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word counting",
                statement: "Count each word once.",
              },
            ],
            steps: [
              {
                reasoning: "The-fox-ran-fast = 4 words.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 4.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "4",
          },
        },
        {
          id: "cipe-u1-s3-st-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Read: 'One sunny morning, Pip the mouse went to the park.' Which words tell the setting?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "went" },
              { id: "b", text: "the" },
              { id: "c", text: "One sunny morning, at the park" },
              { id: "d", text: "Pip the mouse" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Identifying setting",
                statement: "Setting = where and when.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'One sunny morning' gives the time; 'the park' gives the place.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "One sunny morning, at the park",
          },
        },
        {
          id: "cipe-u1-s3-st-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name one character and the setting of a story you know well.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Story knowledge",
                statement: "Recall characters and setting.",
              },
            ],
            steps: [
              {
                reasoning: "A character is named correctly.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "The setting (where/when) is given.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "e.g. Character: The Very Hungry Caterpillar; Setting: a leaf/branch",
          },
        },
        {
          id: "cipe-u1-s3-st-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "When retelling a story, what order should you use?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only the funny parts" },
              { id: "b", text: "Random order" },
              { id: "c", text: "Start, middle, then end" },
              { id: "d", text: "Ending first, then the start" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Retelling",
                statement: "Tell events in order.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Retell in the order events happened: start, middle, end.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Start, middle, end",
          },
        },
        {
          id: "cipe-u1-s3-st-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "Retell this story in three sentences: 'Ben lost his kite at the park. He looked everywhere. A girl found it and gave it back.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Retelling",
                statement: "Beginning, problem, solution in order.",
              },
            ],
            steps: [
              {
                reasoning: "Start: Ben lost his kite at the park.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Middle: he looked for it / searched.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "End: a girl found it and returned it.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Three complete, punctuated sentences in order.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Ben lost his kite at the park. He looked everywhere for it. A girl found it and gave it back.",
          },
        },
        {
          id: "cipe-u1-s3-st-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Read: 'Max ran. Max jumped. Max slept.' How many sentences are there? Write the number.",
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
          id: "cipe-u1-s3-st-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Read: 'First, Lily planted a seed. Then, every day she watered it. Finally, a flower grew.' Which event happens in the middle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Planting the seed" },
              { id: "b", text: "Watering the seed every day" },
              { id: "c", text: "The flower growing" },
              { id: "d", text: "None of these" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sequencing",
                statement: "First, then, finally show order.",
              },
            ],
            steps: [
              {
                reasoning: "'Then' marks the middle event: watering daily.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Watering the seed every day",
          },
        },
        {
          id: "cipe-u1-s3-st-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Read: 'A bird's nest fell from the tree in the storm. Sam climbed up and put it back carefully.' What is the problem and how was it solved?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Problem and solution",
                statement: "Spot the challenge and the fix.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: the nest fell in the storm.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Solution: Sam climbed up and put it back.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Both parts identified from the text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear, complete answer.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "Problem: nest fell in storm; Solution: Sam put it back",
          },
        },
        {
          id: "cipe-u1-s3-st-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Plan a story you could write. Give one idea for the start, one for the middle and one for the end.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Story planning",
                statement: "Beginning, middle, end structure.",
              },
            ],
            steps: [
              {
                reasoning: "A clear story beginning is planned.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "A middle with a problem or events is planned.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "An ending that solves the problem is planned.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "The three parts fit together as one story.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "e.g. Start: a lost puppy; Middle: searching; End: found and happy",
          },
        },
      ],
    },
    {
      id: "cipe-u1-s3-writing",
      title: "Writing simple paragraphs",
      skill: "Write a short paragraph with a topic sentence at Stage 3 level.",
      lesson: {
        sections: [
          {
            heading: "What is a paragraph?",
            body: "A paragraph is a group of sentences about one idea. It starts with a topic sentence that tells the reader what the paragraph is about.",
          },
          {
            heading: "Describing",
            body: "Use describing words (adjectives) to make your writing interesting. Instead of 'the dog', write 'the fluffy brown dog'.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write a topic sentence for a paragraph about your school.",
          solution:
            "'My school is a busy place.' — this tells the reader what the paragraph is about.",
        },
      },
      questions: [
        {
          id: "cipe-u1-s3-wr-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a topic sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A title" },
              {
                id: "b",
                text: "The first sentence that tells what the paragraph is about",
              },
              { id: "c", text: "A question" },
              { id: "d", text: "The last sentence of a paragraph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement: "First sentence telling the paragraph's idea.",
              },
            ],
            steps: [
              {
                reasoning: "A topic sentence introduces the main idea.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "First sentence about the idea",
          },
        },
        {
          id: "cipe-u1-s3-wr-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a describing word?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "fluffy" },
              { id: "b", text: "quickly" },
              { id: "c", text: "and" },
              { id: "d", text: "run" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adjective",
                statement: "A word that describes a noun.",
              },
            ],
            steps: [
              {
                reasoning: "Fluffy describes what something is like.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "fluffy",
          },
        },
        {
          id: "cipe-u1-s3-wr-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write a topic sentence for a paragraph about your favourite animal.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence",
                statement: "One clear sentence about the topic.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence is about an animal.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It is a complete sentence with a verb.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Capital letter and full stop correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "One clear topic sentence",
          },
        },
        {
          id: "cipe-u1-s3-wr-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write two sentences describing your favourite animal using describing words.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Descriptive writing",
                statement: "Use adjectives and full sentences.",
              },
            ],
            steps: [
              {
                reasoning: "Both sentences are complete and punctuated.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Describing words are used (e.g. fluffy, fast, gentle).",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The sentences describe the animal clearly.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "Two descriptive sentences",
          },
        },
        {
          id: "cipe-u1-s3-wr-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a paragraph?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A question mark" },
              { id: "b", text: "The title of a book" },
              { id: "c", text: "One single word" },
              { id: "d", text: "A group of sentences about one idea" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Paragraph",
                statement: "Sentences grouped around one idea.",
              },
            ],
            steps: [
              {
                reasoning: "A paragraph groups sentences about one topic.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "A group of sentences about one idea",
          },
        },
        {
          id: "cipe-u1-s3-wr-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which word is a describing word (adjective)?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the" },
              { id: "b", text: "quickly" },
              { id: "c", text: "jump" },
              { id: "d", text: "cold" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adjective",
                statement: "A word that describes a noun.",
              },
            ],
            steps: [
              {
                reasoning: "Cold describes what something is like.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "cold",
          },
        },
        {
          id: "cipe-u1-s3-wr-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many describing words are in the phrase 'the big red ball'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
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
                reasoning: "'big' and 'red' describe the ball = 2.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cipe-u1-s3-wr-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many words are in the topic sentence 'My school is a busy place'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word counting",
                statement: "Count each word once.",
              },
            ],
            steps: [
              {
                reasoning: "My-school-is-a-busy-place = 6 words.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 6.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "6",
          },
        },
        {
          id: "cipe-u1-s3-wr-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best topic sentence for a paragraph about your school?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "My school is a busy place." },
              { id: "b", text: "Dogs are animals." },
              { id: "c", text: "I like ice cream." },
              { id: "d", text: "The end." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence",
                statement: "Tells what the paragraph is about.",
              },
            ],
            steps: [
              {
                reasoning: "Only option b is about school.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "My school is a busy place.",
          },
        },
        {
          id: "cipe-u1-s3-wr-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write a topic sentence for a paragraph about your town or village.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence",
                statement: "One clear sentence about the topic.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence is about the town/village.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Complete sentence with capital letter and full stop.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "e.g. 'My town is small and friendly.'",
          },
        },
        {
          id: "cipe-u1-s3-wr-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence does NOT belong in a paragraph about pets?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cats like to sleep in the sun." },
              { id: "b", text: "My dog loves to play fetch." },
              { id: "c", text: "My cat is called Whiskers." },
              { id: "d", text: "Aeroplanes fly very high." },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph unity",
                statement: "All sentences stay on one topic.",
              },
            ],
            steps: [
              {
                reasoning: "Aeroplanes are not about pets.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Aeroplanes fly very high.",
          },
        },
        {
          id: "cipe-u1-s3-wr-q12",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write a short paragraph (three sentences) about your favourite food. Include at least one describing word.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph writing",
                statement: "Topic sentence plus detail sentences.",
              },
            ],
            steps: [
              {
                reasoning: "First sentence is a topic sentence about the food.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "At least one describing word is used.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "All sentences are complete with correct punctuation.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "e.g. 'I love pizza. It is hot and cheesy. My favourite part is the tomato sauce.'",
          },
        },
        {
          id: "cipe-u1-s3-wr-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many describing words are in the sentence 'The tiny bird sang a sweet song'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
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
                reasoning:
                  "'tiny' describes the bird and 'sweet' describes the song = 2.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cipe-u1-s3-wr-q14",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why do writers use describing words?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To use fewer words" },
              { id: "b", text: "To make writing interesting and clear" },
              { id: "c", text: "To confuse the reader" },
              { id: "d", text: "To make writing boring" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Descriptive writing",
                statement: "Adjectives add detail and interest.",
              },
            ],
            steps: [
              {
                reasoning: "Describing words help the reader picture things.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "To make writing interesting and clear",
          },
        },
        {
          id: "cipe-u1-s3-wr-q15",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Improve this dull sentence by adding describing words: 'The dog ran in the park.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Adding description",
                statement: "Adjectives make sentences vivid.",
              },
            ],
            steps: [
              {
                reasoning: "The original meaning is kept.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "At least one adjective added (e.g. 'fluffy dog', 'big park').",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Sentence still complete and punctuated.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "e.g. 'The fluffy dog ran in the big park.'",
          },
        },
        {
          id: "cipe-u1-s3-wr-q16",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Write a paragraph about your weekend: a topic sentence, then two detail sentences with describing words.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph structure",
                statement: "Topic sentence + supporting detail.",
              },
            ],
            steps: [
              {
                reasoning: "A clear topic sentence about the weekend.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Two detail sentences that support the topic.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Describing words are used.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All sentences complete with correct punctuation.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Spelling is accurate.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer:
              "e.g. 'My weekend was fun. On Saturday I played football with my friends. On Sunday we ate a delicious pizza.'",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cipe-u1-s3-story-notes",
      title: "Stage 3 stories and paragraphs — revision notes",
      summary: "Story parts, retelling, topic sentences and describing words.",
      sections: [
        {
          heading: "Stories",
          body: "Look for characters, setting and events. Retell the story in order: start, middle, end.",
        },
        {
          heading: "Paragraphs",
          body: "Start with a topic sentence. Use describing words like fluffy, enormous, tiny to make writing interesting.",
        },
      ],
    },
  ],
};

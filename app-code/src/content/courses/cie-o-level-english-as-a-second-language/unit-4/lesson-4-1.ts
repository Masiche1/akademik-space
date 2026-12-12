import type { Lesson } from "../../../types.ts";

export const lesson41: Lesson = {
  id: "oles-u4-lesson-4-1",
  code: "4-1",
  title: "Narrative writing",
  goal: "I CAN write an engaging story with clear plot and characters.",
  standards: ["1120 Writing: composition"],
  vocabulary: [
    { term: "Narrative", definition: "A story told in order of events." },
    { term: "Plot", definition: "The sequence of events in a story." },
    { term: "Character", definition: "A person or animal in a story." },
    { term: "Setting", definition: "Where and when the story happens." },
    {
      term: "Climax",
      definition: "The most exciting or important moment of the story.",
    },
  ],
  concepts: [
    {
      id: "oles-u4-plot",
      title: "Story structure",
      skill: "Build a story with beginning, problem, climax and ending.",
      lesson: {
        sections: [
          {
            heading: "The story arc",
            body: "Every good story has: an opening that sets the scene and characters, a problem or conflict, rising tension, a climax where the problem peaks, and a resolution. Without a problem, a story has no engine.",
          },
          {
            heading: "Show, don't tell",
            body: "Instead of 'She was nervous', write 'Her hands shook as she opened the letter.' Actions and details let the reader feel the emotion — this is what examiners reward.",
          },
        ],
        keyFormulas: [
          {
            name: "Story arc",
            statement:
              "Opening → problem → rising tension → climax → resolution.",
          },
        ],
        workedExample: {
          problem: "Story idea: missed bus. Map the arc.",
          solution:
            "Opening: waiting at bus stop. Problem: bus doesn't come. Tension: phone dead, late for exam. Climax: runs and arrives just in time. Resolution: learns to check timetable.",
        },
      },
      questions: [
        {
          id: "oles-u4-sp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The climax of a story is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The title" },
              { id: "b", text: "The first sentence" },
              { id: "c", text: "The character list" },
              { id: "d", text: "The most tense or important moment" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Climax",
                statement: "Peak moment of tension.",
              },
            ],
            steps: [
              {
                reasoning: "Climax = highest point of the story's tension.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** The most tense moment",
          },
        },
        {
          id: "oles-u4-sp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name the parts of a basic story structure.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Story arc",
                statement: "Opening, problem, tension, climax, resolution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Opening, problem/conflict, rising tension, climax, resolution.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "All parts named.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Opening; problem; rising tension; climax; resolution.",
          },
        },
        {
          id: "oles-u4-sp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain 'show, don't tell' with an example.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Show don't tell",
                statement: "Actions and details replace emotion labels.",
              },
            ],
            steps: [
              {
                reasoning: "'Tell' states the emotion: 'He was angry.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'Show' gives evidence: 'He clenched his fists and shouted.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Showing lets the reader feel the emotion themselves.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear example and explanation.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Replace emotion labels with actions/details the reader can interpret.",
          },
        },
        {
          id: "oles-u4-sp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Narrative structure review.",
          parts: [
            { label: "a", prompt: "Name the story arc parts.", marks: 3 },
            { label: "b", prompt: "What is the climax?", marks: 2 },
            {
              label: "c",
              prompt: "What does 'show, don't tell' mean?",
              marks: 2,
            },
            { label: "d", prompt: "Why is a problem essential?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Narrative",
                statement: "Arc + climax + showing + conflict.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opening, problem, tension, climax, resolution.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "At least four parts.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Complete arc.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "The peak moment of tension or conflict.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Use actions and details instead of naming emotions.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct meaning.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Without conflict there is no tension or reason to keep reading.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains necessity.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) arc parts (b) peak tension (c) actions not labels (d) drives the story",
            levels: [
              {
                level: "Level 2",
                marks: "1-3",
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
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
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
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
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
          id: "oles-u4-sp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The resolution of a story is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The book's title" },
              { id: "b", text: "The first scene" },
              { id: "c", text: "The list of characters" },
              { id: "d", text: "How the main problem is settled" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resolution",
                statement: "The problem is settled.",
              },
            ],
            steps: [
              {
                reasoning: "Resolution closes the story arc.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** How the problem is settled",
          },
        },
        {
          id: "oles-u4-sp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "What two jobs does a story's opening do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Opening",
                statement: "Set the scene and hook the reader.",
              },
            ],
            steps: [
              {
                reasoning: "It sets the scene, time and characters.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It hooks the reader into the story.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Set the scene and hook the reader.",
          },
        },
        {
          id: "oles-u4-sp-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Rising tension in a story means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The story slows down" },
              { id: "b", text: "A new character appears" },
              { id: "c", text: "The problem grows more intense" },
              { id: "d", text: "The ending arrives" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Rising tension",
                statement: "Conflict intensifies.",
              },
            ],
            steps: [
              {
                reasoning: "Tension builds toward the climax.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The problem grows more intense",
          },
        },
        {
          id: "oles-u4-sp-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the correct order of a story arc?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Problem → climax → opening → resolution" },
              { id: "b", text: "Climax → opening → problem → resolution" },
              {
                id: "c",
                text: "Opening → problem → tension → climax → resolution",
              },
              { id: "d", text: "Resolution → tension → opening → problem" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Story arc",
                statement: "Opening to resolution in order.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The arc runs from opening through climax to resolution.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Opening → problem → tension → climax → resolution",
          },
        },
        {
          id: "oles-u4-sp-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "How is 'conflict' different from 'setting' in a story?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Conflict vs setting",
                statement: "Conflict drives; setting frames.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conflict is the struggle or problem that drives the plot.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Setting is the background — where and when the story happens.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Conflict is the problem driving the plot; setting is where/when.",
          },
        },
        {
          id: "oles-u4-sp-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a flashback fits into the story arc.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Flashback",
                statement: "Past scene inside present story.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A flashback interrupts the present to show a past event.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It can explain a character's motive or the origin of the problem.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It should be signposted so it does not confuse the timeline.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "A flashback shows a past event that explains motive or the problem.",
          },
        },
        {
          id: "oles-u4-sp-q11",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why does the climax usually happen near the end of a story?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Climax position",
                statement: "Peak needs build-up and resolution needs room.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The climax needs rising tension built up beforehand.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It is the peak that all earlier events lead toward.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The resolution needs room to follow it.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "It is the peak the story builds to, leaving room for resolution.",
          },
        },
        {
          id: "oles-u4-sp-q12",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'setting' of a story refers to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The ending" },
              { id: "b", text: "Where and when the story happens" },
              { id: "c", text: "The main character" },
              { id: "d", text: "The plot" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Setting",
                statement: "Where and when.",
              },
            ],
            steps: [
              {
                reasoning: "Setting is time and place.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Where and when the story happens",
          },
        },
        {
          id: "oles-u4-sp-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which sentence best creates rising tension?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The room was very big." },
              { id: "b", text: "It was a Tuesday." },
              { id: "c", text: "She liked blue." },
              {
                id: "d",
                text: "The door creaked open, and something moved in the dark.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Tension",
                statement: "Threat and unknowns raise tension.",
              },
            ],
            steps: [
              {
                reasoning: "The creaking door and movement create suspense.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Correct choice.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "**(d)** The door creaked open, and something moved in the dark.",
          },
        },
        {
          id: "oles-u4-sp-q14",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Story structure practice.",
          parts: [
            {
              label: "a",
              prompt: "What part of the arc comes before the climax?",
              marks: 2,
            },
            {
              label: "b",
              prompt: "What is the 'problem' or 'conflict' of a story?",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How does 'show, don't tell' help a story?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why must every story have a resolution?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Story structure",
                statement: "Tension before climax; conflict; showing; closure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Rising tension builds toward the climax.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "a",
                reasoning: "Correct part named.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "The struggle or difficulty the story is about.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Actions and details let readers feel emotion themselves.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct benefit.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "It settles the problem and gives the story closure.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Without it the story feels unfinished.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Justified answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) rising tension (b) central struggle (c) reader feels it (d) closure",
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
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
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
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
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
          id: "oles-u4-sp-q15",
          difficulty: "core",
          totalMarks: 2,
          stem: "Rewrite using 'show, don't tell': 'He was very angry.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Show don't tell",
                statement: "Actions replace emotion labels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Give an action or detail, e.g. 'He clenched his fists and shouted.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The emotion label 'angry' is removed.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "e.g. 'He clenched his fists and shouted.'",
          },
        },
        {
          id: "oles-u4-sp-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A 'hook' in a story's opening is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A character's name" },
              { id: "b", text: "A fishing tool" },
              { id: "c", text: "The ending of the story" },
              { id: "d", text: "A device that grabs the reader's attention" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hook",
                statement: "Attention-grabbing opening.",
              },
            ],
            steps: [
              {
                reasoning: "A hook makes the reader want to continue.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A device that grabs attention",
          },
        },
      ],
    },
    {
      id: "oles-u4-character",
      title: "Characters and dialogue",
      skill: "Create believable characters and natural dialogue.",
      lesson: {
        sections: [
          {
            heading: "Building characters",
            body: "Give each main character a want (what they desire) and a flaw (what holds them back). These two things create conflict and make characters feel real. Describe characters through action and speech, not just appearance.",
          },
          {
            heading: "Writing dialogue",
            body: "Dialogue should sound like real speech but be purposeful — it reveals character and moves the plot. Use said-bookisms sparingly ('she said' is fine; 'she exclaimed furiously' is usually unnecessary). Punctuate correctly: 'Hello,' she said. 'Where are you going?'",
          },
        ],
        keyFormulas: [
          {
            name: "Character",
            statement:
              "Want + flaw = believable conflict; dialogue reveals character.",
          },
        ],
        workedExample: {
          problem:
            "Character: wants to win a race, but is lazy. How does this create story?",
          solution:
            "The want drives the plot (training, race day); the flaw creates obstacles (skips practice, almost loses). Conflict makes the story work.",
        },
      },
      questions: [
        {
          id: "oles-u4-ch-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A character's 'flaw' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Their job" },
              { id: "b", text: "Their appearance" },
              { id: "c", text: "Their best quality" },
              { id: "d", text: "A weakness that creates conflict" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Flaw",
                statement: "Weakness creating conflict.",
              },
            ],
            steps: [
              {
                reasoning: "Flaws generate obstacles in the story.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** A weakness creating conflict",
          },
        },
        {
          id: "oles-u4-ch-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What two things make a character believable?",
          response: { type: "open" },
          markscheme: {
            principles: [
              { kind: "skill", name: "Character", statement: "Want + flaw." },
            ],
            steps: [
              {
                reasoning: "A want (desire) and a flaw (weakness).",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Both named.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "A want and a flaw.",
          },
        },
        {
          id: "oles-u4-ch-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how dialogue can reveal a character's personality.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dialogue",
                statement: "Speech shows character.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Word choice, sentence length and tone show education, mood, attitude.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "What a character says and avoids saying reveals their values.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Example: short rude replies suggest impatience.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Dialogue word choice, tone and content reveal personality.",
          },
        },
        {
          id: "oles-u4-ch-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Character and dialogue review.",
          parts: [
            { label: "a", prompt: "What is a character flaw?", marks: 2 },
            { label: "b", prompt: "Why give a character a 'want'?", marks: 2 },
            {
              label: "c",
              prompt: "How does dialogue move the plot?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why punctuate dialogue correctly?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Character",
                statement: "Want + flaw; dialogue reveals and advances.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A weakness that creates obstacles and conflict.",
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
                  "The want drives the character's actions and the plot.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Dialogue delivers information and decisions that advance events.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct function.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Correct punctuation makes dialogue readable and shows accuracy.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains clarity.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to marks.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) weakness/conflict (b) drives plot (c) delivers events (d) readability + accuracy",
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
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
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
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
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
          id: "oles-u4-ch-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A character's 'want' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Their job" },
              { id: "b", text: "Their appearance" },
              { id: "c", text: "A weakness" },
              { id: "d", text: "What the character desires" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Want",
                statement: "What the character desires.",
              },
            ],
            steps: [
              {
                reasoning: "The want drives the character's actions.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** What the character desires",
          },
        },
        {
          id: "oles-u4-ch-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "How can dialogue move the plot forward?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Dialogue function",
                statement: "Delivers events and decisions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Characters reveal information and make decisions through speech.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "These events then change what happens next in the story.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Dialogue delivers information and decisions that advance events.",
          },
        },
        {
          id: "oles-u4-ch-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which best 'shows' a character's nervousness?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "She was nervous." },
              { id: "b", text: "Her hands shook as she opened the letter." },
              { id: "c", text: "She felt nervous inside." },
              { id: "d", text: "Nervousness filled her." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Show don't tell",
                statement: "Actions reveal emotion.",
              },
            ],
            steps: [
              {
                reasoning: "Only (a) shows the emotion through action.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Her hands shook as she opened the letter.",
          },
        },
        {
          id: "oles-u4-ch-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is 'she said' usually better than 'she exclaimed furiously'?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dialogue tags",
                statement: "Let the words do the work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Fancy tags often repeat what the dialogue already shows.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'She said' keeps the writing clean and natural.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Simple tags avoid redundancy; the dialogue shows the emotion itself.",
          },
        },
        {
          id: "oles-u4-ch-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a minor character can reveal the main character's personality.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Minor characters",
                statement: "Reactions reveal the protagonist.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Other characters treat and react to the main character differently.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Their opinions show the main character's effect on people.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Contrast between views adds depth to the main character.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Minor characters' reactions and opinions reveal the main character.",
          },
        },
        {
          id: "oles-u4-ch-q10",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Character and dialogue practice.",
          parts: [
            {
              label: "a",
              prompt: "What does a character's 'want' do for the plot?",
              marks: 2,
            },
            { label: "b", prompt: "Why give a character a flaw?", marks: 2 },
            {
              label: "c",
              prompt: "Name one benefit of natural dialogue.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "How should dialogue be punctuated?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Character",
                statement: "Want + flaw; dialogue reveals and punctuates.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "It drives the character's actions and the plot.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct function.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "It creates obstacles and conflict.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "It reveals character and advances events naturally.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct benefit.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Speech inside speech marks; comma before the tag.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct punctuation rules.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Example given.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) drives plot (b) creates conflict (c) reveals+advances (d) marks+comma",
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
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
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
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-3",
                descriptor: "Correct.",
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
          id: "oles-u4-ch-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which line has correct dialogue punctuation?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: '"Where are you going"? she asked.' },
              { id: "b", text: "Where are you going she asked." },
              { id: "c", text: '"Where are you going," she asked?' },
              { id: "d", text: '"Where are you going?" she asked.' },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue punctuation",
                statement: "Question mark inside; tag outside.",
              },
            ],
            steps: [
              {
                reasoning: "The question mark stays inside the speech marks.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: '**(d)** "Where are you going?" she asked.',
          },
        },
        {
          id: "oles-u4-ch-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Show, don't tell: give two actions that show a character is angry.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Showing emotion",
                statement: "Actions replace labels.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two actions, e.g. clenched fists, shouted, paced, red face.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both are actions, not emotion labels.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "e.g. clenched his fists; shouted at them.",
          },
        },
        {
          id: "oles-u4-ch-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 'said-bookism' is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "An unnecessary fancy verb in a dialogue tag" },
              { id: "b", text: "A book review" },
              { id: "c", text: "A type of novel" },
              { id: "d", text: "A speech" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Said-bookism",
                statement: "Fancy dialogue tag.",
              },
            ],
            steps: [
              {
                reasoning: "E.g. 'she expostulated' instead of 'she said'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** An unnecessary fancy dialogue tag",
          },
        },
        {
          id: "oles-u4-ch-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how a character's flaw can create the story's climax.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Flaw and climax",
                statement: "Obstacles peak at the climax.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The flaw creates obstacles in the character's path.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "These obstacles peak at the climax where want meets resistance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Overcoming the flaw gives the resolution meaning.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The flaw's obstacles peak at the climax; overcoming it gives closure.",
          },
        },
        {
          id: "oles-u4-ch-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The best dialogue in a story…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Avoids all emotion" },
              { id: "b", text: "Is as long as possible" },
              { id: "c", text: "Reveals character and moves the plot" },
              { id: "d", text: "Uses only questions" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue purpose",
                statement: "Reveal + advance.",
              },
            ],
            steps: [
              {
                reasoning: "Purposeful dialogue does two jobs at once.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Reveals character and moves the plot",
          },
        },
        {
          id: "oles-u4-ch-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "Fix the punctuation: 'I am tired she said and I want to go home.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Dialogue punctuation",
                statement: "Comma before tag; quotes around speech.",
              },
            ],
            steps: [
              {
                reasoning:
                  "e.g. 'I am tired,' she said, 'and I want to go home.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Correct punctuation applied.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "'I am tired,' she said, 'and I want to go home.'",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u4-4-1-notes",
      title: "Narrative writing — notes",
      summary: "Story arc, conflict and believable characters.",
      sections: [
        {
          heading: "Structure",
          body: "Opening → problem → tension → climax → resolution. Every story needs conflict.",
        },
        {
          heading: "Characters",
          body: "Want + flaw = believable. Show emotions through action, not labels. Dialogue reveals character.",
        },
      ],
    },
  ],
};

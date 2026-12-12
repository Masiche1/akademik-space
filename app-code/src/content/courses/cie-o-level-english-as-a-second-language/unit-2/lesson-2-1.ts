import type { Lesson } from "../../../types.ts";

export const lesson21: Lesson = {
  id: "oles-u2-lesson-2-1",
  code: "2-1",
  title: "Rules of summary writing",
  goal: "I CAN state the rules that make a summary accurate and concise.",
  standards: ["1120 Writing: summary"],
  vocabulary: [
    {
      term: "Summary",
      definition: "A short version of a text containing only its main points.",
    },
    {
      term: "Paraphrase",
      definition: "To express the same idea in different words.",
    },
    {
      term: "Condense",
      definition: "To make something shorter while keeping the meaning.",
    },
    {
      term: "Word limit",
      definition:
        "The maximum number of words allowed, e.g. 'in not more than 80 words'.",
    },
    { term: "Objective", definition: "Based on facts, not your own opinions." },
  ],
  concepts: [
    {
      id: "oles-u2-rules",
      title: "What a summary must do",
      skill: "Apply the core rules: main points only, own words, no opinions.",
      lesson: {
        sections: [
          {
            heading: "The four rules",
            body: "A good summary: (1) covers only the main points of the whole text; (2) uses your own words — paraphrase, do not copy sentences; (3) adds no opinions, comments or examples of your own; (4) stays inside the word limit.",
          },
          {
            heading: "Common losses",
            body: "Marks are lost for including minor details, copying chunks of the text, adding personal views ('I think'), or exceeding the word limit. A summary is not a book review — it reports what the text says.",
          },
        ],
        keyFormulas: [
          {
            name: "Summary rules",
            statement:
              "Main points only + own words + no opinions + word limit.",
          },
        ],
        workedExample: {
          problem:
            "Text: 'Recycling reduces landfill waste. It also saves energy because making products from recycled materials needs less processing.' Write the rule check for a summary.",
          solution:
            "Keep: recycling reduces landfill waste and saves energy. Drop: 'because' explanations and any extra facts. Paraphrase in your own words.",
        },
      },
      questions: [
        {
          id: "oles-u2-rl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A summary should contain…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every detail from the text" },
              { id: "b", text: "Copied sentences" },
              { id: "c", text: "Only the main points of the text" },
              { id: "d", text: "Your personal opinions" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Summary",
                statement: "Main points only.",
              },
            ],
            steps: [
              {
                reasoning: "Summaries condense to the essentials.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Only the main points of the text",
          },
        },
        {
          id: "oles-u2-rl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why must a summary use your own words?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paraphrase",
                statement: "Summaries paraphrase, not copy.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Copying sentences is plagiarism and shows no understanding.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Paraphrasing proves you understood the ideas.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Own words show understanding and avoid copying the source.",
          },
        },
        {
          id: "oles-u2-rl-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "List four rules for writing a good summary.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Summary rules",
                statement: "Main points, own words, no opinions, word limit.",
              },
            ],
            steps: [
              {
                reasoning: "Cover only the main points of the whole text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Use your own words — paraphrase.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Add no opinions or personal comments.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Stay within the word limit.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Main points only; own words; no opinions; within word limit.",
          },
        },
        {
          id: "oles-u2-rl-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Summary rules review.",
          parts: [
            { label: "a", prompt: "Define a summary.", marks: 2 },
            { label: "b", prompt: "Name three rules.", marks: 3 },
            {
              label: "c",
              prompt: "Why paraphrase instead of copying?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "What happens if you ignore the word limit?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Summary rules",
                statement: "Main points, paraphrase, objectivity, word limit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A summary is a short version containing only the main points.",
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
                  "Any three: main points only, own words, no opinions, word limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid rules.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "All correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Paraphrasing shows understanding; copying is plagiarism.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Marks are lost for exceeding the limit — accuracy of selection matters.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct consequence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) short version of main points (b) three rules (c) shows understanding (d) marks lost",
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
                descriptor: "Three valid rules.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Two only.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct reason.",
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
                descriptor: "Correct consequence.",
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
          id: "oles-u2-rl-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is NOT a rule of summary writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Stay inside the word limit" },
              { id: "b", text: "Add your own opinion" },
              { id: "c", text: "Use the main points only" },
              { id: "d", text: "Paraphrase in your own words" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Summary rules",
                statement: "Main points, own words, no opinions, word limit.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Opinions are banned; the other three are the rules.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Add your own opinion",
          },
        },
        {
          id: "oles-u2-rl-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A summary task gives a word limit of 80 words and the text has 4 main points. If you give each point an equal share, how many words per point?",
          response: {
            type: "numeric",
            parts: [{ label: "words per point", answer: 20, unit: "words" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Word budget",
                statement: "Limit divided by key points.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Divide the limit by the number of main points: 80 ÷ 4.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "80 ÷ 4 = 20 words per point.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "20 words per point",
          },
        },
        {
          id: "oles-u2-rl-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Give an example of a detail that should be dropped from a summary.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Omission",
                statement: "Examples and minor details are dropped.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any example, statistic or repeated point from the text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It is a detail, not a main point.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. a statistic or example that only illustrates a main point.",
          },
        },
        {
          id: "oles-u2-rl-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Copying a whole sentence from the text into a summary is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Plagiarism and loses marks" },
              { id: "b", text: "Required by the rules" },
              { id: "c", text: "Good paraphrasing" },
              { id: "d", text: "Allowed if it is short" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paraphrase rule",
                statement: "Own words only.",
              },
            ],
            steps: [
              {
                reasoning: "Copied sentences break the own-words rule.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Plagiarism and loses marks",
          },
        },
        {
          id: "oles-u2-rl-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A summary draft has an 8-word introduction, three key points of 12 words each, and one 9-word example. The word limit is 50.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) words for the three points", answer: 36 },
              { label: "(b) total draft words", answer: 53 },
              { label: "(c) words over the limit", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Word count",
                statement: "Count everything, then trim to the limit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Three points of 12 words: 3 × 12 = 36.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "8 + 36 + 9 = 53 words in total.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "53 − 50 = 3 words over the limit.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 36 (b) 53 (c) 3",
          },
        },
        {
          id: "oles-u2-rl-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a summary and a book review.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Summary vs review",
                statement: "Report the text vs judge it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A summary reports only what the text says, objectively.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A review adds the writer's opinions and judgements.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Opinions are banned in a summary but expected in a review.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear contrast.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "A summary reports the text's main points; a review adds personal judgement.",
          },
        },
        {
          id: "oles-u2-rl-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An 'objective' summary means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It copies the text exactly" },
              { id: "b", text: "It adds your own examples" },
              { id: "c", text: "It contains no personal opinions" },
              { id: "d", text: "It is very long" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Objective",
                statement: "Based on facts, not opinions.",
              },
            ],
            steps: [
              {
                reasoning: "Objective = facts only, no 'I think'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** No personal opinions",
          },
        },
        {
          id: "oles-u2-rl-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A summary task says 'in not more than 60 words'. A student writes 75 words. By how many words is the summary over the limit?",
          response: {
            type: "numeric",
            parts: [{ label: "words over", answer: 15 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word limit",
                statement: "Count and compare with the limit.",
              },
            ],
            steps: [
              {
                reasoning: "Subtract the limit from the count: 75 − 60.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "75 − 60 = 15 words over.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "15 words over",
          },
        },
        {
          id: "oles-u2-rl-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A text explains two benefits of recycling: less landfill waste and lower energy use. Which sentence belongs in a summary?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "I think recycling is boring." },
              { id: "b", text: "My neighbour has three bins." },
              {
                id: "c",
                text: "Recycling cuts landfill waste and saves energy.",
              },
              { id: "d", text: "In my opinion everyone should recycle." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Summary content",
                statement: "Main points only, no opinions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only (a) states the text's main points objectively.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "**(c)** Recycling cuts landfill waste and saves energy.",
          },
        },
        {
          id: "oles-u2-rl-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why is the phrase 'I think' dangerous in a summary?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Objectivity",
                statement: "Summaries report, not judge.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'I think' signals a personal opinion, which summaries ban.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It adds ideas the text may not contain.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "It introduces opinions and possibly invented ideas, breaking the rules.",
          },
        },
        {
          id: "oles-u2-rl-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Summary rules practice set.",
          parts: [
            {
              label: "a",
              prompt: "Name the four rules of summary writing.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "What does 'paraphrase' mean here?",
              marks: 2,
            },
            { label: "c", prompt: "Why are opinions banned?", marks: 2 },
            {
              label: "d",
              prompt: "What is the cost of ignoring the word limit?",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Summary rules",
                statement: "Main points, own words, no opinions, word limit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Main points only.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Own words / paraphrase.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "No opinions and stay in the word limit.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Express the same ideas in your own words without copying.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct meaning.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "A summary reports the text; opinions are not in the source.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct reason.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Marks are lost for exceeding the limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct consequence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) four rules (b) own words (c) not in source (d) marks lost",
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
          id: "oles-u2-rl-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "In summary writing, the word 'condense' means…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To translate into another language" },
              { id: "b", text: "To make longer with detail" },
              { id: "c", text: "To make shorter while keeping the meaning" },
              { id: "d", text: "To copy exactly" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Condense",
                statement: "Shorter, same meaning.",
              },
            ],
            steps: [
              {
                reasoning: "Condensing keeps meaning while cutting length.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Shorter, same meaning",
          },
        },
      ],
    },
    {
      id: "oles-u2-paraphrase",
      title: "Paraphrasing techniques",
      skill: "Rewrite ideas in your own words without changing meaning.",
      lesson: {
        sections: [
          {
            heading: "How to paraphrase",
            body: "Change the verbs and nouns, reorder the sentence, and replace phrases with synonyms — but keep every fact identical. 'The government introduced a new law' becomes 'A new law was introduced by the government.' Same meaning, different words.",
          },
          {
            heading: "Keep the meaning exact",
            body: "Paraphrasing is not translating loosely. Numbers, names, dates and technical terms must stay exactly the same. If a word has no good synonym, keep it.",
          },
        ],
        keyFormulas: [
          {
            name: "Paraphrase",
            statement: "Same facts + different words + same order of ideas.",
          },
        ],
        workedExample: {
          problem:
            "Paraphrase: 'Many students find mathematics difficult because it requires practice.'",
          solution:
            "'Mathematics is found difficult by many students, since it needs regular practice.' Same facts, new wording.",
        },
      },
      questions: [
        {
          id: "oles-u2-pp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "To paraphrase means to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change the meaning slightly" },
              { id: "b", text: "Copy the sentence exactly" },
              { id: "c", text: "Say the same idea in different words" },
              { id: "d", text: "Translate into another language" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Paraphrase",
                statement: "Same idea, different words.",
              },
            ],
            steps: [
              {
                reasoning: "Paraphrase keeps meaning, changes wording.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Same idea in different words",
          },
        },
        {
          id: "oles-u2-pp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What must stay the same when you paraphrase?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase limits",
                statement: "Facts, numbers, names stay identical.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The meaning and all facts — numbers, names, dates — must not change.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Only the wording changes.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Meaning, numbers, names and technical terms stay identical.",
          },
        },
        {
          id: "oles-u2-pp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain two techniques for paraphrasing a sentence.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase methods",
                statement: "Synonym swap and sentence reordering.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Replace key words with synonyms where meaning allows.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Change sentence structure — e.g. active to passive or reorder clauses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Combine or split sentences to fit the word limit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both techniques explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Synonym replacement and restructuring the sentence.",
          },
        },
        {
          id: "oles-u2-pp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Paraphrasing review.",
          parts: [
            { label: "a", prompt: "Define paraphrase.", marks: 2 },
            { label: "b", prompt: "Name two paraphrase techniques.", marks: 2 },
            { label: "c", prompt: "What must not change?", marks: 2 },
            {
              label: "d",
              prompt: "Why is paraphrasing better than copying?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase",
                statement: "Same facts, different words.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Paraphrase = express the same idea in different words.",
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
                  "Any two: synonym swap, reorder clauses, change voice, split/combine sentences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid techniques.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Facts, numbers, names, dates and technical terms must not change.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct limits.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Shows understanding; copying is plagiarism and earns fewer marks.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains the marking benefit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to summary writing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) same idea new words (b) two techniques (c) facts unchanged (d) proves understanding",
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
                descriptor: "Two valid techniques.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Fewer than two.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct limits.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or wrong.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Benefit explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial reason.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u2-pp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a valid paraphrase of 'The school introduced a new sports programme'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The school building is very big" },
              {
                id: "b",
                text: "A new sports programme was introduced by the school",
              },
              { id: "c", text: "Sports are fun for everyone" },
              { id: "d", text: "New programme sports school a introduced" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase",
                statement: "Same facts, different words.",
              },
            ],
            steps: [
              {
                reasoning: "Only (a) keeps every fact with new wording.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** A new sports programme was introduced by the school",
          },
        },
        {
          id: "oles-u2-pp-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "How many words are in the sentence 'A new law was introduced by the government'? Count carefully.",
          response: { type: "numeric", parts: [{ label: "words", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Count every word separated by spaces.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A-new-law-was-introduced-by-the-government = 8 words.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "8 words",
          },
        },
        {
          id: "oles-u2-pp-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Paraphrase: 'The museum opens at nine every morning.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase",
                statement: "Same facts, new wording.",
              },
            ],
            steps: [
              {
                reasoning:
                  "e.g. 'Every morning the museum opens at nine' — reordered.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Time and fact kept identical.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "e.g. Every morning the museum opens at nine.",
          },
        },
        {
          id: "oles-u2-pp-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which change BREAKS a good paraphrase?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Replacing 'big' with 'large'" },
              { id: "b", text: "Changing active to passive voice" },
              { id: "c", text: "Changing the number 200 to 300" },
              { id: "d", text: "Reordering the clauses" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase limits",
                statement: "Facts must not change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Changing a number alters a fact — the other three keep meaning.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Changing 200 to 300",
          },
        },
        {
          id: "oles-u2-pp-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Original: 'The government has introduced a new law to reduce plastic waste.' Paraphrase: 'A new law to reduce plastic waste has been introduced.'",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) words in the original", answer: 11 },
              { label: "(b) words in the paraphrase", answer: 10 },
              { label: "(c) difference in words", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Count each sentence carefully.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The-government-has-introduced-a-new-law-to-reduce-plastic-waste = 11.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "A-new-law-to-reduce-plastic-waste-has-been-introduced = 10.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "11 − 10 = 1 word shorter.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 11 (b) 10 (c) 1",
          },
        },
        {
          id: "oles-u2-pp-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why technical terms and numbers should not be paraphrased.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase limits",
                statement: "Exact terms stay exact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Numbers and names are facts — changing them changes the meaning.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Technical terms have precise meanings with no safe synonym.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "If no good synonym exists, keep the original word.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "They are exact facts/terms — changing them changes the meaning.",
          },
        },
        {
          id: "oles-u2-pp-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Paraphrasing is NOT…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Reordering clauses" },
              { id: "b", text: "Keeping the facts" },
              { id: "c", text: "Translating loosely" },
              { id: "d", text: "Using synonyms" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Paraphrase",
                statement: "Same idea, different words — not translation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Loose translation can shift meaning; paraphrase keeps it exact.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Translating loosely",
          },
        },
        {
          id: "oles-u2-pp-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "Count the words in: 'Recycling helps the environment by reducing landfill.'",
          response: { type: "numeric", parts: [{ label: "words", answer: 7 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Count every word.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Recycling-helps-the-environment-by-reducing-landfill = 7 words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Seven words counted correctly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "7 words",
          },
        },
        {
          id: "oles-u2-pp-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "You are unsure of a good synonym while paraphrasing. The safest choice is to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Keep the original word" },
              { id: "b", text: "Guess a new word" },
              { id: "c", text: "Delete the word" },
              { id: "d", text: "Translate it" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase safety",
                statement: "Keep words with no good synonym.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Keeping the word preserves meaning; guessing risks error.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Keep the original word",
          },
        },
        {
          id: "oles-u2-pp-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how paraphrasing helps you stay inside a word limit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase and length",
                statement: "New wording can be more compact.",
              },
            ],
            steps: [
              {
                reasoning:
                  "You can choose shorter synonyms and tighter structures.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Reordering or combining sentences removes wasted words.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Paraphrasing lets you choose compact wording and structure to fit the limit.",
          },
        },
        {
          id: "oles-u2-pp-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Paraphrasing practice set.",
          parts: [
            { label: "a", prompt: "Define paraphrase.", marks: 2 },
            { label: "b", prompt: "Name two paraphrase techniques.", marks: 2 },
            { label: "c", prompt: "What must never change?", marks: 2 },
            {
              label: "d",
              prompt: "Why is copying worse than paraphrasing?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paraphrase",
                statement: "Same facts, different words.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Express the same idea in different words.",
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
                  "Any two: synonym swap, reorder, change voice, split/combine.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two valid techniques.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Facts, numbers, names, dates and technical terms.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct limits.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Copying is plagiarism and shows no understanding.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning:
                  "Paraphrasing proves comprehension and earns credit.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to marking.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) same idea new words (b) two techniques (c) facts unchanged (d) copying = plagiarism",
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
                descriptor: "Fewer than two.",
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
          id: "oles-u2-pp-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The verb 'reduce' can be safely paraphrased as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "cut" },
              { id: "b", text: "remove completely" },
              { id: "c", text: "ignore" },
              { id: "d", text: "increase" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Synonyms",
                statement: "Synonyms must keep meaning.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Cut' keeps the meaning of 'reduce'; the others change or remove it.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** cut",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u2-2-1-notes",
      title: "Summary rules — notes",
      summary: "The four rules and how to paraphrase safely.",
      sections: [
        {
          heading: "Four rules",
          body: "Main points only; own words; no opinions; inside the word limit. Anything else costs marks.",
        },
        {
          heading: "Paraphrase",
          body: "Swap synonyms, reorder clauses, change voice — keep every fact, number and name identical.",
        },
      ],
    },
  ],
};

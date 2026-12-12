import type { Lesson } from "../../../types.ts";

export const lesson43: Lesson = {
  id: "oles-u4-lesson-4-3",
  code: "4-3",
  title: "Planning compositions",
  goal: "I CAN plan a composition quickly and write with paragraph control.",
  standards: ["1120 Writing: planning"],
  vocabulary: [
    { term: "Plan", definition: "A brief outline of ideas before writing." },
    {
      term: "Paragraph",
      definition: "A block of sentences developing one idea.",
    },
    {
      term: "Topic sentence",
      definition: "The first sentence stating a paragraph's main idea.",
    },
    {
      term: "Transition",
      definition: "A word or phrase linking paragraphs and ideas.",
    },
    {
      term: "Draft",
      definition: "A first version improved before final submission.",
    },
  ],
  concepts: [
    {
      id: "oles-u4-plan",
      title: "Planning a composition",
      skill: "Create a quick outline covering opening, development and ending.",
      lesson: {
        sections: [
          {
            heading: "The three-part plan",
            body: "Every composition plan needs: an opening (hook + introduce idea), development (2-3 paragraphs each with one point), and an ending (conclusion or resolution). Write the plan as bullet points — it takes 5 minutes and saves rewriting.",
          },
          {
            heading: "Choosing the genre",
            body: "Match your plan to the task: narrative → story arc; descriptive → sensory focus list; argumentative → opinion + reason list. If the question gives a scenario, your plan must fit it exactly.",
          },
        ],
        keyFormulas: [
          {
            name: "Plan",
            statement:
              "Opening + development points + ending, as bullet points.",
          },
        ],
        workedExample: {
          problem:
            "Plan a 40-minute composition on 'A day I will never forget'.",
          solution:
            "Opening: what makes it unforgettable. Dev 1: the morning. Dev 2: the problem. Dev 3: how it ended. Ending: why it matters.",
        },
      },
      questions: [
        {
          id: "oles-u4-pl-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A composition plan should include…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nothing — just write" },
              { id: "b", text: "Every word of the essay" },
              { id: "c", text: "Only the ending" },
              { id: "d", text: "Opening, development and ending" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Plan",
                statement: "Opening, development, ending.",
              },
            ],
            steps: [
              {
                reasoning: "Three-part structure covers the composition.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Opening, development, ending",
          },
        },
        {
          id: "oles-u4-pl-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What form should a quick plan take?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan format",
                statement: "Bullet points, not full sentences.",
              },
            ],
            steps: [
              {
                reasoning: "Bullet points or short phrases — fast to write.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Full sentences waste planning time.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "Brief bullet points or short phrases.",
          },
        },
        {
          id: "oles-u4-pl-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a plan prevents 'waffling' in a composition.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan benefit",
                statement: "Keeps writing focused.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without a plan, writers repeat ideas or drift off-topic.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A plan gives each paragraph one clear job.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "This produces tighter, more coherent writing.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "A plan assigns each paragraph one job, preventing repetition and drift.",
          },
        },
        {
          id: "oles-u4-pl-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Planning compositions review.",
          parts: [
            { label: "a", prompt: "Name the three plan parts.", marks: 2 },
            { label: "b", prompt: "What form should the plan take?", marks: 2 },
            { label: "c", prompt: "How does genre affect the plan?", marks: 2 },
            { label: "d", prompt: "Why is a topic sentence useful?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Three parts; bullets; genre fit; topic sentences.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opening, development, ending.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "a", reasoning: "All three.", marks: 1, markCode: "AO3" },
              {
                part: "b",
                reasoning: "Bullet points or short phrases.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct format.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Narrative uses story arc; argument uses opinion+reasons.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct link.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "It states the paragraph's main idea for reader and writer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Improves coherence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) three parts (b) bullets (c) genre fit (d) states paragraph idea",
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
          id: "oles-u4-pl-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The development section of a composition plan contains…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only the title" },
              { id: "b", text: "2-3 points for body paragraphs" },
              { id: "c", text: "The exam questions" },
              { id: "d", text: "A bibliography" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Plan",
                statement: "Opening + development + ending.",
              },
            ],
            steps: [
              {
                reasoning: "Development holds the body paragraph points.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** 2-3 points for body paragraphs",
          },
        },
        {
          id: "oles-u4-pl-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A composition plan has 1 opening point, 3 development points and 1 ending point. How many bullet points is that?",
          response: {
            type: "numeric",
            parts: [{ label: "bullet points", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan format",
                statement: "Count the bullets.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 3 + 1 = 5 bullet points.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "5 bullet points",
          },
        },
        {
          id: "oles-u4-pl-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does a narrative plan differ from an argumentative plan?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Genre",
                statement: "Plan matches the genre.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Narrative uses a story arc: opening, events, resolution.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Argumentative uses opinion plus supporting reasons.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Narrative plans a story arc; argumentative plans an opinion with reasons.",
          },
        },
        {
          id: "oles-u4-pl-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A quick composition plan should be written as…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Full essays" },
              { id: "b", text: "Only headlines" },
              { id: "c", text: "Bullet points or short phrases" },
              { id: "d", text: "Nothing at all" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan format",
                statement: "Bullets, not sentences.",
              },
            ],
            steps: [
              {
                reasoning: "Bullets are fast to write in exam time.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Bullet points or short phrases",
          },
        },
        {
          id: "oles-u4-pl-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A 40-minute composition is split as: 5 minutes planning, 30 minutes writing, 5 minutes checking.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) writing minutes", answer: 30, unit: "min" },
              { label: "(b) non-writing minutes", answer: 10, unit: "min" },
              { label: "(c) total minutes", answer: 40, unit: "min" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Time allocation",
                statement: "Plan, write, check.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Writing takes 30 minutes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Planning + checking = 5 + 5 = 10 minutes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "30 + 10 = 40 minutes total.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 30 (b) 10 (c) 40",
          },
        },
        {
          id: "oles-u4-pl-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a composition plan must fit the given scenario exactly.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scenario",
                statement: "The task sets the frame.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The question gives a situation, genre and audience.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A plan that ignores the scenario writes the wrong piece.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Fitting the scenario shows task fulfilment.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The scenario defines what to write — the plan must serve it exactly.",
          },
        },
        {
          id: "oles-u4-pl-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A descriptive composition plan should list…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Statistics" },
              { id: "b", text: "A summary" },
              { id: "c", text: "Sensory details and focus points" },
              { id: "d", text: "A debate" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Genre",
                statement: "Description = sensory focus.",
              },
            ],
            steps: [
              {
                reasoning: "Descriptive plans collect what to see, hear, feel.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Sensory details and focus points",
          },
        },
        {
          id: "oles-u4-pl-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A plan has an opening point, 4 development points and an ending point. How many parts is that?",
          response: { type: "numeric", parts: [{ label: "parts", answer: 6 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan",
                statement: "Opening + development + ending.",
              },
            ],
            steps: [
              { reasoning: "1 + 4 + 1 = 6 parts.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "6 parts",
          },
        },
        {
          id: "oles-u4-pl-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "If a composition question gives a specific scenario, your plan must…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Change the topic" },
              { id: "b", text: "Fit it exactly" },
              { id: "c", text: "Be longer" },
              { id: "d", text: "Ignore it" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Scenario",
                statement: "Task defines the frame.",
              },
            ],
            steps: [
              {
                reasoning: "The scenario is the task's requirement.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Fit it exactly",
          },
        },
        {
          id: "oles-u4-pl-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "What should the ending point of a composition plan contain?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Plan",
                statement: "Ending = conclusion or resolution.",
              },
            ],
            steps: [
              {
                reasoning: "A conclusion, resolution or final thought.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It must close the composition's idea.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear answer.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "A conclusion, resolution or final thought that closes the piece.",
          },
        },
        {
          id: "oles-u4-pl-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Composition planning practice set.",
          parts: [
            { label: "a", prompt: "Name the three plan parts.", marks: 2 },
            { label: "b", prompt: "What form should the plan take?", marks: 2 },
            { label: "c", prompt: "How does genre affect the plan?", marks: 2 },
            { label: "d", prompt: "Why is a topic sentence useful?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Planning",
                statement: "Three parts; bullets; genre fit; topic sentences.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Opening, development, ending.",
                marks: 1,
                markCode: "AO1",
              },
              { part: "a", reasoning: "All three.", marks: 1, markCode: "AO3" },
              {
                part: "b",
                reasoning: "Bullet points or short phrases.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Correct format.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Narrative uses story arc; argument uses opinion+reasons.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct link.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "It states the paragraph's main idea for reader and writer.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Improves coherence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Links to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) three parts (b) bullets (c) genre fit (d) states paragraph idea",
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
          id: "oles-u4-pl-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "A topic sentence in a composition plan helps because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It assigns each paragraph one idea" },
              { id: "b", text: "It counts words" },
              { id: "c", text: "It is decorative" },
              { id: "d", text: "It replaces paragraphs" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence",
                statement: "States the paragraph's idea.",
              },
            ],
            steps: [
              {
                reasoning: "One idea per paragraph keeps writing focused.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Assigns each paragraph one idea",
          },
        },
      ],
    },
    {
      id: "oles-u4-paragraphs",
      title: "Paragraph control",
      skill: "Write paragraphs that each develop one clear idea.",
      lesson: {
        sections: [
          {
            heading: "One idea per paragraph",
            body: "A paragraph develops a single idea: topic sentence first, then explanation, example and detail. If you notice a second idea starting, begin a new paragraph. Short paragraphs (4-6 sentences) are readable; walls of text lose marks.",
          },
          {
            heading: "Transitions",
            body: "Link paragraphs with transitions: 'Furthermore' (add), 'However' (contrast), 'For example' (illustrate), 'As a result' (consequence), 'In conclusion' (ending). They show the examiner your ideas connect.",
          },
        ],
        keyFormulas: [
          {
            name: "Paragraph",
            statement:
              "Topic sentence → explanation → example → detail; one idea each.",
          },
        ],
        workedExample: {
          problem:
            "A paragraph starts 'Exercise is good for health.' then lists heart, weight and stress benefits. Good structure?",
          solution:
            "Yes — topic sentence states the idea, the three benefits are explanation/detail of that one idea.",
        },
      },
      questions: [
        {
          id: "oles-u4-pa-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A paragraph should develop…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "One main idea" },
              { id: "b", text: "The title" },
              { id: "c", text: "Five unrelated ideas" },
              { id: "d", text: "Only examples" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph",
                statement: "One idea per paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Each paragraph has a single focus.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** One main idea",
          },
        },
        {
          id: "oles-u4-pa-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two transition words and their functions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Transitions",
                statement: "However=contrast; for example=illustration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two correct pairs, e.g. 'however' (contrast), 'for example' (example), 'as a result' (consequence).",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Functions correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "e.g. 'however' = contrast; 'for example' = illustration.",
          },
        },
        {
          id: "oles-u4-pa-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why very long paragraphs lose marks.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph length",
                statement: "Readability and organisation.",
              },
            ],
            steps: [
              {
                reasoning: "Long paragraphs blur multiple ideas together.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The examiner cannot see clear organisation of ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Short focused paragraphs show control.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "They blur ideas and hide organisation — short focused paragraphs score better.",
          },
        },
        {
          id: "oles-u4-pa-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Paragraph control review.",
          parts: [
            { label: "a", prompt: "What is the topic sentence?", marks: 2 },
            { label: "b", prompt: "Name two transition words.", marks: 2 },
            { label: "c", prompt: "Why one idea per paragraph?", marks: 2 },
            { label: "d", prompt: "What makes paragraphs readable?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraphs",
                statement:
                  "Topic sentence + one idea + transitions + readable length.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "First sentence stating the paragraph's main idea.",
                marks: 1,
                markCode: "AO1",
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
                  "Any two: however, furthermore, for example, as a result, in addition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Keeps each paragraph focused and easy to follow.",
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
                  "Short length, clear topic sentence, logical order, transitions.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Multiple features.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Comprehensive answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) states idea (b) two transitions (c) focus (d) length+topic+transitions",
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
          id: "oles-u4-pa-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The topic sentence of a paragraph usually comes…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Always last" },
              { id: "b", text: "Only in the middle" },
              { id: "c", text: "First in the paragraph" },
              { id: "d", text: "Nowhere" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Topic sentence",
                statement: "Usually first.",
              },
            ],
            steps: [
              {
                reasoning: "It opens the paragraph with the main idea.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** First in the paragraph",
          },
        },
        {
          id: "oles-u4-pa-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A paragraph contains a topic sentence, 3 explanation sentences and 1 example sentence. How many sentences is that?",
          response: {
            type: "numeric",
            parts: [{ label: "sentences", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph",
                statement: "Count all sentences.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 3 + 1 = 5 sentences.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Five sentences total.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "5 sentences",
          },
        },
        {
          id: "oles-u4-pa-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two jobs that supporting sentences do inside a paragraph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph structure",
                statement: "Explain, exemplify, detail.",
              },
            ],
            steps: [
              {
                reasoning: "Any two: explain, give examples, add detail.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Both valid supporting jobs.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. explain the idea and give an example (also: add detail).",
          },
        },
        {
          id: "oles-u4-pa-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The transition word 'however' signals…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Conclusion" },
              { id: "b", text: "Addition" },
              { id: "c", text: "Example" },
              { id: "d", text: "Contrast" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Transitions",
                statement: "However = contrast.",
              },
            ],
            steps: [
              {
                reasoning: "'However' introduces an opposing idea.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Contrast",
          },
        },
        {
          id: "oles-u4-pa-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A composition has three paragraphs: P1 has 5 sentences, P2 has 4 sentences, P3 has 6 sentences.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) total sentences", answer: 15 },
              { label: "(b) paragraphs", answer: 3 },
              { label: "(c) average sentences per paragraph", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph control",
                statement: "Count and average.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "5 + 4 + 6 = 15 sentences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "15 ÷ 3 = 5 sentences average.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 15 (b) 3 (c) 5",
          },
        },
        {
          id: "oles-u4-pa-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the structure of a well-controlled paragraph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph",
                statement: "Topic → explanation → example → detail.",
              },
            ],
            steps: [
              {
                reasoning: "It opens with a topic sentence stating one idea.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Supporting sentences explain and illustrate that idea.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It stays a readable length of about 4-6 sentences.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear description.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Topic sentence first, then explanation/example/detail in 4-6 readable sentences.",
          },
        },
        {
          id: "oles-u4-pa-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "If a second, unrelated idea starts in the middle of a paragraph, you should…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Delete the idea" },
              { id: "b", text: "Start a new paragraph" },
              { id: "c", text: "Move it to the title" },
              { id: "d", text: "Continue anyway" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "One idea",
                statement: "New idea = new paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Each paragraph develops one idea only.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Start a new paragraph",
          },
        },
        {
          id: "oles-u4-pa-q12",
          difficulty: "core",
          totalMarks: 1,
          stem: "A 30-sentence composition uses paragraphs of 5 sentences each. How many paragraphs is that?",
          response: {
            type: "numeric",
            parts: [{ label: "paragraphs", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph control",
                statement: "Divide sentences by paragraph size.",
              },
            ],
            steps: [
              {
                reasoning: "30 ÷ 5 = 6 paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "6 paragraphs",
          },
        },
        {
          id: "oles-u4-pa-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The transition 'as a result' shows…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A consequence" },
              { id: "b", text: "A time order" },
              { id: "c", text: "An addition" },
              { id: "d", text: "A contrast" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Transitions",
                statement: "As a result = consequence.",
              },
            ],
            steps: [
              {
                reasoning: "It introduces the effect of what came before.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** A consequence",
          },
        },
        {
          id: "oles-u4-pa-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why do 'walls of text' — very long paragraphs — lose marks?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraph length",
                statement: "Readability and organisation.",
              },
            ],
            steps: [
              {
                reasoning: "They blur several ideas into one block.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The examiner cannot see clear paragraph organisation.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "They hide the organisation of ideas and reduce readability.",
          },
        },
        {
          id: "oles-u4-pa-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Paragraph control practice set.",
          parts: [
            { label: "a", prompt: "What is the topic sentence?", marks: 2 },
            { label: "b", prompt: "Name two transition words.", marks: 2 },
            { label: "c", prompt: "Why one idea per paragraph?", marks: 2 },
            { label: "d", prompt: "What makes paragraphs readable?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Paragraphs",
                statement:
                  "Topic sentence + one idea + transitions + readable length.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "First sentence stating the paragraph's main idea.",
                marks: 1,
                markCode: "AO1",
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
                  "Any two: however, furthermore, for example, as a result, in addition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Keeps each paragraph focused and easy to follow.",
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
                  "Short length, clear topic sentence, logical order, transitions.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Multiple features.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Comprehensive answer.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) states idea (b) two transitions (c) focus (d) length+topic+transitions",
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
          id: "oles-u4-pa-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "Paragraphs of 4-6 sentences are recommended because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It is a legal rule" },
              { id: "b", text: "They save paper" },
              { id: "c", text: "Examiners count sentences" },
              { id: "d", text: "They are readable and focused" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Readability",
                statement: "Short, focused paragraphs.",
              },
            ],
            steps: [
              {
                reasoning: "This length balances development with readability.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Readable and focused",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u4-4-3-notes",
      title: "Planning and paragraphs — notes",
      summary: "Outline first, then write focused paragraphs.",
      sections: [
        {
          heading: "Planning",
          body: "Bullet-point plan: opening, development, ending. Match the plan to the genre.",
        },
        {
          heading: "Paragraphs",
          body: "One idea each; topic sentence first; transitions link; 4-6 sentences is readable.",
        },
      ],
    },
  ],
};

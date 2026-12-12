import type { Lesson } from "../../../types.ts";

export const lesson13: Lesson = {
  id: "oles-u1-lesson-1-3",
  code: "1-3",
  title: "Main ideas and supporting details",
  goal: "I CAN distinguish the main idea of a paragraph from its supporting details.",
  standards: ["1120 Reading: main idea"],
  vocabulary: [
    {
      term: "Main idea",
      definition: "The most important point a paragraph or text makes.",
    },
    {
      term: "Supporting detail",
      definition: "Facts, examples or explanations that back up the main idea.",
    },
    {
      term: "Topic sentence",
      definition:
        "A sentence, often first, that states the paragraph's main idea.",
    },
    {
      term: "Gist",
      definition: "The general sense or essence of a text without detail.",
    },
    {
      term: "Distractor",
      definition:
        "An answer choice that is true somewhere but not the main point.",
    },
  ],
  concepts: [
    {
      id: "oles-u1-mainidea",
      title: "Finding the main idea",
      skill: "Identify the central point of a paragraph or whole text.",
      lesson: {
        sections: [
          {
            heading: "Main idea vs details",
            body: "Every paragraph usually has one main idea supported by details. The main idea answers 'what is this paragraph mostly about?' Details answer 'how do we know?' A main-idea answer must cover the whole paragraph — if it only fits one sentence, it is too narrow.",
          },
          {
            heading: "How to find it",
            body: "Read the first and last sentences of a paragraph first — the topic sentence is often there. Then check that every other sentence supports it. For a whole text, combine the paragraph main ideas and ignore examples and repetition.",
          },
        ],
        keyFormulas: [
          {
            name: "Main idea test",
            statement:
              "Must cover the whole paragraph; details only support it.",
          },
        ],
        workedExample: {
          problem:
            "Paragraph: 'Exercise improves health in many ways. It strengthens the heart, helps control weight, and reduces stress.' What is the main idea?",
          solution:
            "Main idea: exercise improves health. The three listed benefits are supporting details.",
        },
      },
      questions: [
        {
          id: "oles-u1-mi-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The main idea of a paragraph is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Its rarest word" },
              { id: "b", text: "Its first example" },
              { id: "c", text: "Its longest sentence" },
              { id: "d", text: "Its most important point" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Main idea",
                statement: "The most important point.",
              },
            ],
            steps: [
              {
                reasoning: "Main idea = central point of the paragraph.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Its most important point",
          },
        },
        {
          id: "oles-u1-mi-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What is a topic sentence?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement: "States the paragraph's main idea, often first.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A topic sentence states the main idea of the paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It is often the first or last sentence.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A sentence stating the paragraph's main idea, usually first or last.",
          },
        },
        {
          id: "oles-u1-mi-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Why can a true statement still be the wrong answer to a main-idea question?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea vs detail",
                statement: "Main idea must cover the whole paragraph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A detail is true but covers only part of the paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "The main idea must include every supporting detail.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "So a narrow-but-true choice is a distractor.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explains the trap clearly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "True details are too narrow — the main idea must cover the whole paragraph.",
          },
        },
        {
          id: "oles-u1-mi-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Main idea skills review.",
          parts: [
            { label: "a", prompt: "Define main idea.", marks: 2 },
            { label: "b", prompt: "What is a topic sentence?", marks: 2 },
            {
              label: "c",
              prompt: "How do you find the main idea of a whole text?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Why are details wrong as main-idea answers?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea",
                statement:
                  "Central point covering the whole text; details only support.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The main idea is the most important point a paragraph or text makes.",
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
                  "A sentence, often first or last, stating the paragraph's main idea.",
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
                  "Combine the main ideas of each paragraph; ignore examples and repetition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Details are true but cover only part of the text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Main idea must include all details.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Names the distractor trap.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) central point (b) states paragraph idea (c) combine paragraphs (d) details too narrow",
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
                descriptor: "Correct method.",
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
                descriptor: "Narrowness explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "States details are partial only.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u1-mi-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A main-idea answer is correct only if it…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Uses the rarest vocabulary" },
              { id: "b", text: "Mentions just one example" },
              { id: "c", text: "Repeats the first sentence word for word" },
              { id: "d", text: "Covers the whole paragraph" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea test",
                statement: "Must cover the whole paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Only a whole-paragraph answer is the main idea.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Covers the whole paragraph",
          },
        },
        {
          id: "oles-u1-mi-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "Read: 'Exercise improves health in many ways. It strengthens the heart. It helps control weight. It reduces stress. Doctors recommend daily activity.' How many sentences give supporting details?",
          response: {
            type: "numeric",
            parts: [{ label: "supporting sentences", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Details",
                statement: "Sentences that back up the main idea.",
              },
            ],
            steps: [
              {
                reasoning:
                  "After the topic sentence, four sentences support it: strengthens, helps, reduces, doctors recommend.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "4 supporting sentences",
          },
        },
        {
          id: "oles-u1-mi-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "A paragraph begins 'Libraries are more than book places.' It then describes computers, meeting rooms and quiet study areas. State the main idea in your own words.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea",
                statement: "Central point covering the whole paragraph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Libraries offer more than books — they have many uses.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Stated as a general point covering all the details.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Libraries offer more than books — computers, meeting rooms and study space.",
          },
        },
        {
          id: "oles-u1-mi-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "A text argues that homework helps students revise. One answer choice says 'Students should have less homework.' This choice is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The main idea" },
              { id: "b", text: "An opinion, not the main idea" },
              { id: "c", text: "A supporting detail" },
              { id: "d", text: "The title" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Distractor",
                statement: "True-sounding opinions are not the text's point.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The text reports homework's benefit; the choice adds a personal view.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** An opinion, not the main idea",
          },
        },
        {
          id: "oles-u1-mi-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A text has three paragraphs: Paragraph 1 is about saving money, Paragraph 2 about helping the environment, Paragraph 3 about building community.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) paragraphs", answer: 3 },
              { label: "(b) topic sentences", answer: 3 },
              { label: "(c) main ideas in the whole text", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Whole-text main idea",
                statement: "Combine paragraph ideas into one overall point.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The text is described as having three paragraphs.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Each paragraph normally has one topic sentence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning:
                  "The whole text has one combined main idea covering all three paragraphs.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 3 (b) 3 (c) 1",
          },
        },
        {
          id: "oles-u1-mi-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between finding the main idea of one paragraph and of a whole text.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea levels",
                statement: "Paragraph idea vs combined text idea.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One paragraph has one main idea supported by its own details.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A whole text combines the main ideas of all its paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Examples and repetition across paragraphs are ignored.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear contrast explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Paragraph: one point. Whole text: all paragraph ideas combined into one overall point.",
          },
        },
        {
          id: "oles-u1-mi-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The topic sentence is most often found…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Inside the longest sentence" },
              { id: "b", text: "In the footnotes" },
              {
                id: "c",
                text: "As the first or last sentence of the paragraph",
              },
              { id: "d", text: "Only in the title" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement: "Often first or last.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Topic sentences usually open or close the paragraph.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** First or last sentence",
          },
        },
        {
          id: "oles-u1-mi-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A paragraph has 7 sentences. One is the topic sentence and two are examples. How many supporting detail sentences remain?",
          response: {
            type: "numeric",
            parts: [{ label: "detail sentences", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sentence roles",
                statement: "Topic + examples + details = all sentences.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Subtract the topic sentence and the two examples: 7 - 1 - 2 = 4.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Four sentences remain as supporting details.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "4 detail sentences",
          },
        },
        {
          id: "oles-u1-mi-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which choice best states the main idea? 'Volunteers cleaned the river on Saturday. They collected over 200 bags of rubbish. The council thanked them for their work.'",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Volunteers' clean-up made a difference" },
              { id: "b", text: "Saturday is a good day" },
              { id: "c", text: "There are 200 bags of rubbish" },
              { id: "d", text: "The council gives thanks" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea",
                statement: "Must cover every sentence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only (a) covers the whole paragraph; the others are details.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** Volunteers' clean-up made a difference",
          },
        },
        {
          id: "oles-u1-mi-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why might a paragraph's main idea appear at the end rather than the beginning?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Topic sentence position",
                statement: "It can come first, last or be implied.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Some paragraphs build an argument and state the point last.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "You must read the whole paragraph before deciding.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The paragraph may build to its point, so the whole paragraph must be read.",
          },
        },
        {
          id: "oles-u1-mi-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Main idea practice set.",
          parts: [
            {
              label: "a",
              prompt: "State the main-idea test in one sentence.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Name two places to look for the topic sentence.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "How do you find the main idea of a whole text?",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "A student chooses a true detail as the main idea. What went wrong?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Main idea",
                statement:
                  "Whole-paragraph coverage; combine ideas for whole texts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The answer must cover the whole paragraph, not one part.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Correct test stated.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "The first and last sentences of the paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Both positions named.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Combine the main ideas of each paragraph; ignore examples and repetition.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct method.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "A detail is true but covers only part of the paragraph.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning:
                  "The main idea must include every supporting detail.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Names the distractor trap.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) whole-paragraph coverage (b) first/last (c) combine paragraphs (d) detail too narrow",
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
                descriptor: "Correct method.",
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
                descriptor: "Narrowness explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "States details are partial only.",
                part: "d",
              },
            ],
          },
        },
        {
          id: "oles-u1-mi-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "A supporting detail differs from the main idea because it…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Repeats the title" },
              { id: "b", text: "Is always false" },
              { id: "c", text: "Is the longest sentence" },
              { id: "d", text: "Covers only part of the paragraph" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Supporting detail",
                statement: "Backs up part of the main idea.",
              },
            ],
            steps: [
              {
                reasoning: "Details support the idea but cover only a portion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Covers only part of the paragraph",
          },
        },
      ],
    },
    {
      id: "oles-u1-gist",
      title: "Gist and skimming",
      skill:
        "Get the general sense of a text quickly before reading in detail.",
      lesson: {
        sections: [
          {
            heading: "Skimming for gist",
            body: "Skimming means reading quickly for the general sense: read the title, first sentence of each paragraph, and any bold or numbered points. You are not studying — you are building a map of the text.",
          },
          {
            heading: "When to skim",
            body: "Skim before answering questions so you know the topic, the order of ideas, and which paragraph probably holds each answer. Then read in detail only where needed.",
          },
        ],
        keyFormulas: [
          {
            name: "Skim points",
            statement: "Title + first sentences + signposts = gist map.",
          },
        ],
        workedExample: {
          problem:
            "A six-paragraph text is about school canteens. Paragraph 3 starts 'Prices are the biggest complaint.' Where would a question about cost be answered?",
          solution:
            "Paragraph 3 — the first sentence signals the topic is prices/cost.",
        },
      },
      questions: [
        {
          id: "oles-u1-gist-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Skimming is reading…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Quickly for the general sense" },
              { id: "b", text: "Every word carefully" },
              { id: "c", text: "The questions first" },
              { id: "d", text: "Only the last paragraph" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Skimming",
                statement: "Quick read for gist.",
              },
            ],
            steps: [
              {
                reasoning: "Skim = fast overview, not detail.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Quickly for the general sense",
          },
        },
        {
          id: "oles-u1-gist-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which three things should you look at when skimming?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim targets",
                statement: "Title, first sentences, signposts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Title, first sentence of each paragraph, and signpost/bold words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Correct set of skim targets.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Title; first sentence of each paragraph; signposts or highlighted words.",
          },
        },
        {
          id: "oles-u1-gist-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why skimming before detailed reading improves your answers.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim benefit",
                statement: "Builds a map of the text before detail work.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Skimming reveals the topic and structure of the whole text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "You learn which paragraph covers which idea.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Then detailed reading is targeted — faster and more accurate.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Clear benefit explained.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Skimming builds a map so detailed reading is targeted and accurate.",
          },
        },
        {
          id: "oles-u1-gist-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Gist and skimming review.",
          parts: [
            { label: "a", prompt: "Define skimming.", marks: 2 },
            { label: "b", prompt: "Name three skim targets.", marks: 3 },
            { label: "c", prompt: "What is the 'gist' of a text?", marks: 2 },
            { label: "d", prompt: "When should you skim?", marks: 2 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skimming",
                statement: "Quick read for general sense before detail.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Skimming = reading quickly for the general sense, not every word.",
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
                  "Any three: title, first sentences, signposts, bold/numbered points.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three valid targets.",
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
                  "The general sense or essence of the text without detail.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Correct definition.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Before answering questions and before detailed reading.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct timing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) quick read for gist (b) three targets (c) general sense (d) before questions",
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
                descriptor: "Three valid targets.",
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
                descriptor: "Correct timing.",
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
          id: "oles-u1-gist-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The 'gist' of a text is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every word memorised" },
              { id: "b", text: "Only the last paragraph" },
              { id: "c", text: "A full translation" },
              { id: "d", text: "Its general sense without detail" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Gist",
                statement: "General sense of the text.",
              },
            ],
            steps: [
              {
                reasoning: "Gist = the essence, not the detail.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** General sense without detail",
          },
        },
        {
          id: "oles-u1-gist-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "A six-paragraph text is about to be skimmed. How many paragraph-opening sentences should you read?",
          response: {
            type: "numeric",
            parts: [{ label: "sentences", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim targets",
                statement: "First sentence of each paragraph.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One first sentence per paragraph: 6 paragraphs give 6 sentences.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "6 sentences",
          },
        },
        {
          id: "oles-u1-gist-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should you read the title before you start reading a text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Title",
                statement: "Signals the topic first.",
              },
            ],
            steps: [
              {
                reasoning: "The title announces the topic before you read.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It prepares you and helps you anticipate the content.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The title signals the topic and prepares you for the content.",
          },
        },
        {
          id: "oles-u1-gist-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "While skimming a text, you should read…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Every word very slowly" },
              { id: "b", text: "Only the questions" },
              { id: "c", text: "The title, first sentences and signposts" },
              { id: "d", text: "Only the last line" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim targets",
                statement: "Title + first sentences + signposts.",
              },
            ],
            steps: [
              {
                reasoning: "These three give the gist map.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Title, first sentences and signposts",
          },
        },
        {
          id: "oles-u1-gist-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "You have 10 minutes to skim a six-paragraph text before answering questions. Your plan: 1 minute for the title, then 1 minute for the first sentence of each paragraph.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) minutes for the title", answer: 1, unit: "min" },
              {
                label: "(b) minutes for paragraph openings",
                answer: 6,
                unit: "min",
              },
              { label: "(c) total minutes used", answer: 7, unit: "min" },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim timing",
                statement: "Budget a minute per skim target.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The plan gives 1 minute for the title.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Six paragraphs at 1 minute each = 6 minutes.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "1 + 6 = 7 minutes total.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 1 (b) 6 (c) 7",
          },
        },
        {
          id: "oles-u1-gist-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between skimming and scanning.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Skim vs scan",
                statement: "Skim = gist; scan = find specific information.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Skimming reads quickly for the general sense of the whole text.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Scanning searches for one specific piece of information, e.g. a name or date.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Skim is done first; scan is done when a question needs a detail.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear contrast.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Skim for gist first; scan for specific details when answering.",
          },
        },
        {
          id: "oles-u1-gist-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Bold or numbered points in a text are useful when skimming because…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They are always examples" },
              { id: "b", text: "They are the longest sentences" },
              { id: "c", text: "They are signposts to key ideas" },
              { id: "d", text: "They repeat the title" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Signposts",
                statement: "Highlight key points.",
              },
            ],
            steps: [
              {
                reasoning: "Signposts mark important ideas for the skim map.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Signposts to key ideas",
          },
        },
        {
          id: "oles-u1-gist-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "From this list — title, first sentences, signposts, every example, the writer's biography — count the real skim targets.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) skim targets", answer: 3 },
              { label: "(b) items to skip", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim targets",
                statement: "Title, first sentences, signposts.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Title, first sentences and signposts = 3 targets.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Every example and the biography are not skim targets = 2 skipped.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 3 (b) 2",
          },
        },
        {
          id: "oles-u1-gist-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which sentence is the best signpost for a paragraph about exam stress?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Bananas are yellow." },
              { id: "b", text: "Many students feel anxious before tests." },
              { id: "c", text: "The school has a canteen." },
              { id: "d", text: "Last week was sunny." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Signpost",
                statement: "First sentence reveals the paragraph topic.",
              },
            ],
            steps: [
              {
                reasoning: "Only (a) signals the topic of stress.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** Many students feel anxious before tests.",
          },
        },
        {
          id: "oles-u1-gist-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how skimming helps you locate the answers to questions.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim benefit",
                statement: "Maps topic to paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Skimming shows which paragraph covers which idea.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "You then read that paragraph in detail for the answer.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Skimming maps ideas to paragraphs so detailed reading is targeted.",
          },
        },
        {
          id: "oles-u1-gist-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Skimming practice set.",
          parts: [
            { label: "a", prompt: "Define skimming.", marks: 2 },
            { label: "b", prompt: "Name two skim targets.", marks: 2 },
            {
              label: "c",
              prompt: "Why skim before answering questions?",
              marks: 2,
            },
            {
              label: "d",
              prompt: "What should you do after skimming?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skimming",
                statement: "Quick read for gist before detail.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Reading quickly for the general sense, not every word.",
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
                  "Any two: title, first sentences, signposts, bold/numbered points.",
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
                reasoning:
                  "It builds a map of topic and structure before detail work.",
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
                reasoning: "Read in detail only where needed to find answers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Targeted reading saves time.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Completes the skim-then-detail method.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) quick read for gist (b) two targets (c) builds map (d) read detail where needed",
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
          id: "oles-u1-gist-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "After skimming a text, the next step is to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Write the summary immediately" },
              { id: "b", text: "Stop reading entirely" },
              { id: "c", text: "Memorise every word" },
              { id: "d", text: "Read in detail where needed" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Skim then detail",
                statement: "Skim first, detail where needed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Skimming builds the map; detailed reading finds answers.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Read in detail where needed",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u1-1-3-notes",
      title: "Main ideas and gist — notes",
      summary: "Central points, topic sentences and skimming technique.",
      sections: [
        {
          heading: "Main idea vs detail",
          body: "The main idea covers the whole paragraph; details only support it. A true detail can still be a wrong main-idea answer.",
        },
        {
          heading: "Skimming",
          body: "Read title + first sentences + signposts to map the text before answering. Gist = general sense without detail.",
        },
      ],
    },
  ],
};

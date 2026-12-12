import type { Lesson } from "../../../types.ts";

export const lesson53: Lesson = {
  id: "cile-u5-lesson-5-3",
  code: "5-3",
  title: "Expository writing: cohesion and paragraphing",
  goal: "I CAN organise ideas into coherent paragraphs using cohesive devices, signposting and logical flow.",
  standards: ["0861 Writing: cohesion and organisation"],
  vocabulary: [
    {
      term: "Cohesion",
      definition:
        "The way ideas connect within and between sentences and paragraphs.",
    },
    {
      term: "Cohesive device",
      definition:
        "Words or phrases that link ideas — pronouns, connectives, repetition, synonyms.",
    },
    {
      term: "Signposting",
      definition:
        "Language that guides the reader — 'first', 'in contrast', 'as a result'.",
    },
    {
      term: "Topic sentence",
      definition: "The sentence stating a paragraph's main idea.",
    },
    {
      term: "Logical flow",
      definition:
        "The order in which ideas develop — cause-effect, problem-solution, chronological.",
    },
    {
      term: "Transition",
      definition: "The move from one idea or paragraph to the next.",
    },
  ],
  concepts: [
    {
      id: "cile-u5-cohesion",
      title: "Cohesion and paragraphing",
      skill:
        "Use cohesive devices and paragraph structure to create logical, readable text.",
      lesson: {
        sections: [
          {
            heading: "Cohesive devices",
            body: "- **Connectives**: 'however', 'therefore', 'for example' — signal relationships.\n- **Pronouns**: 'it', 'they', 'this' — avoid repetition.\n- **Repetition/synonyms**: repeat key terms or use synonyms for variety.\n- **Reference**: 'the former', 'the latter' — link back to earlier ideas.",
          },
          {
            heading: "Paragraph structure",
            body: "- **Topic sentence**: states the paragraph's main idea.\n- **Supporting sentences**: evidence, explanation, examples.\n- **Linking sentence**: connects to the next paragraph.\n\nOne paragraph = one idea. If a paragraph has two ideas, split it.",
          },
          {
            heading: "Signposting and flow",
            body: "- **Signposts**: 'In addition', 'On the other hand', 'As a result' — tell the reader where the argument is going.\n- **Logical flow**: cause-effect, problem-solution, chronological — choose the order that makes sense.\n- **Transitions**: the last sentence of a paragraph should connect to the first of the next.",
          },
        ],
        keyFormulas: [
          {
            name: "Cohesion toolkit",
            statement:
              "Connectives + pronouns + repetition + signposting = text that flows logically.",
          },
        ],
        workedExample: {
          problem:
            "Two disconnected sentences: 'Solar power is clean. It is expensive.' Improve cohesion.",
          solution:
            "'Solar power is clean; however, it remains expensive.' The connective 'however' signals contrast — the relationship is now explicit.",
        },
      },
      questions: [
        {
          id: "cile-u5-coh-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which word best connects two contrasting ideas?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "First" },
              { id: "b", text: "For example" },
              { id: "c", text: "However" },
              { id: "d", text: "Because" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Contrastive connective",
                statement: "'However' signals contrast between ideas.",
              },
            ],
            steps: [
              {
                reasoning: "'However' marks opposition or contrast.",
                working: "\\text{'however'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** However",
            commonErrors: [
              "Choosing 'because' — that signals cause, not contrast.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why is a topic sentence important in a paragraph?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement:
                  "It states the paragraph's main idea, guiding the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It tells the reader what the paragraph is about before details begin.",
                working: "\\text{guide}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It keeps the paragraph focused — all sentences support it.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The topic sentence states the paragraph's main idea upfront, guiding the reader and keeping all supporting sentences focused on one point.",
            commonErrors: [
              "Saying 'it is the first sentence' — position matters less than function.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student's paragraph reads: 'Solar power is clean. Solar power is expensive. Solar power is intermittent. Solar power is growing.' Improve the cohesion by varying sentence structure and adding connectives.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesion",
                statement:
                  "Vary structure, use connectives, avoid repetitive subject-first sentences.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: repetitive 'Solar power is...' — monotonous.",
                working: "\\text{repetitive}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: vary structure — 'Although clean, solar power remains expensive; moreover, it is intermittent. Despite this, adoption is growing.'",
                working: "\\text{varied}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Connectives signal relationships: contrast ('although'), addition ('moreover'), concession ('despite').",
                working: "\\text{connectives}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: flows logically, easier to read.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Although clean, solar power remains expensive and intermittent; despite this, adoption continues to grow.' — varied structure and connectives create logical flow.",
            commonErrors: [
              "Just adding 'and' between sentences — cohesion requires varied connectives and structure.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are organising a multi-paragraph explanation of a topic.",
          parts: [
            {
              label: "a",
              prompt: "Write a topic sentence for one paragraph.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write two sentences that support it with cohesive devices.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Write a linking sentence to the next paragraph.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Explain how your paragraphing guides the reader.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Paragraph cohesion",
                statement:
                  "Topic sentence + supporting detail + linking sentence = coherent paragraph.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Topic sentence states one clear idea.",
                working: "\\text{topic}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Sentence is focused and specific.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning:
                  "Two supporting sentences with evidence/explanation.",
                working: "\\text{support}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Cohesive devices used (connectives, pronouns).",
                working: "\\text{cohesion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Clear and accurate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Linking sentence connects to next idea.",
                working: "\\text{link}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Transition is logical.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Explanation of how paragraphing guides reader.",
                working: "\\text{guidance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Accurate and clear.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear topic sentence (b) cohesive supporting sentences (c) logical linking sentence (d) paragraphing explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear topic sentence.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Cohesive, supportive sentences.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Logical transition.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Guidance explained.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (b) adding facts without cohesive devices — cohesion is about connection, not just content.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these is a cohesive device?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A capital letter" },
              { id: "b", text: "A full stop" },
              { id: "c", text: "The pronoun 'it'" },
              { id: "d", text: "The page number" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cohesive device",
                statement:
                  "Words or phrases that link ideas — pronouns, connectives, reference.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'It' links back to a previous noun — classic pronominal cohesion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The pronoun 'it'",
            commonErrors: [
              "Choosing punctuation — cohesive devices are words or phrases, not punctuation.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why does cohesion matter for the reader?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesion",
                statement:
                  "Cohesive devices make relationships between ideas explicit, reducing reader effort.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without cohesion the reader must guess how sentences relate — comprehension slows.",
                working: "\\text{guesswork}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "With cohesion, logic is signalled — the reader follows the argument smoothly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Cohesion makes the relationships between ideas explicit; without it readers must guess the logic, while with it they follow the text smoothly — clarity and persuasiveness both improve.",
            commonErrors: [
              "Saying cohesion is 'just decoration' — it carries the logical structure of the text.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Read this passage: 'Solar power is clean. It is also expensive. However, it reduces emissions.'",
          response: {
            type: "numeric",
            parts: [
              { label: "Pronouns used cohesively", answer: 2 },
              { label: "Contrast connectives", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesive devices",
                statement:
                  "Pronouns ('it') and connectives ('however') create cohesion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'It' appears twice, each referring back to solar power = 2 pronouns.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "'However' is the only contrast connective = 1.",
                working: "1",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2 pronouns, 1 connective",
            commonErrors: [
              "Counting 'solar power' as a device — count only linking words.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is the function of a topic sentence?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To introduce the whole essay" },
              { id: "b", text: "To state the paragraph's main idea" },
              { id: "c", text: "To list examples" },
              { id: "d", text: "To end the paragraph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Topic sentence",
                statement:
                  "The topic sentence states the paragraph's single main idea.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Supporting sentences then develop the idea the topic sentence announces.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** To state the paragraph's main idea",
            commonErrors: [
              "Choosing (a) — topic sentences open, not close, paragraphs.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve the cohesion of these sentences: 'Solar power is clean. It is expensive. Many countries use it.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesive rewriting",
                statement:
                  "Connectives reveal the relationship between ideas — add them to disconnected sentences.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the relationship: clean vs expensive is a contrast.",
                working: "\\text{contrast}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add a contrast connective: 'however', 'although', 'yet'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Link 'Many countries use it' logically — e.g. 'Despite this' or 'Nevertheless'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: one flowing sentence or tight pair with explicit logic.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'Solar power is clean; however, it remains expensive. Despite this, many countries use it.' — contrast and concession now explicit.",
            commonErrors: [
              "Joining sentences with 'and' only — that hides the contrast rather than signalling it.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A paragraph develops two unrelated ideas: the history of the bicycle and the chemistry of paint. How many paragraphs should it become?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs needed", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph unity",
                statement:
                  "One paragraph = one idea; two unrelated ideas require two paragraphs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Two distinct ideas must be split into 2 paragraphs.",
                working: "2",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "2",
            commonErrors: [
              "Answering 1 — keeping two ideas in one paragraph breaks paragraph unity.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do 'the former' and 'the latter' do in a text?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Show strong emotion" },
              {
                id: "b",
                text: "Refer back to previously mentioned items without repeating them",
              },
              { id: "c", text: "Introduce new topics" },
              { id: "d", text: "Signal the end of a paragraph" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Reference",
                statement:
                  "'The former/latter' link back to earlier items — a cohesive device.",
              },
            ],
            steps: [
              {
                reasoning:
                  "They avoid repetition while keeping reference clear.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(b)** Refer back to previously mentioned items without repeating them",
            commonErrors: [
              "Confusing them with connectives — they are referential devices.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the three-part structure of a well-organised paragraph.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph structure",
                statement:
                  "Topic sentence → supporting sentences → linking sentence.",
              },
            ],
            steps: [
              {
                reasoning: "Topic sentence states the main idea first.",
                working: "\\text{topic}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Supporting sentences give evidence, explanation and examples.",
                working: "\\text{support}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Linking sentence connects to the next paragraph, maintaining flow.",
                working: "\\text{link}",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "A topic sentence states the idea; supporting sentences develop it with evidence and examples; a linking sentence connects forward to the next paragraph.",
            commonErrors: [
              "Omitting the linking sentence — paragraphs then feel abrupt.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A paragraph has 1 topic sentence, 4 supporting sentences and 1 concluding sentence. How many sentences should be dedicated to linking this paragraph to the next?",
          response: {
            type: "numeric",
            parts: [{ label: "Linking sentences", answer: 1 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Linking sentence",
                statement:
                  "One linking sentence per paragraph boundary maintains flow.",
              },
            ],
            steps: [
              {
                reasoning:
                  "One paragraph needs one link to the next — 1 linking sentence.",
                working: "1",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "1",
            commonErrors: [
              "Answering 6 — counting all sentences rather than the single linking sentence.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which phrase is a signpost telling the reader what comes next?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Blue and round" },
              { id: "b", text: "The cat sat" },
              { id: "c", text: "As a result" },
              { id: "d", text: "Yesterday afternoon" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Signposting",
                statement:
                  "Signposts announce the logical direction — 'as a result' signals consequence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'As a result' tells the reader a consequence follows.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** As a result",
            commonErrors: [
              "Choosing content phrases — signposts are discourse markers, not content.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A paragraph reads: 'Recycling reduces landfill. It saves energy. Paper can be recycled. Glass can be recycled.' Identify two cohesion problems and fix them.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesion repair",
                statement:
                  "Problems: abrupt topic shifts and missing connectives; fixes: signposting and logical grouping.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem 1: the jump from benefits (landfill, energy) to materials (paper, glass) has no transition.",
                working: "\\text{topic shift}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Problem 2: 'Paper can be recycled. Glass can be recycled.' is repetitive — no cohesion or variety.",
                working: "\\text{repetition}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix 1: add a signpost such as 'This is possible because' or split into two paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix 2: use 'both', 'for example' or vary structure.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: grouped ideas with explicit logical flow.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Problems: abrupt shift from benefits to materials, and repetitive structure. Fixed: 'Recycling reduces landfill waste and saves energy. This is possible because materials such as paper and glass can be processed and reused.' — benefits linked to mechanism with a connective.",
            commonErrors: [
              "Adding random connectives without fixing the underlying grouping of ideas.",
            ],
          },
        },
        {
          id: "cile-u5-coh-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a short expository paragraph on a topic of your choice (e.g. why exercise matters, how bees make honey).",
          parts: [
            {
              label: "a",
              prompt:
                "Write a topic sentence stating the paragraph's main idea.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Write two supporting sentences with specific detail.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Add three cohesive devices (connective, pronoun or reference) and identify each.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a linking sentence and explain how it connects to the next paragraph.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cohesive paragraph",
                statement:
                  "Topic sentence + support + cohesive devices + linking sentence = readable paragraph.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Topic sentence states one clear main idea.",
                working: "\\text{topic}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Idea is specific, not vague.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Two supporting sentences with concrete detail.",
                working: "\\text{support}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Details are relevant to the topic sentence.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Three genuine cohesive devices used correctly.",
                working: "\\text{devices}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Each device is identified accurately.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Linking sentence points forward logically.",
                working: "\\text{link}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connection to next paragraph explained.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Transition is smooth and purposeful.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) clear topic sentence (b) two detailed supports (c) three identified cohesive devices (d) purposeful link explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear specific topic sentence.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or multiple ideas.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Relevant detailed support.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Generic.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Three correct devices identified.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or misidentified.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Smooth purposeful transition.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial link.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) listing devices that are not actually present in the paragraph.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u5-logical-flow",
      title: "Logical organisation",
      skill:
        "Organise ideas using logical patterns — cause-effect, problem-solution, chronological — for clarity.",
      lesson: {
        sections: [
          {
            heading: "Logical patterns",
            body: "- **Cause-effect**: why something happens → what it causes. 'Because X, therefore Y.'\n- **Problem-solution**: identify problem → propose solution → evaluate.\n- **Chronological**: steps in time order.\n- **Compare-contrast**: similarities and differences side by side.\n- **General-specific**: broad idea → supporting details.",
          },
          {
            heading: "Choosing the right pattern",
            body: "The pattern should match the content:\n\n- Explaining a process → chronological.\n- Arguing a point → problem-solution or cause-effect.\n- Comparing options → compare-contrast.\n- Teaching a concept → general-specific.",
          },
          {
            heading: "Signalling the pattern",
            body: "Tell the reader which pattern you are using:\n\n- 'First... then... finally' signals chronological.\n- 'The problem is... one solution...' signals problem-solution.\n- 'On one hand... on the other' signals contrast.\n\nClear signposting prevents confusion.",
          },
        ],
        keyFormulas: [
          {
            name: "Logical flow",
            statement:
              "Choose the pattern that matches the content, then signal it clearly with connectives and structure.",
          },
        ],
        workedExample: {
          problem:
            "Organise: 'Schools should start later. Teenagers need sleep. Sleep improves learning. Some schools already do this.'",
          solution:
            "Problem-solution: 'The problem is early start times conflict with adolescent sleep needs. Schools that start later report better outcomes. Therefore, schools should delay start times.' — problem → evidence → conclusion.",
        },
      },
      questions: [
        {
          id: "cile-u5-flow-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which pattern fits 'how to make bread' best?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Chronological" },
              { id: "b", text: "Problem-solution" },
              { id: "c", text: "Compare-contrast" },
              { id: "d", text: "Cause-effect" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Chronological",
                statement: "Processes are explained in time order.",
              },
            ],
            steps: [
              {
                reasoning: "Making bread is a sequence of steps in time.",
                working: "\\text{steps}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Chronological",
            commonErrors: [
              "Choosing cause-effect — the recipe is sequential, not causal.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why 'problem-solution' is an effective structure for persuasive writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Problem-solution",
                statement:
                  "It mirrors how readers think — identify the problem, then want the solution.",
              },
            ],
            steps: [
              {
                reasoning:
                  "It establishes a need before offering the answer — builds logical momentum.",
                working: "\\text{need → answer}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Readers are more persuaded when they see the problem is real.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Problem-solution mirrors natural reasoning — establishing the problem first makes readers receptive to the solution, building logical persuasion.",
            commonErrors: [
              "Saying 'it is easier to write' — the effectiveness is psychological, not practical.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes an argument with no clear logical pattern — ideas jump randomly. Explain how signposting would fix this.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Signposting",
                statement:
                  "Connectives and structural cues tell readers the logical relationship between ideas.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: random order — reader cannot follow the logic.",
                working: "\\text{random}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: choose a pattern (problem-solution, cause-effect) and signal it.",
                working: "\\text{pattern+signal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use connectives: 'therefore', 'however', 'as a result' to mark relationships.",
                working: "\\text{connectives}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: reader can follow the argument's logic easily.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Signposting — choosing a logical pattern and marking it with connectives ('therefore', 'however') — lets readers follow the argument's reasoning instead of guessing at random jumps.",
            commonErrors: [
              "Adding transitions without choosing an underlying pattern — signposts need a logical structure to signal.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are organising a written explanation or argument on a topic of your choice.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the logical pattern that best fits your content.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Justify why this pattern suits the content.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Write three signposting phrases you would use.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how the pattern guides the reader's understanding.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Logical organisation",
                statement:
                  "Pattern must match content; signposting must be explicit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pattern identified clearly.",
                working: "\\text{pattern}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Pattern is appropriate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Justification links pattern to content type.",
                working: "\\text{justification}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Reasoning is sound.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Three appropriate signposting phrases.",
                working: "\\text{signposts}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Phrases match the pattern.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "How pattern guides understanding explained.",
                working: "\\text{guidance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Reader experience addressed.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Conclusion clear.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) appropriate pattern (b) justified choice (c) three signposts (d) reader guidance explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Appropriate pattern.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Sound justification.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Appropriate signposts.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Reader guidance explained.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) listing connectives without matching them to the chosen pattern.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which connective best signals a cause-effect relationship?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Similarly" },
              { id: "b", text: "However" },
              { id: "c", text: "Therefore" },
              { id: "d", text: "For example" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Cause-effect signpost",
                statement: "'Therefore' and 'as a result' mark consequence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Therefore' signals that what follows results from what came before.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Therefore",
            commonErrors: [
              "Choosing 'however' — that signals contrast, not consequence.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should the logical pattern match the content of a text?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Pattern-content match",
                statement:
                  "The structure must mirror how the content actually works.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A mismatched pattern distorts the content — e.g. chronological order for an argument hides the reasoning.",
                working: "\\text{distortion}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A matched pattern lets the reader follow naturally — process as steps, argument as problem-solution.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The pattern must mirror the content's own logic: processes need chronological order, arguments need problem-solution — mismatches confuse readers and distort meaning.",
            commonErrors: [
              "Saying any pattern 'works' — organisation is functional, not decorative.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many logical patterns are taught in this lesson? List them: cause-effect, problem-solution, chronological, compare-contrast, general-specific.",
          response: {
            type: "numeric",
            parts: [{ label: "Patterns", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Logical patterns",
                statement:
                  "Five core patterns organise expository and argumentative writing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the listed patterns: cause-effect, problem-solution, chronological, compare-contrast, general-specific = 5.",
                working: "5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Counting 4 — 'compare-contrast' and 'general-specific' are separate patterns.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which topic is best organised using the problem-solution pattern?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The steps of photosynthesis" },
              { id: "b", text: "Comparing two bicycle designs" },
              { id: "c", text: "The history of the printing press" },
              { id: "d", text: "How schools can reduce plastic waste" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pattern selection",
                statement:
                  "Problem-solution fits content that identifies a problem then proposes remedies.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reducing plastic waste is a problem needing solutions; the others fit chronology, comparison or process.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** How schools can reduce plastic waste",
            commonErrors: [
              "Choosing (d) — a process explanation wants chronological order.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Reorder these jumbled sentences into logical order for an explanation of why exercise improves sleep: (1) 'Exercise also reduces stress hormones.' (2) 'Regular physical activity tires the body.' (3) 'As a result, people fall asleep faster and sleep more deeply.' (4) 'Therefore, exercise is one of the simplest sleep aids available.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Logical ordering",
                statement:
                  "Cause-effect flows cause → mechanism → result → implication.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Correct order: cause (2), additional cause (1), result (3), implication (4).",
                working: "\\text{2-1-3-4}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "'As a result' in (3) needs its causes before it.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'Therefore' in (4) must follow the result it concludes from.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The sequence builds cause → effect → significance.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "2 → 1 → 3 → 4: 'Regular physical activity tires the body. Exercise also reduces stress hormones. As a result, people fall asleep faster and sleep more deeply. Therefore, exercise is one of the simplest sleep aids available.'",
            commonErrors: [
              "Placing (4) before (3) — a conclusion cannot precede its evidence.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A problem-solution text contains: 1 problem paragraph, 2 evidence paragraphs, 1 solution paragraph and 1 evaluation paragraph. How many paragraphs does the text have?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Paragraph counting",
                statement: "Each labelled paragraph counts as one.",
              },
            ],
            steps: [
              {
                reasoning: "1 + 2 + 1 + 1 = 5 paragraphs.",
                working: "1+2+1+1=5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Answering 4 — counting 'evidence' as one paragraph when it is two.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "The sequence 'First... then... finally' signals which logical pattern?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Compare-contrast" },
              { id: "b", text: "Chronological" },
              { id: "c", text: "General-specific" },
              { id: "d", text: "Problem-solution" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Pattern signalling",
                statement: "Ordering words signal chronological flow.",
              },
            ],
            steps: [
              {
                reasoning: "'First/then/finally' mark steps in time order.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Chronological",
            commonErrors: [
              "Choosing problem-solution — ordering words signal sequence, not problem-solving.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain the 'general-specific' pattern and when it is useful.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "General-specific",
                statement:
                  "Start with a broad idea, then support it with details — mirrors how concepts are taught.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Pattern: state a general principle or definition first.",
                working: "\\text{general}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Then give specific examples, evidence or details that support it.",
                working: "\\text{specific}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Useful for teaching concepts — the reader grasps the idea before the detail.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "General-specific opens with a broad statement then supports it with specific details; it suits concept explanations because readers need the idea before the evidence.",
            commonErrors: [
              "Describing it backwards — specific details cannot precede the general idea they support.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A text explains 5 causes of deforestation, each followed by its effect. What is the minimum number of cause-effect links the text must contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Cause-effect links", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cause-effect link",
                statement: "Each cause paired with its effect forms one link.",
              },
            ],
            steps: [
              {
                reasoning: "5 causes each with an effect = 5 links.",
                working: "5",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Answering 10 — that counts causes and effects separately, not links.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the WEAKEST piece of signposting in an argument?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "And then stuff happened and people did things.",
              },
              { id: "b", text: "One solution is to introduce fines." },
              { id: "c", text: "The problem is clear: litter is increasing." },
              {
                id: "d",
                text: "As a result, the scheme reduced litter by 30%.",
              },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Signposting quality",
                statement:
                  "Effective signposts name the logical relationship precisely.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(c) is vague and marks no relationship; the others signal problem, solution and result.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(a)** And then stuff happened and people did things.",
            commonErrors: [
              "Choosing (d) — 'as a result' is a strong, precise signpost.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "A student's explanation of 'how volcanoes form' jumps between causes and effects randomly. Identify the problem and outline how logical flow would fix it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Logical flow repair",
                statement:
                  "Choose one pattern and order ideas so each follows from the last.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: causes and effects interleaved — reader cannot tell what leads to what.",
                working: "\\text{random}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: choose cause-effect pattern — start with causes deep underground.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Order: magma rises → pressure builds → eruption → aftermath.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add signposts: 'because', 'as a result', 'finally' at each link.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Result: reader follows the causal chain to the eruption.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The random order hides the causal chain. Fix with a cause-effect pattern: magma generation → rise through crust → pressure → eruption → aftermath, signposted by 'because', 'as a result' and 'finally'.",
            commonErrors: [
              "Adding transitions without reordering — signposts cannot fix a broken sequence.",
            ],
          },
        },
        {
          id: "cile-u5-flow-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are organising a written explanation or argument on a topic of your choice.",
          parts: [
            {
              label: "a",
              prompt:
                "Identify the logical pattern that best fits your content and name it.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Justify why this pattern suits your content.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write three signposting phrases matched to your pattern.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Explain how following this pattern guides the reader through your text.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Logical organisation",
                statement:
                  "Pattern must match content; signposts must be explicit and pattern-appropriate.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Pattern named clearly and correctly.",
                working: "\\text{pattern}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Pattern is genuinely appropriate to the content.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Justification links pattern to content type.",
                working: "\\text{justification}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Reasoning is sound.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Three signposts genuinely matched to the pattern.",
                working: "\\text{signposts}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Phrases are natural and correctly used.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning:
                  "Reader guidance explained — how structure directs understanding.",
                working: "\\text{guidance}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Reader experience addressed specifically.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanation is clear and convincing.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) named appropriate pattern (b) sound justification (c) three matched signposts (d) clear reader guidance",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Appropriate named pattern.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Vague or mismatched.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Sound justification.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Matched signposts.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unmatched or missing.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Clear reader guidance.",
                part: "d",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "d",
              },
            ],
            commonErrors: [
              "In (c) listing generic connectives not suited to the chosen pattern.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u5-cohesion-flow-notes",
      title: "Cohesion and logical flow — revision notes",
      summary:
        "Cohesive devices, paragraph structure, signposting and logical patterns.",
      sections: [
        {
          heading: "Cohesion",
          body: "Connectives, pronouns, repetition, reference. Topic sentence + support + link = coherent paragraph. One idea per paragraph.",
        },
        {
          heading: "Logical flow",
          body: "Cause-effect, problem-solution, chronological, compare-contrast, general-specific. Choose pattern matching content; signal it with connectives.",
        },
        {
          heading: "Writing checklist",
          body: "Does every paragraph have one idea? Are connectives used correctly? Is the logical pattern clear and signposted?",
        },
      ],
    },
  ],
};

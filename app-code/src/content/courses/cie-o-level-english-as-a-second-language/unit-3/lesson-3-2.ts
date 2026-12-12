import type { Lesson } from "../../../types.ts";

export const lesson32: Lesson = {
  id: "oles-u3-lesson-3-2",
  code: "3-2",
  title: "Reports and articles",
  goal: "I CAN write clear reports and articles for a specific audience.",
  standards: ["1120 Writing: reports and articles"],
  vocabulary: [
    {
      term: "Report",
      definition:
        "A factual account of events, findings or activities, organised in sections.",
    },
    {
      term: "Article",
      definition: "A piece of writing for a newspaper or magazine on a topic.",
    },
    {
      term: "Headline",
      definition: "A short attention-grabbing title for an article.",
    },
    {
      term: "Introduction",
      definition: "The opening paragraph stating the topic and purpose.",
    },
    {
      term: "By-line",
      definition: "The writer's name shown under a newspaper headline.",
    },
  ],
  concepts: [
    {
      id: "oles-u3-report",
      title: "Writing reports",
      skill: "Structure a factual report with clear sections.",
      lesson: {
        sections: [
          {
            heading: "Report structure",
            body: "Reports are factual and organised: title, introduction (purpose and background), findings or events in order, conclusion or recommendations. Use past tense for events that happened. Headings and numbered points make reports readable.",
          },
          {
            heading: "Tone of reports",
            body: "Reports are objective — no 'I think' or emotional language. Present information clearly: 'The meeting discussed three issues' not 'We had a great chat about stuff'.",
          },
        ],
        keyFormulas: [
          {
            name: "Report",
            statement:
              "Title → intro → findings/events → conclusion; objective past tense.",
          },
        ],
        workedExample: {
          problem: "A report on a school trip needs sections. What order?",
          solution:
            "Title → introduction (where, when, why) → events in chronological order → conclusion (what was learned).",
        },
      },
      questions: [
        {
          id: "oles-u3-rp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A report should be written in…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Emotional, personal language" },
              { id: "b", text: "Question form throughout" },
              { id: "c", text: "Objective, factual language" },
              { id: "d", text: "Poetic language" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report tone",
                statement: "Objective and factual.",
              },
            ],
            steps: [
              {
                reasoning: "Reports state facts, not feelings.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Objective, factual language",
          },
        },
        {
          id: "oles-u3-rp-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name the sections of a simple report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement: "Title, intro, findings, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "Title, introduction, findings/events, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "All four named.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "Title; introduction; findings/events; conclusion.",
          },
        },
        {
          id: "oles-u3-rp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why reports use the past tense for events.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense",
                statement: "Events already happened → past tense.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reports describe events that have already occurred.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Past tense is the accurate tense for completed events.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Using present tense would misrepresent the timing.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Reports describe completed events, so the past tense is required.",
          },
        },
        {
          id: "oles-u3-rp-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Report writing review.",
          parts: [
            { label: "a", prompt: "Name the four report sections.", marks: 2 },
            { label: "b", prompt: "What tense for events?", marks: 2 },
            { label: "c", prompt: "Why must reports be objective?", marks: 2 },
            { label: "d", prompt: "How do headings help?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report writing",
                statement: "Structured, objective, past tense.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Title, introduction, findings/events, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "a", reasoning: "All four.", marks: 1, markCode: "AO3" },
              {
                part: "b",
                reasoning: "Past tense for events that already happened.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct tense.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Objectivity keeps the report credible and factual.",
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
                  "Headings guide the reader through sections and show organisation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains readability.",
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
              "(a) four sections (b) past tense (c) credibility (d) guides reader",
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
          id: "oles-u3-rp-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A report about events that have already happened should use…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The past tense" },
              { id: "b", text: "Only the present continuous" },
              { id: "c", text: "The future tense" },
              { id: "d", text: "No tense at all" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Tense",
                statement: "Completed events → past tense.",
              },
            ],
            steps: [
              {
                reasoning: "Reports describe events that already occurred.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** The past tense",
          },
        },
        {
          id: "oles-u3-rp-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A report has a title, an introduction, findings and a conclusion. How many main sections is that?",
          response: {
            type: "numeric",
            parts: [{ label: "sections", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement: "Title, intro, findings, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "Count the four sections.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Four main sections.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "4 sections",
          },
        },
        {
          id: "oles-u3-rp-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What should a report's introduction contain?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement: "Intro = purpose and background.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The purpose of the report and its background context.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Not the findings themselves.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "The purpose and background of the report.",
          },
        },
        {
          id: "oles-u3-rp-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence is suitable for a report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The meeting discussed three issues." },
              { id: "b", text: "We had a great chat about stuff." },
              { id: "c", text: "I loved every single minute." },
              { id: "d", text: "It was absolutely awesome!" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report tone",
                statement: "Objective and factual.",
              },
            ],
            steps: [
              {
                reasoning: "Only (a) states facts without emotion.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(a)** The meeting discussed three issues.",
          },
        },
        {
          id: "oles-u3-rp-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A school trip report covers three days: Day 1 had 3 events, Day 2 had 3 events, Day 3 had 4 events.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) total events", answer: 10 },
              { label: "(b) days covered", answer: 3 },
              { label: "(c) report sections", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report content",
                statement: "Count events and structure.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "3 + 3 + 4 = 10 events.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Three days are covered.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Title, intro, findings, conclusion = 4.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 10 (b) 3 (c) 4",
          },
        },
        {
          id: "oles-u3-rp-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the difference between a report and a story or article.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Report vs narrative",
                statement: "Facts vs entertainment.",
              },
            ],
            steps: [
              {
                reasoning: "A report presents facts objectively in sections.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A story or article entertains or persuades with voice and style.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Reports avoid 'I' and emotion; stories use them.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear contrast.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Reports are objective factual accounts; stories/articles are lively and personal.",
          },
        },
        {
          id: "oles-u3-rp-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A report's conclusion usually…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tells a joke" },
              { id: "b", text: "Repeats the title" },
              {
                id: "c",
                text: "Sums up the findings or gives recommendations",
              },
              { id: "d", text: "Asks the reader questions" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement: "Conclusion = summary or recommendations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Conclusions close the report with results or next steps.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Sums up findings or recommendations",
          },
        },
        {
          id: "oles-u3-rp-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "A report draft has 6 paragraphs, but 2 are off-topic. How many paragraphs should remain?",
          response: {
            type: "numeric",
            parts: [{ label: "paragraphs left", answer: 4 }],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Relevance",
                statement: "Cut off-topic content.",
              },
            ],
            steps: [
              {
                reasoning: "6 − 2 = 4 relevant paragraphs.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Four paragraphs remain.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "4 paragraphs",
          },
        },
        {
          id: "oles-u3-rp-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The sentence 'I think the trip was wonderful' in a report is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A useful fact" },
              { id: "b", text: "Exactly what reports need" },
              { id: "c", text: "Too personal and opinionated" },
              { id: "d", text: "A heading" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report tone",
                statement: "Objective, no 'I think'.",
              },
            ],
            steps: [
              {
                reasoning: "Reports ban personal opinion and emotion.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(c)** Too personal and opinionated",
          },
        },
        {
          id: "oles-u3-rp-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why are headings and numbered points useful in a report?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report readability",
                statement: "Structure guides the reader.",
              },
            ],
            steps: [
              {
                reasoning:
                  "They show the organisation of the report at a glance.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "They let the reader find information quickly.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "They guide the reader through the sections and show clear organisation.",
          },
        },
        {
          id: "oles-u3-rp-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Report writing practice set.",
          parts: [
            { label: "a", prompt: "Name the four report sections.", marks: 2 },
            { label: "b", prompt: "What tense for events?", marks: 2 },
            { label: "c", prompt: "Why must reports be objective?", marks: 2 },
            { label: "d", prompt: "How do headings help?", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report writing",
                statement: "Structured, objective, past tense.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Title, introduction, findings/events, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              { part: "a", reasoning: "All four.", marks: 1, markCode: "AO3" },
              {
                part: "b",
                reasoning: "Past tense for events that already happened.",
                marks: 1,
                markCode: "AO1",
              },
              {
                part: "b",
                reasoning: "Correct tense.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Objectivity keeps the report credible and factual.",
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
                reasoning: "Headings guide the reader through sections.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains readability.",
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
              "(a) four sections (b) past tense (c) credibility (d) guides reader",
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
          id: "oles-u3-rp-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The purpose of a report's title is to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "List opinions" },
              { id: "b", text: "Identify the topic at a glance" },
              { id: "c", text: "Hook like a headline" },
              { id: "d", text: "Tell a story" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report title",
                statement: "States the topic.",
              },
            ],
            steps: [
              {
                reasoning: "Report titles label the content, not entertain.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Identify the topic at a glance",
          },
        },
      ],
    },
    {
      id: "oles-u3-article",
      title: "Writing articles",
      skill: "Write an engaging newspaper or magazine article.",
      lesson: {
        sections: [
          {
            heading: "Article features",
            body: "An article needs: a catchy headline, a by-line (writer's name), an introduction hooking the reader, short paragraphs, and a conclusion. Articles can be more lively than reports but still informative.",
          },
          {
            heading: "Audience awareness",
            body: "Write for the publication's readers — a school magazine article is different from a newspaper article for adults. Use vocabulary and examples your audience understands.",
          },
        ],
        keyFormulas: [
          {
            name: "Article",
            statement:
              "Headline + by-line + hook intro + short paragraphs + conclusion.",
          },
        ],
        workedExample: {
          problem:
            "An article about a new sports centre opens with statistics. Better opening?",
          solution:
            "Start with a hook — a question or striking fact about the centre — then give the statistics as support.",
        },
      },
      questions: [
        {
          id: "oles-u3-ar-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A headline's job is to…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "List all facts" },
              { id: "b", text: "Name the writer" },
              { id: "c", text: "Give the full story" },
              { id: "d", text: "Grab attention and show the topic" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Headline",
                statement: "Attention + topic.",
              },
            ],
            steps: [
              {
                reasoning: "Headlines attract readers and preview the topic.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Grab attention and show the topic",
          },
        },
        {
          id: "oles-u3-ar-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Name two features of a newspaper article.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Article features",
                statement: "Headline, by-line, intro, paragraphs, conclusion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Any two: headline, by-line, hook introduction, short paragraphs, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Both correct.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "e.g. headline and by-line (also: hook intro, short paragraphs, conclusion).",
          },
        },
        {
          id: "oles-u3-ar-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why an article's introduction must hook the reader.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Hook",
                statement: "First lines decide if reader continues.",
              },
            ],
            steps: [
              {
                reasoning: "Readers decide within seconds whether to continue.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "A hook — question, striking fact, vivid scene — creates interest.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A flat introduction loses readers immediately.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "The introduction must capture interest or readers stop reading.",
          },
        },
        {
          id: "oles-u3-ar-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Article writing review.",
          parts: [
            { label: "a", prompt: "Name two article features.", marks: 2 },
            { label: "b", prompt: "What is a by-line?", marks: 2 },
            { label: "c", prompt: "Why use short paragraphs?", marks: 2 },
            {
              label: "d",
              prompt: "How does audience change an article?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Articles",
                statement:
                  "Headline, by-line, hook, short paragraphs, audience fit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any two: headline, by-line, hook intro, short paragraphs, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "The writer's name shown under the headline.",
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
                  "Short paragraphs are easier to read, especially on screens.",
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
                  "Vocabulary, examples and topics must suit the readers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains adaptation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) two features (b) writer's name (c) readability (d) vocabulary/examples fit readers",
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
          id: "oles-u3-ar-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A by-line in a newspaper article shows…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The headline" },
              { id: "b", text: "The writer's name" },
              { id: "c", text: "The topic sentence" },
              { id: "d", text: "The publication date" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "By-line",
                statement: "Writer's name under the headline.",
              },
            ],
            steps: [
              {
                reasoning: "The by-line credits the author.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** The writer's name",
          },
        },
        {
          id: "oles-u3-ar-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "An article needs a headline, a by-line, an introduction, body paragraphs and a conclusion. How many features is that?",
          response: {
            type: "numeric",
            parts: [{ label: "features", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Article features",
                statement: "Headline, by-line, intro, body, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "Count the five listed features.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Five features.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "5 features",
          },
        },
        {
          id: "oles-u3-ar-q7",
          difficulty: "core",
          totalMarks: 2,
          stem: "What makes a headline effective?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Headline",
                statement: "Attention + topic.",
              },
            ],
            steps: [
              {
                reasoning: "It grabs attention while showing the topic.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It is short and clear, not the whole story.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "It attracts readers and previews the topic in a few words.",
          },
        },
        {
          id: "oles-u3-ar-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "An article for a school magazine should use…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No paragraphs at all" },
              { id: "b", text: "Only statistics" },
              { id: "c", text: "Language and examples students understand" },
              { id: "d", text: "Adult financial jargon" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              { kind: "skill", name: "Audience", statement: "Match readers." },
            ],
            steps: [
              {
                reasoning:
                  "School readers need accessible vocabulary and examples.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Language students understand",
          },
        },
        {
          id: "oles-u3-ar-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An article draft has an introduction of 40 words, 3 body paragraphs of 50 words each, and a conclusion of 30 words.",
          response: {
            type: "numeric",
            parts: [
              { label: "(a) words in the body", answer: 150 },
              { label: "(b) total words", answer: 220 },
              {
                label: "(c) total paragraphs including intro and conclusion",
                answer: 5,
              },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Word count",
                statement: "Add all sections carefully.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "3 × 50 = 150 body words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "40 + 150 + 30 = 220 words.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Intro + 3 body + conclusion = 5 paragraphs.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer: "(a) 150 (b) 220 (c) 5",
          },
        },
        {
          id: "oles-u3-ar-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how to adapt an article for two different audiences.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Audience",
                statement: "Vocabulary, examples and topics fit readers.",
              },
            ],
            steps: [
              {
                reasoning: "Choose vocabulary the audience understands.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Use examples relevant to their lives.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Pick topics and angles that interest them.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Adjust vocabulary, examples and topic angle to suit each audience.",
          },
        },
        {
          id: "oles-u3-ar-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Articles differ from reports because articles can…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Never have an introduction" },
              { id: "b", text: "Be livelier and more engaging" },
              { id: "c", text: "Only use the past tense" },
              { id: "d", text: "Have no conclusion" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Article vs report",
                statement: "Articles may be lively.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Articles engage readers; reports stay dry and factual.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Be livelier and more engaging",
          },
        },
        {
          id: "oles-u3-ar-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "An article has a headline, a by-line, an introduction, 4 body paragraphs and a conclusion. How many labelled parts is that?",
          response: { type: "numeric", parts: [{ label: "parts", answer: 8 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Article structure",
                statement: "Count every labelled part.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Headline(1) + by-line(1) + intro(1) + 4 paragraphs + conclusion(1) = 8.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Eight labelled parts.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer: "8 parts",
          },
        },
        {
          id: "oles-u3-ar-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A 'hook' in an article's introduction is…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The conclusion" },
              { id: "b", text: "An attention-grabbing opening" },
              { id: "c", text: "A fishing tool" },
              { id: "d", text: "A by-line" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hook",
                statement: "Captures the reader's interest.",
              },
            ],
            steps: [
              {
                reasoning: "The hook makes readers want to continue.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "**(b)** An attention-grabbing opening",
          },
        },
        {
          id: "oles-u3-ar-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Why must an article's vocabulary match its intended readers?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Audience",
                statement: "Accessible language engages.",
              },
            ],
            steps: [
              {
                reasoning: "Unknown words lose readers immediately.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Familiar vocabulary keeps the audience engaged.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear explanation.", marks: 1, markCode: "AO3" },
            ],
            finalAnswer:
              "Matching vocabulary keeps readers engaged; unknown words lose them.",
          },
        },
        {
          id: "oles-u3-ar-q15",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Article writing practice set.",
          parts: [
            { label: "a", prompt: "Name two article features.", marks: 2 },
            { label: "b", prompt: "What is a by-line?", marks: 2 },
            { label: "c", prompt: "Why use short paragraphs?", marks: 2 },
            {
              label: "d",
              prompt: "How does audience change an article?",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Articles",
                statement:
                  "Headline, by-line, hook, short paragraphs, audience fit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Any two: headline, by-line, hook intro, short paragraphs, conclusion.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Both correct.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "The writer's name shown under the headline.",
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
                  "Short paragraphs are easier to read, especially on screens.",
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
                  "Vocabulary, examples and topics must suit the readers.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explains adaptation.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Connects to quality.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) two features (b) writer's name (c) readability (d) vocabulary/examples fit readers",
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
          id: "oles-u3-ar-q16",
          difficulty: "core",
          totalMarks: 1,
          stem: "The conclusion of an article should…",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Round off the topic satisfyingly" },
              { id: "b", text: "Demand donations" },
              { id: "c", text: "Repeat the headline" },
              { id: "d", text: "Introduce brand-new topics" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Article conclusion",
                statement: "Closes the topic.",
              },
            ],
            steps: [
              {
                reasoning: "A conclusion wraps up what the article covered.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Round off the topic satisfyingly",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "oles-u3-3-2-notes",
      title: "Reports and articles — notes",
      summary: "Structured facts versus engaging journalism.",
      sections: [
        {
          heading: "Reports",
          body: "Title → intro → findings → conclusion. Objective, past tense, headings help.",
        },
        {
          heading: "Articles",
          body: "Headline, by-line, hook introduction, short paragraphs. Match vocabulary and examples to the audience.",
        },
      ],
    },
  ],
};

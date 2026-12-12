import type { Lesson } from "../../../types.ts";

export const lesson23: Lesson = {
  id: "cipe-u2-lesson-2-3",
  code: "2-3",
  title: "Stage 6 — Persuasive and Non-fiction Writing",
  goal: "I CAN write a persuasive paragraph and a simple report.",
  standards: [
    "Cambridge Primary English 0058 Stage 6: writing",
    "Cambridge Primary English 0058 framework substrands: 6Wc, 6Ws",
  ],
  stage: 6,
  vocabulary: [
    {
      term: "Persuasive",
      definition: "Writing that tries to convince the reader.",
    },
    { term: "Argument", definition: "A reason given to support a viewpoint." },
    {
      term: "Report",
      definition: "Non-fiction writing that gives information about a topic.",
    },
    { term: "Fact", definition: "Something that is true and can be checked." },
    {
      term: "Connective",
      definition: "A word that joins ideas, like however or therefore.",
    },
  ],
  concepts: [
    {
      id: "cipe-u2-s6-persuasive",
      title: "Persuasive writing",
      skill: "Write a persuasive paragraph at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "What is persuasive writing?",
            body: "Persuasive writing tries to convince the reader to agree with you. State your opinion clearly, then give reasons and evidence.",
          },
          {
            heading: "Connectives",
            body: "Use connectives like because, however and therefore to link ideas. 'We should recycle because it helps the planet.'",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write a persuasive sentence about school dinners.",
          solution:
            "'School dinners should be healthier because they help us concentrate in class.' — opinion + reason.",
        },
      },
      questions: [
        {
          id: "cipe-u2-s6-pe-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the purpose of persuasive writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To convince the reader" },
              { id: "b", text: "To tell a story" },
              { id: "c", text: "To describe a place" },
              { id: "d", text: "To list facts" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Persuasive writing",
                statement: "Writing to convince.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Persuasive writing aims to convince the reader to agree.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "To convince",
          },
        },
        {
          id: "cipe-u2-s6-pe-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence gives a reason for an opinion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Homework is good because it helps us learn." },
              { id: "b", text: "I do homework." },
              { id: "c", text: "I think homework is good." },
              { id: "d", text: "Homework is a thing." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Giving reasons",
                statement: "Use because, since, as to support opinions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'because it helps us learn' gives a reason for the opinion.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "because it helps us learn",
          },
        },
        {
          id: "cipe-u2-s6-pe-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write a sentence giving your opinion about homework and one reason.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive sentence",
                statement: "Opinion + reason.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence states an opinion about homework.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A reason is given using because/since/as.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Opinion + reason sentence",
          },
        },
        {
          id: "cipe-u2-s6-pe-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write a short paragraph (3 sentences) persuading your school to have a longer lunch break.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive paragraph",
                statement: "Opinion, reasons, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "The paragraph states a clear opinion.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "At least two reasons are given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Connectives link ideas smoothly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation and spelling are accurate.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "3-sentence persuasive paragraph",
          },
        },
        {
          id: "cipe-u2-s6-pe-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is an 'argument' in persuasive writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The title of the text" },
              { id: "b", text: "A reason given to support a viewpoint" },
              { id: "c", text: "A fight between characters" },
              { id: "d", text: "A list of facts" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Argument",
                statement: "A reason supporting an opinion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "An argument is a reason that backs up the viewpoint.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "A reason given to support a viewpoint",
          },
        },
        {
          id: "cipe-u2-s6-pe-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sentence is the strongest persuasive opening?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Homework is a word." },
              {
                id: "b",
                text: "Homework should be reduced because students need more free time.",
              },
              { id: "c", text: "The end." },
              { id: "d", text: "I am writing about homework." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive opening",
                statement: "State a clear opinion with a reason.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Option b states an opinion and gives a reason immediately.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Homework should be reduced because…",
          },
        },
        {
          id: "cipe-u2-s6-pe-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many reasons does this sentence give: 'We should save water because droughts are common and it is cheap to do.'? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 2 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Counting reasons",
                statement: "Each 'and' can join a second reason.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Droughts are common + saving water is cheap = 2 reasons.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 2.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cipe-u2-s6-pe-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which connective best joins a contrasting idea: 'We should recycle. ___, some people forget to sort their rubbish.'?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "because" },
              { id: "b", text: "or" },
              { id: "c", text: "and" },
              { id: "d", text: "however" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Connectives",
                statement: "however shows contrast.",
              },
            ],
            steps: [
              {
                reasoning: "'however' introduces a contrasting point.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "however",
          },
        },
        {
          id: "cipe-u2-s6-pe-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is a fact that could be used as evidence in persuasive writing?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Everyone should recycle, obviously." },
              { id: "b", text: "Recycling is the best thing ever." },
              { id: "c", text: "Recycling one bottle saves energy." },
              { id: "d", text: "I love recycling." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Evidence",
                statement: "Facts strengthen persuasion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Saves energy' is a checkable fact; the others are opinions.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Recycling one bottle saves energy.",
          },
        },
        {
          id: "cipe-u2-s6-pe-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write a persuasive sentence arguing that your class deserves a reward.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive sentence",
                statement: "Opinion + reason.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence states an opinion about a reward.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "A reason is given (because/since).",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'Our class deserves a reward because we worked hard all term.'",
          },
        },
        {
          id: "cipe-u2-s6-pe-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write the concluding sentence for a persuasive paragraph about banning plastic bags in shops.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive conclusion",
                statement: "Restate opinion or call to action.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence restates the opinion or urges action.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It follows logically from the reasons given.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'For these reasons, shops should ban plastic bags now.'",
          },
        },
        {
          id: "cipe-u2-s6-pe-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many sentences are in this persuasive paragraph: 'We should have longer break times. Students need time to relax and socialise. Therefore I ask you to consider this change.'? Write the number.",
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
          id: "cipe-u2-s6-pe-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What makes a reason 'persuasive' rather than just an opinion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It rhymes" },
              { id: "b", text: "It uses big words" },
              { id: "c", text: "It is longer" },
              {
                id: "d",
                text: "It is supported by fact or logic the reader can accept",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Persuasive reasons",
                statement: "Reasons need support.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A good reason can be checked or makes logical sense.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "It is supported by fact or logic",
          },
        },
        {
          id: "cipe-u2-s6-pe-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write a four-sentence persuasive paragraph arguing that your school should have a reading corner in every classroom.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive paragraph",
                statement: "Opinion, two reasons, conclusion.",
              },
            ],
            steps: [
              {
                reasoning: "Clear opinion stated in first sentence.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "At least two reasons given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Connectives link the ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Concluding sentence and accurate punctuation.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'Our classrooms should have reading corners. They would make reading fun and help quiet study. Because books would be easy to reach, more students would read. I urge the head teacher to agree.'",
          },
        },
        {
          id: "cipe-u2-s6-pe-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A classmate writes: 'I think school trips are boring. Trips are boring. Trips should not happen.' Rewrite one improved sentence that gives a real reason.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Improving persuasion",
                statement: "Replace repetition with a real reason.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The rewritten sentence states an opinion or reason clearly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It gives a real reason (because/since) rather than repeating 'boring'.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The improvement is explained or evident.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "e.g. 'School trips should continue because they help us learn outside the classroom.'",
          },
        },
        {
          id: "cipe-u2-s6-pe-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write a persuasive paragraph (4 sentences) arguing that homework should be optional at weekends.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Persuasive paragraph",
                statement: "Opinion, reasons, connectives, conclusion.",
              },
            ],
            steps: [
              { reasoning: "Clear opinion stated.", marks: 1, markCode: "AO2" },
              {
                reasoning: "At least two reasons given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Connectives used to link ideas.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Accurate punctuation and spelling throughout.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. 'Homework should be optional at weekends. Students need time to rest and spend time with family. Because tired students learn less, rest helps. For these reasons, weekend homework should be optional.'",
          },
        },
      ],
    },
    {
      id: "cipe-u2-s6-report",
      title: "Writing reports and information texts",
      skill:
        "Write a simple report with facts and subheadings at Stage 6 level.",
      lesson: {
        sections: [
          {
            heading: "What is a report?",
            body: "A report gives information about a topic. It uses facts, not opinions. It often has a title, subheadings and paragraphs.",
          },
          {
            heading: "Facts vs opinions",
            body: "Facts can be checked: 'Elephants are the largest land animals.' Opinions cannot: 'Elephants are the best animals.' Reports use facts.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Write a subheading for a report about dolphins.",
          solution:
            "'Where dolphins live' or 'What dolphins eat' — a subheading tells the reader what the paragraph is about.",
        },
      },
      questions: [
        {
          id: "cipe-u2-s6-re-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is a fact?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dogs are the best pets." },
              { id: "b", text: "Dogs are fun." },
              { id: "c", text: "Dogs are mammals." },
              { id: "d", text: "Dogs are cute." },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fact",
                statement: "Something true that can be checked.",
              },
            ],
            steps: [
              {
                reasoning: "'Dogs are mammals' is a fact that can be checked.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Dogs are mammals",
          },
        },
        {
          id: "cipe-u2-s6-re-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which is the best subheading for a paragraph about where penguins live?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Penguins and seals" },
              { id: "b", text: "My favourite bird" },
              { id: "c", text: "Where penguins live" },
              { id: "d", text: "Penguins are nice" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Subheadings",
                statement: "Subheadings tell what the paragraph covers.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Where penguins live' tells the reader the topic of the paragraph.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Where penguins live",
          },
        },
        {
          id: "cipe-u2-s6-re-q3",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write a fact about tigers that could go in a report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Fact writing",
                statement: "One true, checkable sentence.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence is about tigers.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "It states a fact, not an opinion.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "One factual sentence",
          },
        },
        {
          id: "cipe-u2-s6-re-q4",
          difficulty: "core",
          totalMarks: 4,
          stem: "Write a short report opening (2-3 sentences) about a topic of your choice.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report writing",
                statement: "Title, facts, clear structure.",
              },
            ],
            steps: [
              {
                reasoning: "The text introduces the topic clearly.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It uses facts rather than opinions.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "It could include a title or subheading.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Punctuation and spelling are accurate.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Report opening",
          },
        },
        {
          id: "cipe-u2-s6-re-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the main difference between a fact and an opinion?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Facts are longer" },
              { id: "b", text: "There is no difference" },
              { id: "c", text: "Opinions are always true" },
              {
                id: "d",
                text: "Facts can be checked as true; opinions are personal views",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fact vs opinion",
                statement: "Facts can be checked; opinions cannot.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A fact is checkable; an opinion is a personal view.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Facts can be checked; opinions cannot",
          },
        },
        {
          id: "cipe-u2-s6-re-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which of these belongs in a report about sharks?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sharks have skeletons made of cartilage." },
              { id: "b", text: "Sharks are the scariest animals." },
              { id: "c", text: "Sharks are my favourite fish." },
              { id: "d", text: "I think sharks are amazing." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report facts",
                statement: "Reports use checkable facts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Cartilage skeletons is a checkable fact; the others are opinions.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Sharks have skeletons made of cartilage.",
          },
        },
        {
          id: "cipe-u2-s6-re-q7",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "How many subheadings would a report about 'Rainforests' most sensibly have: one about animals, one about plants, one about the climate? Write the number.",
          response: { type: "numeric", parts: [{ label: "a", answer: 3 }] },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report structure",
                statement: "Subheadings organise information.",
              },
            ],
            steps: [
              {
                reasoning: "Three topics listed = three subheadings.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Answer: 3.", marks: 1, markCode: "AO1" },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cipe-u2-s6-re-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best title for a report about the water cycle?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "My Holiday" },
              { id: "b", text: "Things I Like" },
              { id: "c", text: "The Water Cycle" },
              { id: "d", text: "A Funny Story" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report title",
                statement: "Title names the topic.",
              },
            ],
            steps: [
              {
                reasoning: "'The Water Cycle' names the report's topic.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "The Water Cycle",
          },
        },
        {
          id: "cipe-u2-s6-re-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence is an OPINION (not a fact) that should not go in a report?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Whales are the most beautiful creatures in the sea.",
              },
              { id: "b", text: "Whales are mammals." },
              { id: "c", text: "Whales breathe air through a blowhole." },
              { id: "d", text: "Whales live in oceans." },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Fact vs opinion",
                statement: "Opinions are personal views.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Most beautiful' is a personal judgement — an opinion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "Whales are the most beautiful creatures in the sea.",
          },
        },
        {
          id: "cipe-u2-s6-re-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Write a fact about volcanoes that could go in a report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Fact writing",
                statement: "One true, checkable sentence.",
              },
            ],
            steps: [
              {
                reasoning: "The sentence is about volcanoes.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "It states a fact, not an opinion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "e.g. 'Volcanoes are openings in the Earth's crust.'",
          },
        },
        {
          id: "cipe-u2-s6-re-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Write a suitable subheading for a paragraph in a report about elephants that explains what they eat.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Subheadings",
                statement: "Tell the reader the paragraph's topic.",
              },
            ],
            steps: [
              {
                reasoning: "The subheading mentions elephants.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "It refers to food/diet.",
                marks: 1,
                markCode: "AO2",
              },
              { reasoning: "Clear, short phrase.", marks: 1, markCode: "AO2" },
            ],
            finalAnswer: "e.g. 'What elephants eat'",
          },
        },
        {
          id: "cipe-u2-s6-re-q12",
          difficulty: "core",
          totalMarks: 2,
          stem: "How many sentences are in this report extract: 'Tigers live in Asia. They are strong hunters. Their numbers are falling.'? Write the number.",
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
          id: "cipe-u2-s6-re-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why is it important that a report uses facts rather than opinions?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Because the purpose of a report is to give accurate information",
              },
              { id: "b", text: "Because facts are easier to spell" },
              { id: "c", text: "Because opinions are not allowed anywhere" },
              { id: "d", text: "Because facts are shorter" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Report",
                statement: "Non-fiction that gives information.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Reports inform, so accuracy matters — facts can be checked.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "Reports give accurate information",
          },
        },
        {
          id: "cipe-u2-s6-re-q14",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write a three-sentence report paragraph about a chosen animal, including a suitable subheading.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report writing",
                statement: "Subheading + factual sentences.",
              },
            ],
            steps: [
              {
                reasoning: "A suitable subheading is given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Three sentences of factual information follow.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Facts are accurate and checkable.",
                marks: 1,
                markCode: "AO1",
              },
              {
                reasoning: "Punctuation is correct.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "e.g. Subheading: 'Where lions live' — 'Lions live in Africa and Asia. They live in grasslands called savannahs. Male lions have manes.'",
          },
        },
        {
          id: "cipe-u2-s6-re-q15",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student wrote this 'report': 'I think the moon is the best thing in space. The moon is pretty. Space is amazing.' Identify two problems and rewrite one sentence as a fact.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Fact vs opinion",
                statement: "Reports need checkable facts.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem 1: the writing uses opinions ('best', 'amazing') instead of facts.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning:
                  "Problem 2: sentences are vague and give little real information.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning:
                  "A factual rewrite is given, e.g. 'The moon is Earth's only natural satellite.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "The rewrite is accurate and checkable.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "e.g. 'The moon is Earth's only natural satellite.'",
          },
        },
        {
          id: "cipe-u2-s6-re-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Write a report plan for a topic of your choice: give the title and three subheadings, each with one fact you would include.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Report planning",
                statement: "Title, subheadings, facts.",
              },
            ],
            steps: [
              {
                reasoning: "A clear title is given.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Three suitable subheadings are planned.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Each subheading has a relevant fact.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "All information is factual, not opinion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "e.g. Title: 'Rainforests' — subheadings 'Where they grow', 'Animals that live there', 'Why they matter' with facts under each.",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cipe-u2-s6-write-notes",
      title: "Stage 6 persuasive and report writing — revision notes",
      summary: "Convincing with reasons, writing factual reports.",
      sections: [
        {
          heading: "Persuasive",
          body: "State your opinion, give reasons with because/since/as, and use connectives. End with a call to action or summary.",
        },
        {
          heading: "Reports",
          body: "Use facts not opinions. Include a title and subheadings. Organise information into clear paragraphs.",
        },
      ],
    },
  ],
};
